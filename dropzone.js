(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var of=0,vh=1,af=2;var Bo=1,lf=2,wi=3,Oi=0,wn=1,un=2,Vi=0,Ls=1,Hi=2,_h=3,Mh=4,cf=5,is=100,hf=101,uf=102,ff=103,df=104,pf=200,mf=201,gf=202,xf=203,Ha=204,Wa=205,yf=206,vf=207,_f=208,Mf=209,bf=210,Sf=211,wf=212,Tf=213,Ef=214,xl=0,yl=1,vl=2,Ds=3,_l=4,Ml=5,bl=6,Sl=7,ko=0,Af=1,Cf=2,Wi=0,Rf=1,If=2,Pf=3,wl=4,Lf=5,Df=6,Uf=7;var bh=300,Ws=301,Xs=302,Or=303,Tl=304,Vo=306,Cr=1e3,ts=1001,Xa=1002,kn=1003,Nf=1004;var Ho=1005;var hi=1006,El=1007;var as=1008;var Ti=1009,Sh=1010,wh=1011,Br=1012,Al=1013,ls=1014,ui=1015,kr=1016,Cl=1017,Rl=1018,Gs=1020,Th=35902,Eh=1021,Ah=1022,ti=1023,Ch=1024,Rh=1025,Ps=1026,Us=1027,Il=1028,Pl=1029,Ih=1030,Ll=1031;var Dl=1033,Wo=33776,Xo=33777,Go=33778,qo=33779,Ul=35840,Nl=35841,Fl=35842,zl=35843,Ol=36196,Bl=37492,kl=37496,Vl=37808,Hl=37809,Wl=37810,Xl=37811,Gl=37812,ql=37813,Yl=37814,Zl=37815,Jl=37816,Kl=37817,$l=37818,jl=37819,Ql=37820,ec=37821,Yo=36492,tc=36494,nc=36495,Ph=36283,ic=36284,sc=36285,rc=36286;var yo=2300,Ga=2301,Va=2302,uh=2400,fh=2401,dh=2402;var Ff=3200,zf=3201;var Zo=0,Of=1,Xi="",nn="srgb",Ns="srgb-linear",vo="linear",Lt="srgb";var Is=7680;var ph=519,Bf=512,kf=513,Vf=514,Lh=515,Hf=516,Wf=517,Xf=518,Gf=519,qa=35044,Dh=35048;var Uh="300 es",_i=2e3,_o=2001,Bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Bc=Math.PI/180,Ya=180/Math.PI;function ns(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]).toLowerCase()}function _t(n,e,t){return Math.max(e,Math.min(t,n))}function pp(n,e){return(n%e+e)%e}function kc(n,e,t){return(1-t)*n+t*e}function vi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ut(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var lt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ht=class n{constructor(e,t,i,s,r,o,a,c,u){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,u)}set(e,t,i,s,r,o,a,c,u){let f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=c,f[6]=i,f[7]=o,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],u=i[1],f=i[4],h=i[7],d=i[2],g=i[5],x=i[8],_=s[0],y=s[3],p=s[6],A=s[1],b=s[4],w=s[7],R=s[2],z=s[5],I=s[8];return r[0]=o*_+a*A+c*R,r[3]=o*y+a*b+c*z,r[6]=o*p+a*w+c*I,r[1]=u*_+f*A+h*R,r[4]=u*y+f*b+h*z,r[7]=u*p+f*w+h*I,r[2]=d*_+g*A+x*R,r[5]=d*y+g*b+x*z,r[8]=d*p+g*w+x*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],u=e[7],f=e[8];return t*o*f-t*a*u-i*r*f+i*a*c+s*r*u-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],u=e[7],f=e[8],h=f*o-a*u,d=a*c-f*r,g=u*r-o*c,x=t*h+i*d+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=h*_,e[1]=(s*u-f*i)*_,e[2]=(a*i-s*o)*_,e[3]=d*_,e[4]=(f*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=g*_,e[7]=(i*c-u*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),u=Math.sin(r);return this.set(i*c,i*u,-i*(c*o+u*a)+o+e,-s*u,s*c,-s*(-u*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Vc.makeScale(e,t)),this}rotate(e){return this.premultiply(Vc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vc=new ht;function Nh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Mo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qf(){let n=Mo("canvas");return n.style.display="block",n}var Ru={};function qs(n){n in Ru||(Ru[n]=!0,console.warn(n))}function Yf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Zf(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Jf(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Iu=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pu=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mp(){let n={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Lt&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Lt&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xi?vo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ns]:{primaries:e,whitePoint:i,transfer:vo,toXYZ:Iu,fromXYZ:Pu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:i,transfer:Lt,toXYZ:Iu,fromXYZ:Pu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),n}var Tt=mp();function zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ar(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var hr,Za=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{hr===void 0&&(hr=Mo("canvas")),hr.width=e.width,hr.height=e.height;let i=hr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=hr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Mo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(zi(t[i]/255)*255):t[i]=zi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gp=0,bo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=ns(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Hc(s[o].image)):r.push(Hc(s[o]))}else r=Hc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Hc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Za.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xp=0,Un=class n extends Bi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ts,s=ts,r=hi,o=as,a=ti,c=Ti,u=n.DEFAULT_ANISOTROPY,f=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=ns(),this.name="",this.source=new bo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=c,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cr:e.x=e.x-Math.floor(e.x);break;case ts:e.x=e.x<0?0:1;break;case Xa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cr:e.y=e.y-Math.floor(e.y);break;case ts:e.y=e.y<0?0:1;break;case Xa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=bh;Un.DEFAULT_ANISOTROPY=1;var Pt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,u=c[0],f=c[4],h=c[8],d=c[1],g=c[5],x=c[9],_=c[2],y=c[6],p=c[10];if(Math.abs(f-d)<.01&&Math.abs(h-_)<.01&&Math.abs(x-y)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+_)<.1&&Math.abs(x+y)<.1&&Math.abs(u+g+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(u+1)/2,w=(g+1)/2,R=(p+1)/2,z=(f+d)/4,I=(h+_)/4,U=(x+y)/4;return b>w&&b>R?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=z/i,r=I/i):w>R?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=z/s,r=U/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=I/r,s=U/r),this.set(i,s,r,t),this}let A=Math.sqrt((y-x)*(y-x)+(h-_)*(h-_)+(d-f)*(d-f));return Math.abs(A)<.001&&(A=1),this.x=(y-x)/A,this.y=(h-_)/A,this.z=(d-f)/A,this.w=Math.acos((u+g+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends Bi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Un(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new bo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mi=class extends Ja{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},So=class extends Un{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends Un{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],u=i[s+1],f=i[s+2],h=i[s+3],d=r[o+0],g=r[o+1],x=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=u,e[t+2]=f,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=g,e[t+2]=x,e[t+3]=_;return}if(h!==_||c!==d||u!==g||f!==x){let y=1-a,p=c*d+u*g+f*x+h*_,A=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let R=Math.sqrt(b),z=Math.atan2(R,p*A);y=Math.sin(y*z)/R,a=Math.sin(a*z)/R}let w=a*A;if(c=c*y+d*w,u=u*y+g*w,f=f*y+x*w,h=h*y+_*w,y===1-a){let R=1/Math.sqrt(c*c+u*u+f*f+h*h);c*=R,u*=R,f*=R,h*=R}}e[t]=c,e[t+1]=u,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],u=i[s+2],f=i[s+3],h=r[o],d=r[o+1],g=r[o+2],x=r[o+3];return e[t]=a*x+f*h+c*g-u*d,e[t+1]=c*x+f*d+u*h-a*g,e[t+2]=u*x+f*g+a*d-c*h,e[t+3]=f*x-a*h-c*d-u*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,u=a(i/2),f=a(s/2),h=a(r/2),d=c(i/2),g=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=d*f*h+u*g*x,this._y=u*g*h-d*f*x,this._z=u*f*x+d*g*h,this._w=u*f*h-d*g*x;break;case"YXZ":this._x=d*f*h+u*g*x,this._y=u*g*h-d*f*x,this._z=u*f*x-d*g*h,this._w=u*f*h+d*g*x;break;case"ZXY":this._x=d*f*h-u*g*x,this._y=u*g*h+d*f*x,this._z=u*f*x+d*g*h,this._w=u*f*h-d*g*x;break;case"ZYX":this._x=d*f*h-u*g*x,this._y=u*g*h+d*f*x,this._z=u*f*x-d*g*h,this._w=u*f*h+d*g*x;break;case"YZX":this._x=d*f*h+u*g*x,this._y=u*g*h+d*f*x,this._z=u*f*x-d*g*h,this._w=u*f*h-d*g*x;break;case"XZY":this._x=d*f*h-u*g*x,this._y=u*g*h-d*f*x,this._z=u*f*x+d*g*h,this._w=u*f*h+d*g*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],u=t[2],f=t[6],h=t[10],d=i+a+h;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(f-c)*g,this._y=(r-u)*g,this._z=(o-s)*g}else if(i>a&&i>h){let g=2*Math.sqrt(1+i-a-h);this._w=(f-c)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+u)/g}else if(a>h){let g=2*Math.sqrt(1+a-i-h);this._w=(r-u)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(c+f)/g}else{let g=2*Math.sqrt(1+h-i-a);this._w=(o-s)/g,this._x=(r+u)/g,this._y=(c+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,u=t._z,f=t._w;return this._x=i*f+o*a+s*u-r*c,this._y=s*f+o*c+r*a-i*u,this._z=r*f+o*u+i*c-s*a,this._w=o*f-i*a-s*c-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let g=1-t;return this._w=g*o+t*this._w,this._x=g*i+t*this._x,this._y=g*s+t*this._y,this._z=g*r+t*this._z,this.normalize(),this}let u=Math.sqrt(c),f=Math.atan2(u,a),h=Math.sin((1-t)*f)/u,d=Math.sin(t*f)/u;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,u=2*(o*s-a*i),f=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*u+o*h-a*f,this.y=i+c*f+a*u-r*h,this.z=s+c*h+r*f-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Wc.copy(this).projectOnVector(e),this.sub(Wc)}reflect(e){return this.sub(Wc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wc=new j,Lu=new hn,bi=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ma.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ma.copy(i.boundingBox)),ma.applyMatrix4(e.matrixWorld),this.union(ma)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oo),ga.subVectors(this.max,oo),ur.subVectors(e.a,oo),fr.subVectors(e.b,oo),dr.subVectors(e.c,oo),Ji.subVectors(fr,ur),Ki.subVectors(dr,fr),Es.subVectors(ur,dr);let t=[0,-Ji.z,Ji.y,0,-Ki.z,Ki.y,0,-Es.z,Es.y,Ji.z,0,-Ji.x,Ki.z,0,-Ki.x,Es.z,0,-Es.x,-Ji.y,Ji.x,0,-Ki.y,Ki.x,0,-Es.y,Es.x,0];return!Xc(t,ur,fr,dr,ga)||(t=[1,0,0,0,1,0,0,0,1],!Xc(t,ur,fr,dr,ga))?!1:(xa.crossVectors(Ji,Ki),t=[xa.x,xa.y,xa.z],Xc(t,ur,fr,dr,ga))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Pi=[new j,new j,new j,new j,new j,new j,new j,new j],ai=new j,ma=new bi,ur=new j,fr=new j,dr=new j,Ji=new j,Ki=new j,Es=new j,oo=new j,ga=new j,xa=new j,As=new j;function Xc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){As.fromArray(n,r);let a=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),c=e.dot(As),u=t.dot(As),f=i.dot(As);if(Math.max(-Math.max(c,u,f),Math.min(c,u,f))>a)return!1}return!0}var yp=new bi,ao=new j,Gc=new j,Si=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):yp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ao,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(Gc)),this.expandByPoint(ao.copy(e.center).sub(Gc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Li=new j,qc=new j,ya=new j,$i=new j,Yc=new j,va=new j,Zc=new j,Rr=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){qc.copy(e).add(t).multiplyScalar(.5),ya.copy(t).sub(e).normalize(),$i.copy(this.origin).sub(qc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ya),a=$i.dot(this.direction),c=-$i.dot(ya),u=$i.lengthSq(),f=Math.abs(1-o*o),h,d,g,x;if(f>0)if(h=o*c-a,d=o*a-c,x=r*f,h>=0)if(d>=-x)if(d<=x){let _=1/f;h*=_,d*=_,g=h*(h+o*d+2*a)+d*(o*h+d+2*c)+u}else d=r,h=Math.max(0,-(o*d+a)),g=-h*h+d*(d+2*c)+u;else d=-r,h=Math.max(0,-(o*d+a)),g=-h*h+d*(d+2*c)+u;else d<=-x?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),g=-h*h+d*(d+2*c)+u):d<=x?(h=0,d=Math.min(Math.max(-r,-c),r),g=d*(d+2*c)+u):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),g=-h*h+d*(d+2*c)+u);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),g=-h*h+d*(d+2*c)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(qc).addScaledVector(ya,d),g}intersectSphere(e,t){Li.subVectors(e.center,this.origin);let i=Li.dot(this.direction),s=Li.dot(Li)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,u=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),f>=0?(r=(e.min.y-d.y)*f,o=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,o=(e.min.y-d.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,i,s,r){Yc.subVectors(t,e),va.subVectors(i,e),Zc.crossVectors(Yc,va);let o=this.direction.dot(Zc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$i.subVectors(this.origin,e);let c=a*this.direction.dot(va.crossVectors($i,va));if(c<0)return null;let u=a*this.direction.dot(Yc.cross($i));if(u<0||c+u>o)return null;let f=-a*$i.dot(Zc);return f<0?null:this.at(f/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rt=class n{constructor(e,t,i,s,r,o,a,c,u,f,h,d,g,x,_,y){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,u,f,h,d,g,x,_,y)}set(e,t,i,s,r,o,a,c,u,f,h,d,g,x,_,y){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=u,p[6]=f,p[10]=h,p[14]=d,p[3]=g,p[7]=x,p[11]=_,p[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/pr.setFromMatrixColumn(e,0).length(),r=1/pr.setFromMatrixColumn(e,1).length(),o=1/pr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),u=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*f,g=o*h,x=a*f,_=a*h;t[0]=c*f,t[4]=-c*h,t[8]=u,t[1]=g+x*u,t[5]=d-_*u,t[9]=-a*c,t[2]=_-d*u,t[6]=x+g*u,t[10]=o*c}else if(e.order==="YXZ"){let d=c*f,g=c*h,x=u*f,_=u*h;t[0]=d+_*a,t[4]=x*a-g,t[8]=o*u,t[1]=o*h,t[5]=o*f,t[9]=-a,t[2]=g*a-x,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*f,g=c*h,x=u*f,_=u*h;t[0]=d-_*a,t[4]=-o*h,t[8]=x+g*a,t[1]=g+x*a,t[5]=o*f,t[9]=_-d*a,t[2]=-o*u,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*f,g=o*h,x=a*f,_=a*h;t[0]=c*f,t[4]=x*u-g,t[8]=d*u+_,t[1]=c*h,t[5]=_*u+d,t[9]=g*u-x,t[2]=-u,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,g=o*u,x=a*c,_=a*u;t[0]=c*f,t[4]=_-d*h,t[8]=x*h+g,t[1]=h,t[5]=o*f,t[9]=-a*f,t[2]=-u*f,t[6]=g*h+x,t[10]=d-_*h}else if(e.order==="XZY"){let d=o*c,g=o*u,x=a*c,_=a*u;t[0]=c*f,t[4]=-h,t[8]=u*f,t[1]=d*h+_,t[5]=o*f,t[9]=g*h-x,t[2]=x*h-g,t[6]=a*f,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vp,e,_p)}lookAt(e,t,i){let s=this.elements;return Gn.subVectors(e,t),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),ji.crossVectors(i,Gn),ji.lengthSq()===0&&(Math.abs(i.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),ji.crossVectors(i,Gn)),ji.normalize(),_a.crossVectors(Gn,ji),s[0]=ji.x,s[4]=_a.x,s[8]=Gn.x,s[1]=ji.y,s[5]=_a.y,s[9]=Gn.y,s[2]=ji.z,s[6]=_a.z,s[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],u=i[12],f=i[1],h=i[5],d=i[9],g=i[13],x=i[2],_=i[6],y=i[10],p=i[14],A=i[3],b=i[7],w=i[11],R=i[15],z=s[0],I=s[4],U=s[8],M=s[12],l=s[1],S=s[5],O=s[9],C=s[13],k=s[2],J=s[6],T=s[10],H=s[14],Z=s[3],de=s[7],pe=s[11],ve=s[15];return r[0]=o*z+a*l+c*k+u*Z,r[4]=o*I+a*S+c*J+u*de,r[8]=o*U+a*O+c*T+u*pe,r[12]=o*M+a*C+c*H+u*ve,r[1]=f*z+h*l+d*k+g*Z,r[5]=f*I+h*S+d*J+g*de,r[9]=f*U+h*O+d*T+g*pe,r[13]=f*M+h*C+d*H+g*ve,r[2]=x*z+_*l+y*k+p*Z,r[6]=x*I+_*S+y*J+p*de,r[10]=x*U+_*O+y*T+p*pe,r[14]=x*M+_*C+y*H+p*ve,r[3]=A*z+b*l+w*k+R*Z,r[7]=A*I+b*S+w*J+R*de,r[11]=A*U+b*O+w*T+R*pe,r[15]=A*M+b*C+w*H+R*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],u=e[13],f=e[2],h=e[6],d=e[10],g=e[14],x=e[3],_=e[7],y=e[11],p=e[15];return x*(+r*c*h-s*u*h-r*a*d+i*u*d+s*a*g-i*c*g)+_*(+t*c*g-t*u*d+r*o*d-s*o*g+s*u*f-r*c*f)+y*(+t*u*h-t*a*g-r*o*h+i*o*g+r*a*f-i*u*f)+p*(-s*a*f-t*c*h+t*a*d+s*o*h-i*o*d+i*c*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],u=e[7],f=e[8],h=e[9],d=e[10],g=e[11],x=e[12],_=e[13],y=e[14],p=e[15],A=h*y*u-_*d*u+_*c*g-a*y*g-h*c*p+a*d*p,b=x*d*u-f*y*u-x*c*g+o*y*g+f*c*p-o*d*p,w=f*_*u-x*h*u+x*a*g-o*_*g-f*a*p+o*h*p,R=x*h*c-f*_*c-x*a*d+o*_*d+f*a*y-o*h*y,z=t*A+i*b+s*w+r*R;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/z;return e[0]=A*I,e[1]=(_*d*r-h*y*r-_*s*g+i*y*g+h*s*p-i*d*p)*I,e[2]=(a*y*r-_*c*r+_*s*u-i*y*u-a*s*p+i*c*p)*I,e[3]=(h*c*r-a*d*r-h*s*u+i*d*u+a*s*g-i*c*g)*I,e[4]=b*I,e[5]=(f*y*r-x*d*r+x*s*g-t*y*g-f*s*p+t*d*p)*I,e[6]=(x*c*r-o*y*r-x*s*u+t*y*u+o*s*p-t*c*p)*I,e[7]=(o*d*r-f*c*r+f*s*u-t*d*u-o*s*g+t*c*g)*I,e[8]=w*I,e[9]=(x*h*r-f*_*r-x*i*g+t*_*g+f*i*p-t*h*p)*I,e[10]=(o*_*r-x*a*r+x*i*u-t*_*u-o*i*p+t*a*p)*I,e[11]=(f*a*r-o*h*r-f*i*u+t*h*u+o*i*g-t*a*g)*I,e[12]=R*I,e[13]=(f*_*s-x*h*s+x*i*d-t*_*d-f*i*y+t*h*y)*I,e[14]=(x*a*s-o*_*s-x*i*c+t*_*c+o*i*y-t*a*y)*I,e[15]=(o*h*s-f*a*s+f*i*c-t*h*c-o*i*d+t*a*d)*I,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,u=r*o,f=r*a;return this.set(u*o+i,u*a-s*c,u*c+s*a,0,u*a+s*c,f*a+i,f*c-s*o,0,u*c-s*a,f*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,u=r+r,f=o+o,h=a+a,d=r*u,g=r*f,x=r*h,_=o*f,y=o*h,p=a*h,A=c*u,b=c*f,w=c*h,R=i.x,z=i.y,I=i.z;return s[0]=(1-(_+p))*R,s[1]=(g+w)*R,s[2]=(x-b)*R,s[3]=0,s[4]=(g-w)*z,s[5]=(1-(d+p))*z,s[6]=(y+A)*z,s[7]=0,s[8]=(x+b)*I,s[9]=(y-A)*I,s[10]=(1-(d+_))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=pr.set(s[0],s[1],s[2]).length(),o=pr.set(s[4],s[5],s[6]).length(),a=pr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],li.copy(this);let u=1/r,f=1/o,h=1/a;return li.elements[0]*=u,li.elements[1]*=u,li.elements[2]*=u,li.elements[4]*=f,li.elements[5]*=f,li.elements[6]*=f,li.elements[8]*=h,li.elements[9]*=h,li.elements[10]*=h,t.setFromRotationMatrix(li),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=_i){let c=this.elements,u=2*r/(t-e),f=2*r/(i-s),h=(t+e)/(t-e),d=(i+s)/(i-s),g,x;if(a===_i)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===_o)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=_i){let c=this.elements,u=1/(t-e),f=1/(i-s),h=1/(o-r),d=(t+e)*u,g=(i+s)*f,x,_;if(a===_i)x=(o+r)*h,_=-2*h;else if(a===_o)x=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*u,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-g,c[2]=0,c[6]=0,c[10]=_,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},pr=new j,li=new Rt,vp=new j(0,0,0),_p=new j(1,1,1),ji=new j,_a=new j,Gn=new j,Du=new Rt,Uu=new hn,sn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],u=s[5],f=s[9],h=s[2],d=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,g),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(_t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Du.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Du,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uu.setFromEuler(this),this.setFromQuaternion(Uu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var wo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mp=0,Nu=new j,mr=new hn,Di=new Rt,Ma=new j,lo=new j,bp=new j,Sp=new hn,Fu=new j(1,0,0),zu=new j(0,1,0),Ou=new j(0,0,1),Bu={type:"added"},wp={type:"removed"},gr={type:"childadded",child:null},Jc={type:"childremoved",child:null},Qt=class n extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new j,t=new sn,i=new hn,s=new j(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Rt},normalMatrix:{value:new ht}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(Fu,e)}rotateY(e){return this.rotateOnAxis(zu,e)}rotateZ(e){return this.rotateOnAxis(Ou,e)}translateOnAxis(e,t){return Nu.copy(e).applyQuaternion(this.quaternion),this.position.add(Nu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fu,e)}translateY(e){return this.translateOnAxis(zu,e)}translateZ(e){return this.translateOnAxis(Ou,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ma.copy(e):Ma.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(lo,Ma,this.up):Di.lookAt(Ma,lo,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),mr.setFromRotationMatrix(Di),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bu),gr.child=e,this.dispatchEvent(gr),gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wp),Jc.child=e,this.dispatchEvent(Jc),Jc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bu),gr.child=e,this.dispatchEvent(gr),gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,e,bp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,Sp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let u=0,f=c.length;u<f;u++){let h=c[u];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,u=this.material.length;c<u;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),u=o(e.textures),f=o(e.images),h=o(e.shapes),d=o(e.skeletons),g=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),u.length>0&&(i.textures=u),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),g.length>0&&(i.animations=g),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let c=[];for(let u in a){let f=a[u];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Qt.DEFAULT_UP=new j(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=new j,Ui=new j,Kc=new j,Ni=new j,xr=new j,yr=new j,ku=new j,$c=new j,jc=new j,Qc=new j,eh=new Pt,th=new Pt,nh=new Pt,Fi=class n{constructor(e=new j,t=new j,i=new j){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ci.subVectors(e,t),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ci.subVectors(s,t),Ui.subVectors(i,t),Kc.subVectors(e,t);let o=ci.dot(ci),a=ci.dot(Ui),c=ci.dot(Kc),u=Ui.dot(Ui),f=Ui.dot(Kc),h=o*u-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,g=(u*c-a*f)*d,x=(o*f-a*c)*d;return r.set(1-g-x,x,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ni.x),c.addScaledVector(o,Ni.y),c.addScaledVector(a,Ni.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return eh.setScalar(0),th.setScalar(0),nh.setScalar(0),eh.fromBufferAttribute(e,t),th.fromBufferAttribute(e,i),nh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(eh,r.x),o.addScaledVector(th,r.y),o.addScaledVector(nh,r.z),o}static isFrontFacing(e,t,i,s){return ci.subVectors(i,t),Ui.subVectors(e,t),ci.cross(Ui).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),ci.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;xr.subVectors(s,i),yr.subVectors(r,i),$c.subVectors(e,i);let c=xr.dot($c),u=yr.dot($c);if(c<=0&&u<=0)return t.copy(i);jc.subVectors(e,s);let f=xr.dot(jc),h=yr.dot(jc);if(f>=0&&h<=f)return t.copy(s);let d=c*h-f*u;if(d<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(xr,o);Qc.subVectors(e,r);let g=xr.dot(Qc),x=yr.dot(Qc);if(x>=0&&g<=x)return t.copy(r);let _=g*u-c*x;if(_<=0&&u>=0&&x<=0)return a=u/(u-x),t.copy(i).addScaledVector(yr,a);let y=f*x-g*h;if(y<=0&&h-f>=0&&g-x>=0)return ku.subVectors(r,s),a=(h-f)/(h-f+(g-x)),t.copy(s).addScaledVector(ku,a);let p=1/(y+_+d);return o=_*p,a=d*p,t.copy(i).addScaledVector(xr,o).addScaledVector(yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},ba={h:0,s:0,l:0};function ih(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Tt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Tt.workingColorSpace){if(e=pp(e,1),t=_t(t,0,1),i=_t(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ih(o,r,e+1/3),this.g=ih(o,r,e),this.b=ih(o,r,e-1/3)}return Tt.toWorkingColorSpace(this,s),this}setStyle(e,t=nn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let i=Kf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return Tt.fromWorkingColorSpace(En.copy(this),e),Math.round(_t(En.r*255,0,255))*65536+Math.round(_t(En.g*255,0,255))*256+Math.round(_t(En.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.fromWorkingColorSpace(En.copy(this),t);let i=En.r,s=En.g,r=En.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,u,f=(a+o)/2;if(a===o)c=0,u=0;else{let h=o-a;switch(u=f<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=u,e.l=f,e}getRGB(e,t=Tt.workingColorSpace){return Tt.fromWorkingColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=nn){Tt.fromWorkingColorSpace(En.copy(this),e);let t=En.r,i=En.g,s=En.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(ba);let i=kc(Qi.h,ba.h,t),s=kc(Qi.s,ba.s,t),r=kc(Qi.l,ba.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Ke;Ke.NAMES=Kf;var Tp=0,Yn=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=Ls,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ha,this.blendDst=Wa,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Is,this.stencilZFail=Is,this.stencilZPass=Is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(i.blending=this.blending),this.side!==Oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ha&&(i.blendSrc=this.blendSrc),this.blendDst!==Wa&&(i.blendDst=this.blendDst),this.blendEquation!==is&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ds&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ph&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Is&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Is&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Is&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Nn=class extends Yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var tn=new j,Sa=new lt,cn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=qa,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXY(t,Sa.x,Sa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=vi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ut(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),s=Ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),s=Ut(s,this.array),r=Ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qa&&(e.usage=this.usage),e}};var To=class extends cn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Eo=class extends cn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Mt=class extends cn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ep=0,jn=new Rt,sh=new Qt,vr=new j,qn=new bi,co=new bi,vn=new j,Xt=class n extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nh(e)?Eo:To)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ht().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,i){return jn.makeTranslation(e,t,i),this.applyMatrix4(jn),this}scale(e,t,i){return jn.makeScale(e,t,i),this.applyMatrix4(jn),this}lookAt(e){return sh.lookAt(e),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Mt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let i=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];co.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(qn.min,co.min),qn.expandByPoint(vn),vn.addVectors(qn.max,co.max),qn.expandByPoint(vn)):(qn.expandByPoint(co.min),qn.expandByPoint(co.max))}qn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)vn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(vn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let u=0,f=a.count;u<f;u++)vn.fromBufferAttribute(a,u),c&&(vr.fromBufferAttribute(e,u),vn.add(vr)),s=Math.max(s,i.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<i.count;U++)a[U]=new j,c[U]=new j;let u=new j,f=new j,h=new j,d=new lt,g=new lt,x=new lt,_=new j,y=new j;function p(U,M,l){u.fromBufferAttribute(i,U),f.fromBufferAttribute(i,M),h.fromBufferAttribute(i,l),d.fromBufferAttribute(r,U),g.fromBufferAttribute(r,M),x.fromBufferAttribute(r,l),f.sub(u),h.sub(u),g.sub(d),x.sub(d);let S=1/(g.x*x.y-x.x*g.y);isFinite(S)&&(_.copy(f).multiplyScalar(x.y).addScaledVector(h,-g.y).multiplyScalar(S),y.copy(h).multiplyScalar(g.x).addScaledVector(f,-x.x).multiplyScalar(S),a[U].add(_),a[M].add(_),a[l].add(_),c[U].add(y),c[M].add(y),c[l].add(y))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let U=0,M=A.length;U<M;++U){let l=A[U],S=l.start,O=l.count;for(let C=S,k=S+O;C<k;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let b=new j,w=new j,R=new j,z=new j;function I(U){R.fromBufferAttribute(s,U),z.copy(R);let M=a[U];b.copy(M),b.sub(R.multiplyScalar(R.dot(M))).normalize(),w.crossVectors(z,M);let S=w.dot(c[U])<0?-1:1;o.setXYZW(U,b.x,b.y,b.z,S)}for(let U=0,M=A.length;U<M;++U){let l=A[U],S=l.start,O=l.count;for(let C=S,k=S+O;C<k;C+=3)I(e.getX(C+0)),I(e.getX(C+1)),I(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,g=i.count;d<g;d++)i.setXYZ(d,0,0,0);let s=new j,r=new j,o=new j,a=new j,c=new j,u=new j,f=new j,h=new j;if(e)for(let d=0,g=e.count;d<g;d+=3){let x=e.getX(d+0),_=e.getX(d+1),y=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,y),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,_),u.fromBufferAttribute(i,y),a.add(f),c.add(f),u.add(f),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(y,u.x,u.y,u.z)}else for(let d=0,g=t.count;d<g;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(a,c){let u=a.array,f=a.itemSize,h=a.normalized,d=new u.constructor(c.length*f),g=0,x=0;for(let _=0,y=c.length;_<y;_++){a.isInterleavedBufferAttribute?g=c[_]*a.data.stride+a.offset:g=c[_]*f;for(let p=0;p<f;p++)d[x++]=u[g++]}return new cn(d,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],u=e(c,i);t.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let c=[],u=r[a];for(let f=0,h=u.length;f<h;f++){let d=u[f],g=e(d,i);c.push(g)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let u=i[c];e.data.attributes[c]=u.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],f=[];for(let h=0,d=u.length;h<d;h++){let g=u[h];f.push(g.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let u in s){let f=s[u];this.setAttribute(u,f.clone(t))}let r=e.morphAttributes;for(let u in r){let f=[],h=r[u];for(let d=0,g=h.length;d<g;d++)f.push(h[d].clone(t));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let u=0,f=o.length;u<f;u++){let h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vu=new Rt,Cs=new Rr,wa=new Si,Hu=new j,Ta=new j,Ea=new j,Aa=new j,rh=new j,Ca=new j,Wu=new j,Ra=new j,jt=class extends Qt{constructor(e=new Xt,t=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ca.set(0,0,0);for(let c=0,u=r.length;c<u;c++){let f=a[c],h=r[c];f!==0&&(rh.fromBufferAttribute(h,e),o?Ca.addScaledVector(rh,f):Ca.addScaledVector(rh.sub(t),f))}t.add(Ca)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(r),Cs.copy(e.ray).recast(e.near),!(wa.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(wa,Hu)===null||Cs.origin.distanceToSquared(Hu)>(e.far-e.near)**2))&&(Vu.copy(r).invert(),Cs.copy(e.ray).applyMatrix4(Vu),!(i.boundingBox!==null&&Cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,u=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,d=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=d.length;x<_;x++){let y=d[x],p=o[y.materialIndex],A=Math.max(y.start,g.start),b=Math.min(a.count,Math.min(y.start+y.count,g.start+g.count));for(let w=A,R=b;w<R;w+=3){let z=a.getX(w),I=a.getX(w+1),U=a.getX(w+2);s=Ia(this,p,e,i,u,f,h,z,I,U),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),_=Math.min(a.count,g.start+g.count);for(let y=x,p=_;y<p;y+=3){let A=a.getX(y),b=a.getX(y+1),w=a.getX(y+2);s=Ia(this,o,e,i,u,f,h,A,b,w),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,_=d.length;x<_;x++){let y=d[x],p=o[y.materialIndex],A=Math.max(y.start,g.start),b=Math.min(c.count,Math.min(y.start+y.count,g.start+g.count));for(let w=A,R=b;w<R;w+=3){let z=w,I=w+1,U=w+2;s=Ia(this,p,e,i,u,f,h,z,I,U),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),_=Math.min(c.count,g.start+g.count);for(let y=x,p=_;y<p;y+=3){let A=y,b=y+1,w=y+2;s=Ia(this,o,e,i,u,f,h,A,b,w),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}};function Ap(n,e,t,i,s,r,o,a){let c;if(e.side===wn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Oi,a),c===null)return null;Ra.copy(a),Ra.applyMatrix4(n.matrixWorld);let u=t.ray.origin.distanceTo(Ra);return u<t.near||u>t.far?null:{distance:u,point:Ra.clone(),object:n}}function Ia(n,e,t,i,s,r,o,a,c,u){n.getVertexPosition(a,Ta),n.getVertexPosition(c,Ea),n.getVertexPosition(u,Aa);let f=Ap(n,e,t,i,Ta,Ea,Aa,Wu);if(f){let h=new j;Fi.getBarycoord(Wu,Ta,Ea,Aa,h),s&&(f.uv=Fi.getInterpolatedAttribute(s,a,c,u,h,new lt)),r&&(f.uv1=Fi.getInterpolatedAttribute(r,a,c,u,h,new lt)),o&&(f.normal=Fi.getInterpolatedAttribute(o,a,c,u,h,new j),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:c,c:u,normal:new j,materialIndex:0};Fi.getNormal(Ta,Ea,Aa,d.normal),f.face=d,f.barycoord=h}return f}var Fn=class n extends Xt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],u=[],f=[],h=[],d=0,g=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Mt(u,3)),this.setAttribute("normal",new Mt(f,3)),this.setAttribute("uv",new Mt(h,2));function x(_,y,p,A,b,w,R,z,I,U,M){let l=w/I,S=R/U,O=w/2,C=R/2,k=z/2,J=I+1,T=U+1,H=0,Z=0,de=new j;for(let pe=0;pe<T;pe++){let ve=pe*S-C;for(let Ie=0;Ie<J;Ie++){let Re=Ie*l-O;de[_]=Re*A,de[y]=ve*b,de[p]=k,u.push(de.x,de.y,de.z),de[_]=0,de[y]=0,de[p]=z>0?1:-1,f.push(de.x,de.y,de.z),h.push(Ie/I),h.push(1-pe/U),H+=1}}for(let pe=0;pe<U;pe++)for(let ve=0;ve<I;ve++){let Ie=d+ve+J*pe,Re=d+ve+J*(pe+1),se=d+(ve+1)+J*(pe+1),ue=d+(ve+1)+J*pe;c.push(Ie,Re,ue),c.push(Re,se,ue),Z+=6}a.addGroup(g,Z,M),g+=Z,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ys(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function An(n){let e={};for(let t=0;t<n.length;t++){let i=Ys(n[t]);for(let s in i)e[s]=i[s]}return e}function Cp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Fh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}var $f={clone:Ys,merge:An},Rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends Yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rp,this.fragmentShader=Ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=Cp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ao=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=_i}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},es=new j,Xu=new lt,Gu=new lt,_n=class extends Ao{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ya*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Bc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ya*2*Math.atan(Math.tan(Bc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,Xu,Gu),t.subVectors(Gu,Xu)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Bc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/u,s*=o.width/c,i*=o.height/u}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_r=-90,Mr=1,$a=class extends Qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(_r,Mr,e,t);s.layers=this.layers,this.add(s);let r=new _n(_r,Mr,e,t);r.layers=this.layers,this.add(r);let o=new _n(_r,Mr,e,t);o.layers=this.layers,this.add(o);let a=new _n(_r,Mr,e,t);a.layers=this.layers,this.add(a);let c=new _n(_r,Mr,e,t);c.layers=this.layers,this.add(c);let u=new _n(_r,Mr,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let u of t)this.remove(u);if(e===_i)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===_o)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,u,f]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,u),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,f),e.setRenderTarget(h,d,g),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Co=class extends Un{constructor(e,t,i,s,r,o,a,c,u,f){e=e!==void 0?e:[],t=t!==void 0?t:Ws,super(e,t,i,s,r,o,a,c,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ja=class extends Mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Co(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:hi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fn(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:Ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:Vi});r.uniforms.tEquirect.value=t;let o=new jt(s,r),a=t.minFilter;return t.minFilter===as&&(t.minFilter=hi),new $a(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Ro=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ke(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ir=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Io=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qa,this.updateRanges=[],this.version=0,this.uuid=ns()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ns()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ns()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Dn=new j,Pr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=vi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ut(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),s=Ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),s=Ut(s,this.array),r=Ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new cn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Fs=class extends Yn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},br,ho=new j,Sr=new j,wr=new j,Tr=new lt,uo=new lt,jf=new Rt,Pa=new j,fo=new j,La=new j,qu=new lt,oh=new lt,Yu=new lt,Lr=class extends Qt{constructor(e=new Fs){if(super(),this.isSprite=!0,this.type="Sprite",br===void 0){br=new Xt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Io(t,5);br.setIndex([0,1,2,0,2,3]),br.setAttribute("position",new Pr(i,3,0,!1)),br.setAttribute("uv",new Pr(i,2,3,!1))}this.geometry=br,this.material=e,this.center=new lt(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Sr.setFromMatrixScale(this.matrixWorld),jf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),wr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Sr.multiplyScalar(-wr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Da(Pa.set(-.5,-.5,0),wr,o,Sr,s,r),Da(fo.set(.5,-.5,0),wr,o,Sr,s,r),Da(La.set(.5,.5,0),wr,o,Sr,s,r),qu.set(0,0),oh.set(1,0),Yu.set(1,1);let a=e.ray.intersectTriangle(Pa,fo,La,!1,ho);if(a===null&&(Da(fo.set(-.5,.5,0),wr,o,Sr,s,r),oh.set(0,1),a=e.ray.intersectTriangle(Pa,La,fo,!1,ho),a===null))return;let c=e.ray.origin.distanceTo(ho);c<e.near||c>e.far||t.push({distance:c,point:ho.clone(),uv:Fi.getInterpolation(ho,Pa,fo,La,qu,oh,Yu,new lt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Da(n,e,t,i,s,r){Tr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(uo.x=r*Tr.x-s*Tr.y,uo.y=s*Tr.x+r*Tr.y):uo.copy(Tr),n.copy(e),n.x+=uo.x,n.y+=uo.y,n.applyMatrix4(jf)}var Qa=class extends Un{constructor(e=null,t=1,i=1,s,r,o,a,c,u=kn,f=kn,h,d){super(null,o,a,c,u,f,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dr=class extends cn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Er=new Rt,Zu=new Rt,Ua=[],Ju=new bi,Pp=new Rt,po=new jt,mo=new Si,zs=class extends jt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Dr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Pp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Er),Ju.copy(e.boundingBox).applyMatrix4(Er),this.boundingBox.union(Ju)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Er),mo.copy(e.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(mo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(po.geometry=this.geometry,po.material=this.material,po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mo.copy(this.boundingSphere),mo.applyMatrix4(i),e.ray.intersectsSphere(mo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Er),Zu.multiplyMatrices(i,Er),po.matrixWorld=Zu,po.raycast(e,Ua);for(let o=0,a=Ua.length;o<a;o++){let c=Ua[o];c.instanceId=r,c.object=this,t.push(c)}Ua.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qa(new Float32Array(s*this.count),s,this.count,Il,ui));let r=this.morphTexture.source.data.data,o=0;for(let u=0;u<i.length;u++)o+=i[u];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},ah=new j,Lp=new j,Dp=new ht,yi=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ah.subVectors(i,t).cross(Lp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ah),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Dp.getNormalMatrix(e),s=this.coplanarPoint(ah).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Rs=new Si,Na=new j,Ur=class{constructor(e=new yi,t=new yi,i=new yi,s=new yi,r=new yi,o=new yi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=_i){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],u=s[4],f=s[5],h=s[6],d=s[7],g=s[8],x=s[9],_=s[10],y=s[11],p=s[12],A=s[13],b=s[14],w=s[15];if(i[0].setComponents(c-r,d-u,y-g,w-p).normalize(),i[1].setComponents(c+r,d+u,y+g,w+p).normalize(),i[2].setComponents(c+o,d+f,y+x,w+A).normalize(),i[3].setComponents(c-o,d-f,y-x,w-A).normalize(),i[4].setComponents(c-a,d-h,y-_,w-b).normalize(),t===_i)i[5].setComponents(c+a,d+h,y+_,w+b).normalize();else if(t===_o)i[5].setComponents(a,h,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(e){return Rs.center.set(0,0,0),Rs.radius=.7071067811865476,Rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Na.x=s.normal.x>0?e.max.x:e.min.x,Na.y=s.normal.y>0?e.max.y:e.min.y,Na.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Nr=class extends Yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},el=new j,tl=new j,Ku=new Rt,go=new Rr,Fa=new Si,lh=new j,$u=new j,nl=class extends Qt{constructor(e=new Xt,t=new Nr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)el.fromBufferAttribute(t,s-1),tl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=el.distanceTo(tl);e.setAttribute("lineDistance",new Mt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fa.copy(i.boundingSphere),Fa.applyMatrix4(s),Fa.radius+=r,e.ray.intersectsSphere(Fa)===!1)return;Ku.copy(s).invert(),go.copy(e.ray).applyMatrix4(Ku);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,u=this.isLineSegments?2:1,f=i.index,d=i.attributes.position;if(f!==null){let g=Math.max(0,o.start),x=Math.min(f.count,o.start+o.count);for(let _=g,y=x-1;_<y;_+=u){let p=f.getX(_),A=f.getX(_+1),b=za(this,e,go,c,p,A);b&&t.push(b)}if(this.isLineLoop){let _=f.getX(x-1),y=f.getX(g),p=za(this,e,go,c,_,y);p&&t.push(p)}}else{let g=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let _=g,y=x-1;_<y;_+=u){let p=za(this,e,go,c,_,_+1);p&&t.push(p)}if(this.isLineLoop){let _=za(this,e,go,c,x-1,g);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function za(n,e,t,i,s,r){let o=n.geometry.attributes.position;if(el.fromBufferAttribute(o,s),tl.fromBufferAttribute(o,r),t.distanceSqToSegment(el,tl,lh,$u)>i)return;lh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(lh);if(!(c<e.near||c>e.far))return{distance:c,point:$u.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var ju=new j,Qu=new j,Po=class extends nl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)ju.fromBufferAttribute(t,s),Qu.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ju.distanceTo(Qu);e.setAttribute("lineDistance",new Mt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Fr=class extends Yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ef=new Rt,mh=new Rr,Oa=new Si,Ba=new j,Lo=class extends Qt{constructor(e=new Xt,t=new Fr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oa.copy(i.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=r,e.ray.intersectsSphere(Oa)===!1)return;ef.copy(s).invert(),mh.copy(e.ray).applyMatrix4(ef);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,u=i.index,h=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=d,_=g;x<_;x++){let y=u.getX(x);Ba.fromBufferAttribute(h,y),tf(Ba,y,c,s,e,t,this)}}else{let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,_=g;x<_;x++)Ba.fromBufferAttribute(h,x),tf(Ba,x,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function tf(n,e,t,i,s,r,o){let a=mh.distanceSqToPoint(n);if(a<t){let c=new j;mh.closestPointToPoint(n,c),c.applyMatrix4(i);let u=s.ray.origin.distanceTo(c);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ki=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Jn=class extends Un{constructor(e,t,i,s,r,o,a,c,u){super(e,t,i,s,r,o,a,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Do=class extends Un{constructor(e,t,i,s,r,o,a,c,u,f=Ps){if(f!==Ps&&f!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===Ps&&(i=ls),i===void 0&&f===Us&&(i=Gs),super(null,s,r,o,a,c,f,i,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:kn,this.minFilter=c!==void 0?c:kn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Kn=class n extends Xt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let u=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],d=[],g=[],x=0,_=[],y=i/2,p=0;A(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new Mt(h,3)),this.setAttribute("normal",new Mt(d,3)),this.setAttribute("uv",new Mt(g,2));function A(){let w=new j,R=new j,z=0,I=(t-e)/i;for(let U=0;U<=r;U++){let M=[],l=U/r,S=l*(t-e)+e;for(let O=0;O<=s;O++){let C=O/s,k=C*c+a,J=Math.sin(k),T=Math.cos(k);R.x=S*J,R.y=-l*i+y,R.z=S*T,h.push(R.x,R.y,R.z),w.set(J,I,T).normalize(),d.push(w.x,w.y,w.z),g.push(C,1-l),M.push(x++)}_.push(M)}for(let U=0;U<s;U++)for(let M=0;M<r;M++){let l=_[M][U],S=_[M+1][U],O=_[M+1][U+1],C=_[M][U+1];(e>0||M!==0)&&(f.push(l,S,C),z+=3),(t>0||M!==r-1)&&(f.push(S,O,C),z+=3)}u.addGroup(p,z,0),p+=z}function b(w){let R=x,z=new lt,I=new j,U=0,M=w===!0?e:t,l=w===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,y*l,0),d.push(0,l,0),g.push(.5,.5),x++;let S=x;for(let O=0;O<=s;O++){let k=O/s*c+a,J=Math.cos(k),T=Math.sin(k);I.x=M*T,I.y=y*l,I.z=M*J,h.push(I.x,I.y,I.z),d.push(0,l,0),z.x=J*.5+.5,z.y=T*.5*l+.5,g.push(z.x,z.y),x++}for(let O=0;O<s;O++){let C=R+O,k=S+O;w===!0?f.push(k,k+1,C):f.push(k+1,k,C),U+=3}u.addGroup(p,U,w===!0?1:2),p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var il=class n extends Xt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),u(i),f(),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(r.slice(),3)),this.setAttribute("uv",new Mt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){let b=new j,w=new j,R=new j;for(let z=0;z<t.length;z+=3)g(t[z+0],b),g(t[z+1],w),g(t[z+2],R),c(b,w,R,A)}function c(A,b,w,R){let z=R+1,I=[];for(let U=0;U<=z;U++){I[U]=[];let M=A.clone().lerp(w,U/z),l=b.clone().lerp(w,U/z),S=z-U;for(let O=0;O<=S;O++)O===0&&U===z?I[U][O]=M:I[U][O]=M.clone().lerp(l,O/S)}for(let U=0;U<z;U++)for(let M=0;M<2*(z-U)-1;M++){let l=Math.floor(M/2);M%2===0?(d(I[U][l+1]),d(I[U+1][l]),d(I[U][l])):(d(I[U][l+1]),d(I[U+1][l+1]),d(I[U+1][l]))}}function u(A){let b=new j;for(let w=0;w<r.length;w+=3)b.x=r[w+0],b.y=r[w+1],b.z=r[w+2],b.normalize().multiplyScalar(A),r[w+0]=b.x,r[w+1]=b.y,r[w+2]=b.z}function f(){let A=new j;for(let b=0;b<r.length;b+=3){A.x=r[b+0],A.y=r[b+1],A.z=r[b+2];let w=y(A)/2/Math.PI+.5,R=p(A)/Math.PI+.5;o.push(w,1-R)}x(),h()}function h(){for(let A=0;A<o.length;A+=6){let b=o[A+0],w=o[A+2],R=o[A+4],z=Math.max(b,w,R),I=Math.min(b,w,R);z>.9&&I<.1&&(b<.2&&(o[A+0]+=1),w<.2&&(o[A+2]+=1),R<.2&&(o[A+4]+=1))}}function d(A){r.push(A.x,A.y,A.z)}function g(A,b){let w=A*3;b.x=e[w+0],b.y=e[w+1],b.z=e[w+2]}function x(){let A=new j,b=new j,w=new j,R=new j,z=new lt,I=new lt,U=new lt;for(let M=0,l=0;M<r.length;M+=9,l+=6){A.set(r[M+0],r[M+1],r[M+2]),b.set(r[M+3],r[M+4],r[M+5]),w.set(r[M+6],r[M+7],r[M+8]),z.set(o[l+0],o[l+1]),I.set(o[l+2],o[l+3]),U.set(o[l+4],o[l+5]),R.copy(A).add(b).add(w).divideScalar(3);let S=y(R);_(z,l+0,A,S),_(I,l+2,b,S),_(U,l+4,w,S)}}function _(A,b,w,R){R<0&&A.x===1&&(o[b]=A.x-1),w.x===0&&w.z===0&&(o[b]=R/2/Math.PI+.5)}function y(A){return Math.atan2(A.z,-A.x)}function p(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Os=class n extends il{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Vn=class n extends Xt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),u=a+1,f=c+1,h=e/a,d=t/c,g=[],x=[],_=[],y=[];for(let p=0;p<f;p++){let A=p*d-o;for(let b=0;b<u;b++){let w=b*h-r;x.push(w,-A,0),_.push(0,0,1),y.push(b/a),y.push(1-p/c)}}for(let p=0;p<c;p++)for(let A=0;A<a;A++){let b=A+u*p,w=A+u*(p+1),R=A+1+u*(p+1),z=A+1+u*p;g.push(b,w,z),g.push(w,R,z)}this.setIndex(g),this.setAttribute("position",new Mt(x,3)),this.setAttribute("normal",new Mt(_,3)),this.setAttribute("uv",new Mt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Qn=class n extends Xt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),u=0,f=[],h=new j,d=new j,g=[],x=[],_=[],y=[];for(let p=0;p<=i;p++){let A=[],b=p/i,w=0;p===0&&o===0?w=.5/t:p===i&&c===Math.PI&&(w=-.5/t);for(let R=0;R<=t;R++){let z=R/t;h.x=-e*Math.cos(s+z*r)*Math.sin(o+b*a),h.y=e*Math.cos(o+b*a),h.z=e*Math.sin(s+z*r)*Math.sin(o+b*a),x.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),y.push(z+w,1-b),A.push(u++)}f.push(A)}for(let p=0;p<i;p++)for(let A=0;A<t;A++){let b=f[p][A+1],w=f[p][A],R=f[p+1][A],z=f[p+1][A+1];(p!==0||o>0)&&g.push(b,w,z),(p!==i-1||c<Math.PI)&&g.push(w,R,z)}this.setIndex(g),this.setAttribute("position",new Mt(x,3)),this.setAttribute("normal",new Mt(_,3)),this.setAttribute("uv",new Mt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Uo=class n extends Xt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],u=[],f=new j,h=new j,d=new j;for(let g=0;g<=i;g++)for(let x=0;x<=s;x++){let _=x/s*r,y=g/i*Math.PI*2;h.x=(e+t*Math.cos(y))*Math.cos(_),h.y=(e+t*Math.cos(y))*Math.sin(_),h.z=t*Math.sin(y),a.push(h.x,h.y,h.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),d.subVectors(h,f).normalize(),c.push(d.x,d.y,d.z),u.push(x/s),u.push(g/i)}for(let g=1;g<=i;g++)for(let x=1;x<=s;x++){let _=(s+1)*g+x-1,y=(s+1)*(g-1)+x-1,p=(s+1)*(g-1)+x,A=(s+1)*g+x;o.push(_,y,A),o.push(y,p,A)}this.setIndex(o),this.setAttribute("position",new Mt(a,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ss=class extends Yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Bs=class extends Yn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ke(16777215),this.specular=new Ke(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var No=class extends Yn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sl=class extends Yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rl=class extends Yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ka(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Up(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ks=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ol=class extends ks{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uh,endingEnd:uh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case fh:r=e,a=2*t-i;break;case dh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case fh:o=e,c=2*i-t;break;case dh:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let u=(i-t)*.5,f=this.valueSize;this._weightPrev=u/(t-a),this._weightNext=u/(c-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,u=c-a,f=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,g=this._weightNext,x=(i-t)/(s-t),_=x*x,y=_*x,p=-d*y+2*d*_-d*x,A=(1+d)*y+(-1.5-2*d)*_+(-.5+d)*x+1,b=(-1-g)*y+(1.5+g)*_+.5*x,w=g*y-g*_;for(let R=0;R!==a;++R)r[R]=p*o[f+R]+A*o[u+R]+b*o[c+R]+w*o[h+R];return r}},al=class extends ks{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,u=c-a,f=(i-t)/(s-t),h=1-f;for(let d=0;d!==a;++d)r[d]=o[u+d]*h+o[c+d]*f;return r}},ll=class extends ks{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ei=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ka(t,this.TimeBufferType),this.values=ka(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ka(e.times,Array),values:ka(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ol(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case yo:t=this.InterpolantFactoryMethodDiscrete;break;case Ga:t=this.InterpolantFactoryMethodLinear;break;case Va:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yo;case this.InterpolantFactoryMethodLinear:return Ga;case this.InterpolantFactoryMethodSmooth:return Va}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Up(s))for(let a=0,c=s.length;a!==c;++a){let u=s[a];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Va,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,u=e[a],f=e[a+1];if(u!==f&&(a!==1||u!==e[0]))if(s)c=!0;else{let h=a*i,d=h-i,g=h+i;for(let x=0;x!==i;++x){let _=t[h+x];if(_!==t[d+x]||_!==t[g+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let g=0;g!==i;++g)t[d+g]=t[h+g]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,u=0;u!==i;++u)t[c+u]=t[a+u];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Ga;var rs=class extends ei{constructor(e,t,i){super(e,t,i)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=yo;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends ei{};cl.prototype.ValueTypeName="color";var hl=class extends ei{};hl.prototype.ValueTypeName="number";var ul=class extends ks{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),u=e*a;for(let f=u+a;u!==f;u+=4)hn.slerpFlat(r,0,o,u-a,o,u,c);return r}},Fo=class extends ei{InterpolantFactoryMethodLinear(e){return new ul(this.times,this.values,this.getValueSize(),e)}};Fo.prototype.ValueTypeName="quaternion";Fo.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends ei{constructor(e,t,i){super(e,t,i)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=yo;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends ei{};fl.prototype.ValueTypeName="vector";var dl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,h){return u.push(f,h),this},this.removeHandler=function(f){let h=u.indexOf(f);return h!==-1&&u.splice(h,2),this},this.getHandler=function(f){for(let h=0,d=u.length;h<d;h+=2){let g=u[h],x=u[h+1];if(g.global&&(g.lastIndex=0),g.test(f))return x}return null}}},Qf=new dl,pl=class{constructor(e){this.manager=e!==void 0?e:Qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var zr=class extends Qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Vs=class extends zr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ch=new Rt,nf=new j,sf=new j,ml=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;nf.setFromMatrixPosition(e.matrixWorld),t.position.copy(nf),sf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sf),t.updateMatrixWorld(),ch.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ch),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ch)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var rf=new Rt,xo=new j,hh=new j,gh=class extends ml{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new Pt(2,1,1,1),new Pt(0,1,1,1),new Pt(3,1,1,1),new Pt(1,1,1,1),new Pt(3,0,1,1),new Pt(1,0,1,1)],this._cubeDirections=[new j(1,0,0),new j(-1,0,0),new j(0,0,1),new j(0,0,-1),new j(0,1,0),new j(0,-1,0)],this._cubeUps=[new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,0,1),new j(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),xo.setFromMatrixPosition(e.matrixWorld),i.position.copy(xo),hh.copy(i.position),hh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(hh),i.updateMatrixWorld(),s.makeTranslation(-xo.x,-xo.y,-xo.z),rf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rf)}},zo=class extends zr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new gh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Oo=class extends Ao{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xh=class extends ml{constructor(){super(new Oo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hs=class extends zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new xh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var gl=class extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var zh="\\[\\]\\.:\\/",Np=new RegExp("["+zh+"]","g"),Oh="[^"+zh+"]",Fp="[^"+zh.replace("\\.","")+"]",zp=/((?:WC+[\/:])*)/.source.replace("WC",Oh),Op=/(WCOD+)?/.source.replace("WCOD",Fp),Bp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oh),kp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oh),Vp=new RegExp("^"+zp+Op+Bp+kp+"$"),Hp=["material","materials","bones","map"],yh=class{constructor(e,t,i){let s=i||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Np,"")}static parseTrackName(e){let t=Vp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Hp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===u){u=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let o=e[s];if(o===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=yh;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _y=new Float32Array(1);function Bh(n,e,t,i){let s=Wp(i);switch(t){case Eh:return n*e;case Ch:return n*e;case Rh:return n*e*2;case Il:return n*e/s.components*s.byteLength;case Pl:return n*e/s.components*s.byteLength;case Ih:return n*e*2/s.components*s.byteLength;case Ll:return n*e*2/s.components*s.byteLength;case Ah:return n*e*3/s.components*s.byteLength;case ti:return n*e*4/s.components*s.byteLength;case Dl:return n*e*4/s.components*s.byteLength;case Wo:case Xo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Go:case qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nl:case zl:return Math.max(n,16)*Math.max(e,8)/4;case Ul:case Fl:return Math.max(n,8)*Math.max(e,8)/2;case Ol:case Bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case kl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ql:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case $l:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case jl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ec:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Yo:case tc:case nc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ph:case ic:return Math.ceil(n/4)*Math.ceil(e/4)*8;case sc:case rc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wp(n){switch(n){case Ti:case Sh:return{byteLength:1,components:1};case Br:case wh:case kr:return{byteLength:2,components:1};case Cl:case Rl:return{byteLength:2,components:4};case ls:case Al:case ui:return{byteLength:4,components:1};case Th:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Sd(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Zp(n){let e=new WeakMap;function t(a,c){let u=a.array,f=a.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,u,f),a.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,u){let f=c.array,h=c.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,f);else{h.sort((g,x)=>g.start-x.start);let d=0;for(let g=1;g<h.length;g++){let x=h[d],_=h[g];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++d,h[d]=_)}h.length=d+1;for(let g=0,x=h.length;g<x;g++){let _=h[g];n.bufferSubData(u,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=e.get(a);if(u===void 0)e.set(a,t(a,c));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,c),u.version=a.version}}return{get:s,remove:r,update:o}}var Jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kp=`#ifdef USE_ALPHAHASH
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
#endif`,$p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t0=`#ifdef USE_AOMAP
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
#endif`,n0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i0=`#ifdef USE_BATCHING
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
#endif`,s0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,r0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,a0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,l0=`#ifdef USE_IRIDESCENCE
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
#endif`,c0=`#ifdef USE_BUMPMAP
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
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,m0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,y0=`#define PI 3.141592653589793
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
} // validated`,v0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_0=`vec3 transformedNormal = objectNormal;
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
#endif`,M0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T0="gl_FragColor = linearToOutputTexel( gl_FragColor );",E0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F0=`#ifdef USE_GRADIENTMAP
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
}`,z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k0=`uniform bool receiveShadow;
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
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,H0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q0=`PhysicalMaterial material;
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
#endif`,Y0=`struct PhysicalMaterial {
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
}`,Z0=`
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
#endif`,J0=`#if defined( RE_IndirectDiffuse )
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
#endif`,K0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,im=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sm=`#if defined( USE_POINTS_UV )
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
#endif`,rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hm=`#ifdef USE_MORPHTARGETS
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
#endif`,um=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xm=`#ifdef USE_NORMALMAP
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
#endif`,ym=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Am=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dm=`float getShadowMask() {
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
}`,Um=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nm=`#ifdef USE_SKINNING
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
#endif`,Fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zm=`#ifdef USE_SKINNING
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
#endif`,Om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hm=`#ifdef USE_TRANSMISSION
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
#endif`,Wm=`#ifdef USE_TRANSMISSION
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jm=`uniform sampler2D t2D;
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$m=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`#include <common>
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
}`,tg=`#if DEPTH_PACKING == 3200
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
}`,ng=`#define DISTANCE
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
}`,ig=`#define DISTANCE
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`uniform float scale;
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
}`,ag=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#define LAMBERT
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
}`,ug=`#define LAMBERT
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
}`,fg=`#define MATCAP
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
}`,dg=`#define MATCAP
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
}`,pg=`#define NORMAL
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
}`,mg=`#define NORMAL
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
}`,gg=`#define PHONG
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
}`,xg=`#define PHONG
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
}`,yg=`#define STANDARD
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
}`,vg=`#define STANDARD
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
}`,_g=`#define TOON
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
}`,Mg=`#define TOON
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
}`,bg=`uniform float size;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Tg=`uniform vec3 color;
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
}`,Eg=`uniform float rotation;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:Jp,alphahash_pars_fragment:Kp,alphamap_fragment:$p,alphamap_pars_fragment:jp,alphatest_fragment:Qp,alphatest_pars_fragment:e0,aomap_fragment:t0,aomap_pars_fragment:n0,batching_pars_vertex:i0,batching_vertex:s0,begin_vertex:r0,beginnormal_vertex:o0,bsdfs:a0,iridescence_fragment:l0,bumpmap_pars_fragment:c0,clipping_planes_fragment:h0,clipping_planes_pars_fragment:u0,clipping_planes_pars_vertex:f0,clipping_planes_vertex:d0,color_fragment:p0,color_pars_fragment:m0,color_pars_vertex:g0,color_vertex:x0,common:y0,cube_uv_reflection_fragment:v0,defaultnormal_vertex:_0,displacementmap_pars_vertex:M0,displacementmap_vertex:b0,emissivemap_fragment:S0,emissivemap_pars_fragment:w0,colorspace_fragment:T0,colorspace_pars_fragment:E0,envmap_fragment:A0,envmap_common_pars_fragment:C0,envmap_pars_fragment:R0,envmap_pars_vertex:I0,envmap_physical_pars_fragment:V0,envmap_vertex:P0,fog_vertex:L0,fog_pars_vertex:D0,fog_fragment:U0,fog_pars_fragment:N0,gradientmap_pars_fragment:F0,lightmap_pars_fragment:z0,lights_lambert_fragment:O0,lights_lambert_pars_fragment:B0,lights_pars_begin:k0,lights_toon_fragment:H0,lights_toon_pars_fragment:W0,lights_phong_fragment:X0,lights_phong_pars_fragment:G0,lights_physical_fragment:q0,lights_physical_pars_fragment:Y0,lights_fragment_begin:Z0,lights_fragment_maps:J0,lights_fragment_end:K0,logdepthbuf_fragment:$0,logdepthbuf_pars_fragment:j0,logdepthbuf_pars_vertex:Q0,logdepthbuf_vertex:em,map_fragment:tm,map_pars_fragment:nm,map_particle_fragment:im,map_particle_pars_fragment:sm,metalnessmap_fragment:rm,metalnessmap_pars_fragment:om,morphinstance_vertex:am,morphcolor_vertex:lm,morphnormal_vertex:cm,morphtarget_pars_vertex:hm,morphtarget_vertex:um,normal_fragment_begin:fm,normal_fragment_maps:dm,normal_pars_fragment:pm,normal_pars_vertex:mm,normal_vertex:gm,normalmap_pars_fragment:xm,clearcoat_normal_fragment_begin:ym,clearcoat_normal_fragment_maps:vm,clearcoat_pars_fragment:_m,iridescence_pars_fragment:Mm,opaque_fragment:bm,packing:Sm,premultiplied_alpha_fragment:wm,project_vertex:Tm,dithering_fragment:Em,dithering_pars_fragment:Am,roughnessmap_fragment:Cm,roughnessmap_pars_fragment:Rm,shadowmap_pars_fragment:Im,shadowmap_pars_vertex:Pm,shadowmap_vertex:Lm,shadowmask_pars_fragment:Dm,skinbase_vertex:Um,skinning_pars_vertex:Nm,skinning_vertex:Fm,skinnormal_vertex:zm,specularmap_fragment:Om,specularmap_pars_fragment:Bm,tonemapping_fragment:km,tonemapping_pars_fragment:Vm,transmission_fragment:Hm,transmission_pars_fragment:Wm,uv_pars_fragment:Xm,uv_pars_vertex:Gm,uv_vertex:qm,worldpos_vertex:Ym,background_vert:Zm,background_frag:Jm,backgroundCube_vert:Km,backgroundCube_frag:$m,cube_vert:jm,cube_frag:Qm,depth_vert:eg,depth_frag:tg,distanceRGBA_vert:ng,distanceRGBA_frag:ig,equirect_vert:sg,equirect_frag:rg,linedashed_vert:og,linedashed_frag:ag,meshbasic_vert:lg,meshbasic_frag:cg,meshlambert_vert:hg,meshlambert_frag:ug,meshmatcap_vert:fg,meshmatcap_frag:dg,meshnormal_vert:pg,meshnormal_frag:mg,meshphong_vert:gg,meshphong_frag:xg,meshphysical_vert:yg,meshphysical_frag:vg,meshtoon_vert:_g,meshtoon_frag:Mg,points_vert:bg,points_frag:Sg,shadow_vert:wg,shadow_frag:Tg,sprite_vert:Eg,sprite_frag:Ag},Fe={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Ei={basic:{uniforms:An([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:An([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ke(0)}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:An([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:An([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:An([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Ke(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:An([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:An([Fe.points,Fe.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:An([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:An([Fe.common,Fe.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:An([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:An([Fe.sprite,Fe.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distanceRGBA:{uniforms:An([Fe.common,Fe.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distanceRGBA_vert,fragmentShader:ft.distanceRGBA_frag},shadow:{uniforms:An([Fe.lights,Fe.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Ei.physical={uniforms:An([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var oc={r:0,b:0,g:0},Zs=new sn,Cg=new Rt;function Rg(n,e,t,i,s,r,o){let a=new Ke(0),c=r===!0?0:1,u,f,h=null,d=0,g=null;function x(b){let w=b.isScene===!0?b.background:null;return w&&w.isTexture&&(w=(b.backgroundBlurriness>0?t:e).get(w)),w}function _(b){let w=!1,R=x(b);R===null?p(a,c):R&&R.isColor&&(p(R,1),w=!0);let z=n.xr.getEnvironmentBlendMode();z==="additive"?i.buffers.color.setClear(0,0,0,1,o):z==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(b,w){let R=x(w);R&&(R.isCubeTexture||R.mapping===Vo)?(f===void 0&&(f=new jt(new Fn(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:Ys(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(z,I,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Zs.copy(w.backgroundRotation),Zs.x*=-1,Zs.y*=-1,Zs.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Zs.y*=-1,Zs.z*=-1),f.material.uniforms.envMap.value=R,f.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(Zs)),f.material.toneMapped=Tt.getTransfer(R.colorSpace)!==Lt,(h!==R||d!==R.version||g!==n.toneMapping)&&(f.material.needsUpdate=!0,h=R,d=R.version,g=n.toneMapping),f.layers.enableAll(),b.unshift(f,f.geometry,f.material,0,0,null)):R&&R.isTexture&&(u===void 0&&(u=new jt(new Vn(2,2),new Zn({name:"BackgroundMaterial",uniforms:Ys(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=R,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.toneMapped=Tt.getTransfer(R.colorSpace)!==Lt,R.matrixAutoUpdate===!0&&R.updateMatrix(),u.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||d!==R.version||g!==n.toneMapping)&&(u.material.needsUpdate=!0,h=R,d=R.version,g=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null))}function p(b,w){b.getRGB(oc,Fh(n)),i.buffers.color.setClear(oc.r,oc.g,oc.b,w,o)}function A(){f!==void 0&&(f.geometry.dispose(),f.material.dispose()),u!==void 0&&(u.geometry.dispose(),u.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(b,w=1){a.set(b),c=w,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:_,addToRenderList:y,dispose:A}}function Ig(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(l,S,O,C,k){let J=!1,T=h(C,O,S);r!==T&&(r=T,u(r.object)),J=g(l,C,O,k),J&&x(l,C,O,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,w(l,S,O,C),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return n.createVertexArray()}function u(l){return n.bindVertexArray(l)}function f(l){return n.deleteVertexArray(l)}function h(l,S,O){let C=O.wireframe===!0,k=i[l.id];k===void 0&&(k={},i[l.id]=k);let J=k[S.id];J===void 0&&(J={},k[S.id]=J);let T=J[C];return T===void 0&&(T=d(c()),J[C]=T),T}function d(l){let S=[],O=[],C=[];for(let k=0;k<t;k++)S[k]=0,O[k]=0,C[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:O,attributeDivisors:C,object:l,attributes:{},index:null}}function g(l,S,O,C){let k=r.attributes,J=S.attributes,T=0,H=O.getAttributes();for(let Z in H)if(H[Z].location>=0){let pe=k[Z],ve=J[Z];if(ve===void 0&&(Z==="instanceMatrix"&&l.instanceMatrix&&(ve=l.instanceMatrix),Z==="instanceColor"&&l.instanceColor&&(ve=l.instanceColor)),pe===void 0||pe.attribute!==ve||ve&&pe.data!==ve.data)return!0;T++}return r.attributesNum!==T||r.index!==C}function x(l,S,O,C){let k={},J=S.attributes,T=0,H=O.getAttributes();for(let Z in H)if(H[Z].location>=0){let pe=J[Z];pe===void 0&&(Z==="instanceMatrix"&&l.instanceMatrix&&(pe=l.instanceMatrix),Z==="instanceColor"&&l.instanceColor&&(pe=l.instanceColor));let ve={};ve.attribute=pe,pe&&pe.data&&(ve.data=pe.data),k[Z]=ve,T++}r.attributes=k,r.attributesNum=T,r.index=C}function _(){let l=r.newAttributes;for(let S=0,O=l.length;S<O;S++)l[S]=0}function y(l){p(l,0)}function p(l,S){let O=r.newAttributes,C=r.enabledAttributes,k=r.attributeDivisors;O[l]=1,C[l]===0&&(n.enableVertexAttribArray(l),C[l]=1),k[l]!==S&&(n.vertexAttribDivisor(l,S),k[l]=S)}function A(){let l=r.newAttributes,S=r.enabledAttributes;for(let O=0,C=S.length;O<C;O++)S[O]!==l[O]&&(n.disableVertexAttribArray(O),S[O]=0)}function b(l,S,O,C,k,J,T){T===!0?n.vertexAttribIPointer(l,S,O,k,J):n.vertexAttribPointer(l,S,O,C,k,J)}function w(l,S,O,C){_();let k=C.attributes,J=O.getAttributes(),T=S.defaultAttributeValues;for(let H in J){let Z=J[H];if(Z.location>=0){let de=k[H];if(de===void 0&&(H==="instanceMatrix"&&l.instanceMatrix&&(de=l.instanceMatrix),H==="instanceColor"&&l.instanceColor&&(de=l.instanceColor)),de!==void 0){let pe=de.normalized,ve=de.itemSize,Ie=e.get(de);if(Ie===void 0)continue;let Re=Ie.buffer,se=Ie.type,ue=Ie.bytesPerElement,we=se===n.INT||se===n.UNSIGNED_INT||de.gpuType===Al;if(de.isInterleavedBufferAttribute){let be=de.data,Xe=be.stride,ze=de.offset;if(be.isInstancedInterleavedBuffer){for(let Ae=0;Ae<Z.locationSize;Ae++)p(Z.location+Ae,be.meshPerAttribute);l.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Ae=0;Ae<Z.locationSize;Ae++)y(Z.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,Re);for(let Ae=0;Ae<Z.locationSize;Ae++)b(Z.location+Ae,ve/Z.locationSize,se,pe,Xe*ue,(ze+ve/Z.locationSize*Ae)*ue,we)}else{if(de.isInstancedBufferAttribute){for(let be=0;be<Z.locationSize;be++)p(Z.location+be,de.meshPerAttribute);l.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let be=0;be<Z.locationSize;be++)y(Z.location+be);n.bindBuffer(n.ARRAY_BUFFER,Re);for(let be=0;be<Z.locationSize;be++)b(Z.location+be,ve/Z.locationSize,se,pe,ve*ue,ve/Z.locationSize*be*ue,we)}}else if(T!==void 0){let pe=T[H];if(pe!==void 0)switch(pe.length){case 2:n.vertexAttrib2fv(Z.location,pe);break;case 3:n.vertexAttrib3fv(Z.location,pe);break;case 4:n.vertexAttrib4fv(Z.location,pe);break;default:n.vertexAttrib1fv(Z.location,pe)}}}}A()}function R(){U();for(let l in i){let S=i[l];for(let O in S){let C=S[O];for(let k in C)f(C[k].object),delete C[k];delete S[O]}delete i[l]}}function z(l){if(i[l.id]===void 0)return;let S=i[l.id];for(let O in S){let C=S[O];for(let k in C)f(C[k].object),delete C[k];delete S[O]}delete i[l.id]}function I(l){for(let S in i){let O=i[S];if(O[l.id]===void 0)continue;let C=O[l.id];for(let k in C)f(C[k].object),delete C[k];delete O[l.id]}}function U(){M(),o=!0,r!==s&&(r=s,u(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:z,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:y,disableUnusedAttributes:A}}function Pg(n,e,t){let i;function s(u){i=u}function r(u,f){n.drawArrays(i,u,f),t.update(f,i,1)}function o(u,f,h){h!==0&&(n.drawArraysInstanced(i,u,f,h),t.update(f,i,h))}function a(u,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=f[x];t.update(g,i,1)}function c(u,f,h,d){if(h===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let x=0;x<u.length;x++)o(u[x],f[x],d[x]);else{g.multiDrawArraysInstancedWEBGL(i,u,0,f,0,d,0,h);let x=0;for(let _=0;_<h;_++)x+=f[_]*d[_];t.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Lg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==ti&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let U=I===kr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Ti&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==ui&&!U)}function c(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",f=c(u);f!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=x>0,z=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:g,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:y,maxAttributes:p,maxVertexUniforms:A,maxVaryings:b,maxFragmentUniforms:w,vertexTextures:R,maxSamples:z}}function Dg(n){let e=this,t=null,i=0,s=!1,r=!1,o=new yi,a=new ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let g=h.length!==0||d||i!==0||s;return s=d,i=h.length,g},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=f(h,d,0)},this.setState=function(h,d,g){let x=h.clippingPlanes,_=h.clipIntersection,y=h.clipShadows,p=n.get(h);if(!s||x===null||x.length===0||r&&!y)r?f(null):u();else{let A=r?0:i,b=A*4,w=p.clippingState||null;c.value=w,w=f(x,d,b,g);for(let R=0;R!==b;++R)w[R]=t[R];p.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=A}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,d,g,x){let _=h!==null?h.length:0,y=null;if(_!==0){if(y=c.value,x!==!0||y===null){let p=g+_*4,A=d.matrixWorldInverse;a.getNormalMatrix(A),(y===null||y.length<p)&&(y=new Float32Array(p));for(let b=0,w=g;b!==_;++b,w+=4)o.copy(h[b]).applyMatrix4(A,a),o.normal.toArray(y,w),y[w+3]=o.constant}c.value=y,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,y}}function Ug(n){let e=new WeakMap;function t(o,a){return a===Or?o.mapping=Ws:a===Tl&&(o.mapping=Xs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Or||a===Tl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let u=new ja(c.height);return u.fromEquirectangularTexture(n,o),e.set(o,u),o.addEventListener("dispose",s),t(u.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Hr=4,ed=[.125,.215,.35,.446,.526,.582],$s=20,kh=new Oo,td=new Ke,Vh=null,Hh=0,Wh=0,Xh=!1,Ks=(1+Math.sqrt(5))/2,Vr=1/Ks,nd=[new j(-Ks,Vr,0),new j(Ks,Vr,0),new j(-Vr,0,Ks),new j(Vr,0,Ks),new j(0,Ks,-Vr),new j(0,Ks,Vr),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],cc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Vh=this._renderer.getRenderTarget(),Hh=this._renderer.getActiveCubeFace(),Wh=this._renderer.getActiveMipmapLevel(),Xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Vh,Hh,Wh),this._renderer.xr.enabled=Xh,e.scissorTest=!1,ac(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ws||e.mapping===Xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vh=this._renderer.getRenderTarget(),Hh=this._renderer.getActiveCubeFace(),Wh=this._renderer.getActiveMipmapLevel(),Xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:hi,minFilter:hi,generateMipmaps:!1,type:kr,format:ti,colorSpace:Ns,depthBuffer:!1},s=id(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=id(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ng(r)),this._blurMaterial=Fg(r,e,t)}return s}_compileMaterial(e){let t=new jt(this._lodPlanes[0],e);this._renderer.compile(t,kh)}_sceneToCubeUV(e,t,i,s){let a=new _n(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(td),f.toneMapping=Wi,f.autoClear=!1;let g=new Nn({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),x=new jt(new Fn,g),_=!1,y=e.background;y?y.isColor&&(g.color.copy(y),e.background=null,_=!0):(g.color.copy(td),_=!0);for(let p=0;p<6;p++){let A=p%3;A===0?(a.up.set(0,c[p],0),a.lookAt(u[p],0,0)):A===1?(a.up.set(0,0,c[p]),a.lookAt(0,u[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,u[p]));let b=this._cubeSize;ac(s,A*b,p>2?b:0,b,b),f.setRenderTarget(s),_&&f.render(x,a),f.render(e,a)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=d,f.autoClear=h,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ws||e.mapping===Xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;ac(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,kh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=nd[(s-r-1)%nd.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new jt(this._lodPlanes[s],u),d=u.uniforms,g=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*$s-1),_=r/x,y=isFinite(r)?1+Math.floor(f*_):$s;y>$s&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${$s}`);let p=[],A=0;for(let I=0;I<$s;++I){let U=I/_,M=Math.exp(-U*U/2);p.push(M),I===0?A+=M:I<y&&(A+=2*M)}for(let I=0;I<p.length;I++)p[I]=p[I]/A;d.envMap.value=e.texture,d.samples.value=y,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=x,d.mipInt.value=b-i;let w=this._sizeLods[s],R=3*w*(s>b-Hr?s-b+Hr:0),z=4*(this._cubeSize-w);ac(t,R,z,3*w,2*w),c.setRenderTarget(t),c.render(h,kh)}};function Ng(n){let e=[],t=[],i=[],s=n,r=n-Hr+1+ed.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Hr?c=ed[o-n+Hr-1]:o===0&&(c=0),i.push(c);let u=1/(a-2),f=-u,h=1+u,d=[f,f,h,f,h,h,f,f,h,h,f,h],g=6,x=6,_=3,y=2,p=1,A=new Float32Array(_*x*g),b=new Float32Array(y*x*g),w=new Float32Array(p*x*g);for(let z=0;z<g;z++){let I=z%3*2/3-1,U=z>2?0:-1,M=[I,U,0,I+2/3,U,0,I+2/3,U+1,0,I,U,0,I+2/3,U+1,0,I,U+1,0];A.set(M,_*x*z),b.set(d,y*x*z);let l=[z,z,z,z,z,z];w.set(l,p*x*z)}let R=new Xt;R.setAttribute("position",new cn(A,_)),R.setAttribute("uv",new cn(b,y)),R.setAttribute("faceIndex",new cn(w,p)),e.push(R),s>Hr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function id(n,e,t){let i=new Mi(n,e,t);return i.texture.mapping=Vo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ac(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Fg(n,e,t){let i=new Float32Array($s),s=new j(0,1,0);return new Zn({name:"SphericalGaussianBlur",defines:{n:$s,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:eu(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function sd(){return new Zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:eu(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function rd(){return new Zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function eu(){return`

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
	`}function zg(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,u=c===Or||c===Tl,f=c===Ws||c===Xs;if(u||f){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new cc(n)),h=u?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let g=a.image;return u&&g&&g.height>0||f&&g&&s(g)?(t===null&&(t=new cc(n)),h=u?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,u=6;for(let f=0;f<u;f++)a[f]!==void 0&&c++;return c===u}function r(a){let c=a.target;c.removeEventListener("dispose",r);let u=e.get(c);u!==void 0&&(e.delete(c),u.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Og(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&qs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Bg(n,e,t,i){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete s[d.id];let g=r.get(d);g&&(e.remove(g),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER)}function u(h){let d=[],g=h.index,x=h.attributes.position,_=0;if(g!==null){let A=g.array;_=g.version;for(let b=0,w=A.length;b<w;b+=3){let R=A[b+0],z=A[b+1],I=A[b+2];d.push(R,z,z,I,I,R)}}else if(x!==void 0){let A=x.array;_=x.version;for(let b=0,w=A.length/3-1;b<w;b+=3){let R=b+0,z=b+1,I=b+2;d.push(R,z,z,I,I,R)}}else return;let y=new(Nh(d)?Eo:To)(d,1);y.version=_;let p=r.get(h);p&&e.remove(p),r.set(h,y)}function f(h){let d=r.get(h);if(d){let g=h.index;g!==null&&d.version<g.version&&u(h)}else u(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:f}}function kg(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,g){n.drawElements(i,g,r,d*o),t.update(g,i,1)}function u(d,g,x){x!==0&&(n.drawElementsInstanced(i,g,r,d*o,x),t.update(g,i,x))}function f(d,g,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,r,d,0,x);let y=0;for(let p=0;p<x;p++)y+=g[p];t.update(y,i,1)}function h(d,g,x,_){if(x===0)return;let y=e.get("WEBGL_multi_draw");if(y===null)for(let p=0;p<d.length;p++)u(d[p]/o,g[p],_[p]);else{y.multiDrawElementsInstancedWEBGL(i,g,0,r,d,0,_,0,x);let p=0;for(let A=0;A<x;A++)p+=g[A]*_[A];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=u,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function Vg(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Hg(n,e,t){let i=new WeakMap,s=new Pt;function r(o,a,c){let u=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0,d=i.get(a);if(d===void 0||d.count!==h){let M=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],b=0;g===!0&&(b=1),x===!0&&(b=2),_===!0&&(b=3);let w=a.attributes.position.count*b,R=1;w>e.maxTextureSize&&(R=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let z=new Float32Array(w*R*4*h),I=new So(z,w,R,h);I.type=ui,I.needsUpdate=!0;let U=b*4;for(let l=0;l<h;l++){let S=y[l],O=p[l],C=A[l],k=w*R*4*l;for(let J=0;J<S.count;J++){let T=J*U;g===!0&&(s.fromBufferAttribute(S,J),z[k+T+0]=s.x,z[k+T+1]=s.y,z[k+T+2]=s.z,z[k+T+3]=0),x===!0&&(s.fromBufferAttribute(O,J),z[k+T+4]=s.x,z[k+T+5]=s.y,z[k+T+6]=s.z,z[k+T+7]=0),_===!0&&(s.fromBufferAttribute(C,J),z[k+T+8]=s.x,z[k+T+9]=s.y,z[k+T+10]=s.z,z[k+T+11]=C.itemSize===4?s.w:1)}}d={count:h,texture:I,size:new lt(w,R)},i.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let _=0;_<u.length;_++)g+=u[_];let x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",u)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Wg(n,e,t,i){let s=new WeakMap;function r(c){let u=i.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function o(){s=new WeakMap}function a(c){let u=c.target;u.removeEventListener("dispose",a),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}var wd=new Un,od=new Do(1,1),Td=new So,Ed=new Ka,Ad=new Co,ad=[],ld=[],cd=new Float32Array(16),hd=new Float32Array(9),ud=new Float32Array(4);function Xr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=ad[s];if(r===void 0&&(r=new Float32Array(s),ad[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function fn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function dn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function uc(n,e){let t=ld[e];t===void 0&&(t=new Int32Array(e),ld[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Xg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Gg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2fv(this.addr,e),dn(t,e)}}function qg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;n.uniform3fv(this.addr,e),dn(t,e)}}function Yg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4fv(this.addr,e),dn(t,e)}}function Zg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,i))return;ud.set(i),n.uniformMatrix2fv(this.addr,!1,ud),dn(t,i)}}function Jg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,i))return;hd.set(i),n.uniformMatrix3fv(this.addr,!1,hd),dn(t,i)}}function Kg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,i))return;cd.set(i),n.uniformMatrix4fv(this.addr,!1,cd),dn(t,i)}}function $g(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function jg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2iv(this.addr,e),dn(t,e)}}function Qg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;n.uniform3iv(this.addr,e),dn(t,e)}}function e1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4iv(this.addr,e),dn(t,e)}}function t1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function n1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2uiv(this.addr,e),dn(t,e)}}function i1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;n.uniform3uiv(this.addr,e),dn(t,e)}}function s1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4uiv(this.addr,e),dn(t,e)}}function r1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(od.compareFunction=Lh,r=od):r=wd,t.setTexture2D(e||r,s)}function o1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ed,s)}function a1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Ad,s)}function l1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Td,s)}function c1(n){switch(n){case 5126:return Xg;case 35664:return Gg;case 35665:return qg;case 35666:return Yg;case 35674:return Zg;case 35675:return Jg;case 35676:return Kg;case 5124:case 35670:return $g;case 35667:case 35671:return jg;case 35668:case 35672:return Qg;case 35669:case 35673:return e1;case 5125:return t1;case 36294:return n1;case 36295:return i1;case 36296:return s1;case 35678:case 36198:case 36298:case 36306:case 35682:return r1;case 35679:case 36299:case 36307:return o1;case 35680:case 36300:case 36308:case 36293:return a1;case 36289:case 36303:case 36311:case 36292:return l1}}function h1(n,e){n.uniform1fv(this.addr,e)}function u1(n,e){let t=Xr(e,this.size,2);n.uniform2fv(this.addr,t)}function f1(n,e){let t=Xr(e,this.size,3);n.uniform3fv(this.addr,t)}function d1(n,e){let t=Xr(e,this.size,4);n.uniform4fv(this.addr,t)}function p1(n,e){let t=Xr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function m1(n,e){let t=Xr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function g1(n,e){let t=Xr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function x1(n,e){n.uniform1iv(this.addr,e)}function y1(n,e){n.uniform2iv(this.addr,e)}function v1(n,e){n.uniform3iv(this.addr,e)}function _1(n,e){n.uniform4iv(this.addr,e)}function M1(n,e){n.uniform1uiv(this.addr,e)}function b1(n,e){n.uniform2uiv(this.addr,e)}function S1(n,e){n.uniform3uiv(this.addr,e)}function w1(n,e){n.uniform4uiv(this.addr,e)}function T1(n,e,t){let i=this.cache,s=e.length,r=uc(t,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||wd,r[o])}function E1(n,e,t){let i=this.cache,s=e.length,r=uc(t,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ed,r[o])}function A1(n,e,t){let i=this.cache,s=e.length,r=uc(t,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Ad,r[o])}function C1(n,e,t){let i=this.cache,s=e.length,r=uc(t,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Td,r[o])}function R1(n){switch(n){case 5126:return h1;case 35664:return u1;case 35665:return f1;case 35666:return d1;case 35674:return p1;case 35675:return m1;case 35676:return g1;case 5124:case 35670:return x1;case 35667:case 35671:return y1;case 35668:case 35672:return v1;case 35669:case 35673:return _1;case 5125:return M1;case 36294:return b1;case 36295:return S1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return T1;case 35679:case 36299:case 36307:return E1;case 35680:case 36300:case 36308:case 36293:return A1;case 36289:case 36303:case 36311:case 36292:return C1}}var qh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=c1(t.type)}},Yh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R1(t.type)}},Zh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Gh=/(\w+)(\])?(\[|\.)?/g;function fd(n,e){n.seq.push(e),n.map[e.id]=e}function I1(n,e,t){let i=n.name,s=i.length;for(Gh.lastIndex=0;;){let r=Gh.exec(i),o=Gh.lastIndex,a=r[1],c=r[2]==="]",u=r[3];if(c&&(a=a|0),u===void 0||u==="["&&o+2===s){fd(t,u===void 0?new qh(a,n,e):new Yh(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Zh(a),fd(t,h)),t=h}}}var Wr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);I1(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function dd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var P1=37297,L1=0;function D1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var pd=new ht;function U1(n){Tt._getMatrix(pd,Tt.workingColorSpace,n);let e=`mat3( ${pd.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(n)){case vo:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function md(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+D1(n.getShaderSource(e),o)}else return s}function N1(n,e){let t=U1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function F1(n,e){let t;switch(e){case Rf:t="Linear";break;case If:t="Reinhard";break;case Pf:t="Cineon";break;case wl:t="ACESFilmic";break;case Df:t="AgX";break;case Uf:t="Neutral";break;case Lf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lc=new j;function z1(){Tt.getLuminanceCoefficients(lc);let n=lc.x.toFixed(4),e=lc.y.toFixed(4),t=lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jo).join(`
`)}function B1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function k1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Jo(n){return n!==""}function gd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var V1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(n){return n.replace(V1,W1)}var H1=new Map;function W1(n,e){let t=ft[e];if(t===void 0){let i=H1.get(e);if(i!==void 0)t=ft[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Jh(t)}var X1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yd(n){return n.replace(X1,G1)}function G1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vd(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function q1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Bo?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===lf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===wi&&(e="SHADOWMAP_TYPE_VSM"),e}function Y1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ws:case Xs:e="ENVMAP_TYPE_CUBE";break;case Vo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Z1(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Xs&&(e="ENVMAP_MODE_REFRACTION"),e}function J1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ko:e="ENVMAP_BLENDING_MULTIPLY";break;case Af:e="ENVMAP_BLENDING_MIX";break;case Cf:e="ENVMAP_BLENDING_ADD";break}return e}function K1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function $1(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=q1(t),u=Y1(t),f=Z1(t),h=J1(t),d=K1(t),g=O1(t),x=B1(r),_=s.createProgram(),y,p,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Jo).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Jo).join(`
`),p.length>0&&(p+=`
`)):(y=[vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jo).join(`
`),p=[vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?ft.tonemapping_pars_fragment:"",t.toneMapping!==Wi?F1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,N1("linearToOutputTexel",t.outputColorSpace),z1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Jo).join(`
`)),o=Jh(o),o=gd(o,t),o=xd(o,t),a=Jh(a),a=gd(a,t),a=xd(a,t),o=yd(o),a=yd(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,y=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===Uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=A+y+o,w=A+p+a,R=dd(s,s.VERTEX_SHADER,b),z=dd(s,s.FRAGMENT_SHADER,w);s.attachShader(_,R),s.attachShader(_,z),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function I(S){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(_).trim(),C=s.getShaderInfoLog(R).trim(),k=s.getShaderInfoLog(z).trim(),J=!0,T=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,R,z);else{let H=md(s,R,"vertex"),Z=md(s,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+O+`
`+H+`
`+Z)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(C===""||k==="")&&(T=!1);T&&(S.diagnostics={runnable:J,programLog:O,vertexShader:{log:C,prefix:y},fragmentShader:{log:k,prefix:p}})}s.deleteShader(R),s.deleteShader(z),U=new Wr(s,_),M=k1(s,_)}let U;this.getUniforms=function(){return U===void 0&&I(this),U};let M;this.getAttributes=function(){return M===void 0&&I(this),M};let l=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return l===!1&&(l=s.getProgramParameter(_,P1)),l},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=L1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=z,this}var j1=0,Kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new $h(e),t.set(e,i)),i}},$h=class{constructor(e){this.id=j1++,this.code=e,this.usedTimes=0}};function Q1(n,e,t,i,s,r,o){let a=new wo,c=new Kh,u=new Set,f=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,g=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return u.add(M),M===0?"uv":`uv${M}`}function y(M,l,S,O,C){let k=O.fog,J=C.geometry,T=M.isMeshStandardMaterial?O.environment:null,H=(M.isMeshStandardMaterial?t:e).get(M.envMap||T),Z=H&&H.mapping===Vo?H.image.height:null,de=x[M.type];M.precision!==null&&(g=s.getMaxPrecision(M.precision),g!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",g,"instead."));let pe=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ve=pe!==void 0?pe.length:0,Ie=0;J.morphAttributes.position!==void 0&&(Ie=1),J.morphAttributes.normal!==void 0&&(Ie=2),J.morphAttributes.color!==void 0&&(Ie=3);let Re,se,ue,we;if(de){let He=Ei[de];Re=He.vertexShader,se=He.fragmentShader}else Re=M.vertexShader,se=M.fragmentShader,c.update(M),ue=c.getVertexShaderID(M),we=c.getFragmentShaderID(M);let be=n.getRenderTarget(),Xe=n.state.buffers.depth.getReversed(),ze=C.isInstancedMesh===!0,Ae=C.isBatchedMesh===!0,Le=!!M.map,Ge=!!M.matcap,rt=!!H,$=!!M.aoMap,it=!!M.lightMap,$e=!!M.bumpMap,st=!!M.normalMap,ke=!!M.displacementMap,Et=!!M.emissiveMap,qe=!!M.metalnessMap,X=!!M.roughnessMap,P=M.anisotropy>0,le=M.clearcoat>0,ye=M.dispersion>0,Se=M.iridescence>0,me=M.sheen>0,Ze=M.transmission>0,De=P&&!!M.anisotropyMap,Oe=le&&!!M.clearcoatMap,pt=le&&!!M.clearcoatNormalMap,Ee=le&&!!M.clearcoatRoughnessMap,m=Se&&!!M.iridescenceMap,F=Se&&!!M.iridescenceThicknessMap,D=me&&!!M.sheenColorMap,V=me&&!!M.sheenRoughnessMap,ee=!!M.specularMap,ne=!!M.specularColorMap,B=!!M.specularIntensityMap,W=Ze&&!!M.transmissionMap,Y=Ze&&!!M.thicknessMap,q=!!M.gradientMap,te=!!M.alphaMap,ae=M.alphaTest>0,Q=!!M.alphaHash,ge=!!M.extensions,Ue=Wi;M.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(Ue=n.toneMapping);let xe={shaderID:de,shaderType:M.type,shaderName:M.name,vertexShader:Re,fragmentShader:se,defines:M.defines,customVertexShaderID:ue,customFragmentShaderID:we,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:g,batching:Ae,batchingColor:Ae&&C._colorsTexture!==null,instancing:ze,instancingColor:ze&&C.instanceColor!==null,instancingMorph:ze&&C.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:be===null?n.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:Ns,alphaToCoverage:!!M.alphaToCoverage,map:Le,matcap:Ge,envMap:rt,envMapMode:rt&&H.mapping,envMapCubeUVHeight:Z,aoMap:$,lightMap:it,bumpMap:$e,normalMap:st,displacementMap:d&&ke,emissiveMap:Et,normalMapObjectSpace:st&&M.normalMapType===Of,normalMapTangentSpace:st&&M.normalMapType===Zo,metalnessMap:qe,roughnessMap:X,anisotropy:P,anisotropyMap:De,clearcoat:le,clearcoatMap:Oe,clearcoatNormalMap:pt,clearcoatRoughnessMap:Ee,dispersion:ye,iridescence:Se,iridescenceMap:m,iridescenceThicknessMap:F,sheen:me,sheenColorMap:D,sheenRoughnessMap:V,specularMap:ee,specularColorMap:ne,specularIntensityMap:B,transmission:Ze,transmissionMap:W,thicknessMap:Y,gradientMap:q,opaque:M.transparent===!1&&M.blending===Ls&&M.alphaToCoverage===!1,alphaMap:te,alphaTest:ae,alphaHash:Q,combine:M.combine,mapUv:Le&&_(M.map.channel),aoMapUv:$&&_(M.aoMap.channel),lightMapUv:it&&_(M.lightMap.channel),bumpMapUv:$e&&_(M.bumpMap.channel),normalMapUv:st&&_(M.normalMap.channel),displacementMapUv:ke&&_(M.displacementMap.channel),emissiveMapUv:Et&&_(M.emissiveMap.channel),metalnessMapUv:qe&&_(M.metalnessMap.channel),roughnessMapUv:X&&_(M.roughnessMap.channel),anisotropyMapUv:De&&_(M.anisotropyMap.channel),clearcoatMapUv:Oe&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:pt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:m&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:F&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:D&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:V&&_(M.sheenRoughnessMap.channel),specularMapUv:ee&&_(M.specularMap.channel),specularColorMapUv:ne&&_(M.specularColorMap.channel),specularIntensityMapUv:B&&_(M.specularIntensityMap.channel),transmissionMapUv:W&&_(M.transmissionMap.channel),thicknessMapUv:Y&&_(M.thicknessMap.channel),alphaMapUv:te&&_(M.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(st||P),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!J.attributes.uv&&(Le||te),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Xe,skinning:C.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Ie,numDirLights:l.directional.length,numPointLights:l.point.length,numSpotLights:l.spot.length,numSpotLightMaps:l.spotLightMap.length,numRectAreaLights:l.rectArea.length,numHemiLights:l.hemi.length,numDirLightShadows:l.directionalShadowMap.length,numPointLightShadows:l.pointShadowMap.length,numSpotLightShadows:l.spotShadowMap.length,numSpotLightShadowsWithMaps:l.numSpotLightShadowsWithMaps,numLightProbes:l.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ue,decodeVideoTexture:Le&&M.map.isVideoTexture===!0&&Tt.getTransfer(M.map.colorSpace)===Lt,decodeVideoTextureEmissive:Et&&M.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(M.emissiveMap.colorSpace)===Lt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===un,flipSided:M.side===wn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ge&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&M.extensions.multiDraw===!0||Ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return xe.vertexUv1s=u.has(1),xe.vertexUv2s=u.has(2),xe.vertexUv3s=u.has(3),u.clear(),xe}function p(M){let l=[];if(M.shaderID?l.push(M.shaderID):(l.push(M.customVertexShaderID),l.push(M.customFragmentShaderID)),M.defines!==void 0)for(let S in M.defines)l.push(S),l.push(M.defines[S]);return M.isRawShaderMaterial===!1&&(A(l,M),b(l,M),l.push(n.outputColorSpace)),l.push(M.customProgramCacheKey),l.join()}function A(M,l){M.push(l.precision),M.push(l.outputColorSpace),M.push(l.envMapMode),M.push(l.envMapCubeUVHeight),M.push(l.mapUv),M.push(l.alphaMapUv),M.push(l.lightMapUv),M.push(l.aoMapUv),M.push(l.bumpMapUv),M.push(l.normalMapUv),M.push(l.displacementMapUv),M.push(l.emissiveMapUv),M.push(l.metalnessMapUv),M.push(l.roughnessMapUv),M.push(l.anisotropyMapUv),M.push(l.clearcoatMapUv),M.push(l.clearcoatNormalMapUv),M.push(l.clearcoatRoughnessMapUv),M.push(l.iridescenceMapUv),M.push(l.iridescenceThicknessMapUv),M.push(l.sheenColorMapUv),M.push(l.sheenRoughnessMapUv),M.push(l.specularMapUv),M.push(l.specularColorMapUv),M.push(l.specularIntensityMapUv),M.push(l.transmissionMapUv),M.push(l.thicknessMapUv),M.push(l.combine),M.push(l.fogExp2),M.push(l.sizeAttenuation),M.push(l.morphTargetsCount),M.push(l.morphAttributeCount),M.push(l.numDirLights),M.push(l.numPointLights),M.push(l.numSpotLights),M.push(l.numSpotLightMaps),M.push(l.numHemiLights),M.push(l.numRectAreaLights),M.push(l.numDirLightShadows),M.push(l.numPointLightShadows),M.push(l.numSpotLightShadows),M.push(l.numSpotLightShadowsWithMaps),M.push(l.numLightProbes),M.push(l.shadowMapType),M.push(l.toneMapping),M.push(l.numClippingPlanes),M.push(l.numClipIntersection),M.push(l.depthPacking)}function b(M,l){a.disableAll(),l.supportsVertexTextures&&a.enable(0),l.instancing&&a.enable(1),l.instancingColor&&a.enable(2),l.instancingMorph&&a.enable(3),l.matcap&&a.enable(4),l.envMap&&a.enable(5),l.normalMapObjectSpace&&a.enable(6),l.normalMapTangentSpace&&a.enable(7),l.clearcoat&&a.enable(8),l.iridescence&&a.enable(9),l.alphaTest&&a.enable(10),l.vertexColors&&a.enable(11),l.vertexAlphas&&a.enable(12),l.vertexUv1s&&a.enable(13),l.vertexUv2s&&a.enable(14),l.vertexUv3s&&a.enable(15),l.vertexTangents&&a.enable(16),l.anisotropy&&a.enable(17),l.alphaHash&&a.enable(18),l.batching&&a.enable(19),l.dispersion&&a.enable(20),l.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),l.fog&&a.enable(0),l.useFog&&a.enable(1),l.flatShading&&a.enable(2),l.logarithmicDepthBuffer&&a.enable(3),l.reverseDepthBuffer&&a.enable(4),l.skinning&&a.enable(5),l.morphTargets&&a.enable(6),l.morphNormals&&a.enable(7),l.morphColors&&a.enable(8),l.premultipliedAlpha&&a.enable(9),l.shadowMapEnabled&&a.enable(10),l.doubleSided&&a.enable(11),l.flipSided&&a.enable(12),l.useDepthPacking&&a.enable(13),l.dithering&&a.enable(14),l.transmission&&a.enable(15),l.sheen&&a.enable(16),l.opaque&&a.enable(17),l.pointsUvs&&a.enable(18),l.decodeVideoTexture&&a.enable(19),l.decodeVideoTextureEmissive&&a.enable(20),l.alphaToCoverage&&a.enable(21),M.push(a.mask)}function w(M){let l=x[M.type],S;if(l){let O=Ei[l];S=$f.clone(O.uniforms)}else S=M.uniforms;return S}function R(M,l){let S;for(let O=0,C=f.length;O<C;O++){let k=f[O];if(k.cacheKey===l){S=k,++S.usedTimes;break}}return S===void 0&&(S=new $1(n,l,M,r),f.push(S)),S}function z(M){if(--M.usedTimes===0){let l=f.indexOf(M);f[l]=f[f.length-1],f.pop(),M.destroy()}}function I(M){c.remove(M)}function U(){c.dispose()}return{getParameters:y,getProgramCacheKey:p,getUniforms:w,acquireProgram:R,releaseProgram:z,releaseShaderCache:I,programs:f,dispose:U}}function ex(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function tx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function _d(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Md(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,d,g,x,_,y){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:g,groupOrder:x,renderOrder:h.renderOrder,z:_,group:y},n[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=g,p.groupOrder=x,p.renderOrder=h.renderOrder,p.z=_,p.group=y),e++,p}function a(h,d,g,x,_,y){let p=o(h,d,g,x,_,y);g.transmission>0?i.push(p):g.transparent===!0?s.push(p):t.push(p)}function c(h,d,g,x,_,y){let p=o(h,d,g,x,_,y);g.transmission>0?i.unshift(p):g.transparent===!0?s.unshift(p):t.unshift(p)}function u(h,d){t.length>1&&t.sort(h||tx),i.length>1&&i.sort(d||_d),s.length>1&&s.sort(d||_d)}function f(){for(let h=e,d=n.length;h<d;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:f,sort:u}}function nx(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Md,n.set(i,[o])):s>=r.length?(o=new Md,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function ix(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new j,color:new Ke};break;case"SpotLight":t={position:new j,direction:new j,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new j,halfWidth:new j,halfHeight:new j};break}return n[e.id]=t,t}}}function sx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var rx=0;function ox(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ax(n){let e=new ix,t=sx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new j);let s=new j,r=new Rt,o=new Rt;function a(u){let f=0,h=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let g=0,x=0,_=0,y=0,p=0,A=0,b=0,w=0,R=0,z=0,I=0;u.sort(ox);for(let M=0,l=u.length;M<l;M++){let S=u[M],O=S.color,C=S.intensity,k=S.distance,J=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)f+=O.r*C,h+=O.g*C,d+=O.b*C;else if(S.isLightProbe){for(let T=0;T<9;T++)i.probe[T].addScaledVector(S.sh.coefficients[T],C);I++}else if(S.isDirectionalLight){let T=e.get(S);if(T.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let H=S.shadow,Z=t.get(S);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,i.directionalShadow[g]=Z,i.directionalShadowMap[g]=J,i.directionalShadowMatrix[g]=S.shadow.matrix,A++}i.directional[g]=T,g++}else if(S.isSpotLight){let T=e.get(S);T.position.setFromMatrixPosition(S.matrixWorld),T.color.copy(O).multiplyScalar(C),T.distance=k,T.coneCos=Math.cos(S.angle),T.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),T.decay=S.decay,i.spot[_]=T;let H=S.shadow;if(S.map&&(i.spotLightMap[R]=S.map,R++,H.updateMatrices(S),S.castShadow&&z++),i.spotLightMatrix[_]=H.matrix,S.castShadow){let Z=t.get(S);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,i.spotShadow[_]=Z,i.spotShadowMap[_]=J,w++}_++}else if(S.isRectAreaLight){let T=e.get(S);T.color.copy(O).multiplyScalar(C),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),i.rectArea[y]=T,y++}else if(S.isPointLight){let T=e.get(S);if(T.color.copy(S.color).multiplyScalar(S.intensity),T.distance=S.distance,T.decay=S.decay,S.castShadow){let H=S.shadow,Z=t.get(S);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,Z.shadowCameraNear=H.camera.near,Z.shadowCameraFar=H.camera.far,i.pointShadow[x]=Z,i.pointShadowMap[x]=J,i.pointShadowMatrix[x]=S.shadow.matrix,b++}i.point[x]=T,x++}else if(S.isHemisphereLight){let T=e.get(S);T.skyColor.copy(S.color).multiplyScalar(C),T.groundColor.copy(S.groundColor).multiplyScalar(C),i.hemi[p]=T,p++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=d;let U=i.hash;(U.directionalLength!==g||U.pointLength!==x||U.spotLength!==_||U.rectAreaLength!==y||U.hemiLength!==p||U.numDirectionalShadows!==A||U.numPointShadows!==b||U.numSpotShadows!==w||U.numSpotMaps!==R||U.numLightProbes!==I)&&(i.directional.length=g,i.spot.length=_,i.rectArea.length=y,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=w+R-z,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=I,U.directionalLength=g,U.pointLength=x,U.spotLength=_,U.rectAreaLength=y,U.hemiLength=p,U.numDirectionalShadows=A,U.numPointShadows=b,U.numSpotShadows=w,U.numSpotMaps=R,U.numLightProbes=I,i.version=rx++)}function c(u,f){let h=0,d=0,g=0,x=0,_=0,y=f.matrixWorldInverse;for(let p=0,A=u.length;p<A;p++){let b=u[p];if(b.isDirectionalLight){let w=i.directional[h];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(y),h++}else if(b.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(y),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(y),g++}else if(b.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(y),o.identity(),r.copy(b.matrixWorld),r.premultiply(y),o.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(y),d++}else if(b.isHemisphereLight){let w=i.hemi[_];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(y),_++}}}return{setup:a,setupView:c,state:i}}function bd(n){let e=new ax(n),t=[],i=[];function s(f){u.camera=f,t.length=0,i.length=0}function r(f){t.push(f)}function o(f){i.push(f)}function a(){e.setup(t)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function lx(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new bd(n),e.set(s,[a])):r>=o.length?(a=new bd(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hx=`uniform sampler2D shadow_pass;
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
}`;function ux(n,e,t){let i=new Ur,s=new lt,r=new lt,o=new Pt,a=new sl({depthPacking:zf}),c=new rl,u={},f=t.maxTextureSize,h={[Oi]:wn,[wn]:Oi,[un]:un},d=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:cx,fragmentShader:hx}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let x=new Xt;x.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new jt(x,d),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bo;let p=this.type;this.render=function(z,I,U){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||z.length===0)return;let M=n.getRenderTarget(),l=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Vi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let C=p!==wi&&this.type===wi,k=p===wi&&this.type!==wi;for(let J=0,T=z.length;J<T;J++){let H=z[J],Z=H.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let de=Z.getFrameExtents();if(s.multiply(de),r.copy(Z.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/de.x),s.x=r.x*de.x,Z.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/de.y),s.y=r.y*de.y,Z.mapSize.y=r.y)),Z.map===null||C===!0||k===!0){let ve=this.type!==wi?{minFilter:kn,magFilter:kn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Mi(s.x,s.y,ve),Z.map.texture.name=H.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();let pe=Z.getViewportCount();for(let ve=0;ve<pe;ve++){let Ie=Z.getViewport(ve);o.set(r.x*Ie.x,r.y*Ie.y,r.x*Ie.z,r.y*Ie.w),O.viewport(o),Z.updateMatrices(H,ve),i=Z.getFrustum(),w(I,U,Z.camera,H,this.type)}Z.isPointLightShadow!==!0&&this.type===wi&&A(Z,U),Z.needsUpdate=!1}p=this.type,y.needsUpdate=!1,n.setRenderTarget(M,l,S)};function A(z,I){let U=e.update(_);d.defines.VSM_SAMPLES!==z.blurSamples&&(d.defines.VSM_SAMPLES=z.blurSamples,g.defines.VSM_SAMPLES=z.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new Mi(s.x,s.y)),d.uniforms.shadow_pass.value=z.map.texture,d.uniforms.resolution.value=z.mapSize,d.uniforms.radius.value=z.radius,n.setRenderTarget(z.mapPass),n.clear(),n.renderBufferDirect(I,null,U,d,_,null),g.uniforms.shadow_pass.value=z.mapPass.texture,g.uniforms.resolution.value=z.mapSize,g.uniforms.radius.value=z.radius,n.setRenderTarget(z.map),n.clear(),n.renderBufferDirect(I,null,U,g,_,null)}function b(z,I,U,M){let l=null,S=U.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(S!==void 0)l=S;else if(l=U.isPointLight===!0?c:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let O=l.uuid,C=I.uuid,k=u[O];k===void 0&&(k={},u[O]=k);let J=k[C];J===void 0&&(J=l.clone(),k[C]=J,I.addEventListener("dispose",R)),l=J}if(l.visible=I.visible,l.wireframe=I.wireframe,M===wi?l.side=I.shadowSide!==null?I.shadowSide:I.side:l.side=I.shadowSide!==null?I.shadowSide:h[I.side],l.alphaMap=I.alphaMap,l.alphaTest=I.alphaTest,l.map=I.map,l.clipShadows=I.clipShadows,l.clippingPlanes=I.clippingPlanes,l.clipIntersection=I.clipIntersection,l.displacementMap=I.displacementMap,l.displacementScale=I.displacementScale,l.displacementBias=I.displacementBias,l.wireframeLinewidth=I.wireframeLinewidth,l.linewidth=I.linewidth,U.isPointLight===!0&&l.isMeshDistanceMaterial===!0){let O=n.properties.get(l);O.light=U}return l}function w(z,I,U,M,l){if(z.visible===!1)return;if(z.layers.test(I.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&l===wi)&&(!z.frustumCulled||i.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,z.matrixWorld);let C=e.update(z),k=z.material;if(Array.isArray(k)){let J=C.groups;for(let T=0,H=J.length;T<H;T++){let Z=J[T],de=k[Z.materialIndex];if(de&&de.visible){let pe=b(z,de,M,l);z.onBeforeShadow(n,z,I,U,C,pe,Z),n.renderBufferDirect(U,null,C,pe,z,Z),z.onAfterShadow(n,z,I,U,C,pe,Z)}}}else if(k.visible){let J=b(z,k,M,l);z.onBeforeShadow(n,z,I,U,C,J,null),n.renderBufferDirect(U,null,C,J,z,null),z.onAfterShadow(n,z,I,U,C,J,null)}}let O=z.children;for(let C=0,k=O.length;C<k;C++)w(O[C],I,U,M,l)}function R(z){z.target.removeEventListener("dispose",R);for(let U in u){let M=u[U],l=z.target.uuid;l in M&&(M[l].dispose(),delete M[l])}}}var fx={[xl]:yl,[vl]:bl,[_l]:Sl,[Ds]:Ml,[yl]:xl,[bl]:vl,[Sl]:_l,[Ml]:Ds};function dx(n,e){function t(){let W=!1,Y=new Pt,q=null,te=new Pt(0,0,0,0);return{setMask:function(ae){q!==ae&&!W&&(n.colorMask(ae,ae,ae,ae),q=ae)},setLocked:function(ae){W=ae},setClear:function(ae,Q,ge,Ue,xe){xe===!0&&(ae*=Ue,Q*=Ue,ge*=Ue),Y.set(ae,Q,ge,Ue),te.equals(Y)===!1&&(n.clearColor(ae,Q,ge,Ue),te.copy(Y))},reset:function(){W=!1,q=null,te.set(-1,0,0,0)}}}function i(){let W=!1,Y=!1,q=null,te=null,ae=null;return{setReversed:function(Q){if(Y!==Q){let ge=e.get("EXT_clip_control");Y?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT);let Ue=ae;ae=null,this.setClear(Ue)}Y=Q},getReversed:function(){return Y},setTest:function(Q){Q?be(n.DEPTH_TEST):Xe(n.DEPTH_TEST)},setMask:function(Q){q!==Q&&!W&&(n.depthMask(Q),q=Q)},setFunc:function(Q){if(Y&&(Q=fx[Q]),te!==Q){switch(Q){case xl:n.depthFunc(n.NEVER);break;case yl:n.depthFunc(n.ALWAYS);break;case vl:n.depthFunc(n.LESS);break;case Ds:n.depthFunc(n.LEQUAL);break;case _l:n.depthFunc(n.EQUAL);break;case Ml:n.depthFunc(n.GEQUAL);break;case bl:n.depthFunc(n.GREATER);break;case Sl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}te=Q}},setLocked:function(Q){W=Q},setClear:function(Q){ae!==Q&&(Y&&(Q=1-Q),n.clearDepth(Q),ae=Q)},reset:function(){W=!1,q=null,te=null,ae=null,Y=!1}}}function s(){let W=!1,Y=null,q=null,te=null,ae=null,Q=null,ge=null,Ue=null,xe=null;return{setTest:function(He){W||(He?be(n.STENCIL_TEST):Xe(n.STENCIL_TEST))},setMask:function(He){Y!==He&&!W&&(n.stencilMask(He),Y=He)},setFunc:function(He,tt,At){(q!==He||te!==tt||ae!==At)&&(n.stencilFunc(He,tt,At),q=He,te=tt,ae=At)},setOp:function(He,tt,At){(Q!==He||ge!==tt||Ue!==At)&&(n.stencilOp(He,tt,At),Q=He,ge=tt,Ue=At)},setLocked:function(He){W=He},setClear:function(He){xe!==He&&(n.clearStencil(He),xe=He)},reset:function(){W=!1,Y=null,q=null,te=null,ae=null,Q=null,ge=null,Ue=null,xe=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,u=new WeakMap,f={},h={},d=new WeakMap,g=[],x=null,_=!1,y=null,p=null,A=null,b=null,w=null,R=null,z=null,I=new Ke(0,0,0),U=0,M=!1,l=null,S=null,O=null,C=null,k=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,H=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(Z)[1]),T=H>=1):Z.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),T=H>=2);let de=null,pe={},ve=n.getParameter(n.SCISSOR_BOX),Ie=n.getParameter(n.VIEWPORT),Re=new Pt().fromArray(ve),se=new Pt().fromArray(Ie);function ue(W,Y,q,te){let ae=new Uint8Array(4),Q=n.createTexture();n.bindTexture(W,Q),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ge=0;ge<q;ge++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(Y,0,n.RGBA,1,1,te,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(Y+ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return Q}let we={};we[n.TEXTURE_2D]=ue(n.TEXTURE_2D,n.TEXTURE_2D,1),we[n.TEXTURE_CUBE_MAP]=ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[n.TEXTURE_2D_ARRAY]=ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),we[n.TEXTURE_3D]=ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),be(n.DEPTH_TEST),o.setFunc(Ds),$e(!1),st(vh),be(n.CULL_FACE),$(Vi);function be(W){f[W]!==!0&&(n.enable(W),f[W]=!0)}function Xe(W){f[W]!==!1&&(n.disable(W),f[W]=!1)}function ze(W,Y){return h[W]!==Y?(n.bindFramebuffer(W,Y),h[W]=Y,W===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Y),W===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Y),!0):!1}function Ae(W,Y){let q=g,te=!1;if(W){q=d.get(Y),q===void 0&&(q=[],d.set(Y,q));let ae=W.textures;if(q.length!==ae.length||q[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,ge=ae.length;Q<ge;Q++)q[Q]=n.COLOR_ATTACHMENT0+Q;q.length=ae.length,te=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,te=!0);te&&n.drawBuffers(q)}function Le(W){return x!==W?(n.useProgram(W),x=W,!0):!1}let Ge={[is]:n.FUNC_ADD,[hf]:n.FUNC_SUBTRACT,[uf]:n.FUNC_REVERSE_SUBTRACT};Ge[ff]=n.MIN,Ge[df]=n.MAX;let rt={[pf]:n.ZERO,[mf]:n.ONE,[gf]:n.SRC_COLOR,[Ha]:n.SRC_ALPHA,[bf]:n.SRC_ALPHA_SATURATE,[_f]:n.DST_COLOR,[yf]:n.DST_ALPHA,[xf]:n.ONE_MINUS_SRC_COLOR,[Wa]:n.ONE_MINUS_SRC_ALPHA,[Mf]:n.ONE_MINUS_DST_COLOR,[vf]:n.ONE_MINUS_DST_ALPHA,[Sf]:n.CONSTANT_COLOR,[wf]:n.ONE_MINUS_CONSTANT_COLOR,[Tf]:n.CONSTANT_ALPHA,[Ef]:n.ONE_MINUS_CONSTANT_ALPHA};function $(W,Y,q,te,ae,Q,ge,Ue,xe,He){if(W===Vi){_===!0&&(Xe(n.BLEND),_=!1);return}if(_===!1&&(be(n.BLEND),_=!0),W!==cf){if(W!==y||He!==M){if((p!==is||w!==is)&&(n.blendEquation(n.FUNC_ADD),p=is,w=is),He)switch(W){case Ls:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hi:n.blendFunc(n.ONE,n.ONE);break;case _h:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case _h:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}A=null,b=null,R=null,z=null,I.set(0,0,0),U=0,y=W,M=He}return}ae=ae||Y,Q=Q||q,ge=ge||te,(Y!==p||ae!==w)&&(n.blendEquationSeparate(Ge[Y],Ge[ae]),p=Y,w=ae),(q!==A||te!==b||Q!==R||ge!==z)&&(n.blendFuncSeparate(rt[q],rt[te],rt[Q],rt[ge]),A=q,b=te,R=Q,z=ge),(Ue.equals(I)===!1||xe!==U)&&(n.blendColor(Ue.r,Ue.g,Ue.b,xe),I.copy(Ue),U=xe),y=W,M=!1}function it(W,Y){W.side===un?Xe(n.CULL_FACE):be(n.CULL_FACE);let q=W.side===wn;Y&&(q=!q),$e(q),W.blending===Ls&&W.transparent===!1?$(Vi):$(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let te=W.stencilWrite;a.setTest(te),te&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Et(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?be(n.SAMPLE_ALPHA_TO_COVERAGE):Xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function $e(W){l!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),l=W)}function st(W){W!==of?(be(n.CULL_FACE),W!==S&&(W===vh?n.cullFace(n.BACK):W===af?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Xe(n.CULL_FACE),S=W}function ke(W){W!==O&&(T&&n.lineWidth(W),O=W)}function Et(W,Y,q){W?(be(n.POLYGON_OFFSET_FILL),(C!==Y||k!==q)&&(n.polygonOffset(Y,q),C=Y,k=q)):Xe(n.POLYGON_OFFSET_FILL)}function qe(W){W?be(n.SCISSOR_TEST):Xe(n.SCISSOR_TEST)}function X(W){W===void 0&&(W=n.TEXTURE0+J-1),de!==W&&(n.activeTexture(W),de=W)}function P(W,Y,q){q===void 0&&(de===null?q=n.TEXTURE0+J-1:q=de);let te=pe[q];te===void 0&&(te={type:void 0,texture:void 0},pe[q]=te),(te.type!==W||te.texture!==Y)&&(de!==q&&(n.activeTexture(q),de=q),n.bindTexture(W,Y||we[W]),te.type=W,te.texture=Y)}function le(){let W=pe[de];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ye(){try{n.compressedTexImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Se(){try{n.compressedTexImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function me(){try{n.texSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ze(){try{n.texSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function De(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Oe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pt(){try{n.texStorage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ee(){try{n.texStorage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function m(){try{n.texImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function F(){try{n.texImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function D(W){Re.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),Re.copy(W))}function V(W){se.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),se.copy(W))}function ee(W,Y){let q=u.get(Y);q===void 0&&(q=new WeakMap,u.set(Y,q));let te=q.get(W);te===void 0&&(te=n.getUniformBlockIndex(Y,W.name),q.set(W,te))}function ne(W,Y){let te=u.get(Y).get(W);c.get(Y)!==te&&(n.uniformBlockBinding(Y,te,W.__bindingPointIndex),c.set(Y,te))}function B(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},de=null,pe={},h={},d=new WeakMap,g=[],x=null,_=!1,y=null,p=null,A=null,b=null,w=null,R=null,z=null,I=new Ke(0,0,0),U=0,M=!1,l=null,S=null,O=null,C=null,k=null,Re.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:be,disable:Xe,bindFramebuffer:ze,drawBuffers:Ae,useProgram:Le,setBlending:$,setMaterial:it,setFlipSided:$e,setCullFace:st,setLineWidth:ke,setPolygonOffset:Et,setScissorTest:qe,activeTexture:X,bindTexture:P,unbindTexture:le,compressedTexImage2D:ye,compressedTexImage3D:Se,texImage2D:m,texImage3D:F,updateUBOMapping:ee,uniformBlockBinding:ne,texStorage2D:pt,texStorage3D:Ee,texSubImage2D:me,texSubImage3D:Ze,compressedTexSubImage2D:De,compressedTexSubImage3D:Oe,scissor:D,viewport:V,reset:B}}function px(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new lt,f=new WeakMap,h,d=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(X,P){return g?new OffscreenCanvas(X,P):Mo("canvas")}function _(X,P,le){let ye=1,Se=qe(X);if((Se.width>le||Se.height>le)&&(ye=le/Math.max(Se.width,Se.height)),ye<1)if(typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&X instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&X instanceof ImageBitmap||typeof VideoFrame<"u"&&X instanceof VideoFrame){let me=Math.floor(ye*Se.width),Ze=Math.floor(ye*Se.height);h===void 0&&(h=x(me,Ze));let De=P?x(me,Ze):h;return De.width=me,De.height=Ze,De.getContext("2d").drawImage(X,0,0,me,Ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Se.width+"x"+Se.height+") to ("+me+"x"+Ze+")."),De}else return"data"in X&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Se.width+"x"+Se.height+")."),X;return X}function y(X){return X.generateMipmaps}function p(X){n.generateMipmap(X)}function A(X){return X.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:X.isWebGL3DRenderTarget?n.TEXTURE_3D:X.isWebGLArrayRenderTarget||X.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(X,P,le,ye,Se=!1){if(X!==null){if(n[X]!==void 0)return n[X];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+X+"'")}let me=P;if(P===n.RED&&(le===n.FLOAT&&(me=n.R32F),le===n.HALF_FLOAT&&(me=n.R16F),le===n.UNSIGNED_BYTE&&(me=n.R8)),P===n.RED_INTEGER&&(le===n.UNSIGNED_BYTE&&(me=n.R8UI),le===n.UNSIGNED_SHORT&&(me=n.R16UI),le===n.UNSIGNED_INT&&(me=n.R32UI),le===n.BYTE&&(me=n.R8I),le===n.SHORT&&(me=n.R16I),le===n.INT&&(me=n.R32I)),P===n.RG&&(le===n.FLOAT&&(me=n.RG32F),le===n.HALF_FLOAT&&(me=n.RG16F),le===n.UNSIGNED_BYTE&&(me=n.RG8)),P===n.RG_INTEGER&&(le===n.UNSIGNED_BYTE&&(me=n.RG8UI),le===n.UNSIGNED_SHORT&&(me=n.RG16UI),le===n.UNSIGNED_INT&&(me=n.RG32UI),le===n.BYTE&&(me=n.RG8I),le===n.SHORT&&(me=n.RG16I),le===n.INT&&(me=n.RG32I)),P===n.RGB_INTEGER&&(le===n.UNSIGNED_BYTE&&(me=n.RGB8UI),le===n.UNSIGNED_SHORT&&(me=n.RGB16UI),le===n.UNSIGNED_INT&&(me=n.RGB32UI),le===n.BYTE&&(me=n.RGB8I),le===n.SHORT&&(me=n.RGB16I),le===n.INT&&(me=n.RGB32I)),P===n.RGBA_INTEGER&&(le===n.UNSIGNED_BYTE&&(me=n.RGBA8UI),le===n.UNSIGNED_SHORT&&(me=n.RGBA16UI),le===n.UNSIGNED_INT&&(me=n.RGBA32UI),le===n.BYTE&&(me=n.RGBA8I),le===n.SHORT&&(me=n.RGBA16I),le===n.INT&&(me=n.RGBA32I)),P===n.RGB&&le===n.UNSIGNED_INT_5_9_9_9_REV&&(me=n.RGB9_E5),P===n.RGBA){let Ze=Se?vo:Tt.getTransfer(ye);le===n.FLOAT&&(me=n.RGBA32F),le===n.HALF_FLOAT&&(me=n.RGBA16F),le===n.UNSIGNED_BYTE&&(me=Ze===Lt?n.SRGB8_ALPHA8:n.RGBA8),le===n.UNSIGNED_SHORT_4_4_4_4&&(me=n.RGBA4),le===n.UNSIGNED_SHORT_5_5_5_1&&(me=n.RGB5_A1)}return(me===n.R16F||me===n.R32F||me===n.RG16F||me===n.RG32F||me===n.RGBA16F||me===n.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function w(X,P){let le;return X?P===null||P===ls||P===Gs?le=n.DEPTH24_STENCIL8:P===ui?le=n.DEPTH32F_STENCIL8:P===Br&&(le=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===ls||P===Gs?le=n.DEPTH_COMPONENT24:P===ui?le=n.DEPTH_COMPONENT32F:P===Br&&(le=n.DEPTH_COMPONENT16),le}function R(X,P){return y(X)===!0||X.isFramebufferTexture&&X.minFilter!==kn&&X.minFilter!==hi?Math.log2(Math.max(P.width,P.height))+1:X.mipmaps!==void 0&&X.mipmaps.length>0?X.mipmaps.length:X.isCompressedTexture&&Array.isArray(X.image)?P.mipmaps.length:1}function z(X){let P=X.target;P.removeEventListener("dispose",z),U(P),P.isVideoTexture&&f.delete(P)}function I(X){let P=X.target;P.removeEventListener("dispose",I),l(P)}function U(X){let P=i.get(X);if(P.__webglInit===void 0)return;let le=X.source,ye=d.get(le);if(ye){let Se=ye[P.__cacheKey];Se.usedTimes--,Se.usedTimes===0&&M(X),Object.keys(ye).length===0&&d.delete(le)}i.remove(X)}function M(X){let P=i.get(X);n.deleteTexture(P.__webglTexture);let le=X.source,ye=d.get(le);delete ye[P.__cacheKey],o.memory.textures--}function l(X){let P=i.get(X);if(X.depthTexture&&(X.depthTexture.dispose(),i.remove(X.depthTexture)),X.isWebGLCubeRenderTarget)for(let ye=0;ye<6;ye++){if(Array.isArray(P.__webglFramebuffer[ye]))for(let Se=0;Se<P.__webglFramebuffer[ye].length;Se++)n.deleteFramebuffer(P.__webglFramebuffer[ye][Se]);else n.deleteFramebuffer(P.__webglFramebuffer[ye]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[ye])}else{if(Array.isArray(P.__webglFramebuffer))for(let ye=0;ye<P.__webglFramebuffer.length;ye++)n.deleteFramebuffer(P.__webglFramebuffer[ye]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ye=0;ye<P.__webglColorRenderbuffer.length;ye++)P.__webglColorRenderbuffer[ye]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[ye]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let le=X.textures;for(let ye=0,Se=le.length;ye<Se;ye++){let me=i.get(le[ye]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),o.memory.textures--),i.remove(le[ye])}i.remove(X)}let S=0;function O(){S=0}function C(){let X=S;return X>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+X+" texture units while this GPU supports only "+s.maxTextures),S+=1,X}function k(X){let P=[];return P.push(X.wrapS),P.push(X.wrapT),P.push(X.wrapR||0),P.push(X.magFilter),P.push(X.minFilter),P.push(X.anisotropy),P.push(X.internalFormat),P.push(X.format),P.push(X.type),P.push(X.generateMipmaps),P.push(X.premultiplyAlpha),P.push(X.flipY),P.push(X.unpackAlignment),P.push(X.colorSpace),P.join()}function J(X,P){let le=i.get(X);if(X.isVideoTexture&&ke(X),X.isRenderTargetTexture===!1&&X.version>0&&le.__version!==X.version){let ye=X.image;if(ye===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(le,X,P);return}}t.bindTexture(n.TEXTURE_2D,le.__webglTexture,n.TEXTURE0+P)}function T(X,P){let le=i.get(X);if(X.version>0&&le.__version!==X.version){se(le,X,P);return}t.bindTexture(n.TEXTURE_2D_ARRAY,le.__webglTexture,n.TEXTURE0+P)}function H(X,P){let le=i.get(X);if(X.version>0&&le.__version!==X.version){se(le,X,P);return}t.bindTexture(n.TEXTURE_3D,le.__webglTexture,n.TEXTURE0+P)}function Z(X,P){let le=i.get(X);if(X.version>0&&le.__version!==X.version){ue(le,X,P);return}t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture,n.TEXTURE0+P)}let de={[Cr]:n.REPEAT,[ts]:n.CLAMP_TO_EDGE,[Xa]:n.MIRRORED_REPEAT},pe={[kn]:n.NEAREST,[Nf]:n.NEAREST_MIPMAP_NEAREST,[Ho]:n.NEAREST_MIPMAP_LINEAR,[hi]:n.LINEAR,[El]:n.LINEAR_MIPMAP_NEAREST,[as]:n.LINEAR_MIPMAP_LINEAR},ve={[Bf]:n.NEVER,[Gf]:n.ALWAYS,[kf]:n.LESS,[Lh]:n.LEQUAL,[Vf]:n.EQUAL,[Xf]:n.GEQUAL,[Hf]:n.GREATER,[Wf]:n.NOTEQUAL};function Ie(X,P){if(P.type===ui&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===hi||P.magFilter===El||P.magFilter===Ho||P.magFilter===as||P.minFilter===hi||P.minFilter===El||P.minFilter===Ho||P.minFilter===as)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(X,n.TEXTURE_WRAP_S,de[P.wrapS]),n.texParameteri(X,n.TEXTURE_WRAP_T,de[P.wrapT]),(X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY)&&n.texParameteri(X,n.TEXTURE_WRAP_R,de[P.wrapR]),n.texParameteri(X,n.TEXTURE_MAG_FILTER,pe[P.magFilter]),n.texParameteri(X,n.TEXTURE_MIN_FILTER,pe[P.minFilter]),P.compareFunction&&(n.texParameteri(X,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(X,n.TEXTURE_COMPARE_FUNC,ve[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===kn||P.minFilter!==Ho&&P.minFilter!==as||P.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let le=e.get("EXT_texture_filter_anisotropic");n.texParameterf(X,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function Re(X,P){let le=!1;X.__webglInit===void 0&&(X.__webglInit=!0,P.addEventListener("dispose",z));let ye=P.source,Se=d.get(ye);Se===void 0&&(Se={},d.set(ye,Se));let me=k(P);if(me!==X.__cacheKey){Se[me]===void 0&&(Se[me]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,le=!0),Se[me].usedTimes++;let Ze=Se[X.__cacheKey];Ze!==void 0&&(Se[X.__cacheKey].usedTimes--,Ze.usedTimes===0&&M(P)),X.__cacheKey=me,X.__webglTexture=Se[me].texture}return le}function se(X,P,le){let ye=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(ye=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(ye=n.TEXTURE_3D);let Se=Re(X,P),me=P.source;t.bindTexture(ye,X.__webglTexture,n.TEXTURE0+le);let Ze=i.get(me);if(me.version!==Ze.__version||Se===!0){t.activeTexture(n.TEXTURE0+le);let De=Tt.getPrimaries(Tt.workingColorSpace),Oe=P.colorSpace===Xi?null:Tt.getPrimaries(P.colorSpace),pt=P.colorSpace===Xi||De===Oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Ee=_(P.image,!1,s.maxTextureSize);Ee=Et(P,Ee);let m=r.convert(P.format,P.colorSpace),F=r.convert(P.type),D=b(P.internalFormat,m,F,P.colorSpace,P.isVideoTexture);Ie(ye,P);let V,ee=P.mipmaps,ne=P.isVideoTexture!==!0,B=Ze.__version===void 0||Se===!0,W=me.dataReady,Y=R(P,Ee);if(P.isDepthTexture)D=w(P.format===Us,P.type),B&&(ne?t.texStorage2D(n.TEXTURE_2D,1,D,Ee.width,Ee.height):t.texImage2D(n.TEXTURE_2D,0,D,Ee.width,Ee.height,0,m,F,null));else if(P.isDataTexture)if(ee.length>0){ne&&B&&t.texStorage2D(n.TEXTURE_2D,Y,D,ee[0].width,ee[0].height);for(let q=0,te=ee.length;q<te;q++)V=ee[q],ne?W&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,V.width,V.height,m,F,V.data):t.texImage2D(n.TEXTURE_2D,q,D,V.width,V.height,0,m,F,V.data);P.generateMipmaps=!1}else ne?(B&&t.texStorage2D(n.TEXTURE_2D,Y,D,Ee.width,Ee.height),W&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee.width,Ee.height,m,F,Ee.data)):t.texImage2D(n.TEXTURE_2D,0,D,Ee.width,Ee.height,0,m,F,Ee.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){ne&&B&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Y,D,ee[0].width,ee[0].height,Ee.depth);for(let q=0,te=ee.length;q<te;q++)if(V=ee[q],P.format!==ti)if(m!==null)if(ne){if(W)if(P.layerUpdates.size>0){let ae=Bh(V.width,V.height,P.format,P.type);for(let Q of P.layerUpdates){let ge=V.data.subarray(Q*ae/V.data.BYTES_PER_ELEMENT,(Q+1)*ae/V.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,Q,V.width,V.height,1,m,ge)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,V.width,V.height,Ee.depth,m,V.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,D,V.width,V.height,Ee.depth,0,V.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?W&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,V.width,V.height,Ee.depth,m,F,V.data):t.texImage3D(n.TEXTURE_2D_ARRAY,q,D,V.width,V.height,Ee.depth,0,m,F,V.data)}else{ne&&B&&t.texStorage2D(n.TEXTURE_2D,Y,D,ee[0].width,ee[0].height);for(let q=0,te=ee.length;q<te;q++)V=ee[q],P.format!==ti?m!==null?ne?W&&t.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,V.width,V.height,m,V.data):t.compressedTexImage2D(n.TEXTURE_2D,q,D,V.width,V.height,0,V.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?W&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,V.width,V.height,m,F,V.data):t.texImage2D(n.TEXTURE_2D,q,D,V.width,V.height,0,m,F,V.data)}else if(P.isDataArrayTexture)if(ne){if(B&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Y,D,Ee.width,Ee.height,Ee.depth),W)if(P.layerUpdates.size>0){let q=Bh(Ee.width,Ee.height,P.format,P.type);for(let te of P.layerUpdates){let ae=Ee.data.subarray(te*q/Ee.data.BYTES_PER_ELEMENT,(te+1)*q/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,Ee.width,Ee.height,1,m,F,ae)}P.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,m,F,Ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,D,Ee.width,Ee.height,Ee.depth,0,m,F,Ee.data);else if(P.isData3DTexture)ne?(B&&t.texStorage3D(n.TEXTURE_3D,Y,D,Ee.width,Ee.height,Ee.depth),W&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,m,F,Ee.data)):t.texImage3D(n.TEXTURE_3D,0,D,Ee.width,Ee.height,Ee.depth,0,m,F,Ee.data);else if(P.isFramebufferTexture){if(B)if(ne)t.texStorage2D(n.TEXTURE_2D,Y,D,Ee.width,Ee.height);else{let q=Ee.width,te=Ee.height;for(let ae=0;ae<Y;ae++)t.texImage2D(n.TEXTURE_2D,ae,D,q,te,0,m,F,null),q>>=1,te>>=1}}else if(ee.length>0){if(ne&&B){let q=qe(ee[0]);t.texStorage2D(n.TEXTURE_2D,Y,D,q.width,q.height)}for(let q=0,te=ee.length;q<te;q++)V=ee[q],ne?W&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,m,F,V):t.texImage2D(n.TEXTURE_2D,q,D,m,F,V);P.generateMipmaps=!1}else if(ne){if(B){let q=qe(Ee);t.texStorage2D(n.TEXTURE_2D,Y,D,q.width,q.height)}W&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,m,F,Ee)}else t.texImage2D(n.TEXTURE_2D,0,D,m,F,Ee);y(P)&&p(ye),Ze.__version=me.version,P.onUpdate&&P.onUpdate(P)}X.__version=P.version}function ue(X,P,le){if(P.image.length!==6)return;let ye=Re(X,P),Se=P.source;t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+le);let me=i.get(Se);if(Se.version!==me.__version||ye===!0){t.activeTexture(n.TEXTURE0+le);let Ze=Tt.getPrimaries(Tt.workingColorSpace),De=P.colorSpace===Xi?null:Tt.getPrimaries(P.colorSpace),Oe=P.colorSpace===Xi||Ze===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let pt=P.isCompressedTexture||P.image[0].isCompressedTexture,Ee=P.image[0]&&P.image[0].isDataTexture,m=[];for(let te=0;te<6;te++)!pt&&!Ee?m[te]=_(P.image[te],!0,s.maxCubemapSize):m[te]=Ee?P.image[te].image:P.image[te],m[te]=Et(P,m[te]);let F=m[0],D=r.convert(P.format,P.colorSpace),V=r.convert(P.type),ee=b(P.internalFormat,D,V,P.colorSpace),ne=P.isVideoTexture!==!0,B=me.__version===void 0||ye===!0,W=Se.dataReady,Y=R(P,F);Ie(n.TEXTURE_CUBE_MAP,P);let q;if(pt){ne&&B&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Y,ee,F.width,F.height);for(let te=0;te<6;te++){q=m[te].mipmaps;for(let ae=0;ae<q.length;ae++){let Q=q[ae];P.format!==ti?D!==null?ne?W&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ae,0,0,Q.width,Q.height,D,Q.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ae,ee,Q.width,Q.height,0,Q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ae,0,0,Q.width,Q.height,D,V,Q.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ae,ee,Q.width,Q.height,0,D,V,Q.data)}}}else{if(q=P.mipmaps,ne&&B){q.length>0&&Y++;let te=qe(m[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Y,ee,te.width,te.height)}for(let te=0;te<6;te++)if(Ee){ne?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,m[te].width,m[te].height,D,V,m[te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ee,m[te].width,m[te].height,0,D,V,m[te].data);for(let ae=0;ae<q.length;ae++){let ge=q[ae].image[te].image;ne?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ae+1,0,0,ge.width,ge.height,D,V,ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ae+1,ee,ge.width,ge.height,0,D,V,ge.data)}}else{ne?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,D,V,m[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ee,D,V,m[te]);for(let ae=0;ae<q.length;ae++){let Q=q[ae];ne?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ae+1,0,0,D,V,Q.image[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ae+1,ee,D,V,Q.image[te])}}}y(P)&&p(n.TEXTURE_CUBE_MAP),me.__version=Se.version,P.onUpdate&&P.onUpdate(P)}X.__version=P.version}function we(X,P,le,ye,Se,me){let Ze=r.convert(le.format,le.colorSpace),De=r.convert(le.type),Oe=b(le.internalFormat,Ze,De,le.colorSpace),pt=i.get(P),Ee=i.get(le);if(Ee.__renderTarget=P,!pt.__hasExternalTextures){let m=Math.max(1,P.width>>me),F=Math.max(1,P.height>>me);Se===n.TEXTURE_3D||Se===n.TEXTURE_2D_ARRAY?t.texImage3D(Se,me,Oe,m,F,P.depth,0,Ze,De,null):t.texImage2D(Se,me,Oe,m,F,0,Ze,De,null)}t.bindFramebuffer(n.FRAMEBUFFER,X),st(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,Se,Ee.__webglTexture,0,$e(P)):(Se===n.TEXTURE_2D||Se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ye,Se,Ee.__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function be(X,P,le){if(n.bindRenderbuffer(n.RENDERBUFFER,X),P.depthBuffer){let ye=P.depthTexture,Se=ye&&ye.isDepthTexture?ye.type:null,me=w(P.stencilBuffer,Se),Ze=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=$e(P);st(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De,me,P.width,P.height):le?n.renderbufferStorageMultisample(n.RENDERBUFFER,De,me,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,me,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ze,n.RENDERBUFFER,X)}else{let ye=P.textures;for(let Se=0;Se<ye.length;Se++){let me=ye[Se],Ze=r.convert(me.format,me.colorSpace),De=r.convert(me.type),Oe=b(me.internalFormat,Ze,De,me.colorSpace),pt=$e(P);le&&st(P)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,Oe,P.width,P.height):st(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,Oe,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,Oe,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Xe(X,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,X),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ye=i.get(P.depthTexture);ye.__renderTarget=P,(!ye.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),J(P.depthTexture,0);let Se=ye.__webglTexture,me=$e(P);if(P.depthTexture.format===Ps)st(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Se,0,me):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Se,0);else if(P.depthTexture.format===Us)st(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Se,0,me):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Se,0);else throw new Error("Unknown depthTexture format")}function ze(X){let P=i.get(X),le=X.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==X.depthTexture){let ye=X.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),ye){let Se=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,ye.removeEventListener("dispose",Se)};ye.addEventListener("dispose",Se),P.__depthDisposeCallback=Se}P.__boundDepthTexture=ye}if(X.depthTexture&&!P.__autoAllocateDepthBuffer){if(le)throw new Error("target.depthTexture not supported in Cube render targets");Xe(P.__webglFramebuffer,X)}else if(le){P.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[ye]),P.__webglDepthbuffer[ye]===void 0)P.__webglDepthbuffer[ye]=n.createRenderbuffer(),be(P.__webglDepthbuffer[ye],X,!1);else{let Se=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=P.__webglDepthbuffer[ye];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,me)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),be(P.__webglDepthbuffer,X,!1);else{let ye=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Se),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,Se)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ae(X,P,le){let ye=i.get(X);P!==void 0&&we(ye.__webglFramebuffer,X,X.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),le!==void 0&&ze(X)}function Le(X){let P=X.texture,le=i.get(X),ye=i.get(P);X.addEventListener("dispose",I);let Se=X.textures,me=X.isWebGLCubeRenderTarget===!0,Ze=Se.length>1;if(Ze||(ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture()),ye.__version=P.version,o.memory.textures++),me){le.__webglFramebuffer=[];for(let De=0;De<6;De++)if(P.mipmaps&&P.mipmaps.length>0){le.__webglFramebuffer[De]=[];for(let Oe=0;Oe<P.mipmaps.length;Oe++)le.__webglFramebuffer[De][Oe]=n.createFramebuffer()}else le.__webglFramebuffer[De]=n.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){le.__webglFramebuffer=[];for(let De=0;De<P.mipmaps.length;De++)le.__webglFramebuffer[De]=n.createFramebuffer()}else le.__webglFramebuffer=n.createFramebuffer();if(Ze)for(let De=0,Oe=Se.length;De<Oe;De++){let pt=i.get(Se[De]);pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture(),o.memory.textures++)}if(X.samples>0&&st(X)===!1){le.__webglMultisampledFramebuffer=n.createFramebuffer(),le.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,le.__webglMultisampledFramebuffer);for(let De=0;De<Se.length;De++){let Oe=Se[De];le.__webglColorRenderbuffer[De]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,le.__webglColorRenderbuffer[De]);let pt=r.convert(Oe.format,Oe.colorSpace),Ee=r.convert(Oe.type),m=b(Oe.internalFormat,pt,Ee,Oe.colorSpace,X.isXRRenderTarget===!0),F=$e(X);n.renderbufferStorageMultisample(n.RENDERBUFFER,F,m,X.width,X.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,le.__webglColorRenderbuffer[De])}n.bindRenderbuffer(n.RENDERBUFFER,null),X.depthBuffer&&(le.__webglDepthRenderbuffer=n.createRenderbuffer(),be(le.__webglDepthRenderbuffer,X,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,ye.__webglTexture),Ie(n.TEXTURE_CUBE_MAP,P);for(let De=0;De<6;De++)if(P.mipmaps&&P.mipmaps.length>0)for(let Oe=0;Oe<P.mipmaps.length;Oe++)we(le.__webglFramebuffer[De][Oe],X,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+De,Oe);else we(le.__webglFramebuffer[De],X,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+De,0);y(P)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ze){for(let De=0,Oe=Se.length;De<Oe;De++){let pt=Se[De],Ee=i.get(pt);t.bindTexture(n.TEXTURE_2D,Ee.__webglTexture),Ie(n.TEXTURE_2D,pt),we(le.__webglFramebuffer,X,pt,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,0),y(pt)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let De=n.TEXTURE_2D;if((X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(De=X.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(De,ye.__webglTexture),Ie(De,P),P.mipmaps&&P.mipmaps.length>0)for(let Oe=0;Oe<P.mipmaps.length;Oe++)we(le.__webglFramebuffer[Oe],X,P,n.COLOR_ATTACHMENT0,De,Oe);else we(le.__webglFramebuffer,X,P,n.COLOR_ATTACHMENT0,De,0);y(P)&&p(De),t.unbindTexture()}X.depthBuffer&&ze(X)}function Ge(X){let P=X.textures;for(let le=0,ye=P.length;le<ye;le++){let Se=P[le];if(y(Se)){let me=A(X),Ze=i.get(Se).__webglTexture;t.bindTexture(me,Ze),p(me),t.unbindTexture()}}}let rt=[],$=[];function it(X){if(X.samples>0){if(st(X)===!1){let P=X.textures,le=X.width,ye=X.height,Se=n.COLOR_BUFFER_BIT,me=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ze=i.get(X),De=P.length>1;if(De)for(let Oe=0;Oe<P.length;Oe++)t.bindFramebuffer(n.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let Oe=0;Oe<P.length;Oe++){if(X.resolveDepthBuffer&&(X.depthBuffer&&(Se|=n.DEPTH_BUFFER_BIT),X.stencilBuffer&&X.resolveStencilBuffer&&(Se|=n.STENCIL_BUFFER_BIT)),De){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ze.__webglColorRenderbuffer[Oe]);let pt=i.get(P[Oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pt,0)}n.blitFramebuffer(0,0,le,ye,0,0,le,ye,Se,n.NEAREST),c===!0&&(rt.length=0,$.length=0,rt.push(n.COLOR_ATTACHMENT0+Oe),X.depthBuffer&&X.resolveDepthBuffer===!1&&(rt.push(me),$.push(me),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,$)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,rt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),De)for(let Oe=0;Oe<P.length;Oe++){t.bindFramebuffer(n.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,Ze.__webglColorRenderbuffer[Oe]);let pt=i.get(P[Oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,pt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer)}else if(X.depthBuffer&&X.resolveDepthBuffer===!1&&c){let P=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function $e(X){return Math.min(s.maxSamples,X.samples)}function st(X){let P=i.get(X);return X.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function ke(X){let P=o.render.frame;f.get(X)!==P&&(f.set(X,P),X.update())}function Et(X,P){let le=X.colorSpace,ye=X.format,Se=X.type;return X.isCompressedTexture===!0||X.isVideoTexture===!0||le!==Ns&&le!==Xi&&(Tt.getTransfer(le)===Lt?(ye!==ti||Se!==Ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",le)),P}function qe(X){return typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement?(u.width=X.naturalWidth||X.width,u.height=X.naturalHeight||X.height):typeof VideoFrame<"u"&&X instanceof VideoFrame?(u.width=X.displayWidth,u.height=X.displayHeight):(u.width=X.width,u.height=X.height),u}this.allocateTextureUnit=C,this.resetTextureUnits=O,this.setTexture2D=J,this.setTexture2DArray=T,this.setTexture3D=H,this.setTextureCube=Z,this.rebindTextures=Ae,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=we,this.useMultisampledRTT=st}function mx(n,e){function t(i,s=Xi){let r,o=Tt.getTransfer(s);if(i===Ti)return n.UNSIGNED_BYTE;if(i===Cl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Rl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Th)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sh)return n.BYTE;if(i===wh)return n.SHORT;if(i===Br)return n.UNSIGNED_SHORT;if(i===Al)return n.INT;if(i===ls)return n.UNSIGNED_INT;if(i===ui)return n.FLOAT;if(i===kr)return n.HALF_FLOAT;if(i===Eh)return n.ALPHA;if(i===Ah)return n.RGB;if(i===ti)return n.RGBA;if(i===Ch)return n.LUMINANCE;if(i===Rh)return n.LUMINANCE_ALPHA;if(i===Ps)return n.DEPTH_COMPONENT;if(i===Us)return n.DEPTH_STENCIL;if(i===Il)return n.RED;if(i===Pl)return n.RED_INTEGER;if(i===Ih)return n.RG;if(i===Ll)return n.RG_INTEGER;if(i===Dl)return n.RGBA_INTEGER;if(i===Wo||i===Xo||i===Go||i===qo)if(o===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ul||i===Nl||i===Fl||i===zl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ol||i===Bl||i===kl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ol||i===Bl)return o===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===kl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Vl||i===Hl||i===Wl||i===Xl||i===Gl||i===ql||i===Yl||i===Zl||i===Jl||i===Kl||i===$l||i===jl||i===Ql||i===ec)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ql)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$l)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ql)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ec)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yo||i===tc||i===nc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Yo)return o===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ph||i===ic||i===sc||i===rc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Yo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===sc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var gx={type:"move"},Ko=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ki,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ki,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ki,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(let _ of e.hand.values()){let y=t.getJointPose(_,i),p=this._getHandJoint(u,_);y!==null&&(p.matrix.fromArray(y.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=y.radius),p.visible=y!==null}let f=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=f.position.distanceTo(h.position),g=.02,x=.005;u.inputState.pinching&&d>g+x?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=g-x&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ki;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},xx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yx=`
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

}`,jh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Un,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Zn({vertexShader:xx,fragmentShader:yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new jt(new Vn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qh=class extends Bi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,u=null,f=null,h=null,d=null,g=null,x=null,_=new jh,y=t.getContextAttributes(),p=null,A=null,b=[],w=[],R=new lt,z=null,I=new _n;I.viewport=new Pt;let U=new _n;U.viewport=new Pt;let M=[I,U],l=new gl,S=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let ue=b[se];return ue===void 0&&(ue=new Ko,b[se]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(se){let ue=b[se];return ue===void 0&&(ue=new Ko,b[se]=ue),ue.getGripSpace()},this.getHand=function(se){let ue=b[se];return ue===void 0&&(ue=new Ko,b[se]=ue),ue.getHandSpace()};function C(se){let ue=w.indexOf(se.inputSource);if(ue===-1)return;let we=b[ue];we!==void 0&&(we.update(se.inputSource,se.frame,u||o),we.dispatchEvent({type:se.type,data:se.inputSource}))}function k(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",J);for(let se=0;se<b.length;se++){let ue=w[se];ue!==null&&(w[se]=null,b[se].disconnect(ue))}S=null,O=null,_.reset(),e.setRenderTarget(p),g=null,d=null,h=null,s=null,A=null,Re.stop(),i.isPresenting=!1,e.setPixelRatio(z),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){a=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(se){u=se},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",k),s.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await t.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(R),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let we=null,be=null,Xe=null;y.depth&&(Xe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=y.stencil?Us:Ps,be=y.stencil?Gs:ls);let ze={colorFormat:t.RGBA8,depthFormat:Xe,scaleFactor:r};h=new XRWebGLBinding(s,t),d=h.createProjectionLayer(ze),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),A=new Mi(d.textureWidth,d.textureHeight,{format:ti,type:Ti,depthTexture:new Do(d.textureWidth,d.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{let we={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),A=new Mi(g.framebufferWidth,g.framebufferHeight,{format:ti,type:Ti,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}A.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await s.requestReferenceSpace(a),Re.setContext(s),Re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function J(se){for(let ue=0;ue<se.removed.length;ue++){let we=se.removed[ue],be=w.indexOf(we);be>=0&&(w[be]=null,b[be].disconnect(we))}for(let ue=0;ue<se.added.length;ue++){let we=se.added[ue],be=w.indexOf(we);if(be===-1){for(let ze=0;ze<b.length;ze++)if(ze>=w.length){w.push(we),be=ze;break}else if(w[ze]===null){w[ze]=we,be=ze;break}if(be===-1)break}let Xe=b[be];Xe&&Xe.connect(we)}}let T=new j,H=new j;function Z(se,ue,we){T.setFromMatrixPosition(ue.matrixWorld),H.setFromMatrixPosition(we.matrixWorld);let be=T.distanceTo(H),Xe=ue.projectionMatrix.elements,ze=we.projectionMatrix.elements,Ae=Xe[14]/(Xe[10]-1),Le=Xe[14]/(Xe[10]+1),Ge=(Xe[9]+1)/Xe[5],rt=(Xe[9]-1)/Xe[5],$=(Xe[8]-1)/Xe[0],it=(ze[8]+1)/ze[0],$e=Ae*$,st=Ae*it,ke=be/(-$+it),Et=ke*-$;if(ue.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(Et),se.translateZ(ke),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),Xe[10]===-1)se.projectionMatrix.copy(ue.projectionMatrix),se.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{let qe=Ae+ke,X=Le+ke,P=$e-Et,le=st+(be-Et),ye=Ge*Le/X*qe,Se=rt*Le/X*qe;se.projectionMatrix.makePerspective(P,le,ye,Se,qe,X),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function de(se,ue){ue===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(ue.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let ue=se.near,we=se.far;_.texture!==null&&(_.depthNear>0&&(ue=_.depthNear),_.depthFar>0&&(we=_.depthFar)),l.near=U.near=I.near=ue,l.far=U.far=I.far=we,(S!==l.near||O!==l.far)&&(s.updateRenderState({depthNear:l.near,depthFar:l.far}),S=l.near,O=l.far),I.layers.mask=se.layers.mask|2,U.layers.mask=se.layers.mask|4,l.layers.mask=I.layers.mask|U.layers.mask;let be=se.parent,Xe=l.cameras;de(l,be);for(let ze=0;ze<Xe.length;ze++)de(Xe[ze],be);Xe.length===2?Z(l,I,U):l.projectionMatrix.copy(I.projectionMatrix),pe(se,l,be)};function pe(se,ue,we){we===null?se.matrix.copy(ue.matrixWorld):(se.matrix.copy(we.matrixWorld),se.matrix.invert(),se.matrix.multiply(ue.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(ue.projectionMatrix),se.projectionMatrixInverse.copy(ue.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=Ya*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return l},this.getFoveation=function(){if(!(d===null&&g===null))return c},this.setFoveation=function(se){c=se,d!==null&&(d.fixedFoveation=se),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=se)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(l)};let ve=null;function Ie(se,ue){if(f=ue.getViewerPose(u||o),x=ue,f!==null){let we=f.views;g!==null&&(e.setRenderTargetFramebuffer(A,g.framebuffer),e.setRenderTarget(A));let be=!1;we.length!==l.cameras.length&&(l.cameras.length=0,be=!0);for(let ze=0;ze<we.length;ze++){let Ae=we[ze],Le=null;if(g!==null)Le=g.getViewport(Ae);else{let rt=h.getViewSubImage(d,Ae);Le=rt.viewport,ze===0&&(e.setRenderTargetTextures(A,rt.colorTexture,d.ignoreDepthValues?void 0:rt.depthStencilTexture),e.setRenderTarget(A))}let Ge=M[ze];Ge===void 0&&(Ge=new _n,Ge.layers.enable(ze),Ge.viewport=new Pt,M[ze]=Ge),Ge.matrix.fromArray(Ae.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(Ae.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(Le.x,Le.y,Le.width,Le.height),ze===0&&(l.matrix.copy(Ge.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale)),be===!0&&l.cameras.push(Ge)}let Xe=s.enabledFeatures;if(Xe&&Xe.includes("depth-sensing")){let ze=h.getDepthInformation(we[0]);ze&&ze.isValid&&ze.texture&&_.init(e,ze,s.renderState)}}for(let we=0;we<b.length;we++){let be=w[we],Xe=b[we];be!==null&&Xe!==void 0&&Xe.update(be,ue,u||o)}ve&&ve(se,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),x=null}let Re=new Sd;Re.setAnimationLoop(Ie),this.setAnimationLoop=function(se){ve=se},this.dispose=function(){}}},Js=new sn,vx=new Rt;function _x(n,e){function t(y,p){y.matrixAutoUpdate===!0&&y.updateMatrix(),p.value.copy(y.matrix)}function i(y,p){p.color.getRGB(y.fogColor.value,Fh(n)),p.isFog?(y.fogNear.value=p.near,y.fogFar.value=p.far):p.isFogExp2&&(y.fogDensity.value=p.density)}function s(y,p,A,b,w){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(y,p):p.isMeshToonMaterial?(r(y,p),h(y,p)):p.isMeshPhongMaterial?(r(y,p),f(y,p)):p.isMeshStandardMaterial?(r(y,p),d(y,p),p.isMeshPhysicalMaterial&&g(y,p,w)):p.isMeshMatcapMaterial?(r(y,p),x(y,p)):p.isMeshDepthMaterial?r(y,p):p.isMeshDistanceMaterial?(r(y,p),_(y,p)):p.isMeshNormalMaterial?r(y,p):p.isLineBasicMaterial?(o(y,p),p.isLineDashedMaterial&&a(y,p)):p.isPointsMaterial?c(y,p,A,b):p.isSpriteMaterial?u(y,p):p.isShadowMaterial?(y.color.value.copy(p.color),y.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(y,p){y.opacity.value=p.opacity,p.color&&y.diffuse.value.copy(p.color),p.emissive&&y.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(y.map.value=p.map,t(p.map,y.mapTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.bumpMap&&(y.bumpMap.value=p.bumpMap,t(p.bumpMap,y.bumpMapTransform),y.bumpScale.value=p.bumpScale,p.side===wn&&(y.bumpScale.value*=-1)),p.normalMap&&(y.normalMap.value=p.normalMap,t(p.normalMap,y.normalMapTransform),y.normalScale.value.copy(p.normalScale),p.side===wn&&y.normalScale.value.negate()),p.displacementMap&&(y.displacementMap.value=p.displacementMap,t(p.displacementMap,y.displacementMapTransform),y.displacementScale.value=p.displacementScale,y.displacementBias.value=p.displacementBias),p.emissiveMap&&(y.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,y.emissiveMapTransform)),p.specularMap&&(y.specularMap.value=p.specularMap,t(p.specularMap,y.specularMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest);let A=e.get(p),b=A.envMap,w=A.envMapRotation;b&&(y.envMap.value=b,Js.copy(w),Js.x*=-1,Js.y*=-1,Js.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),y.envMapRotation.value.setFromMatrix4(vx.makeRotationFromEuler(Js)),y.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=p.reflectivity,y.ior.value=p.ior,y.refractionRatio.value=p.refractionRatio),p.lightMap&&(y.lightMap.value=p.lightMap,y.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,y.lightMapTransform)),p.aoMap&&(y.aoMap.value=p.aoMap,y.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,y.aoMapTransform))}function o(y,p){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,p.map&&(y.map.value=p.map,t(p.map,y.mapTransform))}function a(y,p){y.dashSize.value=p.dashSize,y.totalSize.value=p.dashSize+p.gapSize,y.scale.value=p.scale}function c(y,p,A,b){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,y.size.value=p.size*A,y.scale.value=b*.5,p.map&&(y.map.value=p.map,t(p.map,y.uvTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest)}function u(y,p){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,y.rotation.value=p.rotation,p.map&&(y.map.value=p.map,t(p.map,y.mapTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest)}function f(y,p){y.specular.value.copy(p.specular),y.shininess.value=Math.max(p.shininess,1e-4)}function h(y,p){p.gradientMap&&(y.gradientMap.value=p.gradientMap)}function d(y,p){y.metalness.value=p.metalness,p.metalnessMap&&(y.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,y.metalnessMapTransform)),y.roughness.value=p.roughness,p.roughnessMap&&(y.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,y.roughnessMapTransform)),p.envMap&&(y.envMapIntensity.value=p.envMapIntensity)}function g(y,p,A){y.ior.value=p.ior,p.sheen>0&&(y.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),y.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(y.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,y.sheenColorMapTransform)),p.sheenRoughnessMap&&(y.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,y.sheenRoughnessMapTransform))),p.clearcoat>0&&(y.clearcoat.value=p.clearcoat,y.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(y.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,y.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(y.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wn&&y.clearcoatNormalScale.value.negate())),p.dispersion>0&&(y.dispersion.value=p.dispersion),p.iridescence>0&&(y.iridescence.value=p.iridescence,y.iridescenceIOR.value=p.iridescenceIOR,y.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(y.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,y.iridescenceMapTransform)),p.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),p.transmission>0&&(y.transmission.value=p.transmission,y.transmissionSamplerMap.value=A.texture,y.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(y.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,y.transmissionMapTransform)),y.thickness.value=p.thickness,p.thicknessMap&&(y.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=p.attenuationDistance,y.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(y.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(y.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=p.specularIntensity,y.specularColor.value.copy(p.specularColor),p.specularColorMap&&(y.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,y.specularColorMapTransform)),p.specularIntensityMap&&(y.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,y.specularIntensityMapTransform))}function x(y,p){p.matcap&&(y.matcap.value=p.matcap)}function _(y,p){let A=e.get(p).light;y.referencePosition.value.setFromMatrixPosition(A.matrixWorld),y.nearDistance.value=A.shadow.camera.near,y.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Mx(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,b){let w=b.program;i.uniformBlockBinding(A,w)}function u(A,b){let w=s[A.id];w===void 0&&(x(A),w=f(A),s[A.id]=w,A.addEventListener("dispose",y));let R=b.program;i.updateUBOMapping(A,R);let z=e.render.frame;r[A.id]!==z&&(d(A),r[A.id]=z)}function f(A){let b=h();A.__bindingPointIndex=b;let w=n.createBuffer(),R=A.__size,z=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,R,z),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,w),w}function h(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){let b=s[A.id],w=A.uniforms,R=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let z=0,I=w.length;z<I;z++){let U=Array.isArray(w[z])?w[z]:[w[z]];for(let M=0,l=U.length;M<l;M++){let S=U[M];if(g(S,z,M,R)===!0){let O=S.__offset,C=Array.isArray(S.value)?S.value:[S.value],k=0;for(let J=0;J<C.length;J++){let T=C[J],H=_(T);typeof T=="number"||typeof T=="boolean"?(S.__data[0]=T,n.bufferSubData(n.UNIFORM_BUFFER,O+k,S.__data)):T.isMatrix3?(S.__data[0]=T.elements[0],S.__data[1]=T.elements[1],S.__data[2]=T.elements[2],S.__data[3]=0,S.__data[4]=T.elements[3],S.__data[5]=T.elements[4],S.__data[6]=T.elements[5],S.__data[7]=0,S.__data[8]=T.elements[6],S.__data[9]=T.elements[7],S.__data[10]=T.elements[8],S.__data[11]=0):(T.toArray(S.__data,k),k+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,S.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(A,b,w,R){let z=A.value,I=b+"_"+w;if(R[I]===void 0)return typeof z=="number"||typeof z=="boolean"?R[I]=z:R[I]=z.clone(),!0;{let U=R[I];if(typeof z=="number"||typeof z=="boolean"){if(U!==z)return R[I]=z,!0}else if(U.equals(z)===!1)return U.copy(z),!0}return!1}function x(A){let b=A.uniforms,w=0,R=16;for(let I=0,U=b.length;I<U;I++){let M=Array.isArray(b[I])?b[I]:[b[I]];for(let l=0,S=M.length;l<S;l++){let O=M[l],C=Array.isArray(O.value)?O.value:[O.value];for(let k=0,J=C.length;k<J;k++){let T=C[k],H=_(T),Z=w%R,de=Z%H.boundary,pe=Z+de;w+=de,pe!==0&&R-pe<H.storage&&(w+=R-pe),O.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=w,w+=H.storage}}}let z=w%R;return z>0&&(w+=R-z),A.__size=w,A.__cache={},this}function _(A){let b={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(b.boundary=4,b.storage=4):A.isVector2?(b.boundary=8,b.storage=8):A.isVector3||A.isColor?(b.boundary=16,b.storage=12):A.isVector4?(b.boundary=16,b.storage=16):A.isMatrix3?(b.boundary=48,b.storage=48):A.isMatrix4?(b.boundary=64,b.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),b}function y(A){let b=A.target;b.removeEventListener("dispose",y);let w=o.indexOf(b.__bindingPointIndex);o.splice(w,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let A in s)n.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:u,dispose:p}}var hc=class{constructor(e={}){let{canvas:t=qf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let x=new Uint32Array(4),_=new Int32Array(4),y=null,p=null,A=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this.toneMapping=Wi,this.toneMappingExposure=1;let w=this,R=!1,z=0,I=0,U=null,M=-1,l=null,S=new Pt,O=new Pt,C=null,k=new Ke(0),J=0,T=t.width,H=t.height,Z=1,de=null,pe=null,ve=new Pt(0,0,T,H),Ie=new Pt(0,0,T,H),Re=!1,se=new Ur,ue=!1,we=!1;this.transmissionResolutionScale=1;let be=new Rt,Xe=new Rt,ze=new j,Ae=new Pt,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function rt(){return U===null?Z:1}let $=i;function it(N,ie){return t.getContext(N,ie)}try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",ae,!1),t.addEventListener("webglcontextcreationerror",Q,!1),$===null){let ie="webgl2";if($=it(ie,N),$===null)throw it(ie)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let $e,st,ke,Et,qe,X,P,le,ye,Se,me,Ze,De,Oe,pt,Ee,m,F,D,V,ee,ne,B,W;function Y(){$e=new Og($),$e.init(),ne=new mx($,$e),st=new Lg($,$e,e,ne),ke=new dx($,$e),st.reverseDepthBuffer&&d&&ke.buffers.depth.setReversed(!0),Et=new Vg($),qe=new ex,X=new px($,$e,ke,qe,st,ne,Et),P=new Ug(w),le=new zg(w),ye=new Zp($),B=new Ig($,ye),Se=new Bg($,ye,Et,B),me=new Wg($,Se,ye,Et),D=new Hg($,st,X),Ee=new Dg(qe),Ze=new Q1(w,P,le,$e,st,B,Ee),De=new _x(w,qe),Oe=new nx,pt=new lx($e),F=new Rg(w,P,le,ke,me,g,c),m=new ux(w,me,st),W=new Mx($,Et,st,ke),V=new Pg($,$e,Et),ee=new kg($,$e,Et),Et.programs=Ze.programs,w.capabilities=st,w.extensions=$e,w.properties=qe,w.renderLists=Oe,w.shadowMap=m,w.state=ke,w.info=Et}Y();let q=new Qh(w,$);this.xr=q,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let N=$e.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=$e.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(N){N!==void 0&&(Z=N,this.setSize(T,H,!1))},this.getSize=function(N){return N.set(T,H)},this.setSize=function(N,ie,ce=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}T=N,H=ie,t.width=Math.floor(N*Z),t.height=Math.floor(ie*Z),ce===!0&&(t.style.width=N+"px",t.style.height=ie+"px"),this.setViewport(0,0,N,ie)},this.getDrawingBufferSize=function(N){return N.set(T*Z,H*Z).floor()},this.setDrawingBufferSize=function(N,ie,ce){T=N,H=ie,Z=ce,t.width=Math.floor(N*ce),t.height=Math.floor(ie*ce),this.setViewport(0,0,N,ie)},this.getCurrentViewport=function(N){return N.copy(S)},this.getViewport=function(N){return N.copy(ve)},this.setViewport=function(N,ie,ce,fe){N.isVector4?ve.set(N.x,N.y,N.z,N.w):ve.set(N,ie,ce,fe),ke.viewport(S.copy(ve).multiplyScalar(Z).round())},this.getScissor=function(N){return N.copy(Ie)},this.setScissor=function(N,ie,ce,fe){N.isVector4?Ie.set(N.x,N.y,N.z,N.w):Ie.set(N,ie,ce,fe),ke.scissor(O.copy(Ie).multiplyScalar(Z).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(N){ke.setScissorTest(Re=N)},this.setOpaqueSort=function(N){de=N},this.setTransparentSort=function(N){pe=N},this.getClearColor=function(N){return N.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor.apply(F,arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha.apply(F,arguments)},this.clear=function(N=!0,ie=!0,ce=!0){let fe=0;if(N){let re=!1;if(U!==null){let Te=U.texture.format;re=Te===Dl||Te===Ll||Te===Pl}if(re){let Te=U.texture.type,Ne=Te===Ti||Te===ls||Te===Br||Te===Gs||Te===Cl||Te===Rl,We=F.getClearColor(),Ve=F.getClearAlpha(),nt=We.r,Qe=We.g,je=We.b;Ne?(x[0]=nt,x[1]=Qe,x[2]=je,x[3]=Ve,$.clearBufferuiv($.COLOR,0,x)):(_[0]=nt,_[1]=Qe,_[2]=je,_[3]=Ve,$.clearBufferiv($.COLOR,0,_))}else fe|=$.COLOR_BUFFER_BIT}ie&&(fe|=$.DEPTH_BUFFER_BIT),ce&&(fe|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",Q,!1),F.dispose(),Oe.dispose(),pt.dispose(),qe.dispose(),P.dispose(),le.dispose(),me.dispose(),B.dispose(),W.dispose(),Ze.dispose(),q.dispose(),q.removeEventListener("sessionstart",xi),q.removeEventListener("sessionend",_s),In.stop()};function te(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ae(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let N=Et.autoReset,ie=m.enabled,ce=m.autoUpdate,fe=m.needsUpdate,re=m.type;Y(),Et.autoReset=N,m.enabled=ie,m.autoUpdate=ce,m.needsUpdate=fe,m.type=re}function Q(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function ge(N){let ie=N.target;ie.removeEventListener("dispose",ge),Ue(ie)}function Ue(N){xe(N),qe.remove(N)}function xe(N){let ie=qe.get(N).programs;ie!==void 0&&(ie.forEach(function(ce){Ze.releaseProgram(ce)}),N.isShaderMaterial&&Ze.releaseShaderCache(N))}this.renderBufferDirect=function(N,ie,ce,fe,re,Te){ie===null&&(ie=Le);let Ne=re.isMesh&&re.matrixWorld.determinant()<0,We=ws(N,ie,ce,fe,re);ke.setMaterial(fe,Ne);let Ve=ce.index,nt=1;if(fe.wireframe===!0){if(Ve=Se.getWireframeAttribute(ce),Ve===void 0)return;nt=2}let Qe=ce.drawRange,je=ce.attributes.position,vt=Qe.start*nt,bt=(Qe.start+Qe.count)*nt;Te!==null&&(vt=Math.max(vt,Te.start*nt),bt=Math.min(bt,(Te.start+Te.count)*nt)),Ve!==null?(vt=Math.max(vt,0),bt=Math.min(bt,Ve.count)):je!=null&&(vt=Math.max(vt,0),bt=Math.min(bt,je.count));let Kt=bt-vt;if(Kt<0||Kt===1/0)return;B.setup(re,fe,We,ce,Ve);let zt,xt=V;if(Ve!==null&&(zt=ye.get(Ve),xt=ee,xt.setIndex(zt)),re.isMesh)fe.wireframe===!0?(ke.setLineWidth(fe.wireframeLinewidth*rt()),xt.setMode($.LINES)):xt.setMode($.TRIANGLES);else if(re.isLine){let et=fe.linewidth;et===void 0&&(et=1),ke.setLineWidth(et*rt()),re.isLineSegments?xt.setMode($.LINES):re.isLineLoop?xt.setMode($.LINE_LOOP):xt.setMode($.LINE_STRIP)}else re.isPoints?xt.setMode($.POINTS):re.isSprite&&xt.setMode($.TRIANGLES);if(re.isBatchedMesh)if(re._multiDrawInstances!==null)xt.renderMultiDrawInstances(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount,re._multiDrawInstances);else if($e.get("WEBGL_multi_draw"))xt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let et=re._multiDrawStarts,ln=re._multiDrawCounts,Ct=re._multiDrawCount,Ln=Ve?ye.get(Ve).bytesPerElement:1,Ri=qe.get(fe).currentProgram.getUniforms();for(let v=0;v<Ct;v++)Ri.setValue($,"_gl_DrawID",v),xt.render(et[v]/Ln,ln[v])}else if(re.isInstancedMesh)xt.renderInstances(vt,Kt,re.count);else if(ce.isInstancedBufferGeometry){let et=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,ln=Math.min(ce.instanceCount,et);xt.renderInstances(vt,Kt,ln)}else xt.render(vt,Kt)};function He(N,ie,ce){N.transparent===!0&&N.side===un&&N.forceSinglePass===!1?(N.side=wn,N.needsUpdate=!0,Ss(N,ie,ce),N.side=Oi,N.needsUpdate=!0,Ss(N,ie,ce),N.side=un):Ss(N,ie,ce)}this.compile=function(N,ie,ce=null){ce===null&&(ce=N),p=pt.get(ce),p.init(ie),b.push(p),ce.traverseVisible(function(re){re.isLight&&re.layers.test(ie.layers)&&(p.pushLight(re),re.castShadow&&p.pushShadow(re))}),N!==ce&&N.traverseVisible(function(re){re.isLight&&re.layers.test(ie.layers)&&(p.pushLight(re),re.castShadow&&p.pushShadow(re))}),p.setupLights();let fe=new Set;return N.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let Te=re.material;if(Te)if(Array.isArray(Te))for(let Ne=0;Ne<Te.length;Ne++){let We=Te[Ne];He(We,ce,re),fe.add(We)}else He(Te,ce,re),fe.add(Te)}),b.pop(),p=null,fe},this.compileAsync=function(N,ie,ce=null){let fe=this.compile(N,ie,ce);return new Promise(re=>{function Te(){if(fe.forEach(function(Ne){qe.get(Ne).currentProgram.isReady()&&fe.delete(Ne)}),fe.size===0){re(N);return}setTimeout(Te,10)}$e.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let tt=null;function At(N){tt&&tt(N)}function xi(){In.stop()}function _s(){In.start()}let In=new Sd;In.setAnimationLoop(At),typeof self<"u"&&In.setContext(self),this.setAnimationLoop=function(N){tt=N,q.setAnimationLoop(N),N===null?In.stop():In.start()},q.addEventListener("sessionstart",xi),q.addEventListener("sessionend",_s),this.render=function(N,ie){if(ie!==void 0&&ie.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ie.parent===null&&ie.matrixWorldAutoUpdate===!0&&ie.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(ie),ie=q.getCamera()),N.isScene===!0&&N.onBeforeRender(w,N,ie,U),p=pt.get(N,b.length),p.init(ie),b.push(p),Xe.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),se.setFromProjectionMatrix(Xe),we=this.localClippingEnabled,ue=Ee.init(this.clippingPlanes,we),y=Oe.get(N,A.length),y.init(),A.push(y),q.enabled===!0&&q.isPresenting===!0){let Te=w.xr.getDepthSensingMesh();Te!==null&&Ms(Te,ie,-1/0,w.sortObjects)}Ms(N,ie,0,w.sortObjects),y.finish(),w.sortObjects===!0&&y.sort(de,pe),Ge=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Ge&&F.addToRenderList(y,N),this.info.render.frame++,ue===!0&&Ee.beginShadows();let ce=p.state.shadowsArray;m.render(ce,N,ie),ue===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let fe=y.opaque,re=y.transmissive;if(p.setupLights(),ie.isArrayCamera){let Te=ie.cameras;if(re.length>0)for(let Ne=0,We=Te.length;Ne<We;Ne++){let Ve=Te[Ne];Mn(fe,re,N,Ve)}Ge&&F.render(N);for(let Ne=0,We=Te.length;Ne<We;Ne++){let Ve=Te[Ne];Ft(y,N,Ve,Ve.viewport)}}else re.length>0&&Mn(fe,re,N,ie),Ge&&F.render(N),Ft(y,N,ie);U!==null&&I===0&&(X.updateMultisampleRenderTarget(U),X.updateRenderTargetMipmap(U)),N.isScene===!0&&N.onAfterRender(w,N,ie),B.resetDefaultState(),M=-1,l=null,b.pop(),b.length>0?(p=b[b.length-1],ue===!0&&Ee.setGlobalState(w.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?y=A[A.length-1]:y=null};function Ms(N,ie,ce,fe){if(N.visible===!1)return;if(N.layers.test(ie.layers)){if(N.isGroup)ce=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(ie);else if(N.isLight)p.pushLight(N),N.castShadow&&p.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||se.intersectsSprite(N)){fe&&Ae.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Xe);let Ne=me.update(N),We=N.material;We.visible&&y.push(N,Ne,We,ce,Ae.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||se.intersectsObject(N))){let Ne=me.update(N),We=N.material;if(fe&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Ae.copy(N.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Ae.copy(Ne.boundingSphere.center)),Ae.applyMatrix4(N.matrixWorld).applyMatrix4(Xe)),Array.isArray(We)){let Ve=Ne.groups;for(let nt=0,Qe=Ve.length;nt<Qe;nt++){let je=Ve[nt],vt=We[je.materialIndex];vt&&vt.visible&&y.push(N,Ne,vt,ce,Ae.z,je)}}else We.visible&&y.push(N,Ne,We,ce,Ae.z,null)}}let Te=N.children;for(let Ne=0,We=Te.length;Ne<We;Ne++)Ms(Te[Ne],ie,ce,fe)}function Ft(N,ie,ce,fe){let re=N.opaque,Te=N.transmissive,Ne=N.transparent;p.setupLightsView(ce),ue===!0&&Ee.setGlobalState(w.clippingPlanes,ce),fe&&ke.viewport(S.copy(fe)),re.length>0&&Pn(re,ie,ce),Te.length>0&&Pn(Te,ie,ce),Ne.length>0&&Pn(Ne,ie,ce),ke.buffers.depth.setTest(!0),ke.buffers.depth.setMask(!0),ke.buffers.color.setMask(!0),ke.setPolygonOffset(!1)}function Mn(N,ie,ce,fe){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[fe.id]===void 0&&(p.state.transmissionRenderTarget[fe.id]=new Mi(1,1,{generateMipmaps:!0,type:$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float")?kr:Ti,minFilter:as,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Tt.workingColorSpace}));let Te=p.state.transmissionRenderTarget[fe.id],Ne=fe.viewport||S;Te.setSize(Ne.z*w.transmissionResolutionScale,Ne.w*w.transmissionResolutionScale);let We=w.getRenderTarget();w.setRenderTarget(Te),w.getClearColor(k),J=w.getClearAlpha(),J<1&&w.setClearColor(16777215,.5),w.clear(),Ge&&F.render(ce);let Ve=w.toneMapping;w.toneMapping=Wi;let nt=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),p.setupLightsView(fe),ue===!0&&Ee.setGlobalState(w.clippingPlanes,fe),Pn(N,ce,fe),X.updateMultisampleRenderTarget(Te),X.updateRenderTargetMipmap(Te),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let je=0,vt=ie.length;je<vt;je++){let bt=ie[je],Kt=bt.object,zt=bt.geometry,xt=bt.material,et=bt.group;if(xt.side===un&&Kt.layers.test(fe.layers)){let ln=xt.side;xt.side=wn,xt.needsUpdate=!0,bs(Kt,ce,fe,zt,xt,et),xt.side=ln,xt.needsUpdate=!0,Qe=!0}}Qe===!0&&(X.updateMultisampleRenderTarget(Te),X.updateRenderTargetMipmap(Te))}w.setRenderTarget(We),w.setClearColor(k,J),nt!==void 0&&(fe.viewport=nt),w.toneMapping=Ve}function Pn(N,ie,ce){let fe=ie.isScene===!0?ie.overrideMaterial:null;for(let re=0,Te=N.length;re<Te;re++){let Ne=N[re],We=Ne.object,Ve=Ne.geometry,nt=fe===null?Ne.material:fe,Qe=Ne.group;We.layers.test(ce.layers)&&bs(We,ie,ce,Ve,nt,Qe)}}function bs(N,ie,ce,fe,re,Te){N.onBeforeRender(w,ie,ce,fe,re,Te),N.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),re.onBeforeRender(w,ie,ce,fe,N,Te),re.transparent===!0&&re.side===un&&re.forceSinglePass===!1?(re.side=wn,re.needsUpdate=!0,w.renderBufferDirect(ce,ie,fe,re,N,Te),re.side=Oi,re.needsUpdate=!0,w.renderBufferDirect(ce,ie,fe,re,N,Te),re.side=un):w.renderBufferDirect(ce,ie,fe,re,N,Te),N.onAfterRender(w,ie,ce,fe,re,Te)}function Ss(N,ie,ce){ie.isScene!==!0&&(ie=Le);let fe=qe.get(N),re=p.state.lights,Te=p.state.shadowsArray,Ne=re.state.version,We=Ze.getParameters(N,re.state,Te,ie,ce),Ve=Ze.getProgramCacheKey(We),nt=fe.programs;fe.environment=N.isMeshStandardMaterial?ie.environment:null,fe.fog=ie.fog,fe.envMap=(N.isMeshStandardMaterial?le:P).get(N.envMap||fe.environment),fe.envMapRotation=fe.environment!==null&&N.envMap===null?ie.environmentRotation:N.envMapRotation,nt===void 0&&(N.addEventListener("dispose",ge),nt=new Map,fe.programs=nt);let Qe=nt.get(Ve);if(Qe!==void 0){if(fe.currentProgram===Qe&&fe.lightsStateVersion===Ne)return da(N,We),Qe}else We.uniforms=Ze.getUniforms(N),N.onBeforeCompile(We,w),Qe=Ze.acquireProgram(We,Ve),nt.set(Ve,Qe),fe.uniforms=We.uniforms;let je=fe.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(je.clippingPlanes=Ee.uniform),da(N,We),fe.needsLights=io(N),fe.lightsStateVersion=Ne,fe.needsLights&&(je.ambientLightColor.value=re.state.ambient,je.lightProbe.value=re.state.probe,je.directionalLights.value=re.state.directional,je.directionalLightShadows.value=re.state.directionalShadow,je.spotLights.value=re.state.spot,je.spotLightShadows.value=re.state.spotShadow,je.rectAreaLights.value=re.state.rectArea,je.ltc_1.value=re.state.rectAreaLTC1,je.ltc_2.value=re.state.rectAreaLTC2,je.pointLights.value=re.state.point,je.pointLightShadows.value=re.state.pointShadow,je.hemisphereLights.value=re.state.hemi,je.directionalShadowMap.value=re.state.directionalShadowMap,je.directionalShadowMatrix.value=re.state.directionalShadowMatrix,je.spotShadowMap.value=re.state.spotShadowMap,je.spotLightMatrix.value=re.state.spotLightMatrix,je.spotLightMap.value=re.state.spotLightMap,je.pointShadowMap.value=re.state.pointShadowMap,je.pointShadowMatrix.value=re.state.pointShadowMatrix),fe.currentProgram=Qe,fe.uniformsList=null,Qe}function no(N){if(N.uniformsList===null){let ie=N.currentProgram.getUniforms();N.uniformsList=Wr.seqWithValue(ie.seq,N.uniforms)}return N.uniformsList}function da(N,ie){let ce=qe.get(N);ce.outputColorSpace=ie.outputColorSpace,ce.batching=ie.batching,ce.batchingColor=ie.batchingColor,ce.instancing=ie.instancing,ce.instancingColor=ie.instancingColor,ce.instancingMorph=ie.instancingMorph,ce.skinning=ie.skinning,ce.morphTargets=ie.morphTargets,ce.morphNormals=ie.morphNormals,ce.morphColors=ie.morphColors,ce.morphTargetsCount=ie.morphTargetsCount,ce.numClippingPlanes=ie.numClippingPlanes,ce.numIntersection=ie.numClipIntersection,ce.vertexAlphas=ie.vertexAlphas,ce.vertexTangents=ie.vertexTangents,ce.toneMapping=ie.toneMapping}function ws(N,ie,ce,fe,re){ie.isScene!==!0&&(ie=Le),X.resetTextureUnits();let Te=ie.fog,Ne=fe.isMeshStandardMaterial?ie.environment:null,We=U===null?w.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ns,Ve=(fe.isMeshStandardMaterial?le:P).get(fe.envMap||Ne),nt=fe.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,Qe=!!ce.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),je=!!ce.morphAttributes.position,vt=!!ce.morphAttributes.normal,bt=!!ce.morphAttributes.color,Kt=Wi;fe.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Kt=w.toneMapping);let zt=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,xt=zt!==void 0?zt.length:0,et=qe.get(fe),ln=p.state.lights;if(ue===!0&&(we===!0||N!==l)){let oe=N===l&&fe.id===M;Ee.setState(fe,N,oe)}let Ct=!1;fe.version===et.__version?(et.needsLights&&et.lightsStateVersion!==ln.state.version||et.outputColorSpace!==We||re.isBatchedMesh&&et.batching===!1||!re.isBatchedMesh&&et.batching===!0||re.isBatchedMesh&&et.batchingColor===!0&&re.colorTexture===null||re.isBatchedMesh&&et.batchingColor===!1&&re.colorTexture!==null||re.isInstancedMesh&&et.instancing===!1||!re.isInstancedMesh&&et.instancing===!0||re.isSkinnedMesh&&et.skinning===!1||!re.isSkinnedMesh&&et.skinning===!0||re.isInstancedMesh&&et.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&et.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&et.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&et.instancingMorph===!1&&re.morphTexture!==null||et.envMap!==Ve||fe.fog===!0&&et.fog!==Te||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==Ee.numPlanes||et.numIntersection!==Ee.numIntersection)||et.vertexAlphas!==nt||et.vertexTangents!==Qe||et.morphTargets!==je||et.morphNormals!==vt||et.morphColors!==bt||et.toneMapping!==Kt||et.morphTargetsCount!==xt)&&(Ct=!0):(Ct=!0,et.__version=fe.version);let Ln=et.currentProgram;Ct===!0&&(Ln=Ss(fe,ie,re));let Ri=!1,v=!1,E=!1,L=Ln.getUniforms(),G=et.uniforms;if(ke.useProgram(Ln.program)&&(Ri=!0,v=!0,E=!0),fe.id!==M&&(M=fe.id,v=!0),Ri||l!==N){ke.buffers.depth.getReversed()?(be.copy(N.projectionMatrix),Zf(be),Jf(be),L.setValue($,"projectionMatrix",be)):L.setValue($,"projectionMatrix",N.projectionMatrix),L.setValue($,"viewMatrix",N.matrixWorldInverse);let _e=L.map.cameraPosition;_e!==void 0&&_e.setValue($,ze.setFromMatrixPosition(N.matrixWorld)),st.logarithmicDepthBuffer&&L.setValue($,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&L.setValue($,"isOrthographic",N.isOrthographicCamera===!0),l!==N&&(l=N,v=!0,E=!0)}if(re.isSkinnedMesh){L.setOptional($,re,"bindMatrix"),L.setOptional($,re,"bindMatrixInverse");let oe=re.skeleton;oe&&(oe.boneTexture===null&&oe.computeBoneTexture(),L.setValue($,"boneTexture",oe.boneTexture,X))}re.isBatchedMesh&&(L.setOptional($,re,"batchingTexture"),L.setValue($,"batchingTexture",re._matricesTexture,X),L.setOptional($,re,"batchingIdTexture"),L.setValue($,"batchingIdTexture",re._indirectTexture,X),L.setOptional($,re,"batchingColorTexture"),re._colorsTexture!==null&&L.setValue($,"batchingColorTexture",re._colorsTexture,X));let K=ce.morphAttributes;if((K.position!==void 0||K.normal!==void 0||K.color!==void 0)&&D.update(re,ce,Ln),(v||et.receiveShadow!==re.receiveShadow)&&(et.receiveShadow=re.receiveShadow,L.setValue($,"receiveShadow",re.receiveShadow)),fe.isMeshGouraudMaterial&&fe.envMap!==null&&(G.envMap.value=Ve,G.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),fe.isMeshStandardMaterial&&fe.envMap===null&&ie.environment!==null&&(G.envMapIntensity.value=ie.environmentIntensity),v&&(L.setValue($,"toneMappingExposure",w.toneMappingExposure),et.needsLights&&wt(G,E),Te&&fe.fog===!0&&De.refreshFogUniforms(G,Te),De.refreshMaterialUniforms(G,fe,Z,H,p.state.transmissionRenderTarget[N.id]),Wr.upload($,no(et),G,X)),fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(Wr.upload($,no(et),G,X),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&L.setValue($,"center",re.center),L.setValue($,"modelViewMatrix",re.modelViewMatrix),L.setValue($,"normalMatrix",re.normalMatrix),L.setValue($,"modelMatrix",re.matrixWorld),fe.isShaderMaterial||fe.isRawShaderMaterial){let oe=fe.uniformsGroups;for(let _e=0,Pe=oe.length;_e<Pe;_e++){let Me=oe[_e];W.update(Me,Ln),W.bind(Me,Ln)}}return Ln}function wt(N,ie){N.ambientLightColor.needsUpdate=ie,N.lightProbe.needsUpdate=ie,N.directionalLights.needsUpdate=ie,N.directionalLightShadows.needsUpdate=ie,N.pointLights.needsUpdate=ie,N.pointLightShadows.needsUpdate=ie,N.spotLights.needsUpdate=ie,N.spotLightShadows.needsUpdate=ie,N.rectAreaLights.needsUpdate=ie,N.hemisphereLights.needsUpdate=ie}function io(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(N,ie,ce){qe.get(N.texture).__webglTexture=ie,qe.get(N.depthTexture).__webglTexture=ce;let fe=qe.get(N);fe.__hasExternalTextures=!0,fe.__autoAllocateDepthBuffer=ce===void 0,fe.__autoAllocateDepthBuffer||$e.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),fe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,ie){let ce=qe.get(N);ce.__webglFramebuffer=ie,ce.__useDefaultFramebuffer=ie===void 0};let Ts=$.createFramebuffer();this.setRenderTarget=function(N,ie=0,ce=0){U=N,z=ie,I=ce;let fe=!0,re=null,Te=!1,Ne=!1;if(N){let Ve=qe.get(N);if(Ve.__useDefaultFramebuffer!==void 0)ke.bindFramebuffer($.FRAMEBUFFER,null),fe=!1;else if(Ve.__webglFramebuffer===void 0)X.setupRenderTarget(N);else if(Ve.__hasExternalTextures)X.rebindTextures(N,qe.get(N.texture).__webglTexture,qe.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let je=N.depthTexture;if(Ve.__boundDepthTexture!==je){if(je!==null&&qe.has(je)&&(N.width!==je.image.width||N.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(N)}}let nt=N.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(Ne=!0);let Qe=qe.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Qe[ie])?re=Qe[ie][ce]:re=Qe[ie],Te=!0):N.samples>0&&X.useMultisampledRTT(N)===!1?re=qe.get(N).__webglMultisampledFramebuffer:Array.isArray(Qe)?re=Qe[ce]:re=Qe,S.copy(N.viewport),O.copy(N.scissor),C=N.scissorTest}else S.copy(ve).multiplyScalar(Z).floor(),O.copy(Ie).multiplyScalar(Z).floor(),C=Re;if(ce!==0&&(re=Ts),ke.bindFramebuffer($.FRAMEBUFFER,re)&&fe&&ke.drawBuffers(N,re),ke.viewport(S),ke.scissor(O),ke.setScissorTest(C),Te){let Ve=qe.get(N.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ve.__webglTexture,ce)}else if(Ne){let Ve=qe.get(N.texture),nt=ie;$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ve.__webglTexture,ce,nt)}else if(N!==null&&ce!==0){let Ve=qe.get(N.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Ve.__webglTexture,ce)}M=-1},this.readRenderTargetPixels=function(N,ie,ce,fe,re,Te,Ne){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=qe.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ne!==void 0&&(We=We[Ne]),We){ke.bindFramebuffer($.FRAMEBUFFER,We);try{let Ve=N.texture,nt=Ve.format,Qe=Ve.type;if(!st.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ie>=0&&ie<=N.width-fe&&ce>=0&&ce<=N.height-re&&$.readPixels(ie,ce,fe,re,ne.convert(nt),ne.convert(Qe),Te)}finally{let Ve=U!==null?qe.get(U).__webglFramebuffer:null;ke.bindFramebuffer($.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(N,ie,ce,fe,re,Te,Ne){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=qe.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ne!==void 0&&(We=We[Ne]),We){let Ve=N.texture,nt=Ve.format,Qe=Ve.type;if(!st.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ie>=0&&ie<=N.width-fe&&ce>=0&&ce<=N.height-re){ke.bindFramebuffer($.FRAMEBUFFER,We);let je=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,je),$.bufferData($.PIXEL_PACK_BUFFER,Te.byteLength,$.STREAM_READ),$.readPixels(ie,ce,fe,re,ne.convert(nt),ne.convert(Qe),0);let vt=U!==null?qe.get(U).__webglFramebuffer:null;ke.bindFramebuffer($.FRAMEBUFFER,vt);let bt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Yf($,bt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,je),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Te),$.deleteBuffer(je),$.deleteSync(bt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,ie=null,ce=0){N.isTexture!==!0&&(qs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ie=arguments[0]||null,N=arguments[1]);let fe=Math.pow(2,-ce),re=Math.floor(N.image.width*fe),Te=Math.floor(N.image.height*fe),Ne=ie!==null?ie.x:0,We=ie!==null?ie.y:0;X.setTexture2D(N,0),$.copyTexSubImage2D($.TEXTURE_2D,ce,0,0,Ne,We,re,Te),ke.unbindTexture()};let pa=$.createFramebuffer(),so=$.createFramebuffer();this.copyTextureToTexture=function(N,ie,ce=null,fe=null,re=0,Te=null){N.isTexture!==!0&&(qs("WebGLRenderer: copyTextureToTexture function signature has changed."),fe=arguments[0]||null,N=arguments[1],ie=arguments[2],Te=arguments[3]||0,ce=null),Te===null&&(re!==0?(qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=re,re=0):Te=0);let Ne,We,Ve,nt,Qe,je,vt,bt,Kt,zt=N.isCompressedTexture?N.mipmaps[Te]:N.image;if(ce!==null)Ne=ce.max.x-ce.min.x,We=ce.max.y-ce.min.y,Ve=ce.isBox3?ce.max.z-ce.min.z:1,nt=ce.min.x,Qe=ce.min.y,je=ce.isBox3?ce.min.z:0;else{let K=Math.pow(2,-re);Ne=Math.floor(zt.width*K),We=Math.floor(zt.height*K),N.isDataArrayTexture?Ve=zt.depth:N.isData3DTexture?Ve=Math.floor(zt.depth*K):Ve=1,nt=0,Qe=0,je=0}fe!==null?(vt=fe.x,bt=fe.y,Kt=fe.z):(vt=0,bt=0,Kt=0);let xt=ne.convert(ie.format),et=ne.convert(ie.type),ln;ie.isData3DTexture?(X.setTexture3D(ie,0),ln=$.TEXTURE_3D):ie.isDataArrayTexture||ie.isCompressedArrayTexture?(X.setTexture2DArray(ie,0),ln=$.TEXTURE_2D_ARRAY):(X.setTexture2D(ie,0),ln=$.TEXTURE_2D),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,ie.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,ie.unpackAlignment);let Ct=$.getParameter($.UNPACK_ROW_LENGTH),Ln=$.getParameter($.UNPACK_IMAGE_HEIGHT),Ri=$.getParameter($.UNPACK_SKIP_PIXELS),v=$.getParameter($.UNPACK_SKIP_ROWS),E=$.getParameter($.UNPACK_SKIP_IMAGES);$.pixelStorei($.UNPACK_ROW_LENGTH,zt.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,zt.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,nt),$.pixelStorei($.UNPACK_SKIP_ROWS,Qe),$.pixelStorei($.UNPACK_SKIP_IMAGES,je);let L=N.isDataArrayTexture||N.isData3DTexture,G=ie.isDataArrayTexture||ie.isData3DTexture;if(N.isDepthTexture){let K=qe.get(N),oe=qe.get(ie),_e=qe.get(K.__renderTarget),Pe=qe.get(oe.__renderTarget);ke.bindFramebuffer($.READ_FRAMEBUFFER,_e.__webglFramebuffer),ke.bindFramebuffer($.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Me=0;Me<Ve;Me++)L&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,qe.get(N).__webglTexture,re,je+Me),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,qe.get(ie).__webglTexture,Te,Kt+Me)),$.blitFramebuffer(nt,Qe,Ne,We,vt,bt,Ne,We,$.DEPTH_BUFFER_BIT,$.NEAREST);ke.bindFramebuffer($.READ_FRAMEBUFFER,null),ke.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(re!==0||N.isRenderTargetTexture||qe.has(N)){let K=qe.get(N),oe=qe.get(ie);ke.bindFramebuffer($.READ_FRAMEBUFFER,pa),ke.bindFramebuffer($.DRAW_FRAMEBUFFER,so);for(let _e=0;_e<Ve;_e++)L?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,K.__webglTexture,re,je+_e):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,K.__webglTexture,re),G?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,oe.__webglTexture,Te,Kt+_e):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,oe.__webglTexture,Te),re!==0?$.blitFramebuffer(nt,Qe,Ne,We,vt,bt,Ne,We,$.COLOR_BUFFER_BIT,$.NEAREST):G?$.copyTexSubImage3D(ln,Te,vt,bt,Kt+_e,nt,Qe,Ne,We):$.copyTexSubImage2D(ln,Te,vt,bt,nt,Qe,Ne,We);ke.bindFramebuffer($.READ_FRAMEBUFFER,null),ke.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else G?N.isDataTexture||N.isData3DTexture?$.texSubImage3D(ln,Te,vt,bt,Kt,Ne,We,Ve,xt,et,zt.data):ie.isCompressedArrayTexture?$.compressedTexSubImage3D(ln,Te,vt,bt,Kt,Ne,We,Ve,xt,zt.data):$.texSubImage3D(ln,Te,vt,bt,Kt,Ne,We,Ve,xt,et,zt):N.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Te,vt,bt,Ne,We,xt,et,zt.data):N.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Te,vt,bt,zt.width,zt.height,xt,zt.data):$.texSubImage2D($.TEXTURE_2D,Te,vt,bt,Ne,We,xt,et,zt);$.pixelStorei($.UNPACK_ROW_LENGTH,Ct),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ln),$.pixelStorei($.UNPACK_SKIP_PIXELS,Ri),$.pixelStorei($.UNPACK_SKIP_ROWS,v),$.pixelStorei($.UNPACK_SKIP_IMAGES,E),Te===0&&ie.generateMipmaps&&$.generateMipmap(ln),ke.unbindTexture()},this.copyTextureToTexture3D=function(N,ie,ce=null,fe=null,re=0){return N.isTexture!==!0&&(qs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ce=arguments[0]||null,fe=arguments[1]||null,N=arguments[2],ie=arguments[3],re=arguments[4]||0),qs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,ie,ce,fe,re)},this.initRenderTarget=function(N){qe.get(N).__webglFramebuffer===void 0&&X.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?X.setTextureCube(N,0):N.isData3DTexture?X.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?X.setTexture2DArray(N,0):X.setTexture2D(N,0),ke.unbindTexture()},this.resetState=function(){z=0,I=0,U=null,ke.reset(),B.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}};function Cd(n){let e=1001,t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,i=v=>v[Math.floor(v.length*t())],{sin:s,cos:r,PI:o,abs:a,hypot:c,max:u,min:f,floor:h}=Math,d=v=>u(0,f(1,v)),g=v=>d(v)**2*(3-2*d(v)),x=[[0,0,"Downtown",13,104],[-222,35,"Arcade Mall",11,80],[266,-42,"Refinery",14,85],[-252,-224,"Oak Park",26,100],[-460,-470,"Alpine Resort",89,93],[500,55,"Cargo Port",5,85],[-415,454,"Airfield",14,173],[182,-250,"High Works",25,76],[-501,-80,"Pine Camp",31,79],[25,428,"Train Yard",15,98],[258,350,"Stadium",12,82],[-100,-450,"Farmland",39,115],[-70,244,"Riverside",5,61],[514,415,"Quarry",9,78],[460,-449,"Observatory",112,78]].map(([v,E,L,G,K])=>({x:v,z:E,name:L,y:G,rad:K})),_=[],y=[],p=[],A=[],b=[],w=v=>153+s(.008*v)*16+s(.018*v)*6,R=(...v)=>_.push(v.map(E=>typeof E=="number"?[x[E].x,x[E].z]:E));R(4,[-290,-364],3,1,[-222,210],6),R(8,[-363,-75],1,[-100,0],0,2,[404,55],5),R(4,[-532,-286],8,[-501,142],[-595,276],[-595,454],6,[-210,454],9,10,13),R(4,11,[40,-480],14,[515,-245],5,[479,101],[479,201],[495,290],13),R(11,[-30,-250],[0,-130],0,[0,247],9),R(3,[-70,-250],7,[370,-248],14),R(7,[266,-158],2,[266,255],10),R([-222,210],12,[0,247],[184,257],[266,255],[495,290]),R(3,[-368,-257],8),R(9,[90,568],[378,566],13);function z(v,E){let L=a(E-w(v)),K=19+(s(.013*v+.008*E)*r(.02*E)*9+s(v*.033)*r(E*.051)*2.1)+u(0,-E-200)*.13+g((u(a(v),a(E))-593)/195)*(78+50*s(E*.025+v*.016)+25*r(E*.033-v*.02));for(let oe of x){let _e=c(v-oe.x,E-oe.z)-oe.rad;if(_e<0){K=oe.y;break}_e<122&&(K+=(oe.y-K)*g(1-_e/122))}return v>-599&&v<-222&&E>340&&E<510&&(K=14),L<70&&(K=f(K,1.5+(L-15)*.31+u(0,L-37)**2*.018)),u(0,K)}let I=800,U=400,M=2*I/U,l=new Float32Array((U+1)**2);for(let v=0;v<=U;v++)for(let E=0;E<=U;E++)l[v*(U+1)+E]=z(E*M-I,v*M-I);function S(v,E){let L=d((v+I)/1600)*U,G=d((E+I)/1600)*U,K=f(U-1,h(L)),oe=f(U-1,h(G)),_e=oe*(U+1)+K,Pe=L-K,Me=G-oe;return Pe+Me<=1?l[_e]*(1-Pe-Me)+l[_e+1]*Pe+l[_e+U+1]*Me:l[_e+U+2]*(Pe+Me-1)+l[_e+1]*(1-Me)+l[_e+U+1]*(1-Pe)}let O=(v,E)=>S(v,E)<2,C=new Map,k=[],J=new Set,T=new Map;function H(v,E){let L=h(v.x1/12),G=h(v.z1/12),K=h(v.x2/12),oe=h(v.z2/12);for(let _e=L;_e<=K;_e++)for(let Pe=G;Pe<=oe;Pe++){let Me=_e*1024+Pe,Ce=C.get(Me);if(Ce||C.set(Me,Ce=[]),E)Ce.push(v);else{let Be=Ce.indexOf(v);Be>=0&&Ce.splice(Be,1)}}}function Z(v,E,L,G,K,oe,_e="wall",Pe=1/0){let Me={x1:v-G/2,x2:v+G/2,y1:E-K/2,y2:E+K/2,z1:L-oe/2,z2:L+oe/2,kind:_e,hp:Pe,hp0:Pe};return H(Me,!0),Me}let de=v=>(v.dead=!1,J.add(v),H(v,!0),v.cells={x1:v.x1,x2:v.x2,z1:v.z1,z2:v.z2},v);function pe(v){let E=v.cells;if(E)for(let L=h(E.x1/12);L<=h(E.x2/12);L++)for(let G=h(E.z1/12);G<=h(E.z2/12);G++){let K=C.get(L*1024+G),oe=K?.indexOf(v);oe>=0&&K.splice(oe,1)}}function ve(v){pe(v),v.dead||de(v)}let Ie=0;function Re(v,E,L=0){++Ie;let G=[],K=v-L,oe=v+L,_e=E-L,Pe=E+L;for(let Me=h(K/12);Me<=h(oe/12);Me++)for(let Ce=h(_e/12);Ce<=h(Pe/12);Ce++){let Be=C.get(Me*1024+Ce);if(Be)for(let ot=0;ot<Be.length;ot++){let St=Be[ot];!St.dead&&St._visit!==Ie&&St.x1<=oe&&St.x2>=K&&St.z1<=Pe&&St.z2>=_e&&(St._visit=Ie,G.push(St))}}return G}function se(v,E,L=1/0){let G=S(v,E),K=C.get(h(v/12)*1024+h(E/12));if(K)for(let oe of K)!oe.dead&&v>=oe.x1&&v<=oe.x2&&E>=oe.z1&&E<=oe.z2&&oe.y2<=L&&oe.y2>G&&(G=oe.y2);return G}function ue(v){if(v.ride||v.zip||v.ladder)return!1;let E=(v.eye||1.62)+.15,L=Ce=>Ce.y2>v.y+.39&&Ce.y1<v.y+E,G=(Ce,Be)=>Re(Ce,Be,.2949).some(L);if(!G(v.x,v.z))return!1;let K=[v.x],oe=[v.z];for(let Ce of Re(v.x,v.z,1.9))if(L(Ce)){for(let Be of[Ce.x1-.299,Ce.x2+.299])a(v.x-Be)<1.9&&K.push(Be);for(let Be of[Ce.z1-.299,Ce.z2+.299])a(v.z-Be)<1.9&&oe.push(Be)}let _e=1.9**2,Pe=v.x,Me=v.z;for(let Ce of K)for(let Be of oe){let ot=(v.x-Ce)**2+(v.z-Be)**2;ot>=_e||!ot||G(Ce,Be)||(_e=ot,Pe=Ce,Me=Be)}return Pe===v.x&&Me===v.z?!1:(v.x=Pe,v.z=Me,v.vx=v.vz=0,v.stuck=0,!0)}function we(v,E){if(v.dead=E,!!v.parts)for(let[L,G]of v.parts){let K=L.mesh.instanceMatrix;K.array[G*16+15]=E?0:1,E?(v.saved??=[],v.saved.push(K.array.slice(G*16,G*16+16)),K.array.fill(0,G*16,G*16+16)):(K.array.set(v.saved.shift(),G*16),K.array[G*16+15]=1),K.needsUpdate=!0}}function be(v){v.dead||(J.has(v)?(v.dead=!0,pe(v),J.delete(v)):(k.push(v),we(v,!0)))}function Xe(){for(let v of k)we(v,!1);k.length=0;for(let v of J)pe(v);J.clear();for(let v of C.values())for(let E of v)E.hp=E.hp0}let ze=(v,E=v)=>{let L=document.createElement("canvas");return L.width=v,L.height=E,L.getContext("2d")};function Ae(v,E=!1){let L=new Jn(v.canvas);return L.colorSpace=nn,E&&(L.wrapS=L.wrapT=Cr),L.anisotropy=4,L}let Le=ze(4096),Ge=4096/1600;Le.scale(Ge,Ge),Le.translate(800,800);let rt=Le.createImageData(4096,4096),$=new Uint32Array(rt.data.buffer);for(let v=0;v<4096;v+=4)for(let E=0;E<4096;E+=4){let L=E/Ge-I,G=v/Ge-I,K=S(L,G),oe=a(S(L+3,G)-K)+a(S(L,G+3)-K),_e=s(L*.025+s(G*.042))*r(G*.04+L*.03)+.58*r(.077*L)*r(.16*G),[Pe,Me,Ce]=K<4?[161,148,113]:oe>3.3?[112,110,101]:K>112?[175,180,174]:K>55?[93,107,76]:[133+_e*17,142+_e*6,86+_e*5];for(let Be=0;Be<4;Be++)for(let ot=0;ot<4;ot++){let St=(t()-.5)*18+_e*8;$[(v+Be)*4096+E+ot]=4278190080|Ce+St<<16|Me+St<<8|Pe+St}}Le.putImageData(rt,0,0);function it(v,E,L,G,K){Le.fillStyle=K,Le.fillRect(v-L/2,E-G/2,L,G)}for(let v of[0,1,2,5,7,9,10,12,13,14]){let E=x[v];it(E.x,E.z,E.rad*1.52,E.rad*1.42,v===13?"#a4927e":v===10?"#667d42":"#878a87")}for(let v=-2;v<=2;v++){it(-100+38*v,-450,36,130,i(["#948338","#879247","#adb051","#b39252"]));for(let E=0;E<16;E++)it(-117+38*v+E*2.2,-450,.45,130,"#68593399")}function $e(v,E,L,G=[]){Le.beginPath(),v.forEach(([K,oe],_e)=>_e?Le.lineTo(K,oe):Le.moveTo(K,oe)),Le.strokeStyle=E,Le.lineWidth=L,Le.lineJoin="round",Le.setLineDash(G),Le.stroke()}for(let v of _)$e(v,"#a39e8c",13);for(let v of _)$e(v,"#ded5b8",9.3);for(let v of _)$e(v,"#494c4e",8.6);for(let v of _)$e(v,"#efd28f",.36,[4,4.5]);for(let v of[-75,-39,39,75])$e([[v,-75],[v,75]],"#474d52",7),$e([[-75,v],[75,v]],"#474d52",7);it(-415,391,365,29,"#434549"),$e([[-588,391],[-242,391]],"#eff0ed",.8,[7,7]);for(let v of[-1,1])for(let E=-4;E<=4;E++)it(-415+v*155,391+E*2.5,17,1.2,"#f8efdb");function st(v,E,L,G,K=.44){Le.save(),Le.translate(v,E),Le.scale(L,G);let oe=Le.createRadialGradient(0,0,.04,0,0,.65);oe.addColorStop(0,"rgba(18,22,26,"+K+")"),oe.addColorStop(1,"rgba(19,25,34,0)"),Le.fillStyle=oe,Le.fillRect(-.7,-.7,1.4,1.4),Le.restore()}let ke=ze(256),Et=ke.createImageData(256,256);for(let v=0;v<65536;v++){let E=198+h(t()*57);Et.data.set([E,E,E,255],4*v)}ke.putImageData(Et,0,0);for(let v=0;v<1300;v++)ke.fillStyle=t()<.5?"#00000012":"#ffffff40",ke.fillRect(256*t(),256*t(),t()*7,t()*2);let qe=Ae(ke,!0),X=Ae(Le),P=new Vn(1600,1600,U,U);P.rotateX(-o/2);for(let v=0;v<l.length;v++)P.attributes.position.setY(v,l[v]);P.computeVertexNormals();let le,ye,Se;function me(v,E,L,G){let K=Math.round((v+I)/48)*12,oe=Math.round((E+I)/48)*12,_e=L>175?0:G>=2?44:32;if(le===K&&ye===oe&&Se===_e)return;le=K,ye=oe,Se=_e;let Pe=U+1,Me=P.index.array,Ce=0,Be=(mt,yt,qt)=>{Me[Ce++]=mt,Me[Ce++]=yt,Me[Ce++]=qt};function ot(mt,yt){let qt=mt+yt*Pe,ri=qt+yt;Be(mt,qt,mt+yt),Be(qt,ri,mt+yt)}function St(mt,yt,qt,ri){if(ri)for(let gn=0;gn<4;gn++)Be(mt,yt+qt*gn,yt+qt*(gn+1));else Be(mt,yt,yt+4*qt)}for(let mt=0;mt<U;mt+=4)for(let yt=0;yt<U;yt+=4){let qt=mt+yt*Pe,ri=a(mt+2-K),gn=a(yt+2-oe);if(ri<_e&&gn<_e)for(let xn=0;xn<4;xn++)for(let $t=0;$t<4;$t++)ot(qt+xn+Pe*$t,1);else if(_e&&ri<=_e+2&&gn<=_e+2){let xn=qt+2+2*Pe;St(xn,qt,Pe,mt===K+_e),St(xn,qt+4*Pe,1,yt+4===oe-_e),St(xn,qt+4+4*Pe,-Pe,mt+4===K-_e),St(xn,qt+4,-1,yt===oe+_e)}else ot(qt,4)}P.setDrawRange(0,Ce),P.index.clearUpdateRanges(),P.index.addUpdateRange(0,Ce),P.index.needsUpdate=!0}let Ze=new ss({map:X,roughness:1,color:16777215});Ze.onBeforeCompile=v=>{v.uniforms.grit={value:qe},v.fragmentShader=`uniform sampler2D grit;
`+v.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb*=mix(vec3(1.),texture2D(grit,vMapUv*270.).rgb*1.34,.72);`)};let De=new jt(P,Ze);De.receiveShadow=!0,n.add(De);let Oe=new Vn(1600,68,180,1);Oe.rotateX(-o/2);for(let v=0;v<Oe.attributes.position.count;v++){let E=Oe.attributes.position;E.setZ(v,E.getZ(v)+w(E.getX(v)))}let pt=new ss({color:4952987,roughness:.34,metalness:.19,transparent:!0,opacity:.92}),Ee=new jt(Oe,pt);Ee.position.y=2,n.add(Ee);let m=new Fn,F=new Kn(.5,.5,1,14),D=new Kn(0,.705,1,4);D.rotateY(o/4);let V=new Qn(.5,14,6,0,2*o,0,o/2),ee=new Os(.5,0),ne=new ss({map:qe,roughness:.78});ne.onBeforeCompile=v=>{let E=`varying vec4 panel; varying vec2 sensor;
`;v.vertexShader=E+v.vertexShader.replace("#include <uv_vertex>",`
   #include <uv_vertex>
   vec3 sc=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
   vec2 size=max(vec2(.2),mix(mix(sc.xy,sc.zy,abs(normal.x)),sc.xz,abs(normal.y)));
   panel=vec4(uv*size,size);
   sensor=vec2(abs(normal.y),step(3.5,size.x)*step(.56,size.y));
   vMapUv=panel.xy*.32;`),v.fragmentShader=E+v.fragmentShader.replace("#include <map_fragment>",`
   #include <map_fragment>
   vec2 edgeDist=min(panel.xy,panel.zw-panel.xy);
   float fade=1.-smoothstep(30.,130.,length(vViewPosition));
   float border=1.-smoothstep(.0,.21,min(edgeDist.x,edgeDist.y));
   float soil=(1.-sensor.x)*(1.-smoothstep(.0,.44,panel.y));
   vec2 panelStep=panel.xy/vec2(2.4,1.2);
   vec2 dx=max(fwidth(panelStep),vec2(.0002));
   vec2 gap=max(vec2(0.),vec2(1.)-abs(fract(panelStep+.5)-.5)/max(dx,vec2(.0035)));
   float joint=max(gap.x*min(1.,.004/dx.x),gap.y*min(1.,.004/dx.y)*sensor.x);
   float occ=1.-fade*sensor.y*(.23*border+.16*soil+.26*joint);
   diffuseColor.rgb*=occ*mix(vec3(1.),vec3(.95,.985,1.),soil);
  `)};let B=new ss({color:13169407,roughness:.14,metalness:.15,transparent:!0,opacity:.42,depthWrite:!1}),W=new Qt;function Y(v,E,L,G,K,oe,_e,Pe=0,Me=m,Ce=ne,Be=null,ot=0,St=0,mt=0){let yt=Pe===0?292:124,qt=h(v/yt+.5)*yt,ri=h(L/yt+.5)*yt,gn=[qt,ri,Pe,Me.id,Ce.id].join("/"),xn=T.get(gn);return xn||T.set(gn,xn={cx:qt,cz:ri,lod:Pe,cell:yt,shape:Me,material:Ce,mats:[],cols:[]}),W.position.set(v,E,L),W.scale.set(G,K,oe),W.rotation.set(St,ot,mt),W.updateMatrix(),Be&&(Be.parts??=[]).push([xn,xn.cols.length]),xn.mats.push(...W.matrix.elements),xn.cols.push(_e),Be}function q(v,E,L,G,K,oe,_e,Pe="wall",Me=1/0,Ce=0,Be=m){let ot=Z(v,E,L,G,K,oe,Pe,Me);return Y(v,E,L,G,K,oe,_e,Ce,Be,Pe==="glass"?B:ne,Me<1/0?ot:null)}let te=2699321,ae=5465976,Q=16249831,ge=16297517,Ue=15688490,xe=(v,E,L,G,K,oe,_e,Pe=null)=>Y(v,E,L,G,K,oe,_e,2,m,ne,Pe),He=(v,E,L,G,K,oe,_e=1)=>Y(v,E,L,G,K,G,oe,_e,F),tt=(v,E,L,G=se(E,L,S(E,L)+.23))=>y.push({type:v,x:E,z:L,y:G}),At=ze(1024,2048),xi=[],_s=[];function In(v,E,L,G,K,oe,_e="#19353d",Pe="#f6f4eb",Me=1){let Ce=Ms++,Be=Ce%4,ot=h(Ce/4);if(!(ot>=32)){At.fillStyle=_e,At.fillRect(Be*256,ot*64,256,64),At.textAlign="center",At.font="bold 36px sans-serif",At.fillStyle=Pe,At.fillText(oe,Be*256+128,ot*64+45,237);for(let[St,mt]of[[0,0],[1,0],[0,1],[0,1],[1,0],[1,1]])xi.push(v+Me*(St-.5)*G,E+(mt-.5)*K,L),_s.push((Be+.018+.964*St)/4,1-(ot+.04+.92*(1-mt))/32)}}let Ms=0,Ft=3.72,Mn=2.55,Pn=6.75;function bs(v,E,L,G=2.65,K=13017209){let oe=Z(v,E+.42,L,G,.84,1,"furniture",30);xe(v,E+.785,L,G,.11,1,K,oe);for(let _e of[-1,1])xe(v+_e*(G/2-.14),E+.36,L,.09,.78,.94,te,oe);G>1.6&&(xe(v,E+.48,L+.95,.65,.14,.56,te,oe),xe(v,E+.81,L+1.23,.62,.63,.09,3754325,oe),xe(v,E+.23,L+.95,.085,.45,.085,ae,oe),xe(v,E+.054,L+.95,.53,.05,.13,ae,oe),xe(v,E+.054,L+.95,.13,.05,.53,ae,oe),xe(v,E+1.15,L-.2,.05,.61,.12,te,oe),xe(v,E+1.27,L-.2,.91,.54,.09,te,oe),xe(v,E+1.27,L-.15,.84,.46,.014,8433092,oe),xe(v,E+.859,L+.18,.61,.04,.23,ae,oe),xe(v-.84,E+.93,L+.3,.14,.2,.13,Ue,oe))}function Ss(v,E,L,G=5796217){let K=q(v,E+.25,L,2.6,.5,.9,G,"furniture",38,2);xe(v,E+.67,L-.34,2.6,.45,.24,G,K);for(let oe of[-1,1])xe(v+1.18*oe,E+.55,L,.24,.3,.9,G,K),xe(v+.565*oe,E+.72,L-.16,1.09,.39,.13,12893342,K)}function no(v,E,L,G=4){let K=Z(v,E+1,L,2.2,2,.8,"furniture",38);for(let oe of[-1,1])xe(v+oe*1.07,E+1,L,.06,2,.8,te,K);for(let oe=0;oe<G;oe++){xe(v,E+.23+oe*.53,L,2.1,.07,.82,12490841,K);for(let _e=0;_e<4;_e++)xe(v-.73+_e*.49,E+.41+oe*.53,L,.41,.23+t()*.13,.52,i([12953719,14729110,8810331,13281369,9866100]),K)}}function da(v,E,L,G,K,oe,_e,Pe){for(let Be of[-1,1])xe(v,E+Ft-.22,L+Be*K*.25,2.5,.09,.64,ae),xe(v,E+Ft-.28,L+Be*K*.25,2.35,.04,.49,16777187);xe(v-1.9,E+Ft-.37,L,.17,.23,K-.6,ae),xe(v-1.9,E+Ft-.37,L-K*.25,.26,.32,.11,te);for(let Be of[-1,1])xe(v+2*Be,E+.023,L,.1,.018,K-.3,_e),xe(v+Be*(G/2-.19),E+.08,L,.1,.16,K-.4,te);let Me=v+G*.29,Ce=L-K*.22;if(oe==="house"||oe==="lodge"){xe(Me,E+.025,L+1.65,4.8,.014,3.65,10573638),xe(Me,E+.04,L+1.65,4.43,.012,3.28,12614485),Ss(Me,E,L+.6,_e),bs(Me,E,L+2.4,1.4);let Be=q(Me,E+.46,Ce,4.5,.92,.9,15196112,"furniture",45,2);xe(Me,E+.95,Ce,4.58,.08,1.02,te,Be),xe(Me,E+.996,Ce,1,.02,.57,ae,Be);for(let ot=0;ot<5;ot++)xe(Me-1.8+ot*.9,E+.51,Ce+.48,.86,.76,.05,10909526,Be),xe(Me-1.8+ot*.9,E+.77,Ce+.52,.27,.055,.03,te,Be);q(v-1.5,E+1.05,L-K*.35,1.3,2.1,.96,Q,"furniture",44,2)}else if(oe==="shop"||oe==="shed"||oe==="mill")if(no(Me,E,L-K*.31),no(Me,E,L),oe==="shop")bs(Me,E,L+K*.28,3.6,_e);else for(let Be=-1;Be<=1;Be++)ws(Me+Be*1.36,E,L+K*.28,.8);else{bs(Me,E,L+K*.27),bs(Me,E,Ce,2.7,11836021),Pe===0&&Ss(v-1.23,E,L-K*.34,_e);let Be=q(Me,E+1.31,L,4.15,2.62,.13,9939114,"wood",60,1);xe(Me,E+1.52,L+.085,2.57,1.16,.065,Q,Be),xe(Me,E+1.52,L+.137,2.45,1.06,.04,_e,Be);for(let ot=0;ot<4;ot++)xe(Me-.81+ot*.48,E+1.45,L+.173,.25,.18+t()*.59,.045,Q,Be)}}function ws(v,E,L,G=1.25,K=1){let oe=q(v,E+G*.5,L,1.22,G,1.22,13211486,"wood",24,K);for(let _e of[-1,1])xe(v+_e*.38,E+G*.5,L,.07,G+.04,1.25,te,oe),xe(v,E+.1,L+_e*.61,1.24,.18,.06,7362629,oe),xe(v,E+G-.1,L+_e*.61,1.24,.14,.06,8870195,oe);xe(v,E+G*.54,L+.614,.3,.22,.025,Q,oe)}function wt(v,E,L=1,G=14,K=14,oe="office",_e="",Pe=i([556166,11027755,3165793,13266728,3496025])){let Me=S(v,E)+.24,Ce=E+K/2,Be=v+G/2,ot=v-G/2,St=E-K/2,mt=L*Ft,yt=Me+mt,qt={x:v,y:Me,z:E,w:G,d:K,h:mt,doorZ:Ce,roof:yt,theme:oe,stairX:ot+Mn*.5+.15,stairStart:St+2.8,stairEnd:St+2.8+Pn};p.push(qt);let ri=i([12894133,15261904,14867404,13027521,15591126]),gn=oe==="mill"||oe==="shed"?8426391:oe==="lodge"?9720888:oe==="house"?i([13478784,15195328,9348014]):ri;st(v+2,E-2,G*1.55,K*1.5,.72),Le.fillStyle="#14213985",Le.beginPath(),Le.moveTo(ot,Ce),Le.lineTo(ot+mt*.56,St-mt*.46),Le.lineTo(Be+mt*.56,St-mt*.46),Le.lineTo(Be+mt*.56,Ce-mt*.46),Le.lineTo(Be,Ce),Le.closePath(),Le.fill(),q(v,Me-.55,E,G+.09,1.1,K+.09,8160642,"floor");let xn=oe==="frame";for(let $t=0;$t<L;$t++){let Je=Me+Ft*$t,bn=Je+Ft,Sn=qt.stairStart;q(v+Mn/2,bn-.09,E,G-Mn,.18,K,$t===L-1?10527905:12959150,"floor"),q(ot+Mn/2,bn-.09,St+1.4,Mn,.18,2.8,12959150,"floor"),q(ot+Mn/2,bn-.09,(Sn+Pn+Ce)/2,Mn,.18,Ce-Sn-Pn,12959150,"floor");let Bn=16;for(let Ot=0;Ot<Bn;Ot++){let yn=(Ot+1)*Ft/Bn;q(ot+Mn/2+.09,Je+yn-.14,Sn+(Ot+.5)*Pn/Bn,Mn-.18,.28,Pn/Bn,Ot%2?8883084:8028546,"stairs",1/0,1),xe(ot+Mn/2+.09,Je+yn+.006,Sn+Ot*Pn/Bn+.04,Mn-.18,.015,.08,Ot===0||Ot===15?ge:13028299)}Y(ot+Mn-.03,Je+Ft*.5+.85,Sn+Pn*.5,.07,.085,c(Pn,Ft),te,1,m,ne,null,0,-Math.atan2(Ft,Pn));for(let Ot=0;Ot<5;Ot++)xe(ot+Mn-.03,Je+Ft*.25*Ot+.44,Sn+Pn*.25*Ot,.06,.91,.06,te);for(let Ot of[-1,1])for(let yn of[-1,1])Y(v+Ot*(G/2-.15),Je+Ft/2,E+yn*(K/2-.15),.41,Ft,.41,Pe);if(xn){for(let Ot of[-1,1])q(v+G*.21,Je+Ft/2,E+Ot*(K/2-.25),.48,Ft,.48,9606547),q(v+Ot*(G/2-.25),Je+Ft/2,E,.48,Ft,.48,9606547);for(let Ot=0;Ot<3;Ot++)ws(v+3+Ot*1.35,Je,E+2)}else{for(let Ot of[-1,1]){let yn=E+Ot*(K/2-.11),cr=v+Ot*(G/2-.11);if(q(v,Je+Ft-.39,yn,G,.78,.22,gn),Y(v,Je+Ft-.15,yn,G+.3,.26,.31,Pe),!$t&&Ot<0){let oi=q(v,Je+1.46,yn,3.3,2.92,.12,9458232,"door",30,1);for(let Ii of[-1,1])xe(v+Ii*.81,Je+1.94,yn,1.22,.91,.15,3497833,oi),xe(v+Ii*.19,Je+1.18,yn,.08,.53,.24,14540238,oi);xe(v,Je+1.46,yn,.044,2.92,.14,te,oi)}$t&&q(v,Je+1.47,yn,3.3,2.94,.22,gn);for(let oi of[-1,1]){let Ii=v+oi*(G*.25+.825),ro=G/2-1.65;q(Ii,Je+.42,yn,ro,.84,.22,gn);for(let dp of[-1,1])q(Ii+dp*(ro*.5-.32),Je+1.89,yn,.64,2.1,.22,gn);let fp=q(Ii,Je+1.89,yn,ro-1.28,2.1,.06,9687279,"glass",1);Y(Ii,Je+1.89,yn,.075,2.1,.13,te,1,m,ne,fp),Y(Ii,Je+.82,yn,ro-1.18,.09,.36,ae,1),Y(Ii,Je+2.96,yn,ro-1.18,.1,.31,ae,1)}q(cr,Je+.52,E,.22,1.04,K,gn),q(cr,Je+Ft-.46,E,.22,.92,K,gn),Y(cr,Je+Ft-.15,E,.3,.26,K+.25,Pe);for(let oi of[-1,1])q(cr,Je+1.92,E+oi*K*.375,.22,1.76,K*.25,gn);let up=q(cr,Je+1.92,E,.06,1.76,K*.5,9488865,"glass",1);for(let oi=-1;oi<=1;oi++)Y(cr,Je+1.92,E+K*oi*.133,.13,1.76,.08,te,1,m,ne,up)}da(v,Je,E,G,K,oe,Pe,$t)}($t===0||$t===L-1||$t%2===0)&&tt("crate",v+1.95,E-1.65,Je)}if(_e&&In(v,Me+3.38,Ce+.15,Math.min(G*.72,7),.94,_e,oe==="mill"?"#983a22":"#193b43"),!xn){for(let Je of[-1,1]){let bn=v+Je*(G/2-.24);Y(bn,Me+mt*.5,Ce+.23,.125,mt,.125,5399403,1);for(let Sn=0;Sn<L;Sn++)Y(bn,Me+.63+Sn*Ft,Ce+.23,.205,.059,.2,2899270,2);Y(bn-Je*.78,Me+.45,Ce+.17,.77,.67,.25,ae,2);for(let Sn=0;Sn<4;Sn++)Y(bn-Je*.78,Me+.27+Sn*.09,Ce+.31,.58,.036,.025,te,2);L>1&&(Y(v+Je*(G*.24+.94),Me+mt-.74,Ce+.17,G*.32,.08,.78,te,1),Y(v+Je*(G*.24+.94),Me+mt-.64,Ce+.44,G*.32,.16,.08,Pe,1))}for(let Je=0;Je<L;Je++)if(v*v+E*E<9600&&In(ot+Mn+.29,Me+3.26+Je*Ft,St+.24,1.35,.54,"FL 0"+(Je+1),"#254c59"),v*v+E*E<9600&&Je===0){In(v,Me+3.22,St+.24,1.58,.36,"EXIT","#177557");let bn=Be-1.05,Sn=Ce-1.28;Y(bn,Me+.35,Sn,.71,.7,.71,9197379,2,F);for(let Bn=0;Bn<4;Bn++)Y(bn+r(Bn*1.57)*.15,Me+.96+Bn*.097,Sn+s(Bn*1.57)*.15,.49,.95,.49,Bn%2?4683591:5998156,2,ee,ne,null,0,.48*r(Bn*1.57),.48*s(Bn*1.57))}Y(v,Me+2.88,Ce+.96,5.08,.22,2.24,Pe),Y(v,Me+2.76,Ce+2.035,5.09,.16,.13,Q,1);for(let Je of[-1,1])Y(v+Je*1.82,Me+1.43,Ce,.18,2.86,.11,Pe,1),Y(v+Je*1.99,Me+2.26,Ce+.14,.17,.5,.13,16772543,1),q(v,yt+.17,E+Je*(K/2-.14),G,.34,.23,Pe,"wall",1/0,1),q(v+Je*(G/2-.14),yt+.17,E,.23,.34,K,Pe,"wall",1/0,1);let $t=q(Be-2.6,yt+.69,St+2.6,2.87,1.38,2.16,9344149,"metal",80,1);for(let Je=0;Je<6;Je++)xe(Be-2.6,yt+.32+.15*Je,St+3.69,2.55,.063,.09,te,$t);if(Y(Be-2.6,yt+1.402,St+2.6,1.78,.06,1.78,te,1,F,ne,$t),Y(Be-2.6,yt+1.46,St+2.6,1.46,.07,1.46,ae,1,F,ne,$t),oe==="lodge"||oe==="house")for(let Je of[-1,1])Y(v+Je*(G*.5-.42),yt+.28,E,1.49,.18,K+1.05,Pe,0,m,ne,null,0,0,-Je*.31),Y(v,yt+.28,E+Je*(K*.5-.42),G-1.3,.18,1.49,Pe,0,m,ne,null,Je*.31)}if(tt("crate",v+2,E+2,yt),L>=2){let $t=Be+.45,Je=E-K*.32;A.push({x:$t,z:Je,bottom:Me-.24,top:yt+.34});for(let bn of[-1,1])Y($t,Me+mt/2+.32,Je+.46*bn,.1,mt+1.1,.1,ge,1);for(let bn=0;bn<mt+.48;bn+=.38)Y($t,Me+bn,Je,.08,.07,.92,ae,1)}return qt}function io(v,E){let L=Me=>({x:Me.x,y:Me.roof+2.8,z:Me.z+3.88}),G=L(v),K=L(E);b.push({a:G,b:K});for(let Me of[G,K])Y(Me.x,Me.y-1.37,Me.z,.24,2.74,.24,ge),Y(Me.x,Me.y,Me.z,.62,.35,.5,te);let oe=K.x-G.x,_e=K.y-G.y,Pe=K.z-G.z;Y((G.x+K.x)/2,(G.y+K.y)/2,(G.z+K.z)/2,.085,.085,c(oe,_e,Pe),te,0,m,ne,null,Math.atan2(oe,Pe),-Math.atan2(_e,c(oe,Pe)))}function Ts(v,E,L,G=i([3246995,11357242,10516533,4675688])){q(v,E+1.31,L,6.1,2.62,2.55,G);for(let K of[-1,1]){for(let oe=0;oe<16;oe++)xe(v-2.82+oe*.374,E+1.32,L+K*1.286,.13,2.41,.09,G);for(let oe of[-1,1])Y(v+K*3.047,E+1.31,L+oe*.61,.073,2.55,.09,ae,1);Y(v,E+2.57,L+K*1.272,6.1,.12,.11,te,1)}}function pa(v,E,L=S(v,E)){let G=q(v,L+.47,E,3,.94,.64,14013642,"fence",55,1);for(let K=-2;K<=2;K++)Y(v+K*.55,L+.57,E,.26,.78,.653,Ue,1,m,ne,G,0,0,-.34)}function so(v,E,L=33){let G=S(v,E),K=G+L;q(v,G+1,E,5,2,5,ae);for(let oe of[-1,1])for(let _e of[-1,1])q(v+oe*1.14,G+L/2,E+_e*1.14,.35,L,.35,ge);for(let oe=2;oe<L;oe+=3){Y(v,G+oe,E,2.6,.22,2.6,ge);for(let _e of[-1,1])Y(v,G+oe+1.5,E+_e*1.14,.17,3.77,.17,ge,1,m,ne,null,0,0,_e*.65)}Y(v+9,K+.6,E,39,1.06,1.63,ge),Y(v-9,K-.4,E,4,2.5,3,ae),Y(v+2.2,K-1.07,E,2.26,2.25,2.2,Q),Y(v+2.2,K-.76,E,2.35,1.36,2.27,te),Y(v,K+3.4,E,.29,6,.29,ge);for(let oe of[-1,1])Y(v+oe*(oe>0?13:5),K+3.68,E,oe>0?26.5:11,.09,.1,te,0,m,ne,null,0,0,oe>0?-.21:.5);Y(v+18,K-8,E,.08,16,.08,te),Y(v+18,K-16,E,.74,1,.74,Ue)}let N=wt(-18,-18,5,20,19,"office","ALDER BANK",617586),ie=wt(-18,19,3,20,18,"shop","FOUNDRY",11358002),ce=wt(19,-18,7,18,19,"office","TRADE CENTER",3298684);wt(19,19,2,18,18,"shop","GROCER",13599783),io(ce,N),io(N,ie);for(let v of[-1,1])for(let E of[-1,1])wt(v*55,E*17,2+h(t()*3),20,16,"office",i(["DRIFT","KITO","METRO","SHORE"])),wt(v*17,E*55,2+h(t()*4),16,18,"office",i(["ALDER CO.","VISTA","HOTEL","CAFE"])),wt(v*55,E*55,1+h(t()*3),22,20,v*E>0?"frame":"mill",v*E>0?"PARKING":"WORKSHOP");for(let v of[-1,1]){for(let E of[-1,1]){let L=v*18.5,G=E*18.5;q(L,13.066,G,27,.132,26.8,9014667,"floor",1/0,1);for(let K=-6;K<=6;K++)xe(L+2*K,13.14,G,.027,.008,26.8,6053985),xe(L,13.14,G+2*K,27,.008,.027,6053985);for(let K of[5,32])Y(L,13.116,E*K,27.2,.238,.31,11646385,1),Y(v*K,13.116,G,.31,.238,27.2,11646385,1)}for(let E=-2;E<=2;E++){let L=v*5.84,G=E===0?-14:E*29+1;He(L,16.3,G,.18,6.6,te),Y(L-.62*v,19.63,G,1.52,.12,.19,te,1),Y(L-1.25*v,19.55,G,.68,.1,.38,16777180,1)}for(let E of[-1,1])pa(35*v,E*6),ws(v*8,13.14,E*5.9),ws(v*9.4,13.14,E*5.9,.83);for(let E of[-1,1])it(18*v,18*E,26,26,"#bdbab381"),it(18*v,18*E,24,24,"#53575b67");tt("crate",v*5,17*v),tt("barrel",v*10.75,5.85*v,13.14),tt("barrel",v*12.7,5.85*v,13.14)}it(0,0,8.65,130,"#494c4e"),it(0,0,130,8.65,"#494c4e");for(let v=-7;v<=7;v++)for(let E of[-1,1])Y(E*4.37,13.014,v*9,.13,.014,8.98,12236973,1),Y(v*9,13.014,E*4.37,8.98,.014,.13,12236973,1),a(v)>1&&(Y(E*.13,13.017,v*9,.092,.015,4.47,14924130,1),Y(v*9,13.017,E*.13,4.47,.015,.092,14924130,1)),a(v)<=2&&(Y(v*1.58,13.017,E*6,.96,.018,2.08,15920606,1),Y(E*6,13.017,v*1.58,2.08,.018,.96,15920606,1));for(let v of[-1,1])for(let E of[-1,1]){let L=5.53*v,G=7.62*E;Y(L,14.66,G,.087,3.05,.087,te,1),Y(L,16.01,G,2.42,.54,.09,15131865,1),In(L,16.01,G+.052,2.32,.46,E<0?"ALDER ST":"HALL AVE","#0d565c"),In(L,16.01,G-.052,2.32,.46,E<0?"ALDER ST":"HALL AVE","#0d565c","#f6f4eb",-1)}let fe=wt(-243,32,2,20,31,"shop","ARCADE",2315619);wt(-201,32,2,20,31,"shop","MARKET",14058539);for(let v of[-1,1]){wt(-222,35+v*40,1,24,15,"shop",v>0?"FOOD COURT":"DELIVERY",12142386),q(-222,14.87,32+v*11,22,.18,3.8,ae,"floor");for(let E of[-1,1])Y(-222,15.46,32+v*11+E*1.9,22,.1,.09,ae,1)}for(let v=-3;v<4;v++)Y(-222,18.88,32+v*4,22,.32,.18,ae),v<3&&q(-222,18.85,34+v*4,22,.12,3.85,8112857,"glass",20);for(let v=0;v<6;v++)Ts(-253+8*v,11,-17);wt(234,-63,2,22,19,"mill","PUMP 04",Ue),wt(236,-13,1,22,16,"mill","INTAKE",Ue);for(let v=0;v<3;v++)for(let E=0;E<2;E++){let L=276+v*16,G=-67+E*47,K=E?13:18;q(L,14+K/2,G,10.8,K,10.8,12894648,"wall",1/0,0,F);for(let oe=0;oe<5;oe++)He(L,14.3+oe*(K-.7)/4,G,11.03,.19,ae);He(L,14+K*.65,G,11,1.7,v===1?Ue:1603459,0),Y(L,14+K,G,10.84,4,10.84,ae,0,V),Y(L,18,G+8,.78,8,.78,ge,1,F),Y(L,21.7,G+5,.68,.68,7,ge,1)}for(let v=0;v<2;v++){let E=291+v*13;for(let L=0;L<8;L++)He(E,16.5+L*5,-96,5-L*.25,5,L%2?Q:11881270,0)}for(let v=0;v<3;v++)Y(275,20.5+v*.81,-33,94,.69,.65,v===0?ge:ae);for(let v=0;v<7;v++)Y(234+v*14,17.9,-33,.34,7.8,.55,ae);for(let v=-1;v<=1;v++)for(let E=-1;E<=1;E++){if(!v&&!E)continue;let L=-252+v*49,G=-224+E*49;it(L,G+13,6,16,"#9b9789"),it(L+11,G,6,16,"#acaa9b"),wt(L,G,1+ +(t()>.75),14,14,"house","",i([9915448,5400935,6639954]));for(let K=-2;K<=2;K++)q(L+K*5,26.75,G-12,4.98,1.5,.15,11241315,"fence",27,1);v!==0&&(q(L+12,27.17,G-6,4.5,2.34,4,10052938,"wood",65),Y(L+12,28.43,G-6,4.9,.24,4.4,te)),E===-1&&it(L-14,G,7.1,11.4,"#49b4c2")}let re=wt(-488,-483,3,26,21,"lodge","SUMMIT LODGE");for(let v=-1;v<=1;v++)wt(-460+33*v,-430,1,14,14,"lodge");for(let v=0;v<=7;v++){let E=-431-v*13,L=-503-v*23,G=S(E,L)+11;if(He(E,G-5.5,L,.47,11,ae,0),Y(E,G,L,5.3,.32,.38,te),v>0){let K=G-S(E+13,L+23)-11;for(let oe of[-1,1])Y(E+6.5+oe*2,G-K*.5,L+11.5,.075,.075,c(13,23,K),te,0,m,ne,null,Math.atan2(13,23),Math.atan2(K,c(13,23))),Y(E+6.5+oe*2,G-K*.5-1.1,L+11.5,.091,2.2,.091,ae,1),Y(E+6.5+oe*2,G-K*.5-2.2,L+11.5,2.15,.28,1.2,Ue)}}wt(457,41,2,19,20,"mill","FREIGHT");for(let v=0;v<6;v++)for(let E=0;E<6;E++){let L=484+v*11,G=21+E*12;if(!(E===3&&v<4))for(let K=0;K<(v+E)%3+1;K++)Ts(L,5+2.62*K,G)}so(452,94),so(528,97);for(let v=0;v<3;v++)q(464+v*23,3.12,116,8,.61,47,9467999,"floor");let Te=w(500)-4;q(500,2.69,Te,22,1.95,6.8,3888739),q(495,4.91,Te,6.2,2.5,5,Q),Y(495,5.56,Te,6.26,.81,5.15,2249828),He(491,6,Te,1.54,5,Ue,0),He(491,8.3,Te,1.56,.59,te),tt("crate",508,Te,3.67),wt(-417,469,2,32,20,"office","TERMINAL",1995141);for(let v=0;v<3;v++)wt(-493+78*v,501,1,28,21,"frame","HANGAR 0"+(v+1));let Ne=wt(-501,432,5,14,14,"office","TOWER");Y(-501,Ne.roof,432,18,.44,18,ae),He(-501,Ne.roof+5,432,.33,10,Q,0);for(let v=0;v<4;v++){let E=-460+v*41,L=425;Y(E,16.2,L,3,18,3,Q,0,F,ne,null,0,o/2),Z(E,16.2,L,2.7,2.7,18),Y(E,16.2,L-9,3,2.75,3,Q,0,V,ne,null,0,-o/2),Y(E,16.6,L-8.27,2.9,.83,1.53,te),Y(E,16.37,L,3.03,.38,15,2131611),q(E,15.62,L,19,.41,3.49,Q),Y(E,16.65,L+7,6.84,.27,2.21,1539225),Y(E,18.4,L+7.89,.25,2.8,2.4,Ue,0,m,ne,null,0,.31);for(let G of[-1,1])Y(E+G*3.78,15.41,L-1.5,1.37,2.92,1.37,ae,1,F,ne,null,0,o/2),Y(E+G*1.25,14.45,L+2,.54,.93,.91,te,1)}let We=wt(155,-267,5,24,22,"frame","HIGH WORKS");io(We,wt(214,-239,3,23,23,"frame")),so(181,-282,39),wt(164,-213,1,14,14,"shed","SITE OFFICE");for(let v=0;v<9;v++)pa(151+v*5,-233);for(let v=0;v<6;v++)Ts(207,25,-272+v*4);for(let v=-1;v<=1;v++)wt(-501+34*v,-117,1,14,14,"lodge",v?"":"RANGER");for(let v=0;v<12;v++){let E=v*o/6,L=-501+37*r(E),G=-64+21*s(E);Y(L,32.28,G,6,2.8,5,i([7897693,Ue,15186786]),0,D),Z(L,31.73,G,3,1.7,2.8,"wall"),v%2&&tt("crate",L,G+3.3)}wt(-15,390,2,23,18,"mill","ALDER RAIL"),wt(64,391,1,20,17,"shed","DEPOT");for(let v=0;v<4;v++){let E=411+v*13;for(let L of[-1,1])Y(25,15.09,E+L*.94,152,.15,.12,ae,1);for(let L=0;L<135;L++)xe(-51+L*1.13,15.044,E,.24,.09,2.71,5850935);for(let L=0;L<15;L++){if(v===1&&L<10||t()<.32)continue;let G=-44+L*9;q(G,15.57,E,8.51,.79,2.96,te),Ts(G,15.97,E);for(let K of[-1,1])for(let oe of[-1,1])Y(G+oe*2.89,15.5,E+K*1.4,1.07,.39,1.07,te,1,F,ne,null,0,o/2)}}it(258,350,66,97,"#f4f7e3"),it(258,350,65,96,"#507a42");for(let v=-4;v<=4;v++){it(258,350+10*v,65,.39,"#f4f7e3");for(let E of[-1,1])it(258+E*15,350+10*v,4,.7,"#f4f7e3")}for(let v of[-1,1]){for(let E=0;E<15;E++){let L=258+v*(35+E*1.35);q(L,12+.19*(E+1),350,1.36,.38*(E+1),78,9278356,"stairs");for(let G=0;G<7;G++)Y(L,12.21+.38*(E+1),317+G*11,.83,.43,9.8,G%3?3299961:11747880,1)}for(let E of[-1,1]){let L=258+v*54,G=350+E*47;He(L,25,G,.48,26,te,0),Y(L,38,G,8.4,4.2,.6,ae);for(let K=0;K<5;K++)for(let oe=0;oe<3;oe++)Y(L-3.3+K*1.64,36.7+oe*1.32,G,1.39,1.12,.73,16578518,1)}wt(258,350+v*59,1,24,14,"shop",v>0?"LOCKERS":"BLEACHERS")}wt(-140,-475,2,17,16,"house","ELM FARM"),wt(-65,-416,1,28,19,"shed","HAY",11290933);for(let v=0;v<4;v++){let E=-90+v*12,L=-483;q(E,46,L,9,14,9,12171694,"wall",1/0,0,F),Y(E,53,L,9.1,5,9.1,ae,0,V);for(let G=0;G<6;G++)He(E,39+G*2.5,L,9.08,.08,ae)}for(let v=-1;v<=1;v++)wt(-70+v*30,263,1,17,14,"shop",i(["BISTRO","COVE","MERCANTILE"]));for(let v=0;v<4;v++)q(-110+v*17,3.8,w(-110+v*17)+28,4,.65,37,8610637,"floor");for(let v of[-501,-222,0,266,479]){let E=w(v);q(v,6.45,E,12,.86,68,5397085,"floor");for(let L of[-1,1]){q(v+5.75*L,7.32,E,.25,.9,67,13027270,"wall");for(let G=-1;G<=1;G++)q(v+4*L,3,E+G*20,1.22,6,1.64,8028547);Y(v+5.75*L,7.79,E,.27,.11,67,ge,1)}for(let L=-4;L<=4;L++)Y(v,6.89,E+L*7,.29,.012,3,Q,1)}for(let v=0;v<5;v++){for(let E of[-1,1])q(514+E*(37+v*5),10+v,415,5.02,2+v*2,73+v*9,11639941);q(514,10+v,453+v*5,74+v*10,2+v*2,5.1,10916734)}wt(490,427,2,15,15,"frame","CRUSHER");for(let v=0;v<3;v++){let E=525+v*8,L=396;q(E,10.16,L,4.38,2.32,7.6,ge),q(E,12.24,L+2.3,3.96,1.84,2.63,4612466),Y(E,13.27,L+2.3,4.29,.24,2.66,ge);for(let G of[-1,1])for(let K of[-1,1])Y(E+G*2.24,10.28,L+K*2.23,2.72,.8,2.72,te,1,F,ne,null,0,0,o/2)}wt(462,-414,2,25,16,"office","SKY LAB",3101292);for(let v of[-1,1]){let E=460+v*26,L=-464;q(E,118,L,27,12,27,Q,"wall",1/0,0,F),Y(E,124,L,27.3,27,27.3,Q,0,V),Y(E,130,L,2.19,12,23,ae),He(E,123.77,L,27.57,.7,ae,0),He(E,117,L,27.17,1,ae,0)}for(let v=0;v<6;v++)He(498,115.5+v*7,-416,1.45-v*.13,7,v%2?Q:Ue,0);function Ve(v,E){let L=1/0;for(let G of _)for(let K=1;K<G.length;K++){let[oe,_e]=G[K-1],Pe=G[K][0]-oe,Me=G[K][1]-_e,Ce=d(((v-oe)*Pe+(E-_e)*Me)/(Pe*Pe+Me*Me));L=f(L,(v-oe-Ce*Pe)**2+(E-_e-Ce*Me)**2)}return Math.sqrt(L)}function nt(v,E,L=2.3){return!O(v,E)&&!Re(v,E,L).some(G=>G.y2>S(v,E)+.25)&&!y.some(G=>Math.abs(G.x-v)<L&&Math.abs(G.z-E)<L)}for(let v of x)for(let[E,L,G]of[["shop",-6,5],["atv",5,-6],["crate",8,-6],["barrel",-9,-7],["barrel",-11,-7],["barrel",-13,-7],["crate",-4,-11],["crate",8,14]]){let K=v.x+L,oe=v.z+G,_e=E==="barrel"?1.08:1.6;for(let Pe=0;Pe<30;Pe++){if(nt(K,oe,_e)){tt(E,K,oe);break}K=v.x+L+Math.round((t()-.5)*30),oe=v.z+G+Math.round((t()-.5)*30)}}for(let v=0;v<54;v++){let E=t()*1240-620,L=t()*1240-620;x.some(G=>c(E-G.x,L-G.z)<G.rad+16)||Ve(E,L)<12||a(L-w(E))<24||!nt(E,L,5)||(a(S(E+3,L)-S(E-3,L))<1.7?Ts(E,S(E,L)-.35,L):ws(E,S(E,L)-.12,L),tt(v%4?"crate":"atv",E,L+3.4),v%2===0&&tt("barrel",E+2,L+3.4))}let Qe=ze(512,768);function je(v,E,L,G,K,oe){Qe.beginPath(),Qe.moveTo(v,E),Qe.lineTo(L,G),Qe.strokeStyle=oe,Qe.lineWidth=K,Qe.stroke()}Qe.fillStyle="#6c4432",Qe.fillRect(250,160,12,602);for(let v=0;v<210;v++){let E=t(),L=t()>.5?1:-1,G=(.55+t()*.45)*(23+218*(1-E)**.84)*L,K=574-E*563,oe=i(["#446337","#4b6940","#283f32","#34593a","#2d4832","#4a6e38"]),_e=a(G)*(.12+t()*.38);je(256,K,256+G,K+_e,4,oe);for(let Pe=0;Pe<60;Pe++){let Me=t(),Ce=256+G*Me,Be=K+_e*Me;je(Ce,Be,Ce+G*.24*t(),Be+(.45-t())*(22+.25*a(G)),2+t()*4,Pe%4?oe:"#658340")}}let vt=Ae(Qe),bt=new Nn({map:vt,side:un,alphaTest:.42}),Kt=new Vn;function zt(v,E,L){let G=S(v,E),K=Z(v,G+L*.22,E,.48,L*.44,.48,"tree",70);Y(v,G+L*.23,E,.39,L*.52,.39,5848621,1,F,ne,K);let oe=t()*o,_e=i([16515045,14155749,13884616,12507854,16773052]);for(let Pe=0;Pe<2;Pe++)Y(v,G+L*.47,E,L*.68,L,1,_e,0,Kt,bt,K,oe+Pe*o/2);st(v+L*.13,E-L*.11,L*.99,L*.72,.57)}for(let v=0;v<4900;v++){let E=t()*1530-765,L=t()*1530-765;if(!(s(E*.019)*r(L*.022)+t()*.7<.55&&c(E+495,L+100)>178&&a(L-w(E))>43||a(L-w(E))<18||Ve(E,L)<8.4||x.some(G=>c(G.x-E,G.z-L)<G.rad*.96)||!nt(E,L,1.55)))if(t()<.15){let G=1.15+t()*4.3,K=S(E,L);Y(E,K,L,G*1.63,G*1.16,G*1.35,i([10127738,9144703,6445395]),0,ee,ne,null,t()*o),Z(E,K,L,G,G*.88,G*.88),st(E,L,G*1.83,G*1.7,.68)}else zt(E,L,6+t()*12)}for(let v=0;v<40;v++){let E=2*o*v/40,L=-501+61*r(E),G=-80+58*s(E);nt(L,G)&&Ve(L,G)>5&&zt(L,G,8+t()*12)}for(let v of x)for(let E=0;E<40;E++){let L=v.x+(t()-.5)*v.rad*1.62,G=v.z+(t()-.5)*v.rad*1.62;[2,5,6,9,10,11,13].includes(x.indexOf(v))||!nt(L,G,3.4)||Ve(L,G)<7||zt(L,G,4.5+t()*6)}for(let v=0;v<15e3;v++){let E=t()*1550-775,L=t()*1550-775;if(O(E,L)||Ve(E,L)<6.2||x.some(K=>c(K.x-E,K.z-L)<K.rad*.83))continue;let G=i(["#776e412b","#594c2529","#50623838","#b4ad583d"]);it(E,L,1+t()*7,.32+t()*1.32,G)}X.needsUpdate=!0;let xt=new Xt;xt.setAttribute("position",new Mt(xi,3)),xt.setAttribute("uv",new Mt(_s,2));let et=new jt(xt,new Nn({map:Ae(At),side:un}));n.add(et);let ln=new Ke;for(let v of T.values()){let E=v.mesh=new zs(v.shape,v.material,v.cols.length);E.instanceMatrix.array.set(v.mats);for(let L=0;L<v.cols.length;L++)E.setColorAt(L,ln.setHex(v.cols[L]));v.mats=null,v.cols=null,E.receiveShadow=v.material!==bt&&v.material!==B,E.computeBoundingSphere(),n.add(E)}let Ct=[...T.values()],Ln=0;function Ri(v,E,L,G,K=1,oe=1,_e=1){Ln=0;let Pe=E-S(v,L);me(v,L,Pe,K);let Me=[(Pe>52?960:520)+K*110,107+K*46,44+K*14];for(let Ce of Ct){let Be=(v-Ce.cx)**2+(L-Ce.cz)**2+(Ce.lod?Pe*Pe:0),ot=Me[Ce.lod]*oe*(Ce.material===bt?_e:1)+Ce.cell*.68;Ce.mesh.visible=Be<ot*ot,Ce.mesh.visible&&Ln++,Ce.mesh.castShadow=Ce.mesh.visible&&Ce.material!==B&&Ce.lod<2&&Be<(90+Ce.cell*.6)**2}pt.color.setHSL(.535,.4,.31+.014*s(G*.72))}return Ri(0,65,0,0),{get regions(){return Ln},pois:x,spawns:y,buildings:p,ladders:A,zips:b,roads:_,river:w,height:S,surface:se,water:O,query:Re,unstick:ue,add:de,move:ve,remove:be,reset:Xe,update:Ri}}var bx=`
float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=.5*noise(p);p=mat2(1.7,1.3,-1.3,1.7)*p;v+=.27*noise(p);v+=.14*noise(p*2.1);v+=.08*noise(p*4.3);return v;}
`,Sx="varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}";function Rd(n){let e=n.scene,t=n.renderer,i=n.options,s={t:{value:0},horizon:{value:new Ke},topSky:{value:new Ke},sunDir:{value:new j},sunColor:{value:new Ke},cloud:{value:0},night:{value:0},detail:{value:1},center:{value:new j}};function r(C,k,J={}){let T=new jt(C,new Zn({uniforms:s,vertexShader:Sx,fragmentShader:`
   varying vec3 wp;uniform vec3 horizon,topSky,sunDir,sunColor,center;uniform float t,cloud,night,detail;
   ${bx}
   void main(){${k}
   #include <colorspace_fragment>
   }`,side:un,depthWrite:!1,...J}));return e.add(T),T}let o=r(new Qn(1820,32,18),`
  vec3 d=normalize(wp-cameraPosition);
  float y=max(0.,d.y);
  vec3 col=mix(horizon,topSky,1.-exp(-y*3.4));
  float s=max(0.,dot(d,sunDir));
  col+=sunColor*(.36*pow(s,8.)+.9*pow(s,140.)+4.*smoothstep(.99935,.99972,s))*(1.-.8*cloud);
  vec2 uv=d.xz/(.08+y)*2.8+t*.012;
  float h=fbm(uv)+.09*noise(uv*12.);
  float cl=smoothstep(.48-.31*cloud,.7-.33*cloud,h)*smoothstep(.015,.2,y);
  col=mix(col,mix(vec3(1.,.976,.92),vec3(.44,.54,.62),smoothstep(.53,.9,h))*(1.-.65*cloud)*(1.-.95*night),cl*.94);
  if(night>.5)col+=vec3(step(.9985,hash(floor(uv*68.)))*.68);
  gl_FragColor=vec4(col,1.);`,{side:wn});o.renderOrder=-1e3,o.frustumCulled=!1;let a=r(new Kn(1,1,680,180,1,!0),`
  vec2 u=vec2((wp.x+.77*wp.z)*.017,wp.y*.014);
  float n=fbm(u+vec2(t*.14,-t*.16))+.28*(detail>.55?fbm(wp.zy*.074+vec2(t*.2,-t*.52)):noise(wp.zy*.054+t*.24));
  float a=1.-smoothstep(90.,420.,wp.y-n*90.);
  vec3 col=mix(vec3(.26,.005,.026),vec3(1.,.105,.068),n)+vec3(.36,.015,.01)*exp(-abs(wp.y-center.y)*.019);
  gl_FragColor=vec4(col,a*(.39+n*.53));`,{transparent:!0,forceSinglePass:!0});a.renderOrder=3;let c=r(new Kn(.25,.55,440,10,1,!0),`
   float h=(wp.y-center.y)/440.;
   gl_FragColor=vec4(1.,.165,.006,(.26+.65*smoothstep(7.,60.,distance(cameraPosition,wp)))*(1.-h));`,{transparent:!0,forceSinglePass:!0,blending:Hi}),u=new zo(16734729,130,22);e.add(u);let f=document.createElement("canvas");f.width=f.height=128;let h=f.getContext("2d"),d=h.createRadialGradient(64,64,0,64,64,64);d.addColorStop(0,"white"),d.addColorStop(.28,"#ffffffc0"),d.addColorStop(.7,"#ffffff45"),d.addColorStop(1,"#fff0"),h.fillStyle=d,h.fillRect(0,0,128,128);let g=new Jn(f),x=new Lr(new Fs({map:g,color:16753707,fog:!1,blending:Hi,depthWrite:!1,toneMapped:!1}));e.add(x);let _=[];for(let C=0;C<44;C++){let k=new Lr(new Fs({map:g,color:C%4===0?16757270:C%2?16731392:16741120,fog:!1,transparent:!0,depthWrite:!1,toneMapped:!1}));e.add(k),_.push(k)}let y=new Xt,p=new Float32Array(360*3);y.setAttribute("position",new cn(p,3));let A=new Lo(y,new Fr({color:16760634,size:.16,blending:Hi,transparent:!0,depthWrite:!1}));A.frustumCulled=!1,e.add(A);let b=new Xt,w=[];for(let C=0;C<1600;C++){let k=Math.random()*36-18,J=Math.random()*36-18,T=Math.random()*27-9;w.push(k,T,J,k+.055,T-.59,J)}b.setAttribute("position",new Mt(w,3));let R=new Po(b,new Nr({color:15398911,transparent:!0,opacity:.33,depthWrite:!1}));e.add(R);let z=new Vs(14151423,14795427,1.85),I=new Hs(16773588,2.25);e.add(z,I,I.target),Object.assign(I.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:268}),I.shadow.camera.updateProjectionMatrix(),I.shadow.normalBias=.028,I.shadow.bias=-21e-5,t.shadowMap.type=Bo,e.fog=new Ro(12375532,.0017);let U=document.createElement("canvas");U.width=512,U.height=256;let M=U.getContext("2d"),l=M.createLinearGradient(0,0,0,256);for(let[C,k]of[[0,"#3877bb"],[.42,"#f6faff"],[.51,"#bad4e3"],[.53,"#756958"],[1,"#25303a"]])l.addColorStop(C,k);M.fillStyle=l,M.fillRect(0,0,512,256),M.fillStyle="white",M.fillRect(223,62,60,33);let S=new Jn(U);S.mapping=Or,S.colorSpace=nn,e.environment=i.quality>=2?S:null,e.environmentIntensity=.47;let O="";return()=>{let C=n.camera.position,k=n.zone,J=n.time,T=n.weather,H=T==="night",Z=T==="overcast",de=T==="rain"||T==="drizzle",pe=T==="gold"||T==="sunset",ve=de?.85:Z?.71:T==="fog"?.57:0,Ie=i.quality>=2&&n.player.phase==="ground"&&i.shadows;O!==T+Ie+i.quality+i.reflections&&(O=T+Ie+i.quality+i.reflections,s.horizon.value.set(H?3427446:T==="sunset"?16745058:T==="morning"?16773073:pe?16762518:ve?11322062:13821935),s.topSky.value.set(H?398637:pe?5733291:ve?5140619:2387630),s.cloud.value=ve,s.night.value=+H,s.sunDir.value.set(T==="morning"?73:-60,T==="noon"?155:T==="sunset"?8:pe?18:52,40).normalize(),s.sunColor.value.set(H?6653144:pe?16756830:16773588),z.color.set(H?8297968:14151423),z.intensity=H?.94:ve?1.68:1.85,I.color.copy(s.sunColor.value),I.intensity=H?.55:ve?.73:pe?2.45:2.25,t.shadowMap.enabled=I.castShadow=Ie,Ie&&(I.shadow.mapSize.setScalar(i.quality===3?2048:1024),I.shadow.map&&(I.shadow.map.dispose(),I.shadow.map=null)),e.environment=i.quality>=2&&i.reflections?S:null,e.environmentIntensity=H?.17:.47,R.visible=de,R.geometry.setDrawRange(0,T==="drizzle"?1e3:3200)),e.fog.color.copy(s.horizon.value);let Re=n.player.haze||0;n.event?.type==="storm"&&Math.hypot(C.x-n.event.x,C.z-n.event.z)<74&&(Re=Math.max(.7,Re)),e.fog.color.lerp(new Ke(12003381),Re*.87),e.fog.density=(T==="fog"?.01:de?.0045:H?.003:C.y>140?.00114:[.00285,.0022,.0018,.0014][i.quality])+Re*.025,I.target.position.copy(C),I.position.copy(s.sunDir.value).multiplyScalar(116).add(C),o.position.copy(C),s.t.value=J,s.detail.value=i.mist,s.center.value.set(k.x,k.y,k.z),a.position.set(k.x,258,k.z),a.scale.set(k.r,1,k.r),R.position.set(C.x,C.y+4-J*18%6,C.z),c.position.set(k.x,k.y+220,k.z),u.position.set(k.x,k.y+2,k.z),x.position.copy(u.position),x.scale.setScalar(6+.75*Math.sin(24*J)),A.position.copy(u.position),_.forEach((se,ue)=>{let we=Math.round([16,26,38,44][i.quality]*i.mist);if(se.visible=ue<we,!se.visible)return;let be=(ue/we+J*.058)%1,Xe=155*be,ze=2+be*20;se.position.set(k.x+be*be*24+Math.sin(ue*45+J)*ze*.32,k.y+1+Xe,k.z+ze*.25*Math.cos(ue*15+J*1.3)),se.scale.setScalar(ze*2.55),se.material.opacity=(1-be*be)*.84*Math.min(1,se.position.distanceTo(n.camera.position)/10)});for(let se=0;se<360;se++){let ue=(se*.171+J*(4+se%6))%25;p[se*3]=(1+ue*.11)*Math.sin(se+J),p[se*3+1]=ue-1,p[se*3+2]=(1+ue*.11)*Math.cos(se*45+J)}y.attributes.position.needsUpdate=!0}}var{abs:Cn,sin:Qo,cos:ea,max:Gi,min:hs,atan2:pc,hypot:Id,random:pn,PI:wx}=Math,Qs=(n,e,t)=>Gi(e,hs(t,n)),Bt=(n,e)=>(n.x-e.x)**2+(n.z-e.z)**2,di=(n,e)=>Math.sqrt(Bt(n,e)),Pd=(n,e)=>pc(n.x-e.x,n.z-e.z),Ld=n=>pc(Qo(n),ea(n)),nu=n=>({x:n.x,y:n.y+n.eye,z:n.z}),er=(n,e,t)=>({x:n.x+e,z:n.z+t,y:n.y}),iu=n=>n.phase==="ground"&&n.hp>0,Tx=n=>n.hp>0&&["ground","chute","dive"].includes(n.phase),dc=[[13,.41,1.03,30],[28,.43,.94,42],[21,.46,.98,76],[48,.23,1.27,40],[38,.22,1.14,40],[6,.22,.93,36],[19,1.17,1.02,43],[18,.47,.96,70],[15,.55,1.07,35],[24,.41,.77,58]],Yr=24,Gt=2*Yr+1,tr=Gt*Gt,Gr=Yr*Gt+Yr,fi=.81,qr=new Uint8Array(tr),$o=new Float32Array(tr),fc=new Float32Array(tr),tu=new Int16Array(tr),js=new Int16Array(tr),jo=new Uint8Array(tr),Ex=[1,-1,Gt,-Gt,1+Gt,-1+Gt,1-Gt,-1-Gt];function su(n,e){return n.kind!=="door"&&(n.kind!=="stairs"||n.y2-n.y1>1.5)&&n.y2>e+.64&&n.y1<e+1.68}function Ax(n,e,t){let i=e.x-Yr*fi,s=e.z-Yr*fi;qr.fill(0),jo.fill(0),$o.fill(1/0);for(let g of n.query(e.x,e.z,Yr*fi+.42)){if(!su(g,e.y)&&!(g.kind==="stairs"&&g.y2>e.y+.54&&g.y1<e.y+1.69))continue;let x=g.x1-e.x>.293&&g.x1-e.x<.48?.287:.48,_=e.x-g.x2>.293&&e.x-g.x2<.48?.287:.48,y=g.z1-e.z>.293&&g.z1-e.z<.48?.287:.48,p=e.z-g.z2>.293&&e.z-g.z2<.48?.287:.48,A=Gi(0,Math.ceil((g.x1-i-x)/fi)),b=hs(Gt-1,Math.floor((g.x2-i+_)/fi));if(A>b)continue;let w=Gi(0,Math.ceil((g.z1-s-y)/fi)),R=hs(Gt-1,Math.floor((g.z2-s+p)/fi));for(let z=w;z<=R;z++)qr.fill(1,z*Gt+A,z*Gt+b+1)}qr[Gr]=0;let r=(t.x-i)/fi,o=(t.z-s)/fi,a=1,c=Gr,u=1/0,f=720;for(js[0]=Gr,$o[Gr]=0,fc[Gr]=0;a&&f--;){let g=0;for(let A=1;A<a;A++)fc[js[A]]<fc[js[g]]&&(g=A);let x=js[g],_=x%Gt,y=x/Gt|0;js[g]=js[--a],jo[x]=2;let p=(r-_)**2+(o-y)**2;if(p<u&&(c=x,u=p),p<1.1||(!_||!y||_===Gt-1||y===Gt-1)&&c===x)break;for(let A=0;A<8;A++){let b=x+Ex[A];if(b<0||b>=tr||Cn(b%Gt-_)>1||qr[b]||jo[b]===2||A>=4&&(qr[y*Gt+b%Gt]||qr[b-b%Gt+_]))continue;let w=$o[x]+(A>=4?1.4142:1);w>=$o[b]||(tu[b]=x,$o[b]=w,fc[b]=w+1.18*Math.sqrt((r-b%Gt)**2+(o-(b/Gt|0))**2),jo[b]||(js[a++]=b,jo[b]=1))}}let h=[],d=0;for(let g=c;g!==Gr;g=tu[g]){let x=g-tu[g];x!==d&&h.push({x:i+g%Gt*fi,z:s+(g/Gt|0)*fi}),d=x}return h}function Cx(n,e,t,i){let s=n.time,r=n.combat,o=nu(e),a=e.personality,c=null,u=1/0,f=null,h=0,d=e.yaw,g=e.advanced>s?370:e.uav>s?190:e.scan>s?58:0,x=(a===3||a===4?138:94)*(n.weather==="fog"?.64:1)*(1-e.haze*.5);for(let _ of n.actors){if(_.team===e.team||!Tx(_))continue;let y=_.x-e.x,p=_.z-e.z,A=_.y-e.y,b=y*y+p*p+A*A;if(b>Gi(x*x,g*g))continue;let w=Math.sqrt(b),R=e.jam<=s&&w<g,z=s-_.fired<.63&&w<78||w<13&&iu(_)&&_.vx*_.vx+_.vz*_.vz>22;if((R||z)&&1/(w+1)>h&&(f=_,h=1/(w+1)),w>x||e.flash>s||!R&&!z&&w>8&&s-e.wounded>1.7&&-Qo(d)*y-ea(d)*p<.23*w)continue;let I=w*(e.target===_?.63:1)*(a===8&&e.lastKiller===_?.49:1)*(_.phase==="dive"?1.9:1);I>=u||r.visible(o,nu(_))&&(u=I,c=_)}if(c){if(c!==e.target&&(t.react=s+(.57-.43*i)*(.72+pn()*.58)),e.seen={x:c.x,y:c.y,z:c.z,t:s},n.teamSize>1&&s>t.share){t.share=s+.72;for(let _ of n.actors)_!==e&&_.team===e.team&&iu(_)&&Bt(e,_)<12100&&!_.target&&(_.seen={...e.seen})}}else if(f&&(!e.seen||s-e.seen.t>.45)){let _=g?2:7;e.seen={x:f.x+(pn()-.5)*_,z:f.z+(pn()-.5)*_,y:f.y,t:s}}else e.seen&&(s-e.seen.t>5.8||Bt(e,e.seen)<3)&&(e.seen=null);return e.target=c,c}function Rx(n,e,t){let i=n.world,s=1/0,r=null;for(let o of i.query(e.x,e.z,10)){if(o.y2<e.y+1||o.y1>e.y+1.5||["stairs","glass","door","tree"].includes(o.kind))continue;let a=(o.x1+o.x2)/2,c=(o.z1+o.z2)/2,u={x:Qs(e.x,o.x1,o.x2),y:e.y,z:Qs(e.z,o.z1,o.z2)};Cn(a-t.x)>Cn(c-t.z)?u.x=a>t.x?o.x2+.73:o.x1-.73:u.z=c>t.z?o.z2+.73:o.z1-.73;let f=Bt(e,u);f>112||f>=s||i.query(u.x,u.z,.3).some(h=>su(h,u.y))||n.combat.visible(nu(t),{x:u.x,y:u.y+.9,z:u.z})||(s=f,r=u)}return r}function Ix(n,e,t,i){let s=n.time,r=n.combat;if(e.hp<=57&&e.meds?r.heal(e):e.armor<=53&&e.plates&&r.plate(e),i.ammo===0||!e.target&&i.ammo<i.max*.65)if(i.reserve)r.reload(e);else{let o=e.guns.findIndex(a=>a&&(a.ammo||a.reserve));o!==-1&&r.select(e,o)}if(e.support&&t.support<s&&(t.support=s+1,e.support.includes("UAV")||e.support==="Recon drone"||e.support==="Loadout drop"?r.support(e,e):e.target&&(e.support==="Portable cover"?r.support(e):Bt(e,e.target)>625&&r.support(e,er(e.target,e.target.vx*1.4,e.target.vz*1.4)))),s>t.check){if(t.check=s+.39+pn()*.26,e.target&&Bt(e,e.target)<400)return;if(r.crates.some(o=>!o.open&&!o.dead&&Bt(e,o)<10.2&&Cn(e.y-o.y)<3)&&r.interact(e)==="crate"&&(t.wait=s+.59,t.loot=null),e.cash>=500&&r.shops.some(o=>Bt(e,o)<12.25&&Cn(e.y-o.y)<3)){let o=e.armor<70?0:i.reserve<42?1:i.tier<4&&e.cash>=1e3?3:!e.support&&e.cash>=4500?10:!e.support&&e.cash>=3e3?7:e.meds?e.plates<2?0:4:2;r.buy(e,o),t.shop=null,t.spent=s}}}function Px(n,e,t){let i=n.time,s=e.personality,r=n.combat;if((t.loot?.open||t.loot?.used||t.loot?.dead)&&(t.loot=null),i<t.search)return t.shop||t.loot;t.search=i+.88+pn()*.39;let o=dc[s][3]**2,a=null,c=null,u=h=>Bt(n.zone,h)<n.zone.r*n.zone.r;if(e.cash>=1e3&&(e.guns[e.slot].tier<4||!e.plates||e.cash>=3e3&&!e.support)&&i-t.spent>9)for(let h of r.shops){let d=Bt(e,h);d<o&&u(h)&&(o=d,c=h)}for(let h of r.crates){if(h.open||h.dead||h.falling||h===t.avoid)continue;let d=Bt(e,h)+9*(e.y-h.y)**2;d>=o||!u(h)||Cn(e.y-h.y)>3.1&&s!==4||(o=d,a=h,c=null)}for(let h of r.items){if(h.used||h.target||!["kit","cash","ammo","plates"].includes(h.key)||e.guns[e.slot].reserve>=270&&h.key==="ammo")continue;let d=Bt(e,h)+5*(e.y-h.y)**2;d>=o||d>330||!u(h)||h===t.avoid||(o=d,a=h,c=null)}return a!==t.loot&&(t.discovered=i),i-t.discovered>11&&(t.avoid=a,a=null),t.loot=a,t.shop=c,c||a}function Lx(n,e,t){let i=n.time,s=n.zone,r=e.personality;if(n.mode==="training")return(!t.dest||i>=t.change||Bt(t.dest,e)<5)&&(t.dest={x:pn()*64-32,z:pn()*54+1},t.change=i+6),t.dest;if(e.seen&&i-e.seen.t<5.8)return e.seen;if(n.teamSize>1){if(e.team===0&&n.waypoint&&Bt(e,n.waypoint)>65&&di(n.waypoint,s)<s.r)return n.waypoint;let a=n.actors.find(c=>c.team===e.team&&iu(c));if(a&&a!==e&&Bt(e,a)>196)return er(a,5*ea(e.id*2),5*Qo(e.id*2))}let o=Px(n,e,t);if(o)return o;if(n.event&&n.event.type!=="storm"&&(r===7||r===0||Bt(e,n.event)<150**2)&&di(n.event,s)<s.r*.88)return n.event;if(!t.dest||i>t.change||Bt(t.dest,e)<18||Bt(t.dest,s)>(s.r*.9)**2){t.change=i+9+pn()*11;let a=di(s,e),c=pn()*wx*2,u=null,f=1/0;for(let h of n.world.pois){let d=di(h,s),g=di(e,h);if(g<43||d>s.r*.82)continue;let x=g*(.79+pn()*.64)+d*(r===0?.54:.22);x<f&&(f=x,u=h)}if(r===4&&a<s.r*.77&&i-e.land<24){let h=n.world.buildings.find(d=>d.h>7&&Bt(e,d)<1156&&d.roof>e.y+2);h?t.dest={x:h.x,y:h.roof,z:h.z}:t.dest=null}else t.dest=null;if(!t.dest){let h=u?20:hs(50,s.r*.51);t.dest=er(u||s,h*ea(c),h*Qo(c))}}return t.dest}function Dx(n,e,t,i){if(t.y==null)return t;let s=n.buildings.find(h=>Cn(h.x-e.x)<h.w/2&&Cn(h.z-e.z)<h.d/2&&e.y<=h.roof+.5);if(!s||Cn(e.y-t.y)<.43||Cn(t.x-s.x)>s.w/2||Cn(t.z-s.z)>s.d/2)return t;let r=t.y>e.y,o=s.stairX,a=s.stairStart,c=s.stairEnd,u=Cn(e.x-o)<1.14&&e.z>a-.43&&e.z<c+.43,f=r?a-.68:c+.68;return u||Cn(e.x-o)<.8&&Cn(e.z-f)<1.3?(i.path=[],{x:o,z:r?c+.73:a-.73}):{x:o,z:f}}function Ux(n,e,t,i,s){let r=n.time,o=n.world;if(e.stuck>.36&&o.unstick(e)&&(t.path=[],t.routeAt=r),r>(t.observe||0)&&(t.lastPos&&Bt(e,t.lastPos)>2?e.stuck=Math.min(e.stuck,.1):e.stuck>1.08&&(t.path=[],t.routeAt=r),t.lastPos={x:e.x,z:e.z},t.observe=r+1.22),!i||t.wait>r){e.brainX=0,e.brainZ=0;return}s||(i=Dx(o,e,i,t));let a=di(e,i);if(a<.6){e.brainX=0,e.brainZ=0;return}if(t.path.length&&(r>t.until||Bt(i,t.to)>324)&&(t.path=[]),t.path.length===0&&r>=t.routeAt&&a>1.1){let f=e.x+(i.x-e.x)*hs(1,1.48/a),h=e.z+(i.z-e.z)*hs(1,1.48/a);if((e.stuck>.24||o.query(f,h,.36).some(d=>su(d,e.y)))&&(t.path=Ax(o,e,i),t.to={x:i.x,z:i.z},t.routeAt=r+.83,t.until=r+(s?1.4:5.25),!t.path.length)){let d=Pd(e,i)+(e.id%2===0?1.6:-1.6);t.path=[er(e,3.34*Qo(d),3.34*ea(d))],t.until=r+.63}}for(;t.path.length&&Bt(e,t.path.at(-1))<.45;)t.path.pop();let c=t.path.at(-1)||i,u=Gi(.43,(e.think-r+.048)*(e.fast?9:5.8),di(e,c));if(e.brainX=(c.x-e.x)/u,e.brainZ=(c.z-e.z)/u,!s){let f=Pd(e,c);e.yaw+=Qs(Ld(f-e.yaw),-.97,.97),e.pitch*=.44}}function Dd(n,e){let t=n.time,i=n.world,s=n.combat,r=n.mode==="training",o=e.personality;(!e.memory||e.memory.life!==e.redeploys)&&(e.memory={life:e.redeploys,react:0,share:0,support:0,check:0,wait:0,spent:-25,search:0,change:0,path:[],routeAt:0,until:0,hide:0,burst:0,strafe:pn()>.5?1:-1,reverse:0,flee:0,grenade:0});let a=e.memory,c=n.options.difficulty??2,u=Qs((.15+c*.202)*e.skill*dc[o][2],.06,1),f=Bt(e,n.player)>22500;e.think=t+(f&&!e.target?.273:.114)+pn()*.023,e.wantsFire=!1,e.fast=!1,e.stance=0;let h=r?null:Cx(n,e,a,u),d=s.info(e);r||Ix(n,e,a,d);let g=n.zone,x=di(g,e),_=g.r-x,y=!r&&_<hs(g.r*.32,26+9*(1-u)),p;if(h){let A=di(e,h),b=n.mode==="realistic"?15.5:9.81,w=Id(A,h.y-e.y)/d.velocity,R=w*(1+w*(n.mode==="realistic"?.12:.055)),z=(R+.055)*(.43+.61*u),I=h.x+h.vx*z-(n.weather==="rain"?1.38:.34)*R**2,U=h.z+h.vz*z,M=h.y+h.eye*(.58+.18*u)+h.vy*z+b*R**2*.5,l=(.006+(1-u)**2*.044)*(1+hs(2,5/Gi(1,A))),S=(pn()-pn())*l,O=pc(e.x-I,e.z-U)+S,C=Ld(O-e.yaw);e.yaw+=Qs(C,-.54-u*.38,.54+u*.38),e.pitch=Qs(pc(M-e.y-e.eye,Id(e.x-I,e.z-U))+(.5-pn())*l-.003,-1.44,1.44),a.reverse<t&&(a.reverse=t+.82+pn()*1.56,a.strafe=-a.strafe),a.burst<t&&(a.burst=t+.7+pn()*.96,a.pause=a.burst-.09-pn()*.29),e.wantsFire=t>=a.react&&Cn(C)<.38&&t<a.pause&&h.protect<=t,e.wantsFire&&e.grenades&&t>a.grenade&&A>18&&A<35&&pn()<.025&&(s.grenade(e),a.grenade=t+12);let k=e.hp<51||e.reloadEnd>t||e.armor<25&&o===1;if(k&&t>a.hide&&(a.hide=t+1.65,a.cover=Rx(n,e,h)),k&&a.cover)p=a.cover;else{let J=k?-1:Qs((A-dc[o][0])/9,-.65,1),T=a.strafe*dc[o][1],H=(h.x-e.x)/Gi(A,.1),Z=(h.z-e.z)/Gi(A,.1);p=er(e,6*(J*H+T*Z),6*(J*Z-T*H))}e.stance=+(k&&!!a.cover&&Bt(e,a.cover)<2||A>35&&o===3),A>35&&!e.wantsFire&&(e.fast=!0)}else p=Lx(n,e,a),e.fast=!r&&di(e,p)>13;if(y&&(p=g,e.fast=!0,e.stance=0,a.wait=0),!r){for(let A of s.fires)if(Bt(e,A)<15&&Cn(e.y-A.y)<2){p=er(e,(e.x-A.x)*3,(e.z-A.z)*3),e.fast=!0;break}for(let A of s.raids)if(Bt(e,A)<166&&t-A.start<3){let b=Gi(.1,di(e,A));p=er(e,16*(e.x-A.x)/b,16*(e.z-A.z)/b),e.fast=!0;break}}Ux(n,e,a,p,!!h),r&&(e.brainX*=.44,e.brainZ*=.44)}function Nd(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Xt,u=0;for(let f=0;f<n.length;++f){let h=n[f],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(h.attributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in h.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[g]===void 0&&(o[g]=[]),o[g].push(h.morphAttributes[g])}if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(u,g,f),u+=g}}if(t){let f=0,h=[];for(let d=0;d<n.length;++d){let g=n[d].index;for(let x=0;x<g.count;++x)h.push(g.getX(x)+f);f+=n[d].attributes.position.count}c.setIndex(h)}for(let f in r){let h=Ud(r[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,h)}for(let f in o){let h=o[f][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let d=0;d<h;++d){let g=[];for(let _=0;_<o[f].length;++_)g.push(o[f][_][d]);let x=Ud(g);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(x)}}return c}function Ud(n){let e,t,i,s=-1,r=0;for(let u=0;u<n.length;++u){let f=n[u];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}let o=new e(r),a=new cn(o,t,i),c=0;for(let u=0;u<n.length;++u){let f=n[u];if(f.isInterleavedBufferAttribute){let h=c/t;for(let d=0,g=f.count;d<g;d++)for(let x=0;x<t;x++){let _=f.getComponent(d,x);a.setComponent(d+h,x,_)}}else o.set(f.array,c);c+=f.count*t}return s!==void 0&&(a.gpuType=s),a}var gc=[12965848,6487939,3261695,12807167,16759080,16725845],kt=Math.random,us=Math.PI,fs=us*2;function Nx(n){let e=[];function t(h,d,g,x,_,y=0,p=0,A=0){h.index&&(h=h.toNonIndexed()),h.deleteAttribute("uv");let b=new Ke(d),w=[];h.rotateX(y).rotateY(p).rotateZ(A).translate(g,x,_);for(let R=0;R<h.attributes.position.count;R++)w.push(b.r,b.g,b.b);h.setAttribute("color",new Mt(w,3)),e.push(h)}function i(h,d,g,x,_,y,p,...A){t(new Fn(x,_,y),p,h,d,g,...A)}function s(h,d,g,x,_,y,...p){t(new Kn(x,x,_,12),y,h,d,g,...p)}let r=1186853,o=4608864,a=8753558,c=16777215,u=16562219,f=3538109;if(n==="case"){i(0,.3,0,1.34,.56,.81,4412769),i(0,.56,0,1.38,.095,.85,r),i(0,.59,0,1.15,.035,.62,1648169);for(let h of[-1,1]){i(.5*h,.31,0,.108,.59,.87,r),i(.64*h,.3,0,.11,.6,.84,a);for(let d of[-1,1])i(.36*h,.43,d*.43,.12,.28,.055,u),i(.36*h,.4,d*.46,.07,.11,.032,r),i(0,.29,h*.413,.41,.12,.04,r);i(.71*h,.34,0,.09,.095,.4,r)}}else if(n==="lid"){i(0,.08,.43,1.36,.15,.83,c);for(let h=-2;h<=2;h++)i(h*.24,.18,.43,.07,.065,.7,8949140);for(let h of[-1,1])i(.51*h,.07,.43,.11,.17,.88,r);i(0,.071,.86,.38,.055,.02,c)}else if(n==="kiosk"){i(0,1,0,1.28,2,.83,r),i(0,.13,0,1.59,.26,1.09,o);for(let h of[-1,1]){i(.63*h,1,0,.13,1.96,.91,a),i(.63*h,.8,0,.14,.82,.93,1467481),i(.63*h,1.77,0,.145,.29,.94,f),i(0,1.48,h*.43,1.09,.69,.065,o),i(0,1.48,h*.47,.98,.55,.03,1193789),i(0,1.48,h*.5,.29,.08,.01,f),i(0,1.48,h*.5,.08,.29,.01,f),i(0,1,h*.46,1.04,.095,.34,a);for(let d=-2;d<=2;d++)i(d*.153,1.06,h*.56,.1,.03,.089,d<2?r:f);i(0,.51,h*.43,1.02,.4,.07,o),i(0,.5,h*.475,.87,.27,.04,r),i(0,.4,h*.51,.87,.06,.075,f)}i(0,2.01,0,1.42,.14,1.26,1272146),s(.44,2.44,0,.024,.79,r),s(.44,2.83,0,.044,.1,f)}else if(n==="drum"){s(0,.535,0,.368,1.07,14168603);for(let h=0;h<4;h++)s(0,h*.338+.03,0,.389,.065,o);s(0,.534,0,.372,.223,16763168);for(let h=0;h<12;h++)i(.375*Math.sin(h*us/6),.53,.375*Math.cos(h*us/6),.065,.211,.018,r,0,h*us/6,.46);s(.2,1.094,0,.083,.052,a)}else if(n==="cover"){i(0,.77,0,2.6,1.54,.26,3232350);for(let h=-2;h<=2;h++)i(h*.51,.77,0,.05,1.53,.28,r),i(h*.5,1.415,0,.47,.08,.285,u);for(let h of[-1,1])i(h,.11,0,.16,.22,.76,o)}else if(n==="jammer"){s(0,.25,0,.34,.5,3094860),s(0,1.02,0,.055,1.91,o);for(let h=0;h<3;h++)i(0,1.42+h*.22,0,1.1-.24*h,.065,.07,a);s(0,2,0,.096,.16,16727067)}else if(n==="plane"){s(0,0,0,1.28,14,o,us/2),t(new Qn(1.28,10,8),a,0,0,-7),i(0,0,.3,18,.41,2.88,a),i(0,.25,6.55,7,.28,1.93,o);for(let h of[-1,1])i(h*9,0,0,.35,.48,.81,h>0?f:16720140),i(h*1.1,1.21,6.5,.25,2.7,1.65,o),s(h*4,-.92,-.15,.79,3.44,o,us/2),s(h*4,-.92,-1.9,.61,.11,r,us/2),i(h*6,0,.3,.59,.45,2.9,u);i(0,.95,-7,1.31,.55,2.08,r)}else if(n==="canopy"){for(let h=-3;h<=3;h++){let d=4.48-h*h*.07,g=new Qn(1,8,6);t(g.scale(.46,.47,1.37),h%2?u:2371128,.65*h,d,0)}for(let h of[-1,1])for(let d of[-1,1])i(h*1.23,2.19,d*.64,.022,3.84,.022,r,.21*d,0,-.45*h)}else if(n==="tag")i(0,0,0,.53,.105,.108,c),i(.32,0,0,.31,.047,.05,12305095),i(-.16,-.12,0,.09,.21,.077,3752277),i(-.032,.089,0,.21,.12,.12,c),i(-.31,0,0,.18,.128,.108,o);else if(n==="bag"){i(0,0,0,.28,.195,.178,c);for(let h of[-1,1])i(.085*h,0,0,.031,.21,.19,3293261);i(0,.095,0,.14,.073,.069,o)}return Nd(e)}function mc(n){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");if(t.translate(128,128),n==="paint"){t.fillStyle="#fff",t.beginPath();for(let i=0;i<87;i++){let s=i*fs/87,r=39+kt()*19+(kt()<.18?kt()*44:0);t.lineTo(r*Math.cos(s),r*Math.sin(s))}t.closePath(),t.fill();for(let i=0;i<100;i++){let s=kt()*fs,r=kt()*67+50;t.beginPath(),t.ellipse(r*Math.cos(s),r*Math.sin(s),kt()*6+1,kt()*3+1,s,0,fs),t.fill()}for(let i of[-22,7,33]){let s=62+kt()*53;t.lineCap="round",t.lineWidth=2+kt()*4,t.strokeStyle="#fff",t.beginPath(),t.moveTo(i,27),t.lineTo(i,s),t.stroke(),t.beginPath(),t.arc(i,s,4,0,fs),t.fill()}t.fillStyle="#cacaca",t.beginPath(),t.ellipse(-17,-23,15,4,-.48,0,fs),t.fill()}else{let i=(s,r,o,a)=>{let c=t.createRadialGradient(s,r,0,s,r,o);c.addColorStop(0,"rgba(255,255,255,"+a+")"),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.fillRect(s-o,r-o,o*2,o*2)};if(n==="smoke")for(let s=0;s<48;s++){let r=kt()*fs,o=kt()*71;i(o*Math.cos(r),o*Math.sin(r),25+kt()*29,.16+kt()*.16)}else i(0,0,127,1)}return new Jn(e)}var Fx=new j,ru=new j,Fd=new j(0,0,1),ou=new sn,pi=new hn,zd=new Rt,zx=new j,Ox=new Ke;function Od(n){let e={},t=n.scene,i=[],s=[],r=0;function o(R,z,I,U=null){let M=U?new Nn(U):new No({vertexColors:!0}),l=new zs(I,M,z);l.frustumCulled=!1,l.count=0,l.instanceMatrix.setUsage(Dh),l.renderOrder=U?.transparent?2:0,e[R]=l,t.add(l)}for(let[R,z]of Object.entries({case:460,lid:460,kiosk:66,drum:430,cover:52,jammer:64,plane:6,canopy:24,tag:280,bag:640}))o(R,z,Nx(R));let a=new Vn,c=new Fn(1,1,1);o("paint",320,a,{map:mc("paint"),alphaTest:.5,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-2}),o("flash",360,a,{map:mc("light"),transparent:!0,depthWrite:!1,blending:Hi}),o("smoke",200,a,{map:mc("smoke"),transparent:!0,depthWrite:!1,opacity:.55}),o("chip",950,c,{}),o("tracer",440,new Os(.5,0),{}),o("stripe",500,c,{}),o("shade",760,a,{map:mc("light"),transparent:!0,opacity:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1});function u(R,z,I,U,M=0,l=1,S=l,O=l,C=16777215,k=1){let J=e[R];J.count>=J.instanceMatrix.count||(typeof M=="number"?pi.setFromAxisAngle(ru.set(0,1,0),M):M!==pi&&pi.copy(M),zd.compose(Fx.set(z,I,U),pi,zx.set(l,S,O)),J.setMatrixAt(J.count,zd),J.setColorAt(J.count,Ox.set(C).multiplyScalar(k)),J.count++)}function f(R,z,I,U=2,M=U){u("shade",R,z+.024,I,pi.setFromEuler(ou.set(-us*.5,0,0)),U,M,1,857114)}function h(){s.length=i.length=r=0;for(let R of Object.values(e))R.count=0}function d(R,z,I,U=180){let M=n.spectate||n.player;return(M.x-R)**2+(M.y-z)**2+(M.z-I)**2<U*U}function g(R,z,I,U,M,l,S,O,C,k="chip",J=13){i.length<1100&&i.push({x:R,y:z,z:I,vx:U,vy:M,vz:l,color:S,size:O,life:C,max:C,kind:k,gravity:J,r:kt()*fs})}function x(R,z,I,U,M,l,S,O=.8,C=""){if(!d(R,z,I))return;let k=n.world;if(!C&&M>.99){for(let T of k.query(R,I,.001))if(R>=T.x1&&R<=T.x2&&I>=T.z1&&I<=T.z2&&Math.abs(T.y2-z)<.01){C=T;break}}let J=O;if(C?.kind){let T=C;U||(J=Math.min(J,2*(R-T.x1),2*(T.x2-R))),M||(J=Math.min(J,2*(z-T.y1),2*(T.y2-z))),l||(J=Math.min(J,2*(I-T.z1),2*(T.z2-I)))}else if(M>.99)if(k.water(R,I))C="water";else{let T=Math.min(.38,O*.32),H=(k.height(R-T,I)-k.height(R+T,I))/(2*T),Z=(k.height(R,I-T)-k.height(R,I+T))/(2*T),de=Math.hypot(H,1,Z);U=H/de,M=1/de,l=Z/de,z=k.height(R,I),de>1.004&&(J=Math.min(J,1.6))}if(C?.kind!=="glass"&&C!=="water"&&J>.045){let T={x:R+U*.007,y:z+M*.007,z:I+l*.007,col:S,nx:U,ny:M,nz:l,size:J,ts:n.time,ref:C};C?.kind==="barrel"&&C.prop&&(T.anchor=C.prop,T.dx=T.x-T.anchor.x,T.dy=T.y-T.anchor.y,T.dz=T.z-T.anchor.z),s[r++%320]=T}for(let T=0;T<(O>1?3:12);T++)g(R,z,I,(kt()-.5)*6+U*3,kt()*5+M*3,(kt()-.5)*6+l*3,S,.022+kt()*.042,.1+kt()*.38);O<=1&&g(R,z,I,U,M,l,S,O,.13,"flash",0)}function _(R,z,I,U,M=4){if(!d(R,z,I,340))return;let l=Math.min(150,Math.ceil((M*21+24)*(n.options?.particles||1)));for(let S=0;S<l;S++){let O=kt()*fs,C=M*(kt()*1.94+.15);S%7===0?g(R,z,I,Math.sin(O)*C,kt()*M+1,Math.cos(O)*C,U,M*1.2,.95+kt()*1.65,"smoke",0):g(R,z,I,Math.sin(O)*C*1.8,kt()*M*2.9,Math.cos(O)*C*1.8,U,.048+kt()*.117,.23+kt()*.64)}g(R,z,I,0,0,0,U,M*1.49,.27,"flash",0),g(R,z,I,0,0,0,16773293,M*.73,.14,"flash",0)}function y(R){if(!d(R.x,R.y,R.z,255))return;pi.setFromUnitVectors(Fd,ru.set(R.vx,R.vy,R.vz).normalize());let z=R.radius||.064;u("tracer",R.x,R.y,R.z,pi,z,z,R.large?z:z*7,R.color,1.6),A(R.x,R.y,R.z,R.color,z*5,.62)}let p=new hn;function A(R,z,I,U,M,l=1){u("flash",R,z,I,p,M,M,1,U,l)}function b(R){let z=n.spectate||n.player;p.setFromEuler(ou.set(z.pitch,z.yaw,0,"YXZ"));for(let I of Object.values(e))I.count=0;for(let I of s){if(n.time-I.ts>(n.options?.persistence||120)||I.ref?.dead||!d(I.x,I.y,I.z,90))continue;I.anchor&&(I.x=I.anchor.x+I.dx,I.y=I.anchor.y+I.dy,I.z=I.anchor.z+I.dz),pi.setFromUnitVectors(Fd,ru.set(I.nx,I.ny,I.nz));let U=n.time-I.ts;u("paint",I.x,I.y,I.z,pi,I.size,I.size*Math.min(1,.79+U*.14),1,I.col,Math.max(.68,1.68-U*.2)),U<3&&A(I.x+I.nx*.01,I.y+.04+I.ny*.01,I.z+I.nz*.01,16776141,I.size*.12,(1-U/3)*.85)}for(let I=i.length-1;I>=0;I--){let U=i[I];if(U.life-=R,U.life<0){i[I]=i[i.length-1],i.pop();continue}U.x+=U.vx*R,U.y+=U.vy*R,U.z+=U.vz*R,U.vy-=U.gravity*R;let M=U.life/U.max,l=U.size;if(U.kind==="flash")A(U.x,U.y,U.z,U.color,l*(1.5-M*.65),M*(l>2?.68:1.15));else if(U.kind==="smoke"){let S=l*Math.min((1.42-M)*1.11,M*3);u("smoke",U.x,U.y,U.z,p,S,S,1,U.color,1)}else pi.setFromEuler(ou.set(U.r*4+U.life*6,U.r+U.life*5,U.r*2)),u("chip",U.x,U.y,U.z,pi,l*M,l*M*.79,l*M*2.33,U.color,1.15)}}function w(){for(let R of Object.values(e))if(R.visible=!!R.count,!!R.count)for(let z of[R.instanceMatrix,R.instanceColor])z.clearUpdateRanges(),z.addUpdateRange(0,R.count*z.itemSize),z.needsUpdate=!0}return{place:u,shade:f,reset:h,close:d,pfx:g,splat:x,burst:_,tracer:y,glow:A,begin:b,flush:w}}var at=Math.random,qi=n=>Math.floor(at()*n),Zr=n=>n[qi(n.length)],au=Math.PI*2,Hn=(n,e,t)=>Math.max(e,Math.min(t,n)),lu=n=>n*n,ds=(n,e)=>Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z),zn=(n,e,t)=>lu(n.x-e.x)+lu(n.y-e.y)+lu(n.z-e.z)<t*t,Wn=(n,e)=>({x:n.x,y:n.y+e,z:n.z}),mn=n=>n.hp>0&&(n.phase==="ground"||n.phase==="chute"||n.phase==="dive"),cu=(n,e)=>n!==e&&n.team!==e.team,xc=[581631,16727511,16757265,9895704,15282505,7953407],Bx={glass:10937595,wood:10512185,door:9006414,metal:9410971,cover:4481396,fence:7688507,tree:5272361,furniture:8608833,barrel:15417377},kx=["Kestrel 9","Dash MX","Vectorline","Reef 44","Coyote","Cinder AR","Vesper","Lancer 6","Ridge 90","Quill","Parallax","Needle XL","Goliath","Piston","Monsoon","Helix 72","Boreal","Canyon","Jackpot","Havoc","Finch","Comet","Clipper","Firefly"],Vx=[[21,.084,32,1.4,111,.015,1,1],[28,.117,27,1.82,137,.01,.96,1],[68,.71,8,2.12,190,.004,.91,1],[24,.1,72,2.78,123,.019,.83,1],[14,.61,8,1.88,94,.087,.93,8],[26,.183,16,1.14,101,.015,1.04,1]],Hx=[[1,1,1,1,1,1],[.91,.85,1.125,1.08,.94,1.06],[1.18,1.24,.8,.94,1.08,.85],[.96,1.02,1.25,1.12,1.09,.9]],nr=kx.map((n,e)=>{let[t,i,s,r,o,a,c,u]=Vx[e>>2],f=Hx[e%4];return{name:n,id:e,damage:t*f[0],interval:i*f[1],max:Math.round(s*f[2]),duration:r*f[3],velocity:o*f[4],spread:a*f[5],speed:c,count:u}}),Wx=[["Armor bundle",500],["Ammo refill",500],["Med kit",600],["Marker upgrade",1e3],["Protective mask",1200],["Portable cover",1500],["Recon drone",2e3],["UAV",3e3],["Counter-UAV",3500],["Paint mortar",4e3],["Paint airstrike",4500],["Advanced UAV",6e3],["Loadout drop",7500]].map(([n,e])=>({name:n,price:e})),ta={meds:[3,16729185,"med kit"],plates:[5,5361138,"armor plate"],grenades:[4,16681774,"grenade"],ammo:[320,16764259,"paintballs"],mask:[65,6610914,"mask"],cash:[1/0,4587410,"cash"],kit:[5,10137854,"upgrade"],support:[1,16765274,"support"],gun:[1,13685985,"marker"]},hu=["Standard","Improved","Advanced","Elite","Legendary","Experimental"],ir=(n,e)=>Math.round(nr[n].max*(1+.085*e)),na=(n,e=0,t=2)=>({weapon:n,tier:e,ammo:ir(n,e),reserve:ir(n,e)*t}),Bd=n=>n.phase==="chute"?2:n.slot,ps=n=>n.guns[Bd(n)],yc=n=>n.tier*10+[3,4,3,3,2,0][n.weapon>>2];function vc(n,e,t,i,s,r){let o=0,a=r.t,c=0,u,f,h;if(Math.abs(e)<1e-8){if(n.x<s.x1||n.x>s.x2)return}else if(h=e>0,u=((h?s.x1:s.x2)-n.x)/e,f=((h?s.x2:s.x1)-n.x)/e,u>o&&(o=u,c=h?-1:1),f<a&&(a=f),o>a)return;if(Math.abs(t)<1e-8){if(n.y<s.y1||n.y>s.y2)return}else if(h=t>0,u=((h?s.y1:s.y2)-n.y)/t,f=((h?s.y2:s.y1)-n.y)/t,u>o&&(o=u,c=h?-2:2),f<a&&(a=f),o>a)return;if(Math.abs(i)<1e-8){if(n.z<s.z1||n.z>s.z2)return}else if(h=i>0,u=((h?s.z1:s.z2)-n.z)/i,f=((h?s.z2:s.z1)-n.z)/i,u>o&&(o=u,c=h?-3:3),f<a&&(a=f),o>a)return;o<=r.t&&a>0&&(r.t=o,r.face=c||2,r.body=s)}function kd(n){let e=n.world,t=Od(n),i=[],s=[],r=[],o=[],a=[],c=[],u=[],f=[],h=[],d=[],g=[],x=0,_=0,y=0,p=(m,F)=>{m.id||n.note(F)},A=(m,F,D)=>{m&&!m.id&&n.reward(F,D)},b=(m,F,D=155)=>{let V=n.spectate||n.player;(F===V||zn(F,V,D))&&n.sound(m,F)},w=()=>n.weather==="rain"?2.75:.68;function R(m,F,D,V,ee=!1,ne=null,B=null,W=!1){let Y={t:1,face:0,body:null},q=Math.max(Math.abs(F),Math.abs(V));if(q<=24){let ae=e.query(m.x+F*.5,m.z+V*.5,q*.5+.025);for(let Q of ae)!Q.dead&&Q!==B&&(!W||Q.kind!=="glass")&&vc(m,F,D,V,Q,Y)}else{let ae=Math.ceil(q/22);for(let Q=0;Q<ae&&Q/ae<Y.t;Q++){let ge=(Q+.5)/ae;for(let Ue of e.query(m.x+F*ge,m.z+V*ge,11.05))!Ue.dead&&Ue!==B&&(!W||Ue.kind!=="glass")&&vc(m,F,D,V,Ue,Y)}}let te=Math.max(1,Math.ceil(q/(ee?2.4:6)));for(let ae=1;ae<=te&&(ae-1)/te<Y.t;ae++){let Q=Math.min(Y.t,ae/te);if(e.height(m.x+F*Q,m.z+V*Q)>m.y+D*Q){let ge=(ae-1)/te;for(let Ue=0;Ue<5;Ue++){let xe=(ge+Q)*.5;e.height(m.x+F*xe,m.z+V*xe)>m.y+D*xe?Q=xe:ge=xe}Y.t=ge,Y.face=2,Y.body=null;break}}if(ee){let ae=m.x+F*.5,Q=m.z+V*.5,ge=Math.abs(F)*.5+.47,Ue=Math.abs(V)*.5+.47;if(n.vehicles)for(let xe of n.vehicles){if(Math.abs(xe.x-ae)>ge+2||Math.abs(xe.z-Q)>Ue+2||xe.driver===ne)continue;let He=Math.sin(xe.yaw),tt=Math.cos(xe.yaw),At=m.x-xe.x,xi=m.z-xe.z,_s={x:At*tt-xi*He,y:m.y-xe.y,z:At*He+xi*tt},In=xe.driver?xe.seat+.14:xe.eye-.19,Ms={x1:-xe.width,x2:xe.width,y1:xe.boat?-.14:.13,y2:In,z1:-xe.a-.32,z2:xe.a+.32,vehicle:xe};vc(_s,F*tt-V*He,D,F*He+V*tt,Ms,Y)}for(let xe of d){let He=xe.actor;!mn(He)||!cu(He,ne)||Math.abs(He.x-ae)>ge||Math.abs(He.z-Q)>Ue||vc(m,F,D,V,xe,Y)}}return Y}function z(m,F){return!R(m,F.x-m.x,F.y-m.y,F.z-m.z,!1,null,null,!0).face}function I(m,F,D){return!R(m,F.x-m.x,F.y-m.y,F.z-m.z,!1,null,D).face}function U(){let m=0;for(let F of n.actors)if(mn(F)){let D=d[m]||(d[m]={});D.x1=F.x-.39,D.x2=F.x+.39,D.z1=F.z-.39,D.z2=F.z+.39,D.y1=F.y,D.y2=F.y+(F.eye||1.64)+.21,D.actor=F,m++}d.length=m}function M(m,F=!1){let D=n.mode==="training",V=F?2:D?10:n.mode==="realistic"?1:3;Object.assign(m,{hp:100,armor:F?50:100,cash:D?18e3:0,slot:0,guns:[na(0,0,V),null,na(20,0,V)],plates:F?0:1,meds:1,grenades:n.mode==="chaos"?4:1,mask:0,support:D?"Paint airstrike":"",uav:0,advanced:0,jam:0,scan:0,flash:0,kick:0,reloadEnd:0,reloadLength:1,reloadGun:null,ready:0,burst:0,trigger:"AUTO",useReady:0,pingReady:0,shotSeq:0,paintedAt:0,lastPaint:0})}function l(m,F=Bd(m)){let D=m.guns[F];if(!D)return null;let V=nr[D.weapon],ee=D.tier;return{...D,slot:F,name:V.name,max:ir(D.weapon,ee),mode:m.trigger,speed:V.speed+.008*ee,velocity:V.velocity*(1+.035*ee),reload:m.reloadGun===D&&m.reloadEnd>n.time?Hn(1-(m.reloadEnd-n.time)/m.reloadLength,.001,.999):0}}function S(m,F){return m.phase==="chute"||!m.guns[F]||F===m.slot?!1:(m.slot=F,m.reloadEnd=0,m.reloadGun=null,m.burst=0,m.ready=Math.max(m.ready,n.time+.11),!0)}function O(m){let F=ps(m);return!F||m.reloadEnd>n.time||F.ammo>=ir(F.weapon,F.tier)?!1:F.reserve?(m.reloadGun=F,m.reloadLength=nr[F.weapon].duration*(1-.064*F.tier),m.reloadEnd=n.time+m.reloadLength,m.burst=0,b("reload",m,25),!0):(p(m,"Out of paint \xB7 switch markers"),!1)}function C(m){m.trigger=m.trigger==="AUTO"?"BURST":m.trigger==="BURST"?"SINGLE":"AUTO",m.burst=0,p(m,m.trigger)}function k(m,F=!1){if(m.phase!=="ground"&&m.phase!=="chute"||!mn(m)||m.ready>n.time||m.reloadEnd>n.time||!F&&m.burst)return!1;let D=ps(m);if(!D.ammo){if(!O(m)&&(m.ready=n.time+.27,b("empty",m,4),m.id)){let ge=m.guns.findIndex(Ue=>Ue&&(Ue.ammo||Ue.reserve));ge>=0&&S(m,ge)}return!1}let V=nr[D.weapon],ee=D.tier,ne=V.velocity*(1+.035*ee),B=m.aim||0,W=Math.hypot(m.vx||0,m.vz||0),Y=V.spread*(1-ee*.069)*(m.phase==="chute"?2.15:1+W*.046)*(m.stance===1?.8:m.stance===2?.63:1)*(1-(V.count>1?.24:.71)*B);m.protect=0,D.ammo--,m.shotSeq++,m.trigger==="BURST"&&!F&&(m.burst=2),m.ready=n.time+Math.max(.045,V.interval*(1-.044*ee)*(m.trigger==="SINGLE"?1.45:1))+(m.trigger==="BURST"&&!m.burst?.22:0);let q=m.kick||0;m.kick=Hn(q+.26*(1-.08*ee),0,1);let te=ee===5||n.mode==="chaos"?Zr(xc):m.color??xc[m.id%6],ae=m.id===0&&m.phase==="ground"?(n.lean||0)*.3:0,Q=Wn(m,m.eye);if(ae){let ge={x:Q.x+Math.cos(m.yaw)*ae,y:Q.y,z:Q.z-Math.sin(m.yaw)*ae};I(Q,ge)&&Object.assign(Q,ge)}for(let ge=0;ge<V.count&&o.length<950;ge++){let Ue=m.yaw+(at()-at())*Y*1.8,xe=m.pitch+(at()-at())*Y*1.8+q*.007,He=-Math.sin(Ue)*Math.cos(xe)*ne,tt=Math.sin(xe)*ne,At=-Math.cos(Ue)*Math.cos(xe)*ne;o.push({x:Q.x,y:Q.y,z:Q.z,vx:He,vy:tt,vz:At,owner:m,color:te,life:3.45,damage:V.damage*(1+ee*.032),ricochet:ee===5&&D.weapon%4===0,burst:ee===5&&D.weapon%4===1||n.mode==="chaos"&&m.shotSeq%5===0,sticky:ee===5&&D.weapon%4===2,blind:ee===5&&D.weapon%4===3})}return b("fire",m,ee<4?150:96),!0}function J(m,F,D,V="paint"){if(!mn(m)||m.protect>n.time||!(D>0)||F&&F!==m&&!cu(m,F))return!1;let ee=Math.min(m.armor,D),ne=m.hp;m.armor-=ee,m.hp=Math.max(0,m.hp-(D-ee));let B=ee+ne-m.hp,W=ee>0&&m.armor<=0;return V!=="fire"&&(F===n.player?b(ee?"armor":"hit",F):b(ee?"armor":"hit",m,30)),F&&F!==m&&(V!=="fire"&&A(F,5,"Paint hit"),W&&(A(F,50,"Armor broken"),b("break",m,36))),n.hit(F,m,B,W?"break":V),m.hp||n.kill(m,F,V),!0}function T(m){if(!mn(m)||m.phase!=="ground"||m.ready>n.time)return;m.protect=0,m.ready=n.time+.47,m.kick=1,U();let F=Wn(m,m.eye-.23),D=-Math.sin(m.yaw)*Math.cos(m.pitch)*2.6,V=Math.sin(m.pitch)*2.6,ee=-Math.cos(m.yaw)*Math.cos(m.pitch)*2.6,ne=R(F,D,V,ee,!0,m);if(!ne.body)return;let B=ne.body.actor;if(ne.body.vehicle){let W=ne.body.vehicle;W.stain=m.color,W.stainedAt=n.time,W.hp=Math.max(0,W.hp-6)}else B?(t.burst(B.x,B.y+B.eye*.72,B.z,m.color,1.6),J(B,m,88,"tag")):ue(ne.body,62,m)}function H(m){if(!mn(m)||m.phase!=="ground"||m.useReady>n.time)return;if(!m.grenades){p(m,"No grenades");return}m.protect=0,m.grenades--,m.useReady=n.time+.78;let F=m.pitch+.11,D=Math.cos(F)*28;o.push({x:m.x,y:m.y+m.eye,z:m.z,vx:-Math.sin(m.yaw)*D,vy:Math.sin(F)*28+2,vz:-Math.cos(m.yaw)*D,color:m.color,owner:m,large:!0,grenade:!0,radius:.2,life:1.52,damage:127,blast:8.25}),b("grenade",m,34)}function Z(m,F){if(!mn(m)||m.useReady>n.time)return;let D=F==="plates";if(!m[F]){p(m,D?"No plates":"No med kits");return}let V=D?"armor":"hp";if(!(m[V]>=100))return m[V]=Math.min(100,m[V]+(D?50:70)),m[F]--,m.useReady=n.time+1.2,b("heal",m,16),p(m,D?"Armor replenished":"Health replenished"),!0}function de(m){if(mn(m)){if(m.pingReady>n.time){p(m,"Recon ready in "+Math.ceil(m.pingReady-n.time)+"s");return}m.pingReady=n.time+26,m.scan=n.time+5,b("uav",m,45),p(m,"Pulse scan \xB7 5s");for(let F of u)zn(m,F,6)&&(F.until=n.time)}}function pe(m,F,D,V,ee,ne,B,W,Y={}){let q={x1:F-ee/2,x2:F+ee/2,y1:D,y2:D+ne,z1:V-B/2,z2:V+B/2,kind:m,hp:W},te={kind:m,x:F,y:D,z:V,box:q,...Y};return q.prop=te,e.add(q),te}function ve(m,F){f.push({at:n.time+m,fn:F})}function Ie(m,F,D,V,ee=8){if(u.length>=40||e.water?.(m,D)||u.some(B=>zn(B,{x:m,y:F,z:D},1.64)))return;let ne=n.time+ee*(n.weather==="rain"?.32:1);u.push({x:m,y:F,z:D,source:V,until:ne,next:n.time+at()*.4})}function Re(m,F,D){!m||m.dead||!e.move||(m.moving||(g.push(m),m.moving=!0,m.vx=m.vz=0),m.vx=Hn(m.vx+F,-8,8),m.vz=Hn(m.vz+D,-8,8))}function se(m){for(let F=g.length-1;F>=0;F--){let D=g[F],V=D.box;if(D.dead||Math.abs(D.vx)+Math.abs(D.vz)<.07){D.moving=!1,g.splice(F,1);continue}let ee=D.x+D.vx*m,ne=D.z+D.vz*m,B=e.query(ee,ne,.38).find(q=>q!==V&&q.y2>D.y+.15&&q.y1<D.y+1.07);if(B||n.actors.some(q=>mn(q)&&zn(D,q,.69))){B?.kind==="barrel"&&Re(B.prop,D.vx*.46,D.vz*.46),D.vx*=-.4,D.vz*=-.4;continue}let W=e.height(ee,ne);if(Math.abs(W-D.y)>.41){D.vx=D.vz=0;continue}let Y=Math.exp(-m*3.1);D.vx=(D.vx+m*(W-e.height(ee+.16,ne))*28)*Y,D.vz=(D.vz+m*(W-e.height(ee,ne+.16))*28)*Y,D.x=ee,D.y=W,D.z=ne,Object.assign(V,{x1:ee-.38,x2:ee+.38,y1:W,y2:W+1.12,z1:ne-.38,z2:ne+.38}),e.move(V)}}function ue(m,F,D,V=0){if(!m||m.dead||!Number.isFinite(m.hp)||m.hp<=0||(m.hp-=F,m.hp>0))return;let ee=m.kind,ne=m.prop,B=(m.x1+m.x2)*.5,W=(m.z1+m.z2)*.5,Y=(m.y1+m.y2)*.5;if(e.remove(m),m.dead=!0,ne&&(ne.dead=!0),ee==="barrel"){let q=Zr(xc);ve(.105,()=>{V>0&&(A(D,150,"Chain reaction \xD7"+(V+1)),D&&(D.cash+=100,D.id||(n.gotCash+=100))),we(B,Y,W,8.35,131,D,q,V+1,"chain"),Ie(B,m.y1+.05,W,D)})}else ee==="crate"&&!ne.open?Ge(ne,D,!1):ee==="jammer"&&ne.owner&&(ne.owner.jammer=null);if(t.close(B,Y,W,130)){let q=ee==="glass",te=Math.ceil((q?30:15)*(n.options.debris||1));for(let ae=0;ae<te;ae++){let Q=m.x1+at()*(m.x2-m.x1),ge=m.y1+at()*(m.y2-m.y1),Ue=m.z1+at()*(m.z2-m.z1);t.pfx(Q,ge,Ue,(at()-.5)*7,at()*4,(at()-.5)*7,Bx[ee]??10060917,(q?.025:.061)+at()*.055,.4+at()*.62)}b("break",{x:B,y:Y,z:W},69)}D&&(D.id||(n.gotCash+=ee==="barrel"?70:15),D.cash+=ee==="barrel"?70:15,A(D,ee==="barrel"?35:10,ee==="glass"?"Glass shattered":"Cover destroyed"))}function we(m,F,D,V,ee,ne,B,W=0,Y="blast"){let q={x:m,y:F,z:D},te=n.mode==="chaos",ae=V*(te?1.14:1);if(t.burst(m,F,D,B,ae),b("boom",q,265),t.close(m,F,D,185)){let Q=e.surface(m,D,F+.17);F-Q<ae&&t.splat(m,Q,D,0,1,0,B,ae*1.34);for(let ge=0;ge<17;ge++){let Ue=at()*au,xe=at()*ae*.9,He=m+Math.cos(Ue)*xe,tt=D+Math.sin(Ue)*xe,At=e.surface(He,tt,F+1.5);Math.abs(F-At)<ae&&t.splat(He,At,tt,0,1,0,B,.5+at()*2.1)}}for(let Q of n.actors)if(mn(Q)&&zn(Q,q,ae+2)){let ge=Wn(Q,Q.eye*.56),Ue=Math.max(.34,ds(ge,q));if(Ue>ae)continue;let xe=(1-Ue/ae)*(I(q,ge)?1:.12),He=xe*(te?29:16);Q.vx+=He*(Q.x-m)/Ue,Q.vy+=He*.57,Q.vz+=He*(Q.z-D)/Ue,xe>.15&&(Q.flash=Math.max(Q.flash||0,n.time+.41+xe*.65)),xe>.08&&J(Q,ne,ee*xe,Y==="airstrike"?"airstrike":Y)}if(n.vehicles)for(let Q of n.vehicles)zn(Q,q,ae)&&(Q.stain=B,Q.stainedAt=n.time,Q.hp=Math.max(0,Q.hp-ee*.26*(1-ds(Q,q)/ae)));for(let Q of[...e.query(m,D,ae)])if(!Q.dead&&Number.isFinite(Q.hp)){let ge={x:Hn(m,Q.x1,Q.x2),y:Hn(F,Q.y1,Q.y2),z:Hn(D,Q.z1,Q.z2)},Ue=ds(q,ge);if(Ue>=ae)continue;let xe=(1-Ue/ae)*(I(q,ge,Q)?1:.28);ue(Q,ee*xe*(Q.kind==="glass"?2:Q.kind==="metal"?.7:1),ne,W),!Q.dead&&Q.kind==="barrel"&&Re(Q.prop,(ge.x-m)*xe*2,(ge.z-D)*xe*2),xe>.4&&["door","wood","furniture","fence","crate"].includes(Q.kind)&&Ie(ge.x,Q.y1,ge.z,ne,5.5)}for(let Q of s)if(zn(q,Q,ae)&&I(q,Q)){let ge=Math.max(.5,ds(q,Q)),Ue=(1-ge/ae)*9/ge;Q.vx=(Q.x-m)*Ue,Q.vy=4,Q.vz=(Q.z-D)*Ue,Q.loose=!0,Q.target=null}}function be(){for(let m=u.length-1;m>=0;m--){let F=u[m];if(F.until<=n.time){u.splice(m,1);continue}if(!(F.next>n.time)){F.next=n.time+.5;for(let D of n.actors)mn(D)&&zn(D,F,2.32)&&I(F,Wn(D,.5))&&J(D,F.source,8,"fire");for(let D of[...e.query(F.x,F.z,3.2)]){if(D.dead||D.y1>F.y+2.2||D.y2<F.y-.24||!["barrel","wood","door","crate","fence","furniture","tree"].includes(D.kind))continue;let V=Hn(F.x,D.x1,D.x2),ee=Hn(F.z,D.z1,D.z2),ne=Math.hypot(V-F.x,ee-F.z);ne>3.2||(ne<1.8&&ue(D,9,F.source,1),ne>1.62&&n.weather!=="rain"&&at()<.12&&Ie(V,D.y1+.1,ee,F.source,Math.min(5.5,F.until-n.time+.5)))}}}}function Xe(m,F){m.life-=F;let D=m.large?.056:n.mode==="realistic"?.24:.105,V=m.large?14.6:n.mode==="realistic"?15.5:9.81;m.vy-=V*F,m.vx+=w()*F;let ee=1-F*D;m.vx*=ee,m.vy*=ee,m.vz*=ee;let ne=m.vx*F,B=m.vy*F,W=m.vz*F,Y=R(m,ne,B,W,!m.large,m.owner);if(m.x+=ne*Y.t,m.y+=B*Y.t,m.z+=W*Y.t,m.life<=0)return m.large&&we(m.x,m.y,m.z,m.blast,m.damage,m.owner,m.color,0,m.grenade?"grenade":"airstrike"),!0;if(!Y.face)return!1;let q=Math.abs(Y.face)===1?Math.sign(Y.face):0,te=Math.abs(Y.face)===2?Math.sign(Y.face):0,ae=Math.abs(Y.face)===3?Math.sign(Y.face):0,Q=Y.body,ge=Q?.actor,Ue=m.vx*q+m.vy*te+m.vz*ae;if(Q?.vehicle){let tt=Q.vehicle;return tt.hp=Math.max(0,tt.hp-m.damage*.19),tt.stain=m.color,tt.stainedAt=n.time,t.close(m.x,m.y,m.z)&&t.burst(m.x,m.y,m.z,m.color,.67),b("armor",tt,27),!0}if(ge){let tt=m.y-ge.y,At=tt>ge.eye-.115?"helmet":tt<ge.eye*.47?"leg":Math.min(Math.abs(m.x-ge.x),Math.abs(m.z-ge.z))>.265?"arm":"torso",xi={helmet:1.65,leg:.78,arm:.85,torso:1}[At];return t.close(ge.x,ge.y,ge.z)&&t.burst(m.x,m.y,m.z,m.color,.68),m.blind&&(ge.flash=n.time+1.42),J(ge,m.owner,m.damage*xi,At)&&(ge.vx+=m.vx*.005,ge.vz+=m.vz*.005,ge.lastPaint=m.color,ge.paintedAt=n.time),m.burst&&we(m.x,m.y,m.z,2.3,22,m.owner,m.color),!0}if(m.grenade&&Math.abs(Ue)>3||!m.large&&(m.ricochet||Q?.kind==="metal"&&Math.abs(Ue)<26&&at()<.33)){let tt=m.grenade?.54:.81;return m.vx=(m.vx-2*q*Ue)*tt,m.vy=(m.vy-2*te*Ue)*tt,m.vz=(m.vz-2*ae*Ue)*tt,m.x+=q*.059,m.y+=te*.059,m.z+=ae*.059,m.ricochet=!1,!1}if(m.large)return we(m.x+q*.05,m.y+te*.05,m.z+ae*.05,m.blast,m.damage,m.owner,m.color,0,m.grenade?"grenade":"airstrike"),!0;let He=Q?.kind==="wood"?.64:Q?.kind==="metal"?.93:.77;t.splat(m.x,m.y,m.z,q,te,ae,m.color,He,Q||"ground"),Q&&ue(Q,m.damage,m.owner),Q?.kind==="barrel"&&!Q.dead&&Re(Q.prop,m.vx*.016,m.vz*.016),m.burst&&we(m.x+q*.06,m.y+te*.06,m.z+ae*.06,2.9,34,m.owner,m.color),m.sticky&&ve(.63,()=>we(m.x+q*.1,m.y+te*.1,m.z+ae*.1,4.1,54,m.owner,m.color));for(let tt of u)zn(m,tt,1.55)&&(tt.until-=2.4);return!0}function ze(m,F,D,V,ee=!1){let ne=pe("crate",m,F,D,1.36,.72,.85,75,{tier:V,open:!1,air:ee,when:0});return i.push(ne),ne}function Ae(m,F,D,V=0){if(s.length>=1550&&(n.mode==="training"||n.mode==="endless")&&s.splice(0,100),!D)return;let ee=at()*au,ne=.42+at()*2.3;s.push({id:y++,key:F,value:D,x:m.x,y:m.y,z:m.z,vx:Math.sin(ee)*ne,vy:1.45+at()*2,vz:Math.cos(ee)*ne,loose:!0,target:null,delay:n.time+V,color:F==="gun"?gc[D.tier]:ta[F][1]})}function Le(m){let F=Wn(m,.59);for(let V of m.guns)V&&Ae(F,"gun",{...V},.25);for(let V of["cash","grenades","meds","support","mask"])m[V]&&Ae(F,V,m[V],.23);Ae(F,"plates",m.plates+Math.ceil(m.armor/50),.25);let D=m.guns.reduce((V,ee)=>V+(ee?Math.floor(ee.reserve*.42):0),0);Ae(F,"ammo",Math.max(16,D),.24)}function Ge(m,F,D=!0){if(m.open)return;m.open=!0,m.when=n.time;let V=Wn(m,.81),ee=m.tier,ne=n.mode==="chaos"||m.air;Ae(V,"gun",na(qi(20),ee,2)),ee>=3&&at()<.28&&Ae(V,"gun",na(21+qi(3),ee,2)),Ae(V,"ammo",32+qi(32)+16*ee),Ae(V,"cash",(4+qi(7)+ee*3)*(ne?200:100)),Ae(V,Zr(["meds","plates","grenades"]),1+qi(2)),(ee>1||at()<.6||ne)&&Ae(V,"kit",ne?2:1),(ee>2||at()<.15)&&Ae(V,"mask",28),(ne||at()<.085)&&Ae(V,"support",Zr(["UAV","Paint mortar","Paint airstrike","Portable cover"])),m.air&&(Ae(V,"plates",3),Ae(V,"gun",na(8+qi(4),5,3))),D&&(A(F,25,"Supply case"),b("crate",m,38)),t.close(m.x,m.y,m.z)&&t.burst(m.x,m.y+.85,m.z,gc[ee],1)}function rt(m,F=1){let D=ps(m);if(D.tier>=5)return!1;let V=ir(D.weapon,D.tier);return D.tier=Math.min(5,D.tier+F),D.ammo+=ir(D.weapon,D.tier)-V,p(m,hu[D.tier]+" \xB7 "+nr[D.weapon].name+" \u2191"),!0}function $(m,F){let D=F.key;if(D==="gun"){let V=F.value,ee=V.weapon>=20?2:m.guns[0]?m.guns[1]?-1:1:0;return ee>=0&&!m.guns[ee]||m.guns.some(ne=>ne&&ne.weapon===V.weapon&&ne.tier<V.tier)||m.id&&yc(V)>yc(ps(m))}return D==="support"?!m.support:D==="kit"?ps(m).tier<5:D==="ammo"?m.guns.some(V=>V&&V.reserve<ta.ammo[0]):m[D]<ta[D][0]}function it(m,F,D=!1){if(!D&&!$(m,F))return!1;let V=F.key,ee=F.value;if(V==="gun"){let ne=m.guns.findIndex(Y=>Y&&Y.weapon===ee.weapon&&Y.tier<ee.tier),B=ee.weapon>=20?2:D?m.slot===2?0:m.slot:ne>=0?ne:m.guns[0]?m.guns[1]?m.slot===2?0:m.slot:1:0,W=m.guns[B];W&&Ae(Wn(m,.59),"gun",W,1),m.guns[B]=ee,(D||m.id&&yc(ee)>yc(ps(m)))&&S(m,B),W===m.reloadGun&&(m.reloadEnd=0,m.reloadGun=null),p(m,"Slot "+(B+1)+" \xB7 "+nr[ee.weapon].name)}else if(V==="ammo"){let ne=ee;for(let B of[ps(m),...m.guns]){if(!B||B.reserve>=320)continue;let W=Math.min(ne,320-B.reserve);if(B.reserve+=W,ne-=W,ne<=0)break}if(ne===ee)return!1;p(m,"+"+(ee-ne)+" paintballs")}else if(V==="kit"){if(!rt(m,ee))return!1}else if(V==="support")m.support&&Ae(Wn(m,.53),"support",m.support,1),m.support=ee,p(m,"5 \xB7 "+ee);else{let ne=Math.min(ta[V][0]-m[V],ee);m[V]+=ne,V==="cash"&&!m.id&&(n.gotCash+=ne),p(m,V==="cash"?"+$"+ne:V==="mask"?"+"+Math.ceil(ne)+"s haze mask":"+"+ne+" "+ta[V][2]+(ne>1?"s":""))}return F.used=!0,b("pickup",m,10),!0}function $e(m,F,D,V,ee=!0){let ne=null;for(let B of F){if(B.dead||!zn(m,B,D)||!V(B))continue;let W=ds(m,B);ee&&!I(Wn(m,Math.min(1.19,m.eye)),Wn(B,B.key?.04:.55),B.box)||(ne=B,D=W)}return ne}function st(m){if(m.phase!=="ground")return"";if($e(m,r,3.35,()=>!0))return"E \xB7 Buy station";let D=$e(m,i,3.2,ee=>!ee.open);if(D)return"E \xB7 Open "+hu[D.tier].toLowerCase()+" case";let V=$e(m,s,2.92,ee=>!ee.used&&ee.delay<=n.time&&(ee.key==="gun"||ee.key==="support"));return V?"F \xB7 "+(V.key==="gun"?hu[V.value.tier]+" "+nr[V.value.weapon].name:V.value):""}function ke(m){if(m.phase!=="ground")return!1;if($e(m,r,3.35,()=>!0))return"shop";let D=$e(m,i,3.2,V=>!V.open);return D?(Ge(D,m),"crate"):!1}function Et(m){if(m.phase!=="ground")return;let F=$e(m,s,2.92,D=>!D.used&&D.delay<=n.time&&(D.key==="gun"||D.key==="support"));if(F)return it(m,F,!0)}function qe(m){let F=n.time>=x;F&&(x=n.time+.12);for(let D=s.length-1;D>=0;D--){let V=s[D];if(V.used){s[D]=s[s.length-1],s.pop();continue}if(!V.target&&F&&n.time>V.delay){let ee=1/0,ne=n.magnet===!0?3.6:n.magnet===!1?.82:n.magnet??3.6;for(let B of n.actors)if(B.phase==="ground"&&mn(B)&&zn(V,B,B.id?3.45:ne)){let W=ds(V,B);W<ee&&$(B,V)&&I(V,Wn(B,B.eye*.66))&&(V.target=B,ee=W)}}if(V.target){let ee=V.target,ne=Wn(ee,ee.eye*.66),B=ds(ne,V);if(!mn(ee)||!$(ee,V)||B>5.5||!I(V,ne)){V.target=null,V.vx=V.vy=V.vz=0,V.loose=!0;continue}if(B<.34){it(ee,V);continue}let W=Math.min(1,m*(4.4+13/(B+.42))),Y=(ne.x-V.x)*W,q=(ne.y-V.y)*W,te=(ne.z-V.z)*W,ae=m*Math.min(2.35,B),Q={x:V.x+Y,y:V.y+q+ae,z:V.z+te};V.y=I(V,Q)?Q.y:V.y+q,V.x=Q.x,V.z=Q.z,at()<.3&&t.close(V.x,V.y,V.z,15)&&t.pfx(V.x,V.y,V.z,0,0,0,V.color,.055,.15,"chip",0)}else if(V.loose){V.vy-=11.5*m;let ee=V.vx*m,ne=V.vy*m,B=V.vz*m,W=R(V,ee,ne,B);V.x+=ee*W.t,V.z+=B*W.t,V.y+=ne*W.t,W.face&&(W.face===2?(V.y+=.155,V.loose=!1):W.face===-2?V.vy=-1:(V.x-=ee*.12,V.z-=B*.12,V.vx*=-.43,V.vz*=-.43))}}}function X(){return Wx.map(m=>({...m,price:n.sale>n.time?Math.round(m.price*.7):m.price}))}function P(m,F){let D=X()[F];if(!D||!mn(m)||!$e(m,r,3.65,()=>!0))return p(m,"Move closer to station"),!1;if(m.cash<D.price)return p(m,"Need $"+(D.price-m.cash)+" more"),!1;if(F===0&&m.plates===5&&m.armor===100||F===1&&m.guns.every(V=>!V||V.reserve>=320)||F===2&&m.meds>=3||F===3&&ps(m).tier===5||F===4&&m.mask>=60)return p(m,"Already full"),!1;if(F===0&&(m.armor=100,m.plates=Math.min(5,m.plates+2)),F===1)for(let V of m.guns)V&&(V.reserve=320);return F===2&&m.meds++,F===3&&rt(m),F===4&&(m.mask=65),F>=5&&(m.support&&Ae(Wn(m,.65),"support",m.support,1.5),m.support=D.name),m.cash-=D.price,b("pickup",m,12),p(m,(F>=5?"5 \xB7 ":"")+D.name+"  \u2212$"+D.price),!0}function le(m,F){let D=e.surface(m,F),V={x:m,y:D+89,z:F,tier:4+qi(2),air:!0,open:!1,falling:!0,ground:D};return i.push(V),zn(V,n.player,280)&&(b("plane",V,400),n.note("Supply drop inbound")),V}function ye(m,F,D){let V=Hn(F.x,-694,694),ee=Hn(F.z,-694,694),ne=e.surface(V,ee),B=Math.atan2(m.x-V,m.z-ee),W={x:V,y:ne,z:ee,yaw:B,air:D,start:n.time};h.push(W),zn(W,n.player,130)&&(b("warning",W,135),n.note(D?"Incoming paint airstrike":"Incoming paint mortar")),D&&ve(.7,()=>b("plane",W,340));let Y=D?11:8;for(let q=0;q<Y;q++){let te=D?(q-(Y-1)/2)*4:at()*20-10,ae=D?at()*5-2.5:at()*20-10,Q=Math.sin(B)*te+Math.cos(B)*ae,ge=Math.cos(B)*te-Math.sin(B)*ae;ve((D?2.06:1.31)+q*(D?.087:.269),()=>{o.push({x:V+Q,y:ne+(D?48:37),z:ee+ge,vx:0,vy:-47,vz:0,color:Zr(xc),owner:m,large:!0,radius:.53,damage:D?188:148,blast:D?10.5:8.65,life:3.7})})}}function Se(m,F){let D=m.support;if(!mn(m)||m.phase!=="ground")return!1;if(!D)return p(m,"Buy support at a station"),!1;let V=F;if((!V||!Number.isFinite(V.x)||!Number.isFinite(V.z))&&(V={x:m.x-Math.sin(m.yaw)*32,z:m.z-Math.cos(m.yaw)*32}),(D==="Paint airstrike"||D==="Paint mortar")&&ye(m,V,D==="Paint airstrike"),D==="Loadout drop"&&le(V.x,V.z),D==="UAV"||D==="Advanced UAV"||D==="Recon drone"){let ee=D==="Advanced UAV"?44:D==="UAV"?31:20;if(m.uav=n.time+ee,D==="Advanced UAV"&&(m.advanced=n.time+ee),D==="Recon drone"){m.scan=n.time+ee;let ne=pe("drone",m.x,m.y+8,m.z,1.35,.62,1.35,54,{owner:m,until:m.uav});ne.yaw=m.yaw,ne.pitch=-.68,c.push(ne),m.id||(n.drone=ne,n.clearKeys())}b("uav",m,85)}if(D==="Counter-UAV"||D==="Portable cover"){let ee=D==="Portable cover",ne=m.x-Math.sin(m.yaw)*2.54,B=m.z-Math.cos(m.yaw)*2.54,W=e.surface(ne,B,m.y+.4),Y=Math.abs(Math.sin(m.yaw))>.707,q=ee?Y?.26:2.6:.74,te=ee?Y?2.6:.26:.74;if(Math.abs(W-m.y)>.8||!z(Wn(m,.71),{x:ne,y:W+.88,z:B})||e.query(ne,B,1.32).some(Q=>Q.y2>W+.09&&Q.y1<W+1.55&&Q.x1<ne+q/2&&Q.x2>ne-q/2&&Q.z1<B+te/2&&Q.z2>B-te/2)||n.actors.some(Q=>mn(Q)&&zn(Q,{x:ne,y:W,z:B},1.62)))return p(m,"Clear space needed"),!1;let ae=pe(ee?"cover":"jammer",ne,W,B,q,ee?1.54:2.1,te,ee?226:85,{side:Y,owner:m,until:n.time+(ee?55:32)});c.push(ae),ee||(m.jammer=ae),b(ee?"crate":"uav",m,48)}return p(m,D+" deployed"),m.support="",!0}function me(m){for(let F=h.length-1;F>=0;F--)n.time-h[F].start>7&&h.splice(F,1);for(let F=c.length-1;F>=0;F--){let D=c[F];if(D.dead||D.until<n.time){D.dead||e.remove(D.box),D.kind==="drone"&&D.owner.uav===D.until&&(D.owner.scan=0,D.owner.uav=0),c.splice(F,1);continue}if(D.kind==="jammer")for(let V of n.actors)mn(V)&&cu(V,D.owner)&&zn(V,D,220)&&(V.jam=n.time+.36);if(D.kind==="drone"&&e.move){let V=D.owner,ee=V.x+Math.sin(n.time)*4,ne=V.z+Math.cos(n.time)*4,B=e.surface(ee,ne)+10+Math.sin(n.time*2);if(D===n.drone){let ae=n.keys,Q=+!!ae.forward-!!ae.back,ge=+!!ae.right-!!ae.left,Ue=+!!ae.jump-!!ae.crouch,xe=Math.sin(D.yaw),He=Math.cos(D.yaw);ee=Hn(D.x+10*(He*ge-xe*Q),Math.max(-695,V.x-110),Math.min(695,V.x+110)),ne=Hn(D.z-10*(xe*ge+He*Q),Math.max(-695,V.z-110),Math.min(695,V.z+110));let tt=e.height(D.x,D.z);B=Hn(D.y+Ue*6,tt+3,tt+66),e.query(D.x+(ee-D.x)*.06,D.z+(ne-D.z)*.06,.9).some(At=>At!==D.box&&At.y2>D.y-.16&&At.y1<D.y+.97)&&(ee=D.x,ne=D.z,B=D.y+3)}let W=(ee-D.x)*m*1.78,Y=(B-D.y)*m*1.78,q=(ne-D.z)*m*1.78;D.x+=W,D.z+=q,D.y+=Y;let te=D.box;te.x1+=W,te.x2+=W,te.z1+=q,te.z2+=q,te.y1+=Y,te.y2+=Y,e.move(te)}}for(let F of i)F.falling&&(F.y-=m*8.25,F.y<=F.ground&&(F.y=F.ground,F.falling=!1,F.box=pe("crate",F.x,F.y,F.z,1.36,.72,.85,75).box,F.box.prop=F,b("crate",F,75)))}function Ze(m){U();for(let F of n.actors)if(mn(F)){if(F.reloadGun&&n.time>=F.reloadEnd){let D=F.reloadGun,V=Math.min(D.reserve,ir(D.weapon,D.tier)-D.ammo);D.ammo+=V,D.reserve-=V,F.reloadGun=null,F.reloadEnd=0}F.burst>0&&n.time>=F.ready&&(F.burst--,k(F,!0)),F.kick=Math.max(0,F.kick-m*1.81)}for(let F=f.length-1;F>=0;F--)f[F].at<=n.time&&f.splice(F,1)[0].fn();for(let F=o.length-1;F>=0;F--)Xe(o[F],m)&&(o[F]=o[o.length-1],o.pop());n.time>=_&&(be(),_=n.time+.18),g.length&&se(m),me(m),qe(m)}let De=new sn,Oe=new hn;function pt(m){let F=n.time;t.begin(m);let{place:D,glow:V,close:ee,shade:ne}=t;for(let B of o)t.tracer(B);for(let B of n.actors)B!==n.player&&B.phase==="ground"&&B.grounded&&ee(B.x,B.y,B.z,68)&&ne(B.x,B.y,B.z,1.25,1.18);for(let B of n.actors)if(!(B===(n.spectate||n.player)||!mn(B)||!B.paintedAt||F-B.paintedAt>35||!ee(B.x,B.y,B.z,44)))for(let W of[-1,1])D("tracer",B.x+W*Math.sin(B.yaw)*.218,B.y+B.eye*.69,B.z+W*Math.cos(B.yaw)*.218,B.yaw,.23,.17,.067,B.lastPaint);for(let B of r)if(ee(B.x,B.y,B.z,240)&&(D("kiosk",B.x,B.y,B.z),ne(B.x,B.y,B.z,3.7,2.8),ee(B.x,B.y,B.z,115))){let W=B.y+3.14+.17*Math.sin(2*F);D("stripe",B.x,W,B.z,F,.48,.125,.125,6750143),D("stripe",B.x,W,B.z,F,.125,.48,.125,6750143),V(B.x,W,B.z,3604432,1.78,.6),V(B.x,B.y+1.46,B.z+.6,2359230,1.52,.34)}for(let B of a)!B.dead&&ee(B.x,B.y,B.z,152)&&(D("drum",B.x,B.y,B.z),ne(B.x,B.y,B.z,1.83));for(let B of i)if(!B.dead&&ee(B.x,B.y,B.z,B.air?470:125)){let W=gc[B.tier];D("case",B.x,B.y,B.z);let Y=B.open?Math.min(1,(F-B.when)*4.1)*1.92:0;if(Oe.setFromEuler(De.set(-Y,0,0)),D("lid",B.x,B.y+.61,B.z-.423,Oe,1,1,1,B.open?6910072:W),B.falling?D("canopy",B.x,B.y,B.z):ne(B.x,B.y,B.z,2.92,2.2),!B.open){let q=ds(n.spectate||n.player,B);if((q<75||B.air)&&(D("stripe",B.x,B.y+.29,B.z,0,.33,.062,.894,W,1.8),V(B.x,B.y+.87,B.z,W,1.44,.35+.16*Math.sin(4.4*F+B.x)),q>6)){let te=B.air?14:.62;D("stripe",B.x,B.y+1.31+te*.5,B.z,0,.044,te,.044,W,1.65),V(B.x,B.y+1.31+te,B.z,W,.82,.64)}}}for(let B of c)if(!B.dead&&ee(B.x,B.y,B.z,175))if(B.kind==="drone"){if(n.drone===B)continue;D("stripe",B.x,B.y,B.z,0,1.4,.12,.13,3687504),D("stripe",B.x,B.y,B.z,0,.23,.28,1.16,5595492);for(let W of[-1,1])D("stripe",B.x+W*.63,B.y+.06,B.z,F*17,.52,.03,.07,1383717),V(B.x+W*.63,B.y-.08,B.z,W>0?16729139:4390830,.63,1.4)}else D(B.kind,B.x,B.y,B.z,B.side?Math.PI*.5:0),ne(B.x,B.y,B.z),B.kind==="jammer"&&V(B.x,B.y+2,B.z,16721189,.96,1+.79*Math.cos(F*9));for(let B of s)if(!B.used&&ee(B.x,B.y,B.z,67)){let W=B.target?.72:1,Y=B.y+.13+Math.sin(F*3.31+B.id)*.039;D(B.key==="gun"?"tag":"bag",B.x,Y,B.z,F*1.6+B.id,W,W,W,B.color),V(B.x,Y,B.z,B.color,.94,.34),!B.target&&!B.loose&&D("stripe",B.x,Y+.31,B.z,0,.023,.42,.023,B.color)}for(let B of u)ee(B.x,B.y,B.z,131)&&(V(B.x,B.y+.45,B.z,16736789,3+at()*.5,.88),m>0&&(t.pfx(B.x+at()-.5,B.y+.2,B.z+at()-.5,at()*.5,1+at()*2,0,Zr([16747020,16765767,15615749]),.75+at(),.28+at()*.58,"flash",-.9),at()<.36&&t.pfx(B.x,B.y+.92,B.z,at()*.55,1.4,at()*.3,4735818,2.6,2,"smoke",0),at()<.42&&t.pfx(B.x,B.y+.31,B.z,at()*2-1,at()*4,at()*2-1,16758050,.034,1,"chip",2)));for(let B of h){let W=F-B.start;if(B.air){let Y=(2.49-W)*46;D("plane",B.x+Math.sin(B.yaw)*Y,B.y+51,B.z+Math.cos(B.yaw)*Y,B.yaw)}if(W<3.4)for(let Y=0;Y<18;Y++){let q=Y*au/18,te=B.x+Math.sin(q)*11,ae=B.z+Math.cos(q)*11;V(te,e.surface(te,ae)+.6,ae,16724807,3.7,1.06+Math.sin(F*11)*.64)}}t.flush()}function Ee(){for(let m of[i,s,r,o,a,c,u,f,h,d,g])m.length=0;t.reset(),x=_=y=0;for(let m of e.spawns){let{x:F,y:D,z:V}=m;if(m.type==="crate"){if(at()<.08&&Math.abs(F)+Math.abs(V)>100)continue;let ee=at(),ne=n.mode==="chaos"?2+qi(4):ee<.028?5:ee<.09?4:ee<.22?3:ee<.43?2:ee<.73?1:0;ze(F,D,V,ne)}else m.type==="shop"?r.push(pe("shop",F,D,V,1.41,2.03,.96,1/0)):m.type==="barrel"&&a.push(pe("barrel",F,D,V,.76,1.12,.76,26))}}return{equip:M,drop:Le,fire:k,reload:O,select:S,grenade:H,heal:m=>Z(m,"meds"),plate:m=>Z(m,"plates"),support:Se,interact:ke,prompt:st,buy:P,get shop(){return X()},step:Ze,render:pt,reset:Ee,visible:z,info:l,crates:i,swap:Et,melee:T,tactical:de,mode:C,damage:J,dropCrate:le,shops:r,items:s,barrels:a,bullets:o,fires:u,raids:h,props:c,explode:we,strike:ue}}var dt=(n,e,t)=>Math.min(t,Math.max(e,n)),en=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),ms=(n,e)=>Math.atan2(n.x-e.x,n.z-e.z),fu=n=>Math.atan2(Math.sin(n),Math.cos(n)),Rn=n=>["ground","dive","chute"].includes(n.phase),mi=Math.random,uu=n=>n[Math.floor(mi()*n.length)],sr=(n,e,t)=>n+(e-n)*t,rr=n=>({x:n.x,y:n.y,z:n.z}),Vd=n=>({x:n.x,y:n.y+n.eye,z:n.z}),_c="Bishop Kestrel Fuse Palmer Slate Jupiter Brass Hex Sable Grit Echo Marlow Kilo Scout Vesper North Strata Carbon Comet Grizzly Lima Radio Tango Boxer Atlas Velvet Pax Flint Warden Ridge Juniper Cruz Raptor Pixel Orbit Solo Yarrow Polar Blitz Ember Logan Oak Voss".split(" "),Hd=[16532321,16755477,10087482,3200511,11554303,3340970,16726448];function Wd(n){let e=n.world,t=n.actors=[],i=n.player={id:0},s=n.keys,r=n.options,o=n.zone={x:0,z:0,r:990},a=n.flight={},c=n.ui,u=n.combat=kd(n),f=(l,S,O,C=()=>!0)=>{let k=null;for(let J of S){let T=en(l,J);T<O&&C(J)&&(O=T,k=J)}return k},h=n.shops=e.spawns.filter(l=>l.type==="shop"),d=()=>new Set(t.filter(l=>l.phase!=="dead").map(l=>l.team));function g(l,S){Object.assign(l,{vx:0,vy:0,vz:0,life:0,eye:1.62,stance:0,aim:0,phase:"plane",yaw:a.yaw,pitch:-.18,grounded:!1,target:null,seen:null,think:0,fired:-20,sprint:!1,slide:0,protect:0,zip:null,ladder:null,ride:null,stuck:0,prone:!1,landingShield:!1,wounded:-5,brainX:0,brainZ:0,wantsFire:!1,approach:null,detour:null,auto:0,step:0,haze:0,glide:0,openTime:-10,assist:null,land:-10}),u.equip(l,S)}function x(){let l=n.time,S=["endless","training"].includes(n.mode),O=S?0:dt(l/n.duration,0,1);o.r=n.mode==="training"?995:n.mode==="endless"?305:5+958*Math.pow(1-O,1.35),o.x=n.end.x*O+Math.sin(O*10)*82*Math.sin(Math.PI*O),o.z=n.end.z*O+Math.sin(O*8)*98*Math.sin(Math.PI*O),o.y=e.surface(o.x,o.z),o.dps=3+O*O*19+Math.max(0,l-n.duration)*(S?0:1.5)}n.start=(l=!1)=>{let S=r.mode,O=S==="duos"?2:S==="squads"?4:1,C=mi()*6.28;Object.assign(a,{yaw:C,ux:Math.sin(C),uz:Math.cos(C),y:345,len:24,offset:0});let k=uu(e.pois.filter(T=>Math.hypot(T.x,T.z)<460))||e.pois[0];Object.assign(n,{mode:S,teamSize:O,drone:null,droneMark:null,win:!1,reason:"",time:0,weather:r.weather,magnet:r.magnet,sale:0,duration:r.minutes*60,ended:!1,spectate:null,end:{x:k.x+mi()*45-22,z:k.z+mi()*45-22},waypoint:null,place:0,xp:0,combo:1,chain:0,lastXP:-10,highCombo:1,locations:new Set,event:null,nextEvent:48,feed:[],lastDeath:null,hitTime:-2,damageTime:-2,fragTime:-3,mark:null,eliminated:!1,post:!1,assistCount:0,sweep:0,radar:[],score:0,extra:0,shots:0,hits:0,longest:0,earned:0,gotCash:0,spent:0,streak:0,spot:"",quick:l,roll:0,zoom:1,tacEnd:0,toggled:!1,lean:0,vehicleCam:!1,airKills:0,topChain:0,escaped:!1,lastShift:-2}),e.reset(),t.length=0,x(),n.resetVehicles();let J=S==="training"?Math.min(12,r.count):r.count;for(let T=0;T<J;T++){let H=T?{id:T}:i;Object.assign(H,{team:Math.floor(T/O),name:T?_c[(T-1)%_c.length]+(T>_c.length?Math.ceil(T/_c.length):""):"YOU",color:T?Hd[T%Hd.length]:r.paint,kills:0,redeploys:0,personality:T%10,skill:mi()*.3+.75,lastKiller:null,place:0}),g(H,!1);let Z=t[H.team*O],de=mi()*.94+.03,pe=(de-.5)*1100,ve={x:a.ux*pe,z:a.uz*pe},Ie=Z?Z.goal:f(ve,e.pois,480)||ve;H.goal={x:Ie.x+mi()*92-46,z:Ie.z+mi()*92-46},H.jumpAt=Z?Z.jumpAt+mi()*.45:de*a.len,H.team===0&&T&&(H.jumpAt=1/0),H.x=a.ux*-550,H.z=a.uz*-550,H.y=a.y,t.push(H)}if(u.reset(),c.clear(),n.clearKeys(),l||n.mode==="training"){a.offset=11;for(let T of t)T.x=a.ux*(T.jumpAt<10?(T.jumpAt-11)*46:0),T.z=a.uz*(T.jumpAt<10?(T.jumpAt-11)*46:0),(T.team===0||T.jumpAt<=11)&&_(T),n.mode==="training"&&(T.x=T.id?Math.cos(T.id*4)*36:0,T.z=30+Math.sin(T.id*3)*26,T.y=e.surface(T.x,T.z)+(T.id?0:78),T.phase=T.id?"ground":"dive",T.goal={x:0,z:0},T.yaw=0,T.cash=25e3)}};function _(l){if(l.phase="dive",l.pitch=-.84,l.vy=-6,l.vx=a.ux*7,l.vz=a.uz*7,!l.id){(n.waypoint||en(l,o)>330)&&(l.yaw=ms(l,n.waypoint||o)),n.sound("jump",l);for(let S of t)S.id&&S.team===0&&(S.jumpAt=n.time+a.offset+.15*S.id,S.goal=n.waypoint||{x:l.x,z:l.z})}}function y(l){g(l,!0),l.redeploys++;let S=Math.min(o.r*.57,100),O=mi()*6.28,C=-1;for(let k=0;k<9;k++){let J={x:dt(o.x+S*Math.cos(O+k*.7),-655,655),z:dt(o.z+S*Math.sin(O+k*.7),-655,655)},T=100;for(let H of t)Rn(H)&&H.team!==l.team&&(T=Math.min(T,en(J,H)));T>C&&(!k||!e.water(J.x,J.z))&&(Object.assign(l,J),C=T)}l.y=e.surface(l.x,l.z)+dt(o.r*.46,13,n.mode==="resurgence"?60:125),l.phase="dive",l.pitch=-.71,l.yaw=ms(l,o),l.goal={x:o.x,z:o.z},l.protect=n.time+1,l.landingShield=!0,l.id||(n.note("REDEPLOYED  /  SMG EQUIPPED"),n.sound("ready",l))}n.reward=(l,S)=>{if(n.post||n.eliminated)return;n.time-n.lastXP>4&&(n.chain=0),n.lastXP=n.time,n.chain++,n.combo=[1,1.5,2,3,4,5][Math.min(5,Math.floor(n.chain/4))],n.highCombo=Math.max(n.highCombo,n.combo);let O=Math.round(l*n.combo*(n.event?.type==="hot"&&en(i,n.event)<90?2:1));n.xp+=O,c.reward(O,S,n.combo)},n.hit=(l,S,O,C)=>{S.wounded=n.time,l&&l!==S&&(l===i&&(S.assist=n.time),S.id&&(S.seen={...rr(l),t:n.time})),l===i&&S!==i&&(n.hitTime=n.time,n.hits++,n.damageLabel=Math.round(O),n.hitKind=C),S===i&&(n.damageTime=n.time,n.damageDir=l?ms(i,l):i.yaw)},n.kill=(l,S,O="paint")=>{if(!Rn(l))return;let C=l.life>0||n.mode==="endless"||n.mode==="training";if(l.ride&&(l.ride.driver=null,l.ride=null),u.drop(l),l.hp=0,l.phase=C?"waiting":"dead",l.died=n.time,l.returnAt=n.time+(n.mode==="resurgence"?1.3:2.45),l.death=rr(l),l.life=0,S&&S!==l&&S.team!==l.team){if(S.kills++,Rn(S)&&(S.life++,S.cash+=650,S===i&&(n.gotCash+=650)),S===i){n.reward(150,"ELIMINATION"),n.hitTime=n.time,n.fragTime=n.time,n.fragName=l.name;let k=en(i,l);n.longest=Math.max(k,n.longest),k>75&&n.reward(100,"LONG RANGE"),i.phase==="chute"&&(n.reward(200,"MIDAIR"),n.airKills++),i.lastKiller===l&&n.reward(100,"REVENGE"),S.life===1&&(n.earned++,n.sound("ready",i),n.note("REDEPLOYMENT AVAILABLE"));let J=u.info(i)?.name||"Equipment";n.stats.weapons[J]=(n.stats.weapons[J]||0)+1}l.assist!=null&&S!==i&&n.time-l.assist<8&&(n.assistCount++,n.reward(75,"ASSIST"))}l.lastKiller=S,n.feed.unshift({t:n.time,k:S?.name||String(O).toUpperCase(),v:l.name,back:C}),n.feed.length=Math.min(5,n.feed.length),l.id||(n.drone=null,n.lastDeath=l.death,n.sound("out",i),n.closeOverlay?.(),C||(n.eliminated=!0))};function p(l,S){n.ended||(n.ended=!0,n.reason=S,n.win=l,n.post&&l&&n.teamSize>1&&(n.place=1,n.xp+=1500,n.teamWin()),l&&(n.eliminated=!1,n.reward(1500,"VICTORY"),n.sound("ready",i)),n.post||(n.place=l?1:d().size+(t.some(O=>O.team===0&&O.phase!=="dead")?0:1),n.post=!0,n.record()),n.results())}function A(){if(n.mode==="training"||n.mode==="endless")return;let l=d();if(l.size<=1){p(l.has(0),"Last team standing");return}if(n.time>=n.duration+40){let S=[...l].map(O=>({t:O,score:t.filter(C=>C.team===O).reduce((C,k)=>C+k.kills*1e3+Math.max(0,k.hp)+Math.max(0,k.armor),0)})).sort((O,C)=>C.score-O.score||O.t-C.t);p(S[0].t===0,"Overtime \u2022 eliminations, then protection");return}n.eliminated&&!n.post&&(n.post=!0,n.win=!1,n.place=l.size+(l.has(0)?0:1),n.record(),n.results())}function b(l){l.phase="chute",l.openTime=n.time,l.glide=l.yaw,l.id||n.sound("jump",l)}function w(l,S){let O=!l.id,C=l.phase==="dive",k=l.y-e.surface(l.x,l.z),J=e.surface(dt(l.x+l.vx*.5,-698,698),dt(l.z+l.vz*.5,-698,698));C&&Math.min(k,l.y-J)<Math.max(9,Math.max(0,-l.vy)*.15+l.vy*l.vy/82+5)&&(b(l),C=!1);let T=l.yaw;O||(T=l.yaw=ms(l,l.goal),l.pitch=-Math.atan2(k,Math.max(2,en(l,l.goal)))),!C&&O&&(s.look||(l.glide=l.yaw),T=l.glide);let H=O?s.back?C?-.6:.04:s.forward?1:C?.5:.53:dt(en(l,l.goal)/17,0,1),Z=O?+!!s.right-!!s.left:0,de=C?36:17,pe=Math.cos(T),ve=Math.sin(T),Ie=n.weather==="rain"?2.7:1.3,Re=1-Math.exp(-(C?2.3:3.2)*S);l.vx=sr(l.vx,(-ve*H+pe*Z)*de+Ie*Math.sin(n.time*.55),Re),l.vz=sr(l.vz,(-pe*H-ve*Z)*de,Re);let se=34-27*Math.sin(l.pitch);C?l.vy-=S*17*(1-(l.vy/Math.max(21,se))**2):l.vy=Math.min(-2.7,l.vy+dt((-5.6+(O&&s.back?2:0)-l.vy)*6,-20,58)*S);let ue=dt(l.x+l.vx*S,-696,696),we=dt(l.z+l.vz*S,-696,696);e.surface(ue,we)<l.y+1?(l.x=ue,l.z=we):(l.vx*=.25,l.vz*=.25),l.y+=l.vy*S;let be=e.surface(l.x,l.z);l.y<=be+.03&&(l.y=be,e.unstick?.(l),l.vy=0,l.phase="ground",l.grounded=!0,l.land=n.time,l.pitch=dt(l.pitch,-.45,.5),l.protect=n.time+(l.landingShield?2:.85),l.landingShield=!1,l.vx*=.28,l.vz*=.28,O&&(n.sound("land",i),n.note("FEET DOWN  /  FIND A SUPPLY CASE")))}let R=(l,S,O)=>l.y2>S+.39&&l.y1<S+O;function z(l,S,O,C){let k=dt(l.x+(S==="x"?O:0),-696,696),J=dt(l.z+(S==="z"?O:0),-696,696),T=l.y;if(l.ride&&(l.ride.boat?!e.water(k,J):e.surface(k,J,l.y+.42)<2))return!1;for(let H of e.query(k,J,l.ride?.width||.295))if(R(H,T,l.eye+.15)){if(l.id&&H.kind==="door"||l.ride&&Math.abs(l.ride.speed)>9&&["glass","fence","wood","door"].includes(H.kind)){e.remove(H),n.sound("break",l);continue}if(C&&H.y2<T+1.53&&!e.query(k,J,.29).some(Z=>R(Z,H.y2,l.eye+.15)))T=H.y2,l.land=n.time,l.vy=1;else return!1}return l.x=k,l.z=J,l.y=T,!0}function I(l,S){let O=!l.id,C=l.ride,k=O&&!n.drone?s:{},J=Math.sin(l.yaw),T=Math.cos(l.yaw);if(l.zip){let rt=l.zip,$=rt.x-l.x,it=rt.z-l.z,$e=rt.y-l.y,st=Math.hypot($,it,$e),ke=21*S;st<ke+.1?(l.x=rt.x,l.z=rt.z,l.y=rt.y,l.zip=null,l.vy=0):(l.x+=$/st*ke,l.z+=it/st*ke,l.y+=$e/st*ke);return}if(l.ladder){l.y+=S*(k.back?-4:4),l.vy=0,l.y>=l.ladder.top?(l.x=l.ladder.x-1.16,l.y=l.ladder.top+.08,l.vy=0,l.ladder=null,e.unstick(l)):l.y<l.ladder.bottom&&(l.vy=0,l.ladder=null);return}let H=+!!k.forward-!!k.back,Z=+!!k.right-!!k.left,de=Math.max(1,Math.hypot(H,Z)),pe=O?(-J*H+T*Z)/de:l.brainX,ve=O?(-T*H-J*Z)/de:l.brainZ,Ie=l.slide>n.time,Re=e.water(l.x,l.z)&&l.y<2.2,se=C?0:O?k.crouch||Ie?1:l.prone?2:0:l.stance;(se>=l.stance||!e.query(l.x,l.z,.295).some(rt=>R(rt,l.y,[1.8,1.14,.62][se])))&&(l.stance=se),l.eye=sr(l.eye,C?C.eye:Re?.91:[1.62,1.01,.48][l.stance],Math.min(1,S*16)),l.sprint=!!(O?(r.auto||n.toggled||k.sprint)&&H>0&&!k.fire&&!k.ads:l.fast);let ue=(Re?4:l.stance===2?1.9:l.stance?3:l.sprint?O&&n.tacEnd>n.time?12:9:5.8)*(n.mode==="chaos"?1.24:1)*(u.info(l)?.speed||1)*(1-.37*l.aim),we=1-Math.exp(-(l.grounded?14:4)*S);C&&(C.speed=dt(C.speed+S*(H*17-C.speed*(H?.53:2.2)),-10,C.max*dt(C.hp/100,.32,1)),C.yaw-=Z*S*dt(C.speed/5,-1,1)*1.9,l.yaw-=Z*S*dt(C.speed/5,-1,1)*1.9,pe=-Math.sin(C.yaw),ve=-Math.cos(C.yaw),ue=C.speed,we=.24),Ie?(l.vx*=.985,l.vz*=.985):(l.vx=sr(l.vx,pe*ue,we),l.vz=sr(l.vz,ve*ue,we));let be=!C&&(l.id?l.stuck>.1:k.jump),Xe=l.x,ze=l.z,Ae=z(l,"x",l.vx*S,be),Le=z(l,"z",l.vz*S,be);C&&((!Ae||!Le)&&Math.abs(C.speed)>6&&(C.hp-=Math.abs(C.speed),C.speed*=-.2,n.sound("land",l)),Object.assign(C,rr(l))),l.id&&(l.stuck=Math.abs(pe)+Math.abs(ve)>.4&&Math.hypot(l.x-Xe,l.z-ze)<Math.abs(ue)*S*.43?l.stuck+S:Math.max(0,l.stuck-S*.4));let Ge=C?.boat?2:Math.max(Re?1.36:-1,e.surface(l.x,l.z,l.y+.42));if(!C){for(let rt of e.query(l.x,l.z,.294))rt.y2<=l.y+.39&&(Ge=Math.max(Ge,rt.y2));!Ae&&!Le&&e.unstick?.(l)}if(!l.grounded&&l.vy>0){let rt=l.y+l.eye+.18;for(let $ of e.query(l.x,l.z,.27))$.y1>=rt-.1&&$.y1<rt+l.vy*S+.03&&(l.vy=0)}l.vy-=S*22,l.y+=l.vy*S,l.y<=Ge||l.grounded&&l.y-Ge<.43&&l.vy<0?(l.vy<-5&&(n.sound("land",l),l.land=n.time),l.y=Ge,l.vy=0,l.grounded=!0):(l.grounded=!1,!C&&l.vy<-6&&l.y-Ge>6&&l.y>e.surface(l.x,l.z)+5&&b(l)),l.grounded&&!C&&(l.step+=Math.hypot(l.vx,l.vz)*S,l.step>2&&(l.step=0,en(l,i)<45&&n.sound(Re?"swim":l.y-e.height(l.x,l.z)>.1?"metal":"foot",l)))}function U(){if(i.ride)return["Exit vehicle",()=>{let T=i.ride;T.driver=null,i.ride=null,i.vx=i.vz=0;for(let H of[1,-1]){let Z=T.x+H*Math.cos(T.yaw)*(T.width+.75),de=T.z-H*Math.sin(T.yaw)*(T.width+.75);if(!e.query(Z,de,.32).some(pe=>R(pe,i.y,1.8))){i.x=Z,i.z=de;break}}}];if(i.zip||i.ladder)return null;let l=null,S=-2;for(let T of e.zips)for(let H of[T.a,T.b]){if(en(i,H)>1.66||Math.abs(i.y-H.y)>3.7)continue;let Z=H===T.a?T.b:T.a,de=Math.cos(ms(i,Z)-i.yaw);de>S&&(l=Z,S=de)}if(l)return["Ride zipline",()=>{i.zip={...l,y:l.y-1.77},i.vx=i.vy=i.vz=0,i.grounded=!1,n.sound("jump",i)}];let O=u.prompt(i);if(O&&O.startsWith("E"))return[O,()=>{u.interact(i)==="shop"&&n.overlay("shop")}];let C=e.query(i.x,i.z,2.35).find(T=>T.kind==="door"&&R(T,i.y,1.5));if(C)return["Open door",()=>{e.remove(C),n.sound("crate",i)}];let k=f(i,n.vehicles,3.7,T=>!T.driver&&Math.abs(T.y-i.y)<3);if(k)return["Drive "+k.name,()=>{i.ride=k,k.driver=i,i.yaw=k.yaw,i.pitch=-.17,Object.assign(i,rr(k))}];let J=f(i,e.ladders,2,T=>i.y>T.bottom-1&&i.y<T.top-.5);return J?["Climb ladder",()=>{i.ladder=J,i.x=J.x,i.z=J.z}]:O?[O,()=>u.swap(i)]:null}n.context=U,n.lookAtPoint=()=>{let l=Vd(i),S=l;for(let O=1;O<500;O+=2){let C={x:l.x-Math.sin(i.yaw)*Math.cos(i.pitch)*O,y:l.y+Math.sin(i.pitch)*O,z:l.z-Math.cos(i.yaw)*Math.cos(i.pitch)*O};if(C.y<e.height(C.x,C.z)||!u.visible(S,C))return S;S=C}return S.y=e.surface(S.x,S.z),S},n.action=l=>{if(l==="camera"&&!i.ride){let S=u.props.find(O=>O.kind==="drone"&&!O.dead&&O.owner===i);if(S){n.drone=n.drone?null:S,n.clearKeys();return}}if(n.drone){if(l==="fire"||l==="ping"){let S=n.drone,O=.16,C;for(let k of t)if(k.team!==i.team&&Rn(k)){let J=en(S,k),T=Math.hypot(fu(ms(S,k)-S.yaw),Math.atan2(k.y+k.eye-S.y,J)-S.pitch);T<O&&J<180&&u.visible({x:S.x-Math.sin(S.yaw),y:S.y-.2,z:S.z-Math.cos(S.yaw)},Vd(k))&&(C=k,O=T)}C?(n.droneMark={a:C,until:n.time+6},n.waypoint=rr(C),n.note("MARKED  /  "+C.name),n.sound("uav",i)):n.note("AIM AT A VISIBLE RIVAL")}return}if(l==="ping"){n.waypoint=n.lookAtPoint(),n.sound("uav",i);return}if(l==="jump"&&(i.phase==="plane"?_(i):i.phase==="dive"?b(i):i.zip||i.ladder?(i.zip=i.ladder=null,i.vy=4):i.phase==="ground"&&i.grounded&&!i.ride?(i.vy=6.6,i.grounded=!1,i.prone=!1,n.sound("foot",i)):i.phase==="ground"&&i.y-e.surface(i.x,i.z)>3.5&&b(i)),l==="cut"&&i.phase==="chute"&&i.y-e.surface(i.x,i.z)>16&&(i.phase="dive"),!!Rn(i)&&(l==="sprint"&&(r.toggle&&(n.toggled=!n.toggled),n.time-n.lastShift<.4&&(n.tacEnd=n.time+3),n.lastShift=n.time),l==="camera"&&(n.vehicleCam=!n.vehicleCam),l==="use"&&i.phase==="ground"&&U()?.[1](),l==="prone"&&(i.prone=!i.prone),l==="crouch"&&i.grounded&&Math.hypot(i.vx,i.vz)>7&&i.slide<n.time-.5&&(i.slide=n.time+.66,i.vx*=1.7,i.vz*=1.7,n.sound("jump",i)),!i.ride)){if(l==="support"){u.support(i,n.waypoint||n.lookAtPoint());return}if(["one","two","three"].includes(l)){u.select(i,["one","two","three"].indexOf(l));return}["swap","reload","grenade","tactical","melee","mode","plate","heal"].includes(l)&&u[l](i)}};function M(){let l=n.time,S=uu(e.pois.filter(C=>en(C,o)<o.r*.8))||o,O=uu(["sale","hot","supply","cash","supply","storm"]);if(n.nextEvent=l+(n.mode==="chaos"?31:69)+mi()*22,n.event={...rr(S),type:O,end:l+40,name:S.name||"Center flare"},O==="sale"&&(n.sale=l+40),O==="supply"||O==="hot")for(let C=-1;C<=1;C++)u.dropCrate(S.x+C*15,S.z+7);n.note({sale:"STATIONS  /  30% OFF",supply:"SUPPLY DROP",hot:"HOT ZONE  /  DOUBLE XP",cash:"CASH RUSH  /  $1800",storm:"PAINT STORM"}[O]+"  \u2022  "+n.event.name)}return n.step=l=>{if(n.ended)return;let S=n.time+=l;x(),S>n.nextEvent&&M(),n.event&&S>n.event.end&&(n.event=null),S-n.lastXP>4&&n.combo>1&&(n.combo=Math.max(1,n.combo-l*2));let O=dt((S+a.offset)/a.len,0,1);a.x=(O-.5)*1100*a.ux,a.z=(O-.5)*1100*a.uz,n.aboard=0,n.left=0;for(let C of t){if(C.phase==="dead")continue;if(n.left++,C.phase==="waiting"){S>=C.returnAt&&y(C);continue}if(C.phase==="plane"){C.x=a.x,C.z=a.z,C.y=a.y,n.aboard++,(O===1||C.id&&C.jumpAt<=S+a.offset)&&_(C);continue}C.phase==="ground"?(C.id&&C.think<=S&&Dd(n,C),I(C,l)):w(C,l);let k=en(C,o)-o.r;if(C.haze=dt(C.haze+(k>0?l*.34:-l*.8),0,1),k>0&&n.mode!=="training"){if(C.hp-=o.dps*l*(C.mask>0?.45:1),C.mask>0&&(C.mask=Math.max(0,C.mask-l)),C.hp<=0){n.kill(C,null,"haze");continue}C===i&&Math.floor(S)>Math.floor(S-l)&&n.sound("warning",i)}else C.haze>.1&&C===i&&(n.escaped=!0);if(n.event?.type==="cash"&&en(C,n.event)<65&&C.bank!==n.event&&(C.bank=n.event,C.cash+=1800,C.id||(n.gotCash+=1800),C===i&&n.note("CASH RUSH  /  +$1800")),C.id===0&&C.phase==="ground"){let T=f(C,e.pois,95);T&&!n.locations.has(T)&&(n.gotCash+=250,n.locations.add(T),n.reward(50,T.name),C.cash+=250),n.spot=T?.name||"Alder County"}let J=C.id?C.wantsFire:!n.drone&&(n.triggerPress||s.fire&&(!n.single||C.trigger!=="SINGLE"));s.fire||(n.single=!1),C.aim=sr(C.aim,(C.id?C.target:!n.drone&&s.ads)&&!C.ride?1:0,l*14),J&&!C.ride&&C.phase!=="dive"&&u.fire(C)&&(C.fired=S,C.protect=0,C.id||(n.shots++,n.single=!0))}if(n.triggerPress=!1,n.lean=sr(n.lean,+!!s.leanR-!!s.leanL,l*10),u.step(l),n.updateVehicles(l),n.drone&&(n.drone.dead||n.drone.until<=S||!Rn(i))&&(n.drone=null),n.droneMark&&(n.droneMark.until<S||!Rn(n.droneMark.a))&&(n.droneMark=null),n.spectate&&n.spectate.phase==="dead"&&(n.spectate=t.find(C=>C.team===i.team&&Rn(C))||t.find(Rn)||n.spectate),n.sweep<S){let C=i.advanced>S,k=i.uav>S,J=C?370:k?190:i.scan>S?58:0;n.radar=t.filter(T=>Rn(T)&&T.team!==0&&(en(T,i)<J||n.droneMark?.a===T)&&i.jam<=S).map(T=>({...rr(T),yaw:T.yaw,adv:C})),n.sweep=S+(C?.35:k?1.8:.4)}A()},n}var ia=new j;function ni(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ia.copy(e),ia[i]=0,ia.normalize();let u=.5*o/(o+a),f=1-ia.angleTo(n)/c;return Math.sign(ia[t])===1?f*u:a/(o+a)+u+u*(1-f)}var Mc=class extends Fn{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new j,c=new j,u=new j(e,t,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,g=f.length/6,x=new j,_=.5/s;for(let y=0,p=0;y<f.length;y+=3,p+=2)switch(a.fromArray(f,y),c.copy(a),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),f[y+0]=u.x*Math.sign(a.x)+c.x*r,f[y+1]=u.y*Math.sign(a.y)+c.y*r,f[y+2]=u.z*Math.sign(a.z)+c.z*r,h[y+0]=c.x,h[y+1]=c.y,h[y+2]=c.z,Math.floor(y/g)){case 0:x.set(1,0,0),d[p+0]=ni(x,c,"z","y",r,i),d[p+1]=1-ni(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[p+0]=1-ni(x,c,"z","y",r,i),d[p+1]=1-ni(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[p+0]=1-ni(x,c,"x","z",r,e),d[p+1]=ni(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),d[p+0]=1-ni(x,c,"x","z",r,e),d[p+1]=1-ni(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),d[p+0]=1-ni(x,c,"x","y",r,e),d[p+1]=1-ni(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[p+0]=ni(x,c,"x","y",r,e),d[p+1]=1-ni(x,c,"y","x",r,t);break}}};var Yd=j,Zd=Ke,gs=Math.PI,Xx=new Yd(0,1,0),rn=[-1,1],Ye=-1,ct=1186080,on=2634553,Yt=1712419,Nt=4346203,Ht=8622747,xs=13883863,wc=16756763,du=7274478,pu=new Map;function Dt(n,e){if(!pu.has(n)){let t=new xu;e(t),pu.set(n,t.finish())}return pu.get(n)}function Ai(n,e=0,t=0,i=0){let s=new ki;return n&&n.add(s),s.position.set(e,t,i),s}function Vt(n,e,t,i=0,s=0,r=0){let o=new jt(e,t);return o.position.set(i,s,r),n.add(o),o}function jr(n=wc){let e=new Bs({vertexColors:!0,shininess:43,specular:6449008,side:un});return e.accent=new Zd(n),e.onBeforeCompile=t=>{t.uniforms.dzTint={value:e.accent},t.vertexShader=`attribute vec2 dzTrim; varying vec2 dzFinish; varying vec3 dzPos; uniform vec3 dzTint;
`+t.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
      vColor.rgb *= mix(vec3(1.),dzTint,dzTrim.x); dzFinish=dzTrim; dzPos=position;`),t.fragmentShader=`varying vec2 dzFinish; varying vec3 dzPos;
`+t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
    float f=dzFinish.y;
    vec3 p=fract(floor(dzPos*820.)*vec3(.1031,.1030,.0973));
    p+=dot(p,p.yxz+33.33);
    float noiseValue=fract((p.x+p.y)*p.z);
    diffuseColor.rgb*=.88+.22*noiseValue;
    if(f>1.01) totalEmissiveRadiance+=diffuseColor.rgb*f;
    else totalEmissiveRadiance+=diffuseColor.rgb*.15;
    specularStrength*=min(1.,f);
    if(f>.91 && f<1.01) {
      vec3 r=reflect(-normalize(vViewPosition),normal);
      totalEmissiveRadiance+=vec3(.38,.53,.65)*smoothstep(.06,.22,r.y)*.32 +
        vec3(.98,.86,.61)*pow(clamp(1.-abs(r.y-.32),0.,1.),60.)*.35;
    }`)},e}var xu=class{constructor(){this.v=[],this.n=[],this.c=[],this.t=[],this.i=[]}add(e,t,i,s,r,o=.2,a=null){a instanceof hn?e.applyQuaternion(a):a&&e.applyQuaternion(new hn().setFromEuler(new sn(...a)));let c=new Zd(r===Ye?16777215:r),u=e.attributes.position.array,f=e.attributes.normal.array,h=this.v.length/3;for(let g=0;g<u.length;g+=3){this.v.push(u[g]+t,u[g+1]+i,u[g+2]+s),this.n.push(f[g],f[g+1],f[g+2]);let x=.91+.09*f[g+1];this.c.push(c.r*x,c.g*x,c.b*x),this.t.push(r===Ye?1:0,o)}let d=e.index?.array;if(d)for(let g of d)this.i.push(h+g);else for(let g=0;g<u.length/3;g++)this.i.push(h+g);return this}box(e,t,i,s,r,o,a,c=.2,u=0,f=null){return this.add(u?new Mc(s,r,o,1,u):new Fn(s,r,o),e,t,i,a,c,f)}oval(e,t,i,s,r,o,a,c=.15,u=10,f=null){return this.add(new Qn(1,u,Math.max(5,u>>1)).scale(s,r,o),e,t,i,a,c,f)}pipe(e,t,i,s,r,o,a,c,u=.4,f=10,h=a){let d=new Yd(s-e,r-t,o-i),g=d.length(),x=new hn().setFromUnitVectors(Xx,d.normalize());return this.add(new Kn(h,a,g,f),(e+s)/2,(t+r)/2,(i+o)/2,c,u,x)}ring(e,t,i,s,r,o,a=.4,c=null,u=18){return this.add(new Uo(s,r,5,u),e,t,i,o,a,c)}loft(e,t,i,s,r,o=.1,a=10,c=gs){let u=[],f=[];s.forEach(([d,g,x,_=0,y=0],p)=>{for(let A=0;A<=a;A++){let b=c*(A*2/a-1);if(u.push(y+g*Math.sin(b),d,_-x*Math.cos(b)),p&&A){let w=u.length/3-1;f.push(w-1,w,w-a-1,w-1,w-a-1,w-a-2)}}});let h=new Xt;return h.setIndex(f),h.setAttribute("position",new Mt(u,3)),h.computeVertexNormals(),this.add(h,e,t,i,r,o)}finish(){let e=new Xt;for(let[t,i,s]of[["position",this.v,3],["normal",this.n,3],["color",this.c,3],["dzTrim",this.t,2]])e.setAttribute(t,new Mt(i,s));return e.setIndex(this.i),e.computeBoundingSphere(),e}};function Jd(n,e){n.loft(0,0,0,[[-.045,.068,.061],[.065,.102,.105],[.174,.107,.113],[.228,.08,.096],[.26,.02,.03],[.26,0,0]],on,.12,14),n.loft(0,0,0,[[.143,.118,.132],[.18,.12,.138],[.224,.092,.115],[.251,.056,.088],[.264,0,0]],e===2?Ye:Yt,.45,14);for(let t of rn)n.box(.108*t,.117,0,.032,.11,.074,ct,.25,.013),n.box(.124*t,.137,-.009,.009,.049,.04,Ye,.3,.004),n.pipe(t*.098,.104,-.043,t*.061,.006,-.106,.013,Ht,.4,6),n.pipe(t*.035,.193,-.101,t*.033,.238,.081,.012,Nt,.2,6);n.loft(0,0,0,[[-.01,.055,.09,-.024],[.016,.091,.134,-.005],[.104,.114,.141],[.165,.115,.135]],ct,.1,14,1.5),n.loft(0,0,0,[[.065,.11,.134,-.006],[.089,.123,.158],[.135,.126,.159],[.169,.121,.147]],Ye,.46,18,1.62),n.loft(0,0,0,[[.076,.11,.145,-.005],[.096,.124,.161],[.139,.126,.161],[.157,.123,.154]],e===1?1389620:1057073,1,18,1.56),n.loft(0,0,0,[[.132,.126,.162],[.137,.127,.163]],8768214,.9,12,1.27);for(let t=-3;t<=3;t++)n.box(t*.014,.039,-.141+Math.abs(t)*.004,.008,.043,.007,Nt,.3,0,[0,0,t*-.08]);n.box(0,.179,-.106,.205,.016,.123,e===1?Ye:ct,.4,.006,[-.08,0,0])}function Kd(n,e){n.loft(0,0,0,[[-.02,.135,.106],[.071,.177,.123],[.21,.143,.112],[.32,.193,.132],[.441,.222,.124],[.503,.189,.099],[.54,.096,.073],[.555,.063,.056]],e===2?Nt:on),n.loft(0,0,0,[[.154,.16,.133],[.281,.201,.157],[.422,.219,.15],[.465,.19,.126]],Yt,.09,12),n.box(0,.346,-.128,.283,.216,.07,Nt,.14,.025,[-.08,0,0]),n.box(0,.38,-.167,.187,.043,.01,Ye,.24);for(let t=0;t<3;t++)n.box(0,.276+t*.029,-.166,.231,.014,.013,on);n.box(0,.309,.149,.308,.367,.142,ct,.1,.04),n.box(0,.326,.223,.242,.285,.038,Nt,.1,.018);for(let t of rn){n.box(t*.143,.397,-.112,.046,.261,.05,Yt,.1,.015,[.22,0,-.05*t]),n.box(t*.143,.446,-.14,.041,.091,.024,Ye,.24,.005),n.box(t*.144,.192,.141,.068,.194,.126,on,.06,.016),n.box(t*.064,.344,.245,.031,.147,.008,Ye,.17,0,[0,0,-t*.4]);for(let i=0;i<2;i++){let s=t*(.042+i*.071);n.pipe(s,.1,-.132,s,.236,-.144,.031,ct,.2,9),n.pipe(s,.22,-.144,s,.241,-.146,.032,i===e?Ye:Ht,.45,9)}}n.loft(0,0,0,[[.033,.18,.13],[.092,.181,.134]],ct,.2,12),n.box(0,.072,-.13,.078,.043,.019,Ht,.48,.007)}function $r(n,e,t,i){if(t===0)n.loft(0,0,0,[[-.441,.068,.085],[-.37,.079,.087],[-.326,.076,.083],[-.22,.093,.094],[-.085,.104,.113],[.03,.087,.094]],i===1?Nt:on),n.box(e*.08,-.179,.026,.066,.147,.143,Yt,.07,.019),n.box(e*.1,-.142,.026,.038,.047,.152,Nt),n.pipe(0,-.31,0,0,-.276,0,.09,ct,.09);else if(t===1){n.loft(0,0,0,[[-.375,.055,.066],[-.302,.061,.069],[-.19,.076,.085,.009],[-.142,.081,.083,.012],[-.054,.068,.071],[.019,.065,.073]],Yt),n.box(0,-.018,-.064,.142,.171,.083,ct,.16,.035),n.box(0,-.021,-.095,.117,.124,.041,Nt,.25,.02),n.box(0,-.01,-.117,.072,.014,.007,Ye),n.box(0,-.377,-.044,.138,.138,.241,on,.13,.032),n.box(0,-.436,-.053,.149,.046,.267,ct,.1,.014);for(let s=0;s<3;s++)n.box(0,-.327-s*.01,-.072-s*.022,.091,.014,.013,Ht)}else t===2?(n.oval(0,-.065,0,.096,.135,.102,Ye,.14,9),n.pipe(0,-.069,0,0,-.291,0,.087,on,.09,10,.061),n.box(e*.058,-.074,0,.096,.136,.171,i===1?Nt:Yt,.14,.042),n.box(e*.106,-.072,0,.009,.065,.097,Ye,.3),n.pipe(0,-.175,0,0,-.205,0,.082,Ye,.18)):(n.oval(0,0,0,.067,.067,.068,ct,.12,8),n.pipe(0,0,0,0,-.257,0,.07,Nt,.09,10,.044),n.box(0,-.13,.049,.111,.177,.041,Yt,.2,.016),n.pipe(0,-.223,0,0,-.252,0,.055,Ye,.2),n.box(0,-.284,0,.111,.119,.103,ct,.05,.028))}function $d(n){n.box(0,0,0,.083,.113,.366,ct,.4,.016),n.box(0,.024,-.03,.087,.033,.311,Ye,.47,.006),n.pipe(0,0,-.134,0,0,-.446,.027,Nt,.59,10),n.pipe(0,0,-.388,0,0,-.453,.036,ct,.45,10),n.box(0,-.107,-.044,.061,.155,.087,on,.12,.009),n.box(0,.082,.014,.057,.055,.093,Nt,.42,.009),n.pipe(0,0,.135,0,0,.351,.052,Yt,.27,10),n.pipe(0,0,.235,0,0,.28,.053,Ye,.34,10),n.oval(.072,.1,-.071,.062,.072,.109,Nt,.17,9)}function Gx(n){n.loft(0,0,0,[[.04,.173,.092],[.72,.18,.121],[.98,.159,.127],[1.32,.24,.142],[1.429,.215,.132],[1.49,.098,.096]],on,.08,6),n.box(0,1.368,0,.491,.175,.248,Ye),n.oval(0,1.612,0,.134,.161,.147,ct,.4,7),n.box(0,1.644,-.091,.22,.085,.141,Ht,.81),n.box(.09,1.255,-.226,.096,.133,.617,on)}function qx(n){for(let t=-4;t<=4;t++){let i=t*.89,s=-.15*t,r=5.66-.068*t*t,o=Math.abs(t)===3||t===0?15591637:Math.abs(t)===4||Math.abs(t)===1?Ye:on;if(n.oval(i,r,0,.578,.465,1.79,o,.08,14,[-.1,0,s]),n.oval(i,r-.053,-1.39,.345,.193,.251,Yt,.08,8,[0,0,s]),n.box(i,r+.185,-.104,.98,.295,2.59,o,.08,.096,[-.104,0,s]),t<4&&n.box(i+.44,r-.068*t-.03,0,.367,.114,2.705,o,.08,.044,[-.087,0,s]),t%2===0)for(let a of rn)n.pipe(t*.057,.01,0,i,r-.22,a*1.034,.017,xs,.1,4)}for(let t of rn)n.pipe(.195*t,-.117,0,2.25*t,5.01,-.69,.023,ct,.12,4)}function Tc(n=wc,e=0){let t=Ai(),i=e%3,s=jr(n),r=Ai(t),o=Ai(r),a=[],c=(b,w,R,z,I,U)=>Vt(R,Dt("fighter"+b+i,w),s,z,I,U);c("pack",b=>Kd(b,i),o);let u=c("head",b=>Jd(b,i),o,0,.521,-.047);for(let b of rn){let w=c("leg"+b,U=>$r(U,b,0,i),r,b*.091,0,.001),R=c("shin",U=>$r(U,b,1,i),w,0,-.412,0),z=c("arm"+b,U=>$r(U,b,2,i),o,b*.211,.433,.006),I=c("fore",U=>$r(U,b,3,i),z,0,-.295,0);a.push({s:b,thigh:w,shin:R,upper:z,lower:I})}let f=Vt(o,Dt("compact",$d),s,.086,.356,-.412),h=Vt(t,Dt("distant",Gx),s),d=Dt("wing",qx),g=Dt("collapsed",b=>{for(let w=-2;w<=2;w++){let R=w*1.62,z=5.55-.287*w*w;b.box(R,z,0,1.746,.646,2.979,w===0?xs:Math.abs(w)===1?on:Ye,.09,0,[-.12,0,-w*.294]),w&&b.pipe(w*.09,.02,0,R,z-.274,0,.026,xs,.1,3)}}),x=Vt(t,d,s,0,1.34,0);r.traverse(b=>{b.isMesh&&(b.castShadow=b.receiveShadow=!0)}),t.setColor=b=>s.accent.set(b);let _=1+(e*11%5-2)*.03;r.scale.set(1.035*_,1.095+.025*i,1.035*_);let y=-1,p=e*11,A=0;return t.pose=({time:b=0,speed:w=0,stance:R=0,phase:z="ground",aim:I=0,pitch:U=0,fire:M=0,reload:l=0,distance:S=0,hit:O=0,color:C})=>{C!=null&&s.accent.set(C);let k=z==="dive",J=z==="chute",T=z==="ride",H=z==="dead",Z=R===2&&!k&&!J,de=R===1&&!k&&!J,pe=Math.min(.1,Math.max(0,b-A));if(A=b,x.visible=J,J){x.geometry=S>113?g:d,(y<0||b<y)&&(y=b);let ue=1-Math.exp(-8*(b-y+.011));x.scale.set(ue,.62+.38*ue,.97+.025*Math.cos(b*4)),x.rotation.set(.04*Math.cos(b*2),0,.087*Math.sin(b*1.8+e))}else y=-1;if(r.visible=S<42||H,h.visible=!r.visible,!r.visible){h.scale.y=Z?.29:de?.67:k?.53:1,h.position.y=k?.41:0;return}let ve=Math.min(1,w/4.5),Ie=Math.sin(l*gs),Re=Math.sin(b*3+e);p+=pe*(4+Math.min(10,w*1.24));let se=Math.sin(p)*ve;r.position.y=T?.167:H?.226:k?.98:J?1.03:Z?.276:de?.608:.946+i*.019+.025*Math.cos(p*2)*ve+.005*Re,r.rotation.x=H?-1.21:k?-1.24:J?-.075*Re:Z?-1.38:0,r.rotation.z=H?1.13:k?.12*Re:O*.16,o.rotation.set(T?-.179:k||J||Z?0:-.052-ve*.12+U*.46+O*.21,k||J?0:.126+.04*se,0),u.rotation.x=k||Z?.97:J?.03:U*.35+.042,f.visible=!k&&!H&&!T,f.rotation.x=M*.13+Ie*.63+U*.37,f.rotation.z=Ie*-.79,f.position.set(.083-.044*I,.356+.07*I,-.415+.081*M+.152*Ie),Z&&(f.position.set(.084,.89,-.177),f.rotation.x=1.364+M*.143+U*.427);for(let{s:ue,thigh:we,shin:be,upper:Xe,lower:ze}of a){let Ae=ue*se;we.rotation.x=T?1.022:H?.47:k?Ae*.22:J?.49+.095*Re*ue:Z?.24+Ae*.17:de?.834+.4*Ae:.061+.56*Ae,we.rotation.z=ue*(T?.396:Z?.27:k?.56:.09),be.rotation.x=T?-1.658:k?-.56+.14*Re*ue:J?-.754:Z?-.249-.142*Ae:de?-1.53:-.124-Math.max(0,-ue*Math.cos(p))*.96*ve,Xe.rotation.set(T?.773:k?.49:J?1.914:Z?2.342:ue<0?1.15-Ie*.74:.61+I*.17,0,T?.057*ue:k?1.14*ue:J?.87*ue:ue<0?.43:-.175),ze.rotation.x=T?1.111:Z?.938:k?.32:J?.714:ue<0?.803+Ie*.5:1.713+.161*Ie,ze.rotation.z=k||J||T?0:ue<0?.34:-.24}},t.pose({}),t}var Yx=[.442,.595,.769,.594,.492,.302],Zx=["SW","AX","PR","HV","VX","PT"];function Xd(n,e){let t=Math.floor(e/4),i=e%4,s=t===5,r=t===2,o=t===3,a=t===4,c=Yx[t]+i*.018,u=o?.041:a?.039:s?.022:.027,f=s?-.139:-.239,h=[3621961,6317150,3622222,4806483,4603972,4542812][t];n.box(0,-.011,-.038,.097,.104,.291,Yt,.21,.018),n.box(0,.003,(f+.091)/2,.106,.079,.091-f,h,.48,.013),n.box(0,.03,(f+.095)/2,.101,.035,.095-f,Ye,.44,.008),n.box(0,.046,(f+.089)/2,.069,.018,.089-f,Yt,.31,.004);for(let x=.061;x>=f;x-=.02)n.box(0,.057,x,.045,.008,.011,Ht,.41,.002);n.pipe(0,.003,.072,0,.003,.128,.051,ct,.31,12,.047),n.pipe(0,.003,.106,0,.003,.113,.051,Ye,.46,16),n.pipe(0,.003,.124,0,.003,.132,.039,Ht,.62,20),n.pipe(0,.003,.13,0,.003,.133,.033,ct,.38,24);for(let x=-10;x<=10;x++){let _=x*.238;n.box(Math.sin(_)*.026,.003+Math.cos(_)*.026,.1338,.0018,x%5?.004:.008,.001,x<-6?16732708:x>5?du:xs,1.4,0,[0,0,-_])}n.pipe(0,.003,.134,.014,.02,.134,.0016,wc,2.3,5),n.oval(0,.003,.134,.004,.004,.0015,xs,.82);for(let x of rn){n.box(x*.049,-.009,-.061,.014,.041,.195,ct,.29,.006),n.box(x*.052,-.013,-.093,.013,.006,.103,Ye,.41);for(let _ of[.069,-.157])n.pipe(x*.05,.004,_,x*.056,.004,_,.008,Ht,.7,8),n.pipe(x*.056,.004,_,x*.057,.004,_,.004,ct,.1,6);for(let _=0;_<4;_++)n.box(x*.052,.022,.072-_*.015,.006,.021,.006,Nt,.2,0,[-.24,0,0]);for(let _=0;_<3;_++)n.box(x*.053,.031,-.073-_*.014,.005,.021,.006,xs,.3,0,[.4,0,0])}n.pipe(0,.002,f+.023,0,.002,-c,u,h,.78,18);let d=f-(c+f)*.52;n.pipe(0,.002,f+.024,0,.002,d,u+.016,ct,.22,12),s||n.box(0,.04,(d+f)*.5,.05,.022,f-d,Nt,.51,.004);for(let x=0;x<=i+2;x++){let _=d+(f-d)*x/(i+3);n.pipe(0,.002,_,0,.002,_-.011,u+.017,x===0?Ye:h,.5,12)}(a||o)&&(n.pipe(0,-.058,f+.056,0,-.058,-c+.059,.025,ct,.4,10),n.pipe(0,-.058,-c+.122,0,-.058,-c+.085,.03,Ye,.5,10)),n.pipe(0,.002,-c+.082,0,.002,-c-.02,u+.007,Yt,.3,14);for(let x=0;x<4;x++)n.pipe(0,.002,-c+.061-x*.014,0,.002,-c+.068-x*.014,u+.009,x===0?Ye:Nt,.65,14);if(n.box(0,.065,.009,.059,.022,.082,ct,.42,.006),r||i===2){for(let x=0;x<10;x++)n.ring(0,.101,.058-.013*x,.037,x%3?.009:.012,x===1?Ye:ct,.36,null,24);n.box(0,.147,.016,.036,.018,.041,Nt,.62,.006)}else if(i===1||i===3){n.ring(0,.101,.023,.037,.007,ct,.5,null,28),n.ring(0,.101,.028,.035,.002,Ht,.51,null,28);for(let x of rn)n.box(x*.033,.084,.023,.012,.044,.019,on,.37,.005)}else for(let x of rn)n.box(x*.023,.087,.023,.012,.034,.021,ct,.42,.003),n.box(x*.023,.099,.034,.006,.005,.002,du,1.9);n.box(0,.061,d,.007,.074,.016,on,.26),n.box(0,.097,d+.009,.006,.006,.002,16734758,2.2),n.box(0,-.118,.015,.058,.156,.071,ct,.15,.014,[-.17,0,0]),n.box(0,-.105,-.041,.028,.012,.089,Nt,.45,.005),n.box(0,-.082,-.082,.027,.052,.017,Nt,.47,.004),n.pipe(0,-.056,.053,0,-.096,.127,.033,Ht,.6);let g=s?.036:.063;n.pipe(0,-.104,.117,0,-.104,.159,g*.61,Nt,.57,16,g),n.pipe(0,-.104,.158,0,-.104,s?.219:.384,g,ct,.25,18);for(let x=0;x<3;x++)n.pipe(0,-.104,.165+x*.019,0,-.104,.173+x*.019,g+.002,x===0?Ye:Nt,.36,18);if(n.pipe(-.033,-.026,.083,-.054,-.071,.094,.007,Ht,.63),n.pipe(-.054,-.071,.094,-.051,-.108,.169,.007,Ht,.63),!s){let x=o?1.1:.864,_=.147;n.pipe(.037,.029,-.125,_,.096,-.127,.023,Nt,.58,12,.032),n.pipe(.057,.049,-.125,.076,.062,-.125,.035,Ye,.37,12),n.loft(_,.087,-.106,[[0,.027,.036],[.027,.067*x,.097*x],[.07,.076*x,.152*x],[.109,.064*x,.142*x],[.14,.041*x,.095*x,.01],[.145,0,0]],ct,.31,18),n.loft(_,.087,-.106,[[.066,.077*x,.154*x],[.077,.076*x,.153*x]],Ye,.5,18),n.box(_,.194,-.018,.075,.03,.125,h,.25,.014,[-.39,0,0]);for(let y=-1;y<=1;y++)n.box(_+y*.012,.192,.004,.006,.007,.06,y?Ht:Ye,.51,0,[-.39,0,0]);n.box(_,.147,-.109+.149*x,.064,.012,.01,on,.23,.003);for(let y=-1;y<=1;y++)n.box(_+.016*y,.147,-.102+.149*x,.01,.005,.004,du,1.7)}for(let x=1;x<=31;x++){let _=Math.sin(x*53+e*12)*.5+.5,y=Math.sin(x*13)*.5+.5;n.oval(-.053,.005+_*.033,.07-y*.198,.001,6e-4+y*.001,.001+_*.003,x%4?Ye:xs,.8,5)}}function sa(n,e,t,i=!1){n.pipe(0,-.019,.048,e*.021,-.062,.115,.048,2304300,.12,12,.056),n.pipe(e*.021,-.062,.115,e*.059,-.149,.354,.06,on,.13,12,.083),n.pipe(e*.021,-.066,.116,e*.03,-.083,.163,.067,Ye,.21,12,.071),n.pipe(e*.026,-.073,.13,e*.026,-.077,.14,.071,Yt,.13,12),n.pipe(e*.038,-.09,.17,e*.047,-.12,.256,.073,ct,.09,12,.081);for(let o=0;o<4;o++)n.box(e*(.033+o*.005),-.03-o*.007,.17+.019*o,.088,.014,.013,Nt,.18,.003,[.32,0,0]);if(n.pipe(e*.014,-.035,.076,e*.022,-.055,.104,.058,ct,.12,12),n.box(e*.019,.009,.081,.065,.016,.029,Ht,.5,.006,[.35,0,0]),n.box(e*.019,.016,.084,.049,.01,.017,Yt,.18,.003,[.35,0,0]),n.box(e*.019,.022,.083,.021,.003,.006,Ye,.45,0,[.35,0,0]),t){n.box(e*.026,-.008,.008,.048,.105,.109,2304300,.07,.02),n.box(e*.049,-.004,.004,.02,.083,.066,4739149,.15,.009),n.box(e*.059,-.006,.006,.005,.047,.012,Ye,.19);for(let o=0;o<4;o++){let a=.031-o*.022;n.oval(e*.036,a,-.039,.018,.013,.02,Yt,.1,8),n.pipe(e*.033,a,-.044,-e*.009,a,-.053,.012,on,.08,9,.011),n.pipe(-e*.009,a,-.053,-e*.035,a,-.031,.011,Yt,.11,8),n.oval(e*.043,a,-.032,.009,.012,.013,4739149,.16,8)}if(n.pipe(-e*.013,.007,.037,-e*.034,.049,-.022,.02,4739149,.13,10,.015),i){n.pipe(0,-.094,.006,0,.215,-.012,.014,ct,.15,8),n.box(0,.126,-.007,.035,.159,.013,Ye,.15,.005);for(let o of rn)n.pipe(0,.185,-.012,o*.18,.91,-.15,.005,xs,.2,6)}}else{n.box(0,0,0,.099,.053,.135,2304300,.08,.023),n.box(0,.024,.005,.081,.018,.079,4739149,.12,.009);for(let o=-1;o<=1;o++)n.box(.014*o,.033,.006,.008,.004,.037,o===0?Ye:ct,.24);for(let o=0;o<4;o++){let a=e*(o-1.5)*.023,c=.073-(o===3?.02:o===1?0:.007),u=e*(o-1.4)*.012;n.oval(a,.015,-.037,.012,.015,.023,ct,.1,9),n.pipe(a,.006,-.046,a+u,.009,-.046-.55*c,.012,2304300,.08,9,.011),n.pipe(a+u,.009,-.046-.55*c,a+u*1.55,-.008,-.046-c,.011,4739149,.14,9,.009),n.oval(a+u*1.55,-.008,-.046-c,.009,.009,.012,Yt,.11,8)}n.pipe(-e*.027,-.007,.022,-e*.079,-.012,-.016,.021,2304300,.06,10,.015),n.oval(-e*.078,-.011,-.017,.016,.016,.023,Yt,.14,9)}}function Jx(n){if(typeof document>"u")return null;let e=document.createElement("canvas");e.width=384,e.height=64;let t=e.getContext("2d");t.fillStyle="#121a20",t.fillRect(0,0,384,64),t.font="italic 900 50px sans-serif",t.fillStyle="#f1f6ee",t.fillText(Zx[n>>2]+"\u2013"+(n+21),7,52),t.fillStyle="#f9a820",t.fillRect(201,9,6,46),t.font="bold 18px monospace",t.fillText("FIELD   SYSTEMS",214,27),t.fillStyle="#c1cfcc",t.fillText("DZ  \u2022  68 CAL.",214,51);let i=new Jn(e);return i.colorSpace=nn,i}var mu=new Map;function Gd(n){return mu.has(n)||mu.set(n,new Nn({map:Jx(n)})),mu.get(n)}function jd(){let n=Ai(),e=Ai(n),t=jr(),i=Vt(e,Dt("w0",w=>Xd(w,0)),t),s=Vt(e,new Vn(.155,.026),Gd(0),-.0562,-.007,-.06);s.rotation.y=-gs/2;let r=Vt(e,Dt("mag",w=>{w.box(0,-.072,0,.069,.185,.087,on,.24,.011);for(let R=0;R<4;R++)w.box(0,-.083-R*.017,0,.072,.006,.088,ct,.17,.002);w.box(0,-.155,0,.073,.028,.092,Ye,.34,.007)}),t,0,-.035,-.145),o=Vt(e,Dt("bolt",w=>{w.pipe(-.042,0,0,-.079,0,0,.008,Ht,.52),w.box(-.078,0,0,.019,.024,.038,ct,.41,.005),w.box(-.088,0,0,.005,.013,.028,Ye,.35)}),t,-.002,.02,-.162),a=Vt(e,Dt("trigger",w=>w.box(0,0,0,.014,.046,.009,Ye,.43,.003)),t,0,-.079,-.039),c=Vt(e,Dt("primary",w=>sa(w,1,!0)),t,.001,-.119,.017),u=Vt(e,Dt("support",w=>sa(w,-1,!0)),t,-.034,-.102,-.142);u.rotation.set(.056,-.57,.12);let f=Vt(n,Dt("openLeft",w=>sa(w,-1,!1)),t),h=Vt(n,Dt("openRight",w=>sa(w,1,!1)),t),d=Vt(n,Dt("toggle",w=>sa(w,-1,!0,!0)),t),g=rn.map(w=>Vt(n,Dt("fpsBoot",R=>$r(R,1,1,0)),t,w*.18,-.4,-.54)),x=[14541281,7666315,6928127,13528063,16760338,16725069],_=w=>Dt("tier"+w,R=>{for(let z=1;z<=w;z++){let I=.031-z*.018;R.box(-.052,.033,I,.006,.013,.011,x[w],1.7,.001);let U=-1.19+(z-1)*.131;R.box(.043*Math.sin(U),.003+.043*Math.cos(U),.132,.004,.005,.002,x[w],1.64,0,[0,0,-U])}w>=3&&(R.box(-.053,.017,-.117,.015,.018,.047,ct,.3,.003),R.box(-.062,.017,-.117,.005,.008,.037,x[w],1.36,.002))}),y=Vt(e,_(1),t);y.visible=!1;let p=0,A=0,b=0;return n.pose=({time:w=0,phase:R="ground",speed:z=0,aim:I=0,fire:U=0,reload:M=0,weapon:l=0,tier:S=0,color:O=wc,sprint:C=0,pitch:k=0,shake:J=1})=>{(!Number.isInteger(l)||l<0||l>23)&&(l=0);let T=R==="chute",H=R==="dive",Z=R==="plane"||R==="dead";e.visible=!Z&&!H,u.visible=!T,f.visible=h.visible=H,d.visible=T;for(let[Le,Ge]of g.entries())Ge.visible=T&&k<-.55,Ge.visible&&(Ge.position.y=-.532+Math.min(.286,(-k-.55)*.286)+.021*Math.sin(w*3+Le*3),Ge.rotation.set(1.006+.102*Math.sin(w*2+Le*3),Le?-.2:.2,Le?.13:-.13));if(Z)return;t.accent.set(O),y.visible=S>0,y.visible&&(y.geometry=_(Math.min(5,Math.floor(S))));let de=Math.min(.08,Math.max(0,w-b));if(b=w,H){for(let Le of rn){let Ge=Le===1?h:f;Ge.position.set(Le*(.381+.012*Math.sin(w*3.2)),-.194+.018*Math.cos(w*3+Le)+.004*Math.sin(w*29),-.461+.014*Math.sin(w*3+Le)),Ge.rotation.set(.27+.09*Math.sin(w*2.6+Le),Le*.51,Le*.54+.05*Math.sin(w*3.7))}return}T&&(d.position.set(-.404+.029*Math.sin(w*2),.086+.027*Math.cos(w*2.8),-.472),d.rotation.set(.08,-.42,.114+.063*Math.sin(w*2))),p!==l&&(i.geometry=Dt("w"+l,Le=>Xd(Le,l)),s.material=Gd(l),p=l);let pe=l>=20,ve=l>=12&&l<16,Ie=l>=8&&l<12,Re=T?.2:Math.min(1,z/5),se=T?0:Math.min(1,Number(C)||0),ue=Math.sin(M*gs),we=Math.pow(Math.sin(Math.min(1,M*1.43)*gs),2);A+=de*(5+Math.min(9,z*1.15));let be=(1-I)*(Number(J)||0),Xe=be*Re,ze=Math.sin(A),Ae=Math.sin(w*2.53)*.003*be;e.position.set((.207+(T?.062:0)-.047*se)*(1-I)+.014*ze*Xe+Ae-.034*ue,-.101-(1-I)*(.093+.046*se+(T?.017:0))+.008*Xe*Math.cos(A*2)+Ae+.009*U+.026*ue,-.471-(ve?.034:0)+(pe?.045:0)+.109*I+.033*U+.016*se-.041*ue),e.rotation.set(.049*(1-I)+.061*U+.417*ue-.131*se+.016*Xe*ze,.084*(1-I)+se*.37+.148*ue,-.021*(1-I)+ue*-.642+.045*ze*Xe-.213*se),r.position.y=-.035-.291*we,r.rotation.x=we*-.25,o.position.z=-.162+.071*U+.065*Math.sin(Math.max(0,M-.72)*gs/.28),a.position.z=-.039+.009*U,u.position.y=-.101-.29*we,u.rotation.x=.056-.171*we,u.rotation.y=-.57-.34*we,c.rotation.x=.06+.037*U},n.pose({}),n}var bc=3556945,Jr=5464170,gu=10332329,Sc=4740960,Kr=16757290;function Kx(n){let e=[[-2.52,-.04],[-2.85,.48],[-2.85,2.36],[-2.47,3.01],[-1.56,3.53],[1.56,3.53],[2.47,3.01],[2.85,2.36],[2.85,.48],[2.52,-.04]];function t(i,s,r,o,a){for(let c=1;c<e.length;c++){let[u,f]=e[c-1],[h,d]=e[c],g=h-u,x=d-f,_=Math.hypot(g,x);n.box((u+h)/2+x*r/_,(f+d)/2-g*r/_,i,_+.037,o,s,a,.38,0,[0,0,Math.atan2(x,g)])}}t(1.15,8.4,0,.086,bc);for(let i=0;i<=9;i++){let s=-3.05+.937*i;t(s,.097,.081,.14,Nt),t(s,.17,.157,.031,i===0?Ht:Jr);for(let r of rn)if(n.box(r*2.738,1.585,s+.446,.052,1.341,.739,i%2?Jr:Sc,.32,.024),n.box(r*2.63,2.209,s,.151,.21,.214,Yt,.18,.026),n.box(r*2.54,2.204,s,.041,.168,.123,Ht,.63,.016),i%3===0&&(n.pipe(r*2.451,2.202,s,r*2.571,2.202,s,.089,ct,.27,10),n.pipe(r*2.407,2.202,s,r*2.456,2.202,s,.071,16731169,3.8,12)),i<9){let o=r*2.266;n.box(r*2.535,1.104,s+.448,.123,1.169,.621,4802104,.12,.034,[0,0,-.14*r]),n.box(o,.507,s+.448,.588,.108,.607,7103056,.08,.031);for(let a of rn){let c=s+.448+.27*a;n.pipe(2.56*r,.065,c,2.034*r,.46,c,.019,Ht,.48,6),n.pipe(2.452*r,.539,c,2.575*r,1.962,c,.018,Jr,.4,6),n.box(r*2.46,1.307,c,.044,1.31,.048,8601137,.09,0,[0,0,-r*.126]),n.box(r*2.429,1.14,c,.064,.121,.067,Ht,.61),n.box(r*2.11,.557,c,.376,.036,.055,ct,.12)}if(i%2===1){n.box(r*1.004,3.342,s+.346,.319,.103,1.125,ct,.26,.025),n.box(r*1.004,3.281,s+.346,.191,.048,1.014,13302527,2.4,.016);for(let a=0;a<7;a++)n.box(r*1.004,3.245,s-.15+a*.17,.242,.024,.018,Ht,.39)}if(i%2===0)for(let a=0;a<3;a++){let c=r*(1.797+a*.076),u=3.06-a*.043;n.pipe(c,u,s,c,u-.143,s+.937,.027,a===1?8471341:Yt,.09,6),n.pipe(c,u-.143,s+.937,c,u,s+1.874,.027,a===1?8471341:Yt,.09,6)}}}n.box(0,-.102,1.113,5.27,.194,8.412,Sc,.35);for(let i=0;i<15;i++){let s=-2.852+i*.565;for(let r=-2;r<=2;r++)if(n.box(r*.967,.001,s,.951,.016,.553,(i+r)%2?Sc:Jr,.41),Math.abs(r)<2){n.box(r*.967,.011,s,.872,.006,.482,bc,.2);for(let o=0;o<4;o++)n.box(r*.967,.014,s-.163+o*.106,.763,.006,.017,Sc,.43)}}for(let i of rn){for(let s of[.48,1.454]){n.box(i*s,.016,1.092,.126,.026,8.37,Yt,.11);for(let r=0;r<49;r++)n.box(i*s,.034,-3.003+r*.173,.092,.017,.073,Ht,.51);for(let r of rn)n.box(i*s+.061*r,.028,1.092,.017,.033,8.36,gu,.52)}n.box(i*1.267,.019,1.107,.049,.011,8.377,Kr,.3),n.box(i*.69,3.282,1.104,.039,.093,8.406,Ht,.47),n.pipe(i*1.402,3.133,-2.89,i*1.402,3.133,5.042,.029,Yt,.26,8);for(let s=0;s<9;s++)n.ring(i*1.402,3.11,-2.307+s*.853,.049,.009,Ht,.41);for(let s=0;s<6;s++)n.box(i*.178,.025,.118-s*.529,.403,.009,.083,Kr,.26,0,[0,-.561*i,0]);n.box(i*2.36,1.32,-2.981,.317,2.627,.29,Nt,.31,.03),n.box(i*2.223,1.37,-2.817,.072,2.423,.046,Kr,.33);for(let s=0;s<10;s++)n.box(i*2.341,.253+s*.236,-2.822,.072,.054,.043,gu,.44);n.pipe(i*2.26,1.615,-3.111,i*2.116,-.23,-4.129,.067,gu,.6),n.pipe(i*2.26,1.615,-3.111,i*2.114,.47,-3.742,.116,on,.5),n.box(i*2.106,1.937,-2.916,.209,.544,.174,ct,.39,.026);for(let s=0;s<2;s++)n.pipe(i*2.106,1.817+s*.216,-2.852,i*2.106,1.817+s*.216,-2.784,.09,Ht,.47,14),n.pipe(i*2.106,1.817+s*.216,-2.784,i*2.106,1.817+s*.216,-2.745,.077,s?6496024:4784026,s?.3:3.8,14)}n.box(0,3.06,-2.969,4.271,.478,.366,Jr,.39,.034),n.box(0,2.843,-2.749,3.901,.076,.063,Kr,.22),n.box(0,2.942,-2.754,1.845,.344,.079,ct,.21,.027),n.box(0,-.318,-3.629,4.31,.221,1.405,Nt,.47,.052,[.327,0,0]);for(let i=-7;i<=7;i++)n.box(i*.273,-.198,-3.629,.247,.029,1.351,i%3?bc:Ht,.37,0,[.327,0,0]);for(let i=-10;i<=10;i++)n.box(i*.198,-.018,-3.024,.182,.029,.176,i%2?Kr:ct,.41,0,[.327,.19,.061]);n.box(0,1.576,5.289,5.568,3.973,.231,bc,.41),n.box(0,1.227,5.14,1.681,2.741,.188,Nt,.28,.063),n.box(0,1.212,5.023,1.467,2.467,.183,ct,.21,.052);for(let i of rn){n.box(i*.345,1.168,4.903,.677,2.357,.075,Jr,.41,.021),n.box(i*.345,1.664,4.851,.39,.404,.066,on,.86,.032),n.box(i*.345,1.664,4.807,.312,.33,.041,9554141,1.3,.018),n.box(i*.251,1.117,4.802,.203,.072,.068,Ht,.3,.012);for(let s=0;s<2;s++){let r=i*1.421,o=.414+s*.78;n.box(r,o,3.991,1.271,.757,1.383,5593153,.09,.034);for(let a of rn)n.box(r+.525*a,o,3.991,.076,.779,1.393,ct,.11),n.box(r,o+.31*a,3.991,1.291,.057,1.409,Nt,.29),n.box(r+.344*a,o,3.991,.07,.804,1.421,Kr,.22)}}}function qd(n,e,t,i,s,r,o,a,c=!1){if(typeof document>"u")return;let u=document.createElement("canvas");u.width=1024,u.height=128;let f=u.getContext("2d");f.fillStyle=a,f.font="900 95px sans-serif",f.textAlign="center",f.fillText(e,512,99,970);let h=new Jn(u);h.colorSpace=nn;let d=Vt(n,new Vn(r,o),new Nn({map:h,transparent:!0,depthWrite:!1}),t,i,s);c&&(d.rotation.y=gs)}function $x(n,e){let t=Dt("seatedKit"+e,s=>Kd(s,e));function i(s,r,o,a,c){let u=s.clone();c&&u.applyQuaternion(new hn().setFromEuler(new sn(...c))),u.translate(r,o,a);let f=n.v.length/3;for(let[h,d]of[["position",n.v],["normal",n.n],["color",n.c],["dzTrim",n.t]])for(let g of u.getAttribute(h).array)d.push(g);for(let h of s.index.array)n.i.push(h+f)}i(t,0,.65,.005,[-.155,0,0]);for(let s of rn){let r=o=>Dt("sitL"+s+"/"+o+"/"+e,a=>$r(a,s,o,e));i(r(0),s*.098,.622,0,[1.376,-s*.134,0]),i(r(1),s*.151,.54,-.401,[-.197,0,0]),i(r(2),s*.206,1.09,-.057,[.288,0,s*.093]),i(r(3),s*.228,.807,-.132,[1.327,s*.384,0])}i(Dt("compact",$d),0,.728,-.309,[0,gs/2,.089])}function Qd(){let n=Ai(),e=jr(),t=[];Vt(n,Dt("cabin",Kx),e);for(let s of rn)qd(n,"EXIT  \u2193",s*1.51,3.043,-2.773,.895,.209,"#eefdfc");qd(n,"ALDER   \u2022   AIRLIFT",0,2.83,5.158,2.712,.39,"#ffb42c",!0);let i=[16756769,1694671,16144964,10933073,5292031,16344218];for(let s=0;s<6;s++)for(let r of rn){let o=(s+(r+1)/2)%3,a=Ai(n,r*2.133,0,-2.607+s*.937);a.rotation.y=r*(1.519-.09*(s%3));let c=jr(i[(s+(r+1)*2)%6]),u=Vt(a,Dt("seat"+o,h=>$x(h,o)),c),f=Vt(u,Dt("fighterhead"+o,h=>Jd(h,o)),c,0,1.165,-.121);a.scale.setScalar(1.051+.012*o),t.push({seat:a,mask:f})}return n.pose=({time:s=0,aboard:r=13})=>{t.forEach(({seat:o,mask:a},c)=>{o.visible=c<r-1,a.rotation.set(-.154+.15*Math.sin(s*1.65+c*7),.289*Math.sin(s*.96+c*7)+.192*(c%2?1:-1),.044*Math.sin(s*2+c*4))})},n.pose({}),n}var jx=new Ke,On=1515813,$n=10990257,Zt=4806235,Jt=1054232,Ec=13286558,_u=16752917,{sin:or,cos:Mu,atan2:Ac,hypot:Cc,abs:Qx,PI:oa,min:ra,max:Rc}=Math,yu=(n,e)=>Rc(-e,ra(e,n)),ii=[-1,1],Ic=[["Ridge ATV",.69,1.49,23,.312,.676,.752],["Trail bike",.408,1.564,31,.346,.737,.799],["Scout buggy",.924,1.379,28,.382,1.053,.583],["Pit cart",.714,1.488,17,.273,.819,.686],["Courier truck",.996,1.618,22,.387,1.376,.742],["Rally compact",.901,1.238,29,.303,1.087,.487],["River skiff",.955,1.241,27,0,1.315,.473]],vu=[16740135,3263419,12110917,15645481,9085615,15808335,16096305];function ey(n,e){let[,t,,,i]=Ic[e],s=e===1,r=s?.068:.135;n.pipe(-r,0,0,r,0,0,i-.007,Jt,.08,20);for(let o of ii){n.pipe(o*r,0,0,o*(r+.014),0,0,i*.85,On,.12,16,i*.618),n.pipe(o*(r+.013),0,0,o*(r+.021),0,0,i*.601,$n,.66,16,i*.561),n.pipe(o*(r+.02),0,0,o*(r+.022),0,0,i*.5,Jt,.12,16),n.pipe(o*(r+.022),0,0,o*(r+.034),0,0,i*.211,Zt,.68,8);for(let a=0;a<6;a++){let c=a*oa/3;n.box(o*(r+.025),i*.342*Mu(c),i*.342*or(c),.017,i*.369,.047,Zt,.41,0,[c,0,0])}}for(let o=0;o<21;o++){let a=o*2*oa/21;n.box(0,i*.979*Mu(a),i*.979*or(a),r*1.89,.027,.05,2369063,.09,0,[a,0,(o%2?1:-1)*.09])}}function ty(n,e){let t=e?.237:.564;n.box(0,.456,0,e?.301:.49,.362,.951,On,.24,.083),n.box(0,.684,.037,e?.214:.389,.173,1.358,Ye,.48,.056,[.012,0,0]),n.box(0,.764,.168,e?.197:.354,.097,.724,bu,.16,.034),n.box(0,.798,-.287,e?.271:.421,.22,.469,Ye,.61,.076,[.137,0,0]),n.pipe(0,.66,-.46,0,1.041,-.327,.046,On,.42),n.box(0,1.066,-.411,.231,.104,.093,On,.33,.028,[-.49,0,0]),n.box(0,1.091,-.367,.179,.066,.012,1783347,.27,.008,[-.49,0,0]);for(let i=-3;i<=3;i++)n.box(i*.021,1.099,-.361,.013,.024,.011,i<2?5433031:_u,1.53,0,[-.49,0,0]);n.pipe(-.421,1.06,-.31,.421,1.06,-.31,.024,Zt,.72),n.box(0,1.031,-.377,.188,.083,.114,On,.42,.02,[-.35,0,0]),n.box(0,1.062,-.332,.111,.031,.036,7465692,1.47,0,[-.35,0,0]),n.box(0,.688,.734,.207,.073,.041,16725026,1.57,.012);for(let i of ii){n.pipe(.242*i,1.071,-.31,.454*i,1.072,-.279,.032,Jt,.11),n.pipe(.337*i,1.061,-.333,.421*i,1.239,-.42,.012,Zt,.41,6),n.box(.431*i,1.224,-.411,.153,.082,.027,Jt,.21,.013,[0,-.233*i,.034*i]),n.box(.431*i,1.224,-.393,.139,.068,.009,5468793,.97,.004,[0,-.233*i,.034*i]),n.pipe(i*.153,.339,.27,i*(e?.159:.298),.56,.899,.043,$n,.56),n.pipe(i*(e?.159:.298),.56,.899,i*(e?.167:.317),.576,.942,.039,Jt,.13),n.pipe(i*(e?.128:.237),.327,.369,i*(e?.107:.223),.695,-.419,.022,Ye,.52),n.box(i*(e?.182:.342),.321,0,e?.124:.286,.047,.458,Zt,.31,.011);for(let s=0;s<5;s++)n.box(i*(e?.151:.25),.424+s*.033,-.093,.037,.016,.256,$n,.45);if(e)n.pipe(.117*i,.344,-.745,.111*i,.959,-.373,.021,$n,.63),n.pipe(.117*i,.331,.757,.141*i,.35,.179,.029,Zt,.39);else{for(let s of ii)n.pipe(.133*i,.446,s*.489,.506*i,.307,s*.667,.048,Zt,.38),n.pipe(.401*i,.295,s*.667,.261*i,.714,s*.677,.031,$n,.51),n.box(.423*i,.679,s*.691,.401,.112,.651,Ye,.51,.042,[-.116*s,0,0]),n.box(.423*i,.602,s*.934,.379,.131,.127,On,.26,.041);n.pipe(.369*i,.467,-.888,.476*i,.776,-.913,.021,Zt,.56),n.box(.34*i,.673,-.961,.195,.068,.062,16769706,2.3,.013)}}if(e)n.box(0,.758,-.736,.244,.078,.546,Ye,.54,.033,[.081,0,0]),n.box(0,.892,-.563,.236,.199,.146,Zt,.4,.039,[-.311,0,0]),n.box(0,.911,-.648,.187,.108,.076,16770730,2.3,.026,[-.311,0,0]);else{n.box(0,.576,-.705,.55,.367,.413,On,.24,.061);for(let i=0;i<4;i++)n.box(0,.49+.048*i,-.921,.417,.021,.023,Zt,.47);for(let i=0;i<5;i++)n.box(0,.803,.479+.114*i,.884,.043,.051,Jt,.31);for(let i of ii)n.box(i*.364,.76,.71,.041,.051,.551,Jt,.26);n.pipe(-.458,.433,-.947,.458,.433,-.947,.036,$n,.32,8)}}var bu=2896690;function ny(n,e){let[,t,,,,i,s]=Ic[e],r=e===4,o=e===3,a=e===2,c=t-.143,u=i+.34,f=o?1.861:r?1.99:a?1.794:1.597,h=o?.728:r?1.071:a?.854:.807;n.box(0,s*.672,0,c*2,.257,i*2+.566,On,.29,.076),n.box(0,h-.136,-i,2*c,.322,.783,Ye,.58,.067,[.13,0,0]),n.box(0,h-.203,-u-.051,c*1.088,.231,.078,Jt,.19,.023);for(let d=0;d<4;d++)n.box(0,h-.256+.04*d,-u-.095,c*.993,.016,.025,Zt,.35);n.box(0,s-.153,.165,1.47*c,.21,.574,bu,.26,.044),n.box(0,s+.163,.429,c*1.479,.521,.154,o?Ec:Zt,.22,.041,[.137,0,0]),n.box(0,s+.359,-.692,c*1.713,.171,.306,Jt,.29,.034),n.box(0,s+.406,-.536,.326,.069,.013,1196091,.38,.005);for(let d of ii){n.box(d*.279,s+.346,-.536,.143,.083,.026,Zt,.53,.009);for(let g=0;g<5;g++)n.box(d*.279,s+.319+g*.014,-.519,.116,.009,.009,Jt,.13);n.box(d*.199,s+.386,-.525,.027,.054,.013,d>0?_u:$n,.32,.006),n.box(d*.371,s+.397,-.518,.023,.036,.013,Ye,.45,.005)}n.box(0,s+.237,-.654,c*1.559,.133,.173,bu,.11,.029),n.box(0,s+.485,-.689,1.652*c,.021,.249,On,.26,.009);for(let d=0;d<19;d++)n.box((d-9)*.061,s+.497,-.728,.026,.004,.094,Jt,.12);for(let d=-3;d<=3;d++)n.box(.041*d,s+.406,-.527,.021,.018,.011,d>1?_u:7729147,1.94);n.pipe(0,s+.267,-.697,0,s+.336,-.443,.041,Zt,.41),n.ring(0,s+.336,-.443,.174,.019,Jt,.21,[-.344,0,0]),n.pipe(-.159,s+.336,-.443,.159,s+.336,-.443,.014,$n,.56),n.box(0,s+.336,-.443,.114,.073,.055,Jt,.21,.023);for(let d of ii){let g=d*c;for(let x of ii)n.pipe(0,.374,x*i,g,.354,x*i,.058,Zt,.38,8),n.box(g*.874,h-.081,x*i,a?.299:.424,a?.111:.175,r?.951:.836,a?On:Ye,.46,.038,[-x*.061,0,0]);n.box(g*.803,h-.168,-u-.067,.194,.127,.078,On,.24,.024),n.box(g*.803,h-.164,-u-.116,.147,.077,.035,16772287,2.1,.011),n.box(g*.803,h-.131,u+.008,.152,.118,.076,16724257,1.66,.011),n.pipe(g*.937,h,-.857,g*.886,f,-.478,.042,a?Ye:Zt,.5,8),n.pipe(g*.886,f,-.478,g*.886,f,.467,.046,a?Ye:Zt,.39,8),n.pipe(g*.886,f,.467,g*.937,h,.623,.044,a?Ye:Zt,.48,8),n.pipe(g*.913,h+.102,-.769,g+d*.189,h+.153,-.598,.021,Jt,.34,8),n.box(g+d*.189,h+.153,-.598,.137,.104,.066,6589076,.97,.021,[0,-d*.182,0]),a?(n.pipe(g*.996,.508,.512,g*.996,.84,-.713,.037,Ye,.56),n.pipe(g*.996,.819,.512,g*.996,.503,-.713,.037,Ye,.56),n.pipe(g*.886,f,.467,g*.793,.669,1.312,.04,Ye,.4)):o||(n.box(g*.936,h-.216,-.069,.103,.493,1.586,Ye,.56,.029),n.box(g*.999,h-.091,.31,.024,.041,.205,On,.26,.009),n.box(g*.999,h-.296,.017,.027,.062,1.232,Jt,.25),n.box(g*.987,h-.295,.013,.034,.021,1.206,$n,.47)),r&&n.box(g*.938,h-.167,1.179,.115,.53,1.014,Ye,.5,.047),!o&&!r&&!a&&n.pipe(g*.886,f,.467,g*.89,h,1.213,.048,Zt,.4)}n.box(0,.439,-u-.084,1.76*c,.11,.161,Zt,.48,.032),n.box(0,.421,u-.028,1.773*c,.113,.142,Zt,.43,.034),n.box(0,h-.213,u-.086,1.183*c,.391,.112,Ye,.53,.038),n.box(0,h-.186,u-.016,.414,.119,.061,Ec,.17,.011),a?(n.pipe(-c*.907,f,-.459,c*.907,f,-.459,.053,Jt,.2),n.pipe(-c*.907,f,.467,c*.907,f,.467,.052,Jt,.2),n.ring(0,1.012,1.127,.302,.106,Jt,.12,[0,0,0])):n.box(0,f+.023,0,1.951*c,.105,o?1.51:1.142,o?Ec:Ye,.48,.047)}function iy(n){n.loft(0,0,0,[[-.339,.366,1.126],[.234,.897,1.937],[.306,.868,1.942],[.333,.763,1.807],[.129,.671,1.629],[.129,0,0]],Ye,.44,22),n.loft(0,0,0,[[.128,.811,1.813],[.189,.871,1.921]],Jt,.21,22),n.box(0,.354,.121,1.089,.226,.542,Ec,.16,.072),n.box(0,.469,.416,1.103,.318,.123,On,.24,.043),n.box(0,.54,-.724,.873,.649,.382,On,.32,.077),n.box(0,.853,-.679,.654,.084,.342,Zt,.52,.031),n.ring(0,.773,-.431,.154,.018,$n,.54,[-.279,0,0]),n.pipe(0,.721,-.697,0,.773,-.431,.038,Jt,.32),n.box(0,.148,1.939,.368,.736,.411,Zt,.66,.084),n.box(0,.49,1.939,.401,.271,.444,Jt,.38,.059),n.box(0,.485,2.148,.381,.072,.047,Ye,.61);for(let e of ii)n.pipe(e*.669,.303,-.821,e*.651,.572,-.982,.019,$n,.59),n.pipe(e*.651,.572,-.982,e*.343,.567,-1.636,.019,$n,.59),n.pipe(e*.343,.567,-1.636,e*.281,.333,-1.722,.019,$n,.59),n.oval(e*.661,.54,-.978,.059,.048,.06,e===1?7006105:16729123,1.94,8)}function sy(n,e){let t=Ai(),i=Ai(t),s=[],r=jr(e),[,o,,,a,c]=Ic[n],u=Vt(i,Dt("car"+n,d=>{n<2?ty(d,n===1):n===6?iy(d):ny(d,n)}),r);if(u.castShadow=u.receiveShadow=!0,n===4||n===5){let d=n===4?1.99:1.597,g=n===4?1.071:.807,x=Vt(i,Dt("windshield"+n,_=>_.box(0,0,0,(o-.143)*1.81,Cc(d-g,.379),.014,12444906,.36)),ry,0,(d+g)/2,-.668);x.rotation.x=Ac(.379,d-g)}if(a)for(let d of n===1?[0]:ii)for(let g of ii){let x=Vt(i,Dt("tyre"+n,_=>ey(_,n)),r,d*(o-.141),a,g*c);x.castShadow=!0,s.push(x)}let f=Vt(t,Dt("farCar"+n,d=>{d.box(0,a+.249,0,o*1.76,.473,c*2+.478,Ye,.21),d.box(0,a+.54,.039,o*1.295,n>1?.488:.194,c,On,.17);for(let g of ii)for(let x of ii)a&&d.box(g*(o-.129),a,x*c,.254,a*2,a*1.893,Jt,.12)}),r),h=Vt(t,Dt("carShadow"+n,d=>d.oval(0,.011,0,o*1.22,.019,c*1.58,Jt,.1)),oy);return{root:t,rig:i,wheels:s,distant:f,mat:r,shadow:h}}var ry=new Bs({color:8102833,transparent:!0,opacity:.159,depthWrite:!1,shininess:63,side:un}),oy=new Nn({color:1251612,transparent:!0,opacity:.33,depthWrite:!1});function ep(n){let e=n.world,t=n.vehicles=[],i=Tc(n.options?.paint??16744738,2);i.visible=!1;function s(a,c,u,f){let[h,d,g,x,_,y,p]=Ic[f],A=f===6,b=A?2:e.height(a,c),w=sy(f,vu[f]);n.scene.add(w.root),t.push({name:h,width:d,eye:g,max:x,boat:A,r:_,a:y,seat:p,type:f,art:w,home:{x:a,z:c,y:b,yaw:u}})}let r=0;for(let a of e.spawns)if(a.type==="atv"){let c=[0,1,2,0,3,1,4,0,2,5][r%10];s(a.x,a.z,r%4*oa*.5,c),r++}for(let a of e.roads||[])for(let c=1;c<a.length;c++){let[u,f]=a[c-1],[h,d]=a[c],g=h-u,x=d-f,_=Cc(g,x);if(_<181)continue;let y=u+.51*g+3.42*x/_,p=f+.51*x-3.42*g/_;e.water(y,p)||e.query(y,p,2.25).length||t.some(A=>Cc(A.home.x-y,A.home.z-p)<57)||s(y,p,Ac(-g,-x),[5,4,2,3,0,5,1][r++%7])}if(e.river)for(let a of[-528,-285,-102,156,381,526]){let c=e.river(a)+11;e.water(a,c)&&!e.query(a,c,2.11).length&&s(a,c,-oa*.5,6)}function o(a){let{x:c,z:u,yaw:f,a:h,width:d}=a,g=or(f),x=Mu(f),_=e.height;a.pitch=yu(Ac(_(c-g*h,u-x*h)-_(c+g*h,u+x*h),2*h),.54),a.bank=yu(Ac(_(c+x*d,u-g*d)-_(c-x*d,u+g*d),2*d),.49)}n.resetVehicles=()=>{i.removeFromParent(),i.visible=!1;for(let a of t){Object.assign(a,a.home,{speed:0,driver:null,hp:100,bank:0,pitch:0,roll:0,steer:0,spin:0,stain:null,stainedAt:-100,lastYaw:a.home.yaw});let{root:c,rig:u,shadow:f,wheels:h}=a.art;c.position.set(a.x,a.y,a.z),c.rotation.y=a.yaw,a.boat||o(a),u.rotation.set(a.pitch,0,a.bank),u.position.y=0,f.visible=!a.boat,f.rotation.copy(u.rotation);for(let d of h)d.rotation.set(0,0,0);a.art.mat.accent.set(vu[a.type])}n.updateVehicles(0)},n.updateVehicles=a=>{let c=n.spectate||n.player||{},u=n.time||0;i.visible=!1;for(let f of t){let{root:h,rig:d,distant:g,wheels:x,shadow:_,mat:y}=f.art,p=Cc(f.x-(c.x||0),f.z-(c.z||0));if(h.visible=p<293||!!f.driver,!h.visible||(g.visible=p>93&&!f.driver,d.visible=!g.visible,_.visible=d.visible&&!f.boat,!d.visible))continue;if((f.hp<100||f.stain!=null)&&(y.accent.set(vu[f.type]),f.stain!=null&&y.accent.lerp(jx.set(f.stain),.39+.55*Rc(0,1-(u-f.stainedAt)*.39)),y.accent.multiplyScalar(.26+.74*Rc(0,f.hp/100))),!f.driver){f.speed=0,f.boat&&(d.position.y=.027*or(u*1.72+f.z));continue}let A=Qx(f.speed),b=yu((f.yaw-f.lastYaw)/Rc(1e-4,a)*.356,.49);if(f.lastYaw=f.yaw,f.steer+=(b-f.steer)*ra(a*13,1),f.roll+=((f.type===1?-.64:.157)*f.steer*ra(1,A*.111)-f.roll)*ra(a*7,1),h.position.set(f.x,f.boat?2:f.y,f.z),h.rotation.y=f.yaw,f.boat||o(f),d.rotation.set(f.pitch+(f.boat?.044*or(u*2.1):0),0,f.bank+f.roll),d.position.y=f.boat?.027*or(u*1.72):ra(.043,A*.0016)*or(u*19),_.rotation.set(f.pitch,0,f.bank),f.r){f.spin=(f.spin-a*f.speed/f.r)%(2*oa);for(let w of x)w.rotation.set(f.spin,w.position.z<0?f.steer:0,0,"YXZ")}(n.vehicleCam||f.driver!==n.player)&&(i.parent!==d&&d.add(i),i.visible=!0,i.position.set(0,f.seat-.046,.079),i.rotation.z=f.roll*.28,i.pose({phase:"ride",time:u}))}},n.resetVehicles()}function tp(n){let e=n.options,t=document.getElementById("world"),i=n.renderer=new hc({canvas:t,alpha:!1,antialias:e.aa,powerPreference:"high-performance"});i.toneMapping=wl,i.toneMappingExposure=1.04,i.autoClear=!1,i.info.autoReset=!1;let s=n.scene=new Ir,r=n.camera=new _n(75,1,.045,2100),o=Rd(n);n.world=Cd(s),Wd(n),ep(n);let a=n.player,c=n.combat,u=n.flight,f=Qd(),h=new Ir,d=jd(),g=new _n(75,1,.016,16);s.add(f);let x=new Vs(15267839,12951170,1.7),_=new Hs(16773595,2.2);_.position.set(-4,6,3),h.add(d,x,_),h.environment=null,h.environmentIntensity=.65;let y=[],p=n.perf={fps:0,calls:0,tris:0},A=1,b=0,w=0;n.resize=()=>{n.scale=Math.max(.5,Math.min(1.4,e.res*A,[.78,.97,1.15,1.4][e.quality])),i.setSize(Math.round(innerWidth*n.scale),Math.round(innerHeight*n.scale),!1),r.aspect=g.aspect=innerWidth/innerHeight,g.updateProjectionMatrix(),r.updateProjectionMatrix(),n.resizeHud()},n.resize();function R(U,M){return{time:n.time,phase:U.phase,stance:U.stance,speed:Math.hypot(U.vx,U.vz),sprint:+U.sprint,aim:U.aim,pitch:U.pitch,fire:dt(1-(n.time-U.fired)*9,0,1),hit:dt(1-(n.time-U.wounded)*5,0,1),reload:M?.reload||0,weapon:M?.weapon||0,tier:M?.tier||0,color:U.color,shake:e.shake}}let z=new j,I=new j;n.render=(U=1/60)=>{let M=n.spectate||a,l=n.time,S=c.info(M),O=M.aim||0,C=M.phase==="plane",k=M.phase==="dive"||M.phase==="chute",J=M.ride;f.visible=C,C&&(f.position.set(u.x,u.y,u.z),f.rotation.y=u.yaw,f.pose({time:l,aboard:n.aboard||n.actors.length}));let T=Math.hypot(M.vx,M.vz),H=e.shake*(1-O),Z=M===a?n.lean:0,de=H*(C?.012*Math.sin(l*32):k?.017*Math.sin(l*9):M.grounded?.023*Math.sin(l*14)*Math.min(1,T/7):0),pe=l-M.land;if(pe>=0&&pe<.3&&(de-=H*.15*Math.sin(pe*10.47)),r.position.set(M.x+Math.cos(M.yaw)*Z*.3,M.y+M.eye+de,M.z-Math.sin(M.yaw)*Z*.3),r.rotation.set(M.pitch+H*(M.kick||0)*.014,M.yaw,-Z*.13+H*(k?.017*Math.sin(l*2):C?.004*Math.sin(l*6):0),"YXZ"),J&&n.vehicleCam&&(z.set(M.x,M.y+1.1,M.z),r.getWorldDirection(I),r.position.copy(z).addScaledVector(I,-6.7),r.position.y=Math.max(r.position.y+1.65,n.world.height(r.position.x,r.position.z)+1.3),r.lookAt(z)),n.drone){let Re=n.drone;r.position.set(Re.x,Re.y+.28,Re.z),r.rotation.set(Re.pitch,Re.yaw,0,"YXZ")}let ve=S&&S.weapon>=8&&S.weapon<12;n.scope=ve&&O>.84,r.fov=e.fov+(M.sprint&&!k?4:0)+((ve?22:48)-e.fov)*O,r.updateProjectionMatrix(),g.fov=75-27*O,g.updateProjectionMatrix();let Ie=r.position;n.world.update(Ie.x,Ie.y,Ie.z,l,e.quality,e.viewRange,e.trees),o();for(let Re=0;Re<Math.max(n.actors.length,y.length);Re++){let se=n.actors[Re],ue=y[Re];if(!se||C&&se.y>u.y-4||!n.drone&&(se===a||se===M)||se.phase==="plane"||(se.phase==="waiting"||se.phase==="dead")&&l-se.died>e.bodyLife){ue&&(ue.visible=!1);continue}let we=en(se,n.drone||M);if(we>(k||C?575:[180,265,340,450][e.quality])){ue&&(ue.visible=!1);continue}ue||(ue=y[Re]=Tc(se.color,Re),s.add(ue)),ue.visible=!0,ue.position.set(se.x,se.y,se.z),ue.rotation.y=se.yaw;let be=R(se,c.info(se));be.distance=we,be.phase==="waiting"&&(be.phase="dead"),ue.pose(be)}if(c.render(U),i.info.reset(),i.clear(),i.render(s,r),!n.drone&&!J&&!C&&!n.scope&&!["waiting","dead"].includes(M.phase)&&(d.pose(R(M,S)),i.clearDepth(),i.render(h,g)),p.calls=i.info.render.calls,p.tris=i.info.render.triangles,b++,w+=n.frameTime||U,w>1.25){p.fps=Math.round(b/w),b=w=0;let Re=A;A=e.dynamic?dt(A+(p.fps<29?-.09:p.fps>=51?.055:0),.64,1):1,Re!==A&&n.resize()}n.hud()}}var It="#f3fafb",si="#ff8033",an="#62ffe1",ay="#6cbcff",Yi="#061521e0",Pc="#bfd0da",Su=["#d6dee3","#7ee58d","#7dc6ff","#d691ff","#ffcc41","#ff595f"],aa=2*Math.PI,np=n=>(n=Math.max(0,Math.floor(n)),Math.floor(n/60)+":"+String(n%60).padStart(2,"0")),Lc=(n,e,t,i,s,r)=>{n.save(),n.translate(e,t),n.rotate(-i),n.fillStyle=s,n.strokeStyle=Yi,n.lineWidth=2,n.beginPath(),n.moveTo(0,-r),n.lineTo(r*.67,r*.8),n.lineTo(0,.4*r),n.lineTo(-r*.67,r*.8),n.closePath(),n.stroke(),n.fill(),n.restore()};function ly(n){let e=document.createElement("canvas");e.width=e.height=1400;let t=e.getContext("2d");t.translate(700,700);for(let i=-700;i<700;i+=5)for(let s=-700;s<700;s+=5){let r=n.height(i,s);t.fillStyle=r<2?"#235678":"hsl(161,18%,"+(24+Math.floor(r/7)*1.7+dt((r-n.height(i+5,s+5))*2,-6,6))+"%)",t.fillRect(i,s,5,5)}for(let i of n.roads){t.beginPath();for(let[s,r]of i)t.lineTo(s,r);t.lineJoin="round",t.lineWidth=14,t.strokeStyle="#20303b",t.stroke(),t.lineWidth=8,t.strokeStyle="#99a3a3",t.stroke()}for(let i of n.buildings)t.fillStyle="#0b2537",t.fillRect(i.x-i.w/2+3,i.z-i.d/2+3,i.w,i.d),t.fillStyle="#b9c9c6",t.fillRect(i.x-i.w/2,i.z-i.d/2,i.w,i.d);t.fillStyle="#b3dfff1e";for(let i=-700;i<700;i+=100)t.fillRect(i,-700,1,1400),t.fillRect(-700,i,1400,1);return e}function ip(n){let e=document.querySelector("#hud"),t=e.getContext("2d"),i=n.options,s=[],r=[],o=new j,a,c="#ff5362",u={};n.ui={clear(){s.length=r.length=0,a??=ly(n.world)},reward(x,_,y){r.unshift({n:x,label:_,t:n.time,combo:y}),r.length=Math.min(3,r.length)}},n.note=x=>{(x&&x!==s[0]?.msg||n.time-s[0]?.t>1)&&(s.unshift({msg:x,t:n.time}),s.length=Math.min(s.length,3))},n.resizeHud=()=>{e.width=innerWidth,e.height=innerHeight};function f(x,_,y,p,A=!1){let b=n.spectate||n.player,w=n.zone,R=n.flight,z=n.world,I=b.phase==="plane",U=b.phase!=="ground",M=b.jam>n.time,l=A?1400/n.zoom:I?1440:U?650:220,S=p/l,O=A?{x:dt(b.x,-700+l/2,700-l/2),z:dt(b.z,-700+l/2,700-l/2)}:I?{x:0,z:0}:b,C=H=>_+(H.x-O.x)*S,k=H=>y+(H.z-O.z)*S;A&&(u={x:O.x,z:O.z,span:l});let J=(H,Z,de)=>{x.beginPath(),x.arc(C(H),k(H),Z,0,aa),x.fillStyle=de,x.fill()},T=(H,Z,de,pe=A?19:14,ve=0)=>{x.font=pe+"px Narrow",x.textAlign="center",x.lineWidth=3,x.strokeStyle=Yi,x.fillStyle=de,x.strokeText(Z,C(H),k(H)+pe*.33+ve),x.fillText(Z,C(H),k(H)+pe*.33+ve)};if(x.save(),x.beginPath(),x.rect(_-p/2,y-p/2,p,p),x.clip(),x.fillStyle="#0a202d",x.fill(),x.drawImage(a,_-(700+O.x)*S,y-(700+O.z)*S,S*1400,S*1400),x.lineWidth=2,x.strokeStyle="#ff9086",x.beginPath(),x.arc(C(w),k(w),w.r*S,0,aa),x.stroke(),x.rect(_-p/2,y-p/2,p,p),x.fillStyle="#d4183370",x.fill("evenodd"),(I||A&&n.time<24)&&(x.beginPath(),x.setLineDash([8,6]),x.moveTo(C({x:-R.ux*550}),k({z:-R.uz*550})),x.lineTo(C({x:R.ux*550}),k({z:R.uz*550})),x.strokeStyle=It,x.stroke(),x.setLineDash([]),Lc(x,C(R),k(R),R.yaw+Math.PI,It,A?16:7)),A){for(let H of z.pois)T(H,H.name.toUpperCase(),It,18,-18);n.event&&T(n.event,n.event.type.toUpperCase(),si,20,24);for(let H of n.vehicles)T(H,"V","#b4deff",14);x.beginPath(),x.moveTo(C(w),k(w)),x.lineTo(C(w)+(n.end.x-w.x)*S*.15,k(w)+(n.end.z-w.z)*S*.15),x.strokeStyle=si,x.stroke()}if(!I||A){for(let H of n.shops)T(H,"$",an,A?23:17);for(let H of n.combat.crates)!H.open&&!H.dead&&(H.air||A&&H.tier>=4||!A&&!U&&en(b,H)<55&&n.mode!=="realistic")&&J(H,H.air?6:2.4,H.air?si:Su[H.tier])}J(w,A?8:5,si),J(w,2.2,It),n.lastDeath&&T(n.lastDeath,"\xD7",c,24),n.waypoint&&T(n.waypoint,"\u25C6","#fdff68",20);for(let H of n.actors)H!==b&&H.team===b.team&&Rn(H)&&Lc(x,C(H),k(H),H.yaw,an,8);if(!M)for(let H of n.radar)H.adv?Lc(x,C(H),k(H),H.yaw,c,8):J(H,5,c),Math.abs(H.y-b.y)>3&&T(H,H.y>b.y?"\u25B2":"\u25BC",c,10,-9);if(I||Lc(x,C(b),k(b),b.yaw,It,A?16:10),M){x.fillStyle="#b0d0f377";for(let H=0;H<p;H+=5)x.fillRect(_-p/2,y-p/2+H,p,Math.random()*3);T(b,"JAMMED",c,25)}x.lineWidth=2,x.strokeStyle="#ecffffaa",x.strokeRect(_-p/2,y-p/2,p,p),x.restore()}n.clickMap=(x,_)=>{let y=u.x+u.span*(x-.5),p=u.z+u.span*(_-.5);n.waypoint={x:y,z:p,y:n.world.surface(y,p)},n.sound("uav",n.player)};let h=(x,_,y,p=16,A=It,b="left",w="Narrow")=>{t.fillStyle=A,t.textAlign=b,t.font=p+"px "+w,t.shadowColor="#021420e3",t.shadowBlur=3,t.shadowOffsetY=1,t.fillText(x,_,y),t.shadowBlur=0,t.shadowOffsetY=0},d=(x,_,y,p,A=Yi)=>{t.fillStyle=A,t.fillRect(x,_,y,p)},g=(x,_,y,p,A,b=1)=>{t.beginPath(),t.strokeStyle=A,t.lineWidth=b,t.moveTo(x,_),t.lineTo(y,p),t.stroke()};n.hud=()=>{let x=dt(Math.min(innerHeight/720,innerWidth/1140),.62,1.55),_=e.width/x,y=e.height/x,p=_/2,A=y/2;t.setTransform(x,0,0,x,0,0),t.clearRect(0,0,_,y);let b=n.spectate||n.player,w=n.combat,R=n.time,z=n.zone,I=w.info(b),U=["dive","chute"].includes(b.phase),M=b.phase==="plane",l=z.r-en(b,z),S=n.mode==="realistic";if(c=i.access?"#ffea52":"#ff5261",n.view==="map"){let T=document.querySelector("#map");T&&f(T.getContext("2d"),400,400,800,!0)}if(n.view==="results")return;if(b.haze>.01||n.damageTime>R-.68||b.flash>R){let T=t.createRadialGradient(p,A,y*.18,p,A,y*.84);if(T.addColorStop(0,"#f42c3100"),T.addColorStop(1,"rgba(255,32,47,"+dt(Math.max(b.haze*.85,(n.damageTime-R+.7)*1.2),0,.95)+")"),t.fillStyle=T,t.fillRect(0,0,_,y),b.flash>R||R-n.damageTime<.6){t.save(),t.globalAlpha=.43,t.fillStyle=b.flash>R?"#307ed6":"#f22a82";for(let H=0;H<40;H++)t.beginPath(),t.arc(p+Math.cos(H*47)*_*.46,A+Math.sin(H*31)*y*.47,H%6===1?44:6+H%10,0,aa),t.fill();t.restore()}if(n.damageTime>R-.68){let H=n.damageDir-b.yaw;t.beginPath(),t.arc(p,A,90,-H-1.92,-H-1.22),t.lineWidth=6,t.strokeStyle=c,t.stroke()}}if(n.drone&&(d(p-215,y-151,430,60),h("RECON   /   "+Math.ceil(n.drone.until-R)+"s     \u2022     LMB  MARK     \u2022     C  RETURN",p,y-126,19,an,"center"),h("WASD  MOVE    /    SPACE  ASCEND    /    CTRL  DESCEND",p,y-103,16,It,"center")),n.droneMark){let T=n.droneMark.a;o.set(T.x,T.y+T.eye+.45,T.z).project(n.camera),o.z>0&&o.z<1&&h("\u25C6 "+T.name,p+p*o.x,A-A*o.y,17,c,"center")}if(n.scope){t.beginPath(),t.arc(p,A,y*.435,0,aa),t.rect(0,0,_,y),t.fillStyle="#02101af5",t.fill("evenodd"),g(p-y*.435,A,p+y*.435,A,Yi,2),g(p,A-y*.435,p,A+y*.435,Yi,2);for(let T=1;T<=9;T++)g(p-7,A+T*20,p+7,A+T*20,Yi)}let O=-(n.drone||b).yaw*180/Math.PI,C=["N","NE","E","SE","S","SW","W","NW"];for(let T=Math.floor(O/5)*5-50;T<O+51;T+=5){let H=p+(T-O)*4.5,Z=(T%360+360)%360;T%15===0&&h(Z%45===0?C[Z/45]:Z,H,34,Z%45===0?19:14,It,"center"),d(H,41,1.5,T%15===0?9:4,It)}h("\u25BC",p,18,13,It,"center");let k=(T,H,Z)=>{let de=fu(ms(n.drone||b,T)-(n.drone||b).yaw),pe=p-dt(de*258,-244,244);h((de>.95?"\u25C0 ":de<-.95?"\u25B6 ":"\u25C6 ")+Z+" "+Math.round(en(T,b))+" M",pe,68,16,H,"center")};k(z,si,"FLARE"),n.waypoint&&k(n.waypoint,"#fcff79",""),(!S||M)&&(d(23,23,176,202),f(t,111,111,170),h("M   /   "+(n.spot||"Alder County").toUpperCase(),33,216,15),h("N",111,43,14,It,"center")),l<0?(d(p-139,87,278,32,"#95172de8"),h("IN HAZE    \u2022    "+Math.ceil(-l)+" M TO SAFETY",p,110,19,It,"center")):S||h("SAFE  /  "+Math.floor(l)+" M INSIDE",26,248,16,an);let J=n.actors.filter(T=>T.phase!=="dead").length;d(_-272,23,248,46),d(_-272,23,3,46,si),h(J,_-256,56,28),h("LEFT",_-220,54,14,Pc),h(b.kills,_-173,56,28),h("TAGS",_-145,54,14,Pc),h(["training","endless"].includes(n.mode)?np(R):np(n.duration-R),_-37,55,23,It,"right"),n.feed.filter(T=>R-T.t<6).slice(0,4).forEach((T,H)=>h(T.k+"   \xD7   "+T.v+(T.back?"    \u21BB":""),_-28,96+H*21,16,T.k==="YOU"?an:It,"right"));for(let T of n.actors)T!==b&&T.team===b.team&&Rn(T)&&(o.set(T.x,T.y+2.3,T.z).project(n.camera),o.z>0&&o.z<1&&h("\u25C6 "+T.name,p+o.x*p,A-o.y*A,16,an,"center"));if(n.waypoint){let T=n.waypoint;o.set(T.x,T.y+1,T.z).project(n.camera),o.z>0&&o.z<1&&h("\u25C6 "+Math.round(en(b,T))+" m",p+o.x*p,A-o.y*A,19,"#fbff6a","center")}if(M||U){if(U){let H=b.y-n.world.surface(b.x,b.z),Z=y*.29;d(_-94,A-Z/2-52,66,Z+104),d(_-64,A-Z/2,4,Z,"#71818a");let de=Z*dt(H/350,0,1);d(_-64,A+Z/2-de,4,de,an),d(_-74,A+Z/2-de,24,3,It),h(Math.round(H)+" M",_-61,A-Z/2-24,21,It,"center"),h(Math.round(-b.vy)+" M/S",_-61,A+Z/2+35,17,an,"center")}let T=M?"SPACE    /    JUMP":b.phase==="dive"?"SPACE    /    OPEN CHUTE":"PARACHUTE OPEN";d(p-157,y-144,314,45,M?si:Yi),h(T,p,y-113,25,M?"#071e2b":It,"center"),h(M?n.aboard+" ABOARD     \u2022     M  PICK A LANDING SITE":b.phase==="dive"?"WASD  STEER    /    AUTOMATIC DEPLOYMENT":"WASD  GLIDE    /    X  CUT    /    LMB  FIRE",p,y-73,16,It,"center")}if(b.phase==="chute"&&b.pitch<-.18&&!S){let T=b.x,H=b.z;for(let Z=0;Z<3;Z++){let de=dt((b.y-n.world.surface(T,H))/Math.max(4,-b.vy),0,22);T=dt(b.x+b.vx*de,-696,696),H=dt(b.z+b.vz*de,-696,696)}if(o.set(T,n.world.surface(T,H)+.25,H).project(n.camera),o.z>0&&o.z<1&&Math.abs(o.y)<.48&&Math.abs(o.x)<.6){let Z=p+p*o.x,de=A-A*o.y;t.strokeStyle=an,t.lineWidth=2,t.beginPath(),t.ellipse(Z,de,18,9,0,0,aa),t.stroke(),h("LAND",Z,de+25,13,an,"center")}}if(!M&&!n.spectate){let H=y-89;d(25,H,252,65),d(25,H-29,252,26,Yi),d(25,H-29,4,26,b.life?an:si),h(["training","endless"].includes(n.mode)?"\u21BB  UNLIMITED DROPS":b.life?"\u21BB  REDEPLOYMENT AVAILABLE  /  "+b.life:"\u21BB  EARN 1 ELIMINATION TO REDEPLOY",37,H-10,15,b.life?an:It),h("HP",36,H+26,14,Pc),h(Math.ceil(b.hp),36,H+51,24),d(80,H+15,181,10,"#415565"),d(80,H+15,1.81*b.armor,10,ay),d(169,H+15,3,11,Yi),d(80,H+33,181,15,"#49525a"),d(80,H+33,1.81*b.hp,15,b.hp<30?c:It),h("$"+b.cash.toLocaleString(),28,H-44,23,an),h(n.xp+" XP   \xD7"+n.combo.toFixed(1),275,H-44,17,It,"right"),d(25,H+60,252*((n.stats.xp+n.xp)%1e3)/1e3,4,si),I&&!b.ride?(d(_-279,H-13,254,78),d(_-279,H-13,4,78,Su[I.tier]),h(I.name.toUpperCase(),_-261,H+15,22,Su[I.tier]),h(I.mode+"   /   T"+(I.tier+1),_-261,H+40,15,Pc),h(I.ammo,_-88,H+36,42,I.ammo<6?si:It,"right","Anton"),h("/ "+I.reserve,_-80,H+34,18),h("G  "+b.grenades+"    \u2022    4  "+b.plates+"    \u2022    H  "+b.meds+"    \u2022    Q  "+(b.pingReady>R?Math.ceil(b.pingReady-R)+"s":"SCAN"),_-26,H-26,17,It,"right"),b.uav>R&&h((b.advanced>R?"ADVANCED UAV":"RECON")+"   /   "+Math.ceil(b.uav-R)+"s",_-26,H-76,16,an,"right"),b.support&&h("5    /    "+b.support.toUpperCase(),_-26,H-54,19,an,"right"),I.reload&&d(p-60,A+56,120*I.reload,4,an),!I.ammo&&!I.reload&&h("R   /   RELOAD",p,A+55,18,si,"center")):b.ride&&h(b.ride.name+"   /   "+Math.round(Math.abs(b.ride.speed)*3.6)+" KM/H    \u2022    C  CAMERA",_-26,y-38,23,It,"right")}if(Rn(b)&&!b.ride&&b.phase!=="dive"&&!S){let T=6+b.kick*11;if(b.aim<.8)for(let H=0;H<4;H++){let Z=Math.cos(H*1.571),de=Math.sin(H*1.571);g(p+Z*T,A+de*T,p+Z*(T+7),A+de*(T+7),It,2)}d(p-1.5,A-1.5,3,3,n.scope?c:It)}if(n.hitTime>R-.18){for(let T of[-1,1])for(let H of[-1,1])g(p+T*6,A+H*6,p+T*14,A+H*14,n.fragTime>R-.18?c:an,3);h(n.damageLabel,p+22,A+4,16,an)}if(b.phase==="ground"&&!n.spectate){let T=n.context()?.[0];if(T){let H=/^[EF] ·/.test(T)?T:"E \xB7 "+T;d(p-128,A+75,256,35),h(H.toUpperCase(),p,A+99,19,It,"center")}}if(r.filter(T=>R-T.t<1.7).forEach((T,H)=>{let Z=dt((R-T.t)/1.1,0,1);h("+"+T.n+"   "+T.label.toUpperCase(),p+64,A-26-H*22-Z*10,17,"#ffdf76"),Z<1&&d(p+45-(p-140)*Z*Z,A-25+(A-5)*Z*Z-77*Math.sin(Z*3.14),6,6,"#ffe87a")}),s.filter(T=>R-T.t<2.6).forEach((T,H)=>h(T.msg,27,y-165-H*22,17,H?It:an)),n.fragTime>R-1.8&&h("ELIMINATED    /    "+n.fragName.toUpperCase(),p,y*.76,23,It,"center"),b.phase==="waiting"&&(d(0,0,_,y,"#02121a80"),h("REDEPLOYING   "+Math.max(0,b.returnAt-R).toFixed(1),p,A,48,an,"center","Anton")),n.spectate&&h("SPECTATING   /   "+b.name+"      \u2022      SPACE  NEXT     R  RESTART",p,y-45,21,It,"center"),R>n.duration-10&&!["endless","training"].includes(n.mode)&&h("OVERTIME   /   MOST TAGS WINS IN "+Math.ceil(n.duration+40-R)+"s",p,y-34,18,si,"center"),i.monitor){let T=n.perf;d(24,260,227,125),[T.fps+" FPS   "+Math.round(1e3/Math.max(1,T.fps))+" ms   /   "+Math.round(n.scale*100)+"%",T.calls+" CALLS    "+Math.round(T.tris/1e3)+"K TRIANGLES",Math.max(0,J-1)+" AI    "+w.bullets.length+" SHOTS    "+w.items.length+" ITEMS",n.world.regions+" BATCHES    "+(w.props.length+w.barrels.filter(H=>!H.dead).length+w.fires.length)+" PROPS",Math.round((performance.memory?.usedJSHeapSize||0)/1048576)+" MB JS   \u2022   "+(T.fps<28?"TRY PERFORMANCE":"STABLE")].forEach((H,Z)=>h(H,35,282+Z*22,16))}}}var cy=Math.PI*2,ar=(n,e,t)=>Math.max(e,Math.min(t,n));function sp(n){let e,t,i,s,r,o,a,c,u,f,h=0,d=0,g=0,x=0,_=0,y=!1,p=new Map,A={};function b(M,l,S,O=!1){let C=Math.ceil(l*e.sampleRate),k=e.createBuffer(1,C,e.sampleRate),J=k.getChannelData(0),T=e.sampleRate;function H(ve,Ie,Re,se,ue,we=ue,be=.001,Xe=5){let ze=0,Ae=0,Le=0,Ge=Math.floor(Ie*T),rt=Math.min(Math.ceil(Re*T),C-Ge),$=1/T;for(let it=0;it<rt;it++){let $e=it*$,st=$e/Re,ke=we+(ue-we)*Math.pow(1-st,3),Et=O?1:Math.min(1,$e/be)*Math.exp(-st*Xe)*Math.min(1,(Re-$e)*270);ze+=cy*$*ke;let qe=0;if(ve==="tone")qe=Math.sin(ze);else if(ve==="motor")qe=.63*Math.sin(ze)+.22*Math.sin(ze*3)+.12*Math.sin(ze*1.503);else{let X=Math.random()*2-1;Ae+=(X-Ae)*ar(ke/T*4.1,.001,.89),Le+=(Ae-Le)*ar(ke/T*.72,.001,.66),qe=ve==="high"?X-Ae:ve==="noise"?Ae:Ae-Le}J[Ge+it]+=qe*Et*se}}let Z=(...ve)=>H("tone",...ve),de=(...ve)=>H("band",...ve);S({tone:Z,noise:de,layer:H,click:(ve,Ie=1,Re=3300)=>{de(ve,.04,Ie,Re,1200),Z(ve,.022,.26*Ie,Re*.29,Re*.19)}}),p.set(M,k)}function w(){for(let M=0;M<6;M++){let l=[344,268,231,202,167,435][M],S=[.94,1,1.23,1.12,1.27,.87][M];b("fire"+M,.35,({tone:O,noise:C,click:k})=>{k(0,.56,3900),O(.002,.073,.57*S,l*1.4,l*.34,.001,4.6),C(.001,.106,1.48*S,8200,1330,.001,6),C(.011,.19,.92*S,890,129,.003,4.5),O(.019,.135,.25*S,l*.47,l*.26),k(.041,.24,2520),M===4&&(C(.016,.18,1.1,3800,510),C(.126,.18,.7,1330,480,.03,2))})}b("hit",.18,({noise:M,tone:l})=>{M(0,.092,1.11,4600,460),l(.003,.075,.42,674,130),l(.024,.081,.19,1040,182),M(.022,.15,.61,1910,790)}),b("armor",.28,({noise:M,tone:l,click:S})=>{S(0,1.2,8e3),M(.004,.12,.82,5200,970),l(.001,.16,.28,1570,820),l(.02,.2,.11,3690,3520)}),b("break",.57,({noise:M,tone:l,click:S})=>{M(0,.23,1.5,7400,890),S(.004,1.2);for(let O=0;O<15;O++){let C=Math.random()*.23,k=1100+Math.random()*4600;l(C,.27,.13,k,k*.94),S(C,.25,7200)}}),b("reload",1.2,({tone:M,noise:l,click:S})=>{S(0,.82),S(.06,.6),l(.082,.3,.52,1100,2200,.1,2),M(.19,.1,.33,570,220),S(.48,.52),S(.54,.43),l(.66,.21,.42,8600,3700,.03,2),S(.81,1.12,1900),S(1.01,.6,2900),M(1.02,.14,.18,330,145)}),b("empty",.12,({click:M})=>M(0,.65,1700)),b("grenade",.42,({click:M,noise:l})=>{M(0),l(.04,.33,.62,3300,760,.085,2.4)}),b("pickup",.18,({click:M,tone:l})=>{M(0,.42),l(0,.09,.23,1050,1240),l(.05,.122,.21,1630,1740)}),b("heal",.49,({click:M,noise:l,tone:S})=>{M(0,.62),l(.05,.37,.46,4300,880,.04,1.9),S(.32,.17,.22,590,886)}),b("crate",.68,({noise:M,click:l,tone:S})=>{l(0,1.13,1990),l(.064,.95),M(.095,.4,.8,2100,420,.076,3),S(.19,.22,.38,153,85),l(.34,.84,1100);for(let O=0;O<3;O++)S(.31+O*.048,.25,.12,620*1.25**O)}),b("ready",1.28,({tone:M,noise:l})=>{for(let[S,O]of[330,494,659,989].entries())M(S*.083,.76,.24,O,O,.01,3),M(S*.083,.64,.067,O*2.003,O*2,.012,4);l(.19,.63,.46,860,4800,.05,4)}),b("out",.96,({tone:M,noise:l})=>{M(0,.89,.44,331,73,.006,3),l(0,.78,.82,740,370)}),b("uav",.83,({tone:M})=>{M(0,.72,.22,1090,1050,.008),M(.096,.59,.1,1620,1600)}),b("warning",.71,({tone:M})=>{for(let l of[0,.245])M(l,.19,.25,525,720,.014,1.8)}),b("foot",.24,({noise:M,tone:l})=>{M(0,.111,.86,2540,910),l(.008,.134,.44,151,60),M(.079,.14,.39,3700,1100)}),b("grass",.31,({noise:M,tone:l})=>{M(0,.22,.88,5900,1500,.013,3.5),l(.012,.152,.3,122,54),M(.083,.19,.43,4e3,2100)}),b("metal",.32,({noise:M,tone:l,click:S})=>{M(0,.17,.89,2610,1040),l(.004,.15,.42,153,61),l(.012,.27,.1,682,616),S(.008,.49)}),b("swim",.51,({noise:M,tone:l})=>{M(.012,.42,.92,2900,650,.076,3.5);for(let S=0;S<8;S++)l(Math.random()*.19,.11,.086,270+Math.random()*300,890+Math.random()*780)}),b("land",.4,({noise:M,tone:l})=>{l(0,.21,.61,142,51),M(0,.24,1.18,3380,550),M(.03,.32,.97,940,162)}),b("jump",.78,({noise:M,tone:l,click:S})=>{M(0,.52,1.2,1160,550,.046,3),M(.08,.6,.46,5600,640,.09,3),l(.046,.21,.39,170,46),S(.18,.49),S(.23,.38)}),b("boom",1.49,({noise:M,tone:l})=>{l(0,.61,.65,163,37,.008),M(0,.27,1.72,7200,420),M(.01,1.34,2.42,840,90,.014,4),l(.038,.8,.31,68,45),M(.19,1.24,1.4,460,122,.034,3)}),b("plane",3.8,({noise:M,layer:l})=>{l("motor",0,3.74,.39,237,81,1.45,1.55),M(0,3.72,1.32,1280,260,1.35,1.25),M(.7,2.84,1.33,4e3,420,.86,1.42)}),b("air",2.2,({noise:M})=>M(0,2.2,1.63,2200),!0),b("rain",2.1,({noise:M})=>M(0,2.1,.82,8600),!0),b("engine",1,({layer:M})=>{M("motor",0,1,.47,72),M("motor",0,1,.15,146)},!0),b("fireLoop",1.9,({noise:M})=>{M(0,1.9,1.65,560),M(0,1.9,.28,5200)},!0)}function R(M,l=9e3){let S=e.createBufferSource(),O=e.createBiquadFilter(),C=e.createGain();return S.buffer=p.get(M),S.loop=!0,C.gain.value=0,O.type="lowpass",O.frequency.value=l,S.connect(O).connect(C).connect(i),S.start(),{node:S,filter:O,gain:C.gain}}function z(){if(e){e.state==="suspended"&&e.resume().catch(()=>{});return}try{let M=window.AudioContext||window.webkitAudioContext;if(!M)return;e=new M({latencyHint:"interactive"}),t=e.createGain(),t.gain.value=ar(n.options.volume??.65,0,1);let l=e.createDynamicsCompressor();l.threshold.value=-9,l.ratio.value=8,l.knee.value=10,l.attack.value=.002,l.release.value=.18,i=e.createGain(),i.gain.value=.76,i.connect(t).connect(l).connect(e.destination),s=e.createGain(),s.gain.value=.08;let S=e.createDelay(.3),O=e.createGain(),C=e.createBiquadFilter();S.delayTime.value=.071,C.frequency.value=2870,O.gain.value=.31,s.connect(S).connect(C).connect(i),C.connect(O).connect(S),w(),r=R("air",800),a=R("rain"),o=R("engine",740),c=R("air",440),u=R("air",186),f=R("fireLoop",3200),e.resume().catch(()=>{})}catch{e?.close().catch(()=>{}),e=null}}function I(M,l){let S=n.spectate||n.player;if(!e||!S||e.state!=="running"||(n.options.volume??.65)<=0)return;let O=!l||l===S,C=e.currentTime;if(h>=(O?49:31))return;M==="fire"&&(M+=""+((l?.phase==="chute"?20:l?.guns?.[l.slot]?.weapon??0)>>2)),M==="foot"&&l&&n.world?.pois?.every(it=>Math.hypot(it.x-l.x,it.z-l.z)>it.rad)&&(M="grass");let k=p.get(M);if(!k)return;let J=M+(O?"L":"R"),T=M==="boom"?.053:M==="break"?.045:M==="pickup"?.048:O?.012:.022;if(C-(A[J]??-2)<T)return;let H=O?0:l.x-S.x,Z=O?0:l.y-S.y,de=O?0:l.z-S.z,pe=Math.hypot(H,Z,de),ve=M==="plane"||M==="boom"||M==="warning",Ie=M.startsWith("fire");if(!Number.isFinite(pe)||pe>(ve?365:Ie?210:85))return;let Re=Math.sin(S.yaw),se=Math.cos(S.yaw),ue=pe<.25?0:ar((H*se-de*Re)/pe,-1,1),we=H*Re+de*se>0,be=pe>3&&pe<118&&n.combat&&!n.combat.visible({x:S.x,y:S.y+S.eye,z:S.z},{x:l.x,y:l.y+(l.eye||.61),z:l.z}),ze=1/(1+pe/(ve?65:Ie?17:8))*(be?.58:1)*(we?.86:1),Ae=e.createBufferSource(),Le=e.createGain(),Ge=e.createStereoPanner();Ae.buffer=k;let rt=M==="pickup"?1+(n.combo||1)*.043:M==="reload"?1.22/Math.max(.77,l?.reloadLength||1.25):1;Ae.playbackRate.value=rt*(.953+Math.random()*.09),Ge.pan.value=ue*.95,Le.gain.value=ze*(M==="foot"||M==="grass"||M==="metal"?.54:M==="boom"?.8:1);let $=Ae;if(be||we||pe>13||Math.abs(Z)>4){let it=e.createBiquadFilter();it.frequency.value=be?720:ar((we?5600:12e3)-pe*67+Z*100,1450,14e3),Ae.connect(it),$=it}$.connect(Le).connect(Ge),Ge.connect(i),Ge.connect(s),Ae.onended=()=>{h--,Ge.disconnect()},h++,A[J]=C,Ae.start(C+(O||M==="warning"?0:Math.min(.41,pe/340)))}function U(M){if(!e)return;let l=n.spectate||n.player,S=e.currentTime;if(M&&x>0&&S-x<.044)return;x=S;let O=M&&l?ar(n.options.volume??.68,0,1):0;if(t.gain.value!==O&&t.gain.setTargetAtTime(O,S,.036),!M||!l||!O)return;S>_&&(y=l.phase==="ground"&&n.world.surface(l.x,l.z)>l.y+2,_=S+.22);let C=(Ie,Re,se=.14)=>Ie.setTargetAtTime(Re,S,se),k=l.phase==="plane",J=l.phase==="dive",T=l.phase==="chute",H=l.haze||0,Z=Math.min(1,Math.hypot(l.vx||0,l.vy||0,l.vz||0)/50),de=Math.min(1,Math.abs(l.ride?.speed||0)/32),pe=n.zone?ar((Math.hypot(n.zone.x-l.x,n.zone.z-l.z)-n.zone.r+30)/30,0,1):0;C(s.gain,y?.31:k?.2:.06),C(r.gain,(k?.23:J?.36+Z*.41:T?.24:y?.014:.046+Z*.29)*(1+.13*Math.sin(S*3.1))),C(r.filter.frequency,335+Z*2640+(T?571:0)),C(a.gain,n.weather==="rain"?y?.036:.17:0),C(o.gain,k?.31:l.ride?.13+.16*de:0),C(o.node.playbackRate,k?1.1+.012*Math.sin(S*13):.67+de*1.86,.054),C(u.gain,pe*.63+.08+(k?.49:0)),C(c.gain,H*(.28+.25*Math.sin(S*5.1)));let ve=0;if(n.combat)for(let Ie of n.combat.fires)ve=Math.max(ve,1-Math.hypot(l.x-Ie.x,l.y-Ie.y,l.z-Ie.z)/14);C(f.gain,ve*(.41+.08*Math.sin(S*24)),.054),ve>.3&&S-d>.44+Math.random()*.22&&(I("empty",l),d=S),(l.uav>n.time||l.scan>n.time)&&l.jam<=n.time&&S-g>(l.advanced>n.time?1.47:2.7)&&(I("uav",l),g=S)}n.sound=I,n.unlockAudio=z,n.ambience=U}var Ci=n=>document.querySelector(n),eo=Ci("#screen"),Eu=Ci("#home"),hy=Ci("#world"),la=Ci("#status"),to=new URLSearchParams(location.search).get("qa")==="1",Au={forward:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",fire:"Mouse0",ads:"Mouse2",sprint:"ShiftLeft",jump:"Space",crouch:"ControlLeft",prone:"KeyZ",reload:"KeyR",use:"KeyE",swap:"KeyF",grenade:"KeyG",tactical:"KeyQ",cut:"KeyX",melee:"KeyV",mode:"KeyB",one:"Digit1",two:"Digit2",three:"Digit3",plate:"Digit4",support:"Digit5",heal:"KeyH",map:"KeyM",inventory:"Tab",ping:"Mouse1",camera:"KeyC",leanL:"KeyJ",leanR:"KeyL",look:"KeyT"},uy="Forward|Back|Left|Right|Fire|Aim|Sprint|Jump / chute|Crouch / slide|Prone|Reload|Interact|Swap equipment|Paint grenade|Pulse scan|Cut chute|Melee tag|Fire mode|Primary|Secondary|Sidearm|Armor plate|Activate support|Heal|Tactical map|Inventory|Ping|Vehicle camera|Lean left|Lean right|Free look".split("|"),fy=["Performance","Balanced","High","Ultra"],zc={solo:"Solo Royale",duos:"Duos",squads:"Squads",resurgence:"Resurgence",chaos:"Extreme chaos",realistic:"Realistic paintball",endless:"Endless combat",training:"Training grounds"},dy={clear:"Late afternoon",morning:"Morning",noon:"High noon",gold:"Golden hour",sunset:"Sunset",overcast:"Overcast",drizzle:"Light rain",rain:"Heavy rain",fog:"Foggy morning",night:"Night"},gt={mode:"solo",count:36,difficulty:2,minutes:15,weather:"clear",reflections:!0,volume:.55,quality:1,res:1,dynamic:!0,monitor:!1,shadows:!0,aa:!1,fov:75,shake:.64,sens:1,adsSens:.66,magnet:3,auto:!1,toggle:!1,access:!1,paint:2744557,particles:1,debris:1,persistence:120,viewRange:1,trees:1,mist:1,bodyLife:5,bindings:{...Au}},ut={xp:0,kills:0,wins:0,games:0,assists:0,hits:0,shots:0,longest:0,combo:1,returns:0,cash:0,history:[],weapons:{},badges:{}},he={options:gt,stats:ut,keys:{},running:!1,ready:!1,view:"",time:0},fa=he.keys;to&&(window.dz=he);ip(he);sp(he);var Dc,vs=!1,Zi=null,ca=0,ha=0,ap=0;function lr(){if(Dc)try{let n=Dc.transaction("profile","readwrite");n.objectStore("profile").put({stats:ut,options:gt},"current"),n.oncomplete=()=>Ci("#saveState").textContent="SAVED ON DEVICE",n.onabort=Uc}catch{Uc()}}function Uc(){Ci("#saveState").textContent="SESSION ONLY  /  STORAGE UNAVAILABLE"}function Nc(){Ci("#rank").textContent="LV "+String(1+Math.floor(ut.xp/1e3)).padStart(2,"0")+"   /   "+ut.xp%1e3+" XP"}function py(){try{let n=indexedDB.open("dropzone-alder-v1",1);n.onupgradeneeded=()=>n.result.createObjectStore("profile"),n.onerror=Uc,n.onsuccess=()=>{Dc=n.result;let e=Dc.transaction("profile").objectStore("profile").get("current");e.onsuccess=()=>{e.result&&!vs&&!he.running&&(Object.assign(ut,e.result.stats),Object.assign(gt,e.result.options),Nc(),wu()),Ci("#saveState").textContent="ON-DEVICE PROFILE"}}}catch{Uc()}Nc(),wu()}var Qr=(n,e,t)=>"<label><span>"+e+'</span><select aria-label="'+e+'" data-opt="'+n+'">'+Object.entries(t).map(([i,s])=>'<option value="'+i+'" '+(String(gt[n])===i?"selected":"")+">"+s+"</option>").join("")+"</select></label>",rp=(n,e="")=>Object.fromEntries(n.map(t=>[t,t+e]));function wu(){Ci("#config").innerHTML=Qr("mode","Match type",zc)+Qr("count","Competitors",rp([12,24,36,48,64,100]," players"))+Qr("difficulty","AI skill",["Rookie","Casual","Normal","Veteran","Elite"])+Qr("minutes","Zone time",rp([5,10,15,20,30]," min"))+Qr("weather","Conditions",dy)}var Xn=(n,e,t,i,s)=>"<label><span>"+e+'</span><input type="range" data-opt="'+n+'" min="'+t+'" max="'+i+'" step="'+s+'" value="'+gt[n]+'"><output>'+gt[n]+"</output></label>",ys=(n,e)=>"<label><span>"+e+'</span><input type="checkbox" data-opt="'+n+'" '+(gt[n]?"checked":"")+"></label>";document.addEventListener("input",n=>{let e=n.target,t=e.dataset.opt;t&&(gt[t]=e.type==="checkbox"?e.checked:typeof gt[t]=="number"?+e.value:e.value,e.type==="range"&&(e.nextElementSibling.textContent=e.value),t==="quality"&&(gt.res=[.77,1,1.1,1.25][gt.quality],gt.shadows=gt.quality>=2,gt.aa=gt.quality>=2,gt.particles=gt.debris=gt.mist=gt.quality===0?.5:1,gt.viewRange=gt.quality===0?.85:1,gt.trees=gt.quality===0?.7:1,he.overlay("settings")),he.magnet=gt.magnet,he.resize?.(),lr())});var gi=(n,e,t=!1)=>'<button data-act="'+n+'" class="'+(t?"primary":"")+'">'+e+"</button>",op=n=>'<div class="stats">'+Object.entries(n).map(([e,t])=>"<div><small>"+e+"</small><strong>"+t+"</strong></div>").join("")+"</div>",my=n=>n.replace("Key","").replace("Digit","").replace("Mouse0","LMB").replace("Mouse1","MMB").replace("Mouse2","RMB").replace("Left",""),gy=[2744557,16738603,11726395,15681218,16761642,8737535];function xy(n){let e=he.player,t=he.combat;switch(n){case"settings":return'<h3>Display & performance</h3><div class="grid">'+Qr("quality","Graphics",fy)+Xn("res","Resolution",.55,1.4,.05)+ys("dynamic","Dynamic resolution")+ys("monitor","Performance monitor")+ys("shadows","Shadows on high / ultra")+ys("aa","MSAA on next launch")+ys("reflections","Sky reflections on high / ultra")+Xn("bodyLife","Bodies \u2022 seconds",1,12,1)+Xn("viewRange","View range",.65,1.3,.05)+Xn("trees","Distant trees",.35,1.2,.05)+Xn("particles","Paint bursts",.2,1.2,.1)+Xn("debris","Debris",.25,1,.05)+Xn("persistence","Paint \u2022 seconds",10,240,10)+Xn("mist","Haze detail",.3,1,.1)+Xn("shake","Camera motion",0,1,.05)+Xn("fov","Field of view",60,100,1)+ys("access","Yellow enemy pings")+'</div><h3>Handling & audio</h3><div class="grid">'+Xn("sens","Mouse sensitivity",.15,3,.05)+Xn("adsSens","Aim sensitivity",.1,1.5,.05)+Xn("volume","Volume",0,1,.05)+Xn("magnet","Pickup radius \u2022 m",2,4,.1)+ys("auto","Automatic sprint")+ys("toggle","Toggle sprint")+'</div><div class="actions">'+gi("controls","Remap controls")+"</div>";case"controls":return'<p>Jump from the ramp or pick Quick Drop. Steer with WASD. The canopy opens automatically above the first surface below you. Hold T to look around under canopy. Cut with X above 16 m. Double-tap sprint for a burst of speed.</p><p>Tag an opponent out to earn one return for this life. Extra eliminations give XP. Your gear drops where you fell. Every return starts with an SMG. In Endless and Training, returns are unlimited. Training rivals hold fire.</p><p>Open cases to attract supplies. Green $ stations sell upgrades and support. Set a waypoint on the map to aim a strike, or use your crosshair. Recon drones use WASD, Space to climb and Ctrl to descend. Click to mark an enemy. Press C to return to the player. Pulse scan reveals nearby opponents and puts out nearby fires. Follow the orange flare to avoid the red haze. After 40 seconds of overtime, eliminations and then remaining health and armor decide the winner.</p><h3>Choose a binding to change it</h3><div class="grid">'+Object.keys(Au).map((i,s)=>"<label><span>"+uy[s]+'</span><button data-bind="'+i+'">'+my(gt.bindings[i])+"</button></label>").join("")+'</div><div class="actions">'+gi("defaults","Reset bindings")+"</div>";case"career":return op({Level:1+Math.floor(ut.xp/1e3),Wins:ut.wins,Tags:ut.kills,Assists:ut.assists,Accuracy:Math.min(100,Math.round(100*ut.hits/Math.max(1,ut.shots)))+"%","Longest tag":Math.round(ut.longest)+" m","Best combo":"\xD7"+ut.combo,"Most returns":ut.returns})+'<h3>Paint & marker finish</h3><div class="actions">'+gy.map((i,s)=>'<button title="Level '+(1+Math.max(0,s-1))+'" data-color="'+i+'" class="swatch '+(gt.paint===i?"chosen":"")+'" style="--color:#'+i.toString(16)+'" '+(ut.xp<(s-1)*1e3?"disabled":"")+"></button>").join("")+"</div><p>Two colors at level one. Unlock a new finish every 1,000 XP through level five.</p><h3>Badges</h3>"+["First tag","Five returns","Clean win","Airborne","Outrun the haze","Champion"].map(i=>'<span class="row">'+i+"<small>"+(ut.badges[i]?"Earned":"Locked")+"</small></span>").join("")+"<h3>Career cash  /  $"+ut.cash.toLocaleString()+"</h3><h3>Marker proficiency</h3>"+(Object.entries(ut.weapons).sort((i,s)=>s[1]-i[1]).map(([i,s])=>'<div class="row">'+i+"<span>"+s+" tags</span></div>").join("")||"Earn your first elimination.")+"<h3>Match history</h3>"+(ut.history.map(i=>'<div class="row">'+i+"</div>").join("")||"Your results will appear here.");case"pause":return'<p>The match is paused. Click Resume to capture your mouse.</p><div class="actions">'+gi("resume","Resume",!0)+gi("settings","Settings")+gi("controls","Field guide")+gi("restart","Restart")+gi("home","Lobby")+"</div>";case"map":return'<canvas id="map" width="800" height="800"></canvas><small>Click to ping   \u2022   Right-click to clear   \u2022   Scroll to zoom   \u2022   $ Station   \u2022   V Vehicle   \u2022   Orange flare</small>';case"inventory":return e.guns.map((i,s)=>'<div class="row"> '+(s+1)+"   "+(i?t.info(e,s).name+"  /  T"+(i.tier+1)+"    "+i.ammo+" + "+i.reserve:"Free slot")+"</div>").join("")+"<p>Armor plates \xD7 "+e.plates+"   /   Healing kits \xD7 "+e.meds+"   /   Paint grenades \xD7 "+e.grenades+"</p><p>Mask "+Math.ceil(e.mask)+" s   /   "+(e.support||"No active support")+"</p>";case"shop":return'<div class="row"><strong class="mint">$'+e.cash.toLocaleString()+'</strong><small>Live combat   /   5 to use support</small></div><div class="goods">'+t.shop.map((i,s)=>'<button data-buy="'+s+'" class="'+(e.cash<i.price?"low":"")+'">'+i.name+" <span>$"+i.price+"</span></button>").join("")+"</div>";case"results":return"<p>"+zc[he.mode]+"   /   Alder County    \u2022    "+(he.ended?he.reason:"No redeployment earned this life")+"</p>"+op({Placement:"#"+he.place,Eliminations:e.kills,Returns:e.redeploys,"XP earned":"+"+he.xp})+'<div class="actions">'+gi("restart","R   /   Play again",!0)+(he.ended?"":gi("spectate","Spectate"))+gi("home","Lobby")+"</div>"}}var yy={settings:"Settings",career:"Career",map:"Tactical map",pause:"Paused",controls:"Field guide",inventory:"Equipment",shop:"Buy station"};he.clearKeys=()=>{for(let n in fa)delete fa[n];he.triggerPress=he.single=!1};function ua(){document.pointerLockElement&&document.exitPointerLock()}function Cu(){if(!(to||document.pointerLockElement||!he.running)){ap=performance.now();try{hy.requestPointerLock()?.catch(()=>{})}catch{}}}he.overlay=n=>{Zi=null,he.view=n,he.clearKeys(),eo.dataset.view=n,eo.hidden=!1;let e=n==="results"?he.win?"VICTORY":"ELIMINATED":yy[n];if(eo.innerHTML='<div class="panel"><div class="head"><h2>'+e+"</h2>"+(n==="results"?"":gi("close",n==="pause"?"Resume":"Close  \xD7"))+"</div>"+xy(n)+"</div>",["map","inventory"].includes(n)||ua(),n==="map"){ua();let t=Ci("#map");t.onclick=i=>{let s=t.getBoundingClientRect();he.clickMap((i.clientX-s.left)/s.width,(i.clientY-s.top)/s.height)},t.oncontextmenu=()=>he.waypoint=null,t.onwheel=i=>{i.preventDefault(),he.zoom=dt(he.zoom*(i.deltaY<0?1.25:.8),1,4)}}n==="inventory"&&ua()};he.showPlay=()=>{he.view="",he.frameTime=0,eo.hidden=!0,Eu.hidden=!0,Zi=null,ca=performance.now(),ha=0,he.clearKeys(),Cu()};he.closeOverlay=()=>{["shop","inventory","map"].includes(he.view)&&he.showPlay()};he.record=()=>{let n=he.player;ut.cash+=he.gotCash,ut.xp+=he.xp,ut.kills+=n.kills,ut.games++,ut.wins+=+he.win,ut.assists+=he.assistCount,ut.hits+=he.hits,ut.shots+=he.shots,ut.longest=Math.max(ut.longest,he.longest),ut.combo=Math.max(ut.combo,he.highCombo),ut.returns=Math.max(ut.returns,n.redeploys),ut.history.unshift("#"+he.place+"   \u2022   "+zc[he.mode]+"    /    "+n.kills+" tags    /    +"+he.xp+" XP"),ut.history.length=Math.min(ut.history.length,15);for(let[e,t]of Object.entries({"First tag":n.kills>0,"Five returns":n.redeploys>=5,"Clean win":he.win&&!he.spent,Airborne:he.airKills>0,"Outrun the haze":he.escaped,Champion:he.win}))t&&(ut.badges[e]=!0);lr(),Nc()};he.teamWin=()=>{ut.wins++,ut.xp+=1500,ut.badges.Champion=!0,he.spent||(ut.badges["Clean win"]=!0),ut.history[0]="#1   \u2022   "+zc[he.mode]+"    /    "+he.player.kills+" tags    /    +"+he.xp+" XP",lr(),Nc()};he.results=()=>he.overlay("results");function lp(){let n=he.actors.filter(t=>t!==he.player&&Rn(t)),e=n.indexOf(he.spectate);he.spectate=n[e+1]||n[0]||he.actors.find(t=>t.id&&t.phase!=="dead"),he.showPlay()}async function Fc(n){if(!vs){vs=!0;try{he.ready||(he.running=!0,Cu(),la.hidden=!1,la.textContent="PREPARING ALDER COUNTY\u2026",await new Promise(e=>setTimeout(e,20)),tp(he)),he.running=!0,he.showPlay(),to||he.unlockAudio(),he.start(n),he.step(1/60),he.render(1/60),he.ready=!0,la.hidden=!0,ca=performance.now(),ha=0,lr()}catch(e){he.running=!1,ua(),Eu.hidden=!1,la.hidden=!1,la.textContent="Could not start \u2022 "+e.message,console.error(e)}finally{vs=!1}}}function Tu(){if(Zi=null,!he.running){he.view="",eo.hidden=!0;return}if(["settings","controls"].includes(he.view)){he.overlay("pause");return}he.view!=="results"&&he.showPlay()}function vy(){he.running&&["training","endless"].includes(he.mode)&&!he.post&&(he.place=1,he.win=!1,he.record()),he.running=!1,he.view="",eo.hidden=!0,Eu.hidden=!1,ua(),he.clearKeys(),wu(),he.ambience(!1)}document.onclick=n=>{let e=n.target.closest("button");if(!e)return;let{act:t,tab:i,bind:s,buy:r,color:o}=e.dataset;if(e.id==="deploy"||e.id==="quick")return Fc(e.id==="quick");if(s){Zi=s,e.textContent="Press key";return}if(i&&i!=="play")return he.overlay(i);if(r!=null){he.combat.buy(he.player,+r)&&he.spent++,he.overlay("shop");return}if(o)return gt.paint=+o,lr(),he.overlay("career");t&&(t==="resume"||t==="close"?Tu():t==="home"?vy():t==="restart"?Fc(he.quick):t==="spectate"?lp():t==="defaults"?(gt.bindings={...Au},lr(),he.overlay("controls")):he.overlay(t))};function cp(n){if(n!=="Escape"){let e=Object.keys(gt.bindings).find(t=>gt.bindings[t]===n);e&&(gt.bindings[e]=gt.bindings[Zi]),gt.bindings[Zi]=n,lr()}Zi=null,he.overlay("controls")}function Oc(n,e){let t=Object.keys(gt.bindings).find(i=>gt.bindings[i]===n);if(!e){t&&(fa[t]=!1);return}if(he.view==="results"){["KeyR","Space"].includes(n)&&Fc(he.quick);return}if(n==="Escape"){he.view?Tu():he.running&&he.overlay("pause");return}if(he.running){if(he.view){(t===he.view||t==="use"&&he.view==="shop")&&Tu();return}if(he.spectate){n==="Space"&&lp(),n==="KeyR"&&Fc(he.quick);return}if(t==="map"||t==="inventory"){he.overlay(t);return}t&&(fa[t]=!0,t==="fire"&&(he.triggerPress=!0),he.action(t))}}document.addEventListener("keydown",n=>{if(Zi){n.preventDefault(),cp(n.code);return}vs||!he.running&&n.code!=="Escape"||(he.running&&!["settings","controls"].includes(he.view)&&!n.metaKey&&!n.altKey&&n.preventDefault(),n.repeat||Oc(n.code,!0))});document.addEventListener("keyup",n=>Oc(n.code,!1));document.addEventListener("mousedown",n=>{if(Zi){n.preventDefault(),cp("Mouse"+n.button);return}!he.running||he.view||vs||!he.player||(!document.pointerLockElement&&!to&&Cu(),Oc("Mouse"+n.button,!0))});document.addEventListener("mouseup",n=>Oc("Mouse"+n.button,!1));document.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("mousemove",n=>{if(!he.running||he.view||he.spectate||!he.player||vs)return;let e=he.drone||he.player,t=.0022*gt.sens*(fa.ads?gt.adsSens:1);e.yaw-=n.movementX*t,e.pitch=dt(e.pitch-n.movementY*t,-1.51,1.48)});document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&he.running&&!he.view&&performance.now()-ap>150&&he.overlay("pause")});window.addEventListener("blur",()=>{he.clearKeys(),he.running&&!he.view&&!to&&he.overlay("pause")});window.addEventListener("resize",()=>he.resize?.());function hp(n){if(requestAnimationFrame(hp),!he.running||vs||!he.ready)return;let e=["","map","inventory","shop"].includes(he.view);if(he.ambience(e),!e){ca=n;return}he.frameTime=(n-ca)/1e3;let t=dt(he.frameTime,.001,.2);for(ca=n,ha+=t;ha>=1/60&&!he.ended&&(he.step(1/60),ha-=1/60,he.view!=="results"););he.render(t)}py();to||requestAnimationFrame(hp);})();
