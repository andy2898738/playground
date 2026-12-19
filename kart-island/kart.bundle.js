(()=>{var _c=1,ah=2,fn=3,Nn=0,Et=1,En=2;var Jn=100;var Oa=204,Ba=205;var Fs=0,oh=1,lh=2,Dn=0,ch=1,hh=2,uh=3,dh=4,ph=5,mh=6;var yc=300,Fi=301,zi=302,Ha=303,Fa=304,zs=306,vn=1e3,Zt=1001,za=1002,wt=1003,qo=1004;var ta=1005;var Yt=1006,fh=1007;var ls=1008;var ti=1009;var Io=1012,xc=1013,Ln=1014,In=1015,gr=1016,Mc=1017,bc=1018,ni=1020;var nn=1023;var ii=1026,Gi=1027;var Ec=1029;var Sc=1031,Tc=1033,na=33776,ia=33777,ra=33778,sa=33779,Yo=35840,Zo=35841,Ko=35842,Jo=35843,wc=36196,$o=37492,Qo=37496,el=37808,tl=37809,nl=37810,il=37811,rl=37812,sl=37813,al=37814,ol=37815,ll=37816,cl=37817,hl=37818,ul=37819,dl=37820,pl=37821,aa=36492,ml=36494,fl=36495;var gl=36284,vl=36285,_l=36286;var cs=2300,hs=2301,oa=2302,yl=2400,xl=2401,Ml=2402;var Rc=3e3,ri=3001;var rn="",tt="srgb",_n="srgb-linear",Do="display-p3",Gs="display-p3-linear",us="linear",$e="srgb",ds="rec709",ps="p3";var vi=7680;var bl=35044;var El="300 es",Ga=1035,Vi=2e3,ms=2001,On=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}},Mt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sl=1234567,Oi=Math.PI/180,vr=180/Math.PI;function ui(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Mt[255&r]+Mt[r>>8&255]+Mt[r>>16&255]+Mt[r>>24&255]+"-"+Mt[255&e]+Mt[e>>8&255]+"-"+Mt[e>>16&15|64]+Mt[e>>24&255]+"-"+Mt[63&t|128]+Mt[t>>8&255]+"-"+Mt[t>>16&255]+Mt[t>>24&255]+Mt[255&n]+Mt[n>>8&255]+Mt[n>>16&255]+Mt[n>>24&255]).toLowerCase()}function ht(r,e,t){return Math.max(e,Math.min(t,r))}function Va(r,e){return(r%e+e)%e}function hr(r,e,t){return(1-t)*r+t*e}function ka(r){return(r&r-1)==0&&r!==0}function fs(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Ui(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function St(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var pt={DEG2RAD:Oi,RAD2DEG:vr,generateUUID:ui,clamp:ht,euclideanModulo:Va,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:hr,damp:function(r,e,t,n){return hr(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(Va(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(Sl=r);let e=Sl+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Oi},radToDeg:function(r){return r*vr},isPowerOfTwo:ka,ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:fs,setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),d=s((e-n)/2),p=a((e-n)/2),m=s((n-e)/2),f=a((n-e)/2);switch(i){case"XYX":r.set(o*h,l*d,l*p,o*c);break;case"YZY":r.set(l*p,o*h,l*d,o*c);break;case"ZXZ":r.set(l*d,l*p,o*h,o*c);break;case"XZX":r.set(o*h,l*f,l*m,o*c);break;case"YXY":r.set(l*m,o*h,l*f,o*c);break;case"ZYZ":r.set(l*f,l*m,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:St,denormalize:Ui},he=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ge=class r{constructor(e,t,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],p=n[2],m=n[5],f=n[8],_=i[0],u=i[3],v=i[6],y=i[1],g=i[4],E=i[7],M=i[2],b=i[5],x=i[8];return s[0]=a*_+o*y+l*M,s[3]=a*u+o*g+l*b,s[6]=a*v+o*E+l*x,s[1]=c*_+h*y+d*M,s[4]=c*u+h*g+d*b,s[7]=c*v+h*E+d*x,s[2]=p*_+m*y+f*M,s[5]=p*u+m*g+f*b,s[8]=p*v+m*E+f*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,p=o*l-h*s,m=c*s-a*l,f=t*d+n*p+i*m;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/f;return e[0]=d*_,e[1]=(i*c-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=p*_,e[4]=(h*t-i*l)*_,e[5]=(i*s-o*t)*_,e[6]=m*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(la.makeScale(e,t)),this}rotate(e){return this.premultiply(la.makeRotation(-e)),this}translate(e,t){return this.premultiply(la.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},la=new Ge;function Ac(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function gs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function gh(){let r=gs("canvas");return r.style.display="block",r}var Tl={};function ur(r){r in Tl||(Tl[r]=!0,console.warn(r))}var wl=new Ge().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Rl=new Ge().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ir={[_n]:{transfer:us,primaries:ds,toReference:r=>r,fromReference:r=>r},[tt]:{transfer:$e,primaries:ds,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Gs]:{transfer:us,primaries:ps,toReference:r=>r.applyMatrix3(Rl),fromReference:r=>r.applyMatrix3(wl)},[Do]:{transfer:$e,primaries:ps,toReference:r=>r.convertSRGBToLinear().applyMatrix3(Rl),fromReference:r=>r.applyMatrix3(wl).convertLinearToSRGB()}},vh=new Set([_n,Gs]),Ye={enabled:!0,_workingColorSpace:_n,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!vh.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let n=Ir[e].toReference;return(0,Ir[t].fromReference)(n(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return Ir[r].primaries},getTransfer:function(r){return r===rn?us:Ir[r].transfer}};function Bi(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function ca(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var _i,vs=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{_i===void 0&&(_i=gs("canvas")),_i.width=e.width,_i.height=e.height;let n=_i.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=_i}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=gs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*Bi(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Bi(t[n]/255)):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_h=0,_s=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_h++}),this.uuid=ui(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(ha(i[a].image)):s.push(ha(i[a]))}else s=ha(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function ha(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?vs.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var yh=0,Ht=class r extends On{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=ui(),this.name="",this.source=new _s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(ur("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ri?tt:rn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vn:e.x=e.x-Math.floor(e.x);break;case Zt:e.x=e.x<0?0:1;break;case za:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case vn:e.y=e.y-Math.floor(e.y);break;case Zt:e.y=e.y<0?0:1;break;case za:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ur("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===tt?ri:Rc}set encoding(e){ur("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ri?tt:rn}};Ht.DEFAULT_IMAGE=null,Ht.DEFAULT_MAPPING=yc,Ht.DEFAULT_ANISOTROPY=1;var ct=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],d=l[8],p=l[1],m=l[5],f=l[9],_=l[2],u=l[6],v=l[10];if(Math.abs(h-p)<.01&&Math.abs(d-_)<.01&&Math.abs(f-u)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+_)<.1&&Math.abs(f+u)<.1&&Math.abs(c+m+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(c+1)/2,E=(m+1)/2,M=(v+1)/2,b=(h+p)/4,x=(d+_)/4,L=(f+u)/4;return g>E&&g>M?g<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(g),i=b/n,s=x/n):E>M?E<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(E),n=b/i,s=L/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=x/s,i=L/s),this.set(n,i,s,t),this}let y=Math.sqrt((u-f)*(u-f)+(d-_)*(d-_)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(u-f)/y,this.y=(d-_)/y,this.z=(p-h)/y,this.w=Math.acos((c+m+v-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wa=class extends On{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(ur("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ri?tt:rn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Ht(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){this.width===e&&this.height===t&&this.depth===n||(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new _s(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends Wa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ys=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=wt,this.minFilter=wt,this.wrapR=Zt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xa=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=wt,this.minFilter=wt,this.wrapR=Zt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],p=s[a+0],m=s[a+1],f=s[a+2],_=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=p,e[t+1]=m,e[t+2]=f,void(e[t+3]=_);if(d!==_||l!==p||c!==m||h!==f){let u=1-o,v=l*p+c*m+h*f+d*_,y=v>=0?1:-1,g=1-v*v;if(g>Number.EPSILON){let M=Math.sqrt(g),b=Math.atan2(M,v*y);u=Math.sin(u*b)/M,o=Math.sin(o*b)/M}let E=o*y;if(l=l*u+p*E,c=c*u+m*E,h=h*u+f*E,d=d*u+_*E,u===1-o){let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[a],p=s[a+1],m=s[a+2],f=s[a+3];return e[t]=o*f+h*d+l*m-c*p,e[t+1]=l*f+h*p+c*d-o*m,e[t+2]=c*f+h*m+o*p-l*d,e[t+3]=h*f-o*d-l*p-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(s/2),p=l(n/2),m=l(i/2),f=l(s/2);switch(a){case"XYZ":this._x=p*h*d+c*m*f,this._y=c*m*d-p*h*f,this._z=c*h*f+p*m*d,this._w=c*h*d-p*m*f;break;case"YXZ":this._x=p*h*d+c*m*f,this._y=c*m*d-p*h*f,this._z=c*h*f-p*m*d,this._w=c*h*d+p*m*f;break;case"ZXY":this._x=p*h*d-c*m*f,this._y=c*m*d+p*h*f,this._z=c*h*f+p*m*d,this._w=c*h*d-p*m*f;break;case"ZYX":this._x=p*h*d-c*m*f,this._y=c*m*d+p*h*f,this._z=c*h*f-p*m*d,this._w=c*h*d+p*m*f;break;case"YZX":this._x=p*h*d+c*m*f,this._y=c*m*d+p*h*f,this._z=c*h*f-p*m*d,this._w=c*h*d-p*m*f;break;case"XZY":this._x=p*h*d-c*m*f,this._y=c*m*d-p*h*f,this._z=c*h*f+p*m*d,this._w=c*h*d+p*m*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],p=n+o+d;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-l)*m,this._y=(s-c)*m,this._z=(a-i)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(i+a)/m,this._z=(s+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(s-c)/m,this._x=(i+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-i)/m,this._x=(s+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=a*d+this._w*p,this._x=n*d+this._x*p,this._y=i*d+this._y*p,this._z=s*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(s),n*Math.cos(s),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Al.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Al.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-s*d,this.z=i+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ua.copy(this).projectOnVector(e),this.sub(ua)}reflect(e){return this.sub(ua.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ua=new T,Al=new sn,Jt=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Xt):Xt.fromBufferAttribute(s,a),Xt.applyMatrix4(e.matrixWorld),this.expandByPoint(Xt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Dr.copy(n.boundingBox)),Dr.applyMatrix4(e.matrixWorld),this.union(Dr)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Xt),Xt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ir),Ur.subVectors(this.max,ir),yi.subVectors(e.a,ir),xi.subVectors(e.b,ir),Mi.subVectors(e.c,ir),wn.subVectors(xi,yi),Rn.subVectors(Mi,xi),jn.subVectors(yi,Mi);let t=[0,-wn.z,wn.y,0,-Rn.z,Rn.y,0,-jn.z,jn.y,wn.z,0,-wn.x,Rn.z,0,-Rn.x,jn.z,0,-jn.x,-wn.y,wn.x,0,-Rn.y,Rn.x,0,-jn.y,jn.x,0];return!!da(t,yi,xi,Mi,Ur)&&(t=[1,0,0,0,1,0,0,0,1],!!da(t,yi,xi,Mi,Ur)&&(Nr.crossVectors(wn,Rn),t=[Nr.x,Nr.y,Nr.z],da(t,yi,xi,Mi,Ur)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Xt).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},hn=[new T,new T,new T,new T,new T,new T,new T,new T],Xt=new T,Dr=new Jt,yi=new T,xi=new T,Mi=new T,wn=new T,Rn=new T,jn=new T,ir=new T,Ur=new T,Nr=new T,qn=new T;function da(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){qn.fromArray(r,s);let o=i.x*Math.abs(qn.x)+i.y*Math.abs(qn.y)+i.z*Math.abs(qn.z),l=e.dot(qn),c=t.dot(qn),h=n.dot(qn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var xh=new Jt,rr=new T,pa=new T,$t=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):xh.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rr.subVectors(e,this.center);let t=rr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(rr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rr.copy(e.center).add(pa)),this.expandByPoint(rr.copy(e.center).sub(pa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},un=new T,ma=new T,Or=new T,An=new T,fa=new T,Br=new T,ga=new T,ki=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(un.copy(this.origin).addScaledVector(this.direction,t),un.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ma.copy(e).add(t).multiplyScalar(.5),Or.copy(t).sub(e).normalize(),An.copy(this.origin).sub(ma);let s=.5*e.distanceTo(t),a=-this.direction.dot(Or),o=An.dot(this.direction),l=-An.dot(Or),c=An.lengthSq(),h=Math.abs(1-a*a),d,p,m,f;if(h>0)if(d=a*l-o,p=a*o-l,f=s*h,d>=0)if(p>=-f)if(p<=f){let _=1/h;d*=_,p*=_,m=d*(d+a*p+2*o)+p*(a*d+p+2*l)+c}else p=s,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*l)+c;else p=-s,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*l)+c;else p<=-f?(d=Math.max(0,-(-a*s+o)),p=d>0?-s:Math.min(Math.max(-s,-l),s),m=-d*d+p*(p+2*l)+c):p<=f?(d=0,p=Math.min(Math.max(-s,-l),s),m=p*(p+2*l)+c):(d=Math.max(0,-(a*s+o)),p=d>0?s:Math.min(Math.max(-s,-l),s),m=-d*d+p*(p+2*l)+c);else p=a>0?-s:s,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ma).addScaledVector(Or,p),m}intersectSphere(e,t){un.subVectors(e.center,this.origin);let n=un.dot(this.direction),i=un.dot(un)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,i=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,i=(e.min.x-p.x)*c),h>=0?(s=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(s=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-p.z)*d,l=(e.max.z-p.z)*d):(o=(e.max.z-p.z)*d,l=(e.min.z-p.z)*d),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,un)!==null}intersectTriangle(e,t,n,i,s){fa.subVectors(t,e),Br.subVectors(n,e),ga.crossVectors(fa,Br);let a,o=this.direction.dot(ga);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}An.subVectors(this.origin,e);let l=a*this.direction.dot(Br.crossVectors(An,Br));if(l<0)return null;let c=a*this.direction.dot(fa.cross(An));if(c<0||l+c>o)return null;let h=-a*An.dot(ga);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class r{constructor(e,t,n,i,s,a,o,l,c,h,d,p,m,f,_,u){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,d,p,m,f,_,u)}set(e,t,n,i,s,a,o,l,c,h,d,p,m,f,_,u){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=i,v[1]=s,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=d,v[14]=p,v[3]=m,v[7]=f,v[11]=_,v[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/bi.setFromMatrixColumn(e,0).length(),s=1/bi.setFromMatrixColumn(e,1).length(),a=1/bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let p=a*h,m=a*d,f=o*h,_=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=m+f*c,t[5]=p-_*c,t[9]=-o*l,t[2]=_-p*c,t[6]=f+m*c,t[10]=a*l}else if(e.order==="YXZ"){let p=l*h,m=l*d,f=c*h,_=c*d;t[0]=p+_*o,t[4]=f*o-m,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=m*o-f,t[6]=_+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*h,m=l*d,f=c*h,_=c*d;t[0]=p-_*o,t[4]=-a*d,t[8]=f+m*o,t[1]=m+f*o,t[5]=a*h,t[9]=_-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*h,m=a*d,f=o*h,_=o*d;t[0]=l*h,t[4]=f*c-m,t[8]=p*c+_,t[1]=l*d,t[5]=_*c+p,t[9]=m*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,m=a*c,f=o*l,_=o*c;t[0]=l*h,t[4]=_-p*d,t[8]=f*d+m,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*d+f,t[10]=p-_*d}else if(e.order==="XZY"){let p=a*l,m=a*c,f=o*l,_=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=p*d+_,t[5]=a*h,t[9]=m*d-f,t[2]=f*d-m,t[6]=o*h,t[10]=_*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mh,e,bh)}lookAt(e,t,n){let i=this.elements;return It.subVectors(e,t),It.lengthSq()===0&&(It.z=1),It.normalize(),Cn.crossVectors(n,It),Cn.lengthSq()===0&&(Math.abs(n.z)===1?It.x+=1e-4:It.z+=1e-4,It.normalize(),Cn.crossVectors(n,It)),Cn.normalize(),Hr.crossVectors(It,Cn),i[0]=Cn.x,i[4]=Hr.x,i[8]=It.x,i[1]=Cn.y,i[5]=Hr.y,i[9]=It.y,i[2]=Cn.z,i[6]=Hr.z,i[10]=It.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],p=n[9],m=n[13],f=n[2],_=n[6],u=n[10],v=n[14],y=n[3],g=n[7],E=n[11],M=n[15],b=i[0],x=i[4],L=i[8],S=i[12],I=i[1],D=i[5],C=i[9],O=i[13],V=i[2],Q=i[6],de=i[10],K=i[14],X=i[3],$=i[7],W=i[11],te=i[15];return s[0]=a*b+o*I+l*V+c*X,s[4]=a*x+o*D+l*Q+c*$,s[8]=a*L+o*C+l*de+c*W,s[12]=a*S+o*O+l*K+c*te,s[1]=h*b+d*I+p*V+m*X,s[5]=h*x+d*D+p*Q+m*$,s[9]=h*L+d*C+p*de+m*W,s[13]=h*S+d*O+p*K+m*te,s[2]=f*b+_*I+u*V+v*X,s[6]=f*x+_*D+u*Q+v*$,s[10]=f*L+_*C+u*de+v*W,s[14]=f*S+_*O+u*K+v*te,s[3]=y*b+g*I+E*V+M*X,s[7]=y*x+g*D+E*Q+M*$,s[11]=y*L+g*C+E*de+M*W,s[15]=y*S+g*O+E*K+M*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],p=e[10],m=e[14];return e[3]*(+s*l*d-i*c*d-s*o*p+n*c*p+i*o*m-n*l*m)+e[7]*(+t*l*m-t*c*p+s*a*p-i*a*m+i*c*h-s*l*h)+e[11]*(+t*c*d-t*o*m-s*a*d+n*a*m+s*o*h-n*c*h)+e[15]*(-i*o*h-t*l*d+t*o*p+i*a*d-n*a*p+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],p=e[10],m=e[11],f=e[12],_=e[13],u=e[14],v=e[15],y=d*u*c-_*p*c+_*l*m-o*u*m-d*l*v+o*p*v,g=f*p*c-h*u*c-f*l*m+a*u*m+h*l*v-a*p*v,E=h*_*c-f*d*c+f*o*m-a*_*m-h*o*v+a*d*v,M=f*d*l-h*_*l-f*o*p+a*_*p+h*o*u-a*d*u,b=t*y+n*g+i*E+s*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let x=1/b;return e[0]=y*x,e[1]=(_*p*s-d*u*s-_*i*m+n*u*m+d*i*v-n*p*v)*x,e[2]=(o*u*s-_*l*s+_*i*c-n*u*c-o*i*v+n*l*v)*x,e[3]=(d*l*s-o*p*s-d*i*c+n*p*c+o*i*m-n*l*m)*x,e[4]=g*x,e[5]=(h*u*s-f*p*s+f*i*m-t*u*m-h*i*v+t*p*v)*x,e[6]=(f*l*s-a*u*s-f*i*c+t*u*c+a*i*v-t*l*v)*x,e[7]=(a*p*s-h*l*s+h*i*c-t*p*c-a*i*m+t*l*m)*x,e[8]=E*x,e[9]=(f*d*s-h*_*s-f*n*m+t*_*m+h*n*v-t*d*v)*x,e[10]=(a*_*s-f*o*s+f*n*c-t*_*c-a*n*v+t*o*v)*x,e[11]=(h*o*s-a*d*s-h*n*c+t*d*c+a*n*m-t*o*m)*x,e[12]=M*x,e[13]=(h*_*i-f*d*i+f*n*p-t*_*p-h*n*u+t*d*u)*x,e[14]=(f*o*i-a*_*i-f*n*l+t*_*l+a*n*u-t*o*u)*x,e[15]=(a*d*i-h*o*i+h*n*l-t*d*l-a*n*p+t*o*p)*x,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,p=s*c,m=s*h,f=s*d,_=a*h,u=a*d,v=o*d,y=l*c,g=l*h,E=l*d,M=n.x,b=n.y,x=n.z;return i[0]=(1-(_+v))*M,i[1]=(m+E)*M,i[2]=(f-g)*M,i[3]=0,i[4]=(m-E)*b,i[5]=(1-(p+v))*b,i[6]=(u+y)*b,i[7]=0,i[8]=(f+g)*x,i[9]=(u-y)*x,i[10]=(1-(p+_))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=bi.set(i[0],i[1],i[2]).length(),a=bi.set(i[4],i[5],i[6]).length(),o=bi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],jt.copy(this);let l=1/s,c=1/a,h=1/o;return jt.elements[0]*=l,jt.elements[1]*=l,jt.elements[2]*=l,jt.elements[4]*=c,jt.elements[5]*=c,jt.elements[6]*=c,jt.elements[8]*=h,jt.elements[9]*=h,jt.elements[10]*=h,t.setFromRotationMatrix(jt),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),m,f;if(o===Vi)m=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==ms)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);m=-a/(a-s),f=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-i),d=1/(a-s),p=(t+e)*c,m=(n+i)*h,f,_;if(o===Vi)f=(a+s)*d,_=-2*d;else{if(o!==ms)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*d,_=-1*d}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},bi=new T,jt=new Fe,Mh=new T(0,0,0),bh=new T(1,1,1),Cn=new T,Hr=new T,It=new T,Cl=new Fe,Pl=new sn,xs=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],p=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pl.setFromEuler(this),this.setFromQuaternion(Pl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xs.DEFAULT_ORDER="XYZ";var Ms=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},Eh=0,Ll=new T,Ei=new sn,dn=new Fe,Fr=new T,sr=new T,Sh=new T,Th=new sn,Il=new T(1,0,0),Dl=new T(0,1,0),Ul=new T(0,0,1),wh={type:"added"},Rh={type:"removed"},_t=class r extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new T,t=new xs,n=new sn,i=new T(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Ge}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.premultiply(Ei),this}rotateX(e){return this.rotateOnAxis(Il,e)}rotateY(e){return this.rotateOnAxis(Dl,e)}rotateZ(e){return this.rotateOnAxis(Ul,e)}translateOnAxis(e,t){return Ll.copy(e).applyQuaternion(this.quaternion),this.position.add(Ll.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Il,e)}translateY(e){return this.translateOnAxis(Dl,e)}translateZ(e){return this.translateOnAxis(Ul,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fr.copy(e):Fr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dn.lookAt(sr,Fr,this.up):dn.lookAt(Fr,sr,this.up),this.quaternion.setFromRotationMatrix(dn),i&&(dn.extractRotation(i.matrixWorld),Ei.setFromRotationMatrix(dn),this.quaternion.premultiply(Ei.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(wh)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rh)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(dn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,e,Sh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,Th,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let s=t[n];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++){let o=i[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),p=a(e.skeletons),m=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};_t.DEFAULT_UP=new T(0,1,0),_t.DEFAULT_MATRIX_AUTO_UPDATE=!0,_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qt=new T,pn=new T,va=new T,mn=new T,Si=new T,Ti=new T,Nl=new T,_a=new T,ya=new T,xa=new T,zr=!1,ei=class r{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),qt.subVectors(e,t),i.cross(qt);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){qt.subVectors(i,t),pn.subVectors(n,t),va.subVectors(e,t);let a=qt.dot(qt),o=qt.dot(pn),l=qt.dot(va),c=pn.dot(pn),h=pn.dot(va),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let p=1/d,m=(c*l-o*h)*p,f=(a*h-o*l)*p;return s.set(1-m-f,f,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,mn)!==null&&mn.x>=0&&mn.y>=0&&mn.x+mn.y<=1}static getUV(e,t,n,i,s,a,o,l){return zr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),zr=!0),this.getInterpolation(e,t,n,i,s,a,o,l)}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,mn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,mn.x),l.addScaledVector(a,mn.y),l.addScaledVector(o,mn.z),l)}static isFrontFacing(e,t,n,i){return qt.subVectors(n,t),pn.subVectors(e,t),qt.cross(pn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qt.subVectors(this.c,this.b),pn.subVectors(this.a,this.b),.5*qt.cross(pn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,s){return zr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),zr=!0),r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;Si.subVectors(i,n),Ti.subVectors(s,n),_a.subVectors(e,n);let l=Si.dot(_a),c=Ti.dot(_a);if(l<=0&&c<=0)return t.copy(n);ya.subVectors(e,i);let h=Si.dot(ya),d=Ti.dot(ya);if(h>=0&&d<=h)return t.copy(i);let p=l*d-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Si,a);xa.subVectors(e,s);let m=Si.dot(xa),f=Ti.dot(xa);if(f>=0&&m<=f)return t.copy(s);let _=m*c-l*f;if(_<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(Ti,o);let u=h*f-m*d;if(u<=0&&d-h>=0&&m-f>=0)return Nl.subVectors(s,i),o=(d-h)/(d-h+(m-f)),t.copy(i).addScaledVector(Nl,o);let v=1/(u+_+p);return a=_*v,o=p*v,t.copy(n).addScaledVector(Si,a).addScaledVector(Ti,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function Ma(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ye.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ye.workingColorSpace){if(e=Va(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Ma(a,s,e+1/3),this.g=Ma(a,s,e),this.b=Ma(a,s,e-1/3)}return Ye.toWorkingColorSpace(this,i),this}setStyle(e,t=tt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tt){let n=Cc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=ca(e.r),this.g=ca(e.g),this.b=ca(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tt){return Ye.fromWorkingColorSpace(bt.copy(this),e),65536*Math.round(ht(255*bt.r,0,255))+256*Math.round(ht(255*bt.g,0,255))+Math.round(ht(255*bt.b,0,255))}getHexString(e=tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.fromWorkingColorSpace(bt.copy(this),t);let n=bt.r,i=bt.g,s=bt.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(bt.copy(this),t),e.r=bt.r,e.g=bt.g,e.b=bt.b,e}getStyle(e=tt){Ye.fromWorkingColorSpace(bt.copy(this),e);let t=bt.r,n=bt.g,i=bt.b;return e!==tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(Pn),this.setHSL(Pn.h+e,Pn.s+t,Pn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pn),e.getHSL(Gr);let n=hr(Pn.h,Gr.h,t),i=hr(Pn.s,Gr.s,t),s=hr(Pn.l,Gr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bt=new Ie;Ie.NAMES=Cc;var Ah=0,xn=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=1,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oa,this.blendDst=Ba,this.blendEquation=Jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vi,this.stencilZFail=vi,this.stencilZPass=vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ba&&(n.blendDst=this.blendDst),this.blendEquation!==Jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ze=class extends xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Fs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fd=Ch();function Ch(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(8388608&c)==0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var lt=new T,Vr=new he,Ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vr.fromBufferAttribute(this,t),Vr.applyMatrix3(e),this.setXY(t,Vr.x,Vr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.applyMatrix3(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.applyMatrix4(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.applyNormalMatrix(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.transformDirection(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array),s=St(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bl&&(e.usage=this.usage),e}};var bs=class extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Es=class extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var De=class extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Ph=0,Bt=new Fe,ba=new _t,wi=new T,Dt=new Jt,ar=new Jt,ft=new T,Ke=class r extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ac(e)?Es:bs)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ge().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bt.makeRotationFromQuaternion(e),this.applyMatrix4(Bt),this}rotateX(e){return Bt.makeRotationX(e),this.applyMatrix4(Bt),this}rotateY(e){return Bt.makeRotationY(e),this.applyMatrix4(Bt),this}rotateZ(e){return Bt.makeRotationZ(e),this.applyMatrix4(Bt),this}translate(e,t,n){return Bt.makeTranslation(e,t,n),this.applyMatrix4(Bt),this}scale(e,t,n){return Bt.makeScale(e,t,n),this.applyMatrix4(Bt),this}lookAt(e){return ba.lookAt(e),ba.updateMatrix(),this.applyMatrix4(ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wi).negate(),this.translate(wi.x,wi.y,wi.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new De(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Dt.setFromBufferAttribute(s),this.morphTargetsRelative?(ft.addVectors(this.boundingBox.min,Dt.min),this.boundingBox.expandByPoint(ft),ft.addVectors(this.boundingBox.max,Dt.max),this.boundingBox.expandByPoint(ft)):(this.boundingBox.expandByPoint(Dt.min),this.boundingBox.expandByPoint(Dt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new T,1/0);if(e){let n=this.boundingSphere.center;if(Dt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ar.setFromBufferAttribute(o),this.morphTargetsRelative?(ft.addVectors(Dt.min,ar.min),Dt.expandByPoint(ft),ft.addVectors(Dt.max,ar.max),Dt.expandByPoint(ft)):(Dt.expandByPoint(ar.min),Dt.expandByPoint(ar.max))}Dt.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)ft.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(ft));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ft.fromBufferAttribute(o,c),l&&(wi.fromBufferAttribute(e,c),ft.add(wi)),i=Math.max(i,n.distanceToSquared(ft))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.array,i=t.position.array,s=t.normal.array,a=t.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let I=0;I<o;I++)c[I]=new T,h[I]=new T;let d=new T,p=new T,m=new T,f=new he,_=new he,u=new he,v=new T,y=new T;function g(I,D,C){d.fromArray(i,3*I),p.fromArray(i,3*D),m.fromArray(i,3*C),f.fromArray(a,2*I),_.fromArray(a,2*D),u.fromArray(a,2*C),p.sub(d),m.sub(d),_.sub(f),u.sub(f);let O=1/(_.x*u.y-u.x*_.y);isFinite(O)&&(v.copy(p).multiplyScalar(u.y).addScaledVector(m,-_.y).multiplyScalar(O),y.copy(m).multiplyScalar(_.x).addScaledVector(p,-u.x).multiplyScalar(O),c[I].add(v),c[D].add(v),c[C].add(v),h[I].add(y),h[D].add(y),h[C].add(y))}let E=this.groups;E.length===0&&(E=[{start:0,count:n.length}]);for(let I=0,D=E.length;I<D;++I){let C=E[I],O=C.start;for(let V=O,Q=O+C.count;V<Q;V+=3)g(n[V+0],n[V+1],n[V+2])}let M=new T,b=new T,x=new T,L=new T;function S(I){x.fromArray(s,3*I),L.copy(x);let D=c[I];M.copy(D),M.sub(x.multiplyScalar(x.dot(D))).normalize(),b.crossVectors(L,D);let C=b.dot(h[I])<0?-1:1;l[4*I]=M.x,l[4*I+1]=M.y,l[4*I+2]=M.z,l[4*I+3]=C}for(let I=0,D=E.length;I<D;++I){let C=E[I],O=C.start;for(let V=O,Q=O+C.count;V<Q;V+=3)S(n[V+0]),S(n[V+1]),S(n[V+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ut(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let i=new T,s=new T,a=new T,o=new T,l=new T,c=new T,h=new T,d=new T;if(e)for(let p=0,m=e.count;p<m;p+=3){let f=e.getX(p+0),_=e.getX(p+1),u=e.getX(p+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,u),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,u),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(u,c.x,c.y,c.z)}else for(let p=0,m=t.count;p<m;p+=3)i.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ft.fromBufferAttribute(e,t),ft.normalize(),e.setXYZ(t,ft.x,ft.y,ft.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,p=new c.constructor(l.length*h),m=0,f=0;for(let _=0,u=l.length;_<u;_++){m=o.isInterleavedBufferAttribute?l[_]*o.data.stride+o.offset:l[_]*h;for(let v=0;v<h;v++)p[f++]=c[m++]}return new Ut(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let p=e(c[h],n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,p=c.length;d<p;d++){let m=c[d];h.push(m.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let p=0,m=d.length;p<m;p++)h.push(d[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ol=new Fe,Yn=new ki,kr=new $t,Bl=new T,Ri=new T,Ai=new T,Ci=new T,Ea=new T,Wr=new T,Xr=new he,jr=new he,qr=new he,Hl=new T,Fl=new T,zl=new T,Yr=new T,Zr=new T,ce=class extends _t{constructor(e=new Ke,t=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Wr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(Ea.fromBufferAttribute(d,e),a?Wr.addScaledVector(Ea,h):Wr.addScaledVector(Ea.sub(t),h))}t.add(Wr)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(s),Yn.copy(e.ray).recast(e.near),kr.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(kr,Bl)===null||Yn.origin.distanceToSquared(Bl)>(e.far-e.near)**2))return;Ol.copy(s).invert(),Yn.copy(e.ray).applyMatrix4(Ol),n.boundingBox!==null&&Yn.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Yn)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,p=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,_=p.length;f<_;f++){let u=p[f],v=a[u.materialIndex];for(let y=Math.max(u.start,m.start),g=Math.min(o.count,Math.min(u.start+u.count,m.start+m.count));y<g;y+=3)i=Kr(this,v,e,n,c,h,d,o.getX(y),o.getX(y+1),o.getX(y+2)),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=u.materialIndex,t.push(i))}else for(let f=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);f<_;f+=3)i=Kr(this,a,e,n,c,h,d,o.getX(f),o.getX(f+1),o.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),t.push(i));else if(l!==void 0)if(Array.isArray(a))for(let f=0,_=p.length;f<_;f++){let u=p[f],v=a[u.materialIndex];for(let y=Math.max(u.start,m.start),g=Math.min(l.count,Math.min(u.start+u.count,m.start+m.count));y<g;y+=3)i=Kr(this,v,e,n,c,h,d,y,y+1,y+2),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=u.materialIndex,t.push(i))}else for(let f=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);f<_;f+=3)i=Kr(this,a,e,n,c,h,d,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}};function Kr(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,Ri),r.getVertexPosition(l,Ai),r.getVertexPosition(c,Ci);let h=(function(d,p,m,f,_,u,v,y){let g;if(g=p.side===Et?f.intersectTriangle(v,u,_,!0,y):f.intersectTriangle(_,u,v,p.side===Nn,y),g===null)return null;Zr.copy(y),Zr.applyMatrix4(d.matrixWorld);let E=m.ray.origin.distanceTo(Zr);return E<m.near||E>m.far?null:{distance:E,point:Zr.clone(),object:d}})(r,e,t,n,Ri,Ai,Ci,Yr);if(h){i&&(Xr.fromBufferAttribute(i,o),jr.fromBufferAttribute(i,l),qr.fromBufferAttribute(i,c),h.uv=ei.getInterpolation(Yr,Ri,Ai,Ci,Xr,jr,qr,new he)),s&&(Xr.fromBufferAttribute(s,o),jr.fromBufferAttribute(s,l),qr.fromBufferAttribute(s,c),h.uv1=ei.getInterpolation(Yr,Ri,Ai,Ci,Xr,jr,qr,new he),h.uv2=h.uv1),a&&(Hl.fromBufferAttribute(a,o),Fl.fromBufferAttribute(a,l),zl.fromBufferAttribute(a,c),h.normal=ei.getInterpolation(Yr,Ri,Ai,Ci,Hl,Fl,zl,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new T,materialIndex:0};ei.getNormal(Ri,Ai,Ci,d.normal),h.face=d}return h}var Ne=class r extends Ke{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],p=0,m=0;function f(_,u,v,y,g,E,M,b,x,L,S){let I=E/x,D=M/L,C=E/2,O=M/2,V=b/2,Q=x+1,de=L+1,K=0,X=0,$=new T;for(let W=0;W<de;W++){let te=W*D-O;for(let fe=0;fe<Q;fe++){let P=fe*I-C;$[_]=P*y,$[u]=te*g,$[v]=V,c.push($.x,$.y,$.z),$[_]=0,$[u]=0,$[v]=b>0?1:-1,h.push($.x,$.y,$.z),d.push(fe/x),d.push(1-W/L),K+=1}}for(let W=0;W<L;W++)for(let te=0;te<x;te++){let fe=p+te+Q*W,P=p+te+Q*(W+1),A=p+(te+1)+Q*(W+1),j=p+(te+1)+Q*W;l.push(fe,P,j),l.push(P,A,j),X+=6}o.addGroup(m,X,S),m+=X,p+=K}f("z","y","x",-1,-1,n,t,e,a,s,0),f("z","y","x",1,-1,n,t,-e,a,s,1),f("x","z","y",1,1,e,n,t,i,a,2),f("x","z","y",1,-1,e,n,-t,i,a,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Wi(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Tt(r){let e={};for(let t=0;t<r.length;t++){let n=Wi(r[t]);for(let i in n)e[i]=n[i]}return e}function Pc(r){return r.getRenderTarget()===null?r.outputColorSpace:Ye.workingColorSpace}var Lh={clone:Wi,merge:Tt},Mn=class extends xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wi(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},_r=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Vi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gt=class extends _r{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*vr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Oi*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*vr*Math.atan(Math.tan(.5*Oi*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Oi*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Pi=-90,ja=class extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new gt(Pi,1,e,t);i.layers=this.layers,this.add(i);let s=new gt(Pi,1,e,t);s.layers=this.layers,this.add(s);let a=new gt(Pi,1,e,t);a.layers=this.layers,this.add(a);let o=new gt(Pi,1,e,t);o.layers=this.layers,this.add(o);let l=new gt(Pi,1,e,t);l.layers=this.layers,this.add(l);let c=new gt(Pi,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Vi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==ms)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,p,m),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Ss=class extends Ht{constructor(e,t,n,i,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Fi,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qa=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(ur("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===ri?tt:rn),this.texture=new Ss(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Yt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ne(5,5,5),s=new Mn({name:"CubemapFromEquirect",uniforms:Wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Et,blending:0});s.uniforms.tEquirect.value=t;let a=new ce(i,s),o=t.minFilter;return t.minFilter===ls&&(t.minFilter=Yt),new ja(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},Sa=new T,Ih=new T,Dh=new Ge,gn=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Sa.subVectors(n,t).cross(Ih.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Sa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Dh.getNormalMatrix(e),i=this.coplanarPoint(Sa).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zn=new $t,Jr=new T,Xi=class{constructor(e=new gn,t=new gn,n=new gn,i=new gn,s=new gn,a=new gn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],p=i[7],m=i[8],f=i[9],_=i[10],u=i[11],v=i[12],y=i[13],g=i[14],E=i[15];if(n[0].setComponents(l-s,p-c,u-m,E-v).normalize(),n[1].setComponents(l+s,p+c,u+m,E+v).normalize(),n[2].setComponents(l+a,p+h,u+f,E+y).normalize(),n[3].setComponents(l-a,p-h,u-f,E-y).normalize(),n[4].setComponents(l-o,p-d,u-_,E-g).normalize(),t===Vi)n[5].setComponents(l+o,p+d,u+_,E+g).normalize();else{if(t!==ms)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,d,_,g).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(e){return Zn.center.set(0,0,0),Zn.radius=.7071067811865476,Zn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Jr.x=i.normal.x>0?e.max.x:e.min.x,Jr.y=i.normal.y>0?e.max.y:e.min.y,Jr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Lc(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Uh(r,e){let t=e.isWebGL2,n=new WeakMap;return{get:function(i){return i.isInterleavedBufferAttribute&&(i=i.data),n.get(i)},remove:function(i){i.isInterleavedBufferAttribute&&(i=i.data);let s=n.get(i);s&&(r.deleteBuffer(s.buffer),n.delete(i))},update:function(i,s){if(i.isGLBufferAttribute){let o=n.get(i);return void((!o||o.version<i.version)&&n.set(i,{buffer:i.buffer,type:i.type,bytesPerElement:i.elementSize,version:i.version}))}i.isInterleavedBufferAttribute&&(i=i.data);let a=n.get(i);if(a===void 0)n.set(i,(function(o,l){let c=o.array,h=o.usage,d=c.byteLength,p=r.createBuffer(),m;if(r.bindBuffer(l,p),r.bufferData(l,c,h),o.onUploadCallback(),c instanceof Float32Array)m=r.FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");m=r.HALF_FLOAT}else m=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=r.SHORT;else if(c instanceof Uint32Array)m=r.UNSIGNED_INT;else if(c instanceof Int32Array)m=r.INT;else if(c instanceof Int8Array)m=r.BYTE;else if(c instanceof Uint8Array)m=r.UNSIGNED_BYTE;else{if(!(c instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);m=r.UNSIGNED_BYTE}return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}})(i,s));else if(a.version<i.version){if(a.size!==i.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,c){let h=l.array,d=l._updateRange,p=l.updateRanges;if(r.bindBuffer(c,o),d.count===-1&&p.length===0&&r.bufferSubData(c,0,h),p.length!==0){for(let m=0,f=p.length;m<f;m++){let _=p[m];t?r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count):r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h.subarray(_.start,_.start+_.count))}l.clearUpdateRanges()}d.count!==-1&&(t?r.bufferSubData(c,d.offset*h.BYTES_PER_ELEMENT,h,d.offset,d.count):r.bufferSubData(c,d.offset*h.BYTES_PER_ELEMENT,h.subarray(d.offset,d.offset+d.count)),d.count=-1),l.onUploadCallback()})(a.buffer,i,s),a.version=i.version}}}}var an=class r extends Ke{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,p=t/l,m=[],f=[],_=[],u=[];for(let v=0;v<h;v++){let y=v*p-a;for(let g=0;g<c;g++){let E=g*d-s;f.push(E,-y,0),_.push(0,0,1),u.push(g/o),u.push(1-v/l)}}for(let v=0;v<l;v++)for(let y=0;y<o;y++){let g=y+c*v,E=y+c*(v+1),M=y+1+c*(v+1),b=y+1+c*v;m.push(g,E,b),m.push(E,M,b)}this.setIndex(m),this.setAttribute("position",new De(f,3)),this.setAttribute("normal",new De(_,3)),this.setAttribute("uv",new De(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},He={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},_e={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},tn={basic:{uniforms:Tt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Tt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ie(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Tt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Tt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Tt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Ie(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Tt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Tt([_e.points,_e.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Tt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Tt([_e.common,_e.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Tt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Tt([_e.sprite,_e.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Tt([_e.common,_e.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Tt([_e.lights,_e.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};tn.physical={uniforms:Tt([tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var $r={r:0,b:0,g:0};function Nh(r,e,t,n,i,s,a){let o=new Ie(0),l,c,h=s===!0?0:1,d=null,p=0,m=null;function f(_,u){_.getRGB($r,Pc(r)),n.buffers.color.setClear($r.r,$r.g,$r.b,u,a)}return{getClearColor:function(){return o},setClearColor:function(_,u=1){o.set(_),h=u,f(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(_){h=_,f(o,h)},render:function(_,u){let v=!1,y=u.isScene===!0?u.background:null;y&&y.isTexture&&(y=(u.backgroundBlurriness>0?t:e).get(y)),y===null?f(o,h):y&&y.isColor&&(f(y,1),v=!0);let g=r.xr.getEnvironmentBlendMode();g==="additive"?n.buffers.color.setClear(0,0,0,1,a):g==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||v)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),y&&(y.isCubeTexture||y.mapping===zs)?(c===void 0&&(c=new ce(new Ne(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:Wi(tn.backgroundCube.uniforms),vertexShader:tn.backgroundCube.vertexShader,fragmentShader:tn.backgroundCube.fragmentShader,side:Et,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,c.material.toneMapped=Ye.getTransfer(y.colorSpace)!==$e,d===y&&p===y.version&&m===r.toneMapping||(c.material.needsUpdate=!0,d=y,p=y.version,m=r.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ce(new an(2,2),new Mn({name:"BackgroundMaterial",uniforms:Wi(tn.background.uniforms),vertexShader:tn.background.vertexShader,fragmentShader:tn.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(y.colorSpace)!==$e,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),d===y&&p===y.version&&m===r.toneMapping||(l.material.needsUpdate=!0,d=y,p=y.version,m=r.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}}}function Oh(r,e,t,n){let i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||s!==null,o={},l=m(null),c=l,h=!1;function d(M){return n.isWebGL2?r.bindVertexArray(M):s.bindVertexArrayOES(M)}function p(M){return n.isWebGL2?r.deleteVertexArray(M):s.deleteVertexArrayOES(M)}function m(M){let b=[],x=[],L=[];for(let S=0;S<i;S++)b[S]=0,x[S]=0,L[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:x,attributeDivisors:L,object:M,attributes:{},index:null}}function f(){let M=c.newAttributes;for(let b=0,x=M.length;b<x;b++)M[b]=0}function _(M){u(M,0)}function u(M,b){let x=c.newAttributes,L=c.enabledAttributes,S=c.attributeDivisors;x[M]=1,L[M]===0&&(r.enableVertexAttribArray(M),L[M]=1),S[M]!==b&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](M,b),S[M]=b)}function v(){let M=c.newAttributes,b=c.enabledAttributes;for(let x=0,L=b.length;x<L;x++)b[x]!==M[x]&&(r.disableVertexAttribArray(x),b[x]=0)}function y(M,b,x,L,S,I,D){D===!0?r.vertexAttribIPointer(M,b,x,S,I):r.vertexAttribPointer(M,b,x,L,S,I)}function g(){E(),h=!0,c!==l&&(c=l,d(c.object))}function E(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(M,b,x,L,S){let I=!1;if(a){let D=(function(C,O,V){let Q=V.wireframe===!0,de=o[C.id];de===void 0&&(de={},o[C.id]=de);let K=de[O.id];K===void 0&&(K={},de[O.id]=K);let X=K[Q];return X===void 0&&(X=m(n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()),K[Q]=X),X})(L,x,b);c!==D&&(c=D,d(c.object)),I=(function(C,O,V,Q){let de=c.attributes,K=O.attributes,X=0,$=V.getAttributes();for(let W in $)if($[W].location>=0){let te=de[W],fe=K[W];if(fe===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(fe=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(fe=C.instanceColor)),te===void 0||te.attribute!==fe||fe&&te.data!==fe.data)return!0;X++}return c.attributesNum!==X||c.index!==Q})(M,L,x,S),I&&(function(C,O,V,Q){let de={},K=O.attributes,X=0,$=V.getAttributes();for(let W in $)if($[W].location>=0){let te=K[W];te===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(te=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(te=C.instanceColor));let fe={};fe.attribute=te,te&&te.data&&(fe.data=te.data),de[W]=fe,X++}c.attributes=de,c.attributesNum=X,c.index=Q})(M,L,x,S)}else{let D=b.wireframe===!0;c.geometry===L.id&&c.program===x.id&&c.wireframe===D||(c.geometry=L.id,c.program=x.id,c.wireframe=D,I=!0)}S!==null&&t.update(S,r.ELEMENT_ARRAY_BUFFER),(I||h)&&(h=!1,(function(D,C,O,V){if(n.isWebGL2===!1&&(D.isInstancedMesh||V.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;f();let Q=V.attributes,de=O.getAttributes(),K=C.defaultAttributeValues;for(let X in de){let $=de[X];if($.location>=0){let W=Q[X];if(W===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(W=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(W=D.instanceColor)),W!==void 0){let te=W.normalized,fe=W.itemSize,P=t.get(W);if(P===void 0)continue;let A=P.buffer,j=P.type,ae=P.bytesPerElement,H=n.isWebGL2===!0&&(j===r.INT||j===r.UNSIGNED_INT||W.gpuType===xc);if(W.isInterleavedBufferAttribute){let ie=W.data,z=ie.stride,k=W.offset;if(ie.isInstancedInterleavedBuffer){for(let Y=0;Y<$.locationSize;Y++)u($.location+Y,ie.meshPerAttribute);D.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Y=0;Y<$.locationSize;Y++)_($.location+Y);r.bindBuffer(r.ARRAY_BUFFER,A);for(let Y=0;Y<$.locationSize;Y++)y($.location+Y,fe/$.locationSize,j,te,z*ae,(k+fe/$.locationSize*Y)*ae,H)}else{if(W.isInstancedBufferAttribute){for(let ie=0;ie<$.locationSize;ie++)u($.location+ie,W.meshPerAttribute);D.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ie=0;ie<$.locationSize;ie++)_($.location+ie);r.bindBuffer(r.ARRAY_BUFFER,A);for(let ie=0;ie<$.locationSize;ie++)y($.location+ie,fe/$.locationSize,j,te,fe*ae,fe/$.locationSize*ie*ae,H)}}else if(K!==void 0){let te=K[X];if(te!==void 0)switch(te.length){case 2:r.vertexAttrib2fv($.location,te);break;case 3:r.vertexAttrib3fv($.location,te);break;case 4:r.vertexAttrib4fv($.location,te);break;default:r.vertexAttrib1fv($.location,te)}}}}v()})(M,b,x,L),S!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(S).buffer))},reset:g,resetDefaultState:E,dispose:function(){g();for(let M in o){let b=o[M];for(let x in b){let L=b[x];for(let S in L)p(L[S].object),delete L[S];delete b[x]}delete o[M]}},releaseStatesOfGeometry:function(M){if(o[M.id]===void 0)return;let b=o[M.id];for(let x in b){let L=b[x];for(let S in L)p(L[S].object),delete L[S];delete b[x]}delete o[M.id]},releaseStatesOfProgram:function(M){for(let b in o){let x=o[b];if(x[M.id]===void 0)continue;let L=x[M.id];for(let S in L)p(L[S].object),delete L[S];delete x[M.id]}},initAttributes:f,enableAttribute:_,disableUnusedAttributes:v}}function Bh(r,e,t,n){let i=n.isWebGL2,s;this.setMode=function(a){s=a},this.render=function(a,o){r.drawArrays(s,a,o),t.update(o,s,1)},this.renderInstances=function(a,o,l){if(l===0)return;let c,h;if(i)c=r,h="drawArraysInstanced";else if(c=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",c===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[h](s,a,o,l),t.update(o,s,l)},this.renderMultiDraw=function(a,o,l){if(l===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<l;h++)this.render(a[h],o[h]);else{c.multiDrawArraysWEBGL(s,a,0,o,0,l);let h=0;for(let d=0;d<l;d++)h+=o[d];t.update(h,s,1)}}}function Hh(r,e,t){let n;function i(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=i(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=s||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),u=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),y=d>0,g=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:l,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:i,precision:a,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:_,maxVaryings:u,maxFragmentUniforms:v,vertexTextures:y,floatFragmentTextures:g,floatVertexTextures:y&&g,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}function Fh(r){let e=this,t=null,n=0,i=!1,s=!1,a=new gn,o=new Ge,l={value:null,needsUpdate:!1};function c(h,d,p,m){let f=h!==null?h.length:0,_=null;if(f!==0){if(_=l.value,m!==!0||_===null){let u=p+4*f,v=d.matrixWorldInverse;o.getNormalMatrix(v),(_===null||_.length<u)&&(_=new Float32Array(u));for(let y=0,g=p;y!==f;++y,g+=4)a.copy(h[y]).applyMatrix4(v,o),a.normal.toArray(_,g),_[g+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,_}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||i;return i=d,n=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,p){let m=h.clippingPlanes,f=h.clipIntersection,_=h.clipShadows,u=r.get(h);if(!i||m===null||m.length===0||s&&!_)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let v=s?0:n,y=4*v,g=u.clippingState||null;l.value=g,g=c(m,d,y,p);for(let E=0;E!==y;++E)g[E]=t[E];u.clippingState=g,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=v}}}function zh(r){let e=new WeakMap;function t(i,s){return s===Ha?i.mapping=Fi:s===Fa&&(i.mapping=zi),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===Ha||s===Fa){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new qa(a.height/2);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var Ts=class extends _r{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gl=[.125,.215,.35,.446,.526,.582],or=20,Ta=new Ts,Vl=new Ie,wa=null,Ra=0,Aa=0,Kn=(1+Math.sqrt(5))/2,Li=1/Kn,kl=[new T(1,1,1),new T(-1,1,1),new T(1,1,-1),new T(-1,1,-1),new T(0,Kn,Li),new T(0,Kn,-Li),new T(Li,0,Kn),new T(-Li,0,Kn),new T(Kn,Li,0),new T(-Kn,Li,0)],ws=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){wa=this._renderer.getRenderTarget(),Ra=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wa,Ra,Aa),e.scissorTest=!1,Qr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fi||e.mapping===zi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wa=this._renderer.getRenderTarget(),Ra=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Yt,minFilter:Yt,generateMipmaps:!1,type:gr,format:nn,colorSpace:_n,depthBuffer:!1},i=Wl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wl(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,d=a-4+1+Gl.length;for(let p=0;p<d;p++){let m=Math.pow(2,h);l.push(m);let f=1/m;p>a-4?f=Gl[p-a+4-1]:p===0&&(f=0),c.push(f);let _=1/(m-2),u=-_,v=1+_,y=[u,u,v,u,v,v,u,u,v,v,u,v],g=6,E=6,M=3,b=2,x=1,L=new Float32Array(M*E*g),S=new Float32Array(b*E*g),I=new Float32Array(x*E*g);for(let C=0;C<g;C++){let O=C%3*2/3-1,V=C>2?0:-1,Q=[O,V,0,O+2/3,V,0,O+2/3,V+1,0,O,V,0,O+2/3,V+1,0,O,V+1,0];L.set(Q,M*E*C),S.set(y,b*E*C);let de=[C,C,C,C,C,C];I.set(de,x*E*C)}let D=new Ke;D.setAttribute("position",new Ut(L,M)),D.setAttribute("uv",new Ut(S,b)),D.setAttribute("faceIndex",new Ut(I,x)),o.push(D),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(or),h=new T(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:or,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Uo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new ce(this._lodPlanes[0],e);this._renderer.compile(t,Ta)}_sceneToCubeUV(e,t,n,i){let s=new gt(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Vl),l.toneMapping=Dn,l.autoClear=!1;let d=new Ze({name:"PMREM.Background",side:Et,depthWrite:!1,depthTest:!1}),p=new ce(new Ne,d),m=!1,f=e.background;f?f.isColor&&(d.color.copy(f),e.background=null,m=!0):(d.color.copy(Vl),m=!0);for(let _=0;_<6;_++){let u=_%3;u===0?(s.up.set(0,a[_],0),s.lookAt(o[_],0,0)):u===1?(s.up.set(0,0,a[_]),s.lookAt(0,o[_],0)):(s.up.set(0,a[_],0),s.lookAt(0,0,o[_]));let v=this._cubeSize;Qr(i,u*v,_>2?v:0,v,v),l.setRenderTarget(i),m&&l.render(p,s),l.render(e,s)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Fi||e.mapping===zi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=jl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xl());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new ce(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Qr(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Ta)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=kl[(i-1)%kl.length];this._blur(e,i-1,i,s,a)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new ce(this._lodPlanes[i],c),d=c.uniforms,p=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*p):2*Math.PI/39,f=s/m,_=isFinite(s)?1+Math.floor(3*f):or;_>or&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to 20`);let u=[],v=0;for(let E=0;E<or;++E){let M=E/f,b=Math.exp(-M*M/2);u.push(b),E===0?v+=b:E<_&&(v+=2*b)}for(let E=0;E<u.length;E++)u[E]=u[E]/v;d.envMap.value=e.texture,d.samples.value=_,d.weights.value=u,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;let g=this._sizeLods[i];Qr(t,3*g*(i>y-4?i-y+4:0),4*(this._cubeSize-g),3*g,2*g),l.setRenderTarget(t),l.render(h,Ta)}};function Wl(r,e,t){let n=new yn(r,e,t);return n.texture.mapping=zs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qr(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Xl(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function jl(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Uo(){return`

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
	`}function Gh(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===Ha||s===Fa,o=s===Fi||s===zi;if(a||o){if(i.isRenderTargetTexture&&i.needsPMREMUpdate===!0){i.needsPMREMUpdate=!1;let l=e.get(i);return t===null&&(t=new ws(r)),l=a?t.fromEquirectangular(i,l):t.fromCubemap(i,l),e.set(i,l),l.texture}if(e.has(i))return e.get(i).texture;{let l=i.image;if(a&&l&&l.height>0||o&&l&&(function(c){let h=0,d=6;for(let p=0;p<d;p++)c[p]!==void 0&&h++;return h===d})(l)){t===null&&(t=new ws(r));let c=a?t.fromEquirectangular(i):t.fromCubemap(i);return e.set(i,c),i.addEventListener("dispose",n),c.texture}return null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Vh(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function kh(r,e,t,n){let i={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);for(let d in c.morphAttributes){let p=c.morphAttributes[d];for(let m=0,f=p.length;m<f;m++)e.remove(p[m])}c.removeEventListener("dispose",a),delete i[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,d=l.attributes.position,p=0;if(h!==null){let _=h.array;p=h.version;for(let u=0,v=_.length;u<v;u+=3){let y=_[u+0],g=_[u+1],E=_[u+2];c.push(y,g,g,E,E,y)}}else{if(d===void 0)return;{let _=d.array;p=d.version;for(let u=0,v=_.length/3-1;u<v;u+=3){let y=u+0,g=u+1,E=u+2;c.push(y,g,g,E,E,y)}}}let m=new(Ac(c)?Es:bs)(c,1);m.version=p;let f=s.get(l);f&&e.remove(f),s.set(l,m)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)e.update(c[d],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let d in h){let p=h[d];for(let m=0,f=p.length;m<f;m++)e.update(p[m],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function Wh(r,e,t,n){let i=n.isWebGL2,s,a,o;this.setMode=function(l){s=l},this.setIndex=function(l){a=l.type,o=l.bytesPerElement},this.render=function(l,c){r.drawElements(s,c,a,l*o),t.update(c,s,1)},this.renderInstances=function(l,c,h){if(h===0)return;let d,p;if(i)d=r,p="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",d===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");d[p](s,c,a,l*o,h),t.update(c,s,h)},this.renderMultiDraw=function(l,c,h){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<h;p++)this.render(l[p]/o,c[p]);else{d.multiDrawElementsWEBGL(s,c,0,a,l,0,h);let p=0;for(let m=0;m<h;m++)p+=c[m];t.update(p,s,1)}}}function Xh(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function jh(r,e){return r[0]-e[0]}function qh(r,e){return Math.abs(e[1])-Math.abs(r[1])}function Yh(r,e,t){let n={},i=new Float32Array(8),s=new WeakMap,a=new ct,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,c,h){let d=l.morphTargetInfluences;if(e.isWebGL2===!0){let p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,m=p!==void 0?p.length:0,f=s.get(c);if(f===void 0||f.count!==m){let O=function(){D.dispose(),s.delete(c),c.removeEventListener("dispose",O)};f!==void 0&&f.texture.dispose();let v=c.morphAttributes.position!==void 0,y=c.morphAttributes.normal!==void 0,g=c.morphAttributes.color!==void 0,E=c.morphAttributes.position||[],M=c.morphAttributes.normal||[],b=c.morphAttributes.color||[],x=0;v===!0&&(x=1),y===!0&&(x=2),g===!0&&(x=3);let L=c.attributes.position.count*x,S=1;L>e.maxTextureSize&&(S=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);let I=new Float32Array(L*S*4*m),D=new ys(I,L,S,m);D.type=In,D.needsUpdate=!0;let C=4*x;for(let V=0;V<m;V++){let Q=E[V],de=M[V],K=b[V],X=L*S*4*V;for(let $=0;$<Q.count;$++){let W=$*C;v===!0&&(a.fromBufferAttribute(Q,$),I[X+W+0]=a.x,I[X+W+1]=a.y,I[X+W+2]=a.z,I[X+W+3]=0),y===!0&&(a.fromBufferAttribute(de,$),I[X+W+4]=a.x,I[X+W+5]=a.y,I[X+W+6]=a.z,I[X+W+7]=0),g===!0&&(a.fromBufferAttribute(K,$),I[X+W+8]=a.x,I[X+W+9]=a.y,I[X+W+10]=a.z,I[X+W+11]=K.itemSize===4?a.w:1)}}f={count:m,texture:D,size:new he(L,S)},s.set(c,f),c.addEventListener("dispose",O)}let _=0;for(let v=0;v<d.length;v++)_+=d[v];let u=c.morphTargetsRelative?1:1-_;h.getUniforms().setValue(r,"morphTargetBaseInfluence",u),h.getUniforms().setValue(r,"morphTargetInfluences",d),h.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}else{let p=d===void 0?0:d.length,m=n[c.id];if(m===void 0||m.length!==p){m=[];for(let y=0;y<p;y++)m[y]=[y,0];n[c.id]=m}for(let y=0;y<p;y++){let g=m[y];g[0]=y,g[1]=d[y]}m.sort(qh);for(let y=0;y<8;y++)y<p&&m[y][1]?(o[y][0]=m[y][0],o[y][1]=m[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(jh);let f=c.morphAttributes.position,_=c.morphAttributes.normal,u=0;for(let y=0;y<8;y++){let g=o[y],E=g[0],M=g[1];E!==Number.MAX_SAFE_INTEGER&&M?(f&&c.getAttribute("morphTarget"+y)!==f[E]&&c.setAttribute("morphTarget"+y,f[E]),_&&c.getAttribute("morphNormal"+y)!==_[E]&&c.setAttribute("morphNormal"+y,_[E]),i[y]=M,u+=M):(f&&c.hasAttribute("morphTarget"+y)===!0&&c.deleteAttribute("morphTarget"+y),_&&c.hasAttribute("morphNormal"+y)===!0&&c.deleteAttribute("morphNormal"+y),i[y]=0)}let v=c.morphTargetsRelative?1:1-u;h.getUniforms().setValue(r,"morphTargetBaseInfluence",v),h.getUniforms().setValue(r,"morphTargetInfluences",i)}}}}function Zh(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(i.get(c)!==o&&(e.update(c),i.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return c},dispose:function(){i=new WeakMap}}}var Rs=class extends Ht{constructor(e,t,n,i,s,a,o,l,c,h){if((h=h!==void 0?h:ii)!==ii&&h!==Gi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ii&&(n=Ln),n===void 0&&h===Gi&&(n=ni),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:wt,this.minFilter=l!==void 0?l:wt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ic=new Ht,Dc=new Rs(1,1);Dc.compareFunction=515;var Uc=new ys,Nc=new Xa,Oc=new Ss,ql=[],Yl=[],Zl=new Float32Array(16),Kl=new Float32Array(9),Jl=new Float32Array(4);function Zi(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=ql[i];if(s===void 0&&(s=new Float32Array(i),ql[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function ut(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function dt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Vs(r,e){let t=Yl[e];t===void 0&&(t=new Int32Array(e),Yl[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Kh(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Jh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;r.uniform2fv(this.addr,e),dt(t,e)}}function $h(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ut(t,e))return;r.uniform3fv(this.addr,e),dt(t,e)}}function Qh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;r.uniform4fv(this.addr,e),dt(t,e)}}function eu(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(ut(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),dt(t,e)}else{if(ut(t,n))return;Jl.set(n),r.uniformMatrix2fv(this.addr,!1,Jl),dt(t,n)}}function tu(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(ut(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),dt(t,e)}else{if(ut(t,n))return;Kl.set(n),r.uniformMatrix3fv(this.addr,!1,Kl),dt(t,n)}}function nu(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(ut(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),dt(t,e)}else{if(ut(t,n))return;Zl.set(n),r.uniformMatrix4fv(this.addr,!1,Zl),dt(t,n)}}function iu(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function ru(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;r.uniform2iv(this.addr,e),dt(t,e)}}function su(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ut(t,e))return;r.uniform3iv(this.addr,e),dt(t,e)}}function au(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;r.uniform4iv(this.addr,e),dt(t,e)}}function ou(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function lu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;r.uniform2uiv(this.addr,e),dt(t,e)}}function cu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ut(t,e))return;r.uniform3uiv(this.addr,e),dt(t,e)}}function hu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;r.uniform4uiv(this.addr,e),dt(t,e)}}function uu(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s=this.type===r.SAMPLER_2D_SHADOW?Dc:Ic;t.setTexture2D(e||s,i)}function du(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Nc,i)}function pu(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Oc,i)}function mu(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Uc,i)}function fu(r,e){r.uniform1fv(this.addr,e)}function gu(r,e){let t=Zi(e,this.size,2);r.uniform2fv(this.addr,t)}function vu(r,e){let t=Zi(e,this.size,3);r.uniform3fv(this.addr,t)}function _u(r,e){let t=Zi(e,this.size,4);r.uniform4fv(this.addr,t)}function yu(r,e){let t=Zi(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function xu(r,e){let t=Zi(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Mu(r,e){let t=Zi(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function bu(r,e){r.uniform1iv(this.addr,e)}function Eu(r,e){r.uniform2iv(this.addr,e)}function Su(r,e){r.uniform3iv(this.addr,e)}function Tu(r,e){r.uniform4iv(this.addr,e)}function wu(r,e){r.uniform1uiv(this.addr,e)}function Ru(r,e){r.uniform2uiv(this.addr,e)}function Au(r,e){r.uniform3uiv(this.addr,e)}function Cu(r,e){r.uniform4uiv(this.addr,e)}function Pu(r,e,t){let n=this.cache,i=e.length,s=Vs(t,i);ut(n,s)||(r.uniform1iv(this.addr,s),dt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Ic,s[a])}function Lu(r,e,t){let n=this.cache,i=e.length,s=Vs(t,i);ut(n,s)||(r.uniform1iv(this.addr,s),dt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Nc,s[a])}function Iu(r,e,t){let n=this.cache,i=e.length,s=Vs(t,i);ut(n,s)||(r.uniform1iv(this.addr,s),dt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Oc,s[a])}function Du(r,e,t){let n=this.cache,i=e.length,s=Vs(t,i);ut(n,s)||(r.uniform1iv(this.addr,s),dt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Uc,s[a])}var Ya=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return Kh;case 35664:return Jh;case 35665:return $h;case 35666:return Qh;case 35674:return eu;case 35675:return tu;case 35676:return nu;case 5124:case 35670:return iu;case 35667:case 35671:return ru;case 35668:case 35672:return su;case 35669:case 35673:return au;case 5125:return ou;case 36294:return lu;case 36295:return cu;case 36296:return hu;case 35678:case 36198:case 36298:case 36306:case 35682:return uu;case 35679:case 36299:case 36307:return du;case 35680:case 36300:case 36308:case 36293:return pu;case 36289:case 36303:case 36311:case 36292:return mu}})(t.type)}},Za=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return fu;case 35664:return gu;case 35665:return vu;case 35666:return _u;case 35674:return yu;case 35675:return xu;case 35676:return Mu;case 5124:case 35670:return bu;case 35667:case 35671:return Eu;case 35668:case 35672:return Su;case 35669:case 35673:return Tu;case 5125:return wu;case 36294:return Ru;case 36295:return Au;case 36296:return Cu;case 35678:case 36198:case 36298:case 36306:case 35682:return Pu;case 35679:case 36299:case 36307:return Lu;case 35680:case 36300:case 36308:case 36293:return Iu;case 36289:case 36303:case 36311:case 36292:return Du}})(t.type)}},Ka=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},Ca=/(\w+)(\])?(\[|\.)?/g;function $l(r,e){r.seq.push(e),r.map[e.id]=e}function Uu(r,e,t){let n=r.name,i=n.length;for(Ca.lastIndex=0;;){let s=Ca.exec(n),a=Ca.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){$l(t,c===void 0?new Ya(o,r,e):new Za(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new Ka(o),$l(t,h)),t=h}}}var Hi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);Uu(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Ql(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var Nu=37297,Ou=0;function ec(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],d=Math.max(l-6,0),p=Math.min(l+6,c.length);for(let m=d;m<p;m++){let f=m+1;h.push(`${f===l?">":" "} ${f}: ${c[m]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function Bu(r,e){let t=(function(n){let i=Ye.getPrimaries(Ye.workingColorSpace),s=Ye.getPrimaries(n),a;switch(i===s?a="":i===ps&&s===ds?a="LinearDisplayP3ToLinearSRGB":i===ds&&s===ps&&(a="LinearSRGBToLinearDisplayP3"),n){case _n:case Gs:return[a,"LinearTransferOETF"];case tt:case Do:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[a,"LinearTransferOETF"]}})(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Hu(r,e){let t;switch(e){case ch:t="Linear";break;case hh:t="Reinhard";break;case uh:t="OptimizedCineon";break;case dh:t="ACESFilmic";break;case mh:t="AgX";break;case ph:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Ii(r){return r!==""}function tc(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nc(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ja(r){return r.replace(Fu,Gu)}var zu=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Gu(r,e){let t=He[e];if(t===void 0){let n=zu.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=He[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Ja(t)}var Vu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ic(r){return r.replace(Vu,ku)}function ku(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function rc(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Wu(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(C){let O="SHADOWMAP_TYPE_BASIC";return C.shadowMapType===_c?O="SHADOWMAP_TYPE_PCF":C.shadowMapType===ah?O="SHADOWMAP_TYPE_PCF_SOFT":C.shadowMapType===fn&&(O="SHADOWMAP_TYPE_VSM"),O})(t),c=(function(C){let O="ENVMAP_TYPE_CUBE";if(C.envMap)switch(C.envMapMode){case Fi:case zi:O="ENVMAP_TYPE_CUBE";break;case zs:O="ENVMAP_TYPE_CUBE_UV"}return O})(t),h=(function(C){let O="ENVMAP_MODE_REFLECTION";return C.envMap&&C.envMapMode===zi&&(O="ENVMAP_MODE_REFRACTION"),O})(t),d=(function(C){let O="ENVMAP_BLENDING_NONE";if(C.envMap)switch(C.combine){case Fs:O="ENVMAP_BLENDING_MULTIPLY";break;case oh:O="ENVMAP_BLENDING_MIX";break;case lh:O="ENVMAP_BLENDING_ADD"}return O})(t),p=(function(C){let O=C.envMapCubeUVHeight;if(O===null)return null;let V=Math.log2(O)-2,Q=1/O;return{texelWidth:1/(3*Math.max(Math.pow(2,V),112)),texelHeight:Q,maxMip:V}})(t),m=t.isWebGL2?"":(function(C){return[C.extensionDerivatives||C.envMapCubeUVHeight||C.bumpMap||C.normalMapTangentSpace||C.clearcoatNormalMap||C.flatShading||C.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(C.extensionFragDepth||C.logarithmicDepthBuffer)&&C.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",C.extensionDrawBuffers&&C.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(C.extensionShaderTextureLOD||C.envMap||C.transmission)&&C.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ii).join(`
`)})(t),f=(function(C){return[C.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ii).join(`
`)})(t),_=(function(C){let O=[];for(let V in C){let Q=C[V];Q!==!1&&O.push("#define "+V+" "+Q)}return O.join(`
`)})(s),u=i.createProgram(),v,y,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ii).join(`
`),v.length>0&&(v+=`
`),y=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ii).join(`
`),y.length>0&&(y+=`
`)):(v=[rc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ii).join(`
`),y=[m,rc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Dn?"#define TONE_MAPPING":"",t.toneMapping!==Dn?He.tonemapping_pars_fragment:"",t.toneMapping!==Dn?Hu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,Bu("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ii).join(`
`)),a=Ja(a),a=tc(a,t),a=nc(a,t),o=Ja(o),o=tc(o,t),o=nc(o,t),a=ic(a),o=ic(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===El?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===El?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let E=g+v+a,M=g+y+o,b=Ql(i,i.VERTEX_SHADER,E),x=Ql(i,i.FRAGMENT_SHADER,M);function L(C){if(r.debug.checkShaderErrors){let O=i.getProgramInfoLog(u).trim(),V=i.getShaderInfoLog(b).trim(),Q=i.getShaderInfoLog(x).trim(),de=!0,K=!0;if(i.getProgramParameter(u,i.LINK_STATUS)===!1)if(de=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,u,b,x);else{let X=ec(i,b,"vertex"),$=ec(i,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(u,i.VALIDATE_STATUS)+`

Program Info Log: `+O+`
`+X+`
`+$)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):V!==""&&Q!==""||(K=!1);K&&(C.diagnostics={runnable:de,programLog:O,vertexShader:{log:V,prefix:v},fragmentShader:{log:Q,prefix:y}})}i.deleteShader(b),i.deleteShader(x),S=new Hi(i,u),I=(function(O,V){let Q={},de=O.getProgramParameter(V,O.ACTIVE_ATTRIBUTES);for(let K=0;K<de;K++){let X=O.getActiveAttrib(V,K),$=X.name,W=1;X.type===O.FLOAT_MAT2&&(W=2),X.type===O.FLOAT_MAT3&&(W=3),X.type===O.FLOAT_MAT4&&(W=4),Q[$]={type:X.type,location:O.getAttribLocation(V,$),locationSize:W}}return Q})(i,u)}let S,I;i.attachShader(u,b),i.attachShader(u,x),t.index0AttributeName!==void 0?i.bindAttribLocation(u,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(u,0,"position"),i.linkProgram(u),this.getUniforms=function(){return S===void 0&&L(this),S},this.getAttributes=function(){return I===void 0&&L(this),I};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(u,Nu)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(u),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ou++,this.cacheKey=e,this.usedTimes=1,this.program=u,this.vertexShader=b,this.fragmentShader=x,this}var Xu=0,$a=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Qa(e),t.set(e,n)),n}},Qa=class{constructor(e){this.id=Xu++,this.code=e,this.usedTimes=0}};function ju(r,e,t,n,i,s,a){let o=new Ms,l=new $a,c=[],h=i.isWebGL2,d=i.logarithmicDepthBuffer,p=i.vertexTextures,m=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(u){return u===0?"uv":`uv${u}`}return{getParameters:function(u,v,y,g,E){let M=g.fog,b=E.geometry,x=u.isMeshStandardMaterial?g.environment:null,L=(u.isMeshStandardMaterial?t:e).get(u.envMap||x),S=L&&L.mapping===zs?L.image.height:null,I=f[u.type];u.precision!==null&&(m=i.getMaxPrecision(u.precision),m!==u.precision&&console.warn("THREE.WebGLProgram.getParameters:",u.precision,"not supported, using",m,"instead."));let D=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,C=D!==void 0?D.length:0,O,V,Q,de,K=0;if(b.morphAttributes.position!==void 0&&(K=1),b.morphAttributes.normal!==void 0&&(K=2),b.morphAttributes.color!==void 0&&(K=3),I){let mt=tn[I];O=mt.vertexShader,V=mt.fragmentShader}else O=u.vertexShader,V=u.fragmentShader,l.update(u),Q=l.getVertexShaderID(u),de=l.getFragmentShaderID(u);let X=r.getRenderTarget(),$=E.isInstancedMesh===!0,W=E.isBatchedMesh===!0,te=!!u.map,fe=!!u.matcap,P=!!L,A=!!u.aoMap,j=!!u.lightMap,ae=!!u.bumpMap,H=!!u.normalMap,ie=!!u.displacementMap,z=!!u.emissiveMap,k=!!u.metalnessMap,Y=!!u.roughnessMap,ne=u.anisotropy>0,se=u.clearcoat>0,R=u.iridescence>0,le=u.sheen>0,Z=u.transmission>0,J=ne&&!!u.anisotropyMap,ue=se&&!!u.clearcoatMap,ye=se&&!!u.clearcoatNormalMap,Me=se&&!!u.clearcoatRoughnessMap,Se=R&&!!u.iridescenceMap,Le=R&&!!u.iridescenceThicknessMap,Te=le&&!!u.sheenColorMap,we=le&&!!u.sheenRoughnessMap,Oe=!!u.specularMap,ot=!!u.specularColorMap,Ce=!!u.specularIntensityMap,Be=Z&&!!u.transmissionMap,ze=Z&&!!u.thicknessMap,Gn=!!u.gradientMap,Sn=!!u.alphaMap,mi=u.alphaTest>0,Rt=!!u.alphaHash,vt=!!u.extensions,cn=!!b.attributes.uv1,re=!!b.attributes.uv2,Vn=!!b.attributes.uv3,kn=Dn;return u.toneMapped&&(X!==null&&X.isXRRenderTarget!==!0||(kn=r.toneMapping)),{isWebGL2:h,shaderID:I,shaderType:u.type,shaderName:u.name,vertexShader:O,fragmentShader:V,defines:u.defines,customVertexShaderID:Q,customFragmentShaderID:de,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:m,batching:W,instancing:$,instancingColor:$&&E.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:X===null?r.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:_n,map:te,matcap:fe,envMap:P,envMapMode:P&&L.mapping,envMapCubeUVHeight:S,aoMap:A,lightMap:j,bumpMap:ae,normalMap:H,displacementMap:p&&ie,emissiveMap:z,normalMapObjectSpace:H&&u.normalMapType===1,normalMapTangentSpace:H&&u.normalMapType===0,metalnessMap:k,roughnessMap:Y,anisotropy:ne,anisotropyMap:J,clearcoat:se,clearcoatMap:ue,clearcoatNormalMap:ye,clearcoatRoughnessMap:Me,iridescence:R,iridescenceMap:Se,iridescenceThicknessMap:Le,sheen:le,sheenColorMap:Te,sheenRoughnessMap:we,specularMap:Oe,specularColorMap:ot,specularIntensityMap:Ce,transmission:Z,transmissionMap:Be,thicknessMap:ze,gradientMap:Gn,opaque:u.transparent===!1&&u.blending===1,alphaMap:Sn,alphaTest:mi,alphaHash:Rt,combine:u.combine,mapUv:te&&_(u.map.channel),aoMapUv:A&&_(u.aoMap.channel),lightMapUv:j&&_(u.lightMap.channel),bumpMapUv:ae&&_(u.bumpMap.channel),normalMapUv:H&&_(u.normalMap.channel),displacementMapUv:ie&&_(u.displacementMap.channel),emissiveMapUv:z&&_(u.emissiveMap.channel),metalnessMapUv:k&&_(u.metalnessMap.channel),roughnessMapUv:Y&&_(u.roughnessMap.channel),anisotropyMapUv:J&&_(u.anisotropyMap.channel),clearcoatMapUv:ue&&_(u.clearcoatMap.channel),clearcoatNormalMapUv:ye&&_(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&_(u.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&_(u.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&_(u.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&_(u.sheenColorMap.channel),sheenRoughnessMapUv:we&&_(u.sheenRoughnessMap.channel),specularMapUv:Oe&&_(u.specularMap.channel),specularColorMapUv:ot&&_(u.specularColorMap.channel),specularIntensityMapUv:Ce&&_(u.specularIntensityMap.channel),transmissionMapUv:Be&&_(u.transmissionMap.channel),thicknessMapUv:ze&&_(u.thicknessMap.channel),alphaMapUv:Sn&&_(u.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(H||ne),vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,vertexUv1s:cn,vertexUv2s:re,vertexUv3s:Vn,pointsUvs:E.isPoints===!0&&!!b.attributes.uv&&(te||Sn),fog:!!M,useFog:u.fog===!0,fogExp2:M&&M.isFogExp2,flatShading:u.flatShading===!0,sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:E.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:C,morphTextureStride:K,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:u.dithering,shadowMapEnabled:r.shadowMap.enabled&&y.length>0,shadowMapType:r.shadowMap.type,toneMapping:kn,useLegacyLights:r._useLegacyLights,decodeVideoTexture:te&&u.map.isVideoTexture===!0&&Ye.getTransfer(u.map.colorSpace)===$e,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===2,flipSided:u.side===Et,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionDerivatives:vt&&u.extensions.derivatives===!0,extensionFragDepth:vt&&u.extensions.fragDepth===!0,extensionDrawBuffers:vt&&u.extensions.drawBuffers===!0,extensionShaderTextureLOD:vt&&u.extensions.shaderTextureLOD===!0,extensionClipCullDistance:vt&&u.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()}},getProgramCacheKey:function(u){let v=[];if(u.shaderID?v.push(u.shaderID):(v.push(u.customVertexShaderID),v.push(u.customFragmentShaderID)),u.defines!==void 0)for(let y in u.defines)v.push(y),v.push(u.defines[y]);return u.isRawShaderMaterial===!1&&((function(y,g){y.push(g.precision),y.push(g.outputColorSpace),y.push(g.envMapMode),y.push(g.envMapCubeUVHeight),y.push(g.mapUv),y.push(g.alphaMapUv),y.push(g.lightMapUv),y.push(g.aoMapUv),y.push(g.bumpMapUv),y.push(g.normalMapUv),y.push(g.displacementMapUv),y.push(g.emissiveMapUv),y.push(g.metalnessMapUv),y.push(g.roughnessMapUv),y.push(g.anisotropyMapUv),y.push(g.clearcoatMapUv),y.push(g.clearcoatNormalMapUv),y.push(g.clearcoatRoughnessMapUv),y.push(g.iridescenceMapUv),y.push(g.iridescenceThicknessMapUv),y.push(g.sheenColorMapUv),y.push(g.sheenRoughnessMapUv),y.push(g.specularMapUv),y.push(g.specularColorMapUv),y.push(g.specularIntensityMapUv),y.push(g.transmissionMapUv),y.push(g.thicknessMapUv),y.push(g.combine),y.push(g.fogExp2),y.push(g.sizeAttenuation),y.push(g.morphTargetsCount),y.push(g.morphAttributeCount),y.push(g.numDirLights),y.push(g.numPointLights),y.push(g.numSpotLights),y.push(g.numSpotLightMaps),y.push(g.numHemiLights),y.push(g.numRectAreaLights),y.push(g.numDirLightShadows),y.push(g.numPointLightShadows),y.push(g.numSpotLightShadows),y.push(g.numSpotLightShadowsWithMaps),y.push(g.numLightProbes),y.push(g.shadowMapType),y.push(g.toneMapping),y.push(g.numClippingPlanes),y.push(g.numClipIntersection),y.push(g.depthPacking)})(v,u),(function(y,g){o.disableAll(),g.isWebGL2&&o.enable(0),g.supportsVertexTextures&&o.enable(1),g.instancing&&o.enable(2),g.instancingColor&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),y.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.skinning&&o.enable(4),g.morphTargets&&o.enable(5),g.morphNormals&&o.enable(6),g.morphColors&&o.enable(7),g.premultipliedAlpha&&o.enable(8),g.shadowMapEnabled&&o.enable(9),g.useLegacyLights&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),y.push(o.mask)})(v,u),v.push(r.outputColorSpace)),v.push(u.customProgramCacheKey),v.join()},getUniforms:function(u){let v=f[u.type],y;if(v){let g=tn[v];y=Lh.clone(g.uniforms)}else y=u.uniforms;return y},acquireProgram:function(u,v){let y;for(let g=0,E=c.length;g<E;g++){let M=c[g];if(M.cacheKey===v){y=M,++y.usedTimes;break}}return y===void 0&&(y=new Wu(r,v,u,s),c.push(y)),y},releaseProgram:function(u){if(--u.usedTimes==0){let v=c.indexOf(u);c[v]=c[c.length-1],c.pop(),u.destroy()}},releaseShaderCache:function(u){l.remove(u)},programs:c,dispose:function(){l.dispose()}}}function qu(){let r=new WeakMap;return{get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function Yu(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function sc(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function ac(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,l,c,h,d){let p=r[e];return p===void 0?(p={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:d},r[e]=p):(p.id=a.id,p.object=a,p.geometry=o,p.material=l,p.groupOrder=c,p.renderOrder=a.renderOrder,p.z=h,p.group=d),e++,p}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,l,c,h,d){let p=s(a,o,l,c,h,d);l.transmission>0?n.push(p):l.transparent===!0?i.push(p):t.push(p)},unshift:function(a,o,l,c,h,d){let p=s(a,o,l,c,h,d);l.transmission>0?n.unshift(p):l.transparent===!0?i.unshift(p):t.unshift(p)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Yu),n.length>1&&n.sort(o||sc),i.length>1&&i.sort(o||sc)}}}function Zu(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new ac,r.set(e,[i])):t>=n.length?(i=new ac,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function Ku(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new Ie};break;case"SpotLight":t={position:new T,direction:new T,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new T,halfWidth:new T,halfHeight:new T}}return r[e.id]=t,t}}}var Ju=0;function $u(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Qu(r,e){let t=new Ku,n=(function(){let l={};return{get:function(c){if(l[c.id]!==void 0)return l[c.id];let h;switch(c.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3}}return l[c.id]=h,h}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new T);let s=new T,a=new Fe,o=new Fe;return{setup:function(l,c){let h=0,d=0,p=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let m=0,f=0,_=0,u=0,v=0,y=0,g=0,E=0,M=0,b=0,x=0;l.sort($u);let L=c===!0?Math.PI:1;for(let I=0,D=l.length;I<D;I++){let C=l[I],O=C.color,V=C.intensity,Q=C.distance,de=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=O.r*V*L,d+=O.g*V*L,p+=O.b*V*L;else if(C.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(C.sh.coefficients[K],V);x++}else if(C.isDirectionalLight){let K=t.get(C);if(K.color.copy(C.color).multiplyScalar(C.intensity*L),C.castShadow){let X=C.shadow,$=n.get(C);$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,i.directionalShadow[m]=$,i.directionalShadowMap[m]=de,i.directionalShadowMatrix[m]=C.shadow.matrix,y++}i.directional[m]=K,m++}else if(C.isSpotLight){let K=t.get(C);K.position.setFromMatrixPosition(C.matrixWorld),K.color.copy(O).multiplyScalar(V*L),K.distance=Q,K.coneCos=Math.cos(C.angle),K.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),K.decay=C.decay,i.spot[_]=K;let X=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,X.updateMatrices(C),C.castShadow&&b++),i.spotLightMatrix[_]=X.matrix,C.castShadow){let $=n.get(C);$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,i.spotShadow[_]=$,i.spotShadowMap[_]=de,E++}_++}else if(C.isRectAreaLight){let K=t.get(C);K.color.copy(O).multiplyScalar(V),K.halfWidth.set(.5*C.width,0,0),K.halfHeight.set(0,.5*C.height,0),i.rectArea[u]=K,u++}else if(C.isPointLight){let K=t.get(C);if(K.color.copy(C.color).multiplyScalar(C.intensity*L),K.distance=C.distance,K.decay=C.decay,C.castShadow){let X=C.shadow,$=n.get(C);$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,$.shadowCameraNear=X.camera.near,$.shadowCameraFar=X.camera.far,i.pointShadow[f]=$,i.pointShadowMap[f]=de,i.pointShadowMatrix[f]=C.shadow.matrix,g++}i.point[f]=K,f++}else if(C.isHemisphereLight){let K=t.get(C);K.skyColor.copy(C.color).multiplyScalar(V*L),K.groundColor.copy(C.groundColor).multiplyScalar(V*L),i.hemi[v]=K,v++}}u>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=p;let S=i.hash;S.directionalLength===m&&S.pointLength===f&&S.spotLength===_&&S.rectAreaLength===u&&S.hemiLength===v&&S.numDirectionalShadows===y&&S.numPointShadows===g&&S.numSpotShadows===E&&S.numSpotMaps===M&&S.numLightProbes===x||(i.directional.length=m,i.spot.length=_,i.rectArea.length=u,i.point.length=f,i.hemi.length=v,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=E+M-b,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=x,S.directionalLength=m,S.pointLength=f,S.spotLength=_,S.rectAreaLength=u,S.hemiLength=v,S.numDirectionalShadows=y,S.numPointShadows=g,S.numSpotShadows=E,S.numSpotMaps=M,S.numLightProbes=x,i.version=Ju++)},setupView:function(l,c){let h=0,d=0,p=0,m=0,f=0,_=c.matrixWorldInverse;for(let u=0,v=l.length;u<v;u++){let y=l[u];if(y.isDirectionalLight){let g=i.directional[h];g.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(_),h++}else if(y.isSpotLight){let g=i.spot[p];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(_),g.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(_),p++}else if(y.isRectAreaLight){let g=i.rectArea[m];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(_),o.identity(),a.copy(y.matrixWorld),a.premultiply(_),o.extractRotation(a),g.halfWidth.set(.5*y.width,0,0),g.halfHeight.set(0,.5*y.height,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let g=i.point[d];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(_),d++}else if(y.isHemisphereLight){let g=i.hemi[f];g.direction.setFromMatrixPosition(y.matrixWorld),g.direction.transformDirection(_),f++}}},state:i}}function oc(r,e){let t=new Qu(r,e),n=[],i=[];return{init:function(){n.length=0,i.length=0},state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:function(s){t.setup(n,s)},setupLightsView:function(s){t.setupView(n,s)},pushLight:function(s){n.push(s)},pushShadow:function(s){i.push(s)}}}function ed(r,e){let t=new WeakMap;return{get:function(n,i=0){let s=t.get(n),a;return s===void 0?(a=new oc(r,e),t.set(n,[a])):i>=s.length?(a=new oc(r,e),s.push(a)):a=s[i],a},dispose:function(){t=new WeakMap}}}var eo=class extends xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},to=class extends xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function td(r,e,t){let n=new Xi,i=new he,s=new he,a=new ct,o=new eo({depthPacking:3201}),l=new to,c={},h=t.maxTextureSize,d={[Nn]:Et,[Et]:Nn,2:2},p=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:`void main() {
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
}`}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let f=new Ke;f.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ce(f,p),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_c;let v=this.type;function y(b,x){let L=e.update(_);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new yn(i.x,i.y)),p.uniforms.shadow_pass.value=b.map.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(x,null,L,p,_,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(x,null,L,m,_,null)}function g(b,x,L,S){let I=null,D=L.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)I=D;else if(I=L.isPointLight===!0?l:o,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0){let C=I.uuid,O=x.uuid,V=c[C];V===void 0&&(V={},c[C]=V);let Q=V[O];Q===void 0&&(Q=I.clone(),V[O]=Q,x.addEventListener("dispose",M)),I=Q}return I.visible=x.visible,I.wireframe=x.wireframe,I.side=S===fn?x.shadowSide!==null?x.shadowSide:x.side:x.shadowSide!==null?x.shadowSide:d[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,L.isPointLight===!0&&I.isMeshDistanceMaterial===!0&&(r.properties.get(I).light=L),I}function E(b,x,L,S,I){if(b.visible===!1)return;if(b.layers.test(x.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===fn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,b.matrixWorld);let C=e.update(b),O=b.material;if(Array.isArray(O)){let V=C.groups;for(let Q=0,de=V.length;Q<de;Q++){let K=V[Q],X=O[K.materialIndex];if(X&&X.visible){let $=g(b,X,S,I);b.onBeforeShadow(r,b,x,L,C,$,K),r.renderBufferDirect(L,null,C,$,b,K),b.onAfterShadow(r,b,x,L,C,$,K)}}}else if(O.visible){let V=g(b,O,S,I);b.onBeforeShadow(r,b,x,L,C,V,null),r.renderBufferDirect(L,null,C,V,b,null),b.onAfterShadow(r,b,x,L,C,V,null)}}let D=b.children;for(let C=0,O=D.length;C<O;C++)E(D[C],x,L,S,I)}function M(b){b.target.removeEventListener("dispose",M);for(let x in c){let L=c[x],S=b.target.uuid;S in L&&(L[S].dispose(),delete L[S])}}this.render=function(b,x,L){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||b.length===0)return;let S=r.getRenderTarget(),I=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),C=r.state;C.setBlending(0),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let O=v!==fn&&this.type===fn,V=v===fn&&this.type!==fn;for(let Q=0,de=b.length;Q<de;Q++){let K=b[Q],X=K.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);let $=X.getFrameExtents();if(i.multiply($),s.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/$.x),i.x=s.x*$.x,X.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/$.y),i.y=s.y*$.y,X.mapSize.y=s.y)),X.map===null||O===!0||V===!0){let te=this.type!==fn?{minFilter:wt,magFilter:wt}:{};X.map!==null&&X.map.dispose(),X.map=new yn(i.x,i.y,te),X.map.texture.name=K.name+".shadowMap",X.camera.updateProjectionMatrix()}r.setRenderTarget(X.map),r.clear();let W=X.getViewportCount();for(let te=0;te<W;te++){let fe=X.getViewport(te);a.set(s.x*fe.x,s.y*fe.y,s.x*fe.z,s.y*fe.w),C.viewport(a),X.updateMatrices(K,te),n=X.getFrustum(),E(x,L,X.camera,K,this.type)}X.isPointLightShadow!==!0&&this.type===fn&&y(X,L),X.needsUpdate=!1}v=this.type,u.needsUpdate=!1,r.setRenderTarget(S,I,D)}}function nd(r,e,t){let n=t.isWebGL2,i=new function(){let R=!1,le=new ct,Z=null,J=new ct(0,0,0,0);return{setMask:function(ue){Z===ue||R||(r.colorMask(ue,ue,ue,ue),Z=ue)},setLocked:function(ue){R=ue},setClear:function(ue,ye,Me,Se,Le){Le===!0&&(ue*=Se,ye*=Se,Me*=Se),le.set(ue,ye,Me,Se),J.equals(le)===!1&&(r.clearColor(ue,ye,Me,Se),J.copy(le))},reset:function(){R=!1,Z=null,J.set(-1,0,0,0)}}},s=new function(){let R=!1,le=null,Z=null,J=null;return{setTest:function(ue){ue?ae(r.DEPTH_TEST):H(r.DEPTH_TEST)},setMask:function(ue){le===ue||R||(r.depthMask(ue),le=ue)},setFunc:function(ue){if(Z!==ue){switch(ue){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}Z=ue}},setLocked:function(ue){R=ue},setClear:function(ue){J!==ue&&(r.clearDepth(ue),J=ue)},reset:function(){R=!1,le=null,Z=null,J=null}}},a=new function(){let R=!1,le=null,Z=null,J=null,ue=null,ye=null,Me=null,Se=null,Le=null;return{setTest:function(Te){R||(Te?ae(r.STENCIL_TEST):H(r.STENCIL_TEST))},setMask:function(Te){le===Te||R||(r.stencilMask(Te),le=Te)},setFunc:function(Te,we,Oe){Z===Te&&J===we&&ue===Oe||(r.stencilFunc(Te,we,Oe),Z=Te,J=we,ue=Oe)},setOp:function(Te,we,Oe){ye===Te&&Me===we&&Se===Oe||(r.stencilOp(Te,we,Oe),ye=Te,Me=we,Se=Oe)},setLocked:function(Te){R=Te},setClear:function(Te){Le!==Te&&(r.clearStencil(Te),Le=Te)},reset:function(){R=!1,le=null,Z=null,J=null,ue=null,ye=null,Me=null,Se=null,Le=null}}},o=new WeakMap,l=new WeakMap,c={},h={},d=new WeakMap,p=[],m=null,f=!1,_=null,u=null,v=null,y=null,g=null,E=null,M=null,b=new Ie(0,0,0),x=0,L=!1,S=null,I=null,D=null,C=null,O=null,V=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,de=0,K=r.getParameter(r.VERSION);K.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(K)[1]),Q=de>=1):K.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),Q=de>=2);let X=null,$={},W=r.getParameter(r.SCISSOR_BOX),te=r.getParameter(r.VIEWPORT),fe=new ct().fromArray(W),P=new ct().fromArray(te);function A(R,le,Z,J){let ue=new Uint8Array(4),ye=r.createTexture();r.bindTexture(R,ye),r.texParameteri(R,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(R,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Me=0;Me<Z;Me++)!n||R!==r.TEXTURE_3D&&R!==r.TEXTURE_2D_ARRAY?r.texImage2D(le+Me,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ue):r.texImage3D(le,0,r.RGBA,1,1,J,0,r.RGBA,r.UNSIGNED_BYTE,ue);return ye}let j={};function ae(R){c[R]!==!0&&(r.enable(R),c[R]=!0)}function H(R){c[R]!==!1&&(r.disable(R),c[R]=!1)}j[r.TEXTURE_2D]=A(r.TEXTURE_2D,r.TEXTURE_2D,1),j[r.TEXTURE_CUBE_MAP]=A(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(j[r.TEXTURE_2D_ARRAY]=A(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),j[r.TEXTURE_3D]=A(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),i.setClear(0,0,0,1),s.setClear(1),a.setClear(0),ae(r.DEPTH_TEST),s.setFunc(3),Y(!1),ne(1),ae(r.CULL_FACE),k(0);let ie={[Jn]:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};if(n)ie[103]=r.MIN,ie[104]=r.MAX;else{let R=e.get("EXT_blend_minmax");R!==null&&(ie[103]=R.MIN_EXT,ie[104]=R.MAX_EXT)}let z={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,[Oa]:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,[Ba]:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function k(R,le,Z,J,ue,ye,Me,Se,Le,Te){if(R!==0){if(f===!1&&(ae(r.BLEND),f=!0),R===5)ue=ue||le,ye=ye||Z,Me=Me||J,le===u&&ue===g||(r.blendEquationSeparate(ie[le],ie[ue]),u=le,g=ue),Z===v&&J===y&&ye===E&&Me===M||(r.blendFuncSeparate(z[Z],z[J],z[ye],z[Me]),v=Z,y=J,E=ye,M=Me),Se.equals(b)!==!1&&Le===x||(r.blendColor(Se.r,Se.g,Se.b,Le),b.copy(Se),x=Le),_=R,L=!1;else if(R!==_||Te!==L){if(u===Jn&&g===Jn||(r.blendEquation(r.FUNC_ADD),u=Jn,g=Jn),Te)switch(R){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R)}else switch(R){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R)}v=null,y=null,E=null,M=null,b.set(0,0,0),x=0,_=R,L=Te}}else f===!0&&(H(r.BLEND),f=!1)}function Y(R){S!==R&&(R?r.frontFace(r.CW):r.frontFace(r.CCW),S=R)}function ne(R){R!==0?(ae(r.CULL_FACE),R!==I&&(R===1?r.cullFace(r.BACK):R===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):H(r.CULL_FACE),I=R}function se(R,le,Z){R?(ae(r.POLYGON_OFFSET_FILL),C===le&&O===Z||(r.polygonOffset(le,Z),C=le,O=Z)):H(r.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:s,stencil:a},enable:ae,disable:H,bindFramebuffer:function(R,le){return h[R]!==le&&(r.bindFramebuffer(R,le),h[R]=le,n&&(R===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=le),R===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=le)),!0)},drawBuffers:function(R,le){let Z=p,J=!1;if(R)if(Z=d.get(le),Z===void 0&&(Z=[],d.set(le,Z)),R.isWebGLMultipleRenderTargets){let ue=R.texture;if(Z.length!==ue.length||Z[0]!==r.COLOR_ATTACHMENT0){for(let ye=0,Me=ue.length;ye<Me;ye++)Z[ye]=r.COLOR_ATTACHMENT0+ye;Z.length=ue.length,J=!0}}else Z[0]!==r.COLOR_ATTACHMENT0&&(Z[0]=r.COLOR_ATTACHMENT0,J=!0);else Z[0]!==r.BACK&&(Z[0]=r.BACK,J=!0);J&&(t.isWebGL2?r.drawBuffers(Z):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Z))},useProgram:function(R){return m!==R&&(r.useProgram(R),m=R,!0)},setBlending:k,setMaterial:function(R,le){R.side===2?H(r.CULL_FACE):ae(r.CULL_FACE);let Z=R.side===Et;le&&(Z=!Z),Y(Z),R.blending===1&&R.transparent===!1?k(0):k(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),s.setFunc(R.depthFunc),s.setTest(R.depthTest),s.setMask(R.depthWrite),i.setMask(R.colorWrite);let J=R.stencilWrite;a.setTest(J),J&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),se(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ae(r.SAMPLE_ALPHA_TO_COVERAGE):H(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:Y,setCullFace:ne,setLineWidth:function(R){R!==D&&(Q&&r.lineWidth(R),D=R)},setPolygonOffset:se,setScissorTest:function(R){R?ae(r.SCISSOR_TEST):H(r.SCISSOR_TEST)},activeTexture:function(R){R===void 0&&(R=r.TEXTURE0+V-1),X!==R&&(r.activeTexture(R),X=R)},bindTexture:function(R,le,Z){Z===void 0&&(Z=X===null?r.TEXTURE0+V-1:X);let J=$[Z];J===void 0&&(J={type:void 0,texture:void 0},$[Z]=J),J.type===R&&J.texture===le||(X!==Z&&(r.activeTexture(Z),X=Z),r.bindTexture(R,le||j[R]),J.type=R,J.texture=le)},unbindTexture:function(){let R=$[X];R!==void 0&&R.type!==void 0&&(r.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},updateUBOMapping:function(R,le){let Z=l.get(le);Z===void 0&&(Z=new WeakMap,l.set(le,Z));let J=Z.get(R);J===void 0&&(J=r.getUniformBlockIndex(le,R.name),Z.set(R,J))},uniformBlockBinding:function(R,le){let Z=l.get(le).get(R);o.get(le)!==Z&&(r.uniformBlockBinding(le,Z,R.__bindingPointIndex),o.set(le,Z))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},scissor:function(R){fe.equals(R)===!1&&(r.scissor(R.x,R.y,R.z,R.w),fe.copy(R))},viewport:function(R){P.equals(R)===!1&&(r.viewport(R.x,R.y,R.z,R.w),P.copy(R))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),n===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},X=null,$={},h={},d=new WeakMap,p=[],m=null,f=!1,_=null,u=null,v=null,y=null,g=null,E=null,M=null,b=new Ie(0,0,0),x=0,L=!1,S=null,I=null,D=null,C=null,O=null,fe.set(0,0,r.canvas.width,r.canvas.height),P.set(0,0,r.canvas.width,r.canvas.height),i.reset(),s.reset(),a.reset()}}}function id(r,e,t,n,i,s,a){let o=i.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,A){return m?new OffscreenCanvas(P,A):gs("canvas")}function _(P,A,j,ae){let H=1;if((P.width>ae||P.height>ae)&&(H=ae/Math.max(P.width,P.height)),H<1||A===!0){if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap){let ie=A?fs:Math.floor,z=ie(H*P.width),k=ie(H*P.height);d===void 0&&(d=f(z,k));let Y=j?f(z,k):d;return Y.width=z,Y.height=k,Y.getContext("2d").drawImage(P,0,0,z,k),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+z+"x"+k+")."),Y}return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),P}return P}function u(P){return ka(P.width)&&ka(P.height)}function v(P,A){return P.generateMipmaps&&A&&P.minFilter!==wt&&P.minFilter!==Yt}function y(P){r.generateMipmap(P)}function g(P,A,j,ae,H=!1){if(o===!1)return A;if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ie=A;if(A===r.RED&&(j===r.FLOAT&&(ie=r.R32F),j===r.HALF_FLOAT&&(ie=r.R16F),j===r.UNSIGNED_BYTE&&(ie=r.R8)),A===r.RED_INTEGER&&(j===r.UNSIGNED_BYTE&&(ie=r.R8UI),j===r.UNSIGNED_SHORT&&(ie=r.R16UI),j===r.UNSIGNED_INT&&(ie=r.R32UI),j===r.BYTE&&(ie=r.R8I),j===r.SHORT&&(ie=r.R16I),j===r.INT&&(ie=r.R32I)),A===r.RG&&(j===r.FLOAT&&(ie=r.RG32F),j===r.HALF_FLOAT&&(ie=r.RG16F),j===r.UNSIGNED_BYTE&&(ie=r.RG8)),A===r.RGBA){let z=H?us:Ye.getTransfer(ae);j===r.FLOAT&&(ie=r.RGBA32F),j===r.HALF_FLOAT&&(ie=r.RGBA16F),j===r.UNSIGNED_BYTE&&(ie=z===$e?r.SRGB8_ALPHA8:r.RGBA8),j===r.UNSIGNED_SHORT_4_4_4_4&&(ie=r.RGBA4),j===r.UNSIGNED_SHORT_5_5_5_1&&(ie=r.RGB5_A1)}return ie!==r.R16F&&ie!==r.R32F&&ie!==r.RG16F&&ie!==r.RG32F&&ie!==r.RGBA16F&&ie!==r.RGBA32F||e.get("EXT_color_buffer_float"),ie}function E(P,A,j){return v(P,j)===!0||P.isFramebufferTexture&&P.minFilter!==wt&&P.minFilter!==Yt?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function M(P){return P===wt||P===qo||P===ta?r.NEAREST:r.LINEAR}function b(P){let A=P.target;A.removeEventListener("dispose",b),(function(j){let ae=n.get(j);if(ae.__webglInit===void 0)return;let H=j.source,ie=p.get(H);if(ie){let z=ie[ae.__cacheKey];z.usedTimes--,z.usedTimes===0&&L(j),Object.keys(ie).length===0&&p.delete(H)}n.remove(j)})(A),A.isVideoTexture&&h.delete(A)}function x(P){let A=P.target;A.removeEventListener("dispose",x),(function(j){let ae=j.texture,H=n.get(j),ie=n.get(ae);if(ie.__webglTexture!==void 0&&(r.deleteTexture(ie.__webglTexture),a.memory.textures--),j.depthTexture&&j.depthTexture.dispose(),j.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(H.__webglFramebuffer[z]))for(let k=0;k<H.__webglFramebuffer[z].length;k++)r.deleteFramebuffer(H.__webglFramebuffer[z][k]);else r.deleteFramebuffer(H.__webglFramebuffer[z]);H.__webglDepthbuffer&&r.deleteRenderbuffer(H.__webglDepthbuffer[z])}else{if(Array.isArray(H.__webglFramebuffer))for(let z=0;z<H.__webglFramebuffer.length;z++)r.deleteFramebuffer(H.__webglFramebuffer[z]);else r.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer&&r.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&r.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let z=0;z<H.__webglColorRenderbuffer.length;z++)H.__webglColorRenderbuffer[z]&&r.deleteRenderbuffer(H.__webglColorRenderbuffer[z]);H.__webglDepthRenderbuffer&&r.deleteRenderbuffer(H.__webglDepthRenderbuffer)}if(j.isWebGLMultipleRenderTargets)for(let z=0,k=ae.length;z<k;z++){let Y=n.get(ae[z]);Y.__webglTexture&&(r.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(ae[z])}n.remove(ae),n.remove(j)})(A)}function L(P){let A=n.get(P);r.deleteTexture(A.__webglTexture);let j=P.source;delete p.get(j)[A.__cacheKey],a.memory.textures--}let S=0;function I(P,A){let j=n.get(P);if(P.isVideoTexture&&(function(ae){let H=a.render.frame;h.get(ae)!==H&&(h.set(ae,H),ae.update())})(P),P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){let ae=P.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(ae.complete!==!1)return void de(j,P,A);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,j.__webglTexture,r.TEXTURE0+A)}let D={[vn]:r.REPEAT,[Zt]:r.CLAMP_TO_EDGE,[za]:r.MIRRORED_REPEAT},C={[wt]:r.NEAREST,[qo]:r.NEAREST_MIPMAP_NEAREST,[ta]:r.NEAREST_MIPMAP_LINEAR,[Yt]:r.LINEAR,[fh]:r.LINEAR_MIPMAP_NEAREST,[ls]:r.LINEAR_MIPMAP_LINEAR},O={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function V(P,A,j){if(j?(r.texParameteri(P,r.TEXTURE_WRAP_S,D[A.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,D[A.wrapT]),P!==r.TEXTURE_3D&&P!==r.TEXTURE_2D_ARRAY||r.texParameteri(P,r.TEXTURE_WRAP_R,D[A.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,C[A.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,C[A.minFilter])):(r.texParameteri(P,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(P,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),P!==r.TEXTURE_3D&&P!==r.TEXTURE_2D_ARRAY||r.texParameteri(P,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),A.wrapS===Zt&&A.wrapT===Zt||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(P,r.TEXTURE_MAG_FILTER,M(A.magFilter)),r.texParameteri(P,r.TEXTURE_MIN_FILTER,M(A.minFilter)),A.minFilter!==wt&&A.minFilter!==Yt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,O[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ae=e.get("EXT_texture_filter_anisotropic");if(A.magFilter===wt||A.minFilter!==ta&&A.minFilter!==ls||A.type===In&&e.has("OES_texture_float_linear")===!1||o===!1&&A.type===gr&&e.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||n.get(A).__currentAnisotropy)&&(r.texParameterf(P,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy)}}function Q(P,A){let j=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",b));let ae=A.source,H=p.get(ae);H===void 0&&(H={},p.set(ae,H));let ie=(function(z){let k=[];return k.push(z.wrapS),k.push(z.wrapT),k.push(z.wrapR||0),k.push(z.magFilter),k.push(z.minFilter),k.push(z.anisotropy),k.push(z.internalFormat),k.push(z.format),k.push(z.type),k.push(z.generateMipmaps),k.push(z.premultiplyAlpha),k.push(z.flipY),k.push(z.unpackAlignment),k.push(z.colorSpace),k.join()})(A);if(ie!==P.__cacheKey){H[ie]===void 0&&(H[ie]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,j=!0),H[ie].usedTimes++;let z=H[P.__cacheKey];z!==void 0&&(H[P.__cacheKey].usedTimes--,z.usedTimes===0&&L(A)),P.__cacheKey=ie,P.__webglTexture=H[ie].texture}return j}function de(P,A,j){let ae=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ae=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ae=r.TEXTURE_3D);let H=Q(P,A),ie=A.source;t.bindTexture(ae,P.__webglTexture,r.TEXTURE0+j);let z=n.get(ie);if(ie.version!==z.__version||H===!0){t.activeTexture(r.TEXTURE0+j);let k=Ye.getPrimaries(Ye.workingColorSpace),Y=A.colorSpace===rn?null:Ye.getPrimaries(A.colorSpace),ne=A.colorSpace===rn||k===Y?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let se=(function(we){return!o&&(we.wrapS!==Zt||we.wrapT!==Zt||we.minFilter!==wt&&we.minFilter!==Yt)})(A)&&u(A.image)===!1,R=_(A.image,se,!1,i.maxTextureSize);R=fe(A,R);let le=u(R)||o,Z=s.convert(A.format,A.colorSpace),J,ue=s.convert(A.type),ye=g(A.internalFormat,Z,ue,A.colorSpace,A.isVideoTexture);V(ae,A,le);let Me=A.mipmaps,Se=o&&A.isVideoTexture!==!0&&ye!==wc,Le=z.__version===void 0||H===!0,Te=E(A,R,le);if(A.isDepthTexture)ye=r.DEPTH_COMPONENT,o?ye=A.type===In?r.DEPTH_COMPONENT32F:A.type===Ln?r.DEPTH_COMPONENT24:A.type===ni?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT16:A.type===In&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===ii&&ye===r.DEPTH_COMPONENT&&A.type!==Io&&A.type!==Ln&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=Ln,ue=s.convert(A.type)),A.format===Gi&&ye===r.DEPTH_COMPONENT&&(ye=r.DEPTH_STENCIL,A.type!==ni&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=ni,ue=s.convert(A.type))),Le&&(Se?t.texStorage2D(r.TEXTURE_2D,1,ye,R.width,R.height):t.texImage2D(r.TEXTURE_2D,0,ye,R.width,R.height,0,Z,ue,null));else if(A.isDataTexture)if(Me.length>0&&le){Se&&Le&&t.texStorage2D(r.TEXTURE_2D,Te,ye,Me[0].width,Me[0].height);for(let we=0,Oe=Me.length;we<Oe;we++)J=Me[we],Se?t.texSubImage2D(r.TEXTURE_2D,we,0,0,J.width,J.height,Z,ue,J.data):t.texImage2D(r.TEXTURE_2D,we,ye,J.width,J.height,0,Z,ue,J.data);A.generateMipmaps=!1}else Se?(Le&&t.texStorage2D(r.TEXTURE_2D,Te,ye,R.width,R.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,R.width,R.height,Z,ue,R.data)):t.texImage2D(r.TEXTURE_2D,0,ye,R.width,R.height,0,Z,ue,R.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Se&&Le&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Te,ye,Me[0].width,Me[0].height,R.depth);for(let we=0,Oe=Me.length;we<Oe;we++)J=Me[we],A.format!==nn?Z!==null?Se?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,we,0,0,0,J.width,J.height,R.depth,Z,J.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,we,ye,J.width,J.height,R.depth,0,J.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?t.texSubImage3D(r.TEXTURE_2D_ARRAY,we,0,0,0,J.width,J.height,R.depth,Z,ue,J.data):t.texImage3D(r.TEXTURE_2D_ARRAY,we,ye,J.width,J.height,R.depth,0,Z,ue,J.data)}else{Se&&Le&&t.texStorage2D(r.TEXTURE_2D,Te,ye,Me[0].width,Me[0].height);for(let we=0,Oe=Me.length;we<Oe;we++)J=Me[we],A.format!==nn?Z!==null?Se?t.compressedTexSubImage2D(r.TEXTURE_2D,we,0,0,J.width,J.height,Z,J.data):t.compressedTexImage2D(r.TEXTURE_2D,we,ye,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?t.texSubImage2D(r.TEXTURE_2D,we,0,0,J.width,J.height,Z,ue,J.data):t.texImage2D(r.TEXTURE_2D,we,ye,J.width,J.height,0,Z,ue,J.data)}else if(A.isDataArrayTexture)Se?(Le&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Te,ye,R.width,R.height,R.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,R.width,R.height,R.depth,Z,ue,R.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,ye,R.width,R.height,R.depth,0,Z,ue,R.data);else if(A.isData3DTexture)Se?(Le&&t.texStorage3D(r.TEXTURE_3D,Te,ye,R.width,R.height,R.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,R.width,R.height,R.depth,Z,ue,R.data)):t.texImage3D(r.TEXTURE_3D,0,ye,R.width,R.height,R.depth,0,Z,ue,R.data);else if(A.isFramebufferTexture){if(Le)if(Se)t.texStorage2D(r.TEXTURE_2D,Te,ye,R.width,R.height);else{let we=R.width,Oe=R.height;for(let ot=0;ot<Te;ot++)t.texImage2D(r.TEXTURE_2D,ot,ye,we,Oe,0,Z,ue,null),we>>=1,Oe>>=1}}else if(Me.length>0&&le){Se&&Le&&t.texStorage2D(r.TEXTURE_2D,Te,ye,Me[0].width,Me[0].height);for(let we=0,Oe=Me.length;we<Oe;we++)J=Me[we],Se?t.texSubImage2D(r.TEXTURE_2D,we,0,0,Z,ue,J):t.texImage2D(r.TEXTURE_2D,we,ye,Z,ue,J);A.generateMipmaps=!1}else Se?(Le&&t.texStorage2D(r.TEXTURE_2D,Te,ye,R.width,R.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,Z,ue,R)):t.texImage2D(r.TEXTURE_2D,0,ye,Z,ue,R);v(A,le)&&y(ae),z.__version=ie.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function K(P,A,j,ae,H,ie){let z=s.convert(j.format,j.colorSpace),k=s.convert(j.type),Y=g(j.internalFormat,z,k,j.colorSpace);if(!n.get(A).__hasExternalTextures){let ne=Math.max(1,A.width>>ie),se=Math.max(1,A.height>>ie);H===r.TEXTURE_3D||H===r.TEXTURE_2D_ARRAY?t.texImage3D(H,ie,Y,ne,se,A.depth,0,z,k,null):t.texImage2D(H,ie,Y,ne,se,0,z,k,null)}t.bindFramebuffer(r.FRAMEBUFFER,P),te(A)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ae,H,n.get(j).__webglTexture,0,W(A)):(H===r.TEXTURE_2D||H>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ae,H,n.get(j).__webglTexture,ie),t.bindFramebuffer(r.FRAMEBUFFER,null)}function X(P,A,j){if(r.bindRenderbuffer(r.RENDERBUFFER,P),A.depthBuffer&&!A.stencilBuffer){let ae=o===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(j||te(A)){let H=A.depthTexture;H&&H.isDepthTexture&&(H.type===In?ae=r.DEPTH_COMPONENT32F:H.type===Ln&&(ae=r.DEPTH_COMPONENT24));let ie=W(A);te(A)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ie,ae,A.width,A.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,ie,ae,A.width,A.height)}else r.renderbufferStorage(r.RENDERBUFFER,ae,A.width,A.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,P)}else if(A.depthBuffer&&A.stencilBuffer){let ae=W(A);j&&te(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ae,r.DEPTH24_STENCIL8,A.width,A.height):te(A)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ae,r.DEPTH24_STENCIL8,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,P)}else{let ae=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let H=0;H<ae.length;H++){let ie=ae[H],z=s.convert(ie.format,ie.colorSpace),k=s.convert(ie.type),Y=g(ie.internalFormat,z,k,ie.colorSpace),ne=W(A);j&&te(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ne,Y,A.width,A.height):te(A)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ne,Y,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,Y,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function $(P){let A=n.get(P),j=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");(function(ae,H){if(H&&H.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,ae),!H.depthTexture||!H.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(H.depthTexture).__webglTexture&&H.depthTexture.image.width===H.width&&H.depthTexture.image.height===H.height||(H.depthTexture.image.width=H.width,H.depthTexture.image.height=H.height,H.depthTexture.needsUpdate=!0),I(H.depthTexture,0);let ie=n.get(H.depthTexture).__webglTexture,z=W(H);if(H.depthTexture.format===ii)te(H)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ie,0,z):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ie,0);else{if(H.depthTexture.format!==Gi)throw new Error("Unknown depthTexture format");te(H)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ie,0,z):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ie,0)}})(A.__webglFramebuffer,P)}else if(j){A.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[ae]),A.__webglDepthbuffer[ae]=r.createRenderbuffer(),X(A.__webglDepthbuffer[ae],P,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=r.createRenderbuffer(),X(A.__webglDepthbuffer,P,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function W(P){return Math.min(i.maxSamples,P.samples)}function te(P){let A=n.get(P);return o&&P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function fe(P,A){let j=P.colorSpace,ae=P.format,H=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||P.format===Ga||j!==_n&&j!==rn&&(Ye.getTransfer(j)===$e?o===!1?e.has("EXT_sRGB")===!0&&ae===nn?(P.format=Ga,P.minFilter=Yt,P.generateMipmaps=!1):A=vs.sRGBToLinear(A):ae===nn&&H===ti||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),A}this.allocateTextureUnit=function(){let P=S;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),S+=1,P},this.resetTextureUnits=function(){S=0},this.setTexture2D=I,this.setTexture2DArray=function(P,A){let j=n.get(P);P.version>0&&j.__version!==P.version?de(j,P,A):t.bindTexture(r.TEXTURE_2D_ARRAY,j.__webglTexture,r.TEXTURE0+A)},this.setTexture3D=function(P,A){let j=n.get(P);P.version>0&&j.__version!==P.version?de(j,P,A):t.bindTexture(r.TEXTURE_3D,j.__webglTexture,r.TEXTURE0+A)},this.setTextureCube=function(P,A){let j=n.get(P);P.version>0&&j.__version!==P.version?(function(ae,H,ie){if(H.image.length!==6)return;let z=Q(ae,H),k=H.source;t.bindTexture(r.TEXTURE_CUBE_MAP,ae.__webglTexture,r.TEXTURE0+ie);let Y=n.get(k);if(k.version!==Y.__version||z===!0){t.activeTexture(r.TEXTURE0+ie);let ne=Ye.getPrimaries(Ye.workingColorSpace),se=H.colorSpace===rn?null:Ye.getPrimaries(H.colorSpace),R=H.colorSpace===rn||ne===se?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,H.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,H.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,R);let le=H.isCompressedTexture||H.image[0].isCompressedTexture,Z=H.image[0]&&H.image[0].isDataTexture,J=[];for(let Ce=0;Ce<6;Ce++)J[Ce]=le||Z?Z?H.image[Ce].image:H.image[Ce]:_(H.image[Ce],!1,!0,i.maxCubemapSize),J[Ce]=fe(H,J[Ce]);let ue=J[0],ye=u(ue)||o,Me=s.convert(H.format,H.colorSpace),Se=s.convert(H.type),Le=g(H.internalFormat,Me,Se,H.colorSpace),Te=o&&H.isVideoTexture!==!0,we=Y.__version===void 0||z===!0,Oe,ot=E(H,ue,ye);if(V(r.TEXTURE_CUBE_MAP,H,ye),le){Te&&we&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ot,Le,ue.width,ue.height);for(let Ce=0;Ce<6;Ce++){Oe=J[Ce].mipmaps;for(let Be=0;Be<Oe.length;Be++){let ze=Oe[Be];H.format!==nn?Me!==null?Te?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Be,0,0,ze.width,ze.height,Me,ze.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Be,Le,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Be,0,0,ze.width,ze.height,Me,Se,ze.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Be,Le,ze.width,ze.height,0,Me,Se,ze.data)}}}else{Oe=H.mipmaps,Te&&we&&(Oe.length>0&&ot++,t.texStorage2D(r.TEXTURE_CUBE_MAP,ot,Le,J[0].width,J[0].height));for(let Ce=0;Ce<6;Ce++)if(Z){Te?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,J[Ce].width,J[Ce].height,Me,Se,J[Ce].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Le,J[Ce].width,J[Ce].height,0,Me,Se,J[Ce].data);for(let Be=0;Be<Oe.length;Be++){let ze=Oe[Be].image[Ce].image;Te?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Be+1,0,0,ze.width,ze.height,Me,Se,ze.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Be+1,Le,ze.width,ze.height,0,Me,Se,ze.data)}}else{Te?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,Me,Se,J[Ce]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Le,Me,Se,J[Ce]);for(let Be=0;Be<Oe.length;Be++){let ze=Oe[Be];Te?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Be+1,0,0,Me,Se,ze.image[Ce]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Be+1,Le,Me,Se,ze.image[Ce])}}}v(H,ye)&&y(r.TEXTURE_CUBE_MAP),Y.__version=k.version,H.onUpdate&&H.onUpdate(H)}ae.__version=H.version})(j,P,A):t.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture,r.TEXTURE0+A)},this.rebindTextures=function(P,A,j){let ae=n.get(P);A!==void 0&&K(ae.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),j!==void 0&&$(P)},this.setupRenderTarget=function(P){let A=P.texture,j=n.get(P),ae=n.get(A);P.addEventListener("dispose",x),P.isWebGLMultipleRenderTargets!==!0&&(ae.__webglTexture===void 0&&(ae.__webglTexture=r.createTexture()),ae.__version=A.version,a.memory.textures++);let H=P.isWebGLCubeRenderTarget===!0,ie=P.isWebGLMultipleRenderTargets===!0,z=u(P)||o;if(H){j.__webglFramebuffer=[];for(let k=0;k<6;k++)if(o&&A.mipmaps&&A.mipmaps.length>0){j.__webglFramebuffer[k]=[];for(let Y=0;Y<A.mipmaps.length;Y++)j.__webglFramebuffer[k][Y]=r.createFramebuffer()}else j.__webglFramebuffer[k]=r.createFramebuffer()}else{if(o&&A.mipmaps&&A.mipmaps.length>0){j.__webglFramebuffer=[];for(let k=0;k<A.mipmaps.length;k++)j.__webglFramebuffer[k]=r.createFramebuffer()}else j.__webglFramebuffer=r.createFramebuffer();if(ie)if(i.drawBuffers){let k=P.texture;for(let Y=0,ne=k.length;Y<ne;Y++){let se=n.get(k[Y]);se.__webglTexture===void 0&&(se.__webglTexture=r.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&P.samples>0&&te(P)===!1){let k=ie?A:[A];j.__webglMultisampledFramebuffer=r.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Y=0;Y<k.length;Y++){let ne=k[Y];j.__webglColorRenderbuffer[Y]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,j.__webglColorRenderbuffer[Y]);let se=s.convert(ne.format,ne.colorSpace),R=s.convert(ne.type),le=g(ne.internalFormat,se,R,ne.colorSpace,P.isXRRenderTarget===!0),Z=W(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,Z,le,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Y,r.RENDERBUFFER,j.__webglColorRenderbuffer[Y])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(j.__webglDepthRenderbuffer=r.createRenderbuffer(),X(j.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(H){t.bindTexture(r.TEXTURE_CUBE_MAP,ae.__webglTexture),V(r.TEXTURE_CUBE_MAP,A,z);for(let k=0;k<6;k++)if(o&&A.mipmaps&&A.mipmaps.length>0)for(let Y=0;Y<A.mipmaps.length;Y++)K(j.__webglFramebuffer[k][Y],P,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+k,Y);else K(j.__webglFramebuffer[k],P,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);v(A,z)&&y(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ie){let k=P.texture;for(let Y=0,ne=k.length;Y<ne;Y++){let se=k[Y],R=n.get(se);t.bindTexture(r.TEXTURE_2D,R.__webglTexture),V(r.TEXTURE_2D,se,z),K(j.__webglFramebuffer,P,se,r.COLOR_ATTACHMENT0+Y,r.TEXTURE_2D,0),v(se,z)&&y(r.TEXTURE_2D)}t.unbindTexture()}else{let k=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(o?k=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(k,ae.__webglTexture),V(k,A,z),o&&A.mipmaps&&A.mipmaps.length>0)for(let Y=0;Y<A.mipmaps.length;Y++)K(j.__webglFramebuffer[Y],P,A,r.COLOR_ATTACHMENT0,k,Y);else K(j.__webglFramebuffer,P,A,r.COLOR_ATTACHMENT0,k,0);v(A,z)&&y(k),t.unbindTexture()}P.depthBuffer&&$(P)},this.updateRenderTargetMipmap=function(P){let A=u(P)||o,j=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let ae=0,H=j.length;ae<H;ae++){let ie=j[ae];if(v(ie,A)){let z=P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,k=n.get(ie).__webglTexture;t.bindTexture(z,k),y(z),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(P){if(o&&P.samples>0&&te(P)===!1){let A=P.isWebGLMultipleRenderTargets?P.texture:[P.texture],j=P.width,ae=P.height,H=r.COLOR_BUFFER_BIT,ie=[],z=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,k=n.get(P),Y=P.isWebGLMultipleRenderTargets===!0;if(Y)for(let ne=0;ne<A.length;ne++)t.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ne,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,k.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ne,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,k.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,k.__webglFramebuffer);for(let ne=0;ne<A.length;ne++){ie.push(r.COLOR_ATTACHMENT0+ne),P.depthBuffer&&ie.push(z);let se=k.__ignoreDepthValues!==void 0&&k.__ignoreDepthValues;if(se===!1&&(P.depthBuffer&&(H|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&(H|=r.STENCIL_BUFFER_BIT)),Y&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,k.__webglColorRenderbuffer[ne]),se===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[z]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[z])),Y){let R=n.get(A[ne]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,R,0)}r.blitFramebuffer(0,0,j,ae,0,0,j,ae,H,r.NEAREST),c&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ie)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Y)for(let ne=0;ne<A.length;ne++){t.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ne,r.RENDERBUFFER,k.__webglColorRenderbuffer[ne]);let se=n.get(A[ne]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,k.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ne,r.TEXTURE_2D,se,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,k.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=K,this.useMultisampledRTT=te}function rd(r,e,t){let n=t.isWebGL2;return{convert:function(i,s=""){let a,o=Ye.getTransfer(s);if(i===ti)return r.UNSIGNED_BYTE;if(i===Mc)return r.UNSIGNED_SHORT_4_4_4_4;if(i===bc)return r.UNSIGNED_SHORT_5_5_5_1;if(i===1010)return r.BYTE;if(i===1011)return r.SHORT;if(i===Io)return r.UNSIGNED_SHORT;if(i===xc)return r.INT;if(i===Ln)return r.UNSIGNED_INT;if(i===In)return r.FLOAT;if(i===gr)return n?r.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(i===1021)return r.ALPHA;if(i===nn)return r.RGBA;if(i===1024)return r.LUMINANCE;if(i===1025)return r.LUMINANCE_ALPHA;if(i===ii)return r.DEPTH_COMPONENT;if(i===Gi)return r.DEPTH_STENCIL;if(i===Ga)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(i===1028)return r.RED;if(i===Ec)return r.RED_INTEGER;if(i===1030)return r.RG;if(i===Sc)return r.RG_INTEGER;if(i===Tc)return r.RGBA_INTEGER;if(i===na||i===ia||i===ra||i===sa)if(o===$e){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(i===na)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ia)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ra)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(i===na)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ia)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ra)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(i===Yo||i===Zo||i===Ko||i===Jo){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(i===Yo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ko)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(i===wc)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(i===$o||i===Qo){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(i===$o)return o===$e?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Qo)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(i===el||i===tl||i===nl||i===il||i===rl||i===sl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===dl||i===pl){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(i===el)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tl)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nl)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===il)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rl)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sl)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===al)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ol)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ll)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===cl)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hl)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ul)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dl)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pl)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(i===aa||i===ml||i===fl){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(i===aa)return o===$e?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ml)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(i===36283||i===gl||i===vl||i===_l){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(i===aa)return a.COMPRESSED_RED_RGTC1_EXT;if(i===gl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_l)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return i===ni?n?r.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[i]!==void 0?r[i]:null}}}var no=class extends gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},rt=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},sd={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let u=t.getJointPose(_,n),v=this._getHandJoint(c,_);u!==null&&(v.matrix.fromArray(u.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=u.radius),v.visible=u!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=h.position.distanceTo(d.position),m=.02,f=.005;c.inputState.pinching&&p>m+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=m-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sd)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},io=class extends On{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,p=null,m=null,f=null,_=t.getContextAttributes(),u=null,v=null,y=[],g=[],E=new he,M=null,b=new gt;b.layers.enable(1),b.viewport=new ct;let x=new gt;x.layers.enable(2),x.viewport=new ct;let L=[b,x],S=new no;S.layers.enable(1),S.layers.enable(2);let I=null,D=null;function C(W){let te=g.indexOf(W.inputSource);if(te===-1)return;let fe=y[te];fe!==void 0&&(fe.update(W.inputSource,W.frame,c||a),fe.dispatchEvent({type:W.type,data:W.inputSource}))}function O(){i.removeEventListener("select",C),i.removeEventListener("selectstart",C),i.removeEventListener("selectend",C),i.removeEventListener("squeeze",C),i.removeEventListener("squeezestart",C),i.removeEventListener("squeezeend",C),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",V);for(let W=0;W<y.length;W++){let te=g[W];te!==null&&(g[W]=null,y[W].disconnect(te))}I=null,D=null,e.setRenderTarget(u),m=null,p=null,d=null,i=null,v=null,$.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}function V(W){for(let te=0;te<W.removed.length;te++){let fe=W.removed[te],P=g.indexOf(fe);P>=0&&(g[P]=null,y[P].disconnect(fe))}for(let te=0;te<W.added.length;te++){let fe=W.added[te],P=g.indexOf(fe);if(P===-1){for(let j=0;j<y.length;j++){if(j>=g.length){g.push(fe),P=j;break}if(g[j]===null){g[j]=fe,P=j;break}}if(P===-1)break}let A=y[P];A&&A.connect(fe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let te=y[W];return te===void 0&&(te=new dr,y[W]=te),te.getTargetRaySpace()},this.getControllerGrip=function(W){let te=y[W];return te===void 0&&(te=new dr,y[W]=te),te.getGripSpace()},this.getHand=function(W){let te=y[W];return te===void 0&&(te=new dr,y[W]=te),te.getHandSpace()},this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return d},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(u=e.getRenderTarget(),i.addEventListener("select",C),i.addEventListener("selectstart",C),i.addEventListener("selectend",C),i.addEventListener("squeeze",C),i.addEventListener("squeezestart",C),i.addEventListener("squeezeend",C),i.addEventListener("end",O),i.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(E),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let te={antialias:i.renderState.layers!==void 0||_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(i,t,te),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new yn(m.framebufferWidth,m.framebufferHeight,{format:nn,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let te=null,fe=null,P=null;_.depth&&(P=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=_.stencil?Gi:ii,fe=_.stencil?ni:Ln);let A={colorFormat:t.RGBA8,depthFormat:P,scaleFactor:s};d=new XRWebGLBinding(i,t),p=d.createProjectionLayer(A),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),v=new yn(p.textureWidth,p.textureHeight,{format:nn,type:ti,depthTexture:new Rs(p.textureWidth,p.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0}),e.properties.get(v).__ignoreDepthValues=p.ignoreDepthValues}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),$.setContext(i),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};let Q=new T,de=new T;function K(W,te){te===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(te.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;S.near=x.near=b.near=W.near,S.far=x.far=b.far=W.far,I===S.near&&D===S.far||(i.updateRenderState({depthNear:S.near,depthFar:S.far}),I=S.near,D=S.far);let te=W.parent,fe=S.cameras;K(S,te);for(let P=0;P<fe.length;P++)K(fe[P],te);fe.length===2?(function(P,A,j){Q.setFromMatrixPosition(A.matrixWorld),de.setFromMatrixPosition(j.matrixWorld);let ae=Q.distanceTo(de),H=A.projectionMatrix.elements,ie=j.projectionMatrix.elements,z=H[14]/(H[10]-1),k=H[14]/(H[10]+1),Y=(H[9]+1)/H[5],ne=(H[9]-1)/H[5],se=(H[8]-1)/H[0],R=(ie[8]+1)/ie[0],le=z*se,Z=z*R,J=ae/(-se+R),ue=J*-se;A.matrixWorld.decompose(P.position,P.quaternion,P.scale),P.translateX(ue),P.translateZ(J),P.matrixWorld.compose(P.position,P.quaternion,P.scale),P.matrixWorldInverse.copy(P.matrixWorld).invert();let ye=z+J,Me=k+J,Se=le-ue,Le=Z+(ae-ue),Te=Y*k/Me*ye,we=ne*k/Me*ye;P.projectionMatrix.makePerspective(Se,Le,Te,we,ye,Me),P.projectionMatrixInverse.copy(P.projectionMatrix).invert()})(S,b,x):S.projectionMatrix.copy(b.projectionMatrix),(function(P,A,j){j===null?P.matrix.copy(A.matrixWorld):(P.matrix.copy(j.matrixWorld),P.matrix.invert(),P.matrix.multiply(A.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=2*vr*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)})(W,S,te)},this.getCamera=function(){return S},this.getFoveation=function(){if(p!==null||m!==null)return l},this.setFoveation=function(W){l=W,p!==null&&(p.fixedFoveation=W),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=W)};let X=null,$=new Lc;$.setAnimationLoop((function(W,te){if(h=te.getViewerPose(c||a),f=te,h!==null){let fe=h.views;m!==null&&(e.setRenderTargetFramebuffer(v,m.framebuffer),e.setRenderTarget(v));let P=!1;fe.length!==S.cameras.length&&(S.cameras.length=0,P=!0);for(let A=0;A<fe.length;A++){let j=fe[A],ae=null;if(m!==null)ae=m.getViewport(j);else{let ie=d.getViewSubImage(p,j);ae=ie.viewport,A===0&&(e.setRenderTargetTextures(v,ie.colorTexture,p.ignoreDepthValues?void 0:ie.depthStencilTexture),e.setRenderTarget(v))}let H=L[A];H===void 0&&(H=new gt,H.layers.enable(A),H.viewport=new ct,L[A]=H),H.matrix.fromArray(j.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(j.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(ae.x,ae.y,ae.width,ae.height),A===0&&(S.matrix.copy(H.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),P===!0&&S.cameras.push(H)}}for(let fe=0;fe<y.length;fe++){let P=g[fe],A=y[fe];P!==null&&A!==void 0&&A.update(P,te,c||a)}X&&X(W,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),f=null})),this.setAnimationLoop=function(W){X=W},this.dispose=function(){}}};function ad(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===Et&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===Et&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s).envMap;if(a&&(i.envMap.value=a,i.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap){i.lightMap.value=s.lightMap;let o=r._useLegacyLights===!0?Math.PI:1;i.lightMapIntensity.value=s.lightMapIntensity*o,t(s.lightMap,i.lightMapTransform)}s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,Pc(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),e.get(h).envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Et&&c.clearcoatNormalScale.value.negate())),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,s,l)):s.isMeshMatcapMaterial?(n(i,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(c,h){let d=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(c,h,d,p){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*p,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function od(r,e,t,n){let i={},s={},a=[],o=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(d,p,m,f){let _=d.value,u=p+"_"+m;if(f[u]===void 0)return f[u]=typeof _=="number"||typeof _=="boolean"?_:_.clone(),!0;{let v=f[u];if(typeof _=="number"||typeof _=="boolean"){if(v!==_)return f[u]=_,!0}else if(v.equals(_)===!1)return v.copy(_),!0}return!1}function c(d){let p={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(p.boundary=4,p.storage=4):d.isVector2?(p.boundary=8,p.storage=8):d.isVector3||d.isColor?(p.boundary=16,p.storage=12):d.isVector4?(p.boundary=16,p.storage=16):d.isMatrix3?(p.boundary=48,p.storage=48):d.isMatrix4?(p.boundary=64,p.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),p}function h(d){let p=d.target;p.removeEventListener("dispose",h);let m=a.indexOf(p.__bindingPointIndex);a.splice(m,1),r.deleteBuffer(i[p.id]),delete i[p.id],delete s[p.id]}return{bind:function(d,p){let m=p.program;n.uniformBlockBinding(d,m)},update:function(d,p){let m=i[d.id];m===void 0&&((function(u){let v=u.uniforms,y=0,g=16;for(let M=0,b=v.length;M<b;M++){let x=Array.isArray(v[M])?v[M]:[v[M]];for(let L=0,S=x.length;L<S;L++){let I=x[L],D=Array.isArray(I.value)?I.value:[I.value];for(let C=0,O=D.length;C<O;C++){let V=c(D[C]),Q=y%g;Q!==0&&g-Q<V.boundary&&(y+=g-Q),I.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=V.storage}}}let E=y%g;E>0&&(y+=g-E),u.__size=y,u.__cache={}})(d),m=(function(u){let v=(function(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();u.__bindingPointIndex=v;let y=r.createBuffer(),g=u.__size,E=u.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,g,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,y),y})(d),i[d.id]=m,d.addEventListener("dispose",h));let f=p.program;n.updateUBOMapping(d,f);let _=e.render.frame;s[d.id]!==_&&((function(u){let v=i[u.id],y=u.uniforms,g=u.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let E=0,M=y.length;E<M;E++){let b=Array.isArray(y[E])?y[E]:[y[E]];for(let x=0,L=b.length;x<L;x++){let S=b[x];if(l(S,E,x,g)===!0){let I=S.__offset,D=Array.isArray(S.value)?S.value:[S.value],C=0;for(let O=0;O<D.length;O++){let V=D[O],Q=c(V);typeof V=="number"||typeof V=="boolean"?(S.__data[0]=V,r.bufferSubData(r.UNIFORM_BUFFER,I+C,S.__data)):V.isMatrix3?(S.__data[0]=V.elements[0],S.__data[1]=V.elements[1],S.__data[2]=V.elements[2],S.__data[3]=0,S.__data[4]=V.elements[3],S.__data[5]=V.elements[4],S.__data[6]=V.elements[5],S.__data[7]=0,S.__data[8]=V.elements[6],S.__data[9]=V.elements[7],S.__data[10]=V.elements[8],S.__data[11]=0):(V.toArray(S.__data,C),C+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,I,S.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(d),s[d.id]=_)},dispose:function(){for(let d in i)r.deleteBuffer(i[d]);a=[],i={},s={}}}}var Bn=class{constructor(e={}){let{canvas:t=gh(),context:n=null,depth:i=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e,p;this.isWebGLRenderer=!0,p=n!==null?n.getContextAttributes().alpha:a;let m=new Uint32Array(4),f=new Int32Array(4),_=null,u=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tt,this._useLegacyLights=!1,this.toneMapping=Dn,this.toneMappingExposure=1;let g=this,E=!1,M=0,b=0,x=null,L=-1,S=null,I=new ct,D=new ct,C=null,O=new Ie(0),V=0,Q=t.width,de=t.height,K=1,X=null,$=null,W=new ct(0,0,Q,de),te=new ct(0,0,Q,de),fe=!1,P=new Xi,A=!1,j=!1,ae=null,H=new Fe,ie=new he,z=new T,k={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Y(){return x===null?K:1}let ne,se,R,le,Z,J,ue,ye,Me,Se,Le,Te,we,Oe,ot,Ce,Be,ze,Gn,Sn,mi,Rt,vt,cn,re=n;function Vn(w,F){for(let B=0;B<w.length;B++){let G=w[B],q=t.getContext(G,F);if(q!==null)return q}return null}try{let w={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Ji,!1),t.addEventListener("webglcontextrestored",At,!1),t.addEventListener("webglcontextcreationerror",$i,!1),re===null){let F=["webgl2","webgl","experimental-webgl"];if(g.isWebGL1Renderer===!0&&F.shift(),re=Vn(F,w),re===null)throw Vn(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&re instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),re.getShaderPrecisionFormat===void 0&&(re.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}function kn(){ne=new Vh(re),se=new Hh(re,ne,e),ne.init(se),Rt=new rd(re,ne,se),R=new nd(re,ne,se),le=new Xh(re),Z=new qu,J=new id(re,ne,R,Z,se,Rt,le),ue=new zh(g),ye=new Gh(g),Me=new Uh(re,se),vt=new Oh(re,ne,Me,se),Se=new kh(re,Me,le,vt),Le=new Zh(re,Se,Me,le),Gn=new Yh(re,se,J),Ce=new Fh(Z),Te=new ju(g,ue,ye,ne,se,vt,Ce),we=new ad(g,Z),Oe=new Zu,ot=new ed(ne,se),ze=new Nh(g,ue,ye,R,Le,p,l),Be=new td(g,Le,se),cn=new od(re,le,se,R),Sn=new Bh(re,ne,le,se),mi=new Wh(re,ne,le,se),le.programs=Te.programs,g.capabilities=se,g.extensions=ne,g.properties=Z,g.renderLists=Oe,g.shadowMap=Be,g.state=R,g.info=le}kn();let mt=new io(g,re);function Ji(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let w=le.autoReset,F=Be.enabled,B=Be.autoUpdate,G=Be.needsUpdate,q=Be.type;kn(),le.autoReset=w,Be.enabled=F,Be.autoUpdate=B,Be.needsUpdate=G,Be.type=q}function $i(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Pr(w){let F=w.target;F.removeEventListener("dispose",Pr),(function(B){(function(G){let q=Z.get(G).programs;q!==void 0&&(q.forEach((function(oe){Te.releaseProgram(oe)})),G.isShaderMaterial&&Te.releaseShaderCache(G))})(B),Z.remove(B)})(F)}function fi(w,F,B){w.transparent===!0&&w.side===2&&w.forceSinglePass===!1?(w.side=Et,w.needsUpdate=!0,ee(w,F,B),w.side=Nn,w.needsUpdate=!0,ee(w,F,B),w.side=2):ee(w,F,B)}this.xr=mt,this.getContext=function(){return re},this.getContextAttributes=function(){return re.getContextAttributes()},this.forceContextLoss=function(){let w=ne.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ne.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(w){w!==void 0&&(K=w,this.setSize(Q,de,!1))},this.getSize=function(w){return w.set(Q,de)},this.setSize=function(w,F,B=!0){mt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Q=w,de=F,t.width=Math.floor(w*K),t.height=Math.floor(F*K),B===!0&&(t.style.width=w+"px",t.style.height=F+"px"),this.setViewport(0,0,w,F))},this.getDrawingBufferSize=function(w){return w.set(Q*K,de*K).floor()},this.setDrawingBufferSize=function(w,F,B){Q=w,de=F,K=B,t.width=Math.floor(w*B),t.height=Math.floor(F*B),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(W)},this.setViewport=function(w,F,B,G){w.isVector4?W.set(w.x,w.y,w.z,w.w):W.set(w,F,B,G),R.viewport(I.copy(W).multiplyScalar(K).floor())},this.getScissor=function(w){return w.copy(te)},this.setScissor=function(w,F,B,G){w.isVector4?te.set(w.x,w.y,w.z,w.w):te.set(w,F,B,G),R.scissor(D.copy(te).multiplyScalar(K).floor())},this.getScissorTest=function(){return fe},this.setScissorTest=function(w){R.setScissorTest(fe=w)},this.setOpaqueSort=function(w){X=w},this.setTransparentSort=function(w){$=w},this.getClearColor=function(w){return w.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor.apply(ze,arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha.apply(ze,arguments)},this.clear=function(w=!0,F=!0,B=!0){let G=0;if(w){let q=!1;if(x!==null){let oe=x.texture.format;q=oe===Tc||oe===Sc||oe===Ec}if(q){let oe=x.texture.type,ve=oe===ti||oe===Ln||oe===Io||oe===ni||oe===Mc||oe===bc,me=ze.getClearColor(),be=ze.getClearAlpha(),xe=me.r,ge=me.g,Ee=me.b;ve?(m[0]=xe,m[1]=ge,m[2]=Ee,m[3]=be,re.clearBufferuiv(re.COLOR,0,m)):(f[0]=xe,f[1]=ge,f[2]=Ee,f[3]=be,re.clearBufferiv(re.COLOR,0,f))}else G|=re.COLOR_BUFFER_BIT}F&&(G|=re.DEPTH_BUFFER_BIT),B&&(G|=re.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ji,!1),t.removeEventListener("webglcontextrestored",At,!1),t.removeEventListener("webglcontextcreationerror",$i,!1),Oe.dispose(),ot.dispose(),Z.dispose(),ue.dispose(),ye.dispose(),Le.dispose(),vt.dispose(),cn.dispose(),Te.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Qi),mt.removeEventListener("sessionend",er),ae&&(ae.dispose(),ae=null),Qt.stop()},this.renderBufferDirect=function(w,F,B,G,q,oe){F===null&&(F=k);let ve=q.isMesh&&q.matrixWorld.determinant()<0,me=(function(Xe,Nt,Ct,Ve,ke){Nt.isScene!==!0&&(Nt=k),J.resetTextureUnits();let tr=Nt.fog,Js=Ve.isMeshStandardMaterial?Nt.environment:null,Jc=x===null?g.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:_n,Lr=(Ve.isMeshStandardMaterial?ye:ue).get(Ve.envMap||Js),$c=Ve.vertexColors===!0&&!!Ct.attributes.color&&Ct.attributes.color.itemSize===4,Qc=!!Ct.attributes.tangent&&(!!Ve.normalMap||Ve.anisotropy>0),eh=!!Ct.morphAttributes.position,th=!!Ct.morphAttributes.normal,nh=!!Ct.morphAttributes.color,ko=Dn;Ve.toneMapped&&(x!==null&&x.isXRRenderTarget!==!0||(ko=g.toneMapping));let Wo=Ct.morphAttributes.position||Ct.morphAttributes.normal||Ct.morphAttributes.color,ih=Wo!==void 0?Wo.length:0,We=Z.get(Ve),rh=u.state.lights;if(A===!0&&(j===!0||Xe!==S)){let Ot=Xe===S&&Ve.id===L;Ce.setState(Ve,Xe,Ot)}let kt=!1;Ve.version===We.__version?We.needsLights&&We.lightsStateVersion!==rh.state.version||We.outputColorSpace!==Jc||ke.isBatchedMesh&&We.batching===!1?kt=!0:ke.isBatchedMesh||We.batching!==!0?ke.isInstancedMesh&&We.instancing===!1?kt=!0:ke.isInstancedMesh||We.instancing!==!0?ke.isSkinnedMesh&&We.skinning===!1?kt=!0:ke.isSkinnedMesh||We.skinning!==!0?ke.isInstancedMesh&&We.instancingColor===!0&&ke.instanceColor===null||ke.isInstancedMesh&&We.instancingColor===!1&&ke.instanceColor!==null||We.envMap!==Lr||Ve.fog===!0&&We.fog!==tr?kt=!0:We.numClippingPlanes===void 0||We.numClippingPlanes===Ce.numPlanes&&We.numIntersection===Ce.numIntersection?(We.vertexAlphas!==$c||We.vertexTangents!==Qc||We.morphTargets!==eh||We.morphNormals!==th||We.morphColors!==nh||We.toneMapping!==ko||se.isWebGL2===!0&&We.morphTargetsCount!==ih)&&(kt=!0):kt=!0:kt=!0:kt=!0:kt=!0:(kt=!0,We.__version=Ve.version);let Wn=We.currentProgram;kt===!0&&(Wn=ee(Ve,Nt,ke));let Xo=!1,nr=!1,$s=!1,xt=Wn.getUniforms(),Xn=We.uniforms;if(R.useProgram(Wn.program)&&(Xo=!0,nr=!0,$s=!0),Ve.id!==L&&(L=Ve.id,nr=!0),Xo||S!==Xe){xt.setValue(re,"projectionMatrix",Xe.projectionMatrix),xt.setValue(re,"viewMatrix",Xe.matrixWorldInverse);let Ot=xt.map.cameraPosition;Ot!==void 0&&Ot.setValue(re,z.setFromMatrixPosition(Xe.matrixWorld)),se.logarithmicDepthBuffer&&xt.setValue(re,"logDepthBufFC",2/(Math.log(Xe.far+1)/Math.LN2)),(Ve.isMeshPhongMaterial||Ve.isMeshToonMaterial||Ve.isMeshLambertMaterial||Ve.isMeshBasicMaterial||Ve.isMeshStandardMaterial||Ve.isShaderMaterial)&&xt.setValue(re,"isOrthographic",Xe.isOrthographicCamera===!0),S!==Xe&&(S=Xe,nr=!0,$s=!0)}if(ke.isSkinnedMesh){xt.setOptional(re,ke,"bindMatrix"),xt.setOptional(re,ke,"bindMatrixInverse");let Ot=ke.skeleton;Ot&&(se.floatVertexTextures?(Ot.boneTexture===null&&Ot.computeBoneTexture(),xt.setValue(re,"boneTexture",Ot.boneTexture,J)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ke.isBatchedMesh&&(xt.setOptional(re,ke,"batchingTexture"),xt.setValue(re,"batchingTexture",ke._matricesTexture,J));let Qs=Ct.morphAttributes;(Qs.position!==void 0||Qs.normal!==void 0||Qs.color!==void 0&&se.isWebGL2===!0)&&Gn.update(ke,Ct,Wn),(nr||We.receiveShadow!==ke.receiveShadow)&&(We.receiveShadow=ke.receiveShadow,xt.setValue(re,"receiveShadow",ke.receiveShadow)),Ve.isMeshGouraudMaterial&&Ve.envMap!==null&&(Xn.envMap.value=Lr,Xn.flipEnvMap.value=Lr.isCubeTexture&&Lr.isRenderTargetTexture===!1?-1:1),nr&&(xt.setValue(re,"toneMappingExposure",g.toneMappingExposure),We.needsLights&&(Wt=$s,(en=Xn).ambientLightColor.needsUpdate=Wt,en.lightProbe.needsUpdate=Wt,en.directionalLights.needsUpdate=Wt,en.directionalLightShadows.needsUpdate=Wt,en.pointLights.needsUpdate=Wt,en.pointLightShadows.needsUpdate=Wt,en.spotLights.needsUpdate=Wt,en.spotLightShadows.needsUpdate=Wt,en.rectAreaLights.needsUpdate=Wt,en.hemisphereLights.needsUpdate=Wt),tr&&Ve.fog===!0&&we.refreshFogUniforms(Xn,tr),we.refreshMaterialUniforms(Xn,Ve,K,de,ae),Hi.upload(re,pe(We),Xn,J));var en,Wt;if(Ve.isShaderMaterial&&Ve.uniformsNeedUpdate===!0&&(Hi.upload(re,pe(We),Xn,J),Ve.uniformsNeedUpdate=!1),Ve.isSpriteMaterial&&xt.setValue(re,"center",ke.center),xt.setValue(re,"modelViewMatrix",ke.modelViewMatrix),xt.setValue(re,"normalMatrix",ke.normalMatrix),xt.setValue(re,"modelMatrix",ke.matrixWorld),Ve.isShaderMaterial||Ve.isRawShaderMaterial){let Ot=Ve.uniformsGroups;for(let ea=0,sh=Ot.length;ea<sh;ea++)if(se.isWebGL2){let jo=Ot[ea];cn.update(jo,Wn),cn.bind(jo,Wn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Wn})(w,F,B,G,q);R.setMaterial(G,ve);let be=B.index,xe=1;if(G.wireframe===!0){if(be=Se.getWireframeAttribute(B),be===void 0)return;xe=2}let ge=B.drawRange,Ee=B.attributes.position,Ue=ge.start*xe,Ae=(ge.start+ge.count)*xe;oe!==null&&(Ue=Math.max(Ue,oe.start*xe),Ae=Math.min(Ae,(oe.start+oe.count)*xe)),be!==null?(Ue=Math.max(Ue,0),Ae=Math.min(Ae,be.count)):Ee!=null&&(Ue=Math.max(Ue,0),Ae=Math.min(Ae,Ee.count));let Pe=Ae-Ue;if(Pe<0||Pe===1/0)return;let nt;vt.setup(q,G,me,B,be);let qe=Sn;if(be!==null&&(nt=Me.get(be),qe=mi,qe.setIndex(nt)),q.isMesh)G.wireframe===!0?(R.setLineWidth(G.wireframeLinewidth*Y()),qe.setMode(re.LINES)):qe.setMode(re.TRIANGLES);else if(q.isLine){let Xe=G.linewidth;Xe===void 0&&(Xe=1),R.setLineWidth(Xe*Y()),q.isLineSegments?qe.setMode(re.LINES):q.isLineLoop?qe.setMode(re.LINE_LOOP):qe.setMode(re.LINE_STRIP)}else q.isPoints?qe.setMode(re.POINTS):q.isSprite&&qe.setMode(re.TRIANGLES);if(q.isBatchedMesh)qe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)qe.renderInstances(Ue,Pe,q.count);else if(B.isInstancedBufferGeometry){let Xe=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Nt=Math.min(B.instanceCount,Xe);qe.renderInstances(Ue,Pe,Nt)}else qe.render(Ue,Pe)},this.compile=function(w,F,B=null){B===null&&(B=w),u=ot.get(B),u.init(),y.push(u),B.traverseVisible((function(q){q.isLight&&q.layers.test(F.layers)&&(u.pushLight(q),q.castShadow&&u.pushShadow(q))})),w!==B&&w.traverseVisible((function(q){q.isLight&&q.layers.test(F.layers)&&(u.pushLight(q),q.castShadow&&u.pushShadow(q))})),u.setupLights(g._useLegacyLights);let G=new Set;return w.traverse((function(q){let oe=q.material;if(oe)if(Array.isArray(oe))for(let ve=0;ve<oe.length;ve++){let me=oe[ve];fi(me,B,q),G.add(me)}else fi(oe,B,q),G.add(oe)})),y.pop(),u=null,G},this.compileAsync=function(w,F,B=null){let G=this.compile(w,F,B);return new Promise((q=>{function oe(){G.forEach((function(ve){Z.get(ve).currentProgram.isReady()&&G.delete(ve)})),G.size!==0?setTimeout(oe,10):q(w)}ne.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)}))};let Tn=null;function Qi(){Qt.stop()}function er(){Qt.start()}let Qt=new Lc;function Ks(w,F,B,G){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)B=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)u.pushLight(w),w.castShadow&&u.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||P.intersectsSprite(w)){G&&z.setFromMatrixPosition(w.matrixWorld).applyMatrix4(H);let oe=Le.update(w),ve=w.material;ve.visible&&_.push(w,oe,ve,B,z.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||P.intersectsObject(w))){let oe=Le.update(w),ve=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),z.copy(w.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),z.copy(oe.boundingSphere.center)),z.applyMatrix4(w.matrixWorld).applyMatrix4(H)),Array.isArray(ve)){let me=oe.groups;for(let be=0,xe=me.length;be<xe;be++){let ge=me[be],Ee=ve[ge.materialIndex];Ee&&Ee.visible&&_.push(w,oe,Ee,B,z.z,ge)}}else ve.visible&&_.push(w,oe,ve,B,z.z,null)}}let q=w.children;for(let oe=0,ve=q.length;oe<ve;oe++)Ks(q[oe],F,B,G)}function gi(w,F,B,G){let q=w.opaque,oe=w.transmissive,ve=w.transparent;u.setupLightsView(B),A===!0&&Ce.setGlobalState(g.clippingPlanes,B),oe.length>0&&(function(me,be,xe,ge){if((xe.isScene===!0?xe.overrideMaterial:null)!==null)return;let Ue=se.isWebGL2;ae===null&&(ae=new yn(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")?gr:ti,minFilter:ls,samples:Ue?4:0})),g.getDrawingBufferSize(ie),Ue?ae.setSize(ie.x,ie.y):ae.setSize(fs(ie.x),fs(ie.y));let Ae=g.getRenderTarget();g.setRenderTarget(ae),g.getClearColor(O),V=g.getClearAlpha(),V<1&&g.setClearColor(16777215,.5),g.clear();let Pe=g.toneMapping;g.toneMapping=Dn,N(me,xe,ge),J.updateMultisampleRenderTarget(ae),J.updateRenderTargetMipmap(ae);let nt=!1;for(let qe=0,Xe=be.length;qe<Xe;qe++){let Nt=be[qe],Ct=Nt.object,Ve=Nt.geometry,ke=Nt.material,tr=Nt.group;if(ke.side===2&&Ct.layers.test(ge.layers)){let Js=ke.side;ke.side=Et,ke.needsUpdate=!0,U(Ct,xe,ge,Ve,ke,tr),ke.side=Js,ke.needsUpdate=!0,nt=!0}}nt===!0&&(J.updateMultisampleRenderTarget(ae),J.updateRenderTargetMipmap(ae)),g.setRenderTarget(Ae),g.setClearColor(O,V),g.toneMapping=Pe})(q,oe,F,B),G&&R.viewport(I.copy(G)),q.length>0&&N(q,F,B),oe.length>0&&N(oe,F,B),ve.length>0&&N(ve,F,B),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function N(w,F,B){let G=F.isScene===!0?F.overrideMaterial:null;for(let q=0,oe=w.length;q<oe;q++){let ve=w[q],me=ve.object,be=ve.geometry,xe=G===null?ve.material:G,ge=ve.group;me.layers.test(B.layers)&&U(me,F,B,be,xe,ge)}}function U(w,F,B,G,q,oe){w.onBeforeRender(g,F,B,G,q,oe),w.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(g,F,B,G,w,oe),q.transparent===!0&&q.side===2&&q.forceSinglePass===!1?(q.side=Et,q.needsUpdate=!0,g.renderBufferDirect(B,F,G,q,w,oe),q.side=Nn,q.needsUpdate=!0,g.renderBufferDirect(B,F,G,q,w,oe),q.side=2):g.renderBufferDirect(B,F,G,q,w,oe),w.onAfterRender(g,F,B,G,q,oe)}function ee(w,F,B){F.isScene!==!0&&(F=k);let G=Z.get(w),q=u.state.lights,oe=u.state.shadowsArray,ve=q.state.version,me=Te.getParameters(w,q.state,oe,F,B),be=Te.getProgramCacheKey(me),xe=G.programs;G.environment=w.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(w.isMeshStandardMaterial?ye:ue).get(w.envMap||G.environment),xe===void 0&&(w.addEventListener("dispose",Pr),xe=new Map,G.programs=xe);let ge=xe.get(be);if(ge!==void 0){if(G.currentProgram===ge&&G.lightsStateVersion===ve)return Re(w,me),ge}else me.uniforms=Te.getUniforms(w),w.onBuild(B,me,g),w.onBeforeCompile(me,g),ge=Te.acquireProgram(me,be),xe.set(be,ge),G.uniforms=me.uniforms;let Ee=G.uniforms;return(w.isShaderMaterial||w.isRawShaderMaterial)&&w.clipping!==!0||(Ee.clippingPlanes=Ce.uniform),Re(w,me),G.needsLights=(function(Ue){return Ue.isMeshLambertMaterial||Ue.isMeshToonMaterial||Ue.isMeshPhongMaterial||Ue.isMeshStandardMaterial||Ue.isShadowMaterial||Ue.isShaderMaterial&&Ue.lights===!0})(w),G.lightsStateVersion=ve,G.needsLights&&(Ee.ambientLightColor.value=q.state.ambient,Ee.lightProbe.value=q.state.probe,Ee.directionalLights.value=q.state.directional,Ee.directionalLightShadows.value=q.state.directionalShadow,Ee.spotLights.value=q.state.spot,Ee.spotLightShadows.value=q.state.spotShadow,Ee.rectAreaLights.value=q.state.rectArea,Ee.ltc_1.value=q.state.rectAreaLTC1,Ee.ltc_2.value=q.state.rectAreaLTC2,Ee.pointLights.value=q.state.point,Ee.pointLightShadows.value=q.state.pointShadow,Ee.hemisphereLights.value=q.state.hemi,Ee.directionalShadowMap.value=q.state.directionalShadowMap,Ee.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ee.spotShadowMap.value=q.state.spotShadowMap,Ee.spotLightMatrix.value=q.state.spotLightMatrix,Ee.spotLightMap.value=q.state.spotLightMap,Ee.pointShadowMap.value=q.state.pointShadowMap,Ee.pointShadowMatrix.value=q.state.pointShadowMatrix),G.currentProgram=ge,G.uniformsList=null,ge}function pe(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=Hi.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function Re(w,F){let B=Z.get(w);B.outputColorSpace=F.outputColorSpace,B.batching=F.batching,B.instancing=F.instancing,B.instancingColor=F.instancingColor,B.skinning=F.skinning,B.morphTargets=F.morphTargets,B.morphNormals=F.morphNormals,B.morphColors=F.morphColors,B.morphTargetsCount=F.morphTargetsCount,B.numClippingPlanes=F.numClippingPlanes,B.numIntersection=F.numClipIntersection,B.vertexAlphas=F.vertexAlphas,B.vertexTangents=F.vertexTangents,B.toneMapping=F.toneMapping}Qt.setAnimationLoop((function(w){Tn&&Tn(w)})),typeof self<"u"&&Qt.setContext(self),this.setAnimationLoop=function(w){Tn=w,mt.setAnimationLoop(w),w===null?Qt.stop():Qt.start()},mt.addEventListener("sessionstart",Qi),mt.addEventListener("sessionend",er),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(E===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(F),F=mt.getCamera()),w.isScene===!0&&w.onBeforeRender(g,w,F,x),u=ot.get(w,y.length),u.init(),y.push(u),H.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),P.setFromProjectionMatrix(H),j=this.localClippingEnabled,A=Ce.init(this.clippingPlanes,j),_=Oe.get(w,v.length),_.init(),v.push(_),Ks(w,F,0,g.sortObjects),_.finish(),g.sortObjects===!0&&_.sort(X,$),this.info.render.frame++,A===!0&&Ce.beginShadows();let B=u.state.shadowsArray;if(Be.render(B,w,F),A===!0&&Ce.endShadows(),this.info.autoReset===!0&&this.info.reset(),ze.render(_,w),u.setupLights(g._useLegacyLights),F.isArrayCamera){let G=F.cameras;for(let q=0,oe=G.length;q<oe;q++){let ve=G[q];gi(_,w,ve,ve.viewport)}}else gi(_,w,F);x!==null&&(J.updateMultisampleRenderTarget(x),J.updateRenderTargetMipmap(x)),w.isScene===!0&&w.onAfterRender(g,w,F),vt.resetDefaultState(),L=-1,S=null,y.pop(),u=y.length>0?y[y.length-1]:null,v.pop(),_=v.length>0?v[v.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(w,F,B){Z.get(w.texture).__webglTexture=F,Z.get(w.depthTexture).__webglTexture=B;let G=Z.get(w);G.__hasExternalTextures=!0,G.__hasExternalTextures&&(G.__autoAllocateDepthBuffer=B===void 0,G.__autoAllocateDepthBuffer||ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,F){let B=Z.get(w);B.__webglFramebuffer=F,B.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,B=0){x=w,M=F,b=B;let G=!0,q=null,oe=!1,ve=!1;if(w){let me=Z.get(w);me.__useDefaultFramebuffer!==void 0?(R.bindFramebuffer(re.FRAMEBUFFER,null),G=!1):me.__webglFramebuffer===void 0?J.setupRenderTarget(w):me.__hasExternalTextures&&J.rebindTextures(w,Z.get(w.texture).__webglTexture,Z.get(w.depthTexture).__webglTexture);let be=w.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(ve=!0);let xe=Z.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(q=Array.isArray(xe[F])?xe[F][B]:xe[F],oe=!0):q=se.isWebGL2&&w.samples>0&&J.useMultisampledRTT(w)===!1?Z.get(w).__webglMultisampledFramebuffer:Array.isArray(xe)?xe[B]:xe,I.copy(w.viewport),D.copy(w.scissor),C=w.scissorTest}else I.copy(W).multiplyScalar(K).floor(),D.copy(te).multiplyScalar(K).floor(),C=fe;if(R.bindFramebuffer(re.FRAMEBUFFER,q)&&se.drawBuffers&&G&&R.drawBuffers(w,q),R.viewport(I),R.scissor(D),R.setScissorTest(C),oe){let me=Z.get(w.texture);re.framebufferTexture2D(re.FRAMEBUFFER,re.COLOR_ATTACHMENT0,re.TEXTURE_CUBE_MAP_POSITIVE_X+F,me.__webglTexture,B)}else if(ve){let me=Z.get(w.texture),be=F||0;re.framebufferTextureLayer(re.FRAMEBUFFER,re.COLOR_ATTACHMENT0,me.__webglTexture,B||0,be)}L=-1},this.readRenderTargetPixels=function(w,F,B,G,q,oe,ve){if(!w||!w.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Z.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ve!==void 0&&(me=me[ve]),me){R.bindFramebuffer(re.FRAMEBUFFER,me);try{let be=w.texture,xe=be.format,ge=be.type;if(xe!==nn&&Rt.convert(xe)!==re.getParameter(re.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Ee=ge===gr&&(ne.has("EXT_color_buffer_half_float")||se.isWebGL2&&ne.has("EXT_color_buffer_float"));if(!(ge===ti||Rt.convert(ge)===re.getParameter(re.IMPLEMENTATION_COLOR_READ_TYPE)||ge===In&&(se.isWebGL2||ne.has("OES_texture_float")||ne.has("WEBGL_color_buffer_float"))||Ee))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");F>=0&&F<=w.width-G&&B>=0&&B<=w.height-q&&re.readPixels(F,B,G,q,Rt.convert(xe),Rt.convert(ge),oe)}finally{let be=x!==null?Z.get(x).__webglFramebuffer:null;R.bindFramebuffer(re.FRAMEBUFFER,be)}}},this.copyFramebufferToTexture=function(w,F,B=0){let G=Math.pow(2,-B),q=Math.floor(F.image.width*G),oe=Math.floor(F.image.height*G);J.setTexture2D(F,0),re.copyTexSubImage2D(re.TEXTURE_2D,B,0,0,w.x,w.y,q,oe),R.unbindTexture()},this.copyTextureToTexture=function(w,F,B,G=0){let q=F.image.width,oe=F.image.height,ve=Rt.convert(B.format),me=Rt.convert(B.type);J.setTexture2D(B,0),re.pixelStorei(re.UNPACK_FLIP_Y_WEBGL,B.flipY),re.pixelStorei(re.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),re.pixelStorei(re.UNPACK_ALIGNMENT,B.unpackAlignment),F.isDataTexture?re.texSubImage2D(re.TEXTURE_2D,G,w.x,w.y,q,oe,ve,me,F.image.data):F.isCompressedTexture?re.compressedTexSubImage2D(re.TEXTURE_2D,G,w.x,w.y,F.mipmaps[0].width,F.mipmaps[0].height,ve,F.mipmaps[0].data):re.texSubImage2D(re.TEXTURE_2D,G,w.x,w.y,ve,me,F.image),G===0&&B.generateMipmaps&&re.generateMipmap(re.TEXTURE_2D),R.unbindTexture()},this.copyTextureToTexture3D=function(w,F,B,G,q=0){if(g.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let oe=w.max.x-w.min.x+1,ve=w.max.y-w.min.y+1,me=w.max.z-w.min.z+1,be=Rt.convert(G.format),xe=Rt.convert(G.type),ge;if(G.isData3DTexture)J.setTexture3D(G,0),ge=re.TEXTURE_3D;else{if(!G.isDataArrayTexture&&!G.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");J.setTexture2DArray(G,0),ge=re.TEXTURE_2D_ARRAY}re.pixelStorei(re.UNPACK_FLIP_Y_WEBGL,G.flipY),re.pixelStorei(re.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),re.pixelStorei(re.UNPACK_ALIGNMENT,G.unpackAlignment);let Ee=re.getParameter(re.UNPACK_ROW_LENGTH),Ue=re.getParameter(re.UNPACK_IMAGE_HEIGHT),Ae=re.getParameter(re.UNPACK_SKIP_PIXELS),Pe=re.getParameter(re.UNPACK_SKIP_ROWS),nt=re.getParameter(re.UNPACK_SKIP_IMAGES),qe=B.isCompressedTexture?B.mipmaps[q]:B.image;re.pixelStorei(re.UNPACK_ROW_LENGTH,qe.width),re.pixelStorei(re.UNPACK_IMAGE_HEIGHT,qe.height),re.pixelStorei(re.UNPACK_SKIP_PIXELS,w.min.x),re.pixelStorei(re.UNPACK_SKIP_ROWS,w.min.y),re.pixelStorei(re.UNPACK_SKIP_IMAGES,w.min.z),B.isDataTexture||B.isData3DTexture?re.texSubImage3D(ge,q,F.x,F.y,F.z,oe,ve,me,be,xe,qe.data):B.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),re.compressedTexSubImage3D(ge,q,F.x,F.y,F.z,oe,ve,me,be,qe.data)):re.texSubImage3D(ge,q,F.x,F.y,F.z,oe,ve,me,be,xe,qe),re.pixelStorei(re.UNPACK_ROW_LENGTH,Ee),re.pixelStorei(re.UNPACK_IMAGE_HEIGHT,Ue),re.pixelStorei(re.UNPACK_SKIP_PIXELS,Ae),re.pixelStorei(re.UNPACK_SKIP_ROWS,Pe),re.pixelStorei(re.UNPACK_SKIP_IMAGES,nt),q===0&&G.generateMipmaps&&re.generateMipmap(ge),R.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?J.setTextureCube(w,0):w.isData3DTexture?J.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?J.setTexture2DArray(w,0):J.setTexture2D(w,0),R.unbindTexture()},this.resetState=function(){M=0,b=0,x=null,R.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Do?"display-p3":"srgb",t.unpackColorSpace=Ye.workingColorSpace===Gs?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===tt?ri:Rc}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ri?tt:_n}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},ro=class extends Bn{};ro.prototype.isWebGL1Renderer=!0;var As=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ie(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},si=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var zd=new T;var Gd=new T,Vd=new T,kd=new T,Wd=new he,Xd=new he,jd=new Fe,qd=new T,Yd=new T,Zd=new T,Kd=new he,Jd=new he,$d=new he;var Qd=new T,ep=new T;var tp=new T,np=new ct,ip=new ct,rp=new T,sp=new Fe,ap=new T,op=new $t,lp=new Fe,cp=new ki;var hp=new Fe,up=new Fe;var Cs=class extends Ut{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Di=new Fe,lc=new Fe,es=[],cc=new Jt,ld=new Fe,lr=new ce,cr=new $t,Ps=class extends ce{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cs(new Float32Array(16*n),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ld)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Di),cc.copy(e.boundingBox).applyMatrix4(Di),this.boundingBox.union(cc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $t),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Di),cr.copy(e.boundingSphere).applyMatrix4(Di),this.boundingSphere.union(cr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cr.copy(this.boundingSphere),cr.applyMatrix4(n),e.ray.intersectsSphere(cr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Di),lc.multiplyMatrices(n,Di),lr.matrixWorld=lc,lr.raycast(e,es);for(let a=0,o=es.length;a<o;a++){let l=es[a];l.instanceId=s,l.object=this,t.push(l)}es.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Cs(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var so=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let s=n[this.index];i.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t}reset(){this.list.length=0,this.index=0}};var dp=new Fe,pp=new Fe,mp=new Fe,fp=new Fe,gp=new Xi,vp=new Jt,_p=new $t,yp=new T,xp=new so,Mp=new ce;var bp=new T,Ep=new T,Sp=new Fe,Tp=new ki,wp=new $t;var Rp=new T,Ap=new T;var Cp=new Fe,Pp=new ki,Lp=new $t,Ip=new T;var Hn=class extends Ht{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ft=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new he:new T);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new T,i=[],s=[],a=[],o=new T,l=new Fe;for(let m=0;m<=e;m++){let f=m/e;i[m]=this.getTangentAt(f,new T)}s[0]=new T,a[0]=new T;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(i[m-1],i[m]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(ht(i[m-1].dot(i[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(o,f))}a[m].crossVectors(i[m],s[m])}if(t===!0){let m=Math.acos(ht(s[0].dot(s[e]),-1,1));m/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(m=-m);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(i[f],m*f)),a[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},yr=class extends Ft{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let n=t||new he,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,m=c-this.aY;l=p*h-m*d+this.aX,c=p*d+m*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ao=class extends yr{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function No(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let p=(a-s)/c-(o-s)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+d)+(l-o)/d;p*=h,m*=h,i(a,o,p,m)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var ts=new T,Pa=new No,La=new No,Ia=new No,zt=class extends Ft{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new T){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=i[(c-1)%s]:(ts.subVectors(i[0],i[1]).add(i[0]),o=ts);let d=i[c%s],p=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(ts.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=ts),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(d),m),_=Math.pow(d.distanceToSquared(p),m),u=Math.pow(p.distanceToSquared(l),m);_<1e-4&&(_=1),f<1e-4&&(f=_),u<1e-4&&(u=_),Pa.initNonuniformCatmullRom(o.x,d.x,p.x,l.x,f,_,u),La.initNonuniformCatmullRom(o.y,d.y,p.y,l.y,f,_,u),Ia.initNonuniformCatmullRom(o.z,d.z,p.z,l.z,f,_,u)}else this.curveType==="catmullrom"&&(Pa.initCatmullRom(o.x,d.x,p.x,l.x,this.tension),La.initCatmullRom(o.y,d.y,p.y,l.y,this.tension),Ia.initCatmullRom(o.z,d.z,p.z,l.z,this.tension));return n.set(Pa.calc(h),La.calc(h),Ia.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new T().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hc(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function pr(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function mr(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var Ls=class extends Ft{constructor(e=new he,t=new he,n=new he,i=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new he){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(mr(e,i.x,s.x,a.x,o.x),mr(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oo=class extends Ft{constructor(e=new T,t=new T,n=new T,i=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new T){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(mr(e,i.x,s.x,a.x,o.x),mr(e,i.y,s.y,a.y,o.y),mr(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Is=class extends Ft{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lo=class extends Ft{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ds=class extends Ft{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(pr(e,i.x,s.x,a.x),pr(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Us=class extends Ft{constructor(e=new T,t=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new T){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(pr(e,i.x,s.x,a.x),pr(e,i.y,s.y,a.y),pr(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ns=class extends Ft{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(hc(o,l.x,c.x,h.x,d.x),hc(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new he().fromArray(i))}return this}},Os=Object.freeze({__proto__:null,ArcCurve:ao,CatmullRomCurve3:zt,CubicBezierCurve:Ls,CubicBezierCurve3:oo,EllipseCurve:yr,LineCurve:Is,LineCurve3:lo,QuadraticBezierCurve:Ds,QuadraticBezierCurve3:Us,SplineCurve:Ns}),co=class extends Ft{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Os[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Os[i.type]().fromJSON(i))}return this}},xr=class extends co{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Is(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Ds(this.currentPoint.clone(),new he(e,t),new he(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new Ls(this.currentPoint.clone(),new he(e,t),new he(n,i),new he(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ns(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){let c=new yr(e,t,n,i,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ai=class r extends Ke{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ht(i,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,d=new T,p=new he,m=new T,f=new T,_=new T,u=0,v=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:u=e[y+1].x-e[y].x,v=e[y+1].y-e[y].y,m.x=1*v,m.y=-u,m.z=0*v,_.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:u=e[y+1].x-e[y].x,v=e[y+1].y-e[y].y,m.x=1*v,m.y=-u,m.z=0*v,f.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),l.push(m.x,m.y,m.z),_.copy(f)}for(let y=0;y<=t;y++){let g=n+y*h*i,E=Math.sin(g),M=Math.cos(g);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*E,d.y=e[b].y,d.z=e[b].x*M,a.push(d.x,d.y,d.z),p.x=y/t,p.y=b/(e.length-1),o.push(p.x,p.y);let x=l[3*b+0]*E,L=l[3*b+1],S=l[3*b+0]*M;c.push(x,L,S)}}for(let y=0;y<t;y++)for(let g=0;g<e.length-1;g++){let E=g+y*e.length,M=E,b=E+e.length,x=E+e.length+1,L=E+1;s.push(M,b,L),s.push(x,L,b)}this.setIndex(s),this.setAttribute("position",new De(a,3)),this.setAttribute("uv",new De(o,2)),this.setAttribute("normal",new De(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},ho=class r extends ai{constructor(e=1,t=1,n=4,i=8){let s=new xr;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Gt=class r extends Ke{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new T,h=new he;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=t;d++,p+=3){let m=n+d/t*i;c.x=e*Math.cos(m),c.y=e*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/e+1)/2,h.y=(a[p+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(o,3)),this.setAttribute("uv",new De(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Je=class r extends Ke{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],p=[],m=[],f=0,_=[],u=n/2,v=0;function y(g){let E=f,M=new he,b=new T,x=0,L=g===!0?e:t,S=g===!0?1:-1;for(let D=1;D<=i;D++)d.push(0,u*S,0),p.push(0,S,0),m.push(.5,.5),f++;let I=f;for(let D=0;D<=i;D++){let C=D/i*l+o,O=Math.cos(C),V=Math.sin(C);b.x=L*V,b.y=u*S,b.z=L*O,d.push(b.x,b.y,b.z),p.push(0,S,0),M.x=.5*O+.5,M.y=.5*V*S+.5,m.push(M.x,M.y),f++}for(let D=0;D<i;D++){let C=E+D,O=I+D;g===!0?h.push(O,O+1,C):h.push(O+1,O,C),x+=3}c.addGroup(v,x,g===!0?1:2),v+=x}(function(){let g=new T,E=new T,M=0,b=(t-e)/n;for(let x=0;x<=s;x++){let L=[],S=x/s,I=S*(t-e)+e;for(let D=0;D<=i;D++){let C=D/i,O=C*l+o,V=Math.sin(O),Q=Math.cos(O);E.x=I*V,E.y=-S*n+u,E.z=I*Q,d.push(E.x,E.y,E.z),g.set(V,b,Q).normalize(),p.push(g.x,g.y,g.z),m.push(C,1-S),L.push(f++)}_.push(L)}for(let x=0;x<i;x++)for(let L=0;L<s;L++){let S=_[L][x],I=_[L+1][x],D=_[L+1][x+1],C=_[L][x+1];h.push(S,I,C),h.push(I,D,C),M+=6}c.addGroup(v,M,0),v+=M})(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new De(d,3)),this.setAttribute("normal",new De(p,3)),this.setAttribute("uv",new De(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vt=class r extends Je{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},oi=class r extends Ke{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(p,m,f,_){let u=_+1,v=[];for(let y=0;y<=u;y++){v[y]=[];let g=p.clone().lerp(f,y/u),E=m.clone().lerp(f,y/u),M=u-y;for(let b=0;b<=M;b++)v[y][b]=b===0&&y===u?g:g.clone().lerp(E,b/M)}for(let y=0;y<u;y++)for(let g=0;g<2*(u-y)-1;g++){let E=Math.floor(g/2);g%2==0?(l(v[y][E+1]),l(v[y+1][E]),l(v[y][E])):(l(v[y][E+1]),l(v[y+1][E+1]),l(v[y+1][E]))}}function l(p){s.push(p.x,p.y,p.z)}function c(p,m){let f=3*p;m.x=e[f+0],m.y=e[f+1],m.z=e[f+2]}function h(p,m,f,_){_<0&&p.x===1&&(a[m]=p.x-1),f.x===0&&f.z===0&&(a[m]=_/2/Math.PI+.5)}function d(p){return Math.atan2(p.z,-p.x)}(function(p){let m=new T,f=new T,_=new T;for(let u=0;u<t.length;u+=3)c(t[u+0],m),c(t[u+1],f),c(t[u+2],_),o(m,f,_,p)})(i),(function(p){let m=new T;for(let f=0;f<s.length;f+=3)m.x=s[f+0],m.y=s[f+1],m.z=s[f+2],m.normalize().multiplyScalar(p),s[f+0]=m.x,s[f+1]=m.y,s[f+2]=m.z})(n),(function(){let p=new T;for(let f=0;f<s.length;f+=3){p.x=s[f+0],p.y=s[f+1],p.z=s[f+2];let _=d(p)/2/Math.PI+.5,u=(m=p,Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))/Math.PI+.5);a.push(_,1-u)}var m;(function(){let f=new T,_=new T,u=new T,v=new T,y=new he,g=new he,E=new he;for(let M=0,b=0;M<s.length;M+=9,b+=6){f.set(s[M+0],s[M+1],s[M+2]),_.set(s[M+3],s[M+4],s[M+5]),u.set(s[M+6],s[M+7],s[M+8]),y.set(a[b+0],a[b+1]),g.set(a[b+2],a[b+3]),E.set(a[b+4],a[b+5]),v.copy(f).add(_).add(u).divideScalar(3);let x=d(v);h(y,b+0,f,x),h(g,b+2,_,x),h(E,b+4,u,x)}})(),(function(){for(let f=0;f<a.length;f+=6){let _=a[f+0],u=a[f+2],v=a[f+4],y=Math.max(_,u,v),g=Math.min(_,u,v);y>.9&&g<.1&&(_<.2&&(a[f+0]+=1),u<.2&&(a[f+2]+=1),v<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new De(s,3)),this.setAttribute("normal",new De(s.slice(),3)),this.setAttribute("uv",new De(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Mr=class r extends oi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ns=new T,is=new T,Da=new T,rs=new ei,uo=class extends Ke{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Oi*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),p={},m=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:_,b:u,c:v}=rs;if(_.fromBufferAttribute(o,c[0]),u.fromBufferAttribute(o,c[1]),v.fromBufferAttribute(o,c[2]),rs.getNormal(Da),d[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,d[1]=`${Math.round(u.x*i)},${Math.round(u.y*i)},${Math.round(u.z*i)}`,d[2]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let y=0;y<3;y++){let g=(y+1)%3,E=d[y],M=d[g],b=rs[h[y]],x=rs[h[g]],L=`${E}_${M}`,S=`${M}_${E}`;S in p&&p[S]?(Da.dot(p[S].normal)<=s&&(m.push(b.x,b.y,b.z),m.push(x.x,x.y,x.z)),p[S]=null):L in p||(p[L]={index0:c[y],index1:c[g],normal:Da.clone()})}}for(let f in p)if(p[f]){let{index0:_,index1:u}=p[f];ns.fromBufferAttribute(o,_),is.fromBufferAttribute(o,u),m.push(ns.x,ns.y,ns.z),m.push(is.x,is.y,is.z)}this.setAttribute("position",new De(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},li=class extends xr{constructor(e){super(e),this.uuid=ui(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new xr().fromJSON(i))}return this}},cd=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=uc(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,d,p,m;if(n&&(s=(function(f,_,u,v){let y=[],g,E,M,b,x;for(g=0,E=_.length;g<E;g++)M=_[g]*v,b=g<E-1?_[g+1]*v:f.length,x=uc(f,M,b,v,!1),x===x.next&&(x.steiner=!0),y.push(vd(x));for(y.sort(md),g=0;g<y.length;g++)u=fd(y[g],u);return u})(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let f=t;f<i;f+=t)d=r[f],p=r[f+1],d<o&&(o=d),p<l&&(l=p),d>c&&(c=d),p>h&&(h=p);m=Math.max(c-o,h-l),m=m!==0?32767/m:0}return br(s,a,t,o,l,m,0),a};function uc(r,e,t,n,i){let s,a;if(i===(function(o,l,c,h){let d=0;for(let p=l,m=c-h;p<c;p+=h)d+=(o[m]-o[p])*(o[p+1]+o[m+1]),m=p;return d})(r,e,t,n)>0)for(s=e;s<t;s+=n)a=dc(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=dc(s,r[s],r[s+1],a);return a&&ks(a,a.next)&&(Sr(a),a=a.next),a}function ci(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!ks(n,n.next)&&it(n.prev,n,n.next)!==0)n=n.next;else{if(Sr(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function br(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(h,d,p,m){let f=h;do f.z===0&&(f.z=po(f.x,f.y,d,p,m)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(_){let u,v,y,g,E,M,b,x,L=1;do{for(v=_,_=null,E=null,M=0;v;){for(M++,y=v,b=0,u=0;u<L&&(b++,y=y.nextZ,y);u++);for(x=L;b>0||x>0&&y;)b!==0&&(x===0||!y||v.z<=y.z)?(g=v,v=v.nextZ,b--):(g=y,y=y.nextZ,x--),E?E.nextZ=g:_=g,g.prevZ=E,E=g;v=y}E.nextZ=null,L*=2}while(M>1)})(f)})(r,n,i,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?ud(r,n,i,s):hd(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),Sr(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?br(r=dd(ci(r),e,t),e,t,n,i,s,2):a===2&&pd(r,e,t,n,i,s):br(ci(r),e,t,n,i,s,1);break}}function hd(r){let e=r.prev,t=r,n=r.next;if(it(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=i<s?i<a?i:a:s<a?s:a,d=o<l?o<c?o:c:l<c?l:c,p=i>s?i>a?i:a:s>a?s:a,m=o>l?o>c?o:c:l>c?l:c,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=p&&f.y>=d&&f.y<=m&&Ni(i,o,s,l,a,c,f.x,f.y)&&it(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function ud(r,e,t,n){let i=r.prev,s=r,a=r.next;if(it(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,d=s.y,p=a.y,m=o<l?o<c?o:c:l<c?l:c,f=h<d?h<p?h:p:d<p?d:p,_=o>l?o>c?o:c:l>c?l:c,u=h>d?h>p?h:p:d>p?d:p,v=po(m,f,e,t,n),y=po(_,u,e,t,n),g=r.prevZ,E=r.nextZ;for(;g&&g.z>=v&&E&&E.z<=y;){if(g.x>=m&&g.x<=_&&g.y>=f&&g.y<=u&&g!==i&&g!==a&&Ni(o,h,l,d,c,p,g.x,g.y)&&it(g.prev,g,g.next)>=0||(g=g.prevZ,E.x>=m&&E.x<=_&&E.y>=f&&E.y<=u&&E!==i&&E!==a&&Ni(o,h,l,d,c,p,E.x,E.y)&&it(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;g&&g.z>=v;){if(g.x>=m&&g.x<=_&&g.y>=f&&g.y<=u&&g!==i&&g!==a&&Ni(o,h,l,d,c,p,g.x,g.y)&&it(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;E&&E.z<=y;){if(E.x>=m&&E.x<=_&&E.y>=f&&E.y<=u&&E!==i&&E!==a&&Ni(o,h,l,d,c,p,E.x,E.y)&&it(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function dd(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!ks(i,s)&&Bc(i,n,n.next,s)&&Er(i,s)&&Er(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Sr(n),Sr(n.next),n=r=s),n=n.next}while(n!==r);return ci(n)}function pd(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&_d(a,o)){let l=Hc(a,o);return a=ci(a,a.next),l=ci(l,l.next),br(a,e,t,n,i,s,0),void br(l,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function md(r,e){return r.x-e.x}function fd(r,e){let t=(function(i,s){let a,o=s,l=-1/0,c=i.x,h=i.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let u=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(u<=c&&u>l&&(l=u,a=o.x<o.next.x?o:o.next,u===c))return a}o=o.next}while(o!==s);if(!a)return null;let d=a,p=a.x,m=a.y,f,_=1/0;o=a;do c>=o.x&&o.x>=p&&c!==o.x&&Ni(h<m?c:l,h,p,m,h<m?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),Er(o,i)&&(f<_||f===_&&(o.x>a.x||o.x===a.x&&gd(a,o)))&&(a=o,_=f)),o=o.next;while(o!==d);return a})(r,e);if(!t)return e;let n=Hc(t,r);return ci(n,n.next),ci(t,t.next)}function gd(r,e){return it(r.prev,r,e.prev)<0&&it(e.next,r,r.next)<0}function po(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function vd(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Ni(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function _d(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&Bc(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(Er(r,e)&&Er(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(it(r.prev,r,e.prev)||it(r,e.prev,e))||ks(r,e)&&it(r.prev,r,r.next)>0&&it(e.prev,e,e.next)>0)}function it(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function ks(r,e){return r.x===e.x&&r.y===e.y}function Bc(r,e,t,n){let i=as(it(r,e,t)),s=as(it(r,e,n)),a=as(it(t,n,r)),o=as(it(t,n,e));return i!==s&&a!==o||!(i!==0||!ss(r,t,e))||!(s!==0||!ss(r,n,e))||!(a!==0||!ss(t,r,n))||!(o!==0||!ss(t,e,n))}function ss(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function as(r){return r>0?1:r<0?-1:0}function Er(r,e){return it(r.prev,r,r.next)<0?it(r,e,r.next)>=0&&it(r,r.prev,e)>=0:it(r,e,r.prev)<0||it(r,r.next,e)<0}function Hc(r,e){let t=new mo(r.i,r.x,r.y),n=new mo(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function dc(r,e,t,n){let i=new mo(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Sr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function mo(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Un=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];pc(e),mc(n,e);let a=e.length;t.forEach(pc);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,mc(n,t[l]);let o=cd(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function pc(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function mc(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var ji=class r extends Ke{constructor(e=new li([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,p=t.bevelEnabled===void 0||t.bevelEnabled,m=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:m-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,u=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:yd,g,E,M,b,x,L=!1;v&&(g=v.getSpacedPoints(h),L=!0,p=!1,E=v.computeFrenetFrames(h,!1),M=new T,b=new T,x=new T),p||(u=0,m=0,f=0,_=0);let S=o.extractPoints(c),I=S.shape,D=S.holes;if(!Un.isClockWise(I)){I=I.reverse();for(let z=0,k=D.length;z<k;z++){let Y=D[z];Un.isClockWise(Y)&&(D[z]=Y.reverse())}}let C=Un.triangulateShape(I,D),O=I;for(let z=0,k=D.length;z<k;z++){let Y=D[z];I=I.concat(Y)}function V(z,k,Y){return k||console.error("THREE.ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(k,Y)}let Q=I.length,de=C.length;function K(z,k,Y){let ne,se,R,le=z.x-k.x,Z=z.y-k.y,J=Y.x-z.x,ue=Y.y-z.y,ye=le*le+Z*Z,Me=le*ue-Z*J;if(Math.abs(Me)>Number.EPSILON){let Se=Math.sqrt(ye),Le=Math.sqrt(J*J+ue*ue),Te=k.x-Z/Se,we=k.y+le/Se,Oe=((Y.x-ue/Le-Te)*ue-(Y.y+J/Le-we)*J)/(le*ue-Z*J);ne=Te+le*Oe-z.x,se=we+Z*Oe-z.y;let ot=ne*ne+se*se;if(ot<=2)return new he(ne,se);R=Math.sqrt(ot/2)}else{let Se=!1;le>Number.EPSILON?J>Number.EPSILON&&(Se=!0):le<-Number.EPSILON?J<-Number.EPSILON&&(Se=!0):Math.sign(Z)===Math.sign(ue)&&(Se=!0),Se?(ne=-Z,se=le,R=Math.sqrt(ye)):(ne=le,se=Z,R=Math.sqrt(ye/2))}return new he(ne/R,se/R)}let X=[];for(let z=0,k=O.length,Y=k-1,ne=z+1;z<k;z++,Y++,ne++)Y===k&&(Y=0),ne===k&&(ne=0),X[z]=K(O[z],O[Y],O[ne]);let $=[],W,te=X.concat();for(let z=0,k=D.length;z<k;z++){let Y=D[z];W=[];for(let ne=0,se=Y.length,R=se-1,le=ne+1;ne<se;ne++,R++,le++)R===se&&(R=0),le===se&&(le=0),W[ne]=K(Y[ne],Y[R],Y[le]);$.push(W),te=te.concat(W)}for(let z=0;z<u;z++){let k=z/u,Y=m*Math.cos(k*Math.PI/2),ne=f*Math.sin(k*Math.PI/2)+_;for(let se=0,R=O.length;se<R;se++){let le=V(O[se],X[se],ne);A(le.x,le.y,-Y)}for(let se=0,R=D.length;se<R;se++){let le=D[se];W=$[se];for(let Z=0,J=le.length;Z<J;Z++){let ue=V(le[Z],W[Z],ne);A(ue.x,ue.y,-Y)}}}let fe=f+_;for(let z=0;z<Q;z++){let k=p?V(I[z],te[z],fe):I[z];L?(b.copy(E.normals[0]).multiplyScalar(k.x),M.copy(E.binormals[0]).multiplyScalar(k.y),x.copy(g[0]).add(b).add(M),A(x.x,x.y,x.z)):A(k.x,k.y,0)}for(let z=1;z<=h;z++)for(let k=0;k<Q;k++){let Y=p?V(I[k],te[k],fe):I[k];L?(b.copy(E.normals[z]).multiplyScalar(Y.x),M.copy(E.binormals[z]).multiplyScalar(Y.y),x.copy(g[z]).add(b).add(M),A(x.x,x.y,x.z)):A(Y.x,Y.y,d/h*z)}for(let z=u-1;z>=0;z--){let k=z/u,Y=m*Math.cos(k*Math.PI/2),ne=f*Math.sin(k*Math.PI/2)+_;for(let se=0,R=O.length;se<R;se++){let le=V(O[se],X[se],ne);A(le.x,le.y,d+Y)}for(let se=0,R=D.length;se<R;se++){let le=D[se];W=$[se];for(let Z=0,J=le.length;Z<J;Z++){let ue=V(le[Z],W[Z],ne);L?A(ue.x,ue.y+g[h-1].y,g[h-1].x+Y):A(ue.x,ue.y,d+Y)}}}function P(z,k){let Y=z.length;for(;--Y>=0;){let ne=Y,se=Y-1;se<0&&(se=z.length-1);for(let R=0,le=h+2*u;R<le;R++){let Z=Q*R,J=Q*(R+1);ae(k+ne+Z,k+se+Z,k+se+J,k+ne+J)}}}function A(z,k,Y){l.push(z),l.push(k),l.push(Y)}function j(z,k,Y){H(z),H(k),H(Y);let ne=i.length/3,se=y.generateTopUV(n,i,ne-3,ne-2,ne-1);ie(se[0]),ie(se[1]),ie(se[2])}function ae(z,k,Y,ne){H(z),H(k),H(ne),H(k),H(Y),H(ne);let se=i.length/3,R=y.generateSideWallUV(n,i,se-6,se-3,se-2,se-1);ie(R[0]),ie(R[1]),ie(R[3]),ie(R[1]),ie(R[2]),ie(R[3])}function H(z){i.push(l[3*z+0]),i.push(l[3*z+1]),i.push(l[3*z+2])}function ie(z){s.push(z.x),s.push(z.y)}(function(){let z=i.length/3;if(p){let k=0,Y=Q*k;for(let ne=0;ne<de;ne++){let se=C[ne];j(se[2]+Y,se[1]+Y,se[0]+Y)}k=h+2*u,Y=Q*k;for(let ne=0;ne<de;ne++){let se=C[ne];j(se[0]+Y,se[1]+Y,se[2]+Y)}}else{for(let k=0;k<de;k++){let Y=C[k];j(Y[2],Y[1],Y[0])}for(let k=0;k<de;k++){let Y=C[k];j(Y[0]+Q*h,Y[1]+Q*h,Y[2]+Q*h)}}n.addGroup(z,i.length/3-z,0)})(),(function(){let z=i.length/3,k=0;P(O,k),k+=O.length;for(let Y=0,ne=D.length;Y<ne;Y++){let se=D[Y];P(se,k),k+=se.length}n.addGroup(z,i.length/3-z,1)})()}this.setAttribute("position",new De(i,3)),this.setAttribute("uv",new De(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Os[i.type]().fromJSON(i)),new r(n,e.options)}},yd={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new he(s,a),new he(o,l),new he(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],d=e[3*n+2],p=e[3*i],m=e[3*i+1],f=e[3*i+2],_=e[3*s],u=e[3*s+1],v=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new he(a,1-l),new he(c,1-d),new he(p,1-f),new he(_,1-v)]:[new he(o,1-l),new he(h,1-d),new he(m,1-f),new he(u,1-v)]}},qi=class r extends oi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},fo=class r extends oi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},go=class r extends Ke{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],d=e,p=(t-e)/(i=Math.max(1,i)),m=new T,f=new he;for(let _=0;_<=i;_++){for(let u=0;u<=n;u++){let v=s+u/n*a;m.x=d*Math.cos(v),m.y=d*Math.sin(v),l.push(m.x,m.y,m.z),c.push(0,0,1),f.x=(m.x/t+1)/2,f.y=(m.y/t+1)/2,h.push(f.x,f.y)}d+=p}for(let _=0;_<i;_++){let u=_*(n+1);for(let v=0;v<n;v++){let y=v+u,g=y,E=y+n+1,M=y+n+2,b=y+1;o.push(g,E,b),o.push(E,M,b)}}this.setIndex(o),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},vo=class r extends Ke{constructor(e=new li([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let d=i.length/3,p=h.extractPoints(t),m=p.shape,f=p.holes;Un.isClockWise(m)===!1&&(m=m.reverse());for(let u=0,v=f.length;u<v;u++){let y=f[u];Un.isClockWise(y)===!0&&(f[u]=y.reverse())}let _=Un.triangulateShape(m,f);for(let u=0,v=f.length;u<v;u++){let y=f[u];m=m.concat(y)}for(let u=0,v=m.length;u<v;u++){let y=m[u];i.push(y.x,y.y,0),s.push(0,0,1),a.push(y.x,y.y)}for(let u=0,v=_.length;u<v;u++){let y=_[u],g=y[0]+d,E=y[1]+d,M=y[2]+d;n.push(g,E,M),l+=3}}this.setIndex(n),this.setAttribute("position",new De(i,3)),this.setAttribute("normal",new De(s,3)),this.setAttribute("uv",new De(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},yt=class r extends Ke{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new T,p=new T,m=[],f=[],_=[],u=[];for(let v=0;v<=n;v++){let y=[],g=v/n,E=0;v===0&&a===0?E=.5/t:v===n&&l===Math.PI&&(E=-.5/t);for(let M=0;M<=t;M++){let b=M/t;d.x=-e*Math.cos(i+b*s)*Math.sin(a+g*o),d.y=e*Math.cos(a+g*o),d.z=e*Math.sin(i+b*s)*Math.sin(a+g*o),f.push(d.x,d.y,d.z),p.copy(d).normalize(),_.push(p.x,p.y,p.z),u.push(b+E,1-g),y.push(c++)}h.push(y)}for(let v=0;v<n;v++)for(let y=0;y<t;y++){let g=h[v][y+1],E=h[v][y],M=h[v+1][y],b=h[v+1][y+1];(v!==0||a>0)&&m.push(g,E,b),(v!==n-1||l<Math.PI)&&m.push(E,M,b)}this.setIndex(m),this.setAttribute("position",new De(f,3)),this.setAttribute("normal",new De(_,3)),this.setAttribute("uv",new De(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},_o=class r extends oi{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},on=class r extends Ke{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new T,d=new T,p=new T;for(let m=0;m<=n;m++)for(let f=0;f<=i;f++){let _=f/i*s,u=m/n*Math.PI*2;d.x=(e+t*Math.cos(u))*Math.cos(_),d.y=(e+t*Math.cos(u))*Math.sin(_),d.z=t*Math.sin(u),o.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),p.subVectors(d,h).normalize(),l.push(p.x,p.y,p.z),c.push(f/i),c.push(m/n)}for(let m=1;m<=n;m++)for(let f=1;f<=i;f++){let _=(i+1)*m+f-1,u=(i+1)*(m-1)+f-1,v=(i+1)*(m-1)+f,y=(i+1)*m+f;a.push(_,u,y),a.push(u,v,y)}this.setIndex(a),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},yo=class r extends Ke{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],d=new T,p=new T,m=new T,f=new T,_=new T,u=new T,v=new T;for(let g=0;g<=n;++g){let E=g/n*s*Math.PI*2;y(E,s,a,e,m),y(E+.01,s,a,e,f),u.subVectors(f,m),v.addVectors(f,m),_.crossVectors(u,v),v.crossVectors(_,u),_.normalize(),v.normalize();for(let M=0;M<=i;++M){let b=M/i*Math.PI*2,x=-t*Math.cos(b),L=t*Math.sin(b);d.x=m.x+(x*v.x+L*_.x),d.y=m.y+(x*v.y+L*_.y),d.z=m.z+(x*v.z+L*_.z),l.push(d.x,d.y,d.z),p.subVectors(d,m).normalize(),c.push(p.x,p.y,p.z),h.push(g/n),h.push(M/i)}}for(let g=1;g<=n;g++)for(let E=1;E<=i;E++){let M=(i+1)*(g-1)+(E-1),b=(i+1)*g+(E-1),x=(i+1)*g+E,L=(i+1)*(g-1)+E;o.push(M,b,L),o.push(b,x,L)}function y(g,E,M,b,x){let L=Math.cos(g),S=Math.sin(g),I=M/E*g,D=Math.cos(I);x.x=b*(2+D)*.5*L,x.y=b*(2+D)*S*.5,x.z=b*Math.sin(I)*.5}this.setIndex(o),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},hi=class r extends Ke{constructor(e=new Us(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new T,l=new T,c=new he,h=new T,d=[],p=[],m=[],f=[];function _(u){h=e.getPointAt(u/t,h);let v=a.normals[u],y=a.binormals[u];for(let g=0;g<=i;g++){let E=g/i*Math.PI*2,M=Math.sin(E),b=-Math.cos(E);l.x=b*v.x+M*y.x,l.y=b*v.y+M*y.y,l.z=b*v.z+M*y.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let u=0;u<t;u++)_(u);_(s===!1?t:0),(function(){for(let u=0;u<=t;u++)for(let v=0;v<=i;v++)c.x=u/t,c.y=v/i,m.push(c.x,c.y)})(),(function(){for(let u=1;u<=t;u++)for(let v=1;v<=i;v++){let y=(i+1)*(u-1)+(v-1),g=(i+1)*u+(v-1),E=(i+1)*u+v,M=(i+1)*(u-1)+v;f.push(y,g,M),f.push(g,E,M)}})()})(),this.setIndex(f),this.setAttribute("position",new De(d,3)),this.setAttribute("normal",new De(p,3)),this.setAttribute("uv",new De(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Os[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},xo=class extends Ke{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new T,s=new T;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],p=d.start;for(let m=p,f=p+d.count;m<f;m+=3)for(let _=0;_<3;_++){let u=o.getX(m+_),v=o.getX(m+(_+1)%3);i.fromBufferAttribute(a,u),s.fromBufferAttribute(a,v),fc(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,d),fc(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new De(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function fc(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var Dp=Object.freeze({__proto__:null,BoxGeometry:Ne,CapsuleGeometry:ho,CircleGeometry:Gt,ConeGeometry:Vt,CylinderGeometry:Je,DodecahedronGeometry:Mr,EdgesGeometry:uo,ExtrudeGeometry:ji,IcosahedronGeometry:qi,LatheGeometry:ai,OctahedronGeometry:fo,PlaneGeometry:an,PolyhedronGeometry:oi,RingGeometry:go,ShapeGeometry:vo,SphereGeometry:yt,TetrahedronGeometry:_o,TorusGeometry:on,TorusKnotGeometry:yo,TubeGeometry:hi,WireframeGeometry:xo});var at=class extends xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bn=class extends at{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Bs=class extends xn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ie(16777215),this.specular=new Ie(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Fs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var je=class extends xn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Fs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function os(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function xd(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Yi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mo=class extends Yi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yl,endingEnd:yl}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case xl:s=e,o=2*t-n;break;case Ml:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xl:a=e,l=2*n-t;break;case Ml:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,m=this._weightNext,f=(n-t)/(i-t),_=f*f,u=_*f,v=-p*u+2*p*_-p*f,y=(1+p)*u+(-1.5-2*p)*_+(-.5+p)*f+1,g=(-1-m)*u+(1.5+m)*_+.5*f,E=m*u-m*_;for(let M=0;M!==o;++M)s[M]=v*a[h+M]+y*a[c+M]+g*a[l+M]+E*a[d+M];return s}},bo=class extends Yi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),d=1-h;for(let p=0;p!==o;++p)s[p]=a[c+p]*d+a[l+p]*h;return s}},Eo=class extends Yi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Kt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=os(t,this.TimeBufferType),this.values=os(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:os(e.times,Array),values:os(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case cs:t=this.InterpolantFactoryMethodDiscrete;break;case hs:t=this.InterpolantFactoryMethodLinear;break;case oa:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cs;case this.InterpolantFactoryMethodLinear:return hs;case this.InterpolantFactoryMethodSmooth:return oa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&xd(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===oa,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,d=h-n,p=h+n;for(let m=0;m!==n;++m){let f=t[h+m];if(f!==t[d+m]||f!==t[p+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[h+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Kt.prototype.TimeBufferType=Float32Array,Kt.prototype.ValueBufferType=Float32Array,Kt.prototype.DefaultInterpolation=hs;var $n=class extends Kt{};$n.prototype.ValueTypeName="bool",$n.prototype.ValueBufferType=Array,$n.prototype.DefaultInterpolation=cs,$n.prototype.InterpolantFactoryMethodLinear=void 0,$n.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends Kt{};So.prototype.ValueTypeName="color";var To=class extends Kt{};To.prototype.ValueTypeName="number";var wo=class extends Yi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)sn.slerpFlat(s,0,a,c-o,a,c,l);return s}},fr=class extends Kt{InterpolantFactoryMethodLinear(e){return new wo(this.times,this.values,this.getValueSize(),e)}};fr.prototype.ValueTypeName="quaternion",fr.prototype.DefaultInterpolation=hs,fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Qn=class extends Kt{};Qn.prototype.ValueTypeName="string",Qn.prototype.ValueBufferType=Array,Qn.prototype.DefaultInterpolation=cs,Qn.prototype.InterpolantFactoryMethodLinear=void 0,Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends Kt{};Ro.prototype.ValueTypeName="vector";var Ao=class{constructor(e,t,n){let i=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=c.length;d<p;d+=2){let m=c[d],f=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return f}return null}}},Md=new Ao,Co=class{constructor(e){this.manager=e!==void 0?e:Md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,s){n.load(e,i,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Co.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tr=class extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Hs=class extends Tr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ua=new Fe,gc=new T,vc=new T,Po=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;gc.setFromMatrixPosition(e.matrixWorld),t.position.copy(gc),vc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vc),t.updateMatrixWorld(),Ua.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ua),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ua)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Up=new Fe,Np=new T,Op=new T;var Lo=class extends Po{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ln=class extends Tr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new Lo}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},wr=class extends Tr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Bp=new Fe,Hp=new Fe,Fp=new Fe;var zp=new T,Gp=new sn,Vp=new T,kp=new T;var Wp=new T,Xp=new sn,jp=new T,qp=new T;var Oo="\\[\\]\\.:\\/",bd=new RegExp("["+Oo+"]","g"),Na="[^"+Oo+"]",Ed="[^"+Oo.replace("\\.","")+"]",Sd=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Na)+/(WCOD+)?/.source.replace("WCOD",Ed)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Na)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Na)+"$"),Td=["material","materials","bones","map"],et=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bd,"")}static parseTrackName(e){let t=Sd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Td.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};et.Composite=class{constructor(r,e,t){let n=t||et.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},et.prototype.GetterByBindingType=[et.prototype._getValue_direct,et.prototype._getValue_array,et.prototype._getValue_arrayElement,et.prototype._getValue_toArray],et.prototype.SetterByBindingTypeAndVersioning=[[et.prototype._setValue_direct,et.prototype._setValue_direct_setNeedsUpdate,et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[et.prototype._setValue_array,et.prototype._setValue_array_setNeedsUpdate,et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[et.prototype._setValue_arrayElement,et.prototype._setValue_arrayElement_setNeedsUpdate,et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[et.prototype._setValue_fromArray,et.prototype._setValue_fromArray_setNeedsUpdate,et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yp=new Float32Array(1);var Zp=new he;var Kp=new T,Jp=new T;var $p=new T;var Qp=new T,em=new Fe,tm=new Fe;var nm=new T,im=new Ie,rm=new Ie;var sm=new T,am=new T,om=new T;var lm=new T,cm=new _r;var hm=new Jt;var um=new T;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Fn={coral:{id:"coral",name:"\u{1F334} \u73CA\u745A\u6D77\u7063\u74B0\u9053",subtitle:"\u6D77\u5CB8 S \u5F4E \xB7 \u8DE8\u6D77\u7ACB\u4EA4\u6A4B \xB7 \u96D9\u91CD\u9AEE\u593E",laps:2,halfWidth:10,skyColor:6010352,fogColor:10147061,fogNear:110,fogFar:360,roadColor:3093819,shoulderColorA:14870768,shoulderColorB:14251782,groundColor:15127459,waterColor:813972,waypoints:[[0,0,0],[0,0,-76],[38,0,-134],[108,0,-142],[168,0,-104],[172,0,-48],[126,0,-28],[126,0,-4],[168,0,22],[196,3.6,72],[146,7.6,108],[78,7.6,72],[24,2.2,42],[-26,0,74],[22,0,126],[92,0,118],[126,0,166],[64,0,198],[-14,0,168],[-62,0,104],[-42,0,42]],boostPadsS:[.09,.36,.62,.87],itemRowsS:[.05,.24,.46,.66,.84],ramps:[{sStart:.41,sEnd:.44,launchVy:11}],shortcutSpecs:[{sStart:.06,sEnd:.167,side:1,width:5.4,boost:!0}]},volcano:{id:"volcano",name:"\u{1F30B} \u706B\u5C71\u9AEE\u593E\u5F4E",subtitle:"\u4E09\u9023\u9AEE\u593E\u5F4E \xB7 \u7194\u5CA9\u98DB\u8E8D \xB7 \u6377\u5F91\u5929\u6A4B",laps:2,halfWidth:9.2,skyColor:2298898,fogColor:4005400,fogNear:90,fogFar:320,roadColor:2500134,shoulderColorA:14251782,shoulderColorB:1841431,groundColor:2826526,waterColor:12730636,waypoints:[[0,0,0],[0,0,-72],[48,0,-128],[112,0,-132],[130,0,-96],[78,0,-68],[74,0,-40],[124,0,-24],[172,0,-6],[174,0,36],[124,0,50],[122,0,76],[168,0,102],[126,5.6,144],[68,1.4,164],[18,0,120],[-26,0,158],[-86,0,136],[-98,0,74],[-52,0,44],[-32,0,26]],boostPadsS:[.11,.44,.69,.9],itemRowsS:[.08,.27,.49,.7,.88],ramps:[{sStart:.56,sEnd:.6,launchVy:14.5}],shortcutSpecs:[{sStart:.307,sEnd:.5,side:1,width:5,boost:!0}]},sakura:{id:"sakura",name:"\u{1F338} \u6AFB\u82B1\u96D9\u9023\u9AEE\u593E",subtitle:"8\u5B57\u7ACB\u4EA4\u6A4B \xB7 \u56DB\u9023 S \u5F4E \xB7 \u96D9\u9023\u9AEE\u593E",laps:2,halfWidth:9.4,skyColor:9356796,fogColor:13624055,fogNear:105,fogFar:360,roadColor:3621201,shoulderColorA:16020150,shoulderColorB:16317180,groundColor:5078079,waterColor:1929125,waypoints:[[0,0,0],[0,0,-76],[52,0,-134],[124,0,-124],[118,0,-76],[74,0,-60],[82,0,-32],[142,0,-34],[204,0,-82],[246,0,-30],[214,3.5,28],[152,7.6,56],[88,7.2,34],[38,1.8,66],[82,0,114],[148,0,98],[182,0,146],[118,0,182],[54,0,144],[-6,0,168],[-68,0,126],[-76,0,58],[-36,0,26]],boostPadsS:[.08,.34,.59,.84],itemRowsS:[.06,.22,.43,.65,.85],ramps:[{sStart:.47,sEnd:.51,launchVy:13.5}],shortcutSpecs:[{sStart:.153,sEnd:.333,side:-1,width:5.2,boost:!0}]},neon:{id:"neon",name:"\u{1F303} \u9713\u8679\u90FD\u6703\u9AD8\u901F",subtitle:"\u9AD8\u67B6\u8FF4\u65CB \xB7 \u9023\u7E8C\u76F4\u89D2\u7529\u5C3E \xB7 \u96D9\u8DF3\u53F0",laps:2,halfWidth:9.4,skyColor:988970,fogColor:1973067,fogNear:90,fogFar:320,roadColor:1976635,shoulderColorA:2282478,shoulderColorB:15235577,groundColor:988970,waterColor:3223169,waypoints:[[0,0,0],[0,0,-94],[66,0,-138],[154,0,-138],[172,4.2,-78],[226,7.6,-36],[228,4,28],[172,0,52],[164,0,108],[216,0,128],[208,0,166],[168,0,186],[98,4.5,164],[42,0,144],[-14,0,158],[-68,0,118],[-38,0,66],[-64,0,26]],boostPadsS:[.07,.27,.49,.7,.9],itemRowsS:[.06,.21,.42,.63,.85],ramps:[{sStart:.28,sEnd:.32,launchVy:13.5},{sStart:.69,sEnd:.73,launchVy:13.5}],shortcutSpecs:[{sStart:.733,sEnd:.907,side:1,width:5.2,boost:!0}]}};function Bo(r){let e=Fn[r]||Fn.coral,t=e.waypoints.map(([M,b,x])=>new T(M,b,x)),n=new zt(t,!0,"centripetal"),i=900,s=[],a=1/0,o=-1/0,l=1/0,c=-1/0;for(let M=0;M<i;M++){let b=M/i,x=n.getPointAt(b);x.y<0&&(x.y=0);let L=n.getTangentAt(b).normalize(),S=new T(-L.z,0,L.x).normalize();x.x<a&&(a=x.x),x.x>o&&(o=x.x),x.z<l&&(l=x.z),x.z>c&&(c=x.z),s.push({idx:M,s:b,point:x,tangent:L,normal:S,halfWidth:e.halfWidth,curvature:0})}for(let M=0;M<i;M++){let b=s[(M-4+i)%i],x=s[(M+4)%i],L=b.tangent.x*x.tangent.z-b.tangent.z*x.tangent.x,S=pt.clamp(b.tangent.dot(x.tangent),-1,1),I=Math.acos(S);s[M].curvature=(L>=0?1:-1)*I}let h=n.getLength(),d=e.boostPadsS.map(M=>{let b=Math.floor(M*i)%i,x=s[b];return{s:M,idx:b,pos:x.point.clone(),tangent:x.tangent.clone(),normal:x.normal.clone(),radius:4}}),p=[];e.itemRowsS&&e.itemRowsS.forEach(M=>{let b=Math.floor(M*i)%i,x=s[b];[-3.6,0,3.6].forEach((L,S)=>{let I=x.point.clone().addScaledVector(x.normal,L);I.y+=1.05,p.push({id:`ib_${b}_${S}`,s:M,pos:I,respawnTimer:0,active:!0})})});let m=22,f={minX:a-m,maxX:o+m,minZ:l-m,maxZ:c+m,spanX:o-a+m*2,spanZ:c-l+m*2};function _(M,b,x=-1){let L=0,S=1/0;if(x>=0&&x<i){for(let Q=-55;Q<=55;Q++){let de=(x+Q+i)%i,K=s[de].point,X=M-K.x,$=b-K.z,W=X*X+$*$;W<S&&(S=W,L=de)}if(S>400){S=1/0;for(let Q=0;Q<i;Q++){let de=s[Q].point,K=M-de.x,X=b-de.z,$=K*K+X*X;$<S&&(S=$,L=Q)}}}else for(let V=0;V<i;V++){let Q=s[V].point,de=M-Q.x,K=b-Q.z,X=de*de+K*K;X<S&&(S=X,L=V)}let I=s[L],D=M-I.point.x,C=b-I.point.z,O=D*I.normal.x+C*I.normal.z;return{idx:L,s:I.s,point:I.point,tangent:I.tangent,normal:I.normal,lateral:O,distSq:S,halfWidth:I.halfWidth,height:I.point.y,curvature:I.curvature}}let u=(e.shortcutSpecs||[]).map(M=>{let b=Math.floor(M.sStart*i)%i,x=Math.floor(M.sEnd*i)%i,L=s[b],S=s[x],I=L.point.clone().addScaledVector(L.normal,M.side*(L.halfWidth-1.2)),D=S.point.clone().addScaledVector(S.normal,M.side*(S.halfWidth-1.2));return I.y+=.05,D.y+=.05,{start:I,end:D,width:M.width||4.8,boost:!!M.boost}});function v(M,b,x){let L=M.end.x-M.start.x,S=M.end.z-M.start.z,I=L*L+S*S;if(I<.01)return null;let D=Math.sqrt(I),C=L/D,O=S/D,V=-O,Q=C,de=b-M.start.x,K=x-M.start.z,X=(de*L+K*S)/I,$=de*V+K*Q;return{sc:M,t:X,lateral:$,tx:C,tz:O,nx:V,nz:Q,len:D}}function y(M,b,x=-1){if(u.length===0)return null;if(x>=0&&x<u.length){let L=v(u[x],M,b);return L&&(L.idx=x),L}for(let L=0;L<u.length;L++){let S=v(u[L],M,b);if(S&&S.t>=-.02&&S.t<=1.02&&Math.abs(S.lateral)<=S.sc.width*.58)return S.idx=L,S}return null}function g(M,b){let x=y(M,b,-1);return x?x.sc:null}function E(M,b=4){let x=Math.floor(M/2),L=M%2,I=((-.012-x*.013)%1+1)%1,D=Math.floor(I*i)%i,C=s[D],O=(L===0?-2.4:2.4)*(b>4?.9:1),V=C.point.clone().addScaledVector(C.normal,O),Q=Math.atan2(C.tangent.x,C.tangent.z);return{pos:V,yaw:Q,idx:D,s:I}}return{cfg:e,curve:n,samples:s,sampleCount:i,totalLength:h,boostPads:d,itemBoxes:p,shortcuts:u,bounds:f,projectPoint:_,getShortcutInfo:y,isOnShortcut:g,getStartTransform:E}}var Qe={baseMaxSpeed:31.5,accel:27,brakeDecel:38,drag:.985,steerRate:1.34,driftSteerRate:2.35,driftGripRate:2.65,driftCounterGripRate:1.75,normalGripRate:11.5,maxSlipRad:.78,miniTurboSpeedBonus:9,miniTurboDuration:1,nitroSpeedBonus:12.5,nitroDuration:2.4,boostPadSpeedBonus:11.5,boostPadDuration:1.15,gravity:32};function Ho(r){for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return r}function Fc(r,e,t){return r+Ho(e-r)*Math.min(1,Math.max(0,t))}function Rr({id:r,name:e,kartId:t="formula",isPlayer:n=!1,isAI:i=!1,color:s=3718648,accentColor:a=16707722,startTransform:o,skill:l=1,mode:c="speed"}){return{id:r,name:e,kartId:t,isPlayer:n,isAI:i,color:s,accentColor:a,skill:l,mode:c,pos:o.pos.clone(),vel:new T,yaw:o.yaw,moveYaw:o.yaw,vy:0,grounded:!0,speed:0,steerInput:0,smoothSteer:0,brakeHeld:!1,driftHeld:!1,isDrifting:!1,driftDir:0,driftCharge:0,driftTime:0,slipAngle:0,wheelSpin:0,wheelSteer:0,nitroGauge:0,nitroSlots:c==="speed"?1:0,itemSlots:[],miniTurboWindow:0,miniTurboTimer:0,nitroTimer:0,boostPadTimer:0,shieldTimer:0,spinTimer:0,bubbleTimer:0,invulnTimer:0,trackIdx:o.idx,s:o.s,lastS:o.s,checkpointMask:0,lap:1,finished:!1,finishTimeMs:0,totalProgress:o.s,rank:1,onRampBoosted:!1,_activeShortcut:-1}}function Fo(r){return r.miniTurboWindow<=0?!1:(r.miniTurboWindow=0,r.miniTurboTimer=Qe.miniTurboDuration,r.speed=Math.max(r.speed,Qe.baseMaxSpeed*r.skill+Qe.miniTurboSpeedBonus*.75),!0)}function Ki(r){return r.nitroTimer=Qe.nitroDuration,r.speed=Math.max(r.speed,Qe.baseMaxSpeed*r.skill+Qe.nitroSpeedBonus*.7),!0}function zc(r,e){let t=e.projectPoint(r.pos.x,r.pos.z,r.trackIdx);r.pos.copy(t.point),r.pos.y+=.35,r.yaw=Math.atan2(t.tangent.x,t.tangent.z),r.moveYaw=r.yaw,r.vel.set(0,0,0),r.vy=0,r.grounded=!0,r.speed=12,r.isDrifting=!1,r.driftDir=0,r.driftCharge=0,r.driftTime=0,r.slipAngle=0,r._activeShortcut=-1,r.spinTimer=0,r.bubbleTimer=0,r.invulnTimer=1}function Gc(r,e,t,n={}){let{autoMiniTurbo:i=!1,raceStarted:s=!1,totalLaps:a=2,elapsedMs:o=0,onEvent:l}=n;if(r.miniTurboWindow>0&&(r.miniTurboWindow=Math.max(0,r.miniTurboWindow-t)),r.miniTurboTimer>0&&(r.miniTurboTimer=Math.max(0,r.miniTurboTimer-t)),r.nitroTimer>0&&(r.nitroTimer=Math.max(0,r.nitroTimer-t)),r.boostPadTimer>0&&(r.boostPadTimer=Math.max(0,r.boostPadTimer-t)),r.shieldTimer>0&&(r.shieldTimer=Math.max(0,r.shieldTimer-t)),r.invulnTimer>0&&(r.invulnTimer=Math.max(0,r.invulnTimer-t)),!s){r.speed=0;return}let c=r.spinTimer>0,h=r.bubbleTimer>0;c&&(r.spinTimer=Math.max(0,r.spinTimer-t),r.slipAngle+=t*14,r.speed*=Math.pow(.2,t),r.isDrifting=!1),h&&(r.bubbleTimer=Math.max(0,r.bubbleTimer-t),r.speed*=Math.pow(.35,t),r.isDrifting=!1);let d=Qe.baseMaxSpeed*(r.isAI?r.skill:1);if(r.nitroTimer>0?d+=Qe.nitroSpeedBonus:r.boostPadTimer>0?d+=Qe.boostPadSpeedBonus:r.miniTurboTimer>0&&(d+=Qe.miniTurboSpeedBonus),r.isDrifting&&(d*=.94),h&&(d*=.45),!c&&!h)if(r.brakeHeld)r.speed=Math.max(-8,r.speed-Qe.brakeDecel*t);else{let M=r.nitroTimer>0?Qe.accel*1.45:Qe.accel;r.speed<d?r.speed=Math.min(d,r.speed+M*t):r.speed=pt.lerp(r.speed,d,Math.min(1,t*3.2))}let p=pt.clamp(r.steerInput,-1,1),m=r.isAI?16:12;if(r.smoothSteer=pt.lerp(r.smoothSteer,p,Math.min(1,t*m)),r.wheelSteer=pt.lerp(r.wheelSteer,r.smoothSteer*.48,Math.min(1,t*14)),!c&&!h&&(r.driftHeld&&r.speed>13&&r.grounded?!r.isDrifting&&Math.abs(p)>.12&&(r.isDrifting=!0,r.driftDir=p>0?1:-1,r.driftCharge=0,r.driftTime=0,r.yaw-=r.driftDir*.11):r.isDrifting&&(r.driftCharge>=.22&&(r.miniTurboWindow=1.35,i||r.isAI?Fo(r)&&l&&l("miniTurbo",r):l&&l("miniTurboReady",r)),r.isDrifting=!1,r.driftDir=0,r.driftCharge=0,r.driftTime=0)),!c){let M=pt.clamp(.48+Math.abs(r.speed)/Qe.baseMaxSpeed*.46,.48,.94);if(r.isDrifting){r.driftTime+=t;let b=r.smoothSteer*r.driftDir,x;b>=0?x=(.76+.54*b)*r.driftDir:x=(.3+.42*b)*r.driftDir,r.yaw-=x*Qe.driftSteerRate*M*t;let L=b<-.15?Qe.driftCounterGripRate:Qe.driftGripRate;r.moveYaw=Fc(r.moveYaw,r.yaw,t*L);let S=Ho(r.yaw-r.moveYaw);Math.abs(S)>Qe.maxSlipRad&&(r.moveYaw=r.yaw-Math.sign(S)*Qe.maxSlipRad);let I=Ho(r.yaw-r.moveYaw);r.slipAngle=pt.lerp(r.slipAngle,I*.32-r.driftDir*.12,Math.min(1,t*11));let D=Math.min(.45,Math.abs(I)*.75),C=.68+Math.abs(p)*.25+D;r.driftCharge=Math.min(1,r.driftCharge+C*t),r.mode==="speed"&&r.nitroSlots<2&&(r.nitroGauge+=(26+Math.abs(p)*12+D*26)*t,r.nitroGauge>=100&&(r.nitroGauge-=100,r.nitroSlots=Math.min(2,r.nitroSlots+1),l&&l("nitroEarned",r)))}else r.yaw-=r.smoothSteer*Qe.steerRate*M*t,r.moveYaw=Fc(r.moveYaw,r.yaw,t*Qe.normalGripRate),r.slipAngle=pt.lerp(r.slipAngle,0,Math.min(1,t*12))}let f=Math.sin(r.moveYaw)*r.speed,_=Math.cos(r.moveYaw)*r.speed;r.pos.x+=f*t,r.pos.z+=_*t,r.wheelSpin+=r.speed*t*1.4;let u=e.projectPoint(r.pos.x,r.pos.z,r.trackIdx);r.trackIdx=u.idx;let v=e.getShortcutInfo(r.pos.x,r.pos.z,r._activeShortcut);r._activeShortcut>=0?(!v||v.t<-.02||v.t>1.02)&&(r._activeShortcut=-1,v=null):v&&(r._activeShortcut=v.idx);let y=v?v.sc.start.y+(v.sc.end.y-v.sc.start.y)*pt.clamp(v.t,0,1):u.height;if(e.cfg.ramps&&e.cfg.ramps.length>0)for(let M of e.cfg.ramps)u.s>=M.sStart&&u.s<=M.sEnd&&r.grounded&&r.speed>20&&!r.onRampBoosted?(r.vy=M.launchVy,r.grounded=!1,r.onRampBoosted=!0,r.boostPadTimer=Math.max(r.boostPadTimer,.9),l&&l("rampJump",r)):(u.s<M.sStart||u.s>M.sEnd+.04)&&(r.onRampBoosted=!1);if(!r.grounded||r.pos.y>y+.05?(r.vy-=Qe.gravity*t,r.pos.y+=r.vy*t,r.pos.y<=y&&(r.pos.y=y,r.vy=0,r.grounded=!0)):(r.pos.y=pt.lerp(r.pos.y,y,Math.min(1,t*18)),r.vy=0,r.grounded=!0),v){let M=v.sc.width*.5-.75;if(Math.abs(v.lateral)>M){let b=v.lateral>0?1:-1,x=Math.abs(v.lateral)-M;r.pos.x-=v.nx*b*x,r.pos.z-=v.nz*b*x,r.speed*=Math.pow(.75,t*4);let S=Math.atan2(v.tx,v.tz)-r.yaw;for(;S>Math.PI;)S-=Math.PI*2;for(;S<-Math.PI;)S+=Math.PI*2;r.yaw+=S*Math.min(1,t*3.5)}}else{let M=u.halfWidth-.95;if(Math.abs(u.lateral)>M){let b=u.lateral>0?1:-1,x=Math.abs(u.lateral)-M;r.pos.x-=u.normal.x*b*x,r.pos.z-=u.normal.z*b*x,r.speed*=Math.pow(.75,t*4);let S=Math.atan2(u.tangent.x,u.tangent.z)-r.yaw;for(;S>Math.PI;)S-=Math.PI*2;for(;S<-Math.PI;)S+=Math.PI*2;r.yaw+=S*Math.min(1,t*3.5)}}for(let M of e.boostPads){let b=r.pos.x-M.pos.x,x=r.pos.z-M.pos.z;b*b+x*x<M.radius*M.radius&&r.grounded&&r.boostPadTimer<.85&&(r.boostPadTimer=Qe.boostPadDuration,r.speed=Math.max(r.speed,Qe.baseMaxSpeed+Qe.boostPadSpeedBonus*.8),r.mode==="speed"&&r.nitroSlots<2&&(r.nitroGauge=Math.min(100,r.nitroGauge+25)),l&&l("boostPad",r))}let g=r.lastS,E=u.s;E>=.2&&E<=.35&&(r.checkpointMask|=1),E>=.45&&E<=.6&&(r.checkpointMask|=2),E>=.7&&E<=.85&&(r.checkpointMask|=4),g>.85&&E<.15&&(r.checkpointMask&7)===7&&(r.checkpointMask=0,r.finished||(r.lap>=a?(r.finished=!0,r.finishTimeMs=o,r.lap=a,l&&l("finish",r)):(r.lap+=1,l&&l("lap",r)))),r.lastS=E,r.s=E,r.totalProgress=r.finished?a+10-r.finishTimeMs*1e-5:r.lap-1+E}function Vc(r){for(let n=0;n<r.length;n++)for(let i=n+1;i<r.length;i++){let s=r[n],a=r[i],o=a.pos.x-s.pos.x,l=a.pos.z-s.pos.z,c=o*o+l*l;if(c>1e-4&&c<4.2025&&Math.abs(s.pos.y-a.pos.y)<1.8){let h=Math.sqrt(c),d=(2.05-h)*.5,p=o/h,m=l/h;s.pos.x-=p*d,s.pos.z-=m*d,a.pos.x+=p*d,a.pos.z+=m*d}}}var zo={banana:{id:"banana",icon:"\u{1F34C}",name:"\u9999\u8549\u76AE"},missile:{id:"missile",icon:"\u{1F680}",name:"\u8FFD\u8E64\u98DB\u5F48"},bubble:{id:"bubble",icon:"\u{1FAE7}",name:"\u6C34\u6CE1"},shield:{id:"shield",icon:"\u{1F6E1}\uFE0F",name:"\u8B77\u76FE"},nitro:{id:"nitro",icon:"\u26A1",name:"\u6C2E\u6C23\u52A0\u901F"}},wd=["banana","shield","nitro","bubble"],Rd=["missile","nitro","bubble","shield","banana"];function Ad(r,e){let t=r<=Math.ceil(e/2)?wd:Rd;return t[Math.floor(Math.random()*t.length)]}function kc(){return{hazards:[],projectiles:[],nextId:1}}function Wc(r,e,t,n){for(let i of r.itemBoxes){if(!i.active){i.respawnTimer-=t,i.respawnTimer<=0&&(i.active=!0);continue}for(let s of e){if(s.mode!=="item"||s.finished)continue;let a=s.pos.x-i.pos.x,o=s.pos.z-i.pos.z,l=s.pos.y+.8-i.pos.y;if(a*a+o*o<4.2&&Math.abs(l)<2.4){if(i.active=!1,i.respawnTimer=4,s.itemSlots.length<2){let c=Ad(s.rank,e.length);s.itemSlots.push(c),n&&n("itemPickup",s,c)}break}}}}function Ws(r,e,t,n=0,i){if(e.mode!=="item"||e.itemSlots.length===0)return!1;let s=Math.min(n,e.itemSlots.length-1),a=e.itemSlots.splice(s,1)[0];if(!a)return!1;if(a==="nitro")return Ki(e),i&&i("nitro",e),!0;if(a==="shield")return e.shieldTimer=4,i&&i("shield",e),!0;if(a==="banana"){let o=-Math.sin(e.yaw)*2.6,l=-Math.cos(e.yaw)*2.6;return r.hazards.push({id:r.nextId++,type:"banana",ownerId:e.id,pos:new T(e.pos.x+o,e.pos.y+.35,e.pos.z+l),ttl:22,graceTimer:.4}),i&&i("itemUse",e,a),!0}if(a==="missile"){let o=[...t].filter(d=>d.id!==e.id&&!d.finished),l=o.find(d=>d.rank===e.rank-1)||o[0]||null,c=Math.sin(e.yaw)*2.2,h=Math.cos(e.yaw)*2.2;return r.projectiles.push({id:r.nextId++,type:"missile",ownerId:e.id,targetId:l?l.id:null,pos:new T(e.pos.x+c,e.pos.y+.85,e.pos.z+h),yaw:e.yaw,speed:72,ttl:4.5}),i&&i("itemUse",e,a),!0}if(a==="bubble"){let l=[...t].filter(c=>c.id!==e.id&&!c.finished).sort((c,h)=>c.rank-h.rank)[0];return l&&(l.shieldTimer>0?(l.shieldTimer=0,i&&i("shieldBlock",l)):l.invulnTimer<=0&&(l.bubbleTimer=1.75,l.invulnTimer=1,i&&i("bubbleHit",l,e))),i&&i("itemUse",e,a),!0}return!1}function Xc(r,e,t,n){for(let i=r.hazards.length-1;i>=0;i--){let s=r.hazards[i];if(s.ttl-=t,s.graceTimer>0&&(s.graceTimer-=t),s.ttl<=0){r.hazards.splice(i,1);continue}let a=!1;for(let o of e){if(o.id===s.ownerId&&s.graceTimer>0||o.finished)continue;let l=o.pos.x-s.pos.x,c=o.pos.z-s.pos.z;if(l*l+c*c<2.6&&Math.abs(o.pos.y-s.pos.y)<1.8){o.shieldTimer>0?(o.shieldTimer=0,n&&n("shieldBlock",o)):o.invulnTimer<=0&&(o.spinTimer=1.15,o.invulnTimer=1.2,n&&n("hit",o)),r.hazards.splice(i,1),a=!0;break}}}for(let i=r.projectiles.length-1;i>=0;i--){let s=r.projectiles[i];if(s.ttl-=t,s.ttl<=0){r.projectiles.splice(i,1);continue}let a=e.find(o=>o.id===s.targetId&&!o.finished);if(a){let o=a.pos.x-s.pos.x,l=a.pos.z-s.pos.z,h=Math.atan2(o,l)-s.yaw;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;s.yaw+=pt.clamp(h,-4.5*t,4.5*t),s.pos.y=pt.lerp(s.pos.y,a.pos.y+.85,Math.min(1,t*8))}s.pos.x+=Math.sin(s.yaw)*s.speed*t,s.pos.z+=Math.cos(s.yaw)*s.speed*t;for(let o of e){if(o.id===s.ownerId||o.finished)continue;let l=o.pos.x-s.pos.x,c=o.pos.z-s.pos.z;if(l*l+c*c<3.4&&Math.abs(o.pos.y-s.pos.y)<2.2){o.shieldTimer>0?(o.shieldTimer=0,n&&n("shieldBlock",o)):o.invulnTimer<=0&&(o.spinTimer=1.3,o.invulnTimer=1.4,n&&n("hit",o)),r.projectiles.splice(i,1);break}}}}var pi=[{id:"ai_1",name:"\u9583\u96FB\u963F\u8C6A",kartId:"formula",color:16007006,accent:16707722,skill:.99,lane:-2.2},{id:"ai_2",name:"\u6F02\u79FB\u5C0F\u8FA3\u6912",kartId:"banana",color:16436245,accent:3718648,skill:.96,lane:2.2},{id:"ai_3",name:"\u706B\u5C71\u767C\u53D4",kartId:"buggy",color:16347926,accent:16638023,skill:.93,lane:-.8},{id:"ai_4",name:"\u6D77\u7063\u54AA\u54AA",kartId:"bathtub",color:16317180,accent:3718648,skill:.9,lane:1.5},{id:"ai_5",name:"\u6975\u901F\u963F\u54F2",kartId:"formula",color:6514417,accent:16498468,skill:1.01,lane:.5},{id:"ai_6",name:"\u73CA\u745A\u5C0F\u6A58",kartId:"buggy",color:1357990,accent:16638023,skill:.94,lane:-1.6},{id:"ai_7",name:"\u9713\u8679\u51F1\u8482",kartId:"banana",color:15485081,accent:6809849,skill:.97,lane:1.8},{id:"ai_8",name:"\u6D6A\u82B1\u963F\u5B8F",kartId:"bathtub",color:440020,accent:16707722,skill:.91,lane:-.3},{id:"ai_9",name:"\u6AFB\u82B1\u5C0F\u96E8",kartId:"formula",color:11032055,accent:16639626,skill:.95,lane:1}];function jc(r,e,t,n,i,s){if(!r.isAI||r.finished)return;let a=Math.round(14+r.speed*.22),o=(r.trackIdx+a)%e.sampleCount,l=e.samples[o],c=r._laneOffset||0,h=l.point.clone().addScaledVector(l.normal,c);if(t&&t.hazards.length>0)for(let y of t.hazards){let g=y.pos.x-r.pos.x,E=y.pos.z-r.pos.z;if(g*g+E*E<64){let b=Math.cos(r.yaw),x=-Math.sin(r.yaw),L=g*b+E*x;h.addScaledVector(l.normal,L>0?-3:3);break}}let d=h.x-r.pos.x,p=h.z-r.pos.z,f=Math.atan2(d,p)-r.yaw;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;let _=pt.clamp(-f*2.2,-1,1);r.steerInput=_;let u=(r.trackIdx+10)%e.sampleCount,v=Math.abs(e.samples[u].curvature);r.driftHeld=v>.14&&Math.abs(_)>.35&&r.speed>24,r.brakeHeld=!1,r.mode==="speed"&&r.nitroSlots>0&&r.nitroTimer<=0&&v<.08&&(r.nitroSlots-=1,Ki(r),s&&s("nitro",r)),r.mode==="item"&&r.itemSlots.length>0&&(r._aiItemCooldown=(r._aiItemCooldown||0)-i,r._aiItemCooldown<=0&&(r._aiItemCooldown=1.2+Math.random()*1.8,Ws(t,r,n,0,s)))}var qc=[{id:"formula",name:"\u70C8\u7130 F1 \u5EE0\u8ECA",icon:"\u{1F3CE}\uFE0F",tag:"\u78B3\u7E96\u5C3E\u7FFC \xB7 \u6975\u81F4\u6D41\u7DDA",price:0,color:14427686,accent:1976635},{id:"buggy",name:"\u6C99\u7058\u8D8A\u91CE\u5409\u666E",icon:"\u{1F699}",tag:"\u9632\u6EFE\u7C60 \xB7 \u8D8A\u91CE\u5927\u80CE",price:1500,color:14251782,accent:3359061},{id:"banana",name:"\u9EC3\u91D1\u9999\u8549\u8D85\u8DD1",icon:"\u{1F34C}",tag:"\u9AD8\u5149\u70E4\u6F06 \xB7 \u60E1\u641E\u92FC\u7BA1\u5E95\u76E4",price:3500,color:16436245,accent:7421714},{id:"bathtub",name:"\u7687\u5BB6\u6309\u6469\u6D74\u7F38\u8ECA",icon:"\u{1F6C1}",tag:"\u9676\u74F7\u91C9\u9762 \xB7 \u9285\u88FD\u84EE\u84EC\u982D",price:6800,color:16317180,accent:3718648}];function Lt(r){return qc.find(e=>e.id===r)||qc[0]}var zn=new at({color:6583435,metalness:.82,roughness:.26}),Go=new at({color:1976635,metalness:.72,roughness:.35}),Ar=new at({color:15857145,metalness:.96,roughness:.1}),Pt=new at({color:1579035,metalness:.35,roughness:.42}),Cd=new at({color:1120295,metalness:.06,roughness:.88}),Yc=new at({color:2042167,metalness:.05,roughness:.82}),Pd=new at({color:14870768,metalness:.9,roughness:.18}),Ld=new bn({color:593174,metalness:.25,roughness:.06,clearcoat:1}),Xs=new at({color:988970,roughness:.78,metalness:.1}),Id=new at({color:16317180,roughness:.55}),Zc=new Ze({color:16707722}),Dd=new Ze({color:15680580}),Ud=new Ze({color:198418});function Kc(r,e,t,n=!1,i=1){let s=new rt,a=new rt;s.add(a);let o=r*.58,l=e*.5,c=[new he(o*.92,-l*.88),new he(r*.86,-l),new he(r,-l*.72),new he(r,l*.72),new he(r*.86,l),new he(o*.92,l*.88)],h=new ai(c,28);h.rotateZ(Math.PI/2);let d=new ce(h,Cd);a.add(d);let p=new on(r*.76,r*.03,8,28);p.rotateY(Math.PI/2);let m=new ce(p,Yc);if(m.position.x=i*(l*.86),a.add(m),n){let I=new Ne(e*.74,.055,.11);for(let D=0;D<12;D++){let C=D/12*Math.PI*2,O=new ce(I,Yc);O.position.set(0,Math.cos(C)*(r+.015),Math.sin(C)*(r+.015)),O.rotation.x=C,a.add(O)}}let f=new Je(o,o*.95,e*.74,22,1,!0);f.rotateZ(Math.PI/2),a.add(new ce(f,Go));let _=new on(o,.032,10,24);_.rotateY(Math.PI/2);let u=new ce(_,Ar);u.position.x=i*(l*.72),a.add(u);let v=i*(l*.56),y=new Ne(.038,o*1.72,.065);for(let I=0;I<5;I++){let D=new ce(y,Pd);D.position.x=v,D.rotation.x=I*Math.PI/5,a.add(D)}let g=new Je(o*.28,o*.32,.06,14);g.rotateZ(Math.PI/2);let E=new ce(g,Ar);E.position.x=i*(l*.62),a.add(E);let M=-i*(l*.36),b=new Je(o*.72,o*.72,.025,18);b.rotateZ(Math.PI/2);let x=new ce(b,zn);x.position.x=M,a.add(x);let L=new at({color:t,metalness:.45,roughness:.32}),S=new ce(new Ne(.08,o*.44,o*.34),L);return S.position.set(M,o*.28,-o*.28),s.add(S),{pivot:s,tire:a}}function Nd(){let r=new rt,e=new ce(new Ne(.56,.09,.48),Xs);e.position.set(0,.05,.02),r.add(e);let t=new ce(new Ne(.52,.54,.1),Xs);t.position.set(0,.3,-.22),t.rotation.x=-.2,r.add(t);let n=new ce(new Ne(.3,.18,.09),Xs);return n.position.set(0,.62,-.28),n.rotation.x=-.12,r.add(n),[-.26,.26].forEach(i=>{let s=new ce(new Ne(.08,.32,.36),Xs);s.position.set(i,.19,-.02),r.add(s)}),r}function js(r){let e=new rt,t=new at({color:r,roughness:.52}),n=new bn({color:r,metalness:.28,roughness:.14,clearcoat:1,clearcoatRoughness:.06}),i=Nd();i.position.set(0,-.04,-.02),e.add(i);let s=new ce(new Je(.21,.24,.42,14),t);s.position.set(0,.24,0),s.rotation.x=.08,e.add(s),[-.23,.23].forEach((c,h)=>{let d=new ce(new yt(.095,10,10),t);d.position.set(c,.39,.02),e.add(d);let p=new ce(new Je(.055,.048,.36,10),t);p.position.set(c*.85,.36,.2),p.rotation.x=Math.PI*.44,p.rotation.z=h===0?-.18:.18,e.add(p);let m=new ce(new yt(.062,10,10),Id);m.position.set(c*.68,.34,.37),e.add(m)});let a=new ce(new yt(.32,22,18),n);a.position.set(0,.66,.01),a.scale.set(.96,1.02,1.05),e.add(a);let o=new ce(new Ne(.28,.05,.14),Pt);o.position.set(0,.78,-.28),o.rotation.x=.25,e.add(o);let l=new ce(new yt(.335,18,12,-Math.PI*.34,Math.PI*.68,Math.PI*.3,Math.PI*.28),Ld);return l.position.set(0,.66,.02),l.rotation.y=Math.PI*.5,e.add(l),e}function qs(r=.82,e=.34){let t=new rt,n=new ce(new Je(.032,.038,.44,10),zn);n.position.set(0,r-.16,e+.14),n.rotation.x=-.62,t.add(n);let i=new ce(new on(.16,.028,10,20),Pt);i.position.set(0,r,e),i.rotation.x=-.45,t.add(i);let s=new ce(new Je(.055,.055,.04,12),Go);return s.position.set(0,r,e),s.rotation.x=Math.PI/2-.45,t.add(s),t}function Od(r,e,t=!1){let n=new ce(new Ne(.96,.09,2.04),Pt);n.position.y=.24,r.add(n);let i=new Je(.042,.042,1.68,10);i.rotateX(Math.PI/2),[-.54,.54].forEach(f=>{let _=new ce(i,zn);_.position.set(f,.28,0),r.add(_)});let s=new Je(.028,.028,.62,8);s.rotateZ(Math.PI/2),[-1,1].forEach(f=>{[.82,-.82].forEach(_=>{let u=new ce(s,Go);u.position.set(f*.54,.34,_),r.add(u);let v=new ce(s,zn);v.position.set(f*.54,.26,_),r.add(v)})});let a=new Je(.068,.078,.58,14);a.rotateX(Math.PI/2);let o=new Gt(.052,12);o.rotateY(Math.PI),[-.3,.3].forEach(f=>{let _=new ce(a,Ar);_.position.set(f,.4,-1.24),r.add(_);let u=new ce(o,Ud);u.position.set(f,.4,-1.535),r.add(u)});let l=t?.41:.34,c=t?.45:.37,h=t?.34:.28,d=t?.4:.34,p=[[-.86,l,.82,!0,l,h,-1],[.86,l,.82,!0,l,h,1],[-.9,c,-.82,!1,c,d,-1],[.9,c,-.82,!1,c,d,1]],m=[];return p.forEach(([f,_,u,v,y,g,E])=>{let{pivot:M,tire:b}=Kc(y,g,e,t,E);M.position.set(f,_,u),r.add(M),m.push({pivot:M,wMesh:b,isFront:v})}),m}function Cr(r,e=3718648){let t=Lt(r),n=new rt,i=new ce(new Gt(1.48,24),new Ze({color:0,transparent:!0,opacity:.34,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.y=.04,n.add(i);let s=new rt;n.add(s);let a=t.id==="buggy",o=Od(s,t.id==="formula"?15680580:t.color,a),l=new bn({color:t.id==="formula"&&e!==3718648?e:t.color,metalness:t.id==="formula"?.42:.16,roughness:.18,clearcoat:1,clearcoatRoughness:.06});if(t.id==="formula"){let _=new li;_.moveTo(-1.18,.28),_.lineTo(.85,.28),_.quadraticCurveTo(1.52,.3,1.72,.36),_.lineTo(1.66,.46),_.quadraticCurveTo(1.05,.58,.52,.62),_.lineTo(.15,.56),_.lineTo(-.35,.56),_.lineTo(-.55,.88),_.quadraticCurveTo(-.88,.86,-1.16,.56),_.closePath();let u=new ji(_,{depth:.68,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:3});u.center(),u.rotateY(-Math.PI/2);let v=new ce(u,l);v.position.set(0,.54,.14),s.add(v),[-.5,.5].forEach((L,S)=>{let I=new ce(new Ne(.28,.28,1.05),l);I.position.set(L,.44,-.08),s.add(I);let D=new ce(new Ne(.24,.22,.06),Pt);D.position.set(L,.44,.46),s.add(D);let C=new ce(new Ne(.025,.08,.92),Ar);C.position.set(L+(S===0?-.145:.145),.46,-.08),s.add(C)});let y=new ce(new Ne(1.76,.055,.34),Pt);y.position.set(0,.24,1.62),s.add(y);let g=new ce(new Ne(1.72,.04,.14),l);g.position.set(0,.29,1.52),g.rotation.x=.25,s.add(g),[-.88,.88].forEach(L=>{let S=new ce(new Ne(.045,.18,.38),Pt);S.position.set(L,.3,1.6),s.add(S)}),[-.24,.24].forEach(L=>{let S=new ce(new Ne(.06,.44,.24),Pt);S.position.set(L,.84,-1.06),s.add(S)});let E=new ce(new Ne(1.68,.065,.36),Pt);E.position.set(0,1.06,-1.08),s.add(E);let M=new ce(new Ne(1.68,.05,.18),l);M.position.set(0,1.13,-1.18),M.rotation.x=.35,s.add(M),[-.84,.84].forEach(L=>{let S=new ce(new Ne(.05,.28,.44),Pt);S.position.set(L,1.04,-1.1),s.add(S)});let b=new ce(new Ne(.14,.08,.04),Dd);b.position.set(0,.44,-1.18),s.add(b),s.add(qs(.76,.38));let x=js(t.color);x.position.set(0,.46,-.14),s.add(x)}else if(t.id==="buggy"){let _=new li;_.moveTo(-1.05,.3),_.lineTo(1.12,.3),_.lineTo(1.18,.56),_.lineTo(.45,.72),_.lineTo(.12,.58),_.lineTo(-.48,.58),_.lineTo(-.72,.8),_.lineTo(-1.08,.74),_.closePath();let u=new ji(_,{depth:1.02,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2});u.center(),u.rotateY(-Math.PI/2);let v=new ce(u,l);v.position.set(0,.56,.04),s.add(v);let y=new ce(new Ne(.76,.22,.06),Pt);y.position.set(0,.54,1.24),s.add(y),[-.32,.32].forEach(L=>{let S=new ce(new Je(.11,.11,.07,14),Ar);S.rotation.x=Math.PI/2,S.position.set(L,.56,1.23),s.add(S);let I=new ce(new Gt(.085,14),Zc);I.position.set(L,.56,1.27),s.add(I)});let g=new ce(new hi(new zt([new T(-.56,.36,1.26),new T(-.44,.64,1.36),new T(.44,.64,1.36),new T(.56,.36,1.26)]),18,.042,10,!1),zn);s.add(g),[-.48,.48].forEach(L=>{let S=new zt([new T(L,.66,.48),new T(L*.94,1.48,.14),new T(L*.94,1.5,-.34),new T(L,.72,-.96)]);s.add(new ce(new hi(S,22,.042,10,!1),zn))});let E=new ce(new Je(.042,.042,.92,10),zn);E.rotation.z=Math.PI/2,E.position.set(0,1.49,.04),s.add(E),[-.28,0,.28].forEach(L=>{let S=new ce(new Je(.1,.1,.13,14),Pt);S.rotation.x=Math.PI/2,S.position.set(L,1.59,.06),s.add(S);let I=new ce(new Gt(.085,14),Zc);I.position.set(L,1.59,.13),s.add(I)});let M=new ce(new Ne(.14,.14,.26),zn);M.position.set(0,.74,-1.06),s.add(M);let b=Kc(.34,.22,t.accent,!0,1);b.pivot.rotation.y=Math.PI/2,b.pivot.rotation.x=.18,b.pivot.position.set(0,.86,-1.24),s.add(b.pivot),s.add(qs(.84,.36));let x=js(15357964);x.position.set(0,.56,-.1),s.add(x)}else if(t.id==="banana"){let _=(D,C,O,V,Q=1.18,de=.84)=>{let K=D.computeFrenetFrames(C,!1),X=[],$=[],W=[],te=new T,fe=new T,P=new T,A=new T;for(let ne=0;ne<=C;ne++){let se=ne/C;D.getPointAt(se,te),fe.copy(K.normals[ne]),P.copy(K.binormals[ne]);let R=Math.max(.001,V(se));for(let le=0;le<=O;le++){let Z=le/O*Math.PI*2,J=Math.cos(Z),ue=Math.sin(Z);A.copy(te).addScaledVector(fe,J*R*de).addScaledVector(P,ue*R*Q),X.push(A.x,A.y,A.z),$.push(le/O,se)}}let j=O+1;for(let ne=0;ne<C;ne++)for(let se=0;se<O;se++){let R=ne*j+se,le=(ne+1)*j+se,Z=(ne+1)*j+(se+1),J=ne*j+(se+1);W.push(R,le,J,le,Z,J)}let ae=X.length/3,H=D.getPointAt(0);X.push(H.x,H.y,H.z),$.push(.5,0);for(let ne=0;ne<O;ne++)W.push(ae,ne+1,ne);let ie=X.length/3,z=D.getPointAt(1);X.push(z.x,z.y,z.z),$.push(.5,1);let k=C*j;for(let ne=0;ne<O;ne++)W.push(ie,k+ne,k+ne+1);let Y=new Ke;return Y.setAttribute("position",new De(X,3)),Y.setAttribute("uv",new De($,2)),Y.setIndex(W),Y.computeVertexNormals(),Y},u=new ce(new Ne(.84,.24,1.18),Pt);u.position.set(0,.42,-.02),s.add(u);let v=new zt([new T(0,.42,.42),new T(0,.46,.96),new T(0,.56,1.38),new T(0,.68,1.62)]),y=_(v,22,20,D=>.38*(1-.84*Math.pow(D,1.4)));s.add(new ce(y,l));let g=new zt([new T(0,.44,-.46),new T(0,.56,-.92),new T(0,.78,-1.26),new T(0,1.04,-1.44)]),E=_(g,22,20,D=>.36*(1-.72*Math.pow(D,1.35)));s.add(new ce(E,l)),[-.46,.46].forEach((D,C)=>{let O=new ce(new Ne(.14,.2,1.22),l);O.position.set(D,.42,-.02),O.rotation.z=C===0?.22:-.22,s.add(O)});let M=new at({color:4528643,roughness:.68}),b=new ce(new yt(.085,14,12),M);b.scale.set(1,.9,1.5),b.position.set(0,.69,1.63),b.rotation.x=-.35,s.add(b);let x=new zt([new T(0,1.02,-1.43),new T(0,1.18,-1.52),new T(0,1.3,-1.56)]),L=_(x,10,12,D=>.11*(1-.35*D),1,1);s.add(new ce(L,M)),[-.44,.44].forEach(D=>{let C=new ce(new Ne(.055,.68,.14),Pt);C.position.set(D,.82,-1.08),s.add(C)});let S=new ce(new Ne(1.54,.075,.32),Pt);S.position.set(0,1.16,-1.1),s.add(S),s.add(qs(.8,.36));let I=js(16436245);I.position.set(0,.48,-.08),s.add(I)}else{let _=new bn({color:16777215,roughness:.07,metalness:.04,clearcoat:1,clearcoatRoughness:.04}),u=new at({color:16498468,metalness:.92,roughness:.16}),v=new bn({color:3718648,roughness:.1,clearcoat:1,transparent:!0,opacity:.72}),y=new bn({color:15792639,roughness:.18,clearcoat:.85,transparent:!0,opacity:.94}),g=[new he(0,.32),new he(.5,.33),new he(.6,.56),new he(.66,.88),new he(.73,.94),new he(.7,.98),new he(.6,.95),new he(.56,.86),new he(.47,.48),new he(0,.46)],E=new ai(g,32),M=new ce(E,_);M.scale.set(1,1,1.48),M.position.set(0,0,.02),s.add(M);let b=new on(.64,.024,10,32);b.rotateX(Math.PI/2);let x=new ce(b,u);x.scale.set(1,1.48,1),x.position.set(0,.74,.02),s.add(x);let L=new Gt(.54,28);L.rotateX(-Math.PI/2);let S=new ce(L,v);S.scale.set(1,1,1.44),S.position.set(0,.78,.02),s.add(S);let I=new yt(.13,12,10);[[-.24,.84,.48,1.1],[.26,.85,.42,.95],[0,.86,.56,1.2],[-.28,.84,-.36,1],[.28,.85,-.34,.9],[-.14,.88,.34,.75],[.16,.87,-.44,.8]].forEach(([W,te,fe,P])=>{let A=new ce(I,y);A.position.set(W,te,fe),A.scale.setScalar(P),s.add(A)});let D=new zt([new T(0,.95,.96),new T(0,1.34,.96),new T(0,1.42,.76),new T(0,1.3,.66)]);s.add(new ce(new hi(D,18,.036,10,!1),u));let C=new ce(new Vt(.13,.16,16),u);C.rotation.x=-Math.PI*.25,C.position.set(0,1.25,.63),s.add(C);let O=new at({color:16436245,roughness:.35}),V=new at({color:16347926,roughness:.4}),Q=new rt,de=new ce(new yt(.095,12,10),O);de.scale.set(.95,.82,1.2),Q.add(de);let K=new ce(new yt(.068,12,10),O);K.position.set(0,.095,.05),Q.add(K);let X=new ce(new Vt(.03,.06,8),V);X.rotation.x=Math.PI/2,X.position.set(0,.09,.12),Q.add(X),Q.position.set(.38,1.03,.72),Q.rotation.y=-.35,s.add(Q),s.add(qs(.86,.34));let $=js(3718648);$.position.set(0,.54,-.1),s.add($)}let c=new Vt(.18,.92,12);c.rotateX(-Math.PI/2);let h=new Ze({color:3718648}),d=new ce(c,h);d.position.set(-.3,.4,-1.96),d.visible=!1,s.add(d);let p=new ce(c,h);p.position.set(.3,.4,-1.96),p.visible=!1,s.add(p);let m=new ce(new yt(1.78,18,14),new Ze({color:2282478,transparent:!0,opacity:.32,wireframe:!0}));m.position.y=.88,m.visible=!1,n.add(m);let f=new ce(new yt(1.88,18,14),new Ze({color:6333946,transparent:!0,opacity:.45}));return f.position.y=1,f.visible=!1,n.add(f),{root:n,bodyGroup:s,wheels:o,flameL:d,flameR:p,flameMat:h,shieldMesh:m,bubbleMesh:f}}var Ys=class{constructor(e){this.canvas=e;let t=navigator.maxTouchPoints>0||window.innerWidth<=960;this.renderer=new Bn({canvas:e,antialias:!0,powerPreference:t?"default":"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t?1.5:2)),this.renderer.outputColorSpace=tt,this.scene=new si,this.camera=new gt(62,16/9,.5,820),this.worldGroup=new rt,this.scene.add(this.worldGroup),this.kartMeshes=new Map,this.itemBoxMeshes=[],this.hazardMeshes=new Map,this.projectileMeshes=new Map,this.sparkPool=[],this.skidPool=[],this.skidCursor=0,this.camPos=new T(0,6,12),this.camLook=new T(0,1,0),this.currentFov=62,this._setupLights(),this._initSparkPool(),this._initSkidPool(),this.resize()}_setupLights(){this.hemiLight=new Hs(16777215,3359061,1.25),this.scene.add(this.hemiLight),this.dirLight=new ln(16776171,1.45),this.dirLight.position.set(60,110,45),this.scene.add(this.dirLight),this.rimLight=new ln(9684477,.55),this.rimLight.position.set(-50,40,-60),this.scene.add(this.rimLight)}_initSparkPool(){let e=new yt(.16,6,6);for(let t=0;t<40;t++){let n=new Ze({color:16498468,transparent:!0,opacity:.9}),i=new ce(e,n);i.visible=!1,this.scene.add(i),this.sparkPool.push({mesh:i,life:0,vx:0,vy:0,vz:0})}}_initSkidPool(){let e=new an(.28,1.15);e.rotateX(-Math.PI/2);let t=new Ze({color:593174,transparent:!0,opacity:.48,depthWrite:!1});for(let n=0;n<180;n++){let i=new ce(e,t);i.visible=!1,this.scene.add(i),this.skidPool.push({mesh:i,life:0})}}spawnSkidPair(e){let t=e.yaw+(e.slipAngle||0),n=Math.sin(t),i=Math.cos(t),s=Math.cos(t),a=-Math.sin(t),o=e.moveYaw!==void 0?e.moveYaw:e.yaw;for(let l of[-.72,.72]){let c=this.skidPool[this.skidCursor];this.skidCursor=(this.skidCursor+1)%this.skidPool.length,c.mesh.position.set(e.pos.x-n*.95+s*l,e.pos.y+.045,e.pos.z-i*.95+a*l),c.mesh.rotation.y=o,c.mesh.visible=!0,c.life=2.6}}spawnSpark(e,t){for(let n of this.sparkPool)if(n.life<=0){n.life=.28,n.mesh.position.copy(e),n.mesh.material.color.setHex(t),n.mesh.visible=!0,n.vx=(Math.random()-.5)*6,n.vy=2+Math.random()*4,n.vz=(Math.random()-.5)*6;break}}resize(){let e=this.canvas.clientWidth||window.innerWidth||800,t=this.canvas.clientHeight||window.innerHeight||450;this.renderer.setSize(e,t,!1),this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix()}clearWorld(){for(;this.worldGroup.children.length>0;){let e=this.worldGroup.children[0];this.worldGroup.remove(e)}this.kartMeshes.clear(),this.itemBoxMeshes=[],this.hazardMeshes.forEach(e=>this.scene.remove(e)),this.hazardMeshes.clear(),this.projectileMeshes.forEach(e=>this.scene.remove(e)),this.projectileMeshes.clear()}buildTrackScene(e,t){this.clearWorld();let n=e.cfg;this.scene.background=new Ie(n.skyColor),this.scene.fog=new As(n.fogColor,n.fogNear,n.fogFar+80);let i=(e.bounds.minX+e.bounds.maxX)*.5,s=(e.bounds.minZ+e.bounds.maxZ)*.5,a=Math.max(220,Math.max(e.bounds.spanX,e.bounds.spanZ)*.65),{seaTex:o,groundTex:l}=this._createEnvTextures(n),c=new an(1100,1100),h=new Ze({map:o,color:16777215}),d=new ce(c,h);d.rotation.x=-Math.PI/2,d.position.set(i,-1.6,s),this.worldGroup.add(d);let p=new Gt(a,48),m=new je({map:l,color:16777215}),f=new ce(p,m);if(f.rotation.x=-Math.PI/2,f.position.set(i,-.35,s),this.worldGroup.add(f),this._createHorizonBackdrop(n,i,s,Math.max(360,a+115)),this._buildRoadRibbon(e),this._buildElevatedSupports(e),(e.shortcuts||n.shortcuts||[]).forEach(u=>this._buildShortcutBridge(e,u)),this._buildStartGantry(e),e.boostPads.forEach(u=>{let v=new an(5.2,6.5),y=new Ze({color:2282478,side:En}),g=new ce(v,y);g.position.copy(u.pos),g.position.y+=.07,g.rotation.x=-Math.PI/2,g.rotation.z=-Math.atan2(u.tangent.x,u.tangent.z),this.worldGroup.add(g)}),t==="item"){let u=new Ne(1.45,1.45,1.45);e.itemBoxes.forEach(v=>{let y=new Bs({color:16498468,emissive:16096779,emissiveIntensity:.5,transparent:!0,opacity:.92}),g=new ce(u,y);g.position.copy(v.pos),this.worldGroup.add(g),this.itemBoxMeshes.push({data:v,mesh:g})})}this._buildScenery(e)}_buildShortcutBridge(e,t){let n=e.cfg.id,i=t.start.distanceTo(t.end);if(i<1)return;let s=t.start.clone().add(t.end).multiplyScalar(.5),a=Math.atan2(t.end.x-t.start.x,t.end.z-t.start.z),o=n==="coral"?{deck:11817737,rail:3718648,post:16707722,strip:2282478}:n==="volcano"?{deck:2696484,rail:16347926,post:4472892,strip:16498468}:n==="sakura"?{deck:5722958,rail:16020150,post:16707722,strip:16361684}:{deck:988970,rail:2282478,post:15235577,strip:15235577},l=new rt;l.position.copy(s),l.rotation.y=a;let c=new Ne(t.width,.42,i),h=new je({color:o.deck}),d=new ce(c,h);d.position.y=-.18,l.add(d);let p=new Ne(.26,.42,i),m=new Ze({color:o.rail});for(let E of[-1,1]){let M=new ce(p,m);M.position.set(E*(t.width*.5-.14),.18,0),l.add(M)}let f=Math.max(2,Math.floor(i/14)),_=new an(t.width*.48,3.2),u=new Ze({color:o.strip,side:En});for(let E=0;E<f;E++){let M=-i*.38+E/Math.max(1,f-1)*(i*.76),b=new ce(_,u);b.rotation.x=-Math.PI/2,b.position.set(0,.05,M),l.add(b)}let v=Math.max(2,Math.floor(i/20)),y=new Ne(t.width*.72,.7,1.1),g=new je({color:o.post});for(let E=0;E<v;E++){let M=-i*.36+E/Math.max(1,v-1)*(i*.72),b=new ce(y,g);b.position.set(0,-.52,M),l.add(b)}this.worldGroup.add(l)}_buildRoadRibbon(e){let t=e.samples,n=t.length,i=e.cfg,s=[],a=[],o=[],l=[],c=[],h=[],d=new Ie(i.shoulderColorA),p=new Ie(i.shoulderColorB);for(let y=0;y<=n;y++){let g=t[y%n],E=g.halfWidth,M=E+1.1,b=g.point.clone().addScaledVector(g.normal,-E),x=g.point.clone().addScaledVector(g.normal,E);s.push(b.x,b.y+.02,b.z),s.push(x.x,x.y+.02,x.z);let L=y*.22;a.push(0,L,1,L);let S=g.point.clone().addScaledVector(g.normal,-M),I=g.point.clone().addScaledVector(g.normal,M);l.push(S.x,S.y-.02,S.z),l.push(I.x,I.y-.02,I.z);let D=Math.floor(y/4)%2===0?d:p;if(c.push(D.r,D.g,D.b,D.r,D.g,D.b),y<n){let C=y*2;o.push(C,C+1,C+2,C+1,C+3,C+2),h.push(C,C+1,C+2,C+1,C+3,C+2)}}let m=new Ke;m.setAttribute("position",new De(s,3)),m.setAttribute("uv",new De(a,2)),m.setIndex(o),m.computeVertexNormals();let f=this._createAsphaltTexture(i.roadColor),_=new je({map:f,color:16777215,side:En});this.worldGroup.add(new ce(m,_));let u=new Ke;u.setAttribute("position",new De(l,3)),u.setAttribute("color",new De(c,3)),u.setIndex(h),u.computeVertexNormals();let v=new je({vertexColors:!0,side:En});this.worldGroup.add(new ce(u,v))}_buildElevatedSupports(e){let t=e.samples,n=t.length,i=e.cfg,s=[],a=[],o=[],l=[],c=[],h=[],d=(f,_,u,v,y,g)=>{let E=f.length/3;f.push(u.x,u.y,u.z,v.x,v.y,v.z,y.x,y.y,y.z,g.x,g.y,g.z),_.push(E,E+1,E+2,E+1,E+3,E+2)};for(let f=0;f<n;f++){let _=t[f],u=t[(f+1)%n],v=Math.max(_.point.y,u.point.y);if(v<=.22)continue;let y=_.halfWidth+1.1,g=u.halfWidth+1.1,E=_.point.clone().addScaledVector(_.normal,-y);E.y-=.02;let M=_.point.clone().addScaledVector(_.normal,y);M.y-=.02;let b=u.point.clone().addScaledVector(u.normal,-g);b.y-=.02;let x=u.point.clone().addScaledVector(u.normal,g);if(x.y-=.02,v<2.4){let L=y+Math.max(1.8,_.point.y*1.35),S=g+Math.max(1.8,u.point.y*1.35),I=_.point.clone().addScaledVector(_.normal,-L);I.y=-.45;let D=_.point.clone().addScaledVector(_.normal,L);D.y=-.45;let C=u.point.clone().addScaledVector(u.normal,-S);C.y=-.45;let O=u.point.clone().addScaledVector(u.normal,S);O.y=-.45,d(s,a,E,I,b,C),d(s,a,D,M,O,x)}else{let S=E.clone();S.y-=.9;let I=M.clone();I.y-=.9;let D=b.clone();D.y-=.9;let C=x.clone();C.y-=.9,d(o,l,E,S,b,D),d(o,l,I,M,C,x),d(o,l,S,I,D,C);let O=E.clone();O.y+=.45;let V=M.clone();V.y+=.45;let Q=b.clone();Q.y+=.45;let de=x.clone();de.y+=.45,d(c,h,O,E,Q,b),d(c,h,M,V,x,de)}}if(s.length>0){let f=new Ke;f.setAttribute("position",new De(s,3)),f.setIndex(a),f.computeVertexNormals();let _=new je({color:i.groundColor,side:En});this.worldGroup.add(new ce(f,_))}if(o.length>0){let f=new Ke;f.setAttribute("position",new De(o,3)),f.setIndex(l),f.computeVertexNormals();let _=new je({color:i.id==="neon"?1976635:i.id==="volcano"?4472892:9741240,side:En});this.worldGroup.add(new ce(f,_))}if(c.length>0){let f=new Ke;f.setAttribute("position",new De(c,3)),f.setIndex(h),f.computeVertexNormals();let _=new je({color:i.shoulderColorA,side:En});this.worldGroup.add(new ce(f,_))}let p=new je({color:i.id==="neon"?3359061:i.id==="volcano"?2696484:13358561}),m=new je({color:4674921});for(let f=0;f<n;f+=24){let _=t[f];if(_.point.y<2.4)continue;let u=!1;for(let D=0;D<n;D+=4){if(Math.min(Math.abs(f-D),n-Math.abs(f-D))<40)continue;let C=t[D];if(C.point.y>=_.point.y-1.5)continue;let O=_.point.x-C.point.x,V=_.point.z-C.point.z;if(O*O+V*V<(C.halfWidth+4)**2){u=!0;break}}if(u)continue;let v=Math.atan2(_.tangent.x,_.tangent.z),y=new rt;y.position.set(_.point.x,0,_.point.z),y.rotation.y=v;let g=_.point.y-.9,E=new Ne(_.halfWidth*1.5,.7,1.8),M=new ce(E,p);M.position.y=g-.35,y.add(M);let b=Math.max(1,g-.35+.5),x=new Ne(1.9,b,1.6),L=new ce(x,p);L.position.y=-.5+b*.5,y.add(L);let S=new Ne(3.1,.7,2.8),I=new ce(S,m);I.position.y=-.25,y.add(I),this.worldGroup.add(y)}}_buildStartGantry(e){let t=e.samples[0],n=Math.atan2(t.tangent.x,t.tangent.z),i=new rt;i.position.copy(t.point),i.rotation.y=n;let s=t.halfWidth+.8,a=new Ne(.9,6.2,.9),o=new je({color:16317180}),l=new ce(a,o);l.position.set(-s,3.1,0),i.add(l);let c=new ce(a,o);c.position.set(s,3.1,0),i.add(c);let h=new Ne(s*2+1.2,1.4,.7),d=new je({color:15680580}),p=new ce(h,d);p.position.set(0,6,0),i.add(p);let m=new an(t.halfWidth*1.9,2.2),f=new Ze({color:16317180,side:En}),_=new ce(m,f);_.rotation.x=-Math.PI/2,_.position.y=.05,i.add(_),this.worldGroup.add(i)}_createEnvTextures(e){let t=e.id,n=(l,c,h)=>{let d=document.createElement("canvas");d.width=l,d.height=l;let p=d.getContext("2d");c(p,l);let m=new Hn(d);return m.wrapS=vn,m.wrapT=vn,m.repeat.set(h,h),m.colorSpace=tt,m},i=`#${e.waterColor.toString(16).padStart(6,"0")}`,s=`#${e.groundColor.toString(16).padStart(6,"0")}`,a=n(256,(l,c)=>{if(l.fillStyle=i,l.fillRect(0,0,c,c),t==="neon"){l.strokeStyle="rgba(34, 211, 238, 0.28)",l.lineWidth=2;for(let h=0;h<c;h+=32)l.beginPath(),l.moveTo(h,0),l.lineTo(h,c),l.stroke(),l.beginPath(),l.moveTo(0,h),l.lineTo(c,h),l.stroke()}else if(t==="volcano")for(let h=0;h<28;h++)l.fillStyle=h%2===0?"rgba(251, 191, 36, 0.28)":"rgba(124, 45, 18, 0.35)",l.beginPath(),l.ellipse(h*53%c,h*97%c,26,9,h%5*.4,0,Math.PI*2),l.fill();else{l.strokeStyle="rgba(255, 255, 255, 0.22)",l.lineWidth=2.5;for(let h=16;h<c;h+=32){l.beginPath();for(let d=0;d<=c;d+=16){let p=h+Math.sin(d/c*Math.PI*4+h)*4;d===0?l.moveTo(d,p):l.lineTo(d,p)}l.stroke()}}},22),o=n(256,(l,c)=>{if(l.fillStyle=s,l.fillRect(0,0,c,c),t==="coral")for(let h=0;h<90;h++)l.fillStyle=h%3===0?"rgba(245, 158, 11, 0.16)":"rgba(255, 255, 255, 0.18)",l.fillRect(h*37%c,h*73%c,14,4);else if(t==="sakura")for(let h=0;h<80;h++)l.fillStyle=h%4===0?"rgba(244, 114, 182, 0.35)":"rgba(34, 197, 94, 0.18)",l.beginPath(),l.arc(h*41%c,h*67%c,h%4===0?3.2:8,0,Math.PI*2),l.fill();else if(t==="volcano")for(let h=0;h<70;h++)l.fillStyle=h%5===0?"rgba(249, 115, 22, 0.2)":"rgba(0, 0, 0, 0.22)",l.beginPath(),l.arc(h*59%c,h*83%c,6+h%5*2,0,Math.PI*2),l.fill();else{l.strokeStyle="rgba(139, 92, 246, 0.22)",l.lineWidth=1.5;for(let h=0;h<c;h+=32)l.beginPath(),l.moveTo(h,0),l.lineTo(h,c),l.stroke(),l.beginPath(),l.moveTo(0,h),l.lineTo(c,h),l.stroke()}},16);return{seaTex:a,groundTex:o}}_createHorizonBackdrop(e,t,n,i){let s=e.id,a=1536,o=384,l=document.createElement("canvas");l.width=a,l.height=o;let c=l.getContext("2d"),h=`#${e.skyColor.toString(16).padStart(6,"0")}`,d=`#${e.fogColor.toString(16).padStart(6,"0")}`,p=c.createLinearGradient(0,0,0,o);if(p.addColorStop(0,h),p.addColorStop(.68,d),p.addColorStop(1,d),c.fillStyle=p,c.fillRect(0,0,a,o),s==="coral"){c.fillStyle="rgba(255, 255, 255, 0.65)";for(let v=0;v<16;v++){let y=(v*110+30)%a,g=75+v%3*35;c.beginPath(),c.ellipse(y,g,52,16,0,0,Math.PI*2),c.ellipse(y+26,g-8,34,14,0,0,Math.PI*2),c.fill()}c.fillStyle="rgba(14, 116, 144, 0.45)";for(let v=0;v<8;v++){let y=v*195;c.beginPath(),c.moveTo(y,o),c.quadraticCurveTo(y+90,o-95-v%3*28,y+195,o),c.fill()}c.fillStyle="rgba(248, 250, 252, 0.85)",c.fillRect(380,o-135,16,60),c.fillStyle="#ef4444",c.fillRect(380,o-120,16,12)}else if(s==="volcano"){c.fillStyle="rgba(28, 25, 23, 0.85)";for(let v=0;v<12;v++){let y=v*132,g=110+v%4*38;c.beginPath(),c.moveTo(y-20,o),c.lineTo(y+65,o-g),c.lineTo(y+150,o),c.fill(),v%3===0&&(c.fillStyle="rgba(249, 115, 22, 0.6)",c.beginPath(),c.arc(y+65,o-g+6,14,0,Math.PI*2),c.fill(),c.fillStyle="rgba(28, 25, 23, 0.85)")}}else if(s==="sakura"){c.fillStyle="rgba(244, 114, 182, 0.25)";for(let v=0;v<10;v++){let y=v*160;c.beginPath(),c.moveTo(y,o),c.quadraticCurveTo(y+80,o-90-v%2*30,y+165,o),c.fill()}c.fillStyle="rgba(100, 116, 139, 0.52)",c.beginPath(),c.moveTo(560,o),c.lineTo(720,o-185),c.lineTo(790,o-185),c.lineTo(950,o),c.fill(),c.fillStyle="rgba(255, 255, 255, 0.82)",c.beginPath(),c.moveTo(682,o-140),c.lineTo(720,o-185),c.lineTo(790,o-185),c.lineTo(828,o-140),c.fill()}else for(let v=0;v<42;v++){let y=v*37,g=70+v*53%150;c.fillStyle="#090d1a",c.fillRect(y,o-g,32,g),c.fillStyle=v%2===0?"rgba(34, 211, 238, 0.65)":"rgba(232, 121, 249, 0.65)",c.fillRect(y+4,o-g+8,24,3);for(let E=o-g+18;E<o-12;E+=14)(E+v)%3===0&&(c.fillStyle="rgba(224, 242, 254, 0.35)",c.fillRect(y+6,E,7,6),c.fillRect(y+19,E,7,6))}let m=new Hn(l);m.colorSpace=tt;let f=new Je(i,i,155,48,1,!0),_=new Ze({map:m,side:Et,fog:!1}),u=new ce(f,_);u.position.set(t,56,n),this.worldGroup.add(u)}_createAsphaltTexture(e){let t=document.createElement("canvas");t.width=256,t.height=256;let n=t.getContext("2d"),i=`#${e.toString(16).padStart(6,"0")}`;n.fillStyle=i,n.fillRect(0,0,256,256),n.fillStyle="rgba(0, 0, 0, 0.14)",n.fillRect(54,0,38,256),n.fillRect(164,0,38,256);for(let a=0;a<650;a++){let o=a*73%256,l=a*139%256;n.fillStyle=a%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.12)",n.fillRect(o,l,2,2)}n.fillStyle="rgba(248, 250, 252, 0.72)",n.fillRect(8,0,4,256),n.fillRect(244,0,4,256),n.fillStyle="rgba(248, 250, 252, 0.55)",n.fillRect(126,16,4,96),n.fillRect(126,144,4,96);let s=new Hn(t);return s.wrapS=Zt,s.wrapT=vn,s.colorSpace=tt,s}_createBarkTexture(e="#4a3222"){let t=document.createElement("canvas");t.width=64,t.height=128;let n=t.getContext("2d");n.fillStyle=e,n.fillRect(0,0,64,128);for(let s=0;s<48;s++)n.fillStyle=s%2===0?"rgba(0,0,0,0.22)":"rgba(255,255,255,0.08)",n.fillRect(s*11%64,s*19%128,3,18+s%14);let i=new Hn(t);return i.wrapS=vn,i.wrapT=vn,i.colorSpace=tt,i}_buildScenery(e){let t=e.cfg.id,n=t==="coral",i=t==="sakura",s=t==="neon",a=[];for(let d=0;d<e.sampleCount;d+=12){let p=e.samples[d],m=d%24===0?1:-1,f=p.halfWidth+5.6+d%6,_=p.point.clone().addScaledVector(p.normal,m*f),u=e.projectPoint(_.x,_.z);Math.abs(u.lateral)<u.halfWidth+3.6||a.push({x:_.x,z:_.z,side:m,i:d,yaw:Math.atan2(p.tangent.x,p.tangent.z)})}if(a.length===0)return;let o=new _t,l=new T(0,1,0),c=(d,p,m,f)=>{if(m.length===0)return null;let _=new Ps(d,p,m.length);return m.forEach((u,v)=>{f(o,u,v,_),o.updateMatrix(),_.setMatrixAt(v,o.matrix)}),_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0),this.worldGroup.add(_),_},h=(d,p,m,f=1)=>{let _=m.clone().sub(p),u=_.length();d.position.copy(p).lerp(m,.5),u>.001&&d.quaternion.setFromUnitVectors(l,_.normalize()),d.scale.set(f,u,f)};if(n){let d=new je({map:this._createBarkTexture("#6d4c37")}),p=new Je(.82,1,1,8),m=[],f=[],_=[],u=[],v=[],y=[];a.forEach((L,S)=>{let I=1.05+L.i%3*.14;for(let O=0;O<4;O++){let V=O/4*Math.PI*2+L.i*.2,Q=new T(L.x+Math.cos(V)*.55,-.1,L.z+Math.sin(V)*.55),de=new T(L.x,.85,L.z);m.push({sPt:Q,ePt:de,r:.18})}let D=new T(L.x,-.1,L.z),C=L.side*.11;for(let O=0;O<4;O++){let V=C*(O+.8),Q=new T(D.x+Math.sin(-V)*1.5*I,D.y+Math.cos(V)*1.55*I,D.z+Math.cos(L.i+O)*.12);f.push({sPt:D,ePt:Q,r:(.34-O*.045)*I}),D=Q}for(let O=0;O<9;O++){let V=O/9*Math.PI*2+L.i%5*.25,Q=(2.7+O%2*.45)*I,de=.35+O%3*.18,K=new T(Math.sin(V),.42-de*.5,Math.cos(V)).normalize(),X=D.clone().addScaledVector(K,Q);X.y-=.55*I,_.push({sPt:D,ePt:X,r:.055*I});let $=new T(-K.z,0,K.x).normalize();for(let W=1;W<=5;W++){let te=W/5.5,fe=D.clone().lerp(X,te);fe.y+=Math.sin(te*Math.PI)*.35*I;let P=(1.15-Math.abs(te-.45)*.9)*I;for(let A of[-1,1]){let j=fe.clone().addScaledVector($,A*P).addScaledVector(K,.35*I);j.y-=.38*I,u.push({sPt:fe,ePt:j,r:.11*I,col:W%2===0?1409085:2278750})}}}for(let O=0;O<4;O++){let V=O/4*Math.PI*2;v.push({x:D.x+Math.cos(V)*.34,y:D.y-.28,z:D.z+Math.sin(V)*.34})}if(S%3===0){let O=L.x+L.side*3.2,V=L.z+1.8;y.push({x:O,y:.2,z:V,sx:1.5,sy:.95,sz:1.3,col:9741240}),y.push({x:O+1.1,y:0,z:V-.6,sx:.9,sy:.65,sz:.9,col:6583435}),y.push({x:O-.8,y:.1,z:V+.9,sx:.75,sy:.55,sz:.8,col:13358561})}}),c(p,d,m,(L,S)=>h(L,S.sPt,S.ePt,S.r)),c(p,d,f,(L,S)=>h(L,S.sPt,S.ePt,S.r)),c(p,new je({color:4153874}),_,(L,S)=>h(L,S.sPt,S.ePt,S.r));let g=new Vt(1,1,4);g.scale(1,1,.22);let E=new je({color:16777215}),M=new Ie;c(g,E,u,(L,S,I,D)=>{h(L,S.sPt,S.ePt,S.r),D.setColorAt(I,M.setHex(S.col))});let b=new yt(.24,8,6);c(b,new je({color:6044193}),v,(L,S)=>{L.position.set(S.x,S.y,S.z),L.rotation.set(0,0,0),L.scale.set(1,1.15,1)});let x=new qi(1,1);c(x,new je({color:16777215}),y,(L,S,I,D)=>{L.position.set(S.x,S.y,S.z),L.rotation.set(.2,I*.7,.1),L.scale.set(S.sx,S.sy,S.sz),D.setColorAt(I,M.setHex(S.col))})}else if(i){let d=new je({map:this._createBarkTexture("#3f2422")}),p=new Je(.75,1,1,8),m=[],f=[],_=[],u=137,v=()=>(u=u*16807%2147483647,(u-1)/2147483646),y=[new T(-.95,.58,.36),new T(1.02,.65,-.26),new T(.24,.68,.96),new T(-.3,.72,-.92),new T(.08,.98,.08)];a.forEach((S,I)=>{let D=2.05+S.i%3*.18,C=S.x,O=S.z;for(let K=0;K<4;K++){let X=K/4*Math.PI*2+.4;m.push({sPt:new T(C+Math.cos(X)*.48*D,-.1,O+Math.sin(X)*.48*D),ePt:new T(C,.36*D,O),r:.11*D})}let V=new T(C-.05*D,.75*D,O),Q=new T(C+.12*D,1.32*D,O+.05*D);m.push({sPt:new T(C,-.1,O),ePt:V,r:.23*D}),m.push({sPt:V,ePt:Q,r:.16*D});let de=[];y.forEach((K,X)=>{let $=K.clone().normalize(),W=(X===4?.78:1.06)*D,te=Q.clone().addScaledVector($,W);m.push({sPt:Q,ePt:te,r:.085*D}),de.push(te);for(let fe=0;fe<3;fe++){let P=Q.clone().lerp(te,.55+fe*.2),A=X*2.1+fe*2.09,j=new T($.x*.7+Math.cos(A)*.55,.25+(fe===1?.32:.08),$.z*.7+Math.sin(A)*.55).normalize(),ae=P.clone().addScaledVector(j,(.44+fe%2*.14)*D);m.push({sPt:P,ePt:ae,r:.036*D}),de.push(ae)}}),de.forEach(K=>{for(let X=0;X<5;X++){let $=v()*Math.PI*2,W=(.08+Math.pow(v(),.75)*.36)*D,te=(v()-.38)*.26*D,fe=(.11+v()*.09)*D;f.push({x:K.x+Math.cos($)*W,y:K.y+te,z:K.z+Math.sin($)*W,sc:fe,rx:v()*Math.PI,ry:v()*Math.PI,tone:v()})}}),I%3===0&&_.push({x:C-S.side*2.2,z:O})}),c(p,d,m,(S,I)=>h(S,I.sPt,I.ePt,I.r));let g=new Mr(1,0),E=new je({color:16777215}),M=new Ie(16020150),b=new Ie(16361684),x=new Ie(16773623),L=new Ie;if(c(g,E,f,(S,I,D,C)=>{S.position.set(I.x,I.y,I.z),S.rotation.set(I.rx,I.ry,0),S.scale.set(I.sc*1.25,I.sc*.78,I.sc*1.25),C.setColorAt(D,L.copy(I.tone<.33?M:I.tone<.72?b:x))}),_.length>0){let S=new je({color:9741240});c(new Ne(.9,.35,.9),S,_,(I,D)=>{I.position.set(D.x,.05,D.z),I.rotation.set(0,0,0),I.scale.set(1,1,1)}),c(new Je(.2,.28,1.35,6),S,_,(I,D)=>{I.position.set(D.x,.85,D.z),I.rotation.set(0,0,0),I.scale.set(1,1,1)}),c(new Ne(.55,.55,.55),new Ze({color:16707722}),_,(I,D)=>{I.position.set(D.x,1.75,D.z),I.rotation.set(0,0,0),I.scale.set(1,1,1)}),c(new Vt(.85,.5,4),S,_,(I,D)=>{I.position.set(D.x,2.25,D.z),I.rotation.set(0,Math.PI*.25,0),I.scale.set(1,1,1)})}}else if(s){let d=document.createElement("canvas");d.width=128,d.height=256;let p=d.getContext("2d");p.fillStyle="#111827",p.fillRect(0,0,128,256);for(let v=10;v<246;v+=16)for(let y=8;y<120;y+=18){let g=(y*7+v*13)%5!==0;p.fillStyle=g?(y+v)%3===0?"#bae6fd":"#fde68a":"#1f2937",p.fillRect(y,v,10,9)}let m=new Hn(d);m.colorSpace=tt;let f=new je({map:m,color:16777215}),_=new je({color:1976635});c(new Ne(4.8,2.4,4.8),_,a,(v,y)=>{v.position.set(y.x,.8,y.z),v.rotation.set(0,0,0),v.scale.set(1,1,1)}),c(new Ne(3.8,13.5,3.8),f,a,(v,y)=>{let g=.75+y.i%4*.42;v.position.set(y.x,6.2*g+1,y.z),v.rotation.set(0,0,0),v.scale.set(1,g,1)}),c(new Ne(2.4,2.2,2.4),f,a,(v,y)=>{let g=.75+y.i%4*.42;v.position.set(y.x,13*g+2,y.z),v.rotation.set(0,0,0),v.scale.set(1,1,1)}),c(new Je(.05,.18,3.2,6),new Ze({color:3718648}),a,(v,y)=>{let g=.75+y.i%4*.42;v.position.set(y.x,13*g+4.4,y.z),v.rotation.set(0,0,0),v.scale.set(1,1,1)});let u=new je({color:6583435});c(new Je(.1,.14,5.2,6),u,a,(v,y)=>{v.position.set(y.x-y.side*2.5,2.3,y.z),v.rotation.set(0,0,0),v.scale.set(1,1,1)}),c(new Ne(1.1,.18,.35),new Ze({color:14742270}),a,(v,y)=>{v.position.set(y.x-y.side*3,4.9,y.z),v.rotation.set(0,0,0),v.scale.set(1,1,1)})}else{let d=new qi(2.4,1),p=new je({color:16777215}),m=new Ie,f=[],_=[];a.forEach((g,E)=>{if(f.push({x:g.x,y:1,z:g.z,sx:1.1,sy:1.6+g.i%3*.65,sz:1,col:2696484}),f.push({x:g.x+1.4,y:.3,z:g.z-1.1,sx:.75,sy:.9,sz:.8,col:4472892}),E%2===1){let M=g.x-g.side*2,b=g.z+1.6,x=new T(M+.3,3.4,b);_.push({sPt:new T(M,-.2,b),ePt:x,r:.24}),_.push({sPt:x,ePt:new T(M-1.1,4.7,b+.7),r:.1}),_.push({sPt:x,ePt:new T(M+1.3,4.5,b-.6),r:.09})}}),c(d,p,f,(g,E,M,b)=>{g.position.set(E.x,E.y,E.z),g.rotation.set(.15,M*.5,.1),g.scale.set(E.sx,E.sy,E.sz),b.setColorAt(M,m.setHex(E.col))});let u=new Je(.7,1,1,7);c(u,new je({color:1841431}),_,(g,E)=>h(g,E.sPt,E.ePt,E.r));let v=a.filter((g,E)=>E%3===0),y=new Gt(4,14);y.rotateX(-Math.PI/2),c(y,new Ze({color:15357964}),v,(g,E)=>{g.position.set(E.x+E.side*4.2,-.25,E.z),g.rotation.set(0,0,0),g.scale.set(1,1,1)})}}_createKartMesh(e){let t=Cr(e.kartId||"formula",e.color);return this.worldGroup.add(t.root),t}syncAndRender(e,t,n,i,s){for(let a of e){let o=this.kartMeshes.get(a.id);o||(o=this._createKartMesh(a),this.kartMeshes.set(a.id,o)),o.root.position.copy(a.pos),o.root.rotation.y=a.yaw,o.bodyGroup.rotation.y=a.slipAngle,o.bodyGroup.rotation.z=a.isDrifting?a.driftDir*-.09:a.steerInput*-.05;for(let c of o.wheels)c.isFront&&(c.pivot.rotation.y=-a.wheelSteer),c.wMesh.rotation.x=a.wheelSpin;let l=a.nitroTimer>0||a.miniTurboTimer>0||a.boostPadTimer>0;if(o.flameL.visible=l,o.flameR.visible=l,l){let c=.85+Math.sin(s*36)*.25;o.flameMat.color.setHex(a.nitroTimer>0?3718648:16347926),o.flameL.scale.set(1,1,c),o.flameR.scale.set(1,1,c)}if(a.isDrifting&&a.grounded&&(Math.random()<.72&&this.spawnSkidPair(a),Math.random()<.7)){let c=a.driftCharge>.7?3718648:a.driftCharge>.3?16347926:16707722,h=new T(-Math.sin(a.yaw)*1.1,.25,-Math.cos(a.yaw)*1.1);this.spawnSpark(a.pos.clone().add(h),c)}o.shieldMesh.visible=a.shieldTimer>0,a.shieldTimer>0&&(o.shieldMesh.rotation.y+=i*2.2),o.bubbleMesh.visible=a.bubbleTimer>0,a.bubbleTimer>0?o.bodyGroup.position.y=Math.sin(s*8)*.22+.35:o.bodyGroup.position.y=0}for(let a of this.itemBoxMeshes)a.mesh.visible=a.data.active,a.data.active&&(a.mesh.rotation.y+=i*2.2,a.mesh.rotation.x+=i*1.1,a.mesh.position.y=a.data.pos.y+Math.sin(s*3.5+a.data.s*10)*.2);for(let a of this.sparkPool)a.life>0&&(a.life-=i,a.mesh.position.x+=a.vx*i,a.mesh.position.y+=a.vy*i,a.mesh.position.z+=a.vz*i,a.vy-=14*i,a.life<=0&&(a.mesh.visible=!1));for(let a of this.skidPool)a.life>0&&(a.life-=i,a.life<=0&&(a.mesh.visible=!1));if(this._syncDynamicEntities(n),t){let a=t.moveYaw!==void 0?t.moveYaw:t.yaw,o=t.yaw-a;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;let l=a+o*.32,c=Math.sin(l),h=Math.cos(l),d=7.4,p=3.6,m=new T(t.pos.x-c*d,t.pos.y+p,t.pos.z-h*d),f=new T(t.pos.x+c*6,t.pos.y+1.2,t.pos.z+h*6);this.camPos.lerp(m,Math.min(1,i*10)),this.camLook.lerp(f,Math.min(1,i*14)),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLook);let _=t.nitroTimer>0?74:t.miniTurboTimer>0||t.boostPadTimer>0?68:62;this.currentFov=pt.lerp(this.currentFov,_,Math.min(1,i*8)),Math.abs(this.camera.fov-this.currentFov)>.05&&(this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix())}this.renderer.render(this.scene,this.camera)}_syncDynamicEntities(e){if(!e)return;let t=new Set(e.hazards.map(i=>i.id));for(let[i,s]of this.hazardMeshes.entries())t.has(i)||(this.scene.remove(s),this.hazardMeshes.delete(i));for(let i of e.hazards)if(!this.hazardMeshes.has(i.id)){let s=new ce(new Vt(.55,.9,8),new je({color:16436245}));s.position.copy(i.pos),this.scene.add(s),this.hazardMeshes.set(i.id,s)}let n=new Set(e.projectiles.map(i=>i.id));for(let[i,s]of this.projectileMeshes.entries())n.has(i)||(this.scene.remove(s),this.projectileMeshes.delete(i));for(let i of e.projectiles){let s=this.projectileMeshes.get(i.id);if(!s){let a=new Vt(.45,1.4,8);a.rotateX(Math.PI/2),s=new ce(a,new Ze({color:15680580})),this.scene.add(s),this.projectileMeshes.set(i.id,s)}s.position.copy(i.pos),s.rotation.y=i.yaw}}};var Bd="https://playground-e67f0-default-rtdb.asia-southeast1.firebasedatabase.app";function Hd(){let r=[window.TOWER_RTDB_URL,window.firebaseConfig&&window.firebaseConfig.databaseURL,(()=>{try{return localStorage.getItem("tower_rtdb_url")||""}catch{return""}})(),Bd];for(let e of r)if(typeof e=="string"&&/^https:\/\/.+\.firebaseio\.com|^https:\/\/.+\.firebasedatabase\.app/i.test(e.trim()))return e.trim().replace(/\/+$/,"");return""}var Zs=class{constructor(){this.rtdbUrl=Hd(),this.isRtdbReady=!!this.rtdbUrl,this.roomCode="",this.playerId="",this.isHost=!1,this.roomData=null,this.pollTimer=null,this.raceSyncTimer=null,this.racePollTimer=null,this.onRoomUpdate=null,this.onRemoteRaceUpdate=null,this._pushBusy=!1,this._pollBusy=!1,this.bc=null;try{typeof BroadcastChannel<"u"&&(this.bc=new BroadcastChannel("tower_kart_rooms_v1"),this.bc.onmessage=e=>{let t=e&&e.data;!t||!this.roomCode||t.roomCode!==this.roomCode||(t.type==="ROOM_STATE"&&t.roomData?(this.roomData=t.roomData,this.onRoomUpdate&&this.onRoomUpdate(this.roomData)):t.type==="RACE_STATE"&&this.onRemoteRaceUpdate&&this.onRemoteRaceUpdate({players:t.players||null,ai:t.ai||null}))})}catch{}}genRoomCode(){return String(Math.floor(1e5+Math.random()*9e5))}async _rtdbPut(e,t){if(!this.rtdbUrl)return null;let n=await fetch(`${this.rtdbUrl}/${e}.json`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(!n.ok)throw new Error(`RTDB PUT ${n.status}`);return n.json()}async _rtdbPatch(e,t){if(!this.rtdbUrl)return null;let n=await fetch(`${this.rtdbUrl}/${e}.json`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(!n.ok)throw new Error(`RTDB PATCH ${n.status}`);return n.json()}async _rtdbGet(e){if(!this.rtdbUrl)return null;let t=await fetch(`${this.rtdbUrl}/${e}.json`);return t.ok?t.json():null}async createRoom({hostId:e,hostName:t,kartId:n="formula",trackId:i,mode:s,entryFee:a,aiCount:o=0}){this.cleanup();let l=this.genRoomCode();this.roomCode=l,this.playerId=e,this.isHost=!0;let c=Date.now();if(this.roomData={code:l,hostId:e,trackId:i,mode:s,entryFee:a,status:"waiting",aiCount:o,createdAt:c,updatedAt:c,players:{[e]:{id:e,name:t,kartId:n,ready:!0,isHost:!0,joinedAt:c}}},this.isRtdbReady)try{await this._rtdbPut(`kartRooms/${l}`,this.roomData),this._startPolling()}catch{this.isRtdbReady=!1}return this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData),this.roomData}async joinRoom(e,{playerId:t,playerName:n,kartId:i="formula"}){let s=String(e||"").trim();if(!/^\d{6}$/.test(s))return{ok:!1,error:"\u8ACB\u8F38\u5165 6 \u4F4D\u6578\u623F\u865F"};if(this.cleanup(),this.roomCode=s,this.playerId=t,this.isHost=!1,this.isRtdbReady)try{let o=await this._rtdbGet(`kartRooms/${s}`);if(!o||!o.code)return{ok:!1,error:"\u627E\u4E0D\u5230\u8A72\u623F\u9593\u6216\u5DF2\u7D50\u675F"};let l=o.players||{};if(!l[t]&&Object.keys(l).length>=10)return{ok:!1,error:"\u623F\u9593\u5DF2\u6EFF\uFF08\u4E0A\u9650 10 \u4EBA\uFF09"};let c=Date.now(),h={id:t,name:n,kartId:i,ready:!0,isHost:!1,joinedAt:c};return await this._rtdbPut(`kartRooms/${s}/players/${t}`,h),o.players=o.players||{},o.players[t]=h,this.roomData=o,this._startPolling(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData),{ok:!0,room:this.roomData}}catch{return{ok:!1,error:"\u9023\u7DDA\u5931\u6557\uFF0C\u5DF2\u5207\u63DB\u55AE\u4EBA AI \u6A21\u5F0F"}}let a=Date.now();return this.isHost=!0,this.roomData={code:s,hostId:t,trackId:"coral",mode:"speed",entryFee:0,status:"waiting",aiCount:0,createdAt:a,updatedAt:a,players:{[t]:{id:t,name:n,ready:!0,isHost:!0,joinedAt:a}}},this.onRoomUpdate&&this.onRoomUpdate(this.roomData),{ok:!0,room:this.roomData,fallbackSolo:!0}}async updateRoomConfig(e){if(this.roomData){if(Object.assign(this.roomData,e,{updatedAt:Date.now()}),this.isRtdbReady&&this.roomCode)try{await this._rtdbPatch(`kartRooms/${this.roomCode}`,e)}catch{}this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData)}}async updatePlayerKart(e){if(!(!this.roomData||!this.playerId)){if(this.roomData.players&&this.roomData.players[this.playerId]&&(this.roomData.players[this.playerId].kartId=e),this.isRtdbReady&&this.roomCode)try{await this._rtdbPatch(`kartRooms/${this.roomCode}/players/${this.playerId}`,{kartId:e})}catch{}this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData)}}async fillAI(e=9){await this.updateRoomConfig({aiCount:Math.max(0,Math.min(9,e))})}async startRace(){if(this.isRtdbReady&&this.roomCode)try{await this._rtdbPut(`kartRooms/${this.roomCode}/raceState`,null),await this._rtdbPut(`kartRooms/${this.roomCode}/aiState`,null)}catch{}await this.updateRoomConfig({status:"racing",startedAt:Date.now()})}async resetRoomToWaiting(){this.stopRaceSync(),this.roomData&&await this.updateRoomConfig({status:"waiting"})}startRaceSync(e,t){if(this.stopRaceSync(),this.onRemoteRaceUpdate=t,!this.roomCode||!this.playerId)return;this._ssePlayers={},this._sseAi={};let n=!1,i=(l,c,h,d)=>{let p=String(c||"/").replace(/^\/+|\/+$/g,"");if(!p){d&&h&&typeof h=="object"?Object.assign(l,h):(Object.keys(l).forEach(_=>delete l[_]),h&&typeof h=="object"&&Object.assign(l,h));return}let m=p.split("/"),f=m[0];m.length===1?h===null?delete l[f]:d&&h&&typeof h=="object"&&l[f]&&typeof l[f]=="object"?Object.assign(l[f],h):l[f]=h:m.length>=2&&((!l[f]||typeof l[f]!="object")&&(l[f]={}),h===null?delete l[f][m[1]]:l[f][m[1]]=h)},s=(l,c,h)=>{if(typeof EventSource>"u"||!this.isRtdbReady)return null;try{let d=new EventSource(`${this.rtdbUrl}/kartRooms/${this.roomCode}/${l}.json`),p=(m,f)=>{try{let _=JSON.parse(m.data);if(!_||typeof _!="object")return;i(c,_.path,_.data,f),n=!0,this.onRemoteRaceUpdate&&this.onRemoteRaceUpdate(h?{players:null,ai:c}:{players:c,ai:null})}catch{}};return d.addEventListener("put",m=>p(m,!1)),d.addEventListener("patch",m=>p(m,!0)),d.onerror=()=>{n=!1},d}catch{return null}};this.isRtdbReady&&(this._raceEs=s("raceState",this._ssePlayers,!1),this.isHost||(this._aiEs=s("aiState",this._sseAi,!0)));let a=async()=>{if(!this.roomCode||!this.playerId||this._pushBusy)return;let l=e?e():null;if(l){if(this.bc)try{this.bc.postMessage({type:"RACE_STATE",roomCode:this.roomCode,players:{[this.playerId]:l.player},ai:this.isHost&&l.ai?l.ai:null})}catch{}if(this.isRtdbReady){this._pushBusy=!0;try{await this._rtdbPut(`kartRooms/${this.roomCode}/raceState/${this.playerId}`,l.player),this.isHost&&l.ai&&await this._rtdbPut(`kartRooms/${this.roomCode}/aiState`,l.ai)}catch{}finally{this._pushBusy=!1}}}},o=async()=>{if(!(!this.roomCode||!this.isRtdbReady||this._pollBusy||n)){this._pollBusy=!0;try{let[l,c]=await Promise.all([this._rtdbGet(`kartRooms/${this.roomCode}/raceState`),this.isHost?Promise.resolve(null):this._rtdbGet(`kartRooms/${this.roomCode}/aiState`)]);this.onRemoteRaceUpdate&&(l||c)&&this.onRemoteRaceUpdate({players:l||null,ai:c||null})}catch{}finally{this._pollBusy=!1}}};this.raceSyncTimer=setInterval(a,65),this.isRtdbReady&&(this.racePollTimer=setInterval(o,350))}stopRaceSync(){if(this._raceEs){try{this._raceEs.close()}catch{}this._raceEs=null}if(this._aiEs){try{this._aiEs.close()}catch{}this._aiEs=null}this.raceSyncTimer&&(clearInterval(this.raceSyncTimer),this.raceSyncTimer=null),this.racePollTimer&&(clearInterval(this.racePollTimer),this.racePollTimer=null),this.onRemoteRaceUpdate=null,this._pushBusy=!1,this._pollBusy=!1}async leaveRoom(){let e=this.roomCode,t=this.playerId;if(this.isRtdbReady&&e&&t)try{await this._rtdbPut(`kartRooms/${e}/players/${t}`,null)}catch{}this.cleanup()}_broadcastLocal(){if(this.bc&&this.roomData)try{this.bc.postMessage({type:"ROOM_STATE",roomCode:this.roomCode,roomData:this.roomData})}catch{}}_startPolling(){this.pollTimer&&clearInterval(this.pollTimer),!(!this.isRtdbReady||!this.roomCode)&&(this.pollTimer=setInterval(async()=>{if(this.roomCode)try{let e=await this._rtdbGet(`kartRooms/${this.roomCode}`);e&&(this.roomData=e,this.onRoomUpdate&&this.onRoomUpdate(this.roomData))}catch{}},1500))}cleanup(){this.stopRaceSync(),this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null),this.roomCode="",this.playerId="",this.isHost=!1,this.roomData=null}};var Vo=class{constructor(){this.ctx=null;try{this.muted=localStorage.getItem("tower_kart_muted")==="1"}catch{this.muted=!1}}ensureCtx(){if(this.muted)return null;if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}setMuted(e){this.muted=!!e;try{localStorage.setItem("tower_kart_muted",this.muted?"1":"0")}catch{}}tone(e,t=.08,n="sine",i=.12,s=0,a=null){let o=this.ensureCtx();if(!o)return;let l=o.currentTime+s,c=o.createOscillator(),h=o.createGain();c.type=n,c.frequency.setValueAtTime(e,l),a!==null&&c.frequency.exponentialRampToValueAtTime(Math.max(20,a),l+t),h.gain.setValueAtTime(i,l),h.gain.exponentialRampToValueAtTime(.001,l+t),c.connect(h),h.connect(o.destination),c.start(l),c.stop(l+t+.02)}countdown(e=!1){e?this.tone(880,.28,"triangle",.18,0,1174):this.tone(440,.14,"sine",.14)}driftTick(){this.tone(240+Math.random()*80,.04,"sawtooth",.03)}miniTurbo(){this.tone(360,.18,"sawtooth",.12,0,720),this.tone(540,.14,"triangle",.1,.03,960)}nitro(){this.tone(280,.35,"sawtooth",.14,0,920),this.tone(420,.35,"triangle",.12,.04,1280)}boostPad(){this.tone(520,.2,"triangle",.14,0,1040)}itemPickup(){this.tone(587,.07,"sine",.12,0),this.tone(880,.12,"sine",.12,.06)}itemUse(){this.tone(660,.1,"triangle",.12,0,440)}hit(){this.tone(180,.25,"sawtooth",.16,0,65)}shieldBlock(){this.tone(740,.12,"sine",.14,0,1100)}lap(){this.tone(523,.1,"triangle",.14,0),this.tone(659,.1,"triangle",.14,.08),this.tone(784,.18,"triangle",.16,.16)}finish(e=1){e===1?[523,659,784,1046].forEach((t,n)=>{this.tone(t,.22,"triangle",.15,n*.09)}):[440,523,659].forEach((t,n)=>{this.tone(t,.18,"sine",.12,n*.1)})}},st=new Vo;(function(){"use strict";function r(N,U=""){try{return localStorage.getItem(N)||U}catch{return U}}function e(N,U){try{localStorage.setItem(N,U)}catch{}}function t(){let N=new Date;return`${String(N.getHours()).padStart(2,"0")}:${String(N.getMinutes()).padStart(2,"0")}`}function n(N){let U=Math.max(0,Math.floor(N)),ee=Math.floor(U/6e4),pe=Math.floor(U%6e4/1e3),Re=Math.floor(U%1e3/10);return`${String(ee).padStart(2,"0")}:${String(pe).padStart(2,"0")}.${String(Re).padStart(2,"0")}`}function i(N){return N===1?"1st":N===2?"2nd":N===3?"3rd":`${N}th`}let s={id:r("tower_guest_id","")||`guest_${Math.random().toString(36).slice(2,8)}`,towerPlayerId:r("tower_active_auth_id",""),isAuthenticated:!1,nickname:"\u9B3C\u5CF6\u8ECA\u624B",coins:500,logs:[],ownedKarts:["formula"]};e("tower_guest_id",s.id);function a(){return s.towerPlayerId?`tower_profile_mirror_v1_${s.towerPlayerId}`:`tower_guest_mirror_v1_${s.id}`}function o(N){let U=Lt(N);return U.price<=0?!0:Array.isArray(s.ownedKarts)&&s.ownedKarts.includes(U.id)}function l(N){let U=new Set(["formula"]);Array.isArray(N)&&N.forEach(ee=>{typeof ee=="string"&&ee.startsWith("kart_")&&U.add(ee.slice(5))}),s.ownedKarts=Array.from(U)}function c(){try{let N=r(a(),"");if(N){let U=JSON.parse(N);U.nickname&&(s.nickname=String(U.nickname).slice(0,12)),Number.isFinite(Number(U.coins))&&(s.coins=Math.max(0,Math.round(Number(U.coins)))),Array.isArray(U.logs)&&(s.logs=U.logs.slice(0,30)),Array.isArray(U.ownedKarts)&&(s.ownedKarts=Array.from(new Set(["formula",...U.ownedKarts])))}}catch{}I(),z()}function h(){e(a(),JSON.stringify({nickname:s.nickname,coins:s.coins,logs:s.logs.slice(0,30),ownedKarts:s.ownedKarts}))}function d(N=!0){h(),I();try{window.parent&&window.parent!==window&&window.parent.postMessage({type:"TOWER_CHILD_PROFILE_SYNC",coins:s.coins,nickname:s.nickname,logs:s.logs,persistCloud:N,fromAuth:s.isAuthenticated,expectedPlayerId:s.towerPlayerId||""},"*")}catch{}}function p(N,U){let ee=Math.round(Number(N)||0);s.coins=Math.max(0,s.coins+ee),s.logs.unshift({floor:"5F",reason:U,delta:ee,time:t()}),s.logs=s.logs.slice(0,30),d(!0)}function m(N){try{if(window.parent&&window.parent!==window)return window.parent.postMessage(N,"*"),!0}catch{}return!1}function f(N="lobby",U="",ee=0){m({type:"TOWER_CHILD_PRESENCE_UPDATE",floor:"5F",gameName:"\u9B3C\u5CF6\u5361\u4E01\u8ECA",status:N,roomCode:U,entryFee:ee})}let _=10,u={view:"lobby",trackId:"coral",mode:"speed",kartId:Lt(r("tower_kart_selected_id","formula")).id,entryFee:0,aiCount:0,autoMiniTurbo:r("tower_kart_auto_mt","0")==="1"},v=new Zs,y=null,g=null,E=0,M={left:!1,right:!1,touchSteer:0,drift:!1,brake:!1};function b(){if(M.touchSteer!==0)return M.touchSteer;let N=0;return M.left&&(N-=1),M.right&&(N+=1),N}let x=N=>document.getElementById(N),L=null;function S(N){let U=x("kartToast");U&&(U.textContent=N,U.classList.add("show"),L&&clearTimeout(L),L=setTimeout(()=>U.classList.remove("show"),2e3))}function I(){let N=x("lobbyCoinValue"),U=x("lobbyNickValue");N&&(N.textContent=String(s.coins)),U&&(U.textContent=s.nickname||"\u9B3C\u5CF6\u8ECA\u624B")}function D(){let N=x("rtdbStatusBadge");N&&(v.isRtdbReady?(N.textContent="\u{1F310} \u96F2\u7AEF\u9023\u7DDA\u623F\u9593\u5C31\u7DD2",N.className="rtdb-badge online"):(N.textContent="\u{1F916} \u55AE\u4EBA / AI \u6A21\u5F0F\uFF08RTDB \u672A\u8A2D\u5B9A\uFF09",N.className="rtdb-badge fallback"))}let C={kart:"kartPickerModal",track:"trackPickerModal",mode:"modePickerModal",bet:"betPickerModal",join:"joinRoomModal"};function O(){let N=Lt(u.kartId),U=Fn[u.trackId]||Fn.coral;x("summaryKartName")&&(x("summaryKartName").textContent=`${N.icon} ${N.name}`),x("summaryTrackName")&&(x("summaryTrackName").textContent=U.name),x("summaryModeName")&&(x("summaryModeName").textContent=u.mode==="item"?"\u{1F381} \u9053\u5177\u8CFD":"\u26A1 \u7AF6\u901F\u8CFD"),x("summaryFeeName")&&(x("summaryFeeName").textContent=u.entryFee>0?`\u{1FA99} ${u.entryFee}`:"\u514D\u8CBB\u7DF4\u8ECA")}function V(N){if((N==="track"||N==="mode"||N==="bet")&&v.roomData&&!v.isHost){S("\u26A0\uFE0F \u50C5\u623F\u4E3B\u53EF\u8ABF\u6574\u8CFD\u9053\u3001\u6A21\u5F0F\u8207\u8CED\u91D1");return}let U=C[N];if(!U)return;let ee=x(U);ee&&(ee.classList.add("open"),N==="track"&&requestAnimationFrame(()=>Qi()))}function Q(N){if(!N){Object.values(C).forEach(ee=>x(ee)?.classList.remove("open"));return}let U=C[N];U&&x(U)?.classList.remove("open")}function de(){document.querySelectorAll("[data-track]").forEach(N=>{N.classList.toggle("active",N.getAttribute("data-track")===u.trackId)}),document.querySelectorAll("[data-mode]").forEach(N=>{N.classList.toggle("active",N.getAttribute("data-mode")===u.mode)}),document.querySelectorAll("[data-fee]").forEach(N=>{N.classList.toggle("active",Number(N.getAttribute("data-fee"))===u.entryFee)})}let K=new Map,X=null,$=null,W=null;function te(N,U,ee){let pe=Lt(N),Re=U!==void 0?U:pe.color,w=ee!==void 0?ee:pe.accent,F=`${pe.id}_${Re}_${w}`;if(K.has(F))return K.get(F);try{if(!X){let oe=document.createElement("canvas");oe.width=240,oe.height=144,X=new Bn({canvas:oe,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),X.setPixelRatio(1),X.setSize(240,144,!1),X.setClearColor(0,0),$=new si,$.add(new wr(16777215,.98));let ve=new ln(14742270,1.5);ve.position.set(4,7,5),$.add(ve);let me=new ln(3718648,.9);me.position.set(-5,3,-4),$.add(me),W=new gt(34,240/144,.1,40),W.position.set(2.3,1.45,2.7),W.lookAt(0,.45,0)}let B=Cr(pe.id,Re,w),G=B&&B.root?B.root:B;G.rotation.y=Math.PI*.24,$.add(G),X.clear(),X.render($,W);let q=X.domElement.toDataURL("image/png");return $.remove(G),K.set(F,q),q}catch{return K.set(F,""),""}}function fe(N,U,ee){let pe=te(N.id,U,ee);return pe?`<img class="paddock-kart-img" src="${pe}" alt="${Le(N.name)}" />`:`<span class="paddock-kart-ico">${N.icon}</span>`}function P(){if(!v.roomData){x("roomCodeDisplay")&&(x("roomCodeDisplay").textContent="------"),x("roomCountBadge")&&(x("roomCountBadge").textContent="\u958B\u623F\u4E2D..."),O();return}let N=v.roomData;N.trackId&&Fn[N.trackId]&&(u.trackId=N.trackId),N.mode&&(u.mode=N.mode==="item"?"item":"speed"),N.entryFee!==void 0&&(u.entryFee=Number(N.entryFee)||0),N.aiCount!==void 0&&(u.aiCount=Math.max(0,Math.min(_-1,Number(N.aiCount)||0))),de(),O(),x("roomCodeDisplay")&&(x("roomCodeDisplay").textContent=N.code);let U=s.towerPlayerId||s.id,ee=x("roomPlayersList"),pe=Object.values(N.players||{}).sort((me,be)=>{let xe=Number(me.joinedAt||0)-Number(be.joinedAt||0);return xe!==0?xe:String(me.id||"").localeCompare(String(be.id||""))}),Re=Math.max(0,Math.min(_-pe.length,Number(N.aiCount)||0)),w=Math.min(_,pe.length+Re),F=x("roomCountBadge");F&&(F.textContent=`\u771F\u4EBA ${pe.length} \xB7 AI ${Re} \xB7 \u5171 ${w}/${_} \u5E2D`);let B=1,G=pe.slice(0,_).map(me=>{let be=Lt(me.kartId||"formula"),xe=String(me.id)===String(U),ge=me.isHost?'<span class="slot-tag host">\u{1F451} \u623F\u4E3B</span>':'<span class="slot-tag ready">\u2705 \u5C31\u7DD2</span>';return`
        <div class="paddock-card player${xe?" is-me":""}">
          <div class="paddock-top">
            <span class="seat-num">P${B++}</span>
            ${ge}
          </div>
          <div class="paddock-kart">
            ${fe(be)}
            <span class="paddock-kart-name">${be.name}</span>
          </div>
          <div class="paddock-driver">${xe?"\u2B50 ":""}${Le(me.name||"\u9B3C\u5CF6\u8ECA\u624B")}</div>
        </div>
      `}).join("");for(let me=0;me<Re;me++){let be=pi[me%pi.length],xe=Lt(be.kartId);G+=`
        <div class="paddock-card ai">
          <div class="paddock-top">
            <span class="seat-num">P${B++}</span>
            <span class="slot-tag ai">\u{1F916} AI</span>
          </div>
          <div class="paddock-kart">
            ${fe(xe,be.color,be.accent)}
            <span class="paddock-kart-name">${xe.name}</span>
          </div>
          <div class="paddock-driver">${Le(be.name)}</div>
        </div>
      `}for(;B<=_;)G+=`
        <button type="button" class="paddock-card empty" onclick="KartApp.openInviteModal()">
          <span class="seat-num">P${B++}</span>
          <span>\uFF0B \u9080\u8ACB\u5CF6\u53CB</span>
        </button>
      `;ee.innerHTML=G;let q=x("btnFillAI"),oe=x("btnStartRoomRace"),ve=x("roomGuestWaitHint");q&&(q.style.display=v.isHost?"":"none"),oe&&(oe.style.display=v.isHost?"":"none"),ve&&(ve.style.display=v.isHost?"none":"")}v.onRoomUpdate=N=>{P(),N&&N.status==="racing"&&u.view!=="race"&&Ce({trackId:N.trackId||u.trackId,mode:N.mode||u.mode,entryFee:Number(N.entryFee)||0,aiCount:Number(N.aiCount)||0,roomCode:N.code})};function A(){v.roomData&&v.isHost&&v.updateRoomConfig({trackId:u.trackId,mode:u.mode,entryFee:u.entryFee,aiCount:u.aiCount})}function j(N){u.trackId=Fn[N]?N:"coral",de(),O(),A(),Q("track")}function ae(N){u.mode=N==="item"?"item":"speed",de(),O(),A(),Q("mode")}function H(N){let U=[0,50,200].includes(Number(N))?Number(N):0;if(U>0&&s.coins<U){S(`\u26A0\uFE0F \u7A7A\u5CF6\u91D1\u5E63\u4E0D\u8DB3\uFF08\u9700\u8981 ${U} \u{1FA99}\uFF0C\u76EE\u524D ${s.coins} \u{1FA99}\uFF09`);return}u.entryFee=U,de(),O(),A()}function ie(N){u.aiCount=Math.max(0,Math.min(_-1,Number(N)||0)),de(),O(),A()}function z(){o(u.kartId)||(u.kartId="formula",e("tower_kart_selected_id","formula")),document.querySelectorAll("[data-kart]").forEach(N=>{let U=N.getAttribute("data-kart"),ee=Lt(U),pe=o(U),Re=pe&&U===u.kartId;N.classList.toggle("active",Re),N.classList.toggle("locked",!pe);let w=N.querySelector(".kart-price-badge");w||(w=document.createElement("div"),w.className="kart-price-badge",N.appendChild(w)),pe?Re?(w.textContent="\u2705 \u99D5\u99DB\u4E2D",w.className="kart-price-badge equipped"):(w.textContent="\u5DF2\u64C1\u6709",w.className="kart-price-badge owned"):(w.textContent=`\u{1F512} \u{1F4B0}${ee.price.toLocaleString()}`,w.className="kart-price-badge locked")}),$i(u.kartId)}function k(N){let U=Lt(N);if(!o(U.id)){if(s.coins<U.price){S(`\u26A0\uFE0F \u7A7A\u5CF6\u91D1\u5E63\u4E0D\u8DB3\uFF08\u89E3\u9396\u300C${U.name}\u300D\u9700\u8981 \u{1F4B0}${U.price.toLocaleString()}\uFF0C\u76EE\u524D \u{1F4B0}${s.coins.toLocaleString()}\uFF09`);return}if(!window.confirm(`\u662F\u5426\u82B1\u8CBB \u{1F4B0}${U.price.toLocaleString()} \u8CFC\u8CB7\u300C${U.icon} ${U.name}\u300D\uFF1F`))return;!!(window.parent&&window.parent!==window)?(window.parent.postMessage({type:"TOWER_UNLOCK_KART",kartId:U.id,price:U.price,name:U.name},"*"),s.coins=Math.max(0,s.coins-U.price),s.ownedKarts=Array.from(new Set([...s.ownedKarts,U.id])),u.kartId=U.id,e("tower_kart_selected_id",u.kartId),h(),I(),z(),O(),v.roomData&&v.updatePlayerKart(u.kartId),S(`\u{1F389} \u5DF2\u8CFC\u8CB7\u4E26\u88DD\u5099\u300C${U.icon} ${U.name}\u300D\uFF01`)):(p(-U.price,`\u8CFC\u8CB7\u5361\u4E01\u8ECA\uFF1A${U.name}`),s.ownedKarts=Array.from(new Set([...s.ownedKarts,U.id])),u.kartId=U.id,e("tower_kart_selected_id",u.kartId),h(),z(),O(),v.roomData&&v.updatePlayerKart(u.kartId),S(`\u{1F389} \u5DF2\u8CFC\u8CB7\u4E26\u88DD\u5099\u300C${U.icon} ${U.name}\u300D\uFF01`)),Q("kart");return}u.kartId=U.id,e("tower_kart_selected_id",u.kartId),z(),O(),v.roomData&&v.updatePlayerKart(u.kartId),Q("kart")}function Y(N){return N>0&&s.coins<N?(S(`\u26A0\uFE0F \u7A7A\u5CF6\u91D1\u5E63\u4E0D\u8DB3\uFF08\u8CFD\u9053\u5E95\u6CE8\u9700\u8981 ${N} \u{1FA99}\uFF0C\u76EE\u524D ${s.coins} \u{1FA99}\uFF09`),!1):!0}function ne(){if(!o(u.kartId)){S("\u26A0\uFE0F \u8ACB\u5148\u89E3\u9396\u6216\u9078\u64C7\u5DF2\u64C1\u6709\u7684\u8ECA\u8F1B\uFF01");return}Y(u.entryFee)&&Ce({trackId:u.trackId,mode:u.mode,entryFee:u.entryFee,aiCount:u.aiCount})}let se=null;async function R(N=!1){if(!o(u.kartId))if(N)u.kartId="starter";else{S("\u26A0\uFE0F \u8ACB\u5148\u89E3\u9396\u6216\u9078\u64C7\u5DF2\u64C1\u6709\u7684\u8ECA\u8F1B\uFF01");return}if(!Y(u.entryFee))if(N)u.entryFee=0;else return;v.roomData&&await v.leaveRoom();let U=s.towerPlayerId||s.id;await v.createRoom({hostId:U,hostName:s.nickname||"\u9B3C\u5CF6\u8ECA\u624B",kartId:u.kartId,trackId:u.trackId,mode:u.mode,entryFee:u.entryFee,aiCount:u.aiCount}),f("waiting",v.roomCode,u.entryFee),N||S(`\u{1F388} \u5DF2\u958B\u555F\u6D6E\u7A7A\u5CF6\u8CFD\u9053\u623F ${v.roomCode}`)}async function le(){return v.roomData||se||(se=R(!0).finally(()=>{se=null})),se}async function Z(N){let U=String(N||x("joinCodeInput")?.value||"").trim();if(!U)return;u.view==="race"&&Vn(),v.roomCode&&v.roomCode!==U&&await v.leaveRoom();let ee=s.towerPlayerId||s.id,pe=await v.joinRoom(U,{playerId:ee,playerName:s.nickname||"\u9B3C\u5CF6\u8ECA\u624B",kartId:u.kartId});if(!pe.ok){S(`\u26A0\uFE0F ${pe.error}`);return}Q("join"),x("joinCodeInput")&&(x("joinCodeInput").value=""),pe.fallbackSolo?S(`\u{1F916} \u5DF2\u958B\u555F\u672C\u6A5F AI \u7DF4\u8ECA\u623F ${U}`):S(`\u{1F388} \u5DF2\u767B\u5CF6\u52A0\u5165\u8CFD\u9053\u623F ${U}`)}async function J(){await v.leaveRoom(),P(),f("lobby","",0)}function ue(){let N=v.roomCode||x("roomCodeDisplay")?.textContent||"";if(!(!N||N==="000000"))try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(N);else{let U=document.createElement("textarea");U.value=N,document.body.appendChild(U),U.select(),document.execCommand("copy"),U.remove()}S(`\u{1F4CB} \u5DF2\u8907\u88FD\u623F\u865F ${N}\uFF01\u5FEB\u50B3\u7D66\u597D\u53CB\u5427`)}catch{S(`\u{1F388} \u623F\u865F\uFF1A${N}`)}}let ye=[],Me=new Map,Se=null;function Le(N){return String(N??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Te(){let N=x("inviteModal"),U=x("kartInviteFriendsContainer"),ee=x("kartInviteRoomCode");if(ee&&(ee.textContent=v.roomCode||"------"),N&&N.classList.add("open"),!!U){if(!s.isAuthenticated){U.innerHTML=`
        <div style="font-size:0.84rem;color:#fde68a;background:rgba(245,158,11,0.14);border:1px solid rgba(251,191,36,0.4);border-radius:12px;padding:12px;line-height:1.55;">
          <p style="margin:0 0 8px;">\u{1F512} \u767B\u5165\u300C\u7A7A\u5CF6\u901A\u884C\u8B49\u300D\u5F8C\uFF0C\u5373\u53EF\u76F4\u63A5\u5411\u7DDA\u4E0A\u5CF6\u53CB\u767C\u9001\u300C\u{1F388} \u79D2\u767B\u5CF6\u300D\u5373\u6642\u5C0D\u6230\u9080\u8ACB\uFF01</p>
          <p style="margin:0;color:#cbd5e1;font-size:0.78rem;">\uFF08\u65C5\u4EBA\u8A2A\u5BA2\u4ECD\u53EF\u9EDE\u4E0A\u65B9\u300C\u{1F4CB} \u8907\u88FD\u623F\u865F\u300D\u50B3\u7D66\u670B\u53CB\u8F38\u5165\u52A0\u5165\uFF09</p>
        </div>`;return}U.innerHTML='<div style="font-size:0.84rem;color:#94a3b8;text-align:center;padding:14px;">\u8F09\u5165\u7A7A\u5CF6\u597D\u53CB\u4E2D...</div>',m({type:"TOWER_REQUEST_FRIENDS_STATUS"})||(U.innerHTML='<div style="font-size:0.84rem;color:#cbd5e1;text-align:center;padding:14px;">\u8ACB\u5F9E\u300C\u{1F388} \u904A\u6232\u4E16\u754C\u5927\u6A13\u300D\u9032\u5165 5F \u9B3C\u5CF6\u5361\u4E01\u8ECA\u4EE5\u8B80\u53D6\u7A7A\u5CF6\u597D\u53CB\u5217\u8868\uFF0C\u6216\u76F4\u63A5\u8907\u88FD\u4E0A\u65B9 6 \u78BC\u623F\u865F\u50B3\u7D66\u670B\u53CB\uFF01</div>')}}function we(){x("inviteModal")?.classList.remove("open")}function Oe(){let N=x("kartInviteFriendsContainer");if(!N||!s.isAuthenticated)return;if(!ye.length){N.innerHTML='<div style="font-size:0.84rem;color:#cbd5e1;text-align:center;padding:14px;">\u76EE\u524D\u5C1A\u7121\u7A7A\u5CF6\u597D\u53CB\uFF01\u53EF\u56DE\u300C\u{1F388} \u7A7A\u5CF6\u5EE3\u5834 \u2192 \u{1F465} \u597D\u53CB\u300D\u65B0\u589E\u3002</div>';return}let U=Date.now(),ee=ye.slice().sort((F,B)=>{let G=F.presence&&F.presence.status!=="offline"&&U-Number(F.presence.updatedAt||0)<75e3;return(B.presence&&B.presence.status!=="offline"&&U-Number(B.presence.updatedAt||0)<75e3?1:0)-(G?1:0)}),pe=!1,Re=`
      <div style="display:flex;align-items:center;justify-content:space-between;font-size:0.74rem;color:#94a3b8;padding:0 2px 4px;">
        <span>\u9EDE\u64CA\u300C\u{1F388} \u9080\u8ACB\u767B\u5CF6\u300D\uFF0C\u5C0D\u65B9\u756B\u9762\u5C07\u7ACB\u5373\u98C4\u51FA\u901A\u77E5</span>
        <button type="button" style="border:none;background:transparent;color:#38bdf8;font-weight:800;font-size:0.76rem;cursor:pointer;" onclick="KartApp.openInviteModal()">\u{1F504} \u91CD\u65B0\u6574\u7406</button>
      </div>`,w=ee.map(F=>{let B=String(F.accountId||"").trim(),G=F.nickname||B,q=F.presence||{},oe=!!(q&&q.status!=="offline"&&q.updatedAt&&U-Number(q.updatedAt)<75e3),ve=oe&&q.status==="waiting"&&String(q.roomCode||"")===String(v.roomCode||""),me=q.floor==="5F"?"\u9B3C\u5CF6\u5361\u4E01\u8ECA":q.floor==="4F"?"\u6578\u7368\u53E4\u5CF6":q.floor==="3F"?"\u9F8D\u9580\u7A7A\u5CF6":q.floor==="2F"?"\u62C9\u5BC6\u6D6E\u7A7A\u5CF6":q.floor==="1F"?"\u6C42\u751F\u71DF\u5730":"\u7A7A\u5CF6\u5EE3\u5834",be=oe?ve?`\u{1F7E2} \u5DF2\u5728\u672C\u8CFD\u9053\u623F (${v.roomCode})`:q.status==="playing"?`\u{1F3AE} ${me} \u5C0D\u6230\u9032\u884C\u4E2D`:q.status==="waiting"&&q.roomCode?`\u{1F7E2} ${me} \u7B49\u5F85\u5BA4 (\u623F\u865F ${q.roomCode})`:`\u{1F7E2} \u6F2B\u904A\u65BC ${q.gameName==="\u904A\u6232\u4E16\u754C\u5927\u6A13"?"\u7A7A\u5CF6\u5EE3\u5834":q.gameName||me}`:"\u26AB \u96E2\u7DDA\uFF08\u4ECD\u53EF\u634E\u51FA\u9080\u8ACB\uFF09",xe=`${v.roomCode}_${B}`,ge=Number(Me.get(xe)||0),Ee=ge>0?8e3-(U-ge):0,Ue=Ee>0,Ae=ge>0;Ue&&(pe=!0);let Pe="";return ve?Pe='<button type="button" class="btn-secondary btn-xs" disabled>\u{1F3DD}\uFE0F \u540C\u623F\u4E2D</button>':Ue?Pe=`<button type="button" class="btn-secondary btn-xs" style="color:#34d399;border-color:rgba(52,211,153,0.45);" disabled>\u2705 \u5DF2\u9001\u51FA (${Math.ceil(Ee/1e3)}s)</button>`:Ae?Pe=`<button type="button" class="btn-invite btn-xs" style="background:linear-gradient(135deg,#f59e0b,#eab308);color:#1e293b;" onclick="KartApp.inviteFriend('${Le(B)}', '${Le(G)}')">\u{1F501} \u518D\u6B21\u53EC\u559A</button>`:Pe=`<button type="button" class="btn-invite btn-xs" onclick="KartApp.inviteFriend('${Le(B)}', '${Le(G)}')">\u{1F388} \u9080\u8ACB\u767B\u5CF6</button>`,`
        <div class="friend-invite-row">
          <div style="min-width:0;">
            <div style="font-weight:800;font-size:0.86rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Le(G)} <small style="color:#94a3b8;">(${Le(B)})</small></div>
            <div style="font-size:0.74rem;color:${oe?"#6ee7b7":"#94a3b8"};">${Le(be)}</div>
          </div>
          ${Pe}
        </div>
      `}).join("");N.innerHTML=Re+w,pe&&!Se&&(Se=setTimeout(()=>{Se=null,x("inviteModal")?.classList.contains("open")&&Oe()},1e3))}function ot(N,U){if(!v.roomCode)return;let ee=`${v.roomCode}_${N}`,pe=Number(Me.get(ee)||0),Re=pe>0;pe>0&&Date.now()-pe<8e3||(Me.set(ee,Date.now()),Oe(),m({type:"TOWER_SEND_ROOM_INVITE",targetId:N,floor:"5F",gameName:"\u9B3C\u5CF6\u5361\u4E01\u8ECA",roomCode:v.roomCode,entryFee:Number(v.roomData?.entryFee)||0}),S(Re?`\u{1F501} \u5DF2\u518D\u6B21\u53EC\u559A\u300C${U}\u300D\u964D\u843D\u623F\u865F ${v.roomCode}\uFF01`:`\u{1F388} \u5DF2\u53EC\u559A\u300C${U}\u300D\u964D\u843D\u623F\u865F ${v.roomCode}\uFF01`))}function Ce({trackId:N,mode:U,entryFee:ee,aiCount:pe,roomCode:Re=""}){if(ee>0){if(!Y(ee))return;p(-ee,`\u9B3C\u5CF6\u5361\u4E01\u8ECA\u5831\u540D\u8CBB (${Fn[N]?.name||N})`)}fi=!1,Tn(),st.ensureCtx(),u.view="race",x("lobbyView").classList.remove("active"),x("raceView").classList.add("active"),x("finishModal").classList.remove("open"),x("settingsModal").classList.remove("open"),f("playing",Re,ee);let w=x("kartCanvas");y||(y=new Ys(w),window.addEventListener("resize",()=>y&&y.resize())),y.resize();let F=Bo(N);y.buildTrackScene(F,U);let B=s.towerPlayerId||s.id,G=Re&&v.roomData&&v.roomData.players?Object.values(v.roomData.players).sort((xe,ge)=>{let Ee=Number(xe.joinedAt||0)-Number(ge.joinedAt||0);return Ee!==0?Ee:String(xe.id||"").localeCompare(String(ge.id||""))}):null,q=[],oe=null;if(G&&G.length>0){let xe=G.slice(0,_),ge=Math.max(0,Math.min(_-xe.length,Number(pe)||0)),Ee=Math.min(_,xe.length+ge);xe.forEach((Ue,Ae)=>{let Pe=String(Ue.id)===String(B),nt=Lt(Pe?o(u.kartId)?u.kartId:"formula":Ue.kartId||"formula"),qe=F.getStartTransform(Ae,Ee),Xe=Rr({id:Pe?B:String(Ue.id),name:Ue.name||"\u9B3C\u5CF6\u8ECA\u624B",kartId:nt.id,isPlayer:Pe,isAI:!1,color:nt.color,accentColor:nt.accent,startTransform:qe,skill:1,mode:U});Xe.isRemote=!Pe,Xe.isRemote?(Xe._netPos=Xe.pos.clone(),Xe._netYaw=Xe.yaw,Xe._netSteer=0):oe=Xe,q.push(Xe)});for(let Ue=0;Ue<ge;Ue++){let Ae=pi[Ue%pi.length],Pe=F.getStartTransform(xe.length+Ue,Ee),nt=Rr({id:Ae.id,name:Ae.name,kartId:Ae.kartId,isPlayer:!1,isAI:!0,color:Ae.color,accentColor:Ae.accent,startTransform:Pe,skill:Ae.skill,mode:U});nt._laneOffset=Ae.lane,nt._netPos=nt.pos.clone(),nt._netYaw=nt.yaw,q.push(nt)}}if(!oe){let xe=Math.max(0,Math.min(_-1,Number(pe)||0)),ge=1+xe,Ee=Lt(o(u.kartId)?u.kartId:"formula"),Ue=F.getStartTransform(0,ge);oe=Rr({id:"player",name:s.nickname||"\u9B3C\u5CF6\u8ECA\u624B",kartId:Ee.id,isPlayer:!0,isAI:!1,color:Ee.color,accentColor:Ee.accent,startTransform:Ue,skill:1,mode:U}),q.push(oe);for(let Ae=0;Ae<xe;Ae++){let Pe=pi[Ae%pi.length],nt=F.getStartTransform(Ae+1,ge),qe=Rr({id:Pe.id,name:Pe.name,kartId:Pe.kartId,isPlayer:!1,isAI:!0,color:Pe.color,accentColor:Pe.accent,startTransform:nt,skill:Pe.skill,mode:U});qe._laneOffset=Pe.lane,q.push(qe)}}let ve=kc();if(g={track:F,mode:U,entryFee:ee,roomCode:Re,karts:q,playerKart:oe,itemMgr:ve,hasRemoteAi:!1,countdown:3.2,lastBeep:4,started:!1,finished:!1,elapsedMs:0,lastFrameMs:performance.now(),sparkAudioCd:0},Re&&v.roomCode){let xe=ge=>({x:Math.round(ge.pos.x*100)/100,y:Math.round(ge.pos.y*100)/100,z:Math.round(ge.pos.z*100)/100,yaw:Math.round(ge.yaw*1e3)/1e3,spd:Math.round(ge.speed*100)/100,str:Math.round(ge.wheelSteer*100)/100,drf:ge.isDrifting?ge.driftDir||1:0,nt:Math.round((ge.nitroTimer||0)*100)/100,sp:Math.round((ge.spinTimer||0)*100)/100,sh:Math.round((ge.shieldTimer||0)*100)/100,bb:Math.round((ge.bubbleTimer||0)*100)/100,lap:ge.lap,prog:Math.round((ge.totalProgress||0)*1e3)/1e3,fin:ge.finished?1:0,ft:Math.round(ge.finishTimeMs||0),t:Date.now()});v.startRaceSync(()=>{if(!g||u.view!=="race")return null;let ge={};if(v.isHost)for(let Ee of g.karts)Ee.isAI&&(ge[Ee.id]=xe(Ee));return{player:xe(g.playerKart),ai:v.isHost&&Object.keys(ge).length>0?ge:null}},({players:ge,ai:Ee})=>{if(!g||u.view!=="race")return;let Ue=(Ae,Pe)=>{Pe&&(Ae._netPos&&Ae._netPos.set(Number(Pe.x)||0,Number(Pe.y)||0,Number(Pe.z)||0),Ae._netYaw=Number(Pe.yaw)||0,Ae._netSteer=Number(Pe.str)||0,Ae.speed=Number(Pe.spd)||0,Ae.isDrifting=!!Pe.drf,Ae.driftDir=Number(Pe.drf)||0,Ae.nitroTimer=Number(Pe.nt)||0,Ae.spinTimer=Number(Pe.sp)||0,Ae.shieldTimer=Number(Pe.sh)||0,Ae.bubbleTimer=Number(Pe.bb)||0,Ae.lap=Number(Pe.lap)||1,Ae.totalProgress=Number(Pe.prog)||0,Ae.finished=!!Pe.fin,Ae.finishTimeMs=Number(Pe.ft)||0,Ae._netLastRxAt=performance.now(),Ae._hasNetData=!0)};if(ge)for(let Ae of g.karts)Ae.isRemote&&ge[Ae.id]&&Ue(Ae,ge[Ae.id]);if(Ee&&!v.isHost){let Ae=!1;for(let Pe of g.karts)Pe.isAI&&Ee[Pe.id]&&(Ue(Pe,Ee[Pe.id]),Ae=!0);Ae&&(g.hasRemoteAi=!0)}})}else v.stopRaceSync();let me=Math.sin(oe.yaw),be=Math.cos(oe.yaw);y.camPos.set(oe.pos.x-me*8,oe.pos.y+4,oe.pos.z-be*8),y.camLook.set(oe.pos.x+me*5,oe.pos.y+1,oe.pos.z+be*5),Sn(U),E&&cancelAnimationFrame(E),E=requestAnimationFrame(Gn)}function Be(N,U,ee){if(!(!U||!U.isPlayer))if(N==="miniTurbo")st.miniTurbo(),S("\u26A1 \u5C0F\u5674\u767C\u52D5\uFF01");else if(N==="miniTurboReady")S("\u26A1 \u9EDE\u64CA\u5C0F\u5674\u52A0\u901F\uFF01");else if(N==="nitroEarned")st.itemPickup(),S("\u{1F525} \u7372\u5F97\u6C2E\u6C23\uFF01");else if(N==="nitro")st.nitro();else if(N==="boostPad")st.boostPad();else if(N==="itemPickup"){st.itemPickup();let pe=zo[ee];pe&&S(`${pe.icon} \u7372\u5F97 ${pe.name}`)}else N==="shield"?(st.shieldBlock(),S("\u{1F6E1}\uFE0F \u8B77\u76FE\u958B\u555F\uFF01")):N==="shieldBlock"?(st.shieldBlock(),S("\u{1F6E1}\uFE0F \u8B77\u76FE\u64CB\u4E0B\u653B\u64CA\uFF01")):N==="hit"?(st.hit(),S("\u{1F4A5} \u906D\u5230\u653B\u64CA\u6253\u6ED1\uFF01")):N==="bubbleHit"?(st.hit(),S("\u{1FAE7} \u88AB\u6C34\u6CE1\u56F0\u4F4F\u4E86\uFF01")):N==="lap"?(st.lap(),S(`\u{1F3C1} \u9032\u5165\u7B2C ${U.lap} \u5708\uFF01`)):N==="finish"&&ze()}function ze(){if(!g||g.finished)return;g.finished=!0;let N=[...g.karts].sort((me,be)=>be.totalProgress-me.totalProgress);N.forEach((me,be)=>{me.rank=be+1});let U=g.playerKart.rank;st.finish(U);let ee=g.entryFee,pe=g.karts.length,Re=ee*pe,w=0,F=0,B=me=>ee>0?me===1?w:me===2?F:0:me===1?30:me===2?15:me===3?10:5;ee>0&&(F=Math.floor(Re*.3),w=Re-F);let G=B(U);G>0&&p(G,`\u9B3C\u5CF6\u5361\u4E01\u8ECA\u7B2C ${U} \u540D\u734E\u52F5`);let q=x("finishTitle"),oe=x("finishSubtitle"),ve=x("finishRankList");q.textContent=U===1?"\u{1F3C6} \u51A0\u8ECD\u885D\u7DDA\uFF01":`\u{1F3C1} \u7B2C ${U} \u540D\u5B8C\u8CFD\uFF01`,ee>0?oe.textContent=`\u7E3D\u5F69\u6C60 ${Re} \u{1FA99}\uFF0870% \u51A0\u8ECD +${w} / 30% \u4E9E\u8ECD +${F}\uFF09`+(G>0?` \xB7 \u4F60\u7372\u5F97 +${G} \u{1FA99}`:""):oe.textContent=G>0?`\u55AE\u4EBA\u7DF4\u8ECA / AI \u8CFD\u734E\u52F5 +${G} \u{1FA99}`:"\u518D\u63A5\u518D\u53B2\uFF0C\u4E0B\u6B21\u596A\u51A0\uFF01",ve.innerHTML=N.map((me,be)=>{let xe=be+1,ge=me.finished?n(me.finishTimeMs):"\u7AF6\u901F\u4E2D",Ee=B(xe),Ue=Ee>0?`<span class="f-prize">+${Ee} \u{1FA99}</span>`:"",Ae=Lt(me.kartId);return`
        <div class="finish-row ${me.isPlayer?"me":""}">
          <span class="f-rank">${i(xe)}</span>
          <span class="f-name">${me.isPlayer?"\u2B50 ":""}${Ae.icon} ${me.name}</span>
          ${Ue}
          <span class="f-time">${ge}</span>
        </div>
      `}).join(""),x("finishModal").classList.add("open"),f("lobby","",0)}function Gn(N){if(u.view!=="race"||!g)return;let U=Math.min(.05,Math.max(.001,(N-g.lastFrameMs)/1e3));g.lastFrameMs=N;let ee=g,pe=x("countdownOverlay");if(ee.started)ee.finished||(ee.elapsedMs+=U*1e3);else{ee.countdown-=U;let G=Math.ceil(ee.countdown);G>0&&G<ee.lastBeep&&(ee.lastBeep=G,st.countdown(!1)),ee.countdown<=0?(ee.started=!0,st.countdown(!0),pe&&(pe.textContent="GO!",setTimeout(()=>pe.classList.remove("show"),550))):pe&&(pe.textContent=String(Math.max(1,G)),pe.classList.add("show"))}let Re=ee.playerKart;Re.steerInput=b(),Re.driftHeld=M.drift,Re.brakeHeld=M.brake,Re.isDrifting&&ee.started&&(ee.sparkAudioCd-=U,ee.sparkAudioCd<=0&&(ee.sparkAudioCd=.14,st.driftTick()));let w=Math.min(1,U*11),F=Math.min(1,U*13);for(let G of ee.karts){if(G.isRemote||G.isAI&&ee.roomCode&&!v.isHost&&ee.hasRemoteAi){if(G._hasNetData&&G._netPos){N-(G._netLastRxAt||N)<380&&Math.abs(G.speed)>.2&&(G._netPos.x+=Math.sin(G._netYaw||0)*G.speed*U,G._netPos.z+=Math.cos(G._netYaw||0)*G.speed*U),G.pos.distanceToSquared(G._netPos)>324?G.pos.copy(G._netPos):G.pos.lerp(G._netPos,w);let oe=(G._netYaw||0)-G.yaw;for(;oe>Math.PI;)oe-=Math.PI*2;for(;oe<-Math.PI;)oe+=Math.PI*2;G.yaw+=oe*F,G.wheelSpin+=G.speed*U*1.4,G.wheelSteer+=((G._netSteer||0)-G.wheelSteer)*F}continue}G.isAI&&ee.started&&jc(G,ee.track,ee.itemMgr,ee.karts,U,Be),Gc(G,ee.track,U,{autoMiniTurbo:u.autoMiniTurbo,raceStarted:ee.started,totalLaps:ee.track.cfg.laps,elapsedMs:ee.elapsedMs,onEvent:Be})}Vc(ee.karts),ee.mode==="item"&&ee.started&&(Wc(ee.track,ee.karts,U,Be),Xc(ee.itemMgr,ee.karts,U,Be)),[...ee.karts].sort((G,q)=>q.totalProgress-G.totalProgress).forEach((G,q)=>{G.rank=q+1}),y.syncAndRender(ee.karts,Re,ee.itemMgr,U,N/1e3),mi(ee),Rt(ee),E=requestAnimationFrame(Gn)}function Sn(N){let U=x("nitroGaugeWrap");U&&(U.style.display=N==="speed"?"flex":"none")}function mi(N){let U=N.playerKart;x("hudRank").textContent=`${i(U.rank)} / ${N.karts.length}`,x("hudLap").textContent=`LAP ${U.lap}/${N.track.cfg.laps}`,x("hudTimer").textContent=n(N.elapsedMs),x("hudSpeed").textContent=`${Math.round(Math.abs(U.speed)*4.6)} km/h`,N.mode==="speed"&&(x("nitroGaugeFill").style.width=`${Math.min(100,Math.round(U.nitroGauge))}%`);let ee=x("btnMiniTurbo");if(ee){let pe=U.miniTurboWindow>0;ee.classList.toggle("ready",pe),ee.disabled=!pe}for(let pe=0;pe<2;pe++){let Re=x(`actionSlot${pe}`);if(Re)if(N.mode==="speed"){let w=pe<U.nitroSlots;Re.textContent=w?"\u{1F525}":"\u2014",Re.classList.toggle("has-item",w)}else{let w=U.itemSlots[pe],F=w?zo[w]:null;Re.textContent=F?F.icon:"\u2014",Re.classList.toggle("has-item",!!F)}}}function Rt(N){let U=x("minimapCanvas");if(!U)return;let ee=U.getContext("2d"),pe=U.width,Re=U.height;ee.clearRect(0,0,pe,Re);let w=N.track.bounds,F=Math.min((pe-14)/w.spanX,(Re-14)/w.spanZ),B=(pe-w.spanX*F)*.5,G=(Re-w.spanZ*F)*.5,q=ve=>B+(ve-w.minX)*F,oe=ve=>G+(ve-w.minZ)*F;ee.beginPath(),N.track.samples.forEach((ve,me)=>{if(me%4!==0)return;let be=q(ve.point.x),xe=oe(ve.point.z);me===0?ee.moveTo(be,xe):ee.lineTo(be,xe)}),ee.closePath(),ee.strokeStyle="rgba(255,255,255,0.45)",ee.lineWidth=4,ee.stroke();for(let ve of N.karts){let me=q(ve.pos.x),be=oe(ve.pos.z);ee.beginPath(),ee.arc(me,be,ve.isPlayer?4.2:3,0,Math.PI*2),ee.fillStyle=ve.isPlayer?"#38bdf8":"#f43f5e",ee.fill(),ve.isPlayer&&(ee.strokeStyle="#ffffff",ee.lineWidth=1.5,ee.stroke())}}function vt(N=0){if(!g||!g.started||g.finished)return;let U=g.playerKart;g.mode==="speed"?U.nitroSlots>0&&(U.nitroSlots-=1,Ki(U),st.nitro(),S("\u{1F525} \u6C2E\u6C23\u52A0\u901F\uFF01")):Ws(g.itemMgr,U,g.karts,N,Be)}function cn(){!g||!g.started||Fo(g.playerKart)&&(st.miniTurbo(),S("\u26A1 \u5C0F\u5674\u767C\u52D5\uFF01"))}function re(){!g||!g.started||(zc(g.playerKart,g.track),S("\u{1F504} \u5DF2\u5FA9\u4F4D\u81F3\u8CFD\u9053"))}function Vn(){E&&cancelAnimationFrame(E),E=0,g=null,u.view="lobby",x("finishModal").classList.remove("open"),x("settingsModal").classList.remove("open"),x("raceView").classList.remove("active"),x("lobbyView").classList.add("active"),v.roomData&&v.isHost?v.resetRoomToWaiting().catch(()=>{}):v.roomData?v.leaveRoom().then(()=>le()).catch(()=>{}):le(),P(),O()}function kn(){v.leaveRoom();try{if(window.parent&&window.parent!==window){window.parent.postMessage({type:"TOWER_EXIT_GAME",targetFloor:"5F"},"*");return}}catch{}window.location.href="../index.html"}function mt(){window.addEventListener("keydown",B=>{u.view==="race"&&(B.code==="ArrowLeft"||B.code==="KeyA"?M.left=!0:B.code==="ArrowRight"||B.code==="KeyD"?M.right=!0:B.code==="ShiftLeft"||B.code==="ShiftRight"?M.drift=!0:B.code==="ArrowDown"||B.code==="KeyS"?M.brake=!0:B.code==="Space"?(B.preventDefault(),g&&g.playerKart.miniTurboWindow>0?cn():vt(0)):B.code==="KeyR"&&re())}),window.addEventListener("keyup",B=>{B.code==="ArrowLeft"||B.code==="KeyA"?M.left=!1:B.code==="ArrowRight"||B.code==="KeyD"?M.right=!1:B.code==="ShiftLeft"||B.code==="ShiftRight"?M.drift=!1:(B.code==="ArrowDown"||B.code==="KeyS")&&(M.brake=!1)});let N=x("steerPad"),U=x("btnSteerLeft"),ee=x("btnSteerRight"),pe=null,Re=B=>{if(!N)return;let G=N.getBoundingClientRect(),q=G.left+G.width*.5,oe=B<q?-1:1;M.touchSteer=oe,U&&U.classList.toggle("pressed",oe===-1),ee&&ee.classList.toggle("pressed",oe===1)},w=()=>{pe=null,M.touchSteer=0,U&&U.classList.remove("pressed"),ee&&ee.classList.remove("pressed")};N&&(N.addEventListener("pointerdown",B=>{B.preventDefault(),pe=B.pointerId;try{N.setPointerCapture(B.pointerId)}catch{}Re(B.clientX)}),N.addEventListener("pointermove",B=>{pe===B.pointerId&&(B.preventDefault(),Re(B.clientX))}),N.addEventListener("pointerup",B=>{pe===B.pointerId&&w()}),N.addEventListener("pointercancel",w));let F=(B,G,q)=>{if(!B)return;B.addEventListener("pointerdown",ve=>{ve.preventDefault(),B.classList.add("pressed"),G()});let oe=()=>{B.classList.remove("pressed"),q()};B.addEventListener("pointerup",oe),B.addEventListener("pointercancel",oe),B.addEventListener("pointerleave",oe)};F(x("btnDrift"),()=>{M.drift=!0},()=>{M.drift=!1}),F(x("btnBrake"),()=>{M.brake=!0},()=>{M.brake=!1}),x("btnMiniTurbo")?.addEventListener("pointerdown",B=>{B.preventDefault(),cn()}),x("btnResetKart")?.addEventListener("pointerdown",B=>{B.preventDefault(),re()}),x("actionSlot0")?.addEventListener("pointerdown",B=>{B.preventDefault(),vt(0)}),x("actionSlot1")?.addEventListener("pointerdown",B=>{B.preventDefault(),vt(1)})}window.addEventListener("message",N=>{let U=N&&N.data;!U||typeof U!="object"||(U.type==="TOWER_SESSION_SNAPSHOT"?(U.rtdbUrl&&typeof U.rtdbUrl=="string"&&(window.TOWER_RTDB_URL=U.rtdbUrl,v.rtdbUrl=U.rtdbUrl.trim().replace(/\/+$/,""),v.isRtdbReady=!!v.rtdbUrl,D()),U.guestId&&(s.id=U.guestId,e("tower_guest_id",U.guestId)),s.isAuthenticated=!!(U.isAuthenticated&&U.playerId),s.towerPlayerId=s.isAuthenticated?String(U.playerId):"",e("tower_active_auth_id",s.towerPlayerId),U.playerData&&typeof U.playerData=="object"?(U.playerData.nickname&&(s.nickname=String(U.playerData.nickname).slice(0,12)),Number.isFinite(Number(U.playerData.coins))&&(s.coins=Math.max(0,Math.round(Number(U.playerData.coins)))),Array.isArray(U.playerData.logs)&&(s.logs=U.playerData.logs.slice(0,30)),Array.isArray(U.playerData.ownedItems)&&l(U.playerData.ownedItems),h()):c(),I(),z(),O(),u.view==="lobby"&&!v.roomData?le():f(u.view==="race"?"playing":"waiting",v.roomCode,u.entryFee)):U.type==="TOWER_KART_UNLOCKED"?U.ok&&U.kartId&&(s.ownedKarts=Array.from(new Set([...s.ownedKarts,U.kartId])),h(),z()):U.type==="TOWER_JOIN_ROOM"&&/^\d{6}$/.test(String(U.roomCode||"").trim())?Z(U.roomCode):U.type==="TOWER_FRIENDS_STATUS"?(ye=Array.isArray(U.friends)?U.friends:[],Oe()):U.type==="TOWER_INVITE_SENT"&&(U.ok||S("\u26A0\uFE0F \u767C\u9001\u9080\u8ACB\u5931\u6557\uFF0C\u8ACB\u78BA\u8A8D\u5DF2\u767B\u5165\u7A7A\u5CF6\u901A\u884C\u8B49")))}),window.KartApp={openPicker:V,closePicker:Q,selectTrack:j,selectMode:ae,selectFee:H,selectAiCount:ie,selectKart:k,startQuickRace:ne,createRoom:R,joinRoom:()=>Z(),fillAI:()=>{let N=v.roomData?.players?Object.keys(v.roomData.players).length:1,U=Math.max(0,_-N);v.fillAI(U),S(U>0?`\u{1F916} \u5DF2\u88DC\u6EFF ${U} \u4F4D AI \u8ECA\u624B\uFF08\u5171 ${_} \u5E2D\uFF09`:`\u{1F3C1} \u771F\u4EBA\u8ECA\u624B\u5DF2\u6EFF ${_} \u5E2D\uFF01`)},startRoomRace:()=>{Y(Number(v.roomData?.entryFee)||0)&&v.startRace()},leaveRoom:J,copyRoomCode:ue,openInviteModal:Te,closeInviteModal:we,inviteFriend:ot,returnToLobby:Vn,replayRace:()=>{let N=g?{trackId:g.track.cfg.id,mode:g.mode,entryFee:g.entryFee,aiCount:g.karts.filter(U=>U.isAI).length}:{trackId:u.trackId,mode:u.mode,entryFee:u.entryFee,aiCount:u.aiCount};Ce(N)},openSettings:()=>x("settingsModal")?.classList.add("open"),closeSettings:()=>x("settingsModal")?.classList.remove("open"),openControls:()=>x("controlsModal")?.classList.add("open"),closeControls:()=>x("controlsModal")?.classList.remove("open"),toggleAutoMiniTurbo:()=>{u.autoMiniTurbo=!u.autoMiniTurbo,e("tower_kart_auto_mt",u.autoMiniTurbo?"1":"0");let N=x("btnToggleAutoMT");N&&(N.textContent=u.autoMiniTurbo?"\u2705 \u958B\u555F":"\u274C \u95DC\u9589")},toggleMute:()=>{st.setMuted(!st.muted);let N=x("btnToggleMute");N&&(N.textContent=st.muted?"\u{1F507} \u975C\u97F3":"\u{1F50A} \u958B\u555F")},dismissRotatePrompt:()=>{fi=!0,x("rotateLandscapeOverlay")?.classList.remove("open")},exitToTower:kn};let Ji={formula:{tier:"CLASSIC",stats:[86,82,88,84]},buggy:{tier:"R \xB7 \u8D8A\u91CE",stats:[80,90,84,82]},banana:{tier:"SR \xB7 \u9650\u5B9A",stats:[92,88,86,90]},bathtub:{tier:"SSR \xB7 \u50B3\u8AAA",stats:[94,92,90,95]}},At=null;function $i(N){let U=Lt(N),ee=Ji[U.id]||Ji.formula,pe=x("showcaseKartTitle"),Re=x("showcaseKartTag"),w=x("showcaseTierBadge");if(pe&&(pe.textContent=`${U.icon} ${U.name}`),Re&&(Re.textContent=U.tag),w&&(w.textContent=ee.tier),["statSpeed","statAccel","statDrift","statNitro"].forEach((G,q)=>{let oe=x(G);oe&&(oe.style.width=`${ee.stats[q]}%`)}),!At||At.currentKartId===U.id)return;At.kartGroup&&At.turntable.remove(At.kartGroup);let B=Cr(U.id,U.color);B.root.position.y=.04,At.turntable.add(B.root),At.kartGroup=B.root,At.currentKartId=U.id}function Pr(){let N=x("lobbyShowcaseCanvas");if(!(!N||At))try{let U=new Bn({canvas:N,antialias:!0,alpha:!0,powerPreference:"low-power"});U.setPixelRatio(Math.min(window.devicePixelRatio||1,2));let ee=new si,pe=new gt(36,16/9,.1,40);pe.position.set(0,2.05,5.1),pe.lookAt(0,.55,0),ee.add(new wr(16777215,.85));let Re=new ln(14742270,1.35);Re.position.set(4,7,5),ee.add(Re);let w=new ln(3718648,.8);w.position.set(-5,3,-4),ee.add(w);let F=new rt,B=new Je(1.95,2.1,.16,36),G=new at({color:988970,metalness:.7,roughness:.25}),q=new ce(B,G);q.position.y=-.08,F.add(q);let oe=new on(1.98,.04,10,48);oe.rotateX(Math.PI/2);let ve=new Ze({color:3718648}),me=new ce(oe,ve);me.position.y=.01,F.add(me),ee.add(F),At={renderer:U,scene:ee,camera:pe,turntable:F,kartGroup:null,currentKartId:""},$i(u.kartId);let be=()=>{if(!At||!N.parentElement)return;let Ee=N.parentElement.clientWidth||400,Ue=N.parentElement.clientHeight||238;U.setSize(Ee,Ue,!1),pe.aspect=Ee/Ue,pe.updateProjectionMatrix()};be(),window.addEventListener("resize",be);let xe=0,ge=Ee=>{requestAnimationFrame(ge),u.view==="lobby"&&(Ee-xe<30||(xe=Ee,F.rotation.y+=.014,U.render(ee,pe)))};requestAnimationFrame(ge)}catch{}}let fi=!1;function Tn(){let N=x("rotateLandscapeOverlay");if(!N)return;let U=navigator.maxTouchPoints>0||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,ee=window.innerHeight>window.innerWidth,pe=window.innerWidth<=900;if(!ee){N.classList.remove("open");return}let Re=U&&ee&&pe&&!fi;N.classList.toggle("open",Re)}function Qi(){document.querySelectorAll("[data-track-preview]").forEach(N=>{let U=N.getAttribute("data-track-preview"),ee=Bo(U),pe=N.getContext("2d");if(!pe||!ee)return;let Re=N.width,w=N.height,F=ee.cfg,B=10,G=Math.min((Re-B*2)/ee.bounds.spanX,(w-B*2)/ee.bounds.spanZ),q=(Re-ee.bounds.spanX*G)*.5,oe=(w-ee.bounds.spanZ*G)*.5,ve=Ue=>q+(Ue-ee.bounds.minX)*G,me=Ue=>oe+(Ue-ee.bounds.minZ)*G,be=`#${F.waterColor.toString(16).padStart(6,"0")}`,xe=`#${F.groundColor.toString(16).padStart(6,"0")}`,ge=pe.createLinearGradient(0,0,Re,w);ge.addColorStop(0,be),ge.addColorStop(1,xe),pe.fillStyle=ge,pe.fillRect(0,0,Re,w),pe.fillStyle="rgba(15, 23, 42, 0.42)",pe.fillRect(0,0,Re,w),pe.beginPath(),ee.samples.forEach((Ue,Ae)=>{let Pe=ve(Ue.point.x),nt=me(Ue.point.z);Ae===0?pe.moveTo(Pe,nt):pe.lineTo(Pe,nt)}),pe.closePath(),pe.lineWidth=7,pe.strokeStyle=`#${F.shoulderColorA.toString(16).padStart(6,"0")}`,pe.stroke(),pe.lineWidth=4.5,pe.strokeStyle=`#${F.roadColor.toString(16).padStart(6,"0")}`,pe.stroke();let Ee=ee.samples[0];Ee&&(pe.fillStyle="#ffffff",pe.beginPath(),pe.arc(ve(Ee.point.x),me(Ee.point.z),3.4,0,Math.PI*2),pe.fill())})}c(),Pr(),Qi(),z(),de(),O(),D(),mt(),Tn(),window.addEventListener("resize",Tn),window.addEventListener("orientationchange",()=>setTimeout(Tn,60));let er=x("btnToggleAutoMT");er&&(er.textContent=u.autoMiniTurbo?"\u2705 \u958B\u555F":"\u274C \u95DC\u9589");let Qt=x("btnToggleMute");Qt&&(Qt.textContent=st.muted?"\u{1F507} \u975C\u97F3":"\u{1F50A} \u958B\u555F");try{window.parent&&window.parent!==window&&window.parent.postMessage({type:"TOWER_REQUEST_SESSION"},"*")}catch{}let gi=new URLSearchParams(window.location.search).get("join");gi&&/^\d{6}$/.test(gi.trim())?setTimeout(()=>Z(gi.trim()),250):setTimeout(()=>{u.view==="lobby"&&!v.roomData&&le()},450)})();})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
