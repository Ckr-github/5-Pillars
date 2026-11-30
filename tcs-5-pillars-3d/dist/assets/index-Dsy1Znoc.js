(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Zo="169",Uc=0,Ma=1,Nc=2,Al=1,Tl=2,gn=3,Nn=0,Ft=1,Ut=2,Ln=0,Ti=1,Sa=2,ba=3,Ea=4,Fc=5,Zn=100,Oc=101,Bc=102,zc=103,kc=104,Hc=200,Gc=201,Vc=202,Wc=203,Qs=204,eo=205,Xc=206,$c=207,qc=208,Yc=209,Zc=210,Kc=211,jc=212,Jc=213,Qc=214,to=0,no=1,io=2,Ui=3,ro=4,so=5,oo=6,ao=7,Ko=0,ed=1,td=2,Dn=0,nd=1,id=2,rd=3,Rl=4,sd=5,od=6,ad=7,Cl=300,Ni=301,Fi=302,lo=303,co=304,as=306,uo=1e3,Jn=1001,ho=1002,Yt=1003,ld=1004,vr=1005,Qt=1006,vs=1007,Qn=1008,Mn=1009,Pl=1010,Il=1011,ar=1012,jo=1013,ni=1014,_n=1015,dr=1016,Jo=1017,Qo=1018,Oi=1020,Ll=35902,Dl=1021,Ul=1022,en=1023,Nl=1024,Fl=1025,Ri=1026,Bi=1027,Ol=1028,ea=1029,Bl=1030,ta=1031,na=1033,Xr=33776,$r=33777,qr=33778,Yr=33779,fo=35840,po=35841,mo=35842,go=35843,xo=36196,_o=37492,vo=37496,yo=37808,Mo=37809,So=37810,bo=37811,Eo=37812,wo=37813,Ao=37814,To=37815,Ro=37816,Co=37817,Po=37818,Io=37819,Lo=37820,Do=37821,Zr=36492,Uo=36494,No=36495,zl=36283,Fo=36284,Oo=36285,Bo=36286,cd=3200,dd=3201,ia=0,ud=1,In="",Xt="srgb",Bn="srgb-linear",ra="display-p3",ls="display-p3-linear",Qr="linear",dt="srgb",es="rec709",ts="p3",oi=7680,wa=519,hd=512,fd=513,pd=514,kl=515,md=516,gd=517,xd=518,_d=519,zo=35044,Aa="300 es",vn=2e3,ns=2001;class Hi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ys=Math.PI/180,ko=180/Math.PI;function Un(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wt[i&255]+wt[i>>8&255]+wt[i>>16&255]+wt[i>>24&255]+"-"+wt[e&255]+wt[e>>8&255]+"-"+wt[e>>16&15|64]+wt[e>>24&255]+"-"+wt[t&63|128]+wt[t>>8&255]+"-"+wt[t>>16&255]+wt[t>>24&255]+wt[n&255]+wt[n>>8&255]+wt[n>>16&255]+wt[n>>24&255]).toLowerCase()}function Dt(i,e,t){return Math.max(e,Math.min(t,i))}function vd(i,e){return(i%e+e)%e}function Ms(i,e,t){return(1-t)*i+t*e}function on(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function st(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Le{constructor(e=0,t=0){Le.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Be{constructor(e,t,n,r,s,a,o,l,d){Be.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,d)}set(e,t,n,r,s,a,o,l,d){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],d=n[1],u=n[4],c=n[7],p=n[2],g=n[5],x=n[8],y=r[0],f=r[3],h=r[6],b=r[1],M=r[4],A=r[7],C=r[2],T=r[5],v=r[8];return s[0]=a*y+o*b+l*C,s[3]=a*f+o*M+l*T,s[6]=a*h+o*A+l*v,s[1]=d*y+u*b+c*C,s[4]=d*f+u*M+c*T,s[7]=d*h+u*A+c*v,s[2]=p*y+g*b+x*C,s[5]=p*f+g*M+x*T,s[8]=p*h+g*A+x*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],d=e[7],u=e[8];return t*a*u-t*o*d-n*s*u+n*o*l+r*s*d-r*a*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],d=e[7],u=e[8],c=u*a-o*d,p=o*l-u*s,g=d*s-a*l,x=t*c+n*p+r*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/x;return e[0]=c*y,e[1]=(r*d-u*n)*y,e[2]=(o*n-r*a)*y,e[3]=p*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-o*t)*y,e[6]=g*y,e[7]=(n*l-d*t)*y,e[8]=(a*t-n*s)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const l=Math.cos(s),d=Math.sin(s);return this.set(n*l,n*d,-n*(l*a+d*o)+a+e,-r*d,r*l,-r*(-d*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ss.makeScale(e,t)),this}rotate(e){return this.premultiply(Ss.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ss.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ss=new Be;function Hl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function is(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yd(){const i=is("canvas");return i.style.display="block",i}const Ta={};function Kr(i){i in Ta||(Ta[i]=!0,console.warn(i))}function Md(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Sd(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function bd(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ra=new Be().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ca=new Be().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Zi={[Bn]:{transfer:Qr,primaries:es,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Xt]:{transfer:dt,primaries:es,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ls]:{transfer:Qr,primaries:ts,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Ca),fromReference:i=>i.applyMatrix3(Ra)},[ra]:{transfer:dt,primaries:ts,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Ca),fromReference:i=>i.applyMatrix3(Ra).convertLinearToSRGB()}},Ed=new Set([Bn,ls]),nt={enabled:!0,_workingColorSpace:Bn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Ed.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;const n=Zi[e].toReference,r=Zi[t].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Zi[i].primaries},getTransfer:function(i){return i===In?Qr:Zi[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(Zi[e].luminanceCoefficients)}};function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ai;class wd{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ai===void 0&&(ai=is("canvas")),ai.width=e.width,ai.height=e.height;const n=ai.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ai}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=is("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ci(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ci(t[n]/255)*255):t[n]=Ci(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ad=0;class Gl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Un(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Es(r[a].image)):s.push(Es(r[a]))}else s=Es(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Es(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Td=0;class Pt extends Hi{constructor(e=Pt.DEFAULT_IMAGE,t=Pt.DEFAULT_MAPPING,n=Jn,r=Jn,s=Qt,a=Qn,o=en,l=Mn,d=Pt.DEFAULT_ANISOTROPY,u=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Un(),this.name="",this.source=new Gl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=d,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case uo:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case uo:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=Cl;Pt.DEFAULT_ANISOTROPY=1;class pt{constructor(e=0,t=0,n=0,r=1){pt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,d=l[0],u=l[4],c=l[8],p=l[1],g=l[5],x=l[9],y=l[2],f=l[6],h=l[10];if(Math.abs(u-p)<.01&&Math.abs(c-y)<.01&&Math.abs(x-f)<.01){if(Math.abs(u+p)<.1&&Math.abs(c+y)<.1&&Math.abs(x+f)<.1&&Math.abs(d+g+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(d+1)/2,A=(g+1)/2,C=(h+1)/2,T=(u+p)/4,v=(c+y)/4,w=(x+f)/4;return M>A&&M>C?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=T/n,s=v/n):A>C?A<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(A),n=T/r,s=w/r):C<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),n=v/s,r=w/s),this.set(n,r,s,t),this}let b=Math.sqrt((f-x)*(f-x)+(c-y)*(c-y)+(p-u)*(p-u));return Math.abs(b)<.001&&(b=1),this.x=(f-x)/b,this.y=(c-y)/b,this.z=(p-u)/b,this.w=Math.acos((d+g+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Rd extends Hi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);const r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Pt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Gl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ii extends Rd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Vl extends Pt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Cd extends Pt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ur{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],d=n[r+1],u=n[r+2],c=n[r+3];const p=s[a+0],g=s[a+1],x=s[a+2],y=s[a+3];if(o===0){e[t+0]=l,e[t+1]=d,e[t+2]=u,e[t+3]=c;return}if(o===1){e[t+0]=p,e[t+1]=g,e[t+2]=x,e[t+3]=y;return}if(c!==y||l!==p||d!==g||u!==x){let f=1-o;const h=l*p+d*g+u*x+c*y,b=h>=0?1:-1,M=1-h*h;if(M>Number.EPSILON){const C=Math.sqrt(M),T=Math.atan2(C,h*b);f=Math.sin(f*T)/C,o=Math.sin(o*T)/C}const A=o*b;if(l=l*f+p*A,d=d*f+g*A,u=u*f+x*A,c=c*f+y*A,f===1-o){const C=1/Math.sqrt(l*l+d*d+u*u+c*c);l*=C,d*=C,u*=C,c*=C}}e[t]=l,e[t+1]=d,e[t+2]=u,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],l=n[r+1],d=n[r+2],u=n[r+3],c=s[a],p=s[a+1],g=s[a+2],x=s[a+3];return e[t]=o*x+u*c+l*g-d*p,e[t+1]=l*x+u*p+d*c-o*g,e[t+2]=d*x+u*g+o*p-l*c,e[t+3]=u*x-o*c-l*p-d*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,d=o(n/2),u=o(r/2),c=o(s/2),p=l(n/2),g=l(r/2),x=l(s/2);switch(a){case"XYZ":this._x=p*u*c+d*g*x,this._y=d*g*c-p*u*x,this._z=d*u*x+p*g*c,this._w=d*u*c-p*g*x;break;case"YXZ":this._x=p*u*c+d*g*x,this._y=d*g*c-p*u*x,this._z=d*u*x-p*g*c,this._w=d*u*c+p*g*x;break;case"ZXY":this._x=p*u*c-d*g*x,this._y=d*g*c+p*u*x,this._z=d*u*x+p*g*c,this._w=d*u*c-p*g*x;break;case"ZYX":this._x=p*u*c-d*g*x,this._y=d*g*c+p*u*x,this._z=d*u*x-p*g*c,this._w=d*u*c+p*g*x;break;case"YZX":this._x=p*u*c+d*g*x,this._y=d*g*c+p*u*x,this._z=d*u*x-p*g*c,this._w=d*u*c-p*g*x;break;case"XZY":this._x=p*u*c-d*g*x,this._y=d*g*c-p*u*x,this._z=d*u*x+p*g*c,this._w=d*u*c+p*g*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],d=t[2],u=t[6],c=t[10],p=n+o+c;if(p>0){const g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(u-l)*g,this._y=(s-d)*g,this._z=(a-r)*g}else if(n>o&&n>c){const g=2*Math.sqrt(1+n-o-c);this._w=(u-l)/g,this._x=.25*g,this._y=(r+a)/g,this._z=(s+d)/g}else if(o>c){const g=2*Math.sqrt(1+o-n-c);this._w=(s-d)/g,this._x=(r+a)/g,this._y=.25*g,this._z=(l+u)/g}else{const g=2*Math.sqrt(1+c-n-o);this._w=(a-r)/g,this._x=(s+d)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,d=t._z,u=t._w;return this._x=n*u+a*o+r*d-s*l,this._y=r*u+a*l+s*o-n*d,this._z=s*u+a*d+n*l-r*o,this._w=a*u-n*o-r*l-s*d,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const g=1-t;return this._w=g*a+t*this._w,this._x=g*n+t*this._x,this._y=g*r+t*this._y,this._z=g*s+t*this._z,this.normalize(),this}const d=Math.sqrt(l),u=Math.atan2(d,o),c=Math.sin((1-t)*u)/d,p=Math.sin(t*u)/d;return this._w=a*c+this._w*p,this._x=n*c+this._x*p,this._y=r*c+this._y*p,this._z=s*c+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,n=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pa.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pa.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,d=2*(a*r-o*n),u=2*(o*t-s*r),c=2*(s*n-a*t);return this.x=t+l*d+a*c-o*u,this.y=n+l*u+o*d-s*c,this.z=r+l*c+s*u-a*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ws.copy(this).projectOnVector(e),this.sub(ws)}reflect(e){return this.sub(ws.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ws=new F,Pa=new ur;class hr{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Kt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Kt):Kt.fromBufferAttribute(s,a),Kt.applyMatrix4(e.matrixWorld),this.expandByPoint(Kt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yr.copy(n.boundingBox)),yr.applyMatrix4(e.matrixWorld),this.union(yr)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kt),Kt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ki),Mr.subVectors(this.max,Ki),li.subVectors(e.a,Ki),ci.subVectors(e.b,Ki),di.subVectors(e.c,Ki),En.subVectors(ci,li),wn.subVectors(di,ci),Gn.subVectors(li,di);let t=[0,-En.z,En.y,0,-wn.z,wn.y,0,-Gn.z,Gn.y,En.z,0,-En.x,wn.z,0,-wn.x,Gn.z,0,-Gn.x,-En.y,En.x,0,-wn.y,wn.x,0,-Gn.y,Gn.x,0];return!As(t,li,ci,di,Mr)||(t=[1,0,0,0,1,0,0,0,1],!As(t,li,ci,di,Mr))?!1:(Sr.crossVectors(En,wn),t=[Sr.x,Sr.y,Sr.z],As(t,li,ci,di,Mr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const un=[new F,new F,new F,new F,new F,new F,new F,new F],Kt=new F,yr=new hr,li=new F,ci=new F,di=new F,En=new F,wn=new F,Gn=new F,Ki=new F,Mr=new F,Sr=new F,Vn=new F;function As(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Vn.fromArray(i,s);const o=r.x*Math.abs(Vn.x)+r.y*Math.abs(Vn.y)+r.z*Math.abs(Vn.z),l=e.dot(Vn),d=t.dot(Vn),u=n.dot(Vn);if(Math.max(-Math.max(l,d,u),Math.min(l,d,u))>o)return!1}return!0}const Pd=new hr,ji=new F,Ts=new F;class cs{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Pd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ji.subVectors(e,this.center);const t=ji.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ji,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ts.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ji.copy(e.center).add(Ts)),this.expandByPoint(ji.copy(e.center).sub(Ts))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const hn=new F,Rs=new F,br=new F,An=new F,Cs=new F,Er=new F,Ps=new F;class sa{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hn.copy(this.origin).addScaledVector(this.direction,t),hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Rs.copy(e).add(t).multiplyScalar(.5),br.copy(t).sub(e).normalize(),An.copy(this.origin).sub(Rs);const s=e.distanceTo(t)*.5,a=-this.direction.dot(br),o=An.dot(this.direction),l=-An.dot(br),d=An.lengthSq(),u=Math.abs(1-a*a);let c,p,g,x;if(u>0)if(c=a*l-o,p=a*o-l,x=s*u,c>=0)if(p>=-x)if(p<=x){const y=1/u;c*=y,p*=y,g=c*(c+a*p+2*o)+p*(a*c+p+2*l)+d}else p=s,c=Math.max(0,-(a*p+o)),g=-c*c+p*(p+2*l)+d;else p=-s,c=Math.max(0,-(a*p+o)),g=-c*c+p*(p+2*l)+d;else p<=-x?(c=Math.max(0,-(-a*s+o)),p=c>0?-s:Math.min(Math.max(-s,-l),s),g=-c*c+p*(p+2*l)+d):p<=x?(c=0,p=Math.min(Math.max(-s,-l),s),g=p*(p+2*l)+d):(c=Math.max(0,-(a*s+o)),p=c>0?s:Math.min(Math.max(-s,-l),s),g=-c*c+p*(p+2*l)+d);else p=a>0?-s:s,c=Math.max(0,-(a*p+o)),g=-c*c+p*(p+2*l)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(Rs).addScaledVector(br,p),g}intersectSphere(e,t){hn.subVectors(e.center,this.origin);const n=hn.dot(this.direction),r=hn.dot(hn)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l;const d=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,p=this.origin;return d>=0?(n=(e.min.x-p.x)*d,r=(e.max.x-p.x)*d):(n=(e.max.x-p.x)*d,r=(e.min.x-p.x)*d),u>=0?(s=(e.min.y-p.y)*u,a=(e.max.y-p.y)*u):(s=(e.max.y-p.y)*u,a=(e.min.y-p.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),c>=0?(o=(e.min.z-p.z)*c,l=(e.max.z-p.z)*c):(o=(e.max.z-p.z)*c,l=(e.min.z-p.z)*c),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,hn)!==null}intersectTriangle(e,t,n,r,s){Cs.subVectors(t,e),Er.subVectors(n,e),Ps.crossVectors(Cs,Er);let a=this.direction.dot(Ps),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;An.subVectors(this.origin,e);const l=o*this.direction.dot(Er.crossVectors(An,Er));if(l<0)return null;const d=o*this.direction.dot(Cs.cross(An));if(d<0||l+d>a)return null;const u=-o*An.dot(Ps);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ut{constructor(e,t,n,r,s,a,o,l,d,u,c,p,g,x,y,f){ut.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,d,u,c,p,g,x,y,f)}set(e,t,n,r,s,a,o,l,d,u,c,p,g,x,y,f){const h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=r,h[1]=s,h[5]=a,h[9]=o,h[13]=l,h[2]=d,h[6]=u,h[10]=c,h[14]=p,h[3]=g,h[7]=x,h[11]=y,h[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ut().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/ui.setFromMatrixColumn(e,0).length(),s=1/ui.setFromMatrixColumn(e,1).length(),a=1/ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),d=Math.sin(r),u=Math.cos(s),c=Math.sin(s);if(e.order==="XYZ"){const p=a*u,g=a*c,x=o*u,y=o*c;t[0]=l*u,t[4]=-l*c,t[8]=d,t[1]=g+x*d,t[5]=p-y*d,t[9]=-o*l,t[2]=y-p*d,t[6]=x+g*d,t[10]=a*l}else if(e.order==="YXZ"){const p=l*u,g=l*c,x=d*u,y=d*c;t[0]=p+y*o,t[4]=x*o-g,t[8]=a*d,t[1]=a*c,t[5]=a*u,t[9]=-o,t[2]=g*o-x,t[6]=y+p*o,t[10]=a*l}else if(e.order==="ZXY"){const p=l*u,g=l*c,x=d*u,y=d*c;t[0]=p-y*o,t[4]=-a*c,t[8]=x+g*o,t[1]=g+x*o,t[5]=a*u,t[9]=y-p*o,t[2]=-a*d,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const p=a*u,g=a*c,x=o*u,y=o*c;t[0]=l*u,t[4]=x*d-g,t[8]=p*d+y,t[1]=l*c,t[5]=y*d+p,t[9]=g*d-x,t[2]=-d,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const p=a*l,g=a*d,x=o*l,y=o*d;t[0]=l*u,t[4]=y-p*c,t[8]=x*c+g,t[1]=c,t[5]=a*u,t[9]=-o*u,t[2]=-d*u,t[6]=g*c+x,t[10]=p-y*c}else if(e.order==="XZY"){const p=a*l,g=a*d,x=o*l,y=o*d;t[0]=l*u,t[4]=-c,t[8]=d*u,t[1]=p*c+y,t[5]=a*u,t[9]=g*c-x,t[2]=x*c-g,t[6]=o*u,t[10]=y*c+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Id,e,Ld)}lookAt(e,t,n){const r=this.elements;return Ht.subVectors(e,t),Ht.lengthSq()===0&&(Ht.z=1),Ht.normalize(),Tn.crossVectors(n,Ht),Tn.lengthSq()===0&&(Math.abs(n.z)===1?Ht.x+=1e-4:Ht.z+=1e-4,Ht.normalize(),Tn.crossVectors(n,Ht)),Tn.normalize(),wr.crossVectors(Ht,Tn),r[0]=Tn.x,r[4]=wr.x,r[8]=Ht.x,r[1]=Tn.y,r[5]=wr.y,r[9]=Ht.y,r[2]=Tn.z,r[6]=wr.z,r[10]=Ht.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],d=n[12],u=n[1],c=n[5],p=n[9],g=n[13],x=n[2],y=n[6],f=n[10],h=n[14],b=n[3],M=n[7],A=n[11],C=n[15],T=r[0],v=r[4],w=r[8],P=r[12],m=r[1],_=r[5],I=r[9],L=r[13],k=r[2],Y=r[6],V=r[10],Q=r[14],z=r[3],te=r[7],se=r[11],ae=r[15];return s[0]=a*T+o*m+l*k+d*z,s[4]=a*v+o*_+l*Y+d*te,s[8]=a*w+o*I+l*V+d*se,s[12]=a*P+o*L+l*Q+d*ae,s[1]=u*T+c*m+p*k+g*z,s[5]=u*v+c*_+p*Y+g*te,s[9]=u*w+c*I+p*V+g*se,s[13]=u*P+c*L+p*Q+g*ae,s[2]=x*T+y*m+f*k+h*z,s[6]=x*v+y*_+f*Y+h*te,s[10]=x*w+y*I+f*V+h*se,s[14]=x*P+y*L+f*Q+h*ae,s[3]=b*T+M*m+A*k+C*z,s[7]=b*v+M*_+A*Y+C*te,s[11]=b*w+M*I+A*V+C*se,s[15]=b*P+M*L+A*Q+C*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],d=e[13],u=e[2],c=e[6],p=e[10],g=e[14],x=e[3],y=e[7],f=e[11],h=e[15];return x*(+s*l*c-r*d*c-s*o*p+n*d*p+r*o*g-n*l*g)+y*(+t*l*g-t*d*p+s*a*p-r*a*g+r*d*u-s*l*u)+f*(+t*d*c-t*o*g-s*a*c+n*a*g+s*o*u-n*d*u)+h*(-r*o*u-t*l*c+t*o*p+r*a*c-n*a*p+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],d=e[7],u=e[8],c=e[9],p=e[10],g=e[11],x=e[12],y=e[13],f=e[14],h=e[15],b=c*f*d-y*p*d+y*l*g-o*f*g-c*l*h+o*p*h,M=x*p*d-u*f*d-x*l*g+a*f*g+u*l*h-a*p*h,A=u*y*d-x*c*d+x*o*g-a*y*g-u*o*h+a*c*h,C=x*c*l-u*y*l-x*o*p+a*y*p+u*o*f-a*c*f,T=t*b+n*M+r*A+s*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const v=1/T;return e[0]=b*v,e[1]=(y*p*s-c*f*s-y*r*g+n*f*g+c*r*h-n*p*h)*v,e[2]=(o*f*s-y*l*s+y*r*d-n*f*d-o*r*h+n*l*h)*v,e[3]=(c*l*s-o*p*s-c*r*d+n*p*d+o*r*g-n*l*g)*v,e[4]=M*v,e[5]=(u*f*s-x*p*s+x*r*g-t*f*g-u*r*h+t*p*h)*v,e[6]=(x*l*s-a*f*s-x*r*d+t*f*d+a*r*h-t*l*h)*v,e[7]=(a*p*s-u*l*s+u*r*d-t*p*d-a*r*g+t*l*g)*v,e[8]=A*v,e[9]=(x*c*s-u*y*s-x*n*g+t*y*g+u*n*h-t*c*h)*v,e[10]=(a*y*s-x*o*s+x*n*d-t*y*d-a*n*h+t*o*h)*v,e[11]=(u*o*s-a*c*s-u*n*d+t*c*d+a*n*g-t*o*g)*v,e[12]=C*v,e[13]=(u*y*r-x*c*r+x*n*p-t*y*p-u*n*f+t*c*f)*v,e[14]=(x*o*r-a*y*r-x*n*l+t*y*l+a*n*f-t*o*f)*v,e[15]=(a*c*r-u*o*r+u*n*l-t*c*l-a*n*p+t*o*p)*v,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,d=s*a,u=s*o;return this.set(d*a+n,d*o-r*l,d*l+r*o,0,d*o+r*l,u*o+n,u*l-r*a,0,d*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,d=s+s,u=a+a,c=o+o,p=s*d,g=s*u,x=s*c,y=a*u,f=a*c,h=o*c,b=l*d,M=l*u,A=l*c,C=n.x,T=n.y,v=n.z;return r[0]=(1-(y+h))*C,r[1]=(g+A)*C,r[2]=(x-M)*C,r[3]=0,r[4]=(g-A)*T,r[5]=(1-(p+h))*T,r[6]=(f+b)*T,r[7]=0,r[8]=(x+M)*v,r[9]=(f-b)*v,r[10]=(1-(p+y))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=ui.set(r[0],r[1],r[2]).length();const a=ui.set(r[4],r[5],r[6]).length(),o=ui.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],jt.copy(this);const d=1/s,u=1/a,c=1/o;return jt.elements[0]*=d,jt.elements[1]*=d,jt.elements[2]*=d,jt.elements[4]*=u,jt.elements[5]*=u,jt.elements[6]*=u,jt.elements[8]*=c,jt.elements[9]*=c,jt.elements[10]*=c,t.setFromRotationMatrix(jt),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=vn){const l=this.elements,d=2*s/(t-e),u=2*s/(n-r),c=(t+e)/(t-e),p=(n+r)/(n-r);let g,x;if(o===vn)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===ns)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=vn){const l=this.elements,d=1/(t-e),u=1/(n-r),c=1/(a-s),p=(t+e)*d,g=(n+r)*u;let x,y;if(o===vn)x=(a+s)*c,y=-2*c;else if(o===ns)x=s*c,y=-1*c;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*d,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=y,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ui=new F,jt=new ut,Id=new F(0,0,0),Ld=new F(1,1,1),Tn=new F,wr=new F,Ht=new F,Ia=new ut,La=new ur;class nn{constructor(e=0,t=0,n=0,r=nn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],d=r[5],u=r[9],c=r[2],p=r[6],g=r[10];switch(t){case"XYZ":this._y=Math.asin(Dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,d)):(this._y=Math.atan2(-c,s),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-c,g),this._z=Math.atan2(-a,d)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,d));break;case"YZX":this._z=Math.asin(Dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,d),this._y=Math.atan2(-c,s)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,d),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ia.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ia,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return La.setFromEuler(this),this.setFromQuaternion(La,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}nn.DEFAULT_ORDER="XYZ";class oa{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Dd=0;const Da=new F,hi=new ur,fn=new ut,Ar=new F,Ji=new F,Ud=new F,Nd=new ur,Ua=new F(1,0,0),Na=new F(0,1,0),Fa=new F(0,0,1),Oa={type:"added"},Fd={type:"removed"},fi={type:"childadded",child:null},Is={type:"childremoved",child:null};class yt extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yt.DEFAULT_UP.clone();const e=new F,t=new nn,n=new ur,r=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ut},normalMatrix:{value:new Be}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hi.setFromAxisAngle(e,t),this.quaternion.multiply(hi),this}rotateOnWorldAxis(e,t){return hi.setFromAxisAngle(e,t),this.quaternion.premultiply(hi),this}rotateX(e){return this.rotateOnAxis(Ua,e)}rotateY(e){return this.rotateOnAxis(Na,e)}rotateZ(e){return this.rotateOnAxis(Fa,e)}translateOnAxis(e,t){return Da.copy(e).applyQuaternion(this.quaternion),this.position.add(Da.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ua,e)}translateY(e){return this.translateOnAxis(Na,e)}translateZ(e){return this.translateOnAxis(Fa,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ar.copy(e):Ar.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(Ji,Ar,this.up):fn.lookAt(Ar,Ji,this.up),this.quaternion.setFromRotationMatrix(fn),r&&(fn.extractRotation(r.matrixWorld),hi.setFromRotationMatrix(fn),this.quaternion.premultiply(hi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Oa),fi.child=e,this.dispatchEvent(fi),fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fd),Is.child=e,this.dispatchEvent(Is),Is.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Oa),fi.child=e,this.dispatchEvent(fi),fi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,e,Ud),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,Nd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let d=0,u=l.length;d<u;d++){const c=l[d];s(e.shapes,c)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,d=this.material.length;l<d;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),d=a(e.textures),u=a(e.images),c=a(e.shapes),p=a(e.skeletons),g=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),d.length>0&&(n.textures=d),u.length>0&&(n.images=u),c.length>0&&(n.shapes=c),p.length>0&&(n.skeletons=p),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=r,n;function a(o){const l=[];for(const d in o){const u=o[d];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}yt.DEFAULT_UP=new F(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jt=new F,pn=new F,Ls=new F,mn=new F,pi=new F,mi=new F,Ba=new F,Ds=new F,Us=new F,Ns=new F,Fs=new pt,Os=new pt,Bs=new pt;class qt{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Jt.subVectors(e,t),r.cross(Jt);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Jt.subVectors(r,t),pn.subVectors(n,t),Ls.subVectors(e,t);const a=Jt.dot(Jt),o=Jt.dot(pn),l=Jt.dot(Ls),d=pn.dot(pn),u=pn.dot(Ls),c=a*d-o*o;if(c===0)return s.set(0,0,0),null;const p=1/c,g=(d*l-o*u)*p,x=(a*u-o*l)*p;return s.set(1-g-x,x,g)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,mn)===null?!1:mn.x>=0&&mn.y>=0&&mn.x+mn.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,mn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,mn.x),l.addScaledVector(a,mn.y),l.addScaledVector(o,mn.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Fs.setScalar(0),Os.setScalar(0),Bs.setScalar(0),Fs.fromBufferAttribute(e,t),Os.fromBufferAttribute(e,n),Bs.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Fs,s.x),a.addScaledVector(Os,s.y),a.addScaledVector(Bs,s.z),a}static isFrontFacing(e,t,n,r){return Jt.subVectors(n,t),pn.subVectors(e,t),Jt.cross(pn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jt.subVectors(this.c,this.b),pn.subVectors(this.a,this.b),Jt.cross(pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return qt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return qt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return qt.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return qt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return qt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;pi.subVectors(r,n),mi.subVectors(s,n),Ds.subVectors(e,n);const l=pi.dot(Ds),d=mi.dot(Ds);if(l<=0&&d<=0)return t.copy(n);Us.subVectors(e,r);const u=pi.dot(Us),c=mi.dot(Us);if(u>=0&&c<=u)return t.copy(r);const p=l*c-u*d;if(p<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(pi,a);Ns.subVectors(e,s);const g=pi.dot(Ns),x=mi.dot(Ns);if(x>=0&&g<=x)return t.copy(s);const y=g*d-l*x;if(y<=0&&d>=0&&x<=0)return o=d/(d-x),t.copy(n).addScaledVector(mi,o);const f=u*x-g*c;if(f<=0&&c-u>=0&&g-x>=0)return Ba.subVectors(s,r),o=(c-u)/(c-u+(g-x)),t.copy(r).addScaledVector(Ba,o);const h=1/(f+y+p);return a=y*h,o=p*h,t.copy(n).addScaledVector(pi,a).addScaledVector(mi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Wl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},Tr={h:0,s:0,l:0};function zs(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ke{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=nt.workingColorSpace){if(e=vd(e,1),t=Dt(t,0,1),n=Dt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=zs(a,s,e+1/3),this.g=zs(a,s,e),this.b=zs(a,s,e-1/3)}return nt.toWorkingColorSpace(this,r),this}setStyle(e,t=Xt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){const n=Wl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=bs(e.r),this.g=bs(e.g),this.b=bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return nt.fromWorkingColorSpace(At.copy(this),e),Math.round(Dt(At.r*255,0,255))*65536+Math.round(Dt(At.g*255,0,255))*256+Math.round(Dt(At.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(At.copy(this),t);const n=At.r,r=At.g,s=At.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,d;const u=(o+a)/2;if(o===a)l=0,d=0;else{const c=a-o;switch(d=u<=.5?c/(a+o):c/(2-a-o),a){case n:l=(r-s)/c+(r<s?6:0);break;case r:l=(s-n)/c+2;break;case s:l=(n-r)/c+4;break}l/=6}return e.h=l,e.s=d,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=Xt){nt.fromWorkingColorSpace(At.copy(this),e);const t=At.r,n=At.g,r=At.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Rn),this.setHSL(Rn.h+e,Rn.s+t,Rn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Rn),e.getHSL(Tr);const n=Ms(Rn.h,Tr.h,t),r=Ms(Rn.s,Tr.s,t),s=Ms(Rn.l,Tr.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const At=new ke;ke.NAMES=Wl;let Od=0;class zn extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Un(),this.name="",this.type="Material",this.blending=Ti,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qs,this.blendDst=eo,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Ui,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oi,this.stencilZFail=oi,this.stencilZPass=oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ti&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qs&&(n.blendSrc=this.blendSrc),this.blendDst!==eo&&(n.blendDst=this.blendDst),this.blendEquation!==Zn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ui&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class _t extends zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xt=new F,Rr=new Le;class tn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zo,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Rr.fromBufferAttribute(this,t),Rr.applyMatrix3(e),this.setXY(t,Rr.x,Rr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=on(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=on(t,this.array)),t}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=on(t,this.array)),t}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=on(t,this.array)),t}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=on(t,this.array)),t}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),r=st(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),r=st(r,this.array),s=st(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zo&&(e.usage=this.usage),e}}class Xl extends tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class $l extends tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class at extends tn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Bd=0;const Wt=new ut,ks=new yt,gi=new F,Gt=new hr,Qi=new hr,bt=new F;class Tt extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Un(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hl(e)?$l:Xl)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Be().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wt.makeRotationFromQuaternion(e),this.applyMatrix4(Wt),this}rotateX(e){return Wt.makeRotationX(e),this.applyMatrix4(Wt),this}rotateY(e){return Wt.makeRotationY(e),this.applyMatrix4(Wt),this}rotateZ(e){return Wt.makeRotationZ(e),this.applyMatrix4(Wt),this}translate(e,t,n){return Wt.makeTranslation(e,t,n),this.applyMatrix4(Wt),this}scale(e,t,n){return Wt.makeScale(e,t,n),this.applyMatrix4(Wt),this}lookAt(e){return ks.lookAt(e),ks.updateMatrix(),this.applyMatrix4(ks.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gi).negate(),this.translate(gi.x,gi.y,gi.z),this}setFromPoints(e){const t=[];for(let n=0,r=e.length;n<r;n++){const s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new at(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Gt.setFromBufferAttribute(s),this.morphTargetsRelative?(bt.addVectors(this.boundingBox.min,Gt.min),this.boundingBox.expandByPoint(bt),bt.addVectors(this.boundingBox.max,Gt.max),this.boundingBox.expandByPoint(bt)):(this.boundingBox.expandByPoint(Gt.min),this.boundingBox.expandByPoint(Gt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(Gt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Qi.setFromBufferAttribute(o),this.morphTargetsRelative?(bt.addVectors(Gt.min,Qi.min),Gt.expandByPoint(bt),bt.addVectors(Gt.max,Qi.max),Gt.expandByPoint(bt)):(Gt.expandByPoint(Qi.min),Gt.expandByPoint(Qi.max))}Gt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)bt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(bt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let d=0,u=o.count;d<u;d++)bt.fromBufferAttribute(o,d),l&&(gi.fromBufferAttribute(e,d),bt.add(gi)),r=Math.max(r,n.distanceToSquared(bt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<n.count;w++)o[w]=new F,l[w]=new F;const d=new F,u=new F,c=new F,p=new Le,g=new Le,x=new Le,y=new F,f=new F;function h(w,P,m){d.fromBufferAttribute(n,w),u.fromBufferAttribute(n,P),c.fromBufferAttribute(n,m),p.fromBufferAttribute(s,w),g.fromBufferAttribute(s,P),x.fromBufferAttribute(s,m),u.sub(d),c.sub(d),g.sub(p),x.sub(p);const _=1/(g.x*x.y-x.x*g.y);isFinite(_)&&(y.copy(u).multiplyScalar(x.y).addScaledVector(c,-g.y).multiplyScalar(_),f.copy(c).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(_),o[w].add(y),o[P].add(y),o[m].add(y),l[w].add(f),l[P].add(f),l[m].add(f))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let w=0,P=b.length;w<P;++w){const m=b[w],_=m.start,I=m.count;for(let L=_,k=_+I;L<k;L+=3)h(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const M=new F,A=new F,C=new F,T=new F;function v(w){C.fromBufferAttribute(r,w),T.copy(C);const P=o[w];M.copy(P),M.sub(C.multiplyScalar(C.dot(P))).normalize(),A.crossVectors(T,P);const _=A.dot(l[w])<0?-1:1;a.setXYZW(w,M.x,M.y,M.z,_)}for(let w=0,P=b.length;w<P;++w){const m=b[w],_=m.start,I=m.count;for(let L=_,k=_+I;L<k;L+=3)v(e.getX(L+0)),v(e.getX(L+1)),v(e.getX(L+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,g=n.count;p<g;p++)n.setXYZ(p,0,0,0);const r=new F,s=new F,a=new F,o=new F,l=new F,d=new F,u=new F,c=new F;if(e)for(let p=0,g=e.count;p<g;p+=3){const x=e.getX(p+0),y=e.getX(p+1),f=e.getX(p+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,f),u.subVectors(a,s),c.subVectors(r,s),u.cross(c),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),d.fromBufferAttribute(n,f),o.add(u),l.add(u),d.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(f,d.x,d.y,d.z)}else for(let p=0,g=t.count;p<g;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),u.subVectors(a,s),c.subVectors(r,s),u.cross(c),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bt.fromBufferAttribute(e,t),bt.normalize(),e.setXYZ(t,bt.x,bt.y,bt.z)}toNonIndexed(){function e(o,l){const d=o.array,u=o.itemSize,c=o.normalized,p=new d.constructor(l.length*u);let g=0,x=0;for(let y=0,f=l.length;y<f;y++){o.isInterleavedBufferAttribute?g=l[y]*o.data.stride+o.offset:g=l[y]*u;for(let h=0;h<u;h++)p[x++]=d[g++]}return new tn(p,u,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Tt,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],d=e(l,n);t.setAttribute(o,d)}const s=this.morphAttributes;for(const o in s){const l=[],d=s[o];for(let u=0,c=d.length;u<c;u++){const p=d[u],g=e(p,n);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const d=a[o];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const d in l)l[d]!==void 0&&(e[d]=l[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const d=n[l];e.data.attributes[l]=d.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const d=this.morphAttributes[l],u=[];for(let c=0,p=d.length;c<p;c++){const g=d[c];u.push(g.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const r=e.attributes;for(const d in r){const u=r[d];this.setAttribute(d,u.clone(t))}const s=e.morphAttributes;for(const d in s){const u=[],c=s[d];for(let p=0,g=c.length;p<g;p++)u.push(c[p].clone(t));this.morphAttributes[d]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let d=0,u=a.length;d<u;d++){const c=a[d];this.addGroup(c.start,c.count,c.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const za=new ut,Wn=new sa,Cr=new cs,ka=new F,Pr=new F,Ir=new F,Lr=new F,Hs=new F,Dr=new F,Ha=new F,Ur=new F;class q extends yt{constructor(e=new Tt,t=new _t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Dr.set(0,0,0);for(let l=0,d=s.length;l<d;l++){const u=o[l],c=s[l];u!==0&&(Hs.fromBufferAttribute(c,e),a?Dr.addScaledVector(Hs,u):Dr.addScaledVector(Hs.sub(t),u))}t.add(Dr)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(s),Wn.copy(e.ray).recast(e.near),!(Cr.containsPoint(Wn.origin)===!1&&(Wn.intersectSphere(Cr,ka)===null||Wn.origin.distanceToSquared(ka)>(e.far-e.near)**2))&&(za.copy(s).invert(),Wn.copy(e.ray).applyMatrix4(za),!(n.boundingBox!==null&&Wn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wn)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,d=s.attributes.uv,u=s.attributes.uv1,c=s.attributes.normal,p=s.groups,g=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,y=p.length;x<y;x++){const f=p[x],h=a[f.materialIndex],b=Math.max(f.start,g.start),M=Math.min(o.count,Math.min(f.start+f.count,g.start+g.count));for(let A=b,C=M;A<C;A+=3){const T=o.getX(A),v=o.getX(A+1),w=o.getX(A+2);r=Nr(this,h,e,n,d,u,c,T,v,w),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=f.materialIndex,t.push(r))}}else{const x=Math.max(0,g.start),y=Math.min(o.count,g.start+g.count);for(let f=x,h=y;f<h;f+=3){const b=o.getX(f),M=o.getX(f+1),A=o.getX(f+2);r=Nr(this,a,e,n,d,u,c,b,M,A),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,y=p.length;x<y;x++){const f=p[x],h=a[f.materialIndex],b=Math.max(f.start,g.start),M=Math.min(l.count,Math.min(f.start+f.count,g.start+g.count));for(let A=b,C=M;A<C;A+=3){const T=A,v=A+1,w=A+2;r=Nr(this,h,e,n,d,u,c,T,v,w),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=f.materialIndex,t.push(r))}}else{const x=Math.max(0,g.start),y=Math.min(l.count,g.start+g.count);for(let f=x,h=y;f<h;f+=3){const b=f,M=f+1,A=f+2;r=Nr(this,a,e,n,d,u,c,b,M,A),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}}}}function zd(i,e,t,n,r,s,a,o){let l;if(e.side===Ft?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Nn,o),l===null)return null;Ur.copy(o),Ur.applyMatrix4(i.matrixWorld);const d=t.ray.origin.distanceTo(Ur);return d<t.near||d>t.far?null:{distance:d,point:Ur.clone(),object:i}}function Nr(i,e,t,n,r,s,a,o,l,d){i.getVertexPosition(o,Pr),i.getVertexPosition(l,Ir),i.getVertexPosition(d,Lr);const u=zd(i,e,t,n,Pr,Ir,Lr,Ha);if(u){const c=new F;qt.getBarycoord(Ha,Pr,Ir,Lr,c),r&&(u.uv=qt.getInterpolatedAttribute(r,o,l,d,c,new Le)),s&&(u.uv1=qt.getInterpolatedAttribute(s,o,l,d,c,new Le)),a&&(u.normal=qt.getInterpolatedAttribute(a,o,l,d,c,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const p={a:o,b:l,c:d,normal:new F,materialIndex:0};qt.getNormal(Pr,Ir,Lr,p.normal),u.face=p,u.barycoord=c}return u}class Te extends Tt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],d=[],u=[],c=[];let p=0,g=0;x("z","y","x",-1,-1,n,t,e,a,s,0),x("z","y","x",1,-1,n,t,-e,a,s,1),x("x","z","y",1,1,e,n,t,r,a,2),x("x","z","y",1,-1,e,n,-t,r,a,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(c,2));function x(y,f,h,b,M,A,C,T,v,w,P){const m=A/v,_=C/w,I=A/2,L=C/2,k=T/2,Y=v+1,V=w+1;let Q=0,z=0;const te=new F;for(let se=0;se<V;se++){const ae=se*_-L;for(let He=0;He<Y;He++){const Ve=He*m-I;te[y]=Ve*b,te[f]=ae*M,te[h]=k,d.push(te.x,te.y,te.z),te[y]=0,te[f]=0,te[h]=T>0?1:-1,u.push(te.x,te.y,te.z),c.push(He/v),c.push(1-se/w),Q+=1}}for(let se=0;se<w;se++)for(let ae=0;ae<v;ae++){const He=p+ae+Y*se,Ve=p+ae+Y*(se+1),Z=p+(ae+1)+Y*(se+1),ne=p+(ae+1)+Y*se;l.push(He,Ve,ne),l.push(Ve,Z,ne),z+=6}o.addGroup(g,z,P),g+=z,p+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Te(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function zi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Ct(i){const e={};for(let t=0;t<i.length;t++){const n=zi(i[t]);for(const r in n)e[r]=n[r]}return e}function kd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ql(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const Hd={clone:zi,merge:Ct};var Gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fn extends zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gd,this.fragmentShader=Vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zi(e.uniforms),this.uniformsGroups=kd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Yl extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=vn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Cn=new F,Ga=new Le,Va=new Le;class $t extends Yl{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ko*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ys*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cn.x,Cn.y).multiplyScalar(-e/Cn.z),Cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cn.x,Cn.y).multiplyScalar(-e/Cn.z)}getViewSize(e,t){return this.getViewBounds(e,Ga,Va),t.subVectors(Va,Ga)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ys*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,d=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/d,r*=a.width/l,n*=a.height/d}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const xi=-90,_i=1;class Wd extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new $t(xi,_i,e,t);r.layers=this.layers,this.add(r);const s=new $t(xi,_i,e,t);s.layers=this.layers,this.add(s);const a=new $t(xi,_i,e,t);a.layers=this.layers,this.add(a);const o=new $t(xi,_i,e,t);o.layers=this.layers,this.add(o);const l=new $t(xi,_i,e,t);l.layers=this.layers,this.add(l);const d=new $t(xi,_i,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(const d of t)this.remove(d);if(e===vn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,d,u]=this.children,c=e.getRenderTarget(),p=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,d),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(c,p,g),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class Zl extends Pt{constructor(e,t,n,r,s,a,o,l,d,u){e=e!==void 0?e:[],t=t!==void 0?t:Ni,super(e,t,n,r,s,a,o,l,d,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Xd extends ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Zl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Qt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Te(5,5,5),s=new Fn({name:"CubemapFromEquirect",uniforms:zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:Ln});s.uniforms.tEquirect.value=t;const a=new q(r,s),o=t.minFilter;return t.minFilter===Qn&&(t.minFilter=Qt),new Wd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}const Gs=new F,$d=new F,qd=new Be;class Pn{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Gs.subVectors(n,t).cross($d.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Gs),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||qd.getNormalMatrix(e),r=this.coplanarPoint(Gs).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xn=new cs,Fr=new F;class aa{constructor(e=new Pn,t=new Pn,n=new Pn,r=new Pn,s=new Pn,a=new Pn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vn){const n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],d=r[4],u=r[5],c=r[6],p=r[7],g=r[8],x=r[9],y=r[10],f=r[11],h=r[12],b=r[13],M=r[14],A=r[15];if(n[0].setComponents(l-s,p-d,f-g,A-h).normalize(),n[1].setComponents(l+s,p+d,f+g,A+h).normalize(),n[2].setComponents(l+a,p+u,f+x,A+b).normalize(),n[3].setComponents(l-a,p-u,f-x,A-b).normalize(),n[4].setComponents(l-o,p-c,f-y,A-M).normalize(),t===vn)n[5].setComponents(l+o,p+c,f+y,A+M).normalize();else if(t===ns)n[5].setComponents(o,c,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xn)}intersectsSprite(e){return Xn.center.set(0,0,0),Xn.radius=.7071067811865476,Xn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xn)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Fr.x=r.normal.x>0?e.max.x:e.min.x,Fr.y=r.normal.y>0?e.max.y:e.min.y,Fr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Fr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Kl(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Yd(i){const e=new WeakMap;function t(o,l){const d=o.array,u=o.usage,c=d.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,d,u),o.onUploadCallback();let g;if(d instanceof Float32Array)g=i.FLOAT;else if(d instanceof Uint16Array)o.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=i.SHORT;else if(d instanceof Uint32Array)g=i.UNSIGNED_INT;else if(d instanceof Int32Array)g=i.INT;else if(d instanceof Int8Array)g=i.BYTE;else if(d instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:o.version,size:c}}function n(o,l,d){const u=l.array,c=l.updateRanges;if(i.bindBuffer(d,o),c.length===0)i.bufferSubData(d,0,u);else{c.sort((g,x)=>g.start-x.start);let p=0;for(let g=1;g<c.length;g++){const x=c[p],y=c[g];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++p,c[p]=y)}c.length=p+1;for(let g=0,x=c.length;g<x;g++){const y=c[g];i.bufferSubData(d,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const d=e.get(o);if(d===void 0)e.set(o,t(o,l));else if(d.version<o.version){if(d.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,o,l),d.version=o.version}}return{get:r,remove:s,update:a}}class ti extends Tt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),d=o+1,u=l+1,c=e/o,p=t/l,g=[],x=[],y=[],f=[];for(let h=0;h<u;h++){const b=h*p-a;for(let M=0;M<d;M++){const A=M*c-s;x.push(A,-b,0),y.push(0,0,1),f.push(M/o),f.push(1-h/l)}}for(let h=0;h<l;h++)for(let b=0;b<o;b++){const M=b+d*h,A=b+d*(h+1),C=b+1+d*(h+1),T=b+1+d*h;g.push(M,A,T),g.push(A,C,T)}this.setIndex(g),this.setAttribute("position",new at(x,3)),this.setAttribute("normal",new at(y,3)),this.setAttribute("uv",new at(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ti(e.width,e.height,e.widthSegments,e.heightSegments)}}var Zd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kd=`#ifdef USE_ALPHAHASH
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
#endif`,jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tu=`#ifdef USE_AOMAP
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
#endif`,nu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,iu=`#ifdef USE_BATCHING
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
#endif`,ru=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,su=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ou=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,au=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lu=`#ifdef USE_IRIDESCENCE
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
#endif`,cu=`#ifdef USE_BUMPMAP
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
#endif`,du=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_u=`#define PI 3.141592653589793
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
} // validated`,vu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yu=`vec3 transformedNormal = objectNormal;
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
#endif`,Mu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Su=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Au=`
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
}`,Tu=`#ifdef USE_ENVMAP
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
#endif`,Ru=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cu=`#ifdef USE_ENVMAP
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
#endif`,Pu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Iu=`#ifdef USE_ENVMAP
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
#endif`,Lu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Du=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fu=`#ifdef USE_GRADIENTMAP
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
}`,Ou=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ku=`uniform bool receiveShadow;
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
#endif`,Hu=`#ifdef USE_ENVMAP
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
#endif`,Gu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$u=`PhysicalMaterial material;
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
#endif`,qu=`struct PhysicalMaterial {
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
}`,Yu=`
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
#endif`,Zu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ku=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ju=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ju=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,th=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ih=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rh=`#if defined( USE_POINTS_UV )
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
#endif`,sh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,oh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ah=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ch=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dh=`#ifdef USE_MORPHTARGETS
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
#endif`,uh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ph=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xh=`#ifdef USE_NORMALMAP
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
#endif`,_h=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Eh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ah=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Th=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ch=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ph=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ih=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dh=`float getShadowMask() {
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
}`,Uh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nh=`#ifdef USE_SKINNING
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
#endif`,Fh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Oh=`#ifdef USE_SKINNING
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
#endif`,Bh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gh=`#ifdef USE_TRANSMISSION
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
#endif`,Vh=`#ifdef USE_TRANSMISSION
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
#endif`,Wh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$h=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Yh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zh=`uniform sampler2D t2D;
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
}`,Kh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jh=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ef=`#include <common>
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
}`,tf=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,nf=`#define DISTANCE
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
}`,rf=`#define DISTANCE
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
}`,sf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,of=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,af=`uniform float scale;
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
}`,lf=`uniform vec3 diffuse;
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
}`,cf=`#include <common>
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
}`,df=`uniform vec3 diffuse;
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
}`,uf=`#define LAMBERT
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
}`,hf=`#define LAMBERT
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
}`,ff=`#define MATCAP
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
}`,pf=`#define MATCAP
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
}`,mf=`#define NORMAL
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
}`,gf=`#define NORMAL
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
}`,xf=`#define PHONG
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
}`,_f=`#define PHONG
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
}`,vf=`#define STANDARD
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
}`,yf=`#define STANDARD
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
}`,Mf=`#define TOON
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
}`,Sf=`#define TOON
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
}`,bf=`uniform float size;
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
}`,Ef=`uniform vec3 diffuse;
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
}`,wf=`#include <common>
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
}`,Af=`uniform vec3 color;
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
}`,Tf=`uniform float rotation;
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
}`,Rf=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:Zd,alphahash_pars_fragment:Kd,alphamap_fragment:jd,alphamap_pars_fragment:Jd,alphatest_fragment:Qd,alphatest_pars_fragment:eu,aomap_fragment:tu,aomap_pars_fragment:nu,batching_pars_vertex:iu,batching_vertex:ru,begin_vertex:su,beginnormal_vertex:ou,bsdfs:au,iridescence_fragment:lu,bumpmap_pars_fragment:cu,clipping_planes_fragment:du,clipping_planes_pars_fragment:uu,clipping_planes_pars_vertex:hu,clipping_planes_vertex:fu,color_fragment:pu,color_pars_fragment:mu,color_pars_vertex:gu,color_vertex:xu,common:_u,cube_uv_reflection_fragment:vu,defaultnormal_vertex:yu,displacementmap_pars_vertex:Mu,displacementmap_vertex:Su,emissivemap_fragment:bu,emissivemap_pars_fragment:Eu,colorspace_fragment:wu,colorspace_pars_fragment:Au,envmap_fragment:Tu,envmap_common_pars_fragment:Ru,envmap_pars_fragment:Cu,envmap_pars_vertex:Pu,envmap_physical_pars_fragment:Hu,envmap_vertex:Iu,fog_vertex:Lu,fog_pars_vertex:Du,fog_fragment:Uu,fog_pars_fragment:Nu,gradientmap_pars_fragment:Fu,lightmap_pars_fragment:Ou,lights_lambert_fragment:Bu,lights_lambert_pars_fragment:zu,lights_pars_begin:ku,lights_toon_fragment:Gu,lights_toon_pars_fragment:Vu,lights_phong_fragment:Wu,lights_phong_pars_fragment:Xu,lights_physical_fragment:$u,lights_physical_pars_fragment:qu,lights_fragment_begin:Yu,lights_fragment_maps:Zu,lights_fragment_end:Ku,logdepthbuf_fragment:ju,logdepthbuf_pars_fragment:Ju,logdepthbuf_pars_vertex:Qu,logdepthbuf_vertex:eh,map_fragment:th,map_pars_fragment:nh,map_particle_fragment:ih,map_particle_pars_fragment:rh,metalnessmap_fragment:sh,metalnessmap_pars_fragment:oh,morphinstance_vertex:ah,morphcolor_vertex:lh,morphnormal_vertex:ch,morphtarget_pars_vertex:dh,morphtarget_vertex:uh,normal_fragment_begin:hh,normal_fragment_maps:fh,normal_pars_fragment:ph,normal_pars_vertex:mh,normal_vertex:gh,normalmap_pars_fragment:xh,clearcoat_normal_fragment_begin:_h,clearcoat_normal_fragment_maps:vh,clearcoat_pars_fragment:yh,iridescence_pars_fragment:Mh,opaque_fragment:Sh,packing:bh,premultiplied_alpha_fragment:Eh,project_vertex:wh,dithering_fragment:Ah,dithering_pars_fragment:Th,roughnessmap_fragment:Rh,roughnessmap_pars_fragment:Ch,shadowmap_pars_fragment:Ph,shadowmap_pars_vertex:Ih,shadowmap_vertex:Lh,shadowmask_pars_fragment:Dh,skinbase_vertex:Uh,skinning_pars_vertex:Nh,skinning_vertex:Fh,skinnormal_vertex:Oh,specularmap_fragment:Bh,specularmap_pars_fragment:zh,tonemapping_fragment:kh,tonemapping_pars_fragment:Hh,transmission_fragment:Gh,transmission_pars_fragment:Vh,uv_pars_fragment:Wh,uv_pars_vertex:Xh,uv_vertex:$h,worldpos_vertex:qh,background_vert:Yh,background_frag:Zh,backgroundCube_vert:Kh,backgroundCube_frag:jh,cube_vert:Jh,cube_frag:Qh,depth_vert:ef,depth_frag:tf,distanceRGBA_vert:nf,distanceRGBA_frag:rf,equirect_vert:sf,equirect_frag:of,linedashed_vert:af,linedashed_frag:lf,meshbasic_vert:cf,meshbasic_frag:df,meshlambert_vert:uf,meshlambert_frag:hf,meshmatcap_vert:ff,meshmatcap_frag:pf,meshnormal_vert:mf,meshnormal_frag:gf,meshphong_vert:xf,meshphong_frag:_f,meshphysical_vert:vf,meshphysical_frag:yf,meshtoon_vert:Mf,meshtoon_frag:Sf,points_vert:bf,points_frag:Ef,shadow_vert:wf,shadow_frag:Af,sprite_vert:Tf,sprite_frag:Rf},oe={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},sn={basic:{uniforms:Ct([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Ct([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new ke(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Ct([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Ct([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Ct([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new ke(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Ct([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Ct([oe.points,oe.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Ct([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Ct([oe.common,oe.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Ct([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Ct([oe.sprite,oe.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:Ct([oe.common,oe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:Ct([oe.lights,oe.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};sn.physical={uniforms:Ct([sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};const Or={r:0,b:0,g:0},$n=new nn,Cf=new ut;function Pf(i,e,t,n,r,s,a){const o=new ke(0);let l=s===!0?0:1,d,u,c=null,p=0,g=null;function x(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?t:e).get(M)),M}function y(b){let M=!1;const A=x(b);A===null?h(o,l):A&&A.isColor&&(h(A,1),M=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(b,M){const A=x(M);A&&(A.isCubeTexture||A.mapping===as)?(u===void 0&&(u=new q(new Te(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:zi(sn.backgroundCube.uniforms),vertexShader:sn.backgroundCube.vertexShader,fragmentShader:sn.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),$n.copy(M.backgroundRotation),$n.x*=-1,$n.y*=-1,$n.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&($n.y*=-1,$n.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Cf.makeRotationFromEuler($n)),u.material.toneMapped=nt.getTransfer(A.colorSpace)!==dt,(c!==A||p!==A.version||g!==i.toneMapping)&&(u.material.needsUpdate=!0,c=A,p=A.version,g=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(d===void 0&&(d=new q(new ti(2,2),new Fn({name:"BackgroundMaterial",uniforms:zi(sn.background.uniforms),vertexShader:sn.background.vertexShader,fragmentShader:sn.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(d)),d.material.uniforms.t2D.value=A,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.toneMapped=nt.getTransfer(A.colorSpace)!==dt,A.matrixAutoUpdate===!0&&A.updateMatrix(),d.material.uniforms.uvTransform.value.copy(A.matrix),(c!==A||p!==A.version||g!==i.toneMapping)&&(d.material.needsUpdate=!0,c=A,p=A.version,g=i.toneMapping),d.layers.enableAll(),b.unshift(d,d.geometry,d.material,0,0,null))}function h(b,M){b.getRGB(Or,ql(i)),n.buffers.color.setClear(Or.r,Or.g,Or.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(b,M=1){o.set(b),l=M,h(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,h(o,l)},render:y,addToRenderList:f}}function If(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null);let s=r,a=!1;function o(m,_,I,L,k){let Y=!1;const V=c(L,I,_);s!==V&&(s=V,d(s.object)),Y=g(m,L,I,k),Y&&x(m,L,I,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,A(m,_,I,L),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function d(m){return i.bindVertexArray(m)}function u(m){return i.deleteVertexArray(m)}function c(m,_,I){const L=I.wireframe===!0;let k=n[m.id];k===void 0&&(k={},n[m.id]=k);let Y=k[_.id];Y===void 0&&(Y={},k[_.id]=Y);let V=Y[L];return V===void 0&&(V=p(l()),Y[L]=V),V}function p(m){const _=[],I=[],L=[];for(let k=0;k<t;k++)_[k]=0,I[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:I,attributeDivisors:L,object:m,attributes:{},index:null}}function g(m,_,I,L){const k=s.attributes,Y=_.attributes;let V=0;const Q=I.getAttributes();for(const z in Q)if(Q[z].location>=0){const se=k[z];let ae=Y[z];if(ae===void 0&&(z==="instanceMatrix"&&m.instanceMatrix&&(ae=m.instanceMatrix),z==="instanceColor"&&m.instanceColor&&(ae=m.instanceColor)),se===void 0||se.attribute!==ae||ae&&se.data!==ae.data)return!0;V++}return s.attributesNum!==V||s.index!==L}function x(m,_,I,L){const k={},Y=_.attributes;let V=0;const Q=I.getAttributes();for(const z in Q)if(Q[z].location>=0){let se=Y[z];se===void 0&&(z==="instanceMatrix"&&m.instanceMatrix&&(se=m.instanceMatrix),z==="instanceColor"&&m.instanceColor&&(se=m.instanceColor));const ae={};ae.attribute=se,se&&se.data&&(ae.data=se.data),k[z]=ae,V++}s.attributes=k,s.attributesNum=V,s.index=L}function y(){const m=s.newAttributes;for(let _=0,I=m.length;_<I;_++)m[_]=0}function f(m){h(m,0)}function h(m,_){const I=s.newAttributes,L=s.enabledAttributes,k=s.attributeDivisors;I[m]=1,L[m]===0&&(i.enableVertexAttribArray(m),L[m]=1),k[m]!==_&&(i.vertexAttribDivisor(m,_),k[m]=_)}function b(){const m=s.newAttributes,_=s.enabledAttributes;for(let I=0,L=_.length;I<L;I++)_[I]!==m[I]&&(i.disableVertexAttribArray(I),_[I]=0)}function M(m,_,I,L,k,Y,V){V===!0?i.vertexAttribIPointer(m,_,I,k,Y):i.vertexAttribPointer(m,_,I,L,k,Y)}function A(m,_,I,L){y();const k=L.attributes,Y=I.getAttributes(),V=_.defaultAttributeValues;for(const Q in Y){const z=Y[Q];if(z.location>=0){let te=k[Q];if(te===void 0&&(Q==="instanceMatrix"&&m.instanceMatrix&&(te=m.instanceMatrix),Q==="instanceColor"&&m.instanceColor&&(te=m.instanceColor)),te!==void 0){const se=te.normalized,ae=te.itemSize,He=e.get(te);if(He===void 0)continue;const Ve=He.buffer,Z=He.type,ne=He.bytesPerElement,_e=Z===i.INT||Z===i.UNSIGNED_INT||te.gpuType===jo;if(te.isInterleavedBufferAttribute){const fe=te.data,Ne=fe.stride,we=te.offset;if(fe.isInstancedInterleavedBuffer){for(let $e=0;$e<z.locationSize;$e++)h(z.location+$e,fe.meshPerAttribute);m.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let $e=0;$e<z.locationSize;$e++)f(z.location+$e);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let $e=0;$e<z.locationSize;$e++)M(z.location+$e,ae/z.locationSize,Z,se,Ne*ne,(we+ae/z.locationSize*$e)*ne,_e)}else{if(te.isInstancedBufferAttribute){for(let fe=0;fe<z.locationSize;fe++)h(z.location+fe,te.meshPerAttribute);m.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let fe=0;fe<z.locationSize;fe++)f(z.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let fe=0;fe<z.locationSize;fe++)M(z.location+fe,ae/z.locationSize,Z,se,ae*ne,ae/z.locationSize*fe*ne,_e)}}else if(V!==void 0){const se=V[Q];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(z.location,se);break;case 3:i.vertexAttrib3fv(z.location,se);break;case 4:i.vertexAttrib4fv(z.location,se);break;default:i.vertexAttrib1fv(z.location,se)}}}}b()}function C(){w();for(const m in n){const _=n[m];for(const I in _){const L=_[I];for(const k in L)u(L[k].object),delete L[k];delete _[I]}delete n[m]}}function T(m){if(n[m.id]===void 0)return;const _=n[m.id];for(const I in _){const L=_[I];for(const k in L)u(L[k].object),delete L[k];delete _[I]}delete n[m.id]}function v(m){for(const _ in n){const I=n[_];if(I[m.id]===void 0)continue;const L=I[m.id];for(const k in L)u(L[k].object),delete L[k];delete I[m.id]}}function w(){P(),a=!0,s!==r&&(s=r,d(s.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:w,resetDefaultState:P,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:f,disableUnusedAttributes:b}}function Lf(i,e,t){let n;function r(d){n=d}function s(d,u){i.drawArrays(n,d,u),t.update(u,n,1)}function a(d,u,c){c!==0&&(i.drawArraysInstanced(n,d,u,c),t.update(u,n,c))}function o(d,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,u,0,c);let g=0;for(let x=0;x<c;x++)g+=u[x];t.update(g,n,1)}function l(d,u,c,p){if(c===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let x=0;x<d.length;x++)a(d[x],u[x],p[x]);else{g.multiDrawArraysInstancedWEBGL(n,d,0,u,0,p,0,c);let x=0;for(let y=0;y<c;y++)x+=u[y];for(let y=0;y<p.length;y++)t.update(x,n,p[y])}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Df(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(v){return!(v!==en&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const w=v===dr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Mn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&v!==_n&&!w)}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const u=l(d);u!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",u,"instead."),d=u);const c=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(p===!0){const v=e.get("EXT_clip_control");v.clipControlEXT(v.LOWER_LEFT_EXT,v.ZERO_TO_ONE_EXT)}const g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=x>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:d,logarithmicDepthBuffer:c,reverseDepthBuffer:p,maxTextures:g,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:f,maxAttributes:h,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:A,vertexTextures:C,maxSamples:T}}function Uf(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new Pn,o=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,p){const g=c.length!==0||p||n!==0||r;return r=p,n=c.length,g},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(c,p){t=u(c,p,0)},this.setState=function(c,p,g){const x=c.clippingPlanes,y=c.clipIntersection,f=c.clipShadows,h=i.get(c);if(!r||x===null||x.length===0||s&&!f)s?u(null):d();else{const b=s?0:n,M=b*4;let A=h.clippingState||null;l.value=A,A=u(x,p,M,g);for(let C=0;C!==M;++C)A[C]=t[C];h.clippingState=A,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function d(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(c,p,g,x){const y=c!==null?c.length:0;let f=null;if(y!==0){if(f=l.value,x!==!0||f===null){const h=g+y*4,b=p.matrixWorldInverse;o.getNormalMatrix(b),(f===null||f.length<h)&&(f=new Float32Array(h));for(let M=0,A=g;M!==y;++M,A+=4)a.copy(c[M]).applyMatrix4(b,o),a.normal.toArray(f,A),f[A+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,f}}function Nf(i){let e=new WeakMap;function t(a,o){return o===lo?a.mapping=Ni:o===co&&(a.mapping=Fi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===lo||o===co)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const d=new Xd(l.height);return d.fromEquirectangularTexture(i,a),e.set(a,d),a.addEventListener("dispose",r),t(d.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}class jl extends Yl{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=d*this.view.offsetX,a=s+d*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ei=4,Wa=[.125,.215,.35,.446,.526,.582],Kn=20,Vs=new jl,Xa=new ke;let Ws=null,Xs=0,$s=0,qs=!1;const Yn=(1+Math.sqrt(5))/2,vi=1/Yn,$a=[new F(-Yn,vi,0),new F(Yn,vi,0),new F(-vi,0,Yn),new F(vi,0,Yn),new F(0,Yn,-vi),new F(0,Yn,vi),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class qa{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Ws=this._renderer.getRenderTarget(),Xs=this._renderer.getActiveCubeFace(),$s=this._renderer.getActiveMipmapLevel(),qs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ka(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Za(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ws,Xs,$s),this._renderer.xr.enabled=qs,e.scissorTest=!1,Br(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ni||e.mapping===Fi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ws=this._renderer.getRenderTarget(),Xs=this._renderer.getActiveCubeFace(),$s=this._renderer.getActiveMipmapLevel(),qs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:dr,format:en,colorSpace:Bn,depthBuffer:!1},r=Ya(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ya(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ff(s)),this._blurMaterial=Of(s,e,t)}return r}_compileMaterial(e){const t=new q(this._lodPlanes[0],e);this._renderer.compile(t,Vs)}_sceneToCubeUV(e,t,n,r){const o=new $t(90,1,t,n),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,c=u.autoClear,p=u.toneMapping;u.getClearColor(Xa),u.toneMapping=Dn,u.autoClear=!1;const g=new _t({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),x=new q(new Te,g);let y=!1;const f=e.background;f?f.isColor&&(g.color.copy(f),e.background=null,y=!0):(g.color.copy(Xa),y=!0);for(let h=0;h<6;h++){const b=h%3;b===0?(o.up.set(0,l[h],0),o.lookAt(d[h],0,0)):b===1?(o.up.set(0,0,l[h]),o.lookAt(0,d[h],0)):(o.up.set(0,l[h],0),o.lookAt(0,0,d[h]));const M=this._cubeSize;Br(r,b*M,h>2?M:0,M,M),u.setRenderTarget(r),y&&u.render(x,o),u.render(e,o)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=p,u.autoClear=c,e.background=f}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Ni||e.mapping===Fi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ka()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Za());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new q(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Br(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Vs)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=$a[(r-s-1)%$a.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){const l=this._renderer,d=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,c=new q(this._lodPlanes[r],d),p=d.uniforms,g=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*g):2*Math.PI/(2*Kn-1),y=s/x,f=isFinite(s)?1+Math.floor(u*y):Kn;f>Kn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Kn}`);const h=[];let b=0;for(let v=0;v<Kn;++v){const w=v/y,P=Math.exp(-w*w/2);h.push(P),v===0?b+=P:v<f&&(b+=2*P)}for(let v=0;v<h.length;v++)h[v]=h[v]/b;p.envMap.value=e.texture,p.samples.value=f,p.weights.value=h,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:M}=this;p.dTheta.value=x,p.mipInt.value=M-n;const A=this._sizeLods[r],C=3*A*(r>M-Ei?r-M+Ei:0),T=4*(this._cubeSize-A);Br(t,C,T,3*A,2*A),l.setRenderTarget(t),l.render(c,Vs)}}function Ff(i){const e=[],t=[],n=[];let r=i;const s=i-Ei+1+Wa.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>i-Ei?l=Wa[a-i+Ei-1]:a===0&&(l=0),n.push(l);const d=1/(o-2),u=-d,c=1+d,p=[u,u,c,u,c,c,u,u,c,c,u,c],g=6,x=6,y=3,f=2,h=1,b=new Float32Array(y*x*g),M=new Float32Array(f*x*g),A=new Float32Array(h*x*g);for(let T=0;T<g;T++){const v=T%3*2/3-1,w=T>2?0:-1,P=[v,w,0,v+2/3,w,0,v+2/3,w+1,0,v,w,0,v+2/3,w+1,0,v,w+1,0];b.set(P,y*x*T),M.set(p,f*x*T);const m=[T,T,T,T,T,T];A.set(m,h*x*T)}const C=new Tt;C.setAttribute("position",new tn(b,y)),C.setAttribute("uv",new tn(M,f)),C.setAttribute("faceIndex",new tn(A,h)),e.push(C),r>Ei&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ya(i,e,t){const n=new ii(i,e,t);return n.texture.mapping=as,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Br(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Of(i,e,t){const n=new Float32Array(Kn),r=new F(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:Kn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:la(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Za(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:la(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Ka(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:la(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function la(){return`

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
	`}function Bf(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,d=l===lo||l===co,u=l===Ni||l===Fi;if(d||u){let c=e.get(o);const p=c!==void 0?c.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new qa(i)),c=d?t.fromEquirectangular(o,c):t.fromCubemap(o,c),c.texture.pmremVersion=o.pmremVersion,e.set(o,c),c.texture;if(c!==void 0)return c.texture;{const g=o.image;return d&&g&&g.height>0||u&&g&&r(g)?(t===null&&(t=new qa(i)),c=d?t.fromEquirectangular(o):t.fromCubemap(o),c.texture.pmremVersion=o.pmremVersion,e.set(o,c),o.addEventListener("dispose",s),c.texture):null}}}return o}function r(o){let l=0;const d=6;for(let u=0;u<d;u++)o[u]!==void 0&&l++;return l===d}function s(o){const l=o.target;l.removeEventListener("dispose",s);const d=e.get(l);d!==void 0&&(e.delete(l),d.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function zf(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Kr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function kf(i,e,t,n){const r={},s=new WeakMap;function a(c){const p=c.target;p.index!==null&&e.remove(p.index);for(const x in p.attributes)e.remove(p.attributes[x]);for(const x in p.morphAttributes){const y=p.morphAttributes[x];for(let f=0,h=y.length;f<h;f++)e.remove(y[f])}p.removeEventListener("dispose",a),delete r[p.id];const g=s.get(p);g&&(e.remove(g),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(c,p){return r[p.id]===!0||(p.addEventListener("dispose",a),r[p.id]=!0,t.memory.geometries++),p}function l(c){const p=c.attributes;for(const x in p)e.update(p[x],i.ARRAY_BUFFER);const g=c.morphAttributes;for(const x in g){const y=g[x];for(let f=0,h=y.length;f<h;f++)e.update(y[f],i.ARRAY_BUFFER)}}function d(c){const p=[],g=c.index,x=c.attributes.position;let y=0;if(g!==null){const b=g.array;y=g.version;for(let M=0,A=b.length;M<A;M+=3){const C=b[M+0],T=b[M+1],v=b[M+2];p.push(C,T,T,v,v,C)}}else if(x!==void 0){const b=x.array;y=x.version;for(let M=0,A=b.length/3-1;M<A;M+=3){const C=M+0,T=M+1,v=M+2;p.push(C,T,T,v,v,C)}}else return;const f=new(Hl(p)?$l:Xl)(p,1);f.version=y;const h=s.get(c);h&&e.remove(h),s.set(c,f)}function u(c){const p=s.get(c);if(p){const g=c.index;g!==null&&p.version<g.version&&d(c)}else d(c);return s.get(c)}return{get:o,update:l,getWireframeAttribute:u}}function Hf(i,e,t){let n;function r(p){n=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function l(p,g){i.drawElements(n,g,s,p*a),t.update(g,n,1)}function d(p,g,x){x!==0&&(i.drawElementsInstanced(n,g,s,p*a,x),t.update(g,n,x))}function u(p,g,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,s,p,0,x);let f=0;for(let h=0;h<x;h++)f+=g[h];t.update(f,n,1)}function c(p,g,x,y){if(x===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let h=0;h<p.length;h++)d(p[h]/a,g[h],y[h]);else{f.multiDrawElementsInstancedWEBGL(n,g,0,s,p,0,y,0,x);let h=0;for(let b=0;b<x;b++)h+=g[b];for(let b=0;b<y.length;b++)t.update(h,n,y[b])}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=d,this.renderMultiDraw=u,this.renderMultiDrawInstances=c}function Gf(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Vf(i,e,t){const n=new WeakMap,r=new pt;function s(a,o,l){const d=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=u!==void 0?u.length:0;let p=n.get(o);if(p===void 0||p.count!==c){let m=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",m)};var g=m;p!==void 0&&p.texture.dispose();const x=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let A=0;x===!0&&(A=1),y===!0&&(A=2),f===!0&&(A=3);let C=o.attributes.position.count*A,T=1;C>e.maxTextureSize&&(T=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const v=new Float32Array(C*T*4*c),w=new Vl(v,C,T,c);w.type=_n,w.needsUpdate=!0;const P=A*4;for(let _=0;_<c;_++){const I=h[_],L=b[_],k=M[_],Y=C*T*4*_;for(let V=0;V<I.count;V++){const Q=V*P;x===!0&&(r.fromBufferAttribute(I,V),v[Y+Q+0]=r.x,v[Y+Q+1]=r.y,v[Y+Q+2]=r.z,v[Y+Q+3]=0),y===!0&&(r.fromBufferAttribute(L,V),v[Y+Q+4]=r.x,v[Y+Q+5]=r.y,v[Y+Q+6]=r.z,v[Y+Q+7]=0),f===!0&&(r.fromBufferAttribute(k,V),v[Y+Q+8]=r.x,v[Y+Q+9]=r.y,v[Y+Q+10]=r.z,v[Y+Q+11]=k.itemSize===4?r.w:1)}}p={count:c,texture:w,size:new Le(C,T)},n.set(o,p),o.addEventListener("dispose",m)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let x=0;for(let f=0;f<d.length;f++)x+=d[f];const y=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",d)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function Wf(i,e,t,n){let r=new WeakMap;function s(l){const d=n.render.frame,u=l.geometry,c=e.get(l,u);if(r.get(c)!==d&&(e.update(c),r.set(c,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==d&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return c}function a(){r=new WeakMap}function o(l){const d=l.target;d.removeEventListener("dispose",o),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:s,dispose:a}}class Jl extends Pt{constructor(e,t,n,r,s,a,o,l,d,u=Ri){if(u!==Ri&&u!==Bi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ri&&(n=ni),n===void 0&&u===Bi&&(n=Oi),super(null,r,s,a,o,l,u,n,d),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Yt,this.minFilter=l!==void 0?l:Yt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Ql=new Pt,ja=new Jl(1,1),ec=new Vl,tc=new Cd,nc=new Zl,Ja=[],Qa=[],el=new Float32Array(16),tl=new Float32Array(9),nl=new Float32Array(4);function Gi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Ja[r];if(s===void 0&&(s=new Float32Array(r),Ja[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Mt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function St(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ds(i,e){let t=Qa[e];t===void 0&&(t=new Int32Array(e),Qa[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Xf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $f(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2fv(this.addr,e),St(t,e)}}function qf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;i.uniform3fv(this.addr,e),St(t,e)}}function Yf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4fv(this.addr,e),St(t,e)}}function Zf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),St(t,e)}else{if(Mt(t,n))return;nl.set(n),i.uniformMatrix2fv(this.addr,!1,nl),St(t,n)}}function Kf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),St(t,e)}else{if(Mt(t,n))return;tl.set(n),i.uniformMatrix3fv(this.addr,!1,tl),St(t,n)}}function jf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),St(t,e)}else{if(Mt(t,n))return;el.set(n),i.uniformMatrix4fv(this.addr,!1,el),St(t,n)}}function Jf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Qf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2iv(this.addr,e),St(t,e)}}function ep(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;i.uniform3iv(this.addr,e),St(t,e)}}function tp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4iv(this.addr,e),St(t,e)}}function np(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ip(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2uiv(this.addr,e),St(t,e)}}function rp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;i.uniform3uiv(this.addr,e),St(t,e)}}function sp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4uiv(this.addr,e),St(t,e)}}function op(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(ja.compareFunction=kl,s=ja):s=Ql,t.setTexture2D(e||s,r)}function ap(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||tc,r)}function lp(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||nc,r)}function cp(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||ec,r)}function dp(i){switch(i){case 5126:return Xf;case 35664:return $f;case 35665:return qf;case 35666:return Yf;case 35674:return Zf;case 35675:return Kf;case 35676:return jf;case 5124:case 35670:return Jf;case 35667:case 35671:return Qf;case 35668:case 35672:return ep;case 35669:case 35673:return tp;case 5125:return np;case 36294:return ip;case 36295:return rp;case 36296:return sp;case 35678:case 36198:case 36298:case 36306:case 35682:return op;case 35679:case 36299:case 36307:return ap;case 35680:case 36300:case 36308:case 36293:return lp;case 36289:case 36303:case 36311:case 36292:return cp}}function up(i,e){i.uniform1fv(this.addr,e)}function hp(i,e){const t=Gi(e,this.size,2);i.uniform2fv(this.addr,t)}function fp(i,e){const t=Gi(e,this.size,3);i.uniform3fv(this.addr,t)}function pp(i,e){const t=Gi(e,this.size,4);i.uniform4fv(this.addr,t)}function mp(i,e){const t=Gi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function gp(i,e){const t=Gi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function xp(i,e){const t=Gi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _p(i,e){i.uniform1iv(this.addr,e)}function vp(i,e){i.uniform2iv(this.addr,e)}function yp(i,e){i.uniform3iv(this.addr,e)}function Mp(i,e){i.uniform4iv(this.addr,e)}function Sp(i,e){i.uniform1uiv(this.addr,e)}function bp(i,e){i.uniform2uiv(this.addr,e)}function Ep(i,e){i.uniform3uiv(this.addr,e)}function wp(i,e){i.uniform4uiv(this.addr,e)}function Ap(i,e,t){const n=this.cache,r=e.length,s=ds(t,r);Mt(n,s)||(i.uniform1iv(this.addr,s),St(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Ql,s[a])}function Tp(i,e,t){const n=this.cache,r=e.length,s=ds(t,r);Mt(n,s)||(i.uniform1iv(this.addr,s),St(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||tc,s[a])}function Rp(i,e,t){const n=this.cache,r=e.length,s=ds(t,r);Mt(n,s)||(i.uniform1iv(this.addr,s),St(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||nc,s[a])}function Cp(i,e,t){const n=this.cache,r=e.length,s=ds(t,r);Mt(n,s)||(i.uniform1iv(this.addr,s),St(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||ec,s[a])}function Pp(i){switch(i){case 5126:return up;case 35664:return hp;case 35665:return fp;case 35666:return pp;case 35674:return mp;case 35675:return gp;case 35676:return xp;case 5124:case 35670:return _p;case 35667:case 35671:return vp;case 35668:case 35672:return yp;case 35669:case 35673:return Mp;case 5125:return Sp;case 36294:return bp;case 36295:return Ep;case 36296:return wp;case 35678:case 36198:case 36298:case 36306:case 35682:return Ap;case 35679:case 36299:case 36307:return Tp;case 35680:case 36300:case 36308:case 36293:return Rp;case 36289:case 36303:case 36311:case 36292:return Cp}}class Ip{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dp(t.type)}}class Lp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Pp(t.type)}}class Dp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const Ys=/(\w+)(\])?(\[|\.)?/g;function il(i,e){i.seq.push(e),i.map[e.id]=e}function Up(i,e,t){const n=i.name,r=n.length;for(Ys.lastIndex=0;;){const s=Ys.exec(n),a=Ys.lastIndex;let o=s[1];const l=s[2]==="]",d=s[3];if(l&&(o=o|0),d===void 0||d==="["&&a+2===r){il(t,d===void 0?new Ip(o,i,e):new Lp(o,i,e));break}else{let c=t.map[o];c===void 0&&(c=new Dp(o),il(t,c)),t=c}}}class jr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);Up(s,a,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function rl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Np=37297;let Fp=0;function Op(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function Bp(i){const e=nt.getPrimaries(nt.workingColorSpace),t=nt.getPrimaries(i);let n;switch(e===t?n="":e===ts&&t===es?n="LinearDisplayP3ToLinearSRGB":e===es&&t===ts&&(n="LinearSRGBToLinearDisplayP3"),i){case Bn:case ls:return[n,"LinearTransferOETF"];case Xt:case ra:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function sl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Op(i.getShaderSource(e),a)}else return r}function zp(i,e){const t=Bp(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function kp(i,e){let t;switch(e){case nd:t="Linear";break;case id:t="Reinhard";break;case rd:t="Cineon";break;case Rl:t="ACESFilmic";break;case od:t="AgX";break;case ad:t="Neutral";break;case sd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const zr=new F;function Hp(){nt.getLuminanceCoefficients(zr);const i=zr.x.toFixed(4),e=zr.y.toFixed(4),t=zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ir).join(`
`)}function Vp(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Wp(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ir(i){return i!==""}function ol(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function al(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Xp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ho(i){return i.replace(Xp,qp)}const $p=new Map;function qp(i,e){let t=Oe[e];if(t===void 0){const n=$p.get(e);if(n!==void 0)t=Oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ho(t)}const Yp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ll(i){return i.replace(Yp,Zp)}function Zp(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function cl(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Kp(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Al?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Tl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gn&&(e="SHADOWMAP_TYPE_VSM"),e}function jp(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ni:case Fi:e="ENVMAP_TYPE_CUBE";break;case as:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Jp(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Fi:e="ENVMAP_MODE_REFRACTION";break}return e}function Qp(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ko:e="ENVMAP_BLENDING_MULTIPLY";break;case ed:e="ENVMAP_BLENDING_MIX";break;case td:e="ENVMAP_BLENDING_ADD";break}return e}function em(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function tm(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Kp(t),d=jp(t),u=Jp(t),c=Qp(t),p=em(t),g=Gp(t),x=Vp(s),y=r.createProgram();let f,h,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ir).join(`
`),f.length>0&&(f+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ir).join(`
`),h.length>0&&(h+=`
`)):(f=[cl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ir).join(`
`),h=[cl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Dn?"#define TONE_MAPPING":"",t.toneMapping!==Dn?Oe.tonemapping_pars_fragment:"",t.toneMapping!==Dn?kp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,zp("linearToOutputTexel",t.outputColorSpace),Hp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ir).join(`
`)),a=Ho(a),a=ol(a,t),a=al(a,t),o=Ho(o),o=ol(o,t),o=al(o,t),a=ll(a),o=ll(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,f=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,h=["#define varying in",t.glslVersion===Aa?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Aa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const M=b+f+a,A=b+h+o,C=rl(r,r.VERTEX_SHADER,M),T=rl(r,r.FRAGMENT_SHADER,A);r.attachShader(y,C),r.attachShader(y,T),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function v(_){if(i.debug.checkShaderErrors){const I=r.getProgramInfoLog(y).trim(),L=r.getShaderInfoLog(C).trim(),k=r.getShaderInfoLog(T).trim();let Y=!0,V=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,y,C,T);else{const Q=sl(r,C,"vertex"),z=sl(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+I+`
`+Q+`
`+z)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(L===""||k==="")&&(V=!1);V&&(_.diagnostics={runnable:Y,programLog:I,vertexShader:{log:L,prefix:f},fragmentShader:{log:k,prefix:h}})}r.deleteShader(C),r.deleteShader(T),w=new jr(r,y),P=Wp(r,y)}let w;this.getUniforms=function(){return w===void 0&&v(this),w};let P;this.getAttributes=function(){return P===void 0&&v(this),P};let m=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return m===!1&&(m=r.getProgramParameter(y,Np)),m},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fp++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=T,this}let nm=0;class im{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new rm(e),t.set(e,n)),n}}class rm{constructor(e){this.id=nm++,this.code=e,this.usedTimes=0}}function sm(i,e,t,n,r,s,a){const o=new oa,l=new im,d=new Set,u=[],c=r.logarithmicDepthBuffer,p=r.reverseDepthBuffer,g=r.vertexTextures;let x=r.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return d.add(m),m===0?"uv":`uv${m}`}function h(m,_,I,L,k){const Y=L.fog,V=k.geometry,Q=m.isMeshStandardMaterial?L.environment:null,z=(m.isMeshStandardMaterial?t:e).get(m.envMap||Q),te=z&&z.mapping===as?z.image.height:null,se=y[m.type];m.precision!==null&&(x=r.getMaxPrecision(m.precision),x!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",x,"instead."));const ae=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,He=ae!==void 0?ae.length:0;let Ve=0;V.morphAttributes.position!==void 0&&(Ve=1),V.morphAttributes.normal!==void 0&&(Ve=2),V.morphAttributes.color!==void 0&&(Ve=3);let Z,ne,_e,fe;if(se){const Lt=sn[se];Z=Lt.vertexShader,ne=Lt.fragmentShader}else Z=m.vertexShader,ne=m.fragmentShader,l.update(m),_e=l.getVertexShaderID(m),fe=l.getFragmentShaderID(m);const Ne=i.getRenderTarget(),we=k.isInstancedMesh===!0,$e=k.isBatchedMesh===!0,rt=!!m.map,qe=!!m.matcap,D=!!z,Bt=!!m.aoMap,We=!!m.lightMap,Ze=!!m.bumpMap,Re=!!m.normalMap,lt=!!m.displacementMap,De=!!m.emissiveMap,R=!!m.metalnessMap,S=!!m.roughnessMap,H=m.anisotropy>0,j=m.clearcoat>0,ee=m.dispersion>0,K=m.iridescence>0,ye=m.sheen>0,le=m.transmission>0,pe=H&&!!m.anisotropyMap,Ke=j&&!!m.clearcoatMap,ie=j&&!!m.clearcoatNormalMap,me=j&&!!m.clearcoatRoughnessMap,Ce=K&&!!m.iridescenceMap,Pe=K&&!!m.iridescenceThicknessMap,ge=ye&&!!m.sheenColorMap,Xe=ye&&!!m.sheenRoughnessMap,Fe=!!m.specularMap,ot=!!m.specularColorMap,U=!!m.specularIntensityMap,ue=le&&!!m.transmissionMap,$=le&&!!m.thicknessMap,J=!!m.gradientMap,ce=!!m.alphaMap,he=m.alphaTest>0,Ye=!!m.alphaHash,gt=!!m.extensions;let It=Dn;m.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(It=i.toneMapping);const Qe={shaderID:se,shaderType:m.type,shaderName:m.name,vertexShader:Z,fragmentShader:ne,defines:m.defines,customVertexShaderID:_e,customFragmentShaderID:fe,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:x,batching:$e,batchingColor:$e&&k._colorsTexture!==null,instancing:we,instancingColor:we&&k.instanceColor!==null,instancingMorph:we&&k.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:Ne===null?i.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:Bn,alphaToCoverage:!!m.alphaToCoverage,map:rt,matcap:qe,envMap:D,envMapMode:D&&z.mapping,envMapCubeUVHeight:te,aoMap:Bt,lightMap:We,bumpMap:Ze,normalMap:Re,displacementMap:g&&lt,emissiveMap:De,normalMapObjectSpace:Re&&m.normalMapType===ud,normalMapTangentSpace:Re&&m.normalMapType===ia,metalnessMap:R,roughnessMap:S,anisotropy:H,anisotropyMap:pe,clearcoat:j,clearcoatMap:Ke,clearcoatNormalMap:ie,clearcoatRoughnessMap:me,dispersion:ee,iridescence:K,iridescenceMap:Ce,iridescenceThicknessMap:Pe,sheen:ye,sheenColorMap:ge,sheenRoughnessMap:Xe,specularMap:Fe,specularColorMap:ot,specularIntensityMap:U,transmission:le,transmissionMap:ue,thicknessMap:$,gradientMap:J,opaque:m.transparent===!1&&m.blending===Ti&&m.alphaToCoverage===!1,alphaMap:ce,alphaTest:he,alphaHash:Ye,combine:m.combine,mapUv:rt&&f(m.map.channel),aoMapUv:Bt&&f(m.aoMap.channel),lightMapUv:We&&f(m.lightMap.channel),bumpMapUv:Ze&&f(m.bumpMap.channel),normalMapUv:Re&&f(m.normalMap.channel),displacementMapUv:lt&&f(m.displacementMap.channel),emissiveMapUv:De&&f(m.emissiveMap.channel),metalnessMapUv:R&&f(m.metalnessMap.channel),roughnessMapUv:S&&f(m.roughnessMap.channel),anisotropyMapUv:pe&&f(m.anisotropyMap.channel),clearcoatMapUv:Ke&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:ie&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&f(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&f(m.sheenRoughnessMap.channel),specularMapUv:Fe&&f(m.specularMap.channel),specularColorMapUv:ot&&f(m.specularColorMap.channel),specularIntensityMapUv:U&&f(m.specularIntensityMap.channel),transmissionMapUv:ue&&f(m.transmissionMap.channel),thicknessMapUv:$&&f(m.thicknessMap.channel),alphaMapUv:ce&&f(m.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Re||H),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!V.attributes.uv&&(rt||ce),fog:!!Y,useFog:m.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:c,reverseDepthBuffer:p,skinning:k.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:He,morphTextureStride:Ve,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:It,decodeVideoTexture:rt&&m.map.isVideoTexture===!0&&nt.getTransfer(m.map.colorSpace)===dt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ut,flipSided:m.side===Ft,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:gt&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&m.extensions.multiDraw===!0||$e)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Qe.vertexUv1s=d.has(1),Qe.vertexUv2s=d.has(2),Qe.vertexUv3s=d.has(3),d.clear(),Qe}function b(m){const _=[];if(m.shaderID?_.push(m.shaderID):(_.push(m.customVertexShaderID),_.push(m.customFragmentShaderID)),m.defines!==void 0)for(const I in m.defines)_.push(I),_.push(m.defines[I]);return m.isRawShaderMaterial===!1&&(M(_,m),A(_,m),_.push(i.outputColorSpace)),_.push(m.customProgramCacheKey),_.join()}function M(m,_){m.push(_.precision),m.push(_.outputColorSpace),m.push(_.envMapMode),m.push(_.envMapCubeUVHeight),m.push(_.mapUv),m.push(_.alphaMapUv),m.push(_.lightMapUv),m.push(_.aoMapUv),m.push(_.bumpMapUv),m.push(_.normalMapUv),m.push(_.displacementMapUv),m.push(_.emissiveMapUv),m.push(_.metalnessMapUv),m.push(_.roughnessMapUv),m.push(_.anisotropyMapUv),m.push(_.clearcoatMapUv),m.push(_.clearcoatNormalMapUv),m.push(_.clearcoatRoughnessMapUv),m.push(_.iridescenceMapUv),m.push(_.iridescenceThicknessMapUv),m.push(_.sheenColorMapUv),m.push(_.sheenRoughnessMapUv),m.push(_.specularMapUv),m.push(_.specularColorMapUv),m.push(_.specularIntensityMapUv),m.push(_.transmissionMapUv),m.push(_.thicknessMapUv),m.push(_.combine),m.push(_.fogExp2),m.push(_.sizeAttenuation),m.push(_.morphTargetsCount),m.push(_.morphAttributeCount),m.push(_.numDirLights),m.push(_.numPointLights),m.push(_.numSpotLights),m.push(_.numSpotLightMaps),m.push(_.numHemiLights),m.push(_.numRectAreaLights),m.push(_.numDirLightShadows),m.push(_.numPointLightShadows),m.push(_.numSpotLightShadows),m.push(_.numSpotLightShadowsWithMaps),m.push(_.numLightProbes),m.push(_.shadowMapType),m.push(_.toneMapping),m.push(_.numClippingPlanes),m.push(_.numClipIntersection),m.push(_.depthPacking)}function A(m,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),m.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.alphaToCoverage&&o.enable(20),m.push(o.mask)}function C(m){const _=y[m.type];let I;if(_){const L=sn[_];I=Hd.clone(L.uniforms)}else I=m.uniforms;return I}function T(m,_){let I;for(let L=0,k=u.length;L<k;L++){const Y=u[L];if(Y.cacheKey===_){I=Y,++I.usedTimes;break}}return I===void 0&&(I=new tm(i,_,m,s),u.push(I)),I}function v(m){if(--m.usedTimes===0){const _=u.indexOf(m);u[_]=u[u.length-1],u.pop(),m.destroy()}}function w(m){l.remove(m)}function P(){l.dispose()}return{getParameters:h,getProgramCacheKey:b,getUniforms:C,acquireProgram:T,releaseProgram:v,releaseShaderCache:w,programs:u,dispose:P}}function om(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function am(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function dl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ul(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(c,p,g,x,y,f){let h=i[e];return h===void 0?(h={id:c.id,object:c,geometry:p,material:g,groupOrder:x,renderOrder:c.renderOrder,z:y,group:f},i[e]=h):(h.id=c.id,h.object=c,h.geometry=p,h.material=g,h.groupOrder=x,h.renderOrder=c.renderOrder,h.z=y,h.group=f),e++,h}function o(c,p,g,x,y,f){const h=a(c,p,g,x,y,f);g.transmission>0?n.push(h):g.transparent===!0?r.push(h):t.push(h)}function l(c,p,g,x,y,f){const h=a(c,p,g,x,y,f);g.transmission>0?n.unshift(h):g.transparent===!0?r.unshift(h):t.unshift(h)}function d(c,p){t.length>1&&t.sort(c||am),n.length>1&&n.sort(p||dl),r.length>1&&r.sort(p||dl)}function u(){for(let c=e,p=i.length;c<p;c++){const g=i[c];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:u,sort:d}}function lm(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new ul,i.set(n,[a])):r>=s.length?(a=new ul,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function cm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new ke};break;case"SpotLight":t={position:new F,direction:new F,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function dm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let um=0;function hm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function fm(i){const e=new cm,t=dm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new F);const r=new F,s=new ut,a=new ut;function o(d){let u=0,c=0,p=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let g=0,x=0,y=0,f=0,h=0,b=0,M=0,A=0,C=0,T=0,v=0;d.sort(hm);for(let P=0,m=d.length;P<m;P++){const _=d[P],I=_.color,L=_.intensity,k=_.distance,Y=_.shadow&&_.shadow.map?_.shadow.map.texture:null;if(_.isAmbientLight)u+=I.r*L,c+=I.g*L,p+=I.b*L;else if(_.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(_.sh.coefficients[V],L);v++}else if(_.isDirectionalLight){const V=e.get(_);if(V.color.copy(_.color).multiplyScalar(_.intensity),_.castShadow){const Q=_.shadow,z=t.get(_);z.shadowIntensity=Q.intensity,z.shadowBias=Q.bias,z.shadowNormalBias=Q.normalBias,z.shadowRadius=Q.radius,z.shadowMapSize=Q.mapSize,n.directionalShadow[g]=z,n.directionalShadowMap[g]=Y,n.directionalShadowMatrix[g]=_.shadow.matrix,b++}n.directional[g]=V,g++}else if(_.isSpotLight){const V=e.get(_);V.position.setFromMatrixPosition(_.matrixWorld),V.color.copy(I).multiplyScalar(L),V.distance=k,V.coneCos=Math.cos(_.angle),V.penumbraCos=Math.cos(_.angle*(1-_.penumbra)),V.decay=_.decay,n.spot[y]=V;const Q=_.shadow;if(_.map&&(n.spotLightMap[C]=_.map,C++,Q.updateMatrices(_),_.castShadow&&T++),n.spotLightMatrix[y]=Q.matrix,_.castShadow){const z=t.get(_);z.shadowIntensity=Q.intensity,z.shadowBias=Q.bias,z.shadowNormalBias=Q.normalBias,z.shadowRadius=Q.radius,z.shadowMapSize=Q.mapSize,n.spotShadow[y]=z,n.spotShadowMap[y]=Y,A++}y++}else if(_.isRectAreaLight){const V=e.get(_);V.color.copy(I).multiplyScalar(L),V.halfWidth.set(_.width*.5,0,0),V.halfHeight.set(0,_.height*.5,0),n.rectArea[f]=V,f++}else if(_.isPointLight){const V=e.get(_);if(V.color.copy(_.color).multiplyScalar(_.intensity),V.distance=_.distance,V.decay=_.decay,_.castShadow){const Q=_.shadow,z=t.get(_);z.shadowIntensity=Q.intensity,z.shadowBias=Q.bias,z.shadowNormalBias=Q.normalBias,z.shadowRadius=Q.radius,z.shadowMapSize=Q.mapSize,z.shadowCameraNear=Q.camera.near,z.shadowCameraFar=Q.camera.far,n.pointShadow[x]=z,n.pointShadowMap[x]=Y,n.pointShadowMatrix[x]=_.shadow.matrix,M++}n.point[x]=V,x++}else if(_.isHemisphereLight){const V=e.get(_);V.skyColor.copy(_.color).multiplyScalar(L),V.groundColor.copy(_.groundColor).multiplyScalar(L),n.hemi[h]=V,h++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=c,n.ambient[2]=p;const w=n.hash;(w.directionalLength!==g||w.pointLength!==x||w.spotLength!==y||w.rectAreaLength!==f||w.hemiLength!==h||w.numDirectionalShadows!==b||w.numPointShadows!==M||w.numSpotShadows!==A||w.numSpotMaps!==C||w.numLightProbes!==v)&&(n.directional.length=g,n.spot.length=y,n.rectArea.length=f,n.point.length=x,n.hemi.length=h,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=A,n.spotShadowMap.length=A,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=A+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=v,w.directionalLength=g,w.pointLength=x,w.spotLength=y,w.rectAreaLength=f,w.hemiLength=h,w.numDirectionalShadows=b,w.numPointShadows=M,w.numSpotShadows=A,w.numSpotMaps=C,w.numLightProbes=v,n.version=um++)}function l(d,u){let c=0,p=0,g=0,x=0,y=0;const f=u.matrixWorldInverse;for(let h=0,b=d.length;h<b;h++){const M=d[h];if(M.isDirectionalLight){const A=n.directional[c];A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(f),c++}else if(M.isSpotLight){const A=n.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(f),A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(f),g++}else if(M.isRectAreaLight){const A=n.rectArea[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(f),a.identity(),s.copy(M.matrixWorld),s.premultiply(f),a.extractRotation(s),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){const A=n.point[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){const A=n.hemi[y];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(f),y++}}}return{setup:o,setupView:l,state:n}}function hl(i){const e=new fm(i),t=[],n=[];function r(u){d.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const d={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:d,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function pm(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new hl(i),e.set(r,[o])):s>=a.length?(o=new hl(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class mm extends zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class gm extends zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const xm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_m=`uniform sampler2D shadow_pass;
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
}`;function vm(i,e,t){let n=new aa;const r=new Le,s=new Le,a=new pt,o=new mm({depthPacking:dd}),l=new gm,d={},u=t.maxTextureSize,c={[Nn]:Ft,[Ft]:Nn,[Ut]:Ut},p=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:xm,fragmentShader:_m}),g=p.clone();g.defines.HORIZONTAL_PASS=1;const x=new Tt;x.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new q(x,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Al;let h=this.type;this.render=function(T,v,w){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;const P=i.getRenderTarget(),m=i.getActiveCubeFace(),_=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Ln),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const L=h!==gn&&this.type===gn,k=h===gn&&this.type!==gn;for(let Y=0,V=T.length;Y<V;Y++){const Q=T[Y],z=Q.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const te=z.getFrameExtents();if(r.multiply(te),s.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/te.x),r.x=s.x*te.x,z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/te.y),r.y=s.y*te.y,z.mapSize.y=s.y)),z.map===null||L===!0||k===!0){const ae=this.type!==gn?{minFilter:Yt,magFilter:Yt}:{};z.map!==null&&z.map.dispose(),z.map=new ii(r.x,r.y,ae),z.map.texture.name=Q.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();const se=z.getViewportCount();for(let ae=0;ae<se;ae++){const He=z.getViewport(ae);a.set(s.x*He.x,s.y*He.y,s.x*He.z,s.y*He.w),I.viewport(a),z.updateMatrices(Q,ae),n=z.getFrustum(),A(v,w,z.camera,Q,this.type)}z.isPointLightShadow!==!0&&this.type===gn&&b(z,w),z.needsUpdate=!1}h=this.type,f.needsUpdate=!1,i.setRenderTarget(P,m,_)};function b(T,v){const w=e.update(y);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,g.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ii(r.x,r.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(v,null,w,p,y,null),g.uniforms.shadow_pass.value=T.mapPass.texture,g.uniforms.resolution.value=T.mapSize,g.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(v,null,w,g,y,null)}function M(T,v,w,P){let m=null;const _=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(_!==void 0)m=_;else if(m=w.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0){const I=m.uuid,L=v.uuid;let k=d[I];k===void 0&&(k={},d[I]=k);let Y=k[L];Y===void 0&&(Y=m.clone(),k[L]=Y,v.addEventListener("dispose",C)),m=Y}if(m.visible=v.visible,m.wireframe=v.wireframe,P===gn?m.side=v.shadowSide!==null?v.shadowSide:v.side:m.side=v.shadowSide!==null?v.shadowSide:c[v.side],m.alphaMap=v.alphaMap,m.alphaTest=v.alphaTest,m.map=v.map,m.clipShadows=v.clipShadows,m.clippingPlanes=v.clippingPlanes,m.clipIntersection=v.clipIntersection,m.displacementMap=v.displacementMap,m.displacementScale=v.displacementScale,m.displacementBias=v.displacementBias,m.wireframeLinewidth=v.wireframeLinewidth,m.linewidth=v.linewidth,w.isPointLight===!0&&m.isMeshDistanceMaterial===!0){const I=i.properties.get(m);I.light=w}return m}function A(T,v,w,P,m){if(T.visible===!1)return;if(T.layers.test(v.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&m===gn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);const L=e.update(T),k=T.material;if(Array.isArray(k)){const Y=L.groups;for(let V=0,Q=Y.length;V<Q;V++){const z=Y[V],te=k[z.materialIndex];if(te&&te.visible){const se=M(T,te,P,m);T.onBeforeShadow(i,T,v,w,L,se,z),i.renderBufferDirect(w,null,L,se,T,z),T.onAfterShadow(i,T,v,w,L,se,z)}}}else if(k.visible){const Y=M(T,k,P,m);T.onBeforeShadow(i,T,v,w,L,Y,null),i.renderBufferDirect(w,null,L,Y,T,null),T.onAfterShadow(i,T,v,w,L,Y,null)}}const I=T.children;for(let L=0,k=I.length;L<k;L++)A(I[L],v,w,P,m)}function C(T){T.target.removeEventListener("dispose",C);for(const w in d){const P=d[w],m=T.target.uuid;m in P&&(P[m].dispose(),delete P[m])}}}const ym={[to]:no,[io]:oo,[ro]:ao,[Ui]:so,[no]:to,[oo]:io,[ao]:ro,[so]:Ui};function Mm(i){function e(){let U=!1;const ue=new pt;let $=null;const J=new pt(0,0,0,0);return{setMask:function(ce){$!==ce&&!U&&(i.colorMask(ce,ce,ce,ce),$=ce)},setLocked:function(ce){U=ce},setClear:function(ce,he,Ye,gt,It){It===!0&&(ce*=gt,he*=gt,Ye*=gt),ue.set(ce,he,Ye,gt),J.equals(ue)===!1&&(i.clearColor(ce,he,Ye,gt),J.copy(ue))},reset:function(){U=!1,$=null,J.set(-1,0,0,0)}}}function t(){let U=!1,ue=!1,$=null,J=null,ce=null;return{setReversed:function(he){ue=he},setTest:function(he){he?_e(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(he){$!==he&&!U&&(i.depthMask(he),$=he)},setFunc:function(he){if(ue&&(he=ym[he]),J!==he){switch(he){case to:i.depthFunc(i.NEVER);break;case no:i.depthFunc(i.ALWAYS);break;case io:i.depthFunc(i.LESS);break;case Ui:i.depthFunc(i.LEQUAL);break;case ro:i.depthFunc(i.EQUAL);break;case so:i.depthFunc(i.GEQUAL);break;case oo:i.depthFunc(i.GREATER);break;case ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=he}},setLocked:function(he){U=he},setClear:function(he){ce!==he&&(i.clearDepth(he),ce=he)},reset:function(){U=!1,$=null,J=null,ce=null}}}function n(){let U=!1,ue=null,$=null,J=null,ce=null,he=null,Ye=null,gt=null,It=null;return{setTest:function(Qe){U||(Qe?_e(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(Qe){ue!==Qe&&!U&&(i.stencilMask(Qe),ue=Qe)},setFunc:function(Qe,Lt,dn){($!==Qe||J!==Lt||ce!==dn)&&(i.stencilFunc(Qe,Lt,dn),$=Qe,J=Lt,ce=dn)},setOp:function(Qe,Lt,dn){(he!==Qe||Ye!==Lt||gt!==dn)&&(i.stencilOp(Qe,Lt,dn),he=Qe,Ye=Lt,gt=dn)},setLocked:function(Qe){U=Qe},setClear:function(Qe){It!==Qe&&(i.clearStencil(Qe),It=Qe)},reset:function(){U=!1,ue=null,$=null,J=null,ce=null,he=null,Ye=null,gt=null,It=null}}}const r=new e,s=new t,a=new n,o=new WeakMap,l=new WeakMap;let d={},u={},c=new WeakMap,p=[],g=null,x=!1,y=null,f=null,h=null,b=null,M=null,A=null,C=null,T=new ke(0,0,0),v=0,w=!1,P=null,m=null,_=null,I=null,L=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,V=0;const Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(Q)[1]),Y=V>=1):Q.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),Y=V>=2);let z=null,te={};const se=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),He=new pt().fromArray(se),Ve=new pt().fromArray(ae);function Z(U,ue,$,J){const ce=new Uint8Array(4),he=i.createTexture();i.bindTexture(U,he),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<$;Ye++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(ue+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return he}const ne={};ne[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),_e(i.DEPTH_TEST),s.setFunc(Ui),We(!1),Ze(Ma),_e(i.CULL_FACE),D(Ln);function _e(U){d[U]!==!0&&(i.enable(U),d[U]=!0)}function fe(U){d[U]!==!1&&(i.disable(U),d[U]=!1)}function Ne(U,ue){return u[U]!==ue?(i.bindFramebuffer(U,ue),u[U]=ue,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ue),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function we(U,ue){let $=p,J=!1;if(U){$=c.get(ue),$===void 0&&($=[],c.set(ue,$));const ce=U.textures;if($.length!==ce.length||$[0]!==i.COLOR_ATTACHMENT0){for(let he=0,Ye=ce.length;he<Ye;he++)$[he]=i.COLOR_ATTACHMENT0+he;$.length=ce.length,J=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,J=!0);J&&i.drawBuffers($)}function $e(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const rt={[Zn]:i.FUNC_ADD,[Oc]:i.FUNC_SUBTRACT,[Bc]:i.FUNC_REVERSE_SUBTRACT};rt[zc]=i.MIN,rt[kc]=i.MAX;const qe={[Hc]:i.ZERO,[Gc]:i.ONE,[Vc]:i.SRC_COLOR,[Qs]:i.SRC_ALPHA,[Zc]:i.SRC_ALPHA_SATURATE,[qc]:i.DST_COLOR,[Xc]:i.DST_ALPHA,[Wc]:i.ONE_MINUS_SRC_COLOR,[eo]:i.ONE_MINUS_SRC_ALPHA,[Yc]:i.ONE_MINUS_DST_COLOR,[$c]:i.ONE_MINUS_DST_ALPHA,[Kc]:i.CONSTANT_COLOR,[jc]:i.ONE_MINUS_CONSTANT_COLOR,[Jc]:i.CONSTANT_ALPHA,[Qc]:i.ONE_MINUS_CONSTANT_ALPHA};function D(U,ue,$,J,ce,he,Ye,gt,It,Qe){if(U===Ln){x===!0&&(fe(i.BLEND),x=!1);return}if(x===!1&&(_e(i.BLEND),x=!0),U!==Fc){if(U!==y||Qe!==w){if((f!==Zn||M!==Zn)&&(i.blendEquation(i.FUNC_ADD),f=Zn,M=Zn),Qe)switch(U){case Ti:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sa:i.blendFunc(i.ONE,i.ONE);break;case ba:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ea:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ti:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sa:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ba:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ea:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}h=null,b=null,A=null,C=null,T.set(0,0,0),v=0,y=U,w=Qe}return}ce=ce||ue,he=he||$,Ye=Ye||J,(ue!==f||ce!==M)&&(i.blendEquationSeparate(rt[ue],rt[ce]),f=ue,M=ce),($!==h||J!==b||he!==A||Ye!==C)&&(i.blendFuncSeparate(qe[$],qe[J],qe[he],qe[Ye]),h=$,b=J,A=he,C=Ye),(gt.equals(T)===!1||It!==v)&&(i.blendColor(gt.r,gt.g,gt.b,It),T.copy(gt),v=It),y=U,w=!1}function Bt(U,ue){U.side===Ut?fe(i.CULL_FACE):_e(i.CULL_FACE);let $=U.side===Ft;ue&&($=!$),We($),U.blending===Ti&&U.transparent===!1?D(Ln):D(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),r.setMask(U.colorWrite);const J=U.stencilWrite;a.setTest(J),J&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),lt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function We(U){P!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),P=U)}function Ze(U){U!==Uc?(_e(i.CULL_FACE),U!==m&&(U===Ma?i.cullFace(i.BACK):U===Nc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),m=U}function Re(U){U!==_&&(Y&&i.lineWidth(U),_=U)}function lt(U,ue,$){U?(_e(i.POLYGON_OFFSET_FILL),(I!==ue||L!==$)&&(i.polygonOffset(ue,$),I=ue,L=$)):fe(i.POLYGON_OFFSET_FILL)}function De(U){U?_e(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function R(U){U===void 0&&(U=i.TEXTURE0+k-1),z!==U&&(i.activeTexture(U),z=U)}function S(U,ue,$){$===void 0&&(z===null?$=i.TEXTURE0+k-1:$=z);let J=te[$];J===void 0&&(J={type:void 0,texture:void 0},te[$]=J),(J.type!==U||J.texture!==ue)&&(z!==$&&(i.activeTexture($),z=$),i.bindTexture(U,ue||ne[U]),J.type=U,J.texture=ue)}function H(){const U=te[z];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function le(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ke(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(U){He.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),He.copy(U))}function ge(U){Ve.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Ve.copy(U))}function Xe(U,ue){let $=l.get(ue);$===void 0&&($=new WeakMap,l.set(ue,$));let J=$.get(U);J===void 0&&(J=i.getUniformBlockIndex(ue,U.name),$.set(U,J))}function Fe(U,ue){const J=l.get(ue).get(U);o.get(ue)!==J&&(i.uniformBlockBinding(ue,J,U.__bindingPointIndex),o.set(ue,J))}function ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},z=null,te={},u={},c=new WeakMap,p=[],g=null,x=!1,y=null,f=null,h=null,b=null,M=null,A=null,C=null,T=new ke(0,0,0),v=0,w=!1,P=null,m=null,_=null,I=null,L=null,He.set(0,0,i.canvas.width,i.canvas.height),Ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),a.reset()}return{buffers:{color:r,depth:s,stencil:a},enable:_e,disable:fe,bindFramebuffer:Ne,drawBuffers:we,useProgram:$e,setBlending:D,setMaterial:Bt,setFlipSided:We,setCullFace:Ze,setLineWidth:Re,setPolygonOffset:lt,setScissorTest:De,activeTexture:R,bindTexture:S,unbindTexture:H,compressedTexImage2D:j,compressedTexImage3D:ee,texImage2D:me,texImage3D:Ce,updateUBOMapping:Xe,uniformBlockBinding:Fe,texStorage2D:Ke,texStorage3D:ie,texSubImage2D:K,texSubImage3D:ye,compressedTexSubImage2D:le,compressedTexSubImage3D:pe,scissor:Pe,viewport:ge,reset:ot}}function fl(i,e,t,n){const r=Sm(n);switch(t){case Dl:return i*e;case Nl:return i*e;case Fl:return i*e*2;case Ol:return i*e/r.components*r.byteLength;case ea:return i*e/r.components*r.byteLength;case Bl:return i*e*2/r.components*r.byteLength;case ta:return i*e*2/r.components*r.byteLength;case Ul:return i*e*3/r.components*r.byteLength;case en:return i*e*4/r.components*r.byteLength;case na:return i*e*4/r.components*r.byteLength;case Xr:case $r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qr:case Yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case po:case go:return Math.max(i,16)*Math.max(e,8)/4;case fo:case mo:return Math.max(i,8)*Math.max(e,8)/2;case xo:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case So:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case bo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case To:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Co:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Po:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Io:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Lo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Do:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Zr:case Uo:case No:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zl:case Fo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Oo:case Bo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sm(i){switch(i){case Mn:case Pl:return{byteLength:1,components:1};case ar:case Il:case dr:return{byteLength:2,components:1};case Jo:case Qo:return{byteLength:2,components:4};case ni:case jo:case _n:return{byteLength:4,components:1};case Ll:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function bm(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Le,u=new WeakMap;let c;const p=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,S){return g?new OffscreenCanvas(R,S):is("canvas")}function y(R,S,H){let j=1;const ee=De(R);if((ee.width>H||ee.height>H)&&(j=H/Math.max(ee.width,ee.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const K=Math.floor(j*ee.width),ye=Math.floor(j*ee.height);c===void 0&&(c=x(K,ye));const le=S?x(K,ye):c;return le.width=K,le.height=ye,le.getContext("2d").drawImage(R,0,0,K,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+K+"x"+ye+")."),le}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function f(R){return R.generateMipmaps&&R.minFilter!==Yt&&R.minFilter!==Qt}function h(R){i.generateMipmap(R)}function b(R,S,H,j,ee=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=S;if(S===i.RED&&(H===i.FLOAT&&(K=i.R32F),H===i.HALF_FLOAT&&(K=i.R16F),H===i.UNSIGNED_BYTE&&(K=i.R8)),S===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.R8UI),H===i.UNSIGNED_SHORT&&(K=i.R16UI),H===i.UNSIGNED_INT&&(K=i.R32UI),H===i.BYTE&&(K=i.R8I),H===i.SHORT&&(K=i.R16I),H===i.INT&&(K=i.R32I)),S===i.RG&&(H===i.FLOAT&&(K=i.RG32F),H===i.HALF_FLOAT&&(K=i.RG16F),H===i.UNSIGNED_BYTE&&(K=i.RG8)),S===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RG8UI),H===i.UNSIGNED_SHORT&&(K=i.RG16UI),H===i.UNSIGNED_INT&&(K=i.RG32UI),H===i.BYTE&&(K=i.RG8I),H===i.SHORT&&(K=i.RG16I),H===i.INT&&(K=i.RG32I)),S===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGB8UI),H===i.UNSIGNED_SHORT&&(K=i.RGB16UI),H===i.UNSIGNED_INT&&(K=i.RGB32UI),H===i.BYTE&&(K=i.RGB8I),H===i.SHORT&&(K=i.RGB16I),H===i.INT&&(K=i.RGB32I)),S===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),H===i.UNSIGNED_INT&&(K=i.RGBA32UI),H===i.BYTE&&(K=i.RGBA8I),H===i.SHORT&&(K=i.RGBA16I),H===i.INT&&(K=i.RGBA32I)),S===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),S===i.RGBA){const ye=ee?Qr:nt.getTransfer(j);H===i.FLOAT&&(K=i.RGBA32F),H===i.HALF_FLOAT&&(K=i.RGBA16F),H===i.UNSIGNED_BYTE&&(K=ye===dt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function M(R,S){let H;return R?S===null||S===ni||S===Oi?H=i.DEPTH24_STENCIL8:S===_n?H=i.DEPTH32F_STENCIL8:S===ar&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ni||S===Oi?H=i.DEPTH_COMPONENT24:S===_n?H=i.DEPTH_COMPONENT32F:S===ar&&(H=i.DEPTH_COMPONENT16),H}function A(R,S){return f(R)===!0||R.isFramebufferTexture&&R.minFilter!==Yt&&R.minFilter!==Qt?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function C(R){const S=R.target;S.removeEventListener("dispose",C),v(S),S.isVideoTexture&&u.delete(S)}function T(R){const S=R.target;S.removeEventListener("dispose",T),P(S)}function v(R){const S=n.get(R);if(S.__webglInit===void 0)return;const H=R.source,j=p.get(H);if(j){const ee=j[S.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&w(R),Object.keys(j).length===0&&p.delete(H)}n.remove(R)}function w(R){const S=n.get(R);i.deleteTexture(S.__webglTexture);const H=R.source,j=p.get(H);delete j[S.__cacheKey],a.memory.textures--}function P(R){const S=n.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let ee=0;ee<S.__webglFramebuffer[j].length;ee++)i.deleteFramebuffer(S.__webglFramebuffer[j][ee]);else i.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)i.deleteFramebuffer(S.__webglFramebuffer[j]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const H=R.textures;for(let j=0,ee=H.length;j<ee;j++){const K=n.get(H[j]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(H[j])}n.remove(R)}let m=0;function _(){m=0}function I(){const R=m;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),m+=1,R}function L(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function k(R,S){const H=n.get(R);if(R.isVideoTexture&&Re(R),R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){const j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ve(H,R,S);return}}t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+S)}function Y(R,S){const H=n.get(R);if(R.version>0&&H.__version!==R.version){Ve(H,R,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+S)}function V(R,S){const H=n.get(R);if(R.version>0&&H.__version!==R.version){Ve(H,R,S);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+S)}function Q(R,S){const H=n.get(R);if(R.version>0&&H.__version!==R.version){Z(H,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+S)}const z={[uo]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[ho]:i.MIRRORED_REPEAT},te={[Yt]:i.NEAREST,[ld]:i.NEAREST_MIPMAP_NEAREST,[vr]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[vs]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},se={[hd]:i.NEVER,[_d]:i.ALWAYS,[fd]:i.LESS,[kl]:i.LEQUAL,[pd]:i.EQUAL,[xd]:i.GEQUAL,[md]:i.GREATER,[gd]:i.NOTEQUAL};function ae(R,S){if(S.type===_n&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Qt||S.magFilter===vs||S.magFilter===vr||S.magFilter===Qn||S.minFilter===Qt||S.minFilter===vs||S.minFilter===vr||S.minFilter===Qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,z[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,z[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,z[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,te[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,te[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,se[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Yt||S.minFilter!==vr&&S.minFilter!==Qn||S.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function He(R,S){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",C));const j=S.source;let ee=p.get(j);ee===void 0&&(ee={},p.set(j,ee));const K=L(S);if(K!==R.__cacheKey){ee[K]===void 0&&(ee[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ee[K].usedTimes++;const ye=ee[R.__cacheKey];ye!==void 0&&(ee[R.__cacheKey].usedTimes--,ye.usedTimes===0&&w(S)),R.__cacheKey=K,R.__webglTexture=ee[K].texture}return H}function Ve(R,S,H){let j=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=i.TEXTURE_3D);const ee=He(R,S),K=S.source;t.bindTexture(j,R.__webglTexture,i.TEXTURE0+H);const ye=n.get(K);if(K.version!==ye.__version||ee===!0){t.activeTexture(i.TEXTURE0+H);const le=nt.getPrimaries(nt.workingColorSpace),pe=S.colorSpace===In?null:nt.getPrimaries(S.colorSpace),Ke=S.colorSpace===In||le===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let ie=y(S.image,!1,r.maxTextureSize);ie=lt(S,ie);const me=s.convert(S.format,S.colorSpace),Ce=s.convert(S.type);let Pe=b(S.internalFormat,me,Ce,S.colorSpace,S.isVideoTexture);ae(j,S);let ge;const Xe=S.mipmaps,Fe=S.isVideoTexture!==!0,ot=ye.__version===void 0||ee===!0,U=K.dataReady,ue=A(S,ie);if(S.isDepthTexture)Pe=M(S.format===Bi,S.type),ot&&(Fe?t.texStorage2D(i.TEXTURE_2D,1,Pe,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,Pe,ie.width,ie.height,0,me,Ce,null));else if(S.isDataTexture)if(Xe.length>0){Fe&&ot&&t.texStorage2D(i.TEXTURE_2D,ue,Pe,Xe[0].width,Xe[0].height);for(let $=0,J=Xe.length;$<J;$++)ge=Xe[$],Fe?U&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,ge.width,ge.height,me,Ce,ge.data):t.texImage2D(i.TEXTURE_2D,$,Pe,ge.width,ge.height,0,me,Ce,ge.data);S.generateMipmaps=!1}else Fe?(ot&&t.texStorage2D(i.TEXTURE_2D,ue,Pe,ie.width,ie.height),U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie.width,ie.height,me,Ce,ie.data)):t.texImage2D(i.TEXTURE_2D,0,Pe,ie.width,ie.height,0,me,Ce,ie.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Fe&&ot&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Pe,Xe[0].width,Xe[0].height,ie.depth);for(let $=0,J=Xe.length;$<J;$++)if(ge=Xe[$],S.format!==en)if(me!==null)if(Fe){if(U)if(S.layerUpdates.size>0){const ce=fl(ge.width,ge.height,S.format,S.type);for(const he of S.layerUpdates){const Ye=ge.data.subarray(he*ce/ge.data.BYTES_PER_ELEMENT,(he+1)*ce/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,he,ge.width,ge.height,1,me,Ye,0,0)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,ge.width,ge.height,ie.depth,me,ge.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Pe,ge.width,ge.height,ie.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,ge.width,ge.height,ie.depth,me,Ce,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,$,Pe,ge.width,ge.height,ie.depth,0,me,Ce,ge.data)}else{Fe&&ot&&t.texStorage2D(i.TEXTURE_2D,ue,Pe,Xe[0].width,Xe[0].height);for(let $=0,J=Xe.length;$<J;$++)ge=Xe[$],S.format!==en?me!==null?Fe?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,ge.width,ge.height,me,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,$,Pe,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?U&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,ge.width,ge.height,me,Ce,ge.data):t.texImage2D(i.TEXTURE_2D,$,Pe,ge.width,ge.height,0,me,Ce,ge.data)}else if(S.isDataArrayTexture)if(Fe){if(ot&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Pe,ie.width,ie.height,ie.depth),U)if(S.layerUpdates.size>0){const $=fl(ie.width,ie.height,S.format,S.type);for(const J of S.layerUpdates){const ce=ie.data.subarray(J*$/ie.data.BYTES_PER_ELEMENT,(J+1)*$/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,ie.width,ie.height,1,me,Ce,ce)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,me,Ce,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Pe,ie.width,ie.height,ie.depth,0,me,Ce,ie.data);else if(S.isData3DTexture)Fe?(ot&&t.texStorage3D(i.TEXTURE_3D,ue,Pe,ie.width,ie.height,ie.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,me,Ce,ie.data)):t.texImage3D(i.TEXTURE_3D,0,Pe,ie.width,ie.height,ie.depth,0,me,Ce,ie.data);else if(S.isFramebufferTexture){if(ot)if(Fe)t.texStorage2D(i.TEXTURE_2D,ue,Pe,ie.width,ie.height);else{let $=ie.width,J=ie.height;for(let ce=0;ce<ue;ce++)t.texImage2D(i.TEXTURE_2D,ce,Pe,$,J,0,me,Ce,null),$>>=1,J>>=1}}else if(Xe.length>0){if(Fe&&ot){const $=De(Xe[0]);t.texStorage2D(i.TEXTURE_2D,ue,Pe,$.width,$.height)}for(let $=0,J=Xe.length;$<J;$++)ge=Xe[$],Fe?U&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,me,Ce,ge):t.texImage2D(i.TEXTURE_2D,$,Pe,me,Ce,ge);S.generateMipmaps=!1}else if(Fe){if(ot){const $=De(ie);t.texStorage2D(i.TEXTURE_2D,ue,Pe,$.width,$.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Ce,ie)}else t.texImage2D(i.TEXTURE_2D,0,Pe,me,Ce,ie);f(S)&&h(j),ye.__version=K.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Z(R,S,H){if(S.image.length!==6)return;const j=He(R,S),ee=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);const K=n.get(ee);if(ee.version!==K.__version||j===!0){t.activeTexture(i.TEXTURE0+H);const ye=nt.getPrimaries(nt.workingColorSpace),le=S.colorSpace===In?null:nt.getPrimaries(S.colorSpace),pe=S.colorSpace===In||ye===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const Ke=S.isCompressedTexture||S.image[0].isCompressedTexture,ie=S.image[0]&&S.image[0].isDataTexture,me=[];for(let J=0;J<6;J++)!Ke&&!ie?me[J]=y(S.image[J],!0,r.maxCubemapSize):me[J]=ie?S.image[J].image:S.image[J],me[J]=lt(S,me[J]);const Ce=me[0],Pe=s.convert(S.format,S.colorSpace),ge=s.convert(S.type),Xe=b(S.internalFormat,Pe,ge,S.colorSpace),Fe=S.isVideoTexture!==!0,ot=K.__version===void 0||j===!0,U=ee.dataReady;let ue=A(S,Ce);ae(i.TEXTURE_CUBE_MAP,S);let $;if(Ke){Fe&&ot&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Xe,Ce.width,Ce.height);for(let J=0;J<6;J++){$=me[J].mipmaps;for(let ce=0;ce<$.length;ce++){const he=$[ce];S.format!==en?Pe!==null?Fe?U&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ce,0,0,he.width,he.height,Pe,he.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ce,Xe,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ce,0,0,he.width,he.height,Pe,ge,he.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ce,Xe,he.width,he.height,0,Pe,ge,he.data)}}}else{if($=S.mipmaps,Fe&&ot){$.length>0&&ue++;const J=De(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Xe,J.width,J.height)}for(let J=0;J<6;J++)if(ie){Fe?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,me[J].width,me[J].height,Pe,ge,me[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Xe,me[J].width,me[J].height,0,Pe,ge,me[J].data);for(let ce=0;ce<$.length;ce++){const Ye=$[ce].image[J].image;Fe?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ce+1,0,0,Ye.width,Ye.height,Pe,ge,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ce+1,Xe,Ye.width,Ye.height,0,Pe,ge,Ye.data)}}else{Fe?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Pe,ge,me[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Xe,Pe,ge,me[J]);for(let ce=0;ce<$.length;ce++){const he=$[ce];Fe?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ce+1,0,0,Pe,ge,he.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ce+1,Xe,Pe,ge,he.image[J])}}}f(S)&&h(i.TEXTURE_CUBE_MAP),K.__version=ee.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ne(R,S,H,j,ee,K){const ye=s.convert(H.format,H.colorSpace),le=s.convert(H.type),pe=b(H.internalFormat,ye,le,H.colorSpace);if(!n.get(S).__hasExternalTextures){const ie=Math.max(1,S.width>>K),me=Math.max(1,S.height>>K);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,K,pe,ie,me,S.depth,0,ye,le,null):t.texImage2D(ee,K,pe,ie,me,0,ye,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Ze(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,ee,n.get(H).__webglTexture,0,We(S)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,ee,n.get(H).__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(R,S,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){const j=S.depthTexture,ee=j&&j.isDepthTexture?j.type:null,K=M(S.stencilBuffer,ee),ye=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=We(S);Ze(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,K,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,K,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,K,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,R)}else{const j=S.textures;for(let ee=0;ee<j.length;ee++){const K=j[ee],ye=s.convert(K.format,K.colorSpace),le=s.convert(K.type),pe=b(K.internalFormat,ye,le,K.colorSpace),Ke=We(S);H&&Ze(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke,pe,S.width,S.height):Ze(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke,pe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,pe,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),k(S.depthTexture,0);const j=n.get(S.depthTexture).__webglTexture,ee=We(S);if(S.depthTexture.format===Ri)Ze(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(S.depthTexture.format===Bi)Ze(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ne(R){const S=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const j=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){const ee=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",ee)};j.addEventListener("dispose",ee),S.__depthDisposeCallback=ee}S.__boundDepthTexture=j}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");fe(S.__webglFramebuffer,R)}else if(H){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=i.createRenderbuffer(),_e(S.__webglDepthbuffer[j],R,!1);else{const ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,K)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),_e(S.__webglDepthbuffer,R,!1);else{const j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(R,S,H){const j=n.get(R);S!==void 0&&ne(j.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ne(R)}function $e(R){const S=R.texture,H=n.get(R),j=n.get(S);R.addEventListener("dispose",T);const ee=R.textures,K=R.isWebGLCubeRenderTarget===!0,ye=ee.length>1;if(ye||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=S.version,a.memory.textures++),K){H.__webglFramebuffer=[];for(let le=0;le<6;le++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[le]=[];for(let pe=0;pe<S.mipmaps.length;pe++)H.__webglFramebuffer[le][pe]=i.createFramebuffer()}else H.__webglFramebuffer[le]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let le=0;le<S.mipmaps.length;le++)H.__webglFramebuffer[le]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ye)for(let le=0,pe=ee.length;le<pe;le++){const Ke=n.get(ee[le]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Ze(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let le=0;le<ee.length;le++){const pe=ee[le];H.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[le]);const Ke=s.convert(pe.format,pe.colorSpace),ie=s.convert(pe.type),me=b(pe.internalFormat,Ke,ie,pe.colorSpace,R.isXRRenderTarget===!0),Ce=We(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,me,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,H.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),_e(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),ae(i.TEXTURE_CUBE_MAP,S);for(let le=0;le<6;le++)if(S.mipmaps&&S.mipmaps.length>0)for(let pe=0;pe<S.mipmaps.length;pe++)ne(H.__webglFramebuffer[le][pe],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,pe);else ne(H.__webglFramebuffer[le],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);f(S)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let le=0,pe=ee.length;le<pe;le++){const Ke=ee[le],ie=n.get(Ke);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture),ae(i.TEXTURE_2D,Ke),ne(H.__webglFramebuffer,R,Ke,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,0),f(Ke)&&h(i.TEXTURE_2D)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(le=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,j.__webglTexture),ae(le,S),S.mipmaps&&S.mipmaps.length>0)for(let pe=0;pe<S.mipmaps.length;pe++)ne(H.__webglFramebuffer[pe],R,S,i.COLOR_ATTACHMENT0,le,pe);else ne(H.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,le,0);f(S)&&h(le),t.unbindTexture()}R.depthBuffer&&Ne(R)}function rt(R){const S=R.textures;for(let H=0,j=S.length;H<j;H++){const ee=S[H];if(f(ee)){const K=R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ye=n.get(ee).__webglTexture;t.bindTexture(K,ye),h(K),t.unbindTexture()}}}const qe=[],D=[];function Bt(R){if(R.samples>0){if(Ze(R)===!1){const S=R.textures,H=R.width,j=R.height;let ee=i.COLOR_BUFFER_BIT;const K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(R),le=S.length>1;if(le)for(let pe=0;pe<S.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let pe=0;pe<S.length;pe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[pe]);const Ke=n.get(S[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ke,0)}i.blitFramebuffer(0,0,H,j,0,0,H,j,ee,i.NEAREST),l===!0&&(qe.length=0,D.length=0,qe.push(i.COLOR_ATTACHMENT0+pe),R.depthBuffer&&R.resolveDepthBuffer===!1&&(qe.push(K),D.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let pe=0;pe<S.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,ye.__webglColorRenderbuffer[pe]);const Ke=n.get(S[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,Ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function We(R){return Math.min(r.maxSamples,R.samples)}function Ze(R){const S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Re(R){const S=a.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function lt(R,S){const H=R.colorSpace,j=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Bn&&H!==In&&(nt.getTransfer(H)===dt?(j!==en||ee!==Mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function De(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(d.width=R.naturalWidth||R.width,d.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(d.width=R.displayWidth,d.height=R.displayHeight):(d.width=R.width,d.height=R.height),d}this.allocateTextureUnit=I,this.resetTextureUnits=_,this.setTexture2D=k,this.setTexture2DArray=Y,this.setTexture3D=V,this.setTextureCube=Q,this.rebindTextures=we,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=Ze}function Em(i,e){function t(n,r=In){let s;const a=nt.getTransfer(r);if(n===Mn)return i.UNSIGNED_BYTE;if(n===Jo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ll)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pl)return i.BYTE;if(n===Il)return i.SHORT;if(n===ar)return i.UNSIGNED_SHORT;if(n===jo)return i.INT;if(n===ni)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===dr)return i.HALF_FLOAT;if(n===Dl)return i.ALPHA;if(n===Ul)return i.RGB;if(n===en)return i.RGBA;if(n===Nl)return i.LUMINANCE;if(n===Fl)return i.LUMINANCE_ALPHA;if(n===Ri)return i.DEPTH_COMPONENT;if(n===Bi)return i.DEPTH_STENCIL;if(n===Ol)return i.RED;if(n===ea)return i.RED_INTEGER;if(n===Bl)return i.RG;if(n===ta)return i.RG_INTEGER;if(n===na)return i.RGBA_INTEGER;if(n===Xr||n===$r||n===qr||n===Yr)if(a===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Xr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$r)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Xr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$r)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fo||n===po||n===mo||n===go)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===fo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===po)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===go)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xo||n===_o||n===vo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===xo||n===_o)return a===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===vo)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yo||n===Mo||n===So||n===bo||n===Eo||n===wo||n===Ao||n===To||n===Ro||n===Co||n===Po||n===Io||n===Lo||n===Do)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===yo)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mo)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===So)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bo)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Eo)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wo)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ao)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===To)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ro)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Co)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Po)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Io)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lo)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Do)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zr||n===Uo||n===No)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Zr)return a===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===No)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===Fo||n===Oo||n===Bo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Zr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Fo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Oi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class wm extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Je extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Am={type:"move"};class Zs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){a=!0;for(const y of e.hand.values()){const f=t.getJointPose(y,n),h=this._getHandJoint(d,y);f!==null&&(h.matrix.fromArray(f.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=f.radius),h.visible=f!==null}const u=d.joints["index-finger-tip"],c=d.joints["thumb-tip"],p=u.position.distanceTo(c.position),g=.02,x=.005;d.inputState.pinching&&p>g+x?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&p<=g-x&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Am)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),d!==null&&(d.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Tm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rm=`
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

}`;class Cm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new Pt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Fn({vertexShader:Tm,fragmentShader:Rm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Pm extends Hi{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,d=null,u=null,c=null,p=null,g=null,x=null;const y=new Cm,f=t.getContextAttributes();let h=null,b=null;const M=[],A=[],C=new Le;let T=null;const v=new $t;v.layers.enable(1),v.viewport=new pt;const w=new $t;w.layers.enable(2),w.viewport=new pt;const P=[v,w],m=new wm;m.layers.enable(1),m.layers.enable(2);let _=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ne=M[Z];return ne===void 0&&(ne=new Zs,M[Z]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Z){let ne=M[Z];return ne===void 0&&(ne=new Zs,M[Z]=ne),ne.getGripSpace()},this.getHand=function(Z){let ne=M[Z];return ne===void 0&&(ne=new Zs,M[Z]=ne),ne.getHandSpace()};function L(Z){const ne=A.indexOf(Z.inputSource);if(ne===-1)return;const _e=M[ne];_e!==void 0&&(_e.update(Z.inputSource,Z.frame,d||a),_e.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",Y);for(let Z=0;Z<M.length;Z++){const ne=A[Z];ne!==null&&(A[Z]=null,M[Z].disconnect(ne))}_=null,I=null,y.reset(),e.setRenderTarget(h),g=null,p=null,c=null,r=null,b=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||a},this.setReferenceSpace=function(Z){d=Z},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return c},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(h=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",k),r.addEventListener("inputsourceschange",Y),f.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(C),r.renderState.layers===void 0){const ne={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,t,ne),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),b=new ii(g.framebufferWidth,g.framebufferHeight,{format:en,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}else{let ne=null,_e=null,fe=null;f.depth&&(fe=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=f.stencil?Bi:Ri,_e=f.stencil?Oi:ni);const Ne={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};c=new XRWebGLBinding(r,t),p=c.createProjectionLayer(Ne),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),b=new ii(p.textureWidth,p.textureHeight,{format:en,type:Mn,depthTexture:new Jl(p.textureWidth,p.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),d=null,a=await r.requestReferenceSpace(o),Ve.setContext(r),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Y(Z){for(let ne=0;ne<Z.removed.length;ne++){const _e=Z.removed[ne],fe=A.indexOf(_e);fe>=0&&(A[fe]=null,M[fe].disconnect(_e))}for(let ne=0;ne<Z.added.length;ne++){const _e=Z.added[ne];let fe=A.indexOf(_e);if(fe===-1){for(let we=0;we<M.length;we++)if(we>=A.length){A.push(_e),fe=we;break}else if(A[we]===null){A[we]=_e,fe=we;break}if(fe===-1)break}const Ne=M[fe];Ne&&Ne.connect(_e)}}const V=new F,Q=new F;function z(Z,ne,_e){V.setFromMatrixPosition(ne.matrixWorld),Q.setFromMatrixPosition(_e.matrixWorld);const fe=V.distanceTo(Q),Ne=ne.projectionMatrix.elements,we=_e.projectionMatrix.elements,$e=Ne[14]/(Ne[10]-1),rt=Ne[14]/(Ne[10]+1),qe=(Ne[9]+1)/Ne[5],D=(Ne[9]-1)/Ne[5],Bt=(Ne[8]-1)/Ne[0],We=(we[8]+1)/we[0],Ze=$e*Bt,Re=$e*We,lt=fe/(-Bt+We),De=lt*-Bt;if(ne.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(De),Z.translateZ(lt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ne[10]===-1)Z.projectionMatrix.copy(ne.projectionMatrix),Z.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const R=$e+lt,S=rt+lt,H=Ze-De,j=Re+(fe-De),ee=qe*rt/S*R,K=D*rt/S*R;Z.projectionMatrix.makePerspective(H,j,ee,K,R,S),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function te(Z,ne){ne===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ne.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let ne=Z.near,_e=Z.far;y.texture!==null&&(y.depthNear>0&&(ne=y.depthNear),y.depthFar>0&&(_e=y.depthFar)),m.near=w.near=v.near=ne,m.far=w.far=v.far=_e,(_!==m.near||I!==m.far)&&(r.updateRenderState({depthNear:m.near,depthFar:m.far}),_=m.near,I=m.far);const fe=Z.parent,Ne=m.cameras;te(m,fe);for(let we=0;we<Ne.length;we++)te(Ne[we],fe);Ne.length===2?z(m,v,w):m.projectionMatrix.copy(v.projectionMatrix),se(Z,m,fe)};function se(Z,ne,_e){_e===null?Z.matrix.copy(ne.matrixWorld):(Z.matrix.copy(_e.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ne.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ne.projectionMatrix),Z.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ko*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return m},this.getFoveation=function(){if(!(p===null&&g===null))return l},this.setFoveation=function(Z){l=Z,p!==null&&(p.fixedFoveation=Z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Z)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(m)};let ae=null;function He(Z,ne){if(u=ne.getViewerPose(d||a),x=ne,u!==null){const _e=u.views;g!==null&&(e.setRenderTargetFramebuffer(b,g.framebuffer),e.setRenderTarget(b));let fe=!1;_e.length!==m.cameras.length&&(m.cameras.length=0,fe=!0);for(let we=0;we<_e.length;we++){const $e=_e[we];let rt=null;if(g!==null)rt=g.getViewport($e);else{const D=c.getViewSubImage(p,$e);rt=D.viewport,we===0&&(e.setRenderTargetTextures(b,D.colorTexture,p.ignoreDepthValues?void 0:D.depthStencilTexture),e.setRenderTarget(b))}let qe=P[we];qe===void 0&&(qe=new $t,qe.layers.enable(we),qe.viewport=new pt,P[we]=qe),qe.matrix.fromArray($e.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray($e.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(rt.x,rt.y,rt.width,rt.height),we===0&&(m.matrix.copy(qe.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale)),fe===!0&&m.cameras.push(qe)}const Ne=r.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")){const we=c.getDepthInformation(_e[0]);we&&we.isValid&&we.texture&&y.init(e,we,r.renderState)}}for(let _e=0;_e<M.length;_e++){const fe=A[_e],Ne=M[_e];fe!==null&&Ne!==void 0&&Ne.update(fe,ne,d||a)}ae&&ae(Z,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),x=null}const Ve=new Kl;Ve.setAnimationLoop(He),this.setAnimationLoop=function(Z){ae=Z},this.dispose=function(){}}}const qn=new nn,Im=new ut;function Lm(i,e){function t(f,h){f.matrixAutoUpdate===!0&&f.updateMatrix(),h.value.copy(f.matrix)}function n(f,h){h.color.getRGB(f.fogColor.value,ql(i)),h.isFog?(f.fogNear.value=h.near,f.fogFar.value=h.far):h.isFogExp2&&(f.fogDensity.value=h.density)}function r(f,h,b,M,A){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(f,h):h.isMeshToonMaterial?(s(f,h),c(f,h)):h.isMeshPhongMaterial?(s(f,h),u(f,h)):h.isMeshStandardMaterial?(s(f,h),p(f,h),h.isMeshPhysicalMaterial&&g(f,h,A)):h.isMeshMatcapMaterial?(s(f,h),x(f,h)):h.isMeshDepthMaterial?s(f,h):h.isMeshDistanceMaterial?(s(f,h),y(f,h)):h.isMeshNormalMaterial?s(f,h):h.isLineBasicMaterial?(a(f,h),h.isLineDashedMaterial&&o(f,h)):h.isPointsMaterial?l(f,h,b,M):h.isSpriteMaterial?d(f,h):h.isShadowMaterial?(f.color.value.copy(h.color),f.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(f,h){f.opacity.value=h.opacity,h.color&&f.diffuse.value.copy(h.color),h.emissive&&f.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(f.map.value=h.map,t(h.map,f.mapTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,t(h.alphaMap,f.alphaMapTransform)),h.bumpMap&&(f.bumpMap.value=h.bumpMap,t(h.bumpMap,f.bumpMapTransform),f.bumpScale.value=h.bumpScale,h.side===Ft&&(f.bumpScale.value*=-1)),h.normalMap&&(f.normalMap.value=h.normalMap,t(h.normalMap,f.normalMapTransform),f.normalScale.value.copy(h.normalScale),h.side===Ft&&f.normalScale.value.negate()),h.displacementMap&&(f.displacementMap.value=h.displacementMap,t(h.displacementMap,f.displacementMapTransform),f.displacementScale.value=h.displacementScale,f.displacementBias.value=h.displacementBias),h.emissiveMap&&(f.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,f.emissiveMapTransform)),h.specularMap&&(f.specularMap.value=h.specularMap,t(h.specularMap,f.specularMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest);const b=e.get(h),M=b.envMap,A=b.envMapRotation;M&&(f.envMap.value=M,qn.copy(A),qn.x*=-1,qn.y*=-1,qn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(qn.y*=-1,qn.z*=-1),f.envMapRotation.value.setFromMatrix4(Im.makeRotationFromEuler(qn)),f.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=h.reflectivity,f.ior.value=h.ior,f.refractionRatio.value=h.refractionRatio),h.lightMap&&(f.lightMap.value=h.lightMap,f.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,f.lightMapTransform)),h.aoMap&&(f.aoMap.value=h.aoMap,f.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,f.aoMapTransform))}function a(f,h){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,h.map&&(f.map.value=h.map,t(h.map,f.mapTransform))}function o(f,h){f.dashSize.value=h.dashSize,f.totalSize.value=h.dashSize+h.gapSize,f.scale.value=h.scale}function l(f,h,b,M){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,f.size.value=h.size*b,f.scale.value=M*.5,h.map&&(f.map.value=h.map,t(h.map,f.uvTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,t(h.alphaMap,f.alphaMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest)}function d(f,h){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,f.rotation.value=h.rotation,h.map&&(f.map.value=h.map,t(h.map,f.mapTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,t(h.alphaMap,f.alphaMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest)}function u(f,h){f.specular.value.copy(h.specular),f.shininess.value=Math.max(h.shininess,1e-4)}function c(f,h){h.gradientMap&&(f.gradientMap.value=h.gradientMap)}function p(f,h){f.metalness.value=h.metalness,h.metalnessMap&&(f.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,f.metalnessMapTransform)),f.roughness.value=h.roughness,h.roughnessMap&&(f.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,f.roughnessMapTransform)),h.envMap&&(f.envMapIntensity.value=h.envMapIntensity)}function g(f,h,b){f.ior.value=h.ior,h.sheen>0&&(f.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),f.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(f.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,f.sheenColorMapTransform)),h.sheenRoughnessMap&&(f.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,f.sheenRoughnessMapTransform))),h.clearcoat>0&&(f.clearcoat.value=h.clearcoat,f.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(f.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,f.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(f.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ft&&f.clearcoatNormalScale.value.negate())),h.dispersion>0&&(f.dispersion.value=h.dispersion),h.iridescence>0&&(f.iridescence.value=h.iridescence,f.iridescenceIOR.value=h.iridescenceIOR,f.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(f.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,f.iridescenceMapTransform)),h.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),h.transmission>0&&(f.transmission.value=h.transmission,f.transmissionSamplerMap.value=b.texture,f.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(f.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,f.transmissionMapTransform)),f.thickness.value=h.thickness,h.thicknessMap&&(f.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=h.attenuationDistance,f.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(f.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(f.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=h.specularIntensity,f.specularColor.value.copy(h.specularColor),h.specularColorMap&&(f.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,f.specularColorMapTransform)),h.specularIntensityMap&&(f.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,h){h.matcap&&(f.matcap.value=h.matcap)}function y(f,h){const b=e.get(h).light;f.referencePosition.value.setFromMatrixPosition(b.matrixWorld),f.nearDistance.value=b.shadow.camera.near,f.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Dm(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){const A=M.program;n.uniformBlockBinding(b,A)}function d(b,M){let A=r[b.id];A===void 0&&(x(b),A=u(b),r[b.id]=A,b.addEventListener("dispose",f));const C=M.program;n.updateUBOMapping(b,C);const T=e.render.frame;s[b.id]!==T&&(p(b),s[b.id]=T)}function u(b){const M=c();b.__bindingPointIndex=M;const A=i.createBuffer(),C=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,A),A}function c(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){const M=r[b.id],A=b.uniforms,C=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,v=A.length;T<v;T++){const w=Array.isArray(A[T])?A[T]:[A[T]];for(let P=0,m=w.length;P<m;P++){const _=w[P];if(g(_,T,P,C)===!0){const I=_.__offset,L=Array.isArray(_.value)?_.value:[_.value];let k=0;for(let Y=0;Y<L.length;Y++){const V=L[Y],Q=y(V);typeof V=="number"||typeof V=="boolean"?(_.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,I+k,_.__data)):V.isMatrix3?(_.__data[0]=V.elements[0],_.__data[1]=V.elements[1],_.__data[2]=V.elements[2],_.__data[3]=0,_.__data[4]=V.elements[3],_.__data[5]=V.elements[4],_.__data[6]=V.elements[5],_.__data[7]=0,_.__data[8]=V.elements[6],_.__data[9]=V.elements[7],_.__data[10]=V.elements[8],_.__data[11]=0):(V.toArray(_.__data,k),k+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,_.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(b,M,A,C){const T=b.value,v=M+"_"+A;if(C[v]===void 0)return typeof T=="number"||typeof T=="boolean"?C[v]=T:C[v]=T.clone(),!0;{const w=C[v];if(typeof T=="number"||typeof T=="boolean"){if(w!==T)return C[v]=T,!0}else if(w.equals(T)===!1)return w.copy(T),!0}return!1}function x(b){const M=b.uniforms;let A=0;const C=16;for(let v=0,w=M.length;v<w;v++){const P=Array.isArray(M[v])?M[v]:[M[v]];for(let m=0,_=P.length;m<_;m++){const I=P[m],L=Array.isArray(I.value)?I.value:[I.value];for(let k=0,Y=L.length;k<Y;k++){const V=L[k],Q=y(V),z=A%C,te=z%Q.boundary,se=z+te;A+=te,se!==0&&C-se<Q.storage&&(A+=C-se),I.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=A,A+=Q.storage}}}const T=A%C;return T>0&&(A+=C-T),b.__size=A,b.__cache={},this}function y(b){const M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function f(b){const M=b.target;M.removeEventListener("dispose",f);const A=a.indexOf(M.__bindingPointIndex);a.splice(A,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function h(){for(const b in r)i.deleteBuffer(r[b]);a=[],r={},s={}}return{bind:l,update:d,dispose:h}}class Um{constructor(e={}){const{canvas:t=yd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:d=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:c=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),x=new Int32Array(4);let y=null,f=null;const h=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xt,this.toneMapping=Dn,this.toneMappingExposure=1;const M=this;let A=!1,C=0,T=0,v=null,w=-1,P=null;const m=new pt,_=new pt;let I=null;const L=new ke(0);let k=0,Y=t.width,V=t.height,Q=1,z=null,te=null;const se=new pt(0,0,Y,V),ae=new pt(0,0,Y,V);let He=!1;const Ve=new aa;let Z=!1,ne=!1;const _e=new ut,fe=new ut,Ne=new F,we=new pt,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function qe(){return v===null?Q:1}let D=n;function Bt(E,N){return t.getContext(E,N)}try{const E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:d,powerPreference:u,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Zo}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",he,!1),D===null){const N="webgl2";if(D=Bt(N,E),D===null)throw Bt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let We,Ze,Re,lt,De,R,S,H,j,ee,K,ye,le,pe,Ke,ie,me,Ce,Pe,ge,Xe,Fe,ot,U;function ue(){We=new zf(D),We.init(),Fe=new Em(D,We),Ze=new Df(D,We,e,Fe),Re=new Mm(D),Ze.reverseDepthBuffer&&Re.buffers.depth.setReversed(!0),lt=new Gf(D),De=new om,R=new bm(D,We,Re,De,Ze,Fe,lt),S=new Nf(M),H=new Bf(M),j=new Yd(D),ot=new If(D,j),ee=new kf(D,j,lt,ot),K=new Wf(D,ee,j,lt),Pe=new Vf(D,Ze,R),ie=new Uf(De),ye=new sm(M,S,H,We,Ze,ot,ie),le=new Lm(M,De),pe=new lm,Ke=new pm(We),Ce=new Pf(M,S,H,Re,K,p,l),me=new vm(M,K,Ze),U=new Dm(D,lt,Ze,Re),ge=new Lf(D,We,lt),Xe=new Hf(D,We,lt),lt.programs=ye.programs,M.capabilities=Ze,M.extensions=We,M.properties=De,M.renderLists=pe,M.shadowMap=me,M.state=Re,M.info=lt}ue();const $=new Pm(M,D);this.xr=$,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const E=We.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=We.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(E){E!==void 0&&(Q=E,this.setSize(Y,V,!1))},this.getSize=function(E){return E.set(Y,V)},this.setSize=function(E,N,G=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=E,V=N,t.width=Math.floor(E*Q),t.height=Math.floor(N*Q),G===!0&&(t.style.width=E+"px",t.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(Y*Q,V*Q).floor()},this.setDrawingBufferSize=function(E,N,G){Y=E,V=N,Q=G,t.width=Math.floor(E*G),t.height=Math.floor(N*G),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(m)},this.getViewport=function(E){return E.copy(se)},this.setViewport=function(E,N,G,W){E.isVector4?se.set(E.x,E.y,E.z,E.w):se.set(E,N,G,W),Re.viewport(m.copy(se).multiplyScalar(Q).round())},this.getScissor=function(E){return E.copy(ae)},this.setScissor=function(E,N,G,W){E.isVector4?ae.set(E.x,E.y,E.z,E.w):ae.set(E,N,G,W),Re.scissor(_.copy(ae).multiplyScalar(Q).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(E){Re.setScissorTest(He=E)},this.setOpaqueSort=function(E){z=E},this.setTransparentSort=function(E){te=E},this.getClearColor=function(E){return E.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(E=!0,N=!0,G=!0){let W=0;if(E){let O=!1;if(v!==null){const re=v.texture.format;O=re===na||re===ta||re===ea}if(O){const re=v.texture.type,de=re===Mn||re===ni||re===ar||re===Oi||re===Jo||re===Qo,xe=Ce.getClearColor(),ve=Ce.getClearAlpha(),Ee=xe.r,Ae=xe.g,Me=xe.b;de?(g[0]=Ee,g[1]=Ae,g[2]=Me,g[3]=ve,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Ee,x[1]=Ae,x[2]=Me,x[3]=ve,D.clearBufferiv(D.COLOR,0,x))}else W|=D.COLOR_BUFFER_BIT}N&&(W|=D.DEPTH_BUFFER_BIT,D.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),G&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",he,!1),pe.dispose(),Ke.dispose(),De.dispose(),S.dispose(),H.dispose(),K.dispose(),ot.dispose(),U.dispose(),ye.dispose(),$.dispose(),$.removeEventListener("sessionstart",fa),$.removeEventListener("sessionend",pa),Hn.stop()};function J(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const E=lt.autoReset,N=me.enabled,G=me.autoUpdate,W=me.needsUpdate,O=me.type;ue(),lt.autoReset=E,me.enabled=N,me.autoUpdate=G,me.needsUpdate=W,me.type=O}function he(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ye(E){const N=E.target;N.removeEventListener("dispose",Ye),gt(N)}function gt(E){It(E),De.remove(E)}function It(E){const N=De.get(E).programs;N!==void 0&&(N.forEach(function(G){ye.releaseProgram(G)}),E.isShaderMaterial&&ye.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,G,W,O,re){N===null&&(N=$e);const de=O.isMesh&&O.matrixWorld.determinant()<0,xe=Pc(E,N,G,W,O);Re.setMaterial(W,de);let ve=G.index,Ee=1;if(W.wireframe===!0){if(ve=ee.getWireframeAttribute(G),ve===void 0)return;Ee=2}const Ae=G.drawRange,Me=G.attributes.position;let it=Ae.start*Ee,ct=(Ae.start+Ae.count)*Ee;re!==null&&(it=Math.max(it,re.start*Ee),ct=Math.min(ct,(re.start+re.count)*Ee)),ve!==null?(it=Math.max(it,0),ct=Math.min(ct,ve.count)):Me!=null&&(it=Math.max(it,0),ct=Math.min(ct,Me.count));const ft=ct-it;if(ft<0||ft===1/0)return;ot.setup(O,W,xe,G,ve);let zt,et=ge;if(ve!==null&&(zt=j.get(ve),et=Xe,et.setIndex(zt)),O.isMesh)W.wireframe===!0?(Re.setLineWidth(W.wireframeLinewidth*qe()),et.setMode(D.LINES)):et.setMode(D.TRIANGLES);else if(O.isLine){let Se=W.linewidth;Se===void 0&&(Se=1),Re.setLineWidth(Se*qe()),O.isLineSegments?et.setMode(D.LINES):O.isLineLoop?et.setMode(D.LINE_LOOP):et.setMode(D.LINE_STRIP)}else O.isPoints?et.setMode(D.POINTS):O.isSprite&&et.setMode(D.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)et.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(We.get("WEBGL_multi_draw"))et.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Se=O._multiDrawStarts,Et=O._multiDrawCounts,tt=O._multiDrawCount,Zt=ve?j.get(ve).bytesPerElement:1,si=De.get(W).currentProgram.getUniforms();for(let kt=0;kt<tt;kt++)si.setValue(D,"_gl_DrawID",kt),et.render(Se[kt]/Zt,Et[kt])}else if(O.isInstancedMesh)et.renderInstances(it,ft,O.count);else if(G.isInstancedBufferGeometry){const Se=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Et=Math.min(G.instanceCount,Se);et.renderInstances(it,ft,Et)}else et.render(it,ft)};function Qe(E,N,G){E.transparent===!0&&E.side===Ut&&E.forceSinglePass===!1?(E.side=Ft,E.needsUpdate=!0,_r(E,N,G),E.side=Nn,E.needsUpdate=!0,_r(E,N,G),E.side=Ut):_r(E,N,G)}this.compile=function(E,N,G=null){G===null&&(G=E),f=Ke.get(G),f.init(N),b.push(f),G.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),E!==G&&E.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();const W=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const re=O.material;if(re)if(Array.isArray(re))for(let de=0;de<re.length;de++){const xe=re[de];Qe(xe,G,O),W.add(xe)}else Qe(re,G,O),W.add(re)}),b.pop(),f=null,W},this.compileAsync=function(E,N,G=null){const W=this.compile(E,N,G);return new Promise(O=>{function re(){if(W.forEach(function(de){De.get(de).currentProgram.isReady()&&W.delete(de)}),W.size===0){O(E);return}setTimeout(re,10)}We.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let Lt=null;function dn(E){Lt&&Lt(E)}function fa(){Hn.stop()}function pa(){Hn.start()}const Hn=new Kl;Hn.setAnimationLoop(dn),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(E){Lt=E,$.setAnimationLoop(E),E===null?Hn.stop():Hn.start()},$.addEventListener("sessionstart",fa),$.addEventListener("sessionend",pa),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(N),N=$.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,N,v),f=Ke.get(E,b.length),f.init(N),b.push(f),fe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Ve.setFromProjectionMatrix(fe),ne=this.localClippingEnabled,Z=ie.init(this.clippingPlanes,ne),y=pe.get(E,h.length),y.init(),h.push(y),$.enabled===!0&&$.isPresenting===!0){const re=M.xr.getDepthSensingMesh();re!==null&&ms(re,N,-1/0,M.sortObjects)}ms(E,N,0,M.sortObjects),y.finish(),M.sortObjects===!0&&y.sort(z,te),rt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,rt&&Ce.addToRenderList(y,E),this.info.render.frame++,Z===!0&&ie.beginShadows();const G=f.state.shadowsArray;me.render(G,E,N),Z===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=y.opaque,O=y.transmissive;if(f.setupLights(),N.isArrayCamera){const re=N.cameras;if(O.length>0)for(let de=0,xe=re.length;de<xe;de++){const ve=re[de];ga(W,O,E,ve)}rt&&Ce.render(E);for(let de=0,xe=re.length;de<xe;de++){const ve=re[de];ma(y,E,ve,ve.viewport)}}else O.length>0&&ga(W,O,E,N),rt&&Ce.render(E),ma(y,E,N);v!==null&&(R.updateMultisampleRenderTarget(v),R.updateRenderTargetMipmap(v)),E.isScene===!0&&E.onAfterRender(M,E,N),ot.resetDefaultState(),w=-1,P=null,b.pop(),b.length>0?(f=b[b.length-1],Z===!0&&ie.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,h.pop(),h.length>0?y=h[h.length-1]:y=null};function ms(E,N,G,W){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Ve.intersectsSprite(E)){W&&we.setFromMatrixPosition(E.matrixWorld).applyMatrix4(fe);const de=K.update(E),xe=E.material;xe.visible&&y.push(E,de,xe,G,we.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Ve.intersectsObject(E))){const de=K.update(E),xe=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),we.copy(E.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),we.copy(de.boundingSphere.center)),we.applyMatrix4(E.matrixWorld).applyMatrix4(fe)),Array.isArray(xe)){const ve=de.groups;for(let Ee=0,Ae=ve.length;Ee<Ae;Ee++){const Me=ve[Ee],it=xe[Me.materialIndex];it&&it.visible&&y.push(E,de,it,G,we.z,Me)}}else xe.visible&&y.push(E,de,xe,G,we.z,null)}}const re=E.children;for(let de=0,xe=re.length;de<xe;de++)ms(re[de],N,G,W)}function ma(E,N,G,W){const O=E.opaque,re=E.transmissive,de=E.transparent;f.setupLightsView(G),Z===!0&&ie.setGlobalState(M.clippingPlanes,G),W&&Re.viewport(m.copy(W)),O.length>0&&xr(O,N,G),re.length>0&&xr(re,N,G),de.length>0&&xr(de,N,G),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function ga(E,N,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[W.id]===void 0&&(f.state.transmissionRenderTarget[W.id]=new ii(1,1,{generateMipmaps:!0,type:We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float")?dr:Mn,minFilter:Qn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));const re=f.state.transmissionRenderTarget[W.id],de=W.viewport||m;re.setSize(de.z,de.w);const xe=M.getRenderTarget();M.setRenderTarget(re),M.getClearColor(L),k=M.getClearAlpha(),k<1&&M.setClearColor(16777215,.5),M.clear(),rt&&Ce.render(G);const ve=M.toneMapping;M.toneMapping=Dn;const Ee=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),f.setupLightsView(W),Z===!0&&ie.setGlobalState(M.clippingPlanes,W),xr(E,G,W),R.updateMultisampleRenderTarget(re),R.updateRenderTargetMipmap(re),We.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let Me=0,it=N.length;Me<it;Me++){const ct=N[Me],ft=ct.object,zt=ct.geometry,et=ct.material,Se=ct.group;if(et.side===Ut&&ft.layers.test(W.layers)){const Et=et.side;et.side=Ft,et.needsUpdate=!0,xa(ft,G,W,zt,et,Se),et.side=Et,et.needsUpdate=!0,Ae=!0}}Ae===!0&&(R.updateMultisampleRenderTarget(re),R.updateRenderTargetMipmap(re))}M.setRenderTarget(xe),M.setClearColor(L,k),Ee!==void 0&&(W.viewport=Ee),M.toneMapping=ve}function xr(E,N,G){const W=N.isScene===!0?N.overrideMaterial:null;for(let O=0,re=E.length;O<re;O++){const de=E[O],xe=de.object,ve=de.geometry,Ee=W===null?de.material:W,Ae=de.group;xe.layers.test(G.layers)&&xa(xe,N,G,ve,Ee,Ae)}}function xa(E,N,G,W,O,re){E.onBeforeRender(M,N,G,W,O,re),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(M,N,G,W,E,re),O.transparent===!0&&O.side===Ut&&O.forceSinglePass===!1?(O.side=Ft,O.needsUpdate=!0,M.renderBufferDirect(G,N,W,O,E,re),O.side=Nn,O.needsUpdate=!0,M.renderBufferDirect(G,N,W,O,E,re),O.side=Ut):M.renderBufferDirect(G,N,W,O,E,re),E.onAfterRender(M,N,G,W,O,re)}function _r(E,N,G){N.isScene!==!0&&(N=$e);const W=De.get(E),O=f.state.lights,re=f.state.shadowsArray,de=O.state.version,xe=ye.getParameters(E,O.state,re,N,G),ve=ye.getProgramCacheKey(xe);let Ee=W.programs;W.environment=E.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(E.isMeshStandardMaterial?H:S).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Ee===void 0&&(E.addEventListener("dispose",Ye),Ee=new Map,W.programs=Ee);let Ae=Ee.get(ve);if(Ae!==void 0){if(W.currentProgram===Ae&&W.lightsStateVersion===de)return va(E,xe),Ae}else xe.uniforms=ye.getUniforms(E),E.onBeforeCompile(xe,M),Ae=ye.acquireProgram(xe,ve),Ee.set(ve,Ae),W.uniforms=xe.uniforms;const Me=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Me.clippingPlanes=ie.uniform),va(E,xe),W.needsLights=Lc(E),W.lightsStateVersion=de,W.needsLights&&(Me.ambientLightColor.value=O.state.ambient,Me.lightProbe.value=O.state.probe,Me.directionalLights.value=O.state.directional,Me.directionalLightShadows.value=O.state.directionalShadow,Me.spotLights.value=O.state.spot,Me.spotLightShadows.value=O.state.spotShadow,Me.rectAreaLights.value=O.state.rectArea,Me.ltc_1.value=O.state.rectAreaLTC1,Me.ltc_2.value=O.state.rectAreaLTC2,Me.pointLights.value=O.state.point,Me.pointLightShadows.value=O.state.pointShadow,Me.hemisphereLights.value=O.state.hemi,Me.directionalShadowMap.value=O.state.directionalShadowMap,Me.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Me.spotShadowMap.value=O.state.spotShadowMap,Me.spotLightMatrix.value=O.state.spotLightMatrix,Me.spotLightMap.value=O.state.spotLightMap,Me.pointShadowMap.value=O.state.pointShadowMap,Me.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=Ae,W.uniformsList=null,Ae}function _a(E){if(E.uniformsList===null){const N=E.currentProgram.getUniforms();E.uniformsList=jr.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function va(E,N){const G=De.get(E);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function Pc(E,N,G,W,O){N.isScene!==!0&&(N=$e),R.resetTextureUnits();const re=N.fog,de=W.isMeshStandardMaterial?N.environment:null,xe=v===null?M.outputColorSpace:v.isXRRenderTarget===!0?v.texture.colorSpace:Bn,ve=(W.isMeshStandardMaterial?H:S).get(W.envMap||de),Ee=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ae=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Me=!!G.morphAttributes.position,it=!!G.morphAttributes.normal,ct=!!G.morphAttributes.color;let ft=Dn;W.toneMapped&&(v===null||v.isXRRenderTarget===!0)&&(ft=M.toneMapping);const zt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,et=zt!==void 0?zt.length:0,Se=De.get(W),Et=f.state.lights;if(Z===!0&&(ne===!0||E!==P)){const Vt=E===P&&W.id===w;ie.setState(W,E,Vt)}let tt=!1;W.version===Se.__version?(Se.needsLights&&Se.lightsStateVersion!==Et.state.version||Se.outputColorSpace!==xe||O.isBatchedMesh&&Se.batching===!1||!O.isBatchedMesh&&Se.batching===!0||O.isBatchedMesh&&Se.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Se.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Se.instancing===!1||!O.isInstancedMesh&&Se.instancing===!0||O.isSkinnedMesh&&Se.skinning===!1||!O.isSkinnedMesh&&Se.skinning===!0||O.isInstancedMesh&&Se.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Se.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Se.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Se.instancingMorph===!1&&O.morphTexture!==null||Se.envMap!==ve||W.fog===!0&&Se.fog!==re||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==ie.numPlanes||Se.numIntersection!==ie.numIntersection)||Se.vertexAlphas!==Ee||Se.vertexTangents!==Ae||Se.morphTargets!==Me||Se.morphNormals!==it||Se.morphColors!==ct||Se.toneMapping!==ft||Se.morphTargetsCount!==et)&&(tt=!0):(tt=!0,Se.__version=W.version);let Zt=Se.currentProgram;tt===!0&&(Zt=_r(W,N,O));let si=!1,kt=!1,gs=!1;const mt=Zt.getUniforms(),bn=Se.uniforms;if(Re.useProgram(Zt.program)&&(si=!0,kt=!0,gs=!0),W.id!==w&&(w=W.id,kt=!0),si||P!==E){Ze.reverseDepthBuffer?(_e.copy(E.projectionMatrix),Sd(_e),bd(_e),mt.setValue(D,"projectionMatrix",_e)):mt.setValue(D,"projectionMatrix",E.projectionMatrix),mt.setValue(D,"viewMatrix",E.matrixWorldInverse);const Vt=mt.map.cameraPosition;Vt!==void 0&&Vt.setValue(D,Ne.setFromMatrixPosition(E.matrixWorld)),Ze.logarithmicDepthBuffer&&mt.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&mt.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),P!==E&&(P=E,kt=!0,gs=!0)}if(O.isSkinnedMesh){mt.setOptional(D,O,"bindMatrix"),mt.setOptional(D,O,"bindMatrixInverse");const Vt=O.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),mt.setValue(D,"boneTexture",Vt.boneTexture,R))}O.isBatchedMesh&&(mt.setOptional(D,O,"batchingTexture"),mt.setValue(D,"batchingTexture",O._matricesTexture,R),mt.setOptional(D,O,"batchingIdTexture"),mt.setValue(D,"batchingIdTexture",O._indirectTexture,R),mt.setOptional(D,O,"batchingColorTexture"),O._colorsTexture!==null&&mt.setValue(D,"batchingColorTexture",O._colorsTexture,R));const xs=G.morphAttributes;if((xs.position!==void 0||xs.normal!==void 0||xs.color!==void 0)&&Pe.update(O,G,Zt),(kt||Se.receiveShadow!==O.receiveShadow)&&(Se.receiveShadow=O.receiveShadow,mt.setValue(D,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(bn.envMap.value=ve,bn.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(bn.envMapIntensity.value=N.environmentIntensity),kt&&(mt.setValue(D,"toneMappingExposure",M.toneMappingExposure),Se.needsLights&&Ic(bn,gs),re&&W.fog===!0&&le.refreshFogUniforms(bn,re),le.refreshMaterialUniforms(bn,W,Q,V,f.state.transmissionRenderTarget[E.id]),jr.upload(D,_a(Se),bn,R)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(jr.upload(D,_a(Se),bn,R),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&mt.setValue(D,"center",O.center),mt.setValue(D,"modelViewMatrix",O.modelViewMatrix),mt.setValue(D,"normalMatrix",O.normalMatrix),mt.setValue(D,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Vt=W.uniformsGroups;for(let _s=0,Dc=Vt.length;_s<Dc;_s++){const ya=Vt[_s];U.update(ya,Zt),U.bind(ya,Zt)}}return Zt}function Ic(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function Lc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return v},this.setRenderTargetTextures=function(E,N,G){De.get(E.texture).__webglTexture=N,De.get(E.depthTexture).__webglTexture=G;const W=De.get(E);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||We.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,N){const G=De.get(E);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,G=0){v=E,C=N,T=G;let W=!0,O=null,re=!1,de=!1;if(E){const ve=De.get(E);if(ve.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(D.FRAMEBUFFER,null),W=!1;else if(ve.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(ve.__hasExternalTextures)R.rebindTextures(E,De.get(E.texture).__webglTexture,De.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Me=E.depthTexture;if(ve.__boundDepthTexture!==Me){if(Me!==null&&De.has(Me)&&(E.width!==Me.image.width||E.height!==Me.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}const Ee=E.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(de=!0);const Ae=De.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ae[N])?O=Ae[N][G]:O=Ae[N],re=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?O=De.get(E).__webglMultisampledFramebuffer:Array.isArray(Ae)?O=Ae[G]:O=Ae,m.copy(E.viewport),_.copy(E.scissor),I=E.scissorTest}else m.copy(se).multiplyScalar(Q).floor(),_.copy(ae).multiplyScalar(Q).floor(),I=He;if(Re.bindFramebuffer(D.FRAMEBUFFER,O)&&W&&Re.drawBuffers(E,O),Re.viewport(m),Re.scissor(_),Re.setScissorTest(I),re){const ve=De.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,ve.__webglTexture,G)}else if(de){const ve=De.get(E.texture),Ee=N||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,ve.__webglTexture,G||0,Ee)}w=-1},this.readRenderTargetPixels=function(E,N,G,W,O,re,de){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=De.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&de!==void 0&&(xe=xe[de]),xe){Re.bindFramebuffer(D.FRAMEBUFFER,xe);try{const ve=E.texture,Ee=ve.format,Ae=ve.type;if(!Ze.textureFormatReadable(Ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ze.textureTypeReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-W&&G>=0&&G<=E.height-O&&D.readPixels(N,G,W,O,Fe.convert(Ee),Fe.convert(Ae),re)}finally{const ve=v!==null?De.get(v).__webglFramebuffer:null;Re.bindFramebuffer(D.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(E,N,G,W,O,re,de){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=De.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&de!==void 0&&(xe=xe[de]),xe){const ve=E.texture,Ee=ve.format,Ae=ve.type;if(!Ze.textureFormatReadable(Ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ze.textureTypeReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=E.width-W&&G>=0&&G<=E.height-O){Re.bindFramebuffer(D.FRAMEBUFFER,xe);const Me=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Me),D.bufferData(D.PIXEL_PACK_BUFFER,re.byteLength,D.STREAM_READ),D.readPixels(N,G,W,O,Fe.convert(Ee),Fe.convert(Ae),0);const it=v!==null?De.get(v).__webglFramebuffer:null;Re.bindFramebuffer(D.FRAMEBUFFER,it);const ct=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Md(D,ct,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Me),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,re),D.deleteBuffer(Me),D.deleteSync(ct),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,N=null,G=0){E.isTexture!==!0&&(Kr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,E=arguments[1]);const W=Math.pow(2,-G),O=Math.floor(E.image.width*W),re=Math.floor(E.image.height*W),de=N!==null?N.x:0,xe=N!==null?N.y:0;R.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,de,xe,O,re),Re.unbindTexture()},this.copyTextureToTexture=function(E,N,G=null,W=null,O=0){E.isTexture!==!0&&(Kr("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,E=arguments[1],N=arguments[2],O=arguments[3]||0,G=null);let re,de,xe,ve,Ee,Ae;G!==null?(re=G.max.x-G.min.x,de=G.max.y-G.min.y,xe=G.min.x,ve=G.min.y):(re=E.image.width,de=E.image.height,xe=0,ve=0),W!==null?(Ee=W.x,Ae=W.y):(Ee=0,Ae=0);const Me=Fe.convert(N.format),it=Fe.convert(N.type);R.setTexture2D(N,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);const ct=D.getParameter(D.UNPACK_ROW_LENGTH),ft=D.getParameter(D.UNPACK_IMAGE_HEIGHT),zt=D.getParameter(D.UNPACK_SKIP_PIXELS),et=D.getParameter(D.UNPACK_SKIP_ROWS),Se=D.getParameter(D.UNPACK_SKIP_IMAGES),Et=E.isCompressedTexture?E.mipmaps[O]:E.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,Et.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Et.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,xe),D.pixelStorei(D.UNPACK_SKIP_ROWS,ve),E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,O,Ee,Ae,re,de,Me,it,Et.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,O,Ee,Ae,Et.width,Et.height,Me,Et.data):D.texSubImage2D(D.TEXTURE_2D,O,Ee,Ae,re,de,Me,it,Et),D.pixelStorei(D.UNPACK_ROW_LENGTH,ct),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ft),D.pixelStorei(D.UNPACK_SKIP_PIXELS,zt),D.pixelStorei(D.UNPACK_SKIP_ROWS,et),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Se),O===0&&N.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),Re.unbindTexture()},this.copyTextureToTexture3D=function(E,N,G=null,W=null,O=0){E.isTexture!==!0&&(Kr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,E=arguments[2],N=arguments[3],O=arguments[4]||0);let re,de,xe,ve,Ee,Ae,Me,it,ct;const ft=E.isCompressedTexture?E.mipmaps[O]:E.image;G!==null?(re=G.max.x-G.min.x,de=G.max.y-G.min.y,xe=G.max.z-G.min.z,ve=G.min.x,Ee=G.min.y,Ae=G.min.z):(re=ft.width,de=ft.height,xe=ft.depth,ve=0,Ee=0,Ae=0),W!==null?(Me=W.x,it=W.y,ct=W.z):(Me=0,it=0,ct=0);const zt=Fe.convert(N.format),et=Fe.convert(N.type);let Se;if(N.isData3DTexture)R.setTexture3D(N,0),Se=D.TEXTURE_3D;else if(N.isDataArrayTexture||N.isCompressedArrayTexture)R.setTexture2DArray(N,0),Se=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);const Et=D.getParameter(D.UNPACK_ROW_LENGTH),tt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Zt=D.getParameter(D.UNPACK_SKIP_PIXELS),si=D.getParameter(D.UNPACK_SKIP_ROWS),kt=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ft.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ft.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ve),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ee),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ae),E.isDataTexture||E.isData3DTexture?D.texSubImage3D(Se,O,Me,it,ct,re,de,xe,zt,et,ft.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(Se,O,Me,it,ct,re,de,xe,zt,ft.data):D.texSubImage3D(Se,O,Me,it,ct,re,de,xe,zt,et,ft),D.pixelStorei(D.UNPACK_ROW_LENGTH,Et),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,tt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Zt),D.pixelStorei(D.UNPACK_SKIP_ROWS,si),D.pixelStorei(D.UNPACK_SKIP_IMAGES,kt),O===0&&N.generateMipmaps&&D.generateMipmap(Se),Re.unbindTexture()},this.initRenderTarget=function(E){De.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),Re.unbindTexture()},this.resetState=function(){C=0,T=0,v=null,Re.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===ra?"display-p3":"srgb",t.unpackColorSpace=nt.workingColorSpace===ls?"display-p3":"srgb"}}class Vi{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new Vi(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Nm extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Fm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zo,this.updateRanges=[],this.version=0,this.uuid=Un()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Rt=new F;class rs{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=on(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=on(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=on(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=on(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=on(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),r=st(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),r=st(r,this.array),s=st(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new rs(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ca extends zn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let yi;const er=new F,Mi=new F,Si=new F,bi=new Le,tr=new Le,ic=new ut,kr=new F,nr=new F,Hr=new F,pl=new Le,Ks=new Le,ml=new Le;class rc extends yt{constructor(e=new ca){if(super(),this.isSprite=!0,this.type="Sprite",yi===void 0){yi=new Tt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fm(t,5);yi.setIndex([0,1,2,0,2,3]),yi.setAttribute("position",new rs(n,3,0,!1)),yi.setAttribute("uv",new rs(n,2,3,!1))}this.geometry=yi,this.material=e,this.center=new Le(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Mi.setFromMatrixScale(this.matrixWorld),ic.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Si.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Mi.multiplyScalar(-Si.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const a=this.center;Gr(kr.set(-.5,-.5,0),Si,a,Mi,r,s),Gr(nr.set(.5,-.5,0),Si,a,Mi,r,s),Gr(Hr.set(.5,.5,0),Si,a,Mi,r,s),pl.set(0,0),Ks.set(1,0),ml.set(1,1);let o=e.ray.intersectTriangle(kr,nr,Hr,!1,er);if(o===null&&(Gr(nr.set(-.5,.5,0),Si,a,Mi,r,s),Ks.set(0,1),o=e.ray.intersectTriangle(kr,Hr,nr,!1,er),o===null))return;const l=e.ray.origin.distanceTo(er);l<e.near||l>e.far||t.push({distance:l,point:er.clone(),uv:qt.getInterpolation(er,kr,nr,Hr,pl,Ks,ml,new Le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Gr(i,e,t,n,r,s){bi.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(tr.x=s*bi.x-r*bi.y,tr.y=r*bi.x+s*bi.y):tr.copy(bi),i.copy(e),i.x+=tr.x,i.y+=tr.y,i.applyMatrix4(ic)}class sc extends zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const gl=new ut,Go=new sa,Vr=new cs,Wr=new F;class Om extends yt{constructor(e=new Tt,t=new sc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(r),Vr.radius+=s,e.ray.intersectsSphere(Vr)===!1)return;gl.copy(r).invert(),Go.copy(e.ray).applyMatrix4(gl);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,d=n.index,c=n.attributes.position;if(d!==null){const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=p,y=g;x<y;x++){const f=d.getX(x);Wr.fromBufferAttribute(c,f),xl(Wr,f,l,r,e,t,this)}}else{const p=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let x=p,y=g;x<y;x++)Wr.fromBufferAttribute(c,x),xl(Wr,x,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function xl(i,e,t,n,r,s,a){const o=Go.distanceSqToPoint(i);if(o<t){const l=new F;Go.closestPointToPoint(i,l),l.applyMatrix4(n);const d=r.ray.origin.distanceTo(l);if(d<r.near||d>r.far)return;s.push({distance:d,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class oc extends Pt{constructor(e,t,n,r,s,a,o,l,d){super(e,t,n,r,s,a,o,l,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class us extends Tt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],l=[],d=new F,u=new Le;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let c=0,p=3;c<=t;c++,p+=3){const g=n+c/t*r;d.x=e*Math.cos(g),d.y=e*Math.sin(g),a.push(d.x,d.y,d.z),o.push(0,0,1),u.x=(a[p]/e+1)/2,u.y=(a[p+1]/e+1)/2,l.push(u.x,u.y)}for(let c=1;c<=t;c++)s.push(c,c+1,0);this.setIndex(s),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new us(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class je extends Tt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const d=this;r=Math.floor(r),s=Math.floor(s);const u=[],c=[],p=[],g=[];let x=0;const y=[],f=n/2;let h=0;b(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(p,3)),this.setAttribute("uv",new at(g,2));function b(){const A=new F,C=new F;let T=0;const v=(t-e)/n;for(let w=0;w<=s;w++){const P=[],m=w/s,_=m*(t-e)+e;for(let I=0;I<=r;I++){const L=I/r,k=L*l+o,Y=Math.sin(k),V=Math.cos(k);C.x=_*Y,C.y=-m*n+f,C.z=_*V,c.push(C.x,C.y,C.z),A.set(Y,v,V).normalize(),p.push(A.x,A.y,A.z),g.push(L,1-m),P.push(x++)}y.push(P)}for(let w=0;w<r;w++)for(let P=0;P<s;P++){const m=y[P][w],_=y[P+1][w],I=y[P+1][w+1],L=y[P][w+1];e>0&&(u.push(m,_,L),T+=3),t>0&&(u.push(_,I,L),T+=3)}d.addGroup(h,T,0),h+=T}function M(A){const C=x,T=new Le,v=new F;let w=0;const P=A===!0?e:t,m=A===!0?1:-1;for(let I=1;I<=r;I++)c.push(0,f*m,0),p.push(0,m,0),g.push(.5,.5),x++;const _=x;for(let I=0;I<=r;I++){const k=I/r*l+o,Y=Math.cos(k),V=Math.sin(k);v.x=P*V,v.y=f*m,v.z=P*Y,c.push(v.x,v.y,v.z),p.push(0,m,0),T.x=Y*.5+.5,T.y=V*.5*m+.5,g.push(T.x,T.y),x++}for(let I=0;I<r;I++){const L=C+I,k=_+I;A===!0?u.push(k,k+1,L):u.push(k+1,k,L),w+=3}d.addGroup(h,w,A===!0?1:2),h+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new je(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class fr extends je{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new fr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class hs extends Tt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],a=[];o(r),d(n),u(),this.setAttribute("position",new at(s,3)),this.setAttribute("normal",new at(s.slice(),3)),this.setAttribute("uv",new at(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const M=new F,A=new F,C=new F;for(let T=0;T<t.length;T+=3)g(t[T+0],M),g(t[T+1],A),g(t[T+2],C),l(M,A,C,b)}function l(b,M,A,C){const T=C+1,v=[];for(let w=0;w<=T;w++){v[w]=[];const P=b.clone().lerp(A,w/T),m=M.clone().lerp(A,w/T),_=T-w;for(let I=0;I<=_;I++)I===0&&w===T?v[w][I]=P:v[w][I]=P.clone().lerp(m,I/_)}for(let w=0;w<T;w++)for(let P=0;P<2*(T-w)-1;P++){const m=Math.floor(P/2);P%2===0?(p(v[w][m+1]),p(v[w+1][m]),p(v[w][m])):(p(v[w][m+1]),p(v[w+1][m+1]),p(v[w+1][m]))}}function d(b){const M=new F;for(let A=0;A<s.length;A+=3)M.x=s[A+0],M.y=s[A+1],M.z=s[A+2],M.normalize().multiplyScalar(b),s[A+0]=M.x,s[A+1]=M.y,s[A+2]=M.z}function u(){const b=new F;for(let M=0;M<s.length;M+=3){b.x=s[M+0],b.y=s[M+1],b.z=s[M+2];const A=f(b)/2/Math.PI+.5,C=h(b)/Math.PI+.5;a.push(A,1-C)}x(),c()}function c(){for(let b=0;b<a.length;b+=6){const M=a[b+0],A=a[b+2],C=a[b+4],T=Math.max(M,A,C),v=Math.min(M,A,C);T>.9&&v<.1&&(M<.2&&(a[b+0]+=1),A<.2&&(a[b+2]+=1),C<.2&&(a[b+4]+=1))}}function p(b){s.push(b.x,b.y,b.z)}function g(b,M){const A=b*3;M.x=e[A+0],M.y=e[A+1],M.z=e[A+2]}function x(){const b=new F,M=new F,A=new F,C=new F,T=new Le,v=new Le,w=new Le;for(let P=0,m=0;P<s.length;P+=9,m+=6){b.set(s[P+0],s[P+1],s[P+2]),M.set(s[P+3],s[P+4],s[P+5]),A.set(s[P+6],s[P+7],s[P+8]),T.set(a[m+0],a[m+1]),v.set(a[m+2],a[m+3]),w.set(a[m+4],a[m+5]),C.copy(b).add(M).add(A).divideScalar(3);const _=f(C);y(T,m+0,b,_),y(v,m+2,M,_),y(w,m+4,A,_)}}function y(b,M,A,C){C<0&&b.x===1&&(a[M]=b.x-1),A.x===0&&A.z===0&&(a[M]=C/2/Math.PI+.5)}function f(b){return Math.atan2(b.z,-b.x)}function h(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hs(e.vertices,e.indices,e.radius,e.details)}}class ss extends hs{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ss(e.radius,e.detail)}}class ln extends hs{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ln(e.radius,e.detail)}}class Wi extends Tt{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);const o=[],l=[],d=[],u=[];let c=e;const p=(t-e)/r,g=new F,x=new Le;for(let y=0;y<=r;y++){for(let f=0;f<=n;f++){const h=s+f/n*a;g.x=c*Math.cos(h),g.y=c*Math.sin(h),l.push(g.x,g.y,g.z),d.push(0,0,1),x.x=(g.x/t+1)/2,x.y=(g.y/t+1)/2,u.push(x.x,x.y)}c+=p}for(let y=0;y<r;y++){const f=y*(n+1);for(let h=0;h<n;h++){const b=h+f,M=b,A=b+n+1,C=b+n+2,T=b+1;o.push(M,A,T),o.push(A,C,T)}}this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wi(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Nt extends Tt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let d=0;const u=[],c=new F,p=new F,g=[],x=[],y=[],f=[];for(let h=0;h<=n;h++){const b=[],M=h/n;let A=0;h===0&&a===0?A=.5/t:h===n&&l===Math.PI&&(A=-.5/t);for(let C=0;C<=t;C++){const T=C/t;c.x=-e*Math.cos(r+T*s)*Math.sin(a+M*o),c.y=e*Math.cos(a+M*o),c.z=e*Math.sin(r+T*s)*Math.sin(a+M*o),x.push(c.x,c.y,c.z),p.copy(c).normalize(),y.push(p.x,p.y,p.z),f.push(T+A,1-M),b.push(d++)}u.push(b)}for(let h=0;h<n;h++)for(let b=0;b<t;b++){const M=u[h][b+1],A=u[h][b],C=u[h+1][b],T=u[h+1][b+1];(h!==0||a>0)&&g.push(M,A,T),(h!==n-1||l<Math.PI)&&g.push(A,C,T)}this.setIndex(g),this.setAttribute("position",new at(x,3)),this.setAttribute("normal",new at(y,3)),this.setAttribute("uv",new at(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ot extends Tt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const a=[],o=[],l=[],d=[],u=new F,c=new F,p=new F;for(let g=0;g<=n;g++)for(let x=0;x<=r;x++){const y=x/r*s,f=g/n*Math.PI*2;c.x=(e+t*Math.cos(f))*Math.cos(y),c.y=(e+t*Math.cos(f))*Math.sin(y),c.z=t*Math.sin(f),o.push(c.x,c.y,c.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),p.subVectors(c,u).normalize(),l.push(p.x,p.y,p.z),d.push(x/r),d.push(g/n)}for(let g=1;g<=n;g++)for(let x=1;x<=r;x++){const y=(r+1)*g+x-1,f=(r+1)*(g-1)+x-1,h=(r+1)*(g-1)+x,b=(r+1)*g+x;a.push(y,f,b),a.push(f,h,b)}this.setIndex(a),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ot(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class be extends zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ue extends zn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ac extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Bm extends ac{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const js=new ut,_l=new F,vl=new F;class zm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new aa,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;_l.setFromMatrixPosition(e.matrixWorld),t.position.copy(_l),vl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vl),t.updateMatrixWorld(),js.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(js),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(js)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class km extends zm{constructor(){super(new jl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Hm extends ac{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new km}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const yl=new ut;class Gm{constructor(e,t,n=0,r=1/0){this.ray=new sa(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new oa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return yl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yl),this}intersectObject(e,t=!0,n=[]){return Vo(e,this,n,t),n.sort(Ml),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Vo(e[r],this,n,t);return n.sort(Ml),n}}function Ml(i,e){return i.distance-e.distance}function Vo(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let a=0,o=s.length;a<o;a++)Vo(s[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zo);class Vm{constructor(){this.ctx=null,this.enabled=!0,this.biomeInterval=null,this.activeBiome=null}ensure(){if(!this.enabled)return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}tone(e,t=.14,n="sine",r=.08,s=0){const a=this.ensure();if(!a)return;const o=a.currentTime+s,l=a.createOscillator(),d=a.createGain();l.type=n,l.frequency.setValueAtTime(e,o),d.gain.setValueAtTime(1e-4,o),d.gain.exponentialRampToValueAtTime(r,o+.014),d.gain.exponentialRampToValueAtTime(1e-4,o+t),l.connect(d),d.connect(a.destination),l.start(o),l.stop(o+t+.02)}setBiome(e){this.activeBiome!==e&&(this.activeBiome=e,this.biomeInterval&&clearInterval(this.biomeInterval),this.biomeInterval=setInterval(()=>{this.enabled&&(this.activeBiome==="hub"||this.activeBiome==="p3"?(this.tone(1650+Math.random()*450,.08,"sine",.015,0),this.tone(1950+Math.random()*350,.09,"sine",.015,.09)):this.activeBiome==="p1"||this.activeBiome==="p4"?this.tone(220,.25,"triangle",.014,0):this.activeBiome==="p2"?this.tone(440,.4,"sine",.012,0):this.activeBiome==="p5"&&(this.tone(329.63,.55,"sine",.013,0),this.tone(493.88,.55,"sine",.01,.1)))},4200))}click(){this.tone(560,.06,"triangle",.05)}chime(){this.tone(523.25,.14,"sine",.07,0),this.tone(659.25,.2,"sine",.07,.07)}land(){this.tone(180,.07,"sine",.035,0)}jump(){const e=this.ensure();if(!e)return;const t=e.currentTime,n=e.createOscillator(),r=e.createGain();n.type="sine",n.frequency.setValueAtTime(250,t),n.frequency.exponentialRampToValueAtTime(560,t+.14),r.gain.setValueAtTime(.001,t),r.gain.exponentialRampToValueAtTime(.07,t+.02),r.gain.exponentialRampToValueAtTime(1e-4,t+.16),n.connect(r),r.connect(e.destination),n.start(t),n.stop(t+.17)}pulse(){this.tone(440,.12,"triangle",.08,0),this.tone(880,.18,"sine",.07,.04)}pickup(){this.tone(659.25,.1,"sine",.08,0),this.tone(987.77,.17,"sine",.08,.06)}warp(){[330,440,587.33,783.99].forEach((e,t)=>this.tone(e,.22,"sine",.065,t*.08))}error(){this.tone(210,.15,"sawtooth",.06,0),this.tone(160,.18,"sawtooth",.05,.1)}fanfare(){[523.25,659.25,783.99,1046.5,1318.5].forEach((e,t)=>this.tone(e,.28,"triangle",.085,t*.08))}}const Ie=new Vm,lc=[{title:"1. The 5 Pillars of Transformation",color:"#38bdf8",items:["Pillar 1: tcs^AI Internal Transformation — Customer Zero, AI Foundry & AI Fluency","Pillar 2: Redefining All Services — End-to-end redesign via Human + AI Autonomy","Pillar 3: Future-Ready Talent Model — Learning by doing, reskilling & AI-native hiring","Pillar 4: Making AI Real for Clients — Innovate, Build, Scale for measurable ROI","Pillar 5: AI Ecosystem Play — Build-Partner-Acquire & full-stack orchestration"]},{title:"2. 5 Levels of Human + AI Service Autonomy",color:"#a5b4fc",items:["L1 Tool (90% Human | 10% AI) — General-purpose AI tools assist individual tasks","L2 Assistant — Specialized integrated AI assistants inside workflows","L3 Supervised Agent — AI agents execute tasks with human guardrails","L4 Autonomous AI Workforce — Agents run workflows; humans set goals & override","L5 Agentic Enterprise (10% Human | 90% AI) — Self-learning AI operates value chains"]},{title:"3. 5 Layers: Infrastructure to Intelligence",color:"#fde68a",items:["L1 Infrastructure & Hardware — Compute, cloud, chips & TCS HyperVault","L2 Data & Models — Strong data foundations & frontier/domain models","L3 Applications & Agents — AI-powered enterprise apps & intelligent agents","L4 Frameworks & Tools — Platforms, orchestration & governance tools","L5 Intelligence in Action — Physical & Digital AI driving real-world outcomes"]}],kn={1:{id:1,name:"tcs^AI Internal Transformation",zone:"AI Foundry Lab",hook:"Customer Zero & Ticketless Culture",color:"#06e6ff",hex:452351,badge:"Innovation Catalyst",artifact:"Innovation Crystal",coins:100,xp:100,videoActs:[{title:"Why Transform Internally First?",keyword:"CUSTOMER ZERO",caption:"TCS becomes Customer Zero—proving AI at scale inside IT, HR, Finance & Delivery first.",color:"#06e6ff"},{title:"Democratizing AI for Every Role",keyword:"TCS AI FOUNDRY",caption:"TCS AI Foundry gives every associate cloud-native tools, mentors & Ultimatix MAX Bot.",color:"#10b981"},{title:"From AI-Aware to AI Practitioner",keyword:"AI FLUENCY",caption:"AI Fridays, Hackathons & tcs^AI on Ultimatix power a proactive, ticketless enterprise.",color:"#f59e0b"}],slides:[{title:"Customer Zero: Proof Before Pitch",text:"TCS becomes its own first customer—building scalable proof points internally before taking them to clients.",roleTip:i=>`For ${i}: Use internal AI wins as tangible proof of what works in production.`,svg:'<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#0b1a30;"><rect x="20" y="25" width="160" height="60" rx="10" fill="#1e3a5f" stroke="#06e6ff"/><text x="100" y="52" fill="#7dd3fc" font-size="12" font-weight="bold" text-anchor="middle">TCS INTERNAL</text><text x="100" y="70" fill="#e2e8f0" font-size="11" text-anchor="middle">Customer Zero Proof</text><path d="M190 55 L230 55" stroke="#f59e0b" stroke-width="3"/><rect x="240" y="25" width="160" height="60" rx="10" fill="#1e3a5f" stroke="#10b981"/><text x="320" y="52" fill="#6ee7b7" font-size="12" font-weight="bold" text-anchor="middle">CLIENT SCALE</text><text x="320" y="70" fill="#e2e8f0" font-size="11" text-anchor="middle">Trusted Real Outcomes</text></svg>'},{title:"TCS AI Foundry & Ultimatix MAX Bot",text:"One of the world’s largest AI Foundries provides secure, on-demand infrastructure, mentors, and Ultimatix MAX Bot.",roleTip:i=>`For ${i}: Every role—tech or non-tech—has secure access to AI tools.`,svg:'<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#0b1a30;"><circle cx="110" cy="55" r="34" fill="#1e3a5f" stroke="#06e6ff" stroke-width="2"/><text x="110" y="59" fill="#06e6ff" font-size="12" font-weight="bold" text-anchor="middle">MAX BOT</text><rect x="180" y="22" width="215" height="66" rx="10" fill="#1e3a5f" stroke="#38bdf8"/><text x="287" y="49" fill="#f8fafc" font-size="12" font-weight="bold" text-anchor="middle">SECURE AI FOUNDRY</text><text x="287" y="69" fill="#94a3b8" font-size="11" text-anchor="middle">Cloud-Native · On-Demand · Governed</text></svg>'},{title:"AI Fridays, Hackathons & Ticketless Ops",text:"Initiatives on the tcs^AI Ultimatix site build daily AI fluency and move operations toward a ticketless enterprise.",roleTip:i=>`For ${i}: Shift from AI-aware to confident AI practitioner.`,svg:'<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#0b1a30;"><rect x="20" y="25" width="115" height="60" rx="8" fill="#1e3a5f" stroke="#f59e0b"/><text x="77" y="59" fill="#fde68a" font-size="11" font-weight="bold" text-anchor="middle">AI FRIDAYS</text><rect x="152" y="25" width="115" height="60" rx="8" fill="#1e3a5f" stroke="#ec4899"/><text x="209" y="59" fill="#fbcfe8" font-size="11" font-weight="bold" text-anchor="middle">HACKATHONS</text><rect x="284" y="25" width="115" height="60" rx="8" fill="#1e3a5f" stroke="#10b981"/><text x="341" y="59" fill="#6ee7b7" font-size="11" font-weight="bold" text-anchor="middle">TICKETLESS</text></svg>'}]},2:{id:2,name:"Redefining All Services",zone:"Service Mountain",hook:"5-Level Human + AI Autonomy",color:"#f59e0b",hex:16096779,badge:"Service Architect",artifact:"Service Compass",coins:200,xp:150,videoActs:[{title:"End-to-End Service Reimagination",keyword:"HUMAN + AI",caption:"TCS redesigns AD, AMS, QET, Cloud, SAP, Salesforce, ServiceNow & GBS end-to-end.",color:"#f59e0b"},{title:"5-Level Service Autonomy Model",keyword:"L1 → L5",caption:"From Tool (90H/10AI) to Agentic Enterprise (10H/90AI)—humans stay in the loop.",color:"#818cf8"},{title:"Effort to Outcome Delivery",keyword:"N+1 OUTCOMES",caption:"Assess maturity, use automation where AI isn’t right, and march toward zero tickets.",color:"#10b981"}],slides:[{title:"Redefining Every Service Line",text:"Instead of bolting AI onto old workflows, TCS reimagines AD, AMS, QET, Cloud & GBS end-to-end—using automation where AI isn’t the best fit.",roleTip:i=>`For ${i}: Focus on the best business outcome, not AI hype.`,svg:'<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#1e1b2e;"><rect x="20" y="24" width="380" height="62" rx="10" fill="#312e81" stroke="#f59e0b"/><text x="210" y="50" fill="#fde68a" font-size="12" font-weight="bold" text-anchor="middle">AD · AMS · QET · CLOUD · SAP · SALESFORCE · GBS</text><text x="210" y="70" fill="#e2e8f0" font-size="11" text-anchor="middle">Redesigned End-to-End for Measurable Outcomes</text></svg>'},{title:"The 5 Levels of Human + AI Autonomy",text:"Level 1 Tool (90H/10AI) → L2 Assistant → L3 Supervised Agent → L4 Autonomous Workforce → L5 Agentic Enterprise (10H/90AI).",roleTip:i=>`For ${i}: Human effort shifts from manual tasks to guiding & governing.`,svg:'<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#1e1b2e;"><rect x="20" y="36" width="380" height="26" rx="6" fill="#4f46e5"/><rect x="20" y="36" width="160" height="26" rx="6" fill="#f59e0b"/><text x="24" y="84" fill="#fde68a" font-size="11" font-weight="bold">Human Always in the Loop</text><text x="396" y="84" fill="#a5b4fc" font-size="11" font-weight="bold" text-anchor="end">Autonomous Execution Scales</text></svg>'},{title:"Assessment & N+1 Progression",text:"Most clients begin at Level 1 or 2. TCS assesses current maturity and charts outcome-focused N+1 leaps.",roleTip:i=>`For ${i}: March from effort-based tickets to friction-free zero tickets.`,svg:'<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#1e1b2e;"><circle cx="80" cy="55" r="24" fill="#475569" stroke="#f59e0b"/><text x="80" y="59" fill="#fff" font-size="11" text-anchor="middle">L1/L2</text><path d="M112 55 L176 55" stroke="#10b981" stroke-width="3"/><circle cx="210" cy="55" r="26" fill="#065f46" stroke="#10b981"/><text x="210" y="59" fill="#fff" font-size="11" text-anchor="middle">N+1</text><path d="M244 55 L306 55" stroke="#38bdf8" stroke-width="3"/><rect x="314" y="30" width="88" height="50" rx="8" fill="#1e3a5f" stroke="#38bdf8"/><text x="358" y="59" fill="#7dd3fc" font-size="11" font-weight="bold" text-anchor="middle">OUTCOME</text></svg>'}]},3:{id:3,name:"Future-Ready Talent Model",zone:"Talent Gardens",hook:"Learning by Doing & AI Coach",color:"#10b981",hex:1096065,badge:"Talent Builder",artifact:"Talent Beacon",coins:300,xp:200,videoActs:[{title:"People Transform First",keyword:"LEARN BY DOING",caption:"Learning alone never transforms—applying AI daily in real scenarios drives change.",color:"#10b981"},{title:"AI Learning Coach & Thinking Partner",keyword:"THINKING PARTNER",caption:"Personalized pathways from AI Learning Coach turn AI into a daily thinking partner.",color:"#38bdf8"},{title:"New Roles & Leadership Triad",keyword:"INTENT·ENERGY",caption:"Rapid Build Engineers & Leads rise alongside Intent, Energy, and Expression.",color:"#c084fc"}],slides:[{title:"From Learning AI to Applying AI",text:"TCS shifts from passive training to Learning by Doing—embedding AI directly into everyday problem-solving.",roleTip:i=>`For ${i}: Use AI as a daily thinking partner to validate decisions.`,svg:'<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#0f2922;"><rect x="24" y="25" width="165" height="60" rx="10" fill="#1b4332" stroke="#94a3b8"/><text x="106" y="59" fill="#cbd5e1" font-size="11" text-anchor="middle">Passive Slides ❌</text><path d="M196 55 L224 55" stroke="#10b981" stroke-width="3"/><rect x="232" y="25" width="165" height="60" rx="10" fill="#065f46" stroke="#34d399"/><text x="314" y="59" fill="#a7f3d0" font-size="11" font-weight="bold" text-anchor="middle">Learning by Doing ✅</text></svg>'},{title:"AI Learning Coach & Future Roles",text:"The AI Learning Coach adapts personalized upskilling while TCS hires AI-native talent and creates Rapid Build Engineers & Leads.",roleTip:i=>`For ${i}: Reskilling + AI-native teammates create unbeatable squads.`,svg:'<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#0f2922;"><rect x="25" y="24" width="175" height="62" rx="10" fill="#1b4332" stroke="#38bdf8"/><text x="112" y="59" fill="#7dd3fc" font-size="11" font-weight="bold" text-anchor="middle">AI LEARNING COACH</text><rect x="220" y="24" width="175" height="62" rx="10" fill="#1b4332" stroke="#c084fc"/><text x="307" y="59" fill="#e9d5ff" font-size="11" font-weight="bold" text-anchor="middle">RAPID BUILD ROLES</text></svg>'},{title:"Intent, Energy & Expression",text:"Leaders scale confidence by uniting clear purpose (Intent), conviction (Energy), and authentic connection (Expression).",roleTip:i=>`For ${i}: Communicate change clearly so clients and teams co-create value.`,svg:'<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#0f2922;"><circle cx="100" cy="55" r="30" fill="#065f46" stroke="#34d399"/><text x="100" y="59" fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">INTENT</text><circle cx="210" cy="55" r="30" fill="#065f46" stroke="#fbbf24"/><text x="210" y="59" fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">ENERGY</text><circle cx="320" cy="55" r="30" fill="#065f46" stroke="#c084fc"/><text x="320" y="59" fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">EXPRESSION</text></svg>'}]},4:{id:4,name:"Making AI Real for Clients",zone:"Sunset Control Tower",hook:"Innovate · Build · Scale ROI",color:"#fb923c",hex:16486972,badge:"Value Creator",artifact:"Value Engine Core",coins:400,xp:250,videoActs:[{title:"Escape Pilot Purgatory",keyword:"SCALE & ROI",caption:"Pilots only matter if they deliver measurable ROI, accountable owners & enterprise scale.",color:"#fb923c"},{title:"Get AI Ready & Lead with AI",keyword:"INNOVATE·BUILD·SCALE",caption:"Strengthen data, infra & security (Get AI Ready) to Lead with AI in weeks via Rapid Build Squads.",color:"#38bdf8"},{title:"Enterprise AI Office & Immersion",keyword:"GOVERNED VALUE",caption:"AI Immersion Days align teams while the Enterprise AI Office ensures Responsible AI & cost control.",color:"#10b981"}],slides:[{title:"Get AI Ready + Lead with AI",text:"TCS guides clients on two parallel tracks: strengthening data/infra/security foundations while scaling high-ROI business transformation.",roleTip:i=>`For ${i}: Design every initiative for production scale from day one.`,svg:'<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#1e1b2e;"><rect x="25" y="20" width="370" height="30" rx="8" fill="#312e81" stroke="#38bdf8"/><text x="210" y="40" fill="#7dd3fc" font-size="11" font-weight="bold" text-anchor="middle">LEAD WITH AI — Enterprise Value Chain Impact</text><rect x="25" y="60" width="370" height="30" rx="8" fill="#27272a" stroke="#f59e0b"/><text x="210" y="80" fill="#fde68a" font-size="11" font-weight="bold" text-anchor="middle">GET AI READY — Infra · Data · Systems · Security · Skilling</text></svg>'},{title:"AI Acceleration Playbook & Rapid Build Squads",text:"Innovate → Build → Scale! Rapid Build Squads unite AI-native talent, engineers & domain SMEs after an AI Immersion Day to deliver value in weeks.",roleTip:i=>`For ${i}: Bring proactive insights instead of waiting on slow specs.`,svg:'<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#1e1b2e;"><rect x="20" y="28" width="115" height="54" rx="8" fill="#312e81" stroke="#38bdf8"/><text x="77" y="59" fill="#7dd3fc" font-size="11" font-weight="bold" text-anchor="middle">INNOVATE</text><rect x="152" y="28" width="115" height="54" rx="8" fill="#312e81" stroke="#f59e0b"/><text x="209" y="59" fill="#fde68a" font-size="11" font-weight="bold" text-anchor="middle">BUILD (WEEKS)</text><rect x="284" y="28" width="115" height="54" rx="8" fill="#065f46" stroke="#10b981"/><text x="341" y="59" fill="#6ee7b7" font-size="11" font-weight="bold" text-anchor="middle">SCALE ROI</text></svg>'},{title:"Enterprise AI Office & Governance",text:"The Enterprise AI Office drives adoption, responsible AI, security, compliance, and strict cost control.",roleTip:i=>`For ${i}: Governance built from day one keeps solutions trusted at scale.`,svg:'<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#1e1b2e;"><rect x="35" y="24" width="350" height="62" rx="10" fill="#065f46" stroke="#34d399"/><text x="210" y="50" fill="#a7f3d0" font-size="12" font-weight="bold" text-anchor="middle">ENTERPRISE AI OFFICE</text><text x="210" y="70" fill="#e2e8f0" font-size="11" text-anchor="middle">Adoption · Responsible AI · Security · Cost Control</text></svg>'}]},5:{id:5,name:"AI Ecosystem Play",zone:"Global Ecosystem Nexus",hook:"Build-Partner-Acquire & Full-Stack",color:"#a855f7",hex:11032055,badge:"Ecosystem Orchestrator",artifact:"Ecosystem Nexus",coins:500,xp:300,videoActs:[{title:"Why No One Builds Alone",keyword:"BUILD·PARTNER·ACQUIRE",caption:"TCS combines organic Build, deep Partnerships, and selective Acquisitions to move faster.",color:"#a855f7"},{title:"4 Partnership Pillars + HyperVault",keyword:"HYPERVAULT & DEEP TECH",caption:"Enterprise, Domain, Deep Tech (Anthropic/OpenAI/NVIDIA/Mistral), AI-Native + TCS HyperVault w/ TPG.",color:"#f59e0b"},{title:"5 Layers: Infrastructure to Intelligence",keyword:"FULL-STACK AI",caption:"TCS orchestrates all 5 layers with deep client contextual knowledge.",color:"#38bdf8"}],slides:[{title:"Build – Partner – Acquire Strategy",text:"TCS builds TCS HyperVault (with TPG) for gigawatt AI compute, partners across 4 tiers, and acquires selectively to close capability gaps.",roleTip:i=>`For ${i}: Leverage ecosystem speed instead of rebuilding everything.`,svg:'<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#0b1120;"><rect x="20" y="28" width="115" height="54" rx="8" fill="#1e1b4b" stroke="#f59e0b"/><text x="77" y="59" fill="#fde68a" font-size="11" font-weight="bold" text-anchor="middle">BUILD (HyperVault)</text><rect x="152" y="28" width="115" height="54" rx="8" fill="#1e1b4b" stroke="#a855f7"/><text x="209" y="59" fill="#e9d5ff" font-size="11" font-weight="bold" text-anchor="middle">PARTNER (4 Tiers)</text><rect x="284" y="28" width="115" height="54" rx="8" fill="#1e1b4b" stroke="#f43f5e"/><text x="341" y="59" fill="#fda4af" font-size="11" font-weight="bold" text-anchor="middle">ACQUIRE (M&amp;A)</text></svg>'},{title:"4 Partnership Areas",text:"Enterprise & Domain CoEs (SAP/Salesforce/ServiceNow out-of-the-box AI), Deep Tech (Anthropic, OpenAI, NVIDIA, Mistral), and AI-Native startups.",roleTip:i=>`For ${i}: Co-innovate and plug best-in-class partners into client stacks.`,svg:'<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#0b1120;"><rect x="20" y="22" width="180" height="30" rx="6" fill="#1e3a5f" stroke="#38bdf8"/><text x="110" y="41" fill="#7dd3fc" font-size="10.5" font-weight="bold" text-anchor="middle">Enterprise &amp; Domain CoEs</text><rect x="220" y="22" width="180" height="30" rx="6" fill="#312e81" stroke="#a855f7"/><text x="310" y="41" fill="#e9d5ff" font-size="10.5" font-weight="bold" text-anchor="middle">Deep Tech Frontier Labs</text><rect x="20" y="62" width="180" height="30" rx="6" fill="#065f46" stroke="#10b981"/><text x="110" y="81" fill="#a7f3d0" font-size="10.5" font-weight="bold" text-anchor="middle">AI-Native Startups</text><rect x="220" y="62" width="180" height="30" rx="6" fill="#451a03" stroke="#f59e0b"/><text x="310" y="81" fill="#fde68a" font-size="10.5" font-weight="bold" text-anchor="middle">TCS HyperVault + TPG</text></svg>'},{title:"Full-Stack: Infrastructure to Intelligence",text:"1. Infrastructure & Hardware → 2. Data & Models → 3. Applications & Agents → 4. Frameworks & Tools → 5. Intelligence in Action.",roleTip:i=>`For ${i}: TCS acts as the trusted full-stack orchestrator.`,svg:'<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#0b1120;"><rect x="24" y="14" width="372" height="82" rx="10" fill="#1e1b4b" stroke="#a855f7"/><text x="210" y="38" fill="#e9d5ff" font-size="11" font-weight="bold" text-anchor="middle">INFRASTRUCTURE → DATA &amp; MODELS → APPS &amp; AGENTS</text><text x="210" y="60" fill="#7dd3fc" font-size="11" font-weight="bold" text-anchor="middle">→ FRAMEWORKS &amp; TOOLS → INTELLIGENCE IN ACTION</text><text x="210" y="82" fill="#fde68a" font-size="10.5" text-anchor="middle">Unified by TCS Contextual Knowledge</text></svg>'}]}},lr=[{id:"cobalt",name:"Cobalt Blazer",jacket:1920728,trim:452351,hair:1976635,pants:1976635},{id:"emerald",name:"Emerald Explorer",jacket:292951,trim:3462041,hair:7877903,pants:3359061},{id:"amber",name:"Amber Innovator",jacket:11817737,trim:16638023,hair:988970,pants:1976635}],cr=[{id:"dev",title:"Software Developer",tag:"Code & Rapid Build",color:"#38bdf8"},{id:"pm",title:"Project Manager",tag:"Delivery & Autonomy",color:"#818cf8"},{id:"hr",title:"HR & Talent Partner",tag:"Fluency & Reskilling",color:"#c084fc"},{id:"ba",title:"Business Analyst",tag:"Value & ROI Mapping",color:"#34d399"},{id:"sme",title:"Domain/Tech SME",tag:"Architecture & Stack",color:"#fbbf24"},{id:"assoc",title:"Associate/New Joiner",tag:"AI-First Mindset",color:"#f472b6"}];function cc(i,e){if(!i||!i.trim())return e||"assoc";const t=i.toLowerCase();return/dev|eng|cod|soft|qa|test|data|ml|ai|cyber|sec|cloud|sre|devops|arch/.test(t)?"dev":/pm|manag|lead|deliv|scrum|agile|program|direct|head|vp|exec|ops/.test(t)?"pm":/hr|human|talent|recruit|people|l&d|learn|train|cultur|enable/.test(t)?"hr":/ba|analy|consult|finan|sales|market|strateg|presal|client|account|procure/.test(t)?"ba":/sme|domain|spec|princ|expert|solution|sap|salesforce|servicenow|erp/.test(t)?"sme":"assoc"}function cn(i,e,t){if(i===1){const n={dev:{prompt:`Tight sprint deadline as ${t}. How do you bring AI into your build workflow right now?`,aLabel:"Embed TCS AI Foundry coding assistants & MAX Bot directly into daily sprints (Customer Zero)",bLabel:"Keep AI inside a separate R&D sandbox while coding the sprint manually"},pm:{prompt:`400+ recurring tickets hit your ${t} queue. What is your move?`,aLabel:"Launch a Customer Zero ticketless AI triage bot via AI Foundry immediately",bLabel:"Wait for a formal top-down corporate mandate before testing triage automation"},hr:{prompt:`Non-tech staff think AI is only for coders. As ${t}, how do you spark fluency?`,aLabel:"Host hands-on HR & Finance AI Fridays with Ultimatix MAX Bot",bLabel:"Send out a policy memo PDF to read next quarter"},ba:{prompt:`A client CIO asks if TCS AI is just hype. As ${t}, how do you respond?`,aLabel:"Lead with live TCS Customer Zero internal proof points & metrics",bLabel:"Walk through generic market analyst slides on LLM trends"},sme:{prompt:`You built a sharp diagnostic prototype as ${t}. Where does it go next?`,aLabel:"Publish it into TCS AI Foundry with enterprise guardrails for all TCSers",bLabel:"Keep it inside your specialist local folder for now"},assoc:{prompt:`Teammates are exploring tcs^AI on Ultimatix. As ${t}, what is your move?`,aLabel:"Pair with TCS AI Foundry & MAX Bot on real daily tasks today",bLabel:"Wait until a formal classroom assignment is scheduled"}},r=n[e]||n.assoc;return{s1:{speaker:`MAX · ${t} Situation 1`,text:r.prompt,a:{label:r.aLabel,meters:{adp:10,vel:8},style:"Catalyst",branch:"A"},b:{label:r.bLabel,meters:{trs:4,adp:-4},style:"Pragmatist",branch:"B"}},s2A:{speaker:`MAX · ${t} Follow-Up`,text:"Your Helper Drones are humming! How do you scale this Customer Zero win across the unit?",a:{label:"Showcase the workflow at Friday’s AI Hackathon & tcs^AI Ultimatix hub",meters:{adp:8,roi:6},style:"Catalyst"},b:{label:"Document reusable guardrails inside AI Foundry for peer teams",meters:{trs:8,vel:4},style:"Strategist"}},s2B:{speaker:`MAX · ${t} Follow-Up`,text:"A Mega Shadow-AI Glitch appeared from siloed habits! How do you turn it into an AI Foundry win?",a:{label:"Migrate the team onto governed TCS AI Foundry tools & run an AI Friday demo",meters:{trs:10,adp:8},style:"Strategist"},b:{label:"Pair teammates with Ultimatix MAX Bot for guided onboarding",meters:{adp:8,vel:6},style:"Catalyst"}}}}return i===2?{s1:{speaker:`Rahul · ${t} Autonomy Dilemma`,text:`A client asks to jump your ${t} service line from Level 1 directly to Level 5 overnight. Your call?`,a:{label:"Guide outcome-focused N+1 progression with Human+AI guardrails & clear assessment",meters:{roi:10,trs:8},style:"Strategist",branch:"A"},b:{label:"Overclock to Level 5 immediately at maximum speed to test limits",meters:{vel:8,trs:-6},style:"Catalyst",branch:"B"}},s2A:{speaker:"Rahul · N+1 Scaling",text:"Your N+1 pipeline is rock solid! Where do you expand autonomy next?",a:{label:"Extend end-to-end redesign across GBS, SAP/Salesforce & zero-ticket ops",meters:{roi:8,adp:6},style:"Orchestrator"},b:{label:"Use deterministic automation where AI isn’t the right fit",meters:{trs:8,vel:6},style:"Pragmatist"}},s2B:{speaker:"Rahul · Turbo Stabilization",text:"The conveyor hit turbo speed! How do you keep humans safely in the loop?",a:{label:"Install Human Override & Governance Gates on critical decisions",meters:{trs:12,roi:6},style:"Strategist"},b:{label:"Calibrate N+1 checkpoints so effort steadily shifts to outcomes",meters:{adp:8,trs:6},style:"Pragmatist"}}}:i===3?{s1:{speaker:`Talent Coach · ${t} Dilemma`,text:`Your ${t} team feels anxious about AI shifting job roles. How do you build confidence?`,a:{label:"Launch Learning by Doing with AI Learning Coach & daily Thinking Partner practice",meters:{adp:10,trs:8},style:"Catalyst",branch:"A"},b:{label:"Roll out a mandatory slide-deck course first before hands-on tools",meters:{vel:4,adp:-5},style:"Pragmatist",branch:"B"}},s2A:{speaker:"Talent Coach · Sanctuary Summit",text:"Emerald skill bridges bloomed! How do you lead the next wave using Intent, Energy & Expression?",a:{label:"Launch a cross-role Rapid Build mentorship circle uniting reskilled & AI-native talent",meters:{adp:8,vel:8},style:"Orchestrator"},b:{label:"Share clear purpose (Intent) and customer impact stories with conviction",meters:{trs:8,roi:6},style:"Catalyst"}},s2B:{speaker:"Talent Coach · Sanctuary Summit",text:"Gusty wind rings tested your team’s agility. How do you convert passive learners now?",a:{label:"Shift immediately to hands-on AI Learning Coach challenges in real work",meters:{adp:10,vel:6},style:"Catalyst"},b:{label:"Coach leaders on Intent, Energy & Expression to inspire active practice",meters:{trs:10,adp:6},style:"Strategist"}}}:i===4?{s1:{speaker:`Anita · ${t} Value Decision`,text:"Should we launch 10 flashy AI pilots right away, or fund 2 high-ROI production builds with Get AI Ready foundations?",a:{label:"Design for scale & measurable ROI first (Get AI Ready + Lead with AI)",meters:{roi:10,trs:8},style:"Strategist",branch:"A"},b:{label:"Launch all 10 fast pilots to show immediate visible activity",meters:{vel:6,roi:-5},style:"Catalyst",branch:"B"}},s2A:{speaker:"Anita · Enterprise Scale",text:"Golden speed boosts are active! How do we keep scaled AI governed and cost-effective?",a:{label:"Establish an Enterprise AI Office for Responsible AI, compliance & cost control",meters:{trs:10,roi:8},style:"Strategist"},b:{label:"Deploy Rapid Build Squads after an AI Immersion Day to scale across the value chain",meters:{vel:8,roi:8},style:"Orchestrator"}},s2B:{speaker:"Anita · Cost Sprawl Rescue",text:"A 4th Cost Sprawl Pod popped up from uncoordinated pilots! How do you consolidate?",a:{label:"Fold the 10 pilots into one Enterprise AI Office + Rapid Build roadmap",meters:{roi:10,trs:8},style:"Strategist"},b:{label:"Run an AI Immersion Day to align Business & IT on top 2 ROI cases",meters:{adp:8,roi:8},style:"Orchestrator"}}}:{s1:{speaker:`Global Nexus · ${t} Strategy`,text:`A client needs an end-to-end Industry AI solution in 12 weeks. How should ${t} assemble the stack?`,a:{label:"Orchestrate Build (HyperVault) + Partner (Deep Tech & CoEs) + Acquire (M&A)",meters:{roi:12,vel:10},style:"Orchestrator",branch:"A"},b:{label:"Build every single infrastructure, model, and app layer strictly in-house",meters:{trs:5,vel:-6},style:"Pragmatist",branch:"B"}},s2A:{speaker:"Global Nexus · Full-Stack Pitch",text:"Golden synergy rings link all 5 layers! How do you differentiate TCS to the client board?",a:{label:"Combine full-stack Infrastructure-to-Intelligence orchestration with deep client context",meters:{roi:10,trs:8},style:"Orchestrator"},b:{label:"Highlight out-of-the-box Enterprise CoEs + Deep Tech lab certifications",meters:{adp:8,vel:8},style:"Strategist"}},s2B:{speaker:"Global Nexus · Ecosystem Boost",text:"In-house overload triggered! Link Partner CoEs to complete the full 5-layer stack.",a:{label:"Integrate Deep Tech (Anthropic/OpenAI/NVIDIA/Mistral) & Enterprise CoE accelerators",meters:{vel:10,roi:8},style:"Orchestrator"},b:{label:"Use TCS HyperVault & selective M&A to close remaining gaps fast",meters:{roi:8,trs:8},style:"Strategist"}}}}function Wm(){const i=document.createElement("canvas");for(const e of[{antialias:!0},{antialias:!1,powerPreference:"low-power",failIfMajorPerformanceCaveat:!1}])try{if(i.getContext("webgl2",e)||i.getContext("webgl",e)||i.getContext("experimental-webgl",e))return e}catch{}return null}function Xm(i){const e=Wm();let t=!1,n=null,r=null;const s=new Nm;s.background=new ke(5089498),s.fog=new Vi(8308963,.0065);const a=new $t(52,window.innerWidth/window.innerHeight,.2,260);a.position.set(0,18,36);const o=new Bm(14412542,3046747,.85);s.add(o);const l=new Hm(16775149,.88);l.position.set(38,64,32),l.castShadow=!0,l.shadow.mapSize.width=2048,l.shadow.mapSize.height=2048;const d=56;if(l.shadow.camera.left=-d,l.shadow.camera.right=d,l.shadow.camera.top=d,l.shadow.camera.bottom=-d,s.add(l),i.innerHTML="",e)try{n=new Um({...e,antialias:!0}),n.setSize(window.innerWidth,window.innerHeight),n.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),n.shadowMap.enabled=!0,n.shadowMap.type=Tl,n.toneMapping=Rl,n.toneMappingExposure=1.08,"outputColorSpace"in n&&Xt&&(n.outputColorSpace=Xt),i.appendChild(n.domElement),t=!0}catch{t=!1}t||(r=document.createElement("canvas"),r.width=window.innerWidth,r.height=window.innerHeight,i.appendChild(r));const u=()=>{a.aspect=window.innerWidth/window.innerHeight,a.updateProjectionMatrix(),t&&n?n.setSize(window.innerWidth,window.innerHeight):r&&(r.width=window.innerWidth,r.height=window.innerHeight)};return{useWebGL:t,renderer:n,swCanvas:r,domElement:t?n.domElement:r,scene:s,camera:a,hemiLight:o,sunLight:l,resize:u}}function $m(i,e,t,n,r,s,a){if(!i||!e)return;const o=i.getContext("2d"),l=i.width,d=i.height;o.fillStyle="#"+e.skyHex.toString(16).padStart(6,"0"),o.fillRect(0,0,l,d*.54),o.fillStyle=e.id==="hub"?"#2e7d5b":"#1e3a5f",o.fillRect(0,d*.54,l,d*.46);const u=t.x+Math.sin(n)*s,c=t.y+7.5,p=t.z+Math.cos(n)*s;function g(f,h,b){const M=f-u,A=h-c,C=b-p,T=Math.cos(-n),v=Math.sin(-n),w=M*T-C*v,P=M*v+C*T,m=Math.cos(r),_=Math.sin(r),I=A*m+P*_,L=-A*_+P*m;if(L>=-.8)return null;const k=d*.85/-L;return{x:l/2+w*k,y:d/2-I*k,s:k,z:-L}}const x=[];e.interactables.forEach(f=>{if(f.visibleFn&&!f.visibleFn())return;const h=g(f.x,(f.y||1)+Math.sin(a*2)*.15,f.z);h&&x.push({z:h.z,p:h,col:f.id.includes("portal")?"#f59e0b":"#06e6ff",r:Math.max(8,h.s*.55)})});const y=g(t.x,t.y+1.1,t.z);y&&x.push({z:y.z,p:y,col:"#38bdf8",r:Math.max(10,y.s*.65)}),x.sort((f,h)=>h.z-f.z).forEach(f=>{o.fillStyle=f.col,o.beginPath(),o.arc(f.p.x,f.p.y,f.r,0,Math.PI*2),o.fill(),o.strokeStyle="#fff",o.lineWidth=2,o.stroke()})}class qm{constructor(){this.birds=[],this.swayingTrees=[],this.clouds=[],this.sparkles=[],this.waterMeshes=[],this.fountains=[],this.strollers=[],this.bursts=[]}addBirdFlock(e,t=14,n=[0,18,0],r=32){const s=new Ue({color:16317180}),a=new Ue({color:12248829,side:Ut});for(let o=0;o<t;o++){const l=new Je,d=new q(new fr(.14,.55,6),s);d.rotation.x=Math.PI/2,l.add(d);const u=new q(new ti(.48,.22),a);u.position.set(-.26,.02,0),u.rotation.x=-Math.PI/2,l.add(u);const c=new q(new ti(.48,.22),a);c.position.set(.26,.02,0),c.rotation.x=-Math.PI/2,l.add(c),l.userData={cx:n[0],cy:n[1]+o%4*1.5,cz:n[2],r:r+o%4*4,speed:.24+o%3*.05,angle:o/t*Math.PI*2,wingL:u,wingR:c,flapPhase:o*.8},e.add(l),this.birds.push(l)}}addLushTree(e,t,n,r=1096065,s=1){const a=new Je,o=new q(new je(.24*s,.38*s,1.8*s,10),new Ue({color:7877903}));o.position.y=.9*s,o.castShadow=!0,a.add(o);const l=new Je;l.position.y=1.7*s;const d=new Ue({color:r});return[[0,.75*s,0,1.4*s],[-.5*s,1.25*s,.22*s,.95*s],[.48*s,1.3*s,-.22*s,.92*s],[0,1.72*s,0,.85*s]].forEach(([u,c,p,g])=>{const x=new q(new Nt(g,12,10),d);x.position.set(u,c,p),x.castShadow=!0,l.add(x)}),a.add(l),a.position.set(t,0,n),e.add(a),this.swayingTrees.push({foliage:l,phase:t*.25+n*.19}),a}addFlowerPatch(e,t,n,r=5){const s=[16638023,16020150,3718648,16486972];for(let a=0;a<r;a++){const o=new q(new Nt(.16,6,6),new _t({color:s[a%s.length]}));o.position.set(t+(Math.random()-.5)*2.2,.16,n+(Math.random()-.5)*2.2),e.add(o)}}addFountainParticles(e,t,n,r,s=18,a=12248829){const o=new _t({color:a});for(let l=0;l<s;l++){const d=new q(new Nt(.09,6,6),o),u=l/s*Math.PI*2;d.userData={cx:t,cy:n,cz:r,angle:u,phase:l*.4},e.add(d),this.fountains.push(d)}}addStrollingNPC(e,t,n,r,s,a=2.2){const o=t(r,s);return o.position.set(n[0][0],0,n[0][1]),e.add(o),this.strollers.push({mesh:o,pts:n,idx:0,speed:a,walkPhase:Math.random()*6}),o}addClouds(e,t=8,n=30){const r=new Ue({color:16317180,transparent:!0,opacity:.84});for(let s=0;s<t;s++){const a=new Je;[[-1.4,0,0,1.3],[0,.4,0,1.6],[1.5,-.05,0,1.2]].forEach(([o,l,d,u])=>{const c=new q(new Nt(u,10,10),r);c.position.set(o,l,d),a.add(c)}),a.position.set((s-t/2)*20,n+s%3*2.5,-45+s%4*24),a.userData.speed=.85+s%3*.35,e.add(a),this.clouds.push(a)}}addSparkleCluster(e,t=26,n=16638023,r=[0,2,0],s=24){const a=new _t({color:n});for(let o=0;o<t;o++){const l=new q(new Nt(.08,6,6),a),d=r[0]+(Math.random()-.5)*s*2,u=r[1]+Math.random()*3.8,c=r[2]+(Math.random()-.5)*s*2;l.position.set(d,u,c),l.userData={bx:d,by:u,bz:c,phase:Math.random()*6.28},e.add(l),this.sparkles.push(l)}}addWaterSurface(e,t,n,r,s,a,o=959977){const l=new q(new ti(t,n,12,12),new be({color:o,roughness:.15,metalness:.25,transparent:!0,opacity:.86}));return l.rotation.x=-Math.PI/2,l.position.set(r,s,a),e.add(l),this.waterMeshes.push({mesh:l,baseY:s}),l}spawnBurst(e,t,n,r,s=1096065,a=14){if(e)for(let o=0;o<a;o++){const l=new q(new Te(.14,.14,.14),new _t({color:o%2===0?s:16638023}));l.position.set(t,n+.3,r);const d=Math.random()*Math.PI*2,u=2.5+Math.random()*4.5;l.userData={vx:Math.cos(d)*u,vy:3.5+Math.random()*4.5,vz:Math.sin(d)*u,life:.85},e.add(l),this.bursts.push({mesh:l,parent:e})}}update(e,t){this.birds.forEach(n=>{const r=n.userData;r.angle+=e*r.speed;const s=r.cx+Math.sin(r.angle)*r.r,a=r.cz+Math.sin(r.angle*2)*(r.r*.48);n.position.set(s,r.cy+Math.sin(t*2+r.flapPhase)*.45,a),n.rotation.y=Math.atan2(Math.cos(r.angle)*r.r,Math.cos(r.angle*2)*r.r*.96);const o=Math.sin(t*9+r.flapPhase)*.55;r.wingL.rotation.z=o,r.wingR.rotation.z=-o}),this.swayingTrees.forEach(n=>{n.foliage.rotation.z=Math.sin(t*1.4+n.phase)*.045,n.foliage.rotation.x=Math.cos(t*1.1+n.phase)*.03}),this.clouds.forEach(n=>{n.position.x+=e*n.userData.speed,n.position.x>80&&(n.position.x=-80)}),this.sparkles.forEach(n=>{const r=n.userData;n.position.y=r.by+Math.sin(t*1.8+r.phase)*.45,n.position.x=r.bx+Math.cos(t*1.1+r.phase)*.35}),this.waterMeshes.forEach(n=>{n.mesh.position.y=n.baseY+Math.sin(t*2.1)*.035}),this.fountains.forEach(n=>{const r=n.userData,s=(t*1.2+r.phase)%1,a=s*2.4;n.position.set(r.cx+Math.cos(r.angle)*a,r.cy+Math.sin(s*Math.PI)*2.2,r.cz+Math.sin(r.angle)*a)}),this.strollers.forEach(n=>{if(!n.mesh.parent||!n.mesh.parent.visible)return;const r=n.pts[n.idx],s=r[0]-n.mesh.position.x,a=r[1]-n.mesh.position.z,o=Math.hypot(s,a);if(o<.4)n.idx=(n.idx+1)%n.pts.length;else{n.mesh.position.x+=s/o*n.speed*e,n.mesh.position.z+=a/o*n.speed*e,n.mesh.rotation.y=Math.atan2(s,a),n.walkPhase+=e*7;const l=n.mesh.userData;if(l&&l.hipL){const d=Math.sin(n.walkPhase)*.45;l.hipL.rotation.x=d,l.hipR.rotation.x=-d,l.armL.rotation.x=-d*.6,l.armR.rotation.x=d*.6}}});for(let n=this.bursts.length-1;n>=0;n--){const r=this.bursts[n],s=r.mesh.userData;s.life-=e,s.vy-=14*e,r.mesh.position.x+=s.vx*e,r.mesh.position.y+=s.vy*e,r.mesh.position.z+=s.vz*e,r.mesh.rotation.x+=e*6,r.mesh.rotation.y+=e*6,s.life<=0&&(r.parent.remove(r.mesh),r.mesh.geometry.dispose(),r.mesh.material.dispose(),this.bursts.splice(n,1))}}}function dc(i="cobalt"){const e=lr.find(_=>_.id===i)||lr[0],t=new Je,n=new q(new Wi(.62,.78,28),new _t({color:e.trim,side:Ut,transparent:!0,opacity:.78}));n.rotation.x=-Math.PI/2,n.position.y=.04,t.add(n);const r=new Ue({color:e.pants}),s=new Ue({color:988970}),a=new Je;a.position.set(-.18,.85,0);const o=new Je;o.position.set(.18,.85,0),[a,o].forEach(_=>{const I=new q(new Te(.24,.65,.26),r);I.position.y=-.34,I.castShadow=!0,_.add(I);const L=new q(new Te(.26,.22,.34),s);L.position.set(0,-.72,.05),L.castShadow=!0,_.add(L),t.add(_)});const l=new Je;l.position.y=1.28;const d=new Ue({color:e.jacket}),u=new be({color:e.trim,emissive:e.trim,emissiveIntensity:.65}),c=new q(new Te(.76,.84,.42),d);c.castShadow=!0,l.add(c);const p=new q(new Te(.28,.26,.44),new Ue({color:14870768}));p.position.y=.3,l.add(p);const g=new q(new Te(.14,.42,.44),u);g.position.set(.18,.05,0),l.add(g);const x=new q(new Te(.52,.56,.24),new Ue({color:3359061}));x.position.set(0,.02,-.3),x.castShadow=!0,l.add(x);const y=new q(new Te(.36,.08,.04),u);y.position.set(0,.14,-.43),l.add(y),t.add(l);const f=new Ue({color:15843965}),h=new Je;h.position.set(-.48,1.62,0);const b=new Je;b.position.set(.48,1.62,0),[h,b].forEach(_=>{const I=new q(new Te(.2,.58,.22),d);I.position.y=-.26,I.castShadow=!0,_.add(I);const L=new q(new Nt(.11,10,10),f);L.position.y=-.58,_.add(L),t.add(_)});const M=new Je;M.position.y=1.98;const A=new q(new Nt(.34,14,14),f);A.castShadow=!0,M.add(A);const C=new _t({color:988970}),T=new _t({color:16777215});[-.11,.11].forEach(_=>{const I=new q(new Nt(.052,8,8),C);I.position.set(_,.03,.3),M.add(I);const L=new q(new Nt(.018,6,6),T);L.position.set(_+.015,.05,.34),M.add(L)});const v=new Ue({color:e.hair}),w=new q(new Te(.68,.22,.66),v);w.position.set(0,.26,-.02),M.add(w);const P=new q(new Te(.66,.38,.22),v);P.position.set(0,.06,-.26),M.add(P);const m=new q(new Te(.26,.14,.22),v);return m.position.set(.06,.35,.16),m.rotation.z=-.2,M.add(m),t.add(M),t.userData={hipL:a,hipR:o,armL:h,armR:b,torso:l,headGrp:M,jacketMat:d,trimMat:u,hairMat:v,pantMat:r,ring:n},t}function Ym(i,e,t){const n=lr.find(s=>s.id===t)||lr[0];if(!(i!=null&&i.userData))return;const r=i.userData;r.jacketMat.color.setHex(n.jacket),r.trimMat.color.setHex(n.trim),r.trimMat.emissive.setHex(n.trim),r.hairMat.color.setHex(n.hair),r.pantMat.color.setHex(n.pants),r.ring.material.color.setHex(n.trim),e&&e.material.emissive.setHex(n.trim)}function rr(i,e){const t=dc("cobalt");t.userData.jacketMat.color.setHex(i),t.userData.trimMat.color.setHex(e),t.userData.trimMat.emissive.setHex(e);const n=new q(new ln(.2,0),new be({color:e,emissive:e,emissiveIntensity:.9}));return n.position.y=2.65,t.add(n),t}function Zm(){const i=new Je,e=new q(new Nt(.36,18,18),new be({color:16317180,roughness:.25,metalness:.2}));i.add(e);const t=new q(new Te(.46,.18,.16),new Ue({color:988970}));t.position.set(0,.03,.3),i.add(t);const n=new _t({color:452351}),r=[-.11,.11].map(a=>{const o=new q(new Nt(.045,8,8),n);return o.position.set(a,.03,.38),i.add(o),o}),s=new q(new Ot(.48,.045,10,32),new be({color:16096779,emissive:14251782,emissiveIntensity:.8}));return s.rotation.x=Math.PI/2.25,s.position.y=.22,i.add(s),i.userData={eyes:r,halo:s},i}class Km{constructor(e){this.el=e,this.hideAt=0}say(e,t=4500){this.el.textContent=e,this.el.classList.remove("hidden"),this.hideAt=Date.now()+t}update(e,t,n){if(Date.now()>this.hideAt){this.el.classList.add("hidden");return}if(!n||!t){this.el.style.left="50%",this.el.style.top="130px";return}const r=new F(e.x,e.y+.72,e.z);if(r.project(t),r.z>1){this.el.classList.add("hidden");return}const s=(r.x*.5+.5)*window.innerWidth,a=(-r.y*.5+.5)*window.innerHeight;this.el.style.left=`${Math.max(140,Math.min(window.innerWidth-140,s))}px`,this.el.style.top=`${Math.max(85,Math.min(window.innerHeight-120,a))}px`}}function jm(i,e,t,n){if(!i)return;const r=i.userData;let s=0;if(e.celebrateT>0?(e.celebrateT-=t,s=Math.abs(Math.sin(e.celebrateT*8))*.65,i.rotation.y+=t*8):i.rotation.y=e.rotY,!e.grounded)r.hipL.rotation.x=.35,r.hipR.rotation.x=-.25,r.armL.rotation.x=-.85,r.armR.rotation.x=-.85;else if(e.walkPhase>0){const a=Math.sin(e.walkPhase)*.65;r.hipL.rotation.x=a,r.hipR.rotation.x=-a,r.armL.rotation.x=-a*.75,r.armR.rotation.x=a*.75,s+=Math.abs(Math.sin(e.walkPhase))*.08}else r.hipL.rotation.x=0,r.hipR.rotation.x=0,r.armL.rotation.x=0,r.armR.rotation.x=0,r.torso.position.y=1.28+Math.sin(n*2.4)*.025;i.position.set(e.x,e.y+s,e.z)}class Jm{constructor(e,t){this.scene=e,this.sfx=t,this.worlds={},this.activeId="hub",this.signUpdaters=[]}register(e){this.worlds[e.id]=e,e.group&&(e.group.visible=e.id===this.activeId,this.scene.add(e.group))}get active(){return this.worlds[this.activeId]}sampleGroundY(e,t,n){let r=null;for(const s of e.walkZones)if(!(s.activeFn&&!s.activeFn())&&t>=s.minX&&t<=s.maxX&&n>=s.minZ&&n<=s.maxZ){const a=s.yFn(t,n);(r===null||a>r)&&(r=a)}return r}isValidPos(e,t,n,r,s){const a=this.active;if(!a)return{ok:!1,y:n};if(a.bounds&&(e<a.bounds.minX||e>a.bounds.maxX||t<a.bounds.minZ||t>a.bounds.maxZ))return{ok:!1,y:n};for(const l of a.colliders)if(!(l.gateId&&s.unlockedPillar>=l.gateId)&&Math.hypot(e-l.x,t-l.z)<l.r+.48)return{ok:!1,y:n};if(!r)return{ok:!0,y:n};const o=this.sampleGroundY(a,e,t);return o===null||o-n>1.85?{ok:!1,y:n}:{ok:!0,y:o}}enterWorld(e,t,n,r,s){if(t.transitioning)return;const a=this.worlds[e];if(!a)return;t.transitioning=!0,this.sfx.warp(),this.sfx.setBiome(e);const o=document.getElementById("warpOverlay");document.getElementById("warpTitle").textContent=a.title,document.getElementById("warpSub").textContent=a.sub,o.classList.add("active"),setTimeout(()=>{Object.values(this.worlds).forEach(l=>{l.group&&(l.group.visible=l.id===e)}),this.scene.background.setHex(a.skyHex),this.scene.fog=new Vi(a.fogHex,.0055),this.activeId=e,t.world=e,n.x=a.spawn.x,n.y=a.spawn.y,n.z=a.spawn.z,n.vy=0,n.grounded=!0,n.rotY=a.spawn.rotY||0,n.target=null,r.x=n.x+1.5,r.y=n.y+1.5,r.z=n.z+1.2,s&&s(a)},520),setTimeout(()=>{o.classList.remove("active"),t.transitioning=!1},1100)}refreshSignboards(e){this.signUpdaters.forEach(t=>t(e))}}function vt(i,e="rgba(10,18,38,0.9)",t="#f8fafc",n="#38bdf8",r=4.6){const s=document.createElement("canvas");s.width=512,s.height=128;const a=s.getContext("2d");a.fillStyle=e,a.beginPath(),a.roundRect(10,14,492,100,22),a.fill(),a.lineWidth=5,a.strokeStyle=n,a.stroke(),a.fillStyle=t,a.textAlign="center",a.textBaseline="middle",a.font="bold 34px Inter, sans-serif",a.fillText(i,256,65,456);const o=new oc(s),l=new rc(new ca({map:o,transparent:!0}));return l.scale.set(r,r*.25,1),l}function Qm(i,e){const t=document.createElement("canvas");t.width=560,t.height=240;const n=t.getContext("2d"),r=new oc(t),s=new rc(new ca({map:r,transparent:!0}));return s.scale.set(8.2,3.5,1),{sprite:s,redraw:o=>{const l=e(o);n.clearRect(0,0,560,240),n.fillStyle=i.color,n.beginPath(),n.arc(280,38,30,0,Math.PI*2),n.fill(),n.fillStyle="#091124",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Inter, sans-serif",n.fillText(String(i.id),280,40),n.fillStyle="rgba(10, 18, 38, 0.94)",n.beginPath(),n.roundRect(10,74,540,156,22),n.fill(),n.lineWidth=5,n.strokeStyle=i.color,n.stroke(),n.fillStyle=i.color,n.font="bold 25px Inter, sans-serif",n.fillText(`PILLAR ${i.id} • ${i.zone.toUpperCase()}`,280,110),n.fillStyle="#f8fafc",n.font="bold 20px Inter, sans-serif",n.fillText(i.hook,280,146),n.fillStyle=l.bg,n.beginPath(),n.roundRect(75,168,410,46,23),n.fill(),n.fillStyle=l.fg,n.font="bold 20px Inter, sans-serif",n.fillText(l.label,280,192),r.needsUpdate=!0}}}function Xi(i,{x:e,z:t,rotY:n,colorHex:r,label:s,targetWorld:a,gateId:o=null,meta:l=null,worldMgr:d=null,stateRef:u=null,onLocked:c=null}){const p=new Je;[-2.2,2.2].forEach(f=>{const h=new q(new je(.35,.45,5,12),new Ue({color:3886435}));h.position.set(f,2.5,0),h.castShadow=!0,p.add(h)});const g=new q(new Ot(2.2,.3,10,24,Math.PI),new Ue({color:3886435}));g.position.set(0,4.8,0),p.add(g);const x=new q(new us(2.1,28),new _t({color:r,side:Ut,transparent:!0,opacity:.68}));x.position.set(0,2.6,0),p.add(x);let y=null;if(o&&(y=new q(new ln(.85,0),new be({color:16096779,emissive:14251782,emissiveIntensity:.9})),y.position.set(0,2.6,.25),p.add(y),i.colliders.push({x:e,z:t,r:2.4,gateId:o})),l&&d){const f=Qm(l,h=>h.completedPillars[l.id]?{label:"✅ MASTERED — REPLAY",bg:"#065f46",fg:"#a7f3d0"}:h.unlockedPillar>=l.id?{label:"🟢 OPEN — ENTER",bg:"#0284c7",fg:"#ffffff"}:{label:`🔒 LOCKED — Complete Pillar ${l.id-1}`,bg:"#334155",fg:"#fbbf24"});f.sprite.position.set(0,8.8,0),p.add(f.sprite),d.signUpdaters.push(f.redraw),u&&f.redraw(u)}return p.position.set(e,0,t),p.rotation.y=n,i.group.add(p),i.interactables.push({id:`portal_${i.id}_${a}`,x:e,y:1.5,z:t,radius:3.8,label:()=>o&&u&&u.unlockedPillar<o?`Portal ${o} Locked (Complete Pillar ${o-1})`:s,action:()=>{o&&u&&u.unlockedPillar<o?c&&c(o):d.enterWorld(a,u,i.playerRef,i.maxRef,i.onEnterCallback)}}),{group:p,vortex:x,lockMesh:y}}function e0({worldMgr:i,ambient:e,state:t,player:n,maxPos:r,ctx:s}){const a={id:"hub",title:"TCS Grand Concourse",sub:"Central Transformation Hub · Sequential 1 → 5 Promenade",skyHex:5089498,fogHex:8308963,spawn:{x:0,y:0,z:12,rotY:Math.PI},group:new Je,bounds:{minX:-65,maxX:65,minZ:-65,maxZ:65},walkZones:[{minX:-66,maxX:66,minZ:-66,maxZ:66,yFn:()=>0}],colliders:[],interactables:[],playerRef:n,maxRef:r,onEnterCallback:s.onWorldSwapped,update:null},o=new q(new us(72,64),new Ue({color:3046747}));o.rotation.x=-Math.PI/2,o.receiveShadow=!0,a.group.add(o);const l=new q(new Wi(58,72,64),new Ue({color:3443814}));l.rotation.x=-Math.PI/2,l.position.y=.01,a.group.add(l),[[-46,18,-58],[48,22,-56],[0,26,-72]].forEach(([_,I,L])=>{const k=new q(new je(7,3.5,3.2,8),new Ue({color:2645601}));k.position.set(_,I,L),a.group.add(k);const Y=new q(new je(7.2,7.2,.5,8),new Ue({color:3462041}));Y.position.set(_,I+1.7,L),a.group.add(Y)});const d=new q(new je(16,16.5,.24,12),new Ue({color:3886435}));d.position.y=.08,d.receiveShadow=!0,a.group.add(d),[16,9].forEach(_=>{const I=new q(new Ot(_,.18,10,48),new be({color:16096779,emissive:14251782,emissiveIntensity:.45}));I.rotation.x=Math.PI/2,I.position.y=.2,a.group.add(I)}),e.addWaterSurface(a.group,8.5,8.5,0,.23,0,959977),e.addFountainParticles(a.group,0,1.4,0,20,12248829);const u=new Je,c=new q(new je(2,2.4,.8,12),new Ue({color:2899541}));c.position.y=.5,u.add(c);const p=new q(new ln(1.75,0),new be({color:452351,emissive:165063,emissiveIntensity:.65}));p.scale.set(.85,1.9,.85),p.position.y=3.8,u.add(p);const g=new q(new Ot(2.6,.09,10,40),new be({color:16096779,emissive:14251782,emissiveIntensity:.65}));g.position.y=3.8,u.add(g),a.group.add(u),a.colliders.push({x:0,z:0,r:2.5}),a.interactables.push({id:"hub_codex",x:0,y:1.5,z:0,radius:4.8,label:"Inspect TCS AI Core Spire (3×5 Codex)",action:()=>s.openCodex()});const x=new Je,y=new q(new je(4.5,4.8,.25,8),new Ue({color:3886435}));y.position.y=.12,x.add(y);for(let _=0;_<6;_++){const I=_/6*Math.PI*2,L=new q(new je(.18,.22,3.8,8),new Ue({color:16096779}));L.position.set(Math.cos(I)*3.8,2,Math.sin(I)*3.8),x.add(L)}const f=new q(new fr(4.8,1.6,8),new Ue({color:1981023}));f.position.y=4.6,x.add(f),x.position.set(0,0,26),a.group.add(x);const h=vt("📘 3×5 CODEX GAZEBO");h.position.set(0,5.8,26),a.group.add(h),a.interactables.push({id:"hub_gazebo",x:0,y:1,z:26,radius:4.5,label:"Open 3×5 Codex Gazebo",action:()=>s.openCodex()});const b=rr(1920728,16096779);b.position.set(7.5,0,-4.5),b.rotation.y=-.6,a.group.add(b),a.colliders.push({x:7.5,z:-4.5,r:.7}),a.interactables.push({id:"hub_rahul",x:7.5,y:0,z:-4.5,radius:3.4,label:"Talk to Rahul (TCS Client Partner)",action:()=>s.openDialogue([{speaker:"Rahul · TCS Client Partner",text:`Welcome, ${t.playerName}! Follow the Golden Promenade ahead from Portal 1 through Portal 5!`},{speaker:"Rahul · TCS Client Partner",text:"Each Portal teaches one Transformation Pillar through Media + hands-on 3D action."}])});const M=rr(292951,452351);M.position.set(-7.5,0,-4.5),M.rotation.y=.6,a.group.add(M),a.colliders.push({x:-7.5,z:-4.5,r:.7}),a.interactables.push({id:"hub_anita",x:-7.5,y:0,z:-4.5,radius:3.4,label:"Talk to Anita (Customer CIO)",action:()=>s.openDialogue([{speaker:"Anita · Customer CIO",text:"We are looking for a trusted systems integrator with deep context—not another tech pitch."},{speaker:"Anita · Customer CIO",text:"Show us how all 5 Pillars scale AI from Infrastructure to Intelligence!"}])}),e.addBirdFlock(a.group,14,[0,20,-10],34),e.addClouds(a.group,9,34),e.addSparkleCluster(a.group,30,16638023,[0,2.2,-10],34),[[[-12,12],[12,12],[12,-10],[-12,-10]],[[18,8],[24,18],[10,22],[18,8]],[[-18,8],[-24,18],[-10,22],[-18,8]],[[-28,-14],[0,-24],[28,-14],[0,-20]],[[26,-6],[32,6],[20,10]],[[-26,-6],[-32,6],[-20,10]]].forEach((_,I)=>{e.addStrollingNPC(a.group,rr,_,[165063,366185,8141549,14251782,12458077,1013358][I],16638023,2+I%3*.35)}),[[-22,18,1096065,1.15],[22,18,3443814,1.15],[-34,8,1096065,1.2],[34,8,366185,1.2],[-44,-8,1096065,1.25],[44,-8,3443814,1.25],[-16,32,366185,1.05],[16,32,1096065,1.05],[-38,28,1096065,1.1],[38,28,3443814,1.1],[-52,16,366185,1.3],[52,16,1096065,1.3]].forEach(([_,I,L,k])=>{e.addLushTree(a.group,_,I,L,k),e.addFlowerPatch(a.group,_+2.2,I+1.5,5),a.colliders.push({x:_,z:I,r:.95})}),[[-10,10,.7],[10,10,-.7],[-10,-10,-.7],[10,-10,.7]].forEach(([_,I,L])=>{const k=new q(new Te(2.4,.5,.75),new Ue({color:9584654}));k.position.set(_,.3,I),k.rotation.y=L,k.castShadow=!0,a.group.add(k),a.colliders.push({x:_,z:I,r:1})});const T=[{pid:1,ang:-Math.PI*.82,gate:null},{pid:2,ang:-Math.PI*.66,gate:2},{pid:3,ang:-Math.PI*.5,gate:3},{pid:4,ang:-Math.PI*.34,gate:4},{pid:5,ang:-Math.PI*.18,gate:5}],v=new Ot(44,.35,8,64,Math.PI*.68),w=new q(v,new be({color:16096779,emissive:14251782,emissiveIntensity:.6}));w.rotation.x=Math.PI/2,w.rotation.z=Math.PI*.16,w.position.y=.08,a.group.add(w);const P=[],m=[];return T.forEach(({pid:_,ang:I,gate:L})=>{const k=kn[_],Y=Math.cos(I)*44,V=Math.sin(I)*44,Q=43,z=new q(new Te(3.2,.14,Q),new Ue({color:3886435}));z.position.set(Y*.5,.07,V*.5),z.rotation.y=Math.atan2(Y,V),z.receiveShadow=!0,a.group.add(z);const te=new q(new Te(.55,.16,Q),new be({color:k.hex,emissive:k.hex,emissiveIntensity:.75}));te.position.copy(z.position),te.position.y=.08,te.rotation.y=z.rotation.y,a.group.add(te);const se=new q(new je(1.7,1.8,.12,20),new be({color:16096779,emissive:k.hex,emissiveIntensity:.45}));se.position.set(Y*.84,.1,V*.84),a.group.add(se);const ae=new q(new je(.28,.28,Q,8),new _t({color:k.hex,transparent:!0,opacity:0}));ae.position.set(Y*.5,3.2,V*.5),ae.rotation.x=Math.PI/2,ae.rotation.z=-z.rotation.y,a.group.add(ae),m.push(ae);const He=Xi(a,{x:Y,z:V,rotY:Math.atan2(-Y,-V),colorHex:k.hex,label:`Enter Pillar ${_}: ${k.zone}`,targetWorld:`p${_}`,gateId:L,meta:k,worldMgr:i,stateRef:t,onLocked:Ve=>{s.sfx.error(),s.toast(`🔒 Complete Pillar ${Ve-1} to unlock Portal ${Ve}!`,"#f59e0b")}});P.push({...He,gate:L})}),a.setConduitsVisible=_=>m.forEach(I=>{I.material.opacity=_?.72:0}),a.update=(_,I)=>{u.rotation.y+=_*.5,P.forEach(L=>{const k=!L.gate||t.unlockedPillar>=L.gate;L.lockMesh&&(L.lockMesh.visible=!k,k||(L.lockMesh.rotation.y+=_*1.6)),L.vortex.material.opacity=k?.55+Math.sin(I*3)*.15:.2})},i.register(a),a}function t0(i,e,t,n="Associate"){let s=0,a=!0,o=0,l=performance.now(),d=-1;i.innerHTML=`
    <div class="video-canvas-wrap">
      <canvas id="vidCanvas" width="720" height="405"></canvas>
    </div>
    <div class="video-controls">
      <button id="btnVidPlay" class="btn btn-sm btn-primary">⏸ Pause</button>
      <button id="btnVidReplay" class="btn btn-sm">↺ Replay</button>
      <input id="vidScrub" type="range" min="0" max="27" step="0.1" value="0" style="flex:1;" />
      <span id="vidTime" style="font-size:12px; color:#94a3b8; min-width:56px; text-align:right;">0:00 / 0:27</span>
      <button id="btnVidSkip" class="btn btn-sm btn-emerald">Open Slideshow →</button>
    </div>
  `;const u=i.querySelector("#vidCanvas"),c=u.getContext("2d"),p=i.querySelector("#btnVidPlay"),g=i.querySelector("#btnVidReplay"),x=i.querySelector("#vidScrub"),y=i.querySelector("#vidTime"),f=i.querySelector("#btnVidSkip");p.onclick=()=>{a=!a,p.textContent=a?"⏸ Pause":"▶ Play",Ie.click()},g.onclick=()=>{s=0,a=!0,p.textContent="⏸ Pause",Ie.click()},x.oninput=()=>{s=Number(x.value)},f.onclick=()=>{cancelAnimationFrame(o),Ie.click(),t()};function h(v,w,P){c.fillStyle="#1f1629",c.fillRect(0,0,360,405),c.fillStyle="#092338",c.fillRect(360,0,360,405),c.fillStyle="#06e6ff",c.fillRect(358,0,4,405),c.textAlign="center",c.font="bold 14px Inter, sans-serif",c.fillStyle="#fca5a5",c.fillText("BEFORE: MANUAL TICKET PILES",180,62),c.fillStyle="#6ee7b7",c.fillText("AFTER: AI FOUNDRY + CUSTOMER ZERO",540,62);for(let _=0;_<5;_++){const I=Math.sin(v*5+_)*4;c.fillStyle="#f59e0b",c.fillRect(75+_*42+I,150+_%2*20,30,80),c.fillStyle="#0f172a",c.font="bold 10px Inter, sans-serif",c.fillText("TCK",90+_*42+I,195+_%2*20)}const m=360+Math.sin(v*1.6)*140;c.fillStyle="rgba(6, 230, 255, 0.2)",c.beginPath(),c.arc(m,190,56,0,Math.PI*2),c.fill(),c.fillStyle="#f8fafc",c.beginPath(),c.arc(m,190,28,0,Math.PI*2),c.fill(),c.fillStyle="#0f172a",c.fillRect(m-18,182,36,14),c.fillStyle="#06e6ff",c.beginPath(),c.arc(m-8,189,4,0,Math.PI*2),c.arc(m+8,189,4,0,Math.PI*2),c.fill(),["MAX Bot","AI Fridays","Hackathons"].forEach((_,I)=>{c.fillStyle="#0f3454",c.beginPath(),c.roundRect(410,100+I*58,260,42,10),c.fill(),c.strokeStyle="#06e6ff",c.stroke(),c.fillStyle="#e0f2fe",c.font="bold 14px Inter, sans-serif",c.fillText(`✓ ${_}`,540,126+I*58)})}function b(v,w){c.fillStyle="#1c1917",c.fillRect(0,0,720,405),c.fillStyle="#292524",c.fillRect(0,120,720,170),c.strokeStyle="rgba(253, 186, 116, 0.35)";for(let I=1;I<5;I++)c.setLineDash([18,14]),c.lineDashOffset=-v*90,c.beginPath(),c.moveTo(0,120+I*34),c.lineTo(720,120+I*34),c.stroke();c.setLineDash([]);const P=Math.min(5,Math.floor(v/27*5)+1),m=80+v*75%560,_=136+(P-1)*34;c.fillStyle=P>=4?"#a855f7":"#0ea5e9",c.beginPath(),c.roundRect(m-28,_-12,56,24,8),c.fill(),c.fillStyle="#fde047",c.font="bold 12px Inter, sans-serif",c.textAlign="center",c.fillText(`L${P}`,m,_+4),c.fillStyle="#334155",c.fillRect(620,40,64,80),c.fillStyle="#f59e0b",c.font="bold 11px Inter, sans-serif",c.fillText("HUMAN",652,72),c.fillText("IN LOOP",652,88),c.fillStyle="#fbbf24",c.font="bold 16px Inter, sans-serif",c.fillText(`LANE ${P} / 5: ${["TOOL","ASSISTANT","SUPERVISED","AUTONOMOUS","AGENTIC"][P-1]}`,360,85)}function M(v){const w=c.createLinearGradient(0,0,720,405);w.addColorStop(0,"#0b2e26"),w.addColorStop(1,"#134e4a"),c.fillStyle=w,c.fillRect(0,0,720,405);const m=110+v/27*460,_=Math.abs(Math.sin(v*5))*8;[["Passive Slides",130,"#94a3b8"],["AI Learning Coach",360,"#38bdf8"],["Rapid Build Partner",590,"#10b981"]].forEach(([I,L,k])=>{c.fillStyle="#064e3b",c.beginPath(),c.roundRect(L-70,90,140,48,12),c.fill(),c.strokeStyle=k,c.stroke(),c.fillStyle="#f8fafc",c.font="bold 12px Inter, sans-serif",c.textAlign="center",c.fillText(I,L,118)}),c.strokeStyle="#34d399",c.lineWidth=5,c.beginPath(),c.moveTo(80,250),c.lineTo(640,250),c.stroke(),c.fillStyle="#10b981",c.beginPath(),c.roundRect(m-18,190-_,36,52,10),c.fill(),c.fillStyle="#f1c27d",c.beginPath(),c.arc(m,172-_,18,0,Math.PI*2),c.fill(),c.fillStyle="#06e6ff",c.beginPath(),c.arc(m+36,175-Math.sin(v*4)*8,13,0,Math.PI*2),c.fill(),c.fillStyle="#fde68a",c.font="bold 13px Inter, sans-serif",c.fillText(`${n} + AI Thinking Partner`,m,278)}function A(v){c.fillStyle="#1e1b4b",c.fillRect(0,0,720,405),c.fillStyle="#c2410c",c.fillRect(0,0,720,46),c.fillStyle="#ffffff",c.font="bold 16px Inter, sans-serif",c.textAlign="left",c.fillText("🔴 ENTERPRISE TRANSFORMATION NEWSFLASH",24,29);for(let P=0;P<14;P++){const m=v/27*16>P;c.fillStyle=m?"#10b981":"#f43f5e",c.fillRect(42+P%7*44,86+Math.floor(P/7)*44,34,34)}c.fillStyle="#fde68a",c.font="bold 13px Inter, sans-serif",c.fillText("14 Stalled Pilots → Rapid Build Rescue",42,198),c.strokeStyle="#334155",c.lineWidth=2,c.strokeRect(390,82,290,185),c.strokeStyle="#10b981",c.lineWidth=4,c.beginPath(),c.moveTo(410,245);const w=Math.floor(v/27*5)+1;[[460,230],[510,195],[565,150],[615,115],[660,95]].slice(0,w).forEach(([P,m])=>c.lineTo(P,m)),c.stroke(),c.fillStyle="#6ee7b7",c.textAlign="center",c.fillText("MEASURABLE ROI + GOVERNANCE",535,290)}function C(v){c.fillStyle="#090d1e",c.fillRect(0,0,720,405);const w=["#f59e0b","#38bdf8","#10b981","#a855f7","#f43f5e"];w.forEach((P,m)=>{const _=135-m*24+Math.sin(v*2+m)*3;c.strokeStyle=P,c.lineWidth=4,c.beginPath(),c.arc(360,175,_,0,Math.PI*2),c.stroke()}),["HyperVault","Deep Tech","Enterprise CoE","AI-Native","M&A"].forEach((P,m)=>{const _=v*.9+m/5*Math.PI*2,I=360+Math.cos(_)*165,L=175+Math.sin(_)*110;c.fillStyle=w[m],c.beginPath(),c.arc(I,L,11,0,Math.PI*2),c.fill(),c.fillStyle="#f8fafc",c.font="bold 11px Inter, sans-serif",c.textAlign="center",c.fillText(P,I,L-16)}),c.fillStyle="#ffffff",c.font="bold 15px Inter, sans-serif",c.textAlign="center",c.fillText("FULL-STACK AI",360,180)}function T(v){if(!document.body.contains(u)){cancelAnimationFrame(o);return}const w=Math.min(.05,(v-l)/1e3);l=v,a&&(s+=w,s>=27&&(s=27,a=!1,p.textContent="▶ Replay"));const P=Math.min(2,Math.floor(s/27*3));P!==d&&a&&(d=P,Ie.chime());const m=e.videoActs[P];e.id===1?h(s):e.id===2?b(s):e.id===3?M(s):e.id===4?A(s):C(s),c.fillStyle="rgba(7, 13, 28, 0.92)",c.beginPath(),c.roundRect(24,326,672,58,12),c.fill(),c.strokeStyle=m.color,c.lineWidth=2,c.stroke(),c.fillStyle="#f8fafc",c.textAlign="center",c.font="600 14.5px Inter, sans-serif",c.fillText(m.caption,360,360,648),x.value=s.toFixed(1);const _=Math.floor(s);y.textContent=`0:${_<10?"0":""}${_} / 0:27`,o=requestAnimationFrame(T)}return o=requestAnimationFrame(T),()=>cancelAnimationFrame(o)}function n0(i,e,t,n){if(e.id===1){const l=[{myth:"Old Myth: Wait for client projects to test AI.",reality:"Customer Zero: TCS proves & scales AI internally across IT, HR & Finance first."},{myth:"Old Myth: Only data scientists get AI tools.",reality:"TCS AI Foundry: Secure, cloud-native AI tools, mentors & MAX Bot for every role."},{myth:"Old Myth: Watching a video equals AI readiness.",reality:"AI Fluency: Every TCSer shifts from AI-aware to confident AI practitioner."},{myth:"Old Myth: Innovation only happens in R&D labs.",reality:"AI Fridays & Hackathons + tcs^AI Ultimatix drive a ticketless enterprise."}],d=new Set,u=()=>{i.innerHTML=`
        <div class="card-dark">
          <div style="font-size:12.5px; color:#7dd3fc; font-weight:700; margin-bottom:10px;">Click all 4 Cards to flip from Old Myth → tcs^AI Reality (${d.size}/4):</div>
          <div class="grid-2">
            ${l.map((p,g)=>{const x=d.has(g);return`<button class="flip-card ${x?"flipped":""}" data-fi="${g}">
                <div style="font-size:11px; font-weight:800; color:${x?"#34d399":"#f59e0b"};">${x?"✓ tcs^AI REALITY":"↻ TAP TO FLIP MYTH"}</div>
                <div style="font-size:13.5px; margin-top:6px; line-height:1.45;">${x?p.reality:p.myth}</div>
              </button>`}).join("")}
          </div>
          <div style="margin-top:12px; font-size:12.5px; color:#bae6fd;"><strong>For ${t}:</strong> Turn everyday work into Customer Zero proof points.</div>
          <div style="text-align:right; margin-top:12px;">
            <button id="btnS1Done" class="btn btn-emerald" ${d.size===4?"":"disabled"}>Start Ticket Smash Rush →</button>
          </div>
        </div>
      `,i.querySelectorAll(".flip-card").forEach(p=>{p.onclick=()=>{d.add(Number(p.dataset.fi)),Ie.pickup(),u()}});const c=i.querySelector("#btnS1Done");c&&(c.onclick=()=>{Ie.chime(),n()})};u();return}if(e.id===2){const l=[{l:"L1",name:"Tool",h:90,a:10,desc:"Humans execute tasks with general-purpose AI tools."},{l:"L2",name:"Assistant",h:70,a:30,desc:"Integrated specialized AI assistants inside AD, SAP, Salesforce & ServiceNow."},{l:"L3",name:"Supervised Agent",h:50,a:50,desc:"AI agents execute sub-tasks under human supervision & guardrails."},{l:"L4",name:"Autonomous Workforce",h:25,a:75,desc:"Agents manage workflows; humans set goals & override (zero-ticket ops)."},{l:"L5",name:"Agentic Enterprise",h:10,a:90,desc:"Self-learning AI operates full value chains while humans govern outcomes."}];let d=0;const u=new Set([0]),c=()=>{const p=l[d];i.innerHTML=`
        <div class="card-dark">
          <div style="font-size:12.5px; color:#fde68a; font-weight:700; margin-bottom:10px;">Explore the 5-Level Autonomy Timeline (${u.size}/5 inspected):</div>
          <div class="timeline-row">
            ${l.map((x,y)=>`<button class="btn btn-sm ${d===y?"btn-primary":""}" data-ti="${y}">${u.has(y)?"✓ ":""}${x.l}: ${x.name}</button>`).join("")}
          </div>
          <div style="margin:14px 0; padding:14px; border-radius:12px; background:rgba(15,23,42,0.8);">
            <div style="font-weight:800; font-size:16px; color:#a5b4fc;">${p.l} · ${p.name}</div>
            <p style="margin:6px 0 12px; font-size:13.5px; color:#e2e8f0;">${p.desc}</p>
            <div style="height:18px; border-radius:999px; overflow:hidden; display:flex; background:#1e293b;">
              <div style="width:${p.h}%; background:#0ea5e9;"></div>
              <div style="width:${p.a}%; background:#a855f7;"></div>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:12px; margin-top:5px;">
              <span style="color:#7dd3fc;">🧑 Human Governance: ${p.h}%</span>
              <span style="color:#e9d5ff;">🤖 AI Autonomy: ${p.a}%</span>
            </div>
          </div>
          <div style="font-size:12.5px; color:#cbd5e1;"><strong>For ${t}:</strong> Assess baseline maturity (usually L1/L2) and guide outcome-focused N+1 leaps.</div>
          <div style="text-align:right; margin-top:12px;">
            <button id="btnS2Done" class="btn btn-emerald" ${u.size>=3?"":"disabled"}>Start Human+AI Flow Router →</button>
          </div>
        </div>
      `,i.querySelectorAll("[data-ti]").forEach(x=>{x.onclick=()=>{d=Number(x.dataset.ti),u.add(d),Ie.click(),c()}});const g=i.querySelector("#btnS2Done");g&&(g.onclick=()=>{Ie.chime(),n()})};c();return}if(e.id===3){const l=[{title:"Panel 1 · Learning by Doing",bubble:`${t} shifts from passive slides to applying AI on real daily tasks!`},{title:"Panel 2 · AI Learning Coach",bubble:"Personalized AI mentor pathways turn AI into a daily Thinking Partner."},{title:"Panel 3 · Rapid Build Roles",bubble:"Reskilling + AI-native hiring create Rapid Build Engineers & Leads."},{title:"Panel 4 · Intent, Energy, Expression",bubble:"Leaders inspire confidence with clear purpose, conviction & connection!"}],d=new Set([0]),u=()=>{i.innerHTML=`
        <div class="card-dark">
          <div style="font-size:12.5px; color:#6ee7b7; font-weight:700; margin-bottom:10px;">Tap each Comic Bubble to reveal the story (${d.size}/4):</div>
          <div class="grid-2">
            ${l.map((p,g)=>{const x=d.has(g);return`<button class="comic-panel ${x?"open":""}" data-ci="${g}">
                <div style="font-weight:800; font-size:13px; color:#34d399;">${p.title}</div>
                <div style="margin-top:8px; padding:8px 10px; border-radius:10px; background:rgba(15,23,42,0.85); font-size:12.5px; color:${x?"#f8fafc":"#94a3b8"};">
                  ${x?`💬 “${p.bubble}”`:"💬 Tap speech bubble..."}
                </div>
              </button>`}).join("")}
          </div>
          <div style="text-align:right; margin-top:12px;">
            <button id="btnS3Done" class="btn btn-emerald" ${d.size===4?"":"disabled"}>Start Skill Jump Parkour →</button>
          </div>
        </div>
      `,i.querySelectorAll("[data-ci]").forEach(p=>{p.onclick=()=>{d.add(Number(p.dataset.ci)),Ie.pickup(),u()}});const c=i.querySelector("#btnS3Done");c&&(c.onclick=()=>{Ie.chime(),n()})};u();return}if(e.id===4){const l=[{id:"ev",title:"Evidence File",body:'14 client AI pilots stalled in "Pilot Purgatory" due to missing ROI owners, weak data foundations & no cost controls.'},{id:"ready",title:"Get AI Ready + Lead",body:"Parallel tracks: Get AI Ready (infra, data, systems, security, skilling) unlocks Lead with AI (enterprise value-chain impact)."},{id:"play",title:"Innovate-Build-Scale",body:"Proactive insights + AI Immersion Day align Business & IT, then Rapid Build Squads deliver production value in weeks."},{id:"office",title:"Enterprise AI Office",body:"Drives use-case prioritization, adoption, Responsible AI governance, security, compliance & strict cost control."}];let d=0;const u=new Set([0]),c=()=>{const p=l[d];i.innerHTML=`
        <div class="card-dark" style="border-color:#f59e0b;">
          <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:12px;">
            ${l.map((x,y)=>`<button class="btn btn-sm ${d===y?"btn-gold":""}" data-di="${y}">${u.has(y)?"✓ ":""}${x.title}</button>`).join("")}
          </div>
          <div style="padding:14px; border-radius:12px; background:rgba(15,23,42,0.84); border-left:4px solid #f59e0b;">
            <span class="pill-tag" style="border-color:#10b981; color:#6ee7b7;">CASE FILE STAMPED · ${t.toUpperCase()}</span>
            <h4 style="margin:10px 0 6px; font-size:17px;">${p.title}</h4>
            <p style="margin:0; font-size:14px; color:#cbd5e1; line-height:1.55;">${p.body}</p>
          </div>
          <div style="text-align:right; margin-top:12px;">
            <button id="btnS4Done" class="btn btn-emerald" ${u.size===4?"":"disabled"}>Launch Client Rescue Mission →</button>
          </div>
        </div>
      `,i.querySelectorAll("[data-di]").forEach(x=>{x.onclick=()=>{d=Number(x.dataset.di),u.add(d),Ie.click(),c()}});const g=i.querySelector("#btnS4Done");g&&(g.onclick=()=>{Ie.chime(),n()})};c();return}const r=[{name:"5. Intelligence in Action",col:"#f43f5e",partner:"Acquire (Selective M&A) & Physical/Digital AI outcomes"},{name:"4. Frameworks & Tools",col:"#a855f7",partner:"Partner (AI-Native Startups & Orchestration Platforms)"},{name:"3. Applications & Agents",col:"#10b981",partner:"Partner (Enterprise & Domain CoEs: SAP, Salesforce, ServiceNow)"},{name:"2. Data & Models",col:"#38bdf8",partner:"Partner (Deep Tech: Anthropic, OpenAI, NVIDIA, Mistral)"},{name:"1. Infrastructure & Hardware",col:"#f59e0b",partner:"Build (TCS HyperVault w/ TPG gigawatt AI data centers)"}];let s=4;const a=new Set([4]),o=()=>{const l=r[s];i.innerHTML=`
      <div class="card-dark">
        <div style="font-size:12.5px; color:#e9d5ff; font-weight:700; margin-bottom:10px;">Click all 5 Stack Pyramid Tiers (${a.size}/5):</div>
        <div style="display:flex; flex-direction:column; align-items:center; gap:6px; margin-bottom:12px;">
          ${r.map((u,c)=>`
            <button class="btn btn-sm" data-li="${c}" style="width:${54+c*11}%; border-color:${u.col}; background:${s===c?u.col:"rgba(15,23,42,0.88)"}; color:${s===c?"#091124":"#f8fafc"};">
              ${a.has(c)?"✓ ":""}${u.name}
            </button>
          `).join("")}
        </div>
        <div style="padding:12px; border-radius:10px; background:rgba(15,23,42,0.85); border:1px solid ${l.col}; font-size:13.5px;">
          <strong style="color:${l.col};">${l.name}:</strong> ${l.partner}
        </div>
        <div style="font-size:12px; color:#cbd5e1; margin-top:8px;"><strong>For ${t}:</strong> TCS acts as the full-stack Infrastructure-to-Intelligence orchestrator.</div>
        <div style="text-align:right; margin-top:12px;">
          <button id="btnS5Done" class="btn btn-emerald" ${a.size===5?"":"disabled"}>Start Global Beacon Link →</button>
        </div>
      </div>
    `,i.querySelectorAll("[data-li]").forEach(u=>{u.onclick=()=>{s=Number(u.dataset.li),a.add(s),Ie.pickup(),o()}});const d=i.querySelector("#btnS5Done");d&&(d.onclick=()=>{Ie.chime(),n()})};o()}function pr(i,e,t,n,r){let s="video",a=null;function o(){a&&(a(),a=null),t(`Media Lounge — Pillar ${i.id}: ${i.name}`,`
      <div class="media-tabs">
        <button id="tabVid" class="btn btn-sm ${s==="video"?"btn-primary":""}">🎬 Animated Video</button>
        <button id="tabSlides" class="btn btn-sm ${s==="slides"?"btn-primary":""}">📊 Interactive Slideshow</button>
      </div>
      <div id="mediaStage"></div>
    `),document.getElementById("tabVid").onclick=()=>{Ie.click(),s="video",o()},document.getElementById("tabSlides").onclick=()=>{Ie.click(),s="slides",o()};const l=document.getElementById("mediaStage");s==="video"?a=t0(l,i,()=>{s="slides",o()},e):n0(l,i,e,()=>{n(),r()})}o()}function i0({worldMgr:i,ambient:e,state:t,player:n,maxPos:r,ctx:s}){const a=kn[1],o={id:"p1",title:"Portal 1: Cyan Tech Foundry",sub:"Pillar 1 · tcs^AI Internal Transformation",skyHex:993602,fogHex:1456988,spawn:{x:0,y:0,z:16,rotY:Math.PI},group:new Je,bounds:{minX:-21,maxX:21,minZ:-23,maxZ:23},walkZones:[{minX:-22,maxX:22,minZ:-24,maxZ:24,yFn:()=>0},{minX:-18,maxX:-8,minZ:-10,maxZ:2,yFn:()=>1.1},{minX:8,maxX:18,minZ:-10,maxZ:2,yFn:()=>1.1},{minX:-16,maxX:-10,minZ:2,maxZ:5,yFn:(v,w)=>1.1*(1-(w-2)/3)},{minX:10,maxX:16,minZ:2,maxZ:5,yFn:(v,w)=>1.1*(1-(w-2)/3)},{minX:-16,maxX:-10,minZ:-13,maxZ:-10,yFn:(v,w)=>1.1*((w+13)/3)},{minX:10,maxX:16,minZ:-13,maxZ:-10,yFn:(v,w)=>1.1*((w+13)/3)}],colliders:[],interactables:[],playerRef:n,maxRef:r,onEnterCallback:s.onWorldSwapped,update:null},l=new q(new Te(46,.3,50),new Ue({color:1981023}));l.position.y=-.15,l.receiveShadow=!0,o.group.add(l);const d=new q(new Te(6.5,.06,42),new Ue({color:2904706}));d.position.y=.03,o.group.add(d),[-3.6,3.6].forEach(v=>{const w=new q(new Te(.4,.08,40),new be({color:452351,emissive:452351,emissiveIntensity:.85}));w.position.set(v,.04,0),o.group.add(w)}),[[-13,1.1,-4],[13,1.1,-4]].forEach(([v,w,P])=>{const m=new q(new Te(10,w,12),new Ue({color:2377582}));m.position.set(v,w/2,P),m.receiveShadow=!0,o.group.add(m);const _=new q(new Te(6,.2,3.2),new Ue({color:2904706}));_.position.set(v,w/2,3.5),_.rotation.x=.35,o.group.add(_);const I=new q(new Te(6,.2,3.2),new Ue({color:2904706}));I.position.set(v,w/2,-11.5),I.rotation.x=-.35,o.group.add(I)}),[[-19,-18],[19,-18],[-19,14],[19,14]].forEach(([v,w])=>{const P=new q(new Te(2.4,8,2.4),new be({color:988970,emissive:165063,emissiveIntensity:.35}));P.position.set(v,4,w),o.group.add(P),o.colliders.push({x:v,z:w,r:1.6})}),e.addSparkleCluster(o.group,28,452351,[0,2.2,-2],18),Xi(o,{x:0,z:20.5,rotY:0,colorHex:16096779,label:"Return to TCS Grand Concourse",targetWorld:"hub",worldMgr:i,stateRef:t});const u=new q(new je(1.4,1.6,1.3,12),new be({color:165063,emissive:452351,emissiveIntensity:.55}));u.position.set(0,.65,9),o.group.add(u),o.colliders.push({x:0,z:9,r:1.6});const c=vt("🎬 PHASE 1: MEDIA LOUNGE");c.position.set(0,2.6,9),o.group.add(c),o.interactables.push({id:"p1_lounge",x:0,y:1,z:9,radius:3.6,label:()=>t.p1.learned?"Revisit Pillar 1 Media Lounge":"Phase 1: Open Media Lounge (Video + Flip Cards)",action:()=>{pr(a,t.roleDisplay,s.openModal,s.closeModal,()=>{t.p1.learned||(t.p1.learned=!0,s.awardBonusXp(20,"Learned: Customer Zero & AI Foundry"),s.showHowToPlay(1)),s.saveAndRefresh()})}});const p=["Customer Zero: TCS transforms internally first!","TCS AI Foundry: Cloud-native tools & mentors for every role.","AI Fluency: Every TCSer shifts from AI-aware to AI practitioner.","Ultimatix MAX Bot accelerates daily workflows.","tcs^AI site in Ultimatix unites every associate.","AI Fridays make experimentation an everyday habit.","Hackathons turn cross-role ideas into rapid solutions.","Ticketless Enterprise: Eliminate friction proactively!"],x=[[-13,1.1,0],[13,1.1,0],[-13,1.1,-8],[13,1.1,-8],[-8,0,-14],[8,0,-14],[-8,0,5],[8,0,5]].map(([v,w,P],m)=>{const _=m%2===1,I=new Je,L=new q(_?new ss(.68,0):new Te(1.15,1.4,1.15),new be({color:_?16007006:16096779,emissive:_?14753096:14251782,emissiveIntensity:.6}));L.position.y=.8,I.add(L);const k=new q(new je(.08,.08,5.2,8),new _t({color:_?16007006:16498468,transparent:!0,opacity:.45}));k.position.y=3.2,I.add(k);const Y=vt(_?"👾 SHADOW GLITCH":"📦 MANUAL TICKETS","rgba(15,23,42,0.88)","#fff",_?"#f43f5e":"#f59e0b",3.2);return Y.position.y=2.4,I.add(Y),I.position.set(v,w,P),o.group.add(I),{id:m,x:v,y:w,z:P,grp:I,insight:p[m],zapped:!1}}),y=Array.from({length:3},()=>{const v=new q(new ln(.42,1),new be({color:452351,emissive:452351,emissiveIntensity:.9}));return v.visible=!1,o.group.add(v),v}),f=new q(new ss(1.4,0),new be({color:16007006,emissive:14753096,emissiveIntensity:1,wireframe:!0}));f.position.set(0,1.8,-5),f.visible=!1,o.group.add(f);const h=new q(new Wi(.4,.78,32),new _t({color:452351,side:Ut,transparent:!0,opacity:0}));h.rotation.x=-Math.PI/2,o.group.add(h);let b=0;const M=new q(new ln(1.3,0),new be({color:452351,emissive:165063,emissiveIntensity:.85}));M.position.set(0,2.2,-19),o.group.add(M),o.colliders.push({x:0,z:-19,r:1.5});const A=vt("💎 FOUNDRY INNOVATION CORE");A.position.set(0,4.2,-19),o.group.add(A),o.interactables.push({id:"p1_core",x:0,y:1.6,z:-19,radius:3.8,label:()=>t.completedPillars[1]?"Foundry Core Mastered ✓":"Power Up Innovation Core",action:()=>{if(t.p1.cleared<8){s.toast(`Zap all 8 Ticket & Glitch stacks first (${t.p1.cleared}/8)! Press [F] near any stack.`,"#f59e0b");return}t.p1.sit2Done?s.completePillar(1,95):T()}});function C(){const v=cn(1,t.roleKey,t.roleDisplay);s.openBranchChoice(v.s1,w=>{t.p1.sit1Branch=w,w==="A"?(t.p1.drones=!0,s.maxSay("Helper Drones deployed! Zap the remaining 4 stacks!")):(t.p1.megaGlitch=!0,s.maxSay("Mega Shadow-AI Glitch spawned at center—pulse it with [F]!")),s.saveAndRefresh()})}function T(){const v=cn(1,t.roleKey,t.roleDisplay),w=t.p1.sit1Branch==="B"?v.s2B:v.s2A;s.openBranchChoice(w,()=>{t.p1.sit2Done=!0,s.completePillar(1,96)})}return o.onPulse=()=>{if(!t.p1.learned){s.toast("Open the Media Lounge first to unlock MAX AI Pulse!","#f59e0b");return}s.sfx.pulse(),b=.45,h.position.set(n.x,n.y+.14,n.z),t.p1.megaGlitch&&!t.p1.megaCleared&&Math.hypot(n.x,n.z+5)<5.5&&(t.p1.megaCleared=!0,f.visible=!1,e.spawnBurst(o.group,0,1.8,-5,1096065,18),s.toast("✓ MEGA GLITCH REMEDIATED via AI Foundry!","#10b981"),s.saveAndRefresh());let v=!1;x.forEach(w=>{w.zapped||Math.hypot(n.x-w.x,n.z-w.z)<4.8&&(w.zapped=!0,w.grp.visible=!1,v=!0,t.p1.cleared++,e.spawnBurst(o.group,w.x,w.y+1,w.z,1096065,16),s.sfx.pickup(),s.showMilestone(`✓ TICKETLESS! (${t.p1.cleared}/8)`),s.maxSay(w.insight))}),v&&(t.p1.cleared===4&&!t.p1.sit1Branch?C():t.p1.cleared===8&&t.p1.sit1Branch&&!t.p1.sit2Done&&T(),s.saveAndRefresh())},o.update=(v,w)=>{if(M.rotation.y+=v*1.1,x.forEach((P,m)=>{P.zapped||(P.grp.rotation.y=Math.sin(w*3+m)*.25)}),y.forEach((P,m)=>{if(P.visible=!!t.p1.drones,P.visible){const _=w*1.8+m*2.1;P.position.set(n.x+Math.cos(_)*2.6,n.y+2.2,n.z+Math.sin(_)*2.6)}}),f.visible=!!(t.p1.megaGlitch&&!t.p1.megaCleared),f.visible&&(f.rotation.y+=v*2.4),b>0){b-=v;const P=1-b/.45;h.scale.setScalar(1+P*5.5),h.material.opacity=(1-P)*.9}else h.material.opacity=0},i.register(o),o}function r0({worldMgr:i,ambient:e,state:t,player:n,maxPos:r,ctx:s}){const a=kn[2],o={id:"p2",title:"Portal 2: Golden-Hour Service Mountain",sub:"Pillar 2 · Human + AI Flow Router",skyHex:16096779,fogHex:16628340,spawn:{x:0,y:0,z:15,rotY:Math.PI},group:new Je,bounds:{minX:-19,maxX:19,minZ:-19,maxZ:21},walkZones:[{minX:-20,maxX:20,minZ:-20,maxZ:22,yFn:()=>0}],colliders:[],interactables:[],playerRef:n,maxRef:r,onEnterCallback:s.onWorldSwapped,update:null},l=new q(new Te(40,.6,44),new Ue({color:4674921}));l.position.y=-.3,l.receiveShadow=!0,o.group.add(l);const d=new q(new Te(4.4,.1,22),new Ue({color:8145466}));d.position.set(0,.05,-2),o.group.add(d),e.addClouds(o.group,7,-4),Xi(o,{x:0,z:18.5,rotY:0,colorHex:452351,label:"Return to TCS Grand Concourse",targetWorld:"hub",worldMgr:i,stateRef:t});const u=new q(new je(1.4,1.6,1.3,12),new be({color:16096779,emissive:14251782,emissiveIntensity:.55}));u.position.set(-8.5,.65,11),o.group.add(u),o.colliders.push({x:-8.5,z:11,r:1.6});const c=vt("🎬 PHASE 1: MEDIA LOUNGE");c.position.set(-8.5,2.6,11),o.group.add(c),o.interactables.push({id:"p2_lounge",x:-8.5,y:1,z:11,radius:3.6,label:()=>t.p2.learned?"Revisit Pillar 2 Media Lounge":"Phase 1: Open Media Lounge (Highway + Timeline)",action:()=>{pr(a,t.roleDisplay,s.openModal,s.closeModal,()=>{t.p2.learned||(t.p2.learned=!0,s.awardBonusXp(20,"Learned: 5-Level Human + AI Autonomy"),s.showHowToPlay(2)),s.saveAndRefresh()})}});const p=new q(new Ot(2.3,.28,10,24,Math.PI),new be({color:959977,emissive:165063,emissiveIntensity:.75}));p.position.set(-6.5,.2,-13),o.group.add(p);const g=vt("🧑 HUMAN GATE (BLUE)","rgba(2,132,199,0.92)","#fff","#7dd3fc",4.4);g.position.set(-6.5,3.8,-13),o.group.add(g);const x=new q(new Ot(2.3,.28,10,24,Math.PI),new be({color:11032055,emissive:8266446,emissiveIntensity:.75}));x.position.set(6.5,.2,-13),o.group.add(x);const y=vt("🤖 AI AGENT GATE (PURPLE)","rgba(126,34,206,0.92)","#fff","#e9d5ff",4.6);y.position.set(6.5,3.8,-13),o.group.add(y);const f=[959977,3718648,8490232,11032055,16096779],h=f.map((z,te)=>{const se=new q(new je(1.5-te*.14,1.6-te*.14,1.3,12),new be({color:3359061,emissive:z,emissiveIntensity:.08}));return se.position.set(0,.7+te*1.4,-17),o.group.add(se),se});let b="human";const M=new Je,A=new q(new Te(.5,.35,3.6),new be({color:959977,emissive:959977,emissiveIntensity:.9}));M.add(A);const C=new q(new fr(.8,1.4,8),new be({color:959977,emissive:959977,emissiveIntensity:.9}));C.rotation.x=-Math.PI/2,C.position.z=-2.3,M.add(C),M.position.set(0,1.6,-5.5),M.rotation.y=.55,o.group.add(M);const T=new q(new je(2,2.2,.25,20),new be({color:959977,emissive:165063,emissiveIntensity:.9}));T.position.set(-6,.14,2),o.group.add(T);const v=vt("[1] BLUE PAD · HUMAN","rgba(2,132,199,0.9)","#fff","#7dd3fc",3.6);v.position.set(-6,1.5,2),o.group.add(v);const w=new q(new je(2,2.2,.25,20),new be({color:11032055,emissive:8266446,emissiveIntensity:.35}));w.position.set(6,.14,2),o.group.add(w);const P=vt("[2] PURPLE PAD · AI","rgba(126,34,206,0.9)","#fff","#e9d5ff",3.6);P.position.set(6,1.5,2),o.group.add(P);function m(z){if(b===z)return;b=z,s.sfx.click(),T.material.emissiveIntensity=z==="human"?.95:.25,w.material.emissiveIntensity=z==="ai"?.95:.25;const te=z==="human"?959977:11032055;A.material.color.setHex(te),A.material.emissive.setHex(te),C.material.color.setHex(te),C.material.emissive.setHex(te),M.rotation.y=z==="human"?.55:-.55}o.interactables.push({id:"p2_sw_h",x:-6,y:.4,z:2,radius:2.6,label:"Switch Arrow → 🧑 BLUE HUMAN GATE [1]",action:()=>m("human")}),o.interactables.push({id:"p2_sw_a",x:6,y:.4,z:2,radius:2.6,label:"Switch Arrow → 🤖 PURPLE AI GATE [2]",action:()=>m("ai")}),o.onRouteKey=z=>m(z==="1"?"human":"ai");const _=new Je;[-2.4,2.4].forEach(z=>{const te=new q(new Te(.22,.65,18),new be({color:1096065,emissive:366185,emissiveIntensity:.65}));te.position.set(z,.35,-3),_.add(te)}),_.visible=!1,o.group.add(_);const I=[{kind:"human",text:"🧑 Client Empathy",guide:"BLUE Orb! Step on BLUE Pad [1] → Human Gate!"},{kind:"ai",text:"🤖 Auto-Triage",guide:"PURPLE Orb! Step on PURPLE Pad [2] → AI Gate!"},{kind:"human",text:"🧑 Ethics Review",guide:"Blue Ethics Orb → Human Gate!"},{kind:"ai",text:"🤖 Code Drafting",guide:"Purple Code Orb → AI Gate!"},{kind:"human",text:"🧑 Final Sign-Off",guide:"Blue Sign-Off Orb → Human Gate!"},{kind:"ai",text:"🤖 Log Diagnostics",guide:"Purple Diagnostics → AI Gate!"},{kind:"ai",text:"🤖 Ticket Deflection",guide:"Purple Deflection → AI Gate!"},{kind:"human",text:"🧑 Strategy Goal",guide:"Even at L4, humans set goals! Blue → Human Gate!"},{kind:"ai",text:"🤖 Self-Healing Flow",guide:"Purple Autonomous Flow → AI Gate!"},{kind:"ai",text:"🤖 Value Chain Ops",guide:"Final L5 Agentic Orb → AI Gate!"}],L={mesh:null,label:null,kind:"human",z:8,active:!1};L.mesh=new q(new Nt(.7,16,16),new be({color:959977,emissive:165063,emissiveIntensity:.75})),L.mesh.visible=!1,o.group.add(L.mesh);function k(){if(t.p2.routed>=10)return;const z=I[t.p2.routed];L.kind=z.kind,L.z=8.5,L.active=!0,L.mesh.visible=!0;const te=z.kind==="human"?959977:11032055;L.mesh.material.color.setHex(te),L.mesh.material.emissive.setHex(te),L.label&&L.mesh.remove(L.label),L.label=vt(z.text,z.kind==="human"?"rgba(2,132,199,0.94)":"rgba(126,34,206,0.94)","#ffffff",z.kind==="human"?"#7dd3fc":"#e9d5ff",3.4),L.label.position.set(0,1.45,0),L.mesh.add(L.label),t.p2.routed<2&&s.maxSay(z.guide,5e3)}function Y(){const z=cn(2,t.roleKey,t.roleDisplay);s.openBranchChoice(z.s1,te=>{t.p2.sit1Branch=te,te==="A"?(t.p2.guardrails=!0,_.visible=!0,s.maxSay("Emerald N+1 guardrails installed!")):(t.p2.turbo=!0,s.maxSay("Turbo L5 wave engaged—route fast!")),k(),s.saveAndRefresh()})}function V(){const z=cn(2,t.roleKey,t.roleDisplay),te=t.p2.sit1Branch==="B"?z.s2B:z.s2A;s.openBranchChoice(te,()=>{t.p2.sit2Done=!0,s.completePillar(2,148)})}const Q=["L1 Tool","L2 Assistant","L3 Supervised Agent","L4 Autonomous Workforce","L5 Agentic Enterprise"];return o.update=z=>{const te=Math.floor(t.p2.routed/2);if(h.forEach((se,ae)=>{se.material.color.setHex(ae<te?f[ae]:3359061),se.material.emissiveIntensity=ae<te?.85:.08}),!(!t.p2.learned||!t.p2.started||t.p2.routed>=10)&&(!L.active&&!s.isModalOrDlgOpen()&&k(),Math.hypot(n.x+6,n.z-2)<2.2&&m("human"),Math.hypot(n.x-6,n.z-2)<2.2&&m("ai"),L.active)){const se=t.p2.turbo?5.2:3.2;L.z-=z*se;let ae=0;if(L.z<-4.5){const He=Math.min(1,(-4.5-L.z)/8.5);ae=(b==="human"?-6.5:6.5)*He}if(L.mesh.position.set(ae,.75,L.z),L.z<=-13){L.active=!1,L.mesh.visible=!1;const He=b===L.kind;t.p2.routed++;const Ve=Math.min(4,Math.floor((t.p2.routed-1)/2));He?(s.sfx.pickup(),e.spawnBurst(o.group,ae,1.3,-13,1096065,14),s.showMilestone(`${Q[Ve]} · Routed (${t.p2.routed}/10)`)):(s.sfx.chime(),s.maxSay(L.kind==="human"?"Blue orbs go to the BLUE Human Gate [1]!":"Purple orbs go to the PURPLE AI Gate [2]!")),t.p2.routed===6&&!t.p2.sit1Branch?Y():t.p2.routed>=10&&!t.p2.sit2Done?V():k(),s.saveAndRefresh()}}},i.register(o),o}function s0({worldMgr:i,ambient:e,state:t,player:n,maxPos:r,ctx:s}){const a=kn[3],o={id:"p3",title:"Portal 3: Lush Emerald Talent Gardens",sub:"Pillar 3 · Skill Jump Parkour",skyHex:3711337,fogHex:10151604,spawn:{x:0,y:0,z:18,rotY:Math.PI},group:new Je,walkZones:[],colliders:[],interactables:[],playerRef:n,maxRef:r,onEnterCallback:s.onWorldSwapped,update:null};e.addWaterSurface(o.group,86,86,0,-2.5,0,1920728),e.addBirdFlock(o.group,10,[0,15,0],24),e.addSparkleCluster(o.group,30,16502760,[0,2.5,0],22);const l=new q(new Te(18,1.5,11),new Ue({color:2645601}));l.position.set(0,-.75,17.5),l.receiveShadow=!0,o.group.add(l);const d=new q(new Te(18.3,.24,11.3),new Ue({color:3462041}));d.position.set(0,0,17.5),o.group.add(d),o.walkZones.push({minX:-9,maxX:9,minZ:12,maxZ:23,yFn:()=>0}),e.addLushTree(o.group,-7,20,3462041,1),e.addLushTree(o.group,7,20,1096065,1.05),e.addFlowerPatch(o.group,-5,14,6),e.addFlowerPatch(o.group,5,14,6),Xi(o,{x:0,z:21,rotY:0,colorHex:452351,label:"Return to TCS Grand Concourse",targetWorld:"hub",worldMgr:i,stateRef:t});const u=new q(new je(1.4,1.6,1.3,12),new be({color:1096065,emissive:366185,emissiveIntensity:.55}));u.position.set(-5,.65,14.5),o.group.add(u),o.colliders.push({x:-5,z:14.5,r:1.6});const c=vt("🎬 PHASE 1: MEDIA LOUNGE");c.position.set(-5,2.6,14.5),o.group.add(c),o.interactables.push({id:"p3_lounge",x:-5,y:1,z:14.5,radius:3.6,label:()=>t.p3.learned?"Revisit Pillar 3 Media Lounge":"Phase 1: Open Media Lounge (Comic + Story)",action:()=>{pr(a,t.roleDisplay,s.openModal,s.closeModal,()=>{t.p3.learned||(t.p3.learned=!0,s.awardBonusXp(20,"Learned: Learning by Doing & AI Coach"),s.showHowToPlay(3)),s.saveAndRefresh()})}});const p=[{x:-3,y:.6,z:7.5,w:6.6,d:5.4,orb:"Learning by Doing"},{x:3.2,y:1.2,z:1.8,w:6.6,d:5.4,orb:"AI Learning Coach"},{x:-2.6,y:1.9,z:-3.8,w:6.8,d:5.6,orb:"Thinking Partner"},{x:3,y:2.6,z:-9.4,w:6.6,d:5.4,orb:"Rapid Build Skills"},{x:0,y:3.3,z:-15,w:7.8,d:5.6,orb:"Intent · Energy · Expression"}],g=[];p.forEach((v,w)=>{const P=new q(new Te(v.w,1.3,v.d),new Ue({color:2645601}));P.position.set(v.x,v.y-.65,v.z),P.receiveShadow=!0,o.group.add(P);const m=new q(new Te(v.w+.2,.24,v.d+.2),new Ue({color:3462041}));m.position.set(v.x,v.y,v.z),m.receiveShadow=!0,o.group.add(m),o.walkZones.push({minX:v.x-v.w/2,maxX:v.x+v.w/2,minZ:v.z-v.d/2,maxZ:v.z+v.d/2,yFn:()=>v.y});const _=new q(new je(1.1,1.25,.22,16),new be({color:16638023,emissive:16096779,emissiveIntensity:.65}));_.position.set(v.x,v.y+.14,v.z-1.5),o.group.add(_);const I=new q(new ln(.58,0),new be({color:16638023,emissive:1096065,emissiveIntensity:.9}));I.position.set(v.x,v.y+1.5,v.z),o.group.add(I);const L=vt(`✨ ${v.orb}`,"rgba(6,78,59,0.9)","#a7f3d0","#34d399",3.2);L.position.set(v.x,v.y+2.5,v.z),o.group.add(L),g.push({id:w,mesh:I,label:L,...v})});const x=new Je;[[-.2,2.3,-6.6],[1.5,3,-12.2]].forEach(([v,w,P])=>{const m=new q(new Te(4.6,.28,4.8),new be({color:1096065,emissive:366185,emissiveIntensity:.45}));m.position.set(v,w,P),x.add(m),o.walkZones.push({minX:v-2.3,maxX:v+2.3,minZ:P-2.4,maxZ:P+2.4,activeFn:()=>t.p3.bridges,yFn:()=>w+.12})}),x.visible=!1,o.group.add(x);const y=new Je;[[0,3.3,-6.6],[1.5,4,-12.2]].forEach(([v,w,P])=>{const m=new q(new Ot(1.5,.14,8,24),new _t({color:12248829}));m.position.set(v,w,P),y.add(m)}),y.visible=!1,o.group.add(y);const f=new q(new Te(19,1.5,9.5),new Ue({color:2645601}));f.position.set(0,3.25,-22.5),o.group.add(f);const h=new q(new Te(19.3,.24,9.8),new Ue({color:3462041}));h.position.set(0,4,-22.5),o.group.add(h),o.walkZones.push({minX:-9.5,maxX:9.5,minZ:-27.2,maxZ:-17.8,yFn:()=>4}),[[-3.5,-24,165063],[0,-24.5,11032055],[3.5,-24,16096779]].forEach(([v,w,P])=>{const m=rr(P,3462041);m.position.set(v,4,w),o.group.add(m)});const b=new q(new Ot(5.8,.38,10,32,Math.PI),new be({color:1096065,emissive:16638023,emissiveIntensity:.75}));b.position.set(0,4.2,-23.5),b.visible=!1,o.group.add(b);const M=vt("🌟 SANCTUARY TEAMMATES");M.position.set(0,7.2,-23.5),o.group.add(M),o.interactables.push({id:"p3_sanctuary",x:0,y:4.5,z:-22.5,radius:4.5,label:()=>t.completedPillars[3]?"Talent Sanctuary Blooming ✓":"Deliver Skill Orbs to Teammates",action:()=>{if(t.p3.orbs.length<5){s.toast(`Collect all 5 Skill Orbs along the islands first (${t.p3.orbs.length}/5)!`,"#f59e0b");return}t.p3.sit2Done?s.completePillar(3,196):C()}});function A(){const v=cn(3,t.roleKey,t.roleDisplay);s.openBranchChoice(v.s1,w=>{t.p3.sit1Branch=w,w==="A"?(t.p3.bridges=!0,x.visible=!0,s.maxSay("Emerald Blossom Bridges bloomed across the remaining gaps!")):(t.p3.winds=!0,y.visible=!0,s.maxSay("Breezy wind rings active—bounce across to the Sanctuary!")),s.saveAndRefresh()})}function C(){const v=cn(3,t.roleKey,t.roleDisplay),w=t.p3.sit1Branch==="B"?v.s2B:v.s2A;s.openBranchChoice(w,()=>{t.p3.sit2Done=!0,b.visible=!0,e.spawnBurst(o.group,0,6.2,-22.5,16638023,24),s.completePillar(3,198)})}let T={x:0,y:0,z:14};return o.update=(v,w)=>{x.visible=!!t.p3.bridges,y.visible=!!t.p3.winds,b.visible=!!t.p3.sit2Done,n.grounded&&n.y>=0&&(T={x:n.x,y:n.y,z:n.z}),n.y<-3.8&&(s.sfx.chime(),n.x=T.x,n.y=T.y+.6,n.z=T.z,n.vy=0,n.grounded=!1,s.maxSay("Cloud Lift caught you safely—keep jumping forward!")),p.forEach(P=>{n.grounded&&Math.hypot(n.x-P.x,n.z-(P.z-1.5))<1.25&&(n.vy=14.2,n.grounded=!1,n.boostFovT=.7,s.sfx.jump())}),g.forEach(P=>{const m=t.p3.orbs.includes(P.id);P.mesh.visible=!m,P.label.visible=!m,m||(P.mesh.rotation.y+=v*2.2,P.mesh.position.y=P.y+1.45+Math.sin(w*2.6+P.id)*.2,Math.hypot(n.x-P.x,n.z-P.z)<1.8&&Math.abs(n.y-P.y)<2.5&&(t.p3.orbs.push(P.id),s.sfx.pickup(),e.spawnBurst(o.group,P.x,P.y+1.2,P.z,3462041,14),s.showMilestone(`✨ SKILL ORB: ${P.orb} (${t.p3.orbs.length}/5)`),s.maxSay(`Collected ${P.orb}!`),t.p3.orbs.length===3&&!t.p3.sit1Branch&&A(),s.saveAndRefresh()))})},i.register(o),o}function o0({worldMgr:i,ambient:e,state:t,player:n,maxPos:r,ctx:s}){const a=kn[4],o={id:"p4",title:"Portal 4: Sunset City Control Tower",sub:"Pillar 4 · Client Rescue Mission",skyHex:3223169,fogHex:4988309,spawn:{x:0,y:0,z:17,rotY:Math.PI},group:new Je,bounds:{minX:-19,maxX:19,minZ:-19,maxZ:21},walkZones:[{minX:-20,maxX:20,minZ:-20,maxZ:22,yFn:()=>0}],colliders:[],interactables:[],playerRef:n,maxRef:r,onEnterCallback:s.onWorldSwapped,update:null},l=new q(new Te(42,.4,44),new Ue({color:2565930}));l.position.y=-.2,l.receiveShadow=!0,o.group.add(l);const d=new q(new Te(42.6,.28,44.6),new Ue({color:14251782}));d.position.y=-.35,o.group.add(d);for(let C=0;C<20;C++){const T=C/20*Math.PI*2,v=14+C%5*6,w=new q(new Te(4.5,v,4.5),new Ue({color:1973067}));w.position.set(Math.cos(T)*38,v/2-14,Math.sin(T)*38),o.group.add(w)}[[-5,5],[5,5],[0,-5]].forEach(([C,T])=>{const v=new q(new Te(6.5,.45,.45),new be({color:16096779,emissive:14251782,emissiveIntensity:.5}));v.position.set(C,.22,T),o.group.add(v)}),Xi(o,{x:0,z:19.5,rotY:0,colorHex:452351,label:"Return to TCS Grand Concourse",targetWorld:"hub",worldMgr:i,stateRef:t});const u=rr(366185,16096779);u.position.set(-6.5,0,12),u.rotation.y=.6,o.group.add(u),o.colliders.push({x:-6.5,z:12,r:.7}),o.interactables.push({id:"p4_anita",x:-6.5,y:0,z:12,radius:3.4,label:"Talk to Anita (Customer CIO)",action:()=>s.openDialogue([{speaker:"Anita · Customer CIO",text:`Grab a Playbook Core from the center pedestal and rescue all 3 Red-Alert Department Pods, ${t.playerName}!`}])});const c=new q(new je(1.4,1.6,1.3,12),new be({color:16486972,emissive:12730636,emissiveIntensity:.55}));c.position.set(6.5,.65,12),o.group.add(c),o.colliders.push({x:6.5,z:12,r:1.6});const p=vt("🎬 PHASE 1: MEDIA LOUNGE");p.position.set(6.5,2.6,12),o.group.add(p),o.interactables.push({id:"p4_lounge",x:6.5,y:1,z:12,radius:3.6,label:()=>t.p4.learned?"Revisit Pillar 4 Media Lounge":"Phase 1: Open Media Lounge (Newsflash + Dossier)",action:()=>{pr(a,t.roleDisplay,s.openModal,s.closeModal,()=>{t.p4.learned||(t.p4.learned=!0,s.awardBonusXp(20,"Learned: Innovate → Build → Scale"),s.showHowToPlay(4)),s.saveAndRefresh()})}});const g=new q(new je(.5,.8,22,12),new _t({color:1096065,transparent:!0,opacity:.35}));g.position.set(0,11,0),g.scale.y=.2,o.group.add(g);const x=new q(new je(1.6,1.8,1,12),new be({color:14251782,emissive:16096779,emissiveIntensity:.45}));x.position.set(0,.5,0),o.group.add(x),o.colliders.push({x:0,z:0,r:1.8});const y=new q(new ln(.6,0),new be({color:3718648,emissive:165063,emissiveIntensity:.9}));y.position.set(0,2,0),o.group.add(y);const f=vt("⚡ GRAB PLAYBOOK CORE","rgba(15,23,42,0.9)","#fde68a","#f59e0b",3.8);f.position.set(0,3.2,0),o.group.add(f),o.interactables.push({id:"p4_grab_core",x:0,y:1.5,z:0,radius:3.6,label:()=>t.p4.carryingCore?"Carrying TCS Playbook Core ✓ (Dash to a Red Pod!)":"Grab TCS Playbook Core [E]",action:()=>{if(!t.p4.learned){s.toast("Open the Media Lounge first!","#f59e0b");return}t.p4.carryingCore=!0,s.sfx.pickup(),s.maxSay("Playbook Core equipped! Run to a Red-Alert Pod & press [E]!"),s.saveAndRefresh()}});const h=new Je;[[-6,0],[6,0],[0,-7]].forEach(([C,T])=>{const v=new q(new je(1.2,1.3,.14,16),new be({color:16638023,emissive:16096779,emissiveIntensity:.8}));v.position.set(C,.08,T),h.add(v)}),h.visible=!1,o.group.add(h);const b=[{id:"pod1",title:"Pod 1: Pilot Purgatory → AI Immersion Day",x:-12,z:-2,col:16007006},{id:"pod2",title:"Pod 2: Security Audit → Rapid Build + Get AI Ready",x:12,z:-2,col:16007006},{id:"pod3",title:"Pod 3: Cost Sprawl → Enterprise AI Office",x:0,z:-13,col:16007006},{id:"pod4",title:"Bonus Pod 4: 10-Pilot Consolidation",x:-12,z:-13,col:16096779,bonus:!0}],M={};b.forEach(C=>{const T=new Je,v=new q(new je(1.9,2.3,2.7,10),new be({color:C.col,emissive:C.col,emissiveIntensity:.55}));v.position.y=1.35,T.add(v);const w=vt(C.title.split("→")[0].trim(),"rgba(127,29,29,0.9)","#fff","#f43f5e",3.6);w.position.y=3.6,T.add(w),T.position.set(C.x,0,C.z),C.bonus&&(T.visible=!1),o.group.add(T),M[C.id]={dome:v,lbl:w,grp:T},o.colliders.push({x:C.x,z:C.z,r:2.1}),o.interactables.push({id:`p4_${C.id}`,x:C.x,y:1.5,z:C.z,radius:4,label:()=>`Rescue ${C.title}`,visibleFn:()=>(!C.bonus||t.p4.bonusPod)&&!t.p4.rescued.includes(C.id),action:()=>A(C)})});function A(C){if(!t.p4.learned){s.toast("Open the Media Lounge first!","#f59e0b");return}if(t.p4.rescued.push(C.id),t.p4.carryingCore=!1,M[C.id].dome.material.color.setHex(1096065),M[C.id].dome.material.emissive.setHex(366185),M[C.id].lbl.visible=!1,s.sfx.pickup(),e.spawnBurst(o.group,C.x,2.5,C.z,1096065,18),s.showMilestone(`✓ ${C.title.split("→")[1].trim()} Deployed!`),C.id==="pod1"&&!t.p4.sit1Branch){const T=cn(4,t.roleKey,t.roleDisplay);s.openBranchChoice(T.s1,v=>{t.p4.sit1Branch=v,v==="A"?(t.p4.boosts=!0,h.visible=!0,s.maxSay("Golden Speed Boost Pads activated across the tower!")):(t.p4.bonusPod=!0,M.pod4.grp.visible=!0,s.maxSay("Bonus 4th Cost Sprawl Pod spawned—rescue it!")),s.saveAndRefresh()})}else{const T=t.p4.bonusPod?4:3;if(t.p4.rescued.length>=T&&!t.p4.sit2Done){const v=cn(4,t.roleKey,t.roleDisplay),w=t.p4.sit1Branch==="B"?v.s2B:v.s2A;s.openBranchChoice(w,()=>{t.p4.sit2Done=!0,s.completePillar(4,248)})}}s.saveAndRefresh()}return o.update=(C,T)=>{y.rotation.y+=C*1.8,y.position.y=2+Math.sin(T*2.5)*.2,h.visible=!!t.p4.boosts,M.pod4.grp.visible=!!t.p4.bonusPod;const v=t.p4.rescued.length;g.scale.y=.2+v*.3,g.material.opacity=.35+v*.15,t.p4.rescued.forEach(w=>{M[w]&&(M[w].dome.material.color.setHex(1096065),M[w].dome.material.emissive.setHex(366185),M[w].lbl.visible=!1)})},i.register(o),o}function a0({worldMgr:i,ambient:e,state:t,player:n,maxPos:r,ctx:s}){const a=kn[5],o={id:"p5",title:"Portal 5: Starlit Global Ecosystem Nexus",sub:"Pillar 5 · Global Beacon Link",skyHex:725280,fogHex:1973067,spawn:{x:0,y:0,z:19,rotY:Math.PI},group:new Je,bounds:{minX:-23,maxX:23,minZ:-23,maxZ:23},walkZones:[{minX:-24,maxX:24,minZ:-24,maxZ:24,yFn:()=>0}],colliders:[],interactables:[],playerRef:n,maxRef:r,onEnterCallback:s.onWorldSwapped,update:null},l=new q(new je(24,24.5,.35,48),new Ue({color:1973067}));l.position.y=-.18,l.receiveShadow=!0,o.group.add(l);const d=new q(new Ot(14.5,.16,10,48),new be({color:11032055,emissive:11032055,emissiveIntensity:.65}));d.rotation.x=Math.PI/2,d.position.y=.04,o.group.add(d);const u=new Tt,c=[];for(let T=0;T<320;T++)c.push((Math.random()-.5)*130,8+Math.random()*50,(Math.random()-.5)*130);u.setAttribute("position",new at(c,3)),o.group.add(new Om(u,new sc({color:14870768,size:.36}))),e.addSparkleCluster(o.group,28,11032055,[0,2.5,0],19),Xi(o,{x:0,z:21.5,rotY:0,colorHex:452351,label:"Return to TCS Grand Concourse",targetWorld:"hub",worldMgr:i,stateRef:t});const p=new q(new je(1.4,1.6,1.3,12),new be({color:11032055,emissive:8266446,emissiveIntensity:.55}));p.position.set(-7.5,.65,14),o.group.add(p),o.colliders.push({x:-7.5,z:14,r:1.6});const g=vt("🎬 PHASE 1: MEDIA LOUNGE");g.position.set(-7.5,2.6,14),o.group.add(g),o.interactables.push({id:"p5_lounge",x:-7.5,y:1,z:14,radius:3.6,label:()=>t.p5.learned?"Revisit Pillar 5 Media Lounge":"Phase 1: Open Media Lounge (Orbit Video + Pyramid)",action:()=>{pr(a,t.roleDisplay,s.openModal,s.closeModal,()=>{t.p5.learned||(t.p5.learned=!0,s.awardBonusXp(20,"Learned: Build–Partner–Acquire & 5-Layer Stack"),s.showHowToPlay(5)),s.saveAndRefresh()})}});const y=[16096779,3718648,1096065,11032055,16007006].map((T,v)=>{const w=new q(new je(2.3-v*.25,2.4-v*.25,1.2,16),new be({color:3359061,emissive:T,emissiveIntensity:.08}));return w.position.set(0,.65+v*1.35,0),o.group.add(w),w});o.colliders.push({x:0,z:0,r:2.4});const f=vt("🌐 5-LAYER FULL-STACK SPIRE");f.position.set(0,8.6,0),o.group.add(f);const h=Array.from({length:3},(T,v)=>{const w=new q(new Te(.65,.35,.35),new be({color:3718648,emissive:452351,emissiveIntensity:.8}));return o.group.add(w),{mesh:w,phase:v*2.1}}),b=new q(new Ot(14.5,.28,12,48),new be({color:16638023,emissive:16096779,emissiveIntensity:.9}));b.rotation.x=Math.PI/2,b.position.y=1.9,b.visible=!1,o.group.add(b);const M=[{id:"hyper",name:"TCS HyperVault w/ TPG (BUILD)",layer:"L1: Infrastructure & Hardware",col:16096779},{id:"deep",name:"Deep Tech: Anthropic/OpenAI/NVIDIA/Mistral",layer:"L2: Data & Models",col:3718648},{id:"ent",name:"Enterprise CoEs: SAP/Salesforce/ServiceNow",layer:"L3: Applications & Agents",col:1096065},{id:"native",name:"AI-Native Startups (PARTNER)",layer:"L4: Frameworks & Tools",col:11032055},{id:"ma",name:"Strategic M&A Hub (ACQUIRE)",layer:"L5: Intelligence in Action",col:16007006}],A=[];M.forEach((T,v)=>{const w=v/5*Math.PI*2-Math.PI/2,P=Math.cos(w)*14.5,m=Math.sin(w)*14.5,_=new q(new Te(1.5,.1,12.5),new be({color:T.col,emissive:T.col,emissiveIntensity:.4}));_.position.set(P*.5,.05,m*.5),_.rotation.y=Math.atan2(P,m),o.group.add(_);const I=new q(new je(1.35,1.55,.5,14),new be({color:T.col,emissive:T.col,emissiveIntensity:.55}));I.position.set(P,.25,m),o.group.add(I);const L=vt(T.layer,"rgba(15,23,42,0.9)","#fff","#"+T.col.toString(16).padStart(6,"0"),3.8);L.position.set(P,2.2,m),o.group.add(L);const k=new F(P,.8,m),Y=new F(0,.65+v*1.35,0),V=new q(new je(.11,.11,k.distanceTo(Y),8),new _t({color:T.col}));V.position.copy(k).add(Y).multiplyScalar(.5),V.lookAt(Y),V.rotateX(Math.PI/2),V.visible=!1,o.group.add(V),A.push(V),o.interactables.push({id:`p5_b_${T.id}`,x:P,y:1,z:m,radius:3.2,label:()=>t.p5.beacons.includes(T.id)?`${T.layer} Lit ✓`:`Ignite ${T.name}`,action:()=>C(T,v)})});function C(T,v){if(!t.p5.learned){s.toast("Open the Media Lounge first to unlock Global Beacons!","#f59e0b");return}if(!t.p5.beacons.includes(T.id)){if(t.p5.beacons.push(T.id),s.sfx.seq(v),e.spawnBurst(o.group,0,.65+v*1.35,0,T.col,16),s.showMilestone(`🌐 ${T.layer} Ignited! (${t.p5.beacons.length}/5)`),s.maxSay(`${T.name} linked!`),t.p5.beacons.length===3&&!t.p5.sit1Branch){const w=cn(5,t.roleKey,t.roleDisplay);s.openBranchChoice(w.s1,P=>{t.p5.sit1Branch=P,P==="A"?(t.p5.synergy=!0,b.visible=!0,s.maxSay("Golden Synergy Rings link all 5 layers!")):s.maxSay("Link the remaining Partner CoEs to complete the full stack!"),s.saveAndRefresh()})}else if(t.p5.beacons.length===5&&!t.p5.sit2Done){const w=cn(5,t.roleKey,t.roleDisplay),P=t.p5.sit1Branch==="B"?w.s2B:w.s2A;s.openBranchChoice(P,()=>{t.p5.sit2Done=!0,s.completePillar(5,298)})}s.saveAndRefresh()}}return o.update=(T,v)=>{b.visible=!!t.p5.synergy,b.visible&&(b.rotation.z+=T*.9),h.forEach(w=>{const P=v*.8+w.phase;w.mesh.position.set(Math.cos(P)*6.5,9.2+Math.sin(v*2+w.phase)*.4,Math.sin(P)*6.5),w.mesh.rotation.y=-P}),M.forEach((w,P)=>{const m=t.p5.beacons.includes(w.id);A[P].visible=m,y[P].material.color.setHex(m?w.col:3359061),y[P].material.emissiveIntensity=m?.85:.08})},i.register(o),o}const da="tcs_5p_antigravity_v2";function uc(){return{phase:"title",world:"hub",transitioning:!1,playerName:"Alex Mercer",roleKey:"dev",roleDisplay:"Software Developer",isCustomRole:!1,avatarStyle:"cobalt",introDone:!1,xp:0,coins:60,meters:{roi:50,adp:50,trs:50,vel:50},styles:{Catalyst:0,Strategist:0,Orchestrator:0,Pragmatist:0},unlockedPillar:1,completedPillars:{1:!1,2:!1,3:!1,4:!1,5:!1},pillarScores:{1:0,2:0,3:0,4:0,5:0},achievements:[],toolkit:{thrustersUntil:0,guideUntil:0,holoAura:!1},p1:{learned:!1,cleared:0,sit1Branch:null,drones:!1,megaGlitch:!1,megaCleared:!1,sit2Done:!1},p2:{learned:!1,started:!1,routed:0,sit1Branch:null,guardrails:!1,turbo:!1,sit2Done:!1},p3:{learned:!1,orbs:[],sit1Branch:null,bridges:!1,winds:!1,sit2Done:!1},p4:{learned:!1,carryingCore:!1,rescued:[],sit1Branch:null,boosts:!1,bonusPod:!1,sit2Done:!1},p5:{learned:!1,beacons:[],sit1Branch:null,synergy:!1,sit2Done:!1}}}let B=uc();function l0(){try{const i=localStorage.getItem(da);if(!i)return null;const e=JSON.parse(i),t=uc();return{...t,...e,meters:{...t.meters,...e.meters||{}},styles:{...t.styles,...e.styles||{}},completedPillars:{...t.completedPillars,...e.completedPillars||{}},pillarScores:{...t.pillarScores,...e.pillarScores||{}},toolkit:{...t.toolkit,...e.toolkit||{}},p1:{...t.p1,...e.p1||{}},p2:{...t.p2,...e.p2||{}},p3:{...t.p3,...e.p3||{}},p4:{...t.p4,...e.p4||{}},p5:{...t.p5,...e.p5||{}},transitioning:!1}}catch{return null}}function yn(){try{localStorage.setItem(da,JSON.stringify({...B,transitioning:!1}))}catch{}}const ua=()=>B.xp>=900?"ARCHITECT":B.xp>=550?"CHAMPION":B.xp>=250?"PRACTITIONER":"EXPLORER";function hc(){let i="Catalyst",e=-1;for(const[t,n]of Object.entries(B.styles))n>e&&(e=n,i=t);return i}function Pi(i,e="#38bdf8"){const t=document.getElementById("toastArea"),n=document.createElement("div");n.className="toast",n.style.borderColor=e,n.textContent=i,t.appendChild(n),setTimeout(()=>n.remove(),3400)}let Sl=0;function fc(i){const e=document.getElementById("hudMilestone");e.textContent=i,e.classList.remove("hidden"),clearTimeout(Sl),Sl=setTimeout(()=>e.classList.add("hidden"),3200)}const Js=l0();Js&&Js.introDone&&(B=Js,B.phase="title",document.getElementById("btnEnterCampus").textContent=`▶ CONTINUE AS ${B.playerName.toUpperCase()}`,document.getElementById("btnReplayIntro").classList.remove("hidden"),document.getElementById("btnResetSave").classList.remove("hidden"));const Ge=Xm(document.getElementById("renderHost")),Sn=new qm,ze=new Jm(Ge.scene,Ie),X={x:0,y:0,z:12,vx:0,vz:0,vy:0,grounded:!0,coyoteT:0,jumpBufT:0,rotY:Math.PI,target:null,walkPhase:0,celebrateT:0,boostFovT:0},ht={x:1.5,y:1.5,z:13},mr=dc(B.avatarStyle);mr.position.set(X.x,X.y,X.z);Ge.scene.add(mr);const sr=Zm();sr.position.set(ht.x,ht.y,ht.z);Ge.scene.add(sr);const gr=new Km(document.getElementById("maxBubble")),$i=new q(new je(1.7,2,.3,32),new be({color:3886435,emissive:452351,emissiveIntensity:.6}));$i.position.set(0,.22,12);$i.visible=!1;Ge.scene.add($i);const ri=new q(new Wi(.32,.52,24),new _t({color:452351,side:Ut,transparent:!0,opacity:.85}));ri.rotation.x=-Math.PI/2;ri.visible=!1;Ge.scene.add(ri);const bl=Array.from({length:6},()=>{const i=new q(new ln(.22,0),new _t({color:16638023}));return i.visible=!1,Ge.scene.add(i),i}),Ii=new q(new Ot(.95,.06,8,24),new _t({color:16638023}));Ii.rotation.x=Math.PI/2;Ii.visible=!1;mr.add(Ii);let or=[],Li=0;function pc(i){or=i,Li=0,document.getElementById("dialogueOverlay").classList.remove("hidden"),mc()}function mc(){const i=or[Li];document.getElementById("dlgSpeaker").textContent=i.speaker,document.getElementById("dlgPage").textContent=`${Li+1} / ${or.length}`,document.getElementById("dlgText").textContent=i.text;const e=document.getElementById("dlgChoices"),t=document.getElementById("dlgNav");i.choices?(e.classList.remove("hidden"),t.classList.add("hidden"),e.innerHTML=i.choices.map((n,r)=>`<button class="btn dlg-choice-btn" data-ci="${r}">${n.label}</button>`).join(""),e.querySelectorAll("button").forEach(n=>{n.onclick=()=>{const r=i.choices[Number(n.dataset.ci)];Ie.chime(),fs(),r.onPick&&r.onPick()}})):(e.classList.add("hidden"),t.classList.remove("hidden"),document.getElementById("btnDlgNext").textContent=Li===or.length-1?"Done ✓":"Continue →")}function fs(){document.getElementById("dialogueOverlay").classList.add("hidden")}document.getElementById("btnDlgSkip").onclick=fs;document.getElementById("btnDlgNext").onclick=()=>{Ie.click(),Li<or.length-1?(Li++,mc()):fs()};function qi(i,e){document.getElementById("modalTitle").textContent=i,document.getElementById("modalBody").innerHTML=e,document.getElementById("panelModal").classList.remove("hidden")}function On(){document.getElementById("panelModal").classList.add("hidden")}document.getElementById("btnModalClose").onclick=On;document.getElementById("panelModal").onclick=i=>{i.target.id==="panelModal"&&On()};function ps(){return!document.getElementById("dialogueOverlay").classList.contains("hidden")||!document.getElementById("panelModal").classList.contains("hidden")}function c0(i){const t={1:{title:"⚡ Ticket Smash / AI Foundry Rush",keys:"WASD to Move · SPACE to Jump · F (or Click Pulse) to Zap",legend:"🟠 Orange Ticket Stacks & 🔴 Shadow-AI Glitches → Zap all 8 with MAX AI Pulse!"},2:{title:"🔀 Human + AI Flow Router",keys:"Step on BLUE Pad [1] or PURPLE Pad [2] to aim the Track Arrow",legend:"🔵 BLUE ORB (Human Task) → BLUE Gate [1]  |  🟣 PURPLE ORB (AI Task) → PURPLE Gate [2]"},3:{title:"🦘 Skill Jump Parkour",keys:"Hold W (Forward) + Press SPACE to leap cleanly across the islands!",legend:"✨ Collect 5 Skill Orbs + Bounce on Golden Pads → Reach the 3 Teammates at the Summit!"},4:{title:"🚨 Client Rescue Mission",keys:"Run to Center Pedestal [E] to Grab Core → Dash to Red Pod [E] to Rescue",legend:"🔴 3 Red-Alert Client Pods → Rescue all 3 to raise the Emerald ROI Skybeam!"},5:{title:"🌐 Global Beacon Link",keys:"WASD + SPACE to cross Continent Bridges → Press [E] at each Beacon",legend:"📡 Link all 5 Global Partner Beacons to light every layer of the Full-Stack Spire!"}}[i];qi(`How to Play — ${t.title}`,`
    <div style="text-align:center; padding:10px 4px;">
      <div class="card-dark" style="margin-bottom:12px; border-color:#38bdf8;">
        <div style="font-size:12px; color:#7dd3fc; font-weight:800;">CONTROLS</div>
        <div style="font-size:16px; font-weight:700; margin-top:4px;">${t.keys}</div>
      </div>
      <div class="card-dark" style="margin-bottom:16px; border-color:#f59e0b;">
        <div style="font-size:12px; color:#fde68a; font-weight:800;">COLOR LEGEND &amp; GOAL</div>
        <div style="font-size:14px; margin-top:4px; line-height:1.5;">${t.legend}</div>
      </div>
      <button id="btnStartMission" class="btn btn-emerald" style="padding:12px 28px; font-size:15px;">▶ START MISSION</button>
    </div>
  `),document.getElementById("btnStartMission").onclick=()=>{Ie.chime(),On(),i===2&&(B.p2.started=!0),gr.say(t.keys,4800),yn(),an()}}function El(i,e){for(const t of["roi","adp","trs","vel"])i[t]&&(B.meters[t]=Math.max(10,Math.min(100,B.meters[t]+i[t])));e&&B.styles[e]!==void 0&&B.styles[e]++,yn(),an()}function d0(i,e){pc([{speaker:i.speaker,text:i.text,choices:[{label:i.a.label,onPick:()=>{El(i.a.meters,i.a.style),e("A")}},{label:i.b.label,onPick:()=>{El(i.b.meters,i.b.style),e("B")}}]}])}function u0(i,e){B.xp+=i,Ie.pickup(),fc(`✨ ${e} · +${i} XP`),yn(),an()}function h0(i,e){const t=kn[i],n=!B.completedPillars[i];B.completedPillars[i]=!0,B.pillarScores[i]=Math.max(B.pillarScores[i],e),n&&(B.coins+=t.coins,B.xp+=t.xp,B.unlockedPillar=Math.max(B.unlockedPillar,Math.min(5,i+1))),i===1&&!B.achievements.includes("innovation_hunter")&&B.achievements.push("innovation_hunter"),e>=85&&!B.achievements.includes("fast_learner")&&B.achievements.push("fast_learner"),[1,2,3,4,5].every(a=>B.completedPillars[a])&&!B.achievements.includes("master_architect")&&B.achievements.push("master_architect"),X.celebrateT=1.1,Sn.spawnBurst(ze.active.group,X.x,X.y+1.5,X.z,t.hex,24),Ie.fanfare(),ze.refreshSignboards(B),yn(),an(),qi(`🏆 Pillar ${i} Mastered — ${t.badge}!`,`
    <div style="text-align:center; padding:8px 0;">
      <div style="font-size:44px;">🏆</div>
      <h3 style="margin:6px 0 4px; color:#fde68a;">Badge Unlocked: ${t.badge}</h3>
      <p style="color:#cbd5e1; font-size:14px;">Artifact Forged: <strong>${t.artifact}</strong> · +${t.coins} Coins · +${t.xp} XP</p>
      <div class="card-dark" style="margin:12px 0; font-size:13.5px; color:#a7f3d0;">
        ${i<5?`Portal ${i+1} is now OPEN on the Promenade!`:"All 5 Pillars mastered! View your Hall of Achievements & Downloadable Certificate!"}
      </div>
      <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
        ${i<5?`<button id="btnGoNextP" class="btn btn-primary">Warp to Portal ${i+1} →</button>`:""}
        <button id="btnGoHub" class="btn">Return to Hub</button>
        ${i===5?'<button id="btnGoHall" class="btn btn-gold">Hall &amp; Certificate 🏆</button>':""}
      </div>
    </div>
  `);const r=document.getElementById("btnGoNextP");r&&(r.onclick=()=>{On(),ze.enterWorld(`p${i+1}`,B,X,ht,ki)}),document.getElementById("btnGoHub").onclick=()=>{On(),ze.enterWorld("hub",B,X,ht,ki)};const s=document.getElementById("btnGoHall");s&&(s.onclick=()=>_c())}function ki(i){ze.refreshSignboards(B),an(),gr.say(`Entered ${i.title}!`)}const Yi={sfx:Ie,toast:Pi,showMilestone:fc,openModal:qi,closeModal:On,openDialogue:pc,openBranchChoice:d0,awardBonusXp:u0,completePillar:h0,openCodex:xc,isModalOrDlgOpen:ps,showHowToPlay:c0,maxSay:(i,e)=>gr.say(i,e),saveAndRefresh:()=>{yn(),an()},onWorldSwapped:ki},gc=e0({worldMgr:ze,ambient:Sn,state:B,player:X,maxPos:ht,ctx:Yi});i0({worldMgr:ze,ambient:Sn,state:B,player:X,maxPos:ht,ctx:Yi});r0({worldMgr:ze,ambient:Sn,state:B,player:X,maxPos:ht,ctx:Yi});s0({worldMgr:ze,ambient:Sn,state:B,player:X,maxPos:ht,ctx:Yi});o0({worldMgr:ze,ambient:Sn,state:B,player:X,maxPos:ht,ctx:Yi});a0({worldMgr:ze,ambient:Sn,state:B,player:X,maxPos:ht,ctx:Yi});function an(){document.getElementById("hudName").textContent=B.playerName,document.getElementById("hudRole").textContent=B.roleDisplay,document.getElementById("hudRank").textContent=ua(),document.getElementById("hudXp").textContent=`${B.xp} XP · 🪙 ${B.coins}`,document.getElementById("hudXpFill").style.width=`${Math.min(100,Math.max(4,B.xp/1e3*100))}%`,document.getElementById("mRoi").textContent=B.meters.roi,document.getElementById("mAdp").textContent=B.meters.adp,document.getElementById("mTrs").textContent=B.meters.trs,document.getElementById("mVel").textContent=B.meters.vel;const i=ze.activeId;document.getElementById("hudZonePill").textContent=ze.active.title.toUpperCase(),document.getElementById("btnQuickHub").classList.toggle("hidden",i==="hub"),document.getElementById("hudPulseBtn").classList.toggle("hidden",i!=="p1"),document.getElementById("hudSeals").innerHTML=[1,2,3,4,5].map(r=>{const s=B.completedPillars[r],a=B.unlockedPillar>=r;return`<button class="seal-btn ${s?"done":a?"open":""}" data-pid="${r}" title="Pillar ${r}">${s?"✓":a?r:"🔒"}</button>`}).join(""),document.querySelectorAll("#hudSeals .seal-btn").forEach(r=>{r.onclick=()=>{const s=Number(r.dataset.pid);B.unlockedPillar<s?(Ie.error(),Pi(`🔒 Complete Pillar ${s-1} first!`,"#f59e0b")):ze.enterWorld(`p${s}`,B,X,ht,ki)}});let e=[],t="";if(i==="hub"){const r=[1,2,3,4,5].find(s=>!B.completedPillars[s]);e=[{t:"Explore Promenade & Mentors",done:B.xp>0},{t:r?`Enter Portal ${r} (1 → 5)`:"All 5 Portals Mastered!",done:!r},{t:"Visit 3×5 Codex Gazebo",done:B.completedPillars[1]}],t=r?`🎯 Objective: Walk North to Portal ${r} on the 1 → 5 Promenade`:"🏆 All 5 Pillars Mastered! Open Hall 🏆 for your Certificate"}else i==="p1"?(e=[{t:"Phase 1: Media Lounge",done:B.p1.learned},{t:`Phase 2: Zap Stacks [F] (${B.p1.cleared}/8)`,done:B.p1.cleared>=8},{t:"Power Up Innovation Core",done:B.p1.sit2Done}],t=B.p1.learned?B.p1.cleared<8?`🎯 Press [F] near glowing Stacks (${B.p1.cleared}/8)`:"🎯 Head North to the Innovation Core":"🎯 Open Phase 1 Media Lounge ahead"):i==="p2"?(e=[{t:"Phase 1: Media Lounge",done:B.p2.learned},{t:`Phase 2: Route Orbs (${B.p2.routed}/10)`,done:B.p2.routed>=10},{t:"Complete Autonomy Dilemmas",done:B.p2.sit2Done}],t=B.p2.learned?`🎯 Step on Blue Pad [1] for Human Orbs · Purple Pad [2] for AI Orbs (${B.p2.routed}/10)`:"🎯 Open Phase 1 Media Lounge (Left)"):i==="p3"?(e=[{t:"Phase 1: Media Lounge",done:B.p3.learned},{t:`Phase 2: Jump Skill Orbs (${B.p3.orbs.length}/5)`,done:B.p3.orbs.length>=5},{t:"Reach Sanctuary Teammates",done:B.p3.sit2Done}],t=B.p3.learned?`🎯 Hold W + SPACE to jump islands & gather Skill Orbs (${B.p3.orbs.length}/5)`:"🎯 Open Phase 1 Media Lounge"):i==="p4"?(e=[{t:"Phase 1: Media Lounge",done:B.p4.learned},{t:`Phase 2: Rescue Pods (${B.p4.rescued.length}/${B.p4.bonusPod?4:3})`,done:B.p4.sit2Done}],t=B.p4.learned?`🎯 Grab Playbook Core at center [E] → Rescue Red Pods (${B.p4.rescued.length}/${B.p4.bonusPod?4:3})`:"🎯 Open Phase 1 Media Lounge"):i==="p5"&&(e=[{t:"Phase 1: Media Lounge",done:B.p5.learned},{t:`Phase 2: Link 5 Beacons (${B.p5.beacons.length}/5)`,done:B.p5.beacons.length>=5},{t:"Orchestrate Full-Stack Spire",done:B.p5.sit2Done}],t=B.p5.learned?`🎯 Walk across continent bridges & press [E] at Beacons (${B.p5.beacons.length}/5)`:"🎯 Open Phase 1 Media Lounge");const n=document.getElementById("hudObjective");n.textContent=t,n.classList.toggle("hidden",!t),document.getElementById("hudChecklist").innerHTML=e.map(r=>`<div class="quest-item ${r.done?"done":""}">${r.done?"✅":"○"} ${r.t}</div>`).join("")}function Jr(){qi(`🧰 MAX Tactical Toolkit — Coins: 🪙 ${B.coins}`,`
    <div style="display:grid; gap:10px;">
      <div class="card-dark" style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
        <div><strong>⚡ Kinetic Thrusters</strong><div style="font-size:12px; color:#cbd5e1;">+45% run speed &amp; golden jump trail for 60s.</div></div>
        <button id="buyThr" class="btn btn-gold btn-sm" ${B.coins>=40?"":"disabled"}>40 Coins</button>
      </div>
      <div class="card-dark" style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
        <div><strong>🧭 Golden Guide Trail</strong><div style="font-size:12px; color:#cbd5e1;">Draws floating sparkles straight to your next objective.</div></div>
        <button id="buyGui" class="btn btn-gold btn-sm" ${B.coins>=30?"":"disabled"}>30 Coins</button>
      </div>
      <div class="card-dark" style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
        <div><strong>✨ MAX Holo-Aura</strong><div style="font-size:12px; color:#cbd5e1;">Unlocks a celebratory golden star-ring behind your Hero.</div></div>
        ${B.toolkit.holoAura?'<span style="color:#10b981; font-weight:700;">Owned ✓</span>':`<button id="buyAura" class="btn btn-gold btn-sm" ${B.coins>=50?"":"disabled"}>50 Coins</button>`}
      </div>
    </div>
  `),document.getElementById("buyThr").onclick=()=>{B.coins<40||(B.coins-=40,B.toolkit.thrustersUntil=Date.now()+6e4,Ie.pickup(),Pi("⚡ Kinetic Thrusters engaged for 60s!","#f59e0b"),yn(),an(),Jr())},document.getElementById("buyGui").onclick=()=>{B.coins<30||(B.coins-=30,B.toolkit.guideUntil=Date.now()+9e4,Ie.pickup(),Pi("🧭 Golden Guide Trail active!","#fde047"),yn(),an(),Jr())};const i=document.getElementById("buyAura");i&&(i.onclick=()=>{B.coins<50||(B.coins-=50,B.toolkit.holoAura=!0,Ie.pickup(),Pi("✨ MAX Holo-Aura unlocked!","#fde047"),yn(),an(),Jr())})}function xc(){qi("TCS 3×5 Codex — Three Sets of Five",`
    <div class="grid-3">
      ${lc.map(i=>`
        <div class="card-dark">
          <div style="font-weight:800; color:${i.color}; margin-bottom:8px; font-size:13px;">${i.title}</div>
          ${i.items.map(e=>`<div style="font-size:12px; color:#e2e8f0; margin-bottom:6px; line-height:1.4;">• ${e}</div>`).join("")}
        </div>
      `).join("")}
    </div>
  `)}function _c(){const i=[1,2,3,4,5].reduce((r,s)=>r+B.pillarScores[s],0),e=[1,2,3,4,5].every(r=>B.completedPillars[r]),t=[["transformation_explorer","🧭 Transformation Explorer","Entered the TCS Grand Concourse"],["innovation_hunter","💎 Innovation Hunter","Mastered Pillar 1 Cyan Tech Foundry"],["fast_learner","⚡ Fast Learner","Achieved ≥85 score in a Pillar"],["master_architect","👑 Master Architect","Mastered all 5 Pillars"]];qi("🏆 Hall of Achievements & Certification",`
    <div class="grid-3" style="margin-bottom:12px;">
      <div class="card-dark"><div style="font-size:11px; color:#94a3b8;">Cumulative Score</div><div style="font-size:21px; font-weight:800; color:#10b981;">${i} / 1000</div></div>
      <div class="card-dark"><div style="font-size:11px; color:#94a3b8;">Rank &amp; XP</div><div style="font-size:20px; font-weight:800; color:#38bdf8;">${ua()} · ${B.xp} XP</div></div>
      <div class="card-dark"><div style="font-size:11px; color:#94a3b8;">AI Leadership Style</div><div style="font-size:21px; font-weight:800; color:#fde68a;">${hc()}</div></div>
    </div>
    <div class="grid-3" style="margin-bottom:12px;">
      ${[1,2,3,4,5].map(r=>{const s=kn[r],a=B.completedPillars[r];return`<div class="card-dark" style="opacity:${a?1:.48}; border-color:${a?"#10b981":"#334155"};">
          <div style="font-size:10.5px; color:${s.color};">PILLAR ${r}</div>
          <div style="font-weight:700; font-size:13.5px;">🏆 ${s.badge}</div>
          <div style="font-size:12px; color:#cbd5e1;">Artifact: ${s.artifact}</div>
        </div>`}).join("")}
    </div>
    <div class="grid-2" style="margin-bottom:14px;">
      ${t.map(([r,s,a])=>`<div class="card-dark" style="opacity:${B.achievements.includes(r)?1:.45};"><strong>${s}</strong><div style="font-size:11.5px; color:#cbd5e1;">${a}</div></div>`).join("")}
    </div>
    <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px;">
      <button id="btnFreeRoam" class="btn">Free Roam Campus →</button>
      <button id="btnDlCert" class="btn btn-gold" ${e?"":"disabled"}>
        ${e?"⬇ Download Certificate (PNG)":"Complete All 5 Pillars to Unlock Certificate"}
      </button>
    </div>
  `),document.getElementById("btnFreeRoam").onclick=On;const n=document.getElementById("btnDlCert");n&&e&&(n.onclick=f0)}function f0(){const i=document.createElement("canvas");i.width=1400,i.height=920;const e=i.getContext("2d"),t=[1,2,3,4,5].reduce((s,a)=>s+B.pillarScores[a],0),n=e.createLinearGradient(0,0,1400,920);n.addColorStop(0,"#071029"),n.addColorStop(.5,"#0f1e42"),n.addColorStop(1,"#060c20"),e.fillStyle=n,e.fillRect(0,0,1400,920),e.strokeStyle="#f59e0b",e.lineWidth=8,e.strokeRect(26,26,1348,868),e.strokeStyle="rgba(6,230,255,0.45)",e.lineWidth=2,e.strokeRect(44,44,1312,832),e.textAlign="center",e.fillStyle="#06e6ff",e.font="bold 21px sans-serif",e.fillText("TATA CONSULTANCY SERVICES · tcs^AI TRANSFORMATION QUEST 3D",700,102),e.fillStyle="#ffffff",e.font="bold 46px sans-serif",e.fillText("ARCHITECT OF TRANSFORMATION CERTIFICATE",700,166),e.fillStyle="#94a3b8",e.font="21px sans-serif",e.fillText("Presented to",700,218),e.fillStyle="#fbbf24",e.font="bold 44px sans-serif",e.fillText(B.playerName,700,276),e.fillStyle="#e2e8f0",e.font="21px sans-serif",e.fillText(`${B.roleDisplay}  ·  Leadership Style: ${hc()}  ·  Rank: ${ua()}`,700,322),e.fillStyle="#7dd3fc",e.font="bold 20px sans-serif",e.fillText(`Cumulative Score: ${t}/1000  ·  ${B.xp} XP  ·  Three Sets of Five Mastery`,700,364),lc.forEach((s,a)=>{const o=72+a*424,l=414,d=404,u=326;e.fillStyle="rgba(15,23,42,0.88)",e.fillRect(o,l,d,u),e.strokeStyle=s.color,e.lineWidth=2.5,e.strokeRect(o,l,d,u),e.textAlign="left",e.fillStyle=s.color,e.font="bold 17px sans-serif",e.fillText(s.title,o+16,l+34),e.fillStyle="#e2e8f0",e.font="13.5px sans-serif",s.items.forEach((c,p)=>e.fillText("• "+c.split("—")[0].trim(),o+16,l+76+p*48,d-32))}),e.textAlign="left",e.fillStyle="#94a3b8",e.font="16px sans-serif",e.fillText(`Issued: ${new Date().toLocaleDateString()}`,72,812),e.fillText("Badges: Innovation Catalyst · Service Architect · Talent Builder · Value Creator · Ecosystem Orchestrator",72,842),e.textAlign="right",e.fillStyle="#10b981",e.font="bold 22px sans-serif",e.fillText("★ CERTIFIED ARCHITECT OF TRANSFORMATION",1328,828);const r=document.createElement("a");r.download=`TCS_5_Pillars_Certificate_${B.playerName.replace(/\s+/g,"_")}.png`,r.href=i.toDataURL("image/png"),r.click(),Ie.fanfare(),Pi("Certificate PNG (1400×920) downloaded!","#f59e0b")}const Wo=[{title:"Scene 1 · The Civilizational Shift",caption:"Chairman Natarajan Chandrasekaran: AI is becoming the infrastructure of intelligence—not just a layer, but the operating foundation.",cam:[0,12,22,0,3,0],mood:"hub"},{title:"Scene 2 · The Experimentation Trap",caption:"Enterprises are drowning in AI hype, model sprawl, and isolated pilots that never scale.",cam:[-16,10,14,-7,1.5,-4],mood:"tense"},{title:"Scene 3 · A Bold Aspiration",caption:"TCS’s vision: “We will be the world’s largest AI-led technology services company.”",cam:[15,13,15,0,3.5,0],mood:"hub"},{title:"Scene 4 · Five Connected Pillars",caption:"Five dimensional portal beacons ignite across the 1 → 2 → 3 → 4 → 5 Promenade.",cam:[0,34,42,0,1,-24],mood:"conduits"},{title:"Scene 5 · Step Into Your Role",caption:"Customize your hero and corporate role on the 3D pedestal before entering Portal 1.",cam:[-3.5,2.8,18,-1.1,1.4,12],mood:"hub"}];let xn=0,wi=0;function vc(){Ie.enabled=!Ie.enabled,document.getElementById("btnTitleAudio").textContent=Ie.enabled?"🔊 Sound: ON":"🔇 Sound: OFF",document.getElementById("btnHudAudio").textContent=Ie.enabled?"🔊":"🔇",Ie.enabled&&Ie.click()}document.getElementById("btnTitleAudio").onclick=vc;document.getElementById("btnHudAudio").onclick=vc;document.getElementById("btnToolkit").onclick=Jr;document.getElementById("btnCodex").onclick=xc;document.getElementById("btnHall").onclick=_c;document.getElementById("btnQuickHub").onclick=()=>ze.enterWorld("hub",B,X,ht,ki);function yc(){Ie.chime(),Ie.setBiome("hub"),document.getElementById("screenTitle").classList.add("hidden"),B.introDone?(B.phase="descent",wi=0,document.getElementById("descentHud").classList.remove("hidden"),B.world!=="hub"&&ze.enterWorld(B.world,B,X,ht,ki)):Mc()}document.getElementById("btnEnterCampus").onclick=yc;document.getElementById("btnReplayIntro").onclick=()=>{Ie.chime(),document.getElementById("screenTitle").classList.add("hidden"),Mc()};document.getElementById("btnResetSave").onclick=()=>{confirm("Reset all saved 5 Pillars progress?")&&(localStorage.removeItem(da),location.reload())};function Mc(){B.phase="intro",xn=0,document.getElementById("screenIntro").classList.remove("hidden"),Sc()}function Sc(){const i=Wo[xn];document.getElementById("introSceneTag").textContent=`STORY SCENE ${xn+1} OF 5`,document.getElementById("introTitle").textContent=i.title,document.getElementById("introCaption").textContent=i.caption,document.getElementById("btnIntroNext").textContent=xn===4?"Customize Hero & Role →":"Continue →",document.getElementById("introDots").innerHTML=Wo.map((e,t)=>`<span class="scene-dot ${t===xn?"active":t<xn?"done":""}"></span>`).join(""),Ge.scene.background.setHex(i.mood==="tense"?3359061:5089498),Ge.scene.fog=new Vi(i.mood==="tense"?4674921:8308963,i.mood==="tense"?.015:.0055),gc.setConduitsVisible(i.mood==="conduits"),Ie.chime()}function bc(){B.introDone=!0,Ge.scene.background.setHex(5089498),Ge.scene.fog=new Vi(8308963,.0055),gc.setConduitsVisible(!1),document.getElementById("screenIntro").classList.add("hidden"),p0()}document.getElementById("btnSkipIntro").onclick=bc;document.getElementById("btnIntroNext").onclick=()=>{xn<4?(xn++,Sc()):bc()};function p0(){B.phase="role",document.getElementById("screenRole").classList.remove("hidden"),document.getElementById("inputPlayerName").value=B.playerName,$i.visible=!0,Xo()}function Xo(){document.getElementById("styleRow").innerHTML=lr.map(i=>`<button class="pick-card ${B.avatarStyle===i.id?"active":""}" data-st="${i.id}" style="text-align:center;"><div style="font-weight:700;font-size:12px;">${i.name}</div></button>`).join(""),document.querySelectorAll("#styleRow .pick-card").forEach(i=>{i.onclick=()=>{Ie.click(),B.avatarStyle=i.dataset.st,Ym(mr,$i,B.avatarStyle),Xo()}}),document.getElementById("roleGrid").innerHTML=cr.map(i=>`<button class="pick-card ${!B.isCustomRole&&B.roleKey===i.id?"active":""}" data-rk="${i.id}"><div style="font-weight:700;font-size:12.5px;">${i.title}</div><div style="font-size:10.5px;color:${i.color};font-weight:600;">${i.tag}</div></button>`).join(""),document.querySelectorAll("#roleGrid .pick-card").forEach(i=>{i.onclick=()=>{Ie.click(),B.roleKey=i.dataset.rk,B.isCustomRole=!1,document.getElementById("inputCustomRole").value="",Xo()}}),Ec()}function Ec(){const i=document.getElementById("inputCustomRole").value.trim(),e=cc(i,B.roleKey),t=cr.find(n=>n.id===e)||cr[0];document.getElementById("rolePreviewNote").textContent=i?`Custom "${i}" → ${t.title} track`:`Track: ${t.title}`}document.getElementById("inputCustomRole").addEventListener("input",Ec);function wc(){Ie.fanfare();const i=document.getElementById("inputCustomRole").value.trim(),e=cc(i,B.roleKey),t=cr.find(n=>n.id===e)||cr[0];B.playerName=document.getElementById("inputPlayerName").value.trim()||"Alex Mercer",B.roleKey=e,B.isCustomRole=!!i,B.roleDisplay=i||t.title,B.achievements.includes("transformation_explorer")||B.achievements.push("transformation_explorer"),yn(),document.getElementById("screenRole").classList.add("hidden"),$i.visible=!1,B.phase="descent",wi=0,document.getElementById("descentHud").classList.remove("hidden")}document.getElementById("btnConfirmRole").onclick=wc;function Ac(){B.phase==="descent"&&(B.phase="play",Ie.setBiome("hub"),document.getElementById("descentHud").classList.add("hidden"),document.getElementById("hud").classList.remove("hidden"),an(),gr.say(`Welcome ${B.playerName}! Follow the 1 → 5 Promenade ahead!`))}document.getElementById("btnSkipDescent").onclick=Ac;const rn=new Set,ei={up:!1,down:!1,left:!1,right:!1};let Di=0,Ai=.44,jn=14.5,$o=null;function Tc(){X.jumpBufT=.14}document.getElementById("btnTouchJump").onclick=Tc;function Rc(){$o&&(Ie.click(),$o.action())}document.getElementById("hudActionBtn").onclick=Rc;document.getElementById("hudPulseBtn").onclick=()=>{ze.active.onPulse&&ze.active.onPulse()};let os=!1,ha=0,qo=0,Yo=0;Ge.domElement.addEventListener("pointerdown",i=>{os=!0,ha=0,qo=i.clientX,Yo=i.clientY});window.addEventListener("pointermove",i=>{if(!os||B.phase!=="play")return;const e=i.clientX-qo,t=i.clientY-Yo;ha+=Math.hypot(e,t),Di-=e*.0065,Ai=Math.max(.18,Math.min(1.05,Ai+t*.0045)),qo=i.clientX,Yo=i.clientY});window.addEventListener("pointerup",i=>{if(os&&(os=!1,ha<7&&B.phase==="play"&&!ps()&&!B.transitioning&&Ge.useWebGL)){const e=Ge.domElement.getBoundingClientRect(),t=new Le((i.clientX-e.left)/e.width*2-1,-((i.clientY-e.top)/e.height)*2+1),n=new Gm;n.setFromCamera(t,Ge.camera);const r=new Pn(new F(0,1,0),-X.y),s=new F;if(n.ray.intersectPlane(r,s)){let a=null,o=3.2;for(const l of ze.active.interactables){if(l.visibleFn&&!l.visibleFn())continue;const d=Math.hypot(l.x-s.x,l.z-s.z);d<o&&(o=d,a=l)}X.target={x:s.x,z:s.z,auto:a},ri.position.set(s.x,X.y+.12,s.z),ri.visible=!0}}});Ge.domElement.addEventListener("wheel",i=>{B.phase==="play"&&(jn=Math.max(6.5,Math.min(28,jn+i.deltaY*.012)))},{passive:!0});window.addEventListener("keydown",i=>{var n;const e=(n=document.activeElement)==null?void 0:n.tagName;if(e==="INPUT"||e==="TEXTAREA"){i.key==="Enter"&&B.phase==="role"&&wc();return}const t=i.key.toLowerCase();if(rn.add(t),B.phase==="title"&&(t==="enter"||t===" ")){i.preventDefault(),yc();return}if(t==="escape"){fs(),On();return}B.phase==="play"&&!ps()&&!B.transitioning&&(t===" "&&(i.preventDefault(),Tc()),t==="e"&&(i.preventDefault(),Rc()),t==="f"&&ze.active.onPulse&&(i.preventDefault(),ze.active.onPulse()),(t==="1"||t==="2")&&ze.active.onRouteKey&&ze.active.onRouteKey(t))});window.addEventListener("keyup",i=>rn.delete(i.key.toLowerCase()));document.querySelectorAll(".dpad-btn[data-dir]").forEach(i=>{const e=i.dataset.dir;i.addEventListener("pointerdown",t=>{t.preventDefault(),ei[e]=!0}),i.addEventListener("pointerup",()=>ei[e]=!1),i.addEventListener("pointerleave",()=>ei[e]=!1)});window.addEventListener("resize",Ge.resize);function m0(i){if(B.phase!=="play"||ps()||B.transitioning)return;let e=0,t=0;(rn.has("w")||rn.has("arrowup")||ei.up)&&(t-=1),(rn.has("s")||rn.has("arrowdown")||ei.down)&&(t+=1),(rn.has("a")||rn.has("arrowleft")||ei.left)&&(e-=1),(rn.has("d")||rn.has("arrowright")||ei.right)&&(e+=1);const n=Date.now()<B.toolkit.thrustersUntil,r=n?14.8:10.6,s=X.grounded?1:.9;let a=0,o=0;if(e!==0||t!==0){X.target=null,ri.visible=!1;const x=Math.hypot(e,t),y=e/x,f=t/x,h=Math.cos(Di),b=Math.sin(Di);a=(y*h+f*b)*r,o=(-y*b+f*h)*r}else if(X.target&&X.grounded){const x=X.target.x-X.x,y=X.target.z-X.z,f=Math.hypot(x,y);if(f<.75){const h=X.target.auto;X.target=null,ri.visible=!1,h&&Math.hypot(h.x-X.x,h.z-X.z)<=h.radius+1.2&&h.action()}else a=x/f*r,o=y/f*r}X.grounded?(X.vx=a,X.vz=o):(e!==0||t!==0)&&(X.vx+=(a-X.vx)*Math.min(1,i*8*s),X.vz+=(o-X.vz)*Math.min(1,i*8*s));let l=!1;if(Math.abs(X.vx)>.05||Math.abs(X.vz)>.05){const x=X.x+X.vx*i,y=X.z+X.vz*i;if(ze.isValidPos(x,y,X.y,X.grounded,B).ok)X.x=x,X.z=y,l=!0;else{const h=ze.isValidPos(x,X.z,X.y,X.grounded,B),b=ze.isValidPos(X.x,y,X.y,X.grounded,B);h.ok?(X.x=x,l=!0):b.ok&&(X.z=y,l=!0)}X.rotY=Math.atan2(X.vx,X.vz)}X.walkPhase=l&&X.grounded?X.walkPhase+i*11:0,X.grounded?X.coyoteT=.14:X.coyoteT=Math.max(0,X.coyoteT-i),X.jumpBufT>0&&(X.jumpBufT=Math.max(0,X.jumpBufT-i)),X.jumpBufT>0&&X.coyoteT>0&&(X.vy=n?13.8:12.5,X.grounded=!1,X.coyoteT=0,X.jumpBufT=0,Ie.jump()),X.vy+=-28*i,X.y+=X.vy*i;const d=ze.sampleGroundY(ze.active,X.x,X.z),u=ze.activeId!=="p3";if(d!==null&&X.vy<=0&&(X.y<=d+.6&&X.y>=d-2.4||u&&X.y<d)?(!X.grounded&&X.vy<-5&&(Sn.spawnBurst(ze.active.group,X.x,d+.1,X.z,14870768,6),Ie.land()),X.y=d,X.vy=0,X.grounded=!0):(d===null||X.y>d+.15)&&(X.grounded=!1),u&&X.y<-5){const x=ze.active.spawn;X.x=x.x,X.y=x.y,X.z=x.z,X.vx=0,X.vy=0,X.vz=0,X.grounded=!0}let c=null,p=1/0;for(const x of ze.active.interactables){if(x.visibleFn&&!x.visibleFn())continue;const y=Math.hypot(x.x-X.x,x.z-X.z);y<=x.radius&&y<p&&(p=y,c=x)}$o=c;const g=document.getElementById("hudActionBtn");c?(g.textContent=`[E] ${typeof c.label=="function"?c.label():c.label} →`,g.classList.remove("hidden")):g.classList.add("hidden")}function g0(){const i=document.getElementById("radarCanvas");if(!i)return;const e=i.getContext("2d"),t=i.width,n=i.height,r=t/2;e.clearRect(0,0,t,n),e.fillStyle="rgba(8, 15, 36, 0.92)",e.fillRect(0,0,t,n),e.strokeStyle="rgba(56,189,248,0.22)",e.lineWidth=1,e.beginPath(),e.moveTo(r,0),e.lineTo(r,n),e.moveTo(0,r),e.lineTo(t,r),e.stroke();const s=ze.activeId==="hub"?1:1.5;ze.active.interactables.forEach(a=>{a.visibleFn&&!a.visibleFn()||(e.fillStyle=a.id.includes("portal")?"#f59e0b":"#38bdf8",e.beginPath(),e.arc(r+(a.x-X.x)*s,r+(a.z-X.z)*s,3.2,0,Math.PI*2),e.fill())}),e.fillStyle="#ffffff",e.beginPath(),e.arc(r,r,4,0,Math.PI*2),e.fill()}let wl=performance.now();function Cc(i){requestAnimationFrame(Cc);const e=Math.min(.05,(i-wl)/1e3);wl=i;const t=i/1e3;m0(e),Sn.update(e,t),ze.active.update&&ze.active.update(e,t);const n=X.x+Math.cos(X.rotY)*1.55,r=X.z-Math.sin(X.rotY)*1.55;if(ht.x+=(n-ht.x)*Math.min(1,e*4.8),ht.z+=(r-ht.z)*Math.min(1,e*4.8),ht.y=X.y+1.55+Math.sin(t*3)*.16,sr.position.set(ht.x,ht.y,ht.z),sr.rotation.y+=e*1.4,sr.userData.eyes.forEach(a=>a.scale.y=Math.sin(t*2.5)>.96?.1:1),Ii.visible=!!B.toolkit.holoAura,Ii.visible&&(Ii.rotation.z+=e*2.2),Date.now()<B.toolkit.guideUntil&&B.phase==="play"){const a=ze.active.interactables.find(o=>(!o.visibleFn||o.visibleFn())&&!o.id.includes("hub_hub"));bl.forEach((o,l)=>{if(!a){o.visible=!1;return}o.visible=!0;const d=(l+1)/7+t*.35%(1/7);o.position.set(X.x+(a.x-X.x)*d,X.y+.9+Math.sin(t*4+l)*.2,X.z+(a.z-X.z)*d)})}else bl.forEach(a=>a.visible=!1);if(jm(mr,X,e,t),Ge.useWebGL){X.boostFovT>0&&(X.boostFovT-=e);const a=Date.now()<B.toolkit.thrustersUntil||X.boostFovT>0?58:52;if(Math.abs(Ge.camera.fov-a)>.1&&(Ge.camera.fov+=(a-Ge.camera.fov)*.12,Ge.camera.updateProjectionMatrix()),B.phase==="title"){const o=t*.16;Ge.camera.position.set(Math.cos(o)*42,18,Math.sin(o)*42),Ge.camera.lookAt(0,3,-12)}else if(B.phase==="intro"){const o=Wo[xn].cam;Ge.camera.position.lerp(new F(o[0],o[1],o[2]),.055),Ge.camera.lookAt(o[3],o[4],o[5])}else if(B.phase==="role")Ge.camera.position.lerp(new F(-3.6,2.7,18),.08),Ge.camera.lookAt(-1.1,1.35,12);else if(B.phase==="descent"){wi=Math.min(1,wi+e*.56);const o=1-Math.pow(1-wi,3);Ge.camera.position.set(X.x*o,48+(X.y+6.5-48)*o,64+(X.z+jn-64)*o),Ge.camera.lookAt(X.x,X.y+1.4,X.z),wi>=1&&Ac()}else{const o=X.x+Math.sin(Di)*Math.cos(Ai)*jn,l=X.y+Math.sin(Ai)*jn+1.6,d=X.z+Math.cos(Di)*Math.cos(Ai)*jn;Ge.camera.position.lerp(new F(o,l,d),.16),Ge.camera.lookAt(X.x,X.y+1.4,X.z)}Ge.renderer.render(Ge.scene,Ge.camera)}else $m(Ge.swCanvas,ze.active,X,Di,Ai,jn,t);B.phase==="play"&&(g0(),gr.update(ht,Ge.camera,Ge.useWebGL))}requestAnimationFrame(Cc);
