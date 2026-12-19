(()=>{var _c=1,ah=2,_n=3,Bn=0,bt=1,un=2;var Kn=100;var Fa=204,za=205;var Ws=0,oh=1,lh=2,Nn=0,ch=1,hh=2,uh=3,dh=4,ph=5,mh=6;var xc=300,zi=301,Gi=302,Ga=303,Va=304,Xs=306,Mn=1e3,Kt=1001,ka=1002,Rt=1003,Yo=1004;var ra=1005;var $t=1006,fh=1007;var ps=1008;var ti=1009;var Do=1012,Mc=1013,Dn=1014,Un=1015,_r=1016,Ec=1017,bc=1018,ni=1020;var sn=1023;var ii=1026,Vi=1027;var Sc=1029;var Tc=1031,wc=1033,sa=33776,aa=33777,oa=33778,la=33779,Zo=35840,$o=35841,Ko=35842,Jo=35843,Rc=36196,Qo=37492,el=37496,tl=37808,nl=37809,il=37810,rl=37811,sl=37812,al=37813,ol=37814,ll=37815,cl=37816,hl=37817,ul=37818,dl=37819,pl=37820,ml=37821,ca=36492,fl=36494,gl=36495;var vl=36284,yl=36285,_l=36286;var ms=2300,fs=2301,ha=2302,xl=2400,Ml=2401,El=2402;var Ac=3e3,ri=3001;var an="",$e="srgb",En="srgb-linear",Uo="display-p3",js="display-p3-linear",gs="linear",tt="srgb",vs="rec709",ys="p3";var yi=7680;var bl=35044;var Sl="300 es",Wa=1035,ki=2e3,_s=2001,Hn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}},Mt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tl=1234567,Bi=Math.PI/180,xr=180/Math.PI;function ui(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Mt[255&r]+Mt[r>>8&255]+Mt[r>>16&255]+Mt[r>>24&255]+"-"+Mt[255&e]+Mt[e>>8&255]+"-"+Mt[e>>16&15|64]+Mt[e>>24&255]+"-"+Mt[63&t|128]+Mt[t>>8&255]+"-"+Mt[t>>16&255]+Mt[t>>24&255]+Mt[255&n]+Mt[n>>8&255]+Mt[n>>16&255]+Mt[n>>24&255]).toLowerCase()}function ht(r,e,t){return Math.max(e,Math.min(t,r))}function Xa(r,e){return(r%e+e)%e}function pr(r,e,t){return(1-t)*r+t*e}function ja(r){return(r&r-1)==0&&r!==0}function xs(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Ni(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Tt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var mt={DEG2RAD:Bi,RAD2DEG:xr,generateUUID:ui,clamp:ht,euclideanModulo:Xa,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:pr,damp:function(r,e,t,n){return pr(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(Xa(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(Tl=r);let e=Tl+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Bi},radToDeg:function(r){return r*xr},isPowerOfTwo:ja,ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:xs,setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),h=a((e+n)/2),d=s((e-n)/2),m=a((e-n)/2),p=s((n-e)/2),f=a((n-e)/2);switch(i){case"XYX":r.set(o*h,c*d,c*m,o*l);break;case"YZY":r.set(c*m,o*h,c*d,o*l);break;case"ZXZ":r.set(c*d,c*m,o*h,o*l);break;case"XZX":r.set(o*h,c*f,c*p,o*l);break;case"YXY":r.set(c*p,o*h,c*f,o*l);break;case"ZYZ":r.set(c*f,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:Tt,denormalize:Ni},ue=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class r{constructor(e,t,n,i,s,a,o,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l)}set(e,t,n,i,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],m=n[2],p=n[5],f=n[8],y=i[0],u=i[3],v=i[6],_=i[1],g=i[4],S=i[7],M=i[2],E=i[5],b=i[8];return s[0]=a*y+o*_+c*M,s[3]=a*u+o*g+c*E,s[6]=a*v+o*S+c*b,s[1]=l*y+h*_+d*M,s[4]=l*u+h*g+d*E,s[7]=l*v+h*S+d*b,s[2]=m*y+p*_+f*M,s[5]=m*u+p*g+f*E,s[8]=m*v+p*S+f*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,m=o*c-h*s,p=l*s-a*c,f=t*d+n*m+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/f;return e[0]=d*y,e[1]=(i*l-h*n)*y,e[2]=(o*n-i*a)*y,e[3]=m*y,e[4]=(h*t-i*c)*y,e[5]=(i*s-o*t)*y,e[6]=p*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ua.makeScale(e,t)),this}rotate(e){return this.premultiply(ua.makeRotation(-e)),this}translate(e,t){return this.premultiply(ua.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ua=new ke;function Cc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ms(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function gh(){let r=Ms("canvas");return r.style.display="block",r}var wl={};function mr(r){r in wl||(wl[r]=!0,console.warn(r))}var Rl=new ke().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Al=new ke().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Br={[En]:{transfer:gs,primaries:vs,toReference:r=>r,fromReference:r=>r},[$e]:{transfer:tt,primaries:vs,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[js]:{transfer:gs,primaries:ys,toReference:r=>r.applyMatrix3(Al),fromReference:r=>r.applyMatrix3(Rl)},[Uo]:{transfer:tt,primaries:ys,toReference:r=>r.convertSRGBToLinear().applyMatrix3(Al),fromReference:r=>r.applyMatrix3(Rl).convertLinearToSRGB()}},vh=new Set([En,js]),Ke={enabled:!0,_workingColorSpace:En,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!vh.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let n=Br[e].toReference;return(0,Br[t].fromReference)(n(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return Br[r].primaries},getTransfer:function(r){return r===an?gs:Br[r].transfer}};function Hi(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function da(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var _i,Es=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{_i===void 0&&(_i=Ms("canvas")),_i.width=e.width,_i.height=e.height;let n=_i.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=_i}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ms("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*Hi(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Hi(t[n]/255)):t[n]=Hi(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yh=0,bs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=ui(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(pa(i[a].image)):s.push(pa(i[a]))}else s=pa(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function pa(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Es.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _h=0,Ht=class r extends Hn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,c=1009,l=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_h++}),this.uuid=ui(),this.name="",this.source=new bs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(mr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ri?$e:an),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mn:e.x=e.x-Math.floor(e.x);break;case Kt:e.x=e.x<0?0:1;break;case ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Mn:e.y=e.y-Math.floor(e.y);break;case Kt:e.y=e.y<0?0:1;break;case ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return mr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===$e?ri:Ac}set encoding(e){mr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ri?$e:an}};Ht.DEFAULT_IMAGE=null,Ht.DEFAULT_MAPPING=xc,Ht.DEFAULT_ANISOTROPY=1;var lt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],h=c[4],d=c[8],m=c[1],p=c[5],f=c[9],y=c[2],u=c[6],v=c[10];if(Math.abs(h-m)<.01&&Math.abs(d-y)<.01&&Math.abs(f-u)<.01){if(Math.abs(h+m)<.1&&Math.abs(d+y)<.1&&Math.abs(f+u)<.1&&Math.abs(l+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(l+1)/2,S=(p+1)/2,M=(v+1)/2,E=(h+m)/4,b=(d+y)/4,T=(f+u)/4;return g>S&&g>M?g<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(g),i=E/n,s=b/n):S>M?S<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(S),n=E/i,s=T/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=b/s,i=T/s),this.set(n,i,s,t),this}let _=Math.sqrt((u-f)*(u-f)+(d-y)*(d-y)+(m-h)*(m-h));return Math.abs(_)<.001&&(_=1),this.x=(u-f)/_,this.y=(d-y)/_,this.z=(m-h)/_,this.w=Math.acos((l+p+v-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qa=class extends Hn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(mr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ri?$e:an),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Ht(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){this.width===e&&this.height===t&&this.depth===n||(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new bs(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends qa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ss=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=Kt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ya=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=Kt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var on=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3],m=s[a+0],p=s[a+1],f=s[a+2],y=s[a+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=m,e[t+1]=p,e[t+2]=f,void(e[t+3]=y);if(d!==y||c!==m||l!==p||h!==f){let u=1-o,v=c*m+l*p+h*f+d*y,_=v>=0?1:-1,g=1-v*v;if(g>Number.EPSILON){let M=Math.sqrt(g),E=Math.atan2(M,v*_);u=Math.sin(u*E)/M,o=Math.sin(o*E)/M}let S=o*_;if(c=c*u+m*S,l=l*u+p*S,h=h*u+f*S,d=d*u+y*S,u===1-o){let M=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=M,l*=M,h*=M,d*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=s[a],m=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*d+c*p-l*m,e[t+1]=c*f+h*m+l*d-o*p,e[t+2]=l*f+h*p+o*m-c*d,e[t+3]=h*f-o*d-c*m-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),d=o(s/2),m=c(n/2),p=c(i/2),f=c(s/2);switch(a){case"XYZ":this._x=m*h*d+l*p*f,this._y=l*p*d-m*h*f,this._z=l*h*f+m*p*d,this._w=l*h*d-m*p*f;break;case"YXZ":this._x=m*h*d+l*p*f,this._y=l*p*d-m*h*f,this._z=l*h*f-m*p*d,this._w=l*h*d+m*p*f;break;case"ZXY":this._x=m*h*d-l*p*f,this._y=l*p*d+m*h*f,this._z=l*h*f+m*p*d,this._w=l*h*d-m*p*f;break;case"ZYX":this._x=m*h*d-l*p*f,this._y=l*p*d+m*h*f,this._z=l*h*f-m*p*d,this._w=l*h*d+m*p*f;break;case"YZX":this._x=m*h*d+l*p*f,this._y=l*p*d+m*h*f,this._z=l*h*f-m*p*d,this._w=l*h*d-m*p*f;break;case"XZY":this._x=m*h*d-l*p*f,this._y=l*p*d-m*h*f,this._z=l*h*f+m*p*d,this._w=l*h*d+m*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],m=n+o+d;if(m>0){let p=.5/Math.sqrt(m+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(a-i)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(s-l)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-i)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-t)*h)/l,m=Math.sin(t*h)/l;return this._w=a*d+this._w*m,this._x=n*d+this._x*m,this._y=i*d+this._y*m,this._z=s*d+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(s),n*Math.cos(s),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-s*i),d=2*(s*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-s*d,this.z=i+c*d+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ma.copy(this).projectOnVector(e),this.sub(ma)}reflect(e){return this.sub(ma.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ma=new R,Cl=new on,Qt=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,qt):qt.fromBufferAttribute(s,a),qt.applyMatrix4(e.matrixWorld),this.expandByPoint(qt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hr.copy(n.boundingBox)),Hr.applyMatrix4(e.matrixWorld),this.union(Hr)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,qt),qt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ar),Fr.subVectors(this.max,ar),xi.subVectors(e.a,ar),Mi.subVectors(e.b,ar),Ei.subVectors(e.c,ar),An.subVectors(Mi,xi),Cn.subVectors(Ei,Mi),jn.subVectors(xi,Ei);let t=[0,-An.z,An.y,0,-Cn.z,Cn.y,0,-jn.z,jn.y,An.z,0,-An.x,Cn.z,0,-Cn.x,jn.z,0,-jn.x,-An.y,An.x,0,-Cn.y,Cn.x,0,-jn.y,jn.x,0];return!!fa(t,xi,Mi,Ei,Fr)&&(t=[1,0,0,0,1,0,0,0,1],!!fa(t,xi,Mi,Ei,Fr)&&(zr.crossVectors(An,Cn),t=[zr.x,zr.y,zr.z],fa(t,xi,Mi,Ei,Fr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(qt).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},mn=[new R,new R,new R,new R,new R,new R,new R,new R],qt=new R,Hr=new Qt,xi=new R,Mi=new R,Ei=new R,An=new R,Cn=new R,jn=new R,ar=new R,Fr=new R,zr=new R,qn=new R;function fa(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){qn.fromArray(r,s);let o=i.x*Math.abs(qn.x)+i.y*Math.abs(qn.y)+i.z*Math.abs(qn.z),c=e.dot(qn),l=t.dot(qn),h=n.dot(qn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var xh=new Qt,or=new R,ga=new R,en=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):xh.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;or.subVectors(e,this.center);let t=or.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(or,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ga.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(or.copy(e.center).add(ga)),this.expandByPoint(or.copy(e.center).sub(ga))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},fn=new R,va=new R,Gr=new R,Pn=new R,ya=new R,Vr=new R,_a=new R,Wi=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fn.copy(this.origin).addScaledVector(this.direction,t),fn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){va.copy(e).add(t).multiplyScalar(.5),Gr.copy(t).sub(e).normalize(),Pn.copy(this.origin).sub(va);let s=.5*e.distanceTo(t),a=-this.direction.dot(Gr),o=Pn.dot(this.direction),c=-Pn.dot(Gr),l=Pn.lengthSq(),h=Math.abs(1-a*a),d,m,p,f;if(h>0)if(d=a*c-o,m=a*o-c,f=s*h,d>=0)if(m>=-f)if(m<=f){let y=1/h;d*=y,m*=y,p=d*(d+a*m+2*o)+m*(a*d+m+2*c)+l}else m=s,d=Math.max(0,-(a*m+o)),p=-d*d+m*(m+2*c)+l;else m=-s,d=Math.max(0,-(a*m+o)),p=-d*d+m*(m+2*c)+l;else m<=-f?(d=Math.max(0,-(-a*s+o)),m=d>0?-s:Math.min(Math.max(-s,-c),s),p=-d*d+m*(m+2*c)+l):m<=f?(d=0,m=Math.min(Math.max(-s,-c),s),p=m*(m+2*c)+l):(d=Math.max(0,-(a*s+o)),m=d>0?s:Math.min(Math.max(-s,-c),s),p=-d*d+m*(m+2*c)+l);else m=a>0?-s:s,d=Math.max(0,-(a*m+o)),p=-d*d+m*(m+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(va).addScaledVector(Gr,m),p}intersectSphere(e,t){fn.subVectors(e.center,this.origin);let n=fn.dot(this.direction),i=fn.dot(fn)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,m=this.origin;return l>=0?(n=(e.min.x-m.x)*l,i=(e.max.x-m.x)*l):(n=(e.max.x-m.x)*l,i=(e.min.x-m.x)*l),h>=0?(s=(e.min.y-m.y)*h,a=(e.max.y-m.y)*h):(s=(e.max.y-m.y)*h,a=(e.min.y-m.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-m.z)*d,c=(e.max.z-m.z)*d):(o=(e.max.z-m.z)*d,c=(e.min.z-m.z)*d),n>c||o>i?null:((o>n||n!=n)&&(n=o),(c<i||i!=i)&&(i=c),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,fn)!==null}intersectTriangle(e,t,n,i,s){ya.subVectors(t,e),Vr.subVectors(n,e),_a.crossVectors(ya,Vr);let a,o=this.direction.dot(_a);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Pn.subVectors(this.origin,e);let c=a*this.direction.dot(Vr.crossVectors(Pn,Vr));if(c<0)return null;let l=a*this.direction.dot(ya.cross(Pn));if(l<0||c+l>o)return null;let h=-a*Pn.dot(_a);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class r{constructor(e,t,n,i,s,a,o,c,l,h,d,m,p,f,y,u){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l,h,d,m,p,f,y,u)}set(e,t,n,i,s,a,o,c,l,h,d,m,p,f,y,u){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=i,v[1]=s,v[5]=a,v[9]=o,v[13]=c,v[2]=l,v[6]=h,v[10]=d,v[14]=m,v[3]=p,v[7]=f,v[11]=y,v[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/bi.setFromMatrixColumn(e,0).length(),s=1/bi.setFromMatrixColumn(e,1).length(),a=1/bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let m=a*h,p=a*d,f=o*h,y=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+f*l,t[5]=m-y*l,t[9]=-o*c,t[2]=y-m*l,t[6]=f+p*l,t[10]=a*c}else if(e.order==="YXZ"){let m=c*h,p=c*d,f=l*h,y=l*d;t[0]=m+y*o,t[4]=f*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=y+m*o,t[10]=a*c}else if(e.order==="ZXY"){let m=c*h,p=c*d,f=l*h,y=l*d;t[0]=m-y*o,t[4]=-a*d,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=y-m*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let m=a*h,p=a*d,f=o*h,y=o*d;t[0]=c*h,t[4]=f*l-p,t[8]=m*l+y,t[1]=c*d,t[5]=y*l+m,t[9]=p*l-f,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let m=a*c,p=a*l,f=o*c,y=o*l;t[0]=c*h,t[4]=y-m*d,t[8]=f*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*d+f,t[10]=m-y*d}else if(e.order==="XZY"){let m=a*c,p=a*l,f=o*c,y=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=m*d+y,t[5]=a*h,t[9]=p*d-f,t[2]=f*d-p,t[6]=o*h,t[10]=y*d+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mh,e,Eh)}lookAt(e,t,n){let i=this.elements;return It.subVectors(e,t),It.lengthSq()===0&&(It.z=1),It.normalize(),Ln.crossVectors(n,It),Ln.lengthSq()===0&&(Math.abs(n.z)===1?It.x+=1e-4:It.z+=1e-4,It.normalize(),Ln.crossVectors(n,It)),Ln.normalize(),kr.crossVectors(It,Ln),i[0]=Ln.x,i[4]=kr.x,i[8]=It.x,i[1]=Ln.y,i[5]=kr.y,i[9]=It.y,i[2]=Ln.z,i[6]=kr.z,i[10]=It.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],m=n[9],p=n[13],f=n[2],y=n[6],u=n[10],v=n[14],_=n[3],g=n[7],S=n[11],M=n[15],E=i[0],b=i[4],T=i[8],P=i[12],L=i[1],U=i[5],w=i[9],B=i[13],k=i[2],Z=i[6],he=i[10],z=i[14],H=i[3],j=i[7],G=i[11],$=i[15];return s[0]=a*E+o*L+c*k+l*H,s[4]=a*b+o*U+c*Z+l*j,s[8]=a*T+o*w+c*he+l*G,s[12]=a*P+o*B+c*z+l*$,s[1]=h*E+d*L+m*k+p*H,s[5]=h*b+d*U+m*Z+p*j,s[9]=h*T+d*w+m*he+p*G,s[13]=h*P+d*B+m*z+p*$,s[2]=f*E+y*L+u*k+v*H,s[6]=f*b+y*U+u*Z+v*j,s[10]=f*T+y*w+u*he+v*G,s[14]=f*P+y*B+u*z+v*$,s[3]=_*E+g*L+S*k+M*H,s[7]=_*b+g*U+S*Z+M*j,s[11]=_*T+g*w+S*he+M*G,s[15]=_*P+g*B+S*z+M*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],m=e[10],p=e[14];return e[3]*(+s*c*d-i*l*d-s*o*m+n*l*m+i*o*p-n*c*p)+e[7]*(+t*c*p-t*l*m+s*a*m-i*a*p+i*l*h-s*c*h)+e[11]*(+t*l*d-t*o*p-s*a*d+n*a*p+s*o*h-n*l*h)+e[15]*(-i*o*h-t*c*d+t*o*m+i*a*d-n*a*m+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],m=e[10],p=e[11],f=e[12],y=e[13],u=e[14],v=e[15],_=d*u*l-y*m*l+y*c*p-o*u*p-d*c*v+o*m*v,g=f*m*l-h*u*l-f*c*p+a*u*p+h*c*v-a*m*v,S=h*y*l-f*d*l+f*o*p-a*y*p-h*o*v+a*d*v,M=f*d*c-h*y*c-f*o*m+a*y*m+h*o*u-a*d*u,E=t*_+n*g+i*S+s*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/E;return e[0]=_*b,e[1]=(y*m*s-d*u*s-y*i*p+n*u*p+d*i*v-n*m*v)*b,e[2]=(o*u*s-y*c*s+y*i*l-n*u*l-o*i*v+n*c*v)*b,e[3]=(d*c*s-o*m*s-d*i*l+n*m*l+o*i*p-n*c*p)*b,e[4]=g*b,e[5]=(h*u*s-f*m*s+f*i*p-t*u*p-h*i*v+t*m*v)*b,e[6]=(f*c*s-a*u*s-f*i*l+t*u*l+a*i*v-t*c*v)*b,e[7]=(a*m*s-h*c*s+h*i*l-t*m*l-a*i*p+t*c*p)*b,e[8]=S*b,e[9]=(f*d*s-h*y*s-f*n*p+t*y*p+h*n*v-t*d*v)*b,e[10]=(a*y*s-f*o*s+f*n*l-t*y*l-a*n*v+t*o*v)*b,e[11]=(h*o*s-a*d*s-h*n*l+t*d*l+a*n*p-t*o*p)*b,e[12]=M*b,e[13]=(h*y*i-f*d*i+f*n*m-t*y*m-h*n*u+t*d*u)*b,e[14]=(f*o*i-a*y*i-f*n*c+t*y*c+a*n*u-t*o*u)*b,e[15]=(a*d*i-h*o*i+h*n*c-t*d*c-a*n*m+t*o*m)*b,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,d=o+o,m=s*l,p=s*h,f=s*d,y=a*h,u=a*d,v=o*d,_=c*l,g=c*h,S=c*d,M=n.x,E=n.y,b=n.z;return i[0]=(1-(y+v))*M,i[1]=(p+S)*M,i[2]=(f-g)*M,i[3]=0,i[4]=(p-S)*E,i[5]=(1-(m+v))*E,i[6]=(u+_)*E,i[7]=0,i[8]=(f+g)*b,i[9]=(u-_)*b,i[10]=(1-(m+y))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=bi.set(i[0],i[1],i[2]).length(),a=bi.set(i[4],i[5],i[6]).length(),o=bi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Yt.copy(this);let c=1/s,l=1/a,h=1/o;return Yt.elements[0]*=c,Yt.elements[1]*=c,Yt.elements[2]*=c,Yt.elements[4]*=l,Yt.elements[5]*=l,Yt.elements[6]*=l,Yt.elements[8]*=h,Yt.elements[9]*=h,Yt.elements[10]*=h,t.setFromRotationMatrix(Yt),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3){let c=this.elements,l=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),m=(n+i)/(n-i),p,f;if(o===ki)p=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==_s)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),f=-a*s/(a-s)}return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=f,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3){let c=this.elements,l=1/(t-e),h=1/(n-i),d=1/(a-s),m=(t+e)*l,p=(n+i)*h,f,y;if(o===ki)f=(a+s)*d,y=-2*d;else{if(o!==_s)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*d,y=-1*d}return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-m,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=y,c[14]=-f,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},bi=new R,Yt=new Ve,Mh=new R(0,0,0),Eh=new R(1,1,1),Ln=new R,kr=new R,It=new R,Pl=new Ve,Ll=new on,Ts=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],d=i[2],m=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ll.setFromEuler(this),this.setFromQuaternion(Ll,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ts.DEFAULT_ORDER="XYZ";var ws=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},bh=0,Il=new R,Si=new on,gn=new Ve,Wr=new R,lr=new R,Sh=new R,Th=new on,Dl=new R(1,0,0),Ul=new R(0,1,0),Nl=new R(0,0,1),wh={type:"added"},Rh={type:"removed"},yt=class r extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new R,t=new Ts,n=new on,i=new R(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ve},normalMatrix:{value:new ke}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Si.setFromAxisAngle(e,t),this.quaternion.multiply(Si),this}rotateOnWorldAxis(e,t){return Si.setFromAxisAngle(e,t),this.quaternion.premultiply(Si),this}rotateX(e){return this.rotateOnAxis(Dl,e)}rotateY(e){return this.rotateOnAxis(Ul,e)}rotateZ(e){return this.rotateOnAxis(Nl,e)}translateOnAxis(e,t){return Il.copy(e).applyQuaternion(this.quaternion),this.position.add(Il.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dl,e)}translateY(e){return this.translateOnAxis(Ul,e)}translateZ(e){return this.translateOnAxis(Nl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wr.copy(e):Wr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(lr,Wr,this.up):gn.lookAt(Wr,lr,this.up),this.quaternion.setFromRotationMatrix(gn),i&&(gn.extractRotation(i.matrixWorld),Si.setFromRotationMatrix(gn),this.quaternion.premultiply(Si.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(wh)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rh)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(gn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,e,Sh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,Th,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let s=t[n];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++){let o=i[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),m=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),m.length>0&&(n.skeletons=m),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};yt.DEFAULT_UP=new R(0,1,0),yt.DEFAULT_MATRIX_AUTO_UPDATE=!0,yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zt=new R,vn=new R,xa=new R,yn=new R,Ti=new R,wi=new R,Ol=new R,Ma=new R,Ea=new R,ba=new R,Xr=!1,ei=class r{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Zt.subVectors(e,t),i.cross(Zt);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Zt.subVectors(i,t),vn.subVectors(n,t),xa.subVectors(e,t);let a=Zt.dot(Zt),o=Zt.dot(vn),c=Zt.dot(xa),l=vn.dot(vn),h=vn.dot(xa),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;let m=1/d,p=(l*c-o*h)*m,f=(a*h-o*c)*m;return s.set(1-p-f,f,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,yn)!==null&&yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getUV(e,t,n,i,s,a,o,c){return Xr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Xr=!0),this.getInterpolation(e,t,n,i,s,a,o,c)}static getInterpolation(e,t,n,i,s,a,o,c){return this.getBarycoord(e,t,n,i,yn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,yn.x),c.addScaledVector(a,yn.y),c.addScaledVector(o,yn.z),c)}static isFrontFacing(e,t,n,i){return Zt.subVectors(n,t),vn.subVectors(e,t),Zt.cross(vn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zt.subVectors(this.c,this.b),vn.subVectors(this.a,this.b),.5*Zt.cross(vn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,s){return Xr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Xr=!0),r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;Ti.subVectors(i,n),wi.subVectors(s,n),Ma.subVectors(e,n);let c=Ti.dot(Ma),l=wi.dot(Ma);if(c<=0&&l<=0)return t.copy(n);Ea.subVectors(e,i);let h=Ti.dot(Ea),d=wi.dot(Ea);if(h>=0&&d<=h)return t.copy(i);let m=c*d-h*l;if(m<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Ti,a);ba.subVectors(e,s);let p=Ti.dot(ba),f=wi.dot(ba);if(f>=0&&p<=f)return t.copy(s);let y=p*l-c*f;if(y<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(n).addScaledVector(wi,o);let u=h*f-p*d;if(u<=0&&d-h>=0&&p-f>=0)return Ol.subVectors(s,i),o=(d-h)/(d-h+(p-f)),t.copy(i).addScaledVector(Ol,o);let v=1/(u+y+m);return a=y*v,o=m*v,t.copy(n).addScaledVector(Ti,a).addScaledVector(wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},jr={h:0,s:0,l:0};function Sa(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$e){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ke.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ke.workingColorSpace){if(e=Xa(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Sa(a,s,e+1/3),this.g=Sa(a,s,e),this.b=Sa(a,s,e-1/3)}return Ke.toWorkingColorSpace(this,i),this}setStyle(e,t=$e){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$e){let n=Pc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}copyLinearToSRGB(e){return this.r=da(e.r),this.g=da(e.g),this.b=da(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$e){return Ke.fromWorkingColorSpace(Et.copy(this),e),65536*Math.round(ht(255*Et.r,0,255))+256*Math.round(ht(255*Et.g,0,255))+Math.round(ht(255*Et.b,0,255))}getHexString(e=$e){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.fromWorkingColorSpace(Et.copy(this),t);let n=Et.r,i=Et.g,s=Et.b,a=Math.max(n,i,s),o=Math.min(n,i,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(i-s)/d+(i<s?6:0);break;case i:c=(s-n)/d+2;break;case s:c=(n-i)/d+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(Et.copy(this),t),e.r=Et.r,e.g=Et.g,e.b=Et.b,e}getStyle(e=$e){Ke.fromWorkingColorSpace(Et.copy(this),e);let t=Et.r,n=Et.g,i=Et.b;return e!==$e?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(In),this.setHSL(In.h+e,In.s+t,In.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(In),e.getHSL(jr);let n=pr(In.h,jr.h,t),i=pr(In.s,jr.s,t),s=pr(In.l,jr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Et=new Pe;Pe.NAMES=Pc;var Ah=0,Sn=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=1,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fa,this.blendDst=za,this.blendEquation=Kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yi,this.stencilZFail=yi,this.stencilZPass=yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==Bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fa&&(n.blendSrc=this.blendSrc),this.blendDst!==za&&(n.blendDst=this.blendDst),this.blendEquation!==Kn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},je=class extends Sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ws,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fd=Ch();function Ch(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[256|c]=32768,i[c]=24,i[256|c]=24):l<-14?(n[c]=1024>>-l-14,n[256|c]=1024>>-l-14|32768,i[c]=-l-1,i[256|c]=-l-1):l<=15?(n[c]=l+15<<10,n[256|c]=l+15<<10|32768,i[c]=13,i[256|c]=13):l<128?(n[c]=31744,n[256|c]=64512,i[c]=24,i[256|c]=24):(n[c]=31744,n[256|c]=64512,i[c]=13,i[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(8388608&l)==0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var ot=new R,qr=new ue,Ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qr.fromBufferAttribute(this,t),qr.applyMatrix3(e),this.setXY(t,qr.x,qr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ot.fromBufferAttribute(this,t),ot.applyMatrix3(e),this.setXYZ(t,ot.x,ot.y,ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ot.fromBufferAttribute(this,t),ot.applyMatrix4(e),this.setXYZ(t,ot.x,ot.y,ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ot.fromBufferAttribute(this,t),ot.applyNormalMatrix(e),this.setXYZ(t,ot.x,ot.y,ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ot.fromBufferAttribute(this,t),ot.transformDirection(e),this.setXYZ(t,ot.x,ot.y,ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),i=Tt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),i=Tt(i,this.array),s=Tt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bl&&(e.usage=this.usage),e}};var Rs=class extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var As=class extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ie=class extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Ph=0,Bt=new Ve,Ta=new yt,Ri=new R,Dt=new Qt,cr=new Qt,ft=new R,Je=class r extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cc(e)?As:Rs)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ke().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bt.makeRotationFromQuaternion(e),this.applyMatrix4(Bt),this}rotateX(e){return Bt.makeRotationX(e),this.applyMatrix4(Bt),this}rotateY(e){return Bt.makeRotationY(e),this.applyMatrix4(Bt),this}rotateZ(e){return Bt.makeRotationZ(e),this.applyMatrix4(Bt),this}translate(e,t,n){return Bt.makeTranslation(e,t,n),this.applyMatrix4(Bt),this}scale(e,t,n){return Bt.makeScale(e,t,n),this.applyMatrix4(Bt),this}lookAt(e){return Ta.lookAt(e),Ta.updateMatrix(),this.applyMatrix4(Ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ie(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Dt.setFromBufferAttribute(s),this.morphTargetsRelative?(ft.addVectors(this.boundingBox.min,Dt.min),this.boundingBox.expandByPoint(ft),ft.addVectors(this.boundingBox.max,Dt.max),this.boundingBox.expandByPoint(ft)):(this.boundingBox.expandByPoint(Dt.min),this.boundingBox.expandByPoint(Dt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new en);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new R,1/0);if(e){let n=this.boundingSphere.center;if(Dt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];cr.setFromBufferAttribute(o),this.morphTargetsRelative?(ft.addVectors(Dt.min,cr.min),Dt.expandByPoint(ft),ft.addVectors(Dt.max,cr.max),Dt.expandByPoint(ft)):(Dt.expandByPoint(cr.min),Dt.expandByPoint(cr.max))}Dt.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)ft.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(ft));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ft.fromBufferAttribute(o,l),c&&(Ri.fromBufferAttribute(e,l),ft.add(Ri)),i=Math.max(i,n.distanceToSquared(ft))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.array,i=t.position.array,s=t.normal.array,a=t.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let L=0;L<o;L++)l[L]=new R,h[L]=new R;let d=new R,m=new R,p=new R,f=new ue,y=new ue,u=new ue,v=new R,_=new R;function g(L,U,w){d.fromArray(i,3*L),m.fromArray(i,3*U),p.fromArray(i,3*w),f.fromArray(a,2*L),y.fromArray(a,2*U),u.fromArray(a,2*w),m.sub(d),p.sub(d),y.sub(f),u.sub(f);let B=1/(y.x*u.y-u.x*y.y);isFinite(B)&&(v.copy(m).multiplyScalar(u.y).addScaledVector(p,-y.y).multiplyScalar(B),_.copy(p).multiplyScalar(y.x).addScaledVector(m,-u.x).multiplyScalar(B),l[L].add(v),l[U].add(v),l[w].add(v),h[L].add(_),h[U].add(_),h[w].add(_))}let S=this.groups;S.length===0&&(S=[{start:0,count:n.length}]);for(let L=0,U=S.length;L<U;++L){let w=S[L],B=w.start;for(let k=B,Z=B+w.count;k<Z;k+=3)g(n[k+0],n[k+1],n[k+2])}let M=new R,E=new R,b=new R,T=new R;function P(L){b.fromArray(s,3*L),T.copy(b);let U=l[L];M.copy(U),M.sub(b.multiplyScalar(b.dot(U))).normalize(),E.crossVectors(T,U);let w=E.dot(h[L])<0?-1:1;c[4*L]=M.x,c[4*L+1]=M.y,c[4*L+2]=M.z,c[4*L+3]=w}for(let L=0,U=S.length;L<U;++L){let w=S[L],B=w.start;for(let k=B,Z=B+w.count;k<Z;k+=3)P(n[k+0]),P(n[k+1]),P(n[k+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ut(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let m=0,p=n.count;m<p;m++)n.setXYZ(m,0,0,0);let i=new R,s=new R,a=new R,o=new R,c=new R,l=new R,h=new R,d=new R;if(e)for(let m=0,p=e.count;m<p;m+=3){let f=e.getX(m+0),y=e.getX(m+1),u=e.getX(m+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,u),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,f),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,u),o.add(h),c.add(h),l.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(u,l.x,l.y,l.z)}else for(let m=0,p=t.count;m<p;m+=3)i.fromBufferAttribute(t,m+0),s.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ft.fromBufferAttribute(e,t),ft.normalize(),e.setXYZ(t,ft.x,ft.y,ft.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,m=new l.constructor(c.length*h),p=0,f=0;for(let y=0,u=c.length;y<u;y++){p=o.isInterleavedBufferAttribute?c[y]*o.data.stride+o.offset:c[y]*h;for(let v=0;v<h;v++)m[f++]=l[p++]}return new Ut(m,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let c=e(i[o],n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,d=l.length;h<d;h++){let m=e(l[h],n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,m=l.length;d<m;d++){let p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],d=s[l];for(let m=0,p=d.length;m<p;m++)h.push(d[m].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bl=new Ve,Yn=new Wi,Yr=new en,Hl=new R,Ai=new R,Ci=new R,Pi=new R,wa=new R,Zr=new R,$r=new ue,Kr=new ue,Jr=new ue,Fl=new R,zl=new R,Gl=new R,Qr=new R,es=new R,le=class extends yt{constructor(e=new Je,t=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Zr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],d=s[c];h!==0&&(wa.fromBufferAttribute(d,e),a?Zr.addScaledVector(wa,h):Zr.addScaledVector(wa.sub(t),h))}t.add(Zr)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(s),Yn.copy(e.ray).recast(e.near),Yr.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(Yr,Hl)===null||Yn.origin.distanceToSquared(Hl)>(e.far-e.near)**2))return;Bl.copy(s).invert(),Yn.copy(e.ray).applyMatrix4(Bl),n.boundingBox!==null&&Yn.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Yn)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,m=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,y=m.length;f<y;f++){let u=m[f],v=a[u.materialIndex];for(let _=Math.max(u.start,p.start),g=Math.min(o.count,Math.min(u.start+u.count,p.start+p.count));_<g;_+=3)i=ts(this,v,e,n,l,h,d,o.getX(_),o.getX(_+1),o.getX(_+2)),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=u.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);f<y;f+=3)i=ts(this,a,e,n,l,h,d,o.getX(f),o.getX(f+1),o.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),t.push(i));else if(c!==void 0)if(Array.isArray(a))for(let f=0,y=m.length;f<y;f++){let u=m[f],v=a[u.materialIndex];for(let _=Math.max(u.start,p.start),g=Math.min(c.count,Math.min(u.start+u.count,p.start+p.count));_<g;_+=3)i=ts(this,v,e,n,l,h,d,_,_+1,_+2),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=u.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);f<y;f+=3)i=ts(this,a,e,n,l,h,d,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}};function ts(r,e,t,n,i,s,a,o,c,l){r.getVertexPosition(o,Ai),r.getVertexPosition(c,Ci),r.getVertexPosition(l,Pi);let h=(function(d,m,p,f,y,u,v,_){let g;if(g=m.side===bt?f.intersectTriangle(v,u,y,!0,_):f.intersectTriangle(y,u,v,m.side===Bn,_),g===null)return null;es.copy(_),es.applyMatrix4(d.matrixWorld);let S=p.ray.origin.distanceTo(es);return S<p.near||S>p.far?null:{distance:S,point:es.clone(),object:d}})(r,e,t,n,Ai,Ci,Pi,Qr);if(h){i&&($r.fromBufferAttribute(i,o),Kr.fromBufferAttribute(i,c),Jr.fromBufferAttribute(i,l),h.uv=ei.getInterpolation(Qr,Ai,Ci,Pi,$r,Kr,Jr,new ue)),s&&($r.fromBufferAttribute(s,o),Kr.fromBufferAttribute(s,c),Jr.fromBufferAttribute(s,l),h.uv1=ei.getInterpolation(Qr,Ai,Ci,Pi,$r,Kr,Jr,new ue),h.uv2=h.uv1),a&&(Fl.fromBufferAttribute(a,o),zl.fromBufferAttribute(a,c),Gl.fromBufferAttribute(a,l),h.normal=ei.getInterpolation(Qr,Ai,Ci,Pi,Fl,zl,Gl,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new R,materialIndex:0};ei.getNormal(Ai,Ci,Pi,d.normal),h.face=d}return h}var Ae=class r extends Je{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],d=[],m=0,p=0;function f(y,u,v,_,g,S,M,E,b,T,P){let L=S/b,U=M/T,w=S/2,B=M/2,k=E/2,Z=b+1,he=T+1,z=0,H=0,j=new R;for(let G=0;G<he;G++){let $=G*U-B;for(let pe=0;pe<Z;pe++){let I=pe*L-w;j[y]=I*_,j[u]=$*g,j[v]=k,l.push(j.x,j.y,j.z),j[y]=0,j[u]=0,j[v]=E>0?1:-1,h.push(j.x,j.y,j.z),d.push(pe/b),d.push(1-G/T),z+=1}}for(let G=0;G<T;G++)for(let $=0;$<b;$++){let pe=m+$+Z*G,I=m+$+Z*(G+1),A=m+($+1)+Z*(G+1),q=m+($+1)+Z*G;c.push(pe,I,q),c.push(I,A,q),H+=6}o.addGroup(p,H,P),p+=H,m+=z}f("z","y","x",-1,-1,n,t,e,a,s,0),f("z","y","x",1,-1,n,t,-e,a,s,1),f("x","z","y",1,1,e,n,t,i,a,2),f("x","z","y",1,-1,e,n,-t,i,a,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Xi(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function wt(r){let e={};for(let t=0;t<r.length;t++){let n=Xi(r[t]);for(let i in n)e[i]=n[i]}return e}function Lc(r){return r.getRenderTarget()===null?r.outputColorSpace:Ke.workingColorSpace}var Lh={clone:Xi,merge:wt},Tn=class extends Sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xi(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Mr=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=ki}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gt=class extends Mr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*xr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Bi*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*xr*Math.atan(Math.tan(.5*Bi*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Bi*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Li=-90,Za=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new gt(Li,1,e,t);i.layers=this.layers,this.add(i);let s=new gt(Li,1,e,t);s.layers=this.layers,this.add(s);let a=new gt(Li,1,e,t);a.layers=this.layers,this.add(a);let o=new gt(Li,1,e,t);o.layers=this.layers,this.add(o);let c=new gt(Li,1,e,t);c.layers=this.layers,this.add(c);let l=new gt(Li,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===ki)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==_s)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,d=e.getRenderTarget(),m=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,m,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Cs=class extends Ht{constructor(e,t,n,i,s,a,o,c,l,h){super(e=e!==void 0?e:[],t=t!==void 0?t:zi,n,i,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$a=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(mr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===ri?$e:an),this.texture=new Cs(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:$t}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ae(5,5,5),s=new Tn({name:"CubemapFromEquirect",uniforms:Xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bt,blending:0});s.uniforms.tEquirect.value=t;let a=new le(i,s),o=t.minFilter;return t.minFilter===ps&&(t.minFilter=$t),new Za(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},Ra=new R,Ih=new R,Dh=new ke,xn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ra.subVectors(n,t).cross(Ih.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ra),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Dh.getNormalMatrix(e),i=this.coplanarPoint(Ra).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zn=new en,ns=new R,ji=class{constructor(e=new xn,t=new xn,n=new xn,i=new xn,s=new xn,a=new xn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],d=i[6],m=i[7],p=i[8],f=i[9],y=i[10],u=i[11],v=i[12],_=i[13],g=i[14],S=i[15];if(n[0].setComponents(c-s,m-l,u-p,S-v).normalize(),n[1].setComponents(c+s,m+l,u+p,S+v).normalize(),n[2].setComponents(c+a,m+h,u+f,S+_).normalize(),n[3].setComponents(c-a,m-h,u-f,S-_).normalize(),n[4].setComponents(c-o,m-d,u-y,S-g).normalize(),t===ki)n[5].setComponents(c+o,m+d,u+y,S+g).normalize();else{if(t!==_s)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,d,y,g).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(e){return Zn.center.set(0,0,0),Zn.radius=.7071067811865476,Zn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ns.x=i.normal.x>0?e.max.x:e.min.x,ns.y=i.normal.y>0?e.max.y:e.min.y,ns.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ns)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ic(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Uh(r,e){let t=e.isWebGL2,n=new WeakMap;return{get:function(i){return i.isInterleavedBufferAttribute&&(i=i.data),n.get(i)},remove:function(i){i.isInterleavedBufferAttribute&&(i=i.data);let s=n.get(i);s&&(r.deleteBuffer(s.buffer),n.delete(i))},update:function(i,s){if(i.isGLBufferAttribute){let o=n.get(i);return void((!o||o.version<i.version)&&n.set(i,{buffer:i.buffer,type:i.type,bytesPerElement:i.elementSize,version:i.version}))}i.isInterleavedBufferAttribute&&(i=i.data);let a=n.get(i);if(a===void 0)n.set(i,(function(o,c){let l=o.array,h=o.usage,d=l.byteLength,m=r.createBuffer(),p;if(r.bindBuffer(c,m),r.bufferData(c,l,h),o.onUploadCallback(),l instanceof Float32Array)p=r.FLOAT;else if(l instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");p=r.HALF_FLOAT}else p=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=r.SHORT;else if(l instanceof Uint32Array)p=r.UNSIGNED_INT;else if(l instanceof Int32Array)p=r.INT;else if(l instanceof Int8Array)p=r.BYTE;else if(l instanceof Uint8Array)p=r.UNSIGNED_BYTE;else{if(!(l instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);p=r.UNSIGNED_BYTE}return{buffer:m,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}})(i,s));else if(a.version<i.version){if(a.size!==i.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,c,l){let h=c.array,d=c._updateRange,m=c.updateRanges;if(r.bindBuffer(l,o),d.count===-1&&m.length===0&&r.bufferSubData(l,0,h),m.length!==0){for(let p=0,f=m.length;p<f;p++){let y=m[p];t?r.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count):r.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h.subarray(y.start,y.start+y.count))}c.clearUpdateRanges()}d.count!==-1&&(t?r.bufferSubData(l,d.offset*h.BYTES_PER_ELEMENT,h,d.offset,d.count):r.bufferSubData(l,d.offset*h.BYTES_PER_ELEMENT,h.subarray(d.offset,d.offset+d.count)),d.count=-1),c.onUploadCallback()})(a.buffer,i,s),a.version=i.version}}}}var ln=class r extends Je{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,d=e/o,m=t/c,p=[],f=[],y=[],u=[];for(let v=0;v<h;v++){let _=v*m-a;for(let g=0;g<l;g++){let S=g*d-s;f.push(S,-_,0),y.push(0,0,1),u.push(g/o),u.push(1-v/c)}}for(let v=0;v<c;v++)for(let _=0;_<o;_++){let g=_+l*v,S=_+l*(v+1),M=_+1+l*(v+1),E=_+1+l*v;p.push(g,S,E),p.push(S,M,E)}this.setIndex(p),this.setAttribute("position",new Ie(f,3)),this.setAttribute("normal",new Ie(y,3)),this.setAttribute("uv",new Ie(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Ge={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},ye={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},rn={basic:{uniforms:wt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:wt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:wt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:wt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:wt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:wt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:wt([ye.points,ye.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:wt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:wt([ye.common,ye.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:wt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:wt([ye.sprite,ye.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:wt([ye.common,ye.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:wt([ye.lights,ye.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};rn.physical={uniforms:wt([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var is={r:0,b:0,g:0};function Nh(r,e,t,n,i,s,a){let o=new Pe(0),c,l,h=s===!0?0:1,d=null,m=0,p=null;function f(y,u){y.getRGB(is,Lc(r)),n.buffers.color.setClear(is.r,is.g,is.b,u,a)}return{getClearColor:function(){return o},setClearColor:function(y,u=1){o.set(y),h=u,f(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(y){h=y,f(o,h)},render:function(y,u){let v=!1,_=u.isScene===!0?u.background:null;_&&_.isTexture&&(_=(u.backgroundBlurriness>0?t:e).get(_)),_===null?f(o,h):_&&_.isColor&&(f(_,1),v=!0);let g=r.xr.getEnvironmentBlendMode();g==="additive"?n.buffers.color.setClear(0,0,0,1,a):g==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||v)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Xs)?(l===void 0&&(l=new le(new Ae(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:Xi(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:bt,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(_.colorSpace)!==tt,d===_&&m===_.version&&p===r.toneMapping||(l.material.needsUpdate=!0,d=_,m=_.version,p=r.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new le(new ln(2,2),new Tn({name:"BackgroundMaterial",uniforms:Xi(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(_.colorSpace)!==tt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),d===_&&m===_.version&&p===r.toneMapping||(c.material.needsUpdate=!0,d=_,m=_.version,p=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}}}function Oh(r,e,t,n){let i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||s!==null,o={},c=p(null),l=c,h=!1;function d(M){return n.isWebGL2?r.bindVertexArray(M):s.bindVertexArrayOES(M)}function m(M){return n.isWebGL2?r.deleteVertexArray(M):s.deleteVertexArrayOES(M)}function p(M){let E=[],b=[],T=[];for(let P=0;P<i;P++)E[P]=0,b[P]=0,T[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:b,attributeDivisors:T,object:M,attributes:{},index:null}}function f(){let M=l.newAttributes;for(let E=0,b=M.length;E<b;E++)M[E]=0}function y(M){u(M,0)}function u(M,E){let b=l.newAttributes,T=l.enabledAttributes,P=l.attributeDivisors;b[M]=1,T[M]===0&&(r.enableVertexAttribArray(M),T[M]=1),P[M]!==E&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](M,E),P[M]=E)}function v(){let M=l.newAttributes,E=l.enabledAttributes;for(let b=0,T=E.length;b<T;b++)E[b]!==M[b]&&(r.disableVertexAttribArray(b),E[b]=0)}function _(M,E,b,T,P,L,U){U===!0?r.vertexAttribIPointer(M,E,b,P,L):r.vertexAttribPointer(M,E,b,T,P,L)}function g(){S(),h=!0,l!==c&&(l=c,d(l.object))}function S(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:function(M,E,b,T,P){let L=!1;if(a){let U=(function(w,B,k){let Z=k.wireframe===!0,he=o[w.id];he===void 0&&(he={},o[w.id]=he);let z=he[B.id];z===void 0&&(z={},he[B.id]=z);let H=z[Z];return H===void 0&&(H=p(n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()),z[Z]=H),H})(T,b,E);l!==U&&(l=U,d(l.object)),L=(function(w,B,k,Z){let he=l.attributes,z=B.attributes,H=0,j=k.getAttributes();for(let G in j)if(j[G].location>=0){let $=he[G],pe=z[G];if(pe===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(pe=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(pe=w.instanceColor)),$===void 0||$.attribute!==pe||pe&&$.data!==pe.data)return!0;H++}return l.attributesNum!==H||l.index!==Z})(M,T,b,P),L&&(function(w,B,k,Z){let he={},z=B.attributes,H=0,j=k.getAttributes();for(let G in j)if(j[G].location>=0){let $=z[G];$===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&($=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&($=w.instanceColor));let pe={};pe.attribute=$,$&&$.data&&(pe.data=$.data),he[G]=pe,H++}l.attributes=he,l.attributesNum=H,l.index=Z})(M,T,b,P)}else{let U=E.wireframe===!0;l.geometry===T.id&&l.program===b.id&&l.wireframe===U||(l.geometry=T.id,l.program=b.id,l.wireframe=U,L=!0)}P!==null&&t.update(P,r.ELEMENT_ARRAY_BUFFER),(L||h)&&(h=!1,(function(U,w,B,k){if(n.isWebGL2===!1&&(U.isInstancedMesh||k.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;f();let Z=k.attributes,he=B.getAttributes(),z=w.defaultAttributeValues;for(let H in he){let j=he[H];if(j.location>=0){let G=Z[H];if(G===void 0&&(H==="instanceMatrix"&&U.instanceMatrix&&(G=U.instanceMatrix),H==="instanceColor"&&U.instanceColor&&(G=U.instanceColor)),G!==void 0){let $=G.normalized,pe=G.itemSize,I=t.get(G);if(I===void 0)continue;let A=I.buffer,q=I.type,se=I.bytesPerElement,F=n.isWebGL2===!0&&(q===r.INT||q===r.UNSIGNED_INT||G.gpuType===Mc);if(G.isInterleavedBufferAttribute){let te=G.data,W=te.stride,X=G.offset;if(te.isInstancedInterleavedBuffer){for(let K=0;K<j.locationSize;K++)u(j.location+K,te.meshPerAttribute);U.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let K=0;K<j.locationSize;K++)y(j.location+K);r.bindBuffer(r.ARRAY_BUFFER,A);for(let K=0;K<j.locationSize;K++)_(j.location+K,pe/j.locationSize,q,$,W*se,(X+pe/j.locationSize*K)*se,F)}else{if(G.isInstancedBufferAttribute){for(let te=0;te<j.locationSize;te++)u(j.location+te,G.meshPerAttribute);U.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let te=0;te<j.locationSize;te++)y(j.location+te);r.bindBuffer(r.ARRAY_BUFFER,A);for(let te=0;te<j.locationSize;te++)_(j.location+te,pe/j.locationSize,q,$,pe*se,pe/j.locationSize*te*se,F)}}else if(z!==void 0){let $=z[H];if($!==void 0)switch($.length){case 2:r.vertexAttrib2fv(j.location,$);break;case 3:r.vertexAttrib3fv(j.location,$);break;case 4:r.vertexAttrib4fv(j.location,$);break;default:r.vertexAttrib1fv(j.location,$)}}}}v()})(M,E,b,T),P!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))},reset:g,resetDefaultState:S,dispose:function(){g();for(let M in o){let E=o[M];for(let b in E){let T=E[b];for(let P in T)m(T[P].object),delete T[P];delete E[b]}delete o[M]}},releaseStatesOfGeometry:function(M){if(o[M.id]===void 0)return;let E=o[M.id];for(let b in E){let T=E[b];for(let P in T)m(T[P].object),delete T[P];delete E[b]}delete o[M.id]},releaseStatesOfProgram:function(M){for(let E in o){let b=o[E];if(b[M.id]===void 0)continue;let T=b[M.id];for(let P in T)m(T[P].object),delete T[P];delete b[M.id]}},initAttributes:f,enableAttribute:y,disableUnusedAttributes:v}}function Bh(r,e,t,n){let i=n.isWebGL2,s;this.setMode=function(a){s=a},this.render=function(a,o){r.drawArrays(s,a,o),t.update(o,s,1)},this.renderInstances=function(a,o,c){if(c===0)return;let l,h;if(i)l=r,h="drawArraysInstanced";else if(l=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",l===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");l[h](s,a,o,c),t.update(o,s,c)},this.renderMultiDraw=function(a,o,c){if(c===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<c;h++)this.render(a[h],o[h]);else{l.multiDrawArraysWEBGL(s,a,0,o,0,c);let h=0;for(let d=0;d<c;d++)h+=o[d];t.update(h,s,1)}}}function Hh(r,e,t){let n;function i(S){if(S==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=i(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let c=s||e.has("WEBGL_draw_buffers"),l=t.logarithmicDepthBuffer===!0,h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),u=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,g=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:c,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:i,precision:a,logarithmicDepthBuffer:l,maxTextures:h,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:y,maxVaryings:u,maxFragmentUniforms:v,vertexTextures:_,floatFragmentTextures:g,floatVertexTextures:_&&g,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}function Fh(r){let e=this,t=null,n=0,i=!1,s=!1,a=new xn,o=new ke,c={value:null,needsUpdate:!1};function l(h,d,m,p){let f=h!==null?h.length:0,y=null;if(f!==0){if(y=c.value,p!==!0||y===null){let u=m+4*f,v=d.matrixWorldInverse;o.getNormalMatrix(v),(y===null||y.length<u)&&(y=new Float32Array(u));for(let _=0,g=m;_!==f;++_,g+=4)a.copy(h[_]).applyMatrix4(v,o),a.normal.toArray(y,g),y[g+3]=a.constant}c.value=y,c.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,y}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let m=h.length!==0||d||n!==0||i;return i=d,n=h.length,m},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=l(h,d,0)},this.setState=function(h,d,m){let p=h.clippingPlanes,f=h.clipIntersection,y=h.clipShadows,u=r.get(h);if(!i||p===null||p.length===0||s&&!y)s?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let v=s?0:n,_=4*v,g=u.clippingState||null;c.value=g,g=l(p,d,_,m);for(let S=0;S!==_;++S)g[S]=t[S];u.clippingState=g,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=v}}}function zh(r){let e=new WeakMap;function t(i,s){return s===Ga?i.mapping=zi:s===Va&&(i.mapping=Gi),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===Ga||s===Va){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new $a(a.height/2);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var Ps=class extends Mr{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vl=[.125,.215,.35,.446,.526,.582],hr=20,Aa=new Ps,kl=new Pe,Ca=null,Pa=0,La=0,$n=(1+Math.sqrt(5))/2,Ii=1/$n,Wl=[new R(1,1,1),new R(-1,1,1),new R(1,1,-1),new R(-1,1,-1),new R(0,$n,Ii),new R(0,$n,-Ii),new R(Ii,0,$n),new R(-Ii,0,$n),new R($n,Ii,0),new R(-$n,Ii,0)],Ls=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Ca=this._renderer.getRenderTarget(),Pa=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ql(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ca,Pa,La),e.scissorTest=!1,rs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zi||e.mapping===Gi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ca=this._renderer.getRenderTarget(),Pa=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:_r,format:sn,colorSpace:En,depthBuffer:!1},i=Xl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xl(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],c=[],l=[],h=a,d=a-4+1+Vl.length;for(let m=0;m<d;m++){let p=Math.pow(2,h);c.push(p);let f=1/p;m>a-4?f=Vl[m-a+4-1]:m===0&&(f=0),l.push(f);let y=1/(p-2),u=-y,v=1+y,_=[u,u,v,u,v,v,u,u,v,v,u,v],g=6,S=6,M=3,E=2,b=1,T=new Float32Array(M*S*g),P=new Float32Array(E*S*g),L=new Float32Array(b*S*g);for(let w=0;w<g;w++){let B=w%3*2/3-1,k=w>2?0:-1,Z=[B,k,0,B+2/3,k,0,B+2/3,k+1,0,B,k,0,B+2/3,k+1,0,B,k+1,0];T.set(Z,M*S*w),P.set(_,E*S*w);let he=[w,w,w,w,w,w];L.set(he,b*S*w)}let U=new Je;U.setAttribute("position",new Ut(T,M)),U.setAttribute("uv",new Ut(P,E)),U.setAttribute("faceIndex",new Ut(L,b)),o.push(U),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(s)),this._blurMaterial=(function(a,o,c){let l=new Float32Array(hr),h=new R(0,1,0);return new Tn({name:"SphericalGaussianBlur",defines:{n:hr,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:No(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new le(this._lodPlanes[0],e);this._renderer.compile(t,Aa)}_sceneToCubeUV(e,t,n,i){let s=new gt(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,h=c.toneMapping;c.getClearColor(kl),c.toneMapping=Nn,c.autoClear=!1;let d=new je({name:"PMREM.Background",side:bt,depthWrite:!1,depthTest:!1}),m=new le(new Ae,d),p=!1,f=e.background;f?f.isColor&&(d.color.copy(f),e.background=null,p=!0):(d.color.copy(kl),p=!0);for(let y=0;y<6;y++){let u=y%3;u===0?(s.up.set(0,a[y],0),s.lookAt(o[y],0,0)):u===1?(s.up.set(0,0,a[y]),s.lookAt(0,o[y],0)):(s.up.set(0,a[y],0),s.lookAt(0,0,o[y]));let v=this._cubeSize;rs(i,u*v,y>2?v:0,v,v),c.setRenderTarget(i),p&&c.render(m,s),c.render(e,s)}m.geometry.dispose(),m.material.dispose(),c.toneMapping=h,c.autoClear=l,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===zi||e.mapping===Gi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ql()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jl());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new le(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;rs(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Aa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=Wl[(i-1)%Wl.length];this._blur(e,i-1,i,s,a)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new le(this._lodPlanes[i],l),d=l.uniforms,m=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*m):2*Math.PI/39,f=s/p,y=isFinite(s)?1+Math.floor(3*f):hr;y>hr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to 20`);let u=[],v=0;for(let S=0;S<hr;++S){let M=S/f,E=Math.exp(-M*M/2);u.push(E),S===0?v+=E:S<y&&(v+=2*E)}for(let S=0;S<u.length;S++)u[S]=u[S]/v;d.envMap.value=e.texture,d.samples.value=y,d.weights.value=u,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=p,d.mipInt.value=_-n;let g=this._sizeLods[i];rs(t,3*g*(i>_-4?i-_+4:0),4*(this._cubeSize-g),3*g,2*g),c.setRenderTarget(t),c.render(h,Aa)}};function Xl(r,e,t){let n=new bn(r,e,t);return n.texture.mapping=Xs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rs(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function jl(){return new Tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:No(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ql(){return new Tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:No(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function No(){return`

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
	`}function Gh(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===Ga||s===Va,o=s===zi||s===Gi;if(a||o){if(i.isRenderTargetTexture&&i.needsPMREMUpdate===!0){i.needsPMREMUpdate=!1;let c=e.get(i);return t===null&&(t=new Ls(r)),c=a?t.fromEquirectangular(i,c):t.fromCubemap(i,c),e.set(i,c),c.texture}if(e.has(i))return e.get(i).texture;{let c=i.image;if(a&&c&&c.height>0||o&&c&&(function(l){let h=0,d=6;for(let m=0;m<d;m++)l[m]!==void 0&&h++;return h===d})(c)){t===null&&(t=new Ls(r));let l=a?t.fromEquirectangular(i):t.fromCubemap(i);return e.set(i,l),i.addEventListener("dispose",n),l.texture}return null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Vh(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function kh(r,e,t,n){let i={},s=new WeakMap;function a(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let d in l.attributes)e.remove(l.attributes[d]);for(let d in l.morphAttributes){let m=l.morphAttributes[d];for(let p=0,f=m.length;p<f;p++)e.remove(m[p])}l.removeEventListener("dispose",a),delete i[l.id];let h=s.get(l);h&&(e.remove(h),s.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,d=c.attributes.position,m=0;if(h!==null){let y=h.array;m=h.version;for(let u=0,v=y.length;u<v;u+=3){let _=y[u+0],g=y[u+1],S=y[u+2];l.push(_,g,g,S,S,_)}}else{if(d===void 0)return;{let y=d.array;m=d.version;for(let u=0,v=y.length/3-1;u<v;u+=3){let _=u+0,g=u+1,S=u+2;l.push(_,g,g,S,S,_)}}}let p=new(Cc(l)?As:Rs)(l,1);p.version=m;let f=s.get(c);f&&e.remove(f),s.set(c,p)}return{get:function(c,l){return i[l.id]===!0||(l.addEventListener("dispose",a),i[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let d in l)e.update(l[d],r.ARRAY_BUFFER);let h=c.morphAttributes;for(let d in h){let m=h[d];for(let p=0,f=m.length;p<f;p++)e.update(m[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(c){let l=s.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return s.get(c)}}}function Wh(r,e,t,n){let i=n.isWebGL2,s,a,o;this.setMode=function(c){s=c},this.setIndex=function(c){a=c.type,o=c.bytesPerElement},this.render=function(c,l){r.drawElements(s,l,a,c*o),t.update(l,s,1)},this.renderInstances=function(c,l,h){if(h===0)return;let d,m;if(i)d=r,m="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",d===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");d[m](s,l,a,c*o,h),t.update(l,s,h)},this.renderMultiDraw=function(c,l,h){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<h;m++)this.render(c[m]/o,l[m]);else{d.multiDrawElementsWEBGL(s,l,0,a,c,0,h);let m=0;for(let p=0;p<h;p++)m+=l[p];t.update(m,s,1)}}}function Xh(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function jh(r,e){return r[0]-e[0]}function qh(r,e){return Math.abs(e[1])-Math.abs(r[1])}function Yh(r,e,t){let n={},i=new Float32Array(8),s=new WeakMap,a=new lt,o=[];for(let c=0;c<8;c++)o[c]=[c,0];return{update:function(c,l,h){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let m=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=m!==void 0?m.length:0,f=s.get(l);if(f===void 0||f.count!==p){let B=function(){U.dispose(),s.delete(l),l.removeEventListener("dispose",B)};f!==void 0&&f.texture.dispose();let v=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,g=l.morphAttributes.color!==void 0,S=l.morphAttributes.position||[],M=l.morphAttributes.normal||[],E=l.morphAttributes.color||[],b=0;v===!0&&(b=1),_===!0&&(b=2),g===!0&&(b=3);let T=l.attributes.position.count*b,P=1;T>e.maxTextureSize&&(P=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let L=new Float32Array(T*P*4*p),U=new Ss(L,T,P,p);U.type=Un,U.needsUpdate=!0;let w=4*b;for(let k=0;k<p;k++){let Z=S[k],he=M[k],z=E[k],H=T*P*4*k;for(let j=0;j<Z.count;j++){let G=j*w;v===!0&&(a.fromBufferAttribute(Z,j),L[H+G+0]=a.x,L[H+G+1]=a.y,L[H+G+2]=a.z,L[H+G+3]=0),_===!0&&(a.fromBufferAttribute(he,j),L[H+G+4]=a.x,L[H+G+5]=a.y,L[H+G+6]=a.z,L[H+G+7]=0),g===!0&&(a.fromBufferAttribute(z,j),L[H+G+8]=a.x,L[H+G+9]=a.y,L[H+G+10]=a.z,L[H+G+11]=z.itemSize===4?a.w:1)}}f={count:p,texture:U,size:new ue(T,P)},s.set(l,f),l.addEventListener("dispose",B)}let y=0;for(let v=0;v<d.length;v++)y+=d[v];let u=l.morphTargetsRelative?1:1-y;h.getUniforms().setValue(r,"morphTargetBaseInfluence",u),h.getUniforms().setValue(r,"morphTargetInfluences",d),h.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}else{let m=d===void 0?0:d.length,p=n[l.id];if(p===void 0||p.length!==m){p=[];for(let _=0;_<m;_++)p[_]=[_,0];n[l.id]=p}for(let _=0;_<m;_++){let g=p[_];g[0]=_,g[1]=d[_]}p.sort(qh);for(let _=0;_<8;_++)_<m&&p[_][1]?(o[_][0]=p[_][0],o[_][1]=p[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(jh);let f=l.morphAttributes.position,y=l.morphAttributes.normal,u=0;for(let _=0;_<8;_++){let g=o[_],S=g[0],M=g[1];S!==Number.MAX_SAFE_INTEGER&&M?(f&&l.getAttribute("morphTarget"+_)!==f[S]&&l.setAttribute("morphTarget"+_,f[S]),y&&l.getAttribute("morphNormal"+_)!==y[S]&&l.setAttribute("morphNormal"+_,y[S]),i[_]=M,u+=M):(f&&l.hasAttribute("morphTarget"+_)===!0&&l.deleteAttribute("morphTarget"+_),y&&l.hasAttribute("morphNormal"+_)===!0&&l.deleteAttribute("morphNormal"+_),i[_]=0)}let v=l.morphTargetsRelative?1:1-u;h.getUniforms().setValue(r,"morphTargetBaseInfluence",v),h.getUniforms().setValue(r,"morphTargetInfluences",i)}}}}function Zh(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,c=a.geometry,l=e.get(a,c);if(i.get(l)!==o&&(e.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return l},dispose:function(){i=new WeakMap}}}var Is=class extends Ht{constructor(e,t,n,i,s,a,o,c,l,h){if((h=h!==void 0?h:ii)!==ii&&h!==Vi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ii&&(n=Dn),n===void 0&&h===Vi&&(n=ni),super(null,i,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Rt,this.minFilter=c!==void 0?c:Rt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Dc=new Ht,Uc=new Is(1,1);Uc.compareFunction=515;var Nc=new Ss,Oc=new Ya,Bc=new Cs,Yl=[],Zl=[],$l=new Float32Array(16),Kl=new Float32Array(9),Jl=new Float32Array(4);function Ki(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Yl[i];if(s===void 0&&(s=new Float32Array(i),Yl[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function ut(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function dt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function qs(r,e){let t=Zl[e];t===void 0&&(t=new Int32Array(e),Zl[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function $h(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Kh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;r.uniform2fv(this.addr,e),dt(t,e)}}function Jh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ut(t,e))return;r.uniform3fv(this.addr,e),dt(t,e)}}function Qh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;r.uniform4fv(this.addr,e),dt(t,e)}}function eu(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(ut(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),dt(t,e)}else{if(ut(t,n))return;Jl.set(n),r.uniformMatrix2fv(this.addr,!1,Jl),dt(t,n)}}function tu(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(ut(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),dt(t,e)}else{if(ut(t,n))return;Kl.set(n),r.uniformMatrix3fv(this.addr,!1,Kl),dt(t,n)}}function nu(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(ut(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),dt(t,e)}else{if(ut(t,n))return;$l.set(n),r.uniformMatrix4fv(this.addr,!1,$l),dt(t,n)}}function iu(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function ru(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;r.uniform2iv(this.addr,e),dt(t,e)}}function su(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ut(t,e))return;r.uniform3iv(this.addr,e),dt(t,e)}}function au(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;r.uniform4iv(this.addr,e),dt(t,e)}}function ou(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function lu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;r.uniform2uiv(this.addr,e),dt(t,e)}}function cu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ut(t,e))return;r.uniform3uiv(this.addr,e),dt(t,e)}}function hu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;r.uniform4uiv(this.addr,e),dt(t,e)}}function uu(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s=this.type===r.SAMPLER_2D_SHADOW?Uc:Dc;t.setTexture2D(e||s,i)}function du(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Oc,i)}function pu(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Bc,i)}function mu(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Nc,i)}function fu(r,e){r.uniform1fv(this.addr,e)}function gu(r,e){let t=Ki(e,this.size,2);r.uniform2fv(this.addr,t)}function vu(r,e){let t=Ki(e,this.size,3);r.uniform3fv(this.addr,t)}function yu(r,e){let t=Ki(e,this.size,4);r.uniform4fv(this.addr,t)}function _u(r,e){let t=Ki(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function xu(r,e){let t=Ki(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Mu(r,e){let t=Ki(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Eu(r,e){r.uniform1iv(this.addr,e)}function bu(r,e){r.uniform2iv(this.addr,e)}function Su(r,e){r.uniform3iv(this.addr,e)}function Tu(r,e){r.uniform4iv(this.addr,e)}function wu(r,e){r.uniform1uiv(this.addr,e)}function Ru(r,e){r.uniform2uiv(this.addr,e)}function Au(r,e){r.uniform3uiv(this.addr,e)}function Cu(r,e){r.uniform4uiv(this.addr,e)}function Pu(r,e,t){let n=this.cache,i=e.length,s=qs(t,i);ut(n,s)||(r.uniform1iv(this.addr,s),dt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Dc,s[a])}function Lu(r,e,t){let n=this.cache,i=e.length,s=qs(t,i);ut(n,s)||(r.uniform1iv(this.addr,s),dt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Oc,s[a])}function Iu(r,e,t){let n=this.cache,i=e.length,s=qs(t,i);ut(n,s)||(r.uniform1iv(this.addr,s),dt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Bc,s[a])}function Du(r,e,t){let n=this.cache,i=e.length,s=qs(t,i);ut(n,s)||(r.uniform1iv(this.addr,s),dt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Nc,s[a])}var Ka=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return $h;case 35664:return Kh;case 35665:return Jh;case 35666:return Qh;case 35674:return eu;case 35675:return tu;case 35676:return nu;case 5124:case 35670:return iu;case 35667:case 35671:return ru;case 35668:case 35672:return su;case 35669:case 35673:return au;case 5125:return ou;case 36294:return lu;case 36295:return cu;case 36296:return hu;case 35678:case 36198:case 36298:case 36306:case 35682:return uu;case 35679:case 36299:case 36307:return du;case 35680:case 36300:case 36308:case 36293:return pu;case 36289:case 36303:case 36311:case 36292:return mu}})(t.type)}},Ja=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return fu;case 35664:return gu;case 35665:return vu;case 35666:return yu;case 35674:return _u;case 35675:return xu;case 35676:return Mu;case 5124:case 35670:return Eu;case 35667:case 35671:return bu;case 35668:case 35672:return Su;case 35669:case 35673:return Tu;case 5125:return wu;case 36294:return Ru;case 36295:return Au;case 36296:return Cu;case 35678:case 36198:case 36298:case 36306:case 35682:return Pu;case 35679:case 36299:case 36307:return Lu;case 35680:case 36300:case 36308:case 36293:return Iu;case 36289:case 36303:case 36311:case 36292:return Du}})(t.type)}},Qa=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},Ia=/(\w+)(\])?(\[|\.)?/g;function Ql(r,e){r.seq.push(e),r.map[e.id]=e}function Uu(r,e,t){let n=r.name,i=n.length;for(Ia.lastIndex=0;;){let s=Ia.exec(n),a=Ia.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o|=0),l===void 0||l==="["&&a+2===i){Ql(t,l===void 0?new Ka(o,r,e):new Ja(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new Qa(o),Ql(t,h)),t=h}}}var Fi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);Uu(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function ec(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var Nu=37297,Ou=0;function tc(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,c){let l=o.split(`
`),h=[],d=Math.max(c-6,0),m=Math.min(c+6,l.length);for(let p=d;p<m;p++){let f=p+1;h.push(`${f===c?">":" "} ${f}: ${l[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function Bu(r,e){let t=(function(n){let i=Ke.getPrimaries(Ke.workingColorSpace),s=Ke.getPrimaries(n),a;switch(i===s?a="":i===ys&&s===vs?a="LinearDisplayP3ToLinearSRGB":i===vs&&s===ys&&(a="LinearSRGBToLinearDisplayP3"),n){case En:case js:return[a,"LinearTransferOETF"];case $e:case Uo:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[a,"LinearTransferOETF"]}})(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Hu(r,e){let t;switch(e){case ch:t="Linear";break;case hh:t="Reinhard";break;case uh:t="OptimizedCineon";break;case dh:t="ACESFilmic";break;case mh:t="AgX";break;case ph:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Di(r){return r!==""}function nc(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ic(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fu=/^[ \t]*#include +<([\w\d./]+)>/gm;function eo(r){return r.replace(Fu,Gu)}var zu=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Gu(r,e){let t=Ge[e];if(t===void 0){let n=zu.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return eo(t)}var Vu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rc(r){return r.replace(Vu,ku)}function ku(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function sc(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Wu(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=(function(w){let B="SHADOWMAP_TYPE_BASIC";return w.shadowMapType===_c?B="SHADOWMAP_TYPE_PCF":w.shadowMapType===ah?B="SHADOWMAP_TYPE_PCF_SOFT":w.shadowMapType===_n&&(B="SHADOWMAP_TYPE_VSM"),B})(t),l=(function(w){let B="ENVMAP_TYPE_CUBE";if(w.envMap)switch(w.envMapMode){case zi:case Gi:B="ENVMAP_TYPE_CUBE";break;case Xs:B="ENVMAP_TYPE_CUBE_UV"}return B})(t),h=(function(w){let B="ENVMAP_MODE_REFLECTION";return w.envMap&&w.envMapMode===Gi&&(B="ENVMAP_MODE_REFRACTION"),B})(t),d=(function(w){let B="ENVMAP_BLENDING_NONE";if(w.envMap)switch(w.combine){case Ws:B="ENVMAP_BLENDING_MULTIPLY";break;case oh:B="ENVMAP_BLENDING_MIX";break;case lh:B="ENVMAP_BLENDING_ADD"}return B})(t),m=(function(w){let B=w.envMapCubeUVHeight;if(B===null)return null;let k=Math.log2(B)-2,Z=1/B;return{texelWidth:1/(3*Math.max(Math.pow(2,k),112)),texelHeight:Z,maxMip:k}})(t),p=t.isWebGL2?"":(function(w){return[w.extensionDerivatives||w.envMapCubeUVHeight||w.bumpMap||w.normalMapTangentSpace||w.clearcoatNormalMap||w.flatShading||w.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(w.extensionFragDepth||w.logarithmicDepthBuffer)&&w.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",w.extensionDrawBuffers&&w.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(w.extensionShaderTextureLOD||w.envMap||w.transmission)&&w.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Di).join(`
`)})(t),f=(function(w){return[w.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Di).join(`
`)})(t),y=(function(w){let B=[];for(let k in w){let Z=w[k];Z!==!1&&B.push("#define "+k+" "+Z)}return B.join(`
`)})(s),u=i.createProgram(),v,_,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Di).join(`
`),v.length>0&&(v+=`
`),_=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Di).join(`
`),_.length>0&&(_+=`
`)):(v=[sc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Di).join(`
`),_=[p,sc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Nn?"#define TONE_MAPPING":"",t.toneMapping!==Nn?Ge.tonemapping_pars_fragment:"",t.toneMapping!==Nn?Hu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,Bu("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Di).join(`
`)),a=eo(a),a=nc(a,t),a=ic(a,t),o=eo(o),o=nc(o,t),o=ic(o,t),a=rc(a),o=rc(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let S=g+v+a,M=g+_+o,E=ec(i,i.VERTEX_SHADER,S),b=ec(i,i.FRAGMENT_SHADER,M);function T(w){if(r.debug.checkShaderErrors){let B=i.getProgramInfoLog(u).trim(),k=i.getShaderInfoLog(E).trim(),Z=i.getShaderInfoLog(b).trim(),he=!0,z=!0;if(i.getProgramParameter(u,i.LINK_STATUS)===!1)if(he=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,u,E,b);else{let H=tc(i,E,"vertex"),j=tc(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(u,i.VALIDATE_STATUS)+`

Program Info Log: `+B+`
`+H+`
`+j)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):k!==""&&Z!==""||(z=!1);z&&(w.diagnostics={runnable:he,programLog:B,vertexShader:{log:k,prefix:v},fragmentShader:{log:Z,prefix:_}})}i.deleteShader(E),i.deleteShader(b),P=new Fi(i,u),L=(function(B,k){let Z={},he=B.getProgramParameter(k,B.ACTIVE_ATTRIBUTES);for(let z=0;z<he;z++){let H=B.getActiveAttrib(k,z),j=H.name,G=1;H.type===B.FLOAT_MAT2&&(G=2),H.type===B.FLOAT_MAT3&&(G=3),H.type===B.FLOAT_MAT4&&(G=4),Z[j]={type:H.type,location:B.getAttribLocation(k,j),locationSize:G}}return Z})(i,u)}let P,L;i.attachShader(u,E),i.attachShader(u,b),t.index0AttributeName!==void 0?i.bindAttribLocation(u,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(u,0,"position"),i.linkProgram(u),this.getUniforms=function(){return P===void 0&&T(this),P},this.getAttributes=function(){return L===void 0&&T(this),L};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=i.getProgramParameter(u,Nu)),U},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(u),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ou++,this.cacheKey=e,this.usedTimes=1,this.program=u,this.vertexShader=E,this.fragmentShader=b,this}var Xu=0,to=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new no(e),t.set(e,n)),n}},no=class{constructor(e){this.id=Xu++,this.code=e,this.usedTimes=0}};function ju(r,e,t,n,i,s,a){let o=new ws,c=new to,l=[],h=i.isWebGL2,d=i.logarithmicDepthBuffer,m=i.vertexTextures,p=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(u){return u===0?"uv":`uv${u}`}return{getParameters:function(u,v,_,g,S){let M=g.fog,E=S.geometry,b=u.isMeshStandardMaterial?g.environment:null,T=(u.isMeshStandardMaterial?t:e).get(u.envMap||b),P=T&&T.mapping===Xs?T.image.height:null,L=f[u.type];u.precision!==null&&(p=i.getMaxPrecision(u.precision),p!==u.precision&&console.warn("THREE.WebGLProgram.getParameters:",u.precision,"not supported, using",p,"instead."));let U=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,w=U!==void 0?U.length:0,B,k,Z,he,z=0;if(E.morphAttributes.position!==void 0&&(z=1),E.morphAttributes.normal!==void 0&&(z=2),E.morphAttributes.color!==void 0&&(z=3),L){let ct=rn[L];B=ct.vertexShader,k=ct.fragmentShader}else B=u.vertexShader,k=u.fragmentShader,c.update(u),Z=c.getVertexShaderID(u),he=c.getFragmentShaderID(u);let H=r.getRenderTarget(),j=S.isInstancedMesh===!0,G=S.isBatchedMesh===!0,$=!!u.map,pe=!!u.matcap,I=!!T,A=!!u.aoMap,q=!!u.lightMap,se=!!u.bumpMap,F=!!u.normalMap,te=!!u.displacementMap,W=!!u.emissiveMap,X=!!u.metalnessMap,K=!!u.roughnessMap,ne=u.anisotropy>0,ie=u.clearcoat>0,C=u.iridescence>0,ce=u.sheen>0,J=u.transmission>0,Q=ne&&!!u.anisotropyMap,de=ie&&!!u.clearcoatMap,_e=ie&&!!u.clearcoatNormalMap,Ee=ie&&!!u.clearcoatRoughnessMap,Re=C&&!!u.iridescenceMap,Ue=C&&!!u.iridescenceThicknessMap,we=ce&&!!u.sheenColorMap,Ce=ce&&!!u.sheenRoughnessMap,Be=!!u.specularMap,Ze=!!u.specularColorMap,Le=!!u.specularIntensityMap,Xe=J&&!!u.transmissionMap,Fe=J&&!!u.thicknessMap,mi=!!u.gradientMap,kt=!!u.alphaMap,tn=u.alphaTest>0,At=!!u.alphaHash,_t=!!u.extensions,Rn=!!E.attributes.uv1,ae=!!E.attributes.uv2,fi=!!E.attributes.uv3,dn=Nn;return u.toneMapped&&(H!==null&&H.isXRRenderTarget!==!0||(dn=r.toneMapping)),{isWebGL2:h,shaderID:L,shaderType:u.type,shaderName:u.name,vertexShader:B,fragmentShader:k,defines:u.defines,customVertexShaderID:Z,customFragmentShaderID:he,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:p,batching:G,instancing:j,instancingColor:j&&S.instanceColor!==null,supportsVertexTextures:m,outputColorSpace:H===null?r.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:En,map:$,matcap:pe,envMap:I,envMapMode:I&&T.mapping,envMapCubeUVHeight:P,aoMap:A,lightMap:q,bumpMap:se,normalMap:F,displacementMap:m&&te,emissiveMap:W,normalMapObjectSpace:F&&u.normalMapType===1,normalMapTangentSpace:F&&u.normalMapType===0,metalnessMap:X,roughnessMap:K,anisotropy:ne,anisotropyMap:Q,clearcoat:ie,clearcoatMap:de,clearcoatNormalMap:_e,clearcoatRoughnessMap:Ee,iridescence:C,iridescenceMap:Re,iridescenceThicknessMap:Ue,sheen:ce,sheenColorMap:we,sheenRoughnessMap:Ce,specularMap:Be,specularColorMap:Ze,specularIntensityMap:Le,transmission:J,transmissionMap:Xe,thicknessMap:Fe,gradientMap:mi,opaque:u.transparent===!1&&u.blending===1,alphaMap:kt,alphaTest:tn,alphaHash:At,combine:u.combine,mapUv:$&&y(u.map.channel),aoMapUv:A&&y(u.aoMap.channel),lightMapUv:q&&y(u.lightMap.channel),bumpMapUv:se&&y(u.bumpMap.channel),normalMapUv:F&&y(u.normalMap.channel),displacementMapUv:te&&y(u.displacementMap.channel),emissiveMapUv:W&&y(u.emissiveMap.channel),metalnessMapUv:X&&y(u.metalnessMap.channel),roughnessMapUv:K&&y(u.roughnessMap.channel),anisotropyMapUv:Q&&y(u.anisotropyMap.channel),clearcoatMapUv:de&&y(u.clearcoatMap.channel),clearcoatNormalMapUv:_e&&y(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&y(u.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&y(u.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&y(u.iridescenceThicknessMap.channel),sheenColorMapUv:we&&y(u.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&y(u.sheenRoughnessMap.channel),specularMapUv:Be&&y(u.specularMap.channel),specularColorMapUv:Ze&&y(u.specularColorMap.channel),specularIntensityMapUv:Le&&y(u.specularIntensityMap.channel),transmissionMapUv:Xe&&y(u.transmissionMap.channel),thicknessMapUv:Fe&&y(u.thicknessMap.channel),alphaMapUv:kt&&y(u.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(F||ne),vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,vertexUv1s:Rn,vertexUv2s:ae,vertexUv3s:fi,pointsUvs:S.isPoints===!0&&!!E.attributes.uv&&($||kt),fog:!!M,useFog:u.fog===!0,fogExp2:M&&M.isFogExp2,flatShading:u.flatShading===!0,sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:S.isSkinnedMesh===!0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:z,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:u.dithering,shadowMapEnabled:r.shadowMap.enabled&&_.length>0,shadowMapType:r.shadowMap.type,toneMapping:dn,useLegacyLights:r._useLegacyLights,decodeVideoTexture:$&&u.map.isVideoTexture===!0&&Ke.getTransfer(u.map.colorSpace)===tt,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===2,flipSided:u.side===bt,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionDerivatives:_t&&u.extensions.derivatives===!0,extensionFragDepth:_t&&u.extensions.fragDepth===!0,extensionDrawBuffers:_t&&u.extensions.drawBuffers===!0,extensionShaderTextureLOD:_t&&u.extensions.shaderTextureLOD===!0,extensionClipCullDistance:_t&&u.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()}},getProgramCacheKey:function(u){let v=[];if(u.shaderID?v.push(u.shaderID):(v.push(u.customVertexShaderID),v.push(u.customFragmentShaderID)),u.defines!==void 0)for(let _ in u.defines)v.push(_),v.push(u.defines[_]);return u.isRawShaderMaterial===!1&&((function(_,g){_.push(g.precision),_.push(g.outputColorSpace),_.push(g.envMapMode),_.push(g.envMapCubeUVHeight),_.push(g.mapUv),_.push(g.alphaMapUv),_.push(g.lightMapUv),_.push(g.aoMapUv),_.push(g.bumpMapUv),_.push(g.normalMapUv),_.push(g.displacementMapUv),_.push(g.emissiveMapUv),_.push(g.metalnessMapUv),_.push(g.roughnessMapUv),_.push(g.anisotropyMapUv),_.push(g.clearcoatMapUv),_.push(g.clearcoatNormalMapUv),_.push(g.clearcoatRoughnessMapUv),_.push(g.iridescenceMapUv),_.push(g.iridescenceThicknessMapUv),_.push(g.sheenColorMapUv),_.push(g.sheenRoughnessMapUv),_.push(g.specularMapUv),_.push(g.specularColorMapUv),_.push(g.specularIntensityMapUv),_.push(g.transmissionMapUv),_.push(g.thicknessMapUv),_.push(g.combine),_.push(g.fogExp2),_.push(g.sizeAttenuation),_.push(g.morphTargetsCount),_.push(g.morphAttributeCount),_.push(g.numDirLights),_.push(g.numPointLights),_.push(g.numSpotLights),_.push(g.numSpotLightMaps),_.push(g.numHemiLights),_.push(g.numRectAreaLights),_.push(g.numDirLightShadows),_.push(g.numPointLightShadows),_.push(g.numSpotLightShadows),_.push(g.numSpotLightShadowsWithMaps),_.push(g.numLightProbes),_.push(g.shadowMapType),_.push(g.toneMapping),_.push(g.numClippingPlanes),_.push(g.numClipIntersection),_.push(g.depthPacking)})(v,u),(function(_,g){o.disableAll(),g.isWebGL2&&o.enable(0),g.supportsVertexTextures&&o.enable(1),g.instancing&&o.enable(2),g.instancingColor&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),_.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.skinning&&o.enable(4),g.morphTargets&&o.enable(5),g.morphNormals&&o.enable(6),g.morphColors&&o.enable(7),g.premultipliedAlpha&&o.enable(8),g.shadowMapEnabled&&o.enable(9),g.useLegacyLights&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),_.push(o.mask)})(v,u),v.push(r.outputColorSpace)),v.push(u.customProgramCacheKey),v.join()},getUniforms:function(u){let v=f[u.type],_;if(v){let g=rn[v];_=Lh.clone(g.uniforms)}else _=u.uniforms;return _},acquireProgram:function(u,v){let _;for(let g=0,S=l.length;g<S;g++){let M=l[g];if(M.cacheKey===v){_=M,++_.usedTimes;break}}return _===void 0&&(_=new Wu(r,v,u,s),l.push(_)),_},releaseProgram:function(u){if(--u.usedTimes==0){let v=l.indexOf(u);l[v]=l[l.length-1],l.pop(),u.destroy()}},releaseShaderCache:function(u){c.remove(u)},programs:l,dispose:function(){c.dispose()}}}function qu(){let r=new WeakMap;return{get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function Yu(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function ac(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function oc(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,c,l,h,d){let m=r[e];return m===void 0?(m={id:a.id,object:a,geometry:o,material:c,groupOrder:l,renderOrder:a.renderOrder,z:h,group:d},r[e]=m):(m.id=a.id,m.object=a,m.geometry=o,m.material=c,m.groupOrder=l,m.renderOrder=a.renderOrder,m.z=h,m.group=d),e++,m}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,c,l,h,d){let m=s(a,o,c,l,h,d);c.transmission>0?n.push(m):c.transparent===!0?i.push(m):t.push(m)},unshift:function(a,o,c,l,h,d){let m=s(a,o,c,l,h,d);c.transmission>0?n.unshift(m):c.transparent===!0?i.unshift(m):t.unshift(m)},finish:function(){for(let a=e,o=r.length;a<o;a++){let c=r[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Yu),n.length>1&&n.sort(o||ac),i.length>1&&i.sort(o||ac)}}}function Zu(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new oc,r.set(e,[i])):t>=n.length?(i=new oc,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function $u(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Pe};break;case"SpotLight":t={position:new R,direction:new R,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new R,halfWidth:new R,halfHeight:new R}}return r[e.id]=t,t}}}var Ku=0;function Ju(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Qu(r,e){let t=new $u,n=(function(){let c={};return{get:function(l){if(c[l.id]!==void 0)return c[l.id];let h;switch(l.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3}}return c[l.id]=h,h}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);let s=new R,a=new Ve,o=new Ve;return{setup:function(c,l){let h=0,d=0,m=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let p=0,f=0,y=0,u=0,v=0,_=0,g=0,S=0,M=0,E=0,b=0;c.sort(Ju);let T=l===!0?Math.PI:1;for(let L=0,U=c.length;L<U;L++){let w=c[L],B=w.color,k=w.intensity,Z=w.distance,he=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=B.r*k*T,d+=B.g*k*T,m+=B.b*k*T;else if(w.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(w.sh.coefficients[z],k);b++}else if(w.isDirectionalLight){let z=t.get(w);if(z.color.copy(w.color).multiplyScalar(w.intensity*T),w.castShadow){let H=w.shadow,j=n.get(w);j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,i.directionalShadow[p]=j,i.directionalShadowMap[p]=he,i.directionalShadowMatrix[p]=w.shadow.matrix,_++}i.directional[p]=z,p++}else if(w.isSpotLight){let z=t.get(w);z.position.setFromMatrixPosition(w.matrixWorld),z.color.copy(B).multiplyScalar(k*T),z.distance=Z,z.coneCos=Math.cos(w.angle),z.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),z.decay=w.decay,i.spot[y]=z;let H=w.shadow;if(w.map&&(i.spotLightMap[M]=w.map,M++,H.updateMatrices(w),w.castShadow&&E++),i.spotLightMatrix[y]=H.matrix,w.castShadow){let j=n.get(w);j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,i.spotShadow[y]=j,i.spotShadowMap[y]=he,S++}y++}else if(w.isRectAreaLight){let z=t.get(w);z.color.copy(B).multiplyScalar(k),z.halfWidth.set(.5*w.width,0,0),z.halfHeight.set(0,.5*w.height,0),i.rectArea[u]=z,u++}else if(w.isPointLight){let z=t.get(w);if(z.color.copy(w.color).multiplyScalar(w.intensity*T),z.distance=w.distance,z.decay=w.decay,w.castShadow){let H=w.shadow,j=n.get(w);j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,j.shadowCameraNear=H.camera.near,j.shadowCameraFar=H.camera.far,i.pointShadow[f]=j,i.pointShadowMap[f]=he,i.pointShadowMatrix[f]=w.shadow.matrix,g++}i.point[f]=z,f++}else if(w.isHemisphereLight){let z=t.get(w);z.skyColor.copy(w.color).multiplyScalar(k*T),z.groundColor.copy(w.groundColor).multiplyScalar(k*T),i.hemi[v]=z,v++}}u>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=m;let P=i.hash;P.directionalLength===p&&P.pointLength===f&&P.spotLength===y&&P.rectAreaLength===u&&P.hemiLength===v&&P.numDirectionalShadows===_&&P.numPointShadows===g&&P.numSpotShadows===S&&P.numSpotMaps===M&&P.numLightProbes===b||(i.directional.length=p,i.spot.length=y,i.rectArea.length=u,i.point.length=f,i.hemi.length=v,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=S+M-E,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=b,P.directionalLength=p,P.pointLength=f,P.spotLength=y,P.rectAreaLength=u,P.hemiLength=v,P.numDirectionalShadows=_,P.numPointShadows=g,P.numSpotShadows=S,P.numSpotMaps=M,P.numLightProbes=b,i.version=Ku++)},setupView:function(c,l){let h=0,d=0,m=0,p=0,f=0,y=l.matrixWorldInverse;for(let u=0,v=c.length;u<v;u++){let _=c[u];if(_.isDirectionalLight){let g=i.directional[h];g.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(y),h++}else if(_.isSpotLight){let g=i.spot[m];g.position.setFromMatrixPosition(_.matrixWorld),g.position.applyMatrix4(y),g.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(y),m++}else if(_.isRectAreaLight){let g=i.rectArea[p];g.position.setFromMatrixPosition(_.matrixWorld),g.position.applyMatrix4(y),o.identity(),a.copy(_.matrixWorld),a.premultiply(y),o.extractRotation(a),g.halfWidth.set(.5*_.width,0,0),g.halfHeight.set(0,.5*_.height,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let g=i.point[d];g.position.setFromMatrixPosition(_.matrixWorld),g.position.applyMatrix4(y),d++}else if(_.isHemisphereLight){let g=i.hemi[f];g.direction.setFromMatrixPosition(_.matrixWorld),g.direction.transformDirection(y),f++}}},state:i}}function lc(r,e){let t=new Qu(r,e),n=[],i=[];return{init:function(){n.length=0,i.length=0},state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:function(s){t.setup(n,s)},setupLightsView:function(s){t.setupView(n,s)},pushLight:function(s){n.push(s)},pushShadow:function(s){i.push(s)}}}function ed(r,e){let t=new WeakMap;return{get:function(n,i=0){let s=t.get(n),a;return s===void 0?(a=new lc(r,e),t.set(n,[a])):i>=s.length?(a=new lc(r,e),s.push(a)):a=s[i],a},dispose:function(){t=new WeakMap}}}var io=class extends Sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ro=class extends Sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function td(r,e,t){let n=new ji,i=new ue,s=new ue,a=new lt,o=new io({depthPacking:3201}),c=new ro,l={},h=t.maxTextureSize,d={[Bn]:bt,[bt]:Bn,2:2},m=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=m.clone();p.defines.HORIZONTAL_PASS=1;let f=new Je;f.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new le(f,m),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_c;let v=this.type;function _(E,b){let T=e.update(y);m.defines.VSM_SAMPLES!==E.blurSamples&&(m.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,m.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new bn(i.x,i.y)),m.uniforms.shadow_pass.value=E.map.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(b,null,T,m,y,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(b,null,T,p,y,null)}function g(E,b,T,P){let L=null,U=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)L=U;else if(L=T.isPointLight===!0?c:o,r.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let w=L.uuid,B=b.uuid,k=l[w];k===void 0&&(k={},l[w]=k);let Z=k[B];Z===void 0&&(Z=L.clone(),k[B]=Z,b.addEventListener("dispose",M)),L=Z}return L.visible=b.visible,L.wireframe=b.wireframe,L.side=P===_n?b.shadowSide!==null?b.shadowSide:b.side:b.shadowSide!==null?b.shadowSide:d[b.side],L.alphaMap=b.alphaMap,L.alphaTest=b.alphaTest,L.map=b.map,L.clipShadows=b.clipShadows,L.clippingPlanes=b.clippingPlanes,L.clipIntersection=b.clipIntersection,L.displacementMap=b.displacementMap,L.displacementScale=b.displacementScale,L.displacementBias=b.displacementBias,L.wireframeLinewidth=b.wireframeLinewidth,L.linewidth=b.linewidth,T.isPointLight===!0&&L.isMeshDistanceMaterial===!0&&(r.properties.get(L).light=T),L}function S(E,b,T,P,L){if(E.visible===!1)return;if(E.layers.test(b.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&L===_n)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let w=e.update(E),B=E.material;if(Array.isArray(B)){let k=w.groups;for(let Z=0,he=k.length;Z<he;Z++){let z=k[Z],H=B[z.materialIndex];if(H&&H.visible){let j=g(E,H,P,L);E.onBeforeShadow(r,E,b,T,w,j,z),r.renderBufferDirect(T,null,w,j,E,z),E.onAfterShadow(r,E,b,T,w,j,z)}}}else if(B.visible){let k=g(E,B,P,L);E.onBeforeShadow(r,E,b,T,w,k,null),r.renderBufferDirect(T,null,w,k,E,null),E.onAfterShadow(r,E,b,T,w,k,null)}}let U=E.children;for(let w=0,B=U.length;w<B;w++)S(U[w],b,T,P,L)}function M(E){E.target.removeEventListener("dispose",M);for(let b in l){let T=l[b],P=E.target.uuid;P in T&&(T[P].dispose(),delete T[P])}}this.render=function(E,b,T){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||E.length===0)return;let P=r.getRenderTarget(),L=r.getActiveCubeFace(),U=r.getActiveMipmapLevel(),w=r.state;w.setBlending(0),w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);let B=v!==_n&&this.type===_n,k=v===_n&&this.type!==_n;for(let Z=0,he=E.length;Z<he;Z++){let z=E[Z],H=z.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let j=H.getFrameExtents();if(i.multiply(j),s.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/j.x),i.x=s.x*j.x,H.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/j.y),i.y=s.y*j.y,H.mapSize.y=s.y)),H.map===null||B===!0||k===!0){let $=this.type!==_n?{minFilter:Rt,magFilter:Rt}:{};H.map!==null&&H.map.dispose(),H.map=new bn(i.x,i.y,$),H.map.texture.name=z.name+".shadowMap",H.camera.updateProjectionMatrix()}r.setRenderTarget(H.map),r.clear();let G=H.getViewportCount();for(let $=0;$<G;$++){let pe=H.getViewport($);a.set(s.x*pe.x,s.y*pe.y,s.x*pe.z,s.y*pe.w),w.viewport(a),H.updateMatrices(z,$),n=H.getFrustum(),S(b,T,H.camera,z,this.type)}H.isPointLightShadow!==!0&&this.type===_n&&_(H,T),H.needsUpdate=!1}v=this.type,u.needsUpdate=!1,r.setRenderTarget(P,L,U)}}function nd(r,e,t){let n=t.isWebGL2,i=new function(){let C=!1,ce=new lt,J=null,Q=new lt(0,0,0,0);return{setMask:function(de){J===de||C||(r.colorMask(de,de,de,de),J=de)},setLocked:function(de){C=de},setClear:function(de,_e,Ee,Re,Ue){Ue===!0&&(de*=Re,_e*=Re,Ee*=Re),ce.set(de,_e,Ee,Re),Q.equals(ce)===!1&&(r.clearColor(de,_e,Ee,Re),Q.copy(ce))},reset:function(){C=!1,J=null,Q.set(-1,0,0,0)}}},s=new function(){let C=!1,ce=null,J=null,Q=null;return{setTest:function(de){de?se(r.DEPTH_TEST):F(r.DEPTH_TEST)},setMask:function(de){ce===de||C||(r.depthMask(de),ce=de)},setFunc:function(de){if(J!==de){switch(de){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}J=de}},setLocked:function(de){C=de},setClear:function(de){Q!==de&&(r.clearDepth(de),Q=de)},reset:function(){C=!1,ce=null,J=null,Q=null}}},a=new function(){let C=!1,ce=null,J=null,Q=null,de=null,_e=null,Ee=null,Re=null,Ue=null;return{setTest:function(we){C||(we?se(r.STENCIL_TEST):F(r.STENCIL_TEST))},setMask:function(we){ce===we||C||(r.stencilMask(we),ce=we)},setFunc:function(we,Ce,Be){J===we&&Q===Ce&&de===Be||(r.stencilFunc(we,Ce,Be),J=we,Q=Ce,de=Be)},setOp:function(we,Ce,Be){_e===we&&Ee===Ce&&Re===Be||(r.stencilOp(we,Ce,Be),_e=we,Ee=Ce,Re=Be)},setLocked:function(we){C=we},setClear:function(we){Ue!==we&&(r.clearStencil(we),Ue=we)},reset:function(){C=!1,ce=null,J=null,Q=null,de=null,_e=null,Ee=null,Re=null,Ue=null}}},o=new WeakMap,c=new WeakMap,l={},h={},d=new WeakMap,m=[],p=null,f=!1,y=null,u=null,v=null,_=null,g=null,S=null,M=null,E=new Pe(0,0,0),b=0,T=!1,P=null,L=null,U=null,w=null,B=null,k=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,he=0,z=r.getParameter(r.VERSION);z.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(z)[1]),Z=he>=1):z.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),Z=he>=2);let H=null,j={},G=r.getParameter(r.SCISSOR_BOX),$=r.getParameter(r.VIEWPORT),pe=new lt().fromArray(G),I=new lt().fromArray($);function A(C,ce,J,Q){let de=new Uint8Array(4),_e=r.createTexture();r.bindTexture(C,_e),r.texParameteri(C,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(C,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ee=0;Ee<J;Ee++)!n||C!==r.TEXTURE_3D&&C!==r.TEXTURE_2D_ARRAY?r.texImage2D(ce+Ee,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,de):r.texImage3D(ce,0,r.RGBA,1,1,Q,0,r.RGBA,r.UNSIGNED_BYTE,de);return _e}let q={};function se(C){l[C]!==!0&&(r.enable(C),l[C]=!0)}function F(C){l[C]!==!1&&(r.disable(C),l[C]=!1)}q[r.TEXTURE_2D]=A(r.TEXTURE_2D,r.TEXTURE_2D,1),q[r.TEXTURE_CUBE_MAP]=A(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(q[r.TEXTURE_2D_ARRAY]=A(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),q[r.TEXTURE_3D]=A(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),i.setClear(0,0,0,1),s.setClear(1),a.setClear(0),se(r.DEPTH_TEST),s.setFunc(3),K(!1),ne(1),se(r.CULL_FACE),X(0);let te={[Kn]:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};if(n)te[103]=r.MIN,te[104]=r.MAX;else{let C=e.get("EXT_blend_minmax");C!==null&&(te[103]=C.MIN_EXT,te[104]=C.MAX_EXT)}let W={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,[Fa]:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,[za]:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function X(C,ce,J,Q,de,_e,Ee,Re,Ue,we){if(C!==0){if(f===!1&&(se(r.BLEND),f=!0),C===5)de=de||ce,_e=_e||J,Ee=Ee||Q,ce===u&&de===g||(r.blendEquationSeparate(te[ce],te[de]),u=ce,g=de),J===v&&Q===_&&_e===S&&Ee===M||(r.blendFuncSeparate(W[J],W[Q],W[_e],W[Ee]),v=J,_=Q,S=_e,M=Ee),Re.equals(E)!==!1&&Ue===b||(r.blendColor(Re.r,Re.g,Re.b,Ue),E.copy(Re),b=Ue),y=C,T=!1;else if(C!==y||we!==T){if(u===Kn&&g===Kn||(r.blendEquation(r.FUNC_ADD),u=Kn,g=Kn),we)switch(C){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",C)}else switch(C){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",C)}v=null,_=null,S=null,M=null,E.set(0,0,0),b=0,y=C,T=we}}else f===!0&&(F(r.BLEND),f=!1)}function K(C){P!==C&&(C?r.frontFace(r.CW):r.frontFace(r.CCW),P=C)}function ne(C){C!==0?(se(r.CULL_FACE),C!==L&&(C===1?r.cullFace(r.BACK):C===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):F(r.CULL_FACE),L=C}function ie(C,ce,J){C?(se(r.POLYGON_OFFSET_FILL),w===ce&&B===J||(r.polygonOffset(ce,J),w=ce,B=J)):F(r.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:s,stencil:a},enable:se,disable:F,bindFramebuffer:function(C,ce){return h[C]!==ce&&(r.bindFramebuffer(C,ce),h[C]=ce,n&&(C===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=ce),C===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=ce)),!0)},drawBuffers:function(C,ce){let J=m,Q=!1;if(C)if(J=d.get(ce),J===void 0&&(J=[],d.set(ce,J)),C.isWebGLMultipleRenderTargets){let de=C.texture;if(J.length!==de.length||J[0]!==r.COLOR_ATTACHMENT0){for(let _e=0,Ee=de.length;_e<Ee;_e++)J[_e]=r.COLOR_ATTACHMENT0+_e;J.length=de.length,Q=!0}}else J[0]!==r.COLOR_ATTACHMENT0&&(J[0]=r.COLOR_ATTACHMENT0,Q=!0);else J[0]!==r.BACK&&(J[0]=r.BACK,Q=!0);Q&&(t.isWebGL2?r.drawBuffers(J):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(J))},useProgram:function(C){return p!==C&&(r.useProgram(C),p=C,!0)},setBlending:X,setMaterial:function(C,ce){C.side===2?F(r.CULL_FACE):se(r.CULL_FACE);let J=C.side===bt;ce&&(J=!J),K(J),C.blending===1&&C.transparent===!1?X(0):X(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),s.setFunc(C.depthFunc),s.setTest(C.depthTest),s.setMask(C.depthWrite),i.setMask(C.colorWrite);let Q=C.stencilWrite;a.setTest(Q),Q&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ie(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?se(r.SAMPLE_ALPHA_TO_COVERAGE):F(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:K,setCullFace:ne,setLineWidth:function(C){C!==U&&(Z&&r.lineWidth(C),U=C)},setPolygonOffset:ie,setScissorTest:function(C){C?se(r.SCISSOR_TEST):F(r.SCISSOR_TEST)},activeTexture:function(C){C===void 0&&(C=r.TEXTURE0+k-1),H!==C&&(r.activeTexture(C),H=C)},bindTexture:function(C,ce,J){J===void 0&&(J=H===null?r.TEXTURE0+k-1:H);let Q=j[J];Q===void 0&&(Q={type:void 0,texture:void 0},j[J]=Q),Q.type===C&&Q.texture===ce||(H!==J&&(r.activeTexture(J),H=J),r.bindTexture(C,ce||q[C]),Q.type=C,Q.texture=ce)},unbindTexture:function(){let C=j[H];C!==void 0&&C.type!==void 0&&(r.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},updateUBOMapping:function(C,ce){let J=c.get(ce);J===void 0&&(J=new WeakMap,c.set(ce,J));let Q=J.get(C);Q===void 0&&(Q=r.getUniformBlockIndex(ce,C.name),J.set(C,Q))},uniformBlockBinding:function(C,ce){let J=c.get(ce).get(C);o.get(ce)!==J&&(r.uniformBlockBinding(ce,J,C.__bindingPointIndex),o.set(ce,J))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},scissor:function(C){pe.equals(C)===!1&&(r.scissor(C.x,C.y,C.z,C.w),pe.copy(C))},viewport:function(C){I.equals(C)===!1&&(r.viewport(C.x,C.y,C.z,C.w),I.copy(C))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),n===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),l={},H=null,j={},h={},d=new WeakMap,m=[],p=null,f=!1,y=null,u=null,v=null,_=null,g=null,S=null,M=null,E=new Pe(0,0,0),b=0,T=!1,P=null,L=null,U=null,w=null,B=null,pe.set(0,0,r.canvas.width,r.canvas.height),I.set(0,0,r.canvas.width,r.canvas.height),i.reset(),s.reset(),a.reset()}}}function id(r,e,t,n,i,s,a){let o=i.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,m=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(I,A){return p?new OffscreenCanvas(I,A):Ms("canvas")}function y(I,A,q,se){let F=1;if((I.width>se||I.height>se)&&(F=se/Math.max(I.width,I.height)),F<1||A===!0){if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap){let te=A?xs:Math.floor,W=te(F*I.width),X=te(F*I.height);d===void 0&&(d=f(W,X));let K=q?f(W,X):d;return K.width=W,K.height=X,K.getContext("2d").drawImage(I,0,0,W,X),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+W+"x"+X+")."),K}return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),I}return I}function u(I){return ja(I.width)&&ja(I.height)}function v(I,A){return I.generateMipmaps&&A&&I.minFilter!==Rt&&I.minFilter!==$t}function _(I){r.generateMipmap(I)}function g(I,A,q,se,F=!1){if(o===!1)return A;if(I!==null){if(r[I]!==void 0)return r[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let te=A;if(A===r.RED&&(q===r.FLOAT&&(te=r.R32F),q===r.HALF_FLOAT&&(te=r.R16F),q===r.UNSIGNED_BYTE&&(te=r.R8)),A===r.RED_INTEGER&&(q===r.UNSIGNED_BYTE&&(te=r.R8UI),q===r.UNSIGNED_SHORT&&(te=r.R16UI),q===r.UNSIGNED_INT&&(te=r.R32UI),q===r.BYTE&&(te=r.R8I),q===r.SHORT&&(te=r.R16I),q===r.INT&&(te=r.R32I)),A===r.RG&&(q===r.FLOAT&&(te=r.RG32F),q===r.HALF_FLOAT&&(te=r.RG16F),q===r.UNSIGNED_BYTE&&(te=r.RG8)),A===r.RGBA){let W=F?gs:Ke.getTransfer(se);q===r.FLOAT&&(te=r.RGBA32F),q===r.HALF_FLOAT&&(te=r.RGBA16F),q===r.UNSIGNED_BYTE&&(te=W===tt?r.SRGB8_ALPHA8:r.RGBA8),q===r.UNSIGNED_SHORT_4_4_4_4&&(te=r.RGBA4),q===r.UNSIGNED_SHORT_5_5_5_1&&(te=r.RGB5_A1)}return te!==r.R16F&&te!==r.R32F&&te!==r.RG16F&&te!==r.RG32F&&te!==r.RGBA16F&&te!==r.RGBA32F||e.get("EXT_color_buffer_float"),te}function S(I,A,q){return v(I,q)===!0||I.isFramebufferTexture&&I.minFilter!==Rt&&I.minFilter!==$t?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function M(I){return I===Rt||I===Yo||I===ra?r.NEAREST:r.LINEAR}function E(I){let A=I.target;A.removeEventListener("dispose",E),(function(q){let se=n.get(q);if(se.__webglInit===void 0)return;let F=q.source,te=m.get(F);if(te){let W=te[se.__cacheKey];W.usedTimes--,W.usedTimes===0&&T(q),Object.keys(te).length===0&&m.delete(F)}n.remove(q)})(A),A.isVideoTexture&&h.delete(A)}function b(I){let A=I.target;A.removeEventListener("dispose",b),(function(q){let se=q.texture,F=n.get(q),te=n.get(se);if(te.__webglTexture!==void 0&&(r.deleteTexture(te.__webglTexture),a.memory.textures--),q.depthTexture&&q.depthTexture.dispose(),q.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(F.__webglFramebuffer[W]))for(let X=0;X<F.__webglFramebuffer[W].length;X++)r.deleteFramebuffer(F.__webglFramebuffer[W][X]);else r.deleteFramebuffer(F.__webglFramebuffer[W]);F.__webglDepthbuffer&&r.deleteRenderbuffer(F.__webglDepthbuffer[W])}else{if(Array.isArray(F.__webglFramebuffer))for(let W=0;W<F.__webglFramebuffer.length;W++)r.deleteFramebuffer(F.__webglFramebuffer[W]);else r.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&r.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&r.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let W=0;W<F.__webglColorRenderbuffer.length;W++)F.__webglColorRenderbuffer[W]&&r.deleteRenderbuffer(F.__webglColorRenderbuffer[W]);F.__webglDepthRenderbuffer&&r.deleteRenderbuffer(F.__webglDepthRenderbuffer)}if(q.isWebGLMultipleRenderTargets)for(let W=0,X=se.length;W<X;W++){let K=n.get(se[W]);K.__webglTexture&&(r.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(se[W])}n.remove(se),n.remove(q)})(A)}function T(I){let A=n.get(I);r.deleteTexture(A.__webglTexture);let q=I.source;delete m.get(q)[A.__cacheKey],a.memory.textures--}let P=0;function L(I,A){let q=n.get(I);if(I.isVideoTexture&&(function(se){let F=a.render.frame;h.get(se)!==F&&(h.set(se,F),se.update())})(I),I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){let se=I.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(se.complete!==!1)return void he(q,I,A);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,q.__webglTexture,r.TEXTURE0+A)}let U={[Mn]:r.REPEAT,[Kt]:r.CLAMP_TO_EDGE,[ka]:r.MIRRORED_REPEAT},w={[Rt]:r.NEAREST,[Yo]:r.NEAREST_MIPMAP_NEAREST,[ra]:r.NEAREST_MIPMAP_LINEAR,[$t]:r.LINEAR,[fh]:r.LINEAR_MIPMAP_NEAREST,[ps]:r.LINEAR_MIPMAP_LINEAR},B={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function k(I,A,q){if(q?(r.texParameteri(I,r.TEXTURE_WRAP_S,U[A.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,U[A.wrapT]),I!==r.TEXTURE_3D&&I!==r.TEXTURE_2D_ARRAY||r.texParameteri(I,r.TEXTURE_WRAP_R,U[A.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,w[A.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,w[A.minFilter])):(r.texParameteri(I,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(I,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),I!==r.TEXTURE_3D&&I!==r.TEXTURE_2D_ARRAY||r.texParameteri(I,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),A.wrapS===Kt&&A.wrapT===Kt||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(I,r.TEXTURE_MAG_FILTER,M(A.magFilter)),r.texParameteri(I,r.TEXTURE_MIN_FILTER,M(A.minFilter)),A.minFilter!==Rt&&A.minFilter!==$t&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,B[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let se=e.get("EXT_texture_filter_anisotropic");if(A.magFilter===Rt||A.minFilter!==ra&&A.minFilter!==ps||A.type===Un&&e.has("OES_texture_float_linear")===!1||o===!1&&A.type===_r&&e.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||n.get(A).__currentAnisotropy)&&(r.texParameterf(I,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy)}}function Z(I,A){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",E));let se=A.source,F=m.get(se);F===void 0&&(F={},m.set(se,F));let te=(function(W){let X=[];return X.push(W.wrapS),X.push(W.wrapT),X.push(W.wrapR||0),X.push(W.magFilter),X.push(W.minFilter),X.push(W.anisotropy),X.push(W.internalFormat),X.push(W.format),X.push(W.type),X.push(W.generateMipmaps),X.push(W.premultiplyAlpha),X.push(W.flipY),X.push(W.unpackAlignment),X.push(W.colorSpace),X.join()})(A);if(te!==I.__cacheKey){F[te]===void 0&&(F[te]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,q=!0),F[te].usedTimes++;let W=F[I.__cacheKey];W!==void 0&&(F[I.__cacheKey].usedTimes--,W.usedTimes===0&&T(A)),I.__cacheKey=te,I.__webglTexture=F[te].texture}return q}function he(I,A,q){let se=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(se=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(se=r.TEXTURE_3D);let F=Z(I,A),te=A.source;t.bindTexture(se,I.__webglTexture,r.TEXTURE0+q);let W=n.get(te);if(te.version!==W.__version||F===!0){t.activeTexture(r.TEXTURE0+q);let X=Ke.getPrimaries(Ke.workingColorSpace),K=A.colorSpace===an?null:Ke.getPrimaries(A.colorSpace),ne=A.colorSpace===an||X===K?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let ie=(function(Ce){return!o&&(Ce.wrapS!==Kt||Ce.wrapT!==Kt||Ce.minFilter!==Rt&&Ce.minFilter!==$t)})(A)&&u(A.image)===!1,C=y(A.image,ie,!1,i.maxTextureSize);C=pe(A,C);let ce=u(C)||o,J=s.convert(A.format,A.colorSpace),Q,de=s.convert(A.type),_e=g(A.internalFormat,J,de,A.colorSpace,A.isVideoTexture);k(se,A,ce);let Ee=A.mipmaps,Re=o&&A.isVideoTexture!==!0&&_e!==Rc,Ue=W.__version===void 0||F===!0,we=S(A,C,ce);if(A.isDepthTexture)_e=r.DEPTH_COMPONENT,o?_e=A.type===Un?r.DEPTH_COMPONENT32F:A.type===Dn?r.DEPTH_COMPONENT24:A.type===ni?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT16:A.type===Un&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===ii&&_e===r.DEPTH_COMPONENT&&A.type!==Do&&A.type!==Dn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=Dn,de=s.convert(A.type)),A.format===Vi&&_e===r.DEPTH_COMPONENT&&(_e=r.DEPTH_STENCIL,A.type!==ni&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=ni,de=s.convert(A.type))),Ue&&(Re?t.texStorage2D(r.TEXTURE_2D,1,_e,C.width,C.height):t.texImage2D(r.TEXTURE_2D,0,_e,C.width,C.height,0,J,de,null));else if(A.isDataTexture)if(Ee.length>0&&ce){Re&&Ue&&t.texStorage2D(r.TEXTURE_2D,we,_e,Ee[0].width,Ee[0].height);for(let Ce=0,Be=Ee.length;Ce<Be;Ce++)Q=Ee[Ce],Re?t.texSubImage2D(r.TEXTURE_2D,Ce,0,0,Q.width,Q.height,J,de,Q.data):t.texImage2D(r.TEXTURE_2D,Ce,_e,Q.width,Q.height,0,J,de,Q.data);A.generateMipmaps=!1}else Re?(Ue&&t.texStorage2D(r.TEXTURE_2D,we,_e,C.width,C.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,C.width,C.height,J,de,C.data)):t.texImage2D(r.TEXTURE_2D,0,_e,C.width,C.height,0,J,de,C.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Re&&Ue&&t.texStorage3D(r.TEXTURE_2D_ARRAY,we,_e,Ee[0].width,Ee[0].height,C.depth);for(let Ce=0,Be=Ee.length;Ce<Be;Ce++)Q=Ee[Ce],A.format!==sn?J!==null?Re?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Ce,0,0,0,Q.width,Q.height,C.depth,J,Q.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Ce,_e,Q.width,Q.height,C.depth,0,Q.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?t.texSubImage3D(r.TEXTURE_2D_ARRAY,Ce,0,0,0,Q.width,Q.height,C.depth,J,de,Q.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Ce,_e,Q.width,Q.height,C.depth,0,J,de,Q.data)}else{Re&&Ue&&t.texStorage2D(r.TEXTURE_2D,we,_e,Ee[0].width,Ee[0].height);for(let Ce=0,Be=Ee.length;Ce<Be;Ce++)Q=Ee[Ce],A.format!==sn?J!==null?Re?t.compressedTexSubImage2D(r.TEXTURE_2D,Ce,0,0,Q.width,Q.height,J,Q.data):t.compressedTexImage2D(r.TEXTURE_2D,Ce,_e,Q.width,Q.height,0,Q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?t.texSubImage2D(r.TEXTURE_2D,Ce,0,0,Q.width,Q.height,J,de,Q.data):t.texImage2D(r.TEXTURE_2D,Ce,_e,Q.width,Q.height,0,J,de,Q.data)}else if(A.isDataArrayTexture)Re?(Ue&&t.texStorage3D(r.TEXTURE_2D_ARRAY,we,_e,C.width,C.height,C.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,C.width,C.height,C.depth,J,de,C.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,_e,C.width,C.height,C.depth,0,J,de,C.data);else if(A.isData3DTexture)Re?(Ue&&t.texStorage3D(r.TEXTURE_3D,we,_e,C.width,C.height,C.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,C.width,C.height,C.depth,J,de,C.data)):t.texImage3D(r.TEXTURE_3D,0,_e,C.width,C.height,C.depth,0,J,de,C.data);else if(A.isFramebufferTexture){if(Ue)if(Re)t.texStorage2D(r.TEXTURE_2D,we,_e,C.width,C.height);else{let Ce=C.width,Be=C.height;for(let Ze=0;Ze<we;Ze++)t.texImage2D(r.TEXTURE_2D,Ze,_e,Ce,Be,0,J,de,null),Ce>>=1,Be>>=1}}else if(Ee.length>0&&ce){Re&&Ue&&t.texStorage2D(r.TEXTURE_2D,we,_e,Ee[0].width,Ee[0].height);for(let Ce=0,Be=Ee.length;Ce<Be;Ce++)Q=Ee[Ce],Re?t.texSubImage2D(r.TEXTURE_2D,Ce,0,0,J,de,Q):t.texImage2D(r.TEXTURE_2D,Ce,_e,J,de,Q);A.generateMipmaps=!1}else Re?(Ue&&t.texStorage2D(r.TEXTURE_2D,we,_e,C.width,C.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,J,de,C)):t.texImage2D(r.TEXTURE_2D,0,_e,J,de,C);v(A,ce)&&_(se),W.__version=te.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function z(I,A,q,se,F,te){let W=s.convert(q.format,q.colorSpace),X=s.convert(q.type),K=g(q.internalFormat,W,X,q.colorSpace);if(!n.get(A).__hasExternalTextures){let ne=Math.max(1,A.width>>te),ie=Math.max(1,A.height>>te);F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?t.texImage3D(F,te,K,ne,ie,A.depth,0,W,X,null):t.texImage2D(F,te,K,ne,ie,0,W,X,null)}t.bindFramebuffer(r.FRAMEBUFFER,I),$(A)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,se,F,n.get(q).__webglTexture,0,G(A)):(F===r.TEXTURE_2D||F>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&F<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,se,F,n.get(q).__webglTexture,te),t.bindFramebuffer(r.FRAMEBUFFER,null)}function H(I,A,q){if(r.bindRenderbuffer(r.RENDERBUFFER,I),A.depthBuffer&&!A.stencilBuffer){let se=o===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(q||$(A)){let F=A.depthTexture;F&&F.isDepthTexture&&(F.type===Un?se=r.DEPTH_COMPONENT32F:F.type===Dn&&(se=r.DEPTH_COMPONENT24));let te=G(A);$(A)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,te,se,A.width,A.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,te,se,A.width,A.height)}else r.renderbufferStorage(r.RENDERBUFFER,se,A.width,A.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,I)}else if(A.depthBuffer&&A.stencilBuffer){let se=G(A);q&&$(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,se,r.DEPTH24_STENCIL8,A.width,A.height):$(A)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,se,r.DEPTH24_STENCIL8,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,I)}else{let se=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let F=0;F<se.length;F++){let te=se[F],W=s.convert(te.format,te.colorSpace),X=s.convert(te.type),K=g(te.internalFormat,W,X,te.colorSpace),ne=G(A);q&&$(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ne,K,A.width,A.height):$(A)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ne,K,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,K,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function j(I){let A=n.get(I),q=I.isWebGLCubeRenderTarget===!0;if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");(function(se,F){if(F&&F.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,se),!F.depthTexture||!F.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(F.depthTexture).__webglTexture&&F.depthTexture.image.width===F.width&&F.depthTexture.image.height===F.height||(F.depthTexture.image.width=F.width,F.depthTexture.image.height=F.height,F.depthTexture.needsUpdate=!0),L(F.depthTexture,0);let te=n.get(F.depthTexture).__webglTexture,W=G(F);if(F.depthTexture.format===ii)$(F)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,te,0,W):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,te,0);else{if(F.depthTexture.format!==Vi)throw new Error("Unknown depthTexture format");$(F)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,te,0,W):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,te,0)}})(A.__webglFramebuffer,I)}else if(q){A.__webglDepthbuffer=[];for(let se=0;se<6;se++)t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[se]),A.__webglDepthbuffer[se]=r.createRenderbuffer(),H(A.__webglDepthbuffer[se],I,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=r.createRenderbuffer(),H(A.__webglDepthbuffer,I,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function G(I){return Math.min(i.maxSamples,I.samples)}function $(I){let A=n.get(I);return o&&I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function pe(I,A){let q=I.colorSpace,se=I.format,F=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||I.format===Wa||q!==En&&q!==an&&(Ke.getTransfer(q)===tt?o===!1?e.has("EXT_sRGB")===!0&&se===sn?(I.format=Wa,I.minFilter=$t,I.generateMipmaps=!1):A=Es.sRGBToLinear(A):se===sn&&F===ti||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),A}this.allocateTextureUnit=function(){let I=P;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),P+=1,I},this.resetTextureUnits=function(){P=0},this.setTexture2D=L,this.setTexture2DArray=function(I,A){let q=n.get(I);I.version>0&&q.__version!==I.version?he(q,I,A):t.bindTexture(r.TEXTURE_2D_ARRAY,q.__webglTexture,r.TEXTURE0+A)},this.setTexture3D=function(I,A){let q=n.get(I);I.version>0&&q.__version!==I.version?he(q,I,A):t.bindTexture(r.TEXTURE_3D,q.__webglTexture,r.TEXTURE0+A)},this.setTextureCube=function(I,A){let q=n.get(I);I.version>0&&q.__version!==I.version?(function(se,F,te){if(F.image.length!==6)return;let W=Z(se,F),X=F.source;t.bindTexture(r.TEXTURE_CUBE_MAP,se.__webglTexture,r.TEXTURE0+te);let K=n.get(X);if(X.version!==K.__version||W===!0){t.activeTexture(r.TEXTURE0+te);let ne=Ke.getPrimaries(Ke.workingColorSpace),ie=F.colorSpace===an?null:Ke.getPrimaries(F.colorSpace),C=F.colorSpace===an||ne===ie?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,F.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,F.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,C);let ce=F.isCompressedTexture||F.image[0].isCompressedTexture,J=F.image[0]&&F.image[0].isDataTexture,Q=[];for(let Le=0;Le<6;Le++)Q[Le]=ce||J?J?F.image[Le].image:F.image[Le]:y(F.image[Le],!1,!0,i.maxCubemapSize),Q[Le]=pe(F,Q[Le]);let de=Q[0],_e=u(de)||o,Ee=s.convert(F.format,F.colorSpace),Re=s.convert(F.type),Ue=g(F.internalFormat,Ee,Re,F.colorSpace),we=o&&F.isVideoTexture!==!0,Ce=K.__version===void 0||W===!0,Be,Ze=S(F,de,_e);if(k(r.TEXTURE_CUBE_MAP,F,_e),ce){we&&Ce&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ze,Ue,de.width,de.height);for(let Le=0;Le<6;Le++){Be=Q[Le].mipmaps;for(let Xe=0;Xe<Be.length;Xe++){let Fe=Be[Xe];F.format!==sn?Ee!==null?we?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Xe,0,0,Fe.width,Fe.height,Ee,Fe.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Xe,Ue,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Xe,0,0,Fe.width,Fe.height,Ee,Re,Fe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Xe,Ue,Fe.width,Fe.height,0,Ee,Re,Fe.data)}}}else{Be=F.mipmaps,we&&Ce&&(Be.length>0&&Ze++,t.texStorage2D(r.TEXTURE_CUBE_MAP,Ze,Ue,Q[0].width,Q[0].height));for(let Le=0;Le<6;Le++)if(J){we?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,Q[Le].width,Q[Le].height,Ee,Re,Q[Le].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ue,Q[Le].width,Q[Le].height,0,Ee,Re,Q[Le].data);for(let Xe=0;Xe<Be.length;Xe++){let Fe=Be[Xe].image[Le].image;we?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Xe+1,0,0,Fe.width,Fe.height,Ee,Re,Fe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Xe+1,Ue,Fe.width,Fe.height,0,Ee,Re,Fe.data)}}else{we?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,Ee,Re,Q[Le]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ue,Ee,Re,Q[Le]);for(let Xe=0;Xe<Be.length;Xe++){let Fe=Be[Xe];we?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Xe+1,0,0,Ee,Re,Fe.image[Le]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Xe+1,Ue,Ee,Re,Fe.image[Le])}}}v(F,_e)&&_(r.TEXTURE_CUBE_MAP),K.__version=X.version,F.onUpdate&&F.onUpdate(F)}se.__version=F.version})(q,I,A):t.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture,r.TEXTURE0+A)},this.rebindTextures=function(I,A,q){let se=n.get(I);A!==void 0&&z(se.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),q!==void 0&&j(I)},this.setupRenderTarget=function(I){let A=I.texture,q=n.get(I),se=n.get(A);I.addEventListener("dispose",b),I.isWebGLMultipleRenderTargets!==!0&&(se.__webglTexture===void 0&&(se.__webglTexture=r.createTexture()),se.__version=A.version,a.memory.textures++);let F=I.isWebGLCubeRenderTarget===!0,te=I.isWebGLMultipleRenderTargets===!0,W=u(I)||o;if(F){q.__webglFramebuffer=[];for(let X=0;X<6;X++)if(o&&A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer[X]=[];for(let K=0;K<A.mipmaps.length;K++)q.__webglFramebuffer[X][K]=r.createFramebuffer()}else q.__webglFramebuffer[X]=r.createFramebuffer()}else{if(o&&A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer=[];for(let X=0;X<A.mipmaps.length;X++)q.__webglFramebuffer[X]=r.createFramebuffer()}else q.__webglFramebuffer=r.createFramebuffer();if(te)if(i.drawBuffers){let X=I.texture;for(let K=0,ne=X.length;K<ne;K++){let ie=n.get(X[K]);ie.__webglTexture===void 0&&(ie.__webglTexture=r.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&I.samples>0&&$(I)===!1){let X=te?A:[A];q.__webglMultisampledFramebuffer=r.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let K=0;K<X.length;K++){let ne=X[K];q.__webglColorRenderbuffer[K]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,q.__webglColorRenderbuffer[K]);let ie=s.convert(ne.format,ne.colorSpace),C=s.convert(ne.type),ce=g(ne.internalFormat,ie,C,ne.colorSpace,I.isXRRenderTarget===!0),J=G(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,J,ce,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+K,r.RENDERBUFFER,q.__webglColorRenderbuffer[K])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=r.createRenderbuffer(),H(q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(F){t.bindTexture(r.TEXTURE_CUBE_MAP,se.__webglTexture),k(r.TEXTURE_CUBE_MAP,A,W);for(let X=0;X<6;X++)if(o&&A.mipmaps&&A.mipmaps.length>0)for(let K=0;K<A.mipmaps.length;K++)z(q.__webglFramebuffer[X][K],I,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+X,K);else z(q.__webglFramebuffer[X],I,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);v(A,W)&&_(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(te){let X=I.texture;for(let K=0,ne=X.length;K<ne;K++){let ie=X[K],C=n.get(ie);t.bindTexture(r.TEXTURE_2D,C.__webglTexture),k(r.TEXTURE_2D,ie,W),z(q.__webglFramebuffer,I,ie,r.COLOR_ATTACHMENT0+K,r.TEXTURE_2D,0),v(ie,W)&&_(r.TEXTURE_2D)}t.unbindTexture()}else{let X=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(o?X=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(X,se.__webglTexture),k(X,A,W),o&&A.mipmaps&&A.mipmaps.length>0)for(let K=0;K<A.mipmaps.length;K++)z(q.__webglFramebuffer[K],I,A,r.COLOR_ATTACHMENT0,X,K);else z(q.__webglFramebuffer,I,A,r.COLOR_ATTACHMENT0,X,0);v(A,W)&&_(X),t.unbindTexture()}I.depthBuffer&&j(I)},this.updateRenderTargetMipmap=function(I){let A=u(I)||o,q=I.isWebGLMultipleRenderTargets===!0?I.texture:[I.texture];for(let se=0,F=q.length;se<F;se++){let te=q[se];if(v(te,A)){let W=I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,X=n.get(te).__webglTexture;t.bindTexture(W,X),_(W),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(I){if(o&&I.samples>0&&$(I)===!1){let A=I.isWebGLMultipleRenderTargets?I.texture:[I.texture],q=I.width,se=I.height,F=r.COLOR_BUFFER_BIT,te=[],W=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,X=n.get(I),K=I.isWebGLMultipleRenderTargets===!0;if(K)for(let ne=0;ne<A.length;ne++)t.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ne,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,X.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ne,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,X.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,X.__webglFramebuffer);for(let ne=0;ne<A.length;ne++){te.push(r.COLOR_ATTACHMENT0+ne),I.depthBuffer&&te.push(W);let ie=X.__ignoreDepthValues!==void 0&&X.__ignoreDepthValues;if(ie===!1&&(I.depthBuffer&&(F|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&(F|=r.STENCIL_BUFFER_BIT)),K&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,X.__webglColorRenderbuffer[ne]),ie===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[W]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[W])),K){let C=n.get(A[ne]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,C,0)}r.blitFramebuffer(0,0,q,se,0,0,q,se,F,r.NEAREST),l&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,te)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),K)for(let ne=0;ne<A.length;ne++){t.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ne,r.RENDERBUFFER,X.__webglColorRenderbuffer[ne]);let ie=n.get(A[ne]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,X.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ne,r.TEXTURE_2D,ie,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,X.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=z,this.useMultisampledRTT=$}function rd(r,e,t){let n=t.isWebGL2;return{convert:function(i,s=""){let a,o=Ke.getTransfer(s);if(i===ti)return r.UNSIGNED_BYTE;if(i===Ec)return r.UNSIGNED_SHORT_4_4_4_4;if(i===bc)return r.UNSIGNED_SHORT_5_5_5_1;if(i===1010)return r.BYTE;if(i===1011)return r.SHORT;if(i===Do)return r.UNSIGNED_SHORT;if(i===Mc)return r.INT;if(i===Dn)return r.UNSIGNED_INT;if(i===Un)return r.FLOAT;if(i===_r)return n?r.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(i===1021)return r.ALPHA;if(i===sn)return r.RGBA;if(i===1024)return r.LUMINANCE;if(i===1025)return r.LUMINANCE_ALPHA;if(i===ii)return r.DEPTH_COMPONENT;if(i===Vi)return r.DEPTH_STENCIL;if(i===Wa)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(i===1028)return r.RED;if(i===Sc)return r.RED_INTEGER;if(i===1030)return r.RG;if(i===Tc)return r.RG_INTEGER;if(i===wc)return r.RGBA_INTEGER;if(i===sa||i===aa||i===oa||i===la)if(o===tt){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(i===sa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===aa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===la)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(i===sa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===aa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===la)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(i===Zo||i===$o||i===Ko||i===Jo){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(i===Zo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$o)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ko)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(i===Rc)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(i===Qo||i===el){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(i===Qo)return o===tt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===el)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(i===tl||i===nl||i===il||i===rl||i===sl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===dl||i===pl||i===ml){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(i===tl)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nl)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===il)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rl)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sl)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===al)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ol)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ll)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cl)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hl)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ul)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dl)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pl)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ml)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(i===ca||i===fl||i===gl){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(i===ca)return o===tt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(i===36283||i===vl||i===yl||i===_l){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(i===ca)return a.COMPRESSED_RED_RGTC1_EXT;if(i===vl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_l)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return i===ni?n?r.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[i]!==void 0?r[i]:null}}}var so=class extends gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},et=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},sd={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let u=t.getJointPose(y,n),v=this._getHandJoint(l,y);u!==null&&(v.matrix.fromArray(u.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=u.radius),v.visible=u!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],m=h.position.distanceTo(d.position),p=.02,f=.005;l.inputState.pinching&&m>p+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&m<=p-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sd)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ao=class extends Hn{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,m=null,p=null,f=null,y=t.getContextAttributes(),u=null,v=null,_=[],g=[],S=new ue,M=null,E=new gt;E.layers.enable(1),E.viewport=new lt;let b=new gt;b.layers.enable(2),b.viewport=new lt;let T=[E,b],P=new so;P.layers.enable(1),P.layers.enable(2);let L=null,U=null;function w(G){let $=g.indexOf(G.inputSource);if($===-1)return;let pe=_[$];pe!==void 0&&(pe.update(G.inputSource,G.frame,l||a),pe.dispatchEvent({type:G.type,data:G.inputSource}))}function B(){i.removeEventListener("select",w),i.removeEventListener("selectstart",w),i.removeEventListener("selectend",w),i.removeEventListener("squeeze",w),i.removeEventListener("squeezestart",w),i.removeEventListener("squeezeend",w),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",k);for(let G=0;G<_.length;G++){let $=g[G];$!==null&&(g[G]=null,_[G].disconnect($))}L=null,U=null,e.setRenderTarget(u),p=null,m=null,d=null,i=null,v=null,j.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}function k(G){for(let $=0;$<G.removed.length;$++){let pe=G.removed[$],I=g.indexOf(pe);I>=0&&(g[I]=null,_[I].disconnect(pe))}for(let $=0;$<G.added.length;$++){let pe=G.added[$],I=g.indexOf(pe);if(I===-1){for(let q=0;q<_.length;q++){if(q>=g.length){g.push(pe),I=q;break}if(g[q]===null){g[q]=pe,I=q;break}}if(I===-1)break}let A=_[I];A&&A.connect(pe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let $=_[G];return $===void 0&&($=new fr,_[G]=$),$.getTargetRaySpace()},this.getControllerGrip=function(G){let $=_[G];return $===void 0&&($=new fr,_[G]=$),$.getGripSpace()},this.getHand=function(G){let $=_[G];return $===void 0&&($=new fr,_[G]=$),$.getHandSpace()},this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return d},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(u=e.getRenderTarget(),i.addEventListener("select",w),i.addEventListener("selectstart",w),i.addEventListener("selectend",w),i.addEventListener("squeeze",w),i.addEventListener("squeezestart",w),i.addEventListener("squeezeend",w),i.addEventListener("end",B),i.addEventListener("inputsourceschange",k),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(S),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let $={antialias:i.renderState.layers!==void 0||y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,$),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new bn(p.framebufferWidth,p.framebufferHeight,{format:sn,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let $=null,pe=null,I=null;y.depth&&(I=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=y.stencil?Vi:ii,pe=y.stencil?ni:Dn);let A={colorFormat:t.RGBA8,depthFormat:I,scaleFactor:s};d=new XRWebGLBinding(i,t),m=d.createProjectionLayer(A),i.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),v=new bn(m.textureWidth,m.textureHeight,{format:sn,type:ti,depthTexture:new Is(m.textureWidth,m.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0}),e.properties.get(v).__ignoreDepthValues=m.ignoreDepthValues}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),j.setContext(i),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};let Z=new R,he=new R;function z(G,$){$===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices($.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;P.near=b.near=E.near=G.near,P.far=b.far=E.far=G.far,L===P.near&&U===P.far||(i.updateRenderState({depthNear:P.near,depthFar:P.far}),L=P.near,U=P.far);let $=G.parent,pe=P.cameras;z(P,$);for(let I=0;I<pe.length;I++)z(pe[I],$);pe.length===2?(function(I,A,q){Z.setFromMatrixPosition(A.matrixWorld),he.setFromMatrixPosition(q.matrixWorld);let se=Z.distanceTo(he),F=A.projectionMatrix.elements,te=q.projectionMatrix.elements,W=F[14]/(F[10]-1),X=F[14]/(F[10]+1),K=(F[9]+1)/F[5],ne=(F[9]-1)/F[5],ie=(F[8]-1)/F[0],C=(te[8]+1)/te[0],ce=W*ie,J=W*C,Q=se/(-ie+C),de=Q*-ie;A.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(de),I.translateZ(Q),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert();let _e=W+Q,Ee=X+Q,Re=ce-de,Ue=J+(se-de),we=K*X/Ee*_e,Ce=ne*X/Ee*_e;I.projectionMatrix.makePerspective(Re,Ue,we,Ce,_e,Ee),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()})(P,E,b):P.projectionMatrix.copy(E.projectionMatrix),(function(I,A,q){q===null?I.matrix.copy(A.matrixWorld):(I.matrix.copy(q.matrixWorld),I.matrix.invert(),I.matrix.multiply(A.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=2*xr*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)})(G,P,$)},this.getCamera=function(){return P},this.getFoveation=function(){if(m!==null||p!==null)return c},this.setFoveation=function(G){c=G,m!==null&&(m.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)};let H=null,j=new Ic;j.setAnimationLoop((function(G,$){if(h=$.getViewerPose(l||a),f=$,h!==null){let pe=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let I=!1;pe.length!==P.cameras.length&&(P.cameras.length=0,I=!0);for(let A=0;A<pe.length;A++){let q=pe[A],se=null;if(p!==null)se=p.getViewport(q);else{let te=d.getViewSubImage(m,q);se=te.viewport,A===0&&(e.setRenderTargetTextures(v,te.colorTexture,m.ignoreDepthValues?void 0:te.depthStencilTexture),e.setRenderTarget(v))}let F=T[A];F===void 0&&(F=new gt,F.layers.enable(A),F.viewport=new lt,T[A]=F),F.matrix.fromArray(q.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(q.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(se.x,se.y,se.width,se.height),A===0&&(P.matrix.copy(F.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),I===!0&&P.cameras.push(F)}}for(let pe=0;pe<_.length;pe++){let I=g[pe],A=_[pe];I!==null&&A!==void 0&&A.update(I,$,l||a)}H&&H(G,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),f=null})),this.setAnimationLoop=function(G){H=G},this.dispose=function(){}}};function ad(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===bt&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===bt&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s).envMap;if(a&&(i.envMap.value=a,i.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap){i.lightMap.value=s.lightMap;let o=r._useLegacyLights===!0?Math.PI:1;i.lightMapIntensity.value=s.lightMapIntensity*o,t(s.lightMap,i.lightMapTransform)}s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,Lc(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),e.get(h).envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(l,h,d){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===bt&&l.clearcoatNormalScale.value.negate())),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=d.texture,l.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(i,s,c)):s.isMeshMatcapMaterial?(n(i,s),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(l,h){let d=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(d.matrixWorld),l.nearDistance.value=d.shadow.camera.near,l.farDistance.value=d.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(l,h,d,m){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*d,l.scale.value=.5*m,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function od(r,e,t,n){let i={},s={},a=[],o=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(d,m,p,f){let y=d.value,u=m+"_"+p;if(f[u]===void 0)return f[u]=typeof y=="number"||typeof y=="boolean"?y:y.clone(),!0;{let v=f[u];if(typeof y=="number"||typeof y=="boolean"){if(v!==y)return f[u]=y,!0}else if(v.equals(y)===!1)return v.copy(y),!0}return!1}function l(d){let m={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(m.boundary=4,m.storage=4):d.isVector2?(m.boundary=8,m.storage=8):d.isVector3||d.isColor?(m.boundary=16,m.storage=12):d.isVector4?(m.boundary=16,m.storage=16):d.isMatrix3?(m.boundary=48,m.storage=48):d.isMatrix4?(m.boundary=64,m.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),m}function h(d){let m=d.target;m.removeEventListener("dispose",h);let p=a.indexOf(m.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(i[m.id]),delete i[m.id],delete s[m.id]}return{bind:function(d,m){let p=m.program;n.uniformBlockBinding(d,p)},update:function(d,m){let p=i[d.id];p===void 0&&((function(u){let v=u.uniforms,_=0,g=16;for(let M=0,E=v.length;M<E;M++){let b=Array.isArray(v[M])?v[M]:[v[M]];for(let T=0,P=b.length;T<P;T++){let L=b[T],U=Array.isArray(L.value)?L.value:[L.value];for(let w=0,B=U.length;w<B;w++){let k=l(U[w]),Z=_%g;Z!==0&&g-Z<k.boundary&&(_+=g-Z),L.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=k.storage}}}let S=_%g;S>0&&(_+=g-S),u.__size=_,u.__cache={}})(d),p=(function(u){let v=(function(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();u.__bindingPointIndex=v;let _=r.createBuffer(),g=u.__size,S=u.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,g,S),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,_),_})(d),i[d.id]=p,d.addEventListener("dispose",h));let f=m.program;n.updateUBOMapping(d,f);let y=e.render.frame;s[d.id]!==y&&((function(u){let v=i[u.id],_=u.uniforms,g=u.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let S=0,M=_.length;S<M;S++){let E=Array.isArray(_[S])?_[S]:[_[S]];for(let b=0,T=E.length;b<T;b++){let P=E[b];if(c(P,S,b,g)===!0){let L=P.__offset,U=Array.isArray(P.value)?P.value:[P.value],w=0;for(let B=0;B<U.length;B++){let k=U[B],Z=l(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,r.bufferSubData(r.UNIFORM_BUFFER,L+w,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,w),w+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,L,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(d),s[d.id]=y)},dispose:function(){for(let d in i)r.deleteBuffer(i[d]);a=[],i={},s={}}}}var Fn=class{constructor(e={}){let{canvas:t=gh(),context:n=null,depth:i=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e,m;this.isWebGLRenderer=!0,m=n!==null?n.getContextAttributes().alpha:a;let p=new Uint32Array(4),f=new Int32Array(4),y=null,u=null,v=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$e,this._useLegacyLights=!1,this.toneMapping=Nn,this.toneMappingExposure=1;let g=this,S=!1,M=0,E=0,b=null,T=-1,P=null,L=new lt,U=new lt,w=null,B=new Pe(0),k=0,Z=t.width,he=t.height,z=1,H=null,j=null,G=new lt(0,0,Z,he),$=new lt(0,0,Z,he),pe=!1,I=new ji,A=!1,q=!1,se=null,F=new Ve,te=new ue,W=new R,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function K(){return b===null?z:1}let ne,ie,C,ce,J,Q,de,_e,Ee,Re,Ue,we,Ce,Be,Ze,Le,Xe,Fe,mi,kt,tn,At,_t,Rn,ae=n;function fi(x,D){for(let O=0;O<x.length;O++){let Y=x[O],V=t.getContext(Y,D);if(V!==null)return V}return null}try{let x={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Qi,!1),t.addEventListener("webglcontextrestored",gi,!1),t.addEventListener("webglcontextcreationerror",Ur,!1),ae===null){let D=["webgl2","webgl","experimental-webgl"];if(g.isWebGL1Renderer===!0&&D.shift(),ae=fi(D,x),ae===null)throw fi(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ae instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ae.getShaderPrecisionFormat===void 0&&(ae.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}function dn(){ne=new Vh(ae),ie=new Hh(ae,ne,e),ne.init(ie),At=new rd(ae,ne,ie),C=new nd(ae,ne,ie),ce=new Xh(ae),J=new qu,Q=new id(ae,ne,C,J,ie,At,ce),de=new zh(g),_e=new Gh(g),Ee=new Uh(ae,ie),_t=new Oh(ae,ne,Ee,ie),Re=new kh(ae,Ee,ce,_t),Ue=new Zh(ae,Re,Ee,ce),mi=new Yh(ae,ie,Q),Le=new Fh(J),we=new ju(g,de,_e,ne,ie,_t,Le),Ce=new ad(g,J),Be=new Zu,Ze=new ed(ne,ie),Fe=new Nh(g,de,_e,C,Ue,m,c),Xe=new td(g,Ue,ie),Rn=new od(ae,ce,ie,C),kt=new Bh(ae,ne,ce,ie),tn=new Wh(ae,ne,ce,ie),ce.programs=we.programs,g.capabilities=ie,g.extensions=ne,g.properties=J,g.renderLists=Be,g.shadowMap=Xe,g.state=C,g.info=ce}dn();let ct=new ao(g,ae);function Qi(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function gi(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let x=ce.autoReset,D=Xe.enabled,O=Xe.autoUpdate,Y=Xe.needsUpdate,V=Xe.type;dn(),ce.autoReset=x,Xe.enabled=D,Xe.autoUpdate=O,Xe.needsUpdate=Y,Xe.type=V}function Ur(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Nr(x){let D=x.target;D.removeEventListener("dispose",Nr),(function(O){(function(Y){let V=J.get(Y).programs;V!==void 0&&(V.forEach((function(oe){we.releaseProgram(oe)})),Y.isShaderMaterial&&we.releaseShaderCache(Y))})(O),J.remove(O)})(D)}function er(x,D,O){x.transparent===!0&&x.side===2&&x.forceSinglePass===!1?(x.side=bt,x.needsUpdate=!0,rr(x,D,O),x.side=Bn,x.needsUpdate=!0,rr(x,D,O),x.side=2):rr(x,D,O)}this.xr=ct,this.getContext=function(){return ae},this.getContextAttributes=function(){return ae.getContextAttributes()},this.forceContextLoss=function(){let x=ne.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=ne.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(x){x!==void 0&&(z=x,this.setSize(Z,he,!1))},this.getSize=function(x){return x.set(Z,he)},this.setSize=function(x,D,O=!0){ct.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Z=x,he=D,t.width=Math.floor(x*z),t.height=Math.floor(D*z),O===!0&&(t.style.width=x+"px",t.style.height=D+"px"),this.setViewport(0,0,x,D))},this.getDrawingBufferSize=function(x){return x.set(Z*z,he*z).floor()},this.setDrawingBufferSize=function(x,D,O){Z=x,he=D,z=O,t.width=Math.floor(x*O),t.height=Math.floor(D*O),this.setViewport(0,0,x,D)},this.getCurrentViewport=function(x){return x.copy(L)},this.getViewport=function(x){return x.copy(G)},this.setViewport=function(x,D,O,Y){x.isVector4?G.set(x.x,x.y,x.z,x.w):G.set(x,D,O,Y),C.viewport(L.copy(G).multiplyScalar(z).floor())},this.getScissor=function(x){return x.copy($)},this.setScissor=function(x,D,O,Y){x.isVector4?$.set(x.x,x.y,x.z,x.w):$.set(x,D,O,Y),C.scissor(U.copy($).multiplyScalar(z).floor())},this.getScissorTest=function(){return pe},this.setScissorTest=function(x){C.setScissorTest(pe=x)},this.setOpaqueSort=function(x){H=x},this.setTransparentSort=function(x){j=x},this.getClearColor=function(x){return x.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(x=!0,D=!0,O=!0){let Y=0;if(x){let V=!1;if(b!==null){let oe=b.texture.format;V=oe===wc||oe===Tc||oe===Sc}if(V){let oe=b.texture.type,ee=oe===ti||oe===Dn||oe===Do||oe===ni||oe===Ec||oe===bc,re=Fe.getClearColor(),me=Fe.getClearAlpha(),fe=re.r,ge=re.g,Se=re.b;ee?(p[0]=fe,p[1]=ge,p[2]=Se,p[3]=me,ae.clearBufferuiv(ae.COLOR,0,p)):(f[0]=fe,f[1]=ge,f[2]=Se,f[3]=me,ae.clearBufferiv(ae.COLOR,0,f))}else Y|=ae.COLOR_BUFFER_BIT}D&&(Y|=ae.DEPTH_BUFFER_BIT),O&&(Y|=ae.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Qi,!1),t.removeEventListener("webglcontextrestored",gi,!1),t.removeEventListener("webglcontextcreationerror",Ur,!1),Be.dispose(),Ze.dispose(),J.dispose(),de.dispose(),_e.dispose(),Ue.dispose(),_t.dispose(),Rn.dispose(),we.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",tr),ct.removeEventListener("sessionend",Or),se&&(se.dispose(),se=null),Wt.stop()},this.renderBufferDirect=function(x,D,O,Y,V,oe){D===null&&(D=X);let ee=V.isMesh&&V.matrixWorld.determinant()<0,re=(function(xe,De,He,ve,Me){De.isScene!==!0&&(De=X),Q.resetTextureUnits();let st=De.fog,Ct=ve.isMeshStandardMaterial?De.environment:null,pn=b===null?g.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:En,vt=(ve.isMeshStandardMaterial?_e:de).get(ve.envMap||Ct),Jc=ve.vertexColors===!0&&!!He.attributes.color&&He.attributes.color.itemSize===4,Qc=!!He.attributes.tangent&&(!!ve.normalMap||ve.anisotropy>0),eh=!!He.morphAttributes.position,th=!!He.morphAttributes.normal,nh=!!He.morphAttributes.color,Wo=Nn;ve.toneMapped&&(b!==null&&b.isXRRenderTarget!==!0||(Wo=g.toneMapping));let Xo=He.morphAttributes.position||He.morphAttributes.normal||He.morphAttributes.color,ih=Xo!==void 0?Xo.length:0,Ye=J.get(ve),rh=u.state.lights;if(A===!0&&(q===!0||xe!==P)){let Ot=xe===P&&ve.id===T;Le.setState(ve,xe,Ot)}let Xt=!1;ve.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==rh.state.version||Ye.outputColorSpace!==pn||Me.isBatchedMesh&&Ye.batching===!1?Xt=!0:Me.isBatchedMesh||Ye.batching!==!0?Me.isInstancedMesh&&Ye.instancing===!1?Xt=!0:Me.isInstancedMesh||Ye.instancing!==!0?Me.isSkinnedMesh&&Ye.skinning===!1?Xt=!0:Me.isSkinnedMesh||Ye.skinning!==!0?Me.isInstancedMesh&&Ye.instancingColor===!0&&Me.instanceColor===null||Me.isInstancedMesh&&Ye.instancingColor===!1&&Me.instanceColor!==null||Ye.envMap!==vt||ve.fog===!0&&Ye.fog!==st?Xt=!0:Ye.numClippingPlanes===void 0||Ye.numClippingPlanes===Le.numPlanes&&Ye.numIntersection===Le.numIntersection?(Ye.vertexAlphas!==Jc||Ye.vertexTangents!==Qc||Ye.morphTargets!==eh||Ye.morphNormals!==th||Ye.morphColors!==nh||Ye.toneMapping!==Wo||ie.isWebGL2===!0&&Ye.morphTargetsCount!==ih)&&(Xt=!0):Xt=!0:Xt=!0:Xt=!0:Xt=!0:(Xt=!0,Ye.__version=ve.version);let Wn=Ye.currentProgram;Xt===!0&&(Wn=rr(ve,De,Me));let jo=!1,sr=!1,ta=!1,xt=Wn.getUniforms(),Xn=Ye.uniforms;if(C.useProgram(Wn.program)&&(jo=!0,sr=!0,ta=!0),ve.id!==T&&(T=ve.id,sr=!0),jo||P!==xe){xt.setValue(ae,"projectionMatrix",xe.projectionMatrix),xt.setValue(ae,"viewMatrix",xe.matrixWorldInverse);let Ot=xt.map.cameraPosition;Ot!==void 0&&Ot.setValue(ae,W.setFromMatrixPosition(xe.matrixWorld)),ie.logarithmicDepthBuffer&&xt.setValue(ae,"logDepthBufFC",2/(Math.log(xe.far+1)/Math.LN2)),(ve.isMeshPhongMaterial||ve.isMeshToonMaterial||ve.isMeshLambertMaterial||ve.isMeshBasicMaterial||ve.isMeshStandardMaterial||ve.isShaderMaterial)&&xt.setValue(ae,"isOrthographic",xe.isOrthographicCamera===!0),P!==xe&&(P=xe,sr=!0,ta=!0)}if(Me.isSkinnedMesh){xt.setOptional(ae,Me,"bindMatrix"),xt.setOptional(ae,Me,"bindMatrixInverse");let Ot=Me.skeleton;Ot&&(ie.floatVertexTextures?(Ot.boneTexture===null&&Ot.computeBoneTexture(),xt.setValue(ae,"boneTexture",Ot.boneTexture,Q)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Me.isBatchedMesh&&(xt.setOptional(ae,Me,"batchingTexture"),xt.setValue(ae,"batchingTexture",Me._matricesTexture,Q));let na=He.morphAttributes;(na.position!==void 0||na.normal!==void 0||na.color!==void 0&&ie.isWebGL2===!0)&&mi.update(Me,He,Wn),(sr||Ye.receiveShadow!==Me.receiveShadow)&&(Ye.receiveShadow=Me.receiveShadow,xt.setValue(ae,"receiveShadow",Me.receiveShadow)),ve.isMeshGouraudMaterial&&ve.envMap!==null&&(Xn.envMap.value=vt,Xn.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),sr&&(xt.setValue(ae,"toneMappingExposure",g.toneMappingExposure),Ye.needsLights&&(jt=ta,(nn=Xn).ambientLightColor.needsUpdate=jt,nn.lightProbe.needsUpdate=jt,nn.directionalLights.needsUpdate=jt,nn.directionalLightShadows.needsUpdate=jt,nn.pointLights.needsUpdate=jt,nn.pointLightShadows.needsUpdate=jt,nn.spotLights.needsUpdate=jt,nn.spotLightShadows.needsUpdate=jt,nn.rectAreaLights.needsUpdate=jt,nn.hemisphereLights.needsUpdate=jt),st&&ve.fog===!0&&Ce.refreshFogUniforms(Xn,st),Ce.refreshMaterialUniforms(Xn,ve,z,he,se),Fi.upload(ae,vi(Ye),Xn,Q));var nn,jt;if(ve.isShaderMaterial&&ve.uniformsNeedUpdate===!0&&(Fi.upload(ae,vi(Ye),Xn,Q),ve.uniformsNeedUpdate=!1),ve.isSpriteMaterial&&xt.setValue(ae,"center",Me.center),xt.setValue(ae,"modelViewMatrix",Me.modelViewMatrix),xt.setValue(ae,"normalMatrix",Me.normalMatrix),xt.setValue(ae,"modelMatrix",Me.matrixWorld),ve.isShaderMaterial||ve.isRawShaderMaterial){let Ot=ve.uniformsGroups;for(let ia=0,sh=Ot.length;ia<sh;ia++)if(ie.isWebGL2){let qo=Ot[ia];Rn.update(qo,Wn),Rn.bind(qo,Wn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Wn})(x,D,O,Y,V);C.setMaterial(Y,ee);let me=O.index,fe=1;if(Y.wireframe===!0){if(me=Re.getWireframeAttribute(O),me===void 0)return;fe=2}let ge=O.drawRange,Se=O.attributes.position,be=ge.start*fe,We=(ge.start+ge.count)*fe;oe!==null&&(be=Math.max(be,oe.start*fe),We=Math.min(We,(oe.start+oe.count)*fe)),me!==null?(be=Math.max(be,0),We=Math.min(We,me.count)):Se!=null&&(be=Math.max(be,0),We=Math.min(We,Se.count));let Ne=We-be;if(Ne<0||Ne===1/0)return;let ze;_t.setup(V,Y,re,O,me);let Te=kt;if(me!==null&&(ze=Ee.get(me),Te=tn,Te.setIndex(ze)),V.isMesh)Y.wireframe===!0?(C.setLineWidth(Y.wireframeLinewidth*K()),Te.setMode(ae.LINES)):Te.setMode(ae.TRIANGLES);else if(V.isLine){let xe=Y.linewidth;xe===void 0&&(xe=1),C.setLineWidth(xe*K()),V.isLineSegments?Te.setMode(ae.LINES):V.isLineLoop?Te.setMode(ae.LINE_LOOP):Te.setMode(ae.LINE_STRIP)}else V.isPoints?Te.setMode(ae.POINTS):V.isSprite&&Te.setMode(ae.TRIANGLES);if(V.isBatchedMesh)Te.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)Te.renderInstances(be,Ne,V.count);else if(O.isInstancedBufferGeometry){let xe=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,De=Math.min(O.instanceCount,xe);Te.renderInstances(be,Ne,De)}else Te.render(be,Ne)},this.compile=function(x,D,O=null){O===null&&(O=x),u=Ze.get(O),u.init(),_.push(u),O.traverseVisible((function(V){V.isLight&&V.layers.test(D.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))})),x!==O&&x.traverseVisible((function(V){V.isLight&&V.layers.test(D.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))})),u.setupLights(g._useLegacyLights);let Y=new Set;return x.traverse((function(V){let oe=V.material;if(oe)if(Array.isArray(oe))for(let ee=0;ee<oe.length;ee++){let re=oe[ee];er(re,O,V),Y.add(re)}else er(oe,O,V),Y.add(oe)})),_.pop(),u=null,Y},this.compileAsync=function(x,D,O=null){let Y=this.compile(x,D,O);return new Promise((V=>{function oe(){Y.forEach((function(ee){J.get(ee).currentProgram.isReady()&&Y.delete(ee)})),Y.size!==0?setTimeout(oe,10):V(x)}ne.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)}))};let St=null;function tr(){Wt.stop()}function Or(){Wt.start()}let Wt=new Ic;function Vn(x,D,O,Y){if(x.visible===!1)return;if(x.layers.test(D.layers)){if(x.isGroup)O=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(D);else if(x.isLight)u.pushLight(x),x.castShadow&&u.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||I.intersectsSprite(x)){Y&&W.setFromMatrixPosition(x.matrixWorld).applyMatrix4(F);let oe=Ue.update(x),ee=x.material;ee.visible&&y.push(x,oe,ee,O,W.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||I.intersectsObject(x))){let oe=Ue.update(x),ee=x.material;if(Y&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),W.copy(x.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),W.copy(oe.boundingSphere.center)),W.applyMatrix4(x.matrixWorld).applyMatrix4(F)),Array.isArray(ee)){let re=oe.groups;for(let me=0,fe=re.length;me<fe;me++){let ge=re[me],Se=ee[ge.materialIndex];Se&&Se.visible&&y.push(x,oe,Se,O,W.z,ge)}}else ee.visible&&y.push(x,oe,ee,O,W.z,null)}}let V=x.children;for(let oe=0,ee=V.length;oe<ee;oe++)Vn(V[oe],D,O,Y)}function nr(x,D,O,Y){let V=x.opaque,oe=x.transmissive,ee=x.transparent;u.setupLightsView(O),A===!0&&Le.setGlobalState(g.clippingPlanes,O),oe.length>0&&(function(re,me,fe,ge){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;let be=ie.isWebGL2;se===null&&(se=new bn(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")?_r:ti,minFilter:ps,samples:be?4:0})),g.getDrawingBufferSize(te),be?se.setSize(te.x,te.y):se.setSize(xs(te.x),xs(te.y));let We=g.getRenderTarget();g.setRenderTarget(se),g.getClearColor(B),k=g.getClearAlpha(),k<1&&g.setClearColor(16777215,.5),g.clear();let Ne=g.toneMapping;g.toneMapping=Nn,kn(re,fe,ge),Q.updateMultisampleRenderTarget(se),Q.updateRenderTargetMipmap(se);let ze=!1;for(let Te=0,xe=me.length;Te<xe;Te++){let De=me[Te],He=De.object,ve=De.geometry,Me=De.material,st=De.group;if(Me.side===2&&He.layers.test(ge.layers)){let Ct=Me.side;Me.side=bt,Me.needsUpdate=!0,ir(He,fe,ge,ve,Me,st),Me.side=Ct,Me.needsUpdate=!0,ze=!0}}ze===!0&&(Q.updateMultisampleRenderTarget(se),Q.updateRenderTargetMipmap(se)),g.setRenderTarget(We),g.setClearColor(B,k),g.toneMapping=Ne})(V,oe,D,O),Y&&C.viewport(L.copy(Y)),V.length>0&&kn(V,D,O),oe.length>0&&kn(oe,D,O),ee.length>0&&kn(ee,D,O),C.buffers.depth.setTest(!0),C.buffers.depth.setMask(!0),C.buffers.color.setMask(!0),C.setPolygonOffset(!1)}function kn(x,D,O){let Y=D.isScene===!0?D.overrideMaterial:null;for(let V=0,oe=x.length;V<oe;V++){let ee=x[V],re=ee.object,me=ee.geometry,fe=Y===null?ee.material:Y,ge=ee.group;re.layers.test(O.layers)&&ir(re,D,O,me,fe,ge)}}function ir(x,D,O,Y,V,oe){x.onBeforeRender(g,D,O,Y,V,oe),x.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),V.onBeforeRender(g,D,O,Y,x,oe),V.transparent===!0&&V.side===2&&V.forceSinglePass===!1?(V.side=bt,V.needsUpdate=!0,g.renderBufferDirect(O,D,Y,V,x,oe),V.side=Bn,V.needsUpdate=!0,g.renderBufferDirect(O,D,Y,V,x,oe),V.side=2):g.renderBufferDirect(O,D,Y,V,x,oe),x.onAfterRender(g,D,O,Y,V,oe)}function rr(x,D,O){D.isScene!==!0&&(D=X);let Y=J.get(x),V=u.state.lights,oe=u.state.shadowsArray,ee=V.state.version,re=we.getParameters(x,V.state,oe,D,O),me=we.getProgramCacheKey(re),fe=Y.programs;Y.environment=x.isMeshStandardMaterial?D.environment:null,Y.fog=D.fog,Y.envMap=(x.isMeshStandardMaterial?_e:de).get(x.envMap||Y.environment),fe===void 0&&(x.addEventListener("dispose",Nr),fe=new Map,Y.programs=fe);let ge=fe.get(me);if(ge!==void 0){if(Y.currentProgram===ge&&Y.lightsStateVersion===ee)return N(x,re),ge}else re.uniforms=we.getUniforms(x),x.onBuild(O,re,g),x.onBeforeCompile(re,g),ge=we.acquireProgram(re,me),fe.set(me,ge),Y.uniforms=re.uniforms;let Se=Y.uniforms;return(x.isShaderMaterial||x.isRawShaderMaterial)&&x.clipping!==!0||(Se.clippingPlanes=Le.uniform),N(x,re),Y.needsLights=(function(be){return be.isMeshLambertMaterial||be.isMeshToonMaterial||be.isMeshPhongMaterial||be.isMeshStandardMaterial||be.isShadowMaterial||be.isShaderMaterial&&be.lights===!0})(x),Y.lightsStateVersion=ee,Y.needsLights&&(Se.ambientLightColor.value=V.state.ambient,Se.lightProbe.value=V.state.probe,Se.directionalLights.value=V.state.directional,Se.directionalLightShadows.value=V.state.directionalShadow,Se.spotLights.value=V.state.spot,Se.spotLightShadows.value=V.state.spotShadow,Se.rectAreaLights.value=V.state.rectArea,Se.ltc_1.value=V.state.rectAreaLTC1,Se.ltc_2.value=V.state.rectAreaLTC2,Se.pointLights.value=V.state.point,Se.pointLightShadows.value=V.state.pointShadow,Se.hemisphereLights.value=V.state.hemi,Se.directionalShadowMap.value=V.state.directionalShadowMap,Se.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Se.spotShadowMap.value=V.state.spotShadowMap,Se.spotLightMatrix.value=V.state.spotLightMatrix,Se.spotLightMap.value=V.state.spotLightMap,Se.pointShadowMap.value=V.state.pointShadowMap,Se.pointShadowMatrix.value=V.state.pointShadowMatrix),Y.currentProgram=ge,Y.uniformsList=null,ge}function vi(x){if(x.uniformsList===null){let D=x.currentProgram.getUniforms();x.uniformsList=Fi.seqWithValue(D.seq,x.uniforms)}return x.uniformsList}function N(x,D){let O=J.get(x);O.outputColorSpace=D.outputColorSpace,O.batching=D.batching,O.instancing=D.instancing,O.instancingColor=D.instancingColor,O.skinning=D.skinning,O.morphTargets=D.morphTargets,O.morphNormals=D.morphNormals,O.morphColors=D.morphColors,O.morphTargetsCount=D.morphTargetsCount,O.numClippingPlanes=D.numClippingPlanes,O.numIntersection=D.numClipIntersection,O.vertexAlphas=D.vertexAlphas,O.vertexTangents=D.vertexTangents,O.toneMapping=D.toneMapping}Wt.setAnimationLoop((function(x){St&&St(x)})),typeof self<"u"&&Wt.setContext(self),this.setAnimationLoop=function(x){St=x,ct.setAnimationLoop(x),x===null?Wt.stop():Wt.start()},ct.addEventListener("sessionstart",tr),ct.addEventListener("sessionend",Or),this.render=function(x,D){if(D!==void 0&&D.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(S===!0)return;x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(D),D=ct.getCamera()),x.isScene===!0&&x.onBeforeRender(g,x,D,b),u=Ze.get(x,_.length),u.init(),_.push(u),F.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),I.setFromProjectionMatrix(F),q=this.localClippingEnabled,A=Le.init(this.clippingPlanes,q),y=Be.get(x,v.length),y.init(),v.push(y),Vn(x,D,0,g.sortObjects),y.finish(),g.sortObjects===!0&&y.sort(H,j),this.info.render.frame++,A===!0&&Le.beginShadows();let O=u.state.shadowsArray;if(Xe.render(O,x,D),A===!0&&Le.endShadows(),this.info.autoReset===!0&&this.info.reset(),Fe.render(y,x),u.setupLights(g._useLegacyLights),D.isArrayCamera){let Y=D.cameras;for(let V=0,oe=Y.length;V<oe;V++){let ee=Y[V];nr(y,x,ee,ee.viewport)}}else nr(y,x,D);b!==null&&(Q.updateMultisampleRenderTarget(b),Q.updateRenderTargetMipmap(b)),x.isScene===!0&&x.onAfterRender(g,x,D),_t.resetDefaultState(),T=-1,P=null,_.pop(),u=_.length>0?_[_.length-1]:null,v.pop(),y=v.length>0?v[v.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(x,D,O){J.get(x.texture).__webglTexture=D,J.get(x.depthTexture).__webglTexture=O;let Y=J.get(x);Y.__hasExternalTextures=!0,Y.__hasExternalTextures&&(Y.__autoAllocateDepthBuffer=O===void 0,Y.__autoAllocateDepthBuffer||ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(x,D){let O=J.get(x);O.__webglFramebuffer=D,O.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(x,D=0,O=0){b=x,M=D,E=O;let Y=!0,V=null,oe=!1,ee=!1;if(x){let re=J.get(x);re.__useDefaultFramebuffer!==void 0?(C.bindFramebuffer(ae.FRAMEBUFFER,null),Y=!1):re.__webglFramebuffer===void 0?Q.setupRenderTarget(x):re.__hasExternalTextures&&Q.rebindTextures(x,J.get(x.texture).__webglTexture,J.get(x.depthTexture).__webglTexture);let me=x.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(ee=!0);let fe=J.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(V=Array.isArray(fe[D])?fe[D][O]:fe[D],oe=!0):V=ie.isWebGL2&&x.samples>0&&Q.useMultisampledRTT(x)===!1?J.get(x).__webglMultisampledFramebuffer:Array.isArray(fe)?fe[O]:fe,L.copy(x.viewport),U.copy(x.scissor),w=x.scissorTest}else L.copy(G).multiplyScalar(z).floor(),U.copy($).multiplyScalar(z).floor(),w=pe;if(C.bindFramebuffer(ae.FRAMEBUFFER,V)&&ie.drawBuffers&&Y&&C.drawBuffers(x,V),C.viewport(L),C.scissor(U),C.setScissorTest(w),oe){let re=J.get(x.texture);ae.framebufferTexture2D(ae.FRAMEBUFFER,ae.COLOR_ATTACHMENT0,ae.TEXTURE_CUBE_MAP_POSITIVE_X+D,re.__webglTexture,O)}else if(ee){let re=J.get(x.texture),me=D||0;ae.framebufferTextureLayer(ae.FRAMEBUFFER,ae.COLOR_ATTACHMENT0,re.__webglTexture,O||0,me)}T=-1},this.readRenderTargetPixels=function(x,D,O,Y,V,oe,ee){if(!x||!x.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let re=J.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ee!==void 0&&(re=re[ee]),re){C.bindFramebuffer(ae.FRAMEBUFFER,re);try{let me=x.texture,fe=me.format,ge=me.type;if(fe!==sn&&At.convert(fe)!==ae.getParameter(ae.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Se=ge===_r&&(ne.has("EXT_color_buffer_half_float")||ie.isWebGL2&&ne.has("EXT_color_buffer_float"));if(!(ge===ti||At.convert(ge)===ae.getParameter(ae.IMPLEMENTATION_COLOR_READ_TYPE)||ge===Un&&(ie.isWebGL2||ne.has("OES_texture_float")||ne.has("WEBGL_color_buffer_float"))||Se))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");D>=0&&D<=x.width-Y&&O>=0&&O<=x.height-V&&ae.readPixels(D,O,Y,V,At.convert(fe),At.convert(ge),oe)}finally{let me=b!==null?J.get(b).__webglFramebuffer:null;C.bindFramebuffer(ae.FRAMEBUFFER,me)}}},this.copyFramebufferToTexture=function(x,D,O=0){let Y=Math.pow(2,-O),V=Math.floor(D.image.width*Y),oe=Math.floor(D.image.height*Y);Q.setTexture2D(D,0),ae.copyTexSubImage2D(ae.TEXTURE_2D,O,0,0,x.x,x.y,V,oe),C.unbindTexture()},this.copyTextureToTexture=function(x,D,O,Y=0){let V=D.image.width,oe=D.image.height,ee=At.convert(O.format),re=At.convert(O.type);Q.setTexture2D(O,0),ae.pixelStorei(ae.UNPACK_FLIP_Y_WEBGL,O.flipY),ae.pixelStorei(ae.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ae.pixelStorei(ae.UNPACK_ALIGNMENT,O.unpackAlignment),D.isDataTexture?ae.texSubImage2D(ae.TEXTURE_2D,Y,x.x,x.y,V,oe,ee,re,D.image.data):D.isCompressedTexture?ae.compressedTexSubImage2D(ae.TEXTURE_2D,Y,x.x,x.y,D.mipmaps[0].width,D.mipmaps[0].height,ee,D.mipmaps[0].data):ae.texSubImage2D(ae.TEXTURE_2D,Y,x.x,x.y,ee,re,D.image),Y===0&&O.generateMipmaps&&ae.generateMipmap(ae.TEXTURE_2D),C.unbindTexture()},this.copyTextureToTexture3D=function(x,D,O,Y,V=0){if(g.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let oe=x.max.x-x.min.x+1,ee=x.max.y-x.min.y+1,re=x.max.z-x.min.z+1,me=At.convert(Y.format),fe=At.convert(Y.type),ge;if(Y.isData3DTexture)Q.setTexture3D(Y,0),ge=ae.TEXTURE_3D;else{if(!Y.isDataArrayTexture&&!Y.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");Q.setTexture2DArray(Y,0),ge=ae.TEXTURE_2D_ARRAY}ae.pixelStorei(ae.UNPACK_FLIP_Y_WEBGL,Y.flipY),ae.pixelStorei(ae.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),ae.pixelStorei(ae.UNPACK_ALIGNMENT,Y.unpackAlignment);let Se=ae.getParameter(ae.UNPACK_ROW_LENGTH),be=ae.getParameter(ae.UNPACK_IMAGE_HEIGHT),We=ae.getParameter(ae.UNPACK_SKIP_PIXELS),Ne=ae.getParameter(ae.UNPACK_SKIP_ROWS),ze=ae.getParameter(ae.UNPACK_SKIP_IMAGES),Te=O.isCompressedTexture?O.mipmaps[V]:O.image;ae.pixelStorei(ae.UNPACK_ROW_LENGTH,Te.width),ae.pixelStorei(ae.UNPACK_IMAGE_HEIGHT,Te.height),ae.pixelStorei(ae.UNPACK_SKIP_PIXELS,x.min.x),ae.pixelStorei(ae.UNPACK_SKIP_ROWS,x.min.y),ae.pixelStorei(ae.UNPACK_SKIP_IMAGES,x.min.z),O.isDataTexture||O.isData3DTexture?ae.texSubImage3D(ge,V,D.x,D.y,D.z,oe,ee,re,me,fe,Te.data):O.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ae.compressedTexSubImage3D(ge,V,D.x,D.y,D.z,oe,ee,re,me,Te.data)):ae.texSubImage3D(ge,V,D.x,D.y,D.z,oe,ee,re,me,fe,Te),ae.pixelStorei(ae.UNPACK_ROW_LENGTH,Se),ae.pixelStorei(ae.UNPACK_IMAGE_HEIGHT,be),ae.pixelStorei(ae.UNPACK_SKIP_PIXELS,We),ae.pixelStorei(ae.UNPACK_SKIP_ROWS,Ne),ae.pixelStorei(ae.UNPACK_SKIP_IMAGES,ze),V===0&&Y.generateMipmaps&&ae.generateMipmap(ge),C.unbindTexture()},this.initTexture=function(x){x.isCubeTexture?Q.setTextureCube(x,0):x.isData3DTexture?Q.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Q.setTexture2DArray(x,0):Q.setTexture2D(x,0),C.unbindTexture()},this.resetState=function(){M=0,E=0,b=null,C.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Uo?"display-p3":"srgb",t.unpackColorSpace=Ke.workingColorSpace===js?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===$e?ri:Ac}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ri?$e:En}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},oo=class extends Fn{};oo.prototype.isWebGL1Renderer=!0;var Ds=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Pe(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},si=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var zd=new R;var Gd=new R,Vd=new R,kd=new R,Wd=new ue,Xd=new ue,jd=new Ve,qd=new R,Yd=new R,Zd=new R,$d=new ue,Kd=new ue,Jd=new ue;var Qd=new R,ep=new R;var tp=new R,np=new lt,ip=new lt,rp=new R,sp=new Ve,ap=new R,op=new en,lp=new Ve,cp=new Wi;var hp=new Ve,up=new Ve;var Us=class extends Ut{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ui=new Ve,cc=new Ve,ss=[],hc=new Qt,ld=new Ve,ur=new le,dr=new en,Ns=class extends le{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Us(new Float32Array(16*n),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ld)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ui),hc.copy(e.boundingBox).applyMatrix4(Ui),this.boundingBox.union(hc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new en),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ui),dr.copy(e.boundingSphere).applyMatrix4(Ui),this.boundingSphere.union(dr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ur.geometry=this.geometry,ur.material=this.material,ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dr.copy(this.boundingSphere),dr.applyMatrix4(n),e.ray.intersectsSphere(dr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ui),cc.multiplyMatrices(n,Ui),ur.matrixWorld=cc,ur.raycast(e,ss);for(let a=0,o=ss.length;a<o;a++){let c=ss[a];c.instanceId=s,c.object=this,t.push(c)}ss.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Us(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var lo=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let s=n[this.index];i.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t}reset(){this.list.length=0,this.index=0}};var dp=new Ve,pp=new Ve,mp=new Ve,fp=new Ve,gp=new ji,vp=new Qt,yp=new en,_p=new R,xp=new lo,Mp=new le;var Ep=new R,bp=new R,Sp=new Ve,Tp=new Wi,wp=new en;var Rp=new R,Ap=new R;var Cp=new Ve,Pp=new Wi,Lp=new en,Ip=new R;var Nt=class extends Ht{constructor(e,t,n,i,s,a,o,c,l){super(e,t,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ft=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,c=0,l=s-1;for(;c<=l;)if(i=Math.floor(c+(l-c)/2),o=n[i]-a,o<0)c=i+1;else{if(!(o>0)){l=i;break}l=i-1}if(i=l,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),c=t||(a.isVector2?new ue:new R);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new R,i=[],s=[],a=[],o=new R,c=new Ve;for(let p=0;p<=e;p++){let f=p/e;i[p]=this.getTangentAt(f,new R)}s[0]=new R,a[0]=new R;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),m=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),m<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(ht(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,f))}a[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos(ht(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(c.makeRotationAxis(i[f],p*f)),a[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Er=class extends Ft{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t){let n=t||new ue,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),m=c-this.aX,p=l-this.aY;c=m*h-p*d+this.aX,l=m*d+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},co=class extends Er{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Oo(){let r=0,e=0,t=0,n=0;function i(s,a,o,c){r=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){i(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,d){let m=(a-s)/l-(o-s)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+d)+(c-o)/d;m*=h,p*=h,i(a,o,m,p)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var as=new R,Da=new Oo,Ua=new Oo,Na=new Oo,zt=class extends Ft{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new R){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,c,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:h===0&&l===s-1&&(l=s-2,h=1),this.closed||l>0?o=i[(l-1)%s]:(as.subVectors(i[0],i[1]).add(i[0]),o=as);let d=i[l%s],m=i[(l+1)%s];if(this.closed||l+2<s?c=i[(l+2)%s]:(as.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=as),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(m),p),u=Math.pow(m.distanceToSquared(c),p);y<1e-4&&(y=1),f<1e-4&&(f=y),u<1e-4&&(u=y),Da.initNonuniformCatmullRom(o.x,d.x,m.x,c.x,f,y,u),Ua.initNonuniformCatmullRom(o.y,d.y,m.y,c.y,f,y,u),Na.initNonuniformCatmullRom(o.z,d.z,m.z,c.z,f,y,u)}else this.curveType==="catmullrom"&&(Da.initCatmullRom(o.x,d.x,m.x,c.x,this.tension),Ua.initCatmullRom(o.y,d.y,m.y,c.y,this.tension),Na.initCatmullRom(o.z,d.z,m.z,c.z,this.tension));return n.set(Da.calc(h),Ua.calc(h),Na.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new R().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function uc(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function gr(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function vr(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var Os=class extends Ft{constructor(e=new ue,t=new ue,n=new ue,i=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ue){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(vr(e,i.x,s.x,a.x,o.x),vr(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ho=class extends Ft{constructor(e=new R,t=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new R){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(vr(e,i.x,s.x,a.x,o.x),vr(e,i.y,s.y,a.y,o.y),vr(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bs=class extends Ft{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends Ft{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hs=class extends Ft{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(gr(e,i.x,s.x,a.x),gr(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fs=class extends Ft{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(gr(e,i.x,s.x,a.x),gr(e,i.y,s.y,a.y),gr(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zs=class extends Ft{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(uc(o,c.x,l.x,h.x,d.x),uc(o,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ue().fromArray(i))}return this}},Gs=Object.freeze({__proto__:null,ArcCurve:co,CatmullRomCurve3:zt,CubicBezierCurve:Os,CubicBezierCurve3:ho,EllipseCurve:Er,LineCurve:Bs,LineCurve3:uo,QuadraticBezierCurve:Hs,QuadraticBezierCurve3:Fs,SplineCurve:zs}),po=class extends Ft{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gs[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Gs[i.type]().fromJSON(i))}return this}},br=class extends po{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Bs(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Hs(this.currentPoint.clone(),new ue(e,t),new ue(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new Os(this.currentPoint.clone(),new ue(e,t),new ue(n,i),new ue(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new zs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,s,a,o,c),this}absellipse(e,t,n,i,s,a,o,c){let l=new Er(e,t,n,i,s,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ai=class r extends Je{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ht(i,0,2*Math.PI);let s=[],a=[],o=[],c=[],l=[],h=1/t,d=new R,m=new ue,p=new R,f=new R,y=new R,u=0,v=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:u=e[_+1].x-e[_].x,v=e[_+1].y-e[_].y,p.x=1*v,p.y=-u,p.z=0*v,y.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:u=e[_+1].x-e[_].x,v=e[_+1].y-e[_].y,p.x=1*v,p.y=-u,p.z=0*v,f.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),c.push(p.x,p.y,p.z),y.copy(f)}for(let _=0;_<=t;_++){let g=n+_*h*i,S=Math.sin(g),M=Math.cos(g);for(let E=0;E<=e.length-1;E++){d.x=e[E].x*S,d.y=e[E].y,d.z=e[E].x*M,a.push(d.x,d.y,d.z),m.x=_/t,m.y=E/(e.length-1),o.push(m.x,m.y);let b=c[3*E+0]*S,T=c[3*E+1],P=c[3*E+0]*M;l.push(b,T,P)}}for(let _=0;_<t;_++)for(let g=0;g<e.length-1;g++){let S=g+_*e.length,M=S,E=S+e.length,b=S+e.length+1,T=S+1;s.push(M,E,T),s.push(b,T,E)}this.setIndex(s),this.setAttribute("position",new Ie(a,3)),this.setAttribute("uv",new Ie(o,2)),this.setAttribute("normal",new Ie(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},mo=class r extends ai{constructor(e=1,t=1,n=4,i=8){let s=new br;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Gt=class r extends Je{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new R,h=new ue;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,m=3;d<=t;d++,m+=3){let p=n+d/t*i;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[m]/e+1)/2,h.y=(a[m+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(o,3)),this.setAttribute("uv",new Ie(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},qe=class r extends Je{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],m=[],p=[],f=0,y=[],u=n/2,v=0;function _(g){let S=f,M=new ue,E=new R,b=0,T=g===!0?e:t,P=g===!0?1:-1;for(let U=1;U<=i;U++)d.push(0,u*P,0),m.push(0,P,0),p.push(.5,.5),f++;let L=f;for(let U=0;U<=i;U++){let w=U/i*c+o,B=Math.cos(w),k=Math.sin(w);E.x=T*k,E.y=u*P,E.z=T*B,d.push(E.x,E.y,E.z),m.push(0,P,0),M.x=.5*B+.5,M.y=.5*k*P+.5,p.push(M.x,M.y),f++}for(let U=0;U<i;U++){let w=S+U,B=L+U;g===!0?h.push(B,B+1,w):h.push(B+1,B,w),b+=3}l.addGroup(v,b,g===!0?1:2),v+=b}(function(){let g=new R,S=new R,M=0,E=(t-e)/n;for(let b=0;b<=s;b++){let T=[],P=b/s,L=P*(t-e)+e;for(let U=0;U<=i;U++){let w=U/i,B=w*c+o,k=Math.sin(B),Z=Math.cos(B);S.x=L*k,S.y=-P*n+u,S.z=L*Z,d.push(S.x,S.y,S.z),g.set(k,E,Z).normalize(),m.push(g.x,g.y,g.z),p.push(w,1-P),T.push(f++)}y.push(T)}for(let b=0;b<i;b++)for(let T=0;T<s;T++){let P=y[T][b],L=y[T+1][b],U=y[T+1][b+1],w=y[T][b+1];h.push(P,L,w),h.push(L,U,w),M+=6}l.addGroup(v,M,0),v+=M})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ie(d,3)),this.setAttribute("normal",new Ie(m,3)),this.setAttribute("uv",new Ie(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vt=class r extends qe{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},oi=class r extends Je{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(m,p,f,y){let u=y+1,v=[];for(let _=0;_<=u;_++){v[_]=[];let g=m.clone().lerp(f,_/u),S=p.clone().lerp(f,_/u),M=u-_;for(let E=0;E<=M;E++)v[_][E]=E===0&&_===u?g:g.clone().lerp(S,E/M)}for(let _=0;_<u;_++)for(let g=0;g<2*(u-_)-1;g++){let S=Math.floor(g/2);g%2==0?(c(v[_][S+1]),c(v[_+1][S]),c(v[_][S])):(c(v[_][S+1]),c(v[_+1][S+1]),c(v[_+1][S]))}}function c(m){s.push(m.x,m.y,m.z)}function l(m,p){let f=3*m;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(m,p,f,y){y<0&&m.x===1&&(a[p]=m.x-1),f.x===0&&f.z===0&&(a[p]=y/2/Math.PI+.5)}function d(m){return Math.atan2(m.z,-m.x)}(function(m){let p=new R,f=new R,y=new R;for(let u=0;u<t.length;u+=3)l(t[u+0],p),l(t[u+1],f),l(t[u+2],y),o(p,f,y,m)})(i),(function(m){let p=new R;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(m),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z})(n),(function(){let m=new R;for(let f=0;f<s.length;f+=3){m.x=s[f+0],m.y=s[f+1],m.z=s[f+2];let y=d(m)/2/Math.PI+.5,u=(p=m,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(y,1-u)}var p;(function(){let f=new R,y=new R,u=new R,v=new R,_=new ue,g=new ue,S=new ue;for(let M=0,E=0;M<s.length;M+=9,E+=6){f.set(s[M+0],s[M+1],s[M+2]),y.set(s[M+3],s[M+4],s[M+5]),u.set(s[M+6],s[M+7],s[M+8]),_.set(a[E+0],a[E+1]),g.set(a[E+2],a[E+3]),S.set(a[E+4],a[E+5]),v.copy(f).add(y).add(u).divideScalar(3);let b=d(v);h(_,E+0,f,b),h(g,E+2,y,b),h(S,E+4,u,b)}})(),(function(){for(let f=0;f<a.length;f+=6){let y=a[f+0],u=a[f+2],v=a[f+4],_=Math.max(y,u,v),g=Math.min(y,u,v);_>.9&&g<.1&&(y<.2&&(a[f+0]+=1),u<.2&&(a[f+2]+=1),v<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Ie(s,3)),this.setAttribute("normal",new Ie(s.slice(),3)),this.setAttribute("uv",new Ie(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},qi=class r extends oi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},os=new R,ls=new R,Oa=new R,cs=new ei,fo=class extends Je{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Bi*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),m={},p=[];for(let f=0;f<c;f+=3){a?(l[0]=a.getX(f),l[1]=a.getX(f+1),l[2]=a.getX(f+2)):(l[0]=f,l[1]=f+1,l[2]=f+2);let{a:y,b:u,c:v}=cs;if(y.fromBufferAttribute(o,l[0]),u.fromBufferAttribute(o,l[1]),v.fromBufferAttribute(o,l[2]),cs.getNormal(Oa),d[0]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,d[1]=`${Math.round(u.x*i)},${Math.round(u.y*i)},${Math.round(u.z*i)}`,d[2]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let _=0;_<3;_++){let g=(_+1)%3,S=d[_],M=d[g],E=cs[h[_]],b=cs[h[g]],T=`${S}_${M}`,P=`${M}_${S}`;P in m&&m[P]?(Oa.dot(m[P].normal)<=s&&(p.push(E.x,E.y,E.z),p.push(b.x,b.y,b.z)),m[P]=null):T in m||(m[T]={index0:l[_],index1:l[g],normal:Oa.clone()})}}for(let f in m)if(m[f]){let{index0:y,index1:u}=m[f];os.fromBufferAttribute(o,y),ls.fromBufferAttribute(o,u),p.push(os.x,os.y,os.z),p.push(ls.x,ls.y,ls.z)}this.setAttribute("position",new Ie(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},li=class extends br{constructor(e){super(e),this.uuid=ui(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new br().fromJSON(i))}return this}},cd=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=dc(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l,h,d,m,p;if(n&&(s=(function(f,y,u,v){let _=[],g,S,M,E,b;for(g=0,S=y.length;g<S;g++)M=y[g]*v,E=g<S-1?y[g+1]*v:f.length,b=dc(f,M,E,v,!1),b===b.next&&(b.steiner=!0),_.push(vd(b));for(_.sort(md),g=0;g<_.length;g++)u=fd(_[g],u);return u})(r,e,s,t)),r.length>80*t){o=l=r[0],c=h=r[1];for(let f=t;f<i;f+=t)d=r[f],m=r[f+1],d<o&&(o=d),m<c&&(c=m),d>l&&(l=d),m>h&&(h=m);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return Sr(s,a,t,o,c,p,0),a};function dc(r,e,t,n,i){let s,a;if(i===(function(o,c,l,h){let d=0;for(let m=c,p=l-h;m<l;m+=h)d+=(o[p]-o[m])*(o[m+1]+o[p+1]),p=m;return d})(r,e,t,n)>0)for(s=e;s<t;s+=n)a=pc(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=pc(s,r[s],r[s+1],a);return a&&Ys(a,a.next)&&(wr(a),a=a.next),a}function ci(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!Ys(n,n.next)&&it(n.prev,n,n.next)!==0)n=n.next;else{if(wr(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Sr(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(h,d,m,p){let f=h;do f.z===0&&(f.z=go(f.x,f.y,d,m,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(y){let u,v,_,g,S,M,E,b,T=1;do{for(v=y,y=null,S=null,M=0;v;){for(M++,_=v,E=0,u=0;u<T&&(E++,_=_.nextZ,_);u++);for(b=T;E>0||b>0&&_;)E!==0&&(b===0||!_||v.z<=_.z)?(g=v,v=v.nextZ,E--):(g=_,_=_.nextZ,b--),S?S.nextZ=g:y=g,g.prevZ=S,S=g;v=_}S.nextZ=null,T*=2}while(M>1)})(f)})(r,n,i,s);let o,c,l=r;for(;r.prev!==r.next;)if(o=r.prev,c=r.next,s?ud(r,n,i,s):hd(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(c.i/t|0),wr(r),r=c.next,l=c.next;else if((r=c)===l){a?a===1?Sr(r=dd(ci(r),e,t),e,t,n,i,s,2):a===2&&pd(r,e,t,n,i,s):Sr(ci(r),e,t,n,i,s,1);break}}function hd(r){let e=r.prev,t=r,n=r.next;if(it(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=i<s?i<a?i:a:s<a?s:a,d=o<c?o<l?o:l:c<l?c:l,m=i>s?i>a?i:a:s>a?s:a,p=o>c?o>l?o:l:c>l?c:l,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=m&&f.y>=d&&f.y<=p&&Oi(i,o,s,c,a,l,f.x,f.y)&&it(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function ud(r,e,t,n){let i=r.prev,s=r,a=r.next;if(it(i,s,a)>=0)return!1;let o=i.x,c=s.x,l=a.x,h=i.y,d=s.y,m=a.y,p=o<c?o<l?o:l:c<l?c:l,f=h<d?h<m?h:m:d<m?d:m,y=o>c?o>l?o:l:c>l?c:l,u=h>d?h>m?h:m:d>m?d:m,v=go(p,f,e,t,n),_=go(y,u,e,t,n),g=r.prevZ,S=r.nextZ;for(;g&&g.z>=v&&S&&S.z<=_;){if(g.x>=p&&g.x<=y&&g.y>=f&&g.y<=u&&g!==i&&g!==a&&Oi(o,h,c,d,l,m,g.x,g.y)&&it(g.prev,g,g.next)>=0||(g=g.prevZ,S.x>=p&&S.x<=y&&S.y>=f&&S.y<=u&&S!==i&&S!==a&&Oi(o,h,c,d,l,m,S.x,S.y)&&it(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;g&&g.z>=v;){if(g.x>=p&&g.x<=y&&g.y>=f&&g.y<=u&&g!==i&&g!==a&&Oi(o,h,c,d,l,m,g.x,g.y)&&it(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;S&&S.z<=_;){if(S.x>=p&&S.x<=y&&S.y>=f&&S.y<=u&&S!==i&&S!==a&&Oi(o,h,c,d,l,m,S.x,S.y)&&it(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function dd(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!Ys(i,s)&&Hc(i,n,n.next,s)&&Tr(i,s)&&Tr(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),wr(n),wr(n.next),n=r=s),n=n.next}while(n!==r);return ci(n)}function pd(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&yd(a,o)){let c=Fc(a,o);return a=ci(a,a.next),c=ci(c,c.next),Sr(a,e,t,n,i,s,0),void Sr(c,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function md(r,e){return r.x-e.x}function fd(r,e){let t=(function(i,s){let a,o=s,c=-1/0,l=i.x,h=i.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let u=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(u<=l&&u>c&&(c=u,a=o.x<o.next.x?o:o.next,u===l))return a}o=o.next}while(o!==s);if(!a)return null;let d=a,m=a.x,p=a.y,f,y=1/0;o=a;do l>=o.x&&o.x>=m&&l!==o.x&&Oi(h<p?l:c,h,m,p,h<p?c:l,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(l-o.x),Tr(o,i)&&(f<y||f===y&&(o.x>a.x||o.x===a.x&&gd(a,o)))&&(a=o,y=f)),o=o.next;while(o!==d);return a})(r,e);if(!t)return e;let n=Fc(t,r);return ci(n,n.next),ci(t,t.next)}function gd(r,e){return it(r.prev,r,e.prev)<0&&it(e.next,r,r.next)<0}function go(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function vd(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Oi(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function yd(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&Hc(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(Tr(r,e)&&Tr(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(it(r.prev,r,e.prev)||it(r,e.prev,e))||Ys(r,e)&&it(r.prev,r,r.next)>0&&it(e.prev,e,e.next)>0)}function it(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Ys(r,e){return r.x===e.x&&r.y===e.y}function Hc(r,e,t,n){let i=us(it(r,e,t)),s=us(it(r,e,n)),a=us(it(t,n,r)),o=us(it(t,n,e));return i!==s&&a!==o||!(i!==0||!hs(r,t,e))||!(s!==0||!hs(r,n,e))||!(a!==0||!hs(t,r,n))||!(o!==0||!hs(t,e,n))}function hs(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function us(r){return r>0?1:r<0?-1:0}function Tr(r,e){return it(r.prev,r,r.next)<0?it(r,e,r.next)>=0&&it(r,r.prev,e)>=0:it(r,e,r.prev)<0||it(r,r.next,e)<0}function Fc(r,e){let t=new vo(r.i,r.x,r.y),n=new vo(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function pc(r,e,t,n){let i=new vo(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function wr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function vo(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var On=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];mc(e),fc(n,e);let a=e.length;t.forEach(mc);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,fc(n,t[c]);let o=cd(n,i);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function mc(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function fc(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Yi=class r extends Je{constructor(e=new li([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,c=e.length;o<c;o++)a(e[o]);function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,m=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,u=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:_d,g,S,M,E,b,T=!1;v&&(g=v.getSpacedPoints(h),T=!0,m=!1,S=v.computeFrenetFrames(h,!1),M=new R,E=new R,b=new R),m||(u=0,p=0,f=0,y=0);let P=o.extractPoints(l),L=P.shape,U=P.holes;if(!On.isClockWise(L)){L=L.reverse();for(let W=0,X=U.length;W<X;W++){let K=U[W];On.isClockWise(K)&&(U[W]=K.reverse())}}let w=On.triangulateShape(L,U),B=L;for(let W=0,X=U.length;W<X;W++){let K=U[W];L=L.concat(K)}function k(W,X,K){return X||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(X,K)}let Z=L.length,he=w.length;function z(W,X,K){let ne,ie,C,ce=W.x-X.x,J=W.y-X.y,Q=K.x-W.x,de=K.y-W.y,_e=ce*ce+J*J,Ee=ce*de-J*Q;if(Math.abs(Ee)>Number.EPSILON){let Re=Math.sqrt(_e),Ue=Math.sqrt(Q*Q+de*de),we=X.x-J/Re,Ce=X.y+ce/Re,Be=((K.x-de/Ue-we)*de-(K.y+Q/Ue-Ce)*Q)/(ce*de-J*Q);ne=we+ce*Be-W.x,ie=Ce+J*Be-W.y;let Ze=ne*ne+ie*ie;if(Ze<=2)return new ue(ne,ie);C=Math.sqrt(Ze/2)}else{let Re=!1;ce>Number.EPSILON?Q>Number.EPSILON&&(Re=!0):ce<-Number.EPSILON?Q<-Number.EPSILON&&(Re=!0):Math.sign(J)===Math.sign(de)&&(Re=!0),Re?(ne=-J,ie=ce,C=Math.sqrt(_e)):(ne=ce,ie=J,C=Math.sqrt(_e/2))}return new ue(ne/C,ie/C)}let H=[];for(let W=0,X=B.length,K=X-1,ne=W+1;W<X;W++,K++,ne++)K===X&&(K=0),ne===X&&(ne=0),H[W]=z(B[W],B[K],B[ne]);let j=[],G,$=H.concat();for(let W=0,X=U.length;W<X;W++){let K=U[W];G=[];for(let ne=0,ie=K.length,C=ie-1,ce=ne+1;ne<ie;ne++,C++,ce++)C===ie&&(C=0),ce===ie&&(ce=0),G[ne]=z(K[ne],K[C],K[ce]);j.push(G),$=$.concat(G)}for(let W=0;W<u;W++){let X=W/u,K=p*Math.cos(X*Math.PI/2),ne=f*Math.sin(X*Math.PI/2)+y;for(let ie=0,C=B.length;ie<C;ie++){let ce=k(B[ie],H[ie],ne);A(ce.x,ce.y,-K)}for(let ie=0,C=U.length;ie<C;ie++){let ce=U[ie];G=j[ie];for(let J=0,Q=ce.length;J<Q;J++){let de=k(ce[J],G[J],ne);A(de.x,de.y,-K)}}}let pe=f+y;for(let W=0;W<Z;W++){let X=m?k(L[W],$[W],pe):L[W];T?(E.copy(S.normals[0]).multiplyScalar(X.x),M.copy(S.binormals[0]).multiplyScalar(X.y),b.copy(g[0]).add(E).add(M),A(b.x,b.y,b.z)):A(X.x,X.y,0)}for(let W=1;W<=h;W++)for(let X=0;X<Z;X++){let K=m?k(L[X],$[X],pe):L[X];T?(E.copy(S.normals[W]).multiplyScalar(K.x),M.copy(S.binormals[W]).multiplyScalar(K.y),b.copy(g[W]).add(E).add(M),A(b.x,b.y,b.z)):A(K.x,K.y,d/h*W)}for(let W=u-1;W>=0;W--){let X=W/u,K=p*Math.cos(X*Math.PI/2),ne=f*Math.sin(X*Math.PI/2)+y;for(let ie=0,C=B.length;ie<C;ie++){let ce=k(B[ie],H[ie],ne);A(ce.x,ce.y,d+K)}for(let ie=0,C=U.length;ie<C;ie++){let ce=U[ie];G=j[ie];for(let J=0,Q=ce.length;J<Q;J++){let de=k(ce[J],G[J],ne);T?A(de.x,de.y+g[h-1].y,g[h-1].x+K):A(de.x,de.y,d+K)}}}function I(W,X){let K=W.length;for(;--K>=0;){let ne=K,ie=K-1;ie<0&&(ie=W.length-1);for(let C=0,ce=h+2*u;C<ce;C++){let J=Z*C,Q=Z*(C+1);se(X+ne+J,X+ie+J,X+ie+Q,X+ne+Q)}}}function A(W,X,K){c.push(W),c.push(X),c.push(K)}function q(W,X,K){F(W),F(X),F(K);let ne=i.length/3,ie=_.generateTopUV(n,i,ne-3,ne-2,ne-1);te(ie[0]),te(ie[1]),te(ie[2])}function se(W,X,K,ne){F(W),F(X),F(ne),F(X),F(K),F(ne);let ie=i.length/3,C=_.generateSideWallUV(n,i,ie-6,ie-3,ie-2,ie-1);te(C[0]),te(C[1]),te(C[3]),te(C[1]),te(C[2]),te(C[3])}function F(W){i.push(c[3*W+0]),i.push(c[3*W+1]),i.push(c[3*W+2])}function te(W){s.push(W.x),s.push(W.y)}(function(){let W=i.length/3;if(m){let X=0,K=Z*X;for(let ne=0;ne<he;ne++){let ie=w[ne];q(ie[2]+K,ie[1]+K,ie[0]+K)}X=h+2*u,K=Z*X;for(let ne=0;ne<he;ne++){let ie=w[ne];q(ie[0]+K,ie[1]+K,ie[2]+K)}}else{for(let X=0;X<he;X++){let K=w[X];q(K[2],K[1],K[0])}for(let X=0;X<he;X++){let K=w[X];q(K[0]+Z*h,K[1]+Z*h,K[2]+Z*h)}}n.addGroup(W,i.length/3-W,0)})(),(function(){let W=i.length/3,X=0;I(B,X),X+=B.length;for(let K=0,ne=U.length;K<ne;K++){let ie=U[K];I(ie,X),X+=ie.length}n.addGroup(W,i.length/3-W,1)})()}this.setAttribute("position",new Ie(i,3)),this.setAttribute("uv",new Ie(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Gs[i.type]().fromJSON(i)),new r(n,e.options)}},_d={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],c=e[3*n+1],l=e[3*i],h=e[3*i+1];return[new ue(s,a),new ue(o,c),new ue(l,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*n],h=e[3*n+1],d=e[3*n+2],m=e[3*i],p=e[3*i+1],f=e[3*i+2],y=e[3*s],u=e[3*s+1],v=e[3*s+2];return Math.abs(o-h)<Math.abs(a-l)?[new ue(a,1-c),new ue(l,1-d),new ue(m,1-f),new ue(y,1-v)]:[new ue(o,1-c),new ue(h,1-d),new ue(p,1-f),new ue(u,1-v)]}},Zi=class r extends oi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Rr=class r extends oi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ar=class r extends Je{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],c=[],l=[],h=[],d=e,m=(t-e)/(i=Math.max(1,i)),p=new R,f=new ue;for(let y=0;y<=i;y++){for(let u=0;u<=n;u++){let v=s+u/n*a;p.x=d*Math.cos(v),p.y=d*Math.sin(v),c.push(p.x,p.y,p.z),l.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}d+=m}for(let y=0;y<i;y++){let u=y*(n+1);for(let v=0;v<n;v++){let _=v+u,g=_,S=_+n+1,M=_+n+2,E=_+1;o.push(g,S,E),o.push(S,M,E)}}this.setIndex(o),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(l,3)),this.setAttribute("uv",new Ie(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},yo=class r extends Je{constructor(e=new li([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let d=i.length/3,m=h.extractPoints(t),p=m.shape,f=m.holes;On.isClockWise(p)===!1&&(p=p.reverse());for(let u=0,v=f.length;u<v;u++){let _=f[u];On.isClockWise(_)===!0&&(f[u]=_.reverse())}let y=On.triangulateShape(p,f);for(let u=0,v=f.length;u<v;u++){let _=f[u];p=p.concat(_)}for(let u=0,v=p.length;u<v;u++){let _=p[u];i.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let u=0,v=y.length;u<v;u++){let _=y[u],g=_[0]+d,S=_[1]+d,M=_[2]+d;n.push(g,S,M),c+=3}}this.setIndex(n),this.setAttribute("position",new Ie(i,3)),this.setAttribute("normal",new Ie(s,3)),this.setAttribute("uv",new Ie(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},pt=class r extends Je{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new R,m=new R,p=[],f=[],y=[],u=[];for(let v=0;v<=n;v++){let _=[],g=v/n,S=0;v===0&&a===0?S=.5/t:v===n&&c===Math.PI&&(S=-.5/t);for(let M=0;M<=t;M++){let E=M/t;d.x=-e*Math.cos(i+E*s)*Math.sin(a+g*o),d.y=e*Math.cos(a+g*o),d.z=e*Math.sin(i+E*s)*Math.sin(a+g*o),f.push(d.x,d.y,d.z),m.copy(d).normalize(),y.push(m.x,m.y,m.z),u.push(E+S,1-g),_.push(l++)}h.push(_)}for(let v=0;v<n;v++)for(let _=0;_<t;_++){let g=h[v][_+1],S=h[v][_],M=h[v+1][_],E=h[v+1][_+1];(v!==0||a>0)&&p.push(g,S,E),(v!==n-1||c<Math.PI)&&p.push(S,M,E)}this.setIndex(p),this.setAttribute("position",new Ie(f,3)),this.setAttribute("normal",new Ie(y,3)),this.setAttribute("uv",new Ie(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},_o=class r extends oi{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},cn=class r extends Je{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],c=[],l=[],h=new R,d=new R,m=new R;for(let p=0;p<=n;p++)for(let f=0;f<=i;f++){let y=f/i*s,u=p/n*Math.PI*2;d.x=(e+t*Math.cos(u))*Math.cos(y),d.y=(e+t*Math.cos(u))*Math.sin(y),d.z=t*Math.sin(u),o.push(d.x,d.y,d.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),m.subVectors(d,h).normalize(),c.push(m.x,m.y,m.z),l.push(f/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=i;f++){let y=(i+1)*p+f-1,u=(i+1)*(p-1)+f-1,v=(i+1)*(p-1)+f,_=(i+1)*p+f;a.push(y,u,_),a.push(u,v,_)}this.setIndex(a),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},xo=class r extends Je{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],c=[],l=[],h=[],d=new R,m=new R,p=new R,f=new R,y=new R,u=new R,v=new R;for(let g=0;g<=n;++g){let S=g/n*s*Math.PI*2;_(S,s,a,e,p),_(S+.01,s,a,e,f),u.subVectors(f,p),v.addVectors(f,p),y.crossVectors(u,v),v.crossVectors(y,u),y.normalize(),v.normalize();for(let M=0;M<=i;++M){let E=M/i*Math.PI*2,b=-t*Math.cos(E),T=t*Math.sin(E);d.x=p.x+(b*v.x+T*y.x),d.y=p.y+(b*v.y+T*y.y),d.z=p.z+(b*v.z+T*y.z),c.push(d.x,d.y,d.z),m.subVectors(d,p).normalize(),l.push(m.x,m.y,m.z),h.push(g/n),h.push(M/i)}}for(let g=1;g<=n;g++)for(let S=1;S<=i;S++){let M=(i+1)*(g-1)+(S-1),E=(i+1)*g+(S-1),b=(i+1)*g+S,T=(i+1)*(g-1)+S;o.push(M,E,T),o.push(E,b,T)}function _(g,S,M,E,b){let T=Math.cos(g),P=Math.sin(g),L=M/S*g,U=Math.cos(L);b.x=E*(2+U)*.5*T,b.y=E*(2+U)*P*.5,b.z=E*Math.sin(L)*.5}this.setIndex(o),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(l,3)),this.setAttribute("uv",new Ie(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},hi=class r extends Je{constructor(e=new Fs(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,c=new R,l=new ue,h=new R,d=[],m=[],p=[],f=[];function y(u){h=e.getPointAt(u/t,h);let v=a.normals[u],_=a.binormals[u];for(let g=0;g<=i;g++){let S=g/i*Math.PI*2,M=Math.sin(S),E=-Math.cos(S);c.x=E*v.x+M*_.x,c.y=E*v.y+M*_.y,c.z=E*v.z+M*_.z,c.normalize(),m.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}(function(){for(let u=0;u<t;u++)y(u);y(s===!1?t:0),(function(){for(let u=0;u<=t;u++)for(let v=0;v<=i;v++)l.x=u/t,l.y=v/i,p.push(l.x,l.y)})(),(function(){for(let u=1;u<=t;u++)for(let v=1;v<=i;v++){let _=(i+1)*(u-1)+(v-1),g=(i+1)*u+(v-1),S=(i+1)*u+v,M=(i+1)*(u-1)+v;f.push(_,g,M),f.push(g,S,M)}})()})(),this.setIndex(f),this.setAttribute("position",new Ie(d,3)),this.setAttribute("normal",new Ie(m,3)),this.setAttribute("uv",new Ie(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Gs[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Mo=class extends Je{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new R,s=new R;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let d=c[l],m=d.start;for(let p=m,f=m+d.count;p<f;p+=3)for(let y=0;y<3;y++){let u=o.getX(p+y),v=o.getX(p+(y+1)%3);i.fromBufferAttribute(a,u),s.fromBufferAttribute(a,v),gc(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,d=3*o+(l+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,d),gc(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ie(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function gc(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var Dp=Object.freeze({__proto__:null,BoxGeometry:Ae,CapsuleGeometry:mo,CircleGeometry:Gt,ConeGeometry:Vt,CylinderGeometry:qe,DodecahedronGeometry:qi,EdgesGeometry:fo,ExtrudeGeometry:Yi,IcosahedronGeometry:Zi,LatheGeometry:ai,OctahedronGeometry:Rr,PlaneGeometry:ln,PolyhedronGeometry:oi,RingGeometry:Ar,ShapeGeometry:yo,SphereGeometry:pt,TetrahedronGeometry:_o,TorusGeometry:cn,TorusKnotGeometry:xo,TubeGeometry:hi,WireframeGeometry:Mo});var at=class extends Sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wn=class extends at{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Vs=class extends Sn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Pe(16777215),this.specular=new Pe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ws,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Oe=class extends Sn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ws,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ds(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function xd(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var $i=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Eo=class extends $i{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xl,endingEnd:xl}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ml:s=e,o=2*t-n;break;case El:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ml:a=e,c=2*n-t;break;case El:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=.5*(n-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,p=this._weightNext,f=(n-t)/(i-t),y=f*f,u=y*f,v=-m*u+2*m*y-m*f,_=(1+m)*u+(-1.5-2*m)*y+(-.5+m)*f+1,g=(-1-p)*u+(1.5+p)*y+.5*f,S=p*u-p*y;for(let M=0;M!==o;++M)s[M]=v*a[h+M]+_*a[l+M]+g*a[c+M]+S*a[d+M];return s}},bo=class extends $i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),d=1-h;for(let m=0;m!==o;++m)s[m]=a[l+m]*d+a[c+m]*h;return s}},So=class extends $i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Jt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ds(t,this.TimeBufferType),this.values=ds(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ds(e.times,Array),values:ds(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new So(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Eo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ms:t=this.InterpolantFactoryMethodDiscrete;break;case fs:t=this.InterpolantFactoryMethodLinear;break;case ha:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ms;case this.InterpolantFactoryMethodLinear:return fs;case this.InterpolantFactoryMethodSmooth:return ha}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&xd(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ha,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(i)c=!0;else{let h=o*n,d=h-n,m=h+n;for(let p=0;p!==n;++p){let f=t[h+p];if(f!==t[d+p]||f!==t[m+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let m=0;m!==n;++m)t[d+m]=t[h+m]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Jt.prototype.TimeBufferType=Float32Array,Jt.prototype.ValueBufferType=Float32Array,Jt.prototype.DefaultInterpolation=fs;var Jn=class extends Jt{};Jn.prototype.ValueTypeName="bool",Jn.prototype.ValueBufferType=Array,Jn.prototype.DefaultInterpolation=ms,Jn.prototype.InterpolantFactoryMethodLinear=void 0,Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends Jt{};To.prototype.ValueTypeName="color";var wo=class extends Jt{};wo.prototype.ValueTypeName="number";var Ro=class extends $i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)on.slerpFlat(s,0,a,l-o,a,l,c);return s}},yr=class extends Jt{InterpolantFactoryMethodLinear(e){return new Ro(this.times,this.values,this.getValueSize(),e)}};yr.prototype.ValueTypeName="quaternion",yr.prototype.DefaultInterpolation=fs,yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Qn=class extends Jt{};Qn.prototype.ValueTypeName="string",Qn.prototype.ValueBufferType=Array,Qn.prototype.DefaultInterpolation=ms,Qn.prototype.InterpolantFactoryMethodLinear=void 0,Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends Jt{};Ao.prototype.ValueTypeName="vector";var Co=class{constructor(e,t,n){let i=this,s,a=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){c++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,c),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,c),o===c&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,m=l.length;d<m;d+=2){let p=l[d],f=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},Md=new Co,Po=class{constructor(e){this.manager=e!==void 0?e:Md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,s){n.load(e,i,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Po.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cr=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},ks=class extends Cr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ba=new Ve,vc=new R,yc=new R,Lo=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ji,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;vc.setFromMatrixPosition(e.matrixWorld),t.position.copy(vc),yc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yc),t.updateMatrixWorld(),Ba.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ba),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ba)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Up=new Ve,Np=new R,Op=new R;var Io=class extends Lo{constructor(){super(new Ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hn=class extends Cr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new Io}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Pr=class extends Cr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Bp=new Ve,Hp=new Ve,Fp=new Ve;var zp=new R,Gp=new on,Vp=new R,kp=new R;var Wp=new R,Xp=new on,jp=new R,qp=new R;var Bo="\\[\\]\\.:\\/",Ed=new RegExp("["+Bo+"]","g"),Ha="[^"+Bo+"]",bd="[^"+Bo.replace("\\.","")+"]",Sd=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Ha)+/(WCOD+)?/.source.replace("WCOD",bd)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ha)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ha)+"$"),Td=["material","materials","bones","map"],nt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ed,"")}static parseTrackName(e){let t=Sd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Td.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nt.Composite=class{constructor(r,e,t){let n=t||nt.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},nt.prototype.GetterByBindingType=[nt.prototype._getValue_direct,nt.prototype._getValue_array,nt.prototype._getValue_arrayElement,nt.prototype._getValue_toArray],nt.prototype.SetterByBindingTypeAndVersioning=[[nt.prototype._setValue_direct,nt.prototype._setValue_direct_setNeedsUpdate,nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_array,nt.prototype._setValue_array_setNeedsUpdate,nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_arrayElement,nt.prototype._setValue_arrayElement_setNeedsUpdate,nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_fromArray,nt.prototype._setValue_fromArray_setNeedsUpdate,nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yp=new Float32Array(1);var Zp=new ue;var $p=new R,Kp=new R;var Jp=new R;var Qp=new R,em=new Ve,tm=new Ve;var nm=new R,im=new Pe,rm=new Pe;var sm=new R,am=new R,om=new R;var lm=new R,cm=new Mr;var hm=new Qt;var um=new R;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var zn={coral:{id:"coral",name:"\u{1F334} \u73CA\u745A\u6D77\u7063\u74B0\u9053",subtitle:"\u6D77\u5CB8 S \u5F4E \xB7 \u8DE8\u6D77\u7ACB\u4EA4\u6A4B \xB7 \u96D9\u91CD\u9AEE\u593E",laps:2,halfWidth:10,skyColor:6010352,fogColor:10147061,fogNear:110,fogFar:360,roadColor:3093819,shoulderColorA:14870768,shoulderColorB:14251782,groundColor:15127459,waterColor:813972,waypoints:[[0,0,0],[0,0,-76],[38,0,-134],[108,0,-142],[168,0,-104],[172,0,-48],[126,0,-28],[126,0,-4],[168,0,22],[196,3.6,72],[146,7.6,108],[78,7.6,72],[24,2.2,42],[-26,0,74],[22,0,126],[92,0,118],[126,0,166],[64,0,198],[-14,0,168],[-62,0,104],[-42,0,42]],boostPadsS:[.09,.36,.62,.87],itemRowsS:[.05,.24,.46,.66,.84],ramps:[{sStart:.41,sEnd:.44,launchVy:11}],shortcutSpecs:[{sStart:.06,sEnd:.167,side:1,width:5.4,boost:!0}]},volcano:{id:"volcano",name:"\u{1F30B} \u706B\u5C71\u9AEE\u593E\u5F4E",subtitle:"\u4E09\u9023\u9AEE\u593E\u5F4E \xB7 \u7194\u5CA9\u98DB\u8E8D \xB7 \u6377\u5F91\u5929\u6A4B",laps:2,halfWidth:9.2,skyColor:2298898,fogColor:4005400,fogNear:90,fogFar:320,roadColor:2500134,shoulderColorA:14251782,shoulderColorB:1841431,groundColor:2826526,waterColor:12730636,waypoints:[[0,0,0],[0,0,-72],[48,0,-128],[112,0,-132],[130,0,-96],[78,0,-68],[74,0,-40],[124,0,-24],[172,0,-6],[174,0,36],[124,0,50],[122,0,76],[168,0,102],[126,5.6,144],[68,1.4,164],[18,0,120],[-26,0,158],[-86,0,136],[-98,0,74],[-52,0,44],[-32,0,26]],boostPadsS:[.11,.44,.69,.9],itemRowsS:[.08,.27,.49,.7,.88],ramps:[{sStart:.56,sEnd:.6,launchVy:14.5}],shortcutSpecs:[{sStart:.307,sEnd:.5,side:1,width:5,boost:!0}]},sakura:{id:"sakura",name:"\u{1F338} \u6AFB\u82B1\u96D9\u9023\u9AEE\u593E",subtitle:"8\u5B57\u7ACB\u4EA4\u6A4B \xB7 \u56DB\u9023 S \u5F4E \xB7 \u96D9\u9023\u9AEE\u593E",laps:2,halfWidth:9.4,skyColor:9356796,fogColor:13624055,fogNear:105,fogFar:360,roadColor:3621201,shoulderColorA:16020150,shoulderColorB:16317180,groundColor:5078079,waterColor:1929125,waypoints:[[0,0,0],[0,0,-76],[52,0,-134],[124,0,-124],[118,0,-76],[74,0,-60],[82,0,-32],[142,0,-34],[204,0,-82],[246,0,-30],[214,3.5,28],[152,7.6,56],[88,7.2,34],[38,1.8,66],[82,0,114],[148,0,98],[182,0,146],[118,0,182],[54,0,144],[-6,0,168],[-68,0,126],[-76,0,58],[-36,0,26]],boostPadsS:[.08,.34,.59,.84],itemRowsS:[.06,.22,.43,.65,.85],ramps:[{sStart:.47,sEnd:.51,launchVy:13.5}],shortcutSpecs:[{sStart:.153,sEnd:.333,side:-1,width:5.2,boost:!0}]},neon:{id:"neon",name:"\u{1F303} \u9713\u8679\u90FD\u6703\u9AD8\u901F",subtitle:"\u9AD8\u67B6\u8FF4\u65CB \xB7 \u9023\u7E8C\u76F4\u89D2\u7529\u5C3E \xB7 \u96D9\u8DF3\u53F0",laps:2,halfWidth:9.4,skyColor:988970,fogColor:1973067,fogNear:90,fogFar:320,roadColor:1976635,shoulderColorA:2282478,shoulderColorB:15235577,groundColor:988970,waterColor:3223169,waypoints:[[0,0,0],[0,0,-94],[66,0,-138],[154,0,-138],[172,4.2,-78],[226,7.6,-36],[228,4,28],[172,0,52],[164,0,108],[216,0,128],[208,0,166],[168,0,186],[98,4.5,164],[42,0,144],[-14,0,158],[-68,0,118],[-38,0,66],[-64,0,26]],boostPadsS:[.07,.27,.49,.7,.9],itemRowsS:[.06,.21,.42,.63,.85],ramps:[{sStart:.28,sEnd:.32,launchVy:13.5},{sStart:.69,sEnd:.73,launchVy:13.5}],shortcutSpecs:[{sStart:.733,sEnd:.907,side:1,width:5.2,boost:!0}]},highway:{id:"highway",name:"\u{1F6E3}\uFE0F \u57CE\u93AE\u9AD8\u901F\u516C\u8DEF",subtitle:"\u8DD1\u8DD1\u7D93\u5178\u5FA9\u523B \xB7 \u9AD8\u4F4E\u8D77\u4F0F\u9AD8\u67B6 \xB7 \u96D9\u9023\u9AEE\u593E",laps:2,halfWidth:10.2,skyColor:4172277,fogColor:11459833,fogNear:120,fogFar:390,roadColor:3819353,shoulderColorA:16436245,shoulderColorB:1976635,groundColor:5677894,waterColor:1929400,waypoints:[[-80,0,120],[10,0,120],[82,0,120],[114,.8,102],[116,2.4,62],[136,3.8,44],[136,4.4,18],[116,4.6,2],[116,5,-68],[90,5.2,-96],[64,4,-68],[64,2.2,-34],[38,1.6,-10],[14,2.8,-34],[14,6.2,-108],[-8,7.8,-118],[-62,7.8,-118],[-82,8.6,-134],[-124,8.6,-134],[-132,7.2,-108],[-132,4.2,-56],[-170,2.2,-38],[-172,.8,4],[-132,0,22],[-132,0,96],[-112,0,120]],boostPadsS:[.05,.42,.56,.86],itemRowsS:[.04,.22,.44,.68,.88],ramps:[],shortcutSpecs:[]}};function Ho(r){let e=zn[r]||zn.coral,t=e.waypoints.map(([M,E,b])=>new R(M,E,b)),n=new zt(t,!0,"centripetal"),i=900,s=[],a=1/0,o=-1/0,c=1/0,l=-1/0;for(let M=0;M<i;M++){let E=M/i,b=n.getPointAt(E);b.y<0&&(b.y=0);let T=n.getTangentAt(E).normalize(),P=new R(-T.z,0,T.x).normalize();b.x<a&&(a=b.x),b.x>o&&(o=b.x),b.z<c&&(c=b.z),b.z>l&&(l=b.z),s.push({idx:M,s:E,point:b,tangent:T,normal:P,halfWidth:e.halfWidth,curvature:0})}for(let M=0;M<i;M++){let E=s[(M-4+i)%i],b=s[(M+4)%i],T=E.tangent.x*b.tangent.z-E.tangent.z*b.tangent.x,P=mt.clamp(E.tangent.dot(b.tangent),-1,1),L=Math.acos(P);s[M].curvature=(T>=0?1:-1)*L}let h=n.getLength(),d=e.boostPadsS.map(M=>{let E=Math.floor(M*i)%i,b=s[E];return{s:M,idx:E,pos:b.point.clone(),tangent:b.tangent.clone(),normal:b.normal.clone(),radius:4}}),m=[];e.itemRowsS&&e.itemRowsS.forEach(M=>{let E=Math.floor(M*i)%i,b=s[E];[-3.6,0,3.6].forEach((T,P)=>{let L=b.point.clone().addScaledVector(b.normal,T);L.y+=1.05,m.push({id:`ib_${E}_${P}`,s:M,pos:L,respawnTimer:0,active:!0})})});let p=22,f={minX:a-p,maxX:o+p,minZ:c-p,maxZ:l+p,spanX:o-a+p*2,spanZ:l-c+p*2};function y(M,E,b=-1){let T=0,P=1/0;if(b>=0&&b<i){for(let Z=-55;Z<=55;Z++){let he=(b+Z+i)%i,z=s[he].point,H=M-z.x,j=E-z.z,G=H*H+j*j;G<P&&(P=G,T=he)}if(P>400){P=1/0;for(let Z=0;Z<i;Z++){let he=s[Z].point,z=M-he.x,H=E-he.z,j=z*z+H*H;j<P&&(P=j,T=Z)}}}else for(let k=0;k<i;k++){let Z=s[k].point,he=M-Z.x,z=E-Z.z,H=he*he+z*z;H<P&&(P=H,T=k)}let L=s[T],U=M-L.point.x,w=E-L.point.z,B=U*L.normal.x+w*L.normal.z;return{idx:T,s:L.s,point:L.point,tangent:L.tangent,normal:L.normal,lateral:B,distSq:P,halfWidth:L.halfWidth,height:L.point.y,curvature:L.curvature}}let u=(e.shortcutSpecs||[]).map(M=>{let E=Math.floor(M.sStart*i)%i,b=Math.floor(M.sEnd*i)%i,T=s[E],P=s[b],L=T.point.clone().addScaledVector(T.normal,M.side*(T.halfWidth-1.2)),U=P.point.clone().addScaledVector(P.normal,M.side*(P.halfWidth-1.2));return L.y+=.05,U.y+=.05,{start:L,end:U,width:M.width||4.8,boost:!!M.boost}});function v(M,E,b){let T=M.end.x-M.start.x,P=M.end.z-M.start.z,L=T*T+P*P;if(L<.01)return null;let U=Math.sqrt(L),w=T/U,B=P/U,k=-B,Z=w,he=E-M.start.x,z=b-M.start.z,H=(he*T+z*P)/L,j=he*k+z*Z;return{sc:M,t:H,lateral:j,tx:w,tz:B,nx:k,nz:Z,len:U}}function _(M,E,b=-1){if(u.length===0)return null;if(b>=0&&b<u.length){let T=v(u[b],M,E);return T&&(T.idx=b),T}for(let T=0;T<u.length;T++){let P=v(u[T],M,E);if(P&&P.t>=-.02&&P.t<=1.02&&Math.abs(P.lateral)<=P.sc.width*.58)return P.idx=T,P}return null}function g(M,E){let b=_(M,E,-1);return b?b.sc:null}function S(M,E=4){let b=Math.floor(M/2),T=M%2,L=((-.012-b*.013)%1+1)%1,U=Math.floor(L*i)%i,w=s[U],B=(T===0?-2.4:2.4)*(E>4?.9:1),k=w.point.clone().addScaledVector(w.normal,B),Z=Math.atan2(w.tangent.x,w.tangent.z);return{pos:k,yaw:Z,idx:U,s:L}}return{cfg:e,curve:n,samples:s,sampleCount:i,totalLength:h,boostPads:d,itemBoxes:m,shortcuts:u,bounds:f,projectPoint:y,getShortcutInfo:_,isOnShortcut:g,getStartTransform:S}}var Qe={baseMaxSpeed:31.5,accel:27,brakeDecel:38,drag:.985,steerRate:1.34,driftSteerRate:2.35,driftGripRate:2.65,driftCounterGripRate:1.75,normalGripRate:11.5,maxSlipRad:.78,miniTurboSpeedBonus:9,miniTurboDuration:1,nitroSpeedBonus:12.5,nitroDuration:2.4,teamNitroSpeedBonus:14.8,teamNitroDuration:3.2,boostPadSpeedBonus:11.5,boostPadDuration:1.15,gravity:32};function Fo(r){for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return r}function zc(r,e,t){return r+Fo(e-r)*Math.min(1,Math.max(0,t))}function Lr({id:r,name:e,kartId:t="formula",isPlayer:n=!1,isAI:i=!1,color:s=3718648,accentColor:a=16707722,startTransform:o,skill:c=1,mode:l="speed",team:h=null}){return{id:r,name:e,kartId:t,isPlayer:n,isAI:i,color:s,accentColor:a,skill:c,mode:l,team:h,pos:o.pos.clone(),vel:new R,yaw:o.yaw,moveYaw:o.yaw,vy:0,grounded:!0,speed:0,steerInput:0,smoothSteer:0,brakeHeld:!1,driftHeld:!1,isDrifting:!1,driftDir:0,driftCharge:0,driftTime:0,slipAngle:0,wheelSpin:0,wheelSteer:0,nitroGauge:0,nitroQueue:l==="speed"?["normal"]:[],nitroSlots:l==="speed"?1:0,itemSlots:[],miniTurboWindow:0,miniTurboTimer:0,nitroTimer:0,isTeamNitro:!1,boostPadTimer:0,shieldTimer:0,spinTimer:0,bubbleTimer:0,invulnTimer:0,trackIdx:o.idx,s:o.s,lastS:o.s,checkpointMask:0,lap:1,finished:!1,finishTimeMs:0,totalProgress:o.s,rank:1,onRampBoosted:!1,_activeShortcut:-1}}function zo(r){return r.miniTurboWindow<=0?!1:(r.miniTurboWindow=0,r.miniTurboTimer=Qe.miniTurboDuration,r.speed=Math.max(r.speed,Qe.baseMaxSpeed*r.skill+Qe.miniTurboSpeedBonus*.75),!0)}function Ji(r,e="normal"){let t=e==="team";r.isTeamNitro=t,r.nitroTimer=t?Qe.teamNitroDuration:Qe.nitroDuration;let n=t?Qe.teamNitroSpeedBonus:Qe.nitroSpeedBonus;return r.speed=Math.max(r.speed,Qe.baseMaxSpeed*r.skill+n*.7),!0}function Gc(r,e){let t=e.projectPoint(r.pos.x,r.pos.z,r.trackIdx);r.pos.copy(t.point),r.pos.y+=.35,r.yaw=Math.atan2(t.tangent.x,t.tangent.z),r.moveYaw=r.yaw,r.vel.set(0,0,0),r.vy=0,r.grounded=!0,r.speed=12,r.isDrifting=!1,r.driftDir=0,r.driftCharge=0,r.driftTime=0,r.slipAngle=0,r._activeShortcut=-1,r.spinTimer=0,r.bubbleTimer=0,r.invulnTimer=1}function Vc(r,e,t,n={}){let{autoMiniTurbo:i=!1,raceStarted:s=!1,totalLaps:a=2,elapsedMs:o=0,onEvent:c}=n;if(r.miniTurboWindow>0&&(r.miniTurboWindow=Math.max(0,r.miniTurboWindow-t)),r.miniTurboTimer>0&&(r.miniTurboTimer=Math.max(0,r.miniTurboTimer-t)),r.nitroTimer>0&&(r.nitroTimer=Math.max(0,r.nitroTimer-t),r.nitroTimer===0&&(r.isTeamNitro=!1)),r.boostPadTimer>0&&(r.boostPadTimer=Math.max(0,r.boostPadTimer-t)),r.shieldTimer>0&&(r.shieldTimer=Math.max(0,r.shieldTimer-t)),r.invulnTimer>0&&(r.invulnTimer=Math.max(0,r.invulnTimer-t)),!s){r.speed=0;return}let l=r.spinTimer>0,h=r.bubbleTimer>0;l&&(r.spinTimer=Math.max(0,r.spinTimer-t),r.slipAngle+=t*14,r.speed*=Math.pow(.2,t),r.isDrifting=!1),h&&(r.bubbleTimer=Math.max(0,r.bubbleTimer-t),r.speed*=Math.pow(.35,t),r.isDrifting=!1);let d=Qe.baseMaxSpeed*(r.isAI?r.skill:1);if(r.nitroTimer>0?d+=r.isTeamNitro?Qe.teamNitroSpeedBonus:Qe.nitroSpeedBonus:r.boostPadTimer>0?d+=Qe.boostPadSpeedBonus:r.miniTurboTimer>0&&(d+=Qe.miniTurboSpeedBonus),r.isDrifting&&(d*=.94),h&&(d*=.45),!l&&!h)if(r.brakeHeld)r.speed=Math.max(-8,r.speed-Qe.brakeDecel*t);else{let M=r.nitroTimer>0?Qe.accel*1.45:Qe.accel;r.speed<d?r.speed=Math.min(d,r.speed+M*t):r.speed=mt.lerp(r.speed,d,Math.min(1,t*3.2))}let m=mt.clamp(r.steerInput,-1,1),p=r.isAI?16:12;if(r.smoothSteer=mt.lerp(r.smoothSteer,m,Math.min(1,t*p)),r.wheelSteer=mt.lerp(r.wheelSteer,r.smoothSteer*.48,Math.min(1,t*14)),!l&&!h&&(r.driftHeld&&r.speed>13&&r.grounded?!r.isDrifting&&Math.abs(m)>.12&&(r.isDrifting=!0,r.driftDir=m>0?1:-1,r.driftCharge=0,r.driftTime=0,r.yaw-=r.driftDir*.11):r.isDrifting&&(r.driftCharge>=.22&&(r.miniTurboWindow=1.35,i||r.isAI?zo(r)&&c&&c("miniTurbo",r):c&&c("miniTurboReady",r)),r.isDrifting=!1,r.driftDir=0,r.driftCharge=0,r.driftTime=0)),!l){let M=mt.clamp(.48+Math.abs(r.speed)/Qe.baseMaxSpeed*.46,.48,.94);if(r.isDrifting){r.driftTime+=t;let E=r.smoothSteer*r.driftDir,b;E>=0?b=(.76+.54*E)*r.driftDir:b=(.3+.42*E)*r.driftDir,r.yaw-=b*Qe.driftSteerRate*M*t;let T=E<-.15?Qe.driftCounterGripRate:Qe.driftGripRate;r.moveYaw=zc(r.moveYaw,r.yaw,t*T);let P=Fo(r.yaw-r.moveYaw);Math.abs(P)>Qe.maxSlipRad&&(r.moveYaw=r.yaw-Math.sign(P)*Qe.maxSlipRad);let L=Fo(r.yaw-r.moveYaw);r.slipAngle=mt.lerp(r.slipAngle,L*.32-r.driftDir*.12,Math.min(1,t*11));let U=Math.min(.45,Math.abs(L)*.75),w=.68+Math.abs(m)*.25+U;if(r.driftCharge=Math.min(1,r.driftCharge+w*t),r.mode==="speed"){let B=(26+Math.abs(m)*12+U*26)*t;r.nitroQueue.length<2&&(r.nitroGauge+=B,r.nitroGauge>=100&&(r.nitroGauge-=100,r.nitroQueue.push("normal"),r.nitroSlots=r.nitroQueue.length,c&&c("nitroEarned",r))),r.team&&c&&c("teamDriftCharge",r,B*.72)}}else r.yaw-=r.smoothSteer*Qe.steerRate*M*t,r.moveYaw=zc(r.moveYaw,r.yaw,t*Qe.normalGripRate),r.slipAngle=mt.lerp(r.slipAngle,0,Math.min(1,t*12))}let f=Math.sin(r.moveYaw)*r.speed,y=Math.cos(r.moveYaw)*r.speed;r.pos.x+=f*t,r.pos.z+=y*t,r.wheelSpin+=r.speed*t*1.4;let u=e.projectPoint(r.pos.x,r.pos.z,r.trackIdx);r.trackIdx=u.idx;let v=e.getShortcutInfo(r.pos.x,r.pos.z,r._activeShortcut);r._activeShortcut>=0?(!v||v.t<-.02||v.t>1.02)&&(r._activeShortcut=-1,v=null):v&&(r._activeShortcut=v.idx);let _=v?v.sc.start.y+(v.sc.end.y-v.sc.start.y)*mt.clamp(v.t,0,1):u.height;if(e.cfg.ramps&&e.cfg.ramps.length>0)for(let M of e.cfg.ramps)u.s>=M.sStart&&u.s<=M.sEnd&&r.grounded&&r.speed>20&&!r.onRampBoosted?(r.vy=M.launchVy,r.grounded=!1,r.onRampBoosted=!0,r.boostPadTimer=Math.max(r.boostPadTimer,.9),c&&c("rampJump",r)):(u.s<M.sStart||u.s>M.sEnd+.04)&&(r.onRampBoosted=!1);if(!r.grounded||r.pos.y>_+.05?(r.vy-=Qe.gravity*t,r.pos.y+=r.vy*t,r.pos.y<=_&&(r.pos.y=_,r.vy=0,r.grounded=!0)):(r.pos.y=mt.lerp(r.pos.y,_,Math.min(1,t*18)),r.vy=0,r.grounded=!0),v){let M=v.sc.width*.5-.75;if(Math.abs(v.lateral)>M){let E=v.lateral>0?1:-1,b=Math.abs(v.lateral)-M;r.pos.x-=v.nx*E*b,r.pos.z-=v.nz*E*b,r.speed*=Math.pow(.75,t*4);let P=Math.atan2(v.tx,v.tz)-r.yaw;for(;P>Math.PI;)P-=Math.PI*2;for(;P<-Math.PI;)P+=Math.PI*2;r.yaw+=P*Math.min(1,t*3.5)}}else{let M=u.halfWidth-.95;if(Math.abs(u.lateral)>M){let E=u.lateral>0?1:-1,b=Math.abs(u.lateral)-M;r.pos.x-=u.normal.x*E*b,r.pos.z-=u.normal.z*E*b,r.speed*=Math.pow(.75,t*4);let P=Math.atan2(u.tangent.x,u.tangent.z)-r.yaw;for(;P>Math.PI;)P-=Math.PI*2;for(;P<-Math.PI;)P+=Math.PI*2;r.yaw+=P*Math.min(1,t*3.5)}}for(let M of e.boostPads){let E=r.pos.x-M.pos.x,b=r.pos.z-M.pos.z;E*E+b*b<M.radius*M.radius&&r.grounded&&r.boostPadTimer<.85&&(r.boostPadTimer=Qe.boostPadDuration,r.speed=Math.max(r.speed,Qe.baseMaxSpeed+Qe.boostPadSpeedBonus*.8),r.mode==="speed"&&r.nitroSlots<2&&(r.nitroGauge=Math.min(100,r.nitroGauge+25)),c&&c("boostPad",r))}let g=r.lastS,S=u.s;S>=.2&&S<=.35&&(r.checkpointMask|=1),S>=.45&&S<=.6&&(r.checkpointMask|=2),S>=.7&&S<=.85&&(r.checkpointMask|=4),g>.85&&S<.15&&(r.checkpointMask&7)===7&&(r.checkpointMask=0,r.finished||(r.lap>=a?(r.finished=!0,r.finishTimeMs=o,r.lap=a,c&&c("finish",r)):(r.lap+=1,c&&c("lap",r)))),r.lastS=S,r.s=S,r.totalProgress=r.finished?a+10-r.finishTimeMs*1e-5:r.lap-1+S}function kc(r){for(let n=0;n<r.length;n++)for(let i=n+1;i<r.length;i++){let s=r[n],a=r[i],o=a.pos.x-s.pos.x,c=a.pos.z-s.pos.z,l=o*o+c*c;if(l>1e-4&&l<4.2025&&Math.abs(s.pos.y-a.pos.y)<1.8){let h=Math.sqrt(l),d=(2.05-h)*.5,m=o/h,p=c/h;s.pos.x-=m*d,s.pos.z-=p*d,a.pos.x+=m*d,a.pos.z+=p*d}}}var Go={banana:{id:"banana",icon:"\u{1F34C}",name:"\u9999\u8549\u76AE"},missile:{id:"missile",icon:"\u{1F680}",name:"\u8FFD\u8E64\u98DB\u5F48"},bubble:{id:"bubble",icon:"\u{1FAE7}",name:"\u6C34\u6CE1"},shield:{id:"shield",icon:"\u{1F6E1}\uFE0F",name:"\u8B77\u76FE"},nitro:{id:"nitro",icon:"\u26A1",name:"\u6C2E\u6C23\u52A0\u901F"}},wd=["banana","shield","nitro","bubble"],Rd=["missile","nitro","bubble","shield","banana"];function Ad(r,e){let t=r<=Math.ceil(e/2)?wd:Rd;return t[Math.floor(Math.random()*t.length)]}function Wc(){return{hazards:[],projectiles:[],nextId:1}}function Xc(r,e,t,n){for(let i of r.itemBoxes){if(!i.active){i.respawnTimer-=t,i.respawnTimer<=0&&(i.active=!0);continue}for(let s of e){if(s.mode!=="item"||s.finished)continue;let a=s.pos.x-i.pos.x,o=s.pos.z-i.pos.z,c=s.pos.y+.8-i.pos.y;if(a*a+o*o<4.2&&Math.abs(c)<2.4){if(i.active=!1,i.respawnTimer=4,s.itemSlots.length<2){let l=Ad(s.rank,e.length);s.itemSlots.push(l),n&&n("itemPickup",s,l)}break}}}}function Zs(r,e,t,n=0,i){if(e.mode!=="item"||e.itemSlots.length===0)return!1;let s=Math.min(n,e.itemSlots.length-1),a=e.itemSlots.splice(s,1)[0];if(!a)return!1;if(a==="nitro")return Ji(e),i&&i("nitro",e),!0;if(a==="shield")return e.shieldTimer=4,i&&i("shield",e),!0;if(a==="banana"){let o=-Math.sin(e.yaw)*2.6,c=-Math.cos(e.yaw)*2.6;return r.hazards.push({id:r.nextId++,type:"banana",ownerId:e.id,pos:new R(e.pos.x+o,e.pos.y+.35,e.pos.z+c),ttl:22,graceTimer:.4}),i&&i("itemUse",e,a),!0}if(a==="missile"){let o=[...t].filter(d=>d.id!==e.id&&!d.finished&&!(d.team&&e.team&&d.team===e.team)),c=o.find(d=>d.rank===e.rank-1)||o[0]||null,l=Math.sin(e.yaw)*2.2,h=Math.cos(e.yaw)*2.2;return r.projectiles.push({id:r.nextId++,type:"missile",ownerId:e.id,targetId:c?c.id:null,pos:new R(e.pos.x+l,e.pos.y+.85,e.pos.z+h),yaw:e.yaw,speed:72,ttl:4.5}),i&&i("itemUse",e,a),!0}if(a==="bubble"){let c=[...t].filter(l=>l.id!==e.id&&!l.finished&&!(l.team&&e.team&&l.team===e.team)).sort((l,h)=>l.rank-h.rank)[0];return c&&(c.shieldTimer>0?(c.shieldTimer=0,i&&i("shieldBlock",c)):c.invulnTimer<=0&&(c.bubbleTimer=1.75,c.invulnTimer=1,i&&i("bubbleHit",c,e))),i&&i("itemUse",e,a),!0}return!1}function jc(r,e,t,n){for(let i=r.hazards.length-1;i>=0;i--){let s=r.hazards[i];if(s.ttl-=t,s.graceTimer>0&&(s.graceTimer-=t),s.ttl<=0){r.hazards.splice(i,1);continue}let a=!1;for(let o of e){if(o.id===s.ownerId&&s.graceTimer>0||o.finished)continue;let c=o.pos.x-s.pos.x,l=o.pos.z-s.pos.z;if(c*c+l*l<2.6&&Math.abs(o.pos.y-s.pos.y)<1.8){o.shieldTimer>0?(o.shieldTimer=0,n&&n("shieldBlock",o)):o.invulnTimer<=0&&(o.spinTimer=1.15,o.invulnTimer=1.2,n&&n("hit",o)),r.hazards.splice(i,1),a=!0;break}}}for(let i=r.projectiles.length-1;i>=0;i--){let s=r.projectiles[i];if(s.ttl-=t,s.ttl<=0){r.projectiles.splice(i,1);continue}let a=e.find(o=>o.id===s.targetId&&!o.finished);if(a){let o=a.pos.x-s.pos.x,c=a.pos.z-s.pos.z,h=Math.atan2(o,c)-s.yaw;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;s.yaw+=mt.clamp(h,-4.5*t,4.5*t),s.pos.y=mt.lerp(s.pos.y,a.pos.y+.85,Math.min(1,t*8))}s.pos.x+=Math.sin(s.yaw)*s.speed*t,s.pos.z+=Math.cos(s.yaw)*s.speed*t;for(let o of e){if(o.id===s.ownerId||o.finished)continue;let c=o.pos.x-s.pos.x,l=o.pos.z-s.pos.z;if(c*c+l*l<3.4&&Math.abs(o.pos.y-s.pos.y)<2.2){o.shieldTimer>0?(o.shieldTimer=0,n&&n("shieldBlock",o)):o.invulnTimer<=0&&(o.spinTimer=1.3,o.invulnTimer=1.4,n&&n("hit",o)),r.projectiles.splice(i,1);break}}}}var pi=[{id:"ai_1",name:"\u9583\u96FB\u963F\u8C6A",kartId:"formula",color:16007006,accent:16707722,skill:.99,lane:-2.2},{id:"ai_2",name:"\u6F02\u79FB\u5C0F\u8FA3\u6912",kartId:"banana",color:16436245,accent:3718648,skill:.96,lane:2.2},{id:"ai_3",name:"\u706B\u5C71\u767C\u53D4",kartId:"buggy",color:16347926,accent:16638023,skill:.93,lane:-.8},{id:"ai_4",name:"\u6D77\u7063\u54AA\u54AA",kartId:"bathtub",color:16317180,accent:3718648,skill:.9,lane:1.5},{id:"ai_5",name:"\u6975\u901F\u963F\u54F2",kartId:"formula",color:6514417,accent:16498468,skill:1.01,lane:.5},{id:"ai_6",name:"\u73CA\u745A\u5C0F\u6A58",kartId:"buggy",color:1357990,accent:16638023,skill:.94,lane:-1.6},{id:"ai_7",name:"\u9713\u8679\u51F1\u8482",kartId:"banana",color:15485081,accent:6809849,skill:.97,lane:1.8},{id:"ai_8",name:"\u6D6A\u82B1\u963F\u5B8F",kartId:"bathtub",color:440020,accent:16707722,skill:.91,lane:-.3},{id:"ai_9",name:"\u6AFB\u82B1\u5C0F\u96E8",kartId:"formula",color:11032055,accent:16639626,skill:.95,lane:1}];function qc(r,e,t,n,i,s){if(!r.isAI||r.finished)return;let a=Math.round(14+r.speed*.22),o=(r.trackIdx+a)%e.sampleCount,c=e.samples[o],l=r._laneOffset||0,h=c.point.clone().addScaledVector(c.normal,l);if(t&&t.hazards.length>0)for(let _ of t.hazards){let g=_.pos.x-r.pos.x,S=_.pos.z-r.pos.z;if(g*g+S*S<64){let E=Math.cos(r.yaw),b=-Math.sin(r.yaw),T=g*E+S*b;h.addScaledVector(c.normal,T>0?-3:3);break}}let d=h.x-r.pos.x,m=h.z-r.pos.z,f=Math.atan2(d,m)-r.yaw;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;let y=mt.clamp(-f*2.2,-1,1);r.steerInput=y;let u=(r.trackIdx+10)%e.sampleCount,v=Math.abs(e.samples[u].curvature);if(r.driftHeld=v>.14&&Math.abs(y)>.35&&r.speed>24,r.brakeHeld=!1,r.mode==="speed"&&r.nitroSlots>0&&r.nitroTimer<=0&&v<.08){let _=r.nitroQueue&&r.nitroQueue.length>0?r.nitroQueue.shift():"normal";r.nitroSlots=r.nitroQueue?r.nitroQueue.length:Math.max(0,r.nitroSlots-1),Ji(r,_),s&&s("nitro",r)}r.mode==="item"&&r.itemSlots.length>0&&(r._aiItemCooldown=(r._aiItemCooldown||0)-i,r._aiItemCooldown<=0&&(r._aiItemCooldown=1.2+Math.random()*1.8,Zs(t,r,n,0,s)))}var Yc=[{id:"formula",name:"\u70C8\u7130 F1 \u5EE0\u8ECA",icon:"\u{1F3CE}\uFE0F",tag:"\u78B3\u7E96\u5C3E\u7FFC \xB7 \u6975\u81F4\u6D41\u7DDA",price:0,color:14427686,accent:1976635},{id:"buggy",name:"\u6C99\u7058\u8D8A\u91CE\u5409\u666E",icon:"\u{1F699}",tag:"\u9632\u6EFE\u7C60 \xB7 \u8D8A\u91CE\u5927\u80CE",price:1500,color:14251782,accent:3359061},{id:"banana",name:"\u9EC3\u91D1\u9999\u8549\u8D85\u8DD1",icon:"\u{1F34C}",tag:"\u9AD8\u5149\u70E4\u6F06 \xB7 \u60E1\u641E\u92FC\u7BA1\u5E95\u76E4",price:3500,color:16436245,accent:7421714},{id:"bathtub",name:"\u7687\u5BB6\u6309\u6469\u6D74\u7F38\u8ECA",icon:"\u{1F6C1}",tag:"\u9676\u74F7\u91C9\u9762 \xB7 \u9285\u88FD\u84EE\u84EC\u982D",price:6800,color:16317180,accent:3718648}];function Lt(r){return Yc.find(e=>e.id===r)||Yc[0]}var Gn=new at({color:6583435,metalness:.82,roughness:.26}),Vo=new at({color:1976635,metalness:.72,roughness:.35}),Ir=new at({color:15857145,metalness:.96,roughness:.1}),Pt=new at({color:1579035,metalness:.35,roughness:.42}),Cd=new at({color:1120295,metalness:.06,roughness:.88}),Zc=new at({color:2042167,metalness:.05,roughness:.82}),Pd=new at({color:14870768,metalness:.9,roughness:.18}),Ld=new wn({color:593174,metalness:.25,roughness:.06,clearcoat:1}),$s=new at({color:988970,roughness:.78,metalness:.1}),Id=new at({color:16317180,roughness:.55}),$c=new je({color:16707722}),Dd=new je({color:15680580}),Ud=new je({color:198418});function Kc(r,e,t,n=!1,i=1){let s=new et,a=new et;s.add(a);let o=r*.58,c=e*.5,l=[new ue(o*.92,-c*.88),new ue(r*.86,-c),new ue(r,-c*.72),new ue(r,c*.72),new ue(r*.86,c),new ue(o*.92,c*.88)],h=new ai(l,28);h.rotateZ(Math.PI/2);let d=new le(h,Cd);a.add(d);let m=new cn(r*.76,r*.03,8,28);m.rotateY(Math.PI/2);let p=new le(m,Zc);if(p.position.x=i*(c*.86),a.add(p),n){let L=new Ae(e*.74,.055,.11);for(let U=0;U<12;U++){let w=U/12*Math.PI*2,B=new le(L,Zc);B.position.set(0,Math.cos(w)*(r+.015),Math.sin(w)*(r+.015)),B.rotation.x=w,a.add(B)}}let f=new qe(o,o*.95,e*.74,22,1,!0);f.rotateZ(Math.PI/2),a.add(new le(f,Vo));let y=new cn(o,.032,10,24);y.rotateY(Math.PI/2);let u=new le(y,Ir);u.position.x=i*(c*.72),a.add(u);let v=i*(c*.56),_=new Ae(.038,o*1.72,.065);for(let L=0;L<5;L++){let U=new le(_,Pd);U.position.x=v,U.rotation.x=L*Math.PI/5,a.add(U)}let g=new qe(o*.28,o*.32,.06,14);g.rotateZ(Math.PI/2);let S=new le(g,Ir);S.position.x=i*(c*.62),a.add(S);let M=-i*(c*.36),E=new qe(o*.72,o*.72,.025,18);E.rotateZ(Math.PI/2);let b=new le(E,Gn);b.position.x=M,a.add(b);let T=new at({color:t,metalness:.45,roughness:.32}),P=new le(new Ae(.08,o*.44,o*.34),T);return P.position.set(M,o*.28,-o*.28),s.add(P),{pivot:s,tire:a}}function Nd(){let r=new et,e=new le(new Ae(.56,.09,.48),$s);e.position.set(0,.05,.02),r.add(e);let t=new le(new Ae(.52,.54,.1),$s);t.position.set(0,.3,-.22),t.rotation.x=-.2,r.add(t);let n=new le(new Ae(.3,.18,.09),$s);return n.position.set(0,.62,-.28),n.rotation.x=-.12,r.add(n),[-.26,.26].forEach(i=>{let s=new le(new Ae(.08,.32,.36),$s);s.position.set(i,.19,-.02),r.add(s)}),r}function Ks(r){let e=new et,t=new at({color:r,roughness:.52}),n=new wn({color:r,metalness:.28,roughness:.14,clearcoat:1,clearcoatRoughness:.06}),i=Nd();i.position.set(0,-.04,-.02),e.add(i);let s=new le(new qe(.21,.24,.42,14),t);s.position.set(0,.24,0),s.rotation.x=.08,e.add(s),[-.23,.23].forEach((l,h)=>{let d=new le(new pt(.095,10,10),t);d.position.set(l,.39,.02),e.add(d);let m=new le(new qe(.055,.048,.36,10),t);m.position.set(l*.85,.36,.2),m.rotation.x=Math.PI*.44,m.rotation.z=h===0?-.18:.18,e.add(m);let p=new le(new pt(.062,10,10),Id);p.position.set(l*.68,.34,.37),e.add(p)});let a=new le(new pt(.32,22,18),n);a.position.set(0,.66,.01),a.scale.set(.96,1.02,1.05),e.add(a);let o=new le(new Ae(.28,.05,.14),Pt);o.position.set(0,.78,-.28),o.rotation.x=.25,e.add(o);let c=new le(new pt(.335,18,12,-Math.PI*.34,Math.PI*.68,Math.PI*.3,Math.PI*.28),Ld);return c.position.set(0,.66,.02),c.rotation.y=Math.PI*.5,e.add(c),e}function Js(r=.82,e=.34){let t=new et,n=new le(new qe(.032,.038,.44,10),Gn);n.position.set(0,r-.16,e+.14),n.rotation.x=-.62,t.add(n);let i=new le(new cn(.16,.028,10,20),Pt);i.position.set(0,r,e),i.rotation.x=-.45,t.add(i);let s=new le(new qe(.055,.055,.04,12),Vo);return s.position.set(0,r,e),s.rotation.x=Math.PI/2-.45,t.add(s),t}function Od(r,e,t=!1){let n=new le(new Ae(.96,.09,2.04),Pt);n.position.y=.24,r.add(n);let i=new qe(.042,.042,1.68,10);i.rotateX(Math.PI/2),[-.54,.54].forEach(f=>{let y=new le(i,Gn);y.position.set(f,.28,0),r.add(y)});let s=new qe(.028,.028,.62,8);s.rotateZ(Math.PI/2),[-1,1].forEach(f=>{[.82,-.82].forEach(y=>{let u=new le(s,Vo);u.position.set(f*.54,.34,y),r.add(u);let v=new le(s,Gn);v.position.set(f*.54,.26,y),r.add(v)})});let a=new qe(.068,.078,.58,14);a.rotateX(Math.PI/2);let o=new Gt(.052,12);o.rotateY(Math.PI),[-.3,.3].forEach(f=>{let y=new le(a,Ir);y.position.set(f,.4,-1.24),r.add(y);let u=new le(o,Ud);u.position.set(f,.4,-1.535),r.add(u)});let c=t?.41:.34,l=t?.45:.37,h=t?.34:.28,d=t?.4:.34,m=[[-.86,c,.82,!0,c,h,-1],[.86,c,.82,!0,c,h,1],[-.9,l,-.82,!1,l,d,-1],[.9,l,-.82,!1,l,d,1]],p=[];return m.forEach(([f,y,u,v,_,g,S])=>{let{pivot:M,tire:E}=Kc(_,g,e,t,S);M.position.set(f,y,u),r.add(M),p.push({pivot:M,wMesh:E,isFront:v})}),p}function Dr(r,e=3718648){let t=Lt(r),n=new et,i=new le(new Gt(1.48,24),new je({color:0,transparent:!0,opacity:.34,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.y=.04,n.add(i);let s=new et;n.add(s);let a=t.id==="buggy",o=Od(s,t.id==="formula"?15680580:t.color,a),c=new wn({color:t.id==="formula"&&e!==3718648?e:t.color,metalness:t.id==="formula"?.42:.16,roughness:.18,clearcoat:1,clearcoatRoughness:.06});if(t.id==="formula"){let y=new li;y.moveTo(-1.18,.28),y.lineTo(.85,.28),y.quadraticCurveTo(1.52,.3,1.72,.36),y.lineTo(1.66,.46),y.quadraticCurveTo(1.05,.58,.52,.62),y.lineTo(.15,.56),y.lineTo(-.35,.56),y.lineTo(-.55,.88),y.quadraticCurveTo(-.88,.86,-1.16,.56),y.closePath();let u=new Yi(y,{depth:.68,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:3});u.center(),u.rotateY(-Math.PI/2);let v=new le(u,c);v.position.set(0,.54,.14),s.add(v),[-.5,.5].forEach((T,P)=>{let L=new le(new Ae(.28,.28,1.05),c);L.position.set(T,.44,-.08),s.add(L);let U=new le(new Ae(.24,.22,.06),Pt);U.position.set(T,.44,.46),s.add(U);let w=new le(new Ae(.025,.08,.92),Ir);w.position.set(T+(P===0?-.145:.145),.46,-.08),s.add(w)});let _=new le(new Ae(1.76,.055,.34),Pt);_.position.set(0,.24,1.62),s.add(_);let g=new le(new Ae(1.72,.04,.14),c);g.position.set(0,.29,1.52),g.rotation.x=.25,s.add(g),[-.88,.88].forEach(T=>{let P=new le(new Ae(.045,.18,.38),Pt);P.position.set(T,.3,1.6),s.add(P)}),[-.24,.24].forEach(T=>{let P=new le(new Ae(.06,.44,.24),Pt);P.position.set(T,.84,-1.06),s.add(P)});let S=new le(new Ae(1.68,.065,.36),Pt);S.position.set(0,1.06,-1.08),s.add(S);let M=new le(new Ae(1.68,.05,.18),c);M.position.set(0,1.13,-1.18),M.rotation.x=.35,s.add(M),[-.84,.84].forEach(T=>{let P=new le(new Ae(.05,.28,.44),Pt);P.position.set(T,1.04,-1.1),s.add(P)});let E=new le(new Ae(.14,.08,.04),Dd);E.position.set(0,.44,-1.18),s.add(E),s.add(Js(.76,.38));let b=Ks(t.color);b.position.set(0,.46,-.14),s.add(b)}else if(t.id==="buggy"){let y=new li;y.moveTo(-1.05,.3),y.lineTo(1.12,.3),y.lineTo(1.18,.56),y.lineTo(.45,.72),y.lineTo(.12,.58),y.lineTo(-.48,.58),y.lineTo(-.72,.8),y.lineTo(-1.08,.74),y.closePath();let u=new Yi(y,{depth:1.02,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2});u.center(),u.rotateY(-Math.PI/2);let v=new le(u,c);v.position.set(0,.56,.04),s.add(v);let _=new le(new Ae(.76,.22,.06),Pt);_.position.set(0,.54,1.24),s.add(_),[-.32,.32].forEach(T=>{let P=new le(new qe(.11,.11,.07,14),Ir);P.rotation.x=Math.PI/2,P.position.set(T,.56,1.23),s.add(P);let L=new le(new Gt(.085,14),$c);L.position.set(T,.56,1.27),s.add(L)});let g=new le(new hi(new zt([new R(-.56,.36,1.26),new R(-.44,.64,1.36),new R(.44,.64,1.36),new R(.56,.36,1.26)]),18,.042,10,!1),Gn);s.add(g),[-.48,.48].forEach(T=>{let P=new zt([new R(T,.66,.48),new R(T*.94,1.48,.14),new R(T*.94,1.5,-.34),new R(T,.72,-.96)]);s.add(new le(new hi(P,22,.042,10,!1),Gn))});let S=new le(new qe(.042,.042,.92,10),Gn);S.rotation.z=Math.PI/2,S.position.set(0,1.49,.04),s.add(S),[-.28,0,.28].forEach(T=>{let P=new le(new qe(.1,.1,.13,14),Pt);P.rotation.x=Math.PI/2,P.position.set(T,1.59,.06),s.add(P);let L=new le(new Gt(.085,14),$c);L.position.set(T,1.59,.13),s.add(L)});let M=new le(new Ae(.14,.14,.26),Gn);M.position.set(0,.74,-1.06),s.add(M);let E=Kc(.34,.22,t.accent,!0,1);E.pivot.rotation.y=Math.PI/2,E.pivot.rotation.x=.18,E.pivot.position.set(0,.86,-1.24),s.add(E.pivot),s.add(Js(.84,.36));let b=Ks(15357964);b.position.set(0,.56,-.1),s.add(b)}else if(t.id==="banana"){let y=(U,w,B,k,Z=1.18,he=.84)=>{let z=U.computeFrenetFrames(w,!1),H=[],j=[],G=[],$=new R,pe=new R,I=new R,A=new R;for(let ne=0;ne<=w;ne++){let ie=ne/w;U.getPointAt(ie,$),pe.copy(z.normals[ne]),I.copy(z.binormals[ne]);let C=Math.max(.001,k(ie));for(let ce=0;ce<=B;ce++){let J=ce/B*Math.PI*2,Q=Math.cos(J),de=Math.sin(J);A.copy($).addScaledVector(pe,Q*C*he).addScaledVector(I,de*C*Z),H.push(A.x,A.y,A.z),j.push(ce/B,ie)}}let q=B+1;for(let ne=0;ne<w;ne++)for(let ie=0;ie<B;ie++){let C=ne*q+ie,ce=(ne+1)*q+ie,J=(ne+1)*q+(ie+1),Q=ne*q+(ie+1);G.push(C,ce,Q,ce,J,Q)}let se=H.length/3,F=U.getPointAt(0);H.push(F.x,F.y,F.z),j.push(.5,0);for(let ne=0;ne<B;ne++)G.push(se,ne+1,ne);let te=H.length/3,W=U.getPointAt(1);H.push(W.x,W.y,W.z),j.push(.5,1);let X=w*q;for(let ne=0;ne<B;ne++)G.push(te,X+ne,X+ne+1);let K=new Je;return K.setAttribute("position",new Ie(H,3)),K.setAttribute("uv",new Ie(j,2)),K.setIndex(G),K.computeVertexNormals(),K},u=new le(new Ae(.84,.24,1.18),Pt);u.position.set(0,.42,-.02),s.add(u);let v=new zt([new R(0,.42,.42),new R(0,.46,.96),new R(0,.56,1.38),new R(0,.68,1.62)]),_=y(v,22,20,U=>.38*(1-.84*Math.pow(U,1.4)));s.add(new le(_,c));let g=new zt([new R(0,.44,-.46),new R(0,.56,-.92),new R(0,.78,-1.26),new R(0,1.04,-1.44)]),S=y(g,22,20,U=>.36*(1-.72*Math.pow(U,1.35)));s.add(new le(S,c)),[-.46,.46].forEach((U,w)=>{let B=new le(new Ae(.14,.2,1.22),c);B.position.set(U,.42,-.02),B.rotation.z=w===0?.22:-.22,s.add(B)});let M=new at({color:4528643,roughness:.68}),E=new le(new pt(.085,14,12),M);E.scale.set(1,.9,1.5),E.position.set(0,.69,1.63),E.rotation.x=-.35,s.add(E);let b=new zt([new R(0,1.02,-1.43),new R(0,1.18,-1.52),new R(0,1.3,-1.56)]),T=y(b,10,12,U=>.11*(1-.35*U),1,1);s.add(new le(T,M)),[-.44,.44].forEach(U=>{let w=new le(new Ae(.055,.68,.14),Pt);w.position.set(U,.82,-1.08),s.add(w)});let P=new le(new Ae(1.54,.075,.32),Pt);P.position.set(0,1.16,-1.1),s.add(P),s.add(Js(.8,.36));let L=Ks(16436245);L.position.set(0,.48,-.08),s.add(L)}else{let y=new wn({color:16777215,roughness:.07,metalness:.04,clearcoat:1,clearcoatRoughness:.04}),u=new at({color:16498468,metalness:.92,roughness:.16}),v=new wn({color:3718648,roughness:.1,clearcoat:1,transparent:!0,opacity:.72}),_=new wn({color:15792639,roughness:.18,clearcoat:.85,transparent:!0,opacity:.94}),g=[new ue(0,.32),new ue(.5,.33),new ue(.6,.56),new ue(.66,.88),new ue(.73,.94),new ue(.7,.98),new ue(.6,.95),new ue(.56,.86),new ue(.47,.48),new ue(0,.46)],S=new ai(g,32),M=new le(S,y);M.scale.set(1,1,1.48),M.position.set(0,0,.02),s.add(M);let E=new cn(.64,.024,10,32);E.rotateX(Math.PI/2);let b=new le(E,u);b.scale.set(1,1.48,1),b.position.set(0,.74,.02),s.add(b);let T=new Gt(.54,28);T.rotateX(-Math.PI/2);let P=new le(T,v);P.scale.set(1,1,1.44),P.position.set(0,.78,.02),s.add(P);let L=new pt(.13,12,10);[[-.24,.84,.48,1.1],[.26,.85,.42,.95],[0,.86,.56,1.2],[-.28,.84,-.36,1],[.28,.85,-.34,.9],[-.14,.88,.34,.75],[.16,.87,-.44,.8]].forEach(([G,$,pe,I])=>{let A=new le(L,_);A.position.set(G,$,pe),A.scale.setScalar(I),s.add(A)});let U=new zt([new R(0,.95,.96),new R(0,1.34,.96),new R(0,1.42,.76),new R(0,1.3,.66)]);s.add(new le(new hi(U,18,.036,10,!1),u));let w=new le(new Vt(.13,.16,16),u);w.rotation.x=-Math.PI*.25,w.position.set(0,1.25,.63),s.add(w);let B=new at({color:16436245,roughness:.35}),k=new at({color:16347926,roughness:.4}),Z=new et,he=new le(new pt(.095,12,10),B);he.scale.set(.95,.82,1.2),Z.add(he);let z=new le(new pt(.068,12,10),B);z.position.set(0,.095,.05),Z.add(z);let H=new le(new Vt(.03,.06,8),k);H.rotation.x=Math.PI/2,H.position.set(0,.09,.12),Z.add(H),Z.position.set(.38,1.03,.72),Z.rotation.y=-.35,s.add(Z),s.add(Js(.86,.34));let j=Ks(3718648);j.position.set(0,.54,-.1),s.add(j)}let l=new Vt(.18,.92,12);l.rotateX(-Math.PI/2);let h=new je({color:3718648}),d=new le(l,h);d.position.set(-.3,.4,-1.96),d.visible=!1,s.add(d);let m=new le(l,h);m.position.set(.3,.4,-1.96),m.visible=!1,s.add(m);let p=new le(new pt(1.78,18,14),new je({color:2282478,transparent:!0,opacity:.32,wireframe:!0}));p.position.y=.88,p.visible=!1,n.add(p);let f=new le(new pt(1.88,18,14),new je({color:6333946,transparent:!0,opacity:.45}));return f.position.y=1,f.visible=!1,n.add(f),{root:n,bodyGroup:s,wheels:o,flameL:d,flameR:m,flameMat:h,shieldMesh:p,bubbleMesh:f}}var Qs=class{constructor(e){this.canvas=e;let t=navigator.maxTouchPoints>0||window.innerWidth<=960;this.renderer=new Fn({canvas:e,antialias:!0,powerPreference:t?"default":"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t?1.5:2)),this.renderer.outputColorSpace=$e,this.scene=new si,this.camera=new gt(62,16/9,.5,820),this.worldGroup=new et,this.scene.add(this.worldGroup),this.kartMeshes=new Map,this.itemBoxMeshes=[],this.hazardMeshes=new Map,this.projectileMeshes=new Map,this.sparkPool=[],this.skidPool=[],this.skidCursor=0,this.camPos=new R(0,6,12),this.camLook=new R(0,1,0),this.currentFov=62,this._setupLights(),this._initSparkPool(),this._initSkidPool(),this.resize()}_setupLights(){this.hemiLight=new ks(16777215,3359061,1.25),this.scene.add(this.hemiLight),this.dirLight=new hn(16776171,1.45),this.dirLight.position.set(60,110,45),this.scene.add(this.dirLight),this.rimLight=new hn(9684477,.55),this.rimLight.position.set(-50,40,-60),this.scene.add(this.rimLight)}_initSparkPool(){let e=new pt(.16,6,6);for(let t=0;t<40;t++){let n=new je({color:16498468,transparent:!0,opacity:.9}),i=new le(e,n);i.visible=!1,this.scene.add(i),this.sparkPool.push({mesh:i,life:0,vx:0,vy:0,vz:0})}}_initSkidPool(){let e=new ln(.28,1.15);e.rotateX(-Math.PI/2);let t=new je({color:593174,transparent:!0,opacity:.48,depthWrite:!1});for(let n=0;n<180;n++){let i=new le(e,t);i.visible=!1,this.scene.add(i),this.skidPool.push({mesh:i,life:0})}}spawnSkidPair(e){let t=e.yaw+(e.slipAngle||0),n=Math.sin(t),i=Math.cos(t),s=Math.cos(t),a=-Math.sin(t),o=e.moveYaw!==void 0?e.moveYaw:e.yaw;for(let c of[-.72,.72]){let l=this.skidPool[this.skidCursor];this.skidCursor=(this.skidCursor+1)%this.skidPool.length,l.mesh.position.set(e.pos.x-n*.95+s*c,e.pos.y+.045,e.pos.z-i*.95+a*c),l.mesh.rotation.y=o,l.mesh.visible=!0,l.life=2.6}}spawnSpark(e,t){for(let n of this.sparkPool)if(n.life<=0){n.life=.28,n.mesh.position.copy(e),n.mesh.material.color.setHex(t),n.mesh.visible=!0,n.vx=(Math.random()-.5)*6,n.vy=2+Math.random()*4,n.vz=(Math.random()-.5)*6;break}}resize(){let e=this.canvas.clientWidth||window.innerWidth||800,t=this.canvas.clientHeight||window.innerHeight||450;this.renderer.setSize(e,t,!1),this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix()}clearWorld(){for(;this.worldGroup.children.length>0;){let e=this.worldGroup.children[0];this.worldGroup.remove(e)}this.kartMeshes.clear(),this.itemBoxMeshes=[],this.hazardMeshes.forEach(e=>this.scene.remove(e)),this.hazardMeshes.clear(),this.projectileMeshes.forEach(e=>this.scene.remove(e)),this.projectileMeshes.clear()}buildTrackScene(e,t){this.clearWorld();let n=e.cfg;this.scene.background=new Pe(n.skyColor),this.scene.fog=new Ds(n.fogColor,n.fogNear,n.fogFar+80);let i=(e.bounds.minX+e.bounds.maxX)*.5,s=(e.bounds.minZ+e.bounds.maxZ)*.5,a=Math.max(220,Math.max(e.bounds.spanX,e.bounds.spanZ)*.65),{seaTex:o,groundTex:c}=this._createEnvTextures(n),l=new ln(1100,1100),h=new je({map:o,color:16777215}),d=new le(l,h);d.rotation.x=-Math.PI/2,d.position.set(i,-1.6,s),this.worldGroup.add(d);let m=new Gt(a,48),p=new Oe({map:c,color:16777215}),f=new le(m,p);f.rotation.x=-Math.PI/2,f.position.set(i,-.35,s),this.worldGroup.add(f),this._createHorizonBackdrop(n,i,s,Math.max(360,a+115)),this._buildRoadRibbon(e),this._buildElevatedSupports(e),(e.shortcuts||n.shortcuts||[]).forEach(M=>this._buildShortcutBridge(e,M)),this._buildStartGantry(e);let u=this._createBoostPadTexture(),v=new Ae(5.5,.08,6.8),_=new Oe({color:1976635}),g=new ln(5,6.3);g.rotateX(-Math.PI/2),g.rotateY(Math.PI);let S=new je({map:u,side:un});if(e.boostPads.forEach(M=>{let E=Math.atan2(M.tangent.x,M.tangent.z),b=new et;b.position.copy(M.pos),b.rotation.y=E;let T=new le(v,_);T.position.y=.04;let P=new le(g,S);P.position.y=.09,b.add(T,P),this.worldGroup.add(b)}),t==="item"){let M=this._createItemBoxTexture(),E=new Ae(1.5,1.5,1.5),b=new Rr(.55,0),T=new je({color:16707722}),P=new Vs({map:M,color:16777215,emissive:14251782,emissiveIntensity:.25,transparent:!0,opacity:.92});e.itemBoxes.forEach(L=>{let U=new et;U.position.copy(L.pos);let w=new le(E,P),B=new le(b,T);U.add(w,B),this.worldGroup.add(U),this.itemBoxMeshes.push({data:L,mesh:U})})}this._buildScenery(e)}_buildShortcutBridge(e,t){let n=e.cfg.id,i=t.start.distanceTo(t.end);if(i<1)return;let s=t.start.clone().add(t.end).multiplyScalar(.5),a=Math.atan2(t.end.x-t.start.x,t.end.z-t.start.z),o=n==="coral"?{deck:11817737,rail:3718648,post:16707722,strip:2282478}:n==="volcano"?{deck:2696484,rail:16347926,post:4472892,strip:16498468}:n==="sakura"?{deck:5722958,rail:16020150,post:16707722,strip:16361684}:n==="highway"?{deck:3359061,rail:15680580,post:16317180,strip:3718648}:{deck:988970,rail:2282478,post:15235577,strip:15235577},c=new et;c.position.copy(s),c.rotation.y=a;let l=new Ae(t.width,.42,i),h=new Oe({color:o.deck}),d=new le(l,h);d.position.y=-.18,c.add(d);let m=new Ae(.26,.42,i),p=new je({color:o.rail});for(let S of[-1,1]){let M=new le(m,p);M.position.set(S*(t.width*.5-.14),.18,0),c.add(M)}let f=Math.max(2,Math.floor(i/14)),y=new ln(t.width*.48,3.2),u=new je({color:o.strip,side:un});for(let S=0;S<f;S++){let M=-i*.38+S/Math.max(1,f-1)*(i*.76),E=new le(y,u);E.rotation.x=-Math.PI/2,E.position.set(0,.05,M),c.add(E)}let v=Math.max(2,Math.floor(i/20)),_=new Ae(t.width*.72,.7,1.1),g=new Oe({color:o.post});for(let S=0;S<v;S++){let M=-i*.36+S/Math.max(1,v-1)*(i*.72),E=new le(_,g);E.position.set(0,-.52,M),c.add(E)}this.worldGroup.add(c)}_buildRoadRibbon(e){let t=e.samples,n=t.length,i=e.cfg,s=[],a=[],o=[],c=[],l=[],h=[],d=new Pe(i.shoulderColorA),m=new Pe(i.shoulderColorB);for(let _=0;_<=n;_++){let g=t[_%n],S=g.halfWidth,M=S+1.1,E=g.point.clone().addScaledVector(g.normal,-S),b=g.point.clone().addScaledVector(g.normal,S);s.push(E.x,E.y+.02,E.z),s.push(b.x,b.y+.02,b.z);let T=_*.22;a.push(0,T,1,T);let P=g.point.clone().addScaledVector(g.normal,-M),L=g.point.clone().addScaledVector(g.normal,M);c.push(P.x,P.y-.02,P.z),c.push(L.x,L.y-.02,L.z);let U=Math.floor(_/4)%2===0?d:m;if(l.push(U.r,U.g,U.b,U.r,U.g,U.b),_<n){let w=_*2;o.push(w,w+1,w+2,w+1,w+3,w+2),h.push(w,w+1,w+2,w+1,w+3,w+2)}}let p=new Je;p.setAttribute("position",new Ie(s,3)),p.setAttribute("uv",new Ie(a,2)),p.setIndex(o),p.computeVertexNormals();let f=this._createAsphaltTexture(i.roadColor),y=new Oe({map:f,color:16777215,side:un});this.worldGroup.add(new le(p,y));let u=new Je;u.setAttribute("position",new Ie(c,3)),u.setAttribute("color",new Ie(l,3)),u.setIndex(h),u.computeVertexNormals();let v=new Oe({vertexColors:!0,side:un});this.worldGroup.add(new le(u,v))}_buildElevatedSupports(e){let t=e.samples,n=t.length,i=e.cfg,s=[],a=[],o=[],c=[],l=[],h=[],d=(f,y,u,v,_,g)=>{let S=f.length/3;f.push(u.x,u.y,u.z,v.x,v.y,v.z,_.x,_.y,_.z,g.x,g.y,g.z),y.push(S,S+1,S+2,S+1,S+3,S+2)};for(let f=0;f<n;f++){let y=t[f],u=t[(f+1)%n],v=Math.max(y.point.y,u.point.y);if(v<=.22)continue;let _=y.halfWidth+1.1,g=u.halfWidth+1.1,S=y.point.clone().addScaledVector(y.normal,-_);S.y-=.02;let M=y.point.clone().addScaledVector(y.normal,_);M.y-=.02;let E=u.point.clone().addScaledVector(u.normal,-g);E.y-=.02;let b=u.point.clone().addScaledVector(u.normal,g);if(b.y-=.02,v<2.4){let T=_+Math.max(1.8,y.point.y*1.35),P=g+Math.max(1.8,u.point.y*1.35),L=y.point.clone().addScaledVector(y.normal,-T);L.y=-.45;let U=y.point.clone().addScaledVector(y.normal,T);U.y=-.45;let w=u.point.clone().addScaledVector(u.normal,-P);w.y=-.45;let B=u.point.clone().addScaledVector(u.normal,P);B.y=-.45,d(s,a,S,L,E,w),d(s,a,U,M,B,b)}else{let P=S.clone();P.y-=.9;let L=M.clone();L.y-=.9;let U=E.clone();U.y-=.9;let w=b.clone();w.y-=.9,d(o,c,S,P,E,U),d(o,c,L,M,w,b),d(o,c,P,L,U,w);let B=S.clone();B.y+=.45;let k=M.clone();k.y+=.45;let Z=E.clone();Z.y+=.45;let he=b.clone();he.y+=.45,d(l,h,B,S,Z,E),d(l,h,M,k,b,he)}}if(s.length>0){let f=new Je;f.setAttribute("position",new Ie(s,3)),f.setIndex(a),f.computeVertexNormals();let y=new Oe({color:i.groundColor,side:un});this.worldGroup.add(new le(f,y))}if(o.length>0){let f=new Je;f.setAttribute("position",new Ie(o,3)),f.setIndex(c),f.computeVertexNormals();let y=new Oe({color:i.id==="neon"?1976635:i.id==="volcano"?4472892:9741240,side:un});this.worldGroup.add(new le(f,y))}if(l.length>0){let f=new Je;f.setAttribute("position",new Ie(l,3)),f.setIndex(h),f.computeVertexNormals();let y=new Oe({color:i.shoulderColorA,side:un});this.worldGroup.add(new le(f,y))}let m=new Oe({color:i.id==="neon"?3359061:i.id==="volcano"?2696484:13358561}),p=new Oe({color:4674921});for(let f=0;f<n;f+=24){let y=t[f];if(y.point.y<2.4)continue;let u=!1;for(let U=0;U<n;U+=4){if(Math.min(Math.abs(f-U),n-Math.abs(f-U))<40)continue;let w=t[U];if(w.point.y>=y.point.y-1.5)continue;let B=y.point.x-w.point.x,k=y.point.z-w.point.z;if(B*B+k*k<(w.halfWidth+4)**2){u=!0;break}}if(u)continue;let v=Math.atan2(y.tangent.x,y.tangent.z),_=new et;_.position.set(y.point.x,0,y.point.z),_.rotation.y=v;let g=y.point.y-.9,S=new Ae(y.halfWidth*1.5,.7,1.8),M=new le(S,m);M.position.y=g-.35,_.add(M);let E=Math.max(1,g-.35+.5),b=new Ae(1.9,E,1.6),T=new le(b,m);T.position.y=-.5+E*.5,_.add(T);let P=new Ae(3.1,.7,2.8),L=new le(P,p);L.position.y=-.25,_.add(L),this.worldGroup.add(_)}}_createBoostPadTexture(){let e=document.createElement("canvas");e.width=128,e.height=160;let t=e.getContext("2d");t.fillStyle="#0f172a",t.fillRect(0,0,128,160);for(let i=0;i<3;i++){let s=26+i*44;t.fillStyle=i===0?"#22d3ee":i===1?"#38bdf8":"#fbbf24",t.beginPath(),t.moveTo(18,s+26),t.lineTo(64,s),t.lineTo(110,s+26),t.lineTo(94,s+36),t.lineTo(64,s+16),t.lineTo(34,s+36),t.closePath(),t.fill()}let n=new Nt(e);return n.colorSpace=$e,n}_createItemBoxTexture(){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d"),n=t.createLinearGradient(0,0,128,128);n.addColorStop(0,"#fbbf24"),n.addColorStop(.5,"#f59e0b"),n.addColorStop(1,"#d97706"),t.fillStyle=n,t.fillRect(0,0,128,128),t.strokeStyle="#fef08a",t.lineWidth=10,t.strokeRect(5,5,118,118),t.fillStyle="#ffffff",t.font="bold 82px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("?",64,68);let i=new Nt(e);return i.colorSpace=$e,i}_buildStartGantry(e){let t=e.samples[0],n=Math.atan2(t.tangent.x,t.tangent.z),i=new et;i.position.copy(t.point),i.rotation.y=n;let s=t.halfWidth+1,a=new Oe({color:3359061}),o=new Oe({color:14870768}),c=new Oe({color:4674921});for(let M of[-1,1]){let E=new le(new Ae(1.7,.7,1.7),c);E.position.set(M*s,.35,0);let b=new le(new Ae(.85,6.6,.85),o);b.position.set(M*s,3.3,0);let T=new le(new Ae(1.05,5.8,.4),a);T.position.set(M*s,3.3,0),i.add(E,b,T)}let l=new le(new Ae(s*2+1.6,.55,1.1),a);l.position.set(0,6.65,0),i.add(l);let h=document.createElement("canvas");h.width=512,h.height=96;let d=h.getContext("2d");d.fillStyle="#0f172a",d.fillRect(0,0,512,96);for(let M=0;M<512;M+=24)d.fillStyle=M/24%2===0?"#f8fafc":"#1e293b",d.fillRect(M,0,24,16),d.fillRect(M,80,24,16);d.fillStyle="#ef4444",d.fillRect(0,16,512,64),d.fillStyle="#ffffff",d.font="bold 40px sans-serif",d.textAlign="center",d.textBaseline="middle",d.fillText("START  \u2022  KART ISLAND  \u2022  FINISH",256,50);let m=new Nt(h);m.colorSpace=$e;let p=new le(new Ae(s*2+.6,1.35,.72),new Oe({map:m}));p.position.set(0,5.95,0),i.add(p);let f=new Oe({color:593174}),y=new je({color:15680580});for(let M=-2;M<=2;M++){let E=new le(new Ae(.65,.5,.9),f);E.position.set(M*1.45,5.05,0);let b=new le(new pt(.16,8,6),y);b.position.set(M*1.45,5.05,.42),i.add(E,b)}let u=document.createElement("canvas");u.width=512,u.height=64;let v=u.getContext("2d");for(let M=0;M<2;M++)for(let E=0;E<16;E++)v.fillStyle=(E+M)%2===0?"#f8fafc":"#0f172a",v.fillRect(E*32,M*32,32,32);let _=new Nt(u);_.colorSpace=$e;let g=new ln(t.halfWidth*1.94,2.5),S=new le(g,new je({map:_,side:un}));S.rotation.x=-Math.PI/2,S.position.y=.05,i.add(S),this.worldGroup.add(i)}_createEnvTextures(e){let t=e.id,n=(c,l,h)=>{let d=document.createElement("canvas");d.width=c,d.height=c;let m=d.getContext("2d");l(m,c);let p=new Nt(d);return p.wrapS=Mn,p.wrapT=Mn,p.repeat.set(h,h),p.colorSpace=$e,p},i=`#${e.waterColor.toString(16).padStart(6,"0")}`,s=`#${e.groundColor.toString(16).padStart(6,"0")}`,a=n(256,(c,l)=>{if(c.fillStyle=i,c.fillRect(0,0,l,l),t==="neon"){c.strokeStyle="rgba(34, 211, 238, 0.28)",c.lineWidth=2;for(let h=0;h<l;h+=32)c.beginPath(),c.moveTo(h,0),c.lineTo(h,l),c.stroke(),c.beginPath(),c.moveTo(0,h),c.lineTo(l,h),c.stroke()}else if(t==="volcano")for(let h=0;h<28;h++)c.fillStyle=h%2===0?"rgba(251, 191, 36, 0.28)":"rgba(124, 45, 18, 0.35)",c.beginPath(),c.ellipse(h*53%l,h*97%l,26,9,h%5*.4,0,Math.PI*2),c.fill();else{c.strokeStyle="rgba(255, 255, 255, 0.22)",c.lineWidth=2.5;for(let h=16;h<l;h+=32){c.beginPath();for(let d=0;d<=l;d+=16){let m=h+Math.sin(d/l*Math.PI*4+h)*4;d===0?c.moveTo(d,m):c.lineTo(d,m)}c.stroke()}}},22),o=n(256,(c,l)=>{if(c.fillStyle=s,c.fillRect(0,0,l,l),t==="coral")for(let h=0;h<90;h++)c.fillStyle=h%3===0?"rgba(245, 158, 11, 0.16)":"rgba(255, 255, 255, 0.18)",c.fillRect(h*37%l,h*73%l,14,4);else if(t==="sakura")for(let h=0;h<80;h++)c.fillStyle=h%4===0?"rgba(244, 114, 182, 0.35)":"rgba(34, 197, 94, 0.18)",c.beginPath(),c.arc(h*41%l,h*67%l,h%4===0?3.2:8,0,Math.PI*2),c.fill();else if(t==="volcano")for(let h=0;h<70;h++)c.fillStyle=h%5===0?"rgba(249, 115, 22, 0.2)":"rgba(0, 0, 0, 0.22)",c.beginPath(),c.arc(h*59%l,h*83%l,6+h%5*2,0,Math.PI*2),c.fill();else{c.strokeStyle="rgba(139, 92, 246, 0.22)",c.lineWidth=1.5;for(let h=0;h<l;h+=32)c.beginPath(),c.moveTo(h,0),c.lineTo(h,l),c.stroke(),c.beginPath(),c.moveTo(0,h),c.lineTo(l,h),c.stroke()}},16);return{seaTex:a,groundTex:o}}_createHorizonBackdrop(e,t,n,i){let s=e.id,a=2048,o=512,c=document.createElement("canvas");c.width=a,c.height=o;let l=c.getContext("2d"),h=`#${e.skyColor.toString(16).padStart(6,"0")}`,d=`#${e.fogColor.toString(16).padStart(6,"0")}`,m=l.createLinearGradient(0,0,0,o);m.addColorStop(0,h),m.addColorStop(.62,d),m.addColorStop(1,d),l.fillStyle=m,l.fillRect(0,0,a,o);let p=s==="neon"?1480:1020,f=s==="volcano"?260:145,y=s==="volcano"?"rgba(251, 146, 60, 0.7)":s==="neon"?"rgba(224, 242, 254, 0.75)":"rgba(255, 251, 235, 0.85)",u=l.createRadialGradient(p,f,8,p,f,150);if(u.addColorStop(0,y),u.addColorStop(.35,s==="volcano"?"rgba(234, 88, 12, 0.28)":"rgba(255, 255, 255, 0.24)"),u.addColorStop(1,"rgba(255, 255, 255, 0)"),l.fillStyle=u,l.fillRect(p-160,f-160,320,320),s==="coral"||s==="sakura"||s==="highway")for(let M=0;M<20;M++){let E=(M*115+25)%a,b=78+M%4*38;l.fillStyle="rgba(148, 163, 184, 0.22)",l.beginPath(),l.ellipse(E,b+8,66,16,0,0,Math.PI*2),l.fill(),l.fillStyle="rgba(255, 255, 255, 0.75)",l.beginPath(),l.ellipse(E,b,62,18,0,0,Math.PI*2),l.ellipse(E-26,b-8,34,15,0,0,Math.PI*2),l.ellipse(E+28,b-10,38,17,0,0,Math.PI*2),l.fill()}if(s==="coral"){l.fillStyle="rgba(12, 107, 148, 0.34)",l.beginPath(),l.moveTo(0,o);for(let M=0;M<=a;M+=64)l.lineTo(M,o-105-Math.sin(M*.008)*38-Math.cos(M*.02)*18);l.lineTo(a,o),l.fill(),l.fillStyle="rgba(21, 128, 61, 0.58)";for(let M=0;M<9;M++){let E=M*240;l.beginPath(),l.moveTo(E,o),l.quadraticCurveTo(E+115,o-110-M%3*32,E+235,o),l.fill()}l.fillStyle="#f8fafc",l.fillRect(460,o-165,18,72),l.fillStyle="#dc2626",l.fillRect(460,o-148,18,14),l.fillRect(460,o-118,18,14),l.fillStyle="#fef08a",l.beginPath(),l.arc(469,o-170,9,0,Math.PI*2),l.fill();for(let M of[210,880,1420,1810])l.fillStyle="rgba(255,255,255,0.85)",l.beginPath(),l.moveTo(M,o-32),l.lineTo(M+12,o-68),l.lineTo(M+24,o-32),l.fill()}else if(s==="volcano")for(let M=0;M<2;M++){l.fillStyle=M===0?"rgba(68, 64, 60, 0.65)":"rgba(28, 25, 23, 0.92)";let E=M===0?180:145;for(let b=0;b<Math.ceil(a/E)+1;b++){let T=b*E-20,P=(M===0?175:135)+b%4*36;l.beginPath(),l.moveTo(T-30,o),l.lineTo(T+E*.45,o-P),l.lineTo(T+E*.58,o-P+12),l.lineTo(T+E+30,o),l.fill(),M===1&&b%3===0&&(l.fillStyle="rgba(249, 115, 22, 0.72)",l.beginPath(),l.ellipse(T+E*.5,o-P+8,16,6,0,0,Math.PI*2),l.fill(),l.fillStyle="rgba(28, 25, 23, 0.92)")}}else if(s==="sakura"){l.fillStyle="rgba(71, 85, 105, 0.35)",l.beginPath(),l.moveTo(0,o);for(let M=0;M<=a;M+=64)l.lineTo(M,o-115-Math.sin(M*.007)*35);l.lineTo(a,o),l.fill(),l.fillStyle="rgba(71, 85, 105, 0.68)",l.beginPath(),l.moveTo(740,o),l.lineTo(960,o-245),l.lineTo(1060,o-245),l.lineTo(1280,o),l.fill(),l.fillStyle="rgba(248, 250, 252, 0.92)",l.beginPath(),l.moveTo(902,o-180),l.lineTo(960,o-245),l.lineTo(1060,o-245),l.lineTo(1118,o-180),l.lineTo(1065,o-195),l.lineTo(1010,o-175),l.lineTo(955,o-195),l.fill(),l.fillStyle="rgba(54, 83, 20, 0.52)";for(let M=0;M<10;M++){let E=M*210;l.beginPath(),l.moveTo(E,o),l.quadraticCurveTo(E+105,o-98-M%2*28,E+215,o),l.fill()}l.fillStyle="rgba(30, 41, 59, 0.72)";for(let M=0;M<4;M++){let E=42-M*6;l.fillRect(420-E*.5,o-95-M*22,E,14)}l.fillRect(418,o-195,4,30)}else if(s==="highway"){l.fillStyle="rgba(74, 222, 128, 0.35)";for(let E=0;E<10;E++){let b=E*220;l.beginPath(),l.moveTo(b,o),l.quadraticCurveTo(b+110,o-105-E%3*22,b+225,o),l.fill()}let M=["#e2e8f0","#cbd5e1","#bae6fd","#fef3c7","#fecdd3"];for(let E=0;E<44;E++){let b=E*47,T=70+E*41%130;l.fillStyle=M[E%M.length],l.fillRect(b,o-T,38,T),l.fillStyle=E%2===0?"#ef4444":"#3b82f6",l.fillRect(b-2,o-T-8,42,10),l.fillStyle="rgba(56, 189, 248, 0.55)";for(let P=o-T+12;P<o-14;P+=16)l.fillRect(b+7,P,9,8),l.fillRect(b+22,P,9,8)}}else{for(let M=0;M<56;M++){let E=M*37,b=95+M*53%190;l.fillStyle=M%2===0?"#090d1a":"#0f172a",l.fillRect(E,o-b,33,b),l.fillStyle=M%3===0?"rgba(34, 211, 238, 0.7)":"rgba(232, 121, 249, 0.65)",l.fillRect(E+4,o-b+8,25,3);for(let T=o-b+18;T<o-14;T+=13)(T+M)%3!==0&&(l.fillStyle=(T+M)%2===0?"rgba(224, 242, 254, 0.45)":"rgba(253, 230, 138, 0.4)",l.fillRect(E+6,T,7,6),l.fillRect(E+20,T,7,6))}l.strokeStyle="rgba(56, 189, 248, 0.65)",l.lineWidth=3,l.beginPath(),l.moveTo(1200,o-180),l.quadraticCurveTo(1450,o-65,1700,o-180),l.stroke(),l.fillStyle="#1e293b",l.fillRect(1194,o-185,12,185),l.fillRect(1694,o-185,12,185)}let v=new Nt(c);v.colorSpace=$e;let _=new qe(i,i,175,48,1,!0),g=new je({map:v,side:bt,fog:!1}),S=new le(_,g);S.position.set(t,62,n),this.worldGroup.add(S)}_createAsphaltTexture(e){let t=document.createElement("canvas");t.width=256,t.height=256;let n=t.getContext("2d"),i=`#${e.toString(16).padStart(6,"0")}`;n.fillStyle=i,n.fillRect(0,0,256,256),n.fillStyle="rgba(0, 0, 0, 0.14)",n.fillRect(54,0,38,256),n.fillRect(164,0,38,256);for(let a=0;a<650;a++){let o=a*73%256,c=a*139%256;n.fillStyle=a%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.12)",n.fillRect(o,c,2,2)}n.fillStyle="rgba(248, 250, 252, 0.72)",n.fillRect(8,0,4,256),n.fillRect(244,0,4,256),n.fillStyle="rgba(248, 250, 252, 0.55)",n.fillRect(126,16,4,96),n.fillRect(126,144,4,96);let s=new Nt(t);return s.wrapS=Kt,s.wrapT=Mn,s.colorSpace=$e,s}_createBarkTexture(e="#4a3222"){let t=document.createElement("canvas");t.width=64,t.height=128;let n=t.getContext("2d");n.fillStyle=e,n.fillRect(0,0,64,128);for(let s=0;s<48;s++)n.fillStyle=s%2===0?"rgba(0,0,0,0.22)":"rgba(255,255,255,0.08)",n.fillRect(s*11%64,s*19%128,3,18+s%14);let i=new Nt(t);return i.wrapS=Mn,i.wrapT=Mn,i.colorSpace=$e,i}_buildScenery(e){let t=e.cfg.id,n=t==="coral",i=t==="sakura",s=t==="neon",a=t==="highway",o=(p,f,y=4.2)=>{for(let v=0;v<e.sampleCount;v+=2){let _=e.samples[v],g=p-_.point.x,S=f-_.point.z,M=_.halfWidth+y;if(g*g+S*S<M*M)return!1}let u=e.shortcuts||[];for(let v of u){let _=v.end.x-v.start.x,g=v.end.z-v.start.z,S=_*_+g*g;if(S<.01)continue;let M=((p-v.start.x)*_+(f-v.start.z)*g)/S;if(M>=-.15&&M<=1.15){let E=v.start.x+_*Math.max(0,Math.min(1,M)),b=v.start.z+g*Math.max(0,Math.min(1,M));if(Math.hypot(p-E,f-b)<v.width*.5+y)return!1}}return!0},c=[];for(let p=0;p<e.sampleCount;p+=12){let f=e.samples[p],y=p%24===0?1:-1,u=f.halfWidth+6.2+p%6,v=f.point.clone().addScaledVector(f.normal,y*u);o(v.x,v.z,4.6)&&c.push({x:v.x,z:v.z,side:y,i:p,yaw:Math.atan2(f.tangent.x,f.tangent.z)})}if(c.length===0)return;let l=new yt,h=new R(0,1,0),d=(p,f,y,u)=>{if(y.length===0)return null;let v=new Ns(p,f,y.length);return y.forEach((_,g)=>{u(l,_,g,v),l.updateMatrix(),v.setMatrixAt(g,l.matrix)}),v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),this.worldGroup.add(v),v},m=(p,f,y,u=1)=>{let v=y.clone().sub(f),_=v.length();p.position.copy(f).lerp(y,.5),_>.001&&p.quaternion.setFromUnitVectors(h,v.normalize()),p.scale.set(u,_,u)};if(n){let p=new Oe({map:this._createBarkTexture("#6d4c37")}),f=new qe(.82,1,1,8),y=[],u=[],v=[],_=[],g=[],S=[];c.forEach((L,U)=>{let w=1.05+L.i%3*.14;for(let Z=0;Z<4;Z++){let he=Z/4*Math.PI*2+L.i*.2,z=new R(L.x+Math.cos(he)*.55,-.1,L.z+Math.sin(he)*.55),H=new R(L.x,.85,L.z);y.push({sPt:z,ePt:H,r:.18})}let B=new R(L.x,-.1,L.z),k=L.side*.11;for(let Z=0;Z<4;Z++){let he=k*(Z+.8),z=new R(B.x+Math.sin(-he)*1.5*w,B.y+Math.cos(he)*1.55*w,B.z+Math.cos(L.i+Z)*.12);u.push({sPt:B,ePt:z,r:(.34-Z*.045)*w}),B=z}for(let Z=0;Z<9;Z++){let he=Z/9*Math.PI*2+L.i%5*.25,z=(2.7+Z%2*.45)*w,H=.35+Z%3*.18,j=new R(Math.sin(he),.42-H*.5,Math.cos(he)).normalize(),G=B.clone().addScaledVector(j,z);G.y-=.55*w,v.push({sPt:B,ePt:G,r:.055*w});let $=new R(-j.z,0,j.x).normalize();for(let pe=1;pe<=5;pe++){let I=pe/5.5,A=B.clone().lerp(G,I);A.y+=Math.sin(I*Math.PI)*.35*w;let q=(1.15-Math.abs(I-.45)*.9)*w;for(let se of[-1,1]){let F=A.clone().addScaledVector($,se*q).addScaledVector(j,.35*w);F.y-=.38*w,_.push({sPt:A,ePt:F,r:.11*w,col:pe%2===0?1409085:2278750})}}}for(let Z=0;Z<4;Z++){let he=Z/4*Math.PI*2;g.push({x:B.x+Math.cos(he)*.34,y:B.y-.28,z:B.z+Math.sin(he)*.34})}if(U%3===0){let Z=L.x+L.side*3.2,he=L.z+1.8;o(Z,he,3.2)&&(S.push({x:Z,y:.2,z:he,sx:1.5,sy:.95,sz:1.3,col:9741240}),S.push({x:Z+1.1,y:0,z:he-.6,sx:.9,sy:.65,sz:.9,col:6583435}),S.push({x:Z-.8,y:.1,z:he+.9,sx:.75,sy:.55,sz:.8,col:13358561}))}}),d(f,p,y,(L,U)=>m(L,U.sPt,U.ePt,U.r)),d(f,p,u,(L,U)=>m(L,U.sPt,U.ePt,U.r)),d(f,new Oe({color:4153874}),v,(L,U)=>m(L,U.sPt,U.ePt,U.r));let M=new Vt(1,1,4);M.scale(1,1,.22);let E=new Oe({color:16777215}),b=new Pe;d(M,E,_,(L,U,w,B)=>{m(L,U.sPt,U.ePt,U.r),B.setColorAt(w,b.setHex(U.col))});let T=new pt(.24,8,6);d(T,new Oe({color:6044193}),g,(L,U)=>{L.position.set(U.x,U.y,U.z),L.rotation.set(0,0,0),L.scale.set(1,1.15,1)});let P=new Zi(1,1);d(P,new Oe({color:16777215}),S,(L,U,w,B)=>{L.position.set(U.x,U.y,U.z),L.rotation.set(.2,w*.7,.1),L.scale.set(U.sx,U.sy,U.sz),B.setColorAt(w,b.setHex(U.col))})}else if(i){let p=new Oe({map:this._createBarkTexture("#3f2422")}),f=new qe(.75,1,1,8),y=[],u=[],v=[],_=137,g=()=>(_=_*16807%2147483647,(_-1)/2147483646),S=[new R(-.95,.58,.36),new R(1.02,.65,-.26),new R(.24,.68,.96),new R(-.3,.72,-.92),new R(.08,.98,.08)];c.forEach((U,w)=>{let B=2.05+U.i%3*.18,k=U.x,Z=U.z;for(let j=0;j<4;j++){let G=j/4*Math.PI*2+.4;y.push({sPt:new R(k+Math.cos(G)*.48*B,-.1,Z+Math.sin(G)*.48*B),ePt:new R(k,.36*B,Z),r:.11*B})}let he=new R(k-.05*B,.75*B,Z),z=new R(k+.12*B,1.32*B,Z+.05*B);y.push({sPt:new R(k,-.1,Z),ePt:he,r:.23*B}),y.push({sPt:he,ePt:z,r:.16*B});let H=[];if(S.forEach((j,G)=>{let $=j.clone().normalize(),pe=(G===4?.78:1.06)*B,I=z.clone().addScaledVector($,pe);y.push({sPt:z,ePt:I,r:.085*B}),H.push(I);for(let A=0;A<3;A++){let q=z.clone().lerp(I,.55+A*.2),se=G*2.1+A*2.09,F=new R($.x*.7+Math.cos(se)*.55,.25+(A===1?.32:.08),$.z*.7+Math.sin(se)*.55).normalize(),te=q.clone().addScaledVector(F,(.44+A%2*.14)*B);y.push({sPt:q,ePt:te,r:.036*B}),H.push(te)}}),H.forEach(j=>{for(let G=0;G<5;G++){let $=g()*Math.PI*2,pe=(.08+Math.pow(g(),.75)*.36)*B,I=(g()-.38)*.26*B,A=(.11+g()*.09)*B;u.push({x:j.x+Math.cos($)*pe,y:j.y+I,z:j.z+Math.sin($)*pe,sc:A,rx:g()*Math.PI,ry:g()*Math.PI,tone:g()})}}),w%3===0){let j=k-U.side*2.2,G=Z;o(j,G,2.6)&&v.push({x:j,z:G})}}),d(f,p,y,(U,w)=>m(U,w.sPt,w.ePt,w.r));let M=new qi(1,0),E=new Oe({color:16777215}),b=new Pe(16020150),T=new Pe(16361684),P=new Pe(16773623),L=new Pe;if(d(M,E,u,(U,w,B,k)=>{U.position.set(w.x,w.y,w.z),U.rotation.set(w.rx,w.ry,0),U.scale.set(w.sc*1.25,w.sc*.78,w.sc*1.25),k.setColorAt(B,L.copy(w.tone<.33?b:w.tone<.72?T:P))}),v.length>0){let U=new Oe({color:9741240});d(new Ae(.9,.35,.9),U,v,(w,B)=>{w.position.set(B.x,.05,B.z),w.rotation.set(0,0,0),w.scale.set(1,1,1)}),d(new qe(.2,.28,1.35,6),U,v,(w,B)=>{w.position.set(B.x,.85,B.z),w.rotation.set(0,0,0),w.scale.set(1,1,1)}),d(new Ae(.55,.55,.55),new je({color:16707722}),v,(w,B)=>{w.position.set(B.x,1.75,B.z),w.rotation.set(0,0,0),w.scale.set(1,1,1)}),d(new Vt(.85,.5,4),U,v,(w,B)=>{w.position.set(B.x,2.25,B.z),w.rotation.set(0,Math.PI*.25,0),w.scale.set(1,1,1)})}}else if(s){let p=document.createElement("canvas");p.width=128,p.height=256;let f=p.getContext("2d");f.fillStyle="#111827",f.fillRect(0,0,128,256);for(let S=10;S<246;S+=16)for(let M=8;M<120;M+=18){let E=(M*7+S*13)%5!==0;f.fillStyle=E?(M+S)%3===0?"#bae6fd":"#fde68a":"#1f2937",f.fillRect(M,S,10,9)}let y=new Nt(p);y.colorSpace=$e;let u=new Oe({map:y,color:16777215}),v=new Oe({color:1976635});d(new Ae(4.8,2.4,4.8),v,c,(S,M)=>{S.position.set(M.x,.8,M.z),S.rotation.set(0,0,0),S.scale.set(1,1,1)}),d(new Ae(3.8,13.5,3.8),u,c,(S,M)=>{let E=.75+M.i%4*.42;S.position.set(M.x,6.2*E+1,M.z),S.rotation.set(0,0,0),S.scale.set(1,E,1)}),d(new Ae(2.4,2.2,2.4),u,c,(S,M)=>{let E=.75+M.i%4*.42;S.position.set(M.x,13*E+2,M.z),S.rotation.set(0,0,0),S.scale.set(1,1,1)}),d(new qe(.05,.18,3.2,6),new je({color:3718648}),c,(S,M)=>{let E=.75+M.i%4*.42;S.position.set(M.x,13*E+4.4,M.z),S.rotation.set(0,0,0),S.scale.set(1,1,1)});let _=c.filter(S=>o(S.x-S.side*2.4,S.z,2.4)),g=new Oe({color:6583435});d(new qe(.1,.14,5.2,6),g,_,(S,M)=>{S.position.set(M.x-M.side*2.4,2.3,M.z),S.rotation.set(0,0,0),S.scale.set(1,1,1)}),d(new Ae(1.1,.18,.35),new je({color:14742270}),_,(S,M)=>{S.position.set(M.x-M.side*2.9,4.9,M.z),S.rotation.set(0,0,0),S.scale.set(1,1,1)})}else if(a){let p=document.createElement("canvas");p.width=128,p.height=256;let f=p.getContext("2d");f.fillStyle="#f1f5f9",f.fillRect(0,0,128,256);for(let z=12;z<244;z+=20)for(let H=10;H<118;H+=22)f.fillStyle=(H+z)%3===0?"#38bdf8":"#60a5fa",f.fillRect(H,z,13,12);let y=new Nt(p);y.colorSpace=$e;let u=new Oe({map:y,color:16777215}),v=c.filter((z,H)=>H%2===0),_=c.filter((z,H)=>H%2===1),g=[16708551,14742270,16698835,14482663,15857145],S=[15680580,3900150,16347926,1096065],M=new Pe;d(new Ae(4.4,9,4.4),u,v,(z,H,j,G)=>{let $=.7+H.i%3*.45;z.position.set(H.x,4.5*$-.1,H.z),z.rotation.set(0,H.yaw,0),z.scale.set(1,$,1),G.setColorAt(j,M.setHex(g[j%g.length]))}),d(new Ae(4.8,.7,4.8),new Oe({color:16777215}),v,(z,H,j,G)=>{let $=.7+H.i%3*.45;z.position.set(H.x,9*$+.25,H.z),z.rotation.set(0,H.yaw,0),z.scale.set(1,1,1),G.setColorAt(j,M.setHex(S[j%S.length]))});let E=new Oe({color:7877903}),b=new Oe({color:16777215});d(new qe(.24,.36,2.8,7),E,_,(z,H)=>{z.position.set(H.x,1.3,H.z),z.rotation.set(0,0,0),z.scale.set(1,1,1)});let T=[];_.forEach((z,H)=>{T.push({x:z.x,y:3.3,z:z.z,r:1.55,col:H%2===0?2278750:1483594}),T.push({x:z.x-.85,y:2.8,z:z.z+.45,r:1.1,col:4906624}),T.push({x:z.x+.85,y:2.9,z:z.z-.45,r:1.15,col:1409085})}),d(new qi(1,1),b,T,(z,H,j,G)=>{z.position.set(H.x,H.y,H.z),z.rotation.set(0,j*.6,0),z.scale.setScalar(H.r),G.setColorAt(j,M.setHex(H.col))});let P=[.04,.42,.56,.88],L=new Oe({color:1409085}),U=new Oe({color:1483594}),w=new je({color:16317180});P.forEach(z=>{let H=Math.floor(z*e.sampleCount)%e.sampleCount,j=e.samples[H],G=j.halfWidth*2+2.4,$=new et;$.position.copy(j.point),$.rotation.y=Math.atan2(j.tangent.x,j.tangent.z);for(let q of[-1,1]){let se=new le(new qe(.22,.26,7.2,8),L);se.position.set(q*(G*.5),3.6,0),$.add(se)}let pe=new le(new Ae(G+.6,.42,.42),L);pe.position.set(0,7,0),$.add(pe);let I=new le(new Ae(G*.58,1.9,.22),U);I.position.set(0,6.8,0),$.add(I);let A=new le(new Ae(G*.54,.16,.26),w);A.position.set(0,7.45,0),$.add(A),this.worldGroup.add($)});let B=[];for(let z=0;z<e.sampleCount;z+=14){let H=e.samples[z],j=Math.atan2(H.tangent.x,H.tangent.z);for(let G of[-1,1]){let $=H.point.x+H.normal.x*G*(H.halfWidth+1.55),pe=H.point.z+H.normal.z*G*(H.halfWidth+1.55);B.push({x:$,y:H.point.y,z:pe,side:G,yaw:j,isYellow:(z/14+(G>0?1:0))%2===0})}}let k=new Oe({color:1467700});d(new qe(.11,.13,5.4,6),k,B,(z,H)=>{z.position.set(H.x,H.y+2.7,H.z),z.rotation.set(0,0,0),z.scale.set(1,1,1)});let Z=new je({color:16777215});d(new Ae(.08,2.3,.95),Z,B,(z,H,j,G)=>{z.position.set(H.x,H.y+3.6,H.z),z.rotation.set(0,H.yaw,0),z.scale.set(1,1,1),G.setColorAt(j,M.setHex(H.isYellow?16436245:9647082))});let he=B.filter((z,H)=>H%2===0);d(new Ae(1.5,.18,.18),new Oe({color:6583435}),he,(z,H)=>{z.position.set(H.x,H.y+5.3,H.z),z.rotation.set(0,H.yaw,0),z.scale.set(1,1,1)})}else{let p=new Zi(2.4,1),f=new Oe({color:16777215}),y=new Pe,u=[],v=[],_=[];c.forEach((M,E)=>{if(u.push({x:M.x,y:1,z:M.z,sx:1.1,sy:1.6+M.i%3*.65,sz:1,col:2696484}),o(M.x+1.4,M.z-1.1,2.8)&&u.push({x:M.x+1.4,y:.3,z:M.z-1.1,sx:.75,sy:.9,sz:.8,col:4472892}),E%2===1){let b=M.x-M.side*2,T=M.z+1.6;if(o(b,T,3)){let P=new R(b+.3,3.4,T);v.push({sPt:new R(b,-.2,T),ePt:P,r:.24}),v.push({sPt:P,ePt:new R(b-1.1,4.7,T+.7),r:.1}),v.push({sPt:P,ePt:new R(b+1.3,4.5,T-.6),r:.09})}}if(E%3===0){let b=M.x+M.side*4.2,T=M.z;o(b,T,4.6)&&_.push({x:b,z:T})}}),d(p,f,u,(M,E,b,T)=>{M.position.set(E.x,E.y,E.z),M.rotation.set(.15,b*.5,.1),M.scale.set(E.sx,E.sy,E.sz),T.setColorAt(b,y.setHex(E.col))});let g=new qe(.7,1,1,7);d(g,new Oe({color:1841431}),v,(M,E)=>m(M,E.sPt,E.ePt,E.r));let S=new Gt(4,14);S.rotateX(-Math.PI/2),d(S,new je({color:15357964}),_,(M,E)=>{M.position.set(E.x,-.25,E.z),M.rotation.set(0,0,0),M.scale.set(1,1,1)})}}_createKartMesh(e){let t=Dr(e.kartId||"formula",e.color);if(e.team==="red"||e.team==="blue"){let n=new Ar(1.15,1.42,24);n.rotateX(-Math.PI/2);let i=new je({color:e.team==="red"?15680580:3900150,transparent:!0,opacity:.72,side:un}),s=new le(n,i);s.position.y=.04,t.root.add(s),t.teamRing=s}return this.worldGroup.add(t.root),t}syncAndRender(e,t,n,i,s){for(let a of e){let o=this.kartMeshes.get(a.id);o||(o=this._createKartMesh(a),this.kartMeshes.set(a.id,o)),o.root.position.copy(a.pos),o.root.rotation.y=a.yaw,o.bodyGroup.rotation.y=a.slipAngle,o.bodyGroup.rotation.z=a.isDrifting?a.driftDir*-.09:a.steerInput*-.05;for(let l of o.wheels)l.isFront&&(l.pivot.rotation.y=-a.wheelSteer),l.wMesh.rotation.x=a.wheelSpin;let c=a.nitroTimer>0||a.miniTurboTimer>0||a.boostPadTimer>0;if(o.flameL.visible=c,o.flameR.visible=c,c){let l=a.nitroTimer>0&&a.isTeamNitro,h=(l?1.25:.85)+Math.sin(s*36)*.25;o.flameMat.color.setHex(l?959977:a.nitroTimer>0?3718648:16347926),o.flameL.scale.set(l?1.35:1,l?1.35:1,h),o.flameR.scale.set(l?1.35:1,l?1.35:1,h)}if(a.isDrifting&&a.grounded&&(Math.random()<.72&&this.spawnSkidPair(a),Math.random()<.7)){let l=a.driftCharge>.7?3718648:a.driftCharge>.3?16347926:16707722,h=new R(-Math.sin(a.yaw)*1.1,.25,-Math.cos(a.yaw)*1.1);this.spawnSpark(a.pos.clone().add(h),l)}o.shieldMesh.visible=a.shieldTimer>0,a.shieldTimer>0&&(o.shieldMesh.rotation.y+=i*2.2),o.bubbleMesh.visible=a.bubbleTimer>0,a.bubbleTimer>0?o.bodyGroup.position.y=Math.sin(s*8)*.22+.35:o.bodyGroup.position.y=0}for(let a of this.itemBoxMeshes)a.mesh.visible=a.data.active,a.data.active&&(a.mesh.rotation.y+=i*2.2,a.mesh.rotation.x+=i*1.1,a.mesh.position.y=a.data.pos.y+Math.sin(s*3.5+a.data.s*10)*.2);for(let a of this.sparkPool)a.life>0&&(a.life-=i,a.mesh.position.x+=a.vx*i,a.mesh.position.y+=a.vy*i,a.mesh.position.z+=a.vz*i,a.vy-=14*i,a.life<=0&&(a.mesh.visible=!1));for(let a of this.skidPool)a.life>0&&(a.life-=i,a.life<=0&&(a.mesh.visible=!1));if(this._syncDynamicEntities(n),t){let a=t.moveYaw!==void 0?t.moveYaw:t.yaw,o=t.yaw-a;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;let c=a+o*.32,l=Math.sin(c),h=Math.cos(c),d=7.4,m=3.6,p=new R(t.pos.x-l*d,t.pos.y+m,t.pos.z-h*d),f=new R(t.pos.x+l*6,t.pos.y+1.2,t.pos.z+h*6);this.camPos.lerp(p,Math.min(1,i*10)),this.camLook.lerp(f,Math.min(1,i*14)),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLook);let y=t.nitroTimer>0?74:t.miniTurboTimer>0||t.boostPadTimer>0?68:62;this.currentFov=mt.lerp(this.currentFov,y,Math.min(1,i*8)),Math.abs(this.camera.fov-this.currentFov)>.05&&(this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix())}this.renderer.render(this.scene,this.camera)}_syncDynamicEntities(e){if(!e)return;let t=new Set(e.hazards.map(i=>i.id));for(let[i,s]of this.hazardMeshes.entries())t.has(i)||(this.scene.remove(s),this.hazardMeshes.delete(i));for(let i of e.hazards)if(!this.hazardMeshes.has(i.id)){let s=new et,a=new Oe({color:16436245});for(let c=0;c<3;c++){let l=c/3*Math.PI*2,h=new le(new Vt(.18,.72,6),a);h.position.set(Math.cos(l)*.22,.16,Math.sin(l)*.22),h.rotation.z=-Math.cos(l)*.95,h.rotation.x=Math.sin(l)*.95,s.add(h)}let o=new le(new qe(.06,.09,.28,6),new Oe({color:7421714}));o.position.y=.42,s.add(o),s.position.copy(i.pos),this.scene.add(s),this.hazardMeshes.set(i.id,s)}let n=new Set(e.projectiles.map(i=>i.id));for(let[i,s]of this.projectileMeshes.entries())n.has(i)||(this.scene.remove(s),this.projectileMeshes.delete(i));for(let i of e.projectiles){let s=this.projectileMeshes.get(i.id);if(!s){let a=new et,o=new le(new qe(.24,.24,1.05,8),new Oe({color:14870768}));o.rotation.x=Math.PI/2;let c=new le(new Vt(.26,.5,8),new Oe({color:15680580}));c.rotation.x=Math.PI/2,c.position.z=.76;let l=new Oe({color:15680580}),h=new le(new Ae(.75,.06,.35),l);h.position.z=-.35;let d=new le(new Ae(.06,.75,.35),l);d.position.z=-.35;let m=new le(new pt(.22,6,6),new je({color:16347926}));m.position.z=-.6,a.add(o,c,h,d,m),s=a,this.scene.add(s),this.projectileMeshes.set(i.id,s)}s.position.copy(i.pos),s.rotation.y=i.yaw}}};var Bd="https://playground-e67f0-default-rtdb.asia-southeast1.firebasedatabase.app";function Hd(){let r=[window.TOWER_RTDB_URL,window.firebaseConfig&&window.firebaseConfig.databaseURL,(()=>{try{return localStorage.getItem("tower_rtdb_url")||""}catch{return""}})(),Bd];for(let e of r)if(typeof e=="string"&&/^https:\/\/.+\.firebaseio\.com|^https:\/\/.+\.firebasedatabase\.app/i.test(e.trim()))return e.trim().replace(/\/+$/,"");return""}var ea=class{constructor(){this.rtdbUrl=Hd(),this.isRtdbReady=!!this.rtdbUrl,this.roomCode="",this.playerId="",this.isHost=!1,this.roomData=null,this.pollTimer=null,this.raceSyncTimer=null,this.racePollTimer=null,this.onRoomUpdate=null,this.onRemoteRaceUpdate=null,this._pushBusy=!1,this._pollBusy=!1,this.bc=null;try{typeof BroadcastChannel<"u"&&(this.bc=new BroadcastChannel("tower_kart_rooms_v1"),this.bc.onmessage=e=>{let t=e&&e.data;!t||!this.roomCode||t.roomCode!==this.roomCode||(t.type==="ROOM_STATE"&&t.roomData?(this.roomData=t.roomData,this.onRoomUpdate&&this.onRoomUpdate(this.roomData)):t.type==="RACE_STATE"&&this.onRemoteRaceUpdate&&this.onRemoteRaceUpdate({players:t.players||null,ai:t.ai||null}))})}catch{}}genRoomCode(){return String(Math.floor(1e5+Math.random()*9e5))}async _rtdbPut(e,t){if(!this.rtdbUrl)return null;let n=await fetch(`${this.rtdbUrl}/${e}.json`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(!n.ok)throw new Error(`RTDB PUT ${n.status}`);return n.json()}async _rtdbPatch(e,t){if(!this.rtdbUrl)return null;let n=await fetch(`${this.rtdbUrl}/${e}.json`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(!n.ok)throw new Error(`RTDB PATCH ${n.status}`);return n.json()}async _rtdbGet(e){if(!this.rtdbUrl)return null;let t=await fetch(`${this.rtdbUrl}/${e}.json`);return t.ok?t.json():null}async createRoom({hostId:e,hostName:t,kartId:n="formula",trackId:i,mode:s,teamMode:a=!1,entryFee:o,aiCount:c=0}){this.cleanup();let l=this.genRoomCode();this.roomCode=l,this.playerId=e,this.isHost=!0;let h=Date.now();if(this.roomData={code:l,hostId:e,trackId:i,mode:s,teamMode:!!a,entryFee:o,status:"waiting",aiCount:c,createdAt:h,updatedAt:h,players:{[e]:{id:e,name:t,kartId:n,team:"red",ready:!0,isHost:!0,joinedAt:h}}},this.isRtdbReady)try{await this._rtdbPut(`kartRooms/${l}`,this.roomData),this._startPolling()}catch{this.isRtdbReady=!1}return this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData),this.roomData}async joinRoom(e,{playerId:t,playerName:n,kartId:i="formula"}){let s=String(e||"").trim();if(!/^\d{6}$/.test(s))return{ok:!1,error:"\u8ACB\u8F38\u5165 6 \u4F4D\u6578\u623F\u865F"};if(this.cleanup(),this.roomCode=s,this.playerId=t,this.isHost=!1,this.isRtdbReady)try{let o=await this._rtdbGet(`kartRooms/${s}`);if(!o||!o.code)return{ok:!1,error:"\u627E\u4E0D\u5230\u8A72\u623F\u9593\u6216\u5DF2\u7D50\u675F"};let c=o.players||{};if(!c[t]&&Object.keys(c).length>=10)return{ok:!1,error:"\u623F\u9593\u5DF2\u6EFF\uFF08\u4E0A\u9650 10 \u4EBA\uFF09"};let l=0,h=0;Object.values(c).forEach(f=>{f&&f.team==="blue"?h+=1:l+=1});let d=c[t]&&c[t].team||(l<=h?"red":"blue"),m=Date.now(),p={id:t,name:n,kartId:i,team:d,ready:!0,isHost:!1,joinedAt:m};return await this._rtdbPut(`kartRooms/${s}/players/${t}`,p),o.players=o.players||{},o.players[t]=p,this.roomData=o,this._startPolling(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData),{ok:!0,room:this.roomData}}catch{return{ok:!1,error:"\u9023\u7DDA\u5931\u6557\uFF0C\u5DF2\u5207\u63DB\u55AE\u4EBA AI \u6A21\u5F0F"}}let a=Date.now();return this.isHost=!0,this.roomData={code:s,hostId:t,trackId:"coral",mode:"speed",entryFee:0,status:"waiting",aiCount:0,createdAt:a,updatedAt:a,players:{[t]:{id:t,name:n,ready:!0,isHost:!0,joinedAt:a}}},this.onRoomUpdate&&this.onRoomUpdate(this.roomData),{ok:!0,room:this.roomData,fallbackSolo:!0}}async updateRoomConfig(e){if(this.roomData){if(Object.assign(this.roomData,e,{updatedAt:Date.now()}),this.isRtdbReady&&this.roomCode)try{await this._rtdbPatch(`kartRooms/${this.roomCode}`,e)}catch{}this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData)}}async updatePlayerKart(e){if(!(!this.roomData||!this.playerId)){if(this.roomData.players&&this.roomData.players[this.playerId]&&(this.roomData.players[this.playerId].kartId=e),this.isRtdbReady&&this.roomCode)try{await this._rtdbPatch(`kartRooms/${this.roomCode}/players/${this.playerId}`,{kartId:e})}catch{}this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData)}}async updatePlayerTeam(e){if(!this.roomData||!this.playerId)return;let t=e==="blue"?"blue":"red";if(this.roomData.players&&this.roomData.players[this.playerId]&&(this.roomData.players[this.playerId].team=t),this.isRtdbReady&&this.roomCode)try{await this._rtdbPatch(`kartRooms/${this.roomCode}/players/${this.playerId}`,{team:t})}catch{}this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData)}async fillAI(e=9){await this.updateRoomConfig({aiCount:Math.max(0,Math.min(9,e))})}async startRace(){if(this.isRtdbReady&&this.roomCode)try{await this._rtdbPut(`kartRooms/${this.roomCode}/raceState`,null),await this._rtdbPut(`kartRooms/${this.roomCode}/aiState`,null)}catch{}await this.updateRoomConfig({status:"racing",startedAt:Date.now()})}async resetRoomToWaiting(){this.stopRaceSync(),this.roomData&&await this.updateRoomConfig({status:"waiting"})}startRaceSync(e,t){if(this.stopRaceSync(),this.onRemoteRaceUpdate=t,!this.roomCode||!this.playerId)return;this._ssePlayers={},this._sseAi={};let n=!1,i=(c,l,h,d)=>{let m=String(l||"/").replace(/^\/+|\/+$/g,"");if(!m){d&&h&&typeof h=="object"?Object.assign(c,h):(Object.keys(c).forEach(y=>delete c[y]),h&&typeof h=="object"&&Object.assign(c,h));return}let p=m.split("/"),f=p[0];p.length===1?h===null?delete c[f]:d&&h&&typeof h=="object"&&c[f]&&typeof c[f]=="object"?Object.assign(c[f],h):c[f]=h:p.length>=2&&((!c[f]||typeof c[f]!="object")&&(c[f]={}),h===null?delete c[f][p[1]]:c[f][p[1]]=h)},s=(c,l,h)=>{if(typeof EventSource>"u"||!this.isRtdbReady)return null;try{let d=new EventSource(`${this.rtdbUrl}/kartRooms/${this.roomCode}/${c}.json`),m=(p,f)=>{try{let y=JSON.parse(p.data);if(!y||typeof y!="object")return;i(l,y.path,y.data,f),n=!0,this.onRemoteRaceUpdate&&this.onRemoteRaceUpdate(h?{players:null,ai:l}:{players:l,ai:null})}catch{}};return d.addEventListener("put",p=>m(p,!1)),d.addEventListener("patch",p=>m(p,!0)),d.onerror=()=>{n=!1},d}catch{return null}};this.isRtdbReady&&(this._raceEs=s("raceState",this._ssePlayers,!1),this.isHost||(this._aiEs=s("aiState",this._sseAi,!0)));let a=async()=>{if(!this.roomCode||!this.playerId||this._pushBusy)return;let c=e?e():null;if(c){if(this.bc)try{this.bc.postMessage({type:"RACE_STATE",roomCode:this.roomCode,players:{[this.playerId]:c.player},ai:this.isHost&&c.ai?c.ai:null})}catch{}if(this.isRtdbReady){this._pushBusy=!0;try{await this._rtdbPut(`kartRooms/${this.roomCode}/raceState/${this.playerId}`,c.player),this.isHost&&c.ai&&await this._rtdbPut(`kartRooms/${this.roomCode}/aiState`,c.ai)}catch{}finally{this._pushBusy=!1}}}},o=async()=>{if(!(!this.roomCode||!this.isRtdbReady||this._pollBusy||n)){this._pollBusy=!0;try{let[c,l]=await Promise.all([this._rtdbGet(`kartRooms/${this.roomCode}/raceState`),this.isHost?Promise.resolve(null):this._rtdbGet(`kartRooms/${this.roomCode}/aiState`)]);this.onRemoteRaceUpdate&&(c||l)&&this.onRemoteRaceUpdate({players:c||null,ai:l||null})}catch{}finally{this._pollBusy=!1}}};this.raceSyncTimer=setInterval(a,65),this.isRtdbReady&&(this.racePollTimer=setInterval(o,350))}stopRaceSync(){if(this._raceEs){try{this._raceEs.close()}catch{}this._raceEs=null}if(this._aiEs){try{this._aiEs.close()}catch{}this._aiEs=null}this.raceSyncTimer&&(clearInterval(this.raceSyncTimer),this.raceSyncTimer=null),this.racePollTimer&&(clearInterval(this.racePollTimer),this.racePollTimer=null),this.onRemoteRaceUpdate=null,this._pushBusy=!1,this._pollBusy=!1}async leaveRoom(){let e=this.roomCode,t=this.playerId;if(this.isRtdbReady&&e&&t)try{await this._rtdbPut(`kartRooms/${e}/players/${t}`,null)}catch{}this.cleanup()}_broadcastLocal(){if(this.bc&&this.roomData)try{this.bc.postMessage({type:"ROOM_STATE",roomCode:this.roomCode,roomData:this.roomData})}catch{}}_startPolling(){this.pollTimer&&clearInterval(this.pollTimer),!(!this.isRtdbReady||!this.roomCode)&&(this.pollTimer=setInterval(async()=>{if(this.roomCode)try{let e=await this._rtdbGet(`kartRooms/${this.roomCode}`);e&&(this.roomData=e,this.onRoomUpdate&&this.onRoomUpdate(this.roomData))}catch{}},1500))}cleanup(){this.stopRaceSync(),this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null),this.roomCode="",this.playerId="",this.isHost=!1,this.roomData=null}};var ko=class{constructor(){this.ctx=null;try{this.muted=localStorage.getItem("tower_kart_muted")==="1"}catch{this.muted=!1}}ensureCtx(){if(this.muted)return null;if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}setMuted(e){this.muted=!!e;try{localStorage.setItem("tower_kart_muted",this.muted?"1":"0")}catch{}}tone(e,t=.08,n="sine",i=.12,s=0,a=null){let o=this.ensureCtx();if(!o)return;let c=o.currentTime+s,l=o.createOscillator(),h=o.createGain();l.type=n,l.frequency.setValueAtTime(e,c),a!==null&&l.frequency.exponentialRampToValueAtTime(Math.max(20,a),c+t),h.gain.setValueAtTime(i,c),h.gain.exponentialRampToValueAtTime(.001,c+t),l.connect(h),h.connect(o.destination),l.start(c),l.stop(c+t+.02)}countdown(e=!1){e?this.tone(880,.28,"triangle",.18,0,1174):this.tone(440,.14,"sine",.14)}driftTick(){this.tone(240+Math.random()*80,.04,"sawtooth",.03)}miniTurbo(){this.tone(360,.18,"sawtooth",.12,0,720),this.tone(540,.14,"triangle",.1,.03,960)}nitro(){this.tone(280,.35,"sawtooth",.14,0,920),this.tone(420,.35,"triangle",.12,.04,1280)}boostPad(){this.tone(520,.2,"triangle",.14,0,1040)}itemPickup(){this.tone(587,.07,"sine",.12,0),this.tone(880,.12,"sine",.12,.06)}itemUse(){this.tone(660,.1,"triangle",.12,0,440)}hit(){this.tone(180,.25,"sawtooth",.16,0,65)}shieldBlock(){this.tone(740,.12,"sine",.14,0,1100)}lap(){this.tone(523,.1,"triangle",.14,0),this.tone(659,.1,"triangle",.14,.08),this.tone(784,.18,"triangle",.16,.16)}finish(e=1){e===1?[523,659,784,1046].forEach((t,n)=>{this.tone(t,.22,"triangle",.15,n*.09)}):[440,523,659].forEach((t,n)=>{this.tone(t,.18,"sine",.12,n*.1)})}},rt=new ko;(function(){"use strict";function r(N,x=""){try{return localStorage.getItem(N)||x}catch{return x}}function e(N,x){try{localStorage.setItem(N,x)}catch{}}function t(){let N=new Date;return`${String(N.getHours()).padStart(2,"0")}:${String(N.getMinutes()).padStart(2,"0")}`}function n(N){let x=Math.max(0,Math.floor(N)),D=Math.floor(x/6e4),O=Math.floor(x%6e4/1e3),Y=Math.floor(x%1e3/10);return`${String(D).padStart(2,"0")}:${String(O).padStart(2,"0")}.${String(Y).padStart(2,"0")}`}function i(N){return N===1?"1st":N===2?"2nd":N===3?"3rd":`${N}th`}let s={id:r("tower_guest_id","")||`guest_${Math.random().toString(36).slice(2,8)}`,towerPlayerId:r("tower_active_auth_id",""),isAuthenticated:!1,nickname:"\u9B3C\u5CF6\u8ECA\u624B",coins:500,logs:[],ownedKarts:["formula"]};e("tower_guest_id",s.id);function a(){return s.towerPlayerId?`tower_profile_mirror_v1_${s.towerPlayerId}`:`tower_guest_mirror_v1_${s.id}`}function o(N){let x=Lt(N);return x.price<=0?!0:Array.isArray(s.ownedKarts)&&s.ownedKarts.includes(x.id)}function c(N){let x=new Set(["formula"]);Array.isArray(N)&&N.forEach(D=>{typeof D=="string"&&D.startsWith("kart_")&&x.add(D.slice(5))}),s.ownedKarts=Array.from(x)}function l(){try{let N=r(a(),"");if(N){let x=JSON.parse(N);x.nickname&&(s.nickname=String(x.nickname).slice(0,12)),Number.isFinite(Number(x.coins))&&(s.coins=Math.max(0,Math.round(Number(x.coins)))),Array.isArray(x.logs)&&(s.logs=x.logs.slice(0,30)),Array.isArray(x.ownedKarts)&&(s.ownedKarts=Array.from(new Set(["formula",...x.ownedKarts])))}}catch{}U(),ie()}function h(){e(a(),JSON.stringify({nickname:s.nickname,coins:s.coins,logs:s.logs.slice(0,30),ownedKarts:s.ownedKarts}))}function d(N=!0){h(),U();try{window.parent&&window.parent!==window&&window.parent.postMessage({type:"TOWER_CHILD_PROFILE_SYNC",coins:s.coins,nickname:s.nickname,logs:s.logs,persistCloud:N,fromAuth:s.isAuthenticated,expectedPlayerId:s.towerPlayerId||""},"*")}catch{}}function m(N,x){let D=Math.round(Number(N)||0);s.coins=Math.max(0,s.coins+D),s.logs.unshift({floor:"5F",reason:x,delta:D,time:t()}),s.logs=s.logs.slice(0,30),d(!0)}function p(N){try{if(window.parent&&window.parent!==window)return window.parent.postMessage(N,"*"),!0}catch{}return!1}function f(N="lobby",x="",D=0){p({type:"TOWER_CHILD_PRESENCE_UPDATE",floor:"5F",gameName:"\u9B3C\u5CF6\u5361\u4E01\u8ECA",status:N,roomCode:x,entryFee:D})}let y=10,u={view:"lobby",trackId:"coral",mode:"speed",teamMode:!1,kartId:Lt(r("tower_kart_selected_id","formula")).id,entryFee:0,aiCount:0,autoMiniTurbo:r("tower_kart_auto_mt","0")==="1"},v=new ea,_=null,g=null,S=0,M=0,E={left:!1,right:!1,touchSteer:0,drift:!1,brake:!1};function b(){if(E.touchSteer!==0)return E.touchSteer;let N=0;return E.left&&(N-=1),E.right&&(N+=1),N}let T=N=>document.getElementById(N),P=null;function L(N){let x=T("kartToast");x&&(x.textContent=N,x.classList.add("show"),P&&clearTimeout(P),P=setTimeout(()=>x.classList.remove("show"),2e3))}function U(){let N=T("lobbyCoinValue"),x=T("lobbyNickValue");N&&(N.textContent=String(s.coins)),x&&(x.textContent=s.nickname||"\u9B3C\u5CF6\u8ECA\u624B")}function w(){let N=T("rtdbStatusBadge");N&&(v.isRtdbReady?(N.textContent="\u{1F310} \u96F2\u7AEF\u9023\u7DDA\u623F\u9593\u5C31\u7DD2",N.className="rtdb-badge online"):(N.textContent="\u{1F916} \u55AE\u4EBA / AI \u6A21\u5F0F\uFF08RTDB \u672A\u8A2D\u5B9A\uFF09",N.className="rtdb-badge fallback"))}let B={kart:"kartPickerModal",track:"trackPickerModal",mode:"modePickerModal",bet:"betPickerModal",join:"joinRoomModal"};function k(){let N=Lt(u.kartId),x=zn[u.trackId]||zn.coral;T("summaryKartName")&&(T("summaryKartName").textContent=`${N.icon} ${N.name}`),T("summaryTrackName")&&(T("summaryTrackName").textContent=x.name),T("summaryModeName")&&(u.teamMode?T("summaryModeName").textContent=u.mode==="item"?"\u{1F6E1}\uFE0F\u{1F381} \u7D44\u968A\u9053\u5177":"\u{1F534}\u{1F535} \u7D44\u968A\u7AF6\u901F":T("summaryModeName").textContent=u.mode==="item"?"\u{1F381} \u500B\u4EBA\u9053\u5177":"\u{1F3C1} \u500B\u4EBA\u7AF6\u901F"),T("summaryFeeName")&&(T("summaryFeeName").textContent=u.entryFee>0?`\u{1FA99} ${u.entryFee}`:"\u514D\u8CBB\u7DF4\u8ECA")}function Z(N){if((N==="track"||N==="mode"||N==="bet")&&v.roomData&&!v.isHost){L("\u26A0\uFE0F \u50C5\u623F\u4E3B\u53EF\u8ABF\u6574\u8CFD\u9053\u3001\u6A21\u5F0F\u8207\u8CED\u91D1");return}let x=B[N];if(!x)return;let D=T(x);D&&(D.classList.add("open"),N==="track"&&requestAnimationFrame(()=>nr()))}function he(N){if(!N){Object.values(B).forEach(D=>T(D)?.classList.remove("open"));return}let x=B[N];x&&T(x)?.classList.remove("open")}function z(){document.querySelectorAll("[data-track]").forEach(x=>{x.classList.toggle("active",x.getAttribute("data-track")===u.trackId)}),document.querySelectorAll("[data-mode]").forEach(x=>{let D=x.getAttribute("data-mode"),O=x.getAttribute("data-team")==="true";x.classList.toggle("active",D===u.mode&&O===u.teamMode)});let N=[0,50,200].includes(u.entryFee);document.querySelectorAll("[data-fee]").forEach(x=>{let D=x.getAttribute("data-fee");D==="custom"?(x.classList.toggle("active",!N),x.textContent=N?"\u270F\uFE0F \u81EA\u8A02":`\u270F\uFE0F \u81EA\u8A02 (${u.entryFee}\u{1FA99})`):x.classList.toggle("active",Number(D)===u.entryFee)})}let H=new Map,j=null,G=null,$=null;function pe(N,x,D){let O=Lt(N),Y=x!==void 0?x:O.color,V=D!==void 0?D:O.accent,oe=`${O.id}_${Y}_${V}`;if(H.has(oe))return H.get(oe);try{if(!j){let fe=document.createElement("canvas");fe.width=240,fe.height=144,j=new Fn({canvas:fe,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),j.setPixelRatio(1),j.setSize(240,144,!1),j.setClearColor(0,0),G=new si,G.add(new Pr(16777215,.98));let ge=new hn(14742270,1.5);ge.position.set(4,7,5),G.add(ge);let Se=new hn(3718648,.9);Se.position.set(-5,3,-4),G.add(Se),$=new gt(34,240/144,.1,40),$.position.set(0,1.45,3.55),$.lookAt(0,.45,0)}let ee=Dr(O.id,Y,V),re=ee&&ee.root?ee.root:ee;re.rotation.y=Math.PI*.25,G.add(re),j.clear(),j.render(G,$);let me=j.domElement.toDataURL("image/png");return G.remove(re),H.set(oe,me),me}catch{return H.set(oe,""),""}}function I(N,x,D){let O=pe(N.id,x,D);return O?`<img class="paddock-kart-img" src="${O}" alt="${Ze(N.name)}" />`:`<span class="paddock-kart-ico">${N.icon}</span>`}function A(){if(!v.roomData){T("roomCodeDisplay")&&(T("roomCodeDisplay").textContent="------"),T("roomCountBadge")&&(T("roomCountBadge").textContent="\u958B\u623F\u4E2D..."),k();return}let N=v.roomData;N.trackId&&zn[N.trackId]&&(u.trackId=N.trackId),N.mode&&(u.mode=N.mode==="item"?"item":"speed"),N.teamMode!==void 0&&(u.teamMode=!!N.teamMode),N.entryFee!==void 0&&(u.entryFee=Number(N.entryFee)||0),N.aiCount!==void 0&&(u.aiCount=Math.max(0,Math.min(y-1,Number(N.aiCount)||0))),z(),k(),T("roomCodeDisplay")&&(T("roomCodeDisplay").textContent=N.code);let x=s.towerPlayerId||s.id,D=T("roomPlayersList"),O=Object.values(N.players||{}).sort((Ne,ze)=>{let Te=Number(Ne.joinedAt||0)-Number(ze.joinedAt||0);return Te!==0?Te:String(Ne.id||"").localeCompare(String(ze.id||""))}),Y=Math.max(0,Math.min(y-O.length,Number(N.aiCount)||0)),V=Math.min(y,O.length+Y),oe=T("roomCountBadge");oe&&(oe.textContent=u.teamMode?`\u7D05\u85CD\u7D44\u968A \xB7 \u771F\u4EBA ${O.length} \xB7 AI ${Y} \xB7 \u9EDE\u81EA\u5DF1\u5E2D\u4F4D\u63DB\u968A`:`\u771F\u4EBA ${O.length} \xB7 AI ${Y} \xB7 \u5171 ${V}/${y} \u5E2D`);let ee=0,re=0,me=O.slice(0,y).map((Ne,ze)=>{let Te=Ne.team==="blue"?"blue":Ne.team==="red"||ze%2===0?"red":"blue";return Te==="blue"?re+=1:ee+=1,Te}),fe=1,ge=O.slice(0,y).map((Ne,ze)=>{let Te=Lt(Ne.kartId||"formula"),xe=String(Ne.id)===String(x),De=me[ze],He=u.teamMode?` team-${De}`:"",ve=u.teamMode?`<span class="slot-tag team-${De}">${De==="red"?"\u{1F534} \u7D05\u968A":"\u{1F535} \u85CD\u968A"}</span>`:Ne.isHost?'<span class="slot-tag host">\u{1F451} \u623F\u4E3B</span>':'<span class="slot-tag ready">\u2705 \u5C31\u7DD2</span>',Me=u.teamMode&&xe?' onclick="KartApp.toggleMyTeam()" style="cursor:pointer;" title="\u9EDE\u64CA\u5207\u63DB\u7D05/\u85CD\u968A"':"";return`
        <div class="paddock-card player${xe?" is-me":""}${He}"${Me}>
          <div class="paddock-top">
            <span class="seat-num">P${fe++}</span>
            ${ve}
          </div>
          <div class="paddock-kart">
            ${I(Te)}
            <span class="paddock-kart-name">${Te.name}</span>
          </div>
          <div class="paddock-driver">${xe?"\u2B50 ":""}${Ze(Ne.name||"\u9B3C\u5CF6\u8ECA\u624B")}</div>
        </div>
      `}).join("");for(let Ne=0;Ne<Y;Ne++){let ze=pi[Ne%pi.length],Te=Lt(ze.kartId),xe="red";ee<=re?(xe="red",ee+=1):(xe="blue",re+=1);let De=u.teamMode?` team-${xe}`:"",He=u.teamMode?`<span class="slot-tag team-${xe}">${xe==="red"?"\u{1F534} \u7D05\u968AAI":"\u{1F535} \u85CD\u968AAI"}</span>`:'<span class="slot-tag ai">\u{1F916} AI</span>';ge+=`
        <div class="paddock-card ai${De}">
          <div class="paddock-top">
            <span class="seat-num">P${fe++}</span>
            ${He}
          </div>
          <div class="paddock-kart">
            ${I(Te,ze.color,ze.accent)}
            <span class="paddock-kart-name">${Te.name}</span>
          </div>
          <div class="paddock-driver">${Ze(ze.name)}</div>
        </div>
      `}for(;fe<=y;)ge+=`
        <button type="button" class="paddock-card empty" onclick="KartApp.openInviteModal()">
          <span class="seat-num">P${fe++}</span>
          <span>\uFF0B \u9080\u8ACB\u5CF6\u53CB</span>
        </button>
      `;D.innerHTML=ge;let Se=T("btnFillAI"),be=T("btnStartRoomRace"),We=T("roomGuestWaitHint");Se&&(Se.style.display=v.isHost?"":"none"),be&&(be.style.display=v.isHost?"":"none"),We&&(We.style.display=v.isHost?"none":"")}v.onRoomUpdate=N=>{A();let x=Number(N&&N.startedAt)||0;N&&N.status==="racing"&&u.view!=="race"&&x>M&&(M=x,kt({trackId:N.trackId||u.trackId,mode:N.mode||u.mode,teamMode:!!N.teamMode,entryFee:Number(N.entryFee)||0,aiCount:Number(N.aiCount)||0,roomCode:N.code}))};function q(){v.roomData&&v.isHost&&v.updateRoomConfig({trackId:u.trackId,mode:u.mode,teamMode:u.teamMode,entryFee:u.entryFee,aiCount:u.aiCount})}function se(N){u.trackId=zn[N]?N:"coral",z(),k(),q(),he("track")}function F(N,x=!1){u.mode=N==="item"?"item":"speed",u.teamMode=!!x,z(),k(),q(),he("mode")}function te(){if(!u.teamMode||!v.roomData)return;let N=s.towerPlayerId||s.id,x=v.roomData.players&&v.roomData.players[N],O=(x&&x.team==="blue"?"blue":"red")==="red"?"blue":"red";v.updatePlayerTeam(O),L(O==="red"?"\u{1F534} \u5DF2\u5207\u63DB\u81F3\u7D05\u968A":"\u{1F535} \u5DF2\u5207\u63DB\u81F3\u85CD\u968A")}function W(N){let x=Math.max(0,Math.round(Number(N)||0));return x>0&&s.coins<x?(L(`\u26A0\uFE0F \u7A7A\u5CF6\u91D1\u5E63\u4E0D\u8DB3\uFF08\u9700\u8981 ${x} \u{1FA99}\uFF0C\u76EE\u524D ${s.coins} \u{1FA99}\uFF09`),!1):(u.entryFee=x,z(),k(),q(),!0)}function X(){if(v.roomData&&!v.isHost){L("\u26A0\uFE0F \u50C5\u623F\u4E3B\u53EF\u8ABF\u6574\u8CFD\u9053\u3001\u6A21\u5F0F\u8207\u8CED\u91D1");return}let N=T("customFeeModal"),x=T("customFeeInput");x&&(x.value=u.entryFee>0?String(u.entryFee):"100",setTimeout(()=>x.focus(),60)),N&&N.classList.add("open")}function K(){let N=T("customFeeInput"),x=Number(N?.value);if(!Number.isFinite(x)||x<0||!Number.isInteger(x)){L("\u26A0\uFE0F \u8ACB\u8F38\u5165\u6709\u6548\u7684\u6574\u6578\u91D1\u984D\uFF080 \u4EE5\u4E0A\uFF09");return}W(x)&&(T("customFeeModal")?.classList.remove("open"),he("bet"),L(`\u{1FA99} \u5DF2\u8A2D\u5B9A\u81EA\u8A02\u5E95\u6CE8\uFF1A${x} \u{1FA99}`))}function ne(N){u.aiCount=Math.max(0,Math.min(y-1,Number(N)||0)),z(),k(),q()}function ie(){o(u.kartId)||(u.kartId="formula",e("tower_kart_selected_id","formula")),document.querySelectorAll("[data-kart]").forEach(N=>{let x=N.getAttribute("data-kart"),D=Lt(x),O=o(x),Y=O&&x===u.kartId;N.classList.toggle("active",Y),N.classList.toggle("locked",!O);let V=N.querySelector(".kart-price-badge");V||(V=document.createElement("div"),V.className="kart-price-badge",N.appendChild(V)),O?Y?(V.textContent="\u2705 \u99D5\u99DB\u4E2D",V.className="kart-price-badge equipped"):(V.textContent="\u5DF2\u64C1\u6709",V.className="kart-price-badge owned"):(V.textContent=`\u{1F512} \u{1F4B0}${D.price.toLocaleString()}`,V.className="kart-price-badge locked")}),tr(u.kartId)}function C(N){let x=Lt(N);if(!o(x.id)){if(s.coins<x.price){L(`\u26A0\uFE0F \u7A7A\u5CF6\u91D1\u5E63\u4E0D\u8DB3\uFF08\u89E3\u9396\u300C${x.name}\u300D\u9700\u8981 \u{1F4B0}${x.price.toLocaleString()}\uFF0C\u76EE\u524D \u{1F4B0}${s.coins.toLocaleString()}\uFF09`);return}if(!window.confirm(`\u662F\u5426\u82B1\u8CBB \u{1F4B0}${x.price.toLocaleString()} \u8CFC\u8CB7\u300C${x.icon} ${x.name}\u300D\uFF1F`))return;!!(window.parent&&window.parent!==window)?(window.parent.postMessage({type:"TOWER_UNLOCK_KART",kartId:x.id,price:x.price,name:x.name},"*"),s.coins=Math.max(0,s.coins-x.price),s.ownedKarts=Array.from(new Set([...s.ownedKarts,x.id])),u.kartId=x.id,e("tower_kart_selected_id",u.kartId),h(),U(),ie(),k(),v.roomData&&v.updatePlayerKart(u.kartId),L(`\u{1F389} \u5DF2\u8CFC\u8CB7\u4E26\u88DD\u5099\u300C${x.icon} ${x.name}\u300D\uFF01`)):(m(-x.price,`\u8CFC\u8CB7\u5361\u4E01\u8ECA\uFF1A${x.name}`),s.ownedKarts=Array.from(new Set([...s.ownedKarts,x.id])),u.kartId=x.id,e("tower_kart_selected_id",u.kartId),h(),ie(),k(),v.roomData&&v.updatePlayerKart(u.kartId),L(`\u{1F389} \u5DF2\u8CFC\u8CB7\u4E26\u88DD\u5099\u300C${x.icon} ${x.name}\u300D\uFF01`)),he("kart");return}u.kartId=x.id,e("tower_kart_selected_id",u.kartId),ie(),k(),v.roomData&&v.updatePlayerKart(u.kartId),he("kart")}function ce(N){return N>0&&s.coins<N?(L(`\u26A0\uFE0F \u7A7A\u5CF6\u91D1\u5E63\u4E0D\u8DB3\uFF08\u8CFD\u9053\u5E95\u6CE8\u9700\u8981 ${N} \u{1FA99}\uFF0C\u76EE\u524D ${s.coins} \u{1FA99}\uFF09`),!1):!0}function J(){if(!o(u.kartId)){L("\u26A0\uFE0F \u8ACB\u5148\u89E3\u9396\u6216\u9078\u64C7\u5DF2\u64C1\u6709\u7684\u8ECA\u8F1B\uFF01");return}ce(u.entryFee)&&kt({trackId:u.trackId,mode:u.mode,teamMode:u.teamMode,entryFee:u.entryFee,aiCount:u.aiCount})}let Q=null;async function de(N=!1){if(!o(u.kartId))if(N)u.kartId="starter";else{L("\u26A0\uFE0F \u8ACB\u5148\u89E3\u9396\u6216\u9078\u64C7\u5DF2\u64C1\u6709\u7684\u8ECA\u8F1B\uFF01");return}if(!ce(u.entryFee))if(N)u.entryFee=0;else return;v.roomData&&await v.leaveRoom();let x=s.towerPlayerId||s.id;await v.createRoom({hostId:x,hostName:s.nickname||"\u9B3C\u5CF6\u8ECA\u624B",kartId:u.kartId,trackId:u.trackId,mode:u.mode,teamMode:u.teamMode,entryFee:u.entryFee,aiCount:u.aiCount}),f("waiting",v.roomCode,u.entryFee),N||L(`\u{1F388} \u5DF2\u958B\u555F\u6D6E\u7A7A\u5CF6\u8CFD\u9053\u623F ${v.roomCode}`)}async function _e(){return v.roomData||Q||(Q=de(!0).finally(()=>{Q=null})),Q}async function Ee(N){let x=String(N||T("joinCodeInput")?.value||"").trim();if(!x)return;u.view==="race"&&gi(),v.roomCode&&v.roomCode!==x&&await v.leaveRoom();let D=s.towerPlayerId||s.id,O=await v.joinRoom(x,{playerId:D,playerName:s.nickname||"\u9B3C\u5CF6\u8ECA\u624B",kartId:u.kartId});if(!O.ok){L(`\u26A0\uFE0F ${O.error}`);return}he("join"),T("joinCodeInput")&&(T("joinCodeInput").value=""),O.fallbackSolo?L(`\u{1F916} \u5DF2\u958B\u555F\u672C\u6A5F AI \u7DF4\u8ECA\u623F ${x}`):L(`\u{1F388} \u5DF2\u767B\u5CF6\u52A0\u5165\u8CFD\u9053\u623F ${x}`)}async function Re(){await v.leaveRoom(),A(),f("lobby","",0)}function Ue(){let N=v.roomCode||T("roomCodeDisplay")?.textContent||"";if(!(!N||N==="000000"))try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(N);else{let x=document.createElement("textarea");x.value=N,document.body.appendChild(x),x.select(),document.execCommand("copy"),x.remove()}L(`\u{1F4CB} \u5DF2\u8907\u88FD\u623F\u865F ${N}\uFF01\u5FEB\u50B3\u7D66\u597D\u53CB\u5427`)}catch{L(`\u{1F388} \u623F\u865F\uFF1A${N}`)}}let we=[],Ce=new Map,Be=null;function Ze(N){return String(N??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Le(){let N=T("inviteModal"),x=T("kartInviteFriendsContainer"),D=T("kartInviteRoomCode");if(D&&(D.textContent=v.roomCode||"------"),N&&N.classList.add("open"),!!x){if(!s.isAuthenticated){x.innerHTML=`
        <div style="font-size:0.84rem;color:#fde68a;background:rgba(245,158,11,0.14);border:1px solid rgba(251,191,36,0.4);border-radius:12px;padding:12px;line-height:1.55;">
          <p style="margin:0 0 8px;">\u{1F512} \u767B\u5165\u300C\u7A7A\u5CF6\u901A\u884C\u8B49\u300D\u5F8C\uFF0C\u5373\u53EF\u76F4\u63A5\u5411\u7DDA\u4E0A\u5CF6\u53CB\u767C\u9001\u300C\u{1F388} \u79D2\u767B\u5CF6\u300D\u5373\u6642\u5C0D\u6230\u9080\u8ACB\uFF01</p>
          <p style="margin:0;color:#cbd5e1;font-size:0.78rem;">\uFF08\u65C5\u4EBA\u8A2A\u5BA2\u4ECD\u53EF\u9EDE\u4E0A\u65B9\u300C\u{1F4CB} \u8907\u88FD\u623F\u865F\u300D\u50B3\u7D66\u670B\u53CB\u8F38\u5165\u52A0\u5165\uFF09</p>
        </div>`;return}x.innerHTML='<div style="font-size:0.84rem;color:#94a3b8;text-align:center;padding:14px;">\u8F09\u5165\u7A7A\u5CF6\u597D\u53CB\u4E2D...</div>',p({type:"TOWER_REQUEST_FRIENDS_STATUS"})||(x.innerHTML='<div style="font-size:0.84rem;color:#cbd5e1;text-align:center;padding:14px;">\u8ACB\u5F9E\u300C\u{1F388} \u904A\u6232\u4E16\u754C\u5927\u6A13\u300D\u9032\u5165 5F \u9B3C\u5CF6\u5361\u4E01\u8ECA\u4EE5\u8B80\u53D6\u7A7A\u5CF6\u597D\u53CB\u5217\u8868\uFF0C\u6216\u76F4\u63A5\u8907\u88FD\u4E0A\u65B9 6 \u78BC\u623F\u865F\u50B3\u7D66\u670B\u53CB\uFF01</div>')}}function Xe(){T("inviteModal")?.classList.remove("open")}function Fe(){let N=T("kartInviteFriendsContainer");if(!N||!s.isAuthenticated)return;if(!we.length){N.innerHTML='<div style="font-size:0.84rem;color:#cbd5e1;text-align:center;padding:14px;">\u76EE\u524D\u5C1A\u7121\u7A7A\u5CF6\u597D\u53CB\uFF01\u53EF\u56DE\u300C\u{1F388} \u7A7A\u5CF6\u5EE3\u5834 \u2192 \u{1F465} \u597D\u53CB\u300D\u65B0\u589E\u3002</div>';return}let x=Date.now(),D=we.slice().sort((oe,ee)=>{let re=oe.presence&&oe.presence.status!=="offline"&&x-Number(oe.presence.updatedAt||0)<75e3;return(ee.presence&&ee.presence.status!=="offline"&&x-Number(ee.presence.updatedAt||0)<75e3?1:0)-(re?1:0)}),O=!1,Y=`
      <div style="display:flex;align-items:center;justify-content:space-between;font-size:0.74rem;color:#94a3b8;padding:0 2px 4px;">
        <span>\u9EDE\u64CA\u300C\u{1F388} \u9080\u8ACB\u767B\u5CF6\u300D\uFF0C\u5C0D\u65B9\u756B\u9762\u5C07\u7ACB\u5373\u98C4\u51FA\u901A\u77E5</span>
        <button type="button" style="border:none;background:transparent;color:#38bdf8;font-weight:800;font-size:0.76rem;cursor:pointer;" onclick="KartApp.openInviteModal()">\u{1F504} \u91CD\u65B0\u6574\u7406</button>
      </div>`,V=D.map(oe=>{let ee=String(oe.accountId||"").trim(),re=oe.nickname||ee,me=oe.presence||{},fe=!!(me&&me.status!=="offline"&&me.updatedAt&&x-Number(me.updatedAt)<75e3),ge=fe&&me.status==="waiting"&&String(me.roomCode||"")===String(v.roomCode||""),Se=me.floor==="5F"?"\u9B3C\u5CF6\u5361\u4E01\u8ECA":me.floor==="4F"?"\u6578\u7368\u53E4\u5CF6":me.floor==="3F"?"\u9F8D\u9580\u7A7A\u5CF6":me.floor==="2F"?"\u62C9\u5BC6\u6D6E\u7A7A\u5CF6":me.floor==="1F"?"\u6C42\u751F\u71DF\u5730":"\u7A7A\u5CF6\u5EE3\u5834",be=fe?ge?`\u{1F7E2} \u5DF2\u5728\u672C\u8CFD\u9053\u623F (${v.roomCode})`:me.status==="playing"?`\u{1F3AE} ${Se} \u5C0D\u6230\u9032\u884C\u4E2D`:me.status==="waiting"&&me.roomCode?`\u{1F7E2} ${Se} \u7B49\u5F85\u5BA4 (\u623F\u865F ${me.roomCode})`:`\u{1F7E2} \u6F2B\u904A\u65BC ${me.gameName==="\u904A\u6232\u4E16\u754C\u5927\u6A13"?"\u7A7A\u5CF6\u5EE3\u5834":me.gameName||Se}`:"\u26AB \u96E2\u7DDA\uFF08\u4ECD\u53EF\u634E\u51FA\u9080\u8ACB\uFF09",We=`${v.roomCode}_${ee}`,Ne=Number(Ce.get(We)||0),ze=Ne>0?8e3-(x-Ne):0,Te=ze>0,xe=Ne>0;Te&&(O=!0);let De="";return ge?De='<button type="button" class="btn-secondary btn-xs" disabled>\u{1F3DD}\uFE0F \u540C\u623F\u4E2D</button>':Te?De=`<button type="button" class="btn-secondary btn-xs" style="color:#34d399;border-color:rgba(52,211,153,0.45);" disabled>\u2705 \u5DF2\u9001\u51FA (${Math.ceil(ze/1e3)}s)</button>`:xe?De=`<button type="button" class="btn-invite btn-xs" style="background:linear-gradient(135deg,#f59e0b,#eab308);color:#1e293b;" onclick="KartApp.inviteFriend('${Ze(ee)}', '${Ze(re)}')">\u{1F501} \u518D\u6B21\u53EC\u559A</button>`:De=`<button type="button" class="btn-invite btn-xs" onclick="KartApp.inviteFriend('${Ze(ee)}', '${Ze(re)}')">\u{1F388} \u9080\u8ACB\u767B\u5CF6</button>`,`
        <div class="friend-invite-row">
          <div style="min-width:0;">
            <div style="font-weight:800;font-size:0.86rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ze(re)} <small style="color:#94a3b8;">(${Ze(ee)})</small></div>
            <div style="font-size:0.74rem;color:${fe?"#6ee7b7":"#94a3b8"};">${Ze(be)}</div>
          </div>
          ${De}
        </div>
      `}).join("");N.innerHTML=Y+V,O&&!Be&&(Be=setTimeout(()=>{Be=null,T("inviteModal")?.classList.contains("open")&&Fe()},1e3))}function mi(N,x){if(!v.roomCode)return;let D=`${v.roomCode}_${N}`,O=Number(Ce.get(D)||0),Y=O>0;O>0&&Date.now()-O<8e3||(Ce.set(D,Date.now()),Fe(),p({type:"TOWER_SEND_ROOM_INVITE",targetId:N,floor:"5F",gameName:"\u9B3C\u5CF6\u5361\u4E01\u8ECA",roomCode:v.roomCode,entryFee:Number(v.roomData?.entryFee)||0}),L(Y?`\u{1F501} \u5DF2\u518D\u6B21\u53EC\u559A\u300C${x}\u300D\u964D\u843D\u623F\u865F ${v.roomCode}\uFF01`:`\u{1F388} \u5DF2\u53EC\u559A\u300C${x}\u300D\u964D\u843D\u623F\u865F ${v.roomCode}\uFF01`))}function kt({trackId:N,mode:x,teamMode:D=!1,entryFee:O,aiCount:Y,roomCode:V=""}){if(O>0){if(!ce(O))return;m(-O,`\u9B3C\u5CF6\u5361\u4E01\u8ECA\u5831\u540D\u8CBB (${zn[N]?.name||N})`)}Wt=!1,Vn(),rt.ensureCtx(),u.view="race",T("lobbyView").classList.remove("active"),T("raceView").classList.add("active"),T("finishModal").classList.remove("open"),T("settingsModal").classList.remove("open"),f("playing",V,O);let oe=T("kartCanvas");_||(_=new Qs(oe),window.addEventListener("resize",()=>_&&_.resize())),_.resize();let ee=Ho(N);_.buildTrackScene(ee,x);let re=s.towerPlayerId||s.id,me=V&&v.roomData&&v.roomData.players?Object.values(v.roomData.players).sort((Te,xe)=>{let De=Number(Te.joinedAt||0)-Number(xe.joinedAt||0);return De!==0?De:String(Te.id||"").localeCompare(String(xe.id||""))}):null,fe=[],ge=null,Se=0,be=0;if(me&&me.length>0){let Te=me.slice(0,y),xe=Math.max(0,Math.min(y-Te.length,Number(Y)||0)),De=Math.min(y,Te.length+xe);Te.forEach((He,ve)=>{let Me=String(He.id)===String(re),st=Lt(Me?o(u.kartId)?u.kartId:"formula":He.kartId||"formula"),Ct=ee.getStartTransform(ve,De),pn=null;D&&(pn=He.team==="blue"?"blue":He.team==="red"||ve%2===0?"red":"blue",pn==="blue"?be+=1:Se+=1);let vt=Lr({id:Me?re:String(He.id),name:He.name||"\u9B3C\u5CF6\u8ECA\u624B",kartId:st.id,isPlayer:Me,isAI:!1,color:st.color,accentColor:st.accent,startTransform:Ct,skill:1,mode:x,team:pn});vt.isRemote=!Me,vt.isRemote?(vt._netPos=vt.pos.clone(),vt._netYaw=vt.yaw,vt._netSteer=0):ge=vt,fe.push(vt)});for(let He=0;He<xe;He++){let ve=pi[He%pi.length],Me=ee.getStartTransform(Te.length+He,De),st=null;D&&(Se<=be?(st="red",Se+=1):(st="blue",be+=1));let Ct=Lr({id:ve.id,name:ve.name,kartId:ve.kartId,isPlayer:!1,isAI:!0,color:ve.color,accentColor:ve.accent,startTransform:Me,skill:ve.skill,mode:x,team:st});Ct._laneOffset=ve.lane,Ct._netPos=Ct.pos.clone(),Ct._netYaw=Ct.yaw,fe.push(Ct)}}if(!ge){let Te=Math.max(0,Math.min(y-1,Number(Y)||0)),xe=1+Te,De=Lt(o(u.kartId)?u.kartId:"formula"),He=ee.getStartTransform(0,xe),ve=D?"red":null;D&&(Se+=1),ge=Lr({id:"player",name:s.nickname||"\u9B3C\u5CF6\u8ECA\u624B",kartId:De.id,isPlayer:!0,isAI:!1,color:De.color,accentColor:De.accent,startTransform:He,skill:1,mode:x,team:ve}),fe.push(ge);for(let Me=0;Me<Te;Me++){let st=pi[Me%pi.length],Ct=ee.getStartTransform(Me+1,xe),pn=null;D&&(Se<=be?(pn="red",Se+=1):(pn="blue",be+=1));let vt=Lr({id:st.id,name:st.name,kartId:st.kartId,isPlayer:!1,isAI:!0,color:st.color,accentColor:st.accent,startTransform:Ct,skill:st.skill,mode:x,team:pn});vt._laneOffset=st.lane,fe.push(vt)}}let We=Wc();if(g={track:ee,mode:x,teamMode:!!D,teamGauge:{red:0,blue:0},entryFee:O,roomCode:V,karts:fe,playerKart:ge,itemMgr:We,hasRemoteAi:!1,countdown:3.2,lastBeep:4,started:!1,finished:!1,elapsedMs:0,lastFrameMs:performance.now(),sparkAudioCd:0},V&&v.roomCode){let Te=xe=>({x:Math.round(xe.pos.x*100)/100,y:Math.round(xe.pos.y*100)/100,z:Math.round(xe.pos.z*100)/100,yaw:Math.round(xe.yaw*1e3)/1e3,spd:Math.round(xe.speed*100)/100,str:Math.round(xe.wheelSteer*100)/100,drf:xe.isDrifting?xe.driftDir||1:0,nt:Math.round((xe.nitroTimer||0)*100)/100,itn:xe.isTeamNitro?1:0,sp:Math.round((xe.spinTimer||0)*100)/100,sh:Math.round((xe.shieldTimer||0)*100)/100,bb:Math.round((xe.bubbleTimer||0)*100)/100,lap:xe.lap,prog:Math.round((xe.totalProgress||0)*1e3)/1e3,fin:xe.finished?1:0,ft:Math.round(xe.finishTimeMs||0),t:Date.now()});v.startRaceSync(()=>{if(!g||u.view!=="race")return null;let xe={};if(v.isHost)for(let De of g.karts)De.isAI&&(xe[De.id]=Te(De));return{player:Te(g.playerKart),ai:v.isHost&&Object.keys(xe).length>0?xe:null}},({players:xe,ai:De})=>{if(!g||u.view!=="race")return;let He=(ve,Me)=>{Me&&(ve._netPos&&ve._netPos.set(Number(Me.x)||0,Number(Me.y)||0,Number(Me.z)||0),ve._netYaw=Number(Me.yaw)||0,ve._netSteer=Number(Me.str)||0,ve.speed=Number(Me.spd)||0,ve.isDrifting=!!Me.drf,ve.driftDir=Number(Me.drf)||0,ve.nitroTimer=Number(Me.nt)||0,ve.isTeamNitro=!!Me.itn,ve.spinTimer=Number(Me.sp)||0,ve.shieldTimer=Number(Me.sh)||0,ve.bubbleTimer=Number(Me.bb)||0,ve.lap=Number(Me.lap)||1,ve.totalProgress=Number(Me.prog)||0,ve.finished=!!Me.fin,ve.finishTimeMs=Number(Me.ft)||0,ve._netLastRxAt=performance.now(),ve._hasNetData=!0)};if(xe)for(let ve of g.karts)ve.isRemote&&xe[ve.id]&&He(ve,xe[ve.id]);if(De&&!v.isHost){let ve=!1;for(let Me of g.karts)Me.isAI&&De[Me.id]&&(He(Me,De[Me.id]),ve=!0);ve&&(g.hasRemoteAi=!0)}})}else v.stopRaceSync();let Ne=Math.sin(ge.yaw),ze=Math.cos(ge.yaw);_.camPos.set(ge.pos.x-Ne*8,ge.pos.y+4,ge.pos.z-ze*8),_.camLook.set(ge.pos.x+Ne*5,ge.pos.y+1,ge.pos.z+ze*5),Rn(x,D),S&&cancelAnimationFrame(S),S=requestAnimationFrame(_t)}function tn(N,x,D){if(N==="teamDriftCharge"&&g&&g.teamMode&&g.mode==="speed"&&x&&x.team){let O=x.team;if(g.teamGauge[O]=(g.teamGauge[O]||0)+(Number(D)||0),g.teamGauge[O]>=100){g.teamGauge[O]-=100;for(let Y of g.karts){if(Y.team!==O)continue;Y.nitroQueue||(Y.nitroQueue=[]);let V=Y.nitroQueue.indexOf("normal");V!==-1?Y.nitroQueue[V]="team":Y.nitroQueue.length<2?Y.nitroQueue.push("team"):Y.nitroQueue[0]="team",Y.nitroSlots=Y.nitroQueue.length}g.playerKart&&g.playerKart.team===O&&(rt.itemPickup(),L("\u{1F499} \u7D44\u968A\u96C6\u6C23\u5B8C\u6210\uFF01\u7372\u5F97\u85CD\u6C23 N2O\uFF01"))}return}if(!(!x||!x.isPlayer))if(N==="miniTurbo")rt.miniTurbo(),L("\u26A1 \u5C0F\u5674\u767C\u52D5\uFF01");else if(N==="miniTurboReady")L("\u26A1 \u9EDE\u64CA\u5C0F\u5674\u52A0\u901F\uFF01");else if(N==="nitroEarned")rt.itemPickup(),L("\u{1F525} \u7372\u5F97\u6C2E\u6C23\uFF01");else if(N==="nitro")rt.nitro();else if(N==="boostPad")rt.boostPad();else if(N==="itemPickup"){rt.itemPickup();let O=Go[D];O&&L(`${O.icon} \u7372\u5F97 ${O.name}`)}else N==="shield"?(rt.shieldBlock(),L("\u{1F6E1}\uFE0F \u8B77\u76FE\u958B\u555F\uFF01")):N==="shieldBlock"?(rt.shieldBlock(),L("\u{1F6E1}\uFE0F \u8B77\u76FE\u64CB\u4E0B\u653B\u64CA\uFF01")):N==="hit"?(rt.hit(),L("\u{1F4A5} \u906D\u5230\u653B\u64CA\u6253\u6ED1\uFF01")):N==="bubbleHit"?(rt.hit(),L("\u{1FAE7} \u88AB\u6C34\u6CE1\u56F0\u4F4F\u4E86\uFF01")):N==="lap"?(rt.lap(),L(`\u{1F3C1} \u9032\u5165\u7B2C ${x.lap} \u5708\uFF01`)):N==="finish"&&At()}function At(){if(!g||g.finished)return;g.finished=!0;let N=[...g.karts].sort((be,We)=>We.totalProgress-be.totalProgress);N.forEach((be,We)=>{be.rank=We+1});let x=g.playerKart.rank;rt.finish(x);let D=g.entryFee,O=g.karts.length,Y=D*O,V=0,oe=0,ee=be=>D>0?be===1?V:be===2?oe:0:be===1?30:be===2?15:be===3?10:5;D>0&&(oe=Math.floor(Y*.3),V=Y-oe);let re=ee(x);re>0&&m(re,`\u9B3C\u5CF6\u5361\u4E01\u8ECA\u7B2C ${x} \u540D\u734E\u52F5`);let me=T("finishTitle"),fe=T("finishSubtitle"),ge=T("finishRankList");if(g.teamMode){let be=[10,8,6,5,4,3,2,1,0,0],We=0,Ne=0;N.forEach((De,He)=>{let ve=be[He]||0;De.team==="blue"?Ne+=ve:We+=ve});let ze=We===Ne?N[0]?.team||"red":We>Ne?"red":"blue",xe=(g.playerKart.team||"red")===ze;me.textContent=ze==="red"?"\u{1F3C6} \u7D05\u968A\u52DD\u5229\uFF01":"\u{1F3C6} \u85CD\u968A\u52DD\u5229\uFF01",fe.textContent=`\u7D05\u968A ${We} \u5206 vs \u85CD\u968A ${Ne} \u5206 \xB7 ${xe?"\u4F60\u6240\u5C6C\u968A\u4F0D\u7372\u52DD\uFF01":"\u518D\u63A5\u518D\u53B2\uFF01"}`+(re>0?` \xB7 \u500B\u4EBA\u734E\u52F5 +${re} \u{1FA99}`:"")}else me.textContent=x===1?"\u{1F3C6} \u51A0\u8ECD\u885D\u7DDA\uFF01":`\u{1F3C1} \u7B2C ${x} \u540D\u5B8C\u8CFD\uFF01`,D>0?fe.textContent=`\u7E3D\u5F69\u6C60 ${Y} \u{1FA99}\uFF0870% \u51A0\u8ECD +${V} / 30% \u4E9E\u8ECD +${oe}\uFF09`+(re>0?` \xB7 \u4F60\u7372\u5F97 +${re} \u{1FA99}`:""):fe.textContent=re>0?`\u55AE\u4EBA\u7DF4\u8ECA / AI \u8CFD\u734E\u52F5 +${re} \u{1FA99}`:"\u518D\u63A5\u518D\u53B2\uFF0C\u4E0B\u6B21\u596A\u51A0\uFF01";ge.innerHTML=N.map((be,We)=>{let Ne=We+1,ze=be.finished?n(be.finishTimeMs):"\u7AF6\u901F\u4E2D",Te=ee(Ne),xe=Te>0?`<span class="f-prize">+${Te} \u{1FA99}</span>`:"",De=Lt(be.kartId),He=g.teamMode&&be.team?`<span class="slot-tag team-${be.team}">${be.team==="red"?"\u7D05":"\u85CD"}</span> `:"";return`
        <div class="finish-row ${be.isPlayer?"me":""}">
          <span class="f-rank">${i(Ne)}</span>
          <span class="f-name">${He}${be.isPlayer?"\u2B50 ":""}${De.icon} ${be.name}</span>
          ${xe}
          <span class="f-time">${ze}</span>
        </div>
      `}).join("");let Se=document.querySelector("#finishModal .btn-primary-race");if(Se){let be=!!(g.roomCode&&v.roomData&&!v.isHost);Se.textContent=be?"\u{1F3E0} \u56DE\u623F\u7B49\u623F\u4E3B":"\u{1F504} \u518D\u4F86\u4E00\u5C40"}T("finishModal").classList.add("open"),f("lobby","",0)}function _t(N){if(u.view!=="race"||!g)return;let x=Math.min(.05,Math.max(.001,(N-g.lastFrameMs)/1e3));g.lastFrameMs=N;let D=g,O=T("countdownOverlay");if(D.started)D.finished||(D.elapsedMs+=x*1e3);else{D.countdown-=x;let re=Math.ceil(D.countdown);re>0&&re<D.lastBeep&&(D.lastBeep=re,rt.countdown(!1)),D.countdown<=0?(D.started=!0,rt.countdown(!0),O&&(O.textContent="GO!",setTimeout(()=>O.classList.remove("show"),550))):O&&(O.textContent=String(Math.max(1,re)),O.classList.add("show"))}let Y=D.playerKart;Y.steerInput=b(),Y.driftHeld=E.drift,Y.brakeHeld=E.brake,Y.isDrifting&&D.started&&(D.sparkAudioCd-=x,D.sparkAudioCd<=0&&(D.sparkAudioCd=.14,rt.driftTick()));let V=Math.min(1,x*11),oe=Math.min(1,x*13);for(let re of D.karts){if(re.isRemote||re.isAI&&D.roomCode&&!v.isHost&&D.hasRemoteAi){if(re._hasNetData&&re._netPos){N-(re._netLastRxAt||N)<380&&Math.abs(re.speed)>.2&&(re._netPos.x+=Math.sin(re._netYaw||0)*re.speed*x,re._netPos.z+=Math.cos(re._netYaw||0)*re.speed*x),re.pos.distanceToSquared(re._netPos)>324?re.pos.copy(re._netPos):re.pos.lerp(re._netPos,V);let fe=(re._netYaw||0)-re.yaw;for(;fe>Math.PI;)fe-=Math.PI*2;for(;fe<-Math.PI;)fe+=Math.PI*2;re.yaw+=fe*oe,re.wheelSpin+=re.speed*x*1.4,re.wheelSteer+=((re._netSteer||0)-re.wheelSteer)*oe}continue}re.isAI&&D.started&&qc(re,D.track,D.itemMgr,D.karts,x,tn),Vc(re,D.track,x,{autoMiniTurbo:u.autoMiniTurbo,raceStarted:D.started,totalLaps:D.track.cfg.laps,elapsedMs:D.elapsedMs,onEvent:tn})}kc(D.karts),D.mode==="item"&&D.started&&(Xc(D.track,D.karts,x,tn),jc(D.itemMgr,D.karts,x,tn)),[...D.karts].sort((re,me)=>me.totalProgress-re.totalProgress).forEach((re,me)=>{re.rank=me+1}),_.syncAndRender(D.karts,Y,D.itemMgr,x,N/1e3),ae(D),fi(D),S=requestAnimationFrame(_t)}function Rn(N,x=!1){let D=T("nitroGaugeWrap");D&&(D.style.display=N==="speed"?"flex":"none");let O=T("teamNitroWrap");O&&(O.style.display=N==="speed"&&x?"flex":"none")}function ae(N){let x=N.playerKart;if(T("hudRank").textContent=`${i(x.rank)} / ${N.karts.length}`,T("hudLap").textContent=`LAP ${x.lap}/${N.track.cfg.laps}`,T("hudTimer").textContent=n(N.elapsedMs),T("hudSpeed").textContent=`${Math.round(Math.abs(x.speed)*4.6)} km/h`,N.mode==="speed"&&(T("nitroGaugeFill").style.width=`${Math.min(100,Math.round(x.nitroGauge))}%`,N.teamMode&&x.team)){let V=T("teamNitroFill");V&&(V.style.width=`${Math.min(100,Math.round(N.teamGauge[x.team]||0))}%`)}let D=T("btnMiniTurbo");if(D){let V=x.miniTurboWindow>0;D.classList.toggle("ready",V),D.disabled=!V}let O='<svg class="n2o-icon-svg" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="n2oBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ef4444"/><stop offset="55%" stop-color="#dc2626"/><stop offset="100%" stop-color="#1d4ed8"/></linearGradient></defs><rect x="19" y="4" width="10" height="5" rx="2" fill="#e2e8f0"/><rect x="21" y="8" width="6" height="4" fill="#94a3b8"/><rect x="10" y="11" width="28" height="32" rx="9" fill="url(#n2oBody)" stroke="#38bdf8" stroke-width="2.2"/><path d="M13 17h22" stroke="rgba(255,255,255,0.45)" stroke-width="2" stroke-linecap="round"/><text x="24" y="31" text-anchor="middle" fill="#ffffff" font-family="Arial Black,Impact,sans-serif" font-weight="900" font-size="13" letter-spacing="-0.5">N<tspan dy="2" font-size="9">2</tspan><tspan dy="-2">O</tspan></text></svg>',Y='<svg class="n2o-icon-svg" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="n2oTeamBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="55%" stop-color="#2563eb"/><stop offset="100%" stop-color="#1e3a8a"/></linearGradient></defs><rect x="19" y="4" width="10" height="5" rx="2" fill="#bae6fd"/><rect x="21" y="8" width="6" height="4" fill="#7dd3fc"/><rect x="10" y="11" width="28" height="32" rx="9" fill="url(#n2oTeamBody)" stroke="#bae6fd" stroke-width="2.4"/><path d="M13 17h22" stroke="rgba(255,255,255,0.65)" stroke-width="2.2" stroke-linecap="round"/><text x="24" y="29" text-anchor="middle" fill="#ffffff" font-family="Arial Black,Impact,sans-serif" font-weight="900" font-size="11.5" letter-spacing="-0.5">N<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O</tspan></text><text x="24" y="39" text-anchor="middle" fill="#bae6fd" font-family="Arial,sans-serif" font-weight="900" font-size="6.5" letter-spacing="0.5">TEAM</text></svg>';for(let V=0;V<2;V++){let oe=T(`actionSlot${V}`);if(oe)if(N.mode==="speed"){let ee=x.nitroQueue||[],re=V<ee.length||V<x.nitroSlots,me=ee[V]||"normal",fe=re&&me==="team";if(re){let ge=fe?"n2o_team":"n2o";oe.dataset.slotKind!==ge&&(oe.innerHTML=fe?Y:O,oe.dataset.slotKind=ge)}else oe.dataset.slotKind!=="empty"&&(oe.textContent="\u2014",oe.dataset.slotKind="empty");oe.classList.toggle("has-item",re),oe.classList.toggle("has-nitro",re),oe.classList.toggle("has-team-nitro",fe)}else{let ee=x.itemSlots[V],re=ee?Go[ee]:null;oe.dataset.slotKind=ee||"empty",oe.textContent=re?re.icon:"\u2014",oe.classList.toggle("has-item",!!re),oe.classList.remove("has-nitro","has-team-nitro")}}}function fi(N){let x=T("minimapCanvas");if(!x)return;let D=x.getContext("2d"),O=x.width,Y=x.height;D.clearRect(0,0,O,Y);let V=N.track.bounds,oe=Math.min((O-14)/V.spanX,(Y-14)/V.spanZ),ee=(O-V.spanX*oe)*.5,re=(Y-V.spanZ*oe)*.5,me=ge=>ee+(ge-V.minX)*oe,fe=ge=>re+(ge-V.minZ)*oe;D.beginPath(),N.track.samples.forEach((ge,Se)=>{if(Se%4!==0)return;let be=me(ge.point.x),We=fe(ge.point.z);Se===0?D.moveTo(be,We):D.lineTo(be,We)}),D.closePath(),D.strokeStyle="rgba(255,255,255,0.45)",D.lineWidth=4,D.stroke();for(let ge of N.karts){let Se=me(ge.pos.x),be=fe(ge.pos.z);D.beginPath(),D.arc(Se,be,ge.isPlayer?4.2:3,0,Math.PI*2),D.fillStyle=ge.isPlayer?"#38bdf8":"#f43f5e",D.fill(),ge.isPlayer&&(D.strokeStyle="#ffffff",D.lineWidth=1.5,D.stroke())}}function dn(N=0){if(!g||!g.started||g.finished)return;let x=g.playerKart;if(g.mode==="speed"){if(x.nitroSlots>0||x.nitroQueue&&x.nitroQueue.length>0){let D=x.nitroQueue&&x.nitroQueue.length>0?x.nitroQueue.shift():"normal";x.nitroSlots=x.nitroQueue?x.nitroQueue.length:Math.max(0,x.nitroSlots-1),Ji(x,D),rt.nitro(),L(D==="team"?"\u{1F499} \u85CD\u6C23 N2O \u52A0\u901F\uFF01":"\u{1F525} \u6C2E\u6C23\u52A0\u901F\uFF01")}}else Zs(g.itemMgr,x,g.karts,N,tn)}function ct(){!g||!g.started||zo(g.playerKart)&&(rt.miniTurbo(),L("\u26A1 \u5C0F\u5674\u767C\u52D5\uFF01"))}function Qi(){!g||!g.started||(Gc(g.playerKart,g.track),L("\u{1F504} \u5DF2\u5FA9\u4F4D\u81F3\u8CFD\u9053"))}function gi(){S&&cancelAnimationFrame(S),S=0,v.stopRaceSync(),g=null,u.view="lobby",T("finishModal").classList.remove("open"),T("settingsModal").classList.remove("open"),T("raceView").classList.remove("active"),T("lobbyView").classList.add("active"),v.roomData&&v.isHost?(v.resetRoomToWaiting().catch(()=>{}),f("waiting",v.roomCode,u.entryFee)):v.roomData?f("waiting",v.roomCode,u.entryFee):_e(),A(),k()}function Ur(){v.leaveRoom();try{if(window.parent&&window.parent!==window){window.parent.postMessage({type:"TOWER_EXIT_GAME",targetFloor:"5F"},"*");return}}catch{}window.location.href="../index.html"}function Nr(){window.addEventListener("keydown",ee=>{u.view==="race"&&(ee.code==="ArrowLeft"||ee.code==="KeyA"?E.left=!0:ee.code==="ArrowRight"||ee.code==="KeyD"?E.right=!0:ee.code==="ShiftLeft"||ee.code==="ShiftRight"?E.drift=!0:ee.code==="ArrowDown"||ee.code==="KeyS"?E.brake=!0:ee.code==="Space"?(ee.preventDefault(),g&&g.playerKart.miniTurboWindow>0?ct():dn(0)):ee.code==="KeyR"&&Qi())}),window.addEventListener("keyup",ee=>{ee.code==="ArrowLeft"||ee.code==="KeyA"?E.left=!1:ee.code==="ArrowRight"||ee.code==="KeyD"?E.right=!1:ee.code==="ShiftLeft"||ee.code==="ShiftRight"?E.drift=!1:(ee.code==="ArrowDown"||ee.code==="KeyS")&&(E.brake=!1)});let N=T("steerPad"),x=T("btnSteerLeft"),D=T("btnSteerRight"),O=null,Y=ee=>{if(!N)return;let re=N.getBoundingClientRect(),me=re.left+re.width*.5,fe=ee<me?-1:1;E.touchSteer=fe,x&&x.classList.toggle("pressed",fe===-1),D&&D.classList.toggle("pressed",fe===1)},V=()=>{O=null,E.touchSteer=0,x&&x.classList.remove("pressed"),D&&D.classList.remove("pressed")};N&&(N.addEventListener("pointerdown",ee=>{ee.preventDefault(),O=ee.pointerId;try{N.setPointerCapture(ee.pointerId)}catch{}Y(ee.clientX)}),N.addEventListener("pointermove",ee=>{O===ee.pointerId&&(ee.preventDefault(),Y(ee.clientX))}),N.addEventListener("pointerup",ee=>{O===ee.pointerId&&V()}),N.addEventListener("pointercancel",V));let oe=(ee,re,me)=>{if(!ee)return;ee.addEventListener("pointerdown",ge=>{ge.preventDefault(),ee.classList.add("pressed"),re()});let fe=()=>{ee.classList.remove("pressed"),me()};ee.addEventListener("pointerup",fe),ee.addEventListener("pointercancel",fe),ee.addEventListener("pointerleave",fe)};oe(T("btnDrift"),()=>{E.drift=!0},()=>{E.drift=!1}),oe(T("btnBrake"),()=>{E.brake=!0},()=>{E.brake=!1}),T("btnMiniTurbo")?.addEventListener("pointerdown",ee=>{ee.preventDefault(),ct()}),T("btnResetKart")?.addEventListener("pointerdown",ee=>{ee.preventDefault(),Qi()}),T("actionSlot0")?.addEventListener("pointerdown",ee=>{ee.preventDefault(),dn(0)}),T("actionSlot1")?.addEventListener("pointerdown",ee=>{ee.preventDefault(),dn(1)})}window.addEventListener("message",N=>{let x=N&&N.data;!x||typeof x!="object"||(x.type==="TOWER_SESSION_SNAPSHOT"?(x.rtdbUrl&&typeof x.rtdbUrl=="string"&&(window.TOWER_RTDB_URL=x.rtdbUrl,v.rtdbUrl=x.rtdbUrl.trim().replace(/\/+$/,""),v.isRtdbReady=!!v.rtdbUrl,w()),x.guestId&&(s.id=x.guestId,e("tower_guest_id",x.guestId)),s.isAuthenticated=!!(x.isAuthenticated&&x.playerId),s.towerPlayerId=s.isAuthenticated?String(x.playerId):"",e("tower_active_auth_id",s.towerPlayerId),x.playerData&&typeof x.playerData=="object"?(x.playerData.nickname&&(s.nickname=String(x.playerData.nickname).slice(0,12)),Number.isFinite(Number(x.playerData.coins))&&(s.coins=Math.max(0,Math.round(Number(x.playerData.coins)))),Array.isArray(x.playerData.logs)&&(s.logs=x.playerData.logs.slice(0,30)),Array.isArray(x.playerData.ownedItems)&&c(x.playerData.ownedItems),h()):l(),U(),ie(),k(),u.view==="lobby"&&!v.roomData?_e():f(u.view==="race"?"playing":"waiting",v.roomCode,u.entryFee)):x.type==="TOWER_KART_UNLOCKED"?x.ok&&x.kartId&&(s.ownedKarts=Array.from(new Set([...s.ownedKarts,x.kartId])),h(),ie()):x.type==="TOWER_JOIN_ROOM"&&/^\d{6}$/.test(String(x.roomCode||"").trim())?Ee(x.roomCode):x.type==="TOWER_FRIENDS_STATUS"?(we=Array.isArray(x.friends)?x.friends:[],Fe()):x.type==="TOWER_INVITE_SENT"&&(x.ok||L("\u26A0\uFE0F \u767C\u9001\u9080\u8ACB\u5931\u6557\uFF0C\u8ACB\u78BA\u8A8D\u5DF2\u767B\u5165\u7A7A\u5CF6\u901A\u884C\u8B49")))}),window.KartApp={openPicker:Z,closePicker:he,selectTrack:se,selectMode:F,toggleMyTeam:te,selectFee:W,openCustomFeeModal:X,confirmCustomFee:K,selectAiCount:ne,selectKart:C,startQuickRace:J,createRoom:de,joinRoom:()=>Ee(),fillAI:()=>{let N=v.roomData?.players?Object.keys(v.roomData.players).length:1,x=Math.max(0,y-N);v.fillAI(x),L(x>0?`\u{1F916} \u5DF2\u88DC\u6EFF ${x} \u4F4D AI \u8ECA\u624B\uFF08\u5171 ${y} \u5E2D\uFF09`:`\u{1F3C1} \u771F\u4EBA\u8ECA\u624B\u5DF2\u6EFF ${y} \u5E2D\uFF01`)},startRoomRace:()=>{ce(Number(v.roomData?.entryFee)||0)&&v.startRace()},leaveRoom:Re,copyRoomCode:Ue,openInviteModal:Le,closeInviteModal:Xe,inviteFriend:mi,returnToLobby:gi,replayRace:()=>{if(v.roomData&&v.roomCode){if(v.isHost){if(!ce(Number(v.roomData?.entryFee)||0))return;u.view="lobby",T("finishModal").classList.remove("open"),v.startRace();return}let x=Number(v.roomData.startedAt)||0;if(v.roomData.status==="racing"&&x>M){M=x,kt({trackId:v.roomData.trackId||u.trackId,mode:v.roomData.mode||u.mode,teamMode:!!v.roomData.teamMode,entryFee:Number(v.roomData.entryFee)||0,aiCount:Number(v.roomData.aiCount)||0,roomCode:v.roomData.code});return}gi(),L("\u{1F3E0} \u5DF2\u56DE\u5230\u8CFD\u9053\u623F\uFF0C\u7B49\u5F85\u623F\u4E3B\u6309\u300C\u518D\u4F86\u4E00\u5C40\u300D");return}let N=g?{trackId:g.track.cfg.id,mode:g.mode,teamMode:g.teamMode,entryFee:g.entryFee,aiCount:g.karts.filter(x=>x.isAI).length}:{trackId:u.trackId,mode:u.mode,teamMode:u.teamMode,entryFee:u.entryFee,aiCount:u.aiCount};kt(N)},openSettings:()=>T("settingsModal")?.classList.add("open"),closeSettings:()=>T("settingsModal")?.classList.remove("open"),openControls:()=>T("controlsModal")?.classList.add("open"),closeControls:()=>T("controlsModal")?.classList.remove("open"),toggleAutoMiniTurbo:()=>{u.autoMiniTurbo=!u.autoMiniTurbo,e("tower_kart_auto_mt",u.autoMiniTurbo?"1":"0");let N=T("btnToggleAutoMT");N&&(N.textContent=u.autoMiniTurbo?"\u2705 \u958B\u555F":"\u274C \u95DC\u9589")},toggleMute:()=>{rt.setMuted(!rt.muted);let N=T("btnToggleMute");N&&(N.textContent=rt.muted?"\u{1F507} \u975C\u97F3":"\u{1F50A} \u958B\u555F")},dismissRotatePrompt:()=>{Wt=!0,T("rotateLandscapeOverlay")?.classList.remove("open")},exitToTower:Ur};let er={formula:{tier:"CLASSIC",stats:[86,82,88,84]},buggy:{tier:"R \xB7 \u8D8A\u91CE",stats:[80,90,84,82]},banana:{tier:"SR \xB7 \u9650\u5B9A",stats:[92,88,86,90]},bathtub:{tier:"SSR \xB7 \u50B3\u8AAA",stats:[94,92,90,95]}},St=null;function tr(N){let x=Lt(N),D=er[x.id]||er.formula,O=T("showcaseKartTitle"),Y=T("showcaseKartTag"),V=T("showcaseTierBadge");if(O&&(O.textContent=`${x.icon} ${x.name}`),Y&&(Y.textContent=x.tag),V&&(V.textContent=D.tier),["statSpeed","statAccel","statDrift","statNitro"].forEach((re,me)=>{let fe=T(re);fe&&(fe.style.width=`${D.stats[me]}%`)}),!St||St.currentKartId===x.id)return;St.kartGroup&&St.turntable.remove(St.kartGroup);let ee=Dr(x.id,x.color);ee.root.position.y=.04,St.turntable.add(ee.root),St.kartGroup=ee.root,St.currentKartId=x.id}function Or(){let N=T("lobbyShowcaseCanvas");if(!(!N||St))try{let x=new Fn({canvas:N,antialias:!0,alpha:!0,powerPreference:"low-power"});x.setPixelRatio(Math.min(window.devicePixelRatio||1,2));let D=new si,O=new gt(36,16/9,.1,40);O.position.set(0,2.05,5.1),O.lookAt(0,.55,0),D.add(new Pr(16777215,.85));let Y=new hn(14742270,1.35);Y.position.set(4,7,5),D.add(Y);let V=new hn(3718648,.8);V.position.set(-5,3,-4),D.add(V);let oe=new et,ee=new qe(1.95,2.1,.16,36),re=new at({color:988970,metalness:.7,roughness:.25}),me=new le(ee,re);me.position.y=-.08,oe.add(me);let fe=new cn(1.98,.04,10,48);fe.rotateX(Math.PI/2);let ge=new je({color:3718648}),Se=new le(fe,ge);Se.position.y=.01,oe.add(Se),D.add(oe),St={renderer:x,scene:D,camera:O,turntable:oe,kartGroup:null,currentKartId:""},tr(u.kartId);let be=()=>{if(!St||!N.parentElement)return;let ze=N.parentElement.clientWidth||400,Te=N.parentElement.clientHeight||238;x.setSize(ze,Te,!1),O.aspect=ze/Te,O.updateProjectionMatrix()};be(),window.addEventListener("resize",be);let We=0,Ne=ze=>{requestAnimationFrame(Ne),u.view==="lobby"&&(ze-We<30||(We=ze,oe.rotation.y+=.014,x.render(D,O)))};requestAnimationFrame(Ne)}catch{}}let Wt=!1;function Vn(){let N=T("rotateLandscapeOverlay");if(!N)return;let x=navigator.maxTouchPoints>0||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,D=window.innerHeight>window.innerWidth,O=window.innerWidth<=900;if(!D){N.classList.remove("open");return}let Y=x&&D&&O&&!Wt;N.classList.toggle("open",Y)}function nr(){document.querySelectorAll("[data-track-preview]").forEach(N=>{let x=N.getAttribute("data-track-preview"),D=Ho(x),O=N.getContext("2d");if(!O||!D)return;let Y=N.width,V=N.height,oe=D.cfg,ee=10,re=Math.min((Y-ee*2)/D.bounds.spanX,(V-ee*2)/D.bounds.spanZ),me=(Y-D.bounds.spanX*re)*.5,fe=(V-D.bounds.spanZ*re)*.5,ge=Te=>me+(Te-D.bounds.minX)*re,Se=Te=>fe+(Te-D.bounds.minZ)*re,be=`#${oe.waterColor.toString(16).padStart(6,"0")}`,We=`#${oe.groundColor.toString(16).padStart(6,"0")}`,Ne=O.createLinearGradient(0,0,Y,V);Ne.addColorStop(0,be),Ne.addColorStop(1,We),O.fillStyle=Ne,O.fillRect(0,0,Y,V),O.fillStyle="rgba(15, 23, 42, 0.42)",O.fillRect(0,0,Y,V),O.beginPath(),D.samples.forEach((Te,xe)=>{let De=ge(Te.point.x),He=Se(Te.point.z);xe===0?O.moveTo(De,He):O.lineTo(De,He)}),O.closePath(),O.lineWidth=7,O.strokeStyle=`#${oe.shoulderColorA.toString(16).padStart(6,"0")}`,O.stroke(),O.lineWidth=4.5,O.strokeStyle=`#${oe.roadColor.toString(16).padStart(6,"0")}`,O.stroke();let ze=D.samples[0];ze&&(O.fillStyle="#ffffff",O.beginPath(),O.arc(ge(ze.point.x),Se(ze.point.z),3.4,0,Math.PI*2),O.fill())})}l(),Or(),nr(),ie(),z(),k(),w(),Nr(),Vn(),window.addEventListener("resize",Vn),window.addEventListener("orientationchange",()=>setTimeout(Vn,60));let kn=T("btnToggleAutoMT");kn&&(kn.textContent=u.autoMiniTurbo?"\u2705 \u958B\u555F":"\u274C \u95DC\u9589");let ir=T("btnToggleMute");ir&&(ir.textContent=rt.muted?"\u{1F507} \u975C\u97F3":"\u{1F50A} \u958B\u555F");try{window.parent&&window.parent!==window&&window.parent.postMessage({type:"TOWER_REQUEST_SESSION"},"*")}catch{}let vi=new URLSearchParams(window.location.search).get("join");vi&&/^\d{6}$/.test(vi.trim())?setTimeout(()=>Ee(vi.trim()),250):setTimeout(()=>{u.view==="lobby"&&!v.roomData&&_e()},450)})();})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
