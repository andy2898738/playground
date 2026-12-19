(()=>{var cc=1,Jc=2,mn=3,Un=0,Ct=1,bn=2;var Zn=100;var Aa=204,Ra=205;var Ps=0,$c=1,Qc=2,In=0,eh=1,th=2,nh=3,ih=4,rh=5,sh=6;var hc=300,Oi=301,Bi=302,Ca=303,Pa=304,Ls=306,La=1e3,gn=1001,Ia=1002,St=1003,zo=1004;var js=1005;var jt=1006,ah=1007;var ts=1008;var Qn=1009;var To=1012,uc=1013,Pn=1014,Ln=1015,ur=1016,dc=1017,pc=1018,ei=1020;var Qt=1023;var ti=1026,Fi=1027;var mc=1029;var fc=1031,gc=1033,qs=33776,Ys=33777,Zs=33778,Ks=33779,Go=35840,ko=35841,Vo=35842,Wo=35843,vc=36196,Xo=37492,jo=37496,qo=37808,Yo=37809,Zo=37810,Ko=37811,Jo=37812,$o=37813,Qo=37814,el=37815,tl=37816,nl=37817,il=37818,rl=37819,sl=37820,al=37821,Js=36492,ol=36494,ll=36495;var cl=36284,hl=36285,ul=36286;var ns=2300,is=2301,$s=2302,dl=2400,pl=2401,ml=2402;var _c=3e3,ni=3001;var en="",ct="srgb",vn="srgb-linear",wo="display-p3",Is="display-p3-linear",rs="linear",Ke="srgb",ss="rec709",as="p3";var fi=7680;var fl=35044;var gl="300 es",Da=1035,Hi=2e3,os=2001,Nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}},yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vl=1234567,Di=Math.PI/180,dr=180/Math.PI;function ci(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(yt[255&r]+yt[r>>8&255]+yt[r>>16&255]+yt[r>>24&255]+"-"+yt[255&e]+yt[e>>8&255]+"-"+yt[e>>16&15|64]+yt[e>>24&255]+"-"+yt[63&t|128]+yt[t>>8&255]+"-"+yt[t>>16&255]+yt[t>>24&255]+yt[255&n]+yt[n>>8&255]+yt[n>>16&255]+yt[n>>24&255]).toLowerCase()}function ht(r,e,t){return Math.max(e,Math.min(t,r))}function Ua(r,e){return(r%e+e)%e}function sr(r,e,t){return(1-t)*r+t*e}function Na(r){return(r&r-1)==0&&r!==0}function ls(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Li(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function bt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var gt={DEG2RAD:Di,RAD2DEG:dr,generateUUID:ci,clamp:ht,euclideanModulo:Ua,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:sr,damp:function(r,e,t,n){return sr(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(Ua(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(vl=r);let e=vl+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Di},radToDeg:function(r){return r*dr},isPowerOfTwo:Na,ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:ls,setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),p=s((e-n)/2),d=a((e-n)/2),m=s((n-e)/2),f=a((n-e)/2);switch(i){case"XYX":r.set(o*h,l*p,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*p,o*c);break;case"ZXZ":r.set(l*p,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*f,l*m,o*c);break;case"YXY":r.set(l*m,o*h,l*f,o*c);break;case"ZYZ":r.set(l*f,l*m,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:bt,denormalize:Li},he=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ge=class r{constructor(e,t,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],d=n[2],m=n[5],f=n[8],v=i[0],u=i[3],y=i[6],_=i[1],g=i[4],M=i[7],b=i[2],E=i[5],x=i[8];return s[0]=a*v+o*_+l*b,s[3]=a*u+o*g+l*E,s[6]=a*y+o*M+l*x,s[1]=c*v+h*_+p*b,s[4]=c*u+h*g+p*E,s[7]=c*y+h*M+p*x,s[2]=d*v+m*_+f*b,s[5]=d*u+m*g+f*E,s[8]=d*y+m*M+f*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,d=o*l-h*s,m=c*s-a*l,f=t*p+n*d+i*m;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=p*v,e[1]=(i*c-h*n)*v,e[2]=(o*n-i*a)*v,e[3]=d*v,e[4]=(h*t-i*l)*v,e[5]=(i*s-o*t)*v,e[6]=m*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Qs.makeScale(e,t)),this}rotate(e){return this.premultiply(Qs.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qs=new Ge;function yc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function cs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function oh(){let r=cs("canvas");return r.style.display="block",r}var _l={};function ar(r){r in _l||(_l[r]=!0,console.warn(r))}var yl=new Ge().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),xl=new Ge().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),wr={[vn]:{transfer:rs,primaries:ss,toReference:r=>r,fromReference:r=>r},[ct]:{transfer:Ke,primaries:ss,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Is]:{transfer:rs,primaries:as,toReference:r=>r.applyMatrix3(xl),fromReference:r=>r.applyMatrix3(yl)},[wo]:{transfer:Ke,primaries:as,toReference:r=>r.convertSRGBToLinear().applyMatrix3(xl),fromReference:r=>r.applyMatrix3(yl).convertLinearToSRGB()}},lh=new Set([vn,Is]),qe={enabled:!0,_workingColorSpace:vn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!lh.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let n=wr[e].toReference;return(0,wr[t].fromReference)(n(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return wr[r].primaries},getTransfer:function(r){return r===en?rs:wr[r].transfer}};function Ui(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function ea(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var gi,hs=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{gi===void 0&&(gi=cs("canvas")),gi.width=e.width,gi.height=e.height;let n=gi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=gi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*Ui(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Ui(t[n]/255)):t[n]=Ui(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ch=0,us=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ch++}),this.uuid=ci(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(ta(i[a].image)):s.push(ta(i[a]))}else s=ta(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function ta(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?hs.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hh=0,qt=class r extends Nn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hh++}),this.uuid=ci(),this.name="",this.source=new us(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(ar("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ni?ct:en),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case La:e.x=e.x-Math.floor(e.x);break;case gn:e.x=e.x<0?0:1;break;case Ia:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case La:e.y=e.y-Math.floor(e.y);break;case gn:e.y=e.y<0?0:1;break;case Ia:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ar("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ct?ni:_c}set encoding(e){ar("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ni?ct:en}};qt.DEFAULT_IMAGE=null,qt.DEFAULT_MAPPING=hc,qt.DEFAULT_ANISOTROPY=1;var lt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],p=l[8],d=l[1],m=l[5],f=l[9],v=l[2],u=l[6],y=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-v)<.01&&Math.abs(f-u)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+v)<.1&&Math.abs(f+u)<.1&&Math.abs(c+m+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(c+1)/2,M=(m+1)/2,b=(y+1)/2,E=(h+d)/4,x=(p+v)/4,L=(f+u)/4;return g>M&&g>b?g<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(g),i=E/n,s=x/n):M>b?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=E/i,s=L/i):b<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(b),n=x/s,i=L/s),this.set(n,i,s,t),this}let _=Math.sqrt((u-f)*(u-f)+(p-v)*(p-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(u-f)/_,this.y=(p-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+m+y-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oa=class extends Nn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(ar("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ni?ct:en),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new qt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){this.width===e&&this.height===t&&this.depth===n||(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new us(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Oa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ds=class extends qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=St,this.minFilter=St,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ba=class extends qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=St,this.minFilter=St,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],p=n[i+3],d=s[a+0],m=s[a+1],f=s[a+2],v=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=p);if(o===1)return e[t+0]=d,e[t+1]=m,e[t+2]=f,void(e[t+3]=v);if(p!==v||l!==d||c!==m||h!==f){let u=1-o,y=l*d+c*m+h*f+p*v,_=y>=0?1:-1,g=1-y*y;if(g>Number.EPSILON){let b=Math.sqrt(g),E=Math.atan2(b,y*_);u=Math.sin(u*E)/b,o=Math.sin(o*E)/b}let M=o*_;if(l=l*u+d*M,c=c*u+m*M,h=h*u+f*M,p=p*u+v*M,u===1-o){let b=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=b,c*=b,h*=b,p*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],p=s[a],d=s[a+1],m=s[a+2],f=s[a+3];return e[t]=o*f+h*p+l*m-c*d,e[t+1]=l*f+h*d+c*p-o*m,e[t+2]=c*f+h*m+o*d-l*p,e[t+3]=h*f-o*p-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),p=o(s/2),d=l(n/2),m=l(i/2),f=l(s/2);switch(a){case"XYZ":this._x=d*h*p+c*m*f,this._y=c*m*p-d*h*f,this._z=c*h*f+d*m*p,this._w=c*h*p-d*m*f;break;case"YXZ":this._x=d*h*p+c*m*f,this._y=c*m*p-d*h*f,this._z=c*h*f-d*m*p,this._w=c*h*p+d*m*f;break;case"ZXY":this._x=d*h*p-c*m*f,this._y=c*m*p+d*h*f,this._z=c*h*f+d*m*p,this._w=c*h*p-d*m*f;break;case"ZYX":this._x=d*h*p-c*m*f,this._y=c*m*p+d*h*f,this._z=c*h*f-d*m*p,this._w=c*h*p+d*m*f;break;case"YZX":this._x=d*h*p+c*m*f,this._y=c*m*p+d*h*f,this._z=c*h*f-d*m*p,this._w=c*h*p-d*m*f;break;case"XZY":this._x=d*h*p-c*m*f,this._y=c*m*p-d*h*f,this._z=c*h*f+d*m*p,this._w=c*h*p+d*m*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],d=n+o+p;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(s-c)*m,this._z=(a-i)*m}else if(n>o&&n>p){let m=2*Math.sqrt(1+n-o-p);this._w=(h-l)/m,this._x=.25*m,this._y=(i+a)/m,this._z=(s+c)/m}else if(o>p){let m=2*Math.sqrt(1+o-n-p);this._w=(s-c)/m,this._x=(i+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+p-n-o);this._w=(a-i)/m,this._x=(s+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),p=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*p+this._w*d,this._x=n*p+this._x*d,this._y=i*p+this._y*d,this._z=s*p+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(s),n*Math.cos(s),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ml.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ml.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),p=2*(s*n-a*t);return this.x=t+l*c+a*p-o*h,this.y=n+l*h+o*c-s*p,this.z=i+l*p+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return na.copy(this).projectOnVector(e),this.sub(na)}reflect(e){return this.sub(na.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},na=new A,Ml=new tn,nn=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vt):Vt.fromBufferAttribute(s,a),Vt.applyMatrix4(e.matrixWorld),this.expandByPoint(Vt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ar.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ar.copy(n.boundingBox)),Ar.applyMatrix4(e.matrixWorld),this.union(Ar)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Vt),Vt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(er),Rr.subVectors(this.max,er),vi.subVectors(e.a,er),_i.subVectors(e.b,er),yi.subVectors(e.c,er),Tn.subVectors(_i,vi),wn.subVectors(yi,_i),Wn.subVectors(vi,yi);let t=[0,-Tn.z,Tn.y,0,-wn.z,wn.y,0,-Wn.z,Wn.y,Tn.z,0,-Tn.x,wn.z,0,-wn.x,Wn.z,0,-Wn.x,-Tn.y,Tn.x,0,-wn.y,wn.x,0,-Wn.y,Wn.x,0];return!!ia(t,vi,_i,yi,Rr)&&(t=[1,0,0,0,1,0,0,0,1],!!ia(t,vi,_i,yi,Rr)&&(Cr.crossVectors(Tn,wn),t=[Cr.x,Cr.y,Cr.z],ia(t,vi,_i,yi,Rr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Vt).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},cn=[new A,new A,new A,new A,new A,new A,new A,new A],Vt=new A,Ar=new nn,vi=new A,_i=new A,yi=new A,Tn=new A,wn=new A,Wn=new A,er=new A,Rr=new A,Cr=new A,Xn=new A;function ia(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Xn.fromArray(r,s);let o=i.x*Math.abs(Xn.x)+i.y*Math.abs(Xn.y)+i.z*Math.abs(Xn.z),l=e.dot(Xn),c=t.dot(Xn),h=n.dot(Xn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var uh=new nn,tr=new A,ra=new A,rn=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):uh.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tr.subVectors(e,this.center);let t=tr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(tr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ra.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tr.copy(e.center).add(ra)),this.expandByPoint(tr.copy(e.center).sub(ra))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},hn=new A,sa=new A,Pr=new A,An=new A,aa=new A,Lr=new A,oa=new A,zi=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hn.copy(this.origin).addScaledVector(this.direction,t),hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){sa.copy(e).add(t).multiplyScalar(.5),Pr.copy(t).sub(e).normalize(),An.copy(this.origin).sub(sa);let s=.5*e.distanceTo(t),a=-this.direction.dot(Pr),o=An.dot(this.direction),l=-An.dot(Pr),c=An.lengthSq(),h=Math.abs(1-a*a),p,d,m,f;if(h>0)if(p=a*l-o,d=a*o-l,f=s*h,p>=0)if(d>=-f)if(d<=f){let v=1/h;p*=v,d*=v,m=p*(p+a*d+2*o)+d*(a*p+d+2*l)+c}else d=s,p=Math.max(0,-(a*d+o)),m=-p*p+d*(d+2*l)+c;else d=-s,p=Math.max(0,-(a*d+o)),m=-p*p+d*(d+2*l)+c;else d<=-f?(p=Math.max(0,-(-a*s+o)),d=p>0?-s:Math.min(Math.max(-s,-l),s),m=-p*p+d*(d+2*l)+c):d<=f?(p=0,d=Math.min(Math.max(-s,-l),s),m=d*(d+2*l)+c):(p=Math.max(0,-(a*s+o)),d=p>0?s:Math.min(Math.max(-s,-l),s),m=-p*p+d*(d+2*l)+c);else d=a>0?-s:s,p=Math.max(0,-(a*d+o)),m=-p*p+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),i&&i.copy(sa).addScaledVector(Pr,d),m}intersectSphere(e,t){hn.subVectors(e.center,this.origin);let n=hn.dot(this.direction),i=hn.dot(hn)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,hn)!==null}intersectTriangle(e,t,n,i,s){aa.subVectors(t,e),Lr.subVectors(n,e),oa.crossVectors(aa,Lr);let a,o=this.direction.dot(oa);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}An.subVectors(this.origin,e);let l=a*this.direction.dot(Lr.crossVectors(An,Lr));if(l<0)return null;let c=a*this.direction.dot(aa.cross(An));if(c<0||l+c>o)return null;let h=-a*An.dot(oa);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},He=class r{constructor(e,t,n,i,s,a,o,l,c,h,p,d,m,f,v,u){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,p,d,m,f,v,u)}set(e,t,n,i,s,a,o,l,c,h,p,d,m,f,v,u){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=i,y[1]=s,y[5]=a,y[9]=o,y[13]=l,y[2]=c,y[6]=h,y[10]=p,y[14]=d,y[3]=m,y[7]=f,y[11]=v,y[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/xi.setFromMatrixColumn(e,0).length(),s=1/xi.setFromMatrixColumn(e,1).length(),a=1/xi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){let d=a*h,m=a*p,f=o*h,v=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=m+f*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=f+m*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,m=l*p,f=c*h,v=c*p;t[0]=d+v*o,t[4]=f*o-m,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=m*o-f,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,m=l*p,f=c*h,v=c*p;t[0]=d-v*o,t[4]=-a*p,t[8]=f+m*o,t[1]=m+f*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,m=a*p,f=o*h,v=o*p;t[0]=l*h,t[4]=f*c-m,t[8]=d*c+v,t[1]=l*p,t[5]=v*c+d,t[9]=m*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,m=a*c,f=o*l,v=o*c;t[0]=l*h,t[4]=v-d*p,t[8]=f*p+m,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*p+f,t[10]=d-v*p}else if(e.order==="XZY"){let d=a*l,m=a*c,f=o*l,v=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=d*p+v,t[5]=a*h,t[9]=m*p-f,t[2]=f*p-m,t[6]=o*h,t[10]=v*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dh,e,ph)}lookAt(e,t,n){let i=this.elements;return It.subVectors(e,t),It.lengthSq()===0&&(It.z=1),It.normalize(),Rn.crossVectors(n,It),Rn.lengthSq()===0&&(Math.abs(n.z)===1?It.x+=1e-4:It.z+=1e-4,It.normalize(),Rn.crossVectors(n,It)),Rn.normalize(),Ir.crossVectors(It,Rn),i[0]=Rn.x,i[4]=Ir.x,i[8]=It.x,i[1]=Rn.y,i[5]=Ir.y,i[9]=It.y,i[2]=Rn.z,i[6]=Ir.z,i[10]=It.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],d=n[9],m=n[13],f=n[2],v=n[6],u=n[10],y=n[14],_=n[3],g=n[7],M=n[11],b=n[15],E=i[0],x=i[4],L=i[8],C=i[12],U=i[1],F=i[5],P=i[9],O=i[13],X=i[2],le=i[6],me=i[10],se=i[14],Z=i[3],ie=i[7],j=i[11],ne=i[15];return s[0]=a*E+o*U+l*X+c*Z,s[4]=a*x+o*F+l*le+c*ie,s[8]=a*L+o*P+l*me+c*j,s[12]=a*C+o*O+l*se+c*ne,s[1]=h*E+p*U+d*X+m*Z,s[5]=h*x+p*F+d*le+m*ie,s[9]=h*L+p*P+d*me+m*j,s[13]=h*C+p*O+d*se+m*ne,s[2]=f*E+v*U+u*X+y*Z,s[6]=f*x+v*F+u*le+y*ie,s[10]=f*L+v*P+u*me+y*j,s[14]=f*C+v*O+u*se+y*ne,s[3]=_*E+g*U+M*X+b*Z,s[7]=_*x+g*F+M*le+b*ie,s[11]=_*L+g*P+M*me+b*j,s[15]=_*C+g*O+M*se+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],d=e[10],m=e[14];return e[3]*(+s*l*p-i*c*p-s*o*d+n*c*d+i*o*m-n*l*m)+e[7]*(+t*l*m-t*c*d+s*a*d-i*a*m+i*c*h-s*l*h)+e[11]*(+t*c*p-t*o*m-s*a*p+n*a*m+s*o*h-n*c*h)+e[15]*(-i*o*h-t*l*p+t*o*d+i*a*p-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],d=e[10],m=e[11],f=e[12],v=e[13],u=e[14],y=e[15],_=p*u*c-v*d*c+v*l*m-o*u*m-p*l*y+o*d*y,g=f*d*c-h*u*c-f*l*m+a*u*m+h*l*y-a*d*y,M=h*v*c-f*p*c+f*o*m-a*v*m-h*o*y+a*p*y,b=f*p*l-h*v*l-f*o*d+a*v*d+h*o*u-a*p*u,E=t*_+n*g+i*M+s*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let x=1/E;return e[0]=_*x,e[1]=(v*d*s-p*u*s-v*i*m+n*u*m+p*i*y-n*d*y)*x,e[2]=(o*u*s-v*l*s+v*i*c-n*u*c-o*i*y+n*l*y)*x,e[3]=(p*l*s-o*d*s-p*i*c+n*d*c+o*i*m-n*l*m)*x,e[4]=g*x,e[5]=(h*u*s-f*d*s+f*i*m-t*u*m-h*i*y+t*d*y)*x,e[6]=(f*l*s-a*u*s-f*i*c+t*u*c+a*i*y-t*l*y)*x,e[7]=(a*d*s-h*l*s+h*i*c-t*d*c-a*i*m+t*l*m)*x,e[8]=M*x,e[9]=(f*p*s-h*v*s-f*n*m+t*v*m+h*n*y-t*p*y)*x,e[10]=(a*v*s-f*o*s+f*n*c-t*v*c-a*n*y+t*o*y)*x,e[11]=(h*o*s-a*p*s-h*n*c+t*p*c+a*n*m-t*o*m)*x,e[12]=b*x,e[13]=(h*v*i-f*p*i+f*n*d-t*v*d-h*n*u+t*p*u)*x,e[14]=(f*o*i-a*v*i-f*n*l+t*v*l+a*n*u-t*o*u)*x,e[15]=(a*p*i-h*o*i+h*n*l-t*p*l-a*n*d+t*o*d)*x,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,p=o+o,d=s*c,m=s*h,f=s*p,v=a*h,u=a*p,y=o*p,_=l*c,g=l*h,M=l*p,b=n.x,E=n.y,x=n.z;return i[0]=(1-(v+y))*b,i[1]=(m+M)*b,i[2]=(f-g)*b,i[3]=0,i[4]=(m-M)*E,i[5]=(1-(d+y))*E,i[6]=(u+_)*E,i[7]=0,i[8]=(f+g)*x,i[9]=(u-_)*x,i[10]=(1-(d+v))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=xi.set(i[0],i[1],i[2]).length(),a=xi.set(i[4],i[5],i[6]).length(),o=xi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Wt.copy(this);let l=1/s,c=1/a,h=1/o;return Wt.elements[0]*=l,Wt.elements[1]*=l,Wt.elements[2]*=l,Wt.elements[4]*=c,Wt.elements[5]*=c,Wt.elements[6]*=c,Wt.elements[8]*=h,Wt.elements[9]*=h,Wt.elements[10]*=h,t.setFromRotationMatrix(Wt),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),p=(t+e)/(t-e),d=(n+i)/(n-i),m,f;if(o===Hi)m=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==os)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);m=-a/(a-s),f=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-i),p=1/(a-s),d=(t+e)*c,m=(n+i)*h,f,v;if(o===Hi)f=(a+s)*p,v=-2*p;else{if(o!==os)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*p,v=-1*p}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xi=new A,Wt=new He,dh=new A(0,0,0),ph=new A(1,1,1),Rn=new A,Ir=new A,It=new A,bl=new He,El=new tn,ps=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],p=i[2],d=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ht(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return El.setFromEuler(this),this.setFromQuaternion(El,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ps.DEFAULT_ORDER="XYZ";var ms=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},mh=0,Sl=new A,Mi=new tn,un=new He,Dr=new A,nr=new A,fh=new A,gh=new tn,Tl=new A(1,0,0),wl=new A(0,1,0),Al=new A(0,0,1),vh={type:"added"},_h={type:"removed"},Tt=class r extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mh++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new A,t=new ps,n=new tn,i=new A(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new He},normalMatrix:{value:new Ge}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mi.setFromAxisAngle(e,t),this.quaternion.multiply(Mi),this}rotateOnWorldAxis(e,t){return Mi.setFromAxisAngle(e,t),this.quaternion.premultiply(Mi),this}rotateX(e){return this.rotateOnAxis(Tl,e)}rotateY(e){return this.rotateOnAxis(wl,e)}rotateZ(e){return this.rotateOnAxis(Al,e)}translateOnAxis(e,t){return Sl.copy(e).applyQuaternion(this.quaternion),this.position.add(Sl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tl,e)}translateY(e){return this.translateOnAxis(wl,e)}translateZ(e){return this.translateOnAxis(Al,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(un.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dr.copy(e):Dr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?un.lookAt(nr,Dr,this.up):un.lookAt(Dr,nr,this.up),this.quaternion.setFromRotationMatrix(un),i&&(un.extractRotation(i.matrixWorld),Mi.setFromRotationMatrix(un),this.quaternion.premultiply(Mi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(vh)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_h)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),un.multiply(e.parent.matrixWorld)),e.applyMatrix4(un),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,e,fh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,gh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let s=t[n];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++){let o=i[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),d=a(e.skeletons),m=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Tt.DEFAULT_UP=new A(0,1,0),Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xt=new A,dn=new A,la=new A,pn=new A,bi=new A,Ei=new A,Rl=new A,ca=new A,ha=new A,ua=new A,Ur=!1,$n=class r{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Xt.subVectors(e,t),i.cross(Xt);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Xt.subVectors(i,t),dn.subVectors(n,t),la.subVectors(e,t);let a=Xt.dot(Xt),o=Xt.dot(dn),l=Xt.dot(la),c=dn.dot(dn),h=dn.dot(la),p=a*c-o*o;if(p===0)return s.set(0,0,0),null;let d=1/p,m=(c*l-o*h)*d,f=(a*h-o*l)*d;return s.set(1-m-f,f,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,pn)!==null&&pn.x>=0&&pn.y>=0&&pn.x+pn.y<=1}static getUV(e,t,n,i,s,a,o,l){return Ur===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ur=!0),this.getInterpolation(e,t,n,i,s,a,o,l)}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,pn.x),l.addScaledVector(a,pn.y),l.addScaledVector(o,pn.z),l)}static isFrontFacing(e,t,n,i){return Xt.subVectors(n,t),dn.subVectors(e,t),Xt.cross(dn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xt.subVectors(this.c,this.b),dn.subVectors(this.a,this.b),.5*Xt.cross(dn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,s){return Ur===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ur=!0),r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;bi.subVectors(i,n),Ei.subVectors(s,n),ca.subVectors(e,n);let l=bi.dot(ca),c=Ei.dot(ca);if(l<=0&&c<=0)return t.copy(n);ha.subVectors(e,i);let h=bi.dot(ha),p=Ei.dot(ha);if(h>=0&&p<=h)return t.copy(i);let d=l*p-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(bi,a);ua.subVectors(e,s);let m=bi.dot(ua),f=Ei.dot(ua);if(f>=0&&m<=f)return t.copy(s);let v=m*c-l*f;if(v<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(Ei,o);let u=h*f-m*p;if(u<=0&&p-h>=0&&m-f>=0)return Rl.subVectors(s,i),o=(p-h)/(p-h+(m-f)),t.copy(i).addScaledVector(Rl,o);let y=1/(u+v+d);return a=v*y,o=d*y,t.copy(n).addScaledVector(bi,a).addScaledVector(Ei,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function da(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=qe.workingColorSpace){if(e=Ua(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=da(a,s,e+1/3),this.g=da(a,s,e),this.b=da(a,s,e-1/3)}return qe.toWorkingColorSpace(this,i),this}setStyle(e,t=ct){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ct){let n=xc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=ea(e.r),this.g=ea(e.g),this.b=ea(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ct){return qe.fromWorkingColorSpace(xt.copy(this),e),65536*Math.round(ht(255*xt.r,0,255))+256*Math.round(ht(255*xt.g,0,255))+Math.round(ht(255*xt.b,0,255))}getHexString(e=ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.fromWorkingColorSpace(xt.copy(this),t);let n=xt.r,i=xt.g,s=xt.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(i-s)/p+(i<s?6:0);break;case i:l=(s-n)/p+2;break;case s:l=(n-i)/p+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=qe.workingColorSpace){return qe.fromWorkingColorSpace(xt.copy(this),t),e.r=xt.r,e.g=xt.g,e.b=xt.b,e}getStyle(e=ct){qe.fromWorkingColorSpace(xt.copy(this),e);let t=xt.r,n=xt.g,i=xt.b;return e!==ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(Cn),this.setHSL(Cn.h+e,Cn.s+t,Cn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Cn),e.getHSL(Nr);let n=sr(Cn.h,Nr.h,t),i=sr(Cn.s,Nr.s,t),s=sr(Cn.l,Nr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xt=new Ue;Ue.NAMES=xc;var yh=0,yn=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=1,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ra,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fi,this.stencilZFail=fi,this.stencilZPass=fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==Un&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Aa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ra&&(n.blendDst=this.blendDst),this.blendEquation!==Zn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ze=class extends yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ps,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cd=xh();function xh(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(8388608&c)==0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var ot=new A,Or=new he,Bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Or.fromBufferAttribute(this,t),Or.applyMatrix3(e),this.setXY(t,Or.x,Or.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ot.fromBufferAttribute(this,t),ot.applyMatrix3(e),this.setXYZ(t,ot.x,ot.y,ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ot.fromBufferAttribute(this,t),ot.applyMatrix4(e),this.setXYZ(t,ot.x,ot.y,ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ot.fromBufferAttribute(this,t),ot.applyNormalMatrix(e),this.setXYZ(t,ot.x,ot.y,ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ot.fromBufferAttribute(this,t),ot.transformDirection(e),this.setXYZ(t,ot.x,ot.y,ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Li(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Li(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Li(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Li(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Li(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),i=bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),i=bt(i,this.array),s=bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fl&&(e.usage=this.usage),e}};var fs=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var gs=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var De=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Mh=0,Ot=new He,pa=new Tt,Si=new A,Dt=new nn,ir=new nn,mt=new A,Ye=class r extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yc(e)?gs:fs)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ge().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ot.makeRotationFromQuaternion(e),this.applyMatrix4(Ot),this}rotateX(e){return Ot.makeRotationX(e),this.applyMatrix4(Ot),this}rotateY(e){return Ot.makeRotationY(e),this.applyMatrix4(Ot),this}rotateZ(e){return Ot.makeRotationZ(e),this.applyMatrix4(Ot),this}translate(e,t,n){return Ot.makeTranslation(e,t,n),this.applyMatrix4(Ot),this}scale(e,t,n){return Ot.makeScale(e,t,n),this.applyMatrix4(Ot),this}lookAt(e){return pa.lookAt(e),pa.updateMatrix(),this.applyMatrix4(pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Si).negate(),this.translate(Si.x,Si.y,Si.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new De(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Dt.setFromBufferAttribute(s),this.morphTargetsRelative?(mt.addVectors(this.boundingBox.min,Dt.min),this.boundingBox.expandByPoint(mt),mt.addVectors(this.boundingBox.max,Dt.max),this.boundingBox.expandByPoint(mt)):(this.boundingBox.expandByPoint(Dt.min),this.boundingBox.expandByPoint(Dt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new A,1/0);if(e){let n=this.boundingSphere.center;if(Dt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ir.setFromBufferAttribute(o),this.morphTargetsRelative?(mt.addVectors(Dt.min,ir.min),Dt.expandByPoint(mt),mt.addVectors(Dt.max,ir.max),Dt.expandByPoint(mt)):(Dt.expandByPoint(ir.min),Dt.expandByPoint(ir.max))}Dt.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)mt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(mt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)mt.fromBufferAttribute(o,c),l&&(Si.fromBufferAttribute(e,c),mt.add(Si)),i=Math.max(i,n.distanceToSquared(mt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.array,i=t.position.array,s=t.normal.array,a=t.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let U=0;U<o;U++)c[U]=new A,h[U]=new A;let p=new A,d=new A,m=new A,f=new he,v=new he,u=new he,y=new A,_=new A;function g(U,F,P){p.fromArray(i,3*U),d.fromArray(i,3*F),m.fromArray(i,3*P),f.fromArray(a,2*U),v.fromArray(a,2*F),u.fromArray(a,2*P),d.sub(p),m.sub(p),v.sub(f),u.sub(f);let O=1/(v.x*u.y-u.x*v.y);isFinite(O)&&(y.copy(d).multiplyScalar(u.y).addScaledVector(m,-v.y).multiplyScalar(O),_.copy(m).multiplyScalar(v.x).addScaledVector(d,-u.x).multiplyScalar(O),c[U].add(y),c[F].add(y),c[P].add(y),h[U].add(_),h[F].add(_),h[P].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let U=0,F=M.length;U<F;++U){let P=M[U],O=P.start;for(let X=O,le=O+P.count;X<le;X+=3)g(n[X+0],n[X+1],n[X+2])}let b=new A,E=new A,x=new A,L=new A;function C(U){x.fromArray(s,3*U),L.copy(x);let F=c[U];b.copy(F),b.sub(x.multiplyScalar(x.dot(F))).normalize(),E.crossVectors(L,F);let P=E.dot(h[U])<0?-1:1;l[4*U]=b.x,l[4*U+1]=b.y,l[4*U+2]=b.z,l[4*U+3]=P}for(let U=0,F=M.length;U<F;++U){let P=M[U],O=P.start;for(let X=O,le=O+P.count;X<le;X+=3)C(n[X+0]),C(n[X+1]),C(n[X+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let i=new A,s=new A,a=new A,o=new A,l=new A,c=new A,h=new A,p=new A;if(e)for(let d=0,m=e.count;d<m;d+=3){let f=e.getX(d+0),v=e.getX(d+1),u=e.getX(d+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,u),h.subVectors(a,s),p.subVectors(i,s),h.cross(p),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,u),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(u,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),p.subVectors(i,s),h.cross(p),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mt.fromBufferAttribute(e,t),mt.normalize(),e.setXYZ(t,mt.x,mt.y,mt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,d=new c.constructor(l.length*h),m=0,f=0;for(let v=0,u=l.length;v<u;v++){m=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let y=0;y<h;y++)d[f++]=c[m++]}return new Bt(d,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,p=c.length;h<p;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,d=c.length;p<d;p++){let m=c[p];h.push(m.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],p=s[c];for(let d=0,m=p.length;d<m;d++)h.push(p[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cl=new He,jn=new zi,Br=new rn,Pl=new A,Ti=new A,wi=new A,Ai=new A,ma=new A,Fr=new A,Hr=new he,zr=new he,Gr=new he,Ll=new A,Il=new A,Dl=new A,kr=new A,Vr=new A,oe=class extends Tt{constructor(e=new Ye,t=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Fr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],p=s[l];h!==0&&(ma.fromBufferAttribute(p,e),a?Fr.addScaledVector(ma,h):Fr.addScaledVector(ma.sub(t),h))}t.add(Fr)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(s),jn.copy(e.ray).recast(e.near),Br.containsPoint(jn.origin)===!1&&(jn.intersectSphere(Br,Pl)===null||jn.origin.distanceToSquared(Pl)>(e.far-e.near)**2))return;Cl.copy(s).invert(),jn.copy(e.ray).applyMatrix4(Cl),n.boundingBox!==null&&jn.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,jn)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,p=s.attributes.normal,d=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){let u=d[f],y=a[u.materialIndex];for(let _=Math.max(u.start,m.start),g=Math.min(o.count,Math.min(u.start+u.count,m.start+m.count));_<g;_+=3)i=Wr(this,y,e,n,c,h,p,o.getX(_),o.getX(_+1),o.getX(_+2)),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=u.materialIndex,t.push(i))}else for(let f=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);f<v;f+=3)i=Wr(this,a,e,n,c,h,p,o.getX(f),o.getX(f+1),o.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),t.push(i));else if(l!==void 0)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){let u=d[f],y=a[u.materialIndex];for(let _=Math.max(u.start,m.start),g=Math.min(l.count,Math.min(u.start+u.count,m.start+m.count));_<g;_+=3)i=Wr(this,y,e,n,c,h,p,_,_+1,_+2),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=u.materialIndex,t.push(i))}else for(let f=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);f<v;f+=3)i=Wr(this,a,e,n,c,h,p,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}};function Wr(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,Ti),r.getVertexPosition(l,wi),r.getVertexPosition(c,Ai);let h=(function(p,d,m,f,v,u,y,_){let g;if(g=d.side===Ct?f.intersectTriangle(y,u,v,!0,_):f.intersectTriangle(v,u,y,d.side===Un,_),g===null)return null;Vr.copy(_),Vr.applyMatrix4(p.matrixWorld);let M=m.ray.origin.distanceTo(Vr);return M<m.near||M>m.far?null:{distance:M,point:Vr.clone(),object:p}})(r,e,t,n,Ti,wi,Ai,kr);if(h){i&&(Hr.fromBufferAttribute(i,o),zr.fromBufferAttribute(i,l),Gr.fromBufferAttribute(i,c),h.uv=$n.getInterpolation(kr,Ti,wi,Ai,Hr,zr,Gr,new he)),s&&(Hr.fromBufferAttribute(s,o),zr.fromBufferAttribute(s,l),Gr.fromBufferAttribute(s,c),h.uv1=$n.getInterpolation(kr,Ti,wi,Ai,Hr,zr,Gr,new he),h.uv2=h.uv1),a&&(Ll.fromBufferAttribute(a,o),Il.fromBufferAttribute(a,l),Dl.fromBufferAttribute(a,c),h.normal=$n.getInterpolation(kr,Ti,wi,Ai,Ll,Il,Dl,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new A,materialIndex:0};$n.getNormal(Ti,wi,Ai,p.normal),h.face=p}return h}var Ne=class r extends Ye{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],p=[],d=0,m=0;function f(v,u,y,_,g,M,b,E,x,L,C){let U=M/x,F=b/L,P=M/2,O=b/2,X=E/2,le=x+1,me=L+1,se=0,Z=0,ie=new A;for(let j=0;j<me;j++){let ne=j*F-O;for(let ve=0;ve<le;ve++){let R=ve*U-P;ie[v]=R*_,ie[u]=ne*g,ie[y]=X,c.push(ie.x,ie.y,ie.z),ie[v]=0,ie[u]=0,ie[y]=E>0?1:-1,h.push(ie.x,ie.y,ie.z),p.push(ve/x),p.push(1-j/L),se+=1}}for(let j=0;j<L;j++)for(let ne=0;ne<x;ne++){let ve=d+ne+le*j,R=d+ne+le*(j+1),w=d+(ne+1)+le*(j+1),W=d+(ne+1)+le*j;l.push(ve,R,W),l.push(R,w,W),Z+=6}o.addGroup(m,Z,C),m+=Z,d+=se}f("z","y","x",-1,-1,n,t,e,a,s,0),f("z","y","x",1,-1,n,t,-e,a,s,1),f("x","z","y",1,1,e,n,t,i,a,2),f("x","z","y",1,-1,e,n,-t,i,a,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gi(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Et(r){let e={};for(let t=0;t<r.length;t++){let n=Gi(r[t]);for(let i in n)e[i]=n[i]}return e}function Mc(r){return r.getRenderTarget()===null?r.outputColorSpace:qe.workingColorSpace}var bh={clone:Gi,merge:Et},xn=class extends yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gi(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},pr=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=Hi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ft=class extends pr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*dr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Di*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*dr*Math.atan(Math.tan(.5*Di*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Di*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ri=-90,Fa=class extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ft(Ri,1,e,t);i.layers=this.layers,this.add(i);let s=new ft(Ri,1,e,t);s.layers=this.layers,this.add(s);let a=new ft(Ri,1,e,t);a.layers=this.layers,this.add(a);let o=new ft(Ri,1,e,t);o.layers=this.layers,this.add(o);let l=new ft(Ri,1,e,t);l.layers=this.layers,this.add(l);let c=new ft(Ri,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Hi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==os)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(p,d,m),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},vs=class extends qt{constructor(e,t,n,i,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Oi,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ha=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(ar("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===ni?ct:en),this.texture=new vs(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:jt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ne(5,5,5),s=new xn({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ct,blending:0});s.uniforms.tEquirect.value=t;let a=new oe(i,s),o=t.minFilter;return t.minFilter===ts&&(t.minFilter=jt),new Fa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},fa=new A,Eh=new A,Sh=new Ge,fn=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=fa.subVectors(n,t).cross(Eh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(fa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sh.getNormalMatrix(e),i=this.coplanarPoint(fa).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qn=new rn,Xr=new A,ki=class{constructor(e=new fn,t=new fn,n=new fn,i=new fn,s=new fn,a=new fn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],p=i[6],d=i[7],m=i[8],f=i[9],v=i[10],u=i[11],y=i[12],_=i[13],g=i[14],M=i[15];if(n[0].setComponents(l-s,d-c,u-m,M-y).normalize(),n[1].setComponents(l+s,d+c,u+m,M+y).normalize(),n[2].setComponents(l+a,d+h,u+f,M+_).normalize(),n[3].setComponents(l-a,d-h,u-f,M-_).normalize(),n[4].setComponents(l-o,d-p,u-v,M-g).normalize(),t===Hi)n[5].setComponents(l+o,d+p,u+v,M+g).normalize();else{if(t!==os)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,p,v,g).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qn)}intersectsSprite(e){return qn.center.set(0,0,0),qn.radius=.7071067811865476,qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(qn)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Xr.x=i.normal.x>0?e.max.x:e.min.x,Xr.y=i.normal.y>0?e.max.y:e.min.y,Xr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function bc(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Th(r,e){let t=e.isWebGL2,n=new WeakMap;return{get:function(i){return i.isInterleavedBufferAttribute&&(i=i.data),n.get(i)},remove:function(i){i.isInterleavedBufferAttribute&&(i=i.data);let s=n.get(i);s&&(r.deleteBuffer(s.buffer),n.delete(i))},update:function(i,s){if(i.isGLBufferAttribute){let o=n.get(i);return void((!o||o.version<i.version)&&n.set(i,{buffer:i.buffer,type:i.type,bytesPerElement:i.elementSize,version:i.version}))}i.isInterleavedBufferAttribute&&(i=i.data);let a=n.get(i);if(a===void 0)n.set(i,(function(o,l){let c=o.array,h=o.usage,p=c.byteLength,d=r.createBuffer(),m;if(r.bindBuffer(l,d),r.bufferData(l,c,h),o.onUploadCallback(),c instanceof Float32Array)m=r.FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");m=r.HALF_FLOAT}else m=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=r.SHORT;else if(c instanceof Uint32Array)m=r.UNSIGNED_INT;else if(c instanceof Int32Array)m=r.INT;else if(c instanceof Int8Array)m=r.BYTE;else if(c instanceof Uint8Array)m=r.UNSIGNED_BYTE;else{if(!(c instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);m=r.UNSIGNED_BYTE}return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}})(i,s));else if(a.version<i.version){if(a.size!==i.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,c){let h=l.array,p=l._updateRange,d=l.updateRanges;if(r.bindBuffer(c,o),p.count===-1&&d.length===0&&r.bufferSubData(c,0,h),d.length!==0){for(let m=0,f=d.length;m<f;m++){let v=d[m];t?r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count):r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h.subarray(v.start,v.start+v.count))}l.clearUpdateRanges()}p.count!==-1&&(t?r.bufferSubData(c,p.offset*h.BYTES_PER_ELEMENT,h,p.offset,p.count):r.bufferSubData(c,p.offset*h.BYTES_PER_ELEMENT,h.subarray(p.offset,p.offset+p.count)),p.count=-1),l.onUploadCallback()})(a.buffer,i,s),a.version=i.version}}}}var sn=class r extends Ye{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,p=e/o,d=t/l,m=[],f=[],v=[],u=[];for(let y=0;y<h;y++){let _=y*d-a;for(let g=0;g<c;g++){let M=g*p-s;f.push(M,-_,0),v.push(0,0,1),u.push(g/o),u.push(1-y/l)}}for(let y=0;y<l;y++)for(let _=0;_<o;_++){let g=_+c*y,M=_+c*(y+1),b=_+1+c*(y+1),E=_+1+c*y;m.push(g,M,E),m.push(M,b,E)}this.setIndex(m),this.setAttribute("position",new De(f,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Fe={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},_e={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},$t={basic:{uniforms:Et([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Et([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Et([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Et([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Et([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Et([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Et([_e.points,_e.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Et([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Et([_e.common,_e.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Et([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Et([_e.sprite,_e.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:Et([_e.common,_e.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:Et([_e.lights,_e.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};$t.physical={uniforms:Et([$t.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var jr={r:0,b:0,g:0};function wh(r,e,t,n,i,s,a){let o=new Ue(0),l,c,h=s===!0?0:1,p=null,d=0,m=null;function f(v,u){v.getRGB(jr,Mc(r)),n.buffers.color.setClear(jr.r,jr.g,jr.b,u,a)}return{getClearColor:function(){return o},setClearColor:function(v,u=1){o.set(v),h=u,f(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(v){h=v,f(o,h)},render:function(v,u){let y=!1,_=u.isScene===!0?u.background:null;_&&_.isTexture&&(_=(u.backgroundBlurriness>0?t:e).get(_)),_===null?f(o,h):_&&_.isColor&&(f(_,1),y=!0);let g=r.xr.getEnvironmentBlendMode();g==="additive"?n.buffers.color.setClear(0,0,0,1,a):g==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||y)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Ls)?(c===void 0&&(c=new oe(new Ne(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Gi($t.backgroundCube.uniforms),vertexShader:$t.backgroundCube.vertexShader,fragmentShader:$t.backgroundCube.fragmentShader,side:Ct,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,c.material.toneMapped=qe.getTransfer(_.colorSpace)!==Ke,p===_&&d===_.version&&m===r.toneMapping||(c.material.needsUpdate=!0,p=_,d=_.version,m=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new oe(new sn(2,2),new xn({name:"BackgroundMaterial",uniforms:Gi($t.background.uniforms),vertexShader:$t.background.vertexShader,fragmentShader:$t.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,l.material.toneMapped=qe.getTransfer(_.colorSpace)!==Ke,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),p===_&&d===_.version&&m===r.toneMapping||(l.material.needsUpdate=!0,p=_,d=_.version,m=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}}}function Ah(r,e,t,n){let i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||s!==null,o={},l=m(null),c=l,h=!1;function p(b){return n.isWebGL2?r.bindVertexArray(b):s.bindVertexArrayOES(b)}function d(b){return n.isWebGL2?r.deleteVertexArray(b):s.deleteVertexArrayOES(b)}function m(b){let E=[],x=[],L=[];for(let C=0;C<i;C++)E[C]=0,x[C]=0,L[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:x,attributeDivisors:L,object:b,attributes:{},index:null}}function f(){let b=c.newAttributes;for(let E=0,x=b.length;E<x;E++)b[E]=0}function v(b){u(b,0)}function u(b,E){let x=c.newAttributes,L=c.enabledAttributes,C=c.attributeDivisors;x[b]=1,L[b]===0&&(r.enableVertexAttribArray(b),L[b]=1),C[b]!==E&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](b,E),C[b]=E)}function y(){let b=c.newAttributes,E=c.enabledAttributes;for(let x=0,L=E.length;x<L;x++)E[x]!==b[x]&&(r.disableVertexAttribArray(x),E[x]=0)}function _(b,E,x,L,C,U,F){F===!0?r.vertexAttribIPointer(b,E,x,C,U):r.vertexAttribPointer(b,E,x,L,C,U)}function g(){M(),h=!0,c!==l&&(c=l,p(c.object))}function M(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(b,E,x,L,C){let U=!1;if(a){let F=(function(P,O,X){let le=X.wireframe===!0,me=o[P.id];me===void 0&&(me={},o[P.id]=me);let se=me[O.id];se===void 0&&(se={},me[O.id]=se);let Z=se[le];return Z===void 0&&(Z=m(n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()),se[le]=Z),Z})(L,x,E);c!==F&&(c=F,p(c.object)),U=(function(P,O,X,le){let me=c.attributes,se=O.attributes,Z=0,ie=X.getAttributes();for(let j in ie)if(ie[j].location>=0){let ne=me[j],ve=se[j];if(ve===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(ve=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(ve=P.instanceColor)),ne===void 0||ne.attribute!==ve||ve&&ne.data!==ve.data)return!0;Z++}return c.attributesNum!==Z||c.index!==le})(b,L,x,C),U&&(function(P,O,X,le){let me={},se=O.attributes,Z=0,ie=X.getAttributes();for(let j in ie)if(ie[j].location>=0){let ne=se[j];ne===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(ne=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(ne=P.instanceColor));let ve={};ve.attribute=ne,ne&&ne.data&&(ve.data=ne.data),me[j]=ve,Z++}c.attributes=me,c.attributesNum=Z,c.index=le})(b,L,x,C)}else{let F=E.wireframe===!0;c.geometry===L.id&&c.program===x.id&&c.wireframe===F||(c.geometry=L.id,c.program=x.id,c.wireframe=F,U=!0)}C!==null&&t.update(C,r.ELEMENT_ARRAY_BUFFER),(U||h)&&(h=!1,(function(F,P,O,X){if(n.isWebGL2===!1&&(F.isInstancedMesh||X.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;f();let le=X.attributes,me=O.getAttributes(),se=P.defaultAttributeValues;for(let Z in me){let ie=me[Z];if(ie.location>=0){let j=le[Z];if(j===void 0&&(Z==="instanceMatrix"&&F.instanceMatrix&&(j=F.instanceMatrix),Z==="instanceColor"&&F.instanceColor&&(j=F.instanceColor)),j!==void 0){let ne=j.normalized,ve=j.itemSize,R=t.get(j);if(R===void 0)continue;let w=R.buffer,W=R.type,re=R.bytesPerElement,B=n.isWebGL2===!0&&(W===r.INT||W===r.UNSIGNED_INT||j.gpuType===uc);if(j.isInterleavedBufferAttribute){let Q=j.data,z=Q.stride,k=j.offset;if(Q.isInstancedInterleavedBuffer){for(let q=0;q<ie.locationSize;q++)u(ie.location+q,Q.meshPerAttribute);F.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let q=0;q<ie.locationSize;q++)v(ie.location+q);r.bindBuffer(r.ARRAY_BUFFER,w);for(let q=0;q<ie.locationSize;q++)_(ie.location+q,ve/ie.locationSize,W,ne,z*re,(k+ve/ie.locationSize*q)*re,B)}else{if(j.isInstancedBufferAttribute){for(let Q=0;Q<ie.locationSize;Q++)u(ie.location+Q,j.meshPerAttribute);F.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Q=0;Q<ie.locationSize;Q++)v(ie.location+Q);r.bindBuffer(r.ARRAY_BUFFER,w);for(let Q=0;Q<ie.locationSize;Q++)_(ie.location+Q,ve/ie.locationSize,W,ne,ve*re,ve/ie.locationSize*Q*re,B)}}else if(se!==void 0){let ne=se[Z];if(ne!==void 0)switch(ne.length){case 2:r.vertexAttrib2fv(ie.location,ne);break;case 3:r.vertexAttrib3fv(ie.location,ne);break;case 4:r.vertexAttrib4fv(ie.location,ne);break;default:r.vertexAttrib1fv(ie.location,ne)}}}}y()})(b,E,x,L),C!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))},reset:g,resetDefaultState:M,dispose:function(){g();for(let b in o){let E=o[b];for(let x in E){let L=E[x];for(let C in L)d(L[C].object),delete L[C];delete E[x]}delete o[b]}},releaseStatesOfGeometry:function(b){if(o[b.id]===void 0)return;let E=o[b.id];for(let x in E){let L=E[x];for(let C in L)d(L[C].object),delete L[C];delete E[x]}delete o[b.id]},releaseStatesOfProgram:function(b){for(let E in o){let x=o[E];if(x[b.id]===void 0)continue;let L=x[b.id];for(let C in L)d(L[C].object),delete L[C];delete x[b.id]}},initAttributes:f,enableAttribute:v,disableUnusedAttributes:y}}function Rh(r,e,t,n){let i=n.isWebGL2,s;this.setMode=function(a){s=a},this.render=function(a,o){r.drawArrays(s,a,o),t.update(o,s,1)},this.renderInstances=function(a,o,l){if(l===0)return;let c,h;if(i)c=r,h="drawArraysInstanced";else if(c=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",c===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[h](s,a,o,l),t.update(o,s,l)},this.renderMultiDraw=function(a,o,l){if(l===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<l;h++)this.render(a[h],o[h]);else{c.multiDrawArraysWEBGL(s,a,0,o,0,l);let h=0;for(let p=0;p<l;p++)h+=o[p];t.update(h,s,1)}}}function Ch(r,e,t){let n;function i(M){if(M==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=i(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=s||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),u=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),_=p>0,g=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:l,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:i,precision:a,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:p,maxTextureSize:d,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:u,maxFragmentUniforms:y,vertexTextures:_,floatFragmentTextures:g,floatVertexTextures:_&&g,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}function Ph(r){let e=this,t=null,n=0,i=!1,s=!1,a=new fn,o=new Ge,l={value:null,needsUpdate:!1};function c(h,p,d,m){let f=h!==null?h.length:0,v=null;if(f!==0){if(v=l.value,m!==!0||v===null){let u=d+4*f,y=p.matrixWorldInverse;o.getNormalMatrix(y),(v===null||v.length<u)&&(v=new Float32Array(u));for(let _=0,g=d;_!==f;++_,g+=4)a.copy(h[_]).applyMatrix4(y,o),a.normal.toArray(v,g),v[g+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let d=h.length!==0||p||n!==0||i;return i=p,n=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,p){t=c(h,p,0)},this.setState=function(h,p,d){let m=h.clippingPlanes,f=h.clipIntersection,v=h.clipShadows,u=r.get(h);if(!i||m===null||m.length===0||s&&!v)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let y=s?0:n,_=4*y,g=u.clippingState||null;l.value=g,g=c(m,p,_,d);for(let M=0;M!==_;++M)g[M]=t[M];u.clippingState=g,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=y}}}function Lh(r){let e=new WeakMap;function t(i,s){return s===Ca?i.mapping=Oi:s===Pa&&(i.mapping=Bi),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===Ca||s===Pa){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new Ha(a.height/2);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var _s=class extends pr{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ul=[.125,.215,.35,.446,.526,.582],rr=20,ga=new _s,Nl=new Ue,va=null,_a=0,ya=0,Yn=(1+Math.sqrt(5))/2,Ci=1/Yn,Ol=[new A(1,1,1),new A(-1,1,1),new A(1,1,-1),new A(-1,1,-1),new A(0,Yn,Ci),new A(0,Yn,-Ci),new A(Ci,0,Yn),new A(-Ci,0,Yn),new A(Yn,Ci,0),new A(-Yn,Ci,0)],ys=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){va=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),ya=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(va,_a,ya),e.scissorTest=!1,qr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Oi||e.mapping===Bi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),va=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),ya=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:ur,format:Qt,colorSpace:vn,depthBuffer:!1},i=Bl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bl(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,p=a-4+1+Ul.length;for(let d=0;d<p;d++){let m=Math.pow(2,h);l.push(m);let f=1/m;d>a-4?f=Ul[d-a+4-1]:d===0&&(f=0),c.push(f);let v=1/(m-2),u=-v,y=1+v,_=[u,u,y,u,y,y,u,u,y,y,u,y],g=6,M=6,b=3,E=2,x=1,L=new Float32Array(b*M*g),C=new Float32Array(E*M*g),U=new Float32Array(x*M*g);for(let P=0;P<g;P++){let O=P%3*2/3-1,X=P>2?0:-1,le=[O,X,0,O+2/3,X,0,O+2/3,X+1,0,O,X,0,O+2/3,X+1,0,O,X+1,0];L.set(le,b*M*P),C.set(_,E*M*P);let me=[P,P,P,P,P,P];U.set(me,x*M*P)}let F=new Ye;F.setAttribute("position",new Bt(L,b)),F.setAttribute("uv",new Bt(C,E)),F.setAttribute("faceIndex",new Bt(U,x)),o.push(F),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(rr),h=new A(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:rr,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Ao(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new oe(this._lodPlanes[0],e);this._renderer.compile(t,ga)}_sceneToCubeUV(e,t,n,i){let s=new ft(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Nl),l.toneMapping=In,l.autoClear=!1;let p=new Ze({name:"PMREM.Background",side:Ct,depthWrite:!1,depthTest:!1}),d=new oe(new Ne,p),m=!1,f=e.background;f?f.isColor&&(p.color.copy(f),e.background=null,m=!0):(p.color.copy(Nl),m=!0);for(let v=0;v<6;v++){let u=v%3;u===0?(s.up.set(0,a[v],0),s.lookAt(o[v],0,0)):u===1?(s.up.set(0,0,a[v]),s.lookAt(0,o[v],0)):(s.up.set(0,a[v],0),s.lookAt(0,0,o[v]));let y=this._cubeSize;qr(i,u*y,v>2?y:0,y,y),l.setRenderTarget(i),m&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Oi||e.mapping===Bi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fl());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new oe(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;qr(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,ga)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=Ol[(i-1)%Ol.length];this._blur(e,i-1,i,s,a)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new oe(this._lodPlanes[i],c),p=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,f=s/m,v=isFinite(s)?1+Math.floor(3*f):rr;v>rr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let u=[],y=0;for(let M=0;M<rr;++M){let b=M/f,E=Math.exp(-b*b/2);u.push(E),M===0?y+=E:M<v&&(y+=2*E)}for(let M=0;M<u.length;M++)u[M]=u[M]/y;p.envMap.value=e.texture,p.samples.value=v,p.weights.value=u,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:_}=this;p.dTheta.value=m,p.mipInt.value=_-n;let g=this._sizeLods[i];qr(t,3*g*(i>_-4?i-_+4:0),4*(this._cubeSize-g),3*g,2*g),l.setRenderTarget(t),l.render(h,ga)}};function Bl(r,e,t){let n=new _n(r,e,t);return n.texture.mapping=Ls,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qr(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Fl(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ao(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Hl(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ao(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ao(){return`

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
	`}function Ih(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===Ca||s===Pa,o=s===Oi||s===Bi;if(a||o){if(i.isRenderTargetTexture&&i.needsPMREMUpdate===!0){i.needsPMREMUpdate=!1;let l=e.get(i);return t===null&&(t=new ys(r)),l=a?t.fromEquirectangular(i,l):t.fromCubemap(i,l),e.set(i,l),l.texture}if(e.has(i))return e.get(i).texture;{let l=i.image;if(a&&l&&l.height>0||o&&l&&(function(c){let h=0,p=6;for(let d=0;d<p;d++)c[d]!==void 0&&h++;return h===p})(l)){t===null&&(t=new ys(r));let c=a?t.fromEquirectangular(i):t.fromCubemap(i);return e.set(i,c),i.addEventListener("dispose",n),c.texture}return null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Dh(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Uh(r,e,t,n){let i={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let p in c.attributes)e.remove(c.attributes[p]);for(let p in c.morphAttributes){let d=c.morphAttributes[p];for(let m=0,f=d.length;m<f;m++)e.remove(d[m])}c.removeEventListener("dispose",a),delete i[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,p=l.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let u=0,y=v.length;u<y;u+=3){let _=v[u+0],g=v[u+1],M=v[u+2];c.push(_,g,g,M,M,_)}}else{if(p===void 0)return;{let v=p.array;d=p.version;for(let u=0,y=v.length/3-1;u<y;u+=3){let _=u+0,g=u+1,M=u+2;c.push(_,g,g,M,M,_)}}}let m=new(yc(c)?gs:fs)(c,1);m.version=d;let f=s.get(l);f&&e.remove(f),s.set(l,m)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let p in c)e.update(c[p],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let p in h){let d=h[p];for(let m=0,f=d.length;m<f;m++)e.update(d[m],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function Nh(r,e,t,n){let i=n.isWebGL2,s,a,o;this.setMode=function(l){s=l},this.setIndex=function(l){a=l.type,o=l.bytesPerElement},this.render=function(l,c){r.drawElements(s,c,a,l*o),t.update(c,s,1)},this.renderInstances=function(l,c,h){if(h===0)return;let p,d;if(i)p=r,d="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",p===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");p[d](s,c,a,l*o,h),t.update(c,s,h)},this.renderMultiDraw=function(l,c,h){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<h;d++)this.render(l[d]/o,c[d]);else{p.multiDrawElementsWEBGL(s,c,0,a,l,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];t.update(d,s,1)}}}function Oh(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Bh(r,e){return r[0]-e[0]}function Fh(r,e){return Math.abs(e[1])-Math.abs(r[1])}function Hh(r,e,t){let n={},i=new Float32Array(8),s=new WeakMap,a=new lt,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,c,h){let p=l.morphTargetInfluences;if(e.isWebGL2===!0){let d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,m=d!==void 0?d.length:0,f=s.get(c);if(f===void 0||f.count!==m){let O=function(){F.dispose(),s.delete(c),c.removeEventListener("dispose",O)};f!==void 0&&f.texture.dispose();let y=c.morphAttributes.position!==void 0,_=c.morphAttributes.normal!==void 0,g=c.morphAttributes.color!==void 0,M=c.morphAttributes.position||[],b=c.morphAttributes.normal||[],E=c.morphAttributes.color||[],x=0;y===!0&&(x=1),_===!0&&(x=2),g===!0&&(x=3);let L=c.attributes.position.count*x,C=1;L>e.maxTextureSize&&(C=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);let U=new Float32Array(L*C*4*m),F=new ds(U,L,C,m);F.type=Ln,F.needsUpdate=!0;let P=4*x;for(let X=0;X<m;X++){let le=M[X],me=b[X],se=E[X],Z=L*C*4*X;for(let ie=0;ie<le.count;ie++){let j=ie*P;y===!0&&(a.fromBufferAttribute(le,ie),U[Z+j+0]=a.x,U[Z+j+1]=a.y,U[Z+j+2]=a.z,U[Z+j+3]=0),_===!0&&(a.fromBufferAttribute(me,ie),U[Z+j+4]=a.x,U[Z+j+5]=a.y,U[Z+j+6]=a.z,U[Z+j+7]=0),g===!0&&(a.fromBufferAttribute(se,ie),U[Z+j+8]=a.x,U[Z+j+9]=a.y,U[Z+j+10]=a.z,U[Z+j+11]=se.itemSize===4?a.w:1)}}f={count:m,texture:F,size:new he(L,C)},s.set(c,f),c.addEventListener("dispose",O)}let v=0;for(let y=0;y<p.length;y++)v+=p[y];let u=c.morphTargetsRelative?1:1-v;h.getUniforms().setValue(r,"morphTargetBaseInfluence",u),h.getUniforms().setValue(r,"morphTargetInfluences",p),h.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}else{let d=p===void 0?0:p.length,m=n[c.id];if(m===void 0||m.length!==d){m=[];for(let _=0;_<d;_++)m[_]=[_,0];n[c.id]=m}for(let _=0;_<d;_++){let g=m[_];g[0]=_,g[1]=p[_]}m.sort(Fh);for(let _=0;_<8;_++)_<d&&m[_][1]?(o[_][0]=m[_][0],o[_][1]=m[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(Bh);let f=c.morphAttributes.position,v=c.morphAttributes.normal,u=0;for(let _=0;_<8;_++){let g=o[_],M=g[0],b=g[1];M!==Number.MAX_SAFE_INTEGER&&b?(f&&c.getAttribute("morphTarget"+_)!==f[M]&&c.setAttribute("morphTarget"+_,f[M]),v&&c.getAttribute("morphNormal"+_)!==v[M]&&c.setAttribute("morphNormal"+_,v[M]),i[_]=b,u+=b):(f&&c.hasAttribute("morphTarget"+_)===!0&&c.deleteAttribute("morphTarget"+_),v&&c.hasAttribute("morphNormal"+_)===!0&&c.deleteAttribute("morphNormal"+_),i[_]=0)}let y=c.morphTargetsRelative?1:1-u;h.getUniforms().setValue(r,"morphTargetBaseInfluence",y),h.getUniforms().setValue(r,"morphTargetInfluences",i)}}}}function zh(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(i.get(c)!==o&&(e.update(c),i.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return c},dispose:function(){i=new WeakMap}}}var xs=class extends qt{constructor(e,t,n,i,s,a,o,l,c,h){if((h=h!==void 0?h:ti)!==ti&&h!==Fi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ti&&(n=Pn),n===void 0&&h===Fi&&(n=ei),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:St,this.minFilter=l!==void 0?l:St,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ec=new qt,Sc=new xs(1,1);Sc.compareFunction=515;var Tc=new ds,wc=new Ba,Ac=new vs,zl=[],Gl=[],kl=new Float32Array(16),Vl=new Float32Array(9),Wl=new Float32Array(4);function ji(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=zl[i];if(s===void 0&&(s=new Float32Array(i),zl[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function ut(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function dt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Ds(r,e){let t=Gl[e];t===void 0&&(t=new Int32Array(e),Gl[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Gh(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function kh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;r.uniform2fv(this.addr,e),dt(t,e)}}function Vh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ut(t,e))return;r.uniform3fv(this.addr,e),dt(t,e)}}function Wh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;r.uniform4fv(this.addr,e),dt(t,e)}}function Xh(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(ut(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),dt(t,e)}else{if(ut(t,n))return;Wl.set(n),r.uniformMatrix2fv(this.addr,!1,Wl),dt(t,n)}}function jh(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(ut(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),dt(t,e)}else{if(ut(t,n))return;Vl.set(n),r.uniformMatrix3fv(this.addr,!1,Vl),dt(t,n)}}function qh(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(ut(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),dt(t,e)}else{if(ut(t,n))return;kl.set(n),r.uniformMatrix4fv(this.addr,!1,kl),dt(t,n)}}function Yh(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Zh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;r.uniform2iv(this.addr,e),dt(t,e)}}function Kh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ut(t,e))return;r.uniform3iv(this.addr,e),dt(t,e)}}function Jh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;r.uniform4iv(this.addr,e),dt(t,e)}}function $h(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Qh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;r.uniform2uiv(this.addr,e),dt(t,e)}}function eu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ut(t,e))return;r.uniform3uiv(this.addr,e),dt(t,e)}}function tu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;r.uniform4uiv(this.addr,e),dt(t,e)}}function nu(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s=this.type===r.SAMPLER_2D_SHADOW?Sc:Ec;t.setTexture2D(e||s,i)}function iu(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||wc,i)}function ru(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Ac,i)}function su(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Tc,i)}function au(r,e){r.uniform1fv(this.addr,e)}function ou(r,e){let t=ji(e,this.size,2);r.uniform2fv(this.addr,t)}function lu(r,e){let t=ji(e,this.size,3);r.uniform3fv(this.addr,t)}function cu(r,e){let t=ji(e,this.size,4);r.uniform4fv(this.addr,t)}function hu(r,e){let t=ji(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function uu(r,e){let t=ji(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function du(r,e){let t=ji(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function pu(r,e){r.uniform1iv(this.addr,e)}function mu(r,e){r.uniform2iv(this.addr,e)}function fu(r,e){r.uniform3iv(this.addr,e)}function gu(r,e){r.uniform4iv(this.addr,e)}function vu(r,e){r.uniform1uiv(this.addr,e)}function _u(r,e){r.uniform2uiv(this.addr,e)}function yu(r,e){r.uniform3uiv(this.addr,e)}function xu(r,e){r.uniform4uiv(this.addr,e)}function Mu(r,e,t){let n=this.cache,i=e.length,s=Ds(t,i);ut(n,s)||(r.uniform1iv(this.addr,s),dt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Ec,s[a])}function bu(r,e,t){let n=this.cache,i=e.length,s=Ds(t,i);ut(n,s)||(r.uniform1iv(this.addr,s),dt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||wc,s[a])}function Eu(r,e,t){let n=this.cache,i=e.length,s=Ds(t,i);ut(n,s)||(r.uniform1iv(this.addr,s),dt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Ac,s[a])}function Su(r,e,t){let n=this.cache,i=e.length,s=Ds(t,i);ut(n,s)||(r.uniform1iv(this.addr,s),dt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Tc,s[a])}var za=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return Gh;case 35664:return kh;case 35665:return Vh;case 35666:return Wh;case 35674:return Xh;case 35675:return jh;case 35676:return qh;case 5124:case 35670:return Yh;case 35667:case 35671:return Zh;case 35668:case 35672:return Kh;case 35669:case 35673:return Jh;case 5125:return $h;case 36294:return Qh;case 36295:return eu;case 36296:return tu;case 35678:case 36198:case 36298:case 36306:case 35682:return nu;case 35679:case 36299:case 36307:return iu;case 35680:case 36300:case 36308:case 36293:return ru;case 36289:case 36303:case 36311:case 36292:return su}})(t.type)}},Ga=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return au;case 35664:return ou;case 35665:return lu;case 35666:return cu;case 35674:return hu;case 35675:return uu;case 35676:return du;case 5124:case 35670:return pu;case 35667:case 35671:return mu;case 35668:case 35672:return fu;case 35669:case 35673:return gu;case 5125:return vu;case 36294:return _u;case 36295:return yu;case 36296:return xu;case 35678:case 36198:case 36298:case 36306:case 35682:return Mu;case 35679:case 36299:case 36307:return bu;case 35680:case 36300:case 36308:case 36293:return Eu;case 36289:case 36303:case 36311:case 36292:return Su}})(t.type)}},ka=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},xa=/(\w+)(\])?(\[|\.)?/g;function Xl(r,e){r.seq.push(e),r.map[e.id]=e}function Tu(r,e,t){let n=r.name,i=n.length;for(xa.lastIndex=0;;){let s=xa.exec(n),a=xa.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){Xl(t,c===void 0?new za(o,r,e):new Ga(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new ka(o),Xl(t,h)),t=h}}}var Ni=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);Tu(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function jl(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var wu=37297,Au=0;function ql(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],p=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let m=p;m<d;m++){let f=m+1;h.push(`${f===l?">":" "} ${f}: ${c[m]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function Ru(r,e){let t=(function(n){let i=qe.getPrimaries(qe.workingColorSpace),s=qe.getPrimaries(n),a;switch(i===s?a="":i===as&&s===ss?a="LinearDisplayP3ToLinearSRGB":i===ss&&s===as&&(a="LinearSRGBToLinearDisplayP3"),n){case vn:case Is:return[a,"LinearTransferOETF"];case ct:case wo:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[a,"LinearTransferOETF"]}})(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Cu(r,e){let t;switch(e){case eh:t="Linear";break;case th:t="Reinhard";break;case nh:t="OptimizedCineon";break;case ih:t="ACESFilmic";break;case sh:t="AgX";break;case rh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Pi(r){return r!==""}function Yl(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zl(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Pu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Va(r){return r.replace(Pu,Iu)}var Lu=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Iu(r,e){let t=Fe[e];if(t===void 0){let n=Lu.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Va(t)}var Du=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kl(r){return r.replace(Du,Uu)}function Uu(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Jl(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Nu(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(P){let O="SHADOWMAP_TYPE_BASIC";return P.shadowMapType===cc?O="SHADOWMAP_TYPE_PCF":P.shadowMapType===Jc?O="SHADOWMAP_TYPE_PCF_SOFT":P.shadowMapType===mn&&(O="SHADOWMAP_TYPE_VSM"),O})(t),c=(function(P){let O="ENVMAP_TYPE_CUBE";if(P.envMap)switch(P.envMapMode){case Oi:case Bi:O="ENVMAP_TYPE_CUBE";break;case Ls:O="ENVMAP_TYPE_CUBE_UV"}return O})(t),h=(function(P){let O="ENVMAP_MODE_REFLECTION";return P.envMap&&P.envMapMode===Bi&&(O="ENVMAP_MODE_REFRACTION"),O})(t),p=(function(P){let O="ENVMAP_BLENDING_NONE";if(P.envMap)switch(P.combine){case Ps:O="ENVMAP_BLENDING_MULTIPLY";break;case $c:O="ENVMAP_BLENDING_MIX";break;case Qc:O="ENVMAP_BLENDING_ADD"}return O})(t),d=(function(P){let O=P.envMapCubeUVHeight;if(O===null)return null;let X=Math.log2(O)-2,le=1/O;return{texelWidth:1/(3*Math.max(Math.pow(2,X),112)),texelHeight:le,maxMip:X}})(t),m=t.isWebGL2?"":(function(P){return[P.extensionDerivatives||P.envMapCubeUVHeight||P.bumpMap||P.normalMapTangentSpace||P.clearcoatNormalMap||P.flatShading||P.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(P.extensionFragDepth||P.logarithmicDepthBuffer)&&P.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",P.extensionDrawBuffers&&P.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(P.extensionShaderTextureLOD||P.envMap||P.transmission)&&P.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Pi).join(`
`)})(t),f=(function(P){return[P.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Pi).join(`
`)})(t),v=(function(P){let O=[];for(let X in P){let le=P[X];le!==!1&&O.push("#define "+X+" "+le)}return O.join(`
`)})(s),u=i.createProgram(),y,_,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Pi).join(`
`),y.length>0&&(y+=`
`),_=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Pi).join(`
`),_.length>0&&(_+=`
`)):(y=[Jl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pi).join(`
`),_=[m,Jl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==In?"#define TONE_MAPPING":"",t.toneMapping!==In?Fe.tonemapping_pars_fragment:"",t.toneMapping!==In?Cu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,Ru("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pi).join(`
`)),a=Va(a),a=Yl(a,t),a=Zl(a,t),o=Va(o),o=Yl(o,t),o=Zl(o,t),a=Kl(a),o=Kl(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let M=g+y+a,b=g+_+o,E=jl(i,i.VERTEX_SHADER,M),x=jl(i,i.FRAGMENT_SHADER,b);function L(P){if(r.debug.checkShaderErrors){let O=i.getProgramInfoLog(u).trim(),X=i.getShaderInfoLog(E).trim(),le=i.getShaderInfoLog(x).trim(),me=!0,se=!0;if(i.getProgramParameter(u,i.LINK_STATUS)===!1)if(me=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,u,E,x);else{let Z=ql(i,E,"vertex"),ie=ql(i,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(u,i.VALIDATE_STATUS)+`

Program Info Log: `+O+`
`+Z+`
`+ie)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):X!==""&&le!==""||(se=!1);se&&(P.diagnostics={runnable:me,programLog:O,vertexShader:{log:X,prefix:y},fragmentShader:{log:le,prefix:_}})}i.deleteShader(E),i.deleteShader(x),C=new Ni(i,u),U=(function(O,X){let le={},me=O.getProgramParameter(X,O.ACTIVE_ATTRIBUTES);for(let se=0;se<me;se++){let Z=O.getActiveAttrib(X,se),ie=Z.name,j=1;Z.type===O.FLOAT_MAT2&&(j=2),Z.type===O.FLOAT_MAT3&&(j=3),Z.type===O.FLOAT_MAT4&&(j=4),le[ie]={type:Z.type,location:O.getAttribLocation(X,ie),locationSize:j}}return le})(i,u)}let C,U;i.attachShader(u,E),i.attachShader(u,x),t.index0AttributeName!==void 0?i.bindAttribLocation(u,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(u,0,"position"),i.linkProgram(u),this.getUniforms=function(){return C===void 0&&L(this),C},this.getAttributes=function(){return U===void 0&&L(this),U};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=i.getProgramParameter(u,wu)),F},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(u),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Au++,this.cacheKey=e,this.usedTimes=1,this.program=u,this.vertexShader=E,this.fragmentShader=x,this}var Ou=0,Wa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xa(e),t.set(e,n)),n}},Xa=class{constructor(e){this.id=Ou++,this.code=e,this.usedTimes=0}};function Bu(r,e,t,n,i,s,a){let o=new ms,l=new Wa,c=[],h=i.isWebGL2,p=i.logarithmicDepthBuffer,d=i.vertexTextures,m=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(u){return u===0?"uv":`uv${u}`}return{getParameters:function(u,y,_,g,M){let b=g.fog,E=M.geometry,x=u.isMeshStandardMaterial?g.environment:null,L=(u.isMeshStandardMaterial?t:e).get(u.envMap||x),C=L&&L.mapping===Ls?L.image.height:null,U=f[u.type];u.precision!==null&&(m=i.getMaxPrecision(u.precision),m!==u.precision&&console.warn("THREE.WebGLProgram.getParameters:",u.precision,"not supported, using",m,"instead."));let F=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,P=F!==void 0?F.length:0,O,X,le,me,se=0;if(E.morphAttributes.position!==void 0&&(se=1),E.morphAttributes.normal!==void 0&&(se=2),E.morphAttributes.color!==void 0&&(se=3),U){let pt=$t[U];O=pt.vertexShader,X=pt.fragmentShader}else O=u.vertexShader,X=u.fragmentShader,l.update(u),le=l.getVertexShaderID(u),me=l.getFragmentShaderID(u);let Z=r.getRenderTarget(),ie=M.isInstancedMesh===!0,j=M.isBatchedMesh===!0,ne=!!u.map,ve=!!u.matcap,R=!!L,w=!!u.aoMap,W=!!u.lightMap,re=!!u.bumpMap,B=!!u.normalMap,Q=!!u.displacementMap,z=!!u.emissiveMap,k=!!u.metalnessMap,q=!!u.roughnessMap,$=u.anisotropy>0,te=u.clearcoat>0,T=u.iridescence>0,ce=u.sheen>0,Y=u.transmission>0,K=$&&!!u.anisotropyMap,ue=te&&!!u.clearcoatMap,ye=te&&!!u.clearcoatNormalMap,Me=te&&!!u.clearcoatRoughnessMap,Se=T&&!!u.iridescenceMap,Le=T&&!!u.iridescenceThicknessMap,Te=ce&&!!u.sheenColorMap,we=ce&&!!u.sheenRoughnessMap,Oe=!!u.specularMap,at=!!u.specularColorMap,Ce=!!u.specularIntensityMap,Be=Y&&!!u.transmissionMap,ze=Y&&!!u.thicknessMap,Hn=!!u.gradientMap,En=!!u.alphaMap,di=u.alphaTest>0,wt=!!u.alphaHash,vt=!!u.extensions,ln=!!E.attributes.uv1,ee=!!E.attributes.uv2,zn=!!E.attributes.uv3,Gn=In;return u.toneMapped&&(Z!==null&&Z.isXRRenderTarget!==!0||(Gn=r.toneMapping)),{isWebGL2:h,shaderID:U,shaderType:u.type,shaderName:u.name,vertexShader:O,fragmentShader:X,defines:u.defines,customVertexShaderID:le,customFragmentShaderID:me,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:m,batching:j,instancing:ie,instancingColor:ie&&M.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Z===null?r.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:vn,map:ne,matcap:ve,envMap:R,envMapMode:R&&L.mapping,envMapCubeUVHeight:C,aoMap:w,lightMap:W,bumpMap:re,normalMap:B,displacementMap:d&&Q,emissiveMap:z,normalMapObjectSpace:B&&u.normalMapType===1,normalMapTangentSpace:B&&u.normalMapType===0,metalnessMap:k,roughnessMap:q,anisotropy:$,anisotropyMap:K,clearcoat:te,clearcoatMap:ue,clearcoatNormalMap:ye,clearcoatRoughnessMap:Me,iridescence:T,iridescenceMap:Se,iridescenceThicknessMap:Le,sheen:ce,sheenColorMap:Te,sheenRoughnessMap:we,specularMap:Oe,specularColorMap:at,specularIntensityMap:Ce,transmission:Y,transmissionMap:Be,thicknessMap:ze,gradientMap:Hn,opaque:u.transparent===!1&&u.blending===1,alphaMap:En,alphaTest:di,alphaHash:wt,combine:u.combine,mapUv:ne&&v(u.map.channel),aoMapUv:w&&v(u.aoMap.channel),lightMapUv:W&&v(u.lightMap.channel),bumpMapUv:re&&v(u.bumpMap.channel),normalMapUv:B&&v(u.normalMap.channel),displacementMapUv:Q&&v(u.displacementMap.channel),emissiveMapUv:z&&v(u.emissiveMap.channel),metalnessMapUv:k&&v(u.metalnessMap.channel),roughnessMapUv:q&&v(u.roughnessMap.channel),anisotropyMapUv:K&&v(u.anisotropyMap.channel),clearcoatMapUv:ue&&v(u.clearcoatMap.channel),clearcoatNormalMapUv:ye&&v(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&v(u.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&v(u.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&v(u.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&v(u.sheenColorMap.channel),sheenRoughnessMapUv:we&&v(u.sheenRoughnessMap.channel),specularMapUv:Oe&&v(u.specularMap.channel),specularColorMapUv:at&&v(u.specularColorMap.channel),specularIntensityMapUv:Ce&&v(u.specularIntensityMap.channel),transmissionMapUv:Be&&v(u.transmissionMap.channel),thicknessMapUv:ze&&v(u.thicknessMap.channel),alphaMapUv:En&&v(u.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(B||$),vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,vertexUv1s:ln,vertexUv2s:ee,vertexUv3s:zn,pointsUvs:M.isPoints===!0&&!!E.attributes.uv&&(ne||En),fog:!!b,useFog:u.fog===!0,fogExp2:b&&b.isFogExp2,flatShading:u.flatShading===!0,sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:M.isSkinnedMesh===!0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:se,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:u.dithering,shadowMapEnabled:r.shadowMap.enabled&&_.length>0,shadowMapType:r.shadowMap.type,toneMapping:Gn,useLegacyLights:r._useLegacyLights,decodeVideoTexture:ne&&u.map.isVideoTexture===!0&&qe.getTransfer(u.map.colorSpace)===Ke,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===2,flipSided:u.side===Ct,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionDerivatives:vt&&u.extensions.derivatives===!0,extensionFragDepth:vt&&u.extensions.fragDepth===!0,extensionDrawBuffers:vt&&u.extensions.drawBuffers===!0,extensionShaderTextureLOD:vt&&u.extensions.shaderTextureLOD===!0,extensionClipCullDistance:vt&&u.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()}},getProgramCacheKey:function(u){let y=[];if(u.shaderID?y.push(u.shaderID):(y.push(u.customVertexShaderID),y.push(u.customFragmentShaderID)),u.defines!==void 0)for(let _ in u.defines)y.push(_),y.push(u.defines[_]);return u.isRawShaderMaterial===!1&&((function(_,g){_.push(g.precision),_.push(g.outputColorSpace),_.push(g.envMapMode),_.push(g.envMapCubeUVHeight),_.push(g.mapUv),_.push(g.alphaMapUv),_.push(g.lightMapUv),_.push(g.aoMapUv),_.push(g.bumpMapUv),_.push(g.normalMapUv),_.push(g.displacementMapUv),_.push(g.emissiveMapUv),_.push(g.metalnessMapUv),_.push(g.roughnessMapUv),_.push(g.anisotropyMapUv),_.push(g.clearcoatMapUv),_.push(g.clearcoatNormalMapUv),_.push(g.clearcoatRoughnessMapUv),_.push(g.iridescenceMapUv),_.push(g.iridescenceThicknessMapUv),_.push(g.sheenColorMapUv),_.push(g.sheenRoughnessMapUv),_.push(g.specularMapUv),_.push(g.specularColorMapUv),_.push(g.specularIntensityMapUv),_.push(g.transmissionMapUv),_.push(g.thicknessMapUv),_.push(g.combine),_.push(g.fogExp2),_.push(g.sizeAttenuation),_.push(g.morphTargetsCount),_.push(g.morphAttributeCount),_.push(g.numDirLights),_.push(g.numPointLights),_.push(g.numSpotLights),_.push(g.numSpotLightMaps),_.push(g.numHemiLights),_.push(g.numRectAreaLights),_.push(g.numDirLightShadows),_.push(g.numPointLightShadows),_.push(g.numSpotLightShadows),_.push(g.numSpotLightShadowsWithMaps),_.push(g.numLightProbes),_.push(g.shadowMapType),_.push(g.toneMapping),_.push(g.numClippingPlanes),_.push(g.numClipIntersection),_.push(g.depthPacking)})(y,u),(function(_,g){o.disableAll(),g.isWebGL2&&o.enable(0),g.supportsVertexTextures&&o.enable(1),g.instancing&&o.enable(2),g.instancingColor&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),_.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.skinning&&o.enable(4),g.morphTargets&&o.enable(5),g.morphNormals&&o.enable(6),g.morphColors&&o.enable(7),g.premultipliedAlpha&&o.enable(8),g.shadowMapEnabled&&o.enable(9),g.useLegacyLights&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),_.push(o.mask)})(y,u),y.push(r.outputColorSpace)),y.push(u.customProgramCacheKey),y.join()},getUniforms:function(u){let y=f[u.type],_;if(y){let g=$t[y];_=bh.clone(g.uniforms)}else _=u.uniforms;return _},acquireProgram:function(u,y){let _;for(let g=0,M=c.length;g<M;g++){let b=c[g];if(b.cacheKey===y){_=b,++_.usedTimes;break}}return _===void 0&&(_=new Nu(r,y,u,s),c.push(_)),_},releaseProgram:function(u){if(--u.usedTimes==0){let y=c.indexOf(u);c[y]=c[c.length-1],c.pop(),u.destroy()}},releaseShaderCache:function(u){l.remove(u)},programs:c,dispose:function(){l.dispose()}}}function Fu(){let r=new WeakMap;return{get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function Hu(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function $l(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Ql(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,l,c,h,p){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:p},r[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=p),e++,d}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,l,c,h,p){let d=s(a,o,l,c,h,p);l.transmission>0?n.push(d):l.transparent===!0?i.push(d):t.push(d)},unshift:function(a,o,l,c,h,p){let d=s(a,o,l,c,h,p);l.transmission>0?n.unshift(d):l.transparent===!0?i.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Hu),n.length>1&&n.sort(o||$l),i.length>1&&i.sort(o||$l)}}}function zu(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new Ql,r.set(e,[i])):t>=n.length?(i=new Ql,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function Gu(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new Ue};break;case"SpotLight":t={position:new A,direction:new A,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new A,halfWidth:new A,halfHeight:new A}}return r[e.id]=t,t}}}var ku=0;function Vu(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Wu(r,e){let t=new Gu,n=(function(){let l={};return{get:function(c){if(l[c.id]!==void 0)return l[c.id];let h;switch(c.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3}}return l[c.id]=h,h}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new A);let s=new A,a=new He,o=new He;return{setup:function(l,c){let h=0,p=0,d=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let m=0,f=0,v=0,u=0,y=0,_=0,g=0,M=0,b=0,E=0,x=0;l.sort(Vu);let L=c===!0?Math.PI:1;for(let U=0,F=l.length;U<F;U++){let P=l[U],O=P.color,X=P.intensity,le=P.distance,me=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=O.r*X*L,p+=O.g*X*L,d+=O.b*X*L;else if(P.isLightProbe){for(let se=0;se<9;se++)i.probe[se].addScaledVector(P.sh.coefficients[se],X);x++}else if(P.isDirectionalLight){let se=t.get(P);if(se.color.copy(P.color).multiplyScalar(P.intensity*L),P.castShadow){let Z=P.shadow,ie=n.get(P);ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize=Z.mapSize,i.directionalShadow[m]=ie,i.directionalShadowMap[m]=me,i.directionalShadowMatrix[m]=P.shadow.matrix,_++}i.directional[m]=se,m++}else if(P.isSpotLight){let se=t.get(P);se.position.setFromMatrixPosition(P.matrixWorld),se.color.copy(O).multiplyScalar(X*L),se.distance=le,se.coneCos=Math.cos(P.angle),se.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),se.decay=P.decay,i.spot[v]=se;let Z=P.shadow;if(P.map&&(i.spotLightMap[b]=P.map,b++,Z.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[v]=Z.matrix,P.castShadow){let ie=n.get(P);ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize=Z.mapSize,i.spotShadow[v]=ie,i.spotShadowMap[v]=me,M++}v++}else if(P.isRectAreaLight){let se=t.get(P);se.color.copy(O).multiplyScalar(X),se.halfWidth.set(.5*P.width,0,0),se.halfHeight.set(0,.5*P.height,0),i.rectArea[u]=se,u++}else if(P.isPointLight){let se=t.get(P);if(se.color.copy(P.color).multiplyScalar(P.intensity*L),se.distance=P.distance,se.decay=P.decay,P.castShadow){let Z=P.shadow,ie=n.get(P);ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize=Z.mapSize,ie.shadowCameraNear=Z.camera.near,ie.shadowCameraFar=Z.camera.far,i.pointShadow[f]=ie,i.pointShadowMap[f]=me,i.pointShadowMatrix[f]=P.shadow.matrix,g++}i.point[f]=se,f++}else if(P.isHemisphereLight){let se=t.get(P);se.skyColor.copy(P.color).multiplyScalar(X*L),se.groundColor.copy(P.groundColor).multiplyScalar(X*L),i.hemi[y]=se,y++}}u>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=d;let C=i.hash;C.directionalLength===m&&C.pointLength===f&&C.spotLength===v&&C.rectAreaLength===u&&C.hemiLength===y&&C.numDirectionalShadows===_&&C.numPointShadows===g&&C.numSpotShadows===M&&C.numSpotMaps===b&&C.numLightProbes===x||(i.directional.length=m,i.spot.length=v,i.rectArea.length=u,i.point.length=f,i.hemi.length=y,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=M+b-E,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=x,C.directionalLength=m,C.pointLength=f,C.spotLength=v,C.rectAreaLength=u,C.hemiLength=y,C.numDirectionalShadows=_,C.numPointShadows=g,C.numSpotShadows=M,C.numSpotMaps=b,C.numLightProbes=x,i.version=ku++)},setupView:function(l,c){let h=0,p=0,d=0,m=0,f=0,v=c.matrixWorldInverse;for(let u=0,y=l.length;u<y;u++){let _=l[u];if(_.isDirectionalLight){let g=i.directional[h];g.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(v),h++}else if(_.isSpotLight){let g=i.spot[d];g.position.setFromMatrixPosition(_.matrixWorld),g.position.applyMatrix4(v),g.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(v),d++}else if(_.isRectAreaLight){let g=i.rectArea[m];g.position.setFromMatrixPosition(_.matrixWorld),g.position.applyMatrix4(v),o.identity(),a.copy(_.matrixWorld),a.premultiply(v),o.extractRotation(a),g.halfWidth.set(.5*_.width,0,0),g.halfHeight.set(0,.5*_.height,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let g=i.point[p];g.position.setFromMatrixPosition(_.matrixWorld),g.position.applyMatrix4(v),p++}else if(_.isHemisphereLight){let g=i.hemi[f];g.direction.setFromMatrixPosition(_.matrixWorld),g.direction.transformDirection(v),f++}}},state:i}}function ec(r,e){let t=new Wu(r,e),n=[],i=[];return{init:function(){n.length=0,i.length=0},state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:function(s){t.setup(n,s)},setupLightsView:function(s){t.setupView(n,s)},pushLight:function(s){n.push(s)},pushShadow:function(s){i.push(s)}}}function Xu(r,e){let t=new WeakMap;return{get:function(n,i=0){let s=t.get(n),a;return s===void 0?(a=new ec(r,e),t.set(n,[a])):i>=s.length?(a=new ec(r,e),s.push(a)):a=s[i],a},dispose:function(){t=new WeakMap}}}var ja=class extends yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qa=class extends yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ju(r,e,t){let n=new ki,i=new he,s=new he,a=new lt,o=new ja({depthPacking:3201}),l=new qa,c={},h=t.maxTextureSize,p={[Un]:Ct,[Ct]:Un,2:2},d=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:`void main() {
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
}`}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let f=new Ye;f.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new oe(f,d),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cc;let y=this.type;function _(E,x){let L=e.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new _n(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(x,null,L,d,v,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(x,null,L,m,v,null)}function g(E,x,L,C){let U=null,F=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)U=F;else if(U=L.isPointLight===!0?l:o,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0){let P=U.uuid,O=x.uuid,X=c[P];X===void 0&&(X={},c[P]=X);let le=X[O];le===void 0&&(le=U.clone(),X[O]=le,x.addEventListener("dispose",b)),U=le}return U.visible=x.visible,U.wireframe=x.wireframe,U.side=C===mn?x.shadowSide!==null?x.shadowSide:x.side:x.shadowSide!==null?x.shadowSide:p[x.side],U.alphaMap=x.alphaMap,U.alphaTest=x.alphaTest,U.map=x.map,U.clipShadows=x.clipShadows,U.clippingPlanes=x.clippingPlanes,U.clipIntersection=x.clipIntersection,U.displacementMap=x.displacementMap,U.displacementScale=x.displacementScale,U.displacementBias=x.displacementBias,U.wireframeLinewidth=x.wireframeLinewidth,U.linewidth=x.linewidth,L.isPointLight===!0&&U.isMeshDistanceMaterial===!0&&(r.properties.get(U).light=L),U}function M(E,x,L,C,U){if(E.visible===!1)return;if(E.layers.test(x.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&U===mn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);let P=e.update(E),O=E.material;if(Array.isArray(O)){let X=P.groups;for(let le=0,me=X.length;le<me;le++){let se=X[le],Z=O[se.materialIndex];if(Z&&Z.visible){let ie=g(E,Z,C,U);E.onBeforeShadow(r,E,x,L,P,ie,se),r.renderBufferDirect(L,null,P,ie,E,se),E.onAfterShadow(r,E,x,L,P,ie,se)}}}else if(O.visible){let X=g(E,O,C,U);E.onBeforeShadow(r,E,x,L,P,X,null),r.renderBufferDirect(L,null,P,X,E,null),E.onAfterShadow(r,E,x,L,P,X,null)}}let F=E.children;for(let P=0,O=F.length;P<O;P++)M(F[P],x,L,C,U)}function b(E){E.target.removeEventListener("dispose",b);for(let x in c){let L=c[x],C=E.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}this.render=function(E,x,L){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||E.length===0)return;let C=r.getRenderTarget(),U=r.getActiveCubeFace(),F=r.getActiveMipmapLevel(),P=r.state;P.setBlending(0),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let O=y!==mn&&this.type===mn,X=y===mn&&this.type!==mn;for(let le=0,me=E.length;le<me;le++){let se=E[le],Z=se.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;i.copy(Z.mapSize);let ie=Z.getFrameExtents();if(i.multiply(ie),s.copy(Z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ie.x),i.x=s.x*ie.x,Z.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ie.y),i.y=s.y*ie.y,Z.mapSize.y=s.y)),Z.map===null||O===!0||X===!0){let ne=this.type!==mn?{minFilter:St,magFilter:St}:{};Z.map!==null&&Z.map.dispose(),Z.map=new _n(i.x,i.y,ne),Z.map.texture.name=se.name+".shadowMap",Z.camera.updateProjectionMatrix()}r.setRenderTarget(Z.map),r.clear();let j=Z.getViewportCount();for(let ne=0;ne<j;ne++){let ve=Z.getViewport(ne);a.set(s.x*ve.x,s.y*ve.y,s.x*ve.z,s.y*ve.w),P.viewport(a),Z.updateMatrices(se,ne),n=Z.getFrustum(),M(x,L,Z.camera,se,this.type)}Z.isPointLightShadow!==!0&&this.type===mn&&_(Z,L),Z.needsUpdate=!1}y=this.type,u.needsUpdate=!1,r.setRenderTarget(C,U,F)}}function qu(r,e,t){let n=t.isWebGL2,i=new function(){let T=!1,ce=new lt,Y=null,K=new lt(0,0,0,0);return{setMask:function(ue){Y===ue||T||(r.colorMask(ue,ue,ue,ue),Y=ue)},setLocked:function(ue){T=ue},setClear:function(ue,ye,Me,Se,Le){Le===!0&&(ue*=Se,ye*=Se,Me*=Se),ce.set(ue,ye,Me,Se),K.equals(ce)===!1&&(r.clearColor(ue,ye,Me,Se),K.copy(ce))},reset:function(){T=!1,Y=null,K.set(-1,0,0,0)}}},s=new function(){let T=!1,ce=null,Y=null,K=null;return{setTest:function(ue){ue?re(r.DEPTH_TEST):B(r.DEPTH_TEST)},setMask:function(ue){ce===ue||T||(r.depthMask(ue),ce=ue)},setFunc:function(ue){if(Y!==ue){switch(ue){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}Y=ue}},setLocked:function(ue){T=ue},setClear:function(ue){K!==ue&&(r.clearDepth(ue),K=ue)},reset:function(){T=!1,ce=null,Y=null,K=null}}},a=new function(){let T=!1,ce=null,Y=null,K=null,ue=null,ye=null,Me=null,Se=null,Le=null;return{setTest:function(Te){T||(Te?re(r.STENCIL_TEST):B(r.STENCIL_TEST))},setMask:function(Te){ce===Te||T||(r.stencilMask(Te),ce=Te)},setFunc:function(Te,we,Oe){Y===Te&&K===we&&ue===Oe||(r.stencilFunc(Te,we,Oe),Y=Te,K=we,ue=Oe)},setOp:function(Te,we,Oe){ye===Te&&Me===we&&Se===Oe||(r.stencilOp(Te,we,Oe),ye=Te,Me=we,Se=Oe)},setLocked:function(Te){T=Te},setClear:function(Te){Le!==Te&&(r.clearStencil(Te),Le=Te)},reset:function(){T=!1,ce=null,Y=null,K=null,ue=null,ye=null,Me=null,Se=null,Le=null}}},o=new WeakMap,l=new WeakMap,c={},h={},p=new WeakMap,d=[],m=null,f=!1,v=null,u=null,y=null,_=null,g=null,M=null,b=null,E=new Ue(0,0,0),x=0,L=!1,C=null,U=null,F=null,P=null,O=null,X=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),le=!1,me=0,se=r.getParameter(r.VERSION);se.indexOf("WebGL")!==-1?(me=parseFloat(/^WebGL (\d)/.exec(se)[1]),le=me>=1):se.indexOf("OpenGL ES")!==-1&&(me=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),le=me>=2);let Z=null,ie={},j=r.getParameter(r.SCISSOR_BOX),ne=r.getParameter(r.VIEWPORT),ve=new lt().fromArray(j),R=new lt().fromArray(ne);function w(T,ce,Y,K){let ue=new Uint8Array(4),ye=r.createTexture();r.bindTexture(T,ye),r.texParameteri(T,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(T,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Me=0;Me<Y;Me++)!n||T!==r.TEXTURE_3D&&T!==r.TEXTURE_2D_ARRAY?r.texImage2D(ce+Me,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ue):r.texImage3D(ce,0,r.RGBA,1,1,K,0,r.RGBA,r.UNSIGNED_BYTE,ue);return ye}let W={};function re(T){c[T]!==!0&&(r.enable(T),c[T]=!0)}function B(T){c[T]!==!1&&(r.disable(T),c[T]=!1)}W[r.TEXTURE_2D]=w(r.TEXTURE_2D,r.TEXTURE_2D,1),W[r.TEXTURE_CUBE_MAP]=w(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(W[r.TEXTURE_2D_ARRAY]=w(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),W[r.TEXTURE_3D]=w(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),i.setClear(0,0,0,1),s.setClear(1),a.setClear(0),re(r.DEPTH_TEST),s.setFunc(3),q(!1),$(1),re(r.CULL_FACE),k(0);let Q={[Zn]:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};if(n)Q[103]=r.MIN,Q[104]=r.MAX;else{let T=e.get("EXT_blend_minmax");T!==null&&(Q[103]=T.MIN_EXT,Q[104]=T.MAX_EXT)}let z={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,[Aa]:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,[Ra]:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function k(T,ce,Y,K,ue,ye,Me,Se,Le,Te){if(T!==0){if(f===!1&&(re(r.BLEND),f=!0),T===5)ue=ue||ce,ye=ye||Y,Me=Me||K,ce===u&&ue===g||(r.blendEquationSeparate(Q[ce],Q[ue]),u=ce,g=ue),Y===y&&K===_&&ye===M&&Me===b||(r.blendFuncSeparate(z[Y],z[K],z[ye],z[Me]),y=Y,_=K,M=ye,b=Me),Se.equals(E)!==!1&&Le===x||(r.blendColor(Se.r,Se.g,Se.b,Le),E.copy(Se),x=Le),v=T,L=!1;else if(T!==v||Te!==L){if(u===Zn&&g===Zn||(r.blendEquation(r.FUNC_ADD),u=Zn,g=Zn),Te)switch(T){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",T)}else switch(T){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",T)}y=null,_=null,M=null,b=null,E.set(0,0,0),x=0,v=T,L=Te}}else f===!0&&(B(r.BLEND),f=!1)}function q(T){C!==T&&(T?r.frontFace(r.CW):r.frontFace(r.CCW),C=T)}function $(T){T!==0?(re(r.CULL_FACE),T!==U&&(T===1?r.cullFace(r.BACK):T===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):B(r.CULL_FACE),U=T}function te(T,ce,Y){T?(re(r.POLYGON_OFFSET_FILL),P===ce&&O===Y||(r.polygonOffset(ce,Y),P=ce,O=Y)):B(r.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:s,stencil:a},enable:re,disable:B,bindFramebuffer:function(T,ce){return h[T]!==ce&&(r.bindFramebuffer(T,ce),h[T]=ce,n&&(T===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=ce),T===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=ce)),!0)},drawBuffers:function(T,ce){let Y=d,K=!1;if(T)if(Y=p.get(ce),Y===void 0&&(Y=[],p.set(ce,Y)),T.isWebGLMultipleRenderTargets){let ue=T.texture;if(Y.length!==ue.length||Y[0]!==r.COLOR_ATTACHMENT0){for(let ye=0,Me=ue.length;ye<Me;ye++)Y[ye]=r.COLOR_ATTACHMENT0+ye;Y.length=ue.length,K=!0}}else Y[0]!==r.COLOR_ATTACHMENT0&&(Y[0]=r.COLOR_ATTACHMENT0,K=!0);else Y[0]!==r.BACK&&(Y[0]=r.BACK,K=!0);K&&(t.isWebGL2?r.drawBuffers(Y):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Y))},useProgram:function(T){return m!==T&&(r.useProgram(T),m=T,!0)},setBlending:k,setMaterial:function(T,ce){T.side===2?B(r.CULL_FACE):re(r.CULL_FACE);let Y=T.side===Ct;ce&&(Y=!Y),q(Y),T.blending===1&&T.transparent===!1?k(0):k(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),s.setFunc(T.depthFunc),s.setTest(T.depthTest),s.setMask(T.depthWrite),i.setMask(T.colorWrite);let K=T.stencilWrite;a.setTest(K),K&&(a.setMask(T.stencilWriteMask),a.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),a.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),te(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?re(r.SAMPLE_ALPHA_TO_COVERAGE):B(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:q,setCullFace:$,setLineWidth:function(T){T!==F&&(le&&r.lineWidth(T),F=T)},setPolygonOffset:te,setScissorTest:function(T){T?re(r.SCISSOR_TEST):B(r.SCISSOR_TEST)},activeTexture:function(T){T===void 0&&(T=r.TEXTURE0+X-1),Z!==T&&(r.activeTexture(T),Z=T)},bindTexture:function(T,ce,Y){Y===void 0&&(Y=Z===null?r.TEXTURE0+X-1:Z);let K=ie[Y];K===void 0&&(K={type:void 0,texture:void 0},ie[Y]=K),K.type===T&&K.texture===ce||(Z!==Y&&(r.activeTexture(Y),Z=Y),r.bindTexture(T,ce||W[T]),K.type=T,K.texture=ce)},unbindTexture:function(){let T=ie[Z];T!==void 0&&T.type!==void 0&&(r.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},updateUBOMapping:function(T,ce){let Y=l.get(ce);Y===void 0&&(Y=new WeakMap,l.set(ce,Y));let K=Y.get(T);K===void 0&&(K=r.getUniformBlockIndex(ce,T.name),Y.set(T,K))},uniformBlockBinding:function(T,ce){let Y=l.get(ce).get(T);o.get(ce)!==Y&&(r.uniformBlockBinding(ce,Y,T.__bindingPointIndex),o.set(ce,Y))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},scissor:function(T){ve.equals(T)===!1&&(r.scissor(T.x,T.y,T.z,T.w),ve.copy(T))},viewport:function(T){R.equals(T)===!1&&(r.viewport(T.x,T.y,T.z,T.w),R.copy(T))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),n===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},Z=null,ie={},h={},p=new WeakMap,d=[],m=null,f=!1,v=null,u=null,y=null,_=null,g=null,M=null,b=null,E=new Ue(0,0,0),x=0,L=!1,C=null,U=null,F=null,P=null,O=null,ve.set(0,0,r.canvas.width,r.canvas.height),R.set(0,0,r.canvas.width,r.canvas.height),i.reset(),s.reset(),a.reset()}}}function Yu(r,e,t,n,i,s,a){let o=i.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,p,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,w){return m?new OffscreenCanvas(R,w):cs("canvas")}function v(R,w,W,re){let B=1;if((R.width>re||R.height>re)&&(B=re/Math.max(R.width,R.height)),B<1||w===!0){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){let Q=w?ls:Math.floor,z=Q(B*R.width),k=Q(B*R.height);p===void 0&&(p=f(z,k));let q=W?f(z,k):p;return q.width=z,q.height=k,q.getContext("2d").drawImage(R,0,0,z,k),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+z+"x"+k+")."),q}return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R}return R}function u(R){return Na(R.width)&&Na(R.height)}function y(R,w){return R.generateMipmaps&&w&&R.minFilter!==St&&R.minFilter!==jt}function _(R){r.generateMipmap(R)}function g(R,w,W,re,B=!1){if(o===!1)return w;if(R!==null){if(r[R]!==void 0)return r[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Q=w;if(w===r.RED&&(W===r.FLOAT&&(Q=r.R32F),W===r.HALF_FLOAT&&(Q=r.R16F),W===r.UNSIGNED_BYTE&&(Q=r.R8)),w===r.RED_INTEGER&&(W===r.UNSIGNED_BYTE&&(Q=r.R8UI),W===r.UNSIGNED_SHORT&&(Q=r.R16UI),W===r.UNSIGNED_INT&&(Q=r.R32UI),W===r.BYTE&&(Q=r.R8I),W===r.SHORT&&(Q=r.R16I),W===r.INT&&(Q=r.R32I)),w===r.RG&&(W===r.FLOAT&&(Q=r.RG32F),W===r.HALF_FLOAT&&(Q=r.RG16F),W===r.UNSIGNED_BYTE&&(Q=r.RG8)),w===r.RGBA){let z=B?rs:qe.getTransfer(re);W===r.FLOAT&&(Q=r.RGBA32F),W===r.HALF_FLOAT&&(Q=r.RGBA16F),W===r.UNSIGNED_BYTE&&(Q=z===Ke?r.SRGB8_ALPHA8:r.RGBA8),W===r.UNSIGNED_SHORT_4_4_4_4&&(Q=r.RGBA4),W===r.UNSIGNED_SHORT_5_5_5_1&&(Q=r.RGB5_A1)}return Q!==r.R16F&&Q!==r.R32F&&Q!==r.RG16F&&Q!==r.RG32F&&Q!==r.RGBA16F&&Q!==r.RGBA32F||e.get("EXT_color_buffer_float"),Q}function M(R,w,W){return y(R,W)===!0||R.isFramebufferTexture&&R.minFilter!==St&&R.minFilter!==jt?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function b(R){return R===St||R===zo||R===js?r.NEAREST:r.LINEAR}function E(R){let w=R.target;w.removeEventListener("dispose",E),(function(W){let re=n.get(W);if(re.__webglInit===void 0)return;let B=W.source,Q=d.get(B);if(Q){let z=Q[re.__cacheKey];z.usedTimes--,z.usedTimes===0&&L(W),Object.keys(Q).length===0&&d.delete(B)}n.remove(W)})(w),w.isVideoTexture&&h.delete(w)}function x(R){let w=R.target;w.removeEventListener("dispose",x),(function(W){let re=W.texture,B=n.get(W),Q=n.get(re);if(Q.__webglTexture!==void 0&&(r.deleteTexture(Q.__webglTexture),a.memory.textures--),W.depthTexture&&W.depthTexture.dispose(),W.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(B.__webglFramebuffer[z]))for(let k=0;k<B.__webglFramebuffer[z].length;k++)r.deleteFramebuffer(B.__webglFramebuffer[z][k]);else r.deleteFramebuffer(B.__webglFramebuffer[z]);B.__webglDepthbuffer&&r.deleteRenderbuffer(B.__webglDepthbuffer[z])}else{if(Array.isArray(B.__webglFramebuffer))for(let z=0;z<B.__webglFramebuffer.length;z++)r.deleteFramebuffer(B.__webglFramebuffer[z]);else r.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&r.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&r.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let z=0;z<B.__webglColorRenderbuffer.length;z++)B.__webglColorRenderbuffer[z]&&r.deleteRenderbuffer(B.__webglColorRenderbuffer[z]);B.__webglDepthRenderbuffer&&r.deleteRenderbuffer(B.__webglDepthRenderbuffer)}if(W.isWebGLMultipleRenderTargets)for(let z=0,k=re.length;z<k;z++){let q=n.get(re[z]);q.__webglTexture&&(r.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(re[z])}n.remove(re),n.remove(W)})(w)}function L(R){let w=n.get(R);r.deleteTexture(w.__webglTexture);let W=R.source;delete d.get(W)[w.__cacheKey],a.memory.textures--}let C=0;function U(R,w){let W=n.get(R);if(R.isVideoTexture&&(function(re){let B=a.render.frame;h.get(re)!==B&&(h.set(re,B),re.update())})(R),R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){let re=R.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(re.complete!==!1)return void me(W,R,w);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,W.__webglTexture,r.TEXTURE0+w)}let F={[La]:r.REPEAT,[gn]:r.CLAMP_TO_EDGE,[Ia]:r.MIRRORED_REPEAT},P={[St]:r.NEAREST,[zo]:r.NEAREST_MIPMAP_NEAREST,[js]:r.NEAREST_MIPMAP_LINEAR,[jt]:r.LINEAR,[ah]:r.LINEAR_MIPMAP_NEAREST,[ts]:r.LINEAR_MIPMAP_LINEAR},O={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function X(R,w,W){if(W?(r.texParameteri(R,r.TEXTURE_WRAP_S,F[w.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,F[w.wrapT]),R!==r.TEXTURE_3D&&R!==r.TEXTURE_2D_ARRAY||r.texParameteri(R,r.TEXTURE_WRAP_R,F[w.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,P[w.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,P[w.minFilter])):(r.texParameteri(R,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(R,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),R!==r.TEXTURE_3D&&R!==r.TEXTURE_2D_ARRAY||r.texParameteri(R,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),w.wrapS===gn&&w.wrapT===gn||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(R,r.TEXTURE_MAG_FILTER,b(w.magFilter)),r.texParameteri(R,r.TEXTURE_MIN_FILTER,b(w.minFilter)),w.minFilter!==St&&w.minFilter!==jt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,O[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let re=e.get("EXT_texture_filter_anisotropic");if(w.magFilter===St||w.minFilter!==js&&w.minFilter!==ts||w.type===Ln&&e.has("OES_texture_float_linear")===!1||o===!1&&w.type===ur&&e.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||n.get(w).__currentAnisotropy)&&(r.texParameterf(R,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy)}}function le(R,w){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",E));let re=w.source,B=d.get(re);B===void 0&&(B={},d.set(re,B));let Q=(function(z){let k=[];return k.push(z.wrapS),k.push(z.wrapT),k.push(z.wrapR||0),k.push(z.magFilter),k.push(z.minFilter),k.push(z.anisotropy),k.push(z.internalFormat),k.push(z.format),k.push(z.type),k.push(z.generateMipmaps),k.push(z.premultiplyAlpha),k.push(z.flipY),k.push(z.unpackAlignment),k.push(z.colorSpace),k.join()})(w);if(Q!==R.__cacheKey){B[Q]===void 0&&(B[Q]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,W=!0),B[Q].usedTimes++;let z=B[R.__cacheKey];z!==void 0&&(B[R.__cacheKey].usedTimes--,z.usedTimes===0&&L(w)),R.__cacheKey=Q,R.__webglTexture=B[Q].texture}return W}function me(R,w,W){let re=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(re=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(re=r.TEXTURE_3D);let B=le(R,w),Q=w.source;t.bindTexture(re,R.__webglTexture,r.TEXTURE0+W);let z=n.get(Q);if(Q.version!==z.__version||B===!0){t.activeTexture(r.TEXTURE0+W);let k=qe.getPrimaries(qe.workingColorSpace),q=w.colorSpace===en?null:qe.getPrimaries(w.colorSpace),$=w.colorSpace===en||k===q?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let te=(function(we){return!o&&(we.wrapS!==gn||we.wrapT!==gn||we.minFilter!==St&&we.minFilter!==jt)})(w)&&u(w.image)===!1,T=v(w.image,te,!1,i.maxTextureSize);T=ve(w,T);let ce=u(T)||o,Y=s.convert(w.format,w.colorSpace),K,ue=s.convert(w.type),ye=g(w.internalFormat,Y,ue,w.colorSpace,w.isVideoTexture);X(re,w,ce);let Me=w.mipmaps,Se=o&&w.isVideoTexture!==!0&&ye!==vc,Le=z.__version===void 0||B===!0,Te=M(w,T,ce);if(w.isDepthTexture)ye=r.DEPTH_COMPONENT,o?ye=w.type===Ln?r.DEPTH_COMPONENT32F:w.type===Pn?r.DEPTH_COMPONENT24:w.type===ei?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT16:w.type===Ln&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===ti&&ye===r.DEPTH_COMPONENT&&w.type!==To&&w.type!==Pn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=Pn,ue=s.convert(w.type)),w.format===Fi&&ye===r.DEPTH_COMPONENT&&(ye=r.DEPTH_STENCIL,w.type!==ei&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=ei,ue=s.convert(w.type))),Le&&(Se?t.texStorage2D(r.TEXTURE_2D,1,ye,T.width,T.height):t.texImage2D(r.TEXTURE_2D,0,ye,T.width,T.height,0,Y,ue,null));else if(w.isDataTexture)if(Me.length>0&&ce){Se&&Le&&t.texStorage2D(r.TEXTURE_2D,Te,ye,Me[0].width,Me[0].height);for(let we=0,Oe=Me.length;we<Oe;we++)K=Me[we],Se?t.texSubImage2D(r.TEXTURE_2D,we,0,0,K.width,K.height,Y,ue,K.data):t.texImage2D(r.TEXTURE_2D,we,ye,K.width,K.height,0,Y,ue,K.data);w.generateMipmaps=!1}else Se?(Le&&t.texStorage2D(r.TEXTURE_2D,Te,ye,T.width,T.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,Y,ue,T.data)):t.texImage2D(r.TEXTURE_2D,0,ye,T.width,T.height,0,Y,ue,T.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Se&&Le&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Te,ye,Me[0].width,Me[0].height,T.depth);for(let we=0,Oe=Me.length;we<Oe;we++)K=Me[we],w.format!==Qt?Y!==null?Se?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,we,0,0,0,K.width,K.height,T.depth,Y,K.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,we,ye,K.width,K.height,T.depth,0,K.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?t.texSubImage3D(r.TEXTURE_2D_ARRAY,we,0,0,0,K.width,K.height,T.depth,Y,ue,K.data):t.texImage3D(r.TEXTURE_2D_ARRAY,we,ye,K.width,K.height,T.depth,0,Y,ue,K.data)}else{Se&&Le&&t.texStorage2D(r.TEXTURE_2D,Te,ye,Me[0].width,Me[0].height);for(let we=0,Oe=Me.length;we<Oe;we++)K=Me[we],w.format!==Qt?Y!==null?Se?t.compressedTexSubImage2D(r.TEXTURE_2D,we,0,0,K.width,K.height,Y,K.data):t.compressedTexImage2D(r.TEXTURE_2D,we,ye,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?t.texSubImage2D(r.TEXTURE_2D,we,0,0,K.width,K.height,Y,ue,K.data):t.texImage2D(r.TEXTURE_2D,we,ye,K.width,K.height,0,Y,ue,K.data)}else if(w.isDataArrayTexture)Se?(Le&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Te,ye,T.width,T.height,T.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,T.width,T.height,T.depth,Y,ue,T.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,ye,T.width,T.height,T.depth,0,Y,ue,T.data);else if(w.isData3DTexture)Se?(Le&&t.texStorage3D(r.TEXTURE_3D,Te,ye,T.width,T.height,T.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,T.width,T.height,T.depth,Y,ue,T.data)):t.texImage3D(r.TEXTURE_3D,0,ye,T.width,T.height,T.depth,0,Y,ue,T.data);else if(w.isFramebufferTexture){if(Le)if(Se)t.texStorage2D(r.TEXTURE_2D,Te,ye,T.width,T.height);else{let we=T.width,Oe=T.height;for(let at=0;at<Te;at++)t.texImage2D(r.TEXTURE_2D,at,ye,we,Oe,0,Y,ue,null),we>>=1,Oe>>=1}}else if(Me.length>0&&ce){Se&&Le&&t.texStorage2D(r.TEXTURE_2D,Te,ye,Me[0].width,Me[0].height);for(let we=0,Oe=Me.length;we<Oe;we++)K=Me[we],Se?t.texSubImage2D(r.TEXTURE_2D,we,0,0,Y,ue,K):t.texImage2D(r.TEXTURE_2D,we,ye,Y,ue,K);w.generateMipmaps=!1}else Se?(Le&&t.texStorage2D(r.TEXTURE_2D,Te,ye,T.width,T.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,Y,ue,T)):t.texImage2D(r.TEXTURE_2D,0,ye,Y,ue,T);y(w,ce)&&_(re),z.__version=Q.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function se(R,w,W,re,B,Q){let z=s.convert(W.format,W.colorSpace),k=s.convert(W.type),q=g(W.internalFormat,z,k,W.colorSpace);if(!n.get(w).__hasExternalTextures){let $=Math.max(1,w.width>>Q),te=Math.max(1,w.height>>Q);B===r.TEXTURE_3D||B===r.TEXTURE_2D_ARRAY?t.texImage3D(B,Q,q,$,te,w.depth,0,z,k,null):t.texImage2D(B,Q,q,$,te,0,z,k,null)}t.bindFramebuffer(r.FRAMEBUFFER,R),ne(w)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,re,B,n.get(W).__webglTexture,0,j(w)):(B===r.TEXTURE_2D||B>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,re,B,n.get(W).__webglTexture,Q),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Z(R,w,W){if(r.bindRenderbuffer(r.RENDERBUFFER,R),w.depthBuffer&&!w.stencilBuffer){let re=o===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(W||ne(w)){let B=w.depthTexture;B&&B.isDepthTexture&&(B.type===Ln?re=r.DEPTH_COMPONENT32F:B.type===Pn&&(re=r.DEPTH_COMPONENT24));let Q=j(w);ne(w)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Q,re,w.width,w.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,Q,re,w.width,w.height)}else r.renderbufferStorage(r.RENDERBUFFER,re,w.width,w.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,R)}else if(w.depthBuffer&&w.stencilBuffer){let re=j(w);W&&ne(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,re,r.DEPTH24_STENCIL8,w.width,w.height):ne(w)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,re,r.DEPTH24_STENCIL8,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,R)}else{let re=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let B=0;B<re.length;B++){let Q=re[B],z=s.convert(Q.format,Q.colorSpace),k=s.convert(Q.type),q=g(Q.internalFormat,z,k,Q.colorSpace),$=j(w);W&&ne(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,$,q,w.width,w.height):ne(w)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,$,q,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,q,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ie(R){let w=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");(function(re,B){if(B&&B.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,re),!B.depthTexture||!B.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(B.depthTexture).__webglTexture&&B.depthTexture.image.width===B.width&&B.depthTexture.image.height===B.height||(B.depthTexture.image.width=B.width,B.depthTexture.image.height=B.height,B.depthTexture.needsUpdate=!0),U(B.depthTexture,0);let Q=n.get(B.depthTexture).__webglTexture,z=j(B);if(B.depthTexture.format===ti)ne(B)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0,z):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0);else{if(B.depthTexture.format!==Fi)throw new Error("Unknown depthTexture format");ne(B)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0,z):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0)}})(w.__webglFramebuffer,R)}else if(W){w.__webglDepthbuffer=[];for(let re=0;re<6;re++)t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[re]),w.__webglDepthbuffer[re]=r.createRenderbuffer(),Z(w.__webglDepthbuffer[re],R,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=r.createRenderbuffer(),Z(w.__webglDepthbuffer,R,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function j(R){return Math.min(i.maxSamples,R.samples)}function ne(R){let w=n.get(R);return o&&R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ve(R,w){let W=R.colorSpace,re=R.format,B=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===Da||W!==vn&&W!==en&&(qe.getTransfer(W)===Ke?o===!1?e.has("EXT_sRGB")===!0&&re===Qt?(R.format=Da,R.minFilter=jt,R.generateMipmaps=!1):w=hs.sRGBToLinear(w):re===Qt&&B===Qn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),w}this.allocateTextureUnit=function(){let R=C;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),C+=1,R},this.resetTextureUnits=function(){C=0},this.setTexture2D=U,this.setTexture2DArray=function(R,w){let W=n.get(R);R.version>0&&W.__version!==R.version?me(W,R,w):t.bindTexture(r.TEXTURE_2D_ARRAY,W.__webglTexture,r.TEXTURE0+w)},this.setTexture3D=function(R,w){let W=n.get(R);R.version>0&&W.__version!==R.version?me(W,R,w):t.bindTexture(r.TEXTURE_3D,W.__webglTexture,r.TEXTURE0+w)},this.setTextureCube=function(R,w){let W=n.get(R);R.version>0&&W.__version!==R.version?(function(re,B,Q){if(B.image.length!==6)return;let z=le(re,B),k=B.source;t.bindTexture(r.TEXTURE_CUBE_MAP,re.__webglTexture,r.TEXTURE0+Q);let q=n.get(k);if(k.version!==q.__version||z===!0){t.activeTexture(r.TEXTURE0+Q);let $=qe.getPrimaries(qe.workingColorSpace),te=B.colorSpace===en?null:qe.getPrimaries(B.colorSpace),T=B.colorSpace===en||$===te?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,B.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,B.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,T);let ce=B.isCompressedTexture||B.image[0].isCompressedTexture,Y=B.image[0]&&B.image[0].isDataTexture,K=[];for(let Ce=0;Ce<6;Ce++)K[Ce]=ce||Y?Y?B.image[Ce].image:B.image[Ce]:v(B.image[Ce],!1,!0,i.maxCubemapSize),K[Ce]=ve(B,K[Ce]);let ue=K[0],ye=u(ue)||o,Me=s.convert(B.format,B.colorSpace),Se=s.convert(B.type),Le=g(B.internalFormat,Me,Se,B.colorSpace),Te=o&&B.isVideoTexture!==!0,we=q.__version===void 0||z===!0,Oe,at=M(B,ue,ye);if(X(r.TEXTURE_CUBE_MAP,B,ye),ce){Te&&we&&t.texStorage2D(r.TEXTURE_CUBE_MAP,at,Le,ue.width,ue.height);for(let Ce=0;Ce<6;Ce++){Oe=K[Ce].mipmaps;for(let Be=0;Be<Oe.length;Be++){let ze=Oe[Be];B.format!==Qt?Me!==null?Te?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Be,0,0,ze.width,ze.height,Me,ze.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Be,Le,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Be,0,0,ze.width,ze.height,Me,Se,ze.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Be,Le,ze.width,ze.height,0,Me,Se,ze.data)}}}else{Oe=B.mipmaps,Te&&we&&(Oe.length>0&&at++,t.texStorage2D(r.TEXTURE_CUBE_MAP,at,Le,K[0].width,K[0].height));for(let Ce=0;Ce<6;Ce++)if(Y){Te?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,K[Ce].width,K[Ce].height,Me,Se,K[Ce].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Le,K[Ce].width,K[Ce].height,0,Me,Se,K[Ce].data);for(let Be=0;Be<Oe.length;Be++){let ze=Oe[Be].image[Ce].image;Te?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Be+1,0,0,ze.width,ze.height,Me,Se,ze.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Be+1,Le,ze.width,ze.height,0,Me,Se,ze.data)}}else{Te?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,Me,Se,K[Ce]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Le,Me,Se,K[Ce]);for(let Be=0;Be<Oe.length;Be++){let ze=Oe[Be];Te?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Be+1,0,0,Me,Se,ze.image[Ce]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Be+1,Le,Me,Se,ze.image[Ce])}}}y(B,ye)&&_(r.TEXTURE_CUBE_MAP),q.__version=k.version,B.onUpdate&&B.onUpdate(B)}re.__version=B.version})(W,R,w):t.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture,r.TEXTURE0+w)},this.rebindTextures=function(R,w,W){let re=n.get(R);w!==void 0&&se(re.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),W!==void 0&&ie(R)},this.setupRenderTarget=function(R){let w=R.texture,W=n.get(R),re=n.get(w);R.addEventListener("dispose",x),R.isWebGLMultipleRenderTargets!==!0&&(re.__webglTexture===void 0&&(re.__webglTexture=r.createTexture()),re.__version=w.version,a.memory.textures++);let B=R.isWebGLCubeRenderTarget===!0,Q=R.isWebGLMultipleRenderTargets===!0,z=u(R)||o;if(B){W.__webglFramebuffer=[];for(let k=0;k<6;k++)if(o&&w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[k]=[];for(let q=0;q<w.mipmaps.length;q++)W.__webglFramebuffer[k][q]=r.createFramebuffer()}else W.__webglFramebuffer[k]=r.createFramebuffer()}else{if(o&&w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let k=0;k<w.mipmaps.length;k++)W.__webglFramebuffer[k]=r.createFramebuffer()}else W.__webglFramebuffer=r.createFramebuffer();if(Q)if(i.drawBuffers){let k=R.texture;for(let q=0,$=k.length;q<$;q++){let te=n.get(k[q]);te.__webglTexture===void 0&&(te.__webglTexture=r.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&R.samples>0&&ne(R)===!1){let k=Q?w:[w];W.__webglMultisampledFramebuffer=r.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let q=0;q<k.length;q++){let $=k[q];W.__webglColorRenderbuffer[q]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,W.__webglColorRenderbuffer[q]);let te=s.convert($.format,$.colorSpace),T=s.convert($.type),ce=g($.internalFormat,te,T,$.colorSpace,R.isXRRenderTarget===!0),Y=j(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,Y,ce,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+q,r.RENDERBUFFER,W.__webglColorRenderbuffer[q])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=r.createRenderbuffer(),Z(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(B){t.bindTexture(r.TEXTURE_CUBE_MAP,re.__webglTexture),X(r.TEXTURE_CUBE_MAP,w,z);for(let k=0;k<6;k++)if(o&&w.mipmaps&&w.mipmaps.length>0)for(let q=0;q<w.mipmaps.length;q++)se(W.__webglFramebuffer[k][q],R,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+k,q);else se(W.__webglFramebuffer[k],R,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);y(w,z)&&_(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Q){let k=R.texture;for(let q=0,$=k.length;q<$;q++){let te=k[q],T=n.get(te);t.bindTexture(r.TEXTURE_2D,T.__webglTexture),X(r.TEXTURE_2D,te,z),se(W.__webglFramebuffer,R,te,r.COLOR_ATTACHMENT0+q,r.TEXTURE_2D,0),y(te,z)&&_(r.TEXTURE_2D)}t.unbindTexture()}else{let k=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(o?k=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(k,re.__webglTexture),X(k,w,z),o&&w.mipmaps&&w.mipmaps.length>0)for(let q=0;q<w.mipmaps.length;q++)se(W.__webglFramebuffer[q],R,w,r.COLOR_ATTACHMENT0,k,q);else se(W.__webglFramebuffer,R,w,r.COLOR_ATTACHMENT0,k,0);y(w,z)&&_(k),t.unbindTexture()}R.depthBuffer&&ie(R)},this.updateRenderTargetMipmap=function(R){let w=u(R)||o,W=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let re=0,B=W.length;re<B;re++){let Q=W[re];if(y(Q,w)){let z=R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,k=n.get(Q).__webglTexture;t.bindTexture(z,k),_(z),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(R){if(o&&R.samples>0&&ne(R)===!1){let w=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],W=R.width,re=R.height,B=r.COLOR_BUFFER_BIT,Q=[],z=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,k=n.get(R),q=R.isWebGLMultipleRenderTargets===!0;if(q)for(let $=0;$<w.length;$++)t.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,k.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,k.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,k.__webglFramebuffer);for(let $=0;$<w.length;$++){Q.push(r.COLOR_ATTACHMENT0+$),R.depthBuffer&&Q.push(z);let te=k.__ignoreDepthValues!==void 0&&k.__ignoreDepthValues;if(te===!1&&(R.depthBuffer&&(B|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&(B|=r.STENCIL_BUFFER_BIT)),q&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,k.__webglColorRenderbuffer[$]),te===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[z]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[z])),q){let T=n.get(w[$]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,T,0)}r.blitFramebuffer(0,0,W,re,0,0,W,re,B,r.NEAREST),c&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Q)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),q)for(let $=0;$<w.length;$++){t.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.RENDERBUFFER,k.__webglColorRenderbuffer[$]);let te=n.get(w[$]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,k.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.TEXTURE_2D,te,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,k.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=se,this.useMultisampledRTT=ne}function Zu(r,e,t){let n=t.isWebGL2;return{convert:function(i,s=""){let a,o=qe.getTransfer(s);if(i===Qn)return r.UNSIGNED_BYTE;if(i===dc)return r.UNSIGNED_SHORT_4_4_4_4;if(i===pc)return r.UNSIGNED_SHORT_5_5_5_1;if(i===1010)return r.BYTE;if(i===1011)return r.SHORT;if(i===To)return r.UNSIGNED_SHORT;if(i===uc)return r.INT;if(i===Pn)return r.UNSIGNED_INT;if(i===Ln)return r.FLOAT;if(i===ur)return n?r.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(i===1021)return r.ALPHA;if(i===Qt)return r.RGBA;if(i===1024)return r.LUMINANCE;if(i===1025)return r.LUMINANCE_ALPHA;if(i===ti)return r.DEPTH_COMPONENT;if(i===Fi)return r.DEPTH_STENCIL;if(i===Da)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(i===1028)return r.RED;if(i===mc)return r.RED_INTEGER;if(i===1030)return r.RG;if(i===fc)return r.RG_INTEGER;if(i===gc)return r.RGBA_INTEGER;if(i===qs||i===Ys||i===Zs||i===Ks)if(o===Ke){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(i===qs)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ys)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ks)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(i===qs)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ys)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zs)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ks)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(i===Go||i===ko||i===Vo||i===Wo){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(i===Go)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ko)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(i===vc)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(i===Xo||i===jo){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(i===Xo)return o===Ke?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===jo)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(i===qo||i===Yo||i===Zo||i===Ko||i===Jo||i===$o||i===Qo||i===el||i===tl||i===nl||i===il||i===rl||i===sl||i===al){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(i===qo)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yo)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zo)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ko)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jo)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$o)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qo)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===el)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tl)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nl)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===il)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rl)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sl)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===al)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(i===Js||i===ol||i===ll){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(i===Js)return o===Ke?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ol)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ll)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(i===36283||i===cl||i===hl||i===ul){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(i===Js)return a.COMPRESSED_RED_RGTC1_EXT;if(i===cl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ul)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return i===ei?n?r.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[i]!==void 0?r[i]:null}}}var Ya=class extends ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Je=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ku={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let u=t.getJointPose(v,n),y=this._getHandJoint(c,v);u!==null&&(y.matrix.fromArray(u.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=u.radius),y.visible=u!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=h.position.distanceTo(p.position),m=.02,f=.005;c.inputState.pinching&&d>m+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ku)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Za=class extends Nn{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,d=null,m=null,f=null,v=t.getContextAttributes(),u=null,y=null,_=[],g=[],M=new he,b=null,E=new ft;E.layers.enable(1),E.viewport=new lt;let x=new ft;x.layers.enable(2),x.viewport=new lt;let L=[E,x],C=new Ya;C.layers.enable(1),C.layers.enable(2);let U=null,F=null;function P(j){let ne=g.indexOf(j.inputSource);if(ne===-1)return;let ve=_[ne];ve!==void 0&&(ve.update(j.inputSource,j.frame,c||a),ve.dispatchEvent({type:j.type,data:j.inputSource}))}function O(){i.removeEventListener("select",P),i.removeEventListener("selectstart",P),i.removeEventListener("selectend",P),i.removeEventListener("squeeze",P),i.removeEventListener("squeezestart",P),i.removeEventListener("squeezeend",P),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",X);for(let j=0;j<_.length;j++){let ne=g[j];ne!==null&&(g[j]=null,_[j].disconnect(ne))}U=null,F=null,e.setRenderTarget(u),m=null,d=null,p=null,i=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}function X(j){for(let ne=0;ne<j.removed.length;ne++){let ve=j.removed[ne],R=g.indexOf(ve);R>=0&&(g[R]=null,_[R].disconnect(ve))}for(let ne=0;ne<j.added.length;ne++){let ve=j.added[ne],R=g.indexOf(ve);if(R===-1){for(let W=0;W<_.length;W++){if(W>=g.length){g.push(ve),R=W;break}if(g[W]===null){g[W]=ve,R=W;break}}if(R===-1)break}let w=_[R];w&&w.connect(ve)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ne=_[j];return ne===void 0&&(ne=new or,_[j]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(j){let ne=_[j];return ne===void 0&&(ne=new or,_[j]=ne),ne.getGripSpace()},this.getHand=function(j){let ne=_[j];return ne===void 0&&(ne=new or,_[j]=ne),ne.getHandSpace()},this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return p},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(u=e.getRenderTarget(),i.addEventListener("select",P),i.addEventListener("selectstart",P),i.addEventListener("selectend",P),i.addEventListener("squeeze",P),i.addEventListener("squeezestart",P),i.addEventListener("squeezeend",P),i.addEventListener("end",O),i.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(M),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ne={antialias:i.renderState.layers!==void 0||v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(i,t,ne),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new _n(m.framebufferWidth,m.framebufferHeight,{format:Qt,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let ne=null,ve=null,R=null;v.depth&&(R=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=v.stencil?Fi:ti,ve=v.stencil?ei:Pn);let w={colorFormat:t.RGBA8,depthFormat:R,scaleFactor:s};p=new XRWebGLBinding(i,t),d=p.createProjectionLayer(w),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new _n(d.textureWidth,d.textureHeight,{format:Qt,type:Qn,depthTexture:new xs(d.textureWidth,d.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0}),e.properties.get(y).__ignoreDepthValues=d.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ie.setContext(i),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};let le=new A,me=new A;function se(j,ne){ne===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ne.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;C.near=x.near=E.near=j.near,C.far=x.far=E.far=j.far,U===C.near&&F===C.far||(i.updateRenderState({depthNear:C.near,depthFar:C.far}),U=C.near,F=C.far);let ne=j.parent,ve=C.cameras;se(C,ne);for(let R=0;R<ve.length;R++)se(ve[R],ne);ve.length===2?(function(R,w,W){le.setFromMatrixPosition(w.matrixWorld),me.setFromMatrixPosition(W.matrixWorld);let re=le.distanceTo(me),B=w.projectionMatrix.elements,Q=W.projectionMatrix.elements,z=B[14]/(B[10]-1),k=B[14]/(B[10]+1),q=(B[9]+1)/B[5],$=(B[9]-1)/B[5],te=(B[8]-1)/B[0],T=(Q[8]+1)/Q[0],ce=z*te,Y=z*T,K=re/(-te+T),ue=K*-te;w.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(ue),R.translateZ(K),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert();let ye=z+K,Me=k+K,Se=ce-ue,Le=Y+(re-ue),Te=q*k/Me*ye,we=$*k/Me*ye;R.projectionMatrix.makePerspective(Se,Le,Te,we,ye,Me),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()})(C,E,x):C.projectionMatrix.copy(E.projectionMatrix),(function(R,w,W){W===null?R.matrix.copy(w.matrixWorld):(R.matrix.copy(W.matrixWorld),R.matrix.invert(),R.matrix.multiply(w.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(w.projectionMatrix),R.projectionMatrixInverse.copy(w.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=2*dr*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)})(j,C,ne)},this.getCamera=function(){return C},this.getFoveation=function(){if(d!==null||m!==null)return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=j)};let Z=null,ie=new bc;ie.setAnimationLoop((function(j,ne){if(h=ne.getViewerPose(c||a),f=ne,h!==null){let ve=h.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let R=!1;ve.length!==C.cameras.length&&(C.cameras.length=0,R=!0);for(let w=0;w<ve.length;w++){let W=ve[w],re=null;if(m!==null)re=m.getViewport(W);else{let Q=p.getViewSubImage(d,W);re=Q.viewport,w===0&&(e.setRenderTargetTextures(y,Q.colorTexture,d.ignoreDepthValues?void 0:Q.depthStencilTexture),e.setRenderTarget(y))}let B=L[w];B===void 0&&(B=new ft,B.layers.enable(w),B.viewport=new lt,L[w]=B),B.matrix.fromArray(W.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(W.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(re.x,re.y,re.width,re.height),w===0&&(C.matrix.copy(B.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),R===!0&&C.cameras.push(B)}}for(let ve=0;ve<_.length;ve++){let R=g[ve],w=_[ve];R!==null&&w!==void 0&&w.update(R,ne,c||a)}Z&&Z(j,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),f=null})),this.setAnimationLoop=function(j){Z=j},this.dispose=function(){}}};function Ju(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===Ct&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===Ct&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s).envMap;if(a&&(i.envMap.value=a,i.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap){i.lightMap.value=s.lightMap;let o=r._useLegacyLights===!0?Math.PI:1;i.lightMapIntensity.value=s.lightMapIntensity*o,t(s.lightMap,i.lightMapTransform)}s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,Mc(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),e.get(h).envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(c,h,p){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ct&&c.clearcoatNormalScale.value.negate())),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=p.texture,c.transmissionSamplerSize.value.set(p.width,p.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,s,l)):s.isMeshMatcapMaterial?(n(i,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(c,h){let p=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(p.matrixWorld),c.nearDistance.value=p.shadow.camera.near,c.farDistance.value=p.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(c,h,p,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*p,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function $u(r,e,t,n){let i={},s={},a=[],o=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(p,d,m,f){let v=p.value,u=d+"_"+m;if(f[u]===void 0)return f[u]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let y=f[u];if(typeof v=="number"||typeof v=="boolean"){if(y!==v)return f[u]=v,!0}else if(y.equals(v)===!1)return y.copy(v),!0}return!1}function c(p){let d={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(d.boundary=4,d.storage=4):p.isVector2?(d.boundary=8,d.storage=8):p.isVector3||p.isColor?(d.boundary=16,d.storage=12):p.isVector4?(d.boundary=16,d.storage=16):p.isMatrix3?(d.boundary=48,d.storage=48):p.isMatrix4?(d.boundary=64,d.storage=64):p.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",p),d}function h(p){let d=p.target;d.removeEventListener("dispose",h);let m=a.indexOf(d.__bindingPointIndex);a.splice(m,1),r.deleteBuffer(i[d.id]),delete i[d.id],delete s[d.id]}return{bind:function(p,d){let m=d.program;n.uniformBlockBinding(p,m)},update:function(p,d){let m=i[p.id];m===void 0&&((function(u){let y=u.uniforms,_=0,g=16;for(let b=0,E=y.length;b<E;b++){let x=Array.isArray(y[b])?y[b]:[y[b]];for(let L=0,C=x.length;L<C;L++){let U=x[L],F=Array.isArray(U.value)?U.value:[U.value];for(let P=0,O=F.length;P<O;P++){let X=c(F[P]),le=_%g;le!==0&&g-le<X.boundary&&(_+=g-le),U.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=X.storage}}}let M=_%g;M>0&&(_+=g-M),u.__size=_,u.__cache={}})(p),m=(function(u){let y=(function(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();u.__bindingPointIndex=y;let _=r.createBuffer(),g=u.__size,M=u.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,g,M),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,_),_})(p),i[p.id]=m,p.addEventListener("dispose",h));let f=d.program;n.updateUBOMapping(p,f);let v=e.render.frame;s[p.id]!==v&&((function(u){let y=i[u.id],_=u.uniforms,g=u.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let M=0,b=_.length;M<b;M++){let E=Array.isArray(_[M])?_[M]:[_[M]];for(let x=0,L=E.length;x<L;x++){let C=E[x];if(l(C,M,x,g)===!0){let U=C.__offset,F=Array.isArray(C.value)?C.value:[C.value],P=0;for(let O=0;O<F.length;O++){let X=F[O],le=c(X);typeof X=="number"||typeof X=="boolean"?(C.__data[0]=X,r.bufferSubData(r.UNIFORM_BUFFER,U+P,C.__data)):X.isMatrix3?(C.__data[0]=X.elements[0],C.__data[1]=X.elements[1],C.__data[2]=X.elements[2],C.__data[3]=0,C.__data[4]=X.elements[3],C.__data[5]=X.elements[4],C.__data[6]=X.elements[5],C.__data[7]=0,C.__data[8]=X.elements[6],C.__data[9]=X.elements[7],C.__data[10]=X.elements[8],C.__data[11]=0):(X.toArray(C.__data,P),P+=le.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,U,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(p),s[p.id]=v)},dispose:function(){for(let p in i)r.deleteBuffer(i[p]);a=[],i={},s={}}}}var On=class{constructor(e={}){let{canvas:t=oh(),context:n=null,depth:i=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1}=e,d;this.isWebGLRenderer=!0,d=n!==null?n.getContextAttributes().alpha:a;let m=new Uint32Array(4),f=new Int32Array(4),v=null,u=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ct,this._useLegacyLights=!1,this.toneMapping=In,this.toneMappingExposure=1;let g=this,M=!1,b=0,E=0,x=null,L=-1,C=null,U=new lt,F=new lt,P=null,O=new Ue(0),X=0,le=t.width,me=t.height,se=1,Z=null,ie=null,j=new lt(0,0,le,me),ne=new lt(0,0,le,me),ve=!1,R=new ki,w=!1,W=!1,re=null,B=new He,Q=new he,z=new A,k={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function q(){return x===null?se:1}let $,te,T,ce,Y,K,ue,ye,Me,Se,Le,Te,we,Oe,at,Ce,Be,ze,Hn,En,di,wt,vt,ln,ee=n;function zn(S,H){for(let N=0;N<S.length;N++){let G=S[N],V=t.getContext(G,H);if(V!==null)return V}return null}try{let S={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Yi,!1),t.addEventListener("webglcontextrestored",At,!1),t.addEventListener("webglcontextcreationerror",Zi,!1),ee===null){let H=["webgl2","webgl","experimental-webgl"];if(g.isWebGL1Renderer===!0&&H.shift(),ee=zn(H,S),ee===null)throw zn(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ee instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ee.getShaderPrecisionFormat===void 0&&(ee.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}function Gn(){$=new Dh(ee),te=new Ch(ee,$,e),$.init(te),wt=new Zu(ee,$,te),T=new qu(ee,$,te),ce=new Oh(ee),Y=new Fu,K=new Yu(ee,$,T,Y,te,wt,ce),ue=new Lh(g),ye=new Ih(g),Me=new Th(ee,te),vt=new Ah(ee,$,Me,te),Se=new Uh(ee,Me,ce,vt),Le=new zh(ee,Se,Me,ce),Hn=new Hh(ee,te,K),Ce=new Ph(Y),Te=new Bu(g,ue,ye,$,te,vt,Ce),we=new Ju(g,Y),Oe=new zu,at=new Xu($,te),ze=new wh(g,ue,ye,T,Le,d,l),Be=new ju(g,Le,te),ln=new $u(ee,ce,te,T),En=new Rh(ee,$,ce,te),di=new Nh(ee,$,ce,te),ce.programs=Te.programs,g.capabilities=te,g.extensions=$,g.properties=Y,g.renderLists=Oe,g.shadowMap=Be,g.state=T,g.info=ce}Gn();let pt=new Za(g,ee);function Yi(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let S=ce.autoReset,H=Be.enabled,N=Be.autoUpdate,G=Be.needsUpdate,V=Be.type;Gn(),ce.autoReset=S,Be.enabled=H,Be.autoUpdate=N,Be.needsUpdate=G,Be.type=V}function Zi(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Sr(S){let H=S.target;H.removeEventListener("dispose",Sr),(function(N){(function(G){let V=Y.get(G).programs;V!==void 0&&(V.forEach((function(ae){Te.releaseProgram(ae)})),G.isShaderMaterial&&Te.releaseShaderCache(G))})(N),Y.remove(N)})(H)}function pi(S,H,N){S.transparent===!0&&S.side===2&&S.forceSinglePass===!1?(S.side=Ct,S.needsUpdate=!0,J(S,H,N),S.side=Un,S.needsUpdate=!0,J(S,H,N),S.side=2):J(S,H,N)}this.xr=pt,this.getContext=function(){return ee},this.getContextAttributes=function(){return ee.getContextAttributes()},this.forceContextLoss=function(){let S=$.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=$.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(S){S!==void 0&&(se=S,this.setSize(le,me,!1))},this.getSize=function(S){return S.set(le,me)},this.setSize=function(S,H,N=!0){pt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(le=S,me=H,t.width=Math.floor(S*se),t.height=Math.floor(H*se),N===!0&&(t.style.width=S+"px",t.style.height=H+"px"),this.setViewport(0,0,S,H))},this.getDrawingBufferSize=function(S){return S.set(le*se,me*se).floor()},this.setDrawingBufferSize=function(S,H,N){le=S,me=H,se=N,t.width=Math.floor(S*N),t.height=Math.floor(H*N),this.setViewport(0,0,S,H)},this.getCurrentViewport=function(S){return S.copy(U)},this.getViewport=function(S){return S.copy(j)},this.setViewport=function(S,H,N,G){S.isVector4?j.set(S.x,S.y,S.z,S.w):j.set(S,H,N,G),T.viewport(U.copy(j).multiplyScalar(se).floor())},this.getScissor=function(S){return S.copy(ne)},this.setScissor=function(S,H,N,G){S.isVector4?ne.set(S.x,S.y,S.z,S.w):ne.set(S,H,N,G),T.scissor(F.copy(ne).multiplyScalar(se).floor())},this.getScissorTest=function(){return ve},this.setScissorTest=function(S){T.setScissorTest(ve=S)},this.setOpaqueSort=function(S){Z=S},this.setTransparentSort=function(S){ie=S},this.getClearColor=function(S){return S.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor.apply(ze,arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha.apply(ze,arguments)},this.clear=function(S=!0,H=!0,N=!0){let G=0;if(S){let V=!1;if(x!==null){let ae=x.texture.format;V=ae===gc||ae===fc||ae===mc}if(V){let ae=x.texture.type,ge=ae===Qn||ae===Pn||ae===To||ae===ei||ae===dc||ae===pc,pe=ze.getClearColor(),be=ze.getClearAlpha(),xe=pe.r,fe=pe.g,Ee=pe.b;ge?(m[0]=xe,m[1]=fe,m[2]=Ee,m[3]=be,ee.clearBufferuiv(ee.COLOR,0,m)):(f[0]=xe,f[1]=fe,f[2]=Ee,f[3]=be,ee.clearBufferiv(ee.COLOR,0,f))}else G|=ee.COLOR_BUFFER_BIT}H&&(G|=ee.DEPTH_BUFFER_BIT),N&&(G|=ee.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Yi,!1),t.removeEventListener("webglcontextrestored",At,!1),t.removeEventListener("webglcontextcreationerror",Zi,!1),Oe.dispose(),at.dispose(),Y.dispose(),ue.dispose(),ye.dispose(),Le.dispose(),vt.dispose(),ln.dispose(),Te.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Ki),pt.removeEventListener("sessionend",Ji),re&&(re.dispose(),re=null),Kt.stop()},this.renderBufferDirect=function(S,H,N,G,V,ae){H===null&&(H=k);let ge=V.isMesh&&V.matrixWorld.determinant()<0,pe=(function(Xe,Ut,Rt,ke,Ve){Ut.isScene!==!0&&(Ut=k),K.resetTextureUnits();let $i=Ut.fog,ks=ke.isMeshStandardMaterial?Ut.environment:null,kc=x===null?g.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:vn,Tr=(ke.isMeshStandardMaterial?ye:ue).get(ke.envMap||ks),Vc=ke.vertexColors===!0&&!!Rt.attributes.color&&Rt.attributes.color.itemSize===4,Wc=!!Rt.attributes.tangent&&(!!ke.normalMap||ke.anisotropy>0),Xc=!!Rt.morphAttributes.position,jc=!!Rt.morphAttributes.normal,qc=!!Rt.morphAttributes.color,Oo=In;ke.toneMapped&&(x!==null&&x.isXRRenderTarget!==!0||(Oo=g.toneMapping));let Bo=Rt.morphAttributes.position||Rt.morphAttributes.normal||Rt.morphAttributes.color,Yc=Bo!==void 0?Bo.length:0,We=Y.get(ke),Zc=u.state.lights;if(w===!0&&(W===!0||Xe!==C)){let Nt=Xe===C&&ke.id===L;Ce.setState(ke,Xe,Nt)}let Gt=!1;ke.version===We.__version?We.needsLights&&We.lightsStateVersion!==Zc.state.version||We.outputColorSpace!==kc||Ve.isBatchedMesh&&We.batching===!1?Gt=!0:Ve.isBatchedMesh||We.batching!==!0?Ve.isInstancedMesh&&We.instancing===!1?Gt=!0:Ve.isInstancedMesh||We.instancing!==!0?Ve.isSkinnedMesh&&We.skinning===!1?Gt=!0:Ve.isSkinnedMesh||We.skinning!==!0?Ve.isInstancedMesh&&We.instancingColor===!0&&Ve.instanceColor===null||Ve.isInstancedMesh&&We.instancingColor===!1&&Ve.instanceColor!==null||We.envMap!==Tr||ke.fog===!0&&We.fog!==$i?Gt=!0:We.numClippingPlanes===void 0||We.numClippingPlanes===Ce.numPlanes&&We.numIntersection===Ce.numIntersection?(We.vertexAlphas!==Vc||We.vertexTangents!==Wc||We.morphTargets!==Xc||We.morphNormals!==jc||We.morphColors!==qc||We.toneMapping!==Oo||te.isWebGL2===!0&&We.morphTargetsCount!==Yc)&&(Gt=!0):Gt=!0:Gt=!0:Gt=!0:Gt=!0:(Gt=!0,We.__version=ke.version);let kn=We.currentProgram;Gt===!0&&(kn=J(ke,Ut,Ve));let Fo=!1,Qi=!1,Vs=!1,_t=kn.getUniforms(),Vn=We.uniforms;if(T.useProgram(kn.program)&&(Fo=!0,Qi=!0,Vs=!0),ke.id!==L&&(L=ke.id,Qi=!0),Fo||C!==Xe){_t.setValue(ee,"projectionMatrix",Xe.projectionMatrix),_t.setValue(ee,"viewMatrix",Xe.matrixWorldInverse);let Nt=_t.map.cameraPosition;Nt!==void 0&&Nt.setValue(ee,z.setFromMatrixPosition(Xe.matrixWorld)),te.logarithmicDepthBuffer&&_t.setValue(ee,"logDepthBufFC",2/(Math.log(Xe.far+1)/Math.LN2)),(ke.isMeshPhongMaterial||ke.isMeshToonMaterial||ke.isMeshLambertMaterial||ke.isMeshBasicMaterial||ke.isMeshStandardMaterial||ke.isShaderMaterial)&&_t.setValue(ee,"isOrthographic",Xe.isOrthographicCamera===!0),C!==Xe&&(C=Xe,Qi=!0,Vs=!0)}if(Ve.isSkinnedMesh){_t.setOptional(ee,Ve,"bindMatrix"),_t.setOptional(ee,Ve,"bindMatrixInverse");let Nt=Ve.skeleton;Nt&&(te.floatVertexTextures?(Nt.boneTexture===null&&Nt.computeBoneTexture(),_t.setValue(ee,"boneTexture",Nt.boneTexture,K)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Ve.isBatchedMesh&&(_t.setOptional(ee,Ve,"batchingTexture"),_t.setValue(ee,"batchingTexture",Ve._matricesTexture,K));let Ws=Rt.morphAttributes;(Ws.position!==void 0||Ws.normal!==void 0||Ws.color!==void 0&&te.isWebGL2===!0)&&Hn.update(Ve,Rt,kn),(Qi||We.receiveShadow!==Ve.receiveShadow)&&(We.receiveShadow=Ve.receiveShadow,_t.setValue(ee,"receiveShadow",Ve.receiveShadow)),ke.isMeshGouraudMaterial&&ke.envMap!==null&&(Vn.envMap.value=Tr,Vn.flipEnvMap.value=Tr.isCubeTexture&&Tr.isRenderTargetTexture===!1?-1:1),Qi&&(_t.setValue(ee,"toneMappingExposure",g.toneMappingExposure),We.needsLights&&(kt=Vs,(Jt=Vn).ambientLightColor.needsUpdate=kt,Jt.lightProbe.needsUpdate=kt,Jt.directionalLights.needsUpdate=kt,Jt.directionalLightShadows.needsUpdate=kt,Jt.pointLights.needsUpdate=kt,Jt.pointLightShadows.needsUpdate=kt,Jt.spotLights.needsUpdate=kt,Jt.spotLightShadows.needsUpdate=kt,Jt.rectAreaLights.needsUpdate=kt,Jt.hemisphereLights.needsUpdate=kt),$i&&ke.fog===!0&&we.refreshFogUniforms(Vn,$i),we.refreshMaterialUniforms(Vn,ke,se,me,re),Ni.upload(ee,de(We),Vn,K));var Jt,kt;if(ke.isShaderMaterial&&ke.uniformsNeedUpdate===!0&&(Ni.upload(ee,de(We),Vn,K),ke.uniformsNeedUpdate=!1),ke.isSpriteMaterial&&_t.setValue(ee,"center",Ve.center),_t.setValue(ee,"modelViewMatrix",Ve.modelViewMatrix),_t.setValue(ee,"normalMatrix",Ve.normalMatrix),_t.setValue(ee,"modelMatrix",Ve.matrixWorld),ke.isShaderMaterial||ke.isRawShaderMaterial){let Nt=ke.uniformsGroups;for(let Xs=0,Kc=Nt.length;Xs<Kc;Xs++)if(te.isWebGL2){let Ho=Nt[Xs];ln.update(Ho,kn),ln.bind(Ho,kn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return kn})(S,H,N,G,V);T.setMaterial(G,ge);let be=N.index,xe=1;if(G.wireframe===!0){if(be=Se.getWireframeAttribute(N),be===void 0)return;xe=2}let fe=N.drawRange,Ee=N.attributes.position,Ie=fe.start*xe,Re=(fe.start+fe.count)*xe;ae!==null&&(Ie=Math.max(Ie,ae.start*xe),Re=Math.min(Re,(ae.start+ae.count)*xe)),be!==null?(Ie=Math.max(Ie,0),Re=Math.min(Re,be.count)):Ee!=null&&(Ie=Math.max(Ie,0),Re=Math.min(Re,Ee.count));let Pe=Re-Ie;if(Pe<0||Pe===1/0)return;let et;vt.setup(V,G,pe,N,be);let je=En;if(be!==null&&(et=Me.get(be),je=di,je.setIndex(et)),V.isMesh)G.wireframe===!0?(T.setLineWidth(G.wireframeLinewidth*q()),je.setMode(ee.LINES)):je.setMode(ee.TRIANGLES);else if(V.isLine){let Xe=G.linewidth;Xe===void 0&&(Xe=1),T.setLineWidth(Xe*q()),V.isLineSegments?je.setMode(ee.LINES):V.isLineLoop?je.setMode(ee.LINE_LOOP):je.setMode(ee.LINE_STRIP)}else V.isPoints?je.setMode(ee.POINTS):V.isSprite&&je.setMode(ee.TRIANGLES);if(V.isBatchedMesh)je.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)je.renderInstances(Ie,Pe,V.count);else if(N.isInstancedBufferGeometry){let Xe=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,Ut=Math.min(N.instanceCount,Xe);je.renderInstances(Ie,Pe,Ut)}else je.render(Ie,Pe)},this.compile=function(S,H,N=null){N===null&&(N=S),u=at.get(N),u.init(),_.push(u),N.traverseVisible((function(V){V.isLight&&V.layers.test(H.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))})),S!==N&&S.traverseVisible((function(V){V.isLight&&V.layers.test(H.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))})),u.setupLights(g._useLegacyLights);let G=new Set;return S.traverse((function(V){let ae=V.material;if(ae)if(Array.isArray(ae))for(let ge=0;ge<ae.length;ge++){let pe=ae[ge];pi(pe,N,V),G.add(pe)}else pi(ae,N,V),G.add(ae)})),_.pop(),u=null,G},this.compileAsync=function(S,H,N=null){let G=this.compile(S,H,N);return new Promise((V=>{function ae(){G.forEach((function(ge){Y.get(ge).currentProgram.isReady()&&G.delete(ge)})),G.size!==0?setTimeout(ae,10):V(S)}$.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)}))};let Sn=null;function Ki(){Kt.stop()}function Ji(){Kt.start()}let Kt=new bc;function Gs(S,H,N,G){if(S.visible===!1)return;if(S.layers.test(H.layers)){if(S.isGroup)N=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(H);else if(S.isLight)u.pushLight(S),S.castShadow&&u.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||R.intersectsSprite(S)){G&&z.setFromMatrixPosition(S.matrixWorld).applyMatrix4(B);let ae=Le.update(S),ge=S.material;ge.visible&&v.push(S,ae,ge,N,z.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||R.intersectsObject(S))){let ae=Le.update(S),ge=S.material;if(G&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),z.copy(S.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),z.copy(ae.boundingSphere.center)),z.applyMatrix4(S.matrixWorld).applyMatrix4(B)),Array.isArray(ge)){let pe=ae.groups;for(let be=0,xe=pe.length;be<xe;be++){let fe=pe[be],Ee=ge[fe.materialIndex];Ee&&Ee.visible&&v.push(S,ae,Ee,N,z.z,fe)}}else ge.visible&&v.push(S,ae,ge,N,z.z,null)}}let V=S.children;for(let ae=0,ge=V.length;ae<ge;ae++)Gs(V[ae],H,N,G)}function mi(S,H,N,G){let V=S.opaque,ae=S.transmissive,ge=S.transparent;u.setupLightsView(N),w===!0&&Ce.setGlobalState(g.clippingPlanes,N),ae.length>0&&(function(pe,be,xe,fe){if((xe.isScene===!0?xe.overrideMaterial:null)!==null)return;let Ie=te.isWebGL2;re===null&&(re=new _n(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")?ur:Qn,minFilter:ts,samples:Ie?4:0})),g.getDrawingBufferSize(Q),Ie?re.setSize(Q.x,Q.y):re.setSize(ls(Q.x),ls(Q.y));let Re=g.getRenderTarget();g.setRenderTarget(re),g.getClearColor(O),X=g.getClearAlpha(),X<1&&g.setClearColor(16777215,.5),g.clear();let Pe=g.toneMapping;g.toneMapping=In,D(pe,xe,fe),K.updateMultisampleRenderTarget(re),K.updateRenderTargetMipmap(re);let et=!1;for(let je=0,Xe=be.length;je<Xe;je++){let Ut=be[je],Rt=Ut.object,ke=Ut.geometry,Ve=Ut.material,$i=Ut.group;if(Ve.side===2&&Rt.layers.test(fe.layers)){let ks=Ve.side;Ve.side=Ct,Ve.needsUpdate=!0,I(Rt,xe,fe,ke,Ve,$i),Ve.side=ks,Ve.needsUpdate=!0,et=!0}}et===!0&&(K.updateMultisampleRenderTarget(re),K.updateRenderTargetMipmap(re)),g.setRenderTarget(Re),g.setClearColor(O,X),g.toneMapping=Pe})(V,ae,H,N),G&&T.viewport(U.copy(G)),V.length>0&&D(V,H,N),ae.length>0&&D(ae,H,N),ge.length>0&&D(ge,H,N),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function D(S,H,N){let G=H.isScene===!0?H.overrideMaterial:null;for(let V=0,ae=S.length;V<ae;V++){let ge=S[V],pe=ge.object,be=ge.geometry,xe=G===null?ge.material:G,fe=ge.group;pe.layers.test(N.layers)&&I(pe,H,N,be,xe,fe)}}function I(S,H,N,G,V,ae){S.onBeforeRender(g,H,N,G,V,ae),S.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(g,H,N,G,S,ae),V.transparent===!0&&V.side===2&&V.forceSinglePass===!1?(V.side=Ct,V.needsUpdate=!0,g.renderBufferDirect(N,H,G,V,S,ae),V.side=Un,V.needsUpdate=!0,g.renderBufferDirect(N,H,G,V,S,ae),V.side=2):g.renderBufferDirect(N,H,G,V,S,ae),S.onAfterRender(g,H,N,G,V,ae)}function J(S,H,N){H.isScene!==!0&&(H=k);let G=Y.get(S),V=u.state.lights,ae=u.state.shadowsArray,ge=V.state.version,pe=Te.getParameters(S,V.state,ae,H,N),be=Te.getProgramCacheKey(pe),xe=G.programs;G.environment=S.isMeshStandardMaterial?H.environment:null,G.fog=H.fog,G.envMap=(S.isMeshStandardMaterial?ye:ue).get(S.envMap||G.environment),xe===void 0&&(S.addEventListener("dispose",Sr),xe=new Map,G.programs=xe);let fe=xe.get(be);if(fe!==void 0){if(G.currentProgram===fe&&G.lightsStateVersion===ge)return Ae(S,pe),fe}else pe.uniforms=Te.getUniforms(S),S.onBuild(N,pe,g),S.onBeforeCompile(pe,g),fe=Te.acquireProgram(pe,be),xe.set(be,fe),G.uniforms=pe.uniforms;let Ee=G.uniforms;return(S.isShaderMaterial||S.isRawShaderMaterial)&&S.clipping!==!0||(Ee.clippingPlanes=Ce.uniform),Ae(S,pe),G.needsLights=(function(Ie){return Ie.isMeshLambertMaterial||Ie.isMeshToonMaterial||Ie.isMeshPhongMaterial||Ie.isMeshStandardMaterial||Ie.isShadowMaterial||Ie.isShaderMaterial&&Ie.lights===!0})(S),G.lightsStateVersion=ge,G.needsLights&&(Ee.ambientLightColor.value=V.state.ambient,Ee.lightProbe.value=V.state.probe,Ee.directionalLights.value=V.state.directional,Ee.directionalLightShadows.value=V.state.directionalShadow,Ee.spotLights.value=V.state.spot,Ee.spotLightShadows.value=V.state.spotShadow,Ee.rectAreaLights.value=V.state.rectArea,Ee.ltc_1.value=V.state.rectAreaLTC1,Ee.ltc_2.value=V.state.rectAreaLTC2,Ee.pointLights.value=V.state.point,Ee.pointLightShadows.value=V.state.pointShadow,Ee.hemisphereLights.value=V.state.hemi,Ee.directionalShadowMap.value=V.state.directionalShadowMap,Ee.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ee.spotShadowMap.value=V.state.spotShadowMap,Ee.spotLightMatrix.value=V.state.spotLightMatrix,Ee.spotLightMap.value=V.state.spotLightMap,Ee.pointShadowMap.value=V.state.pointShadowMap,Ee.pointShadowMatrix.value=V.state.pointShadowMatrix),G.currentProgram=fe,G.uniformsList=null,fe}function de(S){if(S.uniformsList===null){let H=S.currentProgram.getUniforms();S.uniformsList=Ni.seqWithValue(H.seq,S.uniforms)}return S.uniformsList}function Ae(S,H){let N=Y.get(S);N.outputColorSpace=H.outputColorSpace,N.batching=H.batching,N.instancing=H.instancing,N.instancingColor=H.instancingColor,N.skinning=H.skinning,N.morphTargets=H.morphTargets,N.morphNormals=H.morphNormals,N.morphColors=H.morphColors,N.morphTargetsCount=H.morphTargetsCount,N.numClippingPlanes=H.numClippingPlanes,N.numIntersection=H.numClipIntersection,N.vertexAlphas=H.vertexAlphas,N.vertexTangents=H.vertexTangents,N.toneMapping=H.toneMapping}Kt.setAnimationLoop((function(S){Sn&&Sn(S)})),typeof self<"u"&&Kt.setContext(self),this.setAnimationLoop=function(S){Sn=S,pt.setAnimationLoop(S),S===null?Kt.stop():Kt.start()},pt.addEventListener("sessionstart",Ki),pt.addEventListener("sessionend",Ji),this.render=function(S,H){if(H!==void 0&&H.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(M===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(H),H=pt.getCamera()),S.isScene===!0&&S.onBeforeRender(g,S,H,x),u=at.get(S,_.length),u.init(),_.push(u),B.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),R.setFromProjectionMatrix(B),W=this.localClippingEnabled,w=Ce.init(this.clippingPlanes,W),v=Oe.get(S,y.length),v.init(),y.push(v),Gs(S,H,0,g.sortObjects),v.finish(),g.sortObjects===!0&&v.sort(Z,ie),this.info.render.frame++,w===!0&&Ce.beginShadows();let N=u.state.shadowsArray;if(Be.render(N,S,H),w===!0&&Ce.endShadows(),this.info.autoReset===!0&&this.info.reset(),ze.render(v,S),u.setupLights(g._useLegacyLights),H.isArrayCamera){let G=H.cameras;for(let V=0,ae=G.length;V<ae;V++){let ge=G[V];mi(v,S,ge,ge.viewport)}}else mi(v,S,H);x!==null&&(K.updateMultisampleRenderTarget(x),K.updateRenderTargetMipmap(x)),S.isScene===!0&&S.onAfterRender(g,S,H),vt.resetDefaultState(),L=-1,C=null,_.pop(),u=_.length>0?_[_.length-1]:null,y.pop(),v=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(S,H,N){Y.get(S.texture).__webglTexture=H,Y.get(S.depthTexture).__webglTexture=N;let G=Y.get(S);G.__hasExternalTextures=!0,G.__hasExternalTextures&&(G.__autoAllocateDepthBuffer=N===void 0,G.__autoAllocateDepthBuffer||$.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,H){let N=Y.get(S);N.__webglFramebuffer=H,N.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(S,H=0,N=0){x=S,b=H,E=N;let G=!0,V=null,ae=!1,ge=!1;if(S){let pe=Y.get(S);pe.__useDefaultFramebuffer!==void 0?(T.bindFramebuffer(ee.FRAMEBUFFER,null),G=!1):pe.__webglFramebuffer===void 0?K.setupRenderTarget(S):pe.__hasExternalTextures&&K.rebindTextures(S,Y.get(S.texture).__webglTexture,Y.get(S.depthTexture).__webglTexture);let be=S.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(ge=!0);let xe=Y.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(V=Array.isArray(xe[H])?xe[H][N]:xe[H],ae=!0):V=te.isWebGL2&&S.samples>0&&K.useMultisampledRTT(S)===!1?Y.get(S).__webglMultisampledFramebuffer:Array.isArray(xe)?xe[N]:xe,U.copy(S.viewport),F.copy(S.scissor),P=S.scissorTest}else U.copy(j).multiplyScalar(se).floor(),F.copy(ne).multiplyScalar(se).floor(),P=ve;if(T.bindFramebuffer(ee.FRAMEBUFFER,V)&&te.drawBuffers&&G&&T.drawBuffers(S,V),T.viewport(U),T.scissor(F),T.setScissorTest(P),ae){let pe=Y.get(S.texture);ee.framebufferTexture2D(ee.FRAMEBUFFER,ee.COLOR_ATTACHMENT0,ee.TEXTURE_CUBE_MAP_POSITIVE_X+H,pe.__webglTexture,N)}else if(ge){let pe=Y.get(S.texture),be=H||0;ee.framebufferTextureLayer(ee.FRAMEBUFFER,ee.COLOR_ATTACHMENT0,pe.__webglTexture,N||0,be)}L=-1},this.readRenderTargetPixels=function(S,H,N,G,V,ae,ge){if(!S||!S.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Y.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ge!==void 0&&(pe=pe[ge]),pe){T.bindFramebuffer(ee.FRAMEBUFFER,pe);try{let be=S.texture,xe=be.format,fe=be.type;if(xe!==Qt&&wt.convert(xe)!==ee.getParameter(ee.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Ee=fe===ur&&($.has("EXT_color_buffer_half_float")||te.isWebGL2&&$.has("EXT_color_buffer_float"));if(!(fe===Qn||wt.convert(fe)===ee.getParameter(ee.IMPLEMENTATION_COLOR_READ_TYPE)||fe===Ln&&(te.isWebGL2||$.has("OES_texture_float")||$.has("WEBGL_color_buffer_float"))||Ee))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");H>=0&&H<=S.width-G&&N>=0&&N<=S.height-V&&ee.readPixels(H,N,G,V,wt.convert(xe),wt.convert(fe),ae)}finally{let be=x!==null?Y.get(x).__webglFramebuffer:null;T.bindFramebuffer(ee.FRAMEBUFFER,be)}}},this.copyFramebufferToTexture=function(S,H,N=0){let G=Math.pow(2,-N),V=Math.floor(H.image.width*G),ae=Math.floor(H.image.height*G);K.setTexture2D(H,0),ee.copyTexSubImage2D(ee.TEXTURE_2D,N,0,0,S.x,S.y,V,ae),T.unbindTexture()},this.copyTextureToTexture=function(S,H,N,G=0){let V=H.image.width,ae=H.image.height,ge=wt.convert(N.format),pe=wt.convert(N.type);K.setTexture2D(N,0),ee.pixelStorei(ee.UNPACK_FLIP_Y_WEBGL,N.flipY),ee.pixelStorei(ee.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ee.pixelStorei(ee.UNPACK_ALIGNMENT,N.unpackAlignment),H.isDataTexture?ee.texSubImage2D(ee.TEXTURE_2D,G,S.x,S.y,V,ae,ge,pe,H.image.data):H.isCompressedTexture?ee.compressedTexSubImage2D(ee.TEXTURE_2D,G,S.x,S.y,H.mipmaps[0].width,H.mipmaps[0].height,ge,H.mipmaps[0].data):ee.texSubImage2D(ee.TEXTURE_2D,G,S.x,S.y,ge,pe,H.image),G===0&&N.generateMipmaps&&ee.generateMipmap(ee.TEXTURE_2D),T.unbindTexture()},this.copyTextureToTexture3D=function(S,H,N,G,V=0){if(g.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let ae=S.max.x-S.min.x+1,ge=S.max.y-S.min.y+1,pe=S.max.z-S.min.z+1,be=wt.convert(G.format),xe=wt.convert(G.type),fe;if(G.isData3DTexture)K.setTexture3D(G,0),fe=ee.TEXTURE_3D;else{if(!G.isDataArrayTexture&&!G.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");K.setTexture2DArray(G,0),fe=ee.TEXTURE_2D_ARRAY}ee.pixelStorei(ee.UNPACK_FLIP_Y_WEBGL,G.flipY),ee.pixelStorei(ee.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ee.pixelStorei(ee.UNPACK_ALIGNMENT,G.unpackAlignment);let Ee=ee.getParameter(ee.UNPACK_ROW_LENGTH),Ie=ee.getParameter(ee.UNPACK_IMAGE_HEIGHT),Re=ee.getParameter(ee.UNPACK_SKIP_PIXELS),Pe=ee.getParameter(ee.UNPACK_SKIP_ROWS),et=ee.getParameter(ee.UNPACK_SKIP_IMAGES),je=N.isCompressedTexture?N.mipmaps[V]:N.image;ee.pixelStorei(ee.UNPACK_ROW_LENGTH,je.width),ee.pixelStorei(ee.UNPACK_IMAGE_HEIGHT,je.height),ee.pixelStorei(ee.UNPACK_SKIP_PIXELS,S.min.x),ee.pixelStorei(ee.UNPACK_SKIP_ROWS,S.min.y),ee.pixelStorei(ee.UNPACK_SKIP_IMAGES,S.min.z),N.isDataTexture||N.isData3DTexture?ee.texSubImage3D(fe,V,H.x,H.y,H.z,ae,ge,pe,be,xe,je.data):N.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ee.compressedTexSubImage3D(fe,V,H.x,H.y,H.z,ae,ge,pe,be,je.data)):ee.texSubImage3D(fe,V,H.x,H.y,H.z,ae,ge,pe,be,xe,je),ee.pixelStorei(ee.UNPACK_ROW_LENGTH,Ee),ee.pixelStorei(ee.UNPACK_IMAGE_HEIGHT,Ie),ee.pixelStorei(ee.UNPACK_SKIP_PIXELS,Re),ee.pixelStorei(ee.UNPACK_SKIP_ROWS,Pe),ee.pixelStorei(ee.UNPACK_SKIP_IMAGES,et),V===0&&G.generateMipmaps&&ee.generateMipmap(fe),T.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?K.setTextureCube(S,0):S.isData3DTexture?K.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?K.setTexture2DArray(S,0):K.setTexture2D(S,0),T.unbindTexture()},this.resetState=function(){b=0,E=0,x=null,T.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===wo?"display-p3":"srgb",t.unpackColorSpace=qe.workingColorSpace===Is?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ct?ni:_c}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ni?ct:vn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Ka=class extends On{};Ka.prototype.isWebGL1Renderer=!0;var Ms=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ii=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var Pd=new A;var Ld=new A,Id=new A,Dd=new A,Ud=new he,Nd=new he,Od=new He,Bd=new A,Fd=new A,Hd=new A,zd=new he,Gd=new he,kd=new he;var Vd=new A,Wd=new A;var Xd=new A,jd=new lt,qd=new lt,Yd=new A,Zd=new He,Kd=new A,Jd=new rn,$d=new He,Qd=new zi;var ep=new He,tp=new He;var np=new He,ip=new He;var rp=new nn,sp=new He,ap=new oe,op=new rn;var Ja=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let s=n[this.index];i.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t}reset(){this.list.length=0,this.index=0}};var lp=new He,cp=new He,hp=new He,up=new He,dp=new ki,pp=new nn,mp=new rn,fp=new A,gp=new Ja,vp=new oe;var _p=new A,yp=new A,xp=new He,Mp=new zi,bp=new rn;var Ep=new A,Sp=new A;var Tp=new He,wp=new zi,Ap=new rn,Rp=new A;var Ft=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new he:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new A,i=[],s=[],a=[],o=new A,l=new He;for(let m=0;m<=e;m++){let f=m/e;i[m]=this.getTangentAt(f,new A)}s[0]=new A,a[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),p=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(i[m-1],i[m]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(ht(i[m-1].dot(i[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(o,f))}a[m].crossVectors(i[m],s[m])}if(t===!0){let m=Math.acos(ht(s[0].dot(s[e]),-1,1));m/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(m=-m);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(i[f],m*f)),a[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},mr=class extends Ft{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let n=t||new he,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*h-m*p+this.aX,c=d*p+m*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$a=class extends mr{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ro(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,p){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+p)+(l-o)/p;d*=h,m*=h,i(a,o,d,m)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var Yr=new A,Ma=new Ro,ba=new Ro,Ea=new Ro,Ht=class extends Ft{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new A){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=i[(c-1)%s]:(Yr.subVectors(i[0],i[1]).add(i[0]),o=Yr);let p=i[c%s],d=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(Yr.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=Yr),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(p),m),v=Math.pow(p.distanceToSquared(d),m),u=Math.pow(d.distanceToSquared(l),m);v<1e-4&&(v=1),f<1e-4&&(f=v),u<1e-4&&(u=v),Ma.initNonuniformCatmullRom(o.x,p.x,d.x,l.x,f,v,u),ba.initNonuniformCatmullRom(o.y,p.y,d.y,l.y,f,v,u),Ea.initNonuniformCatmullRom(o.z,p.z,d.z,l.z,f,v,u)}else this.curveType==="catmullrom"&&(Ma.initCatmullRom(o.x,p.x,d.x,l.x,this.tension),ba.initCatmullRom(o.y,p.y,d.y,l.y,this.tension),Ea.initCatmullRom(o.z,p.z,d.z,l.z,this.tension));return n.set(Ma.calc(h),ba.calc(h),Ea.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new A().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tc(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function lr(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function cr(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var bs=class extends Ft{constructor(e=new he,t=new he,n=new he,i=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new he){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(cr(e,i.x,s.x,a.x,o.x),cr(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qa=class extends Ft{constructor(e=new A,t=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new A){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(cr(e,i.x,s.x,a.x,o.x),cr(e,i.y,s.y,a.y,o.y),cr(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Es=class extends Ft{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends Ft{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ss=class extends Ft{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(lr(e,i.x,s.x,a.x),lr(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ts=class extends Ft{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(lr(e,i.x,s.x,a.x),lr(e,i.y,s.y,a.y),lr(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ws=class extends Ft{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],p=i[a>i.length-3?i.length-1:a+2];return n.set(tc(o,l.x,c.x,h.x,p.x),tc(o,l.y,c.y,h.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new he().fromArray(i))}return this}},As=Object.freeze({__proto__:null,ArcCurve:$a,CatmullRomCurve3:Ht,CubicBezierCurve:bs,CubicBezierCurve3:Qa,EllipseCurve:mr,LineCurve:Es,LineCurve3:eo,QuadraticBezierCurve:Ss,QuadraticBezierCurve3:Ts,SplineCurve:ws}),to=class extends Ft{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new As[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new As[i.type]().fromJSON(i))}return this}},fr=class extends to{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Es(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Ss(this.currentPoint.clone(),new he(e,t),new he(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new bs(this.currentPoint.clone(),new he(e,t),new he(n,i),new he(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ws(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){let c=new mr(e,t,n,i,s,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ri=class r extends Ye{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ht(i,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,p=new A,d=new he,m=new A,f=new A,v=new A,u=0,y=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:u=e[_+1].x-e[_].x,y=e[_+1].y-e[_].y,m.x=1*y,m.y=-u,m.z=0*y,v.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:u=e[_+1].x-e[_].x,y=e[_+1].y-e[_].y,m.x=1*y,m.y=-u,m.z=0*y,f.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),l.push(m.x,m.y,m.z),v.copy(f)}for(let _=0;_<=t;_++){let g=n+_*h*i,M=Math.sin(g),b=Math.cos(g);for(let E=0;E<=e.length-1;E++){p.x=e[E].x*M,p.y=e[E].y,p.z=e[E].x*b,a.push(p.x,p.y,p.z),d.x=_/t,d.y=E/(e.length-1),o.push(d.x,d.y);let x=l[3*E+0]*M,L=l[3*E+1],C=l[3*E+0]*b;c.push(x,L,C)}}for(let _=0;_<t;_++)for(let g=0;g<e.length-1;g++){let M=g+_*e.length,b=M,E=M+e.length,x=M+e.length+1,L=M+1;s.push(b,E,L),s.push(x,L,E)}this.setIndex(s),this.setAttribute("position",new De(a,3)),this.setAttribute("uv",new De(o,2)),this.setAttribute("normal",new De(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},no=class r extends ri{constructor(e=1,t=1,n=4,i=8){let s=new fr;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},zt=class r extends Ye{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new A,h=new he;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){let m=n+p/t*i;c.x=e*Math.cos(m),c.y=e*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(o,3)),this.setAttribute("uv",new De(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},nt=class r extends Ye{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],p=[],d=[],m=[],f=0,v=[],u=n/2,y=0;function _(g){let M=f,b=new he,E=new A,x=0,L=g===!0?e:t,C=g===!0?1:-1;for(let F=1;F<=i;F++)p.push(0,u*C,0),d.push(0,C,0),m.push(.5,.5),f++;let U=f;for(let F=0;F<=i;F++){let P=F/i*l+o,O=Math.cos(P),X=Math.sin(P);E.x=L*X,E.y=u*C,E.z=L*O,p.push(E.x,E.y,E.z),d.push(0,C,0),b.x=.5*O+.5,b.y=.5*X*C+.5,m.push(b.x,b.y),f++}for(let F=0;F<i;F++){let P=M+F,O=U+F;g===!0?h.push(O,O+1,P):h.push(O+1,O,P),x+=3}c.addGroup(y,x,g===!0?1:2),y+=x}(function(){let g=new A,M=new A,b=0,E=(t-e)/n;for(let x=0;x<=s;x++){let L=[],C=x/s,U=C*(t-e)+e;for(let F=0;F<=i;F++){let P=F/i,O=P*l+o,X=Math.sin(O),le=Math.cos(O);M.x=U*X,M.y=-C*n+u,M.z=U*le,p.push(M.x,M.y,M.z),g.set(X,E,le).normalize(),d.push(g.x,g.y,g.z),m.push(P,1-C),L.push(f++)}v.push(L)}for(let x=0;x<i;x++)for(let L=0;L<s;L++){let C=v[L][x],U=v[L+1][x],F=v[L+1][x+1],P=v[L][x+1];h.push(C,U,P),h.push(U,F,P),b+=6}c.addGroup(y,b,0),y+=b})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new De(p,3)),this.setAttribute("normal",new De(d,3)),this.setAttribute("uv",new De(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zt=class r extends nt{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},si=class r extends Ye{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(d,m,f,v){let u=v+1,y=[];for(let _=0;_<=u;_++){y[_]=[];let g=d.clone().lerp(f,_/u),M=m.clone().lerp(f,_/u),b=u-_;for(let E=0;E<=b;E++)y[_][E]=E===0&&_===u?g:g.clone().lerp(M,E/b)}for(let _=0;_<u;_++)for(let g=0;g<2*(u-_)-1;g++){let M=Math.floor(g/2);g%2==0?(l(y[_][M+1]),l(y[_+1][M]),l(y[_][M])):(l(y[_][M+1]),l(y[_+1][M+1]),l(y[_+1][M]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,m){let f=3*d;m.x=e[f+0],m.y=e[f+1],m.z=e[f+2]}function h(d,m,f,v){v<0&&d.x===1&&(a[m]=d.x-1),f.x===0&&f.z===0&&(a[m]=v/2/Math.PI+.5)}function p(d){return Math.atan2(d.z,-d.x)}(function(d){let m=new A,f=new A,v=new A;for(let u=0;u<t.length;u+=3)c(t[u+0],m),c(t[u+1],f),c(t[u+2],v),o(m,f,v,d)})(i),(function(d){let m=new A;for(let f=0;f<s.length;f+=3)m.x=s[f+0],m.y=s[f+1],m.z=s[f+2],m.normalize().multiplyScalar(d),s[f+0]=m.x,s[f+1]=m.y,s[f+2]=m.z})(n),(function(){let d=new A;for(let f=0;f<s.length;f+=3){d.x=s[f+0],d.y=s[f+1],d.z=s[f+2];let v=p(d)/2/Math.PI+.5,u=(m=d,Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))/Math.PI+.5);a.push(v,1-u)}var m;(function(){let f=new A,v=new A,u=new A,y=new A,_=new he,g=new he,M=new he;for(let b=0,E=0;b<s.length;b+=9,E+=6){f.set(s[b+0],s[b+1],s[b+2]),v.set(s[b+3],s[b+4],s[b+5]),u.set(s[b+6],s[b+7],s[b+8]),_.set(a[E+0],a[E+1]),g.set(a[E+2],a[E+3]),M.set(a[E+4],a[E+5]),y.copy(f).add(v).add(u).divideScalar(3);let x=p(y);h(_,E+0,f,x),h(g,E+2,v,x),h(M,E+4,u,x)}})(),(function(){for(let f=0;f<a.length;f+=6){let v=a[f+0],u=a[f+2],y=a[f+4],_=Math.max(v,u,y),g=Math.min(v,u,y);_>.9&&g<.1&&(v<.2&&(a[f+0]+=1),u<.2&&(a[f+2]+=1),y<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new De(s,3)),this.setAttribute("normal",new De(s.slice(),3)),this.setAttribute("uv",new De(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Vi=class r extends si{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Zr=new A,Kr=new A,Sa=new A,Jr=new $n,io=class extends Ye{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Di*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],p=new Array(3),d={},m=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:v,b:u,c:y}=Jr;if(v.fromBufferAttribute(o,c[0]),u.fromBufferAttribute(o,c[1]),y.fromBufferAttribute(o,c[2]),Jr.getNormal(Sa),p[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,p[1]=`${Math.round(u.x*i)},${Math.round(u.y*i)},${Math.round(u.z*i)}`,p[2]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,p[0]!==p[1]&&p[1]!==p[2]&&p[2]!==p[0])for(let _=0;_<3;_++){let g=(_+1)%3,M=p[_],b=p[g],E=Jr[h[_]],x=Jr[h[g]],L=`${M}_${b}`,C=`${b}_${M}`;C in d&&d[C]?(Sa.dot(d[C].normal)<=s&&(m.push(E.x,E.y,E.z),m.push(x.x,x.y,x.z)),d[C]=null):L in d||(d[L]={index0:c[_],index1:c[g],normal:Sa.clone()})}}for(let f in d)if(d[f]){let{index0:v,index1:u}=d[f];Zr.fromBufferAttribute(o,v),Kr.fromBufferAttribute(o,u),m.push(Zr.x,Zr.y,Zr.z),m.push(Kr.x,Kr.y,Kr.z)}this.setAttribute("position",new De(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ai=class extends fr{constructor(e){super(e),this.uuid=ci(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new fr().fromJSON(i))}return this}},Qu=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=nc(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,p,d,m;if(n&&(s=(function(f,v,u,y){let _=[],g,M,b,E,x;for(g=0,M=v.length;g<M;g++)b=v[g]*y,E=g<M-1?v[g+1]*y:f.length,x=nc(f,b,E,y,!1),x===x.next&&(x.steiner=!0),_.push(od(x));for(_.sort(rd),g=0;g<_.length;g++)u=sd(_[g],u);return u})(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let f=t;f<i;f+=t)p=r[f],d=r[f+1],p<o&&(o=p),d<l&&(l=d),p>c&&(c=p),d>h&&(h=d);m=Math.max(c-o,h-l),m=m!==0?32767/m:0}return gr(s,a,t,o,l,m,0),a};function nc(r,e,t,n,i){let s,a;if(i===(function(o,l,c,h){let p=0;for(let d=l,m=c-h;d<c;d+=h)p+=(o[m]-o[d])*(o[d+1]+o[m+1]),m=d;return p})(r,e,t,n)>0)for(s=e;s<t;s+=n)a=ic(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=ic(s,r[s],r[s+1],a);return a&&Us(a,a.next)&&(_r(a),a=a.next),a}function oi(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!Us(n,n.next)&&tt(n.prev,n,n.next)!==0)n=n.next;else{if(_r(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function gr(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(h,p,d,m){let f=h;do f.z===0&&(f.z=ro(f.x,f.y,p,d,m)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(v){let u,y,_,g,M,b,E,x,L=1;do{for(y=v,v=null,M=null,b=0;y;){for(b++,_=y,E=0,u=0;u<L&&(E++,_=_.nextZ,_);u++);for(x=L;E>0||x>0&&_;)E!==0&&(x===0||!_||y.z<=_.z)?(g=y,y=y.nextZ,E--):(g=_,_=_.nextZ,x--),M?M.nextZ=g:v=g,g.prevZ=M,M=g;y=_}M.nextZ=null,L*=2}while(b>1)})(f)})(r,n,i,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?td(r,n,i,s):ed(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),_r(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?gr(r=nd(oi(r),e,t),e,t,n,i,s,2):a===2&&id(r,e,t,n,i,s):gr(oi(r),e,t,n,i,s,1);break}}function ed(r){let e=r.prev,t=r,n=r.next;if(tt(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=i<s?i<a?i:a:s<a?s:a,p=o<l?o<c?o:c:l<c?l:c,d=i>s?i>a?i:a:s>a?s:a,m=o>l?o>c?o:c:l>c?l:c,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=p&&f.y<=m&&Ii(i,o,s,l,a,c,f.x,f.y)&&tt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function td(r,e,t,n){let i=r.prev,s=r,a=r.next;if(tt(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,p=s.y,d=a.y,m=o<l?o<c?o:c:l<c?l:c,f=h<p?h<d?h:d:p<d?p:d,v=o>l?o>c?o:c:l>c?l:c,u=h>p?h>d?h:d:p>d?p:d,y=ro(m,f,e,t,n),_=ro(v,u,e,t,n),g=r.prevZ,M=r.nextZ;for(;g&&g.z>=y&&M&&M.z<=_;){if(g.x>=m&&g.x<=v&&g.y>=f&&g.y<=u&&g!==i&&g!==a&&Ii(o,h,l,p,c,d,g.x,g.y)&&tt(g.prev,g,g.next)>=0||(g=g.prevZ,M.x>=m&&M.x<=v&&M.y>=f&&M.y<=u&&M!==i&&M!==a&&Ii(o,h,l,p,c,d,M.x,M.y)&&tt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;g&&g.z>=y;){if(g.x>=m&&g.x<=v&&g.y>=f&&g.y<=u&&g!==i&&g!==a&&Ii(o,h,l,p,c,d,g.x,g.y)&&tt(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;M&&M.z<=_;){if(M.x>=m&&M.x<=v&&M.y>=f&&M.y<=u&&M!==i&&M!==a&&Ii(o,h,l,p,c,d,M.x,M.y)&&tt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function nd(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!Us(i,s)&&Rc(i,n,n.next,s)&&vr(i,s)&&vr(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),_r(n),_r(n.next),n=r=s),n=n.next}while(n!==r);return oi(n)}function id(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ld(a,o)){let l=Cc(a,o);return a=oi(a,a.next),l=oi(l,l.next),gr(a,e,t,n,i,s,0),void gr(l,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function rd(r,e){return r.x-e.x}function sd(r,e){let t=(function(i,s){let a,o=s,l=-1/0,c=i.x,h=i.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let u=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(u<=c&&u>l&&(l=u,a=o.x<o.next.x?o:o.next,u===c))return a}o=o.next}while(o!==s);if(!a)return null;let p=a,d=a.x,m=a.y,f,v=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&Ii(h<m?c:l,h,d,m,h<m?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),vr(o,i)&&(f<v||f===v&&(o.x>a.x||o.x===a.x&&ad(a,o)))&&(a=o,v=f)),o=o.next;while(o!==p);return a})(r,e);if(!t)return e;let n=Cc(t,r);return oi(n,n.next),oi(t,t.next)}function ad(r,e){return tt(r.prev,r,e.prev)<0&&tt(e.next,r,r.next)<0}function ro(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function od(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Ii(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function ld(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&Rc(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(vr(r,e)&&vr(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(tt(r.prev,r,e.prev)||tt(r,e.prev,e))||Us(r,e)&&tt(r.prev,r,r.next)>0&&tt(e.prev,e,e.next)>0)}function tt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Us(r,e){return r.x===e.x&&r.y===e.y}function Rc(r,e,t,n){let i=Qr(tt(r,e,t)),s=Qr(tt(r,e,n)),a=Qr(tt(t,n,r)),o=Qr(tt(t,n,e));return i!==s&&a!==o||!(i!==0||!$r(r,t,e))||!(s!==0||!$r(r,n,e))||!(a!==0||!$r(t,r,n))||!(o!==0||!$r(t,e,n))}function $r(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Qr(r){return r>0?1:r<0?-1:0}function vr(r,e){return tt(r.prev,r,r.next)<0?tt(r,e,r.next)>=0&&tt(r,r.prev,e)>=0:tt(r,e,r.prev)<0||tt(r,r.next,e)<0}function Cc(r,e){let t=new so(r.i,r.x,r.y),n=new so(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function ic(r,e,t,n){let i=new so(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function _r(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function so(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Dn=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];rc(e),sc(n,e);let a=e.length;t.forEach(rc);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,sc(n,t[l]);let o=Qu(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function rc(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function sc(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Wi=class r extends Ye{constructor(e=new ai([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,m=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:m-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,u=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:cd,g,M,b,E,x,L=!1;y&&(g=y.getSpacedPoints(h),L=!0,d=!1,M=y.computeFrenetFrames(h,!1),b=new A,E=new A,x=new A),d||(u=0,m=0,f=0,v=0);let C=o.extractPoints(c),U=C.shape,F=C.holes;if(!Dn.isClockWise(U)){U=U.reverse();for(let z=0,k=F.length;z<k;z++){let q=F[z];Dn.isClockWise(q)&&(F[z]=q.reverse())}}let P=Dn.triangulateShape(U,F),O=U;for(let z=0,k=F.length;z<k;z++){let q=F[z];U=U.concat(q)}function X(z,k,q){return k||console.error("THREE.ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(k,q)}let le=U.length,me=P.length;function se(z,k,q){let $,te,T,ce=z.x-k.x,Y=z.y-k.y,K=q.x-z.x,ue=q.y-z.y,ye=ce*ce+Y*Y,Me=ce*ue-Y*K;if(Math.abs(Me)>Number.EPSILON){let Se=Math.sqrt(ye),Le=Math.sqrt(K*K+ue*ue),Te=k.x-Y/Se,we=k.y+ce/Se,Oe=((q.x-ue/Le-Te)*ue-(q.y+K/Le-we)*K)/(ce*ue-Y*K);$=Te+ce*Oe-z.x,te=we+Y*Oe-z.y;let at=$*$+te*te;if(at<=2)return new he($,te);T=Math.sqrt(at/2)}else{let Se=!1;ce>Number.EPSILON?K>Number.EPSILON&&(Se=!0):ce<-Number.EPSILON?K<-Number.EPSILON&&(Se=!0):Math.sign(Y)===Math.sign(ue)&&(Se=!0),Se?($=-Y,te=ce,T=Math.sqrt(ye)):($=ce,te=Y,T=Math.sqrt(ye/2))}return new he($/T,te/T)}let Z=[];for(let z=0,k=O.length,q=k-1,$=z+1;z<k;z++,q++,$++)q===k&&(q=0),$===k&&($=0),Z[z]=se(O[z],O[q],O[$]);let ie=[],j,ne=Z.concat();for(let z=0,k=F.length;z<k;z++){let q=F[z];j=[];for(let $=0,te=q.length,T=te-1,ce=$+1;$<te;$++,T++,ce++)T===te&&(T=0),ce===te&&(ce=0),j[$]=se(q[$],q[T],q[ce]);ie.push(j),ne=ne.concat(j)}for(let z=0;z<u;z++){let k=z/u,q=m*Math.cos(k*Math.PI/2),$=f*Math.sin(k*Math.PI/2)+v;for(let te=0,T=O.length;te<T;te++){let ce=X(O[te],Z[te],$);w(ce.x,ce.y,-q)}for(let te=0,T=F.length;te<T;te++){let ce=F[te];j=ie[te];for(let Y=0,K=ce.length;Y<K;Y++){let ue=X(ce[Y],j[Y],$);w(ue.x,ue.y,-q)}}}let ve=f+v;for(let z=0;z<le;z++){let k=d?X(U[z],ne[z],ve):U[z];L?(E.copy(M.normals[0]).multiplyScalar(k.x),b.copy(M.binormals[0]).multiplyScalar(k.y),x.copy(g[0]).add(E).add(b),w(x.x,x.y,x.z)):w(k.x,k.y,0)}for(let z=1;z<=h;z++)for(let k=0;k<le;k++){let q=d?X(U[k],ne[k],ve):U[k];L?(E.copy(M.normals[z]).multiplyScalar(q.x),b.copy(M.binormals[z]).multiplyScalar(q.y),x.copy(g[z]).add(E).add(b),w(x.x,x.y,x.z)):w(q.x,q.y,p/h*z)}for(let z=u-1;z>=0;z--){let k=z/u,q=m*Math.cos(k*Math.PI/2),$=f*Math.sin(k*Math.PI/2)+v;for(let te=0,T=O.length;te<T;te++){let ce=X(O[te],Z[te],$);w(ce.x,ce.y,p+q)}for(let te=0,T=F.length;te<T;te++){let ce=F[te];j=ie[te];for(let Y=0,K=ce.length;Y<K;Y++){let ue=X(ce[Y],j[Y],$);L?w(ue.x,ue.y+g[h-1].y,g[h-1].x+q):w(ue.x,ue.y,p+q)}}}function R(z,k){let q=z.length;for(;--q>=0;){let $=q,te=q-1;te<0&&(te=z.length-1);for(let T=0,ce=h+2*u;T<ce;T++){let Y=le*T,K=le*(T+1);re(k+$+Y,k+te+Y,k+te+K,k+$+K)}}}function w(z,k,q){l.push(z),l.push(k),l.push(q)}function W(z,k,q){B(z),B(k),B(q);let $=i.length/3,te=_.generateTopUV(n,i,$-3,$-2,$-1);Q(te[0]),Q(te[1]),Q(te[2])}function re(z,k,q,$){B(z),B(k),B($),B(k),B(q),B($);let te=i.length/3,T=_.generateSideWallUV(n,i,te-6,te-3,te-2,te-1);Q(T[0]),Q(T[1]),Q(T[3]),Q(T[1]),Q(T[2]),Q(T[3])}function B(z){i.push(l[3*z+0]),i.push(l[3*z+1]),i.push(l[3*z+2])}function Q(z){s.push(z.x),s.push(z.y)}(function(){let z=i.length/3;if(d){let k=0,q=le*k;for(let $=0;$<me;$++){let te=P[$];W(te[2]+q,te[1]+q,te[0]+q)}k=h+2*u,q=le*k;for(let $=0;$<me;$++){let te=P[$];W(te[0]+q,te[1]+q,te[2]+q)}}else{for(let k=0;k<me;k++){let q=P[k];W(q[2],q[1],q[0])}for(let k=0;k<me;k++){let q=P[k];W(q[0]+le*h,q[1]+le*h,q[2]+le*h)}}n.addGroup(z,i.length/3-z,0)})(),(function(){let z=i.length/3,k=0;R(O,k),k+=O.length;for(let q=0,$=F.length;q<$;q++){let te=F[q];R(te,k),k+=te.length}n.addGroup(z,i.length/3-z,1)})()}this.setAttribute("position",new De(i,3)),this.setAttribute("uv",new De(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new As[i.type]().fromJSON(i)),new r(n,e.options)}},cd={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new he(s,a),new he(o,l),new he(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],p=e[3*n+2],d=e[3*i],m=e[3*i+1],f=e[3*i+2],v=e[3*s],u=e[3*s+1],y=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new he(a,1-l),new he(c,1-p),new he(d,1-f),new he(v,1-y)]:[new he(o,1-l),new he(h,1-p),new he(m,1-f),new he(u,1-y)]}},ao=class r extends si{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},oo=class r extends si{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},lo=class r extends Ye{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],p=e,d=(t-e)/(i=Math.max(1,i)),m=new A,f=new he;for(let v=0;v<=i;v++){for(let u=0;u<=n;u++){let y=s+u/n*a;m.x=p*Math.cos(y),m.y=p*Math.sin(y),l.push(m.x,m.y,m.z),c.push(0,0,1),f.x=(m.x/t+1)/2,f.y=(m.y/t+1)/2,h.push(f.x,f.y)}p+=d}for(let v=0;v<i;v++){let u=v*(n+1);for(let y=0;y<n;y++){let _=y+u,g=_,M=_+n+1,b=_+n+2,E=_+1;o.push(g,M,E),o.push(M,b,E)}}this.setIndex(o),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},co=class r extends Ye{constructor(e=new ai([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let p=i.length/3,d=h.extractPoints(t),m=d.shape,f=d.holes;Dn.isClockWise(m)===!1&&(m=m.reverse());for(let u=0,y=f.length;u<y;u++){let _=f[u];Dn.isClockWise(_)===!0&&(f[u]=_.reverse())}let v=Dn.triangulateShape(m,f);for(let u=0,y=f.length;u<y;u++){let _=f[u];m=m.concat(_)}for(let u=0,y=m.length;u<y;u++){let _=m[u];i.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let u=0,y=v.length;u<y;u++){let _=v[u],g=_[0]+p,M=_[1]+p,b=_[2]+p;n.push(g,M,b),l+=3}}this.setIndex(n),this.setAttribute("position",new De(i,3)),this.setAttribute("normal",new De(s,3)),this.setAttribute("uv",new De(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},Mt=class r extends Ye{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new A,d=new A,m=[],f=[],v=[],u=[];for(let y=0;y<=n;y++){let _=[],g=y/n,M=0;y===0&&a===0?M=.5/t:y===n&&l===Math.PI&&(M=-.5/t);for(let b=0;b<=t;b++){let E=b/t;p.x=-e*Math.cos(i+E*s)*Math.sin(a+g*o),p.y=e*Math.cos(a+g*o),p.z=e*Math.sin(i+E*s)*Math.sin(a+g*o),f.push(p.x,p.y,p.z),d.copy(p).normalize(),v.push(d.x,d.y,d.z),u.push(E+M,1-g),_.push(c++)}h.push(_)}for(let y=0;y<n;y++)for(let _=0;_<t;_++){let g=h[y][_+1],M=h[y][_],b=h[y+1][_],E=h[y+1][_+1];(y!==0||a>0)&&m.push(g,M,E),(y!==n-1||l<Math.PI)&&m.push(M,b,E)}this.setIndex(m),this.setAttribute("position",new De(f,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ho=class r extends si{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},an=class r extends Ye{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new A,p=new A,d=new A;for(let m=0;m<=n;m++)for(let f=0;f<=i;f++){let v=f/i*s,u=m/n*Math.PI*2;p.x=(e+t*Math.cos(u))*Math.cos(v),p.y=(e+t*Math.cos(u))*Math.sin(v),p.z=t*Math.sin(u),o.push(p.x,p.y,p.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(p,h).normalize(),l.push(d.x,d.y,d.z),c.push(f/i),c.push(m/n)}for(let m=1;m<=n;m++)for(let f=1;f<=i;f++){let v=(i+1)*m+f-1,u=(i+1)*(m-1)+f-1,y=(i+1)*(m-1)+f,_=(i+1)*m+f;a.push(v,u,_),a.push(u,y,_)}this.setIndex(a),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},uo=class r extends Ye{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],p=new A,d=new A,m=new A,f=new A,v=new A,u=new A,y=new A;for(let g=0;g<=n;++g){let M=g/n*s*Math.PI*2;_(M,s,a,e,m),_(M+.01,s,a,e,f),u.subVectors(f,m),y.addVectors(f,m),v.crossVectors(u,y),y.crossVectors(v,u),v.normalize(),y.normalize();for(let b=0;b<=i;++b){let E=b/i*Math.PI*2,x=-t*Math.cos(E),L=t*Math.sin(E);p.x=m.x+(x*y.x+L*v.x),p.y=m.y+(x*y.y+L*v.y),p.z=m.z+(x*y.z+L*v.z),l.push(p.x,p.y,p.z),d.subVectors(p,m).normalize(),c.push(d.x,d.y,d.z),h.push(g/n),h.push(b/i)}}for(let g=1;g<=n;g++)for(let M=1;M<=i;M++){let b=(i+1)*(g-1)+(M-1),E=(i+1)*g+(M-1),x=(i+1)*g+M,L=(i+1)*(g-1)+M;o.push(b,E,L),o.push(E,x,L)}function _(g,M,b,E,x){let L=Math.cos(g),C=Math.sin(g),U=b/M*g,F=Math.cos(U);x.x=E*(2+F)*.5*L,x.y=E*(2+F)*C*.5,x.z=E*Math.sin(U)*.5}this.setIndex(o),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},li=class r extends Ye{constructor(e=new Ts(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,l=new A,c=new he,h=new A,p=[],d=[],m=[],f=[];function v(u){h=e.getPointAt(u/t,h);let y=a.normals[u],_=a.binormals[u];for(let g=0;g<=i;g++){let M=g/i*Math.PI*2,b=Math.sin(M),E=-Math.cos(M);l.x=E*y.x+b*_.x,l.y=E*y.y+b*_.y,l.z=E*y.z+b*_.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,p.push(o.x,o.y,o.z)}}(function(){for(let u=0;u<t;u++)v(u);v(s===!1?t:0),(function(){for(let u=0;u<=t;u++)for(let y=0;y<=i;y++)c.x=u/t,c.y=y/i,m.push(c.x,c.y)})(),(function(){for(let u=1;u<=t;u++)for(let y=1;y<=i;y++){let _=(i+1)*(u-1)+(y-1),g=(i+1)*u+(y-1),M=(i+1)*u+y,b=(i+1)*(u-1)+y;f.push(_,g,b),f.push(g,M,b)}})()})(),this.setIndex(f),this.setAttribute("position",new De(p,3)),this.setAttribute("normal",new De(d,3)),this.setAttribute("uv",new De(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new As[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},po=class extends Ye{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new A,s=new A;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let p=l[c],d=p.start;for(let m=d,f=d+p.count;m<f;m+=3)for(let v=0;v<3;v++){let u=o.getX(m+v),y=o.getX(m+(v+1)%3);i.fromBufferAttribute(a,u),s.fromBufferAttribute(a,y),ac(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,p=3*o+(c+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,p),ac(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new De(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function ac(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var Cp=Object.freeze({__proto__:null,BoxGeometry:Ne,CapsuleGeometry:no,CircleGeometry:zt,ConeGeometry:Zt,CylinderGeometry:nt,DodecahedronGeometry:Vi,EdgesGeometry:io,ExtrudeGeometry:Wi,IcosahedronGeometry:ao,LatheGeometry:ri,OctahedronGeometry:oo,PlaneGeometry:sn,PolyhedronGeometry:si,RingGeometry:lo,ShapeGeometry:co,SphereGeometry:Mt,TetrahedronGeometry:ho,TorusGeometry:an,TorusKnotGeometry:uo,TubeGeometry:li,WireframeGeometry:po});var st=class extends yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mn=class extends st{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Rs=class extends yn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ue(16777215),this.specular=new Ue(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ps,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var it=class extends yn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ps,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function es(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function hd(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Xi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},mo=class extends Xi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dl,endingEnd:dl}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case pl:s=e,o=2*t-n;break;case ml:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pl:a=e,l=2*n-t;break;case ml:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,m=this._weightNext,f=(n-t)/(i-t),v=f*f,u=v*f,y=-d*u+2*d*v-d*f,_=(1+d)*u+(-1.5-2*d)*v+(-.5+d)*f+1,g=(-1-m)*u+(1.5+m)*v+.5*f,M=m*u-m*v;for(let b=0;b!==o;++b)s[b]=y*a[h+b]+_*a[c+b]+g*a[l+b]+M*a[p+b];return s}},fo=class extends Xi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),p=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*p+a[l+d]*h;return s}},go=class extends Xi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Yt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=es(t,this.TimeBufferType),this.values=es(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:es(e.times,Array),values:es(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ns:t=this.InterpolantFactoryMethodDiscrete;break;case is:t=this.InterpolantFactoryMethodLinear;break;case $s:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ns;case this.InterpolantFactoryMethodLinear:return is;case this.InterpolantFactoryMethodSmooth:return $s}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&hd(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===$s,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,p=h-n,d=h+n;for(let m=0;m!==n;++m){let f=t[h+m];if(f!==t[p+m]||f!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,p=a*n;for(let d=0;d!==n;++d)t[p+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Yt.prototype.TimeBufferType=Float32Array,Yt.prototype.ValueBufferType=Float32Array,Yt.prototype.DefaultInterpolation=is;var Kn=class extends Yt{};Kn.prototype.ValueTypeName="bool",Kn.prototype.ValueBufferType=Array,Kn.prototype.DefaultInterpolation=ns,Kn.prototype.InterpolantFactoryMethodLinear=void 0,Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends Yt{};vo.prototype.ValueTypeName="color";var _o=class extends Yt{};_o.prototype.ValueTypeName="number";var yo=class extends Xi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)tn.slerpFlat(s,0,a,c-o,a,c,l);return s}},hr=class extends Yt{InterpolantFactoryMethodLinear(e){return new yo(this.times,this.values,this.getValueSize(),e)}};hr.prototype.ValueTypeName="quaternion",hr.prototype.DefaultInterpolation=is,hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Jn=class extends Yt{};Jn.prototype.ValueTypeName="string",Jn.prototype.ValueBufferType=Array,Jn.prototype.DefaultInterpolation=ns,Jn.prototype.InterpolantFactoryMethodLinear=void 0,Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends Yt{};xo.prototype.ValueTypeName="vector";var Mo=class{constructor(e,t,n){let i=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=c.length;p<d;p+=2){let m=c[p],f=c[p+1];if(m.global&&(m.lastIndex=0),m.test(h))return f}return null}}},ud=new Mo,bo=class{constructor(e){this.manager=e!==void 0?e:ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,s){n.load(e,i,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var yr=class extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Cs=class extends yr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ta=new He,oc=new A,lc=new A,Eo=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ki,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;oc.setFromMatrixPosition(e.matrixWorld),t.position.copy(oc),lc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lc),t.updateMatrixWorld(),Ta.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ta),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ta)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Pp=new He,Lp=new A,Ip=new A;var So=class extends Eo{constructor(){super(new _s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},on=class extends yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new So}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},xr=class extends yr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Dp=new He,Up=new He,Np=new He;var Op=new A,Bp=new tn,Fp=new A,Hp=new A;var zp=new A,Gp=new tn,kp=new A,Vp=new A;var Co="\\[\\]\\.:\\/",dd=new RegExp("["+Co+"]","g"),wa="[^"+Co+"]",pd="[^"+Co.replace("\\.","")+"]",md=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",wa)+/(WCOD+)?/.source.replace("WCOD",pd)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wa)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wa)+"$"),fd=["material","materials","bones","map"],Qe=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dd,"")}static parseTrackName(e){let t=md.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);fd.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qe.Composite=class{constructor(r,e,t){let n=t||Qe.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},Qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Qe.prototype.GetterByBindingType=[Qe.prototype._getValue_direct,Qe.prototype._getValue_array,Qe.prototype._getValue_arrayElement,Qe.prototype._getValue_toArray],Qe.prototype.SetterByBindingTypeAndVersioning=[[Qe.prototype._setValue_direct,Qe.prototype._setValue_direct_setNeedsUpdate,Qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_array,Qe.prototype._setValue_array_setNeedsUpdate,Qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_arrayElement,Qe.prototype._setValue_arrayElement_setNeedsUpdate,Qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_fromArray,Qe.prototype._setValue_fromArray_setNeedsUpdate,Qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wp=new Float32Array(1);var Xp=new he;var jp=new A,qp=new A;var Yp=new A;var Zp=new A,Kp=new He,Jp=new He;var $p=new A,Qp=new Ue,em=new Ue;var tm=new A,nm=new A,im=new A;var rm=new A,sm=new pr;var am=new nn;var om=new A;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Bn={coral:{id:"coral",name:"\u{1F334} \u73CA\u745A\u6D77\u7063\u74B0\u9053",subtitle:"\u6D77\u5CB8 S \u5F4E \xB7 \u8DE8\u6D77\u7ACB\u4EA4\u6A4B \xB7 \u96D9\u91CD\u9AEE\u593E",laps:2,halfWidth:10,skyColor:6804735,fogColor:9168127,fogNear:95,fogFar:320,roadColor:3883602,shoulderColorA:16707722,shoulderColorB:3718648,groundColor:16639626,waterColor:165063,waypoints:[[0,0,0],[0,0,-76],[38,0,-134],[108,0,-142],[168,0,-104],[172,0,-48],[126,0,-28],[126,0,-4],[168,0,22],[196,3.6,72],[146,7.6,108],[78,7.6,72],[24,2.2,42],[-26,0,74],[22,0,126],[92,0,118],[126,0,166],[64,0,198],[-14,0,168],[-62,0,104],[-42,0,42]],boostPadsS:[.09,.36,.62,.87],itemRowsS:[.05,.24,.46,.66,.84],ramps:[{sStart:.41,sEnd:.44,launchVy:11}],shortcutSpecs:[{sStart:.06,sEnd:.167,side:1,width:5.4,boost:!0}]},volcano:{id:"volcano",name:"\u{1F30B} \u706B\u5C71\u9AEE\u593E\u5F4E",subtitle:"\u4E09\u9023\u9AEE\u593E\u5F4E \xB7 \u7194\u5CA9\u98DB\u8E8D \xB7 \u6377\u5F91\u5929\u6A4B",laps:2,halfWidth:9.2,skyColor:2888213,fogColor:4528669,fogNear:80,fogFar:280,roadColor:2565930,shoulderColorA:16347926,shoulderColorB:1579035,groundColor:4137758,waterColor:15357964,waypoints:[[0,0,0],[0,0,-72],[48,0,-128],[112,0,-132],[130,0,-96],[78,0,-68],[74,0,-40],[124,0,-24],[172,0,-6],[174,0,36],[124,0,50],[122,0,76],[168,0,102],[126,5.6,144],[68,1.4,164],[18,0,120],[-26,0,158],[-86,0,136],[-98,0,74],[-52,0,44],[-32,0,26]],boostPadsS:[.11,.44,.69,.9],itemRowsS:[.08,.27,.49,.7,.88],ramps:[{sStart:.56,sEnd:.6,launchVy:14.5}],shortcutSpecs:[{sStart:.307,sEnd:.5,side:1,width:5,boost:!0}]},sakura:{id:"sakura",name:"\u{1F338} \u6AFB\u82B1\u96D9\u9023\u9AEE\u593E",subtitle:"8\u5B57\u7ACB\u4EA4\u6A4B \xB7 \u56DB\u9023 S \u5F4E \xB7 \u96D9\u9023\u9AEE\u593E",laps:2,halfWidth:9.4,skyColor:16502760,fogColor:16574451,fogNear:95,fogFar:330,roadColor:4674921,shoulderColorA:16020150,shoulderColorB:16707722,groundColor:12318672,waterColor:3718648,waypoints:[[0,0,0],[0,0,-76],[52,0,-134],[124,0,-124],[118,0,-76],[74,0,-60],[82,0,-32],[142,0,-34],[204,0,-82],[246,0,-30],[214,3.5,28],[152,7.6,56],[88,7.2,34],[38,1.8,66],[82,0,114],[148,0,98],[182,0,146],[118,0,182],[54,0,144],[-6,0,168],[-68,0,126],[-76,0,58],[-36,0,26]],boostPadsS:[.08,.34,.59,.84],itemRowsS:[.06,.22,.43,.65,.85],ramps:[{sStart:.47,sEnd:.51,launchVy:13.5}],shortcutSpecs:[{sStart:.153,sEnd:.333,side:-1,width:5.2,boost:!0}]},neon:{id:"neon",name:"\u{1F303} \u9713\u8679\u90FD\u6703\u9AD8\u901F",subtitle:"\u9AD8\u67B6\u8FF4\u65CB \xB7 \u9023\u7E8C\u76F4\u89D2\u7529\u5C3E \xB7 \u96D9\u8DF3\u53F0",laps:2,halfWidth:9.4,skyColor:988970,fogColor:1973067,fogNear:90,fogFar:320,roadColor:1976635,shoulderColorA:2282478,shoulderColorB:15235577,groundColor:988970,waterColor:3223169,waypoints:[[0,0,0],[0,0,-94],[66,0,-138],[154,0,-138],[172,4.2,-78],[226,7.6,-36],[228,4,28],[172,0,52],[164,0,108],[216,0,128],[208,0,166],[168,0,186],[98,4.5,164],[42,0,144],[-14,0,158],[-68,0,118],[-38,0,66],[-64,0,26]],boostPadsS:[.07,.27,.49,.7,.9],itemRowsS:[.06,.21,.42,.63,.85],ramps:[{sStart:.28,sEnd:.32,launchVy:13.5},{sStart:.69,sEnd:.73,launchVy:13.5}],shortcutSpecs:[{sStart:.733,sEnd:.907,side:1,width:5.2,boost:!0}]}};function Po(r){let e=Bn[r]||Bn.coral,t=e.waypoints.map(([g,M,b])=>new A(g,M,b)),n=new Ht(t,!0,"centripetal"),i=900,s=[],a=1/0,o=-1/0,l=1/0,c=-1/0;for(let g=0;g<i;g++){let M=g/i,b=n.getPointAt(M);b.y<0&&(b.y=0);let E=n.getTangentAt(M).normalize(),x=new A(-E.z,0,E.x).normalize();b.x<a&&(a=b.x),b.x>o&&(o=b.x),b.z<l&&(l=b.z),b.z>c&&(c=b.z),s.push({idx:g,s:M,point:b,tangent:E,normal:x,halfWidth:e.halfWidth,curvature:0})}for(let g=0;g<i;g++){let M=s[(g-4+i)%i],b=s[(g+4)%i],E=M.tangent.x*b.tangent.z-M.tangent.z*b.tangent.x,x=gt.clamp(M.tangent.dot(b.tangent),-1,1),L=Math.acos(x);s[g].curvature=(E>=0?1:-1)*L}let h=n.getLength(),p=e.boostPadsS.map(g=>{let M=Math.floor(g*i)%i,b=s[M];return{s:g,idx:M,pos:b.point.clone(),tangent:b.tangent.clone(),normal:b.normal.clone(),radius:4}}),d=[];e.itemRowsS&&e.itemRowsS.forEach(g=>{let M=Math.floor(g*i)%i,b=s[M];[-3.6,0,3.6].forEach((E,x)=>{let L=b.point.clone().addScaledVector(b.normal,E);L.y+=1.05,d.push({id:`ib_${M}_${x}`,s:g,pos:L,respawnTimer:0,active:!0})})});let m=22,f={minX:a-m,maxX:o+m,minZ:l-m,maxZ:c+m,spanX:o-a+m*2,spanZ:c-l+m*2};function v(g,M,b=-1){let E=0,x=1/0;if(b>=0&&b<i){for(let O=-55;O<=55;O++){let X=(b+O+i)%i,le=s[X].point,me=g-le.x,se=M-le.z,Z=me*me+se*se;Z<x&&(x=Z,E=X)}if(x>400){x=1/0;for(let O=0;O<i;O++){let X=s[O].point,le=g-X.x,me=M-X.z,se=le*le+me*me;se<x&&(x=se,E=O)}}}else for(let P=0;P<i;P++){let O=s[P].point,X=g-O.x,le=M-O.z,me=X*X+le*le;me<x&&(x=me,E=P)}let L=s[E],C=g-L.point.x,U=M-L.point.z,F=C*L.normal.x+U*L.normal.z;return{idx:E,s:L.s,point:L.point,tangent:L.tangent,normal:L.normal,lateral:F,distSq:x,halfWidth:L.halfWidth,height:L.point.y,curvature:L.curvature}}let u=(e.shortcutSpecs||[]).map(g=>{let M=Math.floor(g.sStart*i)%i,b=Math.floor(g.sEnd*i)%i,E=s[M],x=s[b],L=E.point.clone().addScaledVector(E.normal,g.side*(E.halfWidth-1.2)),C=x.point.clone().addScaledVector(x.normal,g.side*(x.halfWidth-1.2));return L.y+=.05,C.y+=.05,{start:L,end:C,width:g.width||4.8,boost:!!g.boost}});function y(g,M){if(u.length===0)return null;for(let b of u){let E=b.end.x-b.start.x,x=b.end.z-b.start.z,L=E*E+x*x;if(L<.01)continue;let C=g-b.start.x,U=M-b.start.z,F=(C*E+U*x)/L;if(F>=-.05&&F<=1.05){let P=b.start.x+E*F,O=b.start.z+x*F;if(Math.hypot(g-P,M-O)<=b.width*.55)return b}}return null}function _(g,M=4){let b=Math.floor(g/2),E=g%2,L=((-.012-b*.013)%1+1)%1,C=Math.floor(L*i)%i,U=s[C],F=(E===0?-2.4:2.4)*(M>4?.9:1),P=U.point.clone().addScaledVector(U.normal,F),O=Math.atan2(U.tangent.x,U.tangent.z);return{pos:P,yaw:O,idx:C,s:L}}return{cfg:e,curve:n,samples:s,sampleCount:i,totalLength:h,boostPads:p,itemBoxes:d,shortcuts:u,bounds:f,projectPoint:v,isOnShortcut:y,getStartTransform:_}}var $e={baseMaxSpeed:31.5,accel:27,brakeDecel:38,drag:.985,steerRate:1.34,driftSteerRate:2.35,driftGripRate:2.65,driftCounterGripRate:1.75,normalGripRate:11.5,maxSlipRad:.78,miniTurboSpeedBonus:9,miniTurboDuration:1,nitroSpeedBonus:12.5,nitroDuration:2.4,boostPadSpeedBonus:11.5,boostPadDuration:1.15,gravity:32};function Lo(r){for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return r}function Pc(r,e,t){return r+Lo(e-r)*Math.min(1,Math.max(0,t))}function Mr({id:r,name:e,kartId:t="formula",isPlayer:n=!1,isAI:i=!1,color:s=3718648,accentColor:a=16707722,startTransform:o,skill:l=1,mode:c="speed"}){return{id:r,name:e,kartId:t,isPlayer:n,isAI:i,color:s,accentColor:a,skill:l,mode:c,pos:o.pos.clone(),vel:new A,yaw:o.yaw,moveYaw:o.yaw,vy:0,grounded:!0,speed:0,steerInput:0,smoothSteer:0,brakeHeld:!1,driftHeld:!1,isDrifting:!1,driftDir:0,driftCharge:0,driftTime:0,slipAngle:0,wheelSpin:0,wheelSteer:0,nitroGauge:0,nitroSlots:c==="speed"?1:0,itemSlots:[],miniTurboWindow:0,miniTurboTimer:0,nitroTimer:0,boostPadTimer:0,shieldTimer:0,spinTimer:0,bubbleTimer:0,invulnTimer:0,trackIdx:o.idx,s:o.s,lastS:o.s,checkpointMask:0,lap:1,finished:!1,finishTimeMs:0,totalProgress:o.s,rank:1,onRampBoosted:!1}}function Io(r){return r.miniTurboWindow<=0?!1:(r.miniTurboWindow=0,r.miniTurboTimer=$e.miniTurboDuration,r.speed=Math.max(r.speed,$e.baseMaxSpeed*r.skill+$e.miniTurboSpeedBonus*.75),!0)}function qi(r){return r.nitroTimer=$e.nitroDuration,r.speed=Math.max(r.speed,$e.baseMaxSpeed*r.skill+$e.nitroSpeedBonus*.7),!0}function Lc(r,e){let t=e.projectPoint(r.pos.x,r.pos.z,r.trackIdx);r.pos.copy(t.point),r.pos.y+=.35,r.yaw=Math.atan2(t.tangent.x,t.tangent.z),r.moveYaw=r.yaw,r.vel.set(0,0,0),r.vy=0,r.grounded=!0,r.speed=12,r.isDrifting=!1,r.driftDir=0,r.driftCharge=0,r.driftTime=0,r.slipAngle=0,r.spinTimer=0,r.bubbleTimer=0,r.invulnTimer=1}function Ic(r,e,t,n={}){let{autoMiniTurbo:i=!1,raceStarted:s=!1,totalLaps:a=2,elapsedMs:o=0,onEvent:l}=n;if(r.miniTurboWindow>0&&(r.miniTurboWindow=Math.max(0,r.miniTurboWindow-t)),r.miniTurboTimer>0&&(r.miniTurboTimer=Math.max(0,r.miniTurboTimer-t)),r.nitroTimer>0&&(r.nitroTimer=Math.max(0,r.nitroTimer-t)),r.boostPadTimer>0&&(r.boostPadTimer=Math.max(0,r.boostPadTimer-t)),r.shieldTimer>0&&(r.shieldTimer=Math.max(0,r.shieldTimer-t)),r.invulnTimer>0&&(r.invulnTimer=Math.max(0,r.invulnTimer-t)),!s){r.speed=0;return}let c=r.spinTimer>0,h=r.bubbleTimer>0;c&&(r.spinTimer=Math.max(0,r.spinTimer-t),r.slipAngle+=t*14,r.speed*=Math.pow(.2,t),r.isDrifting=!1),h&&(r.bubbleTimer=Math.max(0,r.bubbleTimer-t),r.speed*=Math.pow(.35,t),r.isDrifting=!1);let p=$e.baseMaxSpeed*(r.isAI?r.skill:1);if(r.nitroTimer>0?p+=$e.nitroSpeedBonus:r.boostPadTimer>0?p+=$e.boostPadSpeedBonus:r.miniTurboTimer>0&&(p+=$e.miniTurboSpeedBonus),r.isDrifting&&(p*=.94),h&&(p*=.45),!c&&!h)if(r.brakeHeld)r.speed=Math.max(-8,r.speed-$e.brakeDecel*t);else{let b=r.nitroTimer>0?$e.accel*1.45:$e.accel;r.speed<p?r.speed=Math.min(p,r.speed+b*t):r.speed=gt.lerp(r.speed,p,Math.min(1,t*3.2))}let d=gt.clamp(r.steerInput,-1,1),m=r.isAI?16:12;if(r.smoothSteer=gt.lerp(r.smoothSteer,d,Math.min(1,t*m)),r.wheelSteer=gt.lerp(r.wheelSteer,r.smoothSteer*.48,Math.min(1,t*14)),!c&&!h&&(r.driftHeld&&r.speed>13&&r.grounded?!r.isDrifting&&Math.abs(d)>.12&&(r.isDrifting=!0,r.driftDir=d>0?1:-1,r.driftCharge=0,r.driftTime=0,r.yaw-=r.driftDir*.11):r.isDrifting&&(r.driftCharge>=.22&&(r.miniTurboWindow=1.35,i||r.isAI?Io(r)&&l&&l("miniTurbo",r):l&&l("miniTurboReady",r)),r.isDrifting=!1,r.driftDir=0,r.driftCharge=0,r.driftTime=0)),!c){let b=gt.clamp(.48+Math.abs(r.speed)/$e.baseMaxSpeed*.46,.48,.94);if(r.isDrifting){r.driftTime+=t;let E=r.smoothSteer*r.driftDir,x;E>=0?x=(.76+.54*E)*r.driftDir:x=(.3+.42*E)*r.driftDir,r.yaw-=x*$e.driftSteerRate*b*t;let L=E<-.15?$e.driftCounterGripRate:$e.driftGripRate;r.moveYaw=Pc(r.moveYaw,r.yaw,t*L);let C=Lo(r.yaw-r.moveYaw);Math.abs(C)>$e.maxSlipRad&&(r.moveYaw=r.yaw-Math.sign(C)*$e.maxSlipRad);let U=Lo(r.yaw-r.moveYaw);r.slipAngle=gt.lerp(r.slipAngle,U*.32-r.driftDir*.12,Math.min(1,t*11));let F=Math.min(.45,Math.abs(U)*.75),P=.68+Math.abs(d)*.25+F;r.driftCharge=Math.min(1,r.driftCharge+P*t),r.mode==="speed"&&r.nitroSlots<2&&(r.nitroGauge+=(26+Math.abs(d)*12+F*26)*t,r.nitroGauge>=100&&(r.nitroGauge-=100,r.nitroSlots=Math.min(2,r.nitroSlots+1),l&&l("nitroEarned",r)))}else r.yaw-=r.smoothSteer*$e.steerRate*b*t,r.moveYaw=Pc(r.moveYaw,r.yaw,t*$e.normalGripRate),r.slipAngle=gt.lerp(r.slipAngle,0,Math.min(1,t*12))}let f=Math.sin(r.moveYaw)*r.speed,v=Math.cos(r.moveYaw)*r.speed;r.pos.x+=f*t,r.pos.z+=v*t,r.wheelSpin+=r.speed*t*1.4;let u=e.projectPoint(r.pos.x,r.pos.z,r.trackIdx);r.trackIdx=u.idx;let y=e.isOnShortcut(r.pos.x,r.pos.z),_=y?y.start.y:u.height;if(e.cfg.ramps&&e.cfg.ramps.length>0)for(let b of e.cfg.ramps)u.s>=b.sStart&&u.s<=b.sEnd&&r.grounded&&r.speed>20&&!r.onRampBoosted?(r.vy=b.launchVy,r.grounded=!1,r.onRampBoosted=!0,r.boostPadTimer=Math.max(r.boostPadTimer,.9),l&&l("rampJump",r)):(u.s<b.sStart||u.s>b.sEnd+.04)&&(r.onRampBoosted=!1);if(!r.grounded||r.pos.y>_+.05?(r.vy-=$e.gravity*t,r.pos.y+=r.vy*t,r.pos.y<=_&&(r.pos.y=_,r.vy=0,r.grounded=!0)):(r.pos.y=gt.lerp(r.pos.y,_,Math.min(1,t*18)),r.vy=0,r.grounded=!0),y)y.boost&&(r.boostPadTimer=Math.max(r.boostPadTimer,.35));else{let b=u.halfWidth-.95;if(Math.abs(u.lateral)>b){let E=u.lateral>0?1:-1,x=Math.abs(u.lateral)-b;r.pos.x-=u.normal.x*E*x,r.pos.z-=u.normal.z*E*x,r.speed*=Math.pow(.75,t*4);let C=Math.atan2(u.tangent.x,u.tangent.z)-r.yaw;for(;C>Math.PI;)C-=Math.PI*2;for(;C<-Math.PI;)C+=Math.PI*2;r.yaw+=C*Math.min(1,t*3.5)}}for(let b of e.boostPads){let E=r.pos.x-b.pos.x,x=r.pos.z-b.pos.z;E*E+x*x<b.radius*b.radius&&r.grounded&&r.boostPadTimer<.85&&(r.boostPadTimer=$e.boostPadDuration,r.speed=Math.max(r.speed,$e.baseMaxSpeed+$e.boostPadSpeedBonus*.8),r.mode==="speed"&&r.nitroSlots<2&&(r.nitroGauge=Math.min(100,r.nitroGauge+25)),l&&l("boostPad",r))}let g=r.lastS,M=u.s;M>=.2&&M<=.35&&(r.checkpointMask|=1),M>=.45&&M<=.6&&(r.checkpointMask|=2),M>=.7&&M<=.85&&(r.checkpointMask|=4),g>.85&&M<.15&&(r.checkpointMask&7)===7&&(r.checkpointMask=0,r.finished||(r.lap>=a?(r.finished=!0,r.finishTimeMs=o,r.lap=a,l&&l("finish",r)):(r.lap+=1,l&&l("lap",r)))),r.lastS=M,r.s=M,r.totalProgress=r.finished?a+10-r.finishTimeMs*1e-5:r.lap-1+M}function Dc(r){for(let n=0;n<r.length;n++)for(let i=n+1;i<r.length;i++){let s=r[n],a=r[i],o=a.pos.x-s.pos.x,l=a.pos.z-s.pos.z,c=o*o+l*l;if(c>1e-4&&c<4.2025&&Math.abs(s.pos.y-a.pos.y)<1.8){let h=Math.sqrt(c),p=(2.05-h)*.5,d=o/h,m=l/h;s.pos.x-=d*p,s.pos.z-=m*p,a.pos.x+=d*p,a.pos.z+=m*p}}}var Do={banana:{id:"banana",icon:"\u{1F34C}",name:"\u9999\u8549\u76AE"},missile:{id:"missile",icon:"\u{1F680}",name:"\u8FFD\u8E64\u98DB\u5F48"},bubble:{id:"bubble",icon:"\u{1FAE7}",name:"\u6C34\u6CE1"},shield:{id:"shield",icon:"\u{1F6E1}\uFE0F",name:"\u8B77\u76FE"},nitro:{id:"nitro",icon:"\u26A1",name:"\u6C2E\u6C23\u52A0\u901F"}},gd=["banana","shield","nitro","bubble"],vd=["missile","nitro","bubble","shield","banana"];function _d(r,e){let t=r<=Math.ceil(e/2)?gd:vd;return t[Math.floor(Math.random()*t.length)]}function Uc(){return{hazards:[],projectiles:[],nextId:1}}function Nc(r,e,t,n){for(let i of r.itemBoxes){if(!i.active){i.respawnTimer-=t,i.respawnTimer<=0&&(i.active=!0);continue}for(let s of e){if(s.mode!=="item"||s.finished)continue;let a=s.pos.x-i.pos.x,o=s.pos.z-i.pos.z,l=s.pos.y+.8-i.pos.y;if(a*a+o*o<4.2&&Math.abs(l)<2.4){if(i.active=!1,i.respawnTimer=4,s.itemSlots.length<2){let c=_d(s.rank,e.length);s.itemSlots.push(c),n&&n("itemPickup",s,c)}break}}}}function Ns(r,e,t,n=0,i){if(e.mode!=="item"||e.itemSlots.length===0)return!1;let s=Math.min(n,e.itemSlots.length-1),a=e.itemSlots.splice(s,1)[0];if(!a)return!1;if(a==="nitro")return qi(e),i&&i("nitro",e),!0;if(a==="shield")return e.shieldTimer=4,i&&i("shield",e),!0;if(a==="banana"){let o=-Math.sin(e.yaw)*2.6,l=-Math.cos(e.yaw)*2.6;return r.hazards.push({id:r.nextId++,type:"banana",ownerId:e.id,pos:new A(e.pos.x+o,e.pos.y+.35,e.pos.z+l),ttl:22,graceTimer:.4}),i&&i("itemUse",e,a),!0}if(a==="missile"){let o=[...t].filter(p=>p.id!==e.id&&!p.finished),l=o.find(p=>p.rank===e.rank-1)||o[0]||null,c=Math.sin(e.yaw)*2.2,h=Math.cos(e.yaw)*2.2;return r.projectiles.push({id:r.nextId++,type:"missile",ownerId:e.id,targetId:l?l.id:null,pos:new A(e.pos.x+c,e.pos.y+.85,e.pos.z+h),yaw:e.yaw,speed:72,ttl:4.5}),i&&i("itemUse",e,a),!0}if(a==="bubble"){let l=[...t].filter(c=>c.id!==e.id&&!c.finished).sort((c,h)=>c.rank-h.rank)[0];return l&&(l.shieldTimer>0?(l.shieldTimer=0,i&&i("shieldBlock",l)):l.invulnTimer<=0&&(l.bubbleTimer=1.75,l.invulnTimer=1,i&&i("bubbleHit",l,e))),i&&i("itemUse",e,a),!0}return!1}function Oc(r,e,t,n){for(let i=r.hazards.length-1;i>=0;i--){let s=r.hazards[i];if(s.ttl-=t,s.graceTimer>0&&(s.graceTimer-=t),s.ttl<=0){r.hazards.splice(i,1);continue}let a=!1;for(let o of e){if(o.id===s.ownerId&&s.graceTimer>0||o.finished)continue;let l=o.pos.x-s.pos.x,c=o.pos.z-s.pos.z;if(l*l+c*c<2.6&&Math.abs(o.pos.y-s.pos.y)<1.8){o.shieldTimer>0?(o.shieldTimer=0,n&&n("shieldBlock",o)):o.invulnTimer<=0&&(o.spinTimer=1.15,o.invulnTimer=1.2,n&&n("hit",o)),r.hazards.splice(i,1),a=!0;break}}}for(let i=r.projectiles.length-1;i>=0;i--){let s=r.projectiles[i];if(s.ttl-=t,s.ttl<=0){r.projectiles.splice(i,1);continue}let a=e.find(o=>o.id===s.targetId&&!o.finished);if(a){let o=a.pos.x-s.pos.x,l=a.pos.z-s.pos.z,h=Math.atan2(o,l)-s.yaw;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;s.yaw+=gt.clamp(h,-4.5*t,4.5*t),s.pos.y=gt.lerp(s.pos.y,a.pos.y+.85,Math.min(1,t*8))}s.pos.x+=Math.sin(s.yaw)*s.speed*t,s.pos.z+=Math.cos(s.yaw)*s.speed*t;for(let o of e){if(o.id===s.ownerId||o.finished)continue;let l=o.pos.x-s.pos.x,c=o.pos.z-s.pos.z;if(l*l+c*c<3.4&&Math.abs(o.pos.y-s.pos.y)<2.2){o.shieldTimer>0?(o.shieldTimer=0,n&&n("shieldBlock",o)):o.invulnTimer<=0&&(o.spinTimer=1.3,o.invulnTimer=1.4,n&&n("hit",o)),r.projectiles.splice(i,1);break}}}}var ui=[{id:"ai_1",name:"\u9583\u96FB\u963F\u8C6A",kartId:"formula",color:16007006,accent:16707722,skill:.99,lane:-2.2},{id:"ai_2",name:"\u6F02\u79FB\u5C0F\u8FA3\u6912",kartId:"banana",color:16436245,accent:3718648,skill:.96,lane:2.2},{id:"ai_3",name:"\u706B\u5C71\u767C\u53D4",kartId:"buggy",color:16347926,accent:16638023,skill:.93,lane:-.8},{id:"ai_4",name:"\u6D77\u7063\u54AA\u54AA",kartId:"bathtub",color:16317180,accent:3718648,skill:.9,lane:1.5},{id:"ai_5",name:"\u6975\u901F\u963F\u54F2",kartId:"formula",color:6514417,accent:16498468,skill:1.01,lane:.5},{id:"ai_6",name:"\u73CA\u745A\u5C0F\u6A58",kartId:"buggy",color:1357990,accent:16638023,skill:.94,lane:-1.6},{id:"ai_7",name:"\u9713\u8679\u51F1\u8482",kartId:"banana",color:15485081,accent:6809849,skill:.97,lane:1.8},{id:"ai_8",name:"\u6D6A\u82B1\u963F\u5B8F",kartId:"bathtub",color:440020,accent:16707722,skill:.91,lane:-.3},{id:"ai_9",name:"\u6AFB\u82B1\u5C0F\u96E8",kartId:"formula",color:11032055,accent:16639626,skill:.95,lane:1}];function Bc(r,e,t,n,i,s){if(!r.isAI||r.finished)return;let a=Math.round(14+r.speed*.22),o=(r.trackIdx+a)%e.sampleCount,l=e.samples[o],c=r._laneOffset||0,h=l.point.clone().addScaledVector(l.normal,c);if(t&&t.hazards.length>0)for(let _ of t.hazards){let g=_.pos.x-r.pos.x,M=_.pos.z-r.pos.z;if(g*g+M*M<64){let E=Math.cos(r.yaw),x=-Math.sin(r.yaw),L=g*E+M*x;h.addScaledVector(l.normal,L>0?-3:3);break}}let p=h.x-r.pos.x,d=h.z-r.pos.z,f=Math.atan2(p,d)-r.yaw;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;let v=gt.clamp(-f*2.2,-1,1);r.steerInput=v;let u=(r.trackIdx+10)%e.sampleCount,y=Math.abs(e.samples[u].curvature);r.driftHeld=y>.14&&Math.abs(v)>.35&&r.speed>24,r.brakeHeld=!1,r.mode==="speed"&&r.nitroSlots>0&&r.nitroTimer<=0&&y<.08&&(r.nitroSlots-=1,qi(r),s&&s("nitro",r)),r.mode==="item"&&r.itemSlots.length>0&&(r._aiItemCooldown=(r._aiItemCooldown||0)-i,r._aiItemCooldown<=0&&(r._aiItemCooldown=1.2+Math.random()*1.8,Ns(t,r,n,0,s)))}var Fc=[{id:"formula",name:"\u70C8\u7130 F1 \u5EE0\u8ECA",icon:"\u{1F3CE}\uFE0F",tag:"\u78B3\u7E96\u5C3E\u7FFC \xB7 \u6975\u81F4\u6D41\u7DDA",price:0,color:14427686,accent:1976635},{id:"buggy",name:"\u6C99\u7058\u8D8A\u91CE\u5409\u666E",icon:"\u{1F699}",tag:"\u9632\u6EFE\u7C60 \xB7 \u8D8A\u91CE\u5927\u80CE",price:1500,color:14251782,accent:3359061},{id:"banana",name:"\u9EC3\u91D1\u9999\u8549\u8D85\u8DD1",icon:"\u{1F34C}",tag:"\u9AD8\u5149\u70E4\u6F06 \xB7 \u60E1\u641E\u92FC\u7BA1\u5E95\u76E4",price:3500,color:16436245,accent:7421714},{id:"bathtub",name:"\u7687\u5BB6\u6309\u6469\u6D74\u7F38\u8ECA",icon:"\u{1F6C1}",tag:"\u9676\u74F7\u91C9\u9762 \xB7 \u9285\u88FD\u84EE\u84EC\u982D",price:6800,color:16317180,accent:3718648}];function Lt(r){return Fc.find(e=>e.id===r)||Fc[0]}var Fn=new st({color:6583435,metalness:.82,roughness:.26}),Uo=new st({color:1976635,metalness:.72,roughness:.35}),br=new st({color:15857145,metalness:.96,roughness:.1}),Pt=new st({color:1579035,metalness:.35,roughness:.42}),yd=new st({color:1120295,metalness:.06,roughness:.88}),Hc=new st({color:2042167,metalness:.05,roughness:.82}),xd=new st({color:14870768,metalness:.9,roughness:.18}),Md=new Mn({color:593174,metalness:.25,roughness:.06,clearcoat:1}),Os=new st({color:988970,roughness:.78,metalness:.1}),bd=new st({color:16317180,roughness:.55}),zc=new Ze({color:16707722}),Ed=new Ze({color:15680580}),Sd=new Ze({color:198418});function Gc(r,e,t,n=!1,i=1){let s=new Je,a=new Je;s.add(a);let o=r*.58,l=e*.5,c=[new he(o*.92,-l*.88),new he(r*.86,-l),new he(r,-l*.72),new he(r,l*.72),new he(r*.86,l),new he(o*.92,l*.88)],h=new ri(c,28);h.rotateZ(Math.PI/2);let p=new oe(h,yd);a.add(p);let d=new an(r*.76,r*.03,8,28);d.rotateY(Math.PI/2);let m=new oe(d,Hc);if(m.position.x=i*(l*.86),a.add(m),n){let U=new Ne(e*.74,.055,.11);for(let F=0;F<12;F++){let P=F/12*Math.PI*2,O=new oe(U,Hc);O.position.set(0,Math.cos(P)*(r+.015),Math.sin(P)*(r+.015)),O.rotation.x=P,a.add(O)}}let f=new nt(o,o*.95,e*.74,22,1,!0);f.rotateZ(Math.PI/2),a.add(new oe(f,Uo));let v=new an(o,.032,10,24);v.rotateY(Math.PI/2);let u=new oe(v,br);u.position.x=i*(l*.72),a.add(u);let y=i*(l*.56),_=new Ne(.038,o*1.72,.065);for(let U=0;U<5;U++){let F=new oe(_,xd);F.position.x=y,F.rotation.x=U*Math.PI/5,a.add(F)}let g=new nt(o*.28,o*.32,.06,14);g.rotateZ(Math.PI/2);let M=new oe(g,br);M.position.x=i*(l*.62),a.add(M);let b=-i*(l*.36),E=new nt(o*.72,o*.72,.025,18);E.rotateZ(Math.PI/2);let x=new oe(E,Fn);x.position.x=b,a.add(x);let L=new st({color:t,metalness:.45,roughness:.32}),C=new oe(new Ne(.08,o*.44,o*.34),L);return C.position.set(b,o*.28,-o*.28),s.add(C),{pivot:s,tire:a}}function Td(){let r=new Je,e=new oe(new Ne(.56,.09,.48),Os);e.position.set(0,.05,.02),r.add(e);let t=new oe(new Ne(.52,.54,.1),Os);t.position.set(0,.3,-.22),t.rotation.x=-.2,r.add(t);let n=new oe(new Ne(.3,.18,.09),Os);return n.position.set(0,.62,-.28),n.rotation.x=-.12,r.add(n),[-.26,.26].forEach(i=>{let s=new oe(new Ne(.08,.32,.36),Os);s.position.set(i,.19,-.02),r.add(s)}),r}function Bs(r){let e=new Je,t=new st({color:r,roughness:.52}),n=new Mn({color:r,metalness:.28,roughness:.14,clearcoat:1,clearcoatRoughness:.06}),i=Td();i.position.set(0,-.04,-.02),e.add(i);let s=new oe(new nt(.21,.24,.42,14),t);s.position.set(0,.24,0),s.rotation.x=.08,e.add(s),[-.23,.23].forEach((c,h)=>{let p=new oe(new Mt(.095,10,10),t);p.position.set(c,.39,.02),e.add(p);let d=new oe(new nt(.055,.048,.36,10),t);d.position.set(c*.85,.36,.2),d.rotation.x=Math.PI*.44,d.rotation.z=h===0?-.18:.18,e.add(d);let m=new oe(new Mt(.062,10,10),bd);m.position.set(c*.68,.34,.37),e.add(m)});let a=new oe(new Mt(.32,22,18),n);a.position.set(0,.66,.01),a.scale.set(.96,1.02,1.05),e.add(a);let o=new oe(new Ne(.28,.05,.14),Pt);o.position.set(0,.78,-.28),o.rotation.x=.25,e.add(o);let l=new oe(new Mt(.335,18,12,-Math.PI*.34,Math.PI*.68,Math.PI*.3,Math.PI*.28),Md);return l.position.set(0,.66,.02),l.rotation.y=Math.PI*.5,e.add(l),e}function Fs(r=.82,e=.34){let t=new Je,n=new oe(new nt(.032,.038,.44,10),Fn);n.position.set(0,r-.16,e+.14),n.rotation.x=-.62,t.add(n);let i=new oe(new an(.16,.028,10,20),Pt);i.position.set(0,r,e),i.rotation.x=-.45,t.add(i);let s=new oe(new nt(.055,.055,.04,12),Uo);return s.position.set(0,r,e),s.rotation.x=Math.PI/2-.45,t.add(s),t}function wd(r,e,t=!1){let n=new oe(new Ne(.96,.09,2.04),Pt);n.position.y=.24,r.add(n);let i=new nt(.042,.042,1.68,10);i.rotateX(Math.PI/2),[-.54,.54].forEach(f=>{let v=new oe(i,Fn);v.position.set(f,.28,0),r.add(v)});let s=new nt(.028,.028,.62,8);s.rotateZ(Math.PI/2),[-1,1].forEach(f=>{[.82,-.82].forEach(v=>{let u=new oe(s,Uo);u.position.set(f*.54,.34,v),r.add(u);let y=new oe(s,Fn);y.position.set(f*.54,.26,v),r.add(y)})});let a=new nt(.068,.078,.58,14);a.rotateX(Math.PI/2);let o=new zt(.052,12);o.rotateY(Math.PI),[-.3,.3].forEach(f=>{let v=new oe(a,br);v.position.set(f,.4,-1.24),r.add(v);let u=new oe(o,Sd);u.position.set(f,.4,-1.535),r.add(u)});let l=t?.41:.34,c=t?.45:.37,h=t?.34:.28,p=t?.4:.34,d=[[-.86,l,.82,!0,l,h,-1],[.86,l,.82,!0,l,h,1],[-.9,c,-.82,!1,c,p,-1],[.9,c,-.82,!1,c,p,1]],m=[];return d.forEach(([f,v,u,y,_,g,M])=>{let{pivot:b,tire:E}=Gc(_,g,e,t,M);b.position.set(f,v,u),r.add(b),m.push({pivot:b,wMesh:E,isFront:y})}),m}function Er(r,e=3718648){let t=Lt(r),n=new Je,i=new oe(new zt(1.48,24),new Ze({color:0,transparent:!0,opacity:.34,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.y=.04,n.add(i);let s=new Je;n.add(s);let a=t.id==="buggy",o=wd(s,t.id==="formula"?15680580:t.color,a),l=new Mn({color:t.id==="formula"&&e!==3718648?e:t.color,metalness:t.id==="formula"?.42:.16,roughness:.18,clearcoat:1,clearcoatRoughness:.06});if(t.id==="formula"){let v=new ai;v.moveTo(-1.18,.28),v.lineTo(.85,.28),v.quadraticCurveTo(1.52,.3,1.72,.36),v.lineTo(1.66,.46),v.quadraticCurveTo(1.05,.58,.52,.62),v.lineTo(.15,.56),v.lineTo(-.35,.56),v.lineTo(-.55,.88),v.quadraticCurveTo(-.88,.86,-1.16,.56),v.closePath();let u=new Wi(v,{depth:.68,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:3});u.center(),u.rotateY(-Math.PI/2);let y=new oe(u,l);y.position.set(0,.54,.14),s.add(y),[-.5,.5].forEach((L,C)=>{let U=new oe(new Ne(.28,.28,1.05),l);U.position.set(L,.44,-.08),s.add(U);let F=new oe(new Ne(.24,.22,.06),Pt);F.position.set(L,.44,.46),s.add(F);let P=new oe(new Ne(.025,.08,.92),br);P.position.set(L+(C===0?-.145:.145),.46,-.08),s.add(P)});let _=new oe(new Ne(1.76,.055,.34),Pt);_.position.set(0,.24,1.62),s.add(_);let g=new oe(new Ne(1.72,.04,.14),l);g.position.set(0,.29,1.52),g.rotation.x=.25,s.add(g),[-.88,.88].forEach(L=>{let C=new oe(new Ne(.045,.18,.38),Pt);C.position.set(L,.3,1.6),s.add(C)}),[-.24,.24].forEach(L=>{let C=new oe(new Ne(.06,.44,.24),Pt);C.position.set(L,.84,-1.06),s.add(C)});let M=new oe(new Ne(1.68,.065,.36),Pt);M.position.set(0,1.06,-1.08),s.add(M);let b=new oe(new Ne(1.68,.05,.18),l);b.position.set(0,1.13,-1.18),b.rotation.x=.35,s.add(b),[-.84,.84].forEach(L=>{let C=new oe(new Ne(.05,.28,.44),Pt);C.position.set(L,1.04,-1.1),s.add(C)});let E=new oe(new Ne(.14,.08,.04),Ed);E.position.set(0,.44,-1.18),s.add(E),s.add(Fs(.76,.38));let x=Bs(t.color);x.position.set(0,.46,-.14),s.add(x)}else if(t.id==="buggy"){let v=new ai;v.moveTo(-1.05,.3),v.lineTo(1.12,.3),v.lineTo(1.18,.56),v.lineTo(.45,.72),v.lineTo(.12,.58),v.lineTo(-.48,.58),v.lineTo(-.72,.8),v.lineTo(-1.08,.74),v.closePath();let u=new Wi(v,{depth:1.02,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2});u.center(),u.rotateY(-Math.PI/2);let y=new oe(u,l);y.position.set(0,.56,.04),s.add(y);let _=new oe(new Ne(.76,.22,.06),Pt);_.position.set(0,.54,1.24),s.add(_),[-.32,.32].forEach(L=>{let C=new oe(new nt(.11,.11,.07,14),br);C.rotation.x=Math.PI/2,C.position.set(L,.56,1.23),s.add(C);let U=new oe(new zt(.085,14),zc);U.position.set(L,.56,1.27),s.add(U)});let g=new oe(new li(new Ht([new A(-.56,.36,1.26),new A(-.44,.64,1.36),new A(.44,.64,1.36),new A(.56,.36,1.26)]),18,.042,10,!1),Fn);s.add(g),[-.48,.48].forEach(L=>{let C=new Ht([new A(L,.66,.48),new A(L*.94,1.48,.14),new A(L*.94,1.5,-.34),new A(L,.72,-.96)]);s.add(new oe(new li(C,22,.042,10,!1),Fn))});let M=new oe(new nt(.042,.042,.92,10),Fn);M.rotation.z=Math.PI/2,M.position.set(0,1.49,.04),s.add(M),[-.28,0,.28].forEach(L=>{let C=new oe(new nt(.1,.1,.13,14),Pt);C.rotation.x=Math.PI/2,C.position.set(L,1.59,.06),s.add(C);let U=new oe(new zt(.085,14),zc);U.position.set(L,1.59,.13),s.add(U)});let b=new oe(new Ne(.14,.14,.26),Fn);b.position.set(0,.74,-1.06),s.add(b);let E=Gc(.34,.22,t.accent,!0,1);E.pivot.rotation.y=Math.PI/2,E.pivot.rotation.x=.18,E.pivot.position.set(0,.86,-1.24),s.add(E.pivot),s.add(Fs(.84,.36));let x=Bs(15357964);x.position.set(0,.56,-.1),s.add(x)}else if(t.id==="banana"){let v=(F,P,O,X,le=1.18,me=.84)=>{let se=F.computeFrenetFrames(P,!1),Z=[],ie=[],j=[],ne=new A,ve=new A,R=new A,w=new A;for(let $=0;$<=P;$++){let te=$/P;F.getPointAt(te,ne),ve.copy(se.normals[$]),R.copy(se.binormals[$]);let T=Math.max(.001,X(te));for(let ce=0;ce<=O;ce++){let Y=ce/O*Math.PI*2,K=Math.cos(Y),ue=Math.sin(Y);w.copy(ne).addScaledVector(ve,K*T*me).addScaledVector(R,ue*T*le),Z.push(w.x,w.y,w.z),ie.push(ce/O,te)}}let W=O+1;for(let $=0;$<P;$++)for(let te=0;te<O;te++){let T=$*W+te,ce=($+1)*W+te,Y=($+1)*W+(te+1),K=$*W+(te+1);j.push(T,ce,K,ce,Y,K)}let re=Z.length/3,B=F.getPointAt(0);Z.push(B.x,B.y,B.z),ie.push(.5,0);for(let $=0;$<O;$++)j.push(re,$+1,$);let Q=Z.length/3,z=F.getPointAt(1);Z.push(z.x,z.y,z.z),ie.push(.5,1);let k=P*W;for(let $=0;$<O;$++)j.push(Q,k+$,k+$+1);let q=new Ye;return q.setAttribute("position",new De(Z,3)),q.setAttribute("uv",new De(ie,2)),q.setIndex(j),q.computeVertexNormals(),q},u=new oe(new Ne(.84,.24,1.18),Pt);u.position.set(0,.42,-.02),s.add(u);let y=new Ht([new A(0,.42,.42),new A(0,.46,.96),new A(0,.56,1.38),new A(0,.68,1.62)]),_=v(y,22,20,F=>.38*(1-.84*Math.pow(F,1.4)));s.add(new oe(_,l));let g=new Ht([new A(0,.44,-.46),new A(0,.56,-.92),new A(0,.78,-1.26),new A(0,1.04,-1.44)]),M=v(g,22,20,F=>.36*(1-.72*Math.pow(F,1.35)));s.add(new oe(M,l)),[-.46,.46].forEach((F,P)=>{let O=new oe(new Ne(.14,.2,1.22),l);O.position.set(F,.42,-.02),O.rotation.z=P===0?.22:-.22,s.add(O)});let b=new st({color:4528643,roughness:.68}),E=new oe(new Mt(.085,14,12),b);E.scale.set(1,.9,1.5),E.position.set(0,.69,1.63),E.rotation.x=-.35,s.add(E);let x=new Ht([new A(0,1.02,-1.43),new A(0,1.18,-1.52),new A(0,1.3,-1.56)]),L=v(x,10,12,F=>.11*(1-.35*F),1,1);s.add(new oe(L,b)),[-.44,.44].forEach(F=>{let P=new oe(new Ne(.055,.68,.14),Pt);P.position.set(F,.82,-1.08),s.add(P)});let C=new oe(new Ne(1.54,.075,.32),Pt);C.position.set(0,1.16,-1.1),s.add(C),s.add(Fs(.8,.36));let U=Bs(16436245);U.position.set(0,.48,-.08),s.add(U)}else{let v=new Mn({color:16777215,roughness:.07,metalness:.04,clearcoat:1,clearcoatRoughness:.04}),u=new st({color:16498468,metalness:.92,roughness:.16}),y=new Mn({color:3718648,roughness:.1,clearcoat:1,transparent:!0,opacity:.72}),_=new Mn({color:15792639,roughness:.18,clearcoat:.85,transparent:!0,opacity:.94}),g=[new he(0,.32),new he(.5,.33),new he(.6,.56),new he(.66,.88),new he(.73,.94),new he(.7,.98),new he(.6,.95),new he(.56,.86),new he(.47,.48),new he(0,.46)],M=new ri(g,32),b=new oe(M,v);b.scale.set(1,1,1.48),b.position.set(0,0,.02),s.add(b);let E=new an(.64,.024,10,32);E.rotateX(Math.PI/2);let x=new oe(E,u);x.scale.set(1,1.48,1),x.position.set(0,.74,.02),s.add(x);let L=new zt(.54,28);L.rotateX(-Math.PI/2);let C=new oe(L,y);C.scale.set(1,1,1.44),C.position.set(0,.78,.02),s.add(C);let U=new Mt(.13,12,10);[[-.24,.84,.48,1.1],[.26,.85,.42,.95],[0,.86,.56,1.2],[-.28,.84,-.36,1],[.28,.85,-.34,.9],[-.14,.88,.34,.75],[.16,.87,-.44,.8]].forEach(([j,ne,ve,R])=>{let w=new oe(U,_);w.position.set(j,ne,ve),w.scale.setScalar(R),s.add(w)});let F=new Ht([new A(0,.95,.96),new A(0,1.34,.96),new A(0,1.42,.76),new A(0,1.3,.66)]);s.add(new oe(new li(F,18,.036,10,!1),u));let P=new oe(new Zt(.13,.16,16),u);P.rotation.x=-Math.PI*.25,P.position.set(0,1.25,.63),s.add(P);let O=new st({color:16436245,roughness:.35}),X=new st({color:16347926,roughness:.4}),le=new Je,me=new oe(new Mt(.095,12,10),O);me.scale.set(.95,.82,1.2),le.add(me);let se=new oe(new Mt(.068,12,10),O);se.position.set(0,.095,.05),le.add(se);let Z=new oe(new Zt(.03,.06,8),X);Z.rotation.x=Math.PI/2,Z.position.set(0,.09,.12),le.add(Z),le.position.set(.38,1.03,.72),le.rotation.y=-.35,s.add(le),s.add(Fs(.86,.34));let ie=Bs(3718648);ie.position.set(0,.54,-.1),s.add(ie)}let c=new Zt(.18,.92,12);c.rotateX(-Math.PI/2);let h=new Ze({color:3718648}),p=new oe(c,h);p.position.set(-.3,.4,-1.96),p.visible=!1,s.add(p);let d=new oe(c,h);d.position.set(.3,.4,-1.96),d.visible=!1,s.add(d);let m=new oe(new Mt(1.78,18,14),new Ze({color:2282478,transparent:!0,opacity:.32,wireframe:!0}));m.position.y=.88,m.visible=!1,n.add(m);let f=new oe(new Mt(1.88,18,14),new Ze({color:6333946,transparent:!0,opacity:.45}));return f.position.y=1,f.visible=!1,n.add(f),{root:n,bodyGroup:s,wheels:o,flameL:p,flameR:d,flameMat:h,shieldMesh:m,bubbleMesh:f}}var Hs=class{constructor(e){this.canvas=e;let t=navigator.maxTouchPoints>0||window.innerWidth<=960;this.renderer=new On({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t?1.5:2)),this.renderer.outputColorSpace=ct,this.scene=new ii,this.camera=new ft(62,16/9,.5,450),this.worldGroup=new Je,this.scene.add(this.worldGroup),this.kartMeshes=new Map,this.itemBoxMeshes=[],this.hazardMeshes=new Map,this.projectileMeshes=new Map,this.sparkPool=[],this.skidPool=[],this.skidCursor=0,this.camPos=new A(0,6,12),this.camLook=new A(0,1,0),this.currentFov=62,this._setupLights(),this._initSparkPool(),this._initSkidPool(),this.resize()}_setupLights(){this.hemiLight=new Cs(16777215,3359061,1.25),this.scene.add(this.hemiLight),this.dirLight=new on(16776171,1.45),this.dirLight.position.set(60,110,45),this.scene.add(this.dirLight),this.rimLight=new on(9684477,.55),this.rimLight.position.set(-50,40,-60),this.scene.add(this.rimLight)}_initSparkPool(){let e=new Mt(.16,6,6);for(let t=0;t<40;t++){let n=new Ze({color:16498468,transparent:!0,opacity:.9}),i=new oe(e,n);i.visible=!1,this.scene.add(i),this.sparkPool.push({mesh:i,life:0,vx:0,vy:0,vz:0})}}_initSkidPool(){let e=new sn(.28,1.15);e.rotateX(-Math.PI/2);let t=new Ze({color:593174,transparent:!0,opacity:.48,depthWrite:!1});for(let n=0;n<180;n++){let i=new oe(e,t);i.visible=!1,this.scene.add(i),this.skidPool.push({mesh:i,life:0})}}spawnSkidPair(e){let t=e.yaw+(e.slipAngle||0),n=Math.sin(t),i=Math.cos(t),s=Math.cos(t),a=-Math.sin(t),o=e.moveYaw!==void 0?e.moveYaw:e.yaw;for(let l of[-.72,.72]){let c=this.skidPool[this.skidCursor];this.skidCursor=(this.skidCursor+1)%this.skidPool.length,c.mesh.position.set(e.pos.x-n*.95+s*l,e.pos.y+.045,e.pos.z-i*.95+a*l),c.mesh.rotation.y=o,c.mesh.visible=!0,c.life=2.6}}spawnSpark(e,t){for(let n of this.sparkPool)if(n.life<=0){n.life=.28,n.mesh.position.copy(e),n.mesh.material.color.setHex(t),n.mesh.visible=!0,n.vx=(Math.random()-.5)*6,n.vy=2+Math.random()*4,n.vz=(Math.random()-.5)*6;break}}resize(){let e=this.canvas.clientWidth||window.innerWidth||800,t=this.canvas.clientHeight||window.innerHeight||450;this.renderer.setSize(e,t,!1),this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix()}clearWorld(){for(;this.worldGroup.children.length>0;){let e=this.worldGroup.children[0];this.worldGroup.remove(e)}this.kartMeshes.clear(),this.itemBoxMeshes=[],this.hazardMeshes.forEach(e=>this.scene.remove(e)),this.hazardMeshes.clear(),this.projectileMeshes.forEach(e=>this.scene.remove(e)),this.projectileMeshes.clear()}buildTrackScene(e,t){this.clearWorld();let n=e.cfg;this.scene.background=new Ue(n.skyColor),this.scene.fog=new Ms(n.fogColor,n.fogNear,n.fogFar);let i=new sn(900,900),s=new Ze({color:n.waterColor}),a=new oe(i,s);a.rotation.x=-Math.PI/2,a.position.y=-1.6,this.worldGroup.add(a);let o=(e.bounds.minX+e.bounds.maxX)*.5,l=(e.bounds.minZ+e.bounds.maxZ)*.5,c=Math.max(220,Math.max(e.bounds.spanX,e.bounds.spanZ)*.65),h=new zt(c,48),p=new it({color:n.groundColor}),d=new oe(h,p);if(d.rotation.x=-Math.PI/2,d.position.set(o,-.35,l),this.worldGroup.add(d),this._buildRoadRibbon(e),this._buildElevatedSupports(e),(e.shortcuts||n.shortcuts||[]).forEach(f=>this._buildShortcutBridge(e,f)),this._buildStartGantry(e),e.boostPads.forEach(f=>{let v=new sn(5.2,6.5),u=new Ze({color:2282478,side:bn}),y=new oe(v,u);y.position.copy(f.pos),y.position.y+=.07,y.rotation.x=-Math.PI/2,y.rotation.z=-Math.atan2(f.tangent.x,f.tangent.z),this.worldGroup.add(y)}),t==="item"){let f=new Ne(1.45,1.45,1.45);e.itemBoxes.forEach(v=>{let u=new Rs({color:16498468,emissive:16096779,emissiveIntensity:.5,transparent:!0,opacity:.92}),y=new oe(f,u);y.position.copy(v.pos),this.worldGroup.add(y),this.itemBoxMeshes.push({data:v,mesh:y})})}this._buildScenery(e)}_buildShortcutBridge(e,t){let n=e.cfg.id,i=t.start.distanceTo(t.end);if(i<1)return;let s=t.start.clone().add(t.end).multiplyScalar(.5),a=Math.atan2(t.end.x-t.start.x,t.end.z-t.start.z),o=n==="coral"?{deck:11817737,rail:3718648,post:16707722,strip:2282478}:n==="volcano"?{deck:2696484,rail:16347926,post:4472892,strip:16498468}:n==="sakura"?{deck:5722958,rail:16020150,post:16707722,strip:16361684}:{deck:988970,rail:2282478,post:15235577,strip:15235577},l=new Je;l.position.copy(s),l.rotation.y=a;let c=new Ne(t.width,.42,i),h=new it({color:o.deck}),p=new oe(c,h);p.position.y=-.18,l.add(p);let d=new Ne(.26,.42,i),m=new Ze({color:o.rail});for(let M of[-1,1]){let b=new oe(d,m);b.position.set(M*(t.width*.5-.14),.18,0),l.add(b)}let f=Math.max(2,Math.floor(i/14)),v=new sn(t.width*.48,3.2),u=new Ze({color:o.strip,side:bn});for(let M=0;M<f;M++){let b=-i*.38+M/Math.max(1,f-1)*(i*.76),E=new oe(v,u);E.rotation.x=-Math.PI/2,E.position.set(0,.05,b),l.add(E)}let y=Math.max(2,Math.floor(i/20)),_=new Ne(t.width*.72,.7,1.1),g=new it({color:o.post});for(let M=0;M<y;M++){let b=-i*.36+M/Math.max(1,y-1)*(i*.72),E=new oe(_,g);E.position.set(0,-.52,b),l.add(E)}this.worldGroup.add(l)}_buildRoadRibbon(e){let t=e.samples,n=t.length,i=e.cfg,s=[],a=[],o=[],l=[],c=[],h=new Ue(i.shoulderColorA),p=new Ue(i.shoulderColorB);for(let u=0;u<=n;u++){let y=t[u%n],_=y.halfWidth,g=_+1.1,M=y.point.clone().addScaledVector(y.normal,-_),b=y.point.clone().addScaledVector(y.normal,_);s.push(M.x,M.y+.02,M.z),s.push(b.x,b.y+.02,b.z);let E=y.point.clone().addScaledVector(y.normal,-g),x=y.point.clone().addScaledVector(y.normal,g);o.push(E.x,E.y-.02,E.z),o.push(x.x,x.y-.02,x.z);let L=Math.floor(u/4)%2===0?h:p;if(l.push(L.r,L.g,L.b,L.r,L.g,L.b),u<n){let C=u*2;a.push(C,C+1,C+2,C+1,C+3,C+2),c.push(C,C+1,C+2,C+1,C+3,C+2)}}let d=new Ye;d.setAttribute("position",new De(s,3)),d.setIndex(a),d.computeVertexNormals();let m=new it({color:i.roadColor,side:bn});this.worldGroup.add(new oe(d,m));let f=new Ye;f.setAttribute("position",new De(o,3)),f.setAttribute("color",new De(l,3)),f.setIndex(c),f.computeVertexNormals();let v=new it({vertexColors:!0,side:bn});this.worldGroup.add(new oe(f,v))}_buildElevatedSupports(e){let t=e.samples,n=t.length,i=e.cfg,s=[],a=[],o=[],l=[],c=[],h=[],p=(f,v,u,y,_,g)=>{let M=f.length/3;f.push(u.x,u.y,u.z,y.x,y.y,y.z,_.x,_.y,_.z,g.x,g.y,g.z),v.push(M,M+1,M+2,M+1,M+3,M+2)};for(let f=0;f<n;f++){let v=t[f],u=t[(f+1)%n],y=Math.max(v.point.y,u.point.y);if(y<=.22)continue;let _=v.halfWidth+1.1,g=u.halfWidth+1.1,M=v.point.clone().addScaledVector(v.normal,-_);M.y-=.02;let b=v.point.clone().addScaledVector(v.normal,_);b.y-=.02;let E=u.point.clone().addScaledVector(u.normal,-g);E.y-=.02;let x=u.point.clone().addScaledVector(u.normal,g);if(x.y-=.02,y<2.4){let L=_+Math.max(1.8,v.point.y*1.35),C=g+Math.max(1.8,u.point.y*1.35),U=v.point.clone().addScaledVector(v.normal,-L);U.y=-.45;let F=v.point.clone().addScaledVector(v.normal,L);F.y=-.45;let P=u.point.clone().addScaledVector(u.normal,-C);P.y=-.45;let O=u.point.clone().addScaledVector(u.normal,C);O.y=-.45,p(s,a,M,U,E,P),p(s,a,F,b,O,x)}else{let C=M.clone();C.y-=.9;let U=b.clone();U.y-=.9;let F=E.clone();F.y-=.9;let P=x.clone();P.y-=.9,p(o,l,M,C,E,F),p(o,l,U,b,P,x),p(o,l,C,U,F,P);let O=M.clone();O.y+=.45;let X=b.clone();X.y+=.45;let le=E.clone();le.y+=.45;let me=x.clone();me.y+=.45,p(c,h,O,M,le,E),p(c,h,b,X,x,me)}}if(s.length>0){let f=new Ye;f.setAttribute("position",new De(s,3)),f.setIndex(a),f.computeVertexNormals();let v=new it({color:i.groundColor,side:bn});this.worldGroup.add(new oe(f,v))}if(o.length>0){let f=new Ye;f.setAttribute("position",new De(o,3)),f.setIndex(l),f.computeVertexNormals();let v=new it({color:i.id==="neon"?1976635:i.id==="volcano"?4472892:9741240,side:bn});this.worldGroup.add(new oe(f,v))}if(c.length>0){let f=new Ye;f.setAttribute("position",new De(c,3)),f.setIndex(h),f.computeVertexNormals();let v=new it({color:i.shoulderColorA,side:bn});this.worldGroup.add(new oe(f,v))}let d=new it({color:i.id==="neon"?3359061:i.id==="volcano"?2696484:13358561}),m=new it({color:4674921});for(let f=0;f<n;f+=24){let v=t[f];if(v.point.y<2.4)continue;let u=!1;for(let F=0;F<n;F+=4){if(Math.min(Math.abs(f-F),n-Math.abs(f-F))<40)continue;let P=t[F];if(P.point.y>=v.point.y-1.5)continue;let O=v.point.x-P.point.x,X=v.point.z-P.point.z;if(O*O+X*X<(P.halfWidth+4)**2){u=!0;break}}if(u)continue;let y=Math.atan2(v.tangent.x,v.tangent.z),_=new Je;_.position.set(v.point.x,0,v.point.z),_.rotation.y=y;let g=v.point.y-.9,M=new Ne(v.halfWidth*1.5,.7,1.8),b=new oe(M,d);b.position.y=g-.35,_.add(b);let E=Math.max(1,g-.35+.5),x=new Ne(1.9,E,1.6),L=new oe(x,d);L.position.y=-.5+E*.5,_.add(L);let C=new Ne(3.1,.7,2.8),U=new oe(C,m);U.position.y=-.25,_.add(U),this.worldGroup.add(_)}}_buildStartGantry(e){let t=e.samples[0],n=Math.atan2(t.tangent.x,t.tangent.z),i=new Je;i.position.copy(t.point),i.rotation.y=n;let s=t.halfWidth+.8,a=new Ne(.9,6.2,.9),o=new it({color:16317180}),l=new oe(a,o);l.position.set(-s,3.1,0),i.add(l);let c=new oe(a,o);c.position.set(s,3.1,0),i.add(c);let h=new Ne(s*2+1.2,1.4,.7),p=new it({color:15680580}),d=new oe(h,p);d.position.set(0,6,0),i.add(d);let m=new sn(t.halfWidth*1.9,2.2),f=new Ze({color:16317180,side:bn}),v=new oe(m,f);v.rotation.x=-Math.PI/2,v.position.y=.05,i.add(v),this.worldGroup.add(i)}_buildScenery(e){let t=e.cfg.id,n=t==="coral",i=t==="sakura",s=t==="neon",a=new nt(.28,.45,5.2,6),o=new it({color:i?6044193:9584654}),l=new Zt(2.6,1.6,6),c=new it({color:1483594}),h=new Vi(2.4,0),p=new it({color:16020150}),d=new it({color:16502760}),m=new Vi(2.8,0),f=new it({color:n?16478597:i?9741240:1841431}),v=new Ze({color:16347926}),u=new Ze({color:2282478}),y=new Ze({color:15235577}),_=new Ne(3.2,12,3.2),g=new it({color:1976635});for(let M=0;M<e.sampleCount;M+=18){let b=e.samples[M],E=M%36===0?1:-1,x=b.halfWidth+5.5+M%5,L=b.point.clone().addScaledVector(b.normal,E*x),C=e.projectPoint(L.x,L.z);if(!(Math.abs(C.lateral)<C.halfWidth+3.5))if(n){let U=new Je;U.position.set(L.x,-.3,L.z);let F=new oe(a,o);F.position.y=2.6,F.rotation.z=E*.12,U.add(F);let P=new oe(l,c);if(P.position.set(E*-.3,5.4,0),U.add(P),this.worldGroup.add(U),M%54===0){let O=new oe(m,f);O.position.set(L.x+E*3.5,.2,L.z),O.scale.set(.7,.9,.7),this.worldGroup.add(O)}}else if(i){let U=new Je;U.position.set(L.x,-.3,L.z);let F=new oe(a,o);F.position.y=2.4,F.rotation.z=E*.08,U.add(F);let P=new oe(h,M%36===0?p:d);if(P.position.set(0,5.2,0),P.scale.set(1.2,.85,1.2),U.add(P),this.worldGroup.add(U),M%54===0){let O=new oe(m,f);O.position.set(L.x+E*2.8,.4,L.z),O.scale.set(.45,.8,.45),this.worldGroup.add(O)}}else if(s){let U=new Je,F=.8+M%4*.45;U.position.set(L.x,5*F-.5,L.z);let P=new oe(_,g);P.scale.y=F,U.add(P);let O=new oe(new Ne(3.35,.45,3.35),M%36===0?u:y);O.position.y=3.5*F,U.add(O),this.worldGroup.add(U)}else{let U=new oe(m,f);if(U.position.set(L.x,1.4,L.z),U.scale.set(1.1,2.2+M%3*.6,1.1),this.worldGroup.add(U),M%36===0){let F=new oe(new zt(4.2,10),v);F.rotation.x=-Math.PI/2,F.position.set(L.x+E*4.5,-.25,L.z),this.worldGroup.add(F)}}}}_createKartMesh(e){let t=Er(e.kartId||"formula",e.color);return this.worldGroup.add(t.root),t}syncAndRender(e,t,n,i,s){for(let a of e){let o=this.kartMeshes.get(a.id);o||(o=this._createKartMesh(a),this.kartMeshes.set(a.id,o)),o.root.position.copy(a.pos),o.root.rotation.y=a.yaw,o.bodyGroup.rotation.y=a.slipAngle,o.bodyGroup.rotation.z=a.isDrifting?a.driftDir*-.09:a.steerInput*-.05;for(let c of o.wheels)c.isFront&&(c.pivot.rotation.y=-a.wheelSteer),c.wMesh.rotation.x=a.wheelSpin;let l=a.nitroTimer>0||a.miniTurboTimer>0||a.boostPadTimer>0;if(o.flameL.visible=l,o.flameR.visible=l,l){let c=.85+Math.sin(s*36)*.25;o.flameMat.color.setHex(a.nitroTimer>0?3718648:16347926),o.flameL.scale.set(1,1,c),o.flameR.scale.set(1,1,c)}if(a.isDrifting&&a.grounded&&(Math.random()<.72&&this.spawnSkidPair(a),Math.random()<.7)){let c=a.driftCharge>.7?3718648:a.driftCharge>.3?16347926:16707722,h=new A(-Math.sin(a.yaw)*1.1,.25,-Math.cos(a.yaw)*1.1);this.spawnSpark(a.pos.clone().add(h),c)}o.shieldMesh.visible=a.shieldTimer>0,a.shieldTimer>0&&(o.shieldMesh.rotation.y+=i*2.2),o.bubbleMesh.visible=a.bubbleTimer>0,a.bubbleTimer>0?o.bodyGroup.position.y=Math.sin(s*8)*.22+.35:o.bodyGroup.position.y=0}for(let a of this.itemBoxMeshes)a.mesh.visible=a.data.active,a.data.active&&(a.mesh.rotation.y+=i*2.2,a.mesh.rotation.x+=i*1.1,a.mesh.position.y=a.data.pos.y+Math.sin(s*3.5+a.data.s*10)*.2);for(let a of this.sparkPool)a.life>0&&(a.life-=i,a.mesh.position.x+=a.vx*i,a.mesh.position.y+=a.vy*i,a.mesh.position.z+=a.vz*i,a.vy-=14*i,a.life<=0&&(a.mesh.visible=!1));for(let a of this.skidPool)a.life>0&&(a.life-=i,a.life<=0&&(a.mesh.visible=!1));if(this._syncDynamicEntities(n),t){let a=t.moveYaw!==void 0?t.moveYaw:t.yaw,o=t.yaw-a;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;let l=a+o*.32,c=Math.sin(l),h=Math.cos(l),p=7.4,d=3.6,m=new A(t.pos.x-c*p,t.pos.y+d,t.pos.z-h*p),f=new A(t.pos.x+c*6,t.pos.y+1.2,t.pos.z+h*6);this.camPos.lerp(m,Math.min(1,i*10)),this.camLook.lerp(f,Math.min(1,i*14)),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLook);let v=t.nitroTimer>0?74:t.miniTurboTimer>0||t.boostPadTimer>0?68:62;this.currentFov=gt.lerp(this.currentFov,v,Math.min(1,i*8)),Math.abs(this.camera.fov-this.currentFov)>.05&&(this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix())}this.renderer.render(this.scene,this.camera)}_syncDynamicEntities(e){if(!e)return;let t=new Set(e.hazards.map(i=>i.id));for(let[i,s]of this.hazardMeshes.entries())t.has(i)||(this.scene.remove(s),this.hazardMeshes.delete(i));for(let i of e.hazards)if(!this.hazardMeshes.has(i.id)){let s=new oe(new Zt(.55,.9,8),new it({color:16436245}));s.position.copy(i.pos),this.scene.add(s),this.hazardMeshes.set(i.id,s)}let n=new Set(e.projectiles.map(i=>i.id));for(let[i,s]of this.projectileMeshes.entries())n.has(i)||(this.scene.remove(s),this.projectileMeshes.delete(i));for(let i of e.projectiles){let s=this.projectileMeshes.get(i.id);if(!s){let a=new Zt(.45,1.4,8);a.rotateX(Math.PI/2),s=new oe(a,new Ze({color:15680580})),this.scene.add(s),this.projectileMeshes.set(i.id,s)}s.position.copy(i.pos),s.rotation.y=i.yaw}}};var Ad="https://playground-e67f0-default-rtdb.asia-southeast1.firebasedatabase.app";function Rd(){let r=[window.TOWER_RTDB_URL,window.firebaseConfig&&window.firebaseConfig.databaseURL,(()=>{try{return localStorage.getItem("tower_rtdb_url")||""}catch{return""}})(),Ad];for(let e of r)if(typeof e=="string"&&/^https:\/\/.+\.firebaseio\.com|^https:\/\/.+\.firebasedatabase\.app/i.test(e.trim()))return e.trim().replace(/\/+$/,"");return""}var zs=class{constructor(){this.rtdbUrl=Rd(),this.isRtdbReady=!!this.rtdbUrl,this.roomCode="",this.playerId="",this.isHost=!1,this.roomData=null,this.pollTimer=null,this.raceSyncTimer=null,this.racePollTimer=null,this.onRoomUpdate=null,this.onRemoteRaceUpdate=null,this._pushBusy=!1,this._pollBusy=!1,this.bc=null;try{typeof BroadcastChannel<"u"&&(this.bc=new BroadcastChannel("tower_kart_rooms_v1"),this.bc.onmessage=e=>{let t=e&&e.data;!t||!this.roomCode||t.roomCode!==this.roomCode||(t.type==="ROOM_STATE"&&t.roomData?(this.roomData=t.roomData,this.onRoomUpdate&&this.onRoomUpdate(this.roomData)):t.type==="RACE_STATE"&&this.onRemoteRaceUpdate&&this.onRemoteRaceUpdate({players:t.players||null,ai:t.ai||null}))})}catch{}}genRoomCode(){return String(Math.floor(1e5+Math.random()*9e5))}async _rtdbPut(e,t){if(!this.rtdbUrl)return null;let n=await fetch(`${this.rtdbUrl}/${e}.json`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(!n.ok)throw new Error(`RTDB PUT ${n.status}`);return n.json()}async _rtdbPatch(e,t){if(!this.rtdbUrl)return null;let n=await fetch(`${this.rtdbUrl}/${e}.json`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(!n.ok)throw new Error(`RTDB PATCH ${n.status}`);return n.json()}async _rtdbGet(e){if(!this.rtdbUrl)return null;let t=await fetch(`${this.rtdbUrl}/${e}.json`);return t.ok?t.json():null}async createRoom({hostId:e,hostName:t,kartId:n="formula",trackId:i,mode:s,entryFee:a,aiCount:o=0}){this.cleanup();let l=this.genRoomCode();this.roomCode=l,this.playerId=e,this.isHost=!0;let c=Date.now();if(this.roomData={code:l,hostId:e,trackId:i,mode:s,entryFee:a,status:"waiting",aiCount:o,createdAt:c,updatedAt:c,players:{[e]:{id:e,name:t,kartId:n,ready:!0,isHost:!0,joinedAt:c}}},this.isRtdbReady)try{await this._rtdbPut(`kartRooms/${l}`,this.roomData),this._startPolling()}catch{this.isRtdbReady=!1}return this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData),this.roomData}async joinRoom(e,{playerId:t,playerName:n,kartId:i="formula"}){let s=String(e||"").trim();if(!/^\d{6}$/.test(s))return{ok:!1,error:"\u8ACB\u8F38\u5165 6 \u4F4D\u6578\u623F\u865F"};if(this.cleanup(),this.roomCode=s,this.playerId=t,this.isHost=!1,this.isRtdbReady)try{let o=await this._rtdbGet(`kartRooms/${s}`);if(!o||!o.code)return{ok:!1,error:"\u627E\u4E0D\u5230\u8A72\u623F\u9593\u6216\u5DF2\u7D50\u675F"};let l=o.players||{};if(!l[t]&&Object.keys(l).length>=10)return{ok:!1,error:"\u623F\u9593\u5DF2\u6EFF\uFF08\u4E0A\u9650 10 \u4EBA\uFF09"};let c=Date.now(),h={id:t,name:n,kartId:i,ready:!0,isHost:!1,joinedAt:c};return await this._rtdbPut(`kartRooms/${s}/players/${t}`,h),o.players=o.players||{},o.players[t]=h,this.roomData=o,this._startPolling(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData),{ok:!0,room:this.roomData}}catch{return{ok:!1,error:"\u9023\u7DDA\u5931\u6557\uFF0C\u5DF2\u5207\u63DB\u55AE\u4EBA AI \u6A21\u5F0F"}}let a=Date.now();return this.isHost=!0,this.roomData={code:s,hostId:t,trackId:"coral",mode:"speed",entryFee:0,status:"waiting",aiCount:0,createdAt:a,updatedAt:a,players:{[t]:{id:t,name:n,ready:!0,isHost:!0,joinedAt:a}}},this.onRoomUpdate&&this.onRoomUpdate(this.roomData),{ok:!0,room:this.roomData,fallbackSolo:!0}}async updateRoomConfig(e){if(this.roomData){if(Object.assign(this.roomData,e,{updatedAt:Date.now()}),this.isRtdbReady&&this.roomCode)try{await this._rtdbPatch(`kartRooms/${this.roomCode}`,e)}catch{}this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData)}}async updatePlayerKart(e){if(!(!this.roomData||!this.playerId)){if(this.roomData.players&&this.roomData.players[this.playerId]&&(this.roomData.players[this.playerId].kartId=e),this.isRtdbReady&&this.roomCode)try{await this._rtdbPatch(`kartRooms/${this.roomCode}/players/${this.playerId}`,{kartId:e})}catch{}this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData)}}async fillAI(e=9){await this.updateRoomConfig({aiCount:Math.max(0,Math.min(9,e))})}async startRace(){if(this.isRtdbReady&&this.roomCode)try{await this._rtdbPut(`kartRooms/${this.roomCode}/raceState`,null),await this._rtdbPut(`kartRooms/${this.roomCode}/aiState`,null)}catch{}await this.updateRoomConfig({status:"racing",startedAt:Date.now()})}async resetRoomToWaiting(){this.stopRaceSync(),this.roomData&&await this.updateRoomConfig({status:"waiting"})}startRaceSync(e,t){if(this.stopRaceSync(),this.onRemoteRaceUpdate=t,!this.roomCode||!this.playerId)return;this._ssePlayers={},this._sseAi={};let n=!1,i=(l,c,h,p)=>{let d=String(c||"/").replace(/^\/+|\/+$/g,"");if(!d){p&&h&&typeof h=="object"?Object.assign(l,h):(Object.keys(l).forEach(v=>delete l[v]),h&&typeof h=="object"&&Object.assign(l,h));return}let m=d.split("/"),f=m[0];m.length===1?h===null?delete l[f]:p&&h&&typeof h=="object"&&l[f]&&typeof l[f]=="object"?Object.assign(l[f],h):l[f]=h:m.length>=2&&((!l[f]||typeof l[f]!="object")&&(l[f]={}),h===null?delete l[f][m[1]]:l[f][m[1]]=h)},s=(l,c,h)=>{if(typeof EventSource>"u"||!this.isRtdbReady)return null;try{let p=new EventSource(`${this.rtdbUrl}/kartRooms/${this.roomCode}/${l}.json`),d=(m,f)=>{try{let v=JSON.parse(m.data);if(!v||typeof v!="object")return;i(c,v.path,v.data,f),n=!0,this.onRemoteRaceUpdate&&this.onRemoteRaceUpdate(h?{players:null,ai:c}:{players:c,ai:null})}catch{}};return p.addEventListener("put",m=>d(m,!1)),p.addEventListener("patch",m=>d(m,!0)),p.onerror=()=>{n=!1},p}catch{return null}};this.isRtdbReady&&(this._raceEs=s("raceState",this._ssePlayers,!1),this.isHost||(this._aiEs=s("aiState",this._sseAi,!0)));let a=async()=>{if(!this.roomCode||!this.playerId||this._pushBusy)return;let l=e?e():null;if(l){if(this.bc)try{this.bc.postMessage({type:"RACE_STATE",roomCode:this.roomCode,players:{[this.playerId]:l.player},ai:this.isHost&&l.ai?l.ai:null})}catch{}if(this.isRtdbReady){this._pushBusy=!0;try{await this._rtdbPut(`kartRooms/${this.roomCode}/raceState/${this.playerId}`,l.player),this.isHost&&l.ai&&await this._rtdbPut(`kartRooms/${this.roomCode}/aiState`,l.ai)}catch{}finally{this._pushBusy=!1}}}},o=async()=>{if(!(!this.roomCode||!this.isRtdbReady||this._pollBusy||n)){this._pollBusy=!0;try{let[l,c]=await Promise.all([this._rtdbGet(`kartRooms/${this.roomCode}/raceState`),this.isHost?Promise.resolve(null):this._rtdbGet(`kartRooms/${this.roomCode}/aiState`)]);this.onRemoteRaceUpdate&&(l||c)&&this.onRemoteRaceUpdate({players:l||null,ai:c||null})}catch{}finally{this._pollBusy=!1}}};this.raceSyncTimer=setInterval(a,65),this.isRtdbReady&&(this.racePollTimer=setInterval(o,350))}stopRaceSync(){if(this._raceEs){try{this._raceEs.close()}catch{}this._raceEs=null}if(this._aiEs){try{this._aiEs.close()}catch{}this._aiEs=null}this.raceSyncTimer&&(clearInterval(this.raceSyncTimer),this.raceSyncTimer=null),this.racePollTimer&&(clearInterval(this.racePollTimer),this.racePollTimer=null),this.onRemoteRaceUpdate=null,this._pushBusy=!1,this._pollBusy=!1}async leaveRoom(){let e=this.roomCode,t=this.playerId;if(this.isRtdbReady&&e&&t)try{await this._rtdbPut(`kartRooms/${e}/players/${t}`,null)}catch{}this.cleanup()}_broadcastLocal(){if(this.bc&&this.roomData)try{this.bc.postMessage({type:"ROOM_STATE",roomCode:this.roomCode,roomData:this.roomData})}catch{}}_startPolling(){this.pollTimer&&clearInterval(this.pollTimer),!(!this.isRtdbReady||!this.roomCode)&&(this.pollTimer=setInterval(async()=>{if(this.roomCode)try{let e=await this._rtdbGet(`kartRooms/${this.roomCode}`);e&&(this.roomData=e,this.onRoomUpdate&&this.onRoomUpdate(this.roomData))}catch{}},1500))}cleanup(){this.stopRaceSync(),this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null),this.roomCode="",this.playerId="",this.isHost=!1,this.roomData=null}};var No=class{constructor(){this.ctx=null;try{this.muted=localStorage.getItem("tower_kart_muted")==="1"}catch{this.muted=!1}}ensureCtx(){if(this.muted)return null;if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}setMuted(e){this.muted=!!e;try{localStorage.setItem("tower_kart_muted",this.muted?"1":"0")}catch{}}tone(e,t=.08,n="sine",i=.12,s=0,a=null){let o=this.ensureCtx();if(!o)return;let l=o.currentTime+s,c=o.createOscillator(),h=o.createGain();c.type=n,c.frequency.setValueAtTime(e,l),a!==null&&c.frequency.exponentialRampToValueAtTime(Math.max(20,a),l+t),h.gain.setValueAtTime(i,l),h.gain.exponentialRampToValueAtTime(.001,l+t),c.connect(h),h.connect(o.destination),c.start(l),c.stop(l+t+.02)}countdown(e=!1){e?this.tone(880,.28,"triangle",.18,0,1174):this.tone(440,.14,"sine",.14)}driftTick(){this.tone(240+Math.random()*80,.04,"sawtooth",.03)}miniTurbo(){this.tone(360,.18,"sawtooth",.12,0,720),this.tone(540,.14,"triangle",.1,.03,960)}nitro(){this.tone(280,.35,"sawtooth",.14,0,920),this.tone(420,.35,"triangle",.12,.04,1280)}boostPad(){this.tone(520,.2,"triangle",.14,0,1040)}itemPickup(){this.tone(587,.07,"sine",.12,0),this.tone(880,.12,"sine",.12,.06)}itemUse(){this.tone(660,.1,"triangle",.12,0,440)}hit(){this.tone(180,.25,"sawtooth",.16,0,65)}shieldBlock(){this.tone(740,.12,"sine",.14,0,1100)}lap(){this.tone(523,.1,"triangle",.14,0),this.tone(659,.1,"triangle",.14,.08),this.tone(784,.18,"triangle",.16,.16)}finish(e=1){e===1?[523,659,784,1046].forEach((t,n)=>{this.tone(t,.22,"triangle",.15,n*.09)}):[440,523,659].forEach((t,n)=>{this.tone(t,.18,"sine",.12,n*.1)})}},rt=new No;(function(){"use strict";function r(D,I=""){try{return localStorage.getItem(D)||I}catch{return I}}function e(D,I){try{localStorage.setItem(D,I)}catch{}}function t(){let D=new Date;return`${String(D.getHours()).padStart(2,"0")}:${String(D.getMinutes()).padStart(2,"0")}`}function n(D){let I=Math.max(0,Math.floor(D)),J=Math.floor(I/6e4),de=Math.floor(I%6e4/1e3),Ae=Math.floor(I%1e3/10);return`${String(J).padStart(2,"0")}:${String(de).padStart(2,"0")}.${String(Ae).padStart(2,"0")}`}function i(D){return D===1?"1st":D===2?"2nd":D===3?"3rd":`${D}th`}let s={id:r("tower_guest_id","")||`guest_${Math.random().toString(36).slice(2,8)}`,towerPlayerId:r("tower_active_auth_id",""),isAuthenticated:!1,nickname:"\u9B3C\u5CF6\u8ECA\u624B",coins:500,logs:[],ownedKarts:["formula"]};e("tower_guest_id",s.id);function a(){return s.towerPlayerId?`tower_profile_mirror_v1_${s.towerPlayerId}`:`tower_guest_mirror_v1_${s.id}`}function o(D){let I=Lt(D);return I.price<=0?!0:Array.isArray(s.ownedKarts)&&s.ownedKarts.includes(I.id)}function l(D){let I=new Set(["formula"]);Array.isArray(D)&&D.forEach(J=>{typeof J=="string"&&J.startsWith("kart_")&&I.add(J.slice(5))}),s.ownedKarts=Array.from(I)}function c(){try{let D=r(a(),"");if(D){let I=JSON.parse(D);I.nickname&&(s.nickname=String(I.nickname).slice(0,12)),Number.isFinite(Number(I.coins))&&(s.coins=Math.max(0,Math.round(Number(I.coins)))),Array.isArray(I.logs)&&(s.logs=I.logs.slice(0,30)),Array.isArray(I.ownedKarts)&&(s.ownedKarts=Array.from(new Set(["formula",...I.ownedKarts])))}}catch{}U(),z()}function h(){e(a(),JSON.stringify({nickname:s.nickname,coins:s.coins,logs:s.logs.slice(0,30),ownedKarts:s.ownedKarts}))}function p(D=!0){h(),U();try{window.parent&&window.parent!==window&&window.parent.postMessage({type:"TOWER_CHILD_PROFILE_SYNC",coins:s.coins,nickname:s.nickname,logs:s.logs,persistCloud:D,fromAuth:s.isAuthenticated,expectedPlayerId:s.towerPlayerId||""},"*")}catch{}}function d(D,I){let J=Math.round(Number(D)||0);s.coins=Math.max(0,s.coins+J),s.logs.unshift({floor:"5F",reason:I,delta:J,time:t()}),s.logs=s.logs.slice(0,30),p(!0)}function m(D){try{if(window.parent&&window.parent!==window)return window.parent.postMessage(D,"*"),!0}catch{}return!1}function f(D="lobby",I="",J=0){m({type:"TOWER_CHILD_PRESENCE_UPDATE",floor:"5F",gameName:"\u9B3C\u5CF6\u5361\u4E01\u8ECA",status:D,roomCode:I,entryFee:J})}let v=10,u={view:"lobby",trackId:"coral",mode:"speed",kartId:Lt(r("tower_kart_selected_id","formula")).id,entryFee:0,aiCount:0,autoMiniTurbo:r("tower_kart_auto_mt","0")==="1"},y=new zs,_=null,g=null,M=0,b={left:!1,right:!1,touchSteer:0,drift:!1,brake:!1};function E(){if(b.touchSteer!==0)return b.touchSteer;let D=0;return b.left&&(D-=1),b.right&&(D+=1),D}let x=D=>document.getElementById(D),L=null;function C(D){let I=x("kartToast");I&&(I.textContent=D,I.classList.add("show"),L&&clearTimeout(L),L=setTimeout(()=>I.classList.remove("show"),2e3))}function U(){let D=x("lobbyCoinValue"),I=x("lobbyNickValue");D&&(D.textContent=String(s.coins)),I&&(I.textContent=s.nickname||"\u9B3C\u5CF6\u8ECA\u624B")}function F(){let D=x("rtdbStatusBadge");D&&(y.isRtdbReady?(D.textContent="\u{1F310} \u96F2\u7AEF\u9023\u7DDA\u623F\u9593\u5C31\u7DD2",D.className="rtdb-badge online"):(D.textContent="\u{1F916} \u55AE\u4EBA / AI \u6A21\u5F0F\uFF08RTDB \u672A\u8A2D\u5B9A\uFF09",D.className="rtdb-badge fallback"))}let P={kart:"kartPickerModal",track:"trackPickerModal",mode:"modePickerModal",bet:"betPickerModal",join:"joinRoomModal"};function O(){let D=Lt(u.kartId),I=Bn[u.trackId]||Bn.coral;x("summaryKartName")&&(x("summaryKartName").textContent=`${D.icon} ${D.name}`),x("summaryTrackName")&&(x("summaryTrackName").textContent=`${I.icon} ${I.name}`),x("summaryModeName")&&(x("summaryModeName").textContent=u.mode==="item"?"\u{1F381} \u9053\u5177\u8CFD":"\u26A1 \u7AF6\u901F\u8CFD"),x("summaryFeeName")&&(x("summaryFeeName").textContent=u.entryFee>0?`\u{1FA99} ${u.entryFee}`:"\u514D\u8CBB\u7DF4\u8ECA")}function X(D){if((D==="track"||D==="mode"||D==="bet")&&y.roomData&&!y.isHost){C("\u26A0\uFE0F \u50C5\u623F\u4E3B\u53EF\u8ABF\u6574\u8CFD\u9053\u3001\u6A21\u5F0F\u8207\u8CED\u91D1");return}let I=P[D];if(!I)return;let J=x(I);J&&(J.classList.add("open"),D==="track"&&requestAnimationFrame(()=>Ki()))}function le(D){if(!D){Object.values(P).forEach(J=>x(J)?.classList.remove("open"));return}let I=P[D];I&&x(I)?.classList.remove("open")}function me(){document.querySelectorAll("[data-track]").forEach(D=>{D.classList.toggle("active",D.getAttribute("data-track")===u.trackId)}),document.querySelectorAll("[data-mode]").forEach(D=>{D.classList.toggle("active",D.getAttribute("data-mode")===u.mode)}),document.querySelectorAll("[data-fee]").forEach(D=>{D.classList.toggle("active",Number(D.getAttribute("data-fee"))===u.entryFee)})}let se=new Map,Z=null,ie=null,j=null;function ne(D,I,J){let de=Lt(D),Ae=I!==void 0?I:de.color,S=J!==void 0?J:de.accent,H=`${de.id}_${Ae}_${S}`;if(se.has(H))return se.get(H);try{if(!Z){let ae=document.createElement("canvas");ae.width=240,ae.height=144,Z=new On({canvas:ae,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),Z.setPixelRatio(1),Z.setSize(240,144,!1),Z.setClearColor(0,0),ie=new ii,ie.add(new xr(16777215,.98));let ge=new on(14742270,1.5);ge.position.set(4,7,5),ie.add(ge);let pe=new on(3718648,.9);pe.position.set(-5,3,-4),ie.add(pe),j=new ft(34,240/144,.1,40),j.position.set(2.3,1.45,2.7),j.lookAt(0,.45,0)}let N=Er(de.id,Ae,S),G=N&&N.root?N.root:N;G.rotation.y=Math.PI*.24,ie.add(G),Z.clear(),Z.render(ie,j);let V=Z.domElement.toDataURL("image/png");return ie.remove(G),se.set(H,V),V}catch{return se.set(H,""),""}}function ve(D,I,J){let de=ne(D.id,I,J);return de?`<img class="paddock-kart-img" src="${de}" alt="${Le(D.name)}" />`:`<span class="paddock-kart-ico">${D.icon}</span>`}function R(){if(!y.roomData){x("roomCodeDisplay")&&(x("roomCodeDisplay").textContent="------"),x("roomCountBadge")&&(x("roomCountBadge").textContent="\u958B\u623F\u4E2D..."),O();return}let D=y.roomData;D.trackId&&Bn[D.trackId]&&(u.trackId=D.trackId),D.mode&&(u.mode=D.mode==="item"?"item":"speed"),D.entryFee!==void 0&&(u.entryFee=Number(D.entryFee)||0),D.aiCount!==void 0&&(u.aiCount=Math.max(0,Math.min(v-1,Number(D.aiCount)||0))),me(),O(),x("roomCodeDisplay")&&(x("roomCodeDisplay").textContent=D.code);let I=s.towerPlayerId||s.id,J=x("roomPlayersList"),de=Object.values(D.players||{}).sort((pe,be)=>{let xe=Number(pe.joinedAt||0)-Number(be.joinedAt||0);return xe!==0?xe:String(pe.id||"").localeCompare(String(be.id||""))}),Ae=Math.max(0,Math.min(v-de.length,Number(D.aiCount)||0)),S=Math.min(v,de.length+Ae),H=x("roomCountBadge");H&&(H.textContent=`\u771F\u4EBA ${de.length} \xB7 AI ${Ae} \xB7 \u5171 ${S}/${v} \u5E2D`);let N=1,G=de.slice(0,v).map(pe=>{let be=Lt(pe.kartId||"formula"),xe=String(pe.id)===String(I),fe=pe.isHost?'<span class="slot-tag host">\u{1F451} \u623F\u4E3B</span>':'<span class="slot-tag ready">\u2705 \u5C31\u7DD2</span>';return`
        <div class="paddock-card player${xe?" is-me":""}">
          <div class="paddock-top">
            <span class="seat-num">P${N++}</span>
            ${fe}
          </div>
          <div class="paddock-kart">
            ${ve(be)}
            <span class="paddock-kart-name">${be.name}</span>
          </div>
          <div class="paddock-driver">${xe?"\u2B50 ":""}${Le(pe.name||"\u9B3C\u5CF6\u8ECA\u624B")}</div>
        </div>
      `}).join("");for(let pe=0;pe<Ae;pe++){let be=ui[pe%ui.length],xe=Lt(be.kartId);G+=`
        <div class="paddock-card ai">
          <div class="paddock-top">
            <span class="seat-num">P${N++}</span>
            <span class="slot-tag ai">\u{1F916} AI</span>
          </div>
          <div class="paddock-kart">
            ${ve(xe,be.color,be.accent)}
            <span class="paddock-kart-name">${xe.name}</span>
          </div>
          <div class="paddock-driver">${Le(be.name)}</div>
        </div>
      `}for(;N<=v;)G+=`
        <button type="button" class="paddock-card empty" onclick="KartApp.openInviteModal()">
          <span class="seat-num">P${N++}</span>
          <span>\uFF0B \u9080\u8ACB\u5CF6\u53CB</span>
        </button>
      `;J.innerHTML=G;let V=x("btnFillAI"),ae=x("btnStartRoomRace"),ge=x("roomGuestWaitHint");V&&(V.style.display=y.isHost?"":"none"),ae&&(ae.style.display=y.isHost?"":"none"),ge&&(ge.style.display=y.isHost?"none":"")}y.onRoomUpdate=D=>{R(),D&&D.status==="racing"&&u.view!=="race"&&Ce({trackId:D.trackId||u.trackId,mode:D.mode||u.mode,entryFee:Number(D.entryFee)||0,aiCount:Number(D.aiCount)||0,roomCode:D.code})};function w(){y.roomData&&y.isHost&&y.updateRoomConfig({trackId:u.trackId,mode:u.mode,entryFee:u.entryFee,aiCount:u.aiCount})}function W(D){u.trackId=Bn[D]?D:"coral",me(),O(),w(),le("track")}function re(D){u.mode=D==="item"?"item":"speed",me(),O(),w(),le("mode")}function B(D){let I=[0,50,200].includes(Number(D))?Number(D):0;if(I>0&&s.coins<I){C(`\u26A0\uFE0F \u7A7A\u5CF6\u91D1\u5E63\u4E0D\u8DB3\uFF08\u9700\u8981 ${I} \u{1FA99}\uFF0C\u76EE\u524D ${s.coins} \u{1FA99}\uFF09`);return}u.entryFee=I,me(),O(),w()}function Q(D){u.aiCount=Math.max(0,Math.min(v-1,Number(D)||0)),me(),O(),w()}function z(){o(u.kartId)||(u.kartId="formula",e("tower_kart_selected_id","formula")),document.querySelectorAll("[data-kart]").forEach(D=>{let I=D.getAttribute("data-kart"),J=Lt(I),de=o(I),Ae=de&&I===u.kartId;D.classList.toggle("active",Ae),D.classList.toggle("locked",!de);let S=D.querySelector(".kart-price-badge");S||(S=document.createElement("div"),S.className="kart-price-badge",D.appendChild(S)),de?Ae?(S.textContent="\u2705 \u99D5\u99DB\u4E2D",S.className="kart-price-badge equipped"):(S.textContent="\u5DF2\u64C1\u6709",S.className="kart-price-badge owned"):(S.textContent=`\u{1F512} \u{1F4B0}${J.price.toLocaleString()}`,S.className="kart-price-badge locked")}),Zi(u.kartId)}function k(D){let I=Lt(D);if(!o(I.id)){if(s.coins<I.price){C(`\u26A0\uFE0F \u7A7A\u5CF6\u91D1\u5E63\u4E0D\u8DB3\uFF08\u89E3\u9396\u300C${I.name}\u300D\u9700\u8981 \u{1F4B0}${I.price.toLocaleString()}\uFF0C\u76EE\u524D \u{1F4B0}${s.coins.toLocaleString()}\uFF09`);return}if(!window.confirm(`\u662F\u5426\u82B1\u8CBB \u{1F4B0}${I.price.toLocaleString()} \u8CFC\u8CB7\u300C${I.icon} ${I.name}\u300D\uFF1F`))return;!!(window.parent&&window.parent!==window)?(window.parent.postMessage({type:"TOWER_UNLOCK_KART",kartId:I.id,price:I.price,name:I.name},"*"),s.coins=Math.max(0,s.coins-I.price),s.ownedKarts=Array.from(new Set([...s.ownedKarts,I.id])),u.kartId=I.id,e("tower_kart_selected_id",u.kartId),h(),U(),z(),O(),y.roomData&&y.updatePlayerKart(u.kartId),C(`\u{1F389} \u5DF2\u8CFC\u8CB7\u4E26\u88DD\u5099\u300C${I.icon} ${I.name}\u300D\uFF01`)):(d(-I.price,`\u8CFC\u8CB7\u5361\u4E01\u8ECA\uFF1A${I.name}`),s.ownedKarts=Array.from(new Set([...s.ownedKarts,I.id])),u.kartId=I.id,e("tower_kart_selected_id",u.kartId),h(),z(),O(),y.roomData&&y.updatePlayerKart(u.kartId),C(`\u{1F389} \u5DF2\u8CFC\u8CB7\u4E26\u88DD\u5099\u300C${I.icon} ${I.name}\u300D\uFF01`)),le("kart");return}u.kartId=I.id,e("tower_kart_selected_id",u.kartId),z(),O(),y.roomData&&y.updatePlayerKart(u.kartId),le("kart")}function q(D){return D>0&&s.coins<D?(C(`\u26A0\uFE0F \u7A7A\u5CF6\u91D1\u5E63\u4E0D\u8DB3\uFF08\u8CFD\u9053\u5E95\u6CE8\u9700\u8981 ${D} \u{1FA99}\uFF0C\u76EE\u524D ${s.coins} \u{1FA99}\uFF09`),!1):!0}function $(){if(!o(u.kartId)){C("\u26A0\uFE0F \u8ACB\u5148\u89E3\u9396\u6216\u9078\u64C7\u5DF2\u64C1\u6709\u7684\u8ECA\u8F1B\uFF01");return}q(u.entryFee)&&Ce({trackId:u.trackId,mode:u.mode,entryFee:u.entryFee,aiCount:u.aiCount})}let te=null;async function T(D=!1){if(!o(u.kartId))if(D)u.kartId="starter";else{C("\u26A0\uFE0F \u8ACB\u5148\u89E3\u9396\u6216\u9078\u64C7\u5DF2\u64C1\u6709\u7684\u8ECA\u8F1B\uFF01");return}if(!q(u.entryFee))if(D)u.entryFee=0;else return;y.roomData&&await y.leaveRoom();let I=s.towerPlayerId||s.id;await y.createRoom({hostId:I,hostName:s.nickname||"\u9B3C\u5CF6\u8ECA\u624B",kartId:u.kartId,trackId:u.trackId,mode:u.mode,entryFee:u.entryFee,aiCount:u.aiCount}),f("waiting",y.roomCode,u.entryFee),D||C(`\u{1F388} \u5DF2\u958B\u555F\u6D6E\u7A7A\u5CF6\u8CFD\u9053\u623F ${y.roomCode}`)}async function ce(){return y.roomData||te||(te=T(!0).finally(()=>{te=null})),te}async function Y(D){let I=String(D||x("joinCodeInput")?.value||"").trim();if(!I)return;u.view==="race"&&zn(),y.roomCode&&y.roomCode!==I&&await y.leaveRoom();let J=s.towerPlayerId||s.id,de=await y.joinRoom(I,{playerId:J,playerName:s.nickname||"\u9B3C\u5CF6\u8ECA\u624B",kartId:u.kartId});if(!de.ok){C(`\u26A0\uFE0F ${de.error}`);return}le("join"),x("joinCodeInput")&&(x("joinCodeInput").value=""),de.fallbackSolo?C(`\u{1F916} \u5DF2\u958B\u555F\u672C\u6A5F AI \u7DF4\u8ECA\u623F ${I}`):C(`\u{1F388} \u5DF2\u767B\u5CF6\u52A0\u5165\u8CFD\u9053\u623F ${I}`)}async function K(){await y.leaveRoom(),R(),f("lobby","",0)}function ue(){let D=y.roomCode||x("roomCodeDisplay")?.textContent||"";if(!(!D||D==="000000"))try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(D);else{let I=document.createElement("textarea");I.value=D,document.body.appendChild(I),I.select(),document.execCommand("copy"),I.remove()}C(`\u{1F4CB} \u5DF2\u8907\u88FD\u623F\u865F ${D}\uFF01\u5FEB\u50B3\u7D66\u597D\u53CB\u5427`)}catch{C(`\u{1F388} \u623F\u865F\uFF1A${D}`)}}let ye=[],Me=new Map,Se=null;function Le(D){return String(D??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Te(){let D=x("inviteModal"),I=x("kartInviteFriendsContainer"),J=x("kartInviteRoomCode");if(J&&(J.textContent=y.roomCode||"------"),D&&D.classList.add("open"),!!I){if(!s.isAuthenticated){I.innerHTML=`
        <div style="font-size:0.84rem;color:#fde68a;background:rgba(245,158,11,0.14);border:1px solid rgba(251,191,36,0.4);border-radius:12px;padding:12px;line-height:1.55;">
          <p style="margin:0 0 8px;">\u{1F512} \u767B\u5165\u300C\u7A7A\u5CF6\u901A\u884C\u8B49\u300D\u5F8C\uFF0C\u5373\u53EF\u76F4\u63A5\u5411\u7DDA\u4E0A\u5CF6\u53CB\u767C\u9001\u300C\u{1F388} \u79D2\u767B\u5CF6\u300D\u5373\u6642\u5C0D\u6230\u9080\u8ACB\uFF01</p>
          <p style="margin:0;color:#cbd5e1;font-size:0.78rem;">\uFF08\u65C5\u4EBA\u8A2A\u5BA2\u4ECD\u53EF\u9EDE\u4E0A\u65B9\u300C\u{1F4CB} \u8907\u88FD\u623F\u865F\u300D\u50B3\u7D66\u670B\u53CB\u8F38\u5165\u52A0\u5165\uFF09</p>
        </div>`;return}I.innerHTML='<div style="font-size:0.84rem;color:#94a3b8;text-align:center;padding:14px;">\u8F09\u5165\u7A7A\u5CF6\u597D\u53CB\u4E2D...</div>',m({type:"TOWER_REQUEST_FRIENDS_STATUS"})||(I.innerHTML='<div style="font-size:0.84rem;color:#cbd5e1;text-align:center;padding:14px;">\u8ACB\u5F9E\u300C\u{1F388} \u904A\u6232\u4E16\u754C\u5927\u6A13\u300D\u9032\u5165 5F \u9B3C\u5CF6\u5361\u4E01\u8ECA\u4EE5\u8B80\u53D6\u7A7A\u5CF6\u597D\u53CB\u5217\u8868\uFF0C\u6216\u76F4\u63A5\u8907\u88FD\u4E0A\u65B9 6 \u78BC\u623F\u865F\u50B3\u7D66\u670B\u53CB\uFF01</div>')}}function we(){x("inviteModal")?.classList.remove("open")}function Oe(){let D=x("kartInviteFriendsContainer");if(!D||!s.isAuthenticated)return;if(!ye.length){D.innerHTML='<div style="font-size:0.84rem;color:#cbd5e1;text-align:center;padding:14px;">\u76EE\u524D\u5C1A\u7121\u7A7A\u5CF6\u597D\u53CB\uFF01\u53EF\u56DE\u300C\u{1F388} \u7A7A\u5CF6\u5EE3\u5834 \u2192 \u{1F465} \u597D\u53CB\u300D\u65B0\u589E\u3002</div>';return}let I=Date.now(),J=ye.slice().sort((H,N)=>{let G=H.presence&&H.presence.status!=="offline"&&I-Number(H.presence.updatedAt||0)<75e3;return(N.presence&&N.presence.status!=="offline"&&I-Number(N.presence.updatedAt||0)<75e3?1:0)-(G?1:0)}),de=!1,Ae=`
      <div style="display:flex;align-items:center;justify-content:space-between;font-size:0.74rem;color:#94a3b8;padding:0 2px 4px;">
        <span>\u9EDE\u64CA\u300C\u{1F388} \u9080\u8ACB\u767B\u5CF6\u300D\uFF0C\u5C0D\u65B9\u756B\u9762\u5C07\u7ACB\u5373\u98C4\u51FA\u901A\u77E5</span>
        <button type="button" style="border:none;background:transparent;color:#38bdf8;font-weight:800;font-size:0.76rem;cursor:pointer;" onclick="KartApp.openInviteModal()">\u{1F504} \u91CD\u65B0\u6574\u7406</button>
      </div>`,S=J.map(H=>{let N=String(H.accountId||"").trim(),G=H.nickname||N,V=H.presence||{},ae=!!(V&&V.status!=="offline"&&V.updatedAt&&I-Number(V.updatedAt)<75e3),ge=ae&&V.status==="waiting"&&String(V.roomCode||"")===String(y.roomCode||""),pe=V.floor==="5F"?"\u9B3C\u5CF6\u5361\u4E01\u8ECA":V.floor==="4F"?"\u6578\u7368\u53E4\u5CF6":V.floor==="3F"?"\u9F8D\u9580\u7A7A\u5CF6":V.floor==="2F"?"\u62C9\u5BC6\u6D6E\u7A7A\u5CF6":V.floor==="1F"?"\u6C42\u751F\u71DF\u5730":"\u7A7A\u5CF6\u5EE3\u5834",be=ae?ge?`\u{1F7E2} \u5DF2\u5728\u672C\u8CFD\u9053\u623F (${y.roomCode})`:V.status==="playing"?`\u{1F3AE} ${pe} \u5C0D\u6230\u9032\u884C\u4E2D`:V.status==="waiting"&&V.roomCode?`\u{1F7E2} ${pe} \u7B49\u5F85\u5BA4 (\u623F\u865F ${V.roomCode})`:`\u{1F7E2} \u6F2B\u904A\u65BC ${V.gameName==="\u904A\u6232\u4E16\u754C\u5927\u6A13"?"\u7A7A\u5CF6\u5EE3\u5834":V.gameName||pe}`:"\u26AB \u96E2\u7DDA\uFF08\u4ECD\u53EF\u634E\u51FA\u9080\u8ACB\uFF09",xe=`${y.roomCode}_${N}`,fe=Number(Me.get(xe)||0),Ee=fe>0?8e3-(I-fe):0,Ie=Ee>0,Re=fe>0;Ie&&(de=!0);let Pe="";return ge?Pe='<button type="button" class="btn-secondary btn-xs" disabled>\u{1F3DD}\uFE0F \u540C\u623F\u4E2D</button>':Ie?Pe=`<button type="button" class="btn-secondary btn-xs" style="color:#34d399;border-color:rgba(52,211,153,0.45);" disabled>\u2705 \u5DF2\u9001\u51FA (${Math.ceil(Ee/1e3)}s)</button>`:Re?Pe=`<button type="button" class="btn-invite btn-xs" style="background:linear-gradient(135deg,#f59e0b,#eab308);color:#1e293b;" onclick="KartApp.inviteFriend('${Le(N)}', '${Le(G)}')">\u{1F501} \u518D\u6B21\u53EC\u559A</button>`:Pe=`<button type="button" class="btn-invite btn-xs" onclick="KartApp.inviteFriend('${Le(N)}', '${Le(G)}')">\u{1F388} \u9080\u8ACB\u767B\u5CF6</button>`,`
        <div class="friend-invite-row">
          <div style="min-width:0;">
            <div style="font-weight:800;font-size:0.86rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Le(G)} <small style="color:#94a3b8;">(${Le(N)})</small></div>
            <div style="font-size:0.74rem;color:${ae?"#6ee7b7":"#94a3b8"};">${Le(be)}</div>
          </div>
          ${Pe}
        </div>
      `}).join("");D.innerHTML=Ae+S,de&&!Se&&(Se=setTimeout(()=>{Se=null,x("inviteModal")?.classList.contains("open")&&Oe()},1e3))}function at(D,I){if(!y.roomCode)return;let J=`${y.roomCode}_${D}`,de=Number(Me.get(J)||0),Ae=de>0;de>0&&Date.now()-de<8e3||(Me.set(J,Date.now()),Oe(),m({type:"TOWER_SEND_ROOM_INVITE",targetId:D,floor:"5F",gameName:"\u9B3C\u5CF6\u5361\u4E01\u8ECA",roomCode:y.roomCode,entryFee:Number(y.roomData?.entryFee)||0}),C(Ae?`\u{1F501} \u5DF2\u518D\u6B21\u53EC\u559A\u300C${I}\u300D\u964D\u843D\u623F\u865F ${y.roomCode}\uFF01`:`\u{1F388} \u5DF2\u53EC\u559A\u300C${I}\u300D\u964D\u843D\u623F\u865F ${y.roomCode}\uFF01`))}function Ce({trackId:D,mode:I,entryFee:J,aiCount:de,roomCode:Ae=""}){if(J>0){if(!q(J))return;d(-J,`\u9B3C\u5CF6\u5361\u4E01\u8ECA\u5831\u540D\u8CBB (${Bn[D]?.name||D})`)}pi=!1,Sn(),rt.ensureCtx(),u.view="race",x("lobbyView").classList.remove("active"),x("raceView").classList.add("active"),x("finishModal").classList.remove("open"),x("settingsModal").classList.remove("open"),f("playing",Ae,J);let S=x("kartCanvas");_||(_=new Hs(S),window.addEventListener("resize",()=>_&&_.resize())),_.resize();let H=Po(D);_.buildTrackScene(H,I);let N=s.towerPlayerId||s.id,G=Ae&&y.roomData&&y.roomData.players?Object.values(y.roomData.players).sort((xe,fe)=>{let Ee=Number(xe.joinedAt||0)-Number(fe.joinedAt||0);return Ee!==0?Ee:String(xe.id||"").localeCompare(String(fe.id||""))}):null,V=[],ae=null;if(G&&G.length>0){let xe=G.slice(0,v),fe=Math.max(0,Math.min(v-xe.length,Number(de)||0));xe.length+fe<2&&(fe=v-xe.length);let Ee=Math.min(v,xe.length+fe);xe.forEach((Ie,Re)=>{let Pe=String(Ie.id)===String(N),et=Lt(Pe?o(u.kartId)?u.kartId:"formula":Ie.kartId||"formula"),je=H.getStartTransform(Re,Ee),Xe=Mr({id:Pe?N:String(Ie.id),name:Ie.name||"\u9B3C\u5CF6\u8ECA\u624B",kartId:et.id,isPlayer:Pe,isAI:!1,color:et.color,accentColor:et.accent,startTransform:je,skill:1,mode:I});Xe.isRemote=!Pe,Xe.isRemote?(Xe._netPos=Xe.pos.clone(),Xe._netYaw=Xe.yaw,Xe._netSteer=0):ae=Xe,V.push(Xe)});for(let Ie=0;Ie<fe;Ie++){let Re=ui[Ie%ui.length],Pe=H.getStartTransform(xe.length+Ie,Ee),et=Mr({id:Re.id,name:Re.name,kartId:Re.kartId,isPlayer:!1,isAI:!0,color:Re.color,accentColor:Re.accent,startTransform:Pe,skill:Re.skill,mode:I});et._laneOffset=Re.lane,et._netPos=et.pos.clone(),et._netYaw=et.yaw,V.push(et)}}if(!ae){let xe=Math.max(1,Math.min(v-1,Number(de)||v-1)),fe=1+xe,Ee=Lt(o(u.kartId)?u.kartId:"formula"),Ie=H.getStartTransform(0,fe);ae=Mr({id:"player",name:s.nickname||"\u9B3C\u5CF6\u8ECA\u624B",kartId:Ee.id,isPlayer:!0,isAI:!1,color:Ee.color,accentColor:Ee.accent,startTransform:Ie,skill:1,mode:I}),V.push(ae);for(let Re=0;Re<xe;Re++){let Pe=ui[Re%ui.length],et=H.getStartTransform(Re+1,fe),je=Mr({id:Pe.id,name:Pe.name,kartId:Pe.kartId,isPlayer:!1,isAI:!0,color:Pe.color,accentColor:Pe.accent,startTransform:et,skill:Pe.skill,mode:I});je._laneOffset=Pe.lane,V.push(je)}}let ge=Uc();if(g={track:H,mode:I,entryFee:J,roomCode:Ae,karts:V,playerKart:ae,itemMgr:ge,hasRemoteAi:!1,countdown:3.2,lastBeep:4,started:!1,finished:!1,elapsedMs:0,lastFrameMs:performance.now(),sparkAudioCd:0},Ae&&y.roomCode){let xe=fe=>({x:Math.round(fe.pos.x*100)/100,y:Math.round(fe.pos.y*100)/100,z:Math.round(fe.pos.z*100)/100,yaw:Math.round(fe.yaw*1e3)/1e3,spd:Math.round(fe.speed*100)/100,str:Math.round(fe.wheelSteer*100)/100,drf:fe.isDrifting?fe.driftDir||1:0,nt:Math.round((fe.nitroTimer||0)*100)/100,sp:Math.round((fe.spinTimer||0)*100)/100,sh:Math.round((fe.shieldTimer||0)*100)/100,bb:Math.round((fe.bubbleTimer||0)*100)/100,lap:fe.lap,prog:Math.round((fe.totalProgress||0)*1e3)/1e3,fin:fe.finished?1:0,ft:Math.round(fe.finishTimeMs||0),t:Date.now()});y.startRaceSync(()=>{if(!g||u.view!=="race")return null;let fe={};if(y.isHost)for(let Ee of g.karts)Ee.isAI&&(fe[Ee.id]=xe(Ee));return{player:xe(g.playerKart),ai:y.isHost&&Object.keys(fe).length>0?fe:null}},({players:fe,ai:Ee})=>{if(!g||u.view!=="race")return;let Ie=(Re,Pe)=>{Pe&&(Re._netPos&&Re._netPos.set(Number(Pe.x)||0,Number(Pe.y)||0,Number(Pe.z)||0),Re._netYaw=Number(Pe.yaw)||0,Re._netSteer=Number(Pe.str)||0,Re.speed=Number(Pe.spd)||0,Re.isDrifting=!!Pe.drf,Re.driftDir=Number(Pe.drf)||0,Re.nitroTimer=Number(Pe.nt)||0,Re.spinTimer=Number(Pe.sp)||0,Re.shieldTimer=Number(Pe.sh)||0,Re.bubbleTimer=Number(Pe.bb)||0,Re.lap=Number(Pe.lap)||1,Re.totalProgress=Number(Pe.prog)||0,Re.finished=!!Pe.fin,Re.finishTimeMs=Number(Pe.ft)||0,Re._netLastRxAt=performance.now(),Re._hasNetData=!0)};if(fe)for(let Re of g.karts)Re.isRemote&&fe[Re.id]&&Ie(Re,fe[Re.id]);if(Ee&&!y.isHost){let Re=!1;for(let Pe of g.karts)Pe.isAI&&Ee[Pe.id]&&(Ie(Pe,Ee[Pe.id]),Re=!0);Re&&(g.hasRemoteAi=!0)}})}else y.stopRaceSync();let pe=Math.sin(ae.yaw),be=Math.cos(ae.yaw);_.camPos.set(ae.pos.x-pe*8,ae.pos.y+4,ae.pos.z-be*8),_.camLook.set(ae.pos.x+pe*5,ae.pos.y+1,ae.pos.z+be*5),En(I),M&&cancelAnimationFrame(M),M=requestAnimationFrame(Hn)}function Be(D,I,J){if(!(!I||!I.isPlayer))if(D==="miniTurbo")rt.miniTurbo(),C("\u26A1 \u5C0F\u5674\u767C\u52D5\uFF01");else if(D==="miniTurboReady")C("\u26A1 \u9EDE\u64CA\u5C0F\u5674\u52A0\u901F\uFF01");else if(D==="nitroEarned")rt.itemPickup(),C("\u{1F525} \u7372\u5F97\u6C2E\u6C23\uFF01");else if(D==="nitro")rt.nitro();else if(D==="boostPad")rt.boostPad();else if(D==="itemPickup"){rt.itemPickup();let de=Do[J];de&&C(`${de.icon} \u7372\u5F97 ${de.name}`)}else D==="shield"?(rt.shieldBlock(),C("\u{1F6E1}\uFE0F \u8B77\u76FE\u958B\u555F\uFF01")):D==="shieldBlock"?(rt.shieldBlock(),C("\u{1F6E1}\uFE0F \u8B77\u76FE\u64CB\u4E0B\u653B\u64CA\uFF01")):D==="hit"?(rt.hit(),C("\u{1F4A5} \u906D\u5230\u653B\u64CA\u6253\u6ED1\uFF01")):D==="bubbleHit"?(rt.hit(),C("\u{1FAE7} \u88AB\u6C34\u6CE1\u56F0\u4F4F\u4E86\uFF01")):D==="lap"?(rt.lap(),C(`\u{1F3C1} \u9032\u5165\u7B2C ${I.lap} \u5708\uFF01`)):D==="finish"&&ze()}function ze(){if(!g||g.finished)return;g.finished=!0;let D=[...g.karts].sort((pe,be)=>be.totalProgress-pe.totalProgress);D.forEach((pe,be)=>{pe.rank=be+1});let I=g.playerKart.rank;rt.finish(I);let J=g.entryFee,de=g.karts.length,Ae=J*de,S=0,H=0,N=pe=>J>0?pe===1?S:pe===2?H:0:pe===1?30:pe===2?15:pe===3?10:5;J>0&&(H=Math.floor(Ae*.3),S=Ae-H);let G=N(I);G>0&&d(G,`\u9B3C\u5CF6\u5361\u4E01\u8ECA\u7B2C ${I} \u540D\u734E\u52F5`);let V=x("finishTitle"),ae=x("finishSubtitle"),ge=x("finishRankList");V.textContent=I===1?"\u{1F3C6} \u51A0\u8ECD\u885D\u7DDA\uFF01":`\u{1F3C1} \u7B2C ${I} \u540D\u5B8C\u8CFD\uFF01`,J>0?ae.textContent=`\u7E3D\u5F69\u6C60 ${Ae} \u{1FA99}\uFF0870% \u51A0\u8ECD +${S} / 30% \u4E9E\u8ECD +${H}\uFF09`+(G>0?` \xB7 \u4F60\u7372\u5F97 +${G} \u{1FA99}`:""):ae.textContent=G>0?`\u55AE\u4EBA\u7DF4\u8ECA / AI \u8CFD\u734E\u52F5 +${G} \u{1FA99}`:"\u518D\u63A5\u518D\u53B2\uFF0C\u4E0B\u6B21\u596A\u51A0\uFF01",ge.innerHTML=D.map((pe,be)=>{let xe=be+1,fe=pe.finished?n(pe.finishTimeMs):"\u7AF6\u901F\u4E2D",Ee=N(xe),Ie=Ee>0?`<span class="f-prize">+${Ee} \u{1FA99}</span>`:"",Re=Lt(pe.kartId);return`
        <div class="finish-row ${pe.isPlayer?"me":""}">
          <span class="f-rank">${i(xe)}</span>
          <span class="f-name">${pe.isPlayer?"\u2B50 ":""}${Re.icon} ${pe.name}</span>
          ${Ie}
          <span class="f-time">${fe}</span>
        </div>
      `}).join(""),x("finishModal").classList.add("open"),f("lobby","",0)}function Hn(D){if(u.view!=="race"||!g)return;let I=Math.min(.05,Math.max(.001,(D-g.lastFrameMs)/1e3));g.lastFrameMs=D;let J=g,de=x("countdownOverlay");if(J.started)J.finished||(J.elapsedMs+=I*1e3);else{J.countdown-=I;let G=Math.ceil(J.countdown);G>0&&G<J.lastBeep&&(J.lastBeep=G,rt.countdown(!1)),J.countdown<=0?(J.started=!0,rt.countdown(!0),de&&(de.textContent="GO!",setTimeout(()=>de.classList.remove("show"),550))):de&&(de.textContent=String(Math.max(1,G)),de.classList.add("show"))}let Ae=J.playerKart;Ae.steerInput=E(),Ae.driftHeld=b.drift,Ae.brakeHeld=b.brake,Ae.isDrifting&&J.started&&(J.sparkAudioCd-=I,J.sparkAudioCd<=0&&(J.sparkAudioCd=.14,rt.driftTick()));let S=Math.min(1,I*11),H=Math.min(1,I*13);for(let G of J.karts){if(G.isRemote||G.isAI&&J.roomCode&&!y.isHost&&J.hasRemoteAi){if(G._hasNetData&&G._netPos){D-(G._netLastRxAt||D)<380&&Math.abs(G.speed)>.2&&(G._netPos.x+=Math.sin(G._netYaw||0)*G.speed*I,G._netPos.z+=Math.cos(G._netYaw||0)*G.speed*I),G.pos.distanceToSquared(G._netPos)>324?G.pos.copy(G._netPos):G.pos.lerp(G._netPos,S);let ae=(G._netYaw||0)-G.yaw;for(;ae>Math.PI;)ae-=Math.PI*2;for(;ae<-Math.PI;)ae+=Math.PI*2;G.yaw+=ae*H,G.wheelSpin+=G.speed*I*1.4,G.wheelSteer+=((G._netSteer||0)-G.wheelSteer)*H}continue}G.isAI&&J.started&&Bc(G,J.track,J.itemMgr,J.karts,I,Be),Ic(G,J.track,I,{autoMiniTurbo:u.autoMiniTurbo,raceStarted:J.started,totalLaps:J.track.cfg.laps,elapsedMs:J.elapsedMs,onEvent:Be})}Dc(J.karts),J.mode==="item"&&J.started&&(Nc(J.track,J.karts,I,Be),Oc(J.itemMgr,J.karts,I,Be)),[...J.karts].sort((G,V)=>V.totalProgress-G.totalProgress).forEach((G,V)=>{G.rank=V+1}),_.syncAndRender(J.karts,Ae,J.itemMgr,I,D/1e3),di(J),wt(J),M=requestAnimationFrame(Hn)}function En(D){let I=x("nitroGaugeWrap");I&&(I.style.display=D==="speed"?"flex":"none")}function di(D){let I=D.playerKart;x("hudRank").textContent=`${i(I.rank)} / ${D.karts.length}`,x("hudLap").textContent=`LAP ${I.lap}/${D.track.cfg.laps}`,x("hudTimer").textContent=n(D.elapsedMs),x("hudSpeed").textContent=`${Math.round(Math.abs(I.speed)*4.6)} km/h`,D.mode==="speed"&&(x("nitroGaugeFill").style.width=`${Math.min(100,Math.round(I.nitroGauge))}%`);let J=x("btnMiniTurbo");if(J){let de=I.miniTurboWindow>0;J.classList.toggle("ready",de),J.disabled=!de}for(let de=0;de<2;de++){let Ae=x(`actionSlot${de}`);if(Ae)if(D.mode==="speed"){let S=de<I.nitroSlots;Ae.textContent=S?"\u{1F525}":"\u2014",Ae.classList.toggle("has-item",S)}else{let S=I.itemSlots[de],H=S?Do[S]:null;Ae.textContent=H?H.icon:"\u2014",Ae.classList.toggle("has-item",!!H)}}}function wt(D){let I=x("minimapCanvas");if(!I)return;let J=I.getContext("2d"),de=I.width,Ae=I.height;J.clearRect(0,0,de,Ae);let S=D.track.bounds,H=Math.min((de-14)/S.spanX,(Ae-14)/S.spanZ),N=(de-S.spanX*H)*.5,G=(Ae-S.spanZ*H)*.5,V=ge=>N+(ge-S.minX)*H,ae=ge=>G+(ge-S.minZ)*H;J.beginPath(),D.track.samples.forEach((ge,pe)=>{if(pe%4!==0)return;let be=V(ge.point.x),xe=ae(ge.point.z);pe===0?J.moveTo(be,xe):J.lineTo(be,xe)}),J.closePath(),J.strokeStyle="rgba(255,255,255,0.45)",J.lineWidth=4,J.stroke();for(let ge of D.karts){let pe=V(ge.pos.x),be=ae(ge.pos.z);J.beginPath(),J.arc(pe,be,ge.isPlayer?4.2:3,0,Math.PI*2),J.fillStyle=ge.isPlayer?"#38bdf8":"#f43f5e",J.fill(),ge.isPlayer&&(J.strokeStyle="#ffffff",J.lineWidth=1.5,J.stroke())}}function vt(D=0){if(!g||!g.started||g.finished)return;let I=g.playerKart;g.mode==="speed"?I.nitroSlots>0&&(I.nitroSlots-=1,qi(I),rt.nitro(),C("\u{1F525} \u6C2E\u6C23\u52A0\u901F\uFF01")):Ns(g.itemMgr,I,g.karts,D,Be)}function ln(){!g||!g.started||Io(g.playerKart)&&(rt.miniTurbo(),C("\u26A1 \u5C0F\u5674\u767C\u52D5\uFF01"))}function ee(){!g||!g.started||(Lc(g.playerKart,g.track),C("\u{1F504} \u5DF2\u5FA9\u4F4D\u81F3\u8CFD\u9053"))}function zn(){M&&cancelAnimationFrame(M),M=0,g=null,u.view="lobby",x("finishModal").classList.remove("open"),x("settingsModal").classList.remove("open"),x("raceView").classList.remove("active"),x("lobbyView").classList.add("active"),y.roomData&&y.isHost?y.resetRoomToWaiting().catch(()=>{}):y.roomData?y.leaveRoom().then(()=>ce()).catch(()=>{}):ce(),R(),O()}function Gn(){y.leaveRoom();try{if(window.parent&&window.parent!==window){window.parent.postMessage({type:"TOWER_EXIT_GAME",targetFloor:"5F"},"*");return}}catch{}window.location.href="../index.html"}function pt(){window.addEventListener("keydown",N=>{u.view==="race"&&(N.code==="ArrowLeft"||N.code==="KeyA"?b.left=!0:N.code==="ArrowRight"||N.code==="KeyD"?b.right=!0:N.code==="ShiftLeft"||N.code==="ShiftRight"?b.drift=!0:N.code==="ArrowDown"||N.code==="KeyS"?b.brake=!0:N.code==="Space"?(N.preventDefault(),g&&g.playerKart.miniTurboWindow>0?ln():vt(0)):N.code==="KeyR"&&ee())}),window.addEventListener("keyup",N=>{N.code==="ArrowLeft"||N.code==="KeyA"?b.left=!1:N.code==="ArrowRight"||N.code==="KeyD"?b.right=!1:N.code==="ShiftLeft"||N.code==="ShiftRight"?b.drift=!1:(N.code==="ArrowDown"||N.code==="KeyS")&&(b.brake=!1)});let D=x("steerPad"),I=x("btnSteerLeft"),J=x("btnSteerRight"),de=null,Ae=N=>{if(!D)return;let G=D.getBoundingClientRect(),V=G.left+G.width*.5,ae=N<V?-1:1;b.touchSteer=ae,I&&I.classList.toggle("pressed",ae===-1),J&&J.classList.toggle("pressed",ae===1)},S=()=>{de=null,b.touchSteer=0,I&&I.classList.remove("pressed"),J&&J.classList.remove("pressed")};D&&(D.addEventListener("pointerdown",N=>{N.preventDefault(),de=N.pointerId;try{D.setPointerCapture(N.pointerId)}catch{}Ae(N.clientX)}),D.addEventListener("pointermove",N=>{de===N.pointerId&&(N.preventDefault(),Ae(N.clientX))}),D.addEventListener("pointerup",N=>{de===N.pointerId&&S()}),D.addEventListener("pointercancel",S));let H=(N,G,V)=>{if(!N)return;N.addEventListener("pointerdown",ge=>{ge.preventDefault(),N.classList.add("pressed"),G()});let ae=()=>{N.classList.remove("pressed"),V()};N.addEventListener("pointerup",ae),N.addEventListener("pointercancel",ae),N.addEventListener("pointerleave",ae)};H(x("btnDrift"),()=>{b.drift=!0},()=>{b.drift=!1}),H(x("btnBrake"),()=>{b.brake=!0},()=>{b.brake=!1}),x("btnMiniTurbo")?.addEventListener("pointerdown",N=>{N.preventDefault(),ln()}),x("btnResetKart")?.addEventListener("pointerdown",N=>{N.preventDefault(),ee()}),x("actionSlot0")?.addEventListener("pointerdown",N=>{N.preventDefault(),vt(0)}),x("actionSlot1")?.addEventListener("pointerdown",N=>{N.preventDefault(),vt(1)})}window.addEventListener("message",D=>{let I=D&&D.data;!I||typeof I!="object"||(I.type==="TOWER_SESSION_SNAPSHOT"?(I.rtdbUrl&&typeof I.rtdbUrl=="string"&&(window.TOWER_RTDB_URL=I.rtdbUrl,y.rtdbUrl=I.rtdbUrl.trim().replace(/\/+$/,""),y.isRtdbReady=!!y.rtdbUrl,F()),I.guestId&&(s.id=I.guestId,e("tower_guest_id",I.guestId)),s.isAuthenticated=!!(I.isAuthenticated&&I.playerId),s.towerPlayerId=s.isAuthenticated?String(I.playerId):"",e("tower_active_auth_id",s.towerPlayerId),I.playerData&&typeof I.playerData=="object"?(I.playerData.nickname&&(s.nickname=String(I.playerData.nickname).slice(0,12)),Number.isFinite(Number(I.playerData.coins))&&(s.coins=Math.max(0,Math.round(Number(I.playerData.coins)))),Array.isArray(I.playerData.logs)&&(s.logs=I.playerData.logs.slice(0,30)),Array.isArray(I.playerData.ownedItems)&&l(I.playerData.ownedItems),h()):c(),U(),z(),O(),u.view==="lobby"&&!y.roomData?ce():f(u.view==="race"?"playing":"waiting",y.roomCode,u.entryFee)):I.type==="TOWER_KART_UNLOCKED"?I.ok&&I.kartId&&(s.ownedKarts=Array.from(new Set([...s.ownedKarts,I.kartId])),h(),z()):I.type==="TOWER_JOIN_ROOM"&&/^\d{6}$/.test(String(I.roomCode||"").trim())?Y(I.roomCode):I.type==="TOWER_FRIENDS_STATUS"?(ye=Array.isArray(I.friends)?I.friends:[],Oe()):I.type==="TOWER_INVITE_SENT"&&(I.ok||C("\u26A0\uFE0F \u767C\u9001\u9080\u8ACB\u5931\u6557\uFF0C\u8ACB\u78BA\u8A8D\u5DF2\u767B\u5165\u7A7A\u5CF6\u901A\u884C\u8B49")))}),window.KartApp={openPicker:X,closePicker:le,selectTrack:W,selectMode:re,selectFee:B,selectAiCount:Q,selectKart:k,startQuickRace:$,createRoom:T,joinRoom:()=>Y(),fillAI:()=>{let D=y.roomData?.players?Object.keys(y.roomData.players).length:1,I=Math.max(0,v-D);y.fillAI(I),C(I>0?`\u{1F916} \u5DF2\u88DC\u6EFF ${I} \u4F4D AI \u8ECA\u624B\uFF08\u5171 ${v} \u5E2D\uFF09`:`\u{1F3C1} \u771F\u4EBA\u8ECA\u624B\u5DF2\u6EFF ${v} \u5E2D\uFF01`)},startRoomRace:()=>{q(Number(y.roomData?.entryFee)||0)&&y.startRace()},leaveRoom:K,copyRoomCode:ue,openInviteModal:Te,closeInviteModal:we,inviteFriend:at,returnToLobby:zn,replayRace:()=>{let D=g?{trackId:g.track.cfg.id,mode:g.mode,entryFee:g.entryFee,aiCount:g.karts.length-1}:{trackId:u.trackId,mode:u.mode,entryFee:u.entryFee,aiCount:u.aiCount};Ce(D)},openSettings:()=>x("settingsModal")?.classList.add("open"),closeSettings:()=>x("settingsModal")?.classList.remove("open"),openControls:()=>x("controlsModal")?.classList.add("open"),closeControls:()=>x("controlsModal")?.classList.remove("open"),toggleAutoMiniTurbo:()=>{u.autoMiniTurbo=!u.autoMiniTurbo,e("tower_kart_auto_mt",u.autoMiniTurbo?"1":"0");let D=x("btnToggleAutoMT");D&&(D.textContent=u.autoMiniTurbo?"\u2705 \u958B\u555F":"\u274C \u95DC\u9589")},toggleMute:()=>{rt.setMuted(!rt.muted);let D=x("btnToggleMute");D&&(D.textContent=rt.muted?"\u{1F507} \u975C\u97F3":"\u{1F50A} \u958B\u555F")},dismissRotatePrompt:()=>{pi=!0,x("rotateLandscapeOverlay")?.classList.remove("open")},exitToTower:Gn};let Yi={formula:{tier:"CLASSIC",stats:[86,82,88,84]},buggy:{tier:"R \xB7 \u8D8A\u91CE",stats:[80,90,84,82]},banana:{tier:"SR \xB7 \u9650\u5B9A",stats:[92,88,86,90]},bathtub:{tier:"SSR \xB7 \u50B3\u8AAA",stats:[94,92,90,95]}},At=null;function Zi(D){let I=Lt(D),J=Yi[I.id]||Yi.formula,de=x("showcaseKartTitle"),Ae=x("showcaseKartTag"),S=x("showcaseTierBadge");if(de&&(de.textContent=`${I.icon} ${I.name}`),Ae&&(Ae.textContent=I.tag),S&&(S.textContent=J.tier),["statSpeed","statAccel","statDrift","statNitro"].forEach((G,V)=>{let ae=x(G);ae&&(ae.style.width=`${J.stats[V]}%`)}),!At||At.currentKartId===I.id)return;At.kartGroup&&At.turntable.remove(At.kartGroup);let N=Er(I.id,I.color);N.root.position.y=.04,At.turntable.add(N.root),At.kartGroup=N.root,At.currentKartId=I.id}function Sr(){let D=x("lobbyShowcaseCanvas");if(!(!D||At))try{let I=new On({canvas:D,antialias:!0,alpha:!0,powerPreference:"low-power"});I.setPixelRatio(Math.min(window.devicePixelRatio||1,2));let J=new ii,de=new ft(36,16/9,.1,40);de.position.set(0,2.05,5.1),de.lookAt(0,.55,0),J.add(new xr(16777215,.85));let Ae=new on(14742270,1.35);Ae.position.set(4,7,5),J.add(Ae);let S=new on(3718648,.8);S.position.set(-5,3,-4),J.add(S);let H=new Je,N=new nt(1.95,2.1,.16,36),G=new st({color:988970,metalness:.7,roughness:.25}),V=new oe(N,G);V.position.y=-.08,H.add(V);let ae=new an(1.98,.04,10,48);ae.rotateX(Math.PI/2);let ge=new Ze({color:3718648}),pe=new oe(ae,ge);pe.position.y=.01,H.add(pe),J.add(H),At={renderer:I,scene:J,camera:de,turntable:H,kartGroup:null,currentKartId:""},Zi(u.kartId);let be=()=>{if(!At||!D.parentElement)return;let Ee=D.parentElement.clientWidth||400,Ie=D.parentElement.clientHeight||238;I.setSize(Ee,Ie,!1),de.aspect=Ee/Ie,de.updateProjectionMatrix()};be(),window.addEventListener("resize",be);let xe=0,fe=Ee=>{requestAnimationFrame(fe),u.view==="lobby"&&(Ee-xe<30||(xe=Ee,H.rotation.y+=.014,I.render(J,de)))};requestAnimationFrame(fe)}catch{}}let pi=!1;function Sn(){let D=x("rotateLandscapeOverlay");if(!D)return;let I=navigator.maxTouchPoints>0||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,J=window.innerHeight>window.innerWidth,de=window.innerWidth<=900;if(!J){D.classList.remove("open");return}let Ae=I&&J&&de&&!pi;D.classList.toggle("open",Ae)}function Ki(){document.querySelectorAll("[data-track-preview]").forEach(D=>{let I=D.getAttribute("data-track-preview"),J=Po(I),de=D.getContext("2d");if(!de||!J)return;let Ae=D.width,S=D.height,H=J.cfg,N=10,G=Math.min((Ae-N*2)/J.bounds.spanX,(S-N*2)/J.bounds.spanZ),V=(Ae-J.bounds.spanX*G)*.5,ae=(S-J.bounds.spanZ*G)*.5,ge=Ie=>V+(Ie-J.bounds.minX)*G,pe=Ie=>ae+(Ie-J.bounds.minZ)*G,be=`#${H.waterColor.toString(16).padStart(6,"0")}`,xe=`#${H.groundColor.toString(16).padStart(6,"0")}`,fe=de.createLinearGradient(0,0,Ae,S);fe.addColorStop(0,be),fe.addColorStop(1,xe),de.fillStyle=fe,de.fillRect(0,0,Ae,S),de.fillStyle="rgba(15, 23, 42, 0.42)",de.fillRect(0,0,Ae,S),de.beginPath(),J.samples.forEach((Ie,Re)=>{let Pe=ge(Ie.point.x),et=pe(Ie.point.z);Re===0?de.moveTo(Pe,et):de.lineTo(Pe,et)}),de.closePath(),de.lineWidth=7,de.strokeStyle=`#${H.shoulderColorA.toString(16).padStart(6,"0")}`,de.stroke(),de.lineWidth=4.5,de.strokeStyle=`#${H.roadColor.toString(16).padStart(6,"0")}`,de.stroke();let Ee=J.samples[0];Ee&&(de.fillStyle="#ffffff",de.beginPath(),de.arc(ge(Ee.point.x),pe(Ee.point.z),3.4,0,Math.PI*2),de.fill())})}c(),Sr(),Ki(),z(),me(),O(),F(),pt(),Sn(),window.addEventListener("resize",Sn),window.addEventListener("orientationchange",()=>setTimeout(Sn,60));let Ji=x("btnToggleAutoMT");Ji&&(Ji.textContent=u.autoMiniTurbo?"\u2705 \u958B\u555F":"\u274C \u95DC\u9589");let Kt=x("btnToggleMute");Kt&&(Kt.textContent=rt.muted?"\u{1F507} \u975C\u97F3":"\u{1F50A} \u958B\u555F");try{window.parent&&window.parent!==window&&window.parent.postMessage({type:"TOWER_REQUEST_SESSION"},"*")}catch{}let mi=new URLSearchParams(window.location.search).get("join");mi&&/^\d{6}$/.test(mi.trim())?setTimeout(()=>Y(mi.trim()),250):setTimeout(()=>{u.view==="lobby"&&!y.roomData&&ce()},450)})();})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
