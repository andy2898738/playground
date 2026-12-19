(()=>{var tc=1,Wc=2,fi=3,Di=0,Dt=1,pr=2;var ji=100;var ya=204,xa=205;var Ts=0,Xc=1,jc=2,Ii=0,qc=1,Yc=2,Zc=3,Jc=4,Kc=5,$c=6;var ic=300,Rn=301,Cn=302,Ma=303,ba=304,ws=306,Sa=1e3,_i=1001,Ea=1002,Pt=1003,Io=1004;var Bs=1005;var Kt=1006,Qc=1007;var jr=1008;var Ji=1009;var vo=1012,nc=1013,Pi=1014,Li=1015,ir=1016,rc=1017,sc=1018,Ki=1020;var ni=1023;var $i=1026,Pn=1027;var ac=1029;var oc=1031,lc=1033,zs=33776,Hs=33777,Gs=33778,Vs=33779,Uo=35840,Do=35841,No=35842,Oo=35843,cc=36196,Fo=37492,Bo=37496,zo=37808,Ho=37809,Go=37810,Vo=37811,ko=37812,Wo=37813,Xo=37814,jo=37815,qo=37816,Yo=37817,Zo=37818,Jo=37819,Ko=37820,$o=37821,ks=36492,Qo=36494,el=36495;var tl=36284,il=36285,nl=36286;var qr=2300,Yr=2301,Ws=2302,rl=2400,sl=2401,al=2402;var hc=3e3,Qi=3001;var ri="",gt="srgb",vi="srgb-linear",yo="display-p3",As="display-p3-linear",Zr="linear",tt="srgb",Jr="rec709",Kr="p3";var on=7680;var ol=35044;var ll="300 es",Ta=1035,Ln=2e3,$r=2001,Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let n=0,s=i.length;n<s;n++)i[n].call(this,e);e.target=null}}},Tt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cl=1234567,Tn=Math.PI/180,nr=180/Math.PI;function rn(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Tt[255&r]+Tt[r>>8&255]+Tt[r>>16&255]+Tt[r>>24&255]+"-"+Tt[255&e]+Tt[e>>8&255]+"-"+Tt[e>>16&15|64]+Tt[e>>24&255]+"-"+Tt[63&t|128]+Tt[t>>8&255]+"-"+Tt[t>>16&255]+Tt[t>>24&255]+Tt[255&i]+Tt[i>>8&255]+Tt[i>>16&255]+Tt[i>>24&255]).toLowerCase()}function _t(r,e,t){return Math.max(e,Math.min(t,r))}function wa(r,e){return(r%e+e)%e}function Jn(r,e,t){return(1-t)*r+t*e}function Aa(r){return(r&r-1)==0&&r!==0}function Qr(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Sn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Rt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var bt={DEG2RAD:Tn,RAD2DEG:nr,generateUUID:rn,clamp:_t,euclideanModulo:wa,mapLinear:function(r,e,t,i,n){return i+(r-e)*(n-i)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:Jn,damp:function(r,e,t,i){return Jn(r,e,1-Math.exp(-t*i))},pingpong:function(r,e=1){return e-Math.abs(wa(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(cl=r);let e=cl+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Tn},radToDeg:function(r){return r*nr},isPowerOfTwo:Aa,ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:Qr,setQuaternionFromProperEuler:function(r,e,t,i,n){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),h=a((e+i)/2),d=s((e-i)/2),u=a((e-i)/2),p=s((i-e)/2),g=a((i-e)/2);switch(n){case"XYX":r.set(o*h,l*d,l*u,o*c);break;case"YZY":r.set(l*u,o*h,l*d,o*c);break;case"ZXZ":r.set(l*d,l*u,o*h,o*c);break;case"XZX":r.set(o*h,l*g,l*p,o*c);break;case"YXY":r.set(l*p,o*h,l*g,o*c);break;case"ZYZ":r.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}},normalize:Rt,denormalize:Sn},ce=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},He=class r{constructor(e,t,i,n,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c)}set(e,t,i,n,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],g=i[8],_=n[0],m=n[3],y=n[6],f=n[1],v=n[4],M=n[7],w=n[2],x=n[5],b=n[8];return s[0]=a*_+o*f+l*w,s[3]=a*m+o*v+l*x,s[6]=a*y+o*M+l*b,s[1]=c*_+h*f+d*w,s[4]=c*m+h*v+d*x,s[7]=c*y+h*M+d*b,s[2]=u*_+p*f+g*w,s[5]=u*m+p*v+g*x,s[8]=u*y+p*M+g*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,p=c*s-a*l,g=t*d+i*u+n*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(n*c-h*i)*_,e[2]=(o*i-n*a)*_,e[3]=u*_,e[4]=(h*t-n*l)*_,e[5]=(n*s-o*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Xs.makeScale(e,t)),this}rotate(e){return this.premultiply(Xs.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xs=new He;function uc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function es(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function eh(){let r=es("canvas");return r.style.display="block",r}var hl={};function Kn(r){r in hl||(hl[r]=!0,console.warn(r))}var ul=new He().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),dl=new He().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),_r={[vi]:{transfer:Zr,primaries:Jr,toReference:r=>r,fromReference:r=>r},[gt]:{transfer:tt,primaries:Jr,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[As]:{transfer:Zr,primaries:Kr,toReference:r=>r.applyMatrix3(dl),fromReference:r=>r.applyMatrix3(ul)},[yo]:{transfer:tt,primaries:Kr,toReference:r=>r.convertSRGBToLinear().applyMatrix3(dl),fromReference:r=>r.applyMatrix3(ul).convertLinearToSRGB()}},th=new Set([vi,As]),Qe={enabled:!0,_workingColorSpace:vi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!th.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let i=_r[e].toReference;return(0,_r[t].fromReference)(i(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return _r[r].primaries},getTransfer:function(r){return r===ri?Zr:_r[r].transfer}};function wn(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function js(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var ln,ts=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ln===void 0&&(ln=es("canvas")),ln.width=e.width,ln.height=e.height;let i=ln.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ln}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=es("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=255*wn(s[a]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*wn(t[i]/255)):t[i]=wn(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ih=0,is=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ih++}),this.uuid=rn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(qs(n[a].image)):s.push(qs(n[a]))}else s=qs(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function qs(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ts.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var nh=0,$t=class r extends Ni{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=1001,n=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nh++}),this.uuid=rn(),this.name="",this.source=new is(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Kn("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Qi?gt:ri),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ic)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sa:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case Ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Sa:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case Ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Kn("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===gt?Qi:hc}set encoding(e){Kn("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Qi?gt:ri}};$t.DEFAULT_IMAGE=null,$t.DEFAULT_MAPPING=ic,$t.DEFAULT_ANISOTROPY=1;var pt=class r{constructor(e=0,t=0,i=0,n=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],_=l[2],m=l[6],y=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,M=(p+1)/2,w=(y+1)/2,x=(h+u)/4,b=(d+_)/4,P=(g+m)/4;return v>M&&v>w?v<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(v),n=x/i,s=b/i):M>w?M<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(M),i=x/n,s=P/n):w<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(w),i=b/s,n=P/s),this.set(i,n,s,t),this}let f=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(f)<.001&&(f=1),this.x=(m-g)/f,this.y=(d-_)/f,this.z=(u-h)/f,this.w=Math.acos((c+p+y-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ra=class extends Ni{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let n={width:e,height:t,depth:1};i.encoding!==void 0&&(Kn("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Qi?gt:ri),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new $t(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){this.width===e&&this.height===t&&this.depth===i||(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new is(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yi=class extends Ra{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ns=class extends $t{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ca=class extends $t{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=s[a+0],p=s[a+1],g=s[a+2],_=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=u,e[t+1]=p,e[t+2]=g,void(e[t+3]=_);if(d!==_||l!==u||c!==p||h!==g){let m=1-o,y=l*u+c*p+h*g+d*_,f=y>=0?1:-1,v=1-y*y;if(v>Number.EPSILON){let w=Math.sqrt(v),x=Math.atan2(w,y*f);m=Math.sin(m*x)/w,o=Math.sin(o*x)/w}let M=o*f;if(l=l*m+u*M,c=c*m+p*M,h=h*m+g*M,d=d*m+_*M,m===1-o){let w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[a],u=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+h*d+l*p-c*u,e[t+1]=l*g+h*u+c*d-o*p,e[t+2]=c*g+h*p+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(s/2),u=l(i/2),p=l(n/2),g=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-n)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(s+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(s-c)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-n)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*n+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),n=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(n),i*Math.sin(s),i*Math.cos(s),t*Math.sin(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class r{constructor(e=0,t=0,i=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-s*n),d=2*(s*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-s*d,this.z=n+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ys.copy(this).projectOnVector(e),this.sub(Ys)}reflect(e){return this.sub(Ys.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ys=new A,pl=new si,ai=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Yt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Yt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Yt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yt):Yt.fromBufferAttribute(s,a),Yt.applyMatrix4(e.matrixWorld),this.expandByPoint(Yt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vr.copy(i.boundingBox)),vr.applyMatrix4(e.matrixWorld),this.union(vr)}let n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Yt),Yt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xn),yr.subVectors(this.max,Xn),cn.subVectors(e.a,Xn),hn.subVectors(e.b,Xn),un.subVectors(e.c,Xn),Ti.subVectors(hn,cn),wi.subVectors(un,hn),Gi.subVectors(cn,un);let t=[0,-Ti.z,Ti.y,0,-wi.z,wi.y,0,-Gi.z,Gi.y,Ti.z,0,-Ti.x,wi.z,0,-wi.x,Gi.z,0,-Gi.x,-Ti.y,Ti.x,0,-wi.y,wi.x,0,-Gi.y,Gi.x,0];return!!Zs(t,cn,hn,un,yr)&&(t=[1,0,0,0,1,0,0,0,1],!!Zs(t,cn,hn,un,yr)&&(xr.crossVectors(Ti,wi),t=[xr.x,xr.y,xr.z],Zs(t,cn,hn,un,yr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Yt).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},hi=[new A,new A,new A,new A,new A,new A,new A,new A],Yt=new A,vr=new ai,cn=new A,hn=new A,un=new A,Ti=new A,wi=new A,Gi=new A,Xn=new A,yr=new A,xr=new A,Vi=new A;function Zs(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Vi.fromArray(r,s);let o=n.x*Math.abs(Vi.x)+n.y*Math.abs(Vi.y)+n.z*Math.abs(Vi.z),l=e.dot(Vi),c=t.dot(Vi),h=i.dot(Vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var rh=new ai,jn=new A,Js=new A,oi=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):rh.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jn.subVectors(e,this.center);let t=jn.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(jn,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Js.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jn.copy(e.center).add(Js)),this.expandByPoint(jn.copy(e.center).sub(Js))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ui=new A,Ks=new A,Mr=new A,Ai=new A,$s=new A,br=new A,Qs=new A,In=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Ks.copy(e).add(t).multiplyScalar(.5),Mr.copy(t).sub(e).normalize(),Ai.copy(this.origin).sub(Ks);let s=.5*e.distanceTo(t),a=-this.direction.dot(Mr),o=Ai.dot(this.direction),l=-Ai.dot(Mr),c=Ai.lengthSq(),h=Math.abs(1-a*a),d,u,p,g;if(h>0)if(d=a*l-o,u=a*o-l,g=s*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Ks).addScaledVector(Mr,u),p}intersectSphere(e,t){ui.subVectors(e.center,this.origin);let i=ui.dot(this.direction),n=ui.dot(ui)-i*i,s=e.radius*e.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,n=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,n=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||s>n?null:((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>n?null:((o>i||i!=i)&&(i=o),(l<n||n!=n)&&(n=l),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,i,n,s){$s.subVectors(t,e),br.subVectors(i,e),Qs.crossVectors($s,br);let a,o=this.direction.dot(Qs);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Ai.subVectors(this.origin,e);let l=a*this.direction.dot(br.crossVectors(Ai,br));if(l<0)return null;let c=a*this.direction.dot($s.cross(Ai));if(c<0||l+c>o)return null;let h=-a*Ai.dot(Qs);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class r{constructor(e,t,i,n,s,a,o,l,c,h,d,u,p,g,_,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c,h,d,u,p,g,_,m)}set(e,t,i,n,s,a,o,l,c,h,d,u,p,g,_,m){let y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=n,y[1]=s,y[5]=a,y[9]=o,y[13]=l,y[2]=c,y[6]=h,y[10]=d,y[14]=u,y[3]=p,y[7]=g,y[11]=_,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/dn.setFromMatrixColumn(e,0).length(),s=1/dn.setFromMatrixColumn(e,1).length(),a=1/dn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*h,p=a*d,g=o*h,_=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,g=c*h,_=c*d;t[0]=u+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,g=c*h,_=c*d;t[0]=u-_*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,g=o*h,_=o*d;t[0]=l*h,t[4]=g*c-p,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-u*d,t[8]=g*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+g,t[10]=u-_*d}else if(e.order==="XZY"){let u=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=a*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sh,e,ah)}lookAt(e,t,i){let n=this.elements;return Nt.subVectors(e,t),Nt.lengthSq()===0&&(Nt.z=1),Nt.normalize(),Ri.crossVectors(i,Nt),Ri.lengthSq()===0&&(Math.abs(i.z)===1?Nt.x+=1e-4:Nt.z+=1e-4,Nt.normalize(),Ri.crossVectors(i,Nt)),Ri.normalize(),Sr.crossVectors(Nt,Ri),n[0]=Ri.x,n[4]=Sr.x,n[8]=Nt.x,n[1]=Ri.y,n[5]=Sr.y,n[9]=Nt.y,n[2]=Ri.z,n[6]=Sr.z,n[10]=Nt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],g=i[2],_=i[6],m=i[10],y=i[14],f=i[3],v=i[7],M=i[11],w=i[15],x=n[0],b=n[4],P=n[8],L=n[12],D=n[1],z=n[5],C=n[9],G=n[13],k=n[2],ae=n[6],ue=n[10],ne=n[14],Z=n[3],re=n[7],W=n[11],$=n[15];return s[0]=a*x+o*D+l*k+c*Z,s[4]=a*b+o*z+l*ae+c*re,s[8]=a*P+o*C+l*ue+c*W,s[12]=a*L+o*G+l*ne+c*$,s[1]=h*x+d*D+u*k+p*Z,s[5]=h*b+d*z+u*ae+p*re,s[9]=h*P+d*C+u*ue+p*W,s[13]=h*L+d*G+u*ne+p*$,s[2]=g*x+_*D+m*k+y*Z,s[6]=g*b+_*z+m*ae+y*re,s[10]=g*P+_*C+m*ue+y*W,s[14]=g*L+_*G+m*ne+y*$,s[3]=f*x+v*D+M*k+w*Z,s[7]=f*b+v*z+M*ae+w*re,s[11]=f*P+v*C+M*ue+w*W,s[15]=f*L+v*G+M*ne+w*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+s*l*d-n*c*d-s*o*u+i*c*u+n*o*p-i*l*p)+e[7]*(+t*l*p-t*c*u+s*a*u-n*a*p+n*c*h-s*l*h)+e[11]*(+t*c*d-t*o*p-s*a*d+i*a*p+s*o*h-i*c*h)+e[15]*(-n*o*h-t*l*d+t*o*u+n*a*d-i*a*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],_=e[13],m=e[14],y=e[15],f=d*m*c-_*u*c+_*l*p-o*m*p-d*l*y+o*u*y,v=g*u*c-h*m*c-g*l*p+a*m*p+h*l*y-a*u*y,M=h*_*c-g*d*c+g*o*p-a*_*p-h*o*y+a*d*y,w=g*d*l-h*_*l-g*o*u+a*_*u+h*o*m-a*d*m,x=t*f+i*v+n*M+s*w;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/x;return e[0]=f*b,e[1]=(_*u*s-d*m*s-_*n*p+i*m*p+d*n*y-i*u*y)*b,e[2]=(o*m*s-_*l*s+_*n*c-i*m*c-o*n*y+i*l*y)*b,e[3]=(d*l*s-o*u*s-d*n*c+i*u*c+o*n*p-i*l*p)*b,e[4]=v*b,e[5]=(h*m*s-g*u*s+g*n*p-t*m*p-h*n*y+t*u*y)*b,e[6]=(g*l*s-a*m*s-g*n*c+t*m*c+a*n*y-t*l*y)*b,e[7]=(a*u*s-h*l*s+h*n*c-t*u*c-a*n*p+t*l*p)*b,e[8]=M*b,e[9]=(g*d*s-h*_*s-g*i*p+t*_*p+h*i*y-t*d*y)*b,e[10]=(a*_*s-g*o*s+g*i*c-t*_*c-a*i*y+t*o*y)*b,e[11]=(h*o*s-a*d*s-h*i*c+t*d*c+a*i*p-t*o*p)*b,e[12]=w*b,e[13]=(h*_*n-g*d*n+g*i*u-t*_*u-h*i*m+t*d*m)*b,e[14]=(g*o*n-a*_*n-g*i*l+t*_*l+a*i*m-t*o*m)*b,e[15]=(a*d*n-h*o*n+h*i*l-t*d*l-a*i*u+t*o*u)*b,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,u=s*c,p=s*h,g=s*d,_=a*h,m=a*d,y=o*d,f=l*c,v=l*h,M=l*d,w=i.x,x=i.y,b=i.z;return n[0]=(1-(_+y))*w,n[1]=(p+M)*w,n[2]=(g-v)*w,n[3]=0,n[4]=(p-M)*x,n[5]=(1-(u+y))*x,n[6]=(m+f)*x,n[7]=0,n[8]=(g+v)*b,n[9]=(m-f)*b,n[10]=(1-(u+_))*b,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,s=dn.set(n[0],n[1],n[2]).length(),a=dn.set(n[4],n[5],n[6]).length(),o=dn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],Zt.copy(this);let l=1/s,c=1/a,h=1/o;return Zt.elements[0]*=l,Zt.elements[1]*=l,Zt.elements[2]*=l,Zt.elements[4]*=c,Zt.elements[5]*=c,Zt.elements[6]*=c,Zt.elements[8]*=h,Zt.elements[9]*=h,Zt.elements[10]*=h,t.setFromRotationMatrix(Zt),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,n,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(i-n),d=(t+e)/(t-e),u=(i+n)/(i-n),p,g;if(o===Ln)p=-(a+s)/(a-s),g=-2*a*s/(a-s);else{if(o!==$r)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),g=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-n),d=1/(a-s),u=(t+e)*c,p=(i+n)*h,g,_;if(o===Ln)g=(a+s)*d,_=-2*d;else{if(o!==$r)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);g=s*d,_=-1*d}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},dn=new A,Zt=new Be,sh=new A(0,0,0),ah=new A(1,1,1),Ri=new A,Sr=new A,Nt=new A,ml=new Be,fl=new si,rs=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(_t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-_t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ml.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ml,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fl.setFromEuler(this),this.setFromQuaternion(fl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rs.DEFAULT_ORDER="XYZ";var ss=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},oh=0,gl=new A,pn=new si,di=new Be,Er=new A,qn=new A,lh=new A,ch=new si,_l=new A(1,0,0),vl=new A(0,1,0),yl=new A(0,0,1),hh={type:"added"},uh={type:"removed"},It=class r extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:oh++}),this.uuid=rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new A,t=new rs,i=new si,n=new A(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Be},normalMatrix:{value:new He}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pn.setFromAxisAngle(e,t),this.quaternion.multiply(pn),this}rotateOnWorldAxis(e,t){return pn.setFromAxisAngle(e,t),this.quaternion.premultiply(pn),this}rotateX(e){return this.rotateOnAxis(_l,e)}rotateY(e){return this.rotateOnAxis(vl,e)}rotateZ(e){return this.rotateOnAxis(yl,e)}translateOnAxis(e,t){return gl.copy(e).applyQuaternion(this.quaternion),this.position.add(gl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_l,e)}translateY(e){return this.translateOnAxis(vl,e)}translateZ(e){return this.translateOnAxis(yl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Er.copy(e):Er.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),qn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(qn,Er,this.up):di.lookAt(Er,qn,this.up),this.quaternion.setFromRotationMatrix(di),n&&(di.extractRotation(n.matrixWorld),pn.setFromRotationMatrix(di),this.quaternion.premultiply(pn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(hh)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uh)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qn,e,lh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qn,ch,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++){let s=t[i];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let n=this.children;for(let s=0,a=n.length;s<a;s++){let o=n[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),n.maxGeometryCount=this._maxGeometryCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};It.DEFAULT_UP=new A(0,1,0),It.DEFAULT_MATRIX_AUTO_UPDATE=!0,It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jt=new A,pi=new A,ea=new A,mi=new A,mn=new A,fn=new A,xl=new A,ta=new A,ia=new A,na=new A,Tr=!1,Zi=class r{constructor(e=new A,t=new A,i=new A){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Jt.subVectors(e,t),n.cross(Jt);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){Jt.subVectors(n,t),pi.subVectors(i,t),ea.subVectors(e,t);let a=Jt.dot(Jt),o=Jt.dot(pi),l=Jt.dot(ea),c=pi.dot(pi),h=pi.dot(ea),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,g=(a*h-o*l)*u;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,mi)!==null&&mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getUV(e,t,i,n,s,a,o,l){return Tr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Tr=!0),this.getInterpolation(e,t,i,n,s,a,o,l)}static getInterpolation(e,t,i,n,s,a,o,l){return this.getBarycoord(e,t,i,n,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l)}static isFrontFacing(e,t,i,n){return Jt.subVectors(i,t),pi.subVectors(e,t),Jt.cross(pi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jt.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),.5*Jt.cross(pi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,n,s){return Tr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Tr=!0),r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,a,o;mn.subVectors(n,i),fn.subVectors(s,i),ta.subVectors(e,i);let l=mn.dot(ta),c=fn.dot(ta);if(l<=0&&c<=0)return t.copy(i);ia.subVectors(e,n);let h=mn.dot(ia),d=fn.dot(ia);if(h>=0&&d<=h)return t.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(mn,a);na.subVectors(e,s);let p=mn.dot(na),g=fn.dot(na);if(g>=0&&p<=g)return t.copy(s);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(fn,o);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return xl.subVectors(s,n),o=(d-h)/(d-h+(p-g)),t.copy(n).addScaledVector(xl,o);let y=1/(m+_+u);return a=_*y,o=u*y,t.copy(i).addScaledVector(mn,a).addScaledVector(fn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},dc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},wr={h:0,s:0,l:0};function ra(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Te=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Qe.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=Qe.workingColorSpace){if(e=wa(e,1),t=_t(t,0,1),i=_t(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=ra(a,s,e+1/3),this.g=ra(a,s,e),this.b=ra(a,s,e-1/3)}return Qe.toWorkingColorSpace(this,n),this}setStyle(e,t=gt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let i=dc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wn(e.r),this.g=wn(e.g),this.b=wn(e.b),this}copyLinearToSRGB(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return Qe.fromWorkingColorSpace(wt.copy(this),e),65536*Math.round(_t(255*wt.r,0,255))+256*Math.round(_t(255*wt.g,0,255))+Math.round(_t(255*wt.b,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.fromWorkingColorSpace(wt.copy(this),t);let i=wt.r,n=wt.g,s=wt.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(wt.copy(this),t),e.r=wt.r,e.g=wt.g,e.b=wt.b,e}getStyle(e=gt){Qe.fromWorkingColorSpace(wt.copy(this),e);let t=wt.r,i=wt.g,n=wt.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(wr);let i=Jn(Ci.h,wr.h,t),n=Jn(Ci.s,wr.s,t),s=Jn(Ci.l,wr.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wt=new Te;Te.NAMES=dc;var dh=0,xi=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dh++}),this.uuid=rn(),this.name="",this.type="Material",this.blending=1,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ya,this.blendDst=xa,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=on,this.stencilZFail=on,this.stencilZPass=on,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==Di&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ya&&(i.blendSrc=this.blendSrc),this.blendDst!==xa&&(i.blendDst=this.blendDst),this.blendEquation!==ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==on&&(i.stencilFail=this.stencilFail),this.stencilZFail!==on&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==on&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},vt=class extends xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ts,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_d=ph();function ph(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,n[l]=24,n[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,n[l]=-c-1,n[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,n[l]=13,n[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,n[l]=24,n[256|l]=24):(i[l]=31744,i[256|l]=64512,n[l]=13,n[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(8388608&c)==0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}var dt=new A,Ar=new ce,Vt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ol,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ar.fromBufferAttribute(this,t),Ar.applyMatrix3(e),this.setXY(t,Ar.x,Ar.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix3(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix4(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.applyNormalMatrix(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.transformDirection(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Sn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Rt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Sn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Sn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Sn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Sn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),n=Rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),n=Rt(n,this.array),s=Rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ol&&(e.usage=this.usage),e}};var as=class extends Vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var os=class extends Vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ce=class extends Vt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var mh=0,Gt=new Be,sa=new It,gn=new A,Ot=new ai,Yn=new ai,Mt=new A,lt=class r extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mh++}),this.uuid=rn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(uc(e)?os:as)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new He().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gt.makeRotationFromQuaternion(e),this.applyMatrix4(Gt),this}rotateX(e){return Gt.makeRotationX(e),this.applyMatrix4(Gt),this}rotateY(e){return Gt.makeRotationY(e),this.applyMatrix4(Gt),this}rotateZ(e){return Gt.makeRotationZ(e),this.applyMatrix4(Gt),this}translate(e,t,i){return Gt.makeTranslation(e,t,i),this.applyMatrix4(Gt),this}scale(e,t,i){return Gt.makeScale(e,t,i),this.applyMatrix4(Gt),this}lookAt(e){return sa.lookAt(e),sa.updateMatrix(),this.applyMatrix4(sa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gn).negate(),this.translate(gn.x,gn.y,gn.z),this}setFromPoints(e){let t=[];for(let i=0,n=e.length;i<n;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ce(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];Ot.setFromBufferAttribute(s),this.morphTargetsRelative?(Mt.addVectors(this.boundingBox.min,Ot.min),this.boundingBox.expandByPoint(Mt),Mt.addVectors(this.boundingBox.max,Ot.max),this.boundingBox.expandByPoint(Mt)):(this.boundingBox.expandByPoint(Ot.min),this.boundingBox.expandByPoint(Ot.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new A,1/0);if(e){let i=this.boundingSphere.center;if(Ot.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Yn.setFromBufferAttribute(o),this.morphTargetsRelative?(Mt.addVectors(Ot.min,Yn.min),Ot.expandByPoint(Mt),Mt.addVectors(Ot.max,Yn.max),Ot.expandByPoint(Mt)):(Ot.expandByPoint(Yn.min),Ot.expandByPoint(Yn.max))}Ot.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)Mt.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(Mt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Mt.fromBufferAttribute(o,c),l&&(gn.fromBufferAttribute(e,c),Mt.add(gn)),n=Math.max(n,i.distanceToSquared(Mt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=e.array,n=t.position.array,s=t.normal.array,a=t.uv.array,o=n.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let D=0;D<o;D++)c[D]=new A,h[D]=new A;let d=new A,u=new A,p=new A,g=new ce,_=new ce,m=new ce,y=new A,f=new A;function v(D,z,C){d.fromArray(n,3*D),u.fromArray(n,3*z),p.fromArray(n,3*C),g.fromArray(a,2*D),_.fromArray(a,2*z),m.fromArray(a,2*C),u.sub(d),p.sub(d),_.sub(g),m.sub(g);let G=1/(_.x*m.y-m.x*_.y);isFinite(G)&&(y.copy(u).multiplyScalar(m.y).addScaledVector(p,-_.y).multiplyScalar(G),f.copy(p).multiplyScalar(_.x).addScaledVector(u,-m.x).multiplyScalar(G),c[D].add(y),c[z].add(y),c[C].add(y),h[D].add(f),h[z].add(f),h[C].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:i.length}]);for(let D=0,z=M.length;D<z;++D){let C=M[D],G=C.start;for(let k=G,ae=G+C.count;k<ae;k+=3)v(i[k+0],i[k+1],i[k+2])}let w=new A,x=new A,b=new A,P=new A;function L(D){b.fromArray(s,3*D),P.copy(b);let z=c[D];w.copy(z),w.sub(b.multiplyScalar(b.dot(z))).normalize(),x.crossVectors(P,z);let C=x.dot(h[D])<0?-1:1;l[4*D]=w.x,l[4*D+1]=w.y,l[4*D+2]=w.z,l[4*D+3]=C}for(let D=0,z=M.length;D<z;++D){let C=M[D],G=C.start;for(let k=G,ae=G+C.count;k<ae;k+=3)L(i[k+0]),L(i[k+1]),L(i[k+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Vt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let n=new A,s=new A,a=new A,o=new A,l=new A,c=new A,h=new A,d=new A;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);n.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,s),d.subVectors(n,s),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)n.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(n,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Mt.fromBufferAttribute(e,t),Mt.normalize(),e.setXYZ(t,Mt.x,Mt.y,Mt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let _=0,m=l.length;_<m;_++){p=o.isInterleavedBufferAttribute?l[_]*o.data.stride+o.offset:l[_]*h;for(let y=0;y<h;y++)u[g++]=c[p++]}return new Vt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=e(n[o],i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let u=e(c[h],i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ml=new Be,ki=new In,Rr=new oi,bl=new A,_n=new A,vn=new A,yn=new A,aa=new A,Cr=new A,Pr=new ce,Lr=new ce,Ir=new ce,Sl=new A,El=new A,Tl=new A,Ur=new A,Dr=new A,pe=class extends It{constructor(e=new lt,t=new vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(s&&o){Cr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(aa.fromBufferAttribute(d,e),a?Cr.addScaledVector(aa,h):Cr.addScaledVector(aa.sub(t),h))}t.add(Cr)}return t}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Rr.copy(i.boundingSphere),Rr.applyMatrix4(s),ki.copy(e.ray).recast(e.near),Rr.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Rr,bl)===null||ki.origin.distanceToSquared(bl)>(e.far-e.near)**2))return;Ml.copy(s).invert(),ki.copy(e.ray).applyMatrix4(Ml),i.boundingBox!==null&&ki.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,ki)}}_computeIntersections(e,t,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],y=a[m.materialIndex];for(let f=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));f<v;f+=3)n=Nr(this,y,e,i,c,h,d,o.getX(f),o.getX(f+1),o.getX(f+2)),n&&(n.faceIndex=Math.floor(f/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);g<_;g+=3)n=Nr(this,a,e,i,c,h,d,o.getX(g),o.getX(g+1),o.getX(g+2)),n&&(n.faceIndex=Math.floor(g/3),t.push(n));else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],y=a[m.materialIndex];for(let f=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));f<v;f+=3)n=Nr(this,y,e,i,c,h,d,f,f+1,f+2),n&&(n.faceIndex=Math.floor(f/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);g<_;g+=3)n=Nr(this,a,e,i,c,h,d,g,g+1,g+2),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}};function Nr(r,e,t,i,n,s,a,o,l,c){r.getVertexPosition(o,_n),r.getVertexPosition(l,vn),r.getVertexPosition(c,yn);let h=(function(d,u,p,g,_,m,y,f){let v;if(v=u.side===Dt?g.intersectTriangle(y,m,_,!0,f):g.intersectTriangle(_,m,y,u.side===Di,f),v===null)return null;Dr.copy(f),Dr.applyMatrix4(d.matrixWorld);let M=p.ray.origin.distanceTo(Dr);return M<p.near||M>p.far?null:{distance:M,point:Dr.clone(),object:d}})(r,e,t,i,_n,vn,yn,Ur);if(h){n&&(Pr.fromBufferAttribute(n,o),Lr.fromBufferAttribute(n,l),Ir.fromBufferAttribute(n,c),h.uv=Zi.getInterpolation(Ur,_n,vn,yn,Pr,Lr,Ir,new ce)),s&&(Pr.fromBufferAttribute(s,o),Lr.fromBufferAttribute(s,l),Ir.fromBufferAttribute(s,c),h.uv1=Zi.getInterpolation(Ur,_n,vn,yn,Pr,Lr,Ir,new ce),h.uv2=h.uv1),a&&(Sl.fromBufferAttribute(a,o),El.fromBufferAttribute(a,l),Tl.fromBufferAttribute(a,c),h.normal=Zi.getInterpolation(Ur,_n,vn,yn,Sl,El,Tl,new A),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new A,materialIndex:0};Zi.getNormal(_n,vn,yn,d.normal),h.face=d}return h}var et=class r extends lt{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;function g(_,m,y,f,v,M,w,x,b,P,L){let D=M/b,z=w/P,C=M/2,G=w/2,k=x/2,ae=b+1,ue=P+1,ne=0,Z=0,re=new A;for(let W=0;W<ue;W++){let $=W*z-G;for(let ge=0;ge<ae;ge++){let T=ge*D-C;re[_]=T*f,re[m]=$*v,re[y]=k,c.push(re.x,re.y,re.z),re[_]=0,re[m]=0,re[y]=x>0?1:-1,h.push(re.x,re.y,re.z),d.push(ge/b),d.push(1-W/P),ne+=1}}for(let W=0;W<P;W++)for(let $=0;$<b;$++){let ge=u+$+ae*W,T=u+$+ae*(W+1),E=u+($+1)+ae*(W+1),H=u+($+1)+ae*W;l.push(ge,T,H),l.push(T,E,H),Z+=6}o.addGroup(p,Z,L),p+=Z,u+=ne}g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,n,a,2),g("x","z","y",1,-1,e,i,-t,n,a,3),g("x","y","z",1,-1,e,t,i,n,s,4),g("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Un(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Ct(r){let e={};for(let t=0;t<r.length;t++){let i=Un(r[t]);for(let n in i)e[n]=i[n]}return e}function pc(r){return r.getRenderTarget()===null?r.outputColorSpace:Qe.workingColorSpace}var fh={clone:Un,merge:Ct},Mi=class extends xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Un(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?t.uniforms[n]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[n]={type:"m4",value:s.toArray()}:t.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},rr=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Ln}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Lt=class extends rr{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*nr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Tn*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*nr*Math.atan(Math.tan(.5*Tn*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Tn*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xn=-90,Pa=class extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Lt(xn,1,e,t);n.layers=this.layers,this.add(n);let s=new Lt(xn,1,e,t);s.layers=this.layers,this.add(s);let a=new Lt(xn,1,e,t);a.layers=this.layers,this.add(a);let o=new Lt(xn,1,e,t);o.layers=this.layers,this.add(o);let l=new Lt(xn,1,e,t);l.layers=this.layers,this.add(l);let c=new Lt(xn,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ln)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==$r)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ls=class extends $t{constructor(e,t,i,n,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Rn,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},La=class extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];t.encoding!==void 0&&(Kn("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Qi?gt:ri),this.texture=new ls(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Kt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new et(5,5,5),s=new Mi({name:"CubemapFromEquirect",uniforms:Un(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dt,blending:0});s.uniforms.tEquirect.value=t;let a=new pe(n,s),o=t.minFilter;return t.minFilter===jr&&(t.minFilter=Kt),new Pa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}},oa=new A,gh=new A,_h=new He,gi=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=oa.subVectors(i,t).cross(gh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(oa),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||_h.getNormalMatrix(e),n=this.coplanarPoint(oa).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wi=new oi,Or=new A,Dn=class{constructor(e=new gi,t=new gi,i=new gi,n=new gi,s=new gi,a=new gi){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,n=e.elements,s=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],d=n[6],u=n[7],p=n[8],g=n[9],_=n[10],m=n[11],y=n[12],f=n[13],v=n[14],M=n[15];if(i[0].setComponents(l-s,u-c,m-p,M-y).normalize(),i[1].setComponents(l+s,u+c,m+p,M+y).normalize(),i[2].setComponents(l+a,u+h,m+g,M+f).normalize(),i[3].setComponents(l-a,u-h,m-g,M-f).normalize(),i[4].setComponents(l-o,u-d,m-_,M-v).normalize(),t===Ln)i[5].setComponents(l+o,u+d,m+_,M+v).normalize();else{if(t!==$r)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,d,_,v).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){return Wi.center.set(0,0,0),Wi.radius=.7071067811865476,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Or.x=n.normal.x>0?e.max.x:e.min.x,Or.y=n.normal.y>0?e.max.y:e.min.y,Or.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Or)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function mc(){let r=null,e=!1,t=null,i=null;function n(s,a){t(s,a),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function vh(r,e){let t=e.isWebGL2,i=new WeakMap;return{get:function(n){return n.isInterleavedBufferAttribute&&(n=n.data),i.get(n)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let s=i.get(n);s&&(r.deleteBuffer(s.buffer),i.delete(n))},update:function(n,s){if(n.isGLBufferAttribute){let o=i.get(n);return void((!o||o.version<n.version)&&i.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version}))}n.isInterleavedBufferAttribute&&(n=n.data);let a=i.get(n);if(a===void 0)i.set(n,(function(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=r.createBuffer(),p;if(r.bindBuffer(l,u),r.bufferData(l,c,h),o.onUploadCallback(),c instanceof Float32Array)p=r.FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");p=r.HALF_FLOAT}else p=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=r.SHORT;else if(c instanceof Uint32Array)p=r.UNSIGNED_INT;else if(c instanceof Int32Array)p=r.INT;else if(c instanceof Int8Array)p=r.BYTE;else if(c instanceof Uint8Array)p=r.UNSIGNED_BYTE;else{if(!(c instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);p=r.UNSIGNED_BYTE}return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}})(n,s));else if(a.version<n.version){if(a.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,c){let h=l.array,d=l._updateRange,u=l.updateRanges;if(r.bindBuffer(c,o),d.count===-1&&u.length===0&&r.bufferSubData(c,0,h),u.length!==0){for(let p=0,g=u.length;p<g;p++){let _=u[p];t?r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count):r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h.subarray(_.start,_.start+_.count))}l.clearUpdateRanges()}d.count!==-1&&(t?r.bufferSubData(c,d.offset*h.BYTES_PER_ELEMENT,h,d.offset,d.count):r.bufferSubData(c,d.offset*h.BYTES_PER_ELEMENT,h.subarray(d.offset,d.offset+d.count)),d.count=-1),l.onUploadCallback()})(a.buffer,n,s),a.version=n.version}}}}var Oi=class r extends lt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=e/o,u=t/l,p=[],g=[],_=[],m=[];for(let y=0;y<h;y++){let f=y*u-a;for(let v=0;v<c;v++){let M=v*d-s;g.push(M,-f,0),_.push(0,0,1),m.push(v/o),m.push(1-y/l)}}for(let y=0;y<l;y++)for(let f=0;f<o;f++){let v=f+c*y,M=f+c*(y+1),w=f+1+c*(y+1),x=f+1+c*y;p.push(v,M,x),p.push(M,w,x)}this.setIndex(p),this.setAttribute("position",new Ce(g,3)),this.setAttribute("normal",new Ce(_,3)),this.setAttribute("uv",new Ce(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Fe={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`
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
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_fragment:`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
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
#endif`,lights_toon_fragment:`ToonMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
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
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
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
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,sprite_vert:`uniform float rotation;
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
}`},de={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},ii={basic:{uniforms:Ct([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Ct([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Te(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Ct([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Ct([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Ct([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Te(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Ct([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Ct([de.points,de.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Ct([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Ct([de.common,de.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Ct([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Ct([de.sprite,de.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:Ct([de.common,de.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:Ct([de.lights,de.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};ii.physical={uniforms:Ct([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var Fr={r:0,b:0,g:0};function yh(r,e,t,i,n,s,a){let o=new Te(0),l,c,h=s===!0?0:1,d=null,u=0,p=null;function g(_,m){_.getRGB(Fr,pc(r)),i.buffers.color.setClear(Fr.r,Fr.g,Fr.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(_,m=1){o.set(_),h=m,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(_){h=_,g(o,h)},render:function(_,m){let y=!1,f=m.isScene===!0?m.background:null;f&&f.isTexture&&(f=(m.backgroundBlurriness>0?t:e).get(f)),f===null?g(o,h):f&&f.isColor&&(g(f,1),y=!0);let v=r.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||y)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),f&&(f.isCubeTexture||f.mapping===ws)?(c===void 0&&(c=new pe(new et(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:Un(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.flipEnvMap.value=f.isCubeTexture&&f.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(f.colorSpace)!==tt,d===f&&u===f.version&&p===r.toneMapping||(c.material.needsUpdate=!0,d=f,u=f.version,p=r.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new pe(new Oi(2,2),new Mi({name:"BackgroundMaterial",uniforms:Un(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(f.colorSpace)!==tt,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),d===f&&u===f.version&&p===r.toneMapping||(l.material.needsUpdate=!0,d=f,u=f.version,p=r.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}}}function xh(r,e,t,i){let n=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||s!==null,o={},l=p(null),c=l,h=!1;function d(w){return i.isWebGL2?r.bindVertexArray(w):s.bindVertexArrayOES(w)}function u(w){return i.isWebGL2?r.deleteVertexArray(w):s.deleteVertexArrayOES(w)}function p(w){let x=[],b=[],P=[];for(let L=0;L<n;L++)x[L]=0,b[L]=0,P[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:b,attributeDivisors:P,object:w,attributes:{},index:null}}function g(){let w=c.newAttributes;for(let x=0,b=w.length;x<b;x++)w[x]=0}function _(w){m(w,0)}function m(w,x){let b=c.newAttributes,P=c.enabledAttributes,L=c.attributeDivisors;b[w]=1,P[w]===0&&(r.enableVertexAttribArray(w),P[w]=1),L[w]!==x&&((i.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](w,x),L[w]=x)}function y(){let w=c.newAttributes,x=c.enabledAttributes;for(let b=0,P=x.length;b<P;b++)x[b]!==w[b]&&(r.disableVertexAttribArray(b),x[b]=0)}function f(w,x,b,P,L,D,z){z===!0?r.vertexAttribIPointer(w,x,b,L,D):r.vertexAttribPointer(w,x,b,P,L,D)}function v(){M(),h=!0,c!==l&&(c=l,d(c.object))}function M(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(w,x,b,P,L){let D=!1;if(a){let z=(function(C,G,k){let ae=k.wireframe===!0,ue=o[C.id];ue===void 0&&(ue={},o[C.id]=ue);let ne=ue[G.id];ne===void 0&&(ne={},ue[G.id]=ne);let Z=ne[ae];return Z===void 0&&(Z=p(i.isWebGL2?r.createVertexArray():s.createVertexArrayOES()),ne[ae]=Z),Z})(P,b,x);c!==z&&(c=z,d(c.object)),D=(function(C,G,k,ae){let ue=c.attributes,ne=G.attributes,Z=0,re=k.getAttributes();for(let W in re)if(re[W].location>=0){let $=ue[W],ge=ne[W];if(ge===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(ge=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(ge=C.instanceColor)),$===void 0||$.attribute!==ge||ge&&$.data!==ge.data)return!0;Z++}return c.attributesNum!==Z||c.index!==ae})(w,P,b,L),D&&(function(C,G,k,ae){let ue={},ne=G.attributes,Z=0,re=k.getAttributes();for(let W in re)if(re[W].location>=0){let $=ne[W];$===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&($=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&($=C.instanceColor));let ge={};ge.attribute=$,$&&$.data&&(ge.data=$.data),ue[W]=ge,Z++}c.attributes=ue,c.attributesNum=Z,c.index=ae})(w,P,b,L)}else{let z=x.wireframe===!0;c.geometry===P.id&&c.program===b.id&&c.wireframe===z||(c.geometry=P.id,c.program=b.id,c.wireframe=z,D=!0)}L!==null&&t.update(L,r.ELEMENT_ARRAY_BUFFER),(D||h)&&(h=!1,(function(z,C,G,k){if(i.isWebGL2===!1&&(z.isInstancedMesh||k.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;g();let ae=k.attributes,ue=G.getAttributes(),ne=C.defaultAttributeValues;for(let Z in ue){let re=ue[Z];if(re.location>=0){let W=ae[Z];if(W===void 0&&(Z==="instanceMatrix"&&z.instanceMatrix&&(W=z.instanceMatrix),Z==="instanceColor"&&z.instanceColor&&(W=z.instanceColor)),W!==void 0){let $=W.normalized,ge=W.itemSize,T=t.get(W);if(T===void 0)continue;let E=T.buffer,H=T.type,J=T.bytesPerElement,U=i.isWebGL2===!0&&(H===r.INT||H===r.UNSIGNED_INT||W.gpuType===nc);if(W.isInterleavedBufferAttribute){let Y=W.data,O=Y.stride,F=W.offset;if(Y.isInstancedInterleavedBuffer){for(let V=0;V<re.locationSize;V++)m(re.location+V,Y.meshPerAttribute);z.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let V=0;V<re.locationSize;V++)_(re.location+V);r.bindBuffer(r.ARRAY_BUFFER,E);for(let V=0;V<re.locationSize;V++)f(re.location+V,ge/re.locationSize,H,$,O*J,(F+ge/re.locationSize*V)*J,U)}else{if(W.isInstancedBufferAttribute){for(let Y=0;Y<re.locationSize;Y++)m(re.location+Y,W.meshPerAttribute);z.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Y=0;Y<re.locationSize;Y++)_(re.location+Y);r.bindBuffer(r.ARRAY_BUFFER,E);for(let Y=0;Y<re.locationSize;Y++)f(re.location+Y,ge/re.locationSize,H,$,ge*J,ge/re.locationSize*Y*J,U)}}else if(ne!==void 0){let $=ne[Z];if($!==void 0)switch($.length){case 2:r.vertexAttrib2fv(re.location,$);break;case 3:r.vertexAttrib3fv(re.location,$);break;case 4:r.vertexAttrib4fv(re.location,$);break;default:r.vertexAttrib1fv(re.location,$)}}}}y()})(w,x,b,P),L!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))},reset:v,resetDefaultState:M,dispose:function(){v();for(let w in o){let x=o[w];for(let b in x){let P=x[b];for(let L in P)u(P[L].object),delete P[L];delete x[b]}delete o[w]}},releaseStatesOfGeometry:function(w){if(o[w.id]===void 0)return;let x=o[w.id];for(let b in x){let P=x[b];for(let L in P)u(P[L].object),delete P[L];delete x[b]}delete o[w.id]},releaseStatesOfProgram:function(w){for(let x in o){let b=o[x];if(b[w.id]===void 0)continue;let P=b[w.id];for(let L in P)u(P[L].object),delete P[L];delete b[w.id]}},initAttributes:g,enableAttribute:_,disableUnusedAttributes:y}}function Mh(r,e,t,i){let n=i.isWebGL2,s;this.setMode=function(a){s=a},this.render=function(a,o){r.drawArrays(s,a,o),t.update(o,s,1)},this.renderInstances=function(a,o,l){if(l===0)return;let c,h;if(n)c=r,h="drawArraysInstanced";else if(c=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",c===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[h](s,a,o,l),t.update(o,s,l)},this.renderMultiDraw=function(a,o,l){if(l===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<l;h++)this.render(a[h],o[h]);else{c.multiDrawArraysWEBGL(s,a,0,o,0,l);let h=0;for(let d=0;d<l;d++)h+=o[d];t.update(h,s,1)}}}function bh(r,e,t){let i;function n(M){if(M==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=n(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=s||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),m=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),f=d>0,v=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:l,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:n,precision:a,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:u,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:m,maxFragmentUniforms:y,vertexTextures:f,floatFragmentTextures:v,floatVertexTextures:f&&v,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}function Sh(r){let e=this,t=null,i=0,n=!1,s=!1,a=new gi,o=new He,l={value:null,needsUpdate:!1};function c(h,d,u,p){let g=h!==null?h.length:0,_=null;if(g!==0){if(_=l.value,p!==!0||_===null){let m=u+4*g,y=d.matrixWorldInverse;o.getNormalMatrix(y),(_===null||_.length<m)&&(_=new Float32Array(m));for(let f=0,v=u;f!==g;++f,v+=4)a.copy(h[f]).applyMatrix4(y,o),a.normal.toArray(_,v),_[v+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,_}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||i!==0||n;return n=d,i=h.length,u},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,g=h.clipIntersection,_=h.clipShadows,m=r.get(h);if(!n||p===null||p.length===0||s&&!_)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let y=s?0:i,f=4*y,v=m.clippingState||null;l.value=v,v=c(p,d,f,u);for(let M=0;M!==f;++M)v[M]=t[M];m.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}}}function Eh(r){let e=new WeakMap;function t(n,s){return s===Ma?n.mapping=Rn:s===ba&&(n.mapping=Cn),n}function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping;if(s===Ma||s===ba){if(e.has(n))return t(e.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new La(a.height/2);return o.fromEquirectangularTexture(r,n),e.set(n,o),n.addEventListener("dispose",i),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var cs=class extends rr{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wl=[.125,.215,.35,.446,.526,.582],Zn=20,la=new cs,Al=new Te,ca=null,ha=0,ua=0,Xi=(1+Math.sqrt(5))/2,Mn=1/Xi,Rl=[new A(1,1,1),new A(-1,1,1),new A(1,1,-1),new A(-1,1,-1),new A(0,Xi,Mn),new A(0,Xi,-Mn),new A(Mn,0,Xi),new A(-Mn,0,Xi),new A(Xi,Mn,0),new A(-Xi,Mn,0)],hs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){ca=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),ua=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,n,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ll(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ca,ha,ua),e.scissorTest=!1,Br(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Rn||e.mapping===Cn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ca=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),ua=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:ir,format:ni,colorSpace:vi,depthBuffer:!1},n=Cl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cl(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,d=a-4+1+wl.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);l.push(p);let g=1/p;u>a-4?g=wl[u-a+4-1]:u===0&&(g=0),c.push(g);let _=1/(p-2),m=-_,y=1+_,f=[m,m,y,m,y,y,m,m,y,y,m,y],v=6,M=6,w=3,x=2,b=1,P=new Float32Array(w*M*v),L=new Float32Array(x*M*v),D=new Float32Array(b*M*v);for(let C=0;C<v;C++){let G=C%3*2/3-1,k=C>2?0:-1,ae=[G,k,0,G+2/3,k,0,G+2/3,k+1,0,G,k,0,G+2/3,k+1,0,G,k+1,0];P.set(ae,w*M*C),L.set(f,x*M*C);let ue=[C,C,C,C,C,C];D.set(ue,b*M*C)}let z=new lt;z.setAttribute("position",new Vt(P,w)),z.setAttribute("uv",new Vt(L,x)),z.setAttribute("faceIndex",new Vt(D,b)),o.push(z),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Zn),h=new A(0,1,0);return new Mi({name:"SphericalGaussianBlur",defines:{n:Zn,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:xo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return n}_compileMaterial(e){let t=new pe(this._lodPlanes[0],e);this._renderer.compile(t,la)}_sceneToCubeUV(e,t,i,n){let s=new Lt(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Al),l.toneMapping=Ii,l.autoClear=!1;let d=new vt({name:"PMREM.Background",side:Dt,depthWrite:!1,depthTest:!1}),u=new pe(new et,d),p=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,p=!0):(d.color.copy(Al),p=!0);for(let _=0;_<6;_++){let m=_%3;m===0?(s.up.set(0,a[_],0),s.lookAt(o[_],0,0)):m===1?(s.up.set(0,0,a[_]),s.lookAt(0,o[_],0)):(s.up.set(0,a[_],0),s.lookAt(0,0,o[_]));let y=this._cubeSize;Br(n,m*y,_>2?y:0,y,y),l.setRenderTarget(n),p&&l.render(u,s),l.render(e,s)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===Rn||e.mapping===Cn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ll()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pl());let s=n?this._cubemapMaterial:this._equirectMaterial,a=new pe(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Br(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,la)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let n=1;n<this._lodPlanes.length;n++){let s=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),a=Rl[(n-1)%Rl.length];this._blur(e,n-1,n,s,a)}t.autoClear=i}_blur(e,t,i,n,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",s),this._halfBlur(a,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new pe(this._lodPlanes[n],c),d=c.uniforms,u=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/39,g=s/p,_=isFinite(s)?1+Math.floor(3*g):Zn;_>Zn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to 20`);let m=[],y=0;for(let M=0;M<Zn;++M){let w=M/g,x=Math.exp(-w*w/2);m.push(x),M===0?y+=x:M<_&&(y+=2*x)}for(let M=0;M<m.length;M++)m[M]=m[M]/y;d.envMap.value=e.texture,d.samples.value=_,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:f}=this;d.dTheta.value=p,d.mipInt.value=f-i;let v=this._sizeLods[n];Br(t,3*v*(n>f-4?n-f+4:0),4*(this._cubeSize-v),3*v,2*v),l.setRenderTarget(t),l.render(h,la)}};function Cl(r,e,t){let i=new yi(r,e,t);return i.texture.mapping=ws,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Br(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function Pl(){return new Mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ll(){return new Mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function xo(){return`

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
	`}function Th(r){let e=new WeakMap,t=null;function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping,a=s===Ma||s===ba,o=s===Rn||s===Cn;if(a||o){if(n.isRenderTargetTexture&&n.needsPMREMUpdate===!0){n.needsPMREMUpdate=!1;let l=e.get(n);return t===null&&(t=new hs(r)),l=a?t.fromEquirectangular(n,l):t.fromCubemap(n,l),e.set(n,l),l.texture}if(e.has(n))return e.get(n).texture;{let l=n.image;if(a&&l&&l.height>0||o&&l&&(function(c){let h=0,d=6;for(let u=0;u<d;u++)c[u]!==void 0&&h++;return h===d})(l)){t===null&&(t=new hs(r));let c=a?t.fromEquirectangular(n):t.fromCubemap(n);return e.set(n,c),n.addEventListener("dispose",i),c.texture}return null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function wh(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let n=t(i);return n===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Ah(r,e,t,i){let n={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);for(let d in c.morphAttributes){let u=c.morphAttributes[d];for(let p=0,g=u.length;p<g;p++)e.remove(u[p])}c.removeEventListener("dispose",a),delete n[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,d=l.attributes.position,u=0;if(h!==null){let _=h.array;u=h.version;for(let m=0,y=_.length;m<y;m+=3){let f=_[m+0],v=_[m+1],M=_[m+2];c.push(f,v,v,M,M,f)}}else{if(d===void 0)return;{let _=d.array;u=d.version;for(let m=0,y=_.length/3-1;m<y;m+=3){let f=m+0,v=m+1,M=m+2;c.push(f,v,v,M,M,f)}}}let p=new(uc(c)?os:as)(c,1);p.version=u;let g=s.get(l);g&&e.remove(g),s.set(l,p)}return{get:function(l,c){return n[c.id]===!0||(c.addEventListener("dispose",a),n[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)e.update(c[d],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let d in h){let u=h[d];for(let p=0,g=u.length;p<g;p++)e.update(u[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function Rh(r,e,t,i){let n=i.isWebGL2,s,a,o;this.setMode=function(l){s=l},this.setIndex=function(l){a=l.type,o=l.bytesPerElement},this.render=function(l,c){r.drawElements(s,c,a,l*o),t.update(c,s,1)},this.renderInstances=function(l,c,h){if(h===0)return;let d,u;if(n)d=r,u="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",d===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");d[u](s,c,a,l*o,h),t.update(c,s,h)},this.renderMultiDraw=function(l,c,h){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<h;u++)this.render(l[u]/o,c[u]);else{d.multiDrawElementsWEBGL(s,c,0,a,l,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,s,1)}}}function Ch(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case r.TRIANGLES:e.triangles+=n*(t/3);break;case r.LINES:e.lines+=n*(t/2);break;case r.LINE_STRIP:e.lines+=n*(t-1);break;case r.LINE_LOOP:e.lines+=n*t;break;case r.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function Ph(r,e){return r[0]-e[0]}function Lh(r,e){return Math.abs(e[1])-Math.abs(r[1])}function Ih(r,e,t){let i={},n=new Float32Array(8),s=new WeakMap,a=new pt,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,c,h){let d=l.morphTargetInfluences;if(e.isWebGL2===!0){let u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=u!==void 0?u.length:0,g=s.get(c);if(g===void 0||g.count!==p){let G=function(){z.dispose(),s.delete(c),c.removeEventListener("dispose",G)};g!==void 0&&g.texture.dispose();let y=c.morphAttributes.position!==void 0,f=c.morphAttributes.normal!==void 0,v=c.morphAttributes.color!==void 0,M=c.morphAttributes.position||[],w=c.morphAttributes.normal||[],x=c.morphAttributes.color||[],b=0;y===!0&&(b=1),f===!0&&(b=2),v===!0&&(b=3);let P=c.attributes.position.count*b,L=1;P>e.maxTextureSize&&(L=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);let D=new Float32Array(P*L*4*p),z=new ns(D,P,L,p);z.type=Li,z.needsUpdate=!0;let C=4*b;for(let k=0;k<p;k++){let ae=M[k],ue=w[k],ne=x[k],Z=P*L*4*k;for(let re=0;re<ae.count;re++){let W=re*C;y===!0&&(a.fromBufferAttribute(ae,re),D[Z+W+0]=a.x,D[Z+W+1]=a.y,D[Z+W+2]=a.z,D[Z+W+3]=0),f===!0&&(a.fromBufferAttribute(ue,re),D[Z+W+4]=a.x,D[Z+W+5]=a.y,D[Z+W+6]=a.z,D[Z+W+7]=0),v===!0&&(a.fromBufferAttribute(ne,re),D[Z+W+8]=a.x,D[Z+W+9]=a.y,D[Z+W+10]=a.z,D[Z+W+11]=ne.itemSize===4?a.w:1)}}g={count:p,texture:z,size:new ce(P,L)},s.set(c,g),c.addEventListener("dispose",G)}let _=0;for(let y=0;y<d.length;y++)_+=d[y];let m=c.morphTargetsRelative?1:1-_;h.getUniforms().setValue(r,"morphTargetBaseInfluence",m),h.getUniforms().setValue(r,"morphTargetInfluences",d),h.getUniforms().setValue(r,"morphTargetsTexture",g.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",g.size)}else{let u=d===void 0?0:d.length,p=i[c.id];if(p===void 0||p.length!==u){p=[];for(let f=0;f<u;f++)p[f]=[f,0];i[c.id]=p}for(let f=0;f<u;f++){let v=p[f];v[0]=f,v[1]=d[f]}p.sort(Lh);for(let f=0;f<8;f++)f<u&&p[f][1]?(o[f][0]=p[f][0],o[f][1]=p[f][1]):(o[f][0]=Number.MAX_SAFE_INTEGER,o[f][1]=0);o.sort(Ph);let g=c.morphAttributes.position,_=c.morphAttributes.normal,m=0;for(let f=0;f<8;f++){let v=o[f],M=v[0],w=v[1];M!==Number.MAX_SAFE_INTEGER&&w?(g&&c.getAttribute("morphTarget"+f)!==g[M]&&c.setAttribute("morphTarget"+f,g[M]),_&&c.getAttribute("morphNormal"+f)!==_[M]&&c.setAttribute("morphNormal"+f,_[M]),n[f]=w,m+=w):(g&&c.hasAttribute("morphTarget"+f)===!0&&c.deleteAttribute("morphTarget"+f),_&&c.hasAttribute("morphNormal"+f)===!0&&c.deleteAttribute("morphNormal"+f),n[f]=0)}let y=c.morphTargetsRelative?1:1-m;h.getUniforms().setValue(r,"morphTargetBaseInfluence",y),h.getUniforms().setValue(r,"morphTargetInfluences",n)}}}}function Uh(r,e,t,i){let n=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(n.get(c)!==o&&(e.update(c),n.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),n.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;n.get(h)!==o&&(h.update(),n.set(h,o))}return c},dispose:function(){n=new WeakMap}}}var us=class extends $t{constructor(e,t,i,n,s,a,o,l,c,h){if((h=h!==void 0?h:$i)!==$i&&h!==Pn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===$i&&(i=Pi),i===void 0&&h===Pn&&(i=Ki),super(null,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Pt,this.minFilter=l!==void 0?l:Pt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},fc=new $t,gc=new us(1,1);gc.compareFunction=515;var _c=new ns,vc=new Ca,yc=new ls,Il=[],Ul=[],Dl=new Float32Array(16),Nl=new Float32Array(9),Ol=new Float32Array(4);function Bn(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=Il[n];if(s===void 0&&(s=new Float32Array(n),Il[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function yt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function xt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Rs(r,e){let t=Ul[e];t===void 0&&(t=new Int32Array(e),Ul[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function Dh(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Nh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;r.uniform2fv(this.addr,e),xt(t,e)}}function Oh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yt(t,e))return;r.uniform3fv(this.addr,e),xt(t,e)}}function Fh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;r.uniform4fv(this.addr,e),xt(t,e)}}function Bh(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(yt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),xt(t,e)}else{if(yt(t,i))return;Ol.set(i),r.uniformMatrix2fv(this.addr,!1,Ol),xt(t,i)}}function zh(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(yt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),xt(t,e)}else{if(yt(t,i))return;Nl.set(i),r.uniformMatrix3fv(this.addr,!1,Nl),xt(t,i)}}function Hh(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(yt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),xt(t,e)}else{if(yt(t,i))return;Dl.set(i),r.uniformMatrix4fv(this.addr,!1,Dl),xt(t,i)}}function Gh(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Vh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;r.uniform2iv(this.addr,e),xt(t,e)}}function kh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;r.uniform3iv(this.addr,e),xt(t,e)}}function Wh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;r.uniform4iv(this.addr,e),xt(t,e)}}function Xh(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function jh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;r.uniform2uiv(this.addr,e),xt(t,e)}}function qh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;r.uniform3uiv(this.addr,e),xt(t,e)}}function Yh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;r.uniform4uiv(this.addr,e),xt(t,e)}}function Zh(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s=this.type===r.SAMPLER_2D_SHADOW?gc:fc;t.setTexture2D(e||s,n)}function Jh(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||vc,n)}function Kh(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||yc,n)}function $h(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||_c,n)}function Qh(r,e){r.uniform1fv(this.addr,e)}function eu(r,e){let t=Bn(e,this.size,2);r.uniform2fv(this.addr,t)}function tu(r,e){let t=Bn(e,this.size,3);r.uniform3fv(this.addr,t)}function iu(r,e){let t=Bn(e,this.size,4);r.uniform4fv(this.addr,t)}function nu(r,e){let t=Bn(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function ru(r,e){let t=Bn(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function su(r,e){let t=Bn(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function au(r,e){r.uniform1iv(this.addr,e)}function ou(r,e){r.uniform2iv(this.addr,e)}function lu(r,e){r.uniform3iv(this.addr,e)}function cu(r,e){r.uniform4iv(this.addr,e)}function hu(r,e){r.uniform1uiv(this.addr,e)}function uu(r,e){r.uniform2uiv(this.addr,e)}function du(r,e){r.uniform3uiv(this.addr,e)}function pu(r,e){r.uniform4uiv(this.addr,e)}function mu(r,e,t){let i=this.cache,n=e.length,s=Rs(t,n);yt(i,s)||(r.uniform1iv(this.addr,s),xt(i,s));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||fc,s[a])}function fu(r,e,t){let i=this.cache,n=e.length,s=Rs(t,n);yt(i,s)||(r.uniform1iv(this.addr,s),xt(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||vc,s[a])}function gu(r,e,t){let i=this.cache,n=e.length,s=Rs(t,n);yt(i,s)||(r.uniform1iv(this.addr,s),xt(i,s));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||yc,s[a])}function _u(r,e,t){let i=this.cache,n=e.length,s=Rs(t,n);yt(i,s)||(r.uniform1iv(this.addr,s),xt(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||_c,s[a])}var Ia=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(n){switch(n){case 5126:return Dh;case 35664:return Nh;case 35665:return Oh;case 35666:return Fh;case 35674:return Bh;case 35675:return zh;case 35676:return Hh;case 5124:case 35670:return Gh;case 35667:case 35671:return Vh;case 35668:case 35672:return kh;case 35669:case 35673:return Wh;case 5125:return Xh;case 36294:return jh;case 36295:return qh;case 36296:return Yh;case 35678:case 36198:case 36298:case 36306:case 35682:return Zh;case 35679:case 36299:case 36307:return Jh;case 35680:case 36300:case 36308:case 36293:return Kh;case 36289:case 36303:case 36311:case 36292:return $h}})(t.type)}},Ua=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(n){switch(n){case 5126:return Qh;case 35664:return eu;case 35665:return tu;case 35666:return iu;case 35674:return nu;case 35675:return ru;case 35676:return su;case 5124:case 35670:return au;case 35667:case 35671:return ou;case 35668:case 35672:return lu;case 35669:case 35673:return cu;case 5125:return hu;case 36294:return uu;case 36295:return du;case 36296:return pu;case 35678:case 36198:case 36298:case 36306:case 35682:return mu;case 35679:case 36299:case 36307:return fu;case 35680:case 36300:case 36308:case 36293:return gu;case 36289:case 36303:case 36311:case 36292:return _u}})(t.type)}},Da=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(e,t[o.id],i)}}},da=/(\w+)(\])?(\[|\.)?/g;function Fl(r,e){r.seq.push(e),r.map[e.id]=e}function vu(r,e,t){let i=r.name,n=i.length;for(da.lastIndex=0;;){let s=da.exec(i),a=da.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===n){Fl(t,c===void 0?new Ia(o,r,e):new Ua(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new Da(o),Fl(t,h)),t=h}}}var An=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n);vu(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function Bl(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var yu=37297,xu=0;function zl(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),n=r.getShaderInfoLog(e).trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+(function(o,l){let c=o.split(`
`),h=[],d=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let p=d;p<u;p++){let g=p+1;h.push(`${g===l?">":" "} ${g}: ${c[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return n}function Mu(r,e){let t=(function(i){let n=Qe.getPrimaries(Qe.workingColorSpace),s=Qe.getPrimaries(i),a;switch(n===s?a="":n===Kr&&s===Jr?a="LinearDisplayP3ToLinearSRGB":n===Jr&&s===Kr&&(a="LinearSRGBToLinearDisplayP3"),i){case vi:case As:return[a,"LinearTransferOETF"];case gt:case yo:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[a,"LinearTransferOETF"]}})(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function bu(r,e){let t;switch(e){case qc:t="Linear";break;case Yc:t="Reinhard";break;case Zc:t="OptimizedCineon";break;case Jc:t="ACESFilmic";break;case $c:t="AgX";break;case Kc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function bn(r){return r!==""}function Hl(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gl(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Su=/^[ \t]*#include +<([\w\d./]+)>/gm;function Na(r){return r.replace(Su,Tu)}var Eu=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Tu(r,e){let t=Fe[e];if(t===void 0){let i=Eu.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Fe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Na(t)}var wu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vl(r){return r.replace(wu,Au)}function Au(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function kl(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ru(r,e,t,i){let n=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(C){let G="SHADOWMAP_TYPE_BASIC";return C.shadowMapType===tc?G="SHADOWMAP_TYPE_PCF":C.shadowMapType===Wc?G="SHADOWMAP_TYPE_PCF_SOFT":C.shadowMapType===fi&&(G="SHADOWMAP_TYPE_VSM"),G})(t),c=(function(C){let G="ENVMAP_TYPE_CUBE";if(C.envMap)switch(C.envMapMode){case Rn:case Cn:G="ENVMAP_TYPE_CUBE";break;case ws:G="ENVMAP_TYPE_CUBE_UV"}return G})(t),h=(function(C){let G="ENVMAP_MODE_REFLECTION";return C.envMap&&C.envMapMode===Cn&&(G="ENVMAP_MODE_REFRACTION"),G})(t),d=(function(C){let G="ENVMAP_BLENDING_NONE";if(C.envMap)switch(C.combine){case Ts:G="ENVMAP_BLENDING_MULTIPLY";break;case Xc:G="ENVMAP_BLENDING_MIX";break;case jc:G="ENVMAP_BLENDING_ADD"}return G})(t),u=(function(C){let G=C.envMapCubeUVHeight;if(G===null)return null;let k=Math.log2(G)-2,ae=1/G;return{texelWidth:1/(3*Math.max(Math.pow(2,k),112)),texelHeight:ae,maxMip:k}})(t),p=t.isWebGL2?"":(function(C){return[C.extensionDerivatives||C.envMapCubeUVHeight||C.bumpMap||C.normalMapTangentSpace||C.clearcoatNormalMap||C.flatShading||C.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(C.extensionFragDepth||C.logarithmicDepthBuffer)&&C.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",C.extensionDrawBuffers&&C.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(C.extensionShaderTextureLOD||C.envMap||C.transmission)&&C.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(bn).join(`
`)})(t),g=(function(C){return[C.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(bn).join(`
`)})(t),_=(function(C){let G=[];for(let k in C){let ae=C[k];ae!==!1&&G.push("#define "+k+" "+ae)}return G.join(`
`)})(s),m=n.createProgram(),y,f,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(bn).join(`
`),y.length>0&&(y+=`
`),f=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(bn).join(`
`),f.length>0&&(f+=`
`)):(y=[kl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bn).join(`
`),f=[p,kl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?Fe.tonemapping_pars_fragment:"",t.toneMapping!==Ii?bu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,Mu("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bn).join(`
`)),a=Na(a),a=Hl(a,t),a=Gl(a,t),o=Na(o),o=Hl(o,t),o=Gl(o,t),a=Vl(a),o=Vl(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,y=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=v+y+a,w=v+f+o,x=Bl(n,n.VERTEX_SHADER,M),b=Bl(n,n.FRAGMENT_SHADER,w);function P(C){if(r.debug.checkShaderErrors){let G=n.getProgramInfoLog(m).trim(),k=n.getShaderInfoLog(x).trim(),ae=n.getShaderInfoLog(b).trim(),ue=!0,ne=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(ue=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,m,x,b);else{let Z=zl(n,x,"vertex"),re=zl(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Program Info Log: `+G+`
`+Z+`
`+re)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):k!==""&&ae!==""||(ne=!1);ne&&(C.diagnostics={runnable:ue,programLog:G,vertexShader:{log:k,prefix:y},fragmentShader:{log:ae,prefix:f}})}n.deleteShader(x),n.deleteShader(b),L=new An(n,m),D=(function(G,k){let ae={},ue=G.getProgramParameter(k,G.ACTIVE_ATTRIBUTES);for(let ne=0;ne<ue;ne++){let Z=G.getActiveAttrib(k,ne),re=Z.name,W=1;Z.type===G.FLOAT_MAT2&&(W=2),Z.type===G.FLOAT_MAT3&&(W=3),Z.type===G.FLOAT_MAT4&&(W=4),ae[re]={type:Z.type,location:G.getAttribLocation(k,re),locationSize:W}}return ae})(n,m)}let L,D;n.attachShader(m,x),n.attachShader(m,b),t.index0AttributeName!==void 0?n.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m),this.getUniforms=function(){return L===void 0&&P(this),L},this.getAttributes=function(){return D===void 0&&P(this),D};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=n.getProgramParameter(m,yu)),z},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xu++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=b,this}var Cu=0,Oa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Fa(e),t.set(e,i)),i}},Fa=class{constructor(e){this.id=Cu++,this.code=e,this.usedTimes=0}};function Pu(r,e,t,i,n,s,a){let o=new ss,l=new Oa,c=[],h=n.isWebGL2,d=n.logarithmicDepthBuffer,u=n.vertexTextures,p=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(m){return m===0?"uv":`uv${m}`}return{getParameters:function(m,y,f,v,M){let w=v.fog,x=M.geometry,b=m.isMeshStandardMaterial?v.environment:null,P=(m.isMeshStandardMaterial?t:e).get(m.envMap||b),L=P&&P.mapping===ws?P.image.height:null,D=g[m.type];m.precision!==null&&(p=n.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let z=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,C=z!==void 0?z.length:0,G,k,ae,ue,ne=0;if(x.morphAttributes.position!==void 0&&(ne=1),x.morphAttributes.normal!==void 0&&(ne=2),x.morphAttributes.color!==void 0&&(ne=3),D){let he=ii[D];G=he.vertexShader,k=he.fragmentShader}else G=m.vertexShader,k=m.fragmentShader,l.update(m),ae=l.getVertexShaderID(m),ue=l.getFragmentShaderID(m);let Z=r.getRenderTarget(),re=M.isInstancedMesh===!0,W=M.isBatchedMesh===!0,$=!!m.map,ge=!!m.matcap,T=!!P,E=!!m.aoMap,H=!!m.lightMap,J=!!m.bumpMap,U=!!m.normalMap,Y=!!m.displacementMap,O=!!m.emissiveMap,F=!!m.metalnessMap,V=!!m.roughnessMap,te=m.anisotropy>0,Q=m.clearcoat>0,S=m.iridescence>0,se=m.sheen>0,X=m.transmission>0,j=te&&!!m.anisotropyMap,oe=Q&&!!m.clearcoatMap,fe=Q&&!!m.clearcoatNormalMap,ve=Q&&!!m.clearcoatRoughnessMap,xe=S&&!!m.iridescenceMap,Ae=S&&!!m.iridescenceThicknessMap,Me=se&&!!m.sheenColorMap,be=se&&!!m.sheenRoughnessMap,Ue=!!m.specularMap,rt=!!m.specularColorMap,Se=!!m.specularIntensityMap,Ge=X&&!!m.transmissionMap,Ve=X&&!!m.thicknessMap,Ei=!!m.gradientMap,N=!!m.alphaMap,I=m.alphaTest>0,K=!!m.alphaHash,ye=!!m.extensions,Ee=!!x.attributes.uv1,B=!!x.attributes.uv2,Oe=!!x.attributes.uv3,me=Ii;return m.toneMapped&&(Z!==null&&Z.isXRRenderTarget!==!0||(me=r.toneMapping)),{isWebGL2:h,shaderID:D,shaderType:m.type,shaderName:m.name,vertexShader:G,fragmentShader:k,defines:m.defines,customVertexShaderID:ae,customFragmentShaderID:ue,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:W,instancing:re,instancingColor:re&&M.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:Z===null?r.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:vi,map:$,matcap:ge,envMap:T,envMapMode:T&&P.mapping,envMapCubeUVHeight:L,aoMap:E,lightMap:H,bumpMap:J,normalMap:U,displacementMap:u&&Y,emissiveMap:O,normalMapObjectSpace:U&&m.normalMapType===1,normalMapTangentSpace:U&&m.normalMapType===0,metalnessMap:F,roughnessMap:V,anisotropy:te,anisotropyMap:j,clearcoat:Q,clearcoatMap:oe,clearcoatNormalMap:fe,clearcoatRoughnessMap:ve,iridescence:S,iridescenceMap:xe,iridescenceThicknessMap:Ae,sheen:se,sheenColorMap:Me,sheenRoughnessMap:be,specularMap:Ue,specularColorMap:rt,specularIntensityMap:Se,transmission:X,transmissionMap:Ge,thicknessMap:Ve,gradientMap:Ei,opaque:m.transparent===!1&&m.blending===1,alphaMap:N,alphaTest:I,alphaHash:K,combine:m.combine,mapUv:$&&_(m.map.channel),aoMapUv:E&&_(m.aoMap.channel),lightMapUv:H&&_(m.lightMap.channel),bumpMapUv:J&&_(m.bumpMap.channel),normalMapUv:U&&_(m.normalMap.channel),displacementMapUv:Y&&_(m.displacementMap.channel),emissiveMapUv:O&&_(m.emissiveMap.channel),metalnessMapUv:F&&_(m.metalnessMap.channel),roughnessMapUv:V&&_(m.roughnessMap.channel),anisotropyMapUv:j&&_(m.anisotropyMap.channel),clearcoatMapUv:oe&&_(m.clearcoatMap.channel),clearcoatNormalMapUv:fe&&_(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&_(m.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&_(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&_(m.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&_(m.sheenColorMap.channel),sheenRoughnessMapUv:be&&_(m.sheenRoughnessMap.channel),specularMapUv:Ue&&_(m.specularMap.channel),specularColorMapUv:rt&&_(m.specularColorMap.channel),specularIntensityMapUv:Se&&_(m.specularIntensityMap.channel),transmissionMapUv:Ge&&_(m.transmissionMap.channel),thicknessMapUv:Ve&&_(m.thicknessMap.channel),alphaMapUv:N&&_(m.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(U||te),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,vertexUv1s:Ee,vertexUv2s:B,vertexUv3s:Oe,pointsUvs:M.isPoints===!0&&!!x.attributes.uv&&($||N),fog:!!w,useFog:m.fog===!0,fogExp2:w&&w.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:M.isSkinnedMesh===!0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:C,morphTextureStride:ne,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&f.length>0,shadowMapType:r.shadowMap.type,toneMapping:me,useLegacyLights:r._useLegacyLights,decodeVideoTexture:$&&m.map.isVideoTexture===!0&&Qe.getTransfer(m.map.colorSpace)===tt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===Dt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionDerivatives:ye&&m.extensions.derivatives===!0,extensionFragDepth:ye&&m.extensions.fragDepth===!0,extensionDrawBuffers:ye&&m.extensions.drawBuffers===!0,extensionShaderTextureLOD:ye&&m.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ye&&m.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()}},getProgramCacheKey:function(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let f in m.defines)y.push(f),y.push(m.defines[f]);return m.isRawShaderMaterial===!1&&((function(f,v){f.push(v.precision),f.push(v.outputColorSpace),f.push(v.envMapMode),f.push(v.envMapCubeUVHeight),f.push(v.mapUv),f.push(v.alphaMapUv),f.push(v.lightMapUv),f.push(v.aoMapUv),f.push(v.bumpMapUv),f.push(v.normalMapUv),f.push(v.displacementMapUv),f.push(v.emissiveMapUv),f.push(v.metalnessMapUv),f.push(v.roughnessMapUv),f.push(v.anisotropyMapUv),f.push(v.clearcoatMapUv),f.push(v.clearcoatNormalMapUv),f.push(v.clearcoatRoughnessMapUv),f.push(v.iridescenceMapUv),f.push(v.iridescenceThicknessMapUv),f.push(v.sheenColorMapUv),f.push(v.sheenRoughnessMapUv),f.push(v.specularMapUv),f.push(v.specularColorMapUv),f.push(v.specularIntensityMapUv),f.push(v.transmissionMapUv),f.push(v.thicknessMapUv),f.push(v.combine),f.push(v.fogExp2),f.push(v.sizeAttenuation),f.push(v.morphTargetsCount),f.push(v.morphAttributeCount),f.push(v.numDirLights),f.push(v.numPointLights),f.push(v.numSpotLights),f.push(v.numSpotLightMaps),f.push(v.numHemiLights),f.push(v.numRectAreaLights),f.push(v.numDirLightShadows),f.push(v.numPointLightShadows),f.push(v.numSpotLightShadows),f.push(v.numSpotLightShadowsWithMaps),f.push(v.numLightProbes),f.push(v.shadowMapType),f.push(v.toneMapping),f.push(v.numClippingPlanes),f.push(v.numClipIntersection),f.push(v.depthPacking)})(y,m),(function(f,v){o.disableAll(),v.isWebGL2&&o.enable(0),v.supportsVertexTextures&&o.enable(1),v.instancing&&o.enable(2),v.instancingColor&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),f.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.skinning&&o.enable(4),v.morphTargets&&o.enable(5),v.morphNormals&&o.enable(6),v.morphColors&&o.enable(7),v.premultipliedAlpha&&o.enable(8),v.shadowMapEnabled&&o.enable(9),v.useLegacyLights&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),f.push(o.mask)})(y,m),y.push(r.outputColorSpace)),y.push(m.customProgramCacheKey),y.join()},getUniforms:function(m){let y=g[m.type],f;if(y){let v=ii[y];f=fh.clone(v.uniforms)}else f=m.uniforms;return f},acquireProgram:function(m,y){let f;for(let v=0,M=c.length;v<M;v++){let w=c[v];if(w.cacheKey===y){f=w,++f.usedTimes;break}}return f===void 0&&(f=new Ru(r,y,m,s),c.push(f)),f},releaseProgram:function(m){if(--m.usedTimes==0){let y=c.indexOf(m);c[y]=c[c.length-1],c.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:c,dispose:function(){l.dispose()}}}function Lu(){let r=new WeakMap;return{get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,i){r.get(e)[t]=i},dispose:function(){r=new WeakMap}}}function Iu(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Wl(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Xl(){let r=[],e=0,t=[],i=[],n=[];function s(a,o,l,c,h,d){let u=r[e];return u===void 0?(u={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:d},r[e]=u):(u.id=a.id,u.object=a,u.geometry=o,u.material=l,u.groupOrder=c,u.renderOrder=a.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?i.push(u):l.transparent===!0?n.push(u):t.push(u)},unshift:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?i.unshift(u):l.transparent===!0?n.unshift(u):t.unshift(u)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Iu),i.length>1&&i.sort(o||Wl),n.length>1&&n.sort(o||Wl)}}}function Uu(){let r=new WeakMap;return{get:function(e,t){let i=r.get(e),n;return i===void 0?(n=new Xl,r.set(e,[n])):t>=i.length?(n=new Xl,i.push(n)):n=i[t],n},dispose:function(){r=new WeakMap}}}function Du(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new Te};break;case"SpotLight":t={position:new A,direction:new A,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new A,halfWidth:new A,halfHeight:new A}}return r[e.id]=t,t}}}var Nu=0;function Ou(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Fu(r,e){let t=new Du,i=(function(){let l={};return{get:function(c){if(l[c.id]!==void 0)return l[c.id];let h;switch(c.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3}}return l[c.id]=h,h}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new A);let s=new A,a=new Be,o=new Be;return{setup:function(l,c){let h=0,d=0,u=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let p=0,g=0,_=0,m=0,y=0,f=0,v=0,M=0,w=0,x=0,b=0;l.sort(Ou);let P=c===!0?Math.PI:1;for(let D=0,z=l.length;D<z;D++){let C=l[D],G=C.color,k=C.intensity,ae=C.distance,ue=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=G.r*k*P,d+=G.g*k*P,u+=G.b*k*P;else if(C.isLightProbe){for(let ne=0;ne<9;ne++)n.probe[ne].addScaledVector(C.sh.coefficients[ne],k);b++}else if(C.isDirectionalLight){let ne=t.get(C);if(ne.color.copy(C.color).multiplyScalar(C.intensity*P),C.castShadow){let Z=C.shadow,re=i.get(C);re.shadowBias=Z.bias,re.shadowNormalBias=Z.normalBias,re.shadowRadius=Z.radius,re.shadowMapSize=Z.mapSize,n.directionalShadow[p]=re,n.directionalShadowMap[p]=ue,n.directionalShadowMatrix[p]=C.shadow.matrix,f++}n.directional[p]=ne,p++}else if(C.isSpotLight){let ne=t.get(C);ne.position.setFromMatrixPosition(C.matrixWorld),ne.color.copy(G).multiplyScalar(k*P),ne.distance=ae,ne.coneCos=Math.cos(C.angle),ne.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),ne.decay=C.decay,n.spot[_]=ne;let Z=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,Z.updateMatrices(C),C.castShadow&&x++),n.spotLightMatrix[_]=Z.matrix,C.castShadow){let re=i.get(C);re.shadowBias=Z.bias,re.shadowNormalBias=Z.normalBias,re.shadowRadius=Z.radius,re.shadowMapSize=Z.mapSize,n.spotShadow[_]=re,n.spotShadowMap[_]=ue,M++}_++}else if(C.isRectAreaLight){let ne=t.get(C);ne.color.copy(G).multiplyScalar(k),ne.halfWidth.set(.5*C.width,0,0),ne.halfHeight.set(0,.5*C.height,0),n.rectArea[m]=ne,m++}else if(C.isPointLight){let ne=t.get(C);if(ne.color.copy(C.color).multiplyScalar(C.intensity*P),ne.distance=C.distance,ne.decay=C.decay,C.castShadow){let Z=C.shadow,re=i.get(C);re.shadowBias=Z.bias,re.shadowNormalBias=Z.normalBias,re.shadowRadius=Z.radius,re.shadowMapSize=Z.mapSize,re.shadowCameraNear=Z.camera.near,re.shadowCameraFar=Z.camera.far,n.pointShadow[g]=re,n.pointShadowMap[g]=ue,n.pointShadowMatrix[g]=C.shadow.matrix,v++}n.point[g]=ne,g++}else if(C.isHemisphereLight){let ne=t.get(C);ne.skyColor.copy(C.color).multiplyScalar(k*P),ne.groundColor.copy(C.groundColor).multiplyScalar(k*P),n.hemi[y]=ne,y++}}m>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let L=n.hash;L.directionalLength===p&&L.pointLength===g&&L.spotLength===_&&L.rectAreaLength===m&&L.hemiLength===y&&L.numDirectionalShadows===f&&L.numPointShadows===v&&L.numSpotShadows===M&&L.numSpotMaps===w&&L.numLightProbes===b||(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=y,n.directionalShadow.length=f,n.directionalShadowMap.length=f,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=f,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=M+w-x,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=b,L.directionalLength=p,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=y,L.numDirectionalShadows=f,L.numPointShadows=v,L.numSpotShadows=M,L.numSpotMaps=w,L.numLightProbes=b,n.version=Nu++)},setupView:function(l,c){let h=0,d=0,u=0,p=0,g=0,_=c.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){let f=l[m];if(f.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(f.matrixWorld),s.setFromMatrixPosition(f.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(_),h++}else if(f.isSpotLight){let v=n.spot[u];v.position.setFromMatrixPosition(f.matrixWorld),v.position.applyMatrix4(_),v.direction.setFromMatrixPosition(f.matrixWorld),s.setFromMatrixPosition(f.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(_),u++}else if(f.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(f.matrixWorld),v.position.applyMatrix4(_),o.identity(),a.copy(f.matrixWorld),a.premultiply(_),o.extractRotation(a),v.halfWidth.set(.5*f.width,0,0),v.halfHeight.set(0,.5*f.height,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(f.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(f.matrixWorld),v.position.applyMatrix4(_),d++}else if(f.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(f.matrixWorld),v.direction.transformDirection(_),g++}}},state:n}}function jl(r,e){let t=new Fu(r,e),i=[],n=[];return{init:function(){i.length=0,n.length=0},state:{lightsArray:i,shadowsArray:n,lights:t},setupLights:function(s){t.setup(i,s)},setupLightsView:function(s){t.setupView(i,s)},pushLight:function(s){i.push(s)},pushShadow:function(s){n.push(s)}}}function Bu(r,e){let t=new WeakMap;return{get:function(i,n=0){let s=t.get(i),a;return s===void 0?(a=new jl(r,e),t.set(i,[a])):n>=s.length?(a=new jl(r,e),s.push(a)):a=s[n],a},dispose:function(){t=new WeakMap}}}var Ba=class extends xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},za=class extends xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zu(r,e,t){let i=new Dn,n=new ce,s=new ce,a=new pt,o=new Ba({depthPacking:3201}),l=new za,c={},h=t.maxTextureSize,d={[Di]:Dt,[Dt]:Di,2:2},u=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new lt;g.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new pe(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tc;let y=this.type;function f(x,b){let P=e.update(_);u.defines.VSM_SAMPLES!==x.blurSamples&&(u.defines.VSM_SAMPLES=x.blurSamples,p.defines.VSM_SAMPLES=x.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new yi(n.x,n.y)),u.uniforms.shadow_pass.value=x.map.texture,u.uniforms.resolution.value=x.mapSize,u.uniforms.radius.value=x.radius,r.setRenderTarget(x.mapPass),r.clear(),r.renderBufferDirect(b,null,P,u,_,null),p.uniforms.shadow_pass.value=x.mapPass.texture,p.uniforms.resolution.value=x.mapSize,p.uniforms.radius.value=x.radius,r.setRenderTarget(x.map),r.clear(),r.renderBufferDirect(b,null,P,p,_,null)}function v(x,b,P,L){let D=null,z=P.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(z!==void 0)D=z;else if(D=P.isPointLight===!0?l:o,r.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let C=D.uuid,G=b.uuid,k=c[C];k===void 0&&(k={},c[C]=k);let ae=k[G];ae===void 0&&(ae=D.clone(),k[G]=ae,b.addEventListener("dispose",w)),D=ae}return D.visible=b.visible,D.wireframe=b.wireframe,D.side=L===fi?b.shadowSide!==null?b.shadowSide:b.side:b.shadowSide!==null?b.shadowSide:d[b.side],D.alphaMap=b.alphaMap,D.alphaTest=b.alphaTest,D.map=b.map,D.clipShadows=b.clipShadows,D.clippingPlanes=b.clippingPlanes,D.clipIntersection=b.clipIntersection,D.displacementMap=b.displacementMap,D.displacementScale=b.displacementScale,D.displacementBias=b.displacementBias,D.wireframeLinewidth=b.wireframeLinewidth,D.linewidth=b.linewidth,P.isPointLight===!0&&D.isMeshDistanceMaterial===!0&&(r.properties.get(D).light=P),D}function M(x,b,P,L,D){if(x.visible===!1)return;if(x.layers.test(b.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&D===fi)&&(!x.frustumCulled||i.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,x.matrixWorld);let C=e.update(x),G=x.material;if(Array.isArray(G)){let k=C.groups;for(let ae=0,ue=k.length;ae<ue;ae++){let ne=k[ae],Z=G[ne.materialIndex];if(Z&&Z.visible){let re=v(x,Z,L,D);x.onBeforeShadow(r,x,b,P,C,re,ne),r.renderBufferDirect(P,null,C,re,x,ne),x.onAfterShadow(r,x,b,P,C,re,ne)}}}else if(G.visible){let k=v(x,G,L,D);x.onBeforeShadow(r,x,b,P,C,k,null),r.renderBufferDirect(P,null,C,k,x,null),x.onAfterShadow(r,x,b,P,C,k,null)}}let z=x.children;for(let C=0,G=z.length;C<G;C++)M(z[C],b,P,L,D)}function w(x){x.target.removeEventListener("dispose",w);for(let b in c){let P=c[b],L=x.target.uuid;L in P&&(P[L].dispose(),delete P[L])}}this.render=function(x,b,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||x.length===0)return;let L=r.getRenderTarget(),D=r.getActiveCubeFace(),z=r.getActiveMipmapLevel(),C=r.state;C.setBlending(0),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let G=y!==fi&&this.type===fi,k=y===fi&&this.type!==fi;for(let ae=0,ue=x.length;ae<ue;ae++){let ne=x[ae],Z=ne.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;n.copy(Z.mapSize);let re=Z.getFrameExtents();if(n.multiply(re),s.copy(Z.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/re.x),n.x=s.x*re.x,Z.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/re.y),n.y=s.y*re.y,Z.mapSize.y=s.y)),Z.map===null||G===!0||k===!0){let $=this.type!==fi?{minFilter:Pt,magFilter:Pt}:{};Z.map!==null&&Z.map.dispose(),Z.map=new yi(n.x,n.y,$),Z.map.texture.name=ne.name+".shadowMap",Z.camera.updateProjectionMatrix()}r.setRenderTarget(Z.map),r.clear();let W=Z.getViewportCount();for(let $=0;$<W;$++){let ge=Z.getViewport($);a.set(s.x*ge.x,s.y*ge.y,s.x*ge.z,s.y*ge.w),C.viewport(a),Z.updateMatrices(ne,$),i=Z.getFrustum(),M(b,P,Z.camera,ne,this.type)}Z.isPointLightShadow!==!0&&this.type===fi&&f(Z,P),Z.needsUpdate=!1}y=this.type,m.needsUpdate=!1,r.setRenderTarget(L,D,z)}}function Hu(r,e,t){let i=t.isWebGL2,n=new function(){let S=!1,se=new pt,X=null,j=new pt(0,0,0,0);return{setMask:function(oe){X===oe||S||(r.colorMask(oe,oe,oe,oe),X=oe)},setLocked:function(oe){S=oe},setClear:function(oe,fe,ve,xe,Ae){Ae===!0&&(oe*=xe,fe*=xe,ve*=xe),se.set(oe,fe,ve,xe),j.equals(se)===!1&&(r.clearColor(oe,fe,ve,xe),j.copy(se))},reset:function(){S=!1,X=null,j.set(-1,0,0,0)}}},s=new function(){let S=!1,se=null,X=null,j=null;return{setTest:function(oe){oe?J(r.DEPTH_TEST):U(r.DEPTH_TEST)},setMask:function(oe){se===oe||S||(r.depthMask(oe),se=oe)},setFunc:function(oe){if(X!==oe){switch(oe){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}X=oe}},setLocked:function(oe){S=oe},setClear:function(oe){j!==oe&&(r.clearDepth(oe),j=oe)},reset:function(){S=!1,se=null,X=null,j=null}}},a=new function(){let S=!1,se=null,X=null,j=null,oe=null,fe=null,ve=null,xe=null,Ae=null;return{setTest:function(Me){S||(Me?J(r.STENCIL_TEST):U(r.STENCIL_TEST))},setMask:function(Me){se===Me||S||(r.stencilMask(Me),se=Me)},setFunc:function(Me,be,Ue){X===Me&&j===be&&oe===Ue||(r.stencilFunc(Me,be,Ue),X=Me,j=be,oe=Ue)},setOp:function(Me,be,Ue){fe===Me&&ve===be&&xe===Ue||(r.stencilOp(Me,be,Ue),fe=Me,ve=be,xe=Ue)},setLocked:function(Me){S=Me},setClear:function(Me){Ae!==Me&&(r.clearStencil(Me),Ae=Me)},reset:function(){S=!1,se=null,X=null,j=null,oe=null,fe=null,ve=null,xe=null,Ae=null}}},o=new WeakMap,l=new WeakMap,c={},h={},d=new WeakMap,u=[],p=null,g=!1,_=null,m=null,y=null,f=null,v=null,M=null,w=null,x=new Te(0,0,0),b=0,P=!1,L=null,D=null,z=null,C=null,G=null,k=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ae=!1,ue=0,ne=r.getParameter(r.VERSION);ne.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(ne)[1]),ae=ue>=1):ne.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),ae=ue>=2);let Z=null,re={},W=r.getParameter(r.SCISSOR_BOX),$=r.getParameter(r.VIEWPORT),ge=new pt().fromArray(W),T=new pt().fromArray($);function E(S,se,X,j){let oe=new Uint8Array(4),fe=r.createTexture();r.bindTexture(S,fe),r.texParameteri(S,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(S,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ve=0;ve<X;ve++)!i||S!==r.TEXTURE_3D&&S!==r.TEXTURE_2D_ARRAY?r.texImage2D(se+ve,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,oe):r.texImage3D(se,0,r.RGBA,1,1,j,0,r.RGBA,r.UNSIGNED_BYTE,oe);return fe}let H={};function J(S){c[S]!==!0&&(r.enable(S),c[S]=!0)}function U(S){c[S]!==!1&&(r.disable(S),c[S]=!1)}H[r.TEXTURE_2D]=E(r.TEXTURE_2D,r.TEXTURE_2D,1),H[r.TEXTURE_CUBE_MAP]=E(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(H[r.TEXTURE_2D_ARRAY]=E(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),H[r.TEXTURE_3D]=E(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),n.setClear(0,0,0,1),s.setClear(1),a.setClear(0),J(r.DEPTH_TEST),s.setFunc(3),V(!1),te(1),J(r.CULL_FACE),F(0);let Y={[ji]:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};if(i)Y[103]=r.MIN,Y[104]=r.MAX;else{let S=e.get("EXT_blend_minmax");S!==null&&(Y[103]=S.MIN_EXT,Y[104]=S.MAX_EXT)}let O={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,[ya]:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,[xa]:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function F(S,se,X,j,oe,fe,ve,xe,Ae,Me){if(S!==0){if(g===!1&&(J(r.BLEND),g=!0),S===5)oe=oe||se,fe=fe||X,ve=ve||j,se===m&&oe===v||(r.blendEquationSeparate(Y[se],Y[oe]),m=se,v=oe),X===y&&j===f&&fe===M&&ve===w||(r.blendFuncSeparate(O[X],O[j],O[fe],O[ve]),y=X,f=j,M=fe,w=ve),xe.equals(x)!==!1&&Ae===b||(r.blendColor(xe.r,xe.g,xe.b,Ae),x.copy(xe),b=Ae),_=S,P=!1;else if(S!==_||Me!==P){if(m===ji&&v===ji||(r.blendEquation(r.FUNC_ADD),m=ji,v=ji),Me)switch(S){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}y=null,f=null,M=null,w=null,x.set(0,0,0),b=0,_=S,P=Me}}else g===!0&&(U(r.BLEND),g=!1)}function V(S){L!==S&&(S?r.frontFace(r.CW):r.frontFace(r.CCW),L=S)}function te(S){S!==0?(J(r.CULL_FACE),S!==D&&(S===1?r.cullFace(r.BACK):S===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):U(r.CULL_FACE),D=S}function Q(S,se,X){S?(J(r.POLYGON_OFFSET_FILL),C===se&&G===X||(r.polygonOffset(se,X),C=se,G=X)):U(r.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:s,stencil:a},enable:J,disable:U,bindFramebuffer:function(S,se){return h[S]!==se&&(r.bindFramebuffer(S,se),h[S]=se,i&&(S===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=se),S===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=se)),!0)},drawBuffers:function(S,se){let X=u,j=!1;if(S)if(X=d.get(se),X===void 0&&(X=[],d.set(se,X)),S.isWebGLMultipleRenderTargets){let oe=S.texture;if(X.length!==oe.length||X[0]!==r.COLOR_ATTACHMENT0){for(let fe=0,ve=oe.length;fe<ve;fe++)X[fe]=r.COLOR_ATTACHMENT0+fe;X.length=oe.length,j=!0}}else X[0]!==r.COLOR_ATTACHMENT0&&(X[0]=r.COLOR_ATTACHMENT0,j=!0);else X[0]!==r.BACK&&(X[0]=r.BACK,j=!0);j&&(t.isWebGL2?r.drawBuffers(X):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(X))},useProgram:function(S){return p!==S&&(r.useProgram(S),p=S,!0)},setBlending:F,setMaterial:function(S,se){S.side===2?U(r.CULL_FACE):J(r.CULL_FACE);let X=S.side===Dt;se&&(X=!X),V(X),S.blending===1&&S.transparent===!1?F(0):F(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),s.setFunc(S.depthFunc),s.setTest(S.depthTest),s.setMask(S.depthWrite),n.setMask(S.colorWrite);let j=S.stencilWrite;a.setTest(j),j&&(a.setMask(S.stencilWriteMask),a.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),a.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),Q(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?J(r.SAMPLE_ALPHA_TO_COVERAGE):U(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:V,setCullFace:te,setLineWidth:function(S){S!==z&&(ae&&r.lineWidth(S),z=S)},setPolygonOffset:Q,setScissorTest:function(S){S?J(r.SCISSOR_TEST):U(r.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=r.TEXTURE0+k-1),Z!==S&&(r.activeTexture(S),Z=S)},bindTexture:function(S,se,X){X===void 0&&(X=Z===null?r.TEXTURE0+k-1:Z);let j=re[X];j===void 0&&(j={type:void 0,texture:void 0},re[X]=j),j.type===S&&j.texture===se||(Z!==X&&(r.activeTexture(X),Z=X),r.bindTexture(S,se||H[S]),j.type=S,j.texture=se)},unbindTexture:function(){let S=re[Z];S!==void 0&&S.type!==void 0&&(r.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,se){let X=l.get(se);X===void 0&&(X=new WeakMap,l.set(se,X));let j=X.get(S);j===void 0&&(j=r.getUniformBlockIndex(se,S.name),X.set(S,j))},uniformBlockBinding:function(S,se){let X=l.get(se).get(S);o.get(se)!==X&&(r.uniformBlockBinding(se,X,S.__bindingPointIndex),o.set(se,X))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){ge.equals(S)===!1&&(r.scissor(S.x,S.y,S.z,S.w),ge.copy(S))},viewport:function(S){T.equals(S)===!1&&(r.viewport(S.x,S.y,S.z,S.w),T.copy(S))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),i===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},Z=null,re={},h={},d=new WeakMap,u=[],p=null,g=!1,_=null,m=null,y=null,f=null,v=null,M=null,w=null,x=new Te(0,0,0),b=0,P=!1,L=null,D=null,z=null,C=null,G=null,ge.set(0,0,r.canvas.width,r.canvas.height),T.set(0,0,r.canvas.width,r.canvas.height),n.reset(),s.reset(),a.reset()}}}function Gu(r,e,t,i,n,s,a){let o=n.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,E){return p?new OffscreenCanvas(T,E):es("canvas")}function _(T,E,H,J){let U=1;if((T.width>J||T.height>J)&&(U=J/Math.max(T.width,T.height)),U<1||E===!0){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){let Y=E?Qr:Math.floor,O=Y(U*T.width),F=Y(U*T.height);d===void 0&&(d=g(O,F));let V=H?g(O,F):d;return V.width=O,V.height=F,V.getContext("2d").drawImage(T,0,0,O,F),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+O+"x"+F+")."),V}return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T}return T}function m(T){return Aa(T.width)&&Aa(T.height)}function y(T,E){return T.generateMipmaps&&E&&T.minFilter!==Pt&&T.minFilter!==Kt}function f(T){r.generateMipmap(T)}function v(T,E,H,J,U=!1){if(o===!1)return E;if(T!==null){if(r[T]!==void 0)return r[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Y=E;if(E===r.RED&&(H===r.FLOAT&&(Y=r.R32F),H===r.HALF_FLOAT&&(Y=r.R16F),H===r.UNSIGNED_BYTE&&(Y=r.R8)),E===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(Y=r.R8UI),H===r.UNSIGNED_SHORT&&(Y=r.R16UI),H===r.UNSIGNED_INT&&(Y=r.R32UI),H===r.BYTE&&(Y=r.R8I),H===r.SHORT&&(Y=r.R16I),H===r.INT&&(Y=r.R32I)),E===r.RG&&(H===r.FLOAT&&(Y=r.RG32F),H===r.HALF_FLOAT&&(Y=r.RG16F),H===r.UNSIGNED_BYTE&&(Y=r.RG8)),E===r.RGBA){let O=U?Zr:Qe.getTransfer(J);H===r.FLOAT&&(Y=r.RGBA32F),H===r.HALF_FLOAT&&(Y=r.RGBA16F),H===r.UNSIGNED_BYTE&&(Y=O===tt?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT_4_4_4_4&&(Y=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(Y=r.RGB5_A1)}return Y!==r.R16F&&Y!==r.R32F&&Y!==r.RG16F&&Y!==r.RG32F&&Y!==r.RGBA16F&&Y!==r.RGBA32F||e.get("EXT_color_buffer_float"),Y}function M(T,E,H){return y(T,H)===!0||T.isFramebufferTexture&&T.minFilter!==Pt&&T.minFilter!==Kt?Math.log2(Math.max(E.width,E.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?E.mipmaps.length:1}function w(T){return T===Pt||T===Io||T===Bs?r.NEAREST:r.LINEAR}function x(T){let E=T.target;E.removeEventListener("dispose",x),(function(H){let J=i.get(H);if(J.__webglInit===void 0)return;let U=H.source,Y=u.get(U);if(Y){let O=Y[J.__cacheKey];O.usedTimes--,O.usedTimes===0&&P(H),Object.keys(Y).length===0&&u.delete(U)}i.remove(H)})(E),E.isVideoTexture&&h.delete(E)}function b(T){let E=T.target;E.removeEventListener("dispose",b),(function(H){let J=H.texture,U=i.get(H),Y=i.get(J);if(Y.__webglTexture!==void 0&&(r.deleteTexture(Y.__webglTexture),a.memory.textures--),H.depthTexture&&H.depthTexture.dispose(),H.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(U.__webglFramebuffer[O]))for(let F=0;F<U.__webglFramebuffer[O].length;F++)r.deleteFramebuffer(U.__webglFramebuffer[O][F]);else r.deleteFramebuffer(U.__webglFramebuffer[O]);U.__webglDepthbuffer&&r.deleteRenderbuffer(U.__webglDepthbuffer[O])}else{if(Array.isArray(U.__webglFramebuffer))for(let O=0;O<U.__webglFramebuffer.length;O++)r.deleteFramebuffer(U.__webglFramebuffer[O]);else r.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&r.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&r.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let O=0;O<U.__webglColorRenderbuffer.length;O++)U.__webglColorRenderbuffer[O]&&r.deleteRenderbuffer(U.__webglColorRenderbuffer[O]);U.__webglDepthRenderbuffer&&r.deleteRenderbuffer(U.__webglDepthRenderbuffer)}if(H.isWebGLMultipleRenderTargets)for(let O=0,F=J.length;O<F;O++){let V=i.get(J[O]);V.__webglTexture&&(r.deleteTexture(V.__webglTexture),a.memory.textures--),i.remove(J[O])}i.remove(J),i.remove(H)})(E)}function P(T){let E=i.get(T);r.deleteTexture(E.__webglTexture);let H=T.source;delete u.get(H)[E.__cacheKey],a.memory.textures--}let L=0;function D(T,E){let H=i.get(T);if(T.isVideoTexture&&(function(J){let U=a.render.frame;h.get(J)!==U&&(h.set(J,U),J.update())})(T),T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){let J=T.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(J.complete!==!1)return void ue(H,T,E);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+E)}let z={[Sa]:r.REPEAT,[_i]:r.CLAMP_TO_EDGE,[Ea]:r.MIRRORED_REPEAT},C={[Pt]:r.NEAREST,[Io]:r.NEAREST_MIPMAP_NEAREST,[Bs]:r.NEAREST_MIPMAP_LINEAR,[Kt]:r.LINEAR,[Qc]:r.LINEAR_MIPMAP_NEAREST,[jr]:r.LINEAR_MIPMAP_LINEAR},G={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function k(T,E,H){if(H?(r.texParameteri(T,r.TEXTURE_WRAP_S,z[E.wrapS]),r.texParameteri(T,r.TEXTURE_WRAP_T,z[E.wrapT]),T!==r.TEXTURE_3D&&T!==r.TEXTURE_2D_ARRAY||r.texParameteri(T,r.TEXTURE_WRAP_R,z[E.wrapR]),r.texParameteri(T,r.TEXTURE_MAG_FILTER,C[E.magFilter]),r.texParameteri(T,r.TEXTURE_MIN_FILTER,C[E.minFilter])):(r.texParameteri(T,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(T,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),T!==r.TEXTURE_3D&&T!==r.TEXTURE_2D_ARRAY||r.texParameteri(T,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),E.wrapS===_i&&E.wrapT===_i||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(T,r.TEXTURE_MAG_FILTER,w(E.magFilter)),r.texParameteri(T,r.TEXTURE_MIN_FILTER,w(E.minFilter)),E.minFilter!==Pt&&E.minFilter!==Kt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(r.texParameteri(T,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(T,r.TEXTURE_COMPARE_FUNC,G[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let J=e.get("EXT_texture_filter_anisotropic");if(E.magFilter===Pt||E.minFilter!==Bs&&E.minFilter!==jr||E.type===Li&&e.has("OES_texture_float_linear")===!1||o===!1&&E.type===ir&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||i.get(E).__currentAnisotropy)&&(r.texParameterf(T,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy)}}function ae(T,E){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,E.addEventListener("dispose",x));let J=E.source,U=u.get(J);U===void 0&&(U={},u.set(J,U));let Y=(function(O){let F=[];return F.push(O.wrapS),F.push(O.wrapT),F.push(O.wrapR||0),F.push(O.magFilter),F.push(O.minFilter),F.push(O.anisotropy),F.push(O.internalFormat),F.push(O.format),F.push(O.type),F.push(O.generateMipmaps),F.push(O.premultiplyAlpha),F.push(O.flipY),F.push(O.unpackAlignment),F.push(O.colorSpace),F.join()})(E);if(Y!==T.__cacheKey){U[Y]===void 0&&(U[Y]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,H=!0),U[Y].usedTimes++;let O=U[T.__cacheKey];O!==void 0&&(U[T.__cacheKey].usedTimes--,O.usedTimes===0&&P(E)),T.__cacheKey=Y,T.__webglTexture=U[Y].texture}return H}function ue(T,E,H){let J=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=r.TEXTURE_3D);let U=ae(T,E),Y=E.source;t.bindTexture(J,T.__webglTexture,r.TEXTURE0+H);let O=i.get(Y);if(Y.version!==O.__version||U===!0){t.activeTexture(r.TEXTURE0+H);let F=Qe.getPrimaries(Qe.workingColorSpace),V=E.colorSpace===ri?null:Qe.getPrimaries(E.colorSpace),te=E.colorSpace===ri||F===V?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let Q=(function(be){return!o&&(be.wrapS!==_i||be.wrapT!==_i||be.minFilter!==Pt&&be.minFilter!==Kt)})(E)&&m(E.image)===!1,S=_(E.image,Q,!1,n.maxTextureSize);S=ge(E,S);let se=m(S)||o,X=s.convert(E.format,E.colorSpace),j,oe=s.convert(E.type),fe=v(E.internalFormat,X,oe,E.colorSpace,E.isVideoTexture);k(J,E,se);let ve=E.mipmaps,xe=o&&E.isVideoTexture!==!0&&fe!==cc,Ae=O.__version===void 0||U===!0,Me=M(E,S,se);if(E.isDepthTexture)fe=r.DEPTH_COMPONENT,o?fe=E.type===Li?r.DEPTH_COMPONENT32F:E.type===Pi?r.DEPTH_COMPONENT24:E.type===Ki?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT16:E.type===Li&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===$i&&fe===r.DEPTH_COMPONENT&&E.type!==vo&&E.type!==Pi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=Pi,oe=s.convert(E.type)),E.format===Pn&&fe===r.DEPTH_COMPONENT&&(fe=r.DEPTH_STENCIL,E.type!==Ki&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=Ki,oe=s.convert(E.type))),Ae&&(xe?t.texStorage2D(r.TEXTURE_2D,1,fe,S.width,S.height):t.texImage2D(r.TEXTURE_2D,0,fe,S.width,S.height,0,X,oe,null));else if(E.isDataTexture)if(ve.length>0&&se){xe&&Ae&&t.texStorage2D(r.TEXTURE_2D,Me,fe,ve[0].width,ve[0].height);for(let be=0,Ue=ve.length;be<Ue;be++)j=ve[be],xe?t.texSubImage2D(r.TEXTURE_2D,be,0,0,j.width,j.height,X,oe,j.data):t.texImage2D(r.TEXTURE_2D,be,fe,j.width,j.height,0,X,oe,j.data);E.generateMipmaps=!1}else xe?(Ae&&t.texStorage2D(r.TEXTURE_2D,Me,fe,S.width,S.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,S.width,S.height,X,oe,S.data)):t.texImage2D(r.TEXTURE_2D,0,fe,S.width,S.height,0,X,oe,S.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){xe&&Ae&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Me,fe,ve[0].width,ve[0].height,S.depth);for(let be=0,Ue=ve.length;be<Ue;be++)j=ve[be],E.format!==ni?X!==null?xe?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,be,0,0,0,j.width,j.height,S.depth,X,j.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,be,fe,j.width,j.height,S.depth,0,j.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?t.texSubImage3D(r.TEXTURE_2D_ARRAY,be,0,0,0,j.width,j.height,S.depth,X,oe,j.data):t.texImage3D(r.TEXTURE_2D_ARRAY,be,fe,j.width,j.height,S.depth,0,X,oe,j.data)}else{xe&&Ae&&t.texStorage2D(r.TEXTURE_2D,Me,fe,ve[0].width,ve[0].height);for(let be=0,Ue=ve.length;be<Ue;be++)j=ve[be],E.format!==ni?X!==null?xe?t.compressedTexSubImage2D(r.TEXTURE_2D,be,0,0,j.width,j.height,X,j.data):t.compressedTexImage2D(r.TEXTURE_2D,be,fe,j.width,j.height,0,j.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?t.texSubImage2D(r.TEXTURE_2D,be,0,0,j.width,j.height,X,oe,j.data):t.texImage2D(r.TEXTURE_2D,be,fe,j.width,j.height,0,X,oe,j.data)}else if(E.isDataArrayTexture)xe?(Ae&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Me,fe,S.width,S.height,S.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,S.width,S.height,S.depth,X,oe,S.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,fe,S.width,S.height,S.depth,0,X,oe,S.data);else if(E.isData3DTexture)xe?(Ae&&t.texStorage3D(r.TEXTURE_3D,Me,fe,S.width,S.height,S.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,S.width,S.height,S.depth,X,oe,S.data)):t.texImage3D(r.TEXTURE_3D,0,fe,S.width,S.height,S.depth,0,X,oe,S.data);else if(E.isFramebufferTexture){if(Ae)if(xe)t.texStorage2D(r.TEXTURE_2D,Me,fe,S.width,S.height);else{let be=S.width,Ue=S.height;for(let rt=0;rt<Me;rt++)t.texImage2D(r.TEXTURE_2D,rt,fe,be,Ue,0,X,oe,null),be>>=1,Ue>>=1}}else if(ve.length>0&&se){xe&&Ae&&t.texStorage2D(r.TEXTURE_2D,Me,fe,ve[0].width,ve[0].height);for(let be=0,Ue=ve.length;be<Ue;be++)j=ve[be],xe?t.texSubImage2D(r.TEXTURE_2D,be,0,0,X,oe,j):t.texImage2D(r.TEXTURE_2D,be,fe,X,oe,j);E.generateMipmaps=!1}else xe?(Ae&&t.texStorage2D(r.TEXTURE_2D,Me,fe,S.width,S.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,X,oe,S)):t.texImage2D(r.TEXTURE_2D,0,fe,X,oe,S);y(E,se)&&f(J),O.__version=Y.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function ne(T,E,H,J,U,Y){let O=s.convert(H.format,H.colorSpace),F=s.convert(H.type),V=v(H.internalFormat,O,F,H.colorSpace);if(!i.get(E).__hasExternalTextures){let te=Math.max(1,E.width>>Y),Q=Math.max(1,E.height>>Y);U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?t.texImage3D(U,Y,V,te,Q,E.depth,0,O,F,null):t.texImage2D(U,Y,V,te,Q,0,O,F,null)}t.bindFramebuffer(r.FRAMEBUFFER,T),$(E)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,J,U,i.get(H).__webglTexture,0,W(E)):(U===r.TEXTURE_2D||U>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,J,U,i.get(H).__webglTexture,Y),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Z(T,E,H){if(r.bindRenderbuffer(r.RENDERBUFFER,T),E.depthBuffer&&!E.stencilBuffer){let J=o===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(H||$(E)){let U=E.depthTexture;U&&U.isDepthTexture&&(U.type===Li?J=r.DEPTH_COMPONENT32F:U.type===Pi&&(J=r.DEPTH_COMPONENT24));let Y=W(E);$(E)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Y,J,E.width,E.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,Y,J,E.width,E.height)}else r.renderbufferStorage(r.RENDERBUFFER,J,E.width,E.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,T)}else if(E.depthBuffer&&E.stencilBuffer){let J=W(E);H&&$(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,J,r.DEPTH24_STENCIL8,E.width,E.height):$(E)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,J,r.DEPTH24_STENCIL8,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,T)}else{let J=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let U=0;U<J.length;U++){let Y=J[U],O=s.convert(Y.format,Y.colorSpace),F=s.convert(Y.type),V=v(Y.internalFormat,O,F,Y.colorSpace),te=W(E);H&&$(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,te,V,E.width,E.height):$(E)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,te,V,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,V,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function re(T){let E=i.get(T),H=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!E.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");(function(J,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,J),!U.depthTexture||!U.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(U.depthTexture).__webglTexture&&U.depthTexture.image.width===U.width&&U.depthTexture.image.height===U.height||(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),D(U.depthTexture,0);let Y=i.get(U.depthTexture).__webglTexture,O=W(U);if(U.depthTexture.format===$i)$(U)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Y,0,O):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Y,0);else{if(U.depthTexture.format!==Pn)throw new Error("Unknown depthTexture format");$(U)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Y,0,O):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Y,0)}})(E.__webglFramebuffer,T)}else if(H){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]=r.createRenderbuffer(),Z(E.__webglDepthbuffer[J],T,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=r.createRenderbuffer(),Z(E.__webglDepthbuffer,T,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function W(T){return Math.min(n.maxSamples,T.samples)}function $(T){let E=i.get(T);return o&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ge(T,E){let H=T.colorSpace,J=T.format,U=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===Ta||H!==vi&&H!==ri&&(Qe.getTransfer(H)===tt?o===!1?e.has("EXT_sRGB")===!0&&J===ni?(T.format=Ta,T.minFilter=Kt,T.generateMipmaps=!1):E=ts.sRGBToLinear(E):J===ni&&U===Ji||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),E}this.allocateTextureUnit=function(){let T=L;return T>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+n.maxTextures),L+=1,T},this.resetTextureUnits=function(){L=0},this.setTexture2D=D,this.setTexture2DArray=function(T,E){let H=i.get(T);T.version>0&&H.__version!==T.version?ue(H,T,E):t.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+E)},this.setTexture3D=function(T,E){let H=i.get(T);T.version>0&&H.__version!==T.version?ue(H,T,E):t.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+E)},this.setTextureCube=function(T,E){let H=i.get(T);T.version>0&&H.__version!==T.version?(function(J,U,Y){if(U.image.length!==6)return;let O=ae(J,U),F=U.source;t.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture,r.TEXTURE0+Y);let V=i.get(F);if(F.version!==V.__version||O===!0){t.activeTexture(r.TEXTURE0+Y);let te=Qe.getPrimaries(Qe.workingColorSpace),Q=U.colorSpace===ri?null:Qe.getPrimaries(U.colorSpace),S=U.colorSpace===ri||te===Q?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,U.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,U.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,S);let se=U.isCompressedTexture||U.image[0].isCompressedTexture,X=U.image[0]&&U.image[0].isDataTexture,j=[];for(let Se=0;Se<6;Se++)j[Se]=se||X?X?U.image[Se].image:U.image[Se]:_(U.image[Se],!1,!0,n.maxCubemapSize),j[Se]=ge(U,j[Se]);let oe=j[0],fe=m(oe)||o,ve=s.convert(U.format,U.colorSpace),xe=s.convert(U.type),Ae=v(U.internalFormat,ve,xe,U.colorSpace),Me=o&&U.isVideoTexture!==!0,be=V.__version===void 0||O===!0,Ue,rt=M(U,oe,fe);if(k(r.TEXTURE_CUBE_MAP,U,fe),se){Me&&be&&t.texStorage2D(r.TEXTURE_CUBE_MAP,rt,Ae,oe.width,oe.height);for(let Se=0;Se<6;Se++){Ue=j[Se].mipmaps;for(let Ge=0;Ge<Ue.length;Ge++){let Ve=Ue[Ge];U.format!==ni?ve!==null?Me?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ge,0,0,Ve.width,Ve.height,ve,Ve.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ge,Ae,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ge,0,0,Ve.width,Ve.height,ve,xe,Ve.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ge,Ae,Ve.width,Ve.height,0,ve,xe,Ve.data)}}}else{Ue=U.mipmaps,Me&&be&&(Ue.length>0&&rt++,t.texStorage2D(r.TEXTURE_CUBE_MAP,rt,Ae,j[0].width,j[0].height));for(let Se=0;Se<6;Se++)if(X){Me?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,j[Se].width,j[Se].height,ve,xe,j[Se].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Ae,j[Se].width,j[Se].height,0,ve,xe,j[Se].data);for(let Ge=0;Ge<Ue.length;Ge++){let Ve=Ue[Ge].image[Se].image;Me?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ge+1,0,0,Ve.width,Ve.height,ve,xe,Ve.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ge+1,Ae,Ve.width,Ve.height,0,ve,xe,Ve.data)}}else{Me?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ve,xe,j[Se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Ae,ve,xe,j[Se]);for(let Ge=0;Ge<Ue.length;Ge++){let Ve=Ue[Ge];Me?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ge+1,0,0,ve,xe,Ve.image[Se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ge+1,Ae,ve,xe,Ve.image[Se])}}}y(U,fe)&&f(r.TEXTURE_CUBE_MAP),V.__version=F.version,U.onUpdate&&U.onUpdate(U)}J.__version=U.version})(H,T,E):t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+E)},this.rebindTextures=function(T,E,H){let J=i.get(T);E!==void 0&&ne(J.__webglFramebuffer,T,T.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&re(T)},this.setupRenderTarget=function(T){let E=T.texture,H=i.get(T),J=i.get(E);T.addEventListener("dispose",b),T.isWebGLMultipleRenderTargets!==!0&&(J.__webglTexture===void 0&&(J.__webglTexture=r.createTexture()),J.__version=E.version,a.memory.textures++);let U=T.isWebGLCubeRenderTarget===!0,Y=T.isWebGLMultipleRenderTargets===!0,O=m(T)||o;if(U){H.__webglFramebuffer=[];for(let F=0;F<6;F++)if(o&&E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer[F]=[];for(let V=0;V<E.mipmaps.length;V++)H.__webglFramebuffer[F][V]=r.createFramebuffer()}else H.__webglFramebuffer[F]=r.createFramebuffer()}else{if(o&&E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer=[];for(let F=0;F<E.mipmaps.length;F++)H.__webglFramebuffer[F]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(Y)if(n.drawBuffers){let F=T.texture;for(let V=0,te=F.length;V<te;V++){let Q=i.get(F[V]);Q.__webglTexture===void 0&&(Q.__webglTexture=r.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&T.samples>0&&$(T)===!1){let F=Y?E:[E];H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let V=0;V<F.length;V++){let te=F[V];H.__webglColorRenderbuffer[V]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[V]);let Q=s.convert(te.format,te.colorSpace),S=s.convert(te.type),se=v(te.internalFormat,Q,S,te.colorSpace,T.isXRRenderTarget===!0),X=W(T);r.renderbufferStorageMultisample(r.RENDERBUFFER,X,se,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+V,r.RENDERBUFFER,H.__webglColorRenderbuffer[V])}r.bindRenderbuffer(r.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),Z(H.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(U){t.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture),k(r.TEXTURE_CUBE_MAP,E,O);for(let F=0;F<6;F++)if(o&&E.mipmaps&&E.mipmaps.length>0)for(let V=0;V<E.mipmaps.length;V++)ne(H.__webglFramebuffer[F][V],T,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+F,V);else ne(H.__webglFramebuffer[F],T,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);y(E,O)&&f(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Y){let F=T.texture;for(let V=0,te=F.length;V<te;V++){let Q=F[V],S=i.get(Q);t.bindTexture(r.TEXTURE_2D,S.__webglTexture),k(r.TEXTURE_2D,Q,O),ne(H.__webglFramebuffer,T,Q,r.COLOR_ATTACHMENT0+V,r.TEXTURE_2D,0),y(Q,O)&&f(r.TEXTURE_2D)}t.unbindTexture()}else{let F=r.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(o?F=T.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(F,J.__webglTexture),k(F,E,O),o&&E.mipmaps&&E.mipmaps.length>0)for(let V=0;V<E.mipmaps.length;V++)ne(H.__webglFramebuffer[V],T,E,r.COLOR_ATTACHMENT0,F,V);else ne(H.__webglFramebuffer,T,E,r.COLOR_ATTACHMENT0,F,0);y(E,O)&&f(F),t.unbindTexture()}T.depthBuffer&&re(T)},this.updateRenderTargetMipmap=function(T){let E=m(T)||o,H=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let J=0,U=H.length;J<U;J++){let Y=H[J];if(y(Y,E)){let O=T.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,F=i.get(Y).__webglTexture;t.bindTexture(O,F),f(O),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(o&&T.samples>0&&$(T)===!1){let E=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],H=T.width,J=T.height,U=r.COLOR_BUFFER_BIT,Y=[],O=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,F=i.get(T),V=T.isWebGLMultipleRenderTargets===!0;if(V)for(let te=0;te<E.length;te++)t.bindFramebuffer(r.FRAMEBUFFER,F.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+te,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,F.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+te,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,F.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,F.__webglFramebuffer);for(let te=0;te<E.length;te++){Y.push(r.COLOR_ATTACHMENT0+te),T.depthBuffer&&Y.push(O);let Q=F.__ignoreDepthValues!==void 0&&F.__ignoreDepthValues;if(Q===!1&&(T.depthBuffer&&(U|=r.DEPTH_BUFFER_BIT),T.stencilBuffer&&(U|=r.STENCIL_BUFFER_BIT)),V&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,F.__webglColorRenderbuffer[te]),Q===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[O]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[O])),V){let S=i.get(E[te]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,S,0)}r.blitFramebuffer(0,0,H,J,0,0,H,J,U,r.NEAREST),c&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Y)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),V)for(let te=0;te<E.length;te++){t.bindFramebuffer(r.FRAMEBUFFER,F.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+te,r.RENDERBUFFER,F.__webglColorRenderbuffer[te]);let Q=i.get(E[te]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,F.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+te,r.TEXTURE_2D,Q,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,F.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=$}function Vu(r,e,t){let i=t.isWebGL2;return{convert:function(n,s=""){let a,o=Qe.getTransfer(s);if(n===Ji)return r.UNSIGNED_BYTE;if(n===rc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===sc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===1010)return r.BYTE;if(n===1011)return r.SHORT;if(n===vo)return r.UNSIGNED_SHORT;if(n===nc)return r.INT;if(n===Pi)return r.UNSIGNED_INT;if(n===Li)return r.FLOAT;if(n===ir)return i?r.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(n===1021)return r.ALPHA;if(n===ni)return r.RGBA;if(n===1024)return r.LUMINANCE;if(n===1025)return r.LUMINANCE_ALPHA;if(n===$i)return r.DEPTH_COMPONENT;if(n===Pn)return r.DEPTH_STENCIL;if(n===Ta)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(n===1028)return r.RED;if(n===ac)return r.RED_INTEGER;if(n===1030)return r.RG;if(n===oc)return r.RG_INTEGER;if(n===lc)return r.RGBA_INTEGER;if(n===zs||n===Hs||n===Gs||n===Vs)if(o===tt){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(n===zs)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(n===zs)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hs)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gs)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vs)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(n===Uo||n===Do||n===No||n===Oo){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(n===Uo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Do)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===No)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===cc)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(n===Fo||n===Bo){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(n===Fo)return o===tt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Bo)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(n===zo||n===Ho||n===Go||n===Vo||n===ko||n===Wo||n===Xo||n===jo||n===qo||n===Yo||n===Zo||n===Jo||n===Ko||n===$o){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(n===zo)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ho)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Go)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vo)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ko)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wo)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xo)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jo)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qo)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yo)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zo)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jo)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ko)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$o)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===ks||n===Qo||n===el){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(n===ks)return o===tt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===el)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(n===36283||n===tl||n===il||n===nl){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(n===ks)return a.COMPRESSED_RED_RGTC1_EXT;if(n===tl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===il)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===Ki?i?r.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[n]!==void 0?r[n]:null}}}var Ha=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},St=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},ku={type:"move"},$n=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),y=this._getHandJoint(c,_);m!==null&&(y.matrix.fromArray(m.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=m.radius),y.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ku)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new St;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ga=class extends Ni{constructor(e,t){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null,_=t.getContextAttributes(),m=null,y=null,f=[],v=[],M=new ce,w=null,x=new Lt;x.layers.enable(1),x.viewport=new pt;let b=new Lt;b.layers.enable(2),b.viewport=new pt;let P=[x,b],L=new Ha;L.layers.enable(1),L.layers.enable(2);let D=null,z=null;function C(W){let $=v.indexOf(W.inputSource);if($===-1)return;let ge=f[$];ge!==void 0&&(ge.update(W.inputSource,W.frame,c||a),ge.dispatchEvent({type:W.type,data:W.inputSource}))}function G(){n.removeEventListener("select",C),n.removeEventListener("selectstart",C),n.removeEventListener("selectend",C),n.removeEventListener("squeeze",C),n.removeEventListener("squeezestart",C),n.removeEventListener("squeezeend",C),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",k);for(let W=0;W<f.length;W++){let $=v[W];$!==null&&(v[W]=null,f[W].disconnect($))}D=null,z=null,e.setRenderTarget(m),p=null,u=null,d=null,n=null,y=null,re.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}function k(W){for(let $=0;$<W.removed.length;$++){let ge=W.removed[$],T=v.indexOf(ge);T>=0&&(v[T]=null,f[T].disconnect(ge))}for(let $=0;$<W.added.length;$++){let ge=W.added[$],T=v.indexOf(ge);if(T===-1){for(let H=0;H<f.length;H++){if(H>=v.length){v.push(ge),T=H;break}if(v[H]===null){v[H]=ge,T=H;break}}if(T===-1)break}let E=f[T];E&&E.connect(ge)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let $=f[W];return $===void 0&&($=new $n,f[W]=$),$.getTargetRaySpace()},this.getControllerGrip=function(W){let $=f[W];return $===void 0&&($=new $n,f[W]=$),$.getGripSpace()},this.getHand=function(W){let $=f[W];return $===void 0&&($=new $n,f[W]=$),$.getHandSpace()},this.setFramebufferScaleFactor=function(W){s=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(W){if(n=W,n!==null){if(m=e.getRenderTarget(),n.addEventListener("select",C),n.addEventListener("selectstart",C),n.addEventListener("selectend",C),n.addEventListener("squeeze",C),n.addEventListener("squeezestart",C),n.addEventListener("squeezeend",C),n.addEventListener("end",G),n.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(M),n.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let $={antialias:n.renderState.layers!==void 0||_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,t,$),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new yi(p.framebufferWidth,p.framebufferHeight,{format:ni,type:Ji,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let $=null,ge=null,T=null;_.depth&&(T=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=_.stencil?Pn:$i,ge=_.stencil?Ki:Pi);let E={colorFormat:t.RGBA8,depthFormat:T,scaleFactor:s};d=new XRWebGLBinding(n,t),u=d.createProjectionLayer(E),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new yi(u.textureWidth,u.textureHeight,{format:ni,type:Ji,depthTexture:new us(u.textureWidth,u.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0}),e.properties.get(y).__ignoreDepthValues=u.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),re.setContext(n),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode};let ae=new A,ue=new A;function ne(W,$){$===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices($.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(n===null)return;L.near=b.near=x.near=W.near,L.far=b.far=x.far=W.far,D===L.near&&z===L.far||(n.updateRenderState({depthNear:L.near,depthFar:L.far}),D=L.near,z=L.far);let $=W.parent,ge=L.cameras;ne(L,$);for(let T=0;T<ge.length;T++)ne(ge[T],$);ge.length===2?(function(T,E,H){ae.setFromMatrixPosition(E.matrixWorld),ue.setFromMatrixPosition(H.matrixWorld);let J=ae.distanceTo(ue),U=E.projectionMatrix.elements,Y=H.projectionMatrix.elements,O=U[14]/(U[10]-1),F=U[14]/(U[10]+1),V=(U[9]+1)/U[5],te=(U[9]-1)/U[5],Q=(U[8]-1)/U[0],S=(Y[8]+1)/Y[0],se=O*Q,X=O*S,j=J/(-Q+S),oe=j*-Q;E.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(oe),T.translateZ(j),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert();let fe=O+j,ve=F+j,xe=se-oe,Ae=X+(J-oe),Me=V*F/ve*fe,be=te*F/ve*fe;T.projectionMatrix.makePerspective(xe,Ae,Me,be,fe,ve),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()})(L,x,b):L.projectionMatrix.copy(x.projectionMatrix),(function(T,E,H){H===null?T.matrix.copy(E.matrixWorld):(T.matrix.copy(H.matrixWorld),T.matrix.invert(),T.matrix.multiply(E.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(E.projectionMatrix),T.projectionMatrixInverse.copy(E.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=2*nr*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)})(W,L,$)},this.getCamera=function(){return L},this.getFoveation=function(){if(u!==null||p!==null)return l},this.setFoveation=function(W){l=W,u!==null&&(u.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)};let Z=null,re=new mc;re.setAnimationLoop((function(W,$){if(h=$.getViewerPose(c||a),g=$,h!==null){let ge=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let T=!1;ge.length!==L.cameras.length&&(L.cameras.length=0,T=!0);for(let E=0;E<ge.length;E++){let H=ge[E],J=null;if(p!==null)J=p.getViewport(H);else{let Y=d.getViewSubImage(u,H);J=Y.viewport,E===0&&(e.setRenderTargetTextures(y,Y.colorTexture,u.ignoreDepthValues?void 0:Y.depthStencilTexture),e.setRenderTarget(y))}let U=P[E];U===void 0&&(U=new Lt,U.layers.enable(E),U.viewport=new pt,P[E]=U),U.matrix.fromArray(H.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(H.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(J.x,J.y,J.width,J.height),E===0&&(L.matrix.copy(U.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),T===!0&&L.cameras.push(U)}}for(let ge=0;ge<f.length;ge++){let T=v[ge],E=f[ge];T!==null&&E!==void 0&&E.update(T,$,c||a)}Z&&Z(W,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null})),this.setAnimationLoop=function(W){Z=W},this.dispose=function(){}}};function Wu(r,e){function t(n,s){n.matrixAutoUpdate===!0&&n.updateMatrix(),s.value.copy(n.matrix)}function i(n,s){n.opacity.value=s.opacity,s.color&&n.diffuse.value.copy(s.color),s.emissive&&n.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(n.map.value=s.map,t(s.map,n.mapTransform)),s.alphaMap&&(n.alphaMap.value=s.alphaMap,t(s.alphaMap,n.alphaMapTransform)),s.bumpMap&&(n.bumpMap.value=s.bumpMap,t(s.bumpMap,n.bumpMapTransform),n.bumpScale.value=s.bumpScale,s.side===Dt&&(n.bumpScale.value*=-1)),s.normalMap&&(n.normalMap.value=s.normalMap,t(s.normalMap,n.normalMapTransform),n.normalScale.value.copy(s.normalScale),s.side===Dt&&n.normalScale.value.negate()),s.displacementMap&&(n.displacementMap.value=s.displacementMap,t(s.displacementMap,n.displacementMapTransform),n.displacementScale.value=s.displacementScale,n.displacementBias.value=s.displacementBias),s.emissiveMap&&(n.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,n.emissiveMapTransform)),s.specularMap&&(n.specularMap.value=s.specularMap,t(s.specularMap,n.specularMapTransform)),s.alphaTest>0&&(n.alphaTest.value=s.alphaTest);let a=e.get(s).envMap;if(a&&(n.envMap.value=a,n.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=s.reflectivity,n.ior.value=s.ior,n.refractionRatio.value=s.refractionRatio),s.lightMap){n.lightMap.value=s.lightMap;let o=r._useLegacyLights===!0?Math.PI:1;n.lightMapIntensity.value=s.lightMapIntensity*o,t(s.lightMap,n.lightMapTransform)}s.aoMap&&(n.aoMap.value=s.aoMap,n.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,s){s.color.getRGB(n.fogColor.value,pc(r)),s.isFog?(n.fogNear.value=s.near,n.fogFar.value=s.far):s.isFogExp2&&(n.fogDensity.value=s.density)},refreshMaterialUniforms:function(n,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(n,s):s.isMeshToonMaterial?(i(n,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(n,s)):s.isMeshPhongMaterial?(i(n,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(n,s)):s.isMeshStandardMaterial?(i(n,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),e.get(h).envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(n,s),s.isMeshPhysicalMaterial&&(function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Dt&&c.clearcoatNormalScale.value.negate())),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(n,s,l)):s.isMeshMatcapMaterial?(i(n,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(n,s)):s.isMeshDepthMaterial?i(n,s):s.isMeshDistanceMaterial?(i(n,s),(function(c,h){let d=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far})(n,s)):s.isMeshNormalMaterial?i(n,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(n,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(n,s)):s.isPointsMaterial?(function(c,h,d,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,s):s.isShadowMaterial?(n.color.value.copy(s.color),n.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Xu(r,e,t,i){let n={},s={},a=[],o=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(d,u,p,g){let _=d.value,m=u+"_"+p;if(g[m]===void 0)return g[m]=typeof _=="number"||typeof _=="boolean"?_:_.clone(),!0;{let y=g[m];if(typeof _=="number"||typeof _=="boolean"){if(y!==_)return g[m]=_,!0}else if(y.equals(_)===!1)return y.copy(_),!0}return!1}function c(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=a.indexOf(u.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(n[u.id]),delete n[u.id],delete s[u.id]}return{bind:function(d,u){let p=u.program;i.uniformBlockBinding(d,p)},update:function(d,u){let p=n[d.id];p===void 0&&((function(m){let y=m.uniforms,f=0,v=16;for(let w=0,x=y.length;w<x;w++){let b=Array.isArray(y[w])?y[w]:[y[w]];for(let P=0,L=b.length;P<L;P++){let D=b[P],z=Array.isArray(D.value)?D.value:[D.value];for(let C=0,G=z.length;C<G;C++){let k=c(z[C]),ae=f%v;ae!==0&&v-ae<k.boundary&&(f+=v-ae),D.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=f,f+=k.storage}}}let M=f%v;M>0&&(f+=v-M),m.__size=f,m.__cache={}})(d),p=(function(m){let y=(function(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=y;let f=r.createBuffer(),v=m.__size,M=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,f),r.bufferData(r.UNIFORM_BUFFER,v,M),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,f),f})(d),n[d.id]=p,d.addEventListener("dispose",h));let g=u.program;i.updateUBOMapping(d,g);let _=e.render.frame;s[d.id]!==_&&((function(m){let y=n[m.id],f=m.uniforms,v=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let M=0,w=f.length;M<w;M++){let x=Array.isArray(f[M])?f[M]:[f[M]];for(let b=0,P=x.length;b<P;b++){let L=x[b];if(l(L,M,b,v)===!0){let D=L.__offset,z=Array.isArray(L.value)?L.value:[L.value],C=0;for(let G=0;G<z.length;G++){let k=z[G],ae=c(k);typeof k=="number"||typeof k=="boolean"?(L.__data[0]=k,r.bufferSubData(r.UNIFORM_BUFFER,D+C,L.__data)):k.isMatrix3?(L.__data[0]=k.elements[0],L.__data[1]=k.elements[1],L.__data[2]=k.elements[2],L.__data[3]=0,L.__data[4]=k.elements[3],L.__data[5]=k.elements[4],L.__data[6]=k.elements[5],L.__data[7]=0,L.__data[8]=k.elements[6],L.__data[9]=k.elements[7],L.__data[10]=k.elements[8],L.__data[11]=0):(k.toArray(L.__data,C),C+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,D,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(d),s[d.id]=_)},dispose:function(){for(let d in n)r.deleteBuffer(n[d]);a=[],n={},s={}}}}var sr=class{constructor(e={}){let{canvas:t=eh(),context:i=null,depth:n=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e,u;this.isWebGLRenderer=!0,u=i!==null?i.getContextAttributes().alpha:a;let p=new Uint32Array(4),g=new Int32Array(4),_=null,m=null,y=[],f=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gt,this._useLegacyLights=!1,this.toneMapping=Ii,this.toneMappingExposure=1;let v=this,M=!1,w=0,x=0,b=null,P=-1,L=null,D=new pt,z=new pt,C=null,G=new Te(0),k=0,ae=t.width,ue=t.height,ne=1,Z=null,re=null,W=new pt(0,0,ae,ue),$=new pt(0,0,ae,ue),ge=!1,T=new Dn,E=!1,H=!1,J=null,U=new Be,Y=new ce,O=new A,F={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function V(){return b===null?ne:1}let te,Q,S,se,X,j,oe,fe,ve,xe,Ae,Me,be,Ue,rt,Se,Ge,Ve,Ei,N,I,K,ye,Ee,B=i;function Oe(R,q){for(let ee=0;ee<R.length;ee++){let le=R[ee],ie=t.getContext(le,q);if(ie!==null)return ie}return null}try{let R={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",Ye,!1),B===null){let q=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&q.shift(),B=Oe(q,R),B===null)throw Oe(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&B instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),B.getShaderPrecisionFormat===void 0&&(B.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}function me(){te=new wh(B),Q=new bh(B,te,e),te.init(Q),K=new Vu(B,te,Q),S=new Hu(B,te,Q),se=new Ch(B),X=new Lu,j=new Gu(B,te,S,X,Q,K,se),oe=new Eh(v),fe=new Th(v),ve=new vh(B,Q),ye=new xh(B,te,ve,Q),xe=new Ah(B,ve,se,ye),Ae=new Uh(B,xe,ve,se),Ei=new Ih(B,Q,j),Se=new Sh(X),Me=new Pu(v,oe,fe,te,Q,ye,Se),be=new Wu(v,X),Ue=new Uu,rt=new Bu(te,Q),Ve=new yh(v,oe,fe,S,Ae,u,l),Ge=new zu(v,Ae,Q),Ee=new Xu(B,se,Q,S),N=new Mh(B,te,se,Q),I=new Rh(B,te,se,Q),se.programs=Me.programs,v.capabilities=Q,v.extensions=te,v.properties=X,v.renderLists=Ue,v.shadowMap=Ge,v.state=S,v.info=se}me();let he=new Ga(v,B);function Le(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=se.autoReset,q=Ge.enabled,ee=Ge.autoUpdate,le=Ge.needsUpdate,ie=Ge.type;me(),se.autoReset=R,Ge.enabled=q,Ge.autoUpdate=ee,Ge.needsUpdate=le,Ge.type=ie}function Ye(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function We(R){let q=R.target;q.removeEventListener("dispose",We),(function(ee){(function(le){let ie=X.get(le).programs;ie!==void 0&&(ie.forEach((function(_e){Me.releaseProgram(_e)})),le.isShaderMaterial&&Me.releaseShaderCache(le))})(ee),X.remove(ee)})(q)}function ut(R,q,ee){R.transparent===!0&&R.side===2&&R.forceSinglePass===!1?(R.side=Dt,R.needsUpdate=!0,fr(R,q,ee),R.side=Di,R.needsUpdate=!0,fr(R,q,ee),R.side=2):fr(R,q,ee)}this.xr=he,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=te.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=te.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(R){R!==void 0&&(ne=R,this.setSize(ae,ue,!1))},this.getSize=function(R){return R.set(ae,ue)},this.setSize=function(R,q,ee=!0){he.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ae=R,ue=q,t.width=Math.floor(R*ne),t.height=Math.floor(q*ne),ee===!0&&(t.style.width=R+"px",t.style.height=q+"px"),this.setViewport(0,0,R,q))},this.getDrawingBufferSize=function(R){return R.set(ae*ne,ue*ne).floor()},this.setDrawingBufferSize=function(R,q,ee){ae=R,ue=q,ne=ee,t.width=Math.floor(R*ee),t.height=Math.floor(q*ee),this.setViewport(0,0,R,q)},this.getCurrentViewport=function(R){return R.copy(D)},this.getViewport=function(R){return R.copy(W)},this.setViewport=function(R,q,ee,le){R.isVector4?W.set(R.x,R.y,R.z,R.w):W.set(R,q,ee,le),S.viewport(D.copy(W).multiplyScalar(ne).floor())},this.getScissor=function(R){return R.copy($)},this.setScissor=function(R,q,ee,le){R.isVector4?$.set(R.x,R.y,R.z,R.w):$.set(R,q,ee,le),S.scissor(z.copy($).multiplyScalar(ne).floor())},this.getScissorTest=function(){return ge},this.setScissorTest=function(R){S.setScissorTest(ge=R)},this.setOpaqueSort=function(R){Z=R},this.setTransparentSort=function(R){re=R},this.getClearColor=function(R){return R.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor.apply(Ve,arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha.apply(Ve,arguments)},this.clear=function(R=!0,q=!0,ee=!0){let le=0;if(R){let ie=!1;if(b!==null){let _e=b.texture.format;ie=_e===lc||_e===oc||_e===ac}if(ie){let _e=b.texture.type,we=_e===Ji||_e===Pi||_e===vo||_e===Ki||_e===rc||_e===sc,Pe=Ve.getClearColor(),ze=Ve.getClearAlpha(),ke=Pe.r,Xe=Pe.g,je=Pe.b;we?(p[0]=ke,p[1]=Xe,p[2]=je,p[3]=ze,B.clearBufferuiv(B.COLOR,0,p)):(g[0]=ke,g[1]=Xe,g[2]=je,g[3]=ze,B.clearBufferiv(B.COLOR,0,g))}else le|=B.COLOR_BUFFER_BIT}q&&(le|=B.DEPTH_BUFFER_BIT),ee&&(le|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Ye,!1),Ue.dispose(),rt.dispose(),X.dispose(),oe.dispose(),fe.dispose(),Ae.dispose(),ye.dispose(),Ee.dispose(),Me.dispose(),he.dispose(),he.removeEventListener("sessionstart",Ne),he.removeEventListener("sessionend",Ke),J&&(J.dispose(),J=null),$e.stop()},this.renderBufferDirect=function(R,q,ee,le,ie,_e){q===null&&(q=F);let we=ie.isMesh&&ie.matrixWorld.determinant()<0,Pe=(function(ft,zt,Ut,qe,Ze){zt.isScene!==!0&&(zt=F),j.resetTextureUnits();let kn=zt.fog,Ds=qe.isMeshStandardMaterial?zt.environment:null,Nc=b===null?v.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:vi,gr=(qe.isMeshStandardMaterial?fe:oe).get(qe.envMap||Ds),Oc=qe.vertexColors===!0&&!!Ut.attributes.color&&Ut.attributes.color.itemSize===4,Fc=!!Ut.attributes.tangent&&(!!qe.normalMap||qe.anisotropy>0),Bc=!!Ut.morphAttributes.position,zc=!!Ut.morphAttributes.normal,Hc=!!Ut.morphAttributes.color,Ro=Ii;qe.toneMapped&&(b!==null&&b.isXRRenderTarget!==!0||(Ro=v.toneMapping));let Co=Ut.morphAttributes.position||Ut.morphAttributes.normal||Ut.morphAttributes.color,Gc=Co!==void 0?Co.length:0,Je=X.get(qe),Vc=m.state.lights;if(E===!0&&(H===!0||ft!==L)){let Ht=ft===L&&qe.id===P;Se.setState(qe,ft,Ht)}let jt=!1;qe.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==Vc.state.version||Je.outputColorSpace!==Nc||Ze.isBatchedMesh&&Je.batching===!1?jt=!0:Ze.isBatchedMesh||Je.batching!==!0?Ze.isInstancedMesh&&Je.instancing===!1?jt=!0:Ze.isInstancedMesh||Je.instancing!==!0?Ze.isSkinnedMesh&&Je.skinning===!1?jt=!0:Ze.isSkinnedMesh||Je.skinning!==!0?Ze.isInstancedMesh&&Je.instancingColor===!0&&Ze.instanceColor===null||Ze.isInstancedMesh&&Je.instancingColor===!1&&Ze.instanceColor!==null||Je.envMap!==gr||qe.fog===!0&&Je.fog!==kn?jt=!0:Je.numClippingPlanes===void 0||Je.numClippingPlanes===Se.numPlanes&&Je.numIntersection===Se.numIntersection?(Je.vertexAlphas!==Oc||Je.vertexTangents!==Fc||Je.morphTargets!==Bc||Je.morphNormals!==zc||Je.morphColors!==Hc||Je.toneMapping!==Ro||Q.isWebGL2===!0&&Je.morphTargetsCount!==Gc)&&(jt=!0):jt=!0:jt=!0:jt=!0:jt=!0:(jt=!0,Je.__version=qe.version);let zi=Je.currentProgram;jt===!0&&(zi=fr(qe,zt,Ze));let Po=!1,Wn=!1,Ns=!1,Et=zi.getUniforms(),Hi=Je.uniforms;if(S.useProgram(zi.program)&&(Po=!0,Wn=!0,Ns=!0),qe.id!==P&&(P=qe.id,Wn=!0),Po||L!==ft){Et.setValue(B,"projectionMatrix",ft.projectionMatrix),Et.setValue(B,"viewMatrix",ft.matrixWorldInverse);let Ht=Et.map.cameraPosition;Ht!==void 0&&Ht.setValue(B,O.setFromMatrixPosition(ft.matrixWorld)),Q.logarithmicDepthBuffer&&Et.setValue(B,"logDepthBufFC",2/(Math.log(ft.far+1)/Math.LN2)),(qe.isMeshPhongMaterial||qe.isMeshToonMaterial||qe.isMeshLambertMaterial||qe.isMeshBasicMaterial||qe.isMeshStandardMaterial||qe.isShaderMaterial)&&Et.setValue(B,"isOrthographic",ft.isOrthographicCamera===!0),L!==ft&&(L=ft,Wn=!0,Ns=!0)}if(Ze.isSkinnedMesh){Et.setOptional(B,Ze,"bindMatrix"),Et.setOptional(B,Ze,"bindMatrixInverse");let Ht=Ze.skeleton;Ht&&(Q.floatVertexTextures?(Ht.boneTexture===null&&Ht.computeBoneTexture(),Et.setValue(B,"boneTexture",Ht.boneTexture,j)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Ze.isBatchedMesh&&(Et.setOptional(B,Ze,"batchingTexture"),Et.setValue(B,"batchingTexture",Ze._matricesTexture,j));let Os=Ut.morphAttributes;(Os.position!==void 0||Os.normal!==void 0||Os.color!==void 0&&Q.isWebGL2===!0)&&Ei.update(Ze,Ut,zi),(Wn||Je.receiveShadow!==Ze.receiveShadow)&&(Je.receiveShadow=Ze.receiveShadow,Et.setValue(B,"receiveShadow",Ze.receiveShadow)),qe.isMeshGouraudMaterial&&qe.envMap!==null&&(Hi.envMap.value=gr,Hi.flipEnvMap.value=gr.isCubeTexture&&gr.isRenderTargetTexture===!1?-1:1),Wn&&(Et.setValue(B,"toneMappingExposure",v.toneMappingExposure),Je.needsLights&&(qt=Ns,(ti=Hi).ambientLightColor.needsUpdate=qt,ti.lightProbe.needsUpdate=qt,ti.directionalLights.needsUpdate=qt,ti.directionalLightShadows.needsUpdate=qt,ti.pointLights.needsUpdate=qt,ti.pointLightShadows.needsUpdate=qt,ti.spotLights.needsUpdate=qt,ti.spotLightShadows.needsUpdate=qt,ti.rectAreaLights.needsUpdate=qt,ti.hemisphereLights.needsUpdate=qt),kn&&qe.fog===!0&&be.refreshFogUniforms(Hi,kn),be.refreshMaterialUniforms(Hi,qe,ne,ue,J),An.upload(B,wo(Je),Hi,j));var ti,qt;if(qe.isShaderMaterial&&qe.uniformsNeedUpdate===!0&&(An.upload(B,wo(Je),Hi,j),qe.uniformsNeedUpdate=!1),qe.isSpriteMaterial&&Et.setValue(B,"center",Ze.center),Et.setValue(B,"modelViewMatrix",Ze.modelViewMatrix),Et.setValue(B,"normalMatrix",Ze.normalMatrix),Et.setValue(B,"modelMatrix",Ze.matrixWorld),qe.isShaderMaterial||qe.isRawShaderMaterial){let Ht=qe.uniformsGroups;for(let Fs=0,kc=Ht.length;Fs<kc;Fs++)if(Q.isWebGL2){let Lo=Ht[Fs];Ee.update(Lo,zi),Ee.bind(Lo,zi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return zi})(R,q,ee,le,ie);S.setMaterial(le,we);let ze=ee.index,ke=1;if(le.wireframe===!0){if(ze=xe.getWireframeAttribute(ee),ze===void 0)return;ke=2}let Xe=ee.drawRange,je=ee.attributes.position,st=Xe.start*ke,Xt=(Xe.start+Xe.count)*ke;_e!==null&&(st=Math.max(st,_e.start*ke),Xt=Math.min(Xt,(_e.start+_e.count)*ke)),ze!==null?(st=Math.max(st,0),Xt=Math.min(Xt,ze.count)):je!=null&&(st=Math.max(st,0),Xt=Math.min(Xt,je.count));let ci=Xt-st;if(ci<0||ci===1/0)return;let Bi;ye.setup(ie,le,Pe,ee,ze);let at=N;if(ze!==null&&(Bi=ve.get(ze),at=I,at.setIndex(Bi)),ie.isMesh)le.wireframe===!0?(S.setLineWidth(le.wireframeLinewidth*V()),at.setMode(B.LINES)):at.setMode(B.TRIANGLES);else if(ie.isLine){let ft=le.linewidth;ft===void 0&&(ft=1),S.setLineWidth(ft*V()),ie.isLineSegments?at.setMode(B.LINES):ie.isLineLoop?at.setMode(B.LINE_LOOP):at.setMode(B.LINE_STRIP)}else ie.isPoints?at.setMode(B.POINTS):ie.isSprite&&at.setMode(B.TRIANGLES);if(ie.isBatchedMesh)at.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else if(ie.isInstancedMesh)at.renderInstances(st,ci,ie.count);else if(ee.isInstancedBufferGeometry){let ft=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,zt=Math.min(ee.instanceCount,ft);at.renderInstances(st,ci,zt)}else at.render(st,ci)},this.compile=function(R,q,ee=null){ee===null&&(ee=R),m=rt.get(ee),m.init(),f.push(m),ee.traverseVisible((function(ie){ie.isLight&&ie.layers.test(q.layers)&&(m.pushLight(ie),ie.castShadow&&m.pushShadow(ie))})),R!==ee&&R.traverseVisible((function(ie){ie.isLight&&ie.layers.test(q.layers)&&(m.pushLight(ie),ie.castShadow&&m.pushShadow(ie))})),m.setupLights(v._useLegacyLights);let le=new Set;return R.traverse((function(ie){let _e=ie.material;if(_e)if(Array.isArray(_e))for(let we=0;we<_e.length;we++){let Pe=_e[we];ut(Pe,ee,ie),le.add(Pe)}else ut(_e,ee,ie),le.add(_e)})),f.pop(),m=null,le},this.compileAsync=function(R,q,ee=null){let le=this.compile(R,q,ee);return new Promise((ie=>{function _e(){le.forEach((function(we){X.get(we).currentProgram.isReady()&&le.delete(we)})),le.size!==0?setTimeout(_e,10):ie(R)}te.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)}))};let it=null;function Ne(){$e.stop()}function Ke(){$e.start()}let $e=new mc;function Re(R,q,ee,le){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)ee=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||T.intersectsSprite(R)){le&&O.setFromMatrixPosition(R.matrixWorld).applyMatrix4(U);let _e=Ae.update(R),we=R.material;we.visible&&_.push(R,_e,we,ee,O.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||T.intersectsObject(R))){let _e=Ae.update(R),we=R.material;if(le&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),O.copy(R.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),O.copy(_e.boundingSphere.center)),O.applyMatrix4(R.matrixWorld).applyMatrix4(U)),Array.isArray(we)){let Pe=_e.groups;for(let ze=0,ke=Pe.length;ze<ke;ze++){let Xe=Pe[ze],je=we[Xe.materialIndex];je&&je.visible&&_.push(R,_e,je,ee,O.z,Xe)}}else we.visible&&_.push(R,_e,we,ee,O.z,null)}}let ie=R.children;for(let _e=0,we=ie.length;_e<we;_e++)Re(ie[_e],q,ee,le)}function Ie(R,q,ee,le){let ie=R.opaque,_e=R.transmissive,we=R.transparent;m.setupLightsView(ee),E===!0&&Se.setGlobalState(v.clippingPlanes,ee),_e.length>0&&(function(Pe,ze,ke,Xe){if((ke.isScene===!0?ke.overrideMaterial:null)!==null)return;let st=Q.isWebGL2;J===null&&(J=new yi(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")?ir:Ji,minFilter:jr,samples:st?4:0})),v.getDrawingBufferSize(Y),st?J.setSize(Y.x,Y.y):J.setSize(Qr(Y.x),Qr(Y.y));let Xt=v.getRenderTarget();v.setRenderTarget(J),v.getClearColor(G),k=v.getClearAlpha(),k<1&&v.setClearColor(16777215,.5),v.clear();let ci=v.toneMapping;v.toneMapping=Ii,li(Pe,ke,Xe),j.updateMultisampleRenderTarget(J),j.updateRenderTargetMipmap(J);let Bi=!1;for(let at=0,ft=ze.length;at<ft;at++){let zt=ze[at],Ut=zt.object,qe=zt.geometry,Ze=zt.material,kn=zt.group;if(Ze.side===2&&Ut.layers.test(Xe.layers)){let Ds=Ze.side;Ze.side=Dt,Ze.needsUpdate=!0,Bt(Ut,ke,Xe,qe,Ze,kn),Ze.side=Ds,Ze.needsUpdate=!0,Bi=!0}}Bi===!0&&(j.updateMultisampleRenderTarget(J),j.updateRenderTargetMipmap(J)),v.setRenderTarget(Xt),v.setClearColor(G,k),v.toneMapping=ci})(ie,_e,q,ee),le&&S.viewport(D.copy(le)),ie.length>0&&li(ie,q,ee),_e.length>0&&li(_e,q,ee),we.length>0&&li(we,q,ee),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function li(R,q,ee){let le=q.isScene===!0?q.overrideMaterial:null;for(let ie=0,_e=R.length;ie<_e;ie++){let we=R[ie],Pe=we.object,ze=we.geometry,ke=le===null?we.material:le,Xe=we.group;Pe.layers.test(ee.layers)&&Bt(Pe,q,ee,ze,ke,Xe)}}function Bt(R,q,ee,le,ie,_e){R.onBeforeRender(v,q,ee,le,ie,_e),R.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ie.onBeforeRender(v,q,ee,le,R,_e),ie.transparent===!0&&ie.side===2&&ie.forceSinglePass===!1?(ie.side=Dt,ie.needsUpdate=!0,v.renderBufferDirect(ee,q,le,ie,R,_e),ie.side=Di,ie.needsUpdate=!0,v.renderBufferDirect(ee,q,le,ie,R,_e),ie.side=2):v.renderBufferDirect(ee,q,le,ie,R,_e),R.onAfterRender(v,q,ee,le,ie,_e)}function fr(R,q,ee){q.isScene!==!0&&(q=F);let le=X.get(R),ie=m.state.lights,_e=m.state.shadowsArray,we=ie.state.version,Pe=Me.getParameters(R,ie.state,_e,q,ee),ze=Me.getProgramCacheKey(Pe),ke=le.programs;le.environment=R.isMeshStandardMaterial?q.environment:null,le.fog=q.fog,le.envMap=(R.isMeshStandardMaterial?fe:oe).get(R.envMap||le.environment),ke===void 0&&(R.addEventListener("dispose",We),ke=new Map,le.programs=ke);let Xe=ke.get(ze);if(Xe!==void 0){if(le.currentProgram===Xe&&le.lightsStateVersion===we)return Ao(R,Pe),Xe}else Pe.uniforms=Me.getUniforms(R),R.onBuild(ee,Pe,v),R.onBeforeCompile(Pe,v),Xe=Me.acquireProgram(Pe,ze),ke.set(ze,Xe),le.uniforms=Pe.uniforms;let je=le.uniforms;return(R.isShaderMaterial||R.isRawShaderMaterial)&&R.clipping!==!0||(je.clippingPlanes=Se.uniform),Ao(R,Pe),le.needsLights=(function(st){return st.isMeshLambertMaterial||st.isMeshToonMaterial||st.isMeshPhongMaterial||st.isMeshStandardMaterial||st.isShadowMaterial||st.isShaderMaterial&&st.lights===!0})(R),le.lightsStateVersion=we,le.needsLights&&(je.ambientLightColor.value=ie.state.ambient,je.lightProbe.value=ie.state.probe,je.directionalLights.value=ie.state.directional,je.directionalLightShadows.value=ie.state.directionalShadow,je.spotLights.value=ie.state.spot,je.spotLightShadows.value=ie.state.spotShadow,je.rectAreaLights.value=ie.state.rectArea,je.ltc_1.value=ie.state.rectAreaLTC1,je.ltc_2.value=ie.state.rectAreaLTC2,je.pointLights.value=ie.state.point,je.pointLightShadows.value=ie.state.pointShadow,je.hemisphereLights.value=ie.state.hemi,je.directionalShadowMap.value=ie.state.directionalShadowMap,je.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,je.spotShadowMap.value=ie.state.spotShadowMap,je.spotLightMatrix.value=ie.state.spotLightMatrix,je.spotLightMap.value=ie.state.spotLightMap,je.pointShadowMap.value=ie.state.pointShadowMap,je.pointShadowMatrix.value=ie.state.pointShadowMatrix),le.currentProgram=Xe,le.uniformsList=null,Xe}function wo(R){if(R.uniformsList===null){let q=R.currentProgram.getUniforms();R.uniformsList=An.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function Ao(R,q){let ee=X.get(R);ee.outputColorSpace=q.outputColorSpace,ee.batching=q.batching,ee.instancing=q.instancing,ee.instancingColor=q.instancingColor,ee.skinning=q.skinning,ee.morphTargets=q.morphTargets,ee.morphNormals=q.morphNormals,ee.morphColors=q.morphColors,ee.morphTargetsCount=q.morphTargetsCount,ee.numClippingPlanes=q.numClippingPlanes,ee.numIntersection=q.numClipIntersection,ee.vertexAlphas=q.vertexAlphas,ee.vertexTangents=q.vertexTangents,ee.toneMapping=q.toneMapping}$e.setAnimationLoop((function(R){it&&it(R)})),typeof self<"u"&&$e.setContext(self),this.setAnimationLoop=function(R){it=R,he.setAnimationLoop(R),R===null?$e.stop():$e.start()},he.addEventListener("sessionstart",Ne),he.addEventListener("sessionend",Ke),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(M===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(q),q=he.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,q,b),m=rt.get(R,f.length),m.init(),f.push(m),U.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),T.setFromProjectionMatrix(U),H=this.localClippingEnabled,E=Se.init(this.clippingPlanes,H),_=Ue.get(R,y.length),_.init(),y.push(_),Re(R,q,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(Z,re),this.info.render.frame++,E===!0&&Se.beginShadows();let ee=m.state.shadowsArray;if(Ge.render(ee,R,q),E===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ve.render(_,R),m.setupLights(v._useLegacyLights),q.isArrayCamera){let le=q.cameras;for(let ie=0,_e=le.length;ie<_e;ie++){let we=le[ie];Ie(_,R,we,we.viewport)}}else Ie(_,R,q);b!==null&&(j.updateMultisampleRenderTarget(b),j.updateRenderTargetMipmap(b)),R.isScene===!0&&R.onAfterRender(v,R,q),ye.resetDefaultState(),P=-1,L=null,f.pop(),m=f.length>0?f[f.length-1]:null,y.pop(),_=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(R,q,ee){X.get(R.texture).__webglTexture=q,X.get(R.depthTexture).__webglTexture=ee;let le=X.get(R);le.__hasExternalTextures=!0,le.__hasExternalTextures&&(le.__autoAllocateDepthBuffer=ee===void 0,le.__autoAllocateDepthBuffer||te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,q){let ee=X.get(R);ee.__webglFramebuffer=q,ee.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(R,q=0,ee=0){b=R,w=q,x=ee;let le=!0,ie=null,_e=!1,we=!1;if(R){let Pe=X.get(R);Pe.__useDefaultFramebuffer!==void 0?(S.bindFramebuffer(B.FRAMEBUFFER,null),le=!1):Pe.__webglFramebuffer===void 0?j.setupRenderTarget(R):Pe.__hasExternalTextures&&j.rebindTextures(R,X.get(R.texture).__webglTexture,X.get(R.depthTexture).__webglTexture);let ze=R.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(we=!0);let ke=X.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(ie=Array.isArray(ke[q])?ke[q][ee]:ke[q],_e=!0):ie=Q.isWebGL2&&R.samples>0&&j.useMultisampledRTT(R)===!1?X.get(R).__webglMultisampledFramebuffer:Array.isArray(ke)?ke[ee]:ke,D.copy(R.viewport),z.copy(R.scissor),C=R.scissorTest}else D.copy(W).multiplyScalar(ne).floor(),z.copy($).multiplyScalar(ne).floor(),C=ge;if(S.bindFramebuffer(B.FRAMEBUFFER,ie)&&Q.drawBuffers&&le&&S.drawBuffers(R,ie),S.viewport(D),S.scissor(z),S.setScissorTest(C),_e){let Pe=X.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+q,Pe.__webglTexture,ee)}else if(we){let Pe=X.get(R.texture),ze=q||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pe.__webglTexture,ee||0,ze)}P=-1},this.readRenderTargetPixels=function(R,q,ee,le,ie,_e,we){if(!R||!R.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=X.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&we!==void 0&&(Pe=Pe[we]),Pe){S.bindFramebuffer(B.FRAMEBUFFER,Pe);try{let ze=R.texture,ke=ze.format,Xe=ze.type;if(ke!==ni&&K.convert(ke)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let je=Xe===ir&&(te.has("EXT_color_buffer_half_float")||Q.isWebGL2&&te.has("EXT_color_buffer_float"));if(!(Xe===Ji||K.convert(Xe)===B.getParameter(B.IMPLEMENTATION_COLOR_READ_TYPE)||Xe===Li&&(Q.isWebGL2||te.has("OES_texture_float")||te.has("WEBGL_color_buffer_float"))||je))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");q>=0&&q<=R.width-le&&ee>=0&&ee<=R.height-ie&&B.readPixels(q,ee,le,ie,K.convert(ke),K.convert(Xe),_e)}finally{let ze=b!==null?X.get(b).__webglFramebuffer:null;S.bindFramebuffer(B.FRAMEBUFFER,ze)}}},this.copyFramebufferToTexture=function(R,q,ee=0){let le=Math.pow(2,-ee),ie=Math.floor(q.image.width*le),_e=Math.floor(q.image.height*le);j.setTexture2D(q,0),B.copyTexSubImage2D(B.TEXTURE_2D,ee,0,0,R.x,R.y,ie,_e),S.unbindTexture()},this.copyTextureToTexture=function(R,q,ee,le=0){let ie=q.image.width,_e=q.image.height,we=K.convert(ee.format),Pe=K.convert(ee.type);j.setTexture2D(ee,0),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,ee.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,ee.unpackAlignment),q.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,le,R.x,R.y,ie,_e,we,Pe,q.image.data):q.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,le,R.x,R.y,q.mipmaps[0].width,q.mipmaps[0].height,we,q.mipmaps[0].data):B.texSubImage2D(B.TEXTURE_2D,le,R.x,R.y,we,Pe,q.image),le===0&&ee.generateMipmaps&&B.generateMipmap(B.TEXTURE_2D),S.unbindTexture()},this.copyTextureToTexture3D=function(R,q,ee,le,ie=0){if(v.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let _e=R.max.x-R.min.x+1,we=R.max.y-R.min.y+1,Pe=R.max.z-R.min.z+1,ze=K.convert(le.format),ke=K.convert(le.type),Xe;if(le.isData3DTexture)j.setTexture3D(le,0),Xe=B.TEXTURE_3D;else{if(!le.isDataArrayTexture&&!le.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");j.setTexture2DArray(le,0),Xe=B.TEXTURE_2D_ARRAY}B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,le.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,le.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,le.unpackAlignment);let je=B.getParameter(B.UNPACK_ROW_LENGTH),st=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Xt=B.getParameter(B.UNPACK_SKIP_PIXELS),ci=B.getParameter(B.UNPACK_SKIP_ROWS),Bi=B.getParameter(B.UNPACK_SKIP_IMAGES),at=ee.isCompressedTexture?ee.mipmaps[ie]:ee.image;B.pixelStorei(B.UNPACK_ROW_LENGTH,at.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,at.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,R.min.x),B.pixelStorei(B.UNPACK_SKIP_ROWS,R.min.y),B.pixelStorei(B.UNPACK_SKIP_IMAGES,R.min.z),ee.isDataTexture||ee.isData3DTexture?B.texSubImage3D(Xe,ie,q.x,q.y,q.z,_e,we,Pe,ze,ke,at.data):ee.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),B.compressedTexSubImage3D(Xe,ie,q.x,q.y,q.z,_e,we,Pe,ze,at.data)):B.texSubImage3D(Xe,ie,q.x,q.y,q.z,_e,we,Pe,ze,ke,at),B.pixelStorei(B.UNPACK_ROW_LENGTH,je),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,st),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Xt),B.pixelStorei(B.UNPACK_SKIP_ROWS,ci),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Bi),ie===0&&le.generateMipmaps&&B.generateMipmap(Xe),S.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?j.setTextureCube(R,0):R.isData3DTexture?j.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?j.setTexture2DArray(R,0):j.setTexture2D(R,0),S.unbindTexture()},this.resetState=function(){w=0,x=0,b=null,S.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===yo?"display-p3":"srgb",t.unpackColorSpace=Qe.workingColorSpace===As?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===gt?Qi:hc}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Qi?gt:vi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Va=class extends sr{};Va.prototype.isWebGL1Renderer=!0;var ds=class r{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Te(e),this.near=t,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ps=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var vd=new A;var yd=new A,xd=new A,Md=new A,bd=new ce,Sd=new ce,Ed=new Be,Td=new A,wd=new A,Ad=new A,Rd=new ce,Cd=new ce,Pd=new ce;var Ld=new A,Id=new A;var Ud=new A,Dd=new pt,Nd=new pt,Od=new A,Fd=new Be,Bd=new A,zd=new oi,Hd=new Be,Gd=new In;var Vd=new Be,kd=new Be;var Wd=new Be,Xd=new Be;var jd=new ai,qd=new Be,Yd=new pe,Zd=new oi;var ka=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let i=this.pool,n=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1});let s=i[this.index];n.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t}reset(){this.list.length=0,this.index=0}};var Jd=new Be,Kd=new Be,$d=new Be,Qd=new Be,ep=new Dn,tp=new ai,ip=new oi,np=new A,rp=new ka,sp=new pe;var ap=new A,op=new A,lp=new Be,cp=new In,hp=new oi;var up=new A,dp=new A;var pp=new Be,mp=new In,fp=new oi,gp=new A;var kt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,s=i.length,a;a=t||e*i[s-1];let o,l=0,c=s-1;for(;l<=c;)if(n=Math.floor(l+(c-l)/2),o=i[n]-a,o<0)l=n+1;else{if(!(o>0)){c=n;break}c=n-1}if(n=c,i[n]===a)return n/(s-1);let h=i[n];return(n+(a-h)/(i[n+1]-h))/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),l=t||(a.isVector2?new ce:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new A,n=[],s=[],a=[],o=new A,l=new Be;for(let p=0;p<=e;p++){let g=p/e;n[p]=this.getTangentAt(g,new A)}s[0]=new A,a[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),d=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(_t(n[p-1].dot(n[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(n[p],s[p])}if(t===!0){let p=Math.acos(_t(s[0].dot(s[e]),-1,1));p/=e,n[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(n[g],p*g)),a[g].crossVectors(n[g],s[g])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ar=class extends kt{constructor(e=0,t=0,i=1,n=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new ce,n=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(s=a?0:n),this.aClockwise!==!0||a||(s===n?s=-n:s-=n);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wa=class extends ar{constructor(e,t,i,n,s,a){super(e,t,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Mo(){let r=0,e=0,t=0,i=0;function n(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){n(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,n(a,o,u,p)},calc:function(s){let a=s*s;return r+e*s+t*a+i*(a*s)}}}var zr=new A,pa=new Mo,ma=new Mo,fa=new Mo,en=class extends kt{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new A){let i=t,n=this.points,s=n.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=n[(c-1)%s]:(zr.subVectors(n[0],n[1]).add(n[0]),o=zr);let d=n[c%s],u=n[(c+1)%s];if(this.closed||c+2<s?l=n[(c+2)%s]:(zr.subVectors(n[s-1],n[s-2]).add(n[s-1]),l=zr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(d),p),_=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(l),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),pa.initNonuniformCatmullRom(o.x,d.x,u.x,l.x,g,_,m),ma.initNonuniformCatmullRom(o.y,d.y,u.y,l.y,g,_,m),fa.initNonuniformCatmullRom(o.z,d.z,u.z,l.z,g,_,m)}else this.curveType==="catmullrom"&&(pa.initCatmullRom(o.x,d.x,u.x,l.x,this.tension),ma.initCatmullRom(o.y,d.y,u.y,l.y,this.tension),fa.initCatmullRom(o.z,d.z,u.z,l.z,this.tension));return i.set(pa.calc(h),ma.calc(h),fa.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new A().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ql(r,e,t,i,n){let s=.5*(i-e),a=.5*(n-t),o=r*r;return(2*t-2*i+s+a)*(r*o)+(-3*t+3*i-2*s-a)*o+s*r+t}function Qn(r,e,t,i){return(function(n,s){let a=1-n;return a*a*s})(r,e)+(function(n,s){return 2*(1-n)*n*s})(r,t)+(function(n,s){return n*n*s})(r,i)}function er(r,e,t,i,n){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,i)+(function(s,a){return s*s*s*a})(r,n)}var ms=class extends kt{constructor(e=new ce,t=new ce,i=new ce,n=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new ce){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(er(e,n.x,s.x,a.x,o.x),er(e,n.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xa=class extends kt{constructor(e=new A,t=new A,i=new A,n=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new A){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(er(e,n.x,s.x,a.x,o.x),er(e,n.y,s.y,a.y,o.y),er(e,n.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fs=class extends kt{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends kt{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gs=class extends kt{constructor(e=new ce,t=new ce,i=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ce){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(Qn(e,n.x,s.x,a.x),Qn(e,n.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_s=class extends kt{constructor(e=new A,t=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new A){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(Qn(e,n.x,s.x,a.x),Qn(e,n.y,s.y,a.y),Qn(e,n.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vs=class extends kt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let i=t,n=this.points,s=(n.length-1)*e,a=Math.floor(s),o=s-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],d=n[a>n.length-3?n.length-1:a+2];return i.set(ql(o,l.x,c.x,h.x,d.x),ql(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new ce().fromArray(n))}return this}},ys=Object.freeze({__proto__:null,ArcCurve:Wa,CatmullRomCurve3:en,CubicBezierCurve:ms,CubicBezierCurve3:Xa,EllipseCurve:ar,LineCurve:fs,LineCurve3:ja,QuadraticBezierCurve:gs,QuadraticBezierCurve3:_s,SplineCurve:vs}),qa=class extends kt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ys[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let a=n[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,s=this.curves;n<s.length;n++){let a=s[n],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new ys[n.type]().fromJSON(n))}return this}},or=class extends qa{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new fs(this.currentPoint.clone(),new ce(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let s=new gs(this.currentPoint.clone(),new ce(e,t),new ce(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,s,a){let o=new ms(this.currentPoint.clone(),new ce(e,t),new ce(i,n),new ce(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new vs(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,s,a),this}absarc(e,t,i,n,s,a){return this.absellipse(e,t,i,i,n,s,a),this}ellipse(e,t,i,n,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,s,a,o,l),this}absellipse(e,t,i,n,s,a,o,l){let c=new ar(e,t,i,n,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xs=class r extends lt{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=_t(n,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,d=new A,u=new ce,p=new A,g=new A,_=new A,m=0,y=0;for(let f=0;f<=e.length-1;f++)switch(f){case 0:m=e[f+1].x-e[f].x,y=e[f+1].y-e[f].y,p.x=1*y,p.y=-m,p.z=0*y,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[f+1].x-e[f].x,y=e[f+1].y-e[f].y,p.x=1*y,p.y=-m,p.z=0*y,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let f=0;f<=t;f++){let v=i+f*h*n,M=Math.sin(v),w=Math.cos(v);for(let x=0;x<=e.length-1;x++){d.x=e[x].x*M,d.y=e[x].y,d.z=e[x].x*w,a.push(d.x,d.y,d.z),u.x=f/t,u.y=x/(e.length-1),o.push(u.x,u.y);let b=l[3*x+0]*M,P=l[3*x+1],L=l[3*x+0]*w;c.push(b,P,L)}}for(let f=0;f<t;f++)for(let v=0;v<e.length-1;v++){let M=v+f*e.length,w=M,x=M+e.length,b=M+e.length+1,P=M+1;s.push(w,x,P),s.push(b,P,x)}this.setIndex(s),this.setAttribute("position",new Ce(a,3)),this.setAttribute("uv",new Ce(o,2)),this.setAttribute("normal",new Ce(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Ya=class r extends xs{constructor(e=1,t=1,i=4,n=8){let s=new or;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},bi=class r extends lt{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new A,h=new ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*n;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(o,3)),this.setAttribute("uv",new Ce(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},mt=class r extends lt{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],d=[],u=[],p=[],g=0,_=[],m=i/2,y=0;function f(v){let M=g,w=new ce,x=new A,b=0,P=v===!0?e:t,L=v===!0?1:-1;for(let z=1;z<=n;z++)d.push(0,m*L,0),u.push(0,L,0),p.push(.5,.5),g++;let D=g;for(let z=0;z<=n;z++){let C=z/n*l+o,G=Math.cos(C),k=Math.sin(C);x.x=P*k,x.y=m*L,x.z=P*G,d.push(x.x,x.y,x.z),u.push(0,L,0),w.x=.5*G+.5,w.y=.5*k*L+.5,p.push(w.x,w.y),g++}for(let z=0;z<n;z++){let C=M+z,G=D+z;v===!0?h.push(G,G+1,C):h.push(G+1,G,C),b+=3}c.addGroup(y,b,v===!0?1:2),y+=b}(function(){let v=new A,M=new A,w=0,x=(t-e)/i;for(let b=0;b<=s;b++){let P=[],L=b/s,D=L*(t-e)+e;for(let z=0;z<=n;z++){let C=z/n,G=C*l+o,k=Math.sin(G),ae=Math.cos(G);M.x=D*k,M.y=-L*i+m,M.z=D*ae,d.push(M.x,M.y,M.z),v.set(k,x,ae).normalize(),u.push(v.x,v.y,v.z),p.push(C,1-L),P.push(g++)}_.push(P)}for(let b=0;b<n;b++)for(let P=0;P<s;P++){let L=_[P][b],D=_[P+1][b],z=_[P+1][b+1],C=_[P][b+1];h.push(L,D,C),h.push(D,z,C),w+=6}c.addGroup(y,w,0),y+=w})(),a===!1&&(e>0&&f(!0),t>0&&f(!1)),this.setIndex(h),this.setAttribute("position",new Ce(d,3)),this.setAttribute("normal",new Ce(u,3)),this.setAttribute("uv",new Ce(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wt=class r extends mt{constructor(e=1,t=1,i=32,n=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},tn=class r extends lt{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let s=[],a=[];function o(u,p,g,_){let m=_+1,y=[];for(let f=0;f<=m;f++){y[f]=[];let v=u.clone().lerp(g,f/m),M=p.clone().lerp(g,f/m),w=m-f;for(let x=0;x<=w;x++)y[f][x]=x===0&&f===m?v:v.clone().lerp(M,x/w)}for(let f=0;f<m;f++)for(let v=0;v<2*(m-f)-1;v++){let M=Math.floor(v/2);v%2==0?(l(y[f][M+1]),l(y[f+1][M]),l(y[f][M])):(l(y[f][M+1]),l(y[f+1][M+1]),l(y[f+1][M]))}}function l(u){s.push(u.x,u.y,u.z)}function c(u,p){let g=3*u;p.x=e[g+0],p.y=e[g+1],p.z=e[g+2]}function h(u,p,g,_){_<0&&u.x===1&&(a[p]=u.x-1),g.x===0&&g.z===0&&(a[p]=_/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let p=new A,g=new A,_=new A;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],g),c(t[m+2],_),o(p,g,_,u)})(n),(function(u){let p=new A;for(let g=0;g<s.length;g+=3)p.x=s[g+0],p.y=s[g+1],p.z=s[g+2],p.normalize().multiplyScalar(u),s[g+0]=p.x,s[g+1]=p.y,s[g+2]=p.z})(i),(function(){let u=new A;for(let g=0;g<s.length;g+=3){u.x=s[g+0],u.y=s[g+1],u.z=s[g+2];let _=d(u)/2/Math.PI+.5,m=(p=u,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(_,1-m)}var p;(function(){let g=new A,_=new A,m=new A,y=new A,f=new ce,v=new ce,M=new ce;for(let w=0,x=0;w<s.length;w+=9,x+=6){g.set(s[w+0],s[w+1],s[w+2]),_.set(s[w+3],s[w+4],s[w+5]),m.set(s[w+6],s[w+7],s[w+8]),f.set(a[x+0],a[x+1]),v.set(a[x+2],a[x+3]),M.set(a[x+4],a[x+5]),y.copy(g).add(_).add(m).divideScalar(3);let b=d(y);h(f,x+0,g,b),h(v,x+2,_,b),h(M,x+4,m,b)}})(),(function(){for(let g=0;g<a.length;g+=6){let _=a[g+0],m=a[g+2],y=a[g+4],f=Math.max(_,m,y),v=Math.min(_,m,y);f>.9&&v<.1&&(_<.2&&(a[g+0]+=1),m<.2&&(a[g+2]+=1),y<.2&&(a[g+4]+=1))}})()})(),this.setAttribute("position",new Ce(s,3)),this.setAttribute("normal",new Ce(s.slice(),3)),this.setAttribute("uv",new Ce(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Nn=class r extends tn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Hr=new A,Gr=new A,ga=new A,Vr=new Zi,Za=class extends lt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),s=Math.cos(Tn*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:_,b:m,c:y}=Vr;if(_.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),y.fromBufferAttribute(o,c[2]),Vr.getNormal(ga),d[0]=`${Math.round(_.x*n)},${Math.round(_.y*n)},${Math.round(_.z*n)}`,d[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,d[2]=`${Math.round(y.x*n)},${Math.round(y.y*n)},${Math.round(y.z*n)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let f=0;f<3;f++){let v=(f+1)%3,M=d[f],w=d[v],x=Vr[h[f]],b=Vr[h[v]],P=`${M}_${w}`,L=`${w}_${M}`;L in u&&u[L]?(ga.dot(u[L].normal)<=s&&(p.push(x.x,x.y,x.z),p.push(b.x,b.y,b.z)),u[L]=null):P in u||(u[P]={index0:c[f],index1:c[v],normal:ga.clone()})}}for(let g in u)if(u[g]){let{index0:_,index1:m}=u[g];Hr.fromBufferAttribute(o,_),Gr.fromBufferAttribute(o,m),p.push(Hr.x,Hr.y,Hr.z),p.push(Gr.x,Gr.y,Gr.z)}this.setAttribute("position",new Ce(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ms=class extends or{constructor(e){super(e),this.uuid=rn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new or().fromJSON(n))}return this}},ju=function(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,s=Yl(r,0,n,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,d,u,p;if(i&&(s=(function(g,_,m,y){let f=[],v,M,w,x,b;for(v=0,M=_.length;v<M;v++)w=_[v]*y,x=v<M-1?_[v+1]*y:g.length,b=Yl(g,w,x,y,!1),b===b.next&&(b.steiner=!0),f.push(ed(b));for(f.sort(Ku),v=0;v<f.length;v++)m=$u(f[v],m);return m})(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let g=t;g<n;g+=t)d=r[g],u=r[g+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return lr(s,a,t,o,l,p,0),a};function Yl(r,e,t,i,n){let s,a;if(n===(function(o,l,c,h){let d=0;for(let u=l,p=c-h;u<c;u+=h)d+=(o[p]-o[u])*(o[u+1]+o[p+1]),p=u;return d})(r,e,t,i)>0)for(s=e;s<t;s+=i)a=Zl(s,r[s],r[s+1],a);else for(s=t-i;s>=e;s-=i)a=Zl(s,r[s],r[s+1],a);return a&&Cs(a,a.next)&&(hr(a),a=a.next),a}function nn(r,e){if(!r)return r;e||(e=r);let t,i=r;do if(t=!1,i.steiner||!Cs(i,i.next)&&ot(i.prev,i,i.next)!==0)i=i.next;else{if(hr(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function lr(r,e,t,i,n,s,a){if(!r)return;!a&&s&&(function(h,d,u,p){let g=h;do g.z===0&&(g.z=Ja(g.x,g.y,d,u,p)),g.prevZ=g.prev,g.nextZ=g.next,g=g.next;while(g!==h);g.prevZ.nextZ=null,g.prevZ=null,(function(_){let m,y,f,v,M,w,x,b,P=1;do{for(y=_,_=null,M=null,w=0;y;){for(w++,f=y,x=0,m=0;m<P&&(x++,f=f.nextZ,f);m++);for(b=P;x>0||b>0&&f;)x!==0&&(b===0||!f||y.z<=f.z)?(v=y,y=y.nextZ,x--):(v=f,f=f.nextZ,b--),M?M.nextZ=v:_=v,v.prevZ=M,M=v;y=f}M.nextZ=null,P*=2}while(w>1)})(g)})(r,i,n,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?Yu(r,i,n,s):qu(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),hr(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?lr(r=Zu(nn(r),e,t),e,t,i,n,s,2):a===2&&Ju(r,e,t,i,n,s):lr(nn(r),e,t,i,n,s,1);break}}function qu(r){let e=r.prev,t=r,i=r.next;if(ot(e,t,i)>=0)return!1;let n=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=n<s?n<a?n:a:s<a?s:a,d=o<l?o<c?o:c:l<c?l:c,u=n>s?n>a?n:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=p&&En(n,o,s,l,a,c,g.x,g.y)&&ot(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Yu(r,e,t,i){let n=r.prev,s=r,a=r.next;if(ot(n,s,a)>=0)return!1;let o=n.x,l=s.x,c=a.x,h=n.y,d=s.y,u=a.y,p=o<l?o<c?o:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,_=o>l?o>c?o:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,y=Ja(p,g,e,t,i),f=Ja(_,m,e,t,i),v=r.prevZ,M=r.nextZ;for(;v&&v.z>=y&&M&&M.z<=f;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==n&&v!==a&&En(o,h,l,d,c,u,v.x,v.y)&&ot(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=p&&M.x<=_&&M.y>=g&&M.y<=m&&M!==n&&M!==a&&En(o,h,l,d,c,u,M.x,M.y)&&ot(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=y;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==n&&v!==a&&En(o,h,l,d,c,u,v.x,v.y)&&ot(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=f;){if(M.x>=p&&M.x<=_&&M.y>=g&&M.y<=m&&M!==n&&M!==a&&En(o,h,l,d,c,u,M.x,M.y)&&ot(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Zu(r,e,t){let i=r;do{let n=i.prev,s=i.next.next;!Cs(n,s)&&xc(n,i,i.next,s)&&cr(n,s)&&cr(s,n)&&(e.push(n.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),hr(i),hr(i.next),i=r=s),i=i.next}while(i!==r);return nn(i)}function Ju(r,e,t,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&td(a,o)){let l=Mc(a,o);return a=nn(a,a.next),l=nn(l,l.next),lr(a,e,t,i,n,s,0),void lr(l,e,t,i,n,s,0)}o=o.next}a=a.next}while(a!==r)}function Ku(r,e){return r.x-e.x}function $u(r,e){let t=(function(n,s){let a,o=s,l=-1/0,c=n.x,h=n.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let d=a,u=a.x,p=a.y,g,_=1/0;o=a;do c>=o.x&&o.x>=u&&c!==o.x&&En(h<p?c:l,h,u,p,h<p?l:c,h,o.x,o.y)&&(g=Math.abs(h-o.y)/(c-o.x),cr(o,n)&&(g<_||g===_&&(o.x>a.x||o.x===a.x&&Qu(a,o)))&&(a=o,_=g)),o=o.next;while(o!==d);return a})(r,e);if(!t)return e;let i=Mc(t,r);return nn(i,i.next),nn(t,t.next)}function Qu(r,e){return ot(r.prev,r,e.prev)<0&&ot(e.next,r,r.next)<0}function Ja(r,e,t,i,n){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*n|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function ed(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function En(r,e,t,i,n,s,a,o){return(n-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(n-a)*(i-o)}function td(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&xc(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1})(r,e)&&(cr(r,e)&&cr(e,r)&&(function(t,i){let n=t,s=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(s=!s),n=n.next;while(n!==t);return s})(r,e)&&(ot(r.prev,r,e.prev)||ot(r,e.prev,e))||Cs(r,e)&&ot(r.prev,r,r.next)>0&&ot(e.prev,e,e.next)>0)}function ot(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Cs(r,e){return r.x===e.x&&r.y===e.y}function xc(r,e,t,i){let n=Wr(ot(r,e,t)),s=Wr(ot(r,e,i)),a=Wr(ot(t,i,r)),o=Wr(ot(t,i,e));return n!==s&&a!==o||!(n!==0||!kr(r,t,e))||!(s!==0||!kr(r,i,e))||!(a!==0||!kr(t,r,i))||!(o!==0||!kr(t,e,i))}function kr(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Wr(r){return r>0?1:r<0?-1:0}function cr(r,e){return ot(r.prev,r,r.next)<0?ot(r,e,r.next)>=0&&ot(r,r.prev,e)>=0:ot(r,e,r.prev)<0||ot(r,r.next,e)<0}function Mc(r,e){let t=new Ka(r.i,r.x,r.y),i=new Ka(e.i,e.x,e.y),n=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Zl(r,e,t,i){let n=new Ka(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function hr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Ka(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Ui=class r{static area(e){let t=e.length,i=0;for(let n=t-1,s=0;s<t;n=s++)i+=e[n].x*e[s].y-e[s].x*e[n].y;return .5*i}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],s=[];Jl(e),Kl(i,e);let a=e.length;t.forEach(Jl);for(let l=0;l<t.length;l++)n.push(a),a+=t[l].length,Kl(i,t[l]);let o=ju(i,n);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Jl(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Kl(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var $a=class r extends lt{constructor(e=new Ms([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,f=t.UVGenerator!==void 0?t.UVGenerator:id,v,M,w,x,b,P=!1;y&&(v=y.getSpacedPoints(h),P=!0,u=!1,M=y.computeFrenetFrames(h,!1),w=new A,x=new A,b=new A),u||(m=0,p=0,g=0,_=0);let L=o.extractPoints(c),D=L.shape,z=L.holes;if(!Ui.isClockWise(D)){D=D.reverse();for(let O=0,F=z.length;O<F;O++){let V=z[O];Ui.isClockWise(V)&&(z[O]=V.reverse())}}let C=Ui.triangulateShape(D,z),G=D;for(let O=0,F=z.length;O<F;O++){let V=z[O];D=D.concat(V)}function k(O,F,V){return F||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(F,V)}let ae=D.length,ue=C.length;function ne(O,F,V){let te,Q,S,se=O.x-F.x,X=O.y-F.y,j=V.x-O.x,oe=V.y-O.y,fe=se*se+X*X,ve=se*oe-X*j;if(Math.abs(ve)>Number.EPSILON){let xe=Math.sqrt(fe),Ae=Math.sqrt(j*j+oe*oe),Me=F.x-X/xe,be=F.y+se/xe,Ue=((V.x-oe/Ae-Me)*oe-(V.y+j/Ae-be)*j)/(se*oe-X*j);te=Me+se*Ue-O.x,Q=be+X*Ue-O.y;let rt=te*te+Q*Q;if(rt<=2)return new ce(te,Q);S=Math.sqrt(rt/2)}else{let xe=!1;se>Number.EPSILON?j>Number.EPSILON&&(xe=!0):se<-Number.EPSILON?j<-Number.EPSILON&&(xe=!0):Math.sign(X)===Math.sign(oe)&&(xe=!0),xe?(te=-X,Q=se,S=Math.sqrt(fe)):(te=se,Q=X,S=Math.sqrt(fe/2))}return new ce(te/S,Q/S)}let Z=[];for(let O=0,F=G.length,V=F-1,te=O+1;O<F;O++,V++,te++)V===F&&(V=0),te===F&&(te=0),Z[O]=ne(G[O],G[V],G[te]);let re=[],W,$=Z.concat();for(let O=0,F=z.length;O<F;O++){let V=z[O];W=[];for(let te=0,Q=V.length,S=Q-1,se=te+1;te<Q;te++,S++,se++)S===Q&&(S=0),se===Q&&(se=0),W[te]=ne(V[te],V[S],V[se]);re.push(W),$=$.concat(W)}for(let O=0;O<m;O++){let F=O/m,V=p*Math.cos(F*Math.PI/2),te=g*Math.sin(F*Math.PI/2)+_;for(let Q=0,S=G.length;Q<S;Q++){let se=k(G[Q],Z[Q],te);E(se.x,se.y,-V)}for(let Q=0,S=z.length;Q<S;Q++){let se=z[Q];W=re[Q];for(let X=0,j=se.length;X<j;X++){let oe=k(se[X],W[X],te);E(oe.x,oe.y,-V)}}}let ge=g+_;for(let O=0;O<ae;O++){let F=u?k(D[O],$[O],ge):D[O];P?(x.copy(M.normals[0]).multiplyScalar(F.x),w.copy(M.binormals[0]).multiplyScalar(F.y),b.copy(v[0]).add(x).add(w),E(b.x,b.y,b.z)):E(F.x,F.y,0)}for(let O=1;O<=h;O++)for(let F=0;F<ae;F++){let V=u?k(D[F],$[F],ge):D[F];P?(x.copy(M.normals[O]).multiplyScalar(V.x),w.copy(M.binormals[O]).multiplyScalar(V.y),b.copy(v[O]).add(x).add(w),E(b.x,b.y,b.z)):E(V.x,V.y,d/h*O)}for(let O=m-1;O>=0;O--){let F=O/m,V=p*Math.cos(F*Math.PI/2),te=g*Math.sin(F*Math.PI/2)+_;for(let Q=0,S=G.length;Q<S;Q++){let se=k(G[Q],Z[Q],te);E(se.x,se.y,d+V)}for(let Q=0,S=z.length;Q<S;Q++){let se=z[Q];W=re[Q];for(let X=0,j=se.length;X<j;X++){let oe=k(se[X],W[X],te);P?E(oe.x,oe.y+v[h-1].y,v[h-1].x+V):E(oe.x,oe.y,d+V)}}}function T(O,F){let V=O.length;for(;--V>=0;){let te=V,Q=V-1;Q<0&&(Q=O.length-1);for(let S=0,se=h+2*m;S<se;S++){let X=ae*S,j=ae*(S+1);J(F+te+X,F+Q+X,F+Q+j,F+te+j)}}}function E(O,F,V){l.push(O),l.push(F),l.push(V)}function H(O,F,V){U(O),U(F),U(V);let te=n.length/3,Q=f.generateTopUV(i,n,te-3,te-2,te-1);Y(Q[0]),Y(Q[1]),Y(Q[2])}function J(O,F,V,te){U(O),U(F),U(te),U(F),U(V),U(te);let Q=n.length/3,S=f.generateSideWallUV(i,n,Q-6,Q-3,Q-2,Q-1);Y(S[0]),Y(S[1]),Y(S[3]),Y(S[1]),Y(S[2]),Y(S[3])}function U(O){n.push(l[3*O+0]),n.push(l[3*O+1]),n.push(l[3*O+2])}function Y(O){s.push(O.x),s.push(O.y)}(function(){let O=n.length/3;if(u){let F=0,V=ae*F;for(let te=0;te<ue;te++){let Q=C[te];H(Q[2]+V,Q[1]+V,Q[0]+V)}F=h+2*m,V=ae*F;for(let te=0;te<ue;te++){let Q=C[te];H(Q[0]+V,Q[1]+V,Q[2]+V)}}else{for(let F=0;F<ue;F++){let V=C[F];H(V[2],V[1],V[0])}for(let F=0;F<ue;F++){let V=C[F];H(V[0]+ae*h,V[1]+ae*h,V[2]+ae*h)}}i.addGroup(O,n.length/3-O,0)})(),(function(){let O=n.length/3,F=0;T(G,F),F+=G.length;for(let V=0,te=z.length;V<te;V++){let Q=z[V];T(Q,F),F+=Q.length}i.addGroup(O,n.length/3-O,1)})()}this.setAttribute("position",new Ce(n,3)),this.setAttribute("uv",new Ce(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new ys[n.type]().fromJSON(n)),new r(i,e.options)}},id={generateTopUV:function(r,e,t,i,n){let s=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*n],h=e[3*n+1];return[new ce(s,a),new ce(o,l),new ce(c,h)]},generateSideWallUV:function(r,e,t,i,n,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],d=e[3*i+2],u=e[3*n],p=e[3*n+1],g=e[3*n+2],_=e[3*s],m=e[3*s+1],y=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new ce(a,1-l),new ce(c,1-d),new ce(u,1-g),new ce(_,1-y)]:[new ce(o,1-l),new ce(h,1-d),new ce(p,1-g),new ce(m,1-y)]}},Qa=class r extends tn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},eo=class r extends tn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},to=class r extends lt{constructor(e=.5,t=1,i=32,n=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/(n=Math.max(1,n)),p=new A,g=new ce;for(let _=0;_<=n;_++){for(let m=0;m<=i;m++){let y=s+m/i*a;p.x=d*Math.cos(y),p.y=d*Math.sin(y),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<n;_++){let m=_*(i+1);for(let y=0;y<i;y++){let f=y+m,v=f,M=f+i+1,w=f+i+2,x=f+1;o.push(v,M,x),o.push(M,w,x)}}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},io=class r extends lt{constructor(e=new Ms([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let d=n.length/3,u=h.extractPoints(t),p=u.shape,g=u.holes;Ui.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,y=g.length;m<y;m++){let f=g[m];Ui.isClockWise(f)===!0&&(g[m]=f.reverse())}let _=Ui.triangulateShape(p,g);for(let m=0,y=g.length;m<y;m++){let f=g[m];p=p.concat(f)}for(let m=0,y=p.length;m<y;m++){let f=p[m];n.push(f.x,f.y,0),s.push(0,0,1),a.push(f.x,f.y)}for(let m=0,y=_.length;m<y;m++){let f=_[m],v=f[0]+d,M=f[1]+d,w=f[2]+d;i.push(v,M,w),l+=3}}this.setIndex(i),this.setAttribute("position",new Ce(n,3)),this.setAttribute("normal",new Ce(s,3)),this.setAttribute("uv",new Ce(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,s=t.length;n<s;n++){let a=t[n];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,s=e.shapes.length;n<s;n++){let a=t[e.shapes[n]];i.push(a)}return new r(i,e.curveSegments)}},ei=class r extends lt{constructor(e=1,t=32,i=16,n=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new A,u=new A,p=[],g=[],_=[],m=[];for(let y=0;y<=i;y++){let f=[],v=y/i,M=0;y===0&&a===0?M=.5/t:y===i&&l===Math.PI&&(M=-.5/t);for(let w=0;w<=t;w++){let x=w/t;d.x=-e*Math.cos(n+x*s)*Math.sin(a+v*o),d.y=e*Math.cos(a+v*o),d.z=e*Math.sin(n+x*s)*Math.sin(a+v*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(x+M,1-v),f.push(c++)}h.push(f)}for(let y=0;y<i;y++)for(let f=0;f<t;f++){let v=h[y][f+1],M=h[y][f],w=h[y+1][f],x=h[y+1][f+1];(y!==0||a>0)&&p.push(v,M,x),(y!==i-1||l<Math.PI)&&p.push(M,w,x)}this.setIndex(p),this.setAttribute("position",new Ce(g,3)),this.setAttribute("normal",new Ce(_,3)),this.setAttribute("uv",new Ce(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},no=class r extends tn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},On=class r extends lt{constructor(e=1,t=.4,i=12,n=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],l=[],c=[],h=new A,d=new A,u=new A;for(let p=0;p<=i;p++)for(let g=0;g<=n;g++){let _=g/n*s,m=p/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/n),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=n;g++){let _=(n+1)*p+g-1,m=(n+1)*(p-1)+g-1,y=(n+1)*(p-1)+g,f=(n+1)*p+g;a.push(_,m,f),a.push(m,y,f)}this.setIndex(a),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},ro=class r extends lt{constructor(e=1,t=.4,i=64,n=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:s,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],c=[],h=[],d=new A,u=new A,p=new A,g=new A,_=new A,m=new A,y=new A;for(let v=0;v<=i;++v){let M=v/i*s*Math.PI*2;f(M,s,a,e,p),f(M+.01,s,a,e,g),m.subVectors(g,p),y.addVectors(g,p),_.crossVectors(m,y),y.crossVectors(_,m),_.normalize(),y.normalize();for(let w=0;w<=n;++w){let x=w/n*Math.PI*2,b=-t*Math.cos(x),P=t*Math.sin(x);d.x=p.x+(b*y.x+P*_.x),d.y=p.y+(b*y.y+P*_.y),d.z=p.z+(b*y.z+P*_.z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),c.push(u.x,u.y,u.z),h.push(v/i),h.push(w/n)}}for(let v=1;v<=i;v++)for(let M=1;M<=n;M++){let w=(n+1)*(v-1)+(M-1),x=(n+1)*v+(M-1),b=(n+1)*v+M,P=(n+1)*(v-1)+M;o.push(w,x,P),o.push(x,b,P)}function f(v,M,w,x,b){let P=Math.cos(v),L=Math.sin(v),D=w/M*v,z=Math.cos(D);b.x=x*(2+z)*.5*P,b.y=x*(2+z)*L*.5,b.z=x*Math.sin(D)*.5}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},ur=class r extends lt{constructor(e=new _s(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,l=new A,c=new ce,h=new A,d=[],u=[],p=[],g=[];function _(m){h=e.getPointAt(m/t,h);let y=a.normals[m],f=a.binormals[m];for(let v=0;v<=n;v++){let M=v/n*Math.PI*2,w=Math.sin(M),x=-Math.cos(M);l.x=x*y.x+w*f.x,l.y=x*y.y+w*f.y,l.z=x*y.z+w*f.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)_(m);_(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let y=0;y<=n;y++)c.x=m/t,c.y=y/n,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let y=1;y<=n;y++){let f=(n+1)*(m-1)+(y-1),v=(n+1)*m+(y-1),M=(n+1)*m+y,w=(n+1)*(m-1)+y;g.push(f,v,w),g.push(v,M,w)}})()})(),this.setIndex(g),this.setAttribute("position",new Ce(d,3)),this.setAttribute("normal",new Ce(u,3)),this.setAttribute("uv",new Ce(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new ys[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},so=class extends lt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new A,s=new A;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start;for(let p=u,g=u+d.count;p<g;p+=3)for(let _=0;_<3;_++){let m=o.getX(p+_),y=o.getX(p+(_+1)%3);n.fromBufferAttribute(a,m),s.fromBufferAttribute(a,y),$l(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;n.fromBufferAttribute(a,h),s.fromBufferAttribute(a,d),$l(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ce(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function $l(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var _p=Object.freeze({__proto__:null,BoxGeometry:et,CapsuleGeometry:Ya,CircleGeometry:bi,ConeGeometry:Wt,CylinderGeometry:mt,DodecahedronGeometry:Nn,EdgesGeometry:Za,ExtrudeGeometry:$a,IcosahedronGeometry:Qa,LatheGeometry:xs,OctahedronGeometry:eo,PlaneGeometry:Oi,PolyhedronGeometry:tn,RingGeometry:to,ShapeGeometry:io,SphereGeometry:ei,TetrahedronGeometry:no,TorusGeometry:On,TorusKnotGeometry:ro,TubeGeometry:ur,WireframeGeometry:so});var Ft=class extends xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fi=class extends Ft{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},bs=class extends xi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Te(16777215),this.specular=new Te(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ts,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var At=class extends xi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ts,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Xr(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function nd(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Fn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];t:{e:{let a;i:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break e}a=t.length;break i}if(e>=s)break t;{let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break e}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ao=class extends Fn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rl,endingEnd:rl}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,a=e+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case sl:s=e,o=2*t-i;break;case al:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case sl:a=e,l=2*i-t;break;case al:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-t)/(n-t),_=g*g,m=_*g,y=-u*m+2*u*_-u*g,f=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,v=(-1-p)*m+(1.5+p)*_+.5*g,M=p*m-p*_;for(let w=0;w!==o;++w)s[w]=y*a[h+w]+f*a[c+w]+v*a[l+w]+M*a[d+w];return s}},oo=class extends Fn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),d=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*h;return s}},lo=class extends Fn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Qt=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xr(t,this.TimeBufferType),this.values=Xr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Xr(e.times,Array),values:Xr(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ao(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case qr:t=this.InterpolantFactoryMethodDiscrete;break;case Yr:t=this.InterpolantFactoryMethodLinear;break;case Ws:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qr;case this.InterpolantFactoryMethodLinear:return Yr;case this.InterpolantFactoryMethodSmooth:return Ws}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&nd(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ws,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(n)l=!0;else{let h=o*i,d=h-i,u=h+i;for(let p=0;p!==i;++p){let g=t[h+p];if(g!==t[d+p]||g!==t[u+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let u=0;u!==i;++u)t[d+u]=t[h+u]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Qt.prototype.TimeBufferType=Float32Array,Qt.prototype.ValueBufferType=Float32Array,Qt.prototype.DefaultInterpolation=Yr;var qi=class extends Qt{};qi.prototype.ValueTypeName="bool",qi.prototype.ValueBufferType=Array,qi.prototype.DefaultInterpolation=qr,qi.prototype.InterpolantFactoryMethodLinear=void 0,qi.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends Qt{};co.prototype.ValueTypeName="color";var ho=class extends Qt{};ho.prototype.ValueTypeName="number";var uo=class extends Fn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)si.slerpFlat(s,0,a,c-o,a,c,l);return s}},tr=class extends Qt{InterpolantFactoryMethodLinear(e){return new uo(this.times,this.values,this.getValueSize(),e)}};tr.prototype.ValueTypeName="quaternion",tr.prototype.DefaultInterpolation=Yr,tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Qt{};Yi.prototype.ValueTypeName="string",Yi.prototype.ValueBufferType=Array,Yi.prototype.DefaultInterpolation=qr,Yi.prototype.InterpolantFactoryMethodLinear=void 0,Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends Qt{};po.prototype.ValueTypeName="vector";var mo=class{constructor(e,t,i){let n=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,a===!1&&n.onStart!==void 0&&n.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,l),o===l&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},rd=new mo,fo=class{constructor(e){this.manager=e!==void 0?e:rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(n,s){i.load(e,n,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ss=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Es=class extends Ss{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},_a=new Be,Ql=new A,ec=new A,go=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dn,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Ql.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ql),ec.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ec),t.updateMatrixWorld(),_a.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_a),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(_a)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var vp=new Be,yp=new A,xp=new A;var _o=class extends go{constructor(){super(new cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dr=class extends Ss{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new _o}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Mp=new Be,bp=new Be,Sp=new Be;var Ep=new A,Tp=new si,wp=new A,Ap=new A;var Rp=new A,Cp=new si,Pp=new A,Lp=new A;var bo="\\[\\]\\.:\\/",sd=new RegExp("["+bo+"]","g"),va="[^"+bo+"]",ad="[^"+bo.replace("\\.","")+"]",od=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",va)+/(WCOD+)?/.source.replace("WCOD",ad)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",va)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",va)+"$"),ld=["material","materials","bones","map"],nt=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sd,"")}static parseTrackName(e){let t=od.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);ld.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nt.Composite=class{constructor(r,e,t){let i=t||nt.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,i)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},nt.prototype.GetterByBindingType=[nt.prototype._getValue_direct,nt.prototype._getValue_array,nt.prototype._getValue_arrayElement,nt.prototype._getValue_toArray],nt.prototype.SetterByBindingTypeAndVersioning=[[nt.prototype._setValue_direct,nt.prototype._setValue_direct_setNeedsUpdate,nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_array,nt.prototype._setValue_array_setNeedsUpdate,nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_arrayElement,nt.prototype._setValue_arrayElement_setNeedsUpdate,nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_fromArray,nt.prototype._setValue_fromArray_setNeedsUpdate,nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ip=new Float32Array(1);var Up=new ce;var Dp=new A,Np=new A;var Op=new A;var Fp=new A,Bp=new Be,zp=new Be;var Hp=new A,Gp=new Te,Vp=new Te;var kp=new A,Wp=new A,Xp=new A;var jp=new A,qp=new rr;var Yp=new ai;var Zp=new A;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Hn={coral:{id:"coral",name:"\u{1F334} \u73CA\u745A\u6D77\u7063\u74B0\u9053",subtitle:"\u5BEC\u95CA\u6D77\u5CB8\u6F02\u79FB\u9053 \xB7 \u52A0\u901F\u5E36\u8C50\u5BCC",laps:2,halfWidth:10.5,skyColor:6804735,fogColor:9168127,fogNear:90,fogFar:290,roadColor:3883602,shoulderColorA:16707722,shoulderColorB:3718648,groundColor:16639626,waterColor:165063,waypoints:[[0,0,0],[0,0,-58],[28,0,-108],[84,0,-118],[130,0,-82],[132,0,-24],[96,0,14],[124,0,64],[104,0,114],[44,0,118],[-10,0,86],[-18,0,38]],boostPadsS:[.12,.45,.78],itemRowsS:[.08,.28,.54,.74,.9],ramps:[],shortcuts:[]},volcano:{id:"volcano",name:"\u{1F30B} \u706B\u5C71\u9AEE\u593E\u5F4E",subtitle:"S\u578B\u5F4E\u9053 \xB7 \u8DF3\u53F0\u98DB\u8E8D \xB7 \u7194\u5CA9\u6377\u5F91",laps:2,halfWidth:9.5,skyColor:2888213,fogColor:4528669,fogNear:75,fogFar:250,roadColor:2565930,shoulderColorA:16347926,shoulderColorB:1579035,groundColor:4137758,waterColor:15357964,waypoints:[[0,0,0],[0,0,-56],[34,0,-98],[84,0,-92],[70,0,-44],[122,0,-24],[148,0,26],[104,4.2,68],[58,0,96],[10,0,66],[-32,0,94],[-58,0,52],[-26,0,18]],boostPadsS:[.14,.54,.84],itemRowsS:[.1,.32,.5,.7,.88],ramps:[{sStart:.545,sEnd:.585,launchVy:13.5}],shortcuts:[{start:new A(74,.15,-62),end:new A(114,.15,-16),width:4.5,boost:!0}]},sakura:{id:"sakura",name:"\u{1F338} \u6AFB\u82B1\u96D9\u9023\u9AEE\u593E",subtitle:"\u96D9\u9023\u9AEE\u593E\u5F4E \xB7 S\u578B\u82B1\u9053 \xB7 \u98DB\u8E8D\u6377\u5F91",laps:2,halfWidth:9.8,skyColor:16502760,fogColor:16574451,fogNear:90,fogFar:310,roadColor:4674921,shoulderColorA:16020150,shoulderColorB:16707722,groundColor:12318672,waterColor:3718648,waypoints:[[0,0,0],[0,0,-68],[42,0,-118],[96,0,-108],[82,0,-56],[136,0,-48],[168,0,-92],[206,0,-46],[196,2.4,22],[148,4.4,58],[102,0,92],[54,0,62],[12,0,108],[-44,0,88],[-34,0,32]],boostPadsS:[.09,.42,.68,.88],itemRowsS:[.07,.24,.46,.66,.84],ramps:[{sStart:.56,sEnd:.6,launchVy:13}],shortcuts:[{start:new A(96,.15,86),end:new A(18,.15,102),width:4.8,boost:!0}]},neon:{id:"neon",name:"\u{1F303} \u9713\u8679\u90FD\u6703\u9AD8\u901F",subtitle:"\u6975\u901F\u76F4\u7DDA \xB7 \u9023\u7E8C\u76F4\u89D2\u7529\u5C3E \xB7 \u96D9\u8DF3\u53F0",laps:2,halfWidth:9.6,skyColor:988970,fogColor:1973067,fogNear:85,fogFar:290,roadColor:1976635,shoulderColorA:2282478,shoulderColorB:15235577,groundColor:988970,waterColor:3223169,waypoints:[[0,0,0],[0,0,-82],[56,0,-116],[128,0,-116],[136,3.8,-56],[188,0,-28],[196,0,36],[142,0,56],[132,0,108],[72,4,122],[16,0,114],[-44,0,84],[-54,0,26]],boostPadsS:[.08,.3,.52,.8],itemRowsS:[.06,.22,.44,.64,.86],ramps:[{sStart:.32,sEnd:.36,launchVy:12.5},{sStart:.7,sEnd:.74,launchVy:12.5}],shortcuts:[{start:new A(186,.15,22),end:new A(140,.15,96),width:4.8,boost:!0}]}};function bc(r){let e=Hn[r]||Hn.coral,t=e.waypoints.map(([f,v,M])=>new A(f,v,M)),i=new en(t,!0,"catmullrom",.45),n=600,s=[],a=1/0,o=-1/0,l=1/0,c=-1/0;for(let f=0;f<n;f++){let v=f/n,M=i.getPointAt(v),w=i.getTangentAt(v).normalize(),x=new A(-w.z,0,w.x).normalize();M.x<a&&(a=M.x),M.x>o&&(o=M.x),M.z<l&&(l=M.z),M.z>c&&(c=M.z),s.push({idx:f,s:v,point:M,tangent:w,normal:x,halfWidth:e.halfWidth,curvature:0})}for(let f=0;f<n;f++){let v=s[(f-4+n)%n],M=s[(f+4)%n],w=v.tangent.x*M.tangent.z-v.tangent.z*M.tangent.x,x=bt.clamp(v.tangent.dot(M.tangent),-1,1),b=Math.acos(x);s[f].curvature=(w>=0?1:-1)*b}let h=i.getLength(),d=e.boostPadsS.map(f=>{let v=Math.floor(f*n)%n,M=s[v];return{s:f,idx:v,pos:M.point.clone(),tangent:M.tangent.clone(),normal:M.normal.clone(),radius:4}}),u=[];e.itemRowsS&&e.itemRowsS.forEach(f=>{let v=Math.floor(f*n)%n,M=s[v];[-3.6,0,3.6].forEach((w,x)=>{let b=M.point.clone().addScaledVector(M.normal,w);b.y+=1.05,u.push({id:`ib_${v}_${x}`,s:f,pos:b,respawnTimer:0,active:!0})})});let p=22,g={minX:a-p,maxX:o+p,minZ:l-p,maxZ:c+p,spanX:o-a+p*2,spanZ:c-l+p*2};function _(f,v,M=-1){let w=0,x=1/0;if(M>=0&&M<n){for(let C=-38;C<=38;C++){let G=(M+C+n)%n,k=s[G].point,ae=f-k.x,ue=v-k.z,ne=ae*ae+ue*ue;ne<x&&(x=ne,w=G)}if(x>400){x=1/0;for(let C=0;C<n;C++){let G=s[C].point,k=f-G.x,ae=v-G.z,ue=k*k+ae*ae;ue<x&&(x=ue,w=C)}}}else for(let z=0;z<n;z++){let C=s[z].point,G=f-C.x,k=v-C.z,ae=G*G+k*k;ae<x&&(x=ae,w=z)}let b=s[w],P=f-b.point.x,L=v-b.point.z,D=P*b.normal.x+L*b.normal.z;return{idx:w,s:b.s,point:b.point,tangent:b.tangent,normal:b.normal,lateral:D,distSq:x,halfWidth:b.halfWidth,height:b.point.y,curvature:b.curvature}}function m(f,v){if(!e.shortcuts||e.shortcuts.length===0)return null;for(let M of e.shortcuts){let w=M.end.x-M.start.x,x=M.end.z-M.start.z,b=w*w+x*x;if(b<.01)continue;let P=f-M.start.x,L=v-M.start.z,D=(P*w+L*x)/b;if(D>=-.05&&D<=1.05){let z=M.start.x+w*D,C=M.start.z+x*D;if(Math.hypot(f-z,v-C)<=M.width*.55)return M}}return null}function y(f,v=4){let M=Math.floor(f/2),w=f%2,b=((-.015-M*.018)%1+1)%1,P=Math.floor(b*n)%n,L=s[P],D=(w===0?-2.4:2.4)*(v>4?.9:1),z=L.point.clone().addScaledVector(L.normal,D),C=Math.atan2(L.tangent.x,L.tangent.z);return{pos:z,yaw:C,idx:P,s:b}}return{cfg:e,curve:i,samples:s,sampleCount:n,totalLength:h,boostPads:d,itemBoxes:u,bounds:g,projectPoint:_,isOnShortcut:m,getStartTransform:y}}var ct={baseMaxSpeed:31,accel:26,brakeDecel:38,drag:.985,steerRate:1.32,driftSteerRate:2.05,driftOutwardSlide:.14,miniTurboSpeedBonus:8.5,miniTurboDuration:.95,nitroSpeedBonus:12,nitroDuration:2.4,boostPadSpeedBonus:11,boostPadDuration:1.15,gravity:32};function mr({id:r,name:e,kartId:t="formula",isPlayer:i=!1,isAI:n=!1,color:s=3718648,accentColor:a=16707722,startTransform:o,skill:l=1,mode:c="speed"}){return{id:r,name:e,kartId:t,isPlayer:i,isAI:n,color:s,accentColor:a,skill:l,mode:c,pos:o.pos.clone(),vel:new A,yaw:o.yaw,vy:0,grounded:!0,speed:0,steerInput:0,smoothSteer:0,brakeHeld:!1,driftHeld:!1,isDrifting:!1,driftDir:0,driftCharge:0,slipAngle:0,wheelSpin:0,wheelSteer:0,nitroGauge:0,nitroSlots:c==="speed"?1:0,itemSlots:[],miniTurboWindow:0,miniTurboTimer:0,nitroTimer:0,boostPadTimer:0,shieldTimer:0,spinTimer:0,bubbleTimer:0,invulnTimer:0,trackIdx:o.idx,s:o.s,lastS:o.s,checkpointMask:0,lap:1,finished:!1,finishTimeMs:0,totalProgress:o.s,rank:1,onRampBoosted:!1}}function So(r){return r.miniTurboWindow<=0?!1:(r.miniTurboWindow=0,r.miniTurboTimer=ct.miniTurboDuration,r.speed=Math.max(r.speed,ct.baseMaxSpeed*r.skill+ct.miniTurboSpeedBonus*.75),!0)}function Gn(r){return r.nitroTimer=ct.nitroDuration,r.speed=Math.max(r.speed,ct.baseMaxSpeed*r.skill+ct.nitroSpeedBonus*.7),!0}function Sc(r,e){let t=e.projectPoint(r.pos.x,r.pos.z,r.trackIdx);r.pos.copy(t.point),r.pos.y+=.35,r.yaw=Math.atan2(t.tangent.x,t.tangent.z),r.vel.set(0,0,0),r.vy=0,r.grounded=!0,r.speed=12,r.isDrifting=!1,r.driftDir=0,r.driftCharge=0,r.slipAngle=0,r.spinTimer=0,r.bubbleTimer=0,r.invulnTimer=1}function Ec(r,e,t,i={}){let{autoMiniTurbo:n=!1,raceStarted:s=!1,totalLaps:a=2,elapsedMs:o=0,onEvent:l}=i;if(r.miniTurboWindow>0&&(r.miniTurboWindow=Math.max(0,r.miniTurboWindow-t)),r.miniTurboTimer>0&&(r.miniTurboTimer=Math.max(0,r.miniTurboTimer-t)),r.nitroTimer>0&&(r.nitroTimer=Math.max(0,r.nitroTimer-t)),r.boostPadTimer>0&&(r.boostPadTimer=Math.max(0,r.boostPadTimer-t)),r.shieldTimer>0&&(r.shieldTimer=Math.max(0,r.shieldTimer-t)),r.invulnTimer>0&&(r.invulnTimer=Math.max(0,r.invulnTimer-t)),!s){r.speed=0;return}let c=r.spinTimer>0,h=r.bubbleTimer>0;c&&(r.spinTimer=Math.max(0,r.spinTimer-t),r.slipAngle+=t*14,r.speed*=Math.pow(.2,t),r.isDrifting=!1),h&&(r.bubbleTimer=Math.max(0,r.bubbleTimer-t),r.speed*=Math.pow(.35,t),r.isDrifting=!1);let d=ct.baseMaxSpeed*(r.isAI?r.skill:1);if(r.nitroTimer>0?d+=ct.nitroSpeedBonus:r.boostPadTimer>0?d+=ct.boostPadSpeedBonus:r.miniTurboTimer>0&&(d+=ct.miniTurboSpeedBonus),r.isDrifting&&(d*=.94),h&&(d*=.45),!c&&!h)if(r.brakeHeld)r.speed=Math.max(-8,r.speed-ct.brakeDecel*t);else{let b=r.nitroTimer>0?ct.accel*1.45:ct.accel;r.speed<d?r.speed=Math.min(d,r.speed+b*t):r.speed=bt.lerp(r.speed,d,Math.min(1,t*3.2))}let u=bt.clamp(r.steerInput,-1,1),p=r.isAI?16:11;if(r.smoothSteer=bt.lerp(r.smoothSteer,u,Math.min(1,t*p)),r.wheelSteer=bt.lerp(r.wheelSteer,r.smoothSteer*.45,Math.min(1,t*14)),!c&&!h&&(r.driftHeld&&r.speed>15&&r.grounded?!r.isDrifting&&Math.abs(u)>.15&&(r.isDrifting=!0,r.driftDir=u>0?1:-1,r.driftCharge=0):r.isDrifting&&(r.driftCharge>=.25&&(r.miniTurboWindow=1.25,n||r.isAI?So(r)&&l&&l("miniTurbo",r):l&&l("miniTurboReady",r)),r.isDrifting=!1,r.driftDir=0,r.driftCharge=0)),!c){let b=bt.clamp(.45+Math.abs(r.speed)/ct.baseMaxSpeed*.47,.45,.92);if(r.isDrifting){let P=(r.driftDir*.72+r.smoothSteer*.48)*ct.driftSteerRate*b;r.yaw-=P*t,r.slipAngle=bt.lerp(r.slipAngle,-r.driftDir*.46,Math.min(1,t*10));let L=.65+Math.abs(u)*.35;r.driftCharge=Math.min(1,r.driftCharge+L*t),r.mode==="speed"&&r.nitroSlots<2&&(r.nitroGauge+=(24+Math.abs(u)*14)*t,r.nitroGauge>=100&&(r.nitroGauge-=100,r.nitroSlots=Math.min(2,r.nitroSlots+1),l&&l("nitroEarned",r)))}else r.yaw-=r.smoothSteer*ct.steerRate*b*t,r.slipAngle=bt.lerp(r.slipAngle,0,Math.min(1,t*12))}let g=Math.sin(r.yaw),_=Math.cos(r.yaw),m=g*r.speed,y=_*r.speed;if(r.isDrifting){let b=Math.cos(r.yaw),P=-Math.sin(r.yaw);m+=b*-r.driftDir*r.speed*ct.driftOutwardSlide,y+=P*-r.driftDir*r.speed*ct.driftOutwardSlide}r.pos.x+=m*t,r.pos.z+=y*t,r.wheelSpin+=r.speed*t*1.4;let f=e.projectPoint(r.pos.x,r.pos.z,r.trackIdx);r.trackIdx=f.idx;let v=e.isOnShortcut(r.pos.x,r.pos.z),M=v?v.start.y:f.height;if(e.cfg.ramps&&e.cfg.ramps.length>0)for(let b of e.cfg.ramps)f.s>=b.sStart&&f.s<=b.sEnd&&r.grounded&&r.speed>20&&!r.onRampBoosted?(r.vy=b.launchVy,r.grounded=!1,r.onRampBoosted=!0,r.boostPadTimer=Math.max(r.boostPadTimer,.9),l&&l("rampJump",r)):(f.s<b.sStart||f.s>b.sEnd+.04)&&(r.onRampBoosted=!1);if(!r.grounded||r.pos.y>M+.05?(r.vy-=ct.gravity*t,r.pos.y+=r.vy*t,r.pos.y<=M&&(r.pos.y=M,r.vy=0,r.grounded=!0)):(r.pos.y=bt.lerp(r.pos.y,M,Math.min(1,t*18)),r.vy=0,r.grounded=!0),v)v.boost&&(r.boostPadTimer=Math.max(r.boostPadTimer,.35));else{let b=f.halfWidth-.95;if(Math.abs(f.lateral)>b){let P=f.lateral>0?1:-1,L=Math.abs(f.lateral)-b;r.pos.x-=f.normal.x*P*L,r.pos.z-=f.normal.z*P*L,r.speed*=Math.pow(.75,t*4);let z=Math.atan2(f.tangent.x,f.tangent.z)-r.yaw;for(;z>Math.PI;)z-=Math.PI*2;for(;z<-Math.PI;)z+=Math.PI*2;r.yaw+=z*Math.min(1,t*3.5)}}for(let b of e.boostPads){let P=r.pos.x-b.pos.x,L=r.pos.z-b.pos.z;P*P+L*L<b.radius*b.radius&&r.grounded&&r.boostPadTimer<.85&&(r.boostPadTimer=ct.boostPadDuration,r.speed=Math.max(r.speed,ct.baseMaxSpeed+ct.boostPadSpeedBonus*.8),r.mode==="speed"&&r.nitroSlots<2&&(r.nitroGauge=Math.min(100,r.nitroGauge+25)),l&&l("boostPad",r))}let w=r.lastS,x=f.s;x>=.2&&x<=.35&&(r.checkpointMask|=1),x>=.45&&x<=.6&&(r.checkpointMask|=2),x>=.7&&x<=.85&&(r.checkpointMask|=4),w>.85&&x<.15&&(r.checkpointMask&7)===7&&(r.checkpointMask=0,r.finished||(r.lap>=a?(r.finished=!0,r.finishTimeMs=o,r.lap=a,l&&l("finish",r)):(r.lap+=1,l&&l("lap",r)))),r.lastS=x,r.s=x,r.totalProgress=r.finished?a+10-r.finishTimeMs*1e-5:r.lap-1+x}function Tc(r){for(let i=0;i<r.length;i++)for(let n=i+1;n<r.length;n++){let s=r[i],a=r[n],o=a.pos.x-s.pos.x,l=a.pos.z-s.pos.z,c=o*o+l*l;if(c>1e-4&&c<4.2025&&Math.abs(s.pos.y-a.pos.y)<1.8){let h=Math.sqrt(c),d=(2.05-h)*.5,u=o/h,p=l/h;s.pos.x-=u*d,s.pos.z-=p*d,a.pos.x+=u*d,a.pos.z+=p*d}}}var Eo={banana:{id:"banana",icon:"\u{1F34C}",name:"\u9999\u8549\u76AE"},missile:{id:"missile",icon:"\u{1F680}",name:"\u8FFD\u8E64\u98DB\u5F48"},bubble:{id:"bubble",icon:"\u{1FAE7}",name:"\u6C34\u6CE1"},shield:{id:"shield",icon:"\u{1F6E1}\uFE0F",name:"\u8B77\u76FE"},nitro:{id:"nitro",icon:"\u26A1",name:"\u6C2E\u6C23\u52A0\u901F"}},cd=["banana","shield","nitro","bubble"],hd=["missile","nitro","bubble","shield","banana"];function ud(r,e){let t=r<=Math.ceil(e/2)?cd:hd;return t[Math.floor(Math.random()*t.length)]}function wc(){return{hazards:[],projectiles:[],nextId:1}}function Ac(r,e,t,i){for(let n of r.itemBoxes){if(!n.active){n.respawnTimer-=t,n.respawnTimer<=0&&(n.active=!0);continue}for(let s of e){if(s.mode!=="item"||s.finished)continue;let a=s.pos.x-n.pos.x,o=s.pos.z-n.pos.z,l=s.pos.y+.8-n.pos.y;if(a*a+o*o<4.2&&Math.abs(l)<2.4){if(n.active=!1,n.respawnTimer=4,s.itemSlots.length<2){let c=ud(s.rank,e.length);s.itemSlots.push(c),i&&i("itemPickup",s,c)}break}}}}function Ps(r,e,t,i=0,n){if(e.mode!=="item"||e.itemSlots.length===0)return!1;let s=Math.min(i,e.itemSlots.length-1),a=e.itemSlots.splice(s,1)[0];if(!a)return!1;if(a==="nitro")return Gn(e),n&&n("nitro",e),!0;if(a==="shield")return e.shieldTimer=4,n&&n("shield",e),!0;if(a==="banana"){let o=-Math.sin(e.yaw)*2.6,l=-Math.cos(e.yaw)*2.6;return r.hazards.push({id:r.nextId++,type:"banana",ownerId:e.id,pos:new A(e.pos.x+o,e.pos.y+.35,e.pos.z+l),ttl:22,graceTimer:.4}),n&&n("itemUse",e,a),!0}if(a==="missile"){let o=[...t].filter(d=>d.id!==e.id&&!d.finished),l=o.find(d=>d.rank===e.rank-1)||o[0]||null,c=Math.sin(e.yaw)*2.2,h=Math.cos(e.yaw)*2.2;return r.projectiles.push({id:r.nextId++,type:"missile",ownerId:e.id,targetId:l?l.id:null,pos:new A(e.pos.x+c,e.pos.y+.85,e.pos.z+h),yaw:e.yaw,speed:72,ttl:4.5}),n&&n("itemUse",e,a),!0}if(a==="bubble"){let l=[...t].filter(c=>c.id!==e.id&&!c.finished).sort((c,h)=>c.rank-h.rank)[0];return l&&(l.shieldTimer>0?(l.shieldTimer=0,n&&n("shieldBlock",l)):l.invulnTimer<=0&&(l.bubbleTimer=1.75,l.invulnTimer=1,n&&n("bubbleHit",l,e))),n&&n("itemUse",e,a),!0}return!1}function Rc(r,e,t,i){for(let n=r.hazards.length-1;n>=0;n--){let s=r.hazards[n];if(s.ttl-=t,s.graceTimer>0&&(s.graceTimer-=t),s.ttl<=0){r.hazards.splice(n,1);continue}let a=!1;for(let o of e){if(o.id===s.ownerId&&s.graceTimer>0||o.finished)continue;let l=o.pos.x-s.pos.x,c=o.pos.z-s.pos.z;if(l*l+c*c<2.6&&Math.abs(o.pos.y-s.pos.y)<1.8){o.shieldTimer>0?(o.shieldTimer=0,i&&i("shieldBlock",o)):o.invulnTimer<=0&&(o.spinTimer=1.15,o.invulnTimer=1.2,i&&i("hit",o)),r.hazards.splice(n,1),a=!0;break}}}for(let n=r.projectiles.length-1;n>=0;n--){let s=r.projectiles[n];if(s.ttl-=t,s.ttl<=0){r.projectiles.splice(n,1);continue}let a=e.find(o=>o.id===s.targetId&&!o.finished);if(a){let o=a.pos.x-s.pos.x,l=a.pos.z-s.pos.z,h=Math.atan2(o,l)-s.yaw;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;s.yaw+=bt.clamp(h,-4.5*t,4.5*t),s.pos.y=bt.lerp(s.pos.y,a.pos.y+.85,Math.min(1,t*8))}s.pos.x+=Math.sin(s.yaw)*s.speed*t,s.pos.z+=Math.cos(s.yaw)*s.speed*t;for(let o of e){if(o.id===s.ownerId||o.finished)continue;let l=o.pos.x-s.pos.x,c=o.pos.z-s.pos.z;if(l*l+c*c<3.4&&Math.abs(o.pos.y-s.pos.y)<2.2){o.shieldTimer>0?(o.shieldTimer=0,i&&i("shieldBlock",o)):o.invulnTimer<=0&&(o.spinTimer=1.3,o.invulnTimer=1.4,i&&i("hit",o)),r.projectiles.splice(n,1);break}}}}var sn=[{id:"ai_1",name:"\u9583\u96FB\u963F\u8C6A",kartId:"formula",color:16007006,accent:16707722,skill:.99,lane:-2.2},{id:"ai_2",name:"\u6F02\u79FB\u5C0F\u8FA3\u6912",kartId:"banana",color:16436245,accent:3718648,skill:.96,lane:2.2},{id:"ai_3",name:"\u706B\u5C71\u767C\u53D4",kartId:"buggy",color:16347926,accent:16638023,skill:.93,lane:-.8},{id:"ai_4",name:"\u6D77\u7063\u54AA\u54AA",kartId:"bathtub",color:16317180,accent:3718648,skill:.9,lane:1.5},{id:"ai_5",name:"\u6975\u901F\u963F\u54F2",kartId:"formula",color:6514417,accent:16498468,skill:1.01,lane:.5}];function Cc(r,e,t,i,n,s){if(!r.isAI||r.finished)return;let a=Math.round(14+r.speed*.22),o=(r.trackIdx+a)%e.sampleCount,l=e.samples[o],c=r._laneOffset||0,h=l.point.clone().addScaledVector(l.normal,c);if(t&&t.hazards.length>0)for(let f of t.hazards){let v=f.pos.x-r.pos.x,M=f.pos.z-r.pos.z;if(v*v+M*M<64){let x=Math.cos(r.yaw),b=-Math.sin(r.yaw),P=v*x+M*b;h.addScaledVector(l.normal,P>0?-3:3);break}}let d=h.x-r.pos.x,u=h.z-r.pos.z,g=Math.atan2(d,u)-r.yaw;for(;g>Math.PI;)g-=Math.PI*2;for(;g<-Math.PI;)g+=Math.PI*2;let _=bt.clamp(-g*2.2,-1,1);r.steerInput=_;let m=(r.trackIdx+10)%e.sampleCount,y=Math.abs(e.samples[m].curvature);r.driftHeld=y>.14&&Math.abs(_)>.35&&r.speed>24,r.brakeHeld=!1,r.mode==="speed"&&r.nitroSlots>0&&r.nitroTimer<=0&&y<.08&&(r.nitroSlots-=1,Gn(r),s&&s("nitro",r)),r.mode==="item"&&r.itemSlots.length>0&&(r._aiItemCooldown=(r._aiItemCooldown||0)-n,r._aiItemCooldown<=0&&(r._aiItemCooldown=1.2+Math.random()*1.8,Ps(t,r,i,0,s)))}var Pc=[{id:"formula",name:"\u70C8\u7130 F1 \u5EE0\u8ECA",icon:"\u{1F3CE}\uFE0F",tag:"\u78B3\u7E96\u5C3E\u7FFC \xB7 \u6975\u81F4\u6D41\u7DDA",price:0,color:14427686,accent:1976635},{id:"buggy",name:"\u6C99\u7058\u8D8A\u91CE\u5409\u666E",icon:"\u{1F699}",tag:"\u9632\u6EFE\u7C60 \xB7 \u8D8A\u91CE\u5927\u80CE",price:1500,color:14251782,accent:3359061},{id:"banana",name:"\u9EC3\u91D1\u9999\u8549\u8D85\u8DD1",icon:"\u{1F34C}",tag:"\u9AD8\u5149\u70E4\u6F06 \xB7 \u60E1\u641E\u92FC\u7BA1\u5E95\u76E4",price:3500,color:16436245,accent:7421714},{id:"bathtub",name:"\u7687\u5BB6\u6309\u6469\u6D74\u7F38\u8ECA",icon:"\u{1F6C1}",tag:"\u9676\u74F7\u91C9\u9762 \xB7 \u9285\u88FD\u84EE\u84EC\u982D",price:6800,color:16317180,accent:3718648}];function Si(r){return Pc.find(e=>e.id===r)||Pc[0]}var Vn=new Ft({color:4674921,metalness:.8,roughness:.28}),Ic=new Ft({color:14870768,metalness:.95,roughness:.12}),an=new Ft({color:1579035,metalness:.35,roughness:.45}),Lc=new Ft({color:1120295,metalness:.05,roughness:.88}),dd=new Ft({color:13358561,metalness:.88,roughness:.18}),pd=new Fi({color:988970,metalness:.2,roughness:.08,clearcoat:1});function Uc(r,e,t,i=!1){let n=new St,s=new mt(r,r,e,24);s.rotateZ(Math.PI/2);let a=new pe(s,Lc);if(n.add(a),i){let p=new et(e*1.03,.08,.12);for(let g=0;g<10;g++){let _=g/10*Math.PI*2,m=new pe(p,Lc);m.position.set(0,Math.cos(_)*r,Math.sin(_)*r),m.rotation.x=_,a.add(m)}}let o=r*.6,l=new mt(o,o,e*1.02,18);l.rotateZ(Math.PI/2);let c=new pe(l,dd);a.add(c);let h=new et(e*1.04,o*1.75,.06);for(let p=0;p<5;p++){let g=new pe(h,Ic);g.rotation.x=p*Math.PI/5,a.add(g)}let d=new Ft({color:t,metalness:.5,roughness:.35}),u=new pe(new et(e*.5,r*.48,r*.36),d);return u.position.set(0,r*.18,-r*.25),n.add(u),{pivot:n,tire:a}}function Ls(r){let e=new St,t=new Ft({color:r,roughness:.6}),i=new Fi({color:r,metalness:.3,roughness:.15,clearcoat:1,clearcoatRoughness:.08}),n=new pe(new mt(.24,.28,.48,12),t);n.position.y=.24,e.add(n);let s=new pe(new ei(.36,18,14),i);s.position.y=.68,e.add(s);let a=new pe(new ei(.37,16,10,-Math.PI*.35,Math.PI*.7,Math.PI*.28,Math.PI*.32),pd);return a.position.y=.68,a.rotation.y=Math.PI*.5,e.add(a),e}function md(r,e,t=!1){let i=new pe(new et(1.05,.12,2.05),an);i.position.y=.28,r.add(i);let n=new mt(.05,.05,1.9,8);n.rotateX(Math.PI/2),[-.58,.58].forEach(_=>{let m=new pe(n,Vn);m.position.set(_,.32,0),r.add(m)});let s=new et(1.62,.05,.08);[.82,-.82].forEach(_=>{let m=new pe(s,Vn);m.position.set(0,.34,_),r.add(m)});let a=new pe(new mt(.035,.04,.55,8),Vn);a.position.set(0,.66,.45),a.rotation.x=-.55,r.add(a);let o=new pe(new On(.18,.03,8,16),an);o.position.set(0,.86,.28),o.rotation.x=-.45,r.add(o);let l=new mt(.075,.085,.65,12);l.rotateX(Math.PI/2),[-.32,.32].forEach(_=>{let m=new pe(l,Ic);m.position.set(_,.44,-1.25),r.add(m)});let c=t?.42:.34,h=t?.46:.37,d=t?.34:.28,u=t?.4:.34,p=[[-.86,c,.82,!0,c,d],[.86,c,.82,!0,c,d],[-.9,h,-.82,!1,h,u],[.9,h,-.82,!1,h,u]],g=[];return p.forEach(([_,m,y,f,v,M])=>{let{pivot:w,tire:x}=Uc(v,M,e,t);w.position.set(_,m,y),r.add(w),g.push({pivot:w,wMesh:x,isFront:f})}),g}function Dc(r,e=3718648){let t=Si(r),i=new St,n=new pe(new bi(1.45,20),new vt({color:0,transparent:!0,opacity:.36}));n.rotation.x=-Math.PI/2,n.position.y=.05,i.add(n);let s=new St;i.add(s);let a=t.id==="buggy",o=md(s,t.id==="formula"?15680580:t.color,a),l=new Fi({color:t.id==="formula"&&e!==3718648?e:t.color,metalness:t.id==="formula"?.45:.15,roughness:.18,clearcoat:1,clearcoatRoughness:.08});if(t.id==="formula"){let _=new pe(new et(.95,.42,1.85),l);_.position.set(0,.48,.05),s.add(_);let m=new pe(new Wt(.42,1.15,16),l);m.rotation.x=Math.PI/2,m.scale.set(1.1,1,.52),m.position.set(0,.42,1.32),s.add(m);let y=new pe(new et(1.75,.07,.36),an);y.position.set(0,.24,1.58),s.add(y),[-.56,.56].forEach(w=>{let x=new pe(new et(.32,.34,1.1),l);x.position.set(w,.44,-.05),s.add(x)});let f=new pe(new et(.14,.45,.28),an);f.position.set(0,.85,-1.05),s.add(f);let v=new pe(new et(1.68,.1,.44),an);v.position.set(0,1.08,-1.08),s.add(v);let M=Ls(t.color);M.position.set(0,.46,-.15),s.add(M)}else if(t.id==="buggy"){let _=new pe(new et(1.25,.48,2.05),l);_.position.set(0,.54,0),s.add(_);let m=new pe(new mt(.06,.06,1.35,10),Vn);m.rotation.z=Math.PI/2,m.position.set(0,.45,1.25),s.add(m);let y=new mt(.045,.045,1.35,8);[-.52,.52].forEach(x=>{let b=new pe(y,Vn);b.position.set(x,1.08,-.15),b.rotation.x=.22,s.add(b)});let f=new pe(new mt(.045,.045,1.15,8),Vn);f.rotation.z=Math.PI/2,f.position.set(0,1.62,-.05),s.add(f);let v=new vt({color:16707722});[-.28,.28].forEach(x=>{let b=new pe(new mt(.12,.12,.14,12),an);b.rotation.x=Math.PI/2,b.position.set(x,1.72,.02),s.add(b);let P=new pe(new bi(.1,12),v);P.position.set(x,1.72,.1),s.add(P)});let M=Uc(.36,.24,t.accent,!0);M.pivot.rotation.y=Math.PI/2,M.pivot.position.set(0,.85,-1.15),s.add(M.pivot);let w=Ls(15357964);w.position.set(0,.56,-.1),s.add(w)}else if(t.id==="banana"){let _=new en([new A(0,.58,1.55),new A(0,.42,.65),new A(0,.45,-.45),new A(0,.88,-1.38)]),m=new ur(_,28,.44,16,!1),y=new pe(m,l);y.scale.set(1.25,.85,1),s.add(y);let f=new Ft({color:4528643,roughness:.7}),v=new pe(new Wt(.18,.36,12),f);v.rotation.x=Math.PI*.42,v.position.set(0,.56,1.68),s.add(v);let M=new pe(new mt(.11,.18,.42,12),f);M.rotation.x=-.55,M.position.set(0,.98,-1.52),s.add(M);let w=new pe(new et(1.5,.08,.34),an);w.position.set(0,.96,-1.12),s.add(w);let x=Ls(16436245);x.position.set(0,.52,-.05),s.add(x)}else{let _=new Fi({color:16777215,roughness:.08,metalness:.05,clearcoat:1,clearcoatRoughness:.05}),m=new Ft({color:16498468,metalness:.9,roughness:.18}),y=new Fi({color:14742270,roughness:.15,clearcoat:.9,transparent:!0,opacity:.9}),f=new pe(new mt(.68,.56,.62,24),_);f.scale.set(1,1,1.55),f.position.set(0,.62,.02),s.add(f);let v=new pe(new On(.66,.075,12,28),_);v.rotation.x=Math.PI/2,v.scale.set(1,1.55,1),v.position.set(0,.93,.02),s.add(v);let M=new pe(new mt(.045,.055,.52,10),m);M.position.set(0,1.15,.88),s.add(M);let w=new pe(new Wt(.16,.22,14),m);w.rotation.x=-Math.PI*.35,w.position.set(0,1.38,.78),s.add(w);let x=new ei(.16,12,10);[[-.25,.92,.45],[.28,.95,.38],[0,.94,.62],[-.32,.91,-.35],[.3,.93,-.4]].forEach(([P,L,D])=>{let z=new pe(x,y);z.position.set(P,L,D),s.add(z)});let b=Ls(3718648);b.position.set(0,.62,-.1),s.add(b)}let c=new Wt(.2,.95,10);c.rotateX(-Math.PI/2);let h=new vt({color:3718648}),d=new pe(c,h);d.position.set(-.32,.44,-1.78),d.visible=!1,s.add(d);let u=new pe(c,h);u.position.set(.32,.44,-1.78),u.visible=!1,s.add(u);let p=new pe(new ei(1.75,18,14),new vt({color:2282478,transparent:!0,opacity:.32,wireframe:!0}));p.position.y=.88,p.visible=!1,i.add(p);let g=new pe(new ei(1.85,18,14),new vt({color:6333946,transparent:!0,opacity:.45}));return g.position.y=1,g.visible=!1,i.add(g),{root:i,bodyGroup:s,wheels:o,flameL:d,flameR:u,flameMat:h,shieldMesh:p,bubbleMesh:g}}var Is=class{constructor(e){this.canvas=e;let t=navigator.maxTouchPoints>0||window.innerWidth<=960;this.renderer=new sr({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t?1.5:2)),this.renderer.outputColorSpace=gt,this.scene=new ps,this.camera=new Lt(62,16/9,.5,450),this.worldGroup=new St,this.scene.add(this.worldGroup),this.kartMeshes=new Map,this.itemBoxMeshes=[],this.hazardMeshes=new Map,this.projectileMeshes=new Map,this.sparkPool=[],this.camPos=new A(0,6,12),this.camLook=new A(0,1,0),this.currentFov=62,this._setupLights(),this._initSparkPool(),this.resize()}_setupLights(){this.hemiLight=new Es(16777215,3359061,1.25),this.scene.add(this.hemiLight),this.dirLight=new dr(16776171,1.45),this.dirLight.position.set(60,110,45),this.scene.add(this.dirLight),this.rimLight=new dr(9684477,.55),this.rimLight.position.set(-50,40,-60),this.scene.add(this.rimLight)}_initSparkPool(){let e=new ei(.16,6,6);for(let t=0;t<40;t++){let i=new vt({color:16498468,transparent:!0,opacity:.9}),n=new pe(e,i);n.visible=!1,this.scene.add(n),this.sparkPool.push({mesh:n,life:0,vx:0,vy:0,vz:0})}}spawnSpark(e,t){for(let i of this.sparkPool)if(i.life<=0){i.life=.28,i.mesh.position.copy(e),i.mesh.material.color.setHex(t),i.mesh.visible=!0,i.vx=(Math.random()-.5)*6,i.vy=2+Math.random()*4,i.vz=(Math.random()-.5)*6;break}}resize(){let e=this.canvas.clientWidth||window.innerWidth||800,t=this.canvas.clientHeight||window.innerHeight||450;this.renderer.setSize(e,t,!1),this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix()}clearWorld(){for(;this.worldGroup.children.length>0;){let e=this.worldGroup.children[0];this.worldGroup.remove(e)}this.kartMeshes.clear(),this.itemBoxMeshes=[],this.hazardMeshes.forEach(e=>this.scene.remove(e)),this.hazardMeshes.clear(),this.projectileMeshes.forEach(e=>this.scene.remove(e)),this.projectileMeshes.clear()}buildTrackScene(e,t){this.clearWorld();let i=e.cfg;this.scene.background=new Te(i.skyColor),this.scene.fog=new ds(i.fogColor,i.fogNear,i.fogFar);let n=new Oi(900,900),s=new vt({color:i.waterColor}),a=new pe(n,s);a.rotation.x=-Math.PI/2,a.position.y=-1.6,this.worldGroup.add(a);let o=new bi(210,48),l=new At({color:i.groundColor}),c=new pe(o,l);if(c.rotation.x=-Math.PI/2,c.position.set(45,-.35,5),this.worldGroup.add(c),this._buildRoadRibbon(e),i.shortcuts&&i.shortcuts.length>0&&i.shortcuts.forEach(h=>{let d=h.start.distanceTo(h.end),u=h.start.clone().add(h.end).multiplyScalar(.5),p=Math.atan2(h.end.x-h.start.x,h.end.z-h.start.z),g=new et(h.width,.35,d),_=new At({color:16347926,emissive:10105874,emissiveIntensity:.45}),m=new pe(g,_);m.position.copy(u),m.position.y-=.08,m.rotation.y=p,this.worldGroup.add(m)}),this._buildStartGantry(e),e.boostPads.forEach(h=>{let d=new Oi(5.2,6.5),u=new vt({color:2282478,side:pr}),p=new pe(d,u);p.position.copy(h.pos),p.position.y+=.07,p.rotation.x=-Math.PI/2,p.rotation.z=-Math.atan2(h.tangent.x,h.tangent.z),this.worldGroup.add(p)}),t==="item"){let h=new et(1.45,1.45,1.45);e.itemBoxes.forEach(d=>{let u=new bs({color:16498468,emissive:16096779,emissiveIntensity:.5,transparent:!0,opacity:.92}),p=new pe(h,u);p.position.copy(d.pos),this.worldGroup.add(p),this.itemBoxMeshes.push({data:d,mesh:p})})}this._buildScenery(e)}_buildRoadRibbon(e){let t=e.samples,i=t.length,n=e.cfg,s=[],a=[],o=[],l=[],c=[],h=new Te(n.shoulderColorA),d=new Te(n.shoulderColorB);for(let m=0;m<=i;m++){let y=t[m%i],f=y.halfWidth,v=f+1.1,M=y.point.clone().addScaledVector(y.normal,-f),w=y.point.clone().addScaledVector(y.normal,f);s.push(M.x,M.y+.02,M.z),s.push(w.x,w.y+.02,w.z);let x=y.point.clone().addScaledVector(y.normal,-v),b=y.point.clone().addScaledVector(y.normal,v);o.push(x.x,x.y-.02,x.z),o.push(b.x,b.y-.02,b.z);let P=Math.floor(m/4)%2===0?h:d;if(l.push(P.r,P.g,P.b,P.r,P.g,P.b),m<i){let L=m*2;a.push(L,L+1,L+2,L+1,L+3,L+2),c.push(L,L+1,L+2,L+1,L+3,L+2)}}let u=new lt;u.setAttribute("position",new Ce(s,3)),u.setIndex(a),u.computeVertexNormals();let p=new At({color:n.roadColor,side:pr});this.worldGroup.add(new pe(u,p));let g=new lt;g.setAttribute("position",new Ce(o,3)),g.setAttribute("color",new Ce(l,3)),g.setIndex(c),g.computeVertexNormals();let _=new At({vertexColors:!0,side:pr});this.worldGroup.add(new pe(g,_))}_buildStartGantry(e){let t=e.samples[0],i=Math.atan2(t.tangent.x,t.tangent.z),n=new St;n.position.copy(t.point),n.rotation.y=i;let s=t.halfWidth+.8,a=new et(.9,6.2,.9),o=new At({color:16317180}),l=new pe(a,o);l.position.set(-s,3.1,0),n.add(l);let c=new pe(a,o);c.position.set(s,3.1,0),n.add(c);let h=new et(s*2+1.2,1.4,.7),d=new At({color:15680580}),u=new pe(h,d);u.position.set(0,6,0),n.add(u);let p=new Oi(t.halfWidth*1.9,2.2),g=new vt({color:16317180,side:pr}),_=new pe(p,g);_.rotation.x=-Math.PI/2,_.position.y=.05,n.add(_),this.worldGroup.add(n)}_buildScenery(e){let t=e.cfg.id,i=t==="coral",n=t==="sakura",s=t==="neon",a=new mt(.28,.45,5.2,6),o=new At({color:n?6044193:9584654}),l=new Wt(2.6,1.6,6),c=new At({color:1483594}),h=new Nn(2.4,0),d=new At({color:16020150}),u=new At({color:16502760}),p=new Nn(2.8,0),g=new At({color:i?16478597:n?9741240:1841431}),_=new vt({color:16347926}),m=new vt({color:2282478}),y=new vt({color:15235577}),f=new et(3.2,12,3.2),v=new At({color:1976635});for(let M=0;M<e.sampleCount;M+=18){let w=e.samples[M],x=M%36===0?1:-1,b=w.halfWidth+5.5+M%5,P=w.point.clone().addScaledVector(w.normal,x*b),L=e.projectPoint(P.x,P.z);if(!(Math.abs(L.lateral)<L.halfWidth+3.5))if(i){let D=new St;D.position.set(P.x,-.3,P.z);let z=new pe(a,o);z.position.y=2.6,z.rotation.z=x*.12,D.add(z);let C=new pe(l,c);if(C.position.set(x*-.3,5.4,0),D.add(C),this.worldGroup.add(D),M%54===0){let G=new pe(p,g);G.position.set(P.x+x*3.5,.2,P.z),G.scale.set(.7,.9,.7),this.worldGroup.add(G)}}else if(n){let D=new St;D.position.set(P.x,-.3,P.z);let z=new pe(a,o);z.position.y=2.4,z.rotation.z=x*.08,D.add(z);let C=new pe(h,M%36===0?d:u);if(C.position.set(0,5.2,0),C.scale.set(1.2,.85,1.2),D.add(C),this.worldGroup.add(D),M%54===0){let G=new pe(p,g);G.position.set(P.x+x*2.8,.4,P.z),G.scale.set(.45,.8,.45),this.worldGroup.add(G)}}else if(s){let D=new St,z=.8+M%4*.45;D.position.set(P.x,5*z-.5,P.z);let C=new pe(f,v);C.scale.y=z,D.add(C);let G=new pe(new et(3.35,.45,3.35),M%36===0?m:y);G.position.y=3.5*z,D.add(G),this.worldGroup.add(D)}else{let D=new pe(p,g);if(D.position.set(P.x,1.4,P.z),D.scale.set(1.1,2.2+M%3*.6,1.1),this.worldGroup.add(D),M%36===0){let z=new pe(new bi(4.2,10),_);z.rotation.x=-Math.PI/2,z.position.set(P.x+x*4.5,-.25,P.z),this.worldGroup.add(z)}}}}_createKartMesh(e){let t=Dc(e.kartId||"formula",e.color);return this.worldGroup.add(t.root),t}syncAndRender(e,t,i,n,s){for(let a of e){let o=this.kartMeshes.get(a.id);o||(o=this._createKartMesh(a),this.kartMeshes.set(a.id,o)),o.root.position.copy(a.pos),o.root.rotation.y=a.yaw,o.bodyGroup.rotation.y=a.slipAngle,o.bodyGroup.rotation.z=a.isDrifting?a.driftDir*-.09:a.steerInput*-.05;for(let c of o.wheels)c.isFront&&(c.pivot.rotation.y=-a.wheelSteer),c.wMesh.rotation.x=a.wheelSpin;let l=a.nitroTimer>0||a.miniTurboTimer>0||a.boostPadTimer>0;if(o.flameL.visible=l,o.flameR.visible=l,l){let c=.85+Math.sin(s*36)*.25;o.flameMat.color.setHex(a.nitroTimer>0?3718648:16347926),o.flameL.scale.set(1,1,c),o.flameR.scale.set(1,1,c)}if(a.isDrifting&&a.grounded&&Math.random()<.65){let c=a.driftCharge>.7?3718648:a.driftCharge>.3?16347926:16707722,h=new A(-Math.sin(a.yaw)*1.1,.25,-Math.cos(a.yaw)*1.1);this.spawnSpark(a.pos.clone().add(h),c)}o.shieldMesh.visible=a.shieldTimer>0,a.shieldTimer>0&&(o.shieldMesh.rotation.y+=n*2.2),o.bubbleMesh.visible=a.bubbleTimer>0,a.bubbleTimer>0?o.bodyGroup.position.y=Math.sin(s*8)*.22+.35:o.bodyGroup.position.y=0}for(let a of this.itemBoxMeshes)a.mesh.visible=a.data.active,a.data.active&&(a.mesh.rotation.y+=n*2.2,a.mesh.rotation.x+=n*1.1,a.mesh.position.y=a.data.pos.y+Math.sin(s*3.5+a.data.s*10)*.2);for(let a of this.sparkPool)a.life>0&&(a.life-=n,a.mesh.position.x+=a.vx*n,a.mesh.position.y+=a.vy*n,a.mesh.position.z+=a.vz*n,a.vy-=14*n,a.life<=0&&(a.mesh.visible=!1));if(this._syncDynamicEntities(i),t){let a=Math.sin(t.yaw),o=Math.cos(t.yaw),l=7.4,c=3.6,h=new A(t.pos.x-a*l,t.pos.y+c,t.pos.z-o*l),d=new A(t.pos.x+a*6,t.pos.y+1.2,t.pos.z+o*6);this.camPos.lerp(h,Math.min(1,n*10)),this.camLook.lerp(d,Math.min(1,n*14)),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLook);let u=t.nitroTimer>0?74:t.miniTurboTimer>0||t.boostPadTimer>0?68:62;this.currentFov=bt.lerp(this.currentFov,u,Math.min(1,n*8)),Math.abs(this.camera.fov-this.currentFov)>.05&&(this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix())}this.renderer.render(this.scene,this.camera)}_syncDynamicEntities(e){if(!e)return;let t=new Set(e.hazards.map(n=>n.id));for(let[n,s]of this.hazardMeshes.entries())t.has(n)||(this.scene.remove(s),this.hazardMeshes.delete(n));for(let n of e.hazards)if(!this.hazardMeshes.has(n.id)){let s=new pe(new Wt(.55,.9,8),new At({color:16436245}));s.position.copy(n.pos),this.scene.add(s),this.hazardMeshes.set(n.id,s)}let i=new Set(e.projectiles.map(n=>n.id));for(let[n,s]of this.projectileMeshes.entries())i.has(n)||(this.scene.remove(s),this.projectileMeshes.delete(n));for(let n of e.projectiles){let s=this.projectileMeshes.get(n.id);if(!s){let a=new Wt(.45,1.4,8);a.rotateX(Math.PI/2),s=new pe(a,new vt({color:15680580})),this.scene.add(s),this.projectileMeshes.set(n.id,s)}s.position.copy(n.pos),s.rotation.y=n.yaw}}};var fd="https://playground-e67f0-default-rtdb.asia-southeast1.firebasedatabase.app";function gd(){let r=[window.TOWER_RTDB_URL,window.firebaseConfig&&window.firebaseConfig.databaseURL,(()=>{try{return localStorage.getItem("tower_rtdb_url")||""}catch{return""}})(),fd];for(let e of r)if(typeof e=="string"&&/^https:\/\/.+\.firebaseio\.com|^https:\/\/.+\.firebasedatabase\.app/i.test(e.trim()))return e.trim().replace(/\/+$/,"");return""}var Us=class{constructor(){this.rtdbUrl=gd(),this.isRtdbReady=!!this.rtdbUrl,this.roomCode="",this.playerId="",this.isHost=!1,this.roomData=null,this.pollTimer=null,this.raceSyncTimer=null,this.racePollTimer=null,this.onRoomUpdate=null,this.onRemoteRaceUpdate=null,this._pushBusy=!1,this._pollBusy=!1,this.bc=null;try{typeof BroadcastChannel<"u"&&(this.bc=new BroadcastChannel("tower_kart_rooms_v1"),this.bc.onmessage=e=>{let t=e&&e.data;!t||!this.roomCode||t.roomCode!==this.roomCode||(t.type==="ROOM_STATE"&&t.roomData?(this.roomData=t.roomData,this.onRoomUpdate&&this.onRoomUpdate(this.roomData)):t.type==="RACE_STATE"&&this.onRemoteRaceUpdate&&this.onRemoteRaceUpdate({players:t.players||null,ai:t.ai||null}))})}catch{}}genRoomCode(){return String(Math.floor(1e5+Math.random()*9e5))}async _rtdbPut(e,t){if(!this.rtdbUrl)return null;let i=await fetch(`${this.rtdbUrl}/${e}.json`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(!i.ok)throw new Error(`RTDB PUT ${i.status}`);return i.json()}async _rtdbPatch(e,t){if(!this.rtdbUrl)return null;let i=await fetch(`${this.rtdbUrl}/${e}.json`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(!i.ok)throw new Error(`RTDB PATCH ${i.status}`);return i.json()}async _rtdbGet(e){if(!this.rtdbUrl)return null;let t=await fetch(`${this.rtdbUrl}/${e}.json`);return t.ok?t.json():null}async createRoom({hostId:e,hostName:t,kartId:i="formula",trackId:n,mode:s,entryFee:a,aiCount:o=3}){this.cleanup();let l=this.genRoomCode();this.roomCode=l,this.playerId=e,this.isHost=!0;let c=Date.now();if(this.roomData={code:l,hostId:e,trackId:n,mode:s,entryFee:a,status:"waiting",aiCount:o,createdAt:c,updatedAt:c,players:{[e]:{id:e,name:t,kartId:i,ready:!0,isHost:!0,joinedAt:c}}},this.isRtdbReady)try{await this._rtdbPut(`kartRooms/${l}`,this.roomData),this._startPolling()}catch{this.isRtdbReady=!1}return this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData),this.roomData}async joinRoom(e,{playerId:t,playerName:i,kartId:n="formula"}){let s=String(e||"").trim();if(!/^\d{6}$/.test(s))return{ok:!1,error:"\u8ACB\u8F38\u5165 6 \u4F4D\u6578\u623F\u865F"};if(this.cleanup(),this.roomCode=s,this.playerId=t,this.isHost=!1,this.isRtdbReady)try{let o=await this._rtdbGet(`kartRooms/${s}`);if(!o||!o.code)return{ok:!1,error:"\u627E\u4E0D\u5230\u8A72\u623F\u9593\u6216\u5DF2\u7D50\u675F"};let l=Date.now(),c={id:t,name:i,kartId:n,ready:!0,isHost:!1,joinedAt:l};return await this._rtdbPut(`kartRooms/${s}/players/${t}`,c),o.players=o.players||{},o.players[t]=c,this.roomData=o,this._startPolling(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData),{ok:!0,room:this.roomData}}catch{return{ok:!1,error:"\u9023\u7DDA\u5931\u6557\uFF0C\u5DF2\u5207\u63DB\u55AE\u4EBA AI \u6A21\u5F0F"}}let a=Date.now();return this.isHost=!0,this.roomData={code:s,hostId:t,trackId:"coral",mode:"speed",entryFee:0,status:"waiting",aiCount:3,createdAt:a,updatedAt:a,players:{[t]:{id:t,name:i,ready:!0,isHost:!0,joinedAt:a}}},this.onRoomUpdate&&this.onRoomUpdate(this.roomData),{ok:!0,room:this.roomData,fallbackSolo:!0}}async updateRoomConfig(e){if(this.roomData){if(Object.assign(this.roomData,e,{updatedAt:Date.now()}),this.isRtdbReady&&this.roomCode)try{await this._rtdbPatch(`kartRooms/${this.roomCode}`,e)}catch{}this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData)}}async fillAI(e=3){await this.updateRoomConfig({aiCount:Math.max(1,Math.min(5,e))})}async startRace(){if(this.isRtdbReady&&this.roomCode)try{await this._rtdbPut(`kartRooms/${this.roomCode}/raceState`,null),await this._rtdbPut(`kartRooms/${this.roomCode}/aiState`,null)}catch{}await this.updateRoomConfig({status:"racing",startedAt:Date.now()})}async resetRoomToWaiting(){this.stopRaceSync(),this.roomData&&await this.updateRoomConfig({status:"waiting"})}startRaceSync(e,t){if(this.stopRaceSync(),this.onRemoteRaceUpdate=t,!this.roomCode||!this.playerId)return;this._ssePlayers={},this._sseAi={};let i=!1,n=(l,c,h,d)=>{let u=String(c||"/").replace(/^\/+|\/+$/g,"");if(!u){d&&h&&typeof h=="object"?Object.assign(l,h):(Object.keys(l).forEach(_=>delete l[_]),h&&typeof h=="object"&&Object.assign(l,h));return}let p=u.split("/"),g=p[0];p.length===1?h===null?delete l[g]:d&&h&&typeof h=="object"&&l[g]&&typeof l[g]=="object"?Object.assign(l[g],h):l[g]=h:p.length>=2&&((!l[g]||typeof l[g]!="object")&&(l[g]={}),h===null?delete l[g][p[1]]:l[g][p[1]]=h)},s=(l,c,h)=>{if(typeof EventSource>"u"||!this.isRtdbReady)return null;try{let d=new EventSource(`${this.rtdbUrl}/kartRooms/${this.roomCode}/${l}.json`),u=(p,g)=>{try{let _=JSON.parse(p.data);if(!_||typeof _!="object")return;n(c,_.path,_.data,g),i=!0,this.onRemoteRaceUpdate&&this.onRemoteRaceUpdate(h?{players:null,ai:c}:{players:c,ai:null})}catch{}};return d.addEventListener("put",p=>u(p,!1)),d.addEventListener("patch",p=>u(p,!0)),d.onerror=()=>{i=!1},d}catch{return null}};this.isRtdbReady&&(this._raceEs=s("raceState",this._ssePlayers,!1),this.isHost||(this._aiEs=s("aiState",this._sseAi,!0)));let a=async()=>{if(!this.roomCode||!this.playerId||this._pushBusy)return;let l=e?e():null;if(l){if(this.bc)try{this.bc.postMessage({type:"RACE_STATE",roomCode:this.roomCode,players:{[this.playerId]:l.player},ai:this.isHost&&l.ai?l.ai:null})}catch{}if(this.isRtdbReady){this._pushBusy=!0;try{await this._rtdbPut(`kartRooms/${this.roomCode}/raceState/${this.playerId}`,l.player),this.isHost&&l.ai&&await this._rtdbPut(`kartRooms/${this.roomCode}/aiState`,l.ai)}catch{}finally{this._pushBusy=!1}}}},o=async()=>{if(!(!this.roomCode||!this.isRtdbReady||this._pollBusy||i)){this._pollBusy=!0;try{let[l,c]=await Promise.all([this._rtdbGet(`kartRooms/${this.roomCode}/raceState`),this.isHost?Promise.resolve(null):this._rtdbGet(`kartRooms/${this.roomCode}/aiState`)]);this.onRemoteRaceUpdate&&(l||c)&&this.onRemoteRaceUpdate({players:l||null,ai:c||null})}catch{}finally{this._pollBusy=!1}}};this.raceSyncTimer=setInterval(a,65),this.isRtdbReady&&(this.racePollTimer=setInterval(o,350))}stopRaceSync(){if(this._raceEs){try{this._raceEs.close()}catch{}this._raceEs=null}if(this._aiEs){try{this._aiEs.close()}catch{}this._aiEs=null}this.raceSyncTimer&&(clearInterval(this.raceSyncTimer),this.raceSyncTimer=null),this.racePollTimer&&(clearInterval(this.racePollTimer),this.racePollTimer=null),this.onRemoteRaceUpdate=null,this._pushBusy=!1,this._pollBusy=!1}async leaveRoom(){let e=this.roomCode,t=this.playerId;if(this.isRtdbReady&&e&&t)try{await this._rtdbPut(`kartRooms/${e}/players/${t}`,null)}catch{}this.cleanup()}_broadcastLocal(){if(this.bc&&this.roomData)try{this.bc.postMessage({type:"ROOM_STATE",roomCode:this.roomCode,roomData:this.roomData})}catch{}}_startPolling(){this.pollTimer&&clearInterval(this.pollTimer),!(!this.isRtdbReady||!this.roomCode)&&(this.pollTimer=setInterval(async()=>{if(this.roomCode)try{let e=await this._rtdbGet(`kartRooms/${this.roomCode}`);e&&(this.roomData=e,this.onRoomUpdate&&this.onRoomUpdate(this.roomData))}catch{}},1500))}cleanup(){this.stopRaceSync(),this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null),this.roomCode="",this.playerId="",this.isHost=!1,this.roomData=null}};var To=class{constructor(){this.ctx=null;try{this.muted=localStorage.getItem("tower_kart_muted")==="1"}catch{this.muted=!1}}ensureCtx(){if(this.muted)return null;if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}setMuted(e){this.muted=!!e;try{localStorage.setItem("tower_kart_muted",this.muted?"1":"0")}catch{}}tone(e,t=.08,i="sine",n=.12,s=0,a=null){let o=this.ensureCtx();if(!o)return;let l=o.currentTime+s,c=o.createOscillator(),h=o.createGain();c.type=i,c.frequency.setValueAtTime(e,l),a!==null&&c.frequency.exponentialRampToValueAtTime(Math.max(20,a),l+t),h.gain.setValueAtTime(n,l),h.gain.exponentialRampToValueAtTime(.001,l+t),c.connect(h),h.connect(o.destination),c.start(l),c.stop(l+t+.02)}countdown(e=!1){e?this.tone(880,.28,"triangle",.18,0,1174):this.tone(440,.14,"sine",.14)}driftTick(){this.tone(240+Math.random()*80,.04,"sawtooth",.03)}miniTurbo(){this.tone(360,.18,"sawtooth",.12,0,720),this.tone(540,.14,"triangle",.1,.03,960)}nitro(){this.tone(280,.35,"sawtooth",.14,0,920),this.tone(420,.35,"triangle",.12,.04,1280)}boostPad(){this.tone(520,.2,"triangle",.14,0,1040)}itemPickup(){this.tone(587,.07,"sine",.12,0),this.tone(880,.12,"sine",.12,.06)}itemUse(){this.tone(660,.1,"triangle",.12,0,440)}hit(){this.tone(180,.25,"sawtooth",.16,0,65)}shieldBlock(){this.tone(740,.12,"sine",.14,0,1100)}lap(){this.tone(523,.1,"triangle",.14,0),this.tone(659,.1,"triangle",.14,.08),this.tone(784,.18,"triangle",.16,.16)}finish(e=1){e===1?[523,659,784,1046].forEach((t,i)=>{this.tone(t,.22,"triangle",.15,i*.09)}):[440,523,659].forEach((t,i)=>{this.tone(t,.18,"sine",.12,i*.1)})}},ht=new To;(function(){"use strict";function r(N,I=""){try{return localStorage.getItem(N)||I}catch{return I}}function e(N,I){try{localStorage.setItem(N,I)}catch{}}function t(){let N=new Date;return`${String(N.getHours()).padStart(2,"0")}:${String(N.getMinutes()).padStart(2,"0")}`}function i(N){let I=Math.max(0,Math.floor(N)),K=Math.floor(I/6e4),ye=Math.floor(I%6e4/1e3),Ee=Math.floor(I%1e3/10);return`${String(K).padStart(2,"0")}:${String(ye).padStart(2,"0")}.${String(Ee).padStart(2,"0")}`}function n(N){return N===1?"1st":N===2?"2nd":N===3?"3rd":`${N}th`}let s={id:r("tower_guest_id","")||`guest_${Math.random().toString(36).slice(2,8)}`,towerPlayerId:r("tower_active_auth_id",""),isAuthenticated:!1,nickname:"\u9B3C\u5CF6\u8ECA\u624B",coins:500,logs:[],ownedKarts:["formula"]};e("tower_guest_id",s.id);function a(){return s.towerPlayerId?`tower_profile_mirror_v1_${s.towerPlayerId}`:`tower_guest_mirror_v1_${s.id}`}function o(N){let I=Si(N);return I.price<=0?!0:Array.isArray(s.ownedKarts)&&s.ownedKarts.includes(I.id)}function l(N){let I=new Set(["formula"]);Array.isArray(N)&&N.forEach(K=>{typeof K=="string"&&K.startsWith("kart_")&&I.add(K.slice(5))}),s.ownedKarts=Array.from(I)}function c(){try{let N=r(a(),"");if(N){let I=JSON.parse(N);I.nickname&&(s.nickname=String(I.nickname).slice(0,12)),Number.isFinite(Number(I.coins))&&(s.coins=Math.max(0,Math.round(Number(I.coins)))),Array.isArray(I.logs)&&(s.logs=I.logs.slice(0,30)),Array.isArray(I.ownedKarts)&&(s.ownedKarts=Array.from(new Set(["formula",...I.ownedKarts])))}}catch{}L(),ue()}function h(){e(a(),JSON.stringify({nickname:s.nickname,coins:s.coins,logs:s.logs.slice(0,30),ownedKarts:s.ownedKarts}))}function d(N=!0){h(),L();try{window.parent&&window.parent!==window&&window.parent.postMessage({type:"TOWER_CHILD_PROFILE_SYNC",coins:s.coins,nickname:s.nickname,logs:s.logs,persistCloud:N,fromAuth:s.isAuthenticated,expectedPlayerId:s.towerPlayerId||""},"*")}catch{}}function u(N,I){let K=Math.round(Number(N)||0);s.coins=Math.max(0,s.coins+K),s.logs.unshift({floor:"5F",reason:I,delta:K,time:t()}),s.logs=s.logs.slice(0,30),d(!0)}function p(N){try{if(window.parent&&window.parent!==window)return window.parent.postMessage(N,"*"),!0}catch{}return!1}function g(N="lobby",I="",K=0){p({type:"TOWER_CHILD_PRESENCE_UPDATE",floor:"5F",gameName:"\u9B3C\u5CF6\u5361\u4E01\u8ECA",status:N,roomCode:I,entryFee:K})}let _={view:"lobby",trackId:"coral",mode:"speed",kartId:Si(r("tower_kart_selected_id","formula")).id,entryFee:0,aiCount:3,autoMiniTurbo:r("tower_kart_auto_mt","0")==="1"},m=new Us,y=null,f=null,v=0,M={left:!1,right:!1,touchSteer:0,drift:!1,brake:!1};function w(){if(M.touchSteer!==0)return M.touchSteer;let N=0;return M.left&&(N-=1),M.right&&(N+=1),N}let x=N=>document.getElementById(N),b=null;function P(N){let I=x("kartToast");I&&(I.textContent=N,I.classList.add("show"),b&&clearTimeout(b),b=setTimeout(()=>I.classList.remove("show"),2e3))}function L(){let N=x("lobbyCoinValue"),I=x("lobbyNickValue");N&&(N.textContent=String(s.coins)),I&&(I.textContent=s.nickname||"\u9B3C\u5CF6\u8ECA\u624B")}function D(){let N=x("rtdbStatusBadge");N&&(m.isRtdbReady?(N.textContent="\u{1F310} \u96F2\u7AEF\u9023\u7DDA\u623F\u9593\u5C31\u7DD2",N.className="rtdb-badge online"):(N.textContent="\u{1F916} \u55AE\u4EBA / AI \u6A21\u5F0F\uFF08RTDB \u672A\u8A2D\u5B9A\uFF09",N.className="rtdb-badge fallback"))}function z(){let N=x("roomWaitingPanel"),I=x("lobbySetupGrid");if(!N||!I)return;if(!m.roomData){N.style.display="none",I.style.display="grid";return}I.style.display="none",N.style.display="block";let K=m.roomData;x("roomCodeDisplay").textContent=K.code,x("roomTrackDisplay").textContent=Hn[K.trackId]?.name||K.trackId,x("roomModeDisplay").textContent=K.mode==="item"?"\u{1F381} \u9053\u5177\u6A21\u5F0F":"\u{1F3C1} \u7AF6\u901F\u6A21\u5F0F",x("roomFeeDisplay").textContent=K.entryFee>0?`${K.entryFee} \u{1FA99}`:"\u55AE\u4EBA\u7DF4\u8ECA / AI \u8CFD";let ye=x("roomPlayersList"),Ee=Object.values(K.players||{}).sort((Ye,We)=>{let ut=Number(Ye.joinedAt||0)-Number(We.joinedAt||0);return ut!==0?ut:String(Ye.id||"").localeCompare(String(We.id||""))}),B=Math.min(6,Ee.length+(K.aiCount||3)),Oe=Math.max(0,B-Ee.length),me=Ee.map(Ye=>`
      <div class="room-slot player">
        <span>\u{1F3CE}\uFE0F ${Ye.name}${Ye.isHost?" (\u623F\u4E3B)":""}</span>
        <span class="slot-tag ready">\u5DF2\u6E96\u5099</span>
      </div>
    `).join("");for(let Ye=0;Ye<Oe;Ye++){let We=sn[Ye%sn.length];me+=`
        <div class="room-slot ai">
          <span>\u{1F916} ${We.name}</span>
          <span class="slot-tag ai">AI \u8ECA\u624B</span>
        </div>
      `}ye.innerHTML=me;let he=x("btnFillAI"),Le=x("btnStartRoomRace"),De=x("roomGuestWaitHint");he&&(he.style.display=m.isHost?"":"none"),Le&&(Le.style.display=m.isHost?"":"none"),De&&(De.style.display=m.isHost?"none":"")}m.onRoomUpdate=N=>{z(),N&&N.status==="racing"&&_.view!=="race"&&te({trackId:N.trackId||_.trackId,mode:N.mode||_.mode,entryFee:Number(N.entryFee)||0,aiCount:Number(N.aiCount)||3,roomCode:N.code})};function C(N){_.trackId=Hn[N]?N:"coral",document.querySelectorAll("[data-track]").forEach(I=>{I.classList.toggle("active",I.getAttribute("data-track")===_.trackId)})}function G(N){_.mode=N==="item"?"item":"speed",document.querySelectorAll("[data-mode]").forEach(I=>{I.classList.toggle("active",I.getAttribute("data-mode")===_.mode)})}function k(N){_.entryFee=[0,50,200].includes(Number(N))?Number(N):0,document.querySelectorAll("[data-fee]").forEach(I=>{I.classList.toggle("active",Number(I.getAttribute("data-fee"))===_.entryFee)})}function ae(N){_.aiCount=Math.max(3,Math.min(5,Number(N)||3)),document.querySelectorAll("[data-ai]").forEach(I=>{I.classList.toggle("active",Number(I.getAttribute("data-ai"))===_.aiCount)})}function ue(){o(_.kartId)||(_.kartId="formula",e("tower_kart_selected_id","formula")),document.querySelectorAll("[data-kart]").forEach(N=>{let I=N.getAttribute("data-kart"),K=Si(I),ye=o(I),Ee=ye&&I===_.kartId;N.classList.toggle("active",Ee),N.classList.toggle("locked",!ye);let B=N.querySelector(".kart-price-badge");B||(B=document.createElement("div"),B.className="kart-price-badge",N.appendChild(B)),ye?Ee?(B.textContent="\u2705 \u99D5\u99DB\u4E2D",B.className="kart-price-badge equipped"):(B.textContent="\u5DF2\u64C1\u6709",B.className="kart-price-badge owned"):(B.textContent=`\u{1F512} \u{1F4B0}${K.price.toLocaleString()}`,B.className="kart-price-badge locked")})}function ne(N){let I=Si(N);if(!o(I.id)){if(s.coins<I.price){P(`\u26A0\uFE0F \u7A7A\u5CF6\u91D1\u5E63\u4E0D\u8DB3\uFF08\u89E3\u9396\u300C${I.name}\u300D\u9700\u8981 \u{1F4B0}${I.price.toLocaleString()}\uFF0C\u76EE\u524D \u{1F4B0}${s.coins.toLocaleString()}\uFF09`);return}if(!window.confirm(`\u662F\u5426\u82B1\u8CBB \u{1F4B0}${I.price.toLocaleString()} \u8CFC\u8CB7\u300C${I.icon} ${I.name}\u300D\uFF1F`))return;!!(window.parent&&window.parent!==window)?(window.parent.postMessage({type:"TOWER_UNLOCK_KART",kartId:I.id,price:I.price,name:I.name},"*"),s.coins=Math.max(0,s.coins-I.price),s.ownedKarts=Array.from(new Set([...s.ownedKarts,I.id])),_.kartId=I.id,e("tower_kart_selected_id",_.kartId),h(),L(),ue(),P(`\u{1F389} \u5DF2\u8CFC\u8CB7\u4E26\u88DD\u5099\u300C${I.icon} ${I.name}\u300D\uFF01`)):(u(-I.price,`\u8CFC\u8CB7\u5361\u4E01\u8ECA\uFF1A${I.name}`),s.ownedKarts=Array.from(new Set([...s.ownedKarts,I.id])),_.kartId=I.id,e("tower_kart_selected_id",_.kartId),h(),ue(),P(`\u{1F389} \u5DF2\u8CFC\u8CB7\u4E26\u88DD\u5099\u300C${I.icon} ${I.name}\u300D\uFF01`));return}_.kartId=I.id,e("tower_kart_selected_id",_.kartId),ue()}function Z(N){return N>0&&s.coins<N?(P(`\u26A0\uFE0F \u7A7A\u5CF6\u91D1\u5E63\u4E0D\u8DB3\uFF08\u8CFD\u9053\u5E95\u6CE8\u9700\u8981 ${N} \u{1FA99}\uFF0C\u76EE\u524D ${s.coins} \u{1FA99}\uFF09`),!1):!0}function re(){if(!o(_.kartId)){P("\u26A0\uFE0F \u8ACB\u5148\u89E3\u9396\u6216\u9078\u64C7\u5DF2\u64C1\u6709\u7684\u8ECA\u8F1B\uFF01");return}Z(_.entryFee)&&te({trackId:_.trackId,mode:_.mode,entryFee:_.entryFee,aiCount:_.aiCount})}async function W(){if(!o(_.kartId)){P("\u26A0\uFE0F \u8ACB\u5148\u89E3\u9396\u6216\u9078\u64C7\u5DF2\u64C1\u6709\u7684\u8ECA\u8F1B\uFF01");return}if(!Z(_.entryFee))return;let N=s.towerPlayerId||s.id;await m.createRoom({hostId:N,hostName:s.nickname||"\u9B3C\u5CF6\u8ECA\u624B",kartId:_.kartId,trackId:_.trackId,mode:_.mode,entryFee:_.entryFee,aiCount:_.aiCount}),g("waiting",m.roomCode,_.entryFee),P(`\u{1F388} \u5DF2\u958B\u555F\u6D6E\u7A7A\u5CF6\u8CFD\u9053\u623F ${m.roomCode}`)}async function $(N){let I=String(N||x("joinCodeInput")?.value||"").trim();if(!I)return;_.view==="race"&&Ae(),m.roomCode&&m.roomCode!==I&&await m.leaveRoom();let K=s.towerPlayerId||s.id,ye=await m.joinRoom(I,{playerId:K,playerName:s.nickname||"\u9B3C\u5CF6\u8ECA\u624B",kartId:_.kartId});if(!ye.ok){P(`\u26A0\uFE0F ${ye.error}`);return}ye.fallbackSolo?P(`\u{1F916} \u5DF2\u958B\u555F\u672C\u6A5F AI \u7DF4\u8ECA\u623F ${I}`):P(`\u{1F388} \u5DF2\u767B\u5CF6\u52A0\u5165\u8CFD\u9053\u623F ${I}`)}async function ge(){await m.leaveRoom(),z(),g("lobby","",0)}function T(){let N=m.roomCode||x("roomCodeDisplay")?.textContent||"";if(!(!N||N==="000000"))try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(N);else{let I=document.createElement("textarea");I.value=N,document.body.appendChild(I),I.select(),document.execCommand("copy"),I.remove()}P(`\u{1F4CB} \u5DF2\u8907\u88FD\u623F\u865F ${N}\uFF01\u5FEB\u50B3\u7D66\u597D\u53CB\u5427`)}catch{P(`\u{1F388} \u623F\u865F\uFF1A${N}`)}}let E=[],H=new Map,J=null;function U(N){return String(N??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Y(){let N=x("inviteModal"),I=x("kartInviteFriendsContainer"),K=x("kartInviteRoomCode");if(K&&(K.textContent=m.roomCode||"------"),N&&N.classList.add("open"),!!I){if(!s.isAuthenticated){I.innerHTML=`
        <div style="font-size:0.84rem;color:#fde68a;background:rgba(245,158,11,0.14);border:1px solid rgba(251,191,36,0.4);border-radius:12px;padding:12px;line-height:1.55;">
          <p style="margin:0 0 8px;">\u{1F512} \u767B\u5165\u300C\u7A7A\u5CF6\u901A\u884C\u8B49\u300D\u5F8C\uFF0C\u5373\u53EF\u76F4\u63A5\u5411\u7DDA\u4E0A\u5CF6\u53CB\u767C\u9001\u300C\u{1F388} \u79D2\u767B\u5CF6\u300D\u5373\u6642\u5C0D\u6230\u9080\u8ACB\uFF01</p>
          <p style="margin:0;color:#cbd5e1;font-size:0.78rem;">\uFF08\u65C5\u4EBA\u8A2A\u5BA2\u4ECD\u53EF\u9EDE\u4E0A\u65B9\u300C\u{1F4CB} \u8907\u88FD\u623F\u865F\u300D\u50B3\u7D66\u670B\u53CB\u8F38\u5165\u52A0\u5165\uFF09</p>
        </div>`;return}I.innerHTML='<div style="font-size:0.84rem;color:#94a3b8;text-align:center;padding:14px;">\u8F09\u5165\u7A7A\u5CF6\u597D\u53CB\u4E2D...</div>',p({type:"TOWER_REQUEST_FRIENDS_STATUS"})||(I.innerHTML='<div style="font-size:0.84rem;color:#cbd5e1;text-align:center;padding:14px;">\u8ACB\u5F9E\u300C\u{1F388} \u904A\u6232\u4E16\u754C\u5927\u6A13\u300D\u9032\u5165 5F \u9B3C\u5CF6\u5361\u4E01\u8ECA\u4EE5\u8B80\u53D6\u7A7A\u5CF6\u597D\u53CB\u5217\u8868\uFF0C\u6216\u76F4\u63A5\u8907\u88FD\u4E0A\u65B9 6 \u78BC\u623F\u865F\u50B3\u7D66\u670B\u53CB\uFF01</div>')}}function O(){x("inviteModal")?.classList.remove("open")}function F(){let N=x("kartInviteFriendsContainer");if(!N||!s.isAuthenticated)return;if(!E.length){N.innerHTML='<div style="font-size:0.84rem;color:#cbd5e1;text-align:center;padding:14px;">\u76EE\u524D\u5C1A\u7121\u7A7A\u5CF6\u597D\u53CB\uFF01\u53EF\u56DE\u300C\u{1F388} \u7A7A\u5CF6\u5EE3\u5834 \u2192 \u{1F465} \u597D\u53CB\u300D\u65B0\u589E\u3002</div>';return}let I=Date.now(),K=E.slice().sort((Oe,me)=>{let he=Oe.presence&&Oe.presence.status!=="offline"&&I-Number(Oe.presence.updatedAt||0)<75e3;return(me.presence&&me.presence.status!=="offline"&&I-Number(me.presence.updatedAt||0)<75e3?1:0)-(he?1:0)}),ye=!1,Ee=`
      <div style="display:flex;align-items:center;justify-content:space-between;font-size:0.74rem;color:#94a3b8;padding:0 2px 4px;">
        <span>\u9EDE\u64CA\u300C\u{1F388} \u9080\u8ACB\u767B\u5CF6\u300D\uFF0C\u5C0D\u65B9\u756B\u9762\u5C07\u7ACB\u5373\u98C4\u51FA\u901A\u77E5</span>
        <button type="button" style="border:none;background:transparent;color:#38bdf8;font-weight:800;font-size:0.76rem;cursor:pointer;" onclick="KartApp.openInviteModal()">\u{1F504} \u91CD\u65B0\u6574\u7406</button>
      </div>`,B=K.map(Oe=>{let me=String(Oe.accountId||"").trim(),he=Oe.nickname||me,Le=Oe.presence||{},De=!!(Le&&Le.status!=="offline"&&Le.updatedAt&&I-Number(Le.updatedAt)<75e3),Ye=De&&Le.status==="waiting"&&String(Le.roomCode||"")===String(m.roomCode||""),We=Le.floor==="5F"?"\u9B3C\u5CF6\u5361\u4E01\u8ECA":Le.floor==="4F"?"\u6578\u7368\u53E4\u5CF6":Le.floor==="3F"?"\u9F8D\u9580\u7A7A\u5CF6":Le.floor==="2F"?"\u62C9\u5BC6\u6D6E\u7A7A\u5CF6":Le.floor==="1F"?"\u6C42\u751F\u71DF\u5730":"\u7A7A\u5CF6\u5EE3\u5834",ut=De?Ye?`\u{1F7E2} \u5DF2\u5728\u672C\u8CFD\u9053\u623F (${m.roomCode})`:Le.status==="playing"?`\u{1F3AE} ${We} \u5C0D\u6230\u9032\u884C\u4E2D`:Le.status==="waiting"&&Le.roomCode?`\u{1F7E2} ${We} \u7B49\u5F85\u5BA4 (\u623F\u865F ${Le.roomCode})`:`\u{1F7E2} \u6F2B\u904A\u65BC ${Le.gameName==="\u904A\u6232\u4E16\u754C\u5927\u6A13"?"\u7A7A\u5CF6\u5EE3\u5834":Le.gameName||We}`:"\u26AB \u96E2\u7DDA\uFF08\u4ECD\u53EF\u634E\u51FA\u9080\u8ACB\uFF09",it=`${m.roomCode}_${me}`,Ne=Number(H.get(it)||0),Ke=Ne>0?8e3-(I-Ne):0,$e=Ke>0,Re=Ne>0;$e&&(ye=!0);let Ie="";return Ye?Ie='<button type="button" class="btn-secondary btn-xs" disabled>\u{1F3DD}\uFE0F \u540C\u623F\u4E2D</button>':$e?Ie=`<button type="button" class="btn-secondary btn-xs" style="color:#34d399;border-color:rgba(52,211,153,0.45);" disabled>\u2705 \u5DF2\u9001\u51FA (${Math.ceil(Ke/1e3)}s)</button>`:Re?Ie=`<button type="button" class="btn-invite btn-xs" style="background:linear-gradient(135deg,#f59e0b,#eab308);color:#1e293b;" onclick="KartApp.inviteFriend('${U(me)}', '${U(he)}')">\u{1F501} \u518D\u6B21\u53EC\u559A</button>`:Ie=`<button type="button" class="btn-invite btn-xs" onclick="KartApp.inviteFriend('${U(me)}', '${U(he)}')">\u{1F388} \u9080\u8ACB\u767B\u5CF6</button>`,`
        <div class="friend-invite-row">
          <div style="min-width:0;">
            <div style="font-weight:800;font-size:0.86rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${U(he)} <small style="color:#94a3b8;">(${U(me)})</small></div>
            <div style="font-size:0.74rem;color:${De?"#6ee7b7":"#94a3b8"};">${U(ut)}</div>
          </div>
          ${Ie}
        </div>
      `}).join("");N.innerHTML=Ee+B,ye&&!J&&(J=setTimeout(()=>{J=null,x("inviteModal")?.classList.contains("open")&&F()},1e3))}function V(N,I){if(!m.roomCode)return;let K=`${m.roomCode}_${N}`,ye=Number(H.get(K)||0),Ee=ye>0;ye>0&&Date.now()-ye<8e3||(H.set(K,Date.now()),F(),p({type:"TOWER_SEND_ROOM_INVITE",targetId:N,floor:"5F",gameName:"\u9B3C\u5CF6\u5361\u4E01\u8ECA",roomCode:m.roomCode,entryFee:Number(m.roomData?.entryFee)||0}),P(Ee?`\u{1F501} \u5DF2\u518D\u6B21\u53EC\u559A\u300C${I}\u300D\u964D\u843D\u623F\u865F ${m.roomCode}\uFF01`:`\u{1F388} \u5DF2\u53EC\u559A\u300C${I}\u300D\u964D\u843D\u623F\u865F ${m.roomCode}\uFF01`))}function te({trackId:N,mode:I,entryFee:K,aiCount:ye,roomCode:Ee=""}){if(K>0){if(!Z(K))return;u(-K,`\u9B3C\u5CF6\u5361\u4E01\u8ECA\u5831\u540D\u8CBB (${Hn[N]?.name||N})`)}Ue=!1,rt(),ht.ensureCtx(),_.view="race",x("lobbyView").classList.remove("active"),x("raceView").classList.add("active"),x("finishModal").classList.remove("open"),x("settingsModal").classList.remove("open"),g("playing",Ee,K);let B=x("kartCanvas");y||(y=new Is(B),window.addEventListener("resize",()=>y&&y.resize())),y.resize();let Oe=bc(N);y.buildTrackScene(Oe,I);let me=s.towerPlayerId||s.id,he=Ee&&m.roomData&&m.roomData.players?Object.values(m.roomData.players).sort((it,Ne)=>{let Ke=Number(it.joinedAt||0)-Number(Ne.joinedAt||0);return Ke!==0?Ke:String(it.id||"").localeCompare(String(Ne.id||""))}):null,Le=[],De=null;if(he&&he.length>0){let it=Math.min(6,he.length+(Number(ye)||3)),Ne=Math.max(0,it-he.length);he.forEach((Ke,$e)=>{let Re=String(Ke.id)===String(me),Ie=Si(Re?o(_.kartId)?_.kartId:"formula":Ke.kartId||"formula"),li=Oe.getStartTransform($e,it),Bt=mr({id:Re?me:String(Ke.id),name:Ke.name||"\u9B3C\u5CF6\u8ECA\u624B",kartId:Ie.id,isPlayer:Re,isAI:!1,color:Ie.color,accentColor:Ie.accent,startTransform:li,skill:1,mode:I});Bt.isRemote=!Re,Bt.isRemote?(Bt._netPos=Bt.pos.clone(),Bt._netYaw=Bt.yaw,Bt._netSteer=0):De=Bt,Le.push(Bt)});for(let Ke=0;Ke<Ne;Ke++){let $e=sn[Ke%sn.length],Re=Oe.getStartTransform(he.length+Ke,it),Ie=mr({id:$e.id,name:$e.name,kartId:$e.kartId,isPlayer:!1,isAI:!0,color:$e.color,accentColor:$e.accent,startTransform:Re,skill:$e.skill,mode:I});Ie._laneOffset=$e.lane,Ie._netPos=Ie.pos.clone(),Ie._netYaw=Ie.yaw,Le.push(Ie)}}if(!De){let it=1+ye,Ne=Si(o(_.kartId)?_.kartId:"formula"),Ke=Oe.getStartTransform(0,it);De=mr({id:"player",name:s.nickname||"\u9B3C\u5CF6\u8ECA\u624B",kartId:Ne.id,isPlayer:!0,isAI:!1,color:Ne.color,accentColor:Ne.accent,startTransform:Ke,skill:1,mode:I}),Le.push(De);for(let $e=0;$e<ye;$e++){let Re=sn[$e%sn.length],Ie=Oe.getStartTransform($e+1,it),li=mr({id:Re.id,name:Re.name,kartId:Re.kartId,isPlayer:!1,isAI:!0,color:Re.color,accentColor:Re.accent,startTransform:Ie,skill:Re.skill,mode:I});li._laneOffset=Re.lane,Le.push(li)}}let Ye=wc();if(f={track:Oe,mode:I,entryFee:K,roomCode:Ee,karts:Le,playerKart:De,itemMgr:Ye,hasRemoteAi:!1,countdown:3.2,lastBeep:4,started:!1,finished:!1,elapsedMs:0,lastFrameMs:performance.now(),sparkAudioCd:0},Ee&&m.roomCode){let it=Ne=>({x:Math.round(Ne.pos.x*100)/100,y:Math.round(Ne.pos.y*100)/100,z:Math.round(Ne.pos.z*100)/100,yaw:Math.round(Ne.yaw*1e3)/1e3,spd:Math.round(Ne.speed*100)/100,str:Math.round(Ne.wheelSteer*100)/100,drf:Ne.isDrifting?Ne.driftDir||1:0,nt:Math.round((Ne.nitroTimer||0)*100)/100,sp:Math.round((Ne.spinTimer||0)*100)/100,sh:Math.round((Ne.shieldTimer||0)*100)/100,bb:Math.round((Ne.bubbleTimer||0)*100)/100,lap:Ne.lap,prog:Math.round((Ne.totalProgress||0)*1e3)/1e3,fin:Ne.finished?1:0,ft:Math.round(Ne.finishTimeMs||0),t:Date.now()});m.startRaceSync(()=>{if(!f||_.view!=="race")return null;let Ne={};if(m.isHost)for(let Ke of f.karts)Ke.isAI&&(Ne[Ke.id]=it(Ke));return{player:it(f.playerKart),ai:m.isHost&&Object.keys(Ne).length>0?Ne:null}},({players:Ne,ai:Ke})=>{if(!f||_.view!=="race")return;let $e=(Re,Ie)=>{Ie&&(Re._netPos&&Re._netPos.set(Number(Ie.x)||0,Number(Ie.y)||0,Number(Ie.z)||0),Re._netYaw=Number(Ie.yaw)||0,Re._netSteer=Number(Ie.str)||0,Re.speed=Number(Ie.spd)||0,Re.isDrifting=!!Ie.drf,Re.driftDir=Number(Ie.drf)||0,Re.nitroTimer=Number(Ie.nt)||0,Re.spinTimer=Number(Ie.sp)||0,Re.shieldTimer=Number(Ie.sh)||0,Re.bubbleTimer=Number(Ie.bb)||0,Re.lap=Number(Ie.lap)||1,Re.totalProgress=Number(Ie.prog)||0,Re.finished=!!Ie.fin,Re.finishTimeMs=Number(Ie.ft)||0,Re._netLastRxAt=performance.now(),Re._hasNetData=!0)};if(Ne)for(let Re of f.karts)Re.isRemote&&Ne[Re.id]&&$e(Re,Ne[Re.id]);if(Ke&&!m.isHost){let Re=!1;for(let Ie of f.karts)Ie.isAI&&Ke[Ie.id]&&($e(Ie,Ke[Ie.id]),Re=!0);Re&&(f.hasRemoteAi=!0)}})}else m.stopRaceSync();let We=Math.sin(De.yaw),ut=Math.cos(De.yaw);y.camPos.set(De.pos.x-We*8,De.pos.y+4,De.pos.z-ut*8),y.camLook.set(De.pos.x+We*5,De.pos.y+1,De.pos.z+ut*5),X(I),v&&cancelAnimationFrame(v),v=requestAnimationFrame(se)}function Q(N,I,K){if(!(!I||!I.isPlayer))if(N==="miniTurbo")ht.miniTurbo(),P("\u26A1 \u5C0F\u5674\u767C\u52D5\uFF01");else if(N==="miniTurboReady")P("\u26A1 \u9EDE\u64CA\u5C0F\u5674\u52A0\u901F\uFF01");else if(N==="nitroEarned")ht.itemPickup(),P("\u{1F525} \u7372\u5F97\u6C2E\u6C23\uFF01");else if(N==="nitro")ht.nitro();else if(N==="boostPad")ht.boostPad();else if(N==="itemPickup"){ht.itemPickup();let ye=Eo[K];ye&&P(`${ye.icon} \u7372\u5F97 ${ye.name}`)}else N==="shield"?(ht.shieldBlock(),P("\u{1F6E1}\uFE0F \u8B77\u76FE\u958B\u555F\uFF01")):N==="shieldBlock"?(ht.shieldBlock(),P("\u{1F6E1}\uFE0F \u8B77\u76FE\u64CB\u4E0B\u653B\u64CA\uFF01")):N==="hit"?(ht.hit(),P("\u{1F4A5} \u906D\u5230\u653B\u64CA\u6253\u6ED1\uFF01")):N==="bubbleHit"?(ht.hit(),P("\u{1FAE7} \u88AB\u6C34\u6CE1\u56F0\u4F4F\u4E86\uFF01")):N==="lap"?(ht.lap(),P(`\u{1F3C1} \u9032\u5165\u7B2C ${I.lap} \u5708\uFF01`)):N==="finish"&&S()}function S(){if(!f||f.finished)return;f.finished=!0;let N=[...f.karts].sort((We,ut)=>ut.totalProgress-We.totalProgress);N.forEach((We,ut)=>{We.rank=ut+1});let I=f.playerKart.rank;ht.finish(I);let K=f.entryFee,ye=f.karts.length,Ee=K*ye,B=0,Oe=0,me=We=>K>0?We===1?B:We===2?Oe:0:We===1?30:We===2?15:We===3?10:5;K>0&&(Oe=Math.floor(Ee*.3),B=Ee-Oe);let he=me(I);he>0&&u(he,`\u9B3C\u5CF6\u5361\u4E01\u8ECA\u7B2C ${I} \u540D\u734E\u52F5`);let Le=x("finishTitle"),De=x("finishSubtitle"),Ye=x("finishRankList");Le.textContent=I===1?"\u{1F3C6} \u51A0\u8ECD\u885D\u7DDA\uFF01":`\u{1F3C1} \u7B2C ${I} \u540D\u5B8C\u8CFD\uFF01`,K>0?De.textContent=`\u7E3D\u5F69\u6C60 ${Ee} \u{1FA99}\uFF0870% \u51A0\u8ECD +${B} / 30% \u4E9E\u8ECD +${Oe}\uFF09`+(he>0?` \xB7 \u4F60\u7372\u5F97 +${he} \u{1FA99}`:""):De.textContent=he>0?`\u55AE\u4EBA\u7DF4\u8ECA / AI \u8CFD\u734E\u52F5 +${he} \u{1FA99}`:"\u518D\u63A5\u518D\u53B2\uFF0C\u4E0B\u6B21\u596A\u51A0\uFF01",Ye.innerHTML=N.map((We,ut)=>{let it=ut+1,Ne=We.finished?i(We.finishTimeMs):"\u7AF6\u901F\u4E2D",Ke=me(it),$e=Ke>0?`<span class="f-prize">+${Ke} \u{1FA99}</span>`:"",Re=Si(We.kartId);return`
        <div class="finish-row ${We.isPlayer?"me":""}">
          <span class="f-rank">${n(it)}</span>
          <span class="f-name">${We.isPlayer?"\u2B50 ":""}${Re.icon} ${We.name}</span>
          ${$e}
          <span class="f-time">${Ne}</span>
        </div>
      `}).join(""),x("finishModal").classList.add("open"),g("lobby","",0)}function se(N){if(_.view!=="race"||!f)return;let I=Math.min(.05,Math.max(.001,(N-f.lastFrameMs)/1e3));f.lastFrameMs=N;let K=f,ye=x("countdownOverlay");if(K.started)K.finished||(K.elapsedMs+=I*1e3);else{K.countdown-=I;let he=Math.ceil(K.countdown);he>0&&he<K.lastBeep&&(K.lastBeep=he,ht.countdown(!1)),K.countdown<=0?(K.started=!0,ht.countdown(!0),ye&&(ye.textContent="GO!",setTimeout(()=>ye.classList.remove("show"),550))):ye&&(ye.textContent=String(Math.max(1,he)),ye.classList.add("show"))}let Ee=K.playerKart;Ee.steerInput=w(),Ee.driftHeld=M.drift,Ee.brakeHeld=M.brake,Ee.isDrifting&&K.started&&(K.sparkAudioCd-=I,K.sparkAudioCd<=0&&(K.sparkAudioCd=.14,ht.driftTick()));let B=Math.min(1,I*11),Oe=Math.min(1,I*13);for(let he of K.karts){if(he.isRemote||he.isAI&&K.roomCode&&!m.isHost&&K.hasRemoteAi){if(he._hasNetData&&he._netPos){N-(he._netLastRxAt||N)<380&&Math.abs(he.speed)>.2&&(he._netPos.x+=Math.sin(he._netYaw||0)*he.speed*I,he._netPos.z+=Math.cos(he._netYaw||0)*he.speed*I),he.pos.distanceToSquared(he._netPos)>324?he.pos.copy(he._netPos):he.pos.lerp(he._netPos,B);let De=(he._netYaw||0)-he.yaw;for(;De>Math.PI;)De-=Math.PI*2;for(;De<-Math.PI;)De+=Math.PI*2;he.yaw+=De*Oe,he.wheelSpin+=he.speed*I*1.4,he.wheelSteer+=((he._netSteer||0)-he.wheelSteer)*Oe}continue}he.isAI&&K.started&&Cc(he,K.track,K.itemMgr,K.karts,I,Q),Ec(he,K.track,I,{autoMiniTurbo:_.autoMiniTurbo,raceStarted:K.started,totalLaps:K.track.cfg.laps,elapsedMs:K.elapsedMs,onEvent:Q})}Tc(K.karts),K.mode==="item"&&K.started&&(Ac(K.track,K.karts,I,Q),Rc(K.itemMgr,K.karts,I,Q)),[...K.karts].sort((he,Le)=>Le.totalProgress-he.totalProgress).forEach((he,Le)=>{he.rank=Le+1}),y.syncAndRender(K.karts,Ee,K.itemMgr,I,N/1e3),j(K),oe(K),v=requestAnimationFrame(se)}function X(N){let I=x("nitroGaugeWrap");I&&(I.style.display=N==="speed"?"flex":"none")}function j(N){let I=N.playerKart;x("hudRank").textContent=`${n(I.rank)} / ${N.karts.length}`,x("hudLap").textContent=`LAP ${I.lap}/${N.track.cfg.laps}`,x("hudTimer").textContent=i(N.elapsedMs),x("hudSpeed").textContent=`${Math.round(Math.abs(I.speed)*4.6)} km/h`,N.mode==="speed"&&(x("nitroGaugeFill").style.width=`${Math.min(100,Math.round(I.nitroGauge))}%`);let K=x("btnMiniTurbo");if(K){let ye=I.miniTurboWindow>0;K.classList.toggle("ready",ye),K.disabled=!ye}for(let ye=0;ye<2;ye++){let Ee=x(`actionSlot${ye}`);if(Ee)if(N.mode==="speed"){let B=ye<I.nitroSlots;Ee.textContent=B?"\u{1F525}":"\u2014",Ee.classList.toggle("has-item",B)}else{let B=I.itemSlots[ye],Oe=B?Eo[B]:null;Ee.textContent=Oe?Oe.icon:"\u2014",Ee.classList.toggle("has-item",!!Oe)}}}function oe(N){let I=x("minimapCanvas");if(!I)return;let K=I.getContext("2d"),ye=I.width,Ee=I.height;K.clearRect(0,0,ye,Ee);let B=N.track.bounds,Oe=Math.min((ye-14)/B.spanX,(Ee-14)/B.spanZ),me=(ye-B.spanX*Oe)*.5,he=(Ee-B.spanZ*Oe)*.5,Le=Ye=>me+(Ye-B.minX)*Oe,De=Ye=>he+(Ye-B.minZ)*Oe;K.beginPath(),N.track.samples.forEach((Ye,We)=>{if(We%4!==0)return;let ut=Le(Ye.point.x),it=De(Ye.point.z);We===0?K.moveTo(ut,it):K.lineTo(ut,it)}),K.closePath(),K.strokeStyle="rgba(255,255,255,0.45)",K.lineWidth=4,K.stroke();for(let Ye of N.karts){let We=Le(Ye.pos.x),ut=De(Ye.pos.z);K.beginPath(),K.arc(We,ut,Ye.isPlayer?4.2:3,0,Math.PI*2),K.fillStyle=Ye.isPlayer?"#38bdf8":"#f43f5e",K.fill(),Ye.isPlayer&&(K.strokeStyle="#ffffff",K.lineWidth=1.5,K.stroke())}}function fe(N=0){if(!f||!f.started||f.finished)return;let I=f.playerKart;f.mode==="speed"?I.nitroSlots>0&&(I.nitroSlots-=1,Gn(I),ht.nitro(),P("\u{1F525} \u6C2E\u6C23\u52A0\u901F\uFF01")):Ps(f.itemMgr,I,f.karts,N,Q)}function ve(){!f||!f.started||So(f.playerKart)&&(ht.miniTurbo(),P("\u26A1 \u5C0F\u5674\u767C\u52D5\uFF01"))}function xe(){!f||!f.started||(Sc(f.playerKart,f.track),P("\u{1F504} \u5DF2\u5FA9\u4F4D\u81F3\u8CFD\u9053"))}function Ae(){v&&cancelAnimationFrame(v),v=0,f=null,_.view="lobby",x("finishModal").classList.remove("open"),x("settingsModal").classList.remove("open"),x("raceView").classList.remove("active"),x("lobbyView").classList.add("active"),m.leaveRoom(),z(),g("lobby","",0)}function Me(){m.leaveRoom();try{if(window.parent&&window.parent!==window){window.parent.postMessage({type:"TOWER_EXIT_GAME",targetFloor:"5F"},"*");return}}catch{}window.location.href="../index.html"}function be(){window.addEventListener("keydown",me=>{_.view==="race"&&(me.code==="ArrowLeft"||me.code==="KeyA"?M.left=!0:me.code==="ArrowRight"||me.code==="KeyD"?M.right=!0:me.code==="ShiftLeft"||me.code==="ShiftRight"?M.drift=!0:me.code==="ArrowDown"||me.code==="KeyS"?M.brake=!0:me.code==="Space"?(me.preventDefault(),f&&f.playerKart.miniTurboWindow>0?ve():fe(0)):me.code==="KeyR"&&xe())}),window.addEventListener("keyup",me=>{me.code==="ArrowLeft"||me.code==="KeyA"?M.left=!1:me.code==="ArrowRight"||me.code==="KeyD"?M.right=!1:me.code==="ShiftLeft"||me.code==="ShiftRight"?M.drift=!1:(me.code==="ArrowDown"||me.code==="KeyS")&&(M.brake=!1)});let N=x("steerPad"),I=x("btnSteerLeft"),K=x("btnSteerRight"),ye=null,Ee=me=>{if(!N)return;let he=N.getBoundingClientRect(),Le=he.left+he.width*.5,De=me<Le?-1:1;M.touchSteer=De,I&&I.classList.toggle("pressed",De===-1),K&&K.classList.toggle("pressed",De===1)},B=()=>{ye=null,M.touchSteer=0,I&&I.classList.remove("pressed"),K&&K.classList.remove("pressed")};N&&(N.addEventListener("pointerdown",me=>{me.preventDefault(),ye=me.pointerId;try{N.setPointerCapture(me.pointerId)}catch{}Ee(me.clientX)}),N.addEventListener("pointermove",me=>{ye===me.pointerId&&(me.preventDefault(),Ee(me.clientX))}),N.addEventListener("pointerup",me=>{ye===me.pointerId&&B()}),N.addEventListener("pointercancel",B));let Oe=(me,he,Le)=>{if(!me)return;me.addEventListener("pointerdown",Ye=>{Ye.preventDefault(),me.classList.add("pressed"),he()});let De=()=>{me.classList.remove("pressed"),Le()};me.addEventListener("pointerup",De),me.addEventListener("pointercancel",De),me.addEventListener("pointerleave",De)};Oe(x("btnDrift"),()=>{M.drift=!0},()=>{M.drift=!1}),Oe(x("btnBrake"),()=>{M.brake=!0},()=>{M.brake=!1}),x("btnMiniTurbo")?.addEventListener("pointerdown",me=>{me.preventDefault(),ve()}),x("btnResetKart")?.addEventListener("pointerdown",me=>{me.preventDefault(),xe()}),x("actionSlot0")?.addEventListener("pointerdown",me=>{me.preventDefault(),fe(0)}),x("actionSlot1")?.addEventListener("pointerdown",me=>{me.preventDefault(),fe(1)})}window.addEventListener("message",N=>{let I=N&&N.data;!I||typeof I!="object"||(I.type==="TOWER_SESSION_SNAPSHOT"?(I.rtdbUrl&&typeof I.rtdbUrl=="string"&&(window.TOWER_RTDB_URL=I.rtdbUrl,m.rtdbUrl=I.rtdbUrl.trim().replace(/\/+$/,""),m.isRtdbReady=!!m.rtdbUrl,D()),I.guestId&&(s.id=I.guestId,e("tower_guest_id",I.guestId)),s.isAuthenticated=!!(I.isAuthenticated&&I.playerId),s.towerPlayerId=s.isAuthenticated?String(I.playerId):"",e("tower_active_auth_id",s.towerPlayerId),I.playerData&&typeof I.playerData=="object"?(I.playerData.nickname&&(s.nickname=String(I.playerData.nickname).slice(0,12)),Number.isFinite(Number(I.playerData.coins))&&(s.coins=Math.max(0,Math.round(Number(I.playerData.coins)))),Array.isArray(I.playerData.logs)&&(s.logs=I.playerData.logs.slice(0,30)),Array.isArray(I.playerData.ownedItems)&&l(I.playerData.ownedItems),h()):c(),L(),ue(),g(_.view==="race"?"playing":"lobby",m.roomCode,_.entryFee)):I.type==="TOWER_KART_UNLOCKED"?I.ok&&I.kartId&&(s.ownedKarts=Array.from(new Set([...s.ownedKarts,I.kartId])),h(),ue()):I.type==="TOWER_JOIN_ROOM"&&/^\d{6}$/.test(String(I.roomCode||"").trim())?$(I.roomCode):I.type==="TOWER_FRIENDS_STATUS"?(E=Array.isArray(I.friends)?I.friends:[],F()):I.type==="TOWER_INVITE_SENT"&&(I.ok||P("\u26A0\uFE0F \u767C\u9001\u9080\u8ACB\u5931\u6557\uFF0C\u8ACB\u78BA\u8A8D\u5DF2\u767B\u5165\u7A7A\u5CF6\u901A\u884C\u8B49")))}),window.KartApp={selectTrack:C,selectMode:G,selectFee:k,selectAiCount:ae,selectKart:ne,startQuickRace:re,createRoom:W,joinRoom:()=>$(),fillAI:()=>m.fillAI(Math.max(3,_.aiCount)),startRoomRace:()=>{Z(Number(m.roomData?.entryFee)||0)&&m.startRace()},leaveRoom:ge,copyRoomCode:T,openInviteModal:Y,closeInviteModal:O,inviteFriend:V,returnToLobby:Ae,replayRace:()=>{let N=f?{trackId:f.track.cfg.id,mode:f.mode,entryFee:f.entryFee,aiCount:f.karts.length-1}:{trackId:_.trackId,mode:_.mode,entryFee:_.entryFee,aiCount:_.aiCount};te(N)},openSettings:()=>x("settingsModal")?.classList.add("open"),closeSettings:()=>x("settingsModal")?.classList.remove("open"),toggleAutoMiniTurbo:()=>{_.autoMiniTurbo=!_.autoMiniTurbo,e("tower_kart_auto_mt",_.autoMiniTurbo?"1":"0");let N=x("btnToggleAutoMT");N&&(N.textContent=_.autoMiniTurbo?"\u2705 \u958B\u555F":"\u274C \u95DC\u9589")},toggleMute:()=>{ht.setMuted(!ht.muted);let N=x("btnToggleMute");N&&(N.textContent=ht.muted?"\u{1F507} \u975C\u97F3":"\u{1F50A} \u958B\u555F")},dismissRotatePrompt:()=>{Ue=!0,x("rotateLandscapeOverlay")?.classList.remove("open")},exitToTower:Me};let Ue=!1;function rt(){let N=x("rotateLandscapeOverlay");if(!N)return;let I=navigator.maxTouchPoints>0||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,K=window.innerHeight>window.innerWidth,ye=window.innerWidth<=900;if(!K){N.classList.remove("open");return}let Ee=I&&K&&ye&&!Ue;N.classList.toggle("open",Ee)}c(),ue(),D(),be(),rt(),window.addEventListener("resize",rt),window.addEventListener("orientationchange",()=>setTimeout(rt,60));let Se=x("btnToggleAutoMT");Se&&(Se.textContent=_.autoMiniTurbo?"\u2705 \u958B\u555F":"\u274C \u95DC\u9589");let Ge=x("btnToggleMute");Ge&&(Ge.textContent=ht.muted?"\u{1F507} \u975C\u97F3":"\u{1F50A} \u958B\u555F");try{window.parent&&window.parent!==window&&window.parent.postMessage({type:"TOWER_REQUEST_SESSION"},"*")}catch{}let Ei=new URLSearchParams(window.location.search).get("join");Ei&&/^\d{6}$/.test(Ei.trim())&&setTimeout(()=>$(Ei.trim()),250)})();})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
