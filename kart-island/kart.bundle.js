(()=>{var Sc=1,ah=2,En=3,zn=0,Tt=1,mn=2;var ni=100;var Wa=204,Xa=205;var Ys=0,oh=1,lh=2,Hn=0,ch=1,hh=2,uh=3,dh=4,ph=5,mh=6;var Tc=300,qi=301,Yi=302,ja=303,qa=304,Zs=306,Tn=1e3,en=1001,Ya=1002,Pt=1003,Qo=1004;var ca=1005;var Qt=1006,fh=1007;var vs=1008;var ai=1009;var Ho=1012,wc=1013,On=1014,Bn=1015,Sr=1016,Rc=1017,Ac=1018,oi=1020;var ln=1023;var li=1026,Zi=1027;var Cc=1029;var Pc=1031,Lc=1033,ha=33776,ua=33777,da=33778,pa=33779,el=35840,tl=35841,nl=35842,il=35843,Ic=36196,rl=37492,sl=37496,al=37808,ol=37809,ll=37810,cl=37811,hl=37812,ul=37813,dl=37814,pl=37815,ml=37816,fl=37817,gl=37818,vl=37819,yl=37820,_l=37821,ma=36492,xl=36494,Ml=36495;var bl=36284,El=36285,Sl=36286;var ys=2300,_s=2301,fa=2302,Tl=2400,wl=2401,Rl=2402;var Dc=3e3,ci=3001;var cn="",Je="srgb",wn="srgb-linear",Fo="display-p3",$s="display-p3-linear",xs="linear",it="srgb",Ms="rec709",bs="p3";var Ti=7680;var Al=35044;var Cl="300 es",Za=1035,$i=2e3,Es=2001,Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}},Et=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pl=1234567,Wi=Math.PI/180,Tr=180/Math.PI;function gi(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Et[255&r]+Et[r>>8&255]+Et[r>>16&255]+Et[r>>24&255]+"-"+Et[255&e]+Et[e>>8&255]+"-"+Et[e>>16&15|64]+Et[e>>24&255]+"-"+Et[63&t|128]+Et[t>>8&255]+"-"+Et[t>>16&255]+Et[t>>24&255]+Et[255&n]+Et[n>>8&255]+Et[n>>16&255]+Et[n>>24&255]).toLowerCase()}function dt(r,e,t){return Math.max(e,Math.min(t,r))}function $a(r,e){return(r%e+e)%e}function yr(r,e,t){return(1-t)*r+t*e}function Ka(r){return(r&r-1)==0&&r!==0}function Ss(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Vi(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function At(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var gt={DEG2RAD:Wi,RAD2DEG:Tr,generateUUID:gi,clamp:dt,euclideanModulo:$a,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:yr,damp:function(r,e,t,n){return yr(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs($a(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(Pl=r);let e=Pl+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Wi},radToDeg:function(r){return r*Tr},isPowerOfTwo:Ka,ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:Ss,setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),h=a((e+n)/2),d=s((e-n)/2),m=a((e-n)/2),p=s((n-e)/2),f=a((n-e)/2);switch(i){case"XYX":r.set(o*h,c*d,c*m,o*l);break;case"YZY":r.set(c*m,o*h,c*d,o*l);break;case"ZXZ":r.set(c*d,c*m,o*h,o*l);break;case"XZX":r.set(o*h,c*f,c*p,o*l);break;case"YXY":r.set(c*p,o*h,c*f,o*l);break;case"ZYZ":r.set(c*f,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:At,denormalize:Vi},he=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class r{constructor(e,t,n,i,s,a,o,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l)}set(e,t,n,i,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],m=n[2],p=n[5],f=n[8],y=i[0],u=i[3],v=i[6],_=i[1],g=i[4],T=i[7],M=i[2],b=i[5],S=i[8];return s[0]=a*y+o*_+c*M,s[3]=a*u+o*g+c*b,s[6]=a*v+o*T+c*S,s[1]=l*y+h*_+d*M,s[4]=l*u+h*g+d*b,s[7]=l*v+h*T+d*S,s[2]=m*y+p*_+f*M,s[5]=m*u+p*g+f*b,s[8]=m*v+p*T+f*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,m=o*c-h*s,p=l*s-a*c,f=t*d+n*m+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/f;return e[0]=d*y,e[1]=(i*l-h*n)*y,e[2]=(o*n-i*a)*y,e[3]=m*y,e[4]=(h*t-i*c)*y,e[5]=(i*s-o*t)*y,e[6]=p*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ga.makeScale(e,t)),this}rotate(e){return this.premultiply(ga.makeRotation(-e)),this}translate(e,t){return this.premultiply(ga.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ga=new Ve;function Uc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ts(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function gh(){let r=Ts("canvas");return r.style.display="block",r}var Ll={};function _r(r){r in Ll||(Ll[r]=!0,console.warn(r))}var Il=new Ve().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Dl=new Ve().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Gr={[wn]:{transfer:xs,primaries:Ms,toReference:r=>r,fromReference:r=>r},[Je]:{transfer:it,primaries:Ms,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[$s]:{transfer:xs,primaries:bs,toReference:r=>r.applyMatrix3(Dl),fromReference:r=>r.applyMatrix3(Il)},[Fo]:{transfer:it,primaries:bs,toReference:r=>r.convertSRGBToLinear().applyMatrix3(Dl),fromReference:r=>r.applyMatrix3(Il).convertLinearToSRGB()}},vh=new Set([wn,$s]),Qe={enabled:!0,_workingColorSpace:wn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!vh.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let n=Gr[e].toReference;return(0,Gr[t].fromReference)(n(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return Gr[r].primaries},getTransfer:function(r){return r===cn?xs:Gr[r].transfer}};function Xi(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function va(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var wi,ws=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{wi===void 0&&(wi=Ts("canvas")),wi.width=e.width,wi.height=e.height;let n=wi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=wi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ts("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*Xi(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Xi(t[n]/255)):t[n]=Xi(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yh=0,Rs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=gi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(ya(i[a].image)):s.push(ya(i[a]))}else s=ya(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function ya(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ws.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _h=0,Vt=class r extends Gn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,c=1009,l=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_h++}),this.uuid=gi(),this.name="",this.source=new Rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(_r("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ci?Je:cn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tn:e.x=e.x-Math.floor(e.x);break;case en:e.x=e.x<0?0:1;break;case Ya:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Tn:e.y=e.y-Math.floor(e.y);break;case en:e.y=e.y<0?0:1;break;case Ya:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return _r("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Je?ci:Dc}set encoding(e){_r("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ci?Je:cn}};Vt.DEFAULT_IMAGE=null,Vt.DEFAULT_MAPPING=Tc,Vt.DEFAULT_ANISOTROPY=1;var ut=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],h=c[4],d=c[8],m=c[1],p=c[5],f=c[9],y=c[2],u=c[6],v=c[10];if(Math.abs(h-m)<.01&&Math.abs(d-y)<.01&&Math.abs(f-u)<.01){if(Math.abs(h+m)<.1&&Math.abs(d+y)<.1&&Math.abs(f+u)<.1&&Math.abs(l+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(l+1)/2,T=(p+1)/2,M=(v+1)/2,b=(h+m)/4,S=(d+y)/4,w=(f+u)/4;return g>T&&g>M?g<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(g),i=b/n,s=S/n):T>M?T<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(T),n=b/i,s=w/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=S/s,i=w/s),this.set(n,i,s,t),this}let _=Math.sqrt((u-f)*(u-f)+(d-y)*(d-y)+(m-h)*(m-h));return Math.abs(_)<.001&&(_=1),this.x=(u-f)/_,this.y=(d-y)/_,this.z=(m-h)/_,this.w=Math.acos((l+p+v-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends Gn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(_r("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ci?Je:cn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Vt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){this.width===e&&this.height===t&&this.depth===n||(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Rs(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends Ja{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},As=class extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qa=class extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3],m=s[a+0],p=s[a+1],f=s[a+2],y=s[a+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=m,e[t+1]=p,e[t+2]=f,void(e[t+3]=y);if(d!==y||c!==m||l!==p||h!==f){let u=1-o,v=c*m+l*p+h*f+d*y,_=v>=0?1:-1,g=1-v*v;if(g>Number.EPSILON){let M=Math.sqrt(g),b=Math.atan2(M,v*_);u=Math.sin(u*b)/M,o=Math.sin(o*b)/M}let T=o*_;if(c=c*u+m*T,l=l*u+p*T,h=h*u+f*T,d=d*u+y*T,u===1-o){let M=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=M,l*=M,h*=M,d*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=s[a],m=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*d+c*p-l*m,e[t+1]=c*f+h*m+l*d-o*p,e[t+2]=l*f+h*p+o*m-c*d,e[t+3]=h*f-o*d-c*m-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),d=o(s/2),m=c(n/2),p=c(i/2),f=c(s/2);switch(a){case"XYZ":this._x=m*h*d+l*p*f,this._y=l*p*d-m*h*f,this._z=l*h*f+m*p*d,this._w=l*h*d-m*p*f;break;case"YXZ":this._x=m*h*d+l*p*f,this._y=l*p*d-m*h*f,this._z=l*h*f-m*p*d,this._w=l*h*d+m*p*f;break;case"ZXY":this._x=m*h*d-l*p*f,this._y=l*p*d+m*h*f,this._z=l*h*f+m*p*d,this._w=l*h*d-m*p*f;break;case"ZYX":this._x=m*h*d-l*p*f,this._y=l*p*d+m*h*f,this._z=l*h*f-m*p*d,this._w=l*h*d+m*p*f;break;case"YZX":this._x=m*h*d+l*p*f,this._y=l*p*d+m*h*f,this._z=l*h*f-m*p*d,this._w=l*h*d-m*p*f;break;case"XZY":this._x=m*h*d-l*p*f,this._y=l*p*d-m*h*f,this._z=l*h*f+m*p*d,this._w=l*h*d+m*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],m=n+o+d;if(m>0){let p=.5/Math.sqrt(m+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(a-i)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(s-l)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-i)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-t)*h)/l,m=Math.sin(t*h)/l;return this._w=a*d+this._w*m,this._x=n*d+this._x*m,this._y=i*d+this._y*m,this._z=s*d+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(s),n*Math.cos(s),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ul.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ul.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-s*i),d=2*(s*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-s*d,this.z=i+c*d+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _a.copy(this).projectOnVector(e),this.sub(_a)}reflect(e){return this.sub(_a.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_a=new A,Ul=new hn,nn=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($t.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($t.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$t.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,$t):$t.fromBufferAttribute(s,a),$t.applyMatrix4(e.matrixWorld),this.expandByPoint($t);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vr.copy(n.boundingBox)),Vr.applyMatrix4(e.matrixWorld),this.union(Vr)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,$t),$t.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ur),kr.subVectors(this.max,ur),Ri.subVectors(e.a,ur),Ai.subVectors(e.b,ur),Ci.subVectors(e.c,ur),Ln.subVectors(Ai,Ri),In.subVectors(Ci,Ai),Kn.subVectors(Ri,Ci);let t=[0,-Ln.z,Ln.y,0,-In.z,In.y,0,-Kn.z,Kn.y,Ln.z,0,-Ln.x,In.z,0,-In.x,Kn.z,0,-Kn.x,-Ln.y,Ln.x,0,-In.y,In.x,0,-Kn.y,Kn.x,0];return!!xa(t,Ri,Ai,Ci,kr)&&(t=[1,0,0,0,1,0,0,0,1],!!xa(t,Ri,Ai,Ci,kr)&&(Wr.crossVectors(Ln,In),t=[Wr.x,Wr.y,Wr.z],xa(t,Ri,Ai,Ci,kr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$t).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize($t).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},yn=[new A,new A,new A,new A,new A,new A,new A,new A],$t=new A,Vr=new nn,Ri=new A,Ai=new A,Ci=new A,Ln=new A,In=new A,Kn=new A,ur=new A,kr=new A,Wr=new A,Jn=new A;function xa(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Jn.fromArray(r,s);let o=i.x*Math.abs(Jn.x)+i.y*Math.abs(Jn.y)+i.z*Math.abs(Jn.z),c=e.dot(Jn),l=t.dot(Jn),h=n.dot(Jn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var xh=new nn,dr=new A,Ma=new A,rn=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):xh.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dr.subVectors(e,this.center);let t=dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(dr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ma.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dr.copy(e.center).add(Ma)),this.expandByPoint(dr.copy(e.center).sub(Ma))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},_n=new A,ba=new A,Xr=new A,Dn=new A,Ea=new A,jr=new A,Sa=new A,Ki=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_n.copy(this.origin).addScaledVector(this.direction,t),_n.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ba.copy(e).add(t).multiplyScalar(.5),Xr.copy(t).sub(e).normalize(),Dn.copy(this.origin).sub(ba);let s=.5*e.distanceTo(t),a=-this.direction.dot(Xr),o=Dn.dot(this.direction),c=-Dn.dot(Xr),l=Dn.lengthSq(),h=Math.abs(1-a*a),d,m,p,f;if(h>0)if(d=a*c-o,m=a*o-c,f=s*h,d>=0)if(m>=-f)if(m<=f){let y=1/h;d*=y,m*=y,p=d*(d+a*m+2*o)+m*(a*d+m+2*c)+l}else m=s,d=Math.max(0,-(a*m+o)),p=-d*d+m*(m+2*c)+l;else m=-s,d=Math.max(0,-(a*m+o)),p=-d*d+m*(m+2*c)+l;else m<=-f?(d=Math.max(0,-(-a*s+o)),m=d>0?-s:Math.min(Math.max(-s,-c),s),p=-d*d+m*(m+2*c)+l):m<=f?(d=0,m=Math.min(Math.max(-s,-c),s),p=m*(m+2*c)+l):(d=Math.max(0,-(a*s+o)),m=d>0?s:Math.min(Math.max(-s,-c),s),p=-d*d+m*(m+2*c)+l);else m=a>0?-s:s,d=Math.max(0,-(a*m+o)),p=-d*d+m*(m+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ba).addScaledVector(Xr,m),p}intersectSphere(e,t){_n.subVectors(e.center,this.origin);let n=_n.dot(this.direction),i=_n.dot(_n)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,m=this.origin;return l>=0?(n=(e.min.x-m.x)*l,i=(e.max.x-m.x)*l):(n=(e.max.x-m.x)*l,i=(e.min.x-m.x)*l),h>=0?(s=(e.min.y-m.y)*h,a=(e.max.y-m.y)*h):(s=(e.max.y-m.y)*h,a=(e.min.y-m.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-m.z)*d,c=(e.max.z-m.z)*d):(o=(e.max.z-m.z)*d,c=(e.min.z-m.z)*d),n>c||o>i?null:((o>n||n!=n)&&(n=o),(c<i||i!=i)&&(i=c),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,_n)!==null}intersectTriangle(e,t,n,i,s){Ea.subVectors(t,e),jr.subVectors(n,e),Sa.crossVectors(Ea,jr);let a,o=this.direction.dot(Sa);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Dn.subVectors(this.origin,e);let c=a*this.direction.dot(jr.crossVectors(Dn,jr));if(c<0)return null;let l=a*this.direction.dot(Ea.cross(Dn));if(l<0||c+l>o)return null;let h=-a*Dn.dot(Sa);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ge=class r{constructor(e,t,n,i,s,a,o,c,l,h,d,m,p,f,y,u){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l,h,d,m,p,f,y,u)}set(e,t,n,i,s,a,o,c,l,h,d,m,p,f,y,u){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=i,v[1]=s,v[5]=a,v[9]=o,v[13]=c,v[2]=l,v[6]=h,v[10]=d,v[14]=m,v[3]=p,v[7]=f,v[11]=y,v[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Pi.setFromMatrixColumn(e,0).length(),s=1/Pi.setFromMatrixColumn(e,1).length(),a=1/Pi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let m=a*h,p=a*d,f=o*h,y=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+f*l,t[5]=m-y*l,t[9]=-o*c,t[2]=y-m*l,t[6]=f+p*l,t[10]=a*c}else if(e.order==="YXZ"){let m=c*h,p=c*d,f=l*h,y=l*d;t[0]=m+y*o,t[4]=f*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=y+m*o,t[10]=a*c}else if(e.order==="ZXY"){let m=c*h,p=c*d,f=l*h,y=l*d;t[0]=m-y*o,t[4]=-a*d,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=y-m*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let m=a*h,p=a*d,f=o*h,y=o*d;t[0]=c*h,t[4]=f*l-p,t[8]=m*l+y,t[1]=c*d,t[5]=y*l+m,t[9]=p*l-f,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let m=a*c,p=a*l,f=o*c,y=o*l;t[0]=c*h,t[4]=y-m*d,t[8]=f*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*d+f,t[10]=m-y*d}else if(e.order==="XZY"){let m=a*c,p=a*l,f=o*c,y=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=m*d+y,t[5]=a*h,t[9]=p*d-f,t[2]=f*d-p,t[6]=o*h,t[10]=y*d+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mh,e,bh)}lookAt(e,t,n){let i=this.elements;return Nt.subVectors(e,t),Nt.lengthSq()===0&&(Nt.z=1),Nt.normalize(),Un.crossVectors(n,Nt),Un.lengthSq()===0&&(Math.abs(n.z)===1?Nt.x+=1e-4:Nt.z+=1e-4,Nt.normalize(),Un.crossVectors(n,Nt)),Un.normalize(),qr.crossVectors(Nt,Un),i[0]=Un.x,i[4]=qr.x,i[8]=Nt.x,i[1]=Un.y,i[5]=qr.y,i[9]=Nt.y,i[2]=Un.z,i[6]=qr.z,i[10]=Nt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],m=n[9],p=n[13],f=n[2],y=n[6],u=n[10],v=n[14],_=n[3],g=n[7],T=n[11],M=n[15],b=i[0],S=i[4],w=i[8],L=i[12],I=i[1],N=i[5],R=i[9],O=i[13],V=i[2],Y=i[6],ce=i[10],z=i[14],B=i[3],j=i[7],G=i[11],Z=i[15];return s[0]=a*b+o*I+c*V+l*B,s[4]=a*S+o*N+c*Y+l*j,s[8]=a*w+o*R+c*ce+l*G,s[12]=a*L+o*O+c*z+l*Z,s[1]=h*b+d*I+m*V+p*B,s[5]=h*S+d*N+m*Y+p*j,s[9]=h*w+d*R+m*ce+p*G,s[13]=h*L+d*O+m*z+p*Z,s[2]=f*b+y*I+u*V+v*B,s[6]=f*S+y*N+u*Y+v*j,s[10]=f*w+y*R+u*ce+v*G,s[14]=f*L+y*O+u*z+v*Z,s[3]=_*b+g*I+T*V+M*B,s[7]=_*S+g*N+T*Y+M*j,s[11]=_*w+g*R+T*ce+M*G,s[15]=_*L+g*O+T*z+M*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],m=e[10],p=e[14];return e[3]*(+s*c*d-i*l*d-s*o*m+n*l*m+i*o*p-n*c*p)+e[7]*(+t*c*p-t*l*m+s*a*m-i*a*p+i*l*h-s*c*h)+e[11]*(+t*l*d-t*o*p-s*a*d+n*a*p+s*o*h-n*l*h)+e[15]*(-i*o*h-t*c*d+t*o*m+i*a*d-n*a*m+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],m=e[10],p=e[11],f=e[12],y=e[13],u=e[14],v=e[15],_=d*u*l-y*m*l+y*c*p-o*u*p-d*c*v+o*m*v,g=f*m*l-h*u*l-f*c*p+a*u*p+h*c*v-a*m*v,T=h*y*l-f*d*l+f*o*p-a*y*p-h*o*v+a*d*v,M=f*d*c-h*y*c-f*o*m+a*y*m+h*o*u-a*d*u,b=t*_+n*g+i*T+s*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/b;return e[0]=_*S,e[1]=(y*m*s-d*u*s-y*i*p+n*u*p+d*i*v-n*m*v)*S,e[2]=(o*u*s-y*c*s+y*i*l-n*u*l-o*i*v+n*c*v)*S,e[3]=(d*c*s-o*m*s-d*i*l+n*m*l+o*i*p-n*c*p)*S,e[4]=g*S,e[5]=(h*u*s-f*m*s+f*i*p-t*u*p-h*i*v+t*m*v)*S,e[6]=(f*c*s-a*u*s-f*i*l+t*u*l+a*i*v-t*c*v)*S,e[7]=(a*m*s-h*c*s+h*i*l-t*m*l-a*i*p+t*c*p)*S,e[8]=T*S,e[9]=(f*d*s-h*y*s-f*n*p+t*y*p+h*n*v-t*d*v)*S,e[10]=(a*y*s-f*o*s+f*n*l-t*y*l-a*n*v+t*o*v)*S,e[11]=(h*o*s-a*d*s-h*n*l+t*d*l+a*n*p-t*o*p)*S,e[12]=M*S,e[13]=(h*y*i-f*d*i+f*n*m-t*y*m-h*n*u+t*d*u)*S,e[14]=(f*o*i-a*y*i-f*n*c+t*y*c+a*n*u-t*o*u)*S,e[15]=(a*d*i-h*o*i+h*n*c-t*d*c-a*n*m+t*o*m)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,d=o+o,m=s*l,p=s*h,f=s*d,y=a*h,u=a*d,v=o*d,_=c*l,g=c*h,T=c*d,M=n.x,b=n.y,S=n.z;return i[0]=(1-(y+v))*M,i[1]=(p+T)*M,i[2]=(f-g)*M,i[3]=0,i[4]=(p-T)*b,i[5]=(1-(m+v))*b,i[6]=(u+_)*b,i[7]=0,i[8]=(f+g)*S,i[9]=(u-_)*S,i[10]=(1-(m+y))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Pi.set(i[0],i[1],i[2]).length(),a=Pi.set(i[4],i[5],i[6]).length(),o=Pi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Kt.copy(this);let c=1/s,l=1/a,h=1/o;return Kt.elements[0]*=c,Kt.elements[1]*=c,Kt.elements[2]*=c,Kt.elements[4]*=l,Kt.elements[5]*=l,Kt.elements[6]*=l,Kt.elements[8]*=h,Kt.elements[9]*=h,Kt.elements[10]*=h,t.setFromRotationMatrix(Kt),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3){let c=this.elements,l=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),m=(n+i)/(n-i),p,f;if(o===$i)p=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==Es)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),f=-a*s/(a-s)}return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=f,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3){let c=this.elements,l=1/(t-e),h=1/(n-i),d=1/(a-s),m=(t+e)*l,p=(n+i)*h,f,y;if(o===$i)f=(a+s)*d,y=-2*d;else{if(o!==Es)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*d,y=-1*d}return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-m,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=y,c[14]=-f,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Pi=new A,Kt=new Ge,Mh=new A(0,0,0),bh=new A(1,1,1),Un=new A,qr=new A,Nt=new A,Nl=new Ge,Ol=new hn,Cs=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],d=i[2],m=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(dt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-dt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ol.setFromEuler(this),this.setFromQuaternion(Ol,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cs.DEFAULT_ORDER="XYZ";var Ps=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},Eh=0,Bl=new A,Li=new hn,xn=new Ge,Yr=new A,pr=new A,Sh=new A,Th=new hn,Hl=new A(1,0,0),Fl=new A(0,1,0),zl=new A(0,0,1),wh={type:"added"},Rh={type:"removed"},Mt=class r extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new A,t=new Cs,n=new hn,i=new A(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ge},normalMatrix:{value:new Ve}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.multiply(Li),this}rotateOnWorldAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.premultiply(Li),this}rotateX(e){return this.rotateOnAxis(Hl,e)}rotateY(e){return this.rotateOnAxis(Fl,e)}rotateZ(e){return this.rotateOnAxis(zl,e)}translateOnAxis(e,t){return Bl.copy(e).applyQuaternion(this.quaternion),this.position.add(Bl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hl,e)}translateY(e){return this.translateOnAxis(Fl,e)}translateZ(e){return this.translateOnAxis(zl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yr.copy(e):Yr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(pr,Yr,this.up):xn.lookAt(Yr,pr,this.up),this.quaternion.setFromRotationMatrix(xn),i&&(xn.extractRotation(i.matrixWorld),Li.setFromRotationMatrix(xn),this.quaternion.premultiply(Li.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(wh)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rh)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(xn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,e,Sh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,Th,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let s=t[n];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++){let o=i[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),m=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),m.length>0&&(n.skeletons=m),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Mt.DEFAULT_UP=new A(0,1,0),Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jt=new A,Mn=new A,Ta=new A,bn=new A,Ii=new A,Di=new A,Gl=new A,wa=new A,Ra=new A,Aa=new A,Zr=!1,si=class r{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Jt.subVectors(e,t),i.cross(Jt);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Jt.subVectors(i,t),Mn.subVectors(n,t),Ta.subVectors(e,t);let a=Jt.dot(Jt),o=Jt.dot(Mn),c=Jt.dot(Ta),l=Mn.dot(Mn),h=Mn.dot(Ta),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;let m=1/d,p=(l*c-o*h)*m,f=(a*h-o*c)*m;return s.set(1-p-f,f,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,bn)!==null&&bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getUV(e,t,n,i,s,a,o,c){return Zr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Zr=!0),this.getInterpolation(e,t,n,i,s,a,o,c)}static getInterpolation(e,t,n,i,s,a,o,c){return this.getBarycoord(e,t,n,i,bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,bn.x),c.addScaledVector(a,bn.y),c.addScaledVector(o,bn.z),c)}static isFrontFacing(e,t,n,i){return Jt.subVectors(n,t),Mn.subVectors(e,t),Jt.cross(Mn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jt.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),.5*Jt.cross(Mn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,s){return Zr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Zr=!0),r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;Ii.subVectors(i,n),Di.subVectors(s,n),wa.subVectors(e,n);let c=Ii.dot(wa),l=Di.dot(wa);if(c<=0&&l<=0)return t.copy(n);Ra.subVectors(e,i);let h=Ii.dot(Ra),d=Di.dot(Ra);if(h>=0&&d<=h)return t.copy(i);let m=c*d-h*l;if(m<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Ii,a);Aa.subVectors(e,s);let p=Ii.dot(Aa),f=Di.dot(Aa);if(f>=0&&p<=f)return t.copy(s);let y=p*l-c*f;if(y<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(n).addScaledVector(Di,o);let u=h*f-p*d;if(u<=0&&d-h>=0&&p-f>=0)return Gl.subVectors(s,i),o=(d-h)/(d-h+(p-f)),t.copy(i).addScaledVector(Gl,o);let v=1/(u+y+m);return a=y*v,o=m*v,t.copy(n).addScaledVector(Ii,a).addScaledVector(Di,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},$r={h:0,s:0,l:0};function Ca(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Je){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Qe.workingColorSpace){if(e=$a(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Ca(a,s,e+1/3),this.g=Ca(a,s,e),this.b=Ca(a,s,e-1/3)}return Qe.toWorkingColorSpace(this,i),this}setStyle(e,t=Je){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Je){let n=Nc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=va(e.r),this.g=va(e.g),this.b=va(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Je){return Qe.fromWorkingColorSpace(St.copy(this),e),65536*Math.round(dt(255*St.r,0,255))+256*Math.round(dt(255*St.g,0,255))+Math.round(dt(255*St.b,0,255))}getHexString(e=Je){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.fromWorkingColorSpace(St.copy(this),t);let n=St.r,i=St.g,s=St.b,a=Math.max(n,i,s),o=Math.min(n,i,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(i-s)/d+(i<s?6:0);break;case i:c=(s-n)/d+2;break;case s:c=(n-i)/d+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(St.copy(this),t),e.r=St.r,e.g=St.g,e.b=St.b,e}getStyle(e=Je){Qe.fromWorkingColorSpace(St.copy(this),e);let t=St.r,n=St.g,i=St.b;return e!==Je?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(Nn),this.setHSL(Nn.h+e,Nn.s+t,Nn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Nn),e.getHSL($r);let n=yr(Nn.h,$r.h,t),i=yr(Nn.s,$r.s,t),s=yr(Nn.l,$r.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},St=new Te;Te.NAMES=Nc;var Ah=0,An=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=gi(),this.name="",this.type="Material",this.blending=1,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wa,this.blendDst=Xa,this.blendEquation=ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wa&&(n.blendSrc=this.blendSrc),this.blendDst!==Xa&&(n.blendDst=this.blendDst),this.blendEquation!==ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ye=class extends An{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ys,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fd=Ch();function Ch(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[256|c]=32768,i[c]=24,i[256|c]=24):l<-14?(n[c]=1024>>-l-14,n[256|c]=1024>>-l-14|32768,i[c]=-l-1,i[256|c]=-l-1):l<=15?(n[c]=l+15<<10,n[256|c]=l+15<<10|32768,i[c]=13,i[256|c]=13):l<128?(n[c]=31744,n[256|c]=64512,i[c]=24,i[256|c]=24):(n[c]=31744,n[256|c]=64512,i[c]=13,i[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(8388608&l)==0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var ht=new A,Kr=new he,Bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Al,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Kr.fromBufferAttribute(this,t),Kr.applyMatrix3(e),this.setXY(t,Kr.x,Kr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.applyMatrix3(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.applyMatrix4(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.applyNormalMatrix(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.transformDirection(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=At(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array),i=At(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array),i=At(i,this.array),s=At(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Al&&(e.usage=this.usage),e}};var Ls=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Is=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ce=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Ph=0,Gt=new Ge,Pa=new Mt,Ui=new A,Ot=new nn,mr=new nn,yt=new A,et=class r extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=gi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uc(e)?Is:Ls)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ve().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gt.makeRotationFromQuaternion(e),this.applyMatrix4(Gt),this}rotateX(e){return Gt.makeRotationX(e),this.applyMatrix4(Gt),this}rotateY(e){return Gt.makeRotationY(e),this.applyMatrix4(Gt),this}rotateZ(e){return Gt.makeRotationZ(e),this.applyMatrix4(Gt),this}translate(e,t,n){return Gt.makeTranslation(e,t,n),this.applyMatrix4(Gt),this}scale(e,t,n){return Gt.makeScale(e,t,n),this.applyMatrix4(Gt),this}lookAt(e){return Pa.lookAt(e),Pa.updateMatrix(),this.applyMatrix4(Pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ui).negate(),this.translate(Ui.x,Ui.y,Ui.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ce(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Ot.setFromBufferAttribute(s),this.morphTargetsRelative?(yt.addVectors(this.boundingBox.min,Ot.min),this.boundingBox.expandByPoint(yt),yt.addVectors(this.boundingBox.max,Ot.max),this.boundingBox.expandByPoint(yt)):(this.boundingBox.expandByPoint(Ot.min),this.boundingBox.expandByPoint(Ot.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new A,1/0);if(e){let n=this.boundingSphere.center;if(Ot.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];mr.setFromBufferAttribute(o),this.morphTargetsRelative?(yt.addVectors(Ot.min,mr.min),Ot.expandByPoint(yt),yt.addVectors(Ot.max,mr.max),Ot.expandByPoint(yt)):(Ot.expandByPoint(mr.min),Ot.expandByPoint(mr.max))}Ot.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)yt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(yt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)yt.fromBufferAttribute(o,l),c&&(Ui.fromBufferAttribute(e,l),yt.add(Ui)),i=Math.max(i,n.distanceToSquared(yt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.array,i=t.position.array,s=t.normal.array,a=t.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let I=0;I<o;I++)l[I]=new A,h[I]=new A;let d=new A,m=new A,p=new A,f=new he,y=new he,u=new he,v=new A,_=new A;function g(I,N,R){d.fromArray(i,3*I),m.fromArray(i,3*N),p.fromArray(i,3*R),f.fromArray(a,2*I),y.fromArray(a,2*N),u.fromArray(a,2*R),m.sub(d),p.sub(d),y.sub(f),u.sub(f);let O=1/(y.x*u.y-u.x*y.y);isFinite(O)&&(v.copy(m).multiplyScalar(u.y).addScaledVector(p,-y.y).multiplyScalar(O),_.copy(p).multiplyScalar(y.x).addScaledVector(m,-u.x).multiplyScalar(O),l[I].add(v),l[N].add(v),l[R].add(v),h[I].add(_),h[N].add(_),h[R].add(_))}let T=this.groups;T.length===0&&(T=[{start:0,count:n.length}]);for(let I=0,N=T.length;I<N;++I){let R=T[I],O=R.start;for(let V=O,Y=O+R.count;V<Y;V+=3)g(n[V+0],n[V+1],n[V+2])}let M=new A,b=new A,S=new A,w=new A;function L(I){S.fromArray(s,3*I),w.copy(S);let N=l[I];M.copy(N),M.sub(S.multiplyScalar(S.dot(N))).normalize(),b.crossVectors(w,N);let R=b.dot(h[I])<0?-1:1;c[4*I]=M.x,c[4*I+1]=M.y,c[4*I+2]=M.z,c[4*I+3]=R}for(let I=0,N=T.length;I<N;++I){let R=T[I],O=R.start;for(let V=O,Y=O+R.count;V<Y;V+=3)L(n[V+0]),L(n[V+1]),L(n[V+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let m=0,p=n.count;m<p;m++)n.setXYZ(m,0,0,0);let i=new A,s=new A,a=new A,o=new A,c=new A,l=new A,h=new A,d=new A;if(e)for(let m=0,p=e.count;m<p;m+=3){let f=e.getX(m+0),y=e.getX(m+1),u=e.getX(m+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,u),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,f),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,u),o.add(h),c.add(h),l.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(u,l.x,l.y,l.z)}else for(let m=0,p=t.count;m<p;m+=3)i.fromBufferAttribute(t,m+0),s.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yt.fromBufferAttribute(e,t),yt.normalize(),e.setXYZ(t,yt.x,yt.y,yt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,m=new l.constructor(c.length*h),p=0,f=0;for(let y=0,u=c.length;y<u;y++){p=o.isInterleavedBufferAttribute?c[y]*o.data.stride+o.offset:c[y]*h;for(let v=0;v<h;v++)m[f++]=l[p++]}return new Bt(m,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let c=e(i[o],n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,d=l.length;h<d;h++){let m=e(l[h],n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,m=l.length;d<m;d++){let p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],d=s[l];for(let m=0,p=d.length;m<p;m++)h.push(d[m].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vl=new Ge,Qn=new Ki,Jr=new rn,kl=new A,Ni=new A,Oi=new A,Bi=new A,La=new A,Qr=new A,es=new he,ts=new he,ns=new he,Wl=new A,Xl=new A,jl=new A,is=new A,rs=new A,ae=class extends Mt{constructor(e=new et,t=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Qr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],d=s[c];h!==0&&(La.fromBufferAttribute(d,e),a?Qr.addScaledVector(La,h):Qr.addScaledVector(La.sub(t),h))}t.add(Qr)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(s),Qn.copy(e.ray).recast(e.near),Jr.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(Jr,kl)===null||Qn.origin.distanceToSquared(kl)>(e.far-e.near)**2))return;Vl.copy(s).invert(),Qn.copy(e.ray).applyMatrix4(Vl),n.boundingBox!==null&&Qn.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Qn)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,m=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,y=m.length;f<y;f++){let u=m[f],v=a[u.materialIndex];for(let _=Math.max(u.start,p.start),g=Math.min(o.count,Math.min(u.start+u.count,p.start+p.count));_<g;_+=3)i=ss(this,v,e,n,l,h,d,o.getX(_),o.getX(_+1),o.getX(_+2)),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=u.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);f<y;f+=3)i=ss(this,a,e,n,l,h,d,o.getX(f),o.getX(f+1),o.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),t.push(i));else if(c!==void 0)if(Array.isArray(a))for(let f=0,y=m.length;f<y;f++){let u=m[f],v=a[u.materialIndex];for(let _=Math.max(u.start,p.start),g=Math.min(c.count,Math.min(u.start+u.count,p.start+p.count));_<g;_+=3)i=ss(this,v,e,n,l,h,d,_,_+1,_+2),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=u.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);f<y;f+=3)i=ss(this,a,e,n,l,h,d,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}};function ss(r,e,t,n,i,s,a,o,c,l){r.getVertexPosition(o,Ni),r.getVertexPosition(c,Oi),r.getVertexPosition(l,Bi);let h=(function(d,m,p,f,y,u,v,_){let g;if(g=m.side===Tt?f.intersectTriangle(v,u,y,!0,_):f.intersectTriangle(y,u,v,m.side===zn,_),g===null)return null;rs.copy(_),rs.applyMatrix4(d.matrixWorld);let T=p.ray.origin.distanceTo(rs);return T<p.near||T>p.far?null:{distance:T,point:rs.clone(),object:d}})(r,e,t,n,Ni,Oi,Bi,is);if(h){i&&(es.fromBufferAttribute(i,o),ts.fromBufferAttribute(i,c),ns.fromBufferAttribute(i,l),h.uv=si.getInterpolation(is,Ni,Oi,Bi,es,ts,ns,new he)),s&&(es.fromBufferAttribute(s,o),ts.fromBufferAttribute(s,c),ns.fromBufferAttribute(s,l),h.uv1=si.getInterpolation(is,Ni,Oi,Bi,es,ts,ns,new he),h.uv2=h.uv1),a&&(Wl.fromBufferAttribute(a,o),Xl.fromBufferAttribute(a,c),jl.fromBufferAttribute(a,l),h.normal=si.getInterpolation(is,Ni,Oi,Bi,Wl,Xl,jl,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new A,materialIndex:0};si.getNormal(Ni,Oi,Bi,d.normal),h.face=d}return h}var be=class r extends et{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],d=[],m=0,p=0;function f(y,u,v,_,g,T,M,b,S,w,L){let I=T/S,N=M/w,R=T/2,O=M/2,V=b/2,Y=S+1,ce=w+1,z=0,B=0,j=new A;for(let G=0;G<ce;G++){let Z=G*N-O;for(let pe=0;pe<Y;pe++){let D=pe*I-R;j[y]=D*_,j[u]=Z*g,j[v]=V,l.push(j.x,j.y,j.z),j[y]=0,j[u]=0,j[v]=b>0?1:-1,h.push(j.x,j.y,j.z),d.push(pe/S),d.push(1-G/w),z+=1}}for(let G=0;G<w;G++)for(let Z=0;Z<S;Z++){let pe=m+Z+Y*G,D=m+Z+Y*(G+1),C=m+(Z+1)+Y*(G+1),q=m+(Z+1)+Y*G;c.push(pe,D,q),c.push(D,C,q),B+=6}o.addGroup(p,B,L),p+=B,m+=z}f("z","y","x",-1,-1,n,t,e,a,s,0),f("z","y","x",1,-1,n,t,-e,a,s,1),f("x","z","y",1,1,e,n,t,i,a,2),f("x","z","y",1,-1,e,n,-t,i,a,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ji(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ct(r){let e={};for(let t=0;t<r.length;t++){let n=Ji(r[t]);for(let i in n)e[i]=n[i]}return e}function Oc(r){return r.getRenderTarget()===null?r.outputColorSpace:Qe.workingColorSpace}var Lh={clone:Ji,merge:Ct},Cn=class extends An{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ji(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},wr=class extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=$i}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_t=class extends wr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Tr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Wi*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Tr*Math.atan(Math.tan(.5*Wi*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Wi*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hi=-90,eo=class extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new _t(Hi,1,e,t);i.layers=this.layers,this.add(i);let s=new _t(Hi,1,e,t);s.layers=this.layers,this.add(s);let a=new _t(Hi,1,e,t);a.layers=this.layers,this.add(a);let o=new _t(Hi,1,e,t);o.layers=this.layers,this.add(o);let c=new _t(Hi,1,e,t);c.layers=this.layers,this.add(c);let l=new _t(Hi,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===$i)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==Es)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,d=e.getRenderTarget(),m=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,m,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Ds=class extends Vt{constructor(e,t,n,i,s,a,o,c,l,h){super(e=e!==void 0?e:[],t=t!==void 0?t:qi,n,i,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},to=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(_r("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===ci?Je:cn),this.texture=new Ds(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Qt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new be(5,5,5),s=new Cn({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tt,blending:0});s.uniforms.tEquirect.value=t;let a=new ae(i,s),o=t.minFilter;return t.minFilter===vs&&(t.minFilter=Qt),new eo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},Ia=new A,Ih=new A,Dh=new Ve,Sn=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ia.subVectors(n,t).cross(Ih.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ia),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Dh.getNormalMatrix(e),i=this.coplanarPoint(Ia).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ei=new rn,as=new A,Qi=class{constructor(e=new Sn,t=new Sn,n=new Sn,i=new Sn,s=new Sn,a=new Sn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],d=i[6],m=i[7],p=i[8],f=i[9],y=i[10],u=i[11],v=i[12],_=i[13],g=i[14],T=i[15];if(n[0].setComponents(c-s,m-l,u-p,T-v).normalize(),n[1].setComponents(c+s,m+l,u+p,T+v).normalize(),n[2].setComponents(c+a,m+h,u+f,T+_).normalize(),n[3].setComponents(c-a,m-h,u-f,T-_).normalize(),n[4].setComponents(c-o,m-d,u-y,T-g).normalize(),t===$i)n[5].setComponents(c+o,m+d,u+y,T+g).normalize();else{if(t!==Es)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,d,y,g).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(e){return ei.center.set(0,0,0),ei.radius=.7071067811865476,ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(as.x=i.normal.x>0?e.max.x:e.min.x,as.y=i.normal.y>0?e.max.y:e.min.y,as.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(as)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Bc(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Uh(r,e){let t=e.isWebGL2,n=new WeakMap;return{get:function(i){return i.isInterleavedBufferAttribute&&(i=i.data),n.get(i)},remove:function(i){i.isInterleavedBufferAttribute&&(i=i.data);let s=n.get(i);s&&(r.deleteBuffer(s.buffer),n.delete(i))},update:function(i,s){if(i.isGLBufferAttribute){let o=n.get(i);return void((!o||o.version<i.version)&&n.set(i,{buffer:i.buffer,type:i.type,bytesPerElement:i.elementSize,version:i.version}))}i.isInterleavedBufferAttribute&&(i=i.data);let a=n.get(i);if(a===void 0)n.set(i,(function(o,c){let l=o.array,h=o.usage,d=l.byteLength,m=r.createBuffer(),p;if(r.bindBuffer(c,m),r.bufferData(c,l,h),o.onUploadCallback(),l instanceof Float32Array)p=r.FLOAT;else if(l instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");p=r.HALF_FLOAT}else p=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=r.SHORT;else if(l instanceof Uint32Array)p=r.UNSIGNED_INT;else if(l instanceof Int32Array)p=r.INT;else if(l instanceof Int8Array)p=r.BYTE;else if(l instanceof Uint8Array)p=r.UNSIGNED_BYTE;else{if(!(l instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);p=r.UNSIGNED_BYTE}return{buffer:m,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}})(i,s));else if(a.version<i.version){if(a.size!==i.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,c,l){let h=c.array,d=c._updateRange,m=c.updateRanges;if(r.bindBuffer(l,o),d.count===-1&&m.length===0&&r.bufferSubData(l,0,h),m.length!==0){for(let p=0,f=m.length;p<f;p++){let y=m[p];t?r.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count):r.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h.subarray(y.start,y.start+y.count))}c.clearUpdateRanges()}d.count!==-1&&(t?r.bufferSubData(l,d.offset*h.BYTES_PER_ELEMENT,h,d.offset,d.count):r.bufferSubData(l,d.offset*h.BYTES_PER_ELEMENT,h.subarray(d.offset,d.offset+d.count)),d.count=-1),c.onUploadCallback()})(a.buffer,i,s),a.version=i.version}}}}var un=class r extends et{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,d=e/o,m=t/c,p=[],f=[],y=[],u=[];for(let v=0;v<h;v++){let _=v*m-a;for(let g=0;g<l;g++){let T=g*d-s;f.push(T,-_,0),y.push(0,0,1),u.push(g/o),u.push(1-v/c)}}for(let v=0;v<c;v++)for(let _=0;_<o;_++){let g=_+l*v,T=_+l*(v+1),M=_+1+l*(v+1),b=_+1+l*v;p.push(g,T,b),p.push(T,M,b)}this.setIndex(p),this.setAttribute("position",new Ce(f,3)),this.setAttribute("normal",new Ce(y,3)),this.setAttribute("uv",new Ce(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},ze={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},ge={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},on={basic:{uniforms:Ct([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Ct([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Te(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Ct([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Ct([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Ct([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Te(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Ct([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Ct([ge.points,ge.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Ct([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Ct([ge.common,ge.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Ct([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Ct([ge.sprite,ge.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:Ct([ge.common,ge.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:Ct([ge.lights,ge.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};on.physical={uniforms:Ct([on.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var os={r:0,b:0,g:0};function Nh(r,e,t,n,i,s,a){let o=new Te(0),c,l,h=s===!0?0:1,d=null,m=0,p=null;function f(y,u){y.getRGB(os,Oc(r)),n.buffers.color.setClear(os.r,os.g,os.b,u,a)}return{getClearColor:function(){return o},setClearColor:function(y,u=1){o.set(y),h=u,f(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(y){h=y,f(o,h)},render:function(y,u){let v=!1,_=u.isScene===!0?u.background:null;_&&_.isTexture&&(_=(u.backgroundBlurriness>0?t:e).get(_)),_===null?f(o,h):_&&_.isColor&&(f(_,1),v=!0);let g=r.xr.getEnvironmentBlendMode();g==="additive"?n.buffers.color.setClear(0,0,0,1,a):g==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||v)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Zs)?(l===void 0&&(l=new ae(new be(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:Ji(on.backgroundCube.uniforms),vertexShader:on.backgroundCube.vertexShader,fragmentShader:on.backgroundCube.fragmentShader,side:Tt,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(_.colorSpace)!==it,d===_&&m===_.version&&p===r.toneMapping||(l.material.needsUpdate=!0,d=_,m=_.version,p=r.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ae(new un(2,2),new Cn({name:"BackgroundMaterial",uniforms:Ji(on.background.uniforms),vertexShader:on.background.vertexShader,fragmentShader:on.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(_.colorSpace)!==it,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),d===_&&m===_.version&&p===r.toneMapping||(c.material.needsUpdate=!0,d=_,m=_.version,p=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}}}function Oh(r,e,t,n){let i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||s!==null,o={},c=p(null),l=c,h=!1;function d(M){return n.isWebGL2?r.bindVertexArray(M):s.bindVertexArrayOES(M)}function m(M){return n.isWebGL2?r.deleteVertexArray(M):s.deleteVertexArrayOES(M)}function p(M){let b=[],S=[],w=[];for(let L=0;L<i;L++)b[L]=0,S[L]=0,w[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:S,attributeDivisors:w,object:M,attributes:{},index:null}}function f(){let M=l.newAttributes;for(let b=0,S=M.length;b<S;b++)M[b]=0}function y(M){u(M,0)}function u(M,b){let S=l.newAttributes,w=l.enabledAttributes,L=l.attributeDivisors;S[M]=1,w[M]===0&&(r.enableVertexAttribArray(M),w[M]=1),L[M]!==b&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](M,b),L[M]=b)}function v(){let M=l.newAttributes,b=l.enabledAttributes;for(let S=0,w=b.length;S<w;S++)b[S]!==M[S]&&(r.disableVertexAttribArray(S),b[S]=0)}function _(M,b,S,w,L,I,N){N===!0?r.vertexAttribIPointer(M,b,S,L,I):r.vertexAttribPointer(M,b,S,w,L,I)}function g(){T(),h=!0,l!==c&&(l=c,d(l.object))}function T(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:function(M,b,S,w,L){let I=!1;if(a){let N=(function(R,O,V){let Y=V.wireframe===!0,ce=o[R.id];ce===void 0&&(ce={},o[R.id]=ce);let z=ce[O.id];z===void 0&&(z={},ce[O.id]=z);let B=z[Y];return B===void 0&&(B=p(n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()),z[Y]=B),B})(w,S,b);l!==N&&(l=N,d(l.object)),I=(function(R,O,V,Y){let ce=l.attributes,z=O.attributes,B=0,j=V.getAttributes();for(let G in j)if(j[G].location>=0){let Z=ce[G],pe=z[G];if(pe===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(pe=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(pe=R.instanceColor)),Z===void 0||Z.attribute!==pe||pe&&Z.data!==pe.data)return!0;B++}return l.attributesNum!==B||l.index!==Y})(M,w,S,L),I&&(function(R,O,V,Y){let ce={},z=O.attributes,B=0,j=V.getAttributes();for(let G in j)if(j[G].location>=0){let Z=z[G];Z===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(Z=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(Z=R.instanceColor));let pe={};pe.attribute=Z,Z&&Z.data&&(pe.data=Z.data),ce[G]=pe,B++}l.attributes=ce,l.attributesNum=B,l.index=Y})(M,w,S,L)}else{let N=b.wireframe===!0;l.geometry===w.id&&l.program===S.id&&l.wireframe===N||(l.geometry=w.id,l.program=S.id,l.wireframe=N,I=!0)}L!==null&&t.update(L,r.ELEMENT_ARRAY_BUFFER),(I||h)&&(h=!1,(function(N,R,O,V){if(n.isWebGL2===!1&&(N.isInstancedMesh||V.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;f();let Y=V.attributes,ce=O.getAttributes(),z=R.defaultAttributeValues;for(let B in ce){let j=ce[B];if(j.location>=0){let G=Y[B];if(G===void 0&&(B==="instanceMatrix"&&N.instanceMatrix&&(G=N.instanceMatrix),B==="instanceColor"&&N.instanceColor&&(G=N.instanceColor)),G!==void 0){let Z=G.normalized,pe=G.itemSize,D=t.get(G);if(D===void 0)continue;let C=D.buffer,q=D.type,re=D.bytesPerElement,F=n.isWebGL2===!0&&(q===r.INT||q===r.UNSIGNED_INT||G.gpuType===wc);if(G.isInterleavedBufferAttribute){let te=G.data,k=te.stride,X=G.offset;if(te.isInstancedInterleavedBuffer){for(let $=0;$<j.locationSize;$++)u(j.location+$,te.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let $=0;$<j.locationSize;$++)y(j.location+$);r.bindBuffer(r.ARRAY_BUFFER,C);for(let $=0;$<j.locationSize;$++)_(j.location+$,pe/j.locationSize,q,Z,k*re,(X+pe/j.locationSize*$)*re,F)}else{if(G.isInstancedBufferAttribute){for(let te=0;te<j.locationSize;te++)u(j.location+te,G.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let te=0;te<j.locationSize;te++)y(j.location+te);r.bindBuffer(r.ARRAY_BUFFER,C);for(let te=0;te<j.locationSize;te++)_(j.location+te,pe/j.locationSize,q,Z,pe*re,pe/j.locationSize*te*re,F)}}else if(z!==void 0){let Z=z[B];if(Z!==void 0)switch(Z.length){case 2:r.vertexAttrib2fv(j.location,Z);break;case 3:r.vertexAttrib3fv(j.location,Z);break;case 4:r.vertexAttrib4fv(j.location,Z);break;default:r.vertexAttrib1fv(j.location,Z)}}}}v()})(M,b,S,w),L!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))},reset:g,resetDefaultState:T,dispose:function(){g();for(let M in o){let b=o[M];for(let S in b){let w=b[S];for(let L in w)m(w[L].object),delete w[L];delete b[S]}delete o[M]}},releaseStatesOfGeometry:function(M){if(o[M.id]===void 0)return;let b=o[M.id];for(let S in b){let w=b[S];for(let L in w)m(w[L].object),delete w[L];delete b[S]}delete o[M.id]},releaseStatesOfProgram:function(M){for(let b in o){let S=o[b];if(S[M.id]===void 0)continue;let w=S[M.id];for(let L in w)m(w[L].object),delete w[L];delete S[M.id]}},initAttributes:f,enableAttribute:y,disableUnusedAttributes:v}}function Bh(r,e,t,n){let i=n.isWebGL2,s;this.setMode=function(a){s=a},this.render=function(a,o){r.drawArrays(s,a,o),t.update(o,s,1)},this.renderInstances=function(a,o,c){if(c===0)return;let l,h;if(i)l=r,h="drawArraysInstanced";else if(l=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",l===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");l[h](s,a,o,c),t.update(o,s,c)},this.renderMultiDraw=function(a,o,c){if(c===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<c;h++)this.render(a[h],o[h]);else{l.multiDrawArraysWEBGL(s,a,0,o,0,c);let h=0;for(let d=0;d<c;d++)h+=o[d];t.update(h,s,1)}}}function Hh(r,e,t){let n;function i(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=i(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let c=s||e.has("WEBGL_draw_buffers"),l=t.logarithmicDepthBuffer===!0,h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),u=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,g=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:c,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:i,precision:a,logarithmicDepthBuffer:l,maxTextures:h,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:y,maxVaryings:u,maxFragmentUniforms:v,vertexTextures:_,floatFragmentTextures:g,floatVertexTextures:_&&g,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}function Fh(r){let e=this,t=null,n=0,i=!1,s=!1,a=new Sn,o=new Ve,c={value:null,needsUpdate:!1};function l(h,d,m,p){let f=h!==null?h.length:0,y=null;if(f!==0){if(y=c.value,p!==!0||y===null){let u=m+4*f,v=d.matrixWorldInverse;o.getNormalMatrix(v),(y===null||y.length<u)&&(y=new Float32Array(u));for(let _=0,g=m;_!==f;++_,g+=4)a.copy(h[_]).applyMatrix4(v,o),a.normal.toArray(y,g),y[g+3]=a.constant}c.value=y,c.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,y}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let m=h.length!==0||d||n!==0||i;return i=d,n=h.length,m},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=l(h,d,0)},this.setState=function(h,d,m){let p=h.clippingPlanes,f=h.clipIntersection,y=h.clipShadows,u=r.get(h);if(!i||p===null||p.length===0||s&&!y)s?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let v=s?0:n,_=4*v,g=u.clippingState||null;c.value=g,g=l(p,d,_,m);for(let T=0;T!==_;++T)g[T]=t[T];u.clippingState=g,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=v}}}function zh(r){let e=new WeakMap;function t(i,s){return s===ja?i.mapping=qi:s===qa&&(i.mapping=Yi),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===ja||s===qa){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new to(a.height/2);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var Us=class extends wr{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ql=[.125,.215,.35,.446,.526,.582],fr=20,Da=new Us,Yl=new Te,Ua=null,Na=0,Oa=0,ti=(1+Math.sqrt(5))/2,Fi=1/ti,Zl=[new A(1,1,1),new A(-1,1,1),new A(1,1,-1),new A(-1,1,-1),new A(0,ti,Fi),new A(0,ti,-Fi),new A(Fi,0,ti),new A(-Fi,0,ti),new A(ti,Fi,0),new A(-ti,Fi,0)],Ns=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Ua=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Oa=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ua,Na,Oa),e.scissorTest=!1,ls(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qi||e.mapping===Yi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ua=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Oa=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:Sr,format:ln,colorSpace:wn,depthBuffer:!1},i=$l(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$l(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],c=[],l=[],h=a,d=a-4+1+ql.length;for(let m=0;m<d;m++){let p=Math.pow(2,h);c.push(p);let f=1/p;m>a-4?f=ql[m-a+4-1]:m===0&&(f=0),l.push(f);let y=1/(p-2),u=-y,v=1+y,_=[u,u,v,u,v,v,u,u,v,v,u,v],g=6,T=6,M=3,b=2,S=1,w=new Float32Array(M*T*g),L=new Float32Array(b*T*g),I=new Float32Array(S*T*g);for(let R=0;R<g;R++){let O=R%3*2/3-1,V=R>2?0:-1,Y=[O,V,0,O+2/3,V,0,O+2/3,V+1,0,O,V,0,O+2/3,V+1,0,O,V+1,0];w.set(Y,M*T*R),L.set(_,b*T*R);let ce=[R,R,R,R,R,R];I.set(ce,S*T*R)}let N=new et;N.setAttribute("position",new Bt(w,M)),N.setAttribute("uv",new Bt(L,b)),N.setAttribute("faceIndex",new Bt(I,S)),o.push(N),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(s)),this._blurMaterial=(function(a,o,c){let l=new Float32Array(fr),h=new A(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:fr,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:zo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new ae(this._lodPlanes[0],e);this._renderer.compile(t,Da)}_sceneToCubeUV(e,t,n,i){let s=new _t(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,h=c.toneMapping;c.getClearColor(Yl),c.toneMapping=Hn,c.autoClear=!1;let d=new Ye({name:"PMREM.Background",side:Tt,depthWrite:!1,depthTest:!1}),m=new ae(new be,d),p=!1,f=e.background;f?f.isColor&&(d.color.copy(f),e.background=null,p=!0):(d.color.copy(Yl),p=!0);for(let y=0;y<6;y++){let u=y%3;u===0?(s.up.set(0,a[y],0),s.lookAt(o[y],0,0)):u===1?(s.up.set(0,0,a[y]),s.lookAt(0,o[y],0)):(s.up.set(0,a[y],0),s.lookAt(0,0,o[y]));let v=this._cubeSize;ls(i,u*v,y>2?v:0,v,v),c.setRenderTarget(i),p&&c.render(m,s),c.render(e,s)}m.geometry.dispose(),m.material.dispose(),c.toneMapping=h,c.autoClear=l,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===qi||e.mapping===Yi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kl());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new ae(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;ls(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Da)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=Zl[(i-1)%Zl.length];this._blur(e,i-1,i,s,a)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new ae(this._lodPlanes[i],l),d=l.uniforms,m=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*m):2*Math.PI/39,f=s/p,y=isFinite(s)?1+Math.floor(3*f):fr;y>fr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to 20`);let u=[],v=0;for(let T=0;T<fr;++T){let M=T/f,b=Math.exp(-M*M/2);u.push(b),T===0?v+=b:T<y&&(v+=2*b)}for(let T=0;T<u.length;T++)u[T]=u[T]/v;d.envMap.value=e.texture,d.samples.value=y,d.weights.value=u,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=p,d.mipInt.value=_-n;let g=this._sizeLods[i];ls(t,3*g*(i>_-4?i-_+4:0),4*(this._cubeSize-g),3*g,2*g),c.setRenderTarget(t),c.render(h,Da)}};function $l(r,e,t){let n=new Rn(r,e,t);return n.texture.mapping=Zs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ls(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Kl(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Jl(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function zo(){return`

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
	`}function Gh(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===ja||s===qa,o=s===qi||s===Yi;if(a||o){if(i.isRenderTargetTexture&&i.needsPMREMUpdate===!0){i.needsPMREMUpdate=!1;let c=e.get(i);return t===null&&(t=new Ns(r)),c=a?t.fromEquirectangular(i,c):t.fromCubemap(i,c),e.set(i,c),c.texture}if(e.has(i))return e.get(i).texture;{let c=i.image;if(a&&c&&c.height>0||o&&c&&(function(l){let h=0,d=6;for(let m=0;m<d;m++)l[m]!==void 0&&h++;return h===d})(c)){t===null&&(t=new Ns(r));let l=a?t.fromEquirectangular(i):t.fromCubemap(i);return e.set(i,l),i.addEventListener("dispose",n),l.texture}return null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Vh(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function kh(r,e,t,n){let i={},s=new WeakMap;function a(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let d in l.attributes)e.remove(l.attributes[d]);for(let d in l.morphAttributes){let m=l.morphAttributes[d];for(let p=0,f=m.length;p<f;p++)e.remove(m[p])}l.removeEventListener("dispose",a),delete i[l.id];let h=s.get(l);h&&(e.remove(h),s.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,d=c.attributes.position,m=0;if(h!==null){let y=h.array;m=h.version;for(let u=0,v=y.length;u<v;u+=3){let _=y[u+0],g=y[u+1],T=y[u+2];l.push(_,g,g,T,T,_)}}else{if(d===void 0)return;{let y=d.array;m=d.version;for(let u=0,v=y.length/3-1;u<v;u+=3){let _=u+0,g=u+1,T=u+2;l.push(_,g,g,T,T,_)}}}let p=new(Uc(l)?Is:Ls)(l,1);p.version=m;let f=s.get(c);f&&e.remove(f),s.set(c,p)}return{get:function(c,l){return i[l.id]===!0||(l.addEventListener("dispose",a),i[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let d in l)e.update(l[d],r.ARRAY_BUFFER);let h=c.morphAttributes;for(let d in h){let m=h[d];for(let p=0,f=m.length;p<f;p++)e.update(m[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(c){let l=s.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return s.get(c)}}}function Wh(r,e,t,n){let i=n.isWebGL2,s,a,o;this.setMode=function(c){s=c},this.setIndex=function(c){a=c.type,o=c.bytesPerElement},this.render=function(c,l){r.drawElements(s,l,a,c*o),t.update(l,s,1)},this.renderInstances=function(c,l,h){if(h===0)return;let d,m;if(i)d=r,m="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",d===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");d[m](s,l,a,c*o,h),t.update(l,s,h)},this.renderMultiDraw=function(c,l,h){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<h;m++)this.render(c[m]/o,l[m]);else{d.multiDrawElementsWEBGL(s,l,0,a,c,0,h);let m=0;for(let p=0;p<h;p++)m+=l[p];t.update(m,s,1)}}}function Xh(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function jh(r,e){return r[0]-e[0]}function qh(r,e){return Math.abs(e[1])-Math.abs(r[1])}function Yh(r,e,t){let n={},i=new Float32Array(8),s=new WeakMap,a=new ut,o=[];for(let c=0;c<8;c++)o[c]=[c,0];return{update:function(c,l,h){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let m=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=m!==void 0?m.length:0,f=s.get(l);if(f===void 0||f.count!==p){let O=function(){N.dispose(),s.delete(l),l.removeEventListener("dispose",O)};f!==void 0&&f.texture.dispose();let v=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,g=l.morphAttributes.color!==void 0,T=l.morphAttributes.position||[],M=l.morphAttributes.normal||[],b=l.morphAttributes.color||[],S=0;v===!0&&(S=1),_===!0&&(S=2),g===!0&&(S=3);let w=l.attributes.position.count*S,L=1;w>e.maxTextureSize&&(L=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let I=new Float32Array(w*L*4*p),N=new As(I,w,L,p);N.type=Bn,N.needsUpdate=!0;let R=4*S;for(let V=0;V<p;V++){let Y=T[V],ce=M[V],z=b[V],B=w*L*4*V;for(let j=0;j<Y.count;j++){let G=j*R;v===!0&&(a.fromBufferAttribute(Y,j),I[B+G+0]=a.x,I[B+G+1]=a.y,I[B+G+2]=a.z,I[B+G+3]=0),_===!0&&(a.fromBufferAttribute(ce,j),I[B+G+4]=a.x,I[B+G+5]=a.y,I[B+G+6]=a.z,I[B+G+7]=0),g===!0&&(a.fromBufferAttribute(z,j),I[B+G+8]=a.x,I[B+G+9]=a.y,I[B+G+10]=a.z,I[B+G+11]=z.itemSize===4?a.w:1)}}f={count:p,texture:N,size:new he(w,L)},s.set(l,f),l.addEventListener("dispose",O)}let y=0;for(let v=0;v<d.length;v++)y+=d[v];let u=l.morphTargetsRelative?1:1-y;h.getUniforms().setValue(r,"morphTargetBaseInfluence",u),h.getUniforms().setValue(r,"morphTargetInfluences",d),h.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}else{let m=d===void 0?0:d.length,p=n[l.id];if(p===void 0||p.length!==m){p=[];for(let _=0;_<m;_++)p[_]=[_,0];n[l.id]=p}for(let _=0;_<m;_++){let g=p[_];g[0]=_,g[1]=d[_]}p.sort(qh);for(let _=0;_<8;_++)_<m&&p[_][1]?(o[_][0]=p[_][0],o[_][1]=p[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(jh);let f=l.morphAttributes.position,y=l.morphAttributes.normal,u=0;for(let _=0;_<8;_++){let g=o[_],T=g[0],M=g[1];T!==Number.MAX_SAFE_INTEGER&&M?(f&&l.getAttribute("morphTarget"+_)!==f[T]&&l.setAttribute("morphTarget"+_,f[T]),y&&l.getAttribute("morphNormal"+_)!==y[T]&&l.setAttribute("morphNormal"+_,y[T]),i[_]=M,u+=M):(f&&l.hasAttribute("morphTarget"+_)===!0&&l.deleteAttribute("morphTarget"+_),y&&l.hasAttribute("morphNormal"+_)===!0&&l.deleteAttribute("morphNormal"+_),i[_]=0)}let v=l.morphTargetsRelative?1:1-u;h.getUniforms().setValue(r,"morphTargetBaseInfluence",v),h.getUniforms().setValue(r,"morphTargetInfluences",i)}}}}function Zh(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,c=a.geometry,l=e.get(a,c);if(i.get(l)!==o&&(e.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return l},dispose:function(){i=new WeakMap}}}var Os=class extends Vt{constructor(e,t,n,i,s,a,o,c,l,h){if((h=h!==void 0?h:li)!==li&&h!==Zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===li&&(n=On),n===void 0&&h===Zi&&(n=oi),super(null,i,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Pt,this.minFilter=c!==void 0?c:Pt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Hc=new Vt,Fc=new Os(1,1);Fc.compareFunction=515;var zc=new As,Gc=new Qa,Vc=new Ds,Ql=[],ec=[],tc=new Float32Array(16),nc=new Float32Array(9),ic=new Float32Array(4);function rr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Ql[i];if(s===void 0&&(s=new Float32Array(i),Ql[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function pt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function mt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Ks(r,e){let t=ec[e];t===void 0&&(t=new Int32Array(e),ec[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function $h(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Kh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;r.uniform2fv(this.addr,e),mt(t,e)}}function Jh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pt(t,e))return;r.uniform3fv(this.addr,e),mt(t,e)}}function Qh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;r.uniform4fv(this.addr,e),mt(t,e)}}function eu(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(pt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,n))return;ic.set(n),r.uniformMatrix2fv(this.addr,!1,ic),mt(t,n)}}function tu(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(pt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,n))return;nc.set(n),r.uniformMatrix3fv(this.addr,!1,nc),mt(t,n)}}function nu(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(pt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,n))return;tc.set(n),r.uniformMatrix4fv(this.addr,!1,tc),mt(t,n)}}function iu(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function ru(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;r.uniform2iv(this.addr,e),mt(t,e)}}function su(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pt(t,e))return;r.uniform3iv(this.addr,e),mt(t,e)}}function au(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;r.uniform4iv(this.addr,e),mt(t,e)}}function ou(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function lu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;r.uniform2uiv(this.addr,e),mt(t,e)}}function cu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pt(t,e))return;r.uniform3uiv(this.addr,e),mt(t,e)}}function hu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;r.uniform4uiv(this.addr,e),mt(t,e)}}function uu(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s=this.type===r.SAMPLER_2D_SHADOW?Fc:Hc;t.setTexture2D(e||s,i)}function du(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Gc,i)}function pu(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Vc,i)}function mu(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||zc,i)}function fu(r,e){r.uniform1fv(this.addr,e)}function gu(r,e){let t=rr(e,this.size,2);r.uniform2fv(this.addr,t)}function vu(r,e){let t=rr(e,this.size,3);r.uniform3fv(this.addr,t)}function yu(r,e){let t=rr(e,this.size,4);r.uniform4fv(this.addr,t)}function _u(r,e){let t=rr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function xu(r,e){let t=rr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Mu(r,e){let t=rr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function bu(r,e){r.uniform1iv(this.addr,e)}function Eu(r,e){r.uniform2iv(this.addr,e)}function Su(r,e){r.uniform3iv(this.addr,e)}function Tu(r,e){r.uniform4iv(this.addr,e)}function wu(r,e){r.uniform1uiv(this.addr,e)}function Ru(r,e){r.uniform2uiv(this.addr,e)}function Au(r,e){r.uniform3uiv(this.addr,e)}function Cu(r,e){r.uniform4uiv(this.addr,e)}function Pu(r,e,t){let n=this.cache,i=e.length,s=Ks(t,i);pt(n,s)||(r.uniform1iv(this.addr,s),mt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Hc,s[a])}function Lu(r,e,t){let n=this.cache,i=e.length,s=Ks(t,i);pt(n,s)||(r.uniform1iv(this.addr,s),mt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Gc,s[a])}function Iu(r,e,t){let n=this.cache,i=e.length,s=Ks(t,i);pt(n,s)||(r.uniform1iv(this.addr,s),mt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Vc,s[a])}function Du(r,e,t){let n=this.cache,i=e.length,s=Ks(t,i);pt(n,s)||(r.uniform1iv(this.addr,s),mt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||zc,s[a])}var no=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return $h;case 35664:return Kh;case 35665:return Jh;case 35666:return Qh;case 35674:return eu;case 35675:return tu;case 35676:return nu;case 5124:case 35670:return iu;case 35667:case 35671:return ru;case 35668:case 35672:return su;case 35669:case 35673:return au;case 5125:return ou;case 36294:return lu;case 36295:return cu;case 36296:return hu;case 35678:case 36198:case 36298:case 36306:case 35682:return uu;case 35679:case 36299:case 36307:return du;case 35680:case 36300:case 36308:case 36293:return pu;case 36289:case 36303:case 36311:case 36292:return mu}})(t.type)}},io=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return fu;case 35664:return gu;case 35665:return vu;case 35666:return yu;case 35674:return _u;case 35675:return xu;case 35676:return Mu;case 5124:case 35670:return bu;case 35667:case 35671:return Eu;case 35668:case 35672:return Su;case 35669:case 35673:return Tu;case 5125:return wu;case 36294:return Ru;case 36295:return Au;case 36296:return Cu;case 35678:case 36198:case 36298:case 36306:case 35682:return Pu;case 35679:case 36299:case 36307:return Lu;case 35680:case 36300:case 36308:case 36293:return Iu;case 36289:case 36303:case 36311:case 36292:return Du}})(t.type)}},ro=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},Ba=/(\w+)(\])?(\[|\.)?/g;function rc(r,e){r.seq.push(e),r.map[e.id]=e}function Uu(r,e,t){let n=r.name,i=n.length;for(Ba.lastIndex=0;;){let s=Ba.exec(n),a=Ba.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o|=0),l===void 0||l==="["&&a+2===i){rc(t,l===void 0?new no(o,r,e):new io(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new ro(o),rc(t,h)),t=h}}}var ji=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);Uu(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function sc(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var Nu=37297,Ou=0;function ac(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,c){let l=o.split(`
`),h=[],d=Math.max(c-6,0),m=Math.min(c+6,l.length);for(let p=d;p<m;p++){let f=p+1;h.push(`${f===c?">":" "} ${f}: ${l[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function Bu(r,e){let t=(function(n){let i=Qe.getPrimaries(Qe.workingColorSpace),s=Qe.getPrimaries(n),a;switch(i===s?a="":i===bs&&s===Ms?a="LinearDisplayP3ToLinearSRGB":i===Ms&&s===bs&&(a="LinearSRGBToLinearDisplayP3"),n){case wn:case $s:return[a,"LinearTransferOETF"];case Je:case Fo:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[a,"LinearTransferOETF"]}})(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Hu(r,e){let t;switch(e){case ch:t="Linear";break;case hh:t="Reinhard";break;case uh:t="OptimizedCineon";break;case dh:t="ACESFilmic";break;case mh:t="AgX";break;case ph:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function zi(r){return r!==""}function oc(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lc(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fu=/^[ \t]*#include +<([\w\d./]+)>/gm;function so(r){return r.replace(Fu,Gu)}var zu=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Gu(r,e){let t=ze[e];if(t===void 0){let n=zu.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return so(t)}var Vu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cc(r){return r.replace(Vu,ku)}function ku(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function hc(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Wu(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=(function(R){let O="SHADOWMAP_TYPE_BASIC";return R.shadowMapType===Sc?O="SHADOWMAP_TYPE_PCF":R.shadowMapType===ah?O="SHADOWMAP_TYPE_PCF_SOFT":R.shadowMapType===En&&(O="SHADOWMAP_TYPE_VSM"),O})(t),l=(function(R){let O="ENVMAP_TYPE_CUBE";if(R.envMap)switch(R.envMapMode){case qi:case Yi:O="ENVMAP_TYPE_CUBE";break;case Zs:O="ENVMAP_TYPE_CUBE_UV"}return O})(t),h=(function(R){let O="ENVMAP_MODE_REFLECTION";return R.envMap&&R.envMapMode===Yi&&(O="ENVMAP_MODE_REFRACTION"),O})(t),d=(function(R){let O="ENVMAP_BLENDING_NONE";if(R.envMap)switch(R.combine){case Ys:O="ENVMAP_BLENDING_MULTIPLY";break;case oh:O="ENVMAP_BLENDING_MIX";break;case lh:O="ENVMAP_BLENDING_ADD"}return O})(t),m=(function(R){let O=R.envMapCubeUVHeight;if(O===null)return null;let V=Math.log2(O)-2,Y=1/O;return{texelWidth:1/(3*Math.max(Math.pow(2,V),112)),texelHeight:Y,maxMip:V}})(t),p=t.isWebGL2?"":(function(R){return[R.extensionDerivatives||R.envMapCubeUVHeight||R.bumpMap||R.normalMapTangentSpace||R.clearcoatNormalMap||R.flatShading||R.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(R.extensionFragDepth||R.logarithmicDepthBuffer)&&R.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",R.extensionDrawBuffers&&R.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(R.extensionShaderTextureLOD||R.envMap||R.transmission)&&R.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(zi).join(`
`)})(t),f=(function(R){return[R.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(zi).join(`
`)})(t),y=(function(R){let O=[];for(let V in R){let Y=R[V];Y!==!1&&O.push("#define "+V+" "+Y)}return O.join(`
`)})(s),u=i.createProgram(),v,_,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(zi).join(`
`),v.length>0&&(v+=`
`),_=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(zi).join(`
`),_.length>0&&(_+=`
`)):(v=[hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zi).join(`
`),_=[p,hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hn?"#define TONE_MAPPING":"",t.toneMapping!==Hn?ze.tonemapping_pars_fragment:"",t.toneMapping!==Hn?Hu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,Bu("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zi).join(`
`)),a=so(a),a=oc(a,t),a=lc(a,t),o=so(o),o=oc(o,t),o=lc(o,t),a=cc(a),o=cc(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let T=g+v+a,M=g+_+o,b=sc(i,i.VERTEX_SHADER,T),S=sc(i,i.FRAGMENT_SHADER,M);function w(R){if(r.debug.checkShaderErrors){let O=i.getProgramInfoLog(u).trim(),V=i.getShaderInfoLog(b).trim(),Y=i.getShaderInfoLog(S).trim(),ce=!0,z=!0;if(i.getProgramParameter(u,i.LINK_STATUS)===!1)if(ce=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,u,b,S);else{let B=ac(i,b,"vertex"),j=ac(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(u,i.VALIDATE_STATUS)+`

Program Info Log: `+O+`
`+B+`
`+j)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):V!==""&&Y!==""||(z=!1);z&&(R.diagnostics={runnable:ce,programLog:O,vertexShader:{log:V,prefix:v},fragmentShader:{log:Y,prefix:_}})}i.deleteShader(b),i.deleteShader(S),L=new ji(i,u),I=(function(O,V){let Y={},ce=O.getProgramParameter(V,O.ACTIVE_ATTRIBUTES);for(let z=0;z<ce;z++){let B=O.getActiveAttrib(V,z),j=B.name,G=1;B.type===O.FLOAT_MAT2&&(G=2),B.type===O.FLOAT_MAT3&&(G=3),B.type===O.FLOAT_MAT4&&(G=4),Y[j]={type:B.type,location:O.getAttribLocation(V,j),locationSize:G}}return Y})(i,u)}let L,I;i.attachShader(u,b),i.attachShader(u,S),t.index0AttributeName!==void 0?i.bindAttribLocation(u,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(u,0,"position"),i.linkProgram(u),this.getUniforms=function(){return L===void 0&&w(this),L},this.getAttributes=function(){return I===void 0&&w(this),I};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=i.getProgramParameter(u,Nu)),N},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(u),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ou++,this.cacheKey=e,this.usedTimes=1,this.program=u,this.vertexShader=b,this.fragmentShader=S,this}var Xu=0,ao=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new oo(e),t.set(e,n)),n}},oo=class{constructor(e){this.id=Xu++,this.code=e,this.usedTimes=0}};function ju(r,e,t,n,i,s,a){let o=new Ps,c=new ao,l=[],h=i.isWebGL2,d=i.logarithmicDepthBuffer,m=i.vertexTextures,p=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(u){return u===0?"uv":`uv${u}`}return{getParameters:function(u,v,_,g,T){let M=g.fog,b=T.geometry,S=u.isMeshStandardMaterial?g.environment:null,w=(u.isMeshStandardMaterial?t:e).get(u.envMap||S),L=w&&w.mapping===Zs?w.image.height:null,I=f[u.type];u.precision!==null&&(p=i.getMaxPrecision(u.precision),p!==u.precision&&console.warn("THREE.WebGLProgram.getParameters:",u.precision,"not supported, using",p,"instead."));let N=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,R=N!==void 0?N.length:0,O,V,Y,ce,z=0;if(b.morphAttributes.position!==void 0&&(z=1),b.morphAttributes.normal!==void 0&&(z=2),b.morphAttributes.color!==void 0&&(z=3),I){let ct=on[I];O=ct.vertexShader,V=ct.fragmentShader}else O=u.vertexShader,V=u.fragmentShader,c.update(u),Y=c.getVertexShaderID(u),ce=c.getFragmentShaderID(u);let B=r.getRenderTarget(),j=T.isInstancedMesh===!0,G=T.isBatchedMesh===!0,Z=!!u.map,pe=!!u.matcap,D=!!w,C=!!u.aoMap,q=!!u.lightMap,re=!!u.bumpMap,F=!!u.normalMap,te=!!u.displacementMap,k=!!u.emissiveMap,X=!!u.metalnessMap,$=!!u.roughnessMap,ne=u.anisotropy>0,ie=u.clearcoat>0,P=u.iridescence>0,le=u.sheen>0,K=u.transmission>0,J=ne&&!!u.anisotropyMap,de=ie&&!!u.clearcoatMap,ve=ie&&!!u.clearcoatNormalMap,_e=ie&&!!u.clearcoatRoughnessMap,Me=P&&!!u.iridescenceMap,De=P&&!!u.iridescenceThicknessMap,xe=le&&!!u.sheenColorMap,Ee=le&&!!u.sheenRoughnessMap,Oe=!!u.specularMap,Ke=!!u.specularColorMap,Ae=!!u.specularIntensityMap,Xe=K&&!!u.transmissionMap,Fe=K&&!!u.thicknessMap,_i=!!u.gradientMap,qt=!!u.alphaMap,sn=u.alphaTest>0,wt=!!u.alphaHash,Rt=!!u.extensions,fn=!!b.attributes.uv1,se=!!b.attributes.uv2,xi=!!b.attributes.uv3,Xn=Hn;return u.toneMapped&&(B!==null&&B.isXRRenderTarget!==!0||(Xn=r.toneMapping)),{isWebGL2:h,shaderID:I,shaderType:u.type,shaderName:u.name,vertexShader:O,fragmentShader:V,defines:u.defines,customVertexShaderID:Y,customFragmentShaderID:ce,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:p,batching:G,instancing:j,instancingColor:j&&T.instanceColor!==null,supportsVertexTextures:m,outputColorSpace:B===null?r.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:wn,map:Z,matcap:pe,envMap:D,envMapMode:D&&w.mapping,envMapCubeUVHeight:L,aoMap:C,lightMap:q,bumpMap:re,normalMap:F,displacementMap:m&&te,emissiveMap:k,normalMapObjectSpace:F&&u.normalMapType===1,normalMapTangentSpace:F&&u.normalMapType===0,metalnessMap:X,roughnessMap:$,anisotropy:ne,anisotropyMap:J,clearcoat:ie,clearcoatMap:de,clearcoatNormalMap:ve,clearcoatRoughnessMap:_e,iridescence:P,iridescenceMap:Me,iridescenceThicknessMap:De,sheen:le,sheenColorMap:xe,sheenRoughnessMap:Ee,specularMap:Oe,specularColorMap:Ke,specularIntensityMap:Ae,transmission:K,transmissionMap:Xe,thicknessMap:Fe,gradientMap:_i,opaque:u.transparent===!1&&u.blending===1,alphaMap:qt,alphaTest:sn,alphaHash:wt,combine:u.combine,mapUv:Z&&y(u.map.channel),aoMapUv:C&&y(u.aoMap.channel),lightMapUv:q&&y(u.lightMap.channel),bumpMapUv:re&&y(u.bumpMap.channel),normalMapUv:F&&y(u.normalMap.channel),displacementMapUv:te&&y(u.displacementMap.channel),emissiveMapUv:k&&y(u.emissiveMap.channel),metalnessMapUv:X&&y(u.metalnessMap.channel),roughnessMapUv:$&&y(u.roughnessMap.channel),anisotropyMapUv:J&&y(u.anisotropyMap.channel),clearcoatMapUv:de&&y(u.clearcoatMap.channel),clearcoatNormalMapUv:ve&&y(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&y(u.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&y(u.iridescenceMap.channel),iridescenceThicknessMapUv:De&&y(u.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&y(u.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&y(u.sheenRoughnessMap.channel),specularMapUv:Oe&&y(u.specularMap.channel),specularColorMapUv:Ke&&y(u.specularColorMap.channel),specularIntensityMapUv:Ae&&y(u.specularIntensityMap.channel),transmissionMapUv:Xe&&y(u.transmissionMap.channel),thicknessMapUv:Fe&&y(u.thicknessMap.channel),alphaMapUv:qt&&y(u.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(F||ne),vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,vertexUv1s:fn,vertexUv2s:se,vertexUv3s:xi,pointsUvs:T.isPoints===!0&&!!b.attributes.uv&&(Z||qt),fog:!!M,useFog:u.fog===!0,fogExp2:M&&M.isFogExp2,flatShading:u.flatShading===!0,sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:T.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:R,morphTextureStride:z,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:u.dithering,shadowMapEnabled:r.shadowMap.enabled&&_.length>0,shadowMapType:r.shadowMap.type,toneMapping:Xn,useLegacyLights:r._useLegacyLights,decodeVideoTexture:Z&&u.map.isVideoTexture===!0&&Qe.getTransfer(u.map.colorSpace)===it,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===2,flipSided:u.side===Tt,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionDerivatives:Rt&&u.extensions.derivatives===!0,extensionFragDepth:Rt&&u.extensions.fragDepth===!0,extensionDrawBuffers:Rt&&u.extensions.drawBuffers===!0,extensionShaderTextureLOD:Rt&&u.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Rt&&u.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()}},getProgramCacheKey:function(u){let v=[];if(u.shaderID?v.push(u.shaderID):(v.push(u.customVertexShaderID),v.push(u.customFragmentShaderID)),u.defines!==void 0)for(let _ in u.defines)v.push(_),v.push(u.defines[_]);return u.isRawShaderMaterial===!1&&((function(_,g){_.push(g.precision),_.push(g.outputColorSpace),_.push(g.envMapMode),_.push(g.envMapCubeUVHeight),_.push(g.mapUv),_.push(g.alphaMapUv),_.push(g.lightMapUv),_.push(g.aoMapUv),_.push(g.bumpMapUv),_.push(g.normalMapUv),_.push(g.displacementMapUv),_.push(g.emissiveMapUv),_.push(g.metalnessMapUv),_.push(g.roughnessMapUv),_.push(g.anisotropyMapUv),_.push(g.clearcoatMapUv),_.push(g.clearcoatNormalMapUv),_.push(g.clearcoatRoughnessMapUv),_.push(g.iridescenceMapUv),_.push(g.iridescenceThicknessMapUv),_.push(g.sheenColorMapUv),_.push(g.sheenRoughnessMapUv),_.push(g.specularMapUv),_.push(g.specularColorMapUv),_.push(g.specularIntensityMapUv),_.push(g.transmissionMapUv),_.push(g.thicknessMapUv),_.push(g.combine),_.push(g.fogExp2),_.push(g.sizeAttenuation),_.push(g.morphTargetsCount),_.push(g.morphAttributeCount),_.push(g.numDirLights),_.push(g.numPointLights),_.push(g.numSpotLights),_.push(g.numSpotLightMaps),_.push(g.numHemiLights),_.push(g.numRectAreaLights),_.push(g.numDirLightShadows),_.push(g.numPointLightShadows),_.push(g.numSpotLightShadows),_.push(g.numSpotLightShadowsWithMaps),_.push(g.numLightProbes),_.push(g.shadowMapType),_.push(g.toneMapping),_.push(g.numClippingPlanes),_.push(g.numClipIntersection),_.push(g.depthPacking)})(v,u),(function(_,g){o.disableAll(),g.isWebGL2&&o.enable(0),g.supportsVertexTextures&&o.enable(1),g.instancing&&o.enable(2),g.instancingColor&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),_.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.skinning&&o.enable(4),g.morphTargets&&o.enable(5),g.morphNormals&&o.enable(6),g.morphColors&&o.enable(7),g.premultipliedAlpha&&o.enable(8),g.shadowMapEnabled&&o.enable(9),g.useLegacyLights&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),_.push(o.mask)})(v,u),v.push(r.outputColorSpace)),v.push(u.customProgramCacheKey),v.join()},getUniforms:function(u){let v=f[u.type],_;if(v){let g=on[v];_=Lh.clone(g.uniforms)}else _=u.uniforms;return _},acquireProgram:function(u,v){let _;for(let g=0,T=l.length;g<T;g++){let M=l[g];if(M.cacheKey===v){_=M,++_.usedTimes;break}}return _===void 0&&(_=new Wu(r,v,u,s),l.push(_)),_},releaseProgram:function(u){if(--u.usedTimes==0){let v=l.indexOf(u);l[v]=l[l.length-1],l.pop(),u.destroy()}},releaseShaderCache:function(u){c.remove(u)},programs:l,dispose:function(){c.dispose()}}}function qu(){let r=new WeakMap;return{get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function Yu(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function uc(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function dc(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,c,l,h,d){let m=r[e];return m===void 0?(m={id:a.id,object:a,geometry:o,material:c,groupOrder:l,renderOrder:a.renderOrder,z:h,group:d},r[e]=m):(m.id=a.id,m.object=a,m.geometry=o,m.material=c,m.groupOrder=l,m.renderOrder=a.renderOrder,m.z=h,m.group=d),e++,m}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,c,l,h,d){let m=s(a,o,c,l,h,d);c.transmission>0?n.push(m):c.transparent===!0?i.push(m):t.push(m)},unshift:function(a,o,c,l,h,d){let m=s(a,o,c,l,h,d);c.transmission>0?n.unshift(m):c.transparent===!0?i.unshift(m):t.unshift(m)},finish:function(){for(let a=e,o=r.length;a<o;a++){let c=r[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Yu),n.length>1&&n.sort(o||uc),i.length>1&&i.sort(o||uc)}}}function Zu(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new dc,r.set(e,[i])):t>=n.length?(i=new dc,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function $u(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new Te};break;case"SpotLight":t={position:new A,direction:new A,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new A,halfWidth:new A,halfHeight:new A}}return r[e.id]=t,t}}}var Ku=0;function Ju(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Qu(r,e){let t=new $u,n=(function(){let c={};return{get:function(l){if(c[l.id]!==void 0)return c[l.id];let h;switch(l.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3}}return c[l.id]=h,h}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new A);let s=new A,a=new Ge,o=new Ge;return{setup:function(c,l){let h=0,d=0,m=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let p=0,f=0,y=0,u=0,v=0,_=0,g=0,T=0,M=0,b=0,S=0;c.sort(Ju);let w=l===!0?Math.PI:1;for(let I=0,N=c.length;I<N;I++){let R=c[I],O=R.color,V=R.intensity,Y=R.distance,ce=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=O.r*V*w,d+=O.g*V*w,m+=O.b*V*w;else if(R.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(R.sh.coefficients[z],V);S++}else if(R.isDirectionalLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity*w),R.castShadow){let B=R.shadow,j=n.get(R);j.shadowBias=B.bias,j.shadowNormalBias=B.normalBias,j.shadowRadius=B.radius,j.shadowMapSize=B.mapSize,i.directionalShadow[p]=j,i.directionalShadowMap[p]=ce,i.directionalShadowMatrix[p]=R.shadow.matrix,_++}i.directional[p]=z,p++}else if(R.isSpotLight){let z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(O).multiplyScalar(V*w),z.distance=Y,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,i.spot[y]=z;let B=R.shadow;if(R.map&&(i.spotLightMap[M]=R.map,M++,B.updateMatrices(R),R.castShadow&&b++),i.spotLightMatrix[y]=B.matrix,R.castShadow){let j=n.get(R);j.shadowBias=B.bias,j.shadowNormalBias=B.normalBias,j.shadowRadius=B.radius,j.shadowMapSize=B.mapSize,i.spotShadow[y]=j,i.spotShadowMap[y]=ce,T++}y++}else if(R.isRectAreaLight){let z=t.get(R);z.color.copy(O).multiplyScalar(V),z.halfWidth.set(.5*R.width,0,0),z.halfHeight.set(0,.5*R.height,0),i.rectArea[u]=z,u++}else if(R.isPointLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity*w),z.distance=R.distance,z.decay=R.decay,R.castShadow){let B=R.shadow,j=n.get(R);j.shadowBias=B.bias,j.shadowNormalBias=B.normalBias,j.shadowRadius=B.radius,j.shadowMapSize=B.mapSize,j.shadowCameraNear=B.camera.near,j.shadowCameraFar=B.camera.far,i.pointShadow[f]=j,i.pointShadowMap[f]=ce,i.pointShadowMatrix[f]=R.shadow.matrix,g++}i.point[f]=z,f++}else if(R.isHemisphereLight){let z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(V*w),z.groundColor.copy(R.groundColor).multiplyScalar(V*w),i.hemi[v]=z,v++}}u>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=m;let L=i.hash;L.directionalLength===p&&L.pointLength===f&&L.spotLength===y&&L.rectAreaLength===u&&L.hemiLength===v&&L.numDirectionalShadows===_&&L.numPointShadows===g&&L.numSpotShadows===T&&L.numSpotMaps===M&&L.numLightProbes===S||(i.directional.length=p,i.spot.length=y,i.rectArea.length=u,i.point.length=f,i.hemi.length=v,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=T+M-b,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=S,L.directionalLength=p,L.pointLength=f,L.spotLength=y,L.rectAreaLength=u,L.hemiLength=v,L.numDirectionalShadows=_,L.numPointShadows=g,L.numSpotShadows=T,L.numSpotMaps=M,L.numLightProbes=S,i.version=Ku++)},setupView:function(c,l){let h=0,d=0,m=0,p=0,f=0,y=l.matrixWorldInverse;for(let u=0,v=c.length;u<v;u++){let _=c[u];if(_.isDirectionalLight){let g=i.directional[h];g.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(y),h++}else if(_.isSpotLight){let g=i.spot[m];g.position.setFromMatrixPosition(_.matrixWorld),g.position.applyMatrix4(y),g.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(y),m++}else if(_.isRectAreaLight){let g=i.rectArea[p];g.position.setFromMatrixPosition(_.matrixWorld),g.position.applyMatrix4(y),o.identity(),a.copy(_.matrixWorld),a.premultiply(y),o.extractRotation(a),g.halfWidth.set(.5*_.width,0,0),g.halfHeight.set(0,.5*_.height,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let g=i.point[d];g.position.setFromMatrixPosition(_.matrixWorld),g.position.applyMatrix4(y),d++}else if(_.isHemisphereLight){let g=i.hemi[f];g.direction.setFromMatrixPosition(_.matrixWorld),g.direction.transformDirection(y),f++}}},state:i}}function pc(r,e){let t=new Qu(r,e),n=[],i=[];return{init:function(){n.length=0,i.length=0},state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:function(s){t.setup(n,s)},setupLightsView:function(s){t.setupView(n,s)},pushLight:function(s){n.push(s)},pushShadow:function(s){i.push(s)}}}function ed(r,e){let t=new WeakMap;return{get:function(n,i=0){let s=t.get(n),a;return s===void 0?(a=new pc(r,e),t.set(n,[a])):i>=s.length?(a=new pc(r,e),s.push(a)):a=s[i],a},dispose:function(){t=new WeakMap}}}var lo=class extends An{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},co=class extends An{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function td(r,e,t){let n=new Qi,i=new he,s=new he,a=new ut,o=new lo({depthPacking:3201}),c=new co,l={},h=t.maxTextureSize,d={[zn]:Tt,[Tt]:zn,2:2},m=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=m.clone();p.defines.HORIZONTAL_PASS=1;let f=new et;f.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ae(f,m),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sc;let v=this.type;function _(b,S){let w=e.update(y);m.defines.VSM_SAMPLES!==b.blurSamples&&(m.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,m.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Rn(i.x,i.y)),m.uniforms.shadow_pass.value=b.map.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(S,null,w,m,y,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(S,null,w,p,y,null)}function g(b,S,w,L){let I=null,N=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)I=N;else if(I=w.isPointLight===!0?c:o,r.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let R=I.uuid,O=S.uuid,V=l[R];V===void 0&&(V={},l[R]=V);let Y=V[O];Y===void 0&&(Y=I.clone(),V[O]=Y,S.addEventListener("dispose",M)),I=Y}return I.visible=S.visible,I.wireframe=S.wireframe,I.side=L===En?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:d[S.side],I.alphaMap=S.alphaMap,I.alphaTest=S.alphaTest,I.map=S.map,I.clipShadows=S.clipShadows,I.clippingPlanes=S.clippingPlanes,I.clipIntersection=S.clipIntersection,I.displacementMap=S.displacementMap,I.displacementScale=S.displacementScale,I.displacementBias=S.displacementBias,I.wireframeLinewidth=S.wireframeLinewidth,I.linewidth=S.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0&&(r.properties.get(I).light=w),I}function T(b,S,w,L,I){if(b.visible===!1)return;if(b.layers.test(S.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===En)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let R=e.update(b),O=b.material;if(Array.isArray(O)){let V=R.groups;for(let Y=0,ce=V.length;Y<ce;Y++){let z=V[Y],B=O[z.materialIndex];if(B&&B.visible){let j=g(b,B,L,I);b.onBeforeShadow(r,b,S,w,R,j,z),r.renderBufferDirect(w,null,R,j,b,z),b.onAfterShadow(r,b,S,w,R,j,z)}}}else if(O.visible){let V=g(b,O,L,I);b.onBeforeShadow(r,b,S,w,R,V,null),r.renderBufferDirect(w,null,R,V,b,null),b.onAfterShadow(r,b,S,w,R,V,null)}}let N=b.children;for(let R=0,O=N.length;R<O;R++)T(N[R],S,w,L,I)}function M(b){b.target.removeEventListener("dispose",M);for(let S in l){let w=l[S],L=b.target.uuid;L in w&&(w[L].dispose(),delete w[L])}}this.render=function(b,S,w){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||b.length===0)return;let L=r.getRenderTarget(),I=r.getActiveCubeFace(),N=r.getActiveMipmapLevel(),R=r.state;R.setBlending(0),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let O=v!==En&&this.type===En,V=v===En&&this.type!==En;for(let Y=0,ce=b.length;Y<ce;Y++){let z=b[Y],B=z.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let j=B.getFrameExtents();if(i.multiply(j),s.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/j.x),i.x=s.x*j.x,B.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/j.y),i.y=s.y*j.y,B.mapSize.y=s.y)),B.map===null||O===!0||V===!0){let Z=this.type!==En?{minFilter:Pt,magFilter:Pt}:{};B.map!==null&&B.map.dispose(),B.map=new Rn(i.x,i.y,Z),B.map.texture.name=z.name+".shadowMap",B.camera.updateProjectionMatrix()}r.setRenderTarget(B.map),r.clear();let G=B.getViewportCount();for(let Z=0;Z<G;Z++){let pe=B.getViewport(Z);a.set(s.x*pe.x,s.y*pe.y,s.x*pe.z,s.y*pe.w),R.viewport(a),B.updateMatrices(z,Z),n=B.getFrustum(),T(S,w,B.camera,z,this.type)}B.isPointLightShadow!==!0&&this.type===En&&_(B,w),B.needsUpdate=!1}v=this.type,u.needsUpdate=!1,r.setRenderTarget(L,I,N)}}function nd(r,e,t){let n=t.isWebGL2,i=new function(){let P=!1,le=new ut,K=null,J=new ut(0,0,0,0);return{setMask:function(de){K===de||P||(r.colorMask(de,de,de,de),K=de)},setLocked:function(de){P=de},setClear:function(de,ve,_e,Me,De){De===!0&&(de*=Me,ve*=Me,_e*=Me),le.set(de,ve,_e,Me),J.equals(le)===!1&&(r.clearColor(de,ve,_e,Me),J.copy(le))},reset:function(){P=!1,K=null,J.set(-1,0,0,0)}}},s=new function(){let P=!1,le=null,K=null,J=null;return{setTest:function(de){de?re(r.DEPTH_TEST):F(r.DEPTH_TEST)},setMask:function(de){le===de||P||(r.depthMask(de),le=de)},setFunc:function(de){if(K!==de){switch(de){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}K=de}},setLocked:function(de){P=de},setClear:function(de){J!==de&&(r.clearDepth(de),J=de)},reset:function(){P=!1,le=null,K=null,J=null}}},a=new function(){let P=!1,le=null,K=null,J=null,de=null,ve=null,_e=null,Me=null,De=null;return{setTest:function(xe){P||(xe?re(r.STENCIL_TEST):F(r.STENCIL_TEST))},setMask:function(xe){le===xe||P||(r.stencilMask(xe),le=xe)},setFunc:function(xe,Ee,Oe){K===xe&&J===Ee&&de===Oe||(r.stencilFunc(xe,Ee,Oe),K=xe,J=Ee,de=Oe)},setOp:function(xe,Ee,Oe){ve===xe&&_e===Ee&&Me===Oe||(r.stencilOp(xe,Ee,Oe),ve=xe,_e=Ee,Me=Oe)},setLocked:function(xe){P=xe},setClear:function(xe){De!==xe&&(r.clearStencil(xe),De=xe)},reset:function(){P=!1,le=null,K=null,J=null,de=null,ve=null,_e=null,Me=null,De=null}}},o=new WeakMap,c=new WeakMap,l={},h={},d=new WeakMap,m=[],p=null,f=!1,y=null,u=null,v=null,_=null,g=null,T=null,M=null,b=new Te(0,0,0),S=0,w=!1,L=null,I=null,N=null,R=null,O=null,V=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ce=0,z=r.getParameter(r.VERSION);z.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(z)[1]),Y=ce>=1):z.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),Y=ce>=2);let B=null,j={},G=r.getParameter(r.SCISSOR_BOX),Z=r.getParameter(r.VIEWPORT),pe=new ut().fromArray(G),D=new ut().fromArray(Z);function C(P,le,K,J){let de=new Uint8Array(4),ve=r.createTexture();r.bindTexture(P,ve),r.texParameteri(P,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(P,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let _e=0;_e<K;_e++)!n||P!==r.TEXTURE_3D&&P!==r.TEXTURE_2D_ARRAY?r.texImage2D(le+_e,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,de):r.texImage3D(le,0,r.RGBA,1,1,J,0,r.RGBA,r.UNSIGNED_BYTE,de);return ve}let q={};function re(P){l[P]!==!0&&(r.enable(P),l[P]=!0)}function F(P){l[P]!==!1&&(r.disable(P),l[P]=!1)}q[r.TEXTURE_2D]=C(r.TEXTURE_2D,r.TEXTURE_2D,1),q[r.TEXTURE_CUBE_MAP]=C(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(q[r.TEXTURE_2D_ARRAY]=C(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),q[r.TEXTURE_3D]=C(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),i.setClear(0,0,0,1),s.setClear(1),a.setClear(0),re(r.DEPTH_TEST),s.setFunc(3),$(!1),ne(1),re(r.CULL_FACE),X(0);let te={[ni]:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};if(n)te[103]=r.MIN,te[104]=r.MAX;else{let P=e.get("EXT_blend_minmax");P!==null&&(te[103]=P.MIN_EXT,te[104]=P.MAX_EXT)}let k={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,[Wa]:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,[Xa]:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function X(P,le,K,J,de,ve,_e,Me,De,xe){if(P!==0){if(f===!1&&(re(r.BLEND),f=!0),P===5)de=de||le,ve=ve||K,_e=_e||J,le===u&&de===g||(r.blendEquationSeparate(te[le],te[de]),u=le,g=de),K===v&&J===_&&ve===T&&_e===M||(r.blendFuncSeparate(k[K],k[J],k[ve],k[_e]),v=K,_=J,T=ve,M=_e),Me.equals(b)!==!1&&De===S||(r.blendColor(Me.r,Me.g,Me.b,De),b.copy(Me),S=De),y=P,w=!1;else if(P!==y||xe!==w){if(u===ni&&g===ni||(r.blendEquation(r.FUNC_ADD),u=ni,g=ni),xe)switch(P){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P)}else switch(P){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P)}v=null,_=null,T=null,M=null,b.set(0,0,0),S=0,y=P,w=xe}}else f===!0&&(F(r.BLEND),f=!1)}function $(P){L!==P&&(P?r.frontFace(r.CW):r.frontFace(r.CCW),L=P)}function ne(P){P!==0?(re(r.CULL_FACE),P!==I&&(P===1?r.cullFace(r.BACK):P===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):F(r.CULL_FACE),I=P}function ie(P,le,K){P?(re(r.POLYGON_OFFSET_FILL),R===le&&O===K||(r.polygonOffset(le,K),R=le,O=K)):F(r.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:s,stencil:a},enable:re,disable:F,bindFramebuffer:function(P,le){return h[P]!==le&&(r.bindFramebuffer(P,le),h[P]=le,n&&(P===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=le),P===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=le)),!0)},drawBuffers:function(P,le){let K=m,J=!1;if(P)if(K=d.get(le),K===void 0&&(K=[],d.set(le,K)),P.isWebGLMultipleRenderTargets){let de=P.texture;if(K.length!==de.length||K[0]!==r.COLOR_ATTACHMENT0){for(let ve=0,_e=de.length;ve<_e;ve++)K[ve]=r.COLOR_ATTACHMENT0+ve;K.length=de.length,J=!0}}else K[0]!==r.COLOR_ATTACHMENT0&&(K[0]=r.COLOR_ATTACHMENT0,J=!0);else K[0]!==r.BACK&&(K[0]=r.BACK,J=!0);J&&(t.isWebGL2?r.drawBuffers(K):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(K))},useProgram:function(P){return p!==P&&(r.useProgram(P),p=P,!0)},setBlending:X,setMaterial:function(P,le){P.side===2?F(r.CULL_FACE):re(r.CULL_FACE);let K=P.side===Tt;le&&(K=!K),$(K),P.blending===1&&P.transparent===!1?X(0):X(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),s.setFunc(P.depthFunc),s.setTest(P.depthTest),s.setMask(P.depthWrite),i.setMask(P.colorWrite);let J=P.stencilWrite;a.setTest(J),J&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ie(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?re(r.SAMPLE_ALPHA_TO_COVERAGE):F(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:$,setCullFace:ne,setLineWidth:function(P){P!==N&&(Y&&r.lineWidth(P),N=P)},setPolygonOffset:ie,setScissorTest:function(P){P?re(r.SCISSOR_TEST):F(r.SCISSOR_TEST)},activeTexture:function(P){P===void 0&&(P=r.TEXTURE0+V-1),B!==P&&(r.activeTexture(P),B=P)},bindTexture:function(P,le,K){K===void 0&&(K=B===null?r.TEXTURE0+V-1:B);let J=j[K];J===void 0&&(J={type:void 0,texture:void 0},j[K]=J),J.type===P&&J.texture===le||(B!==K&&(r.activeTexture(K),B=K),r.bindTexture(P,le||q[P]),J.type=P,J.texture=le)},unbindTexture:function(){let P=j[B];P!==void 0&&P.type!==void 0&&(r.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}},updateUBOMapping:function(P,le){let K=c.get(le);K===void 0&&(K=new WeakMap,c.set(le,K));let J=K.get(P);J===void 0&&(J=r.getUniformBlockIndex(le,P.name),K.set(P,J))},uniformBlockBinding:function(P,le){let K=c.get(le).get(P);o.get(le)!==K&&(r.uniformBlockBinding(le,K,P.__bindingPointIndex),o.set(le,K))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}},scissor:function(P){pe.equals(P)===!1&&(r.scissor(P.x,P.y,P.z,P.w),pe.copy(P))},viewport:function(P){D.equals(P)===!1&&(r.viewport(P.x,P.y,P.z,P.w),D.copy(P))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),n===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),l={},B=null,j={},h={},d=new WeakMap,m=[],p=null,f=!1,y=null,u=null,v=null,_=null,g=null,T=null,M=null,b=new Te(0,0,0),S=0,w=!1,L=null,I=null,N=null,R=null,O=null,pe.set(0,0,r.canvas.width,r.canvas.height),D.set(0,0,r.canvas.width,r.canvas.height),i.reset(),s.reset(),a.reset()}}}function id(r,e,t,n,i,s,a){let o=i.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,m=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(D,C){return p?new OffscreenCanvas(D,C):Ts("canvas")}function y(D,C,q,re){let F=1;if((D.width>re||D.height>re)&&(F=re/Math.max(D.width,D.height)),F<1||C===!0){if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap){let te=C?Ss:Math.floor,k=te(F*D.width),X=te(F*D.height);d===void 0&&(d=f(k,X));let $=q?f(k,X):d;return $.width=k,$.height=X,$.getContext("2d").drawImage(D,0,0,k,X),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+k+"x"+X+")."),$}return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),D}return D}function u(D){return Ka(D.width)&&Ka(D.height)}function v(D,C){return D.generateMipmaps&&C&&D.minFilter!==Pt&&D.minFilter!==Qt}function _(D){r.generateMipmap(D)}function g(D,C,q,re,F=!1){if(o===!1)return C;if(D!==null){if(r[D]!==void 0)return r[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let te=C;if(C===r.RED&&(q===r.FLOAT&&(te=r.R32F),q===r.HALF_FLOAT&&(te=r.R16F),q===r.UNSIGNED_BYTE&&(te=r.R8)),C===r.RED_INTEGER&&(q===r.UNSIGNED_BYTE&&(te=r.R8UI),q===r.UNSIGNED_SHORT&&(te=r.R16UI),q===r.UNSIGNED_INT&&(te=r.R32UI),q===r.BYTE&&(te=r.R8I),q===r.SHORT&&(te=r.R16I),q===r.INT&&(te=r.R32I)),C===r.RG&&(q===r.FLOAT&&(te=r.RG32F),q===r.HALF_FLOAT&&(te=r.RG16F),q===r.UNSIGNED_BYTE&&(te=r.RG8)),C===r.RGBA){let k=F?xs:Qe.getTransfer(re);q===r.FLOAT&&(te=r.RGBA32F),q===r.HALF_FLOAT&&(te=r.RGBA16F),q===r.UNSIGNED_BYTE&&(te=k===it?r.SRGB8_ALPHA8:r.RGBA8),q===r.UNSIGNED_SHORT_4_4_4_4&&(te=r.RGBA4),q===r.UNSIGNED_SHORT_5_5_5_1&&(te=r.RGB5_A1)}return te!==r.R16F&&te!==r.R32F&&te!==r.RG16F&&te!==r.RG32F&&te!==r.RGBA16F&&te!==r.RGBA32F||e.get("EXT_color_buffer_float"),te}function T(D,C,q){return v(D,q)===!0||D.isFramebufferTexture&&D.minFilter!==Pt&&D.minFilter!==Qt?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function M(D){return D===Pt||D===Qo||D===ca?r.NEAREST:r.LINEAR}function b(D){let C=D.target;C.removeEventListener("dispose",b),(function(q){let re=n.get(q);if(re.__webglInit===void 0)return;let F=q.source,te=m.get(F);if(te){let k=te[re.__cacheKey];k.usedTimes--,k.usedTimes===0&&w(q),Object.keys(te).length===0&&m.delete(F)}n.remove(q)})(C),C.isVideoTexture&&h.delete(C)}function S(D){let C=D.target;C.removeEventListener("dispose",S),(function(q){let re=q.texture,F=n.get(q),te=n.get(re);if(te.__webglTexture!==void 0&&(r.deleteTexture(te.__webglTexture),a.memory.textures--),q.depthTexture&&q.depthTexture.dispose(),q.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(F.__webglFramebuffer[k]))for(let X=0;X<F.__webglFramebuffer[k].length;X++)r.deleteFramebuffer(F.__webglFramebuffer[k][X]);else r.deleteFramebuffer(F.__webglFramebuffer[k]);F.__webglDepthbuffer&&r.deleteRenderbuffer(F.__webglDepthbuffer[k])}else{if(Array.isArray(F.__webglFramebuffer))for(let k=0;k<F.__webglFramebuffer.length;k++)r.deleteFramebuffer(F.__webglFramebuffer[k]);else r.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&r.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&r.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let k=0;k<F.__webglColorRenderbuffer.length;k++)F.__webglColorRenderbuffer[k]&&r.deleteRenderbuffer(F.__webglColorRenderbuffer[k]);F.__webglDepthRenderbuffer&&r.deleteRenderbuffer(F.__webglDepthRenderbuffer)}if(q.isWebGLMultipleRenderTargets)for(let k=0,X=re.length;k<X;k++){let $=n.get(re[k]);$.__webglTexture&&(r.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(re[k])}n.remove(re),n.remove(q)})(C)}function w(D){let C=n.get(D);r.deleteTexture(C.__webglTexture);let q=D.source;delete m.get(q)[C.__cacheKey],a.memory.textures--}let L=0;function I(D,C){let q=n.get(D);if(D.isVideoTexture&&(function(re){let F=a.render.frame;h.get(re)!==F&&(h.set(re,F),re.update())})(D),D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){let re=D.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(re.complete!==!1)return void ce(q,D,C);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,q.__webglTexture,r.TEXTURE0+C)}let N={[Tn]:r.REPEAT,[en]:r.CLAMP_TO_EDGE,[Ya]:r.MIRRORED_REPEAT},R={[Pt]:r.NEAREST,[Qo]:r.NEAREST_MIPMAP_NEAREST,[ca]:r.NEAREST_MIPMAP_LINEAR,[Qt]:r.LINEAR,[fh]:r.LINEAR_MIPMAP_NEAREST,[vs]:r.LINEAR_MIPMAP_LINEAR},O={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function V(D,C,q){if(q?(r.texParameteri(D,r.TEXTURE_WRAP_S,N[C.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,N[C.wrapT]),D!==r.TEXTURE_3D&&D!==r.TEXTURE_2D_ARRAY||r.texParameteri(D,r.TEXTURE_WRAP_R,N[C.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,R[C.magFilter]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,R[C.minFilter])):(r.texParameteri(D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),D!==r.TEXTURE_3D&&D!==r.TEXTURE_2D_ARRAY||r.texParameteri(D,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),C.wrapS===en&&C.wrapT===en||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(D,r.TEXTURE_MAG_FILTER,M(C.magFilter)),r.texParameteri(D,r.TEXTURE_MIN_FILTER,M(C.minFilter)),C.minFilter!==Pt&&C.minFilter!==Qt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),C.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,O[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let re=e.get("EXT_texture_filter_anisotropic");if(C.magFilter===Pt||C.minFilter!==ca&&C.minFilter!==vs||C.type===Bn&&e.has("OES_texture_float_linear")===!1||o===!1&&C.type===Sr&&e.has("OES_texture_half_float_linear")===!1)return;(C.anisotropy>1||n.get(C).__currentAnisotropy)&&(r.texParameterf(D,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy)}}function Y(D,C){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",b));let re=C.source,F=m.get(re);F===void 0&&(F={},m.set(re,F));let te=(function(k){let X=[];return X.push(k.wrapS),X.push(k.wrapT),X.push(k.wrapR||0),X.push(k.magFilter),X.push(k.minFilter),X.push(k.anisotropy),X.push(k.internalFormat),X.push(k.format),X.push(k.type),X.push(k.generateMipmaps),X.push(k.premultiplyAlpha),X.push(k.flipY),X.push(k.unpackAlignment),X.push(k.colorSpace),X.join()})(C);if(te!==D.__cacheKey){F[te]===void 0&&(F[te]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,q=!0),F[te].usedTimes++;let k=F[D.__cacheKey];k!==void 0&&(F[D.__cacheKey].usedTimes--,k.usedTimes===0&&w(C)),D.__cacheKey=te,D.__webglTexture=F[te].texture}return q}function ce(D,C,q){let re=r.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(re=r.TEXTURE_2D_ARRAY),C.isData3DTexture&&(re=r.TEXTURE_3D);let F=Y(D,C),te=C.source;t.bindTexture(re,D.__webglTexture,r.TEXTURE0+q);let k=n.get(te);if(te.version!==k.__version||F===!0){t.activeTexture(r.TEXTURE0+q);let X=Qe.getPrimaries(Qe.workingColorSpace),$=C.colorSpace===cn?null:Qe.getPrimaries(C.colorSpace),ne=C.colorSpace===cn||X===$?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let ie=(function(Ee){return!o&&(Ee.wrapS!==en||Ee.wrapT!==en||Ee.minFilter!==Pt&&Ee.minFilter!==Qt)})(C)&&u(C.image)===!1,P=y(C.image,ie,!1,i.maxTextureSize);P=pe(C,P);let le=u(P)||o,K=s.convert(C.format,C.colorSpace),J,de=s.convert(C.type),ve=g(C.internalFormat,K,de,C.colorSpace,C.isVideoTexture);V(re,C,le);let _e=C.mipmaps,Me=o&&C.isVideoTexture!==!0&&ve!==Ic,De=k.__version===void 0||F===!0,xe=T(C,P,le);if(C.isDepthTexture)ve=r.DEPTH_COMPONENT,o?ve=C.type===Bn?r.DEPTH_COMPONENT32F:C.type===On?r.DEPTH_COMPONENT24:C.type===oi?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT16:C.type===Bn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),C.format===li&&ve===r.DEPTH_COMPONENT&&C.type!==Ho&&C.type!==On&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),C.type=On,de=s.convert(C.type)),C.format===Zi&&ve===r.DEPTH_COMPONENT&&(ve=r.DEPTH_STENCIL,C.type!==oi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),C.type=oi,de=s.convert(C.type))),De&&(Me?t.texStorage2D(r.TEXTURE_2D,1,ve,P.width,P.height):t.texImage2D(r.TEXTURE_2D,0,ve,P.width,P.height,0,K,de,null));else if(C.isDataTexture)if(_e.length>0&&le){Me&&De&&t.texStorage2D(r.TEXTURE_2D,xe,ve,_e[0].width,_e[0].height);for(let Ee=0,Oe=_e.length;Ee<Oe;Ee++)J=_e[Ee],Me?t.texSubImage2D(r.TEXTURE_2D,Ee,0,0,J.width,J.height,K,de,J.data):t.texImage2D(r.TEXTURE_2D,Ee,ve,J.width,J.height,0,K,de,J.data);C.generateMipmaps=!1}else Me?(De&&t.texStorage2D(r.TEXTURE_2D,xe,ve,P.width,P.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,P.width,P.height,K,de,P.data)):t.texImage2D(r.TEXTURE_2D,0,ve,P.width,P.height,0,K,de,P.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Me&&De&&t.texStorage3D(r.TEXTURE_2D_ARRAY,xe,ve,_e[0].width,_e[0].height,P.depth);for(let Ee=0,Oe=_e.length;Ee<Oe;Ee++)J=_e[Ee],C.format!==ln?K!==null?Me?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Ee,0,0,0,J.width,J.height,P.depth,K,J.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Ee,ve,J.width,J.height,P.depth,0,J.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?t.texSubImage3D(r.TEXTURE_2D_ARRAY,Ee,0,0,0,J.width,J.height,P.depth,K,de,J.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Ee,ve,J.width,J.height,P.depth,0,K,de,J.data)}else{Me&&De&&t.texStorage2D(r.TEXTURE_2D,xe,ve,_e[0].width,_e[0].height);for(let Ee=0,Oe=_e.length;Ee<Oe;Ee++)J=_e[Ee],C.format!==ln?K!==null?Me?t.compressedTexSubImage2D(r.TEXTURE_2D,Ee,0,0,J.width,J.height,K,J.data):t.compressedTexImage2D(r.TEXTURE_2D,Ee,ve,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?t.texSubImage2D(r.TEXTURE_2D,Ee,0,0,J.width,J.height,K,de,J.data):t.texImage2D(r.TEXTURE_2D,Ee,ve,J.width,J.height,0,K,de,J.data)}else if(C.isDataArrayTexture)Me?(De&&t.texStorage3D(r.TEXTURE_2D_ARRAY,xe,ve,P.width,P.height,P.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,P.width,P.height,P.depth,K,de,P.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,ve,P.width,P.height,P.depth,0,K,de,P.data);else if(C.isData3DTexture)Me?(De&&t.texStorage3D(r.TEXTURE_3D,xe,ve,P.width,P.height,P.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,P.width,P.height,P.depth,K,de,P.data)):t.texImage3D(r.TEXTURE_3D,0,ve,P.width,P.height,P.depth,0,K,de,P.data);else if(C.isFramebufferTexture){if(De)if(Me)t.texStorage2D(r.TEXTURE_2D,xe,ve,P.width,P.height);else{let Ee=P.width,Oe=P.height;for(let Ke=0;Ke<xe;Ke++)t.texImage2D(r.TEXTURE_2D,Ke,ve,Ee,Oe,0,K,de,null),Ee>>=1,Oe>>=1}}else if(_e.length>0&&le){Me&&De&&t.texStorage2D(r.TEXTURE_2D,xe,ve,_e[0].width,_e[0].height);for(let Ee=0,Oe=_e.length;Ee<Oe;Ee++)J=_e[Ee],Me?t.texSubImage2D(r.TEXTURE_2D,Ee,0,0,K,de,J):t.texImage2D(r.TEXTURE_2D,Ee,ve,K,de,J);C.generateMipmaps=!1}else Me?(De&&t.texStorage2D(r.TEXTURE_2D,xe,ve,P.width,P.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,K,de,P)):t.texImage2D(r.TEXTURE_2D,0,ve,K,de,P);v(C,le)&&_(re),k.__version=te.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function z(D,C,q,re,F,te){let k=s.convert(q.format,q.colorSpace),X=s.convert(q.type),$=g(q.internalFormat,k,X,q.colorSpace);if(!n.get(C).__hasExternalTextures){let ne=Math.max(1,C.width>>te),ie=Math.max(1,C.height>>te);F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?t.texImage3D(F,te,$,ne,ie,C.depth,0,k,X,null):t.texImage2D(F,te,$,ne,ie,0,k,X,null)}t.bindFramebuffer(r.FRAMEBUFFER,D),Z(C)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,re,F,n.get(q).__webglTexture,0,G(C)):(F===r.TEXTURE_2D||F>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&F<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,re,F,n.get(q).__webglTexture,te),t.bindFramebuffer(r.FRAMEBUFFER,null)}function B(D,C,q){if(r.bindRenderbuffer(r.RENDERBUFFER,D),C.depthBuffer&&!C.stencilBuffer){let re=o===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(q||Z(C)){let F=C.depthTexture;F&&F.isDepthTexture&&(F.type===Bn?re=r.DEPTH_COMPONENT32F:F.type===On&&(re=r.DEPTH_COMPONENT24));let te=G(C);Z(C)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,te,re,C.width,C.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,te,re,C.width,C.height)}else r.renderbufferStorage(r.RENDERBUFFER,re,C.width,C.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,D)}else if(C.depthBuffer&&C.stencilBuffer){let re=G(C);q&&Z(C)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,re,r.DEPTH24_STENCIL8,C.width,C.height):Z(C)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,re,r.DEPTH24_STENCIL8,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,D)}else{let re=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let F=0;F<re.length;F++){let te=re[F],k=s.convert(te.format,te.colorSpace),X=s.convert(te.type),$=g(te.internalFormat,k,X,te.colorSpace),ne=G(C);q&&Z(C)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ne,$,C.width,C.height):Z(C)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ne,$,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,$,C.width,C.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function j(D){let C=n.get(D),q=D.isWebGLCubeRenderTarget===!0;if(D.depthTexture&&!C.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");(function(re,F){if(F&&F.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,re),!F.depthTexture||!F.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(F.depthTexture).__webglTexture&&F.depthTexture.image.width===F.width&&F.depthTexture.image.height===F.height||(F.depthTexture.image.width=F.width,F.depthTexture.image.height=F.height,F.depthTexture.needsUpdate=!0),I(F.depthTexture,0);let te=n.get(F.depthTexture).__webglTexture,k=G(F);if(F.depthTexture.format===li)Z(F)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,te,0,k):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,te,0);else{if(F.depthTexture.format!==Zi)throw new Error("Unknown depthTexture format");Z(F)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,te,0,k):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,te,0)}})(C.__webglFramebuffer,D)}else if(q){C.__webglDepthbuffer=[];for(let re=0;re<6;re++)t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[re]),C.__webglDepthbuffer[re]=r.createRenderbuffer(),B(C.__webglDepthbuffer[re],D,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer=r.createRenderbuffer(),B(C.__webglDepthbuffer,D,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function G(D){return Math.min(i.maxSamples,D.samples)}function Z(D){let C=n.get(D);return o&&D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function pe(D,C){let q=D.colorSpace,re=D.format,F=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||D.format===Za||q!==wn&&q!==cn&&(Qe.getTransfer(q)===it?o===!1?e.has("EXT_sRGB")===!0&&re===ln?(D.format=Za,D.minFilter=Qt,D.generateMipmaps=!1):C=ws.sRGBToLinear(C):re===ln&&F===ai||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),C}this.allocateTextureUnit=function(){let D=L;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),L+=1,D},this.resetTextureUnits=function(){L=0},this.setTexture2D=I,this.setTexture2DArray=function(D,C){let q=n.get(D);D.version>0&&q.__version!==D.version?ce(q,D,C):t.bindTexture(r.TEXTURE_2D_ARRAY,q.__webglTexture,r.TEXTURE0+C)},this.setTexture3D=function(D,C){let q=n.get(D);D.version>0&&q.__version!==D.version?ce(q,D,C):t.bindTexture(r.TEXTURE_3D,q.__webglTexture,r.TEXTURE0+C)},this.setTextureCube=function(D,C){let q=n.get(D);D.version>0&&q.__version!==D.version?(function(re,F,te){if(F.image.length!==6)return;let k=Y(re,F),X=F.source;t.bindTexture(r.TEXTURE_CUBE_MAP,re.__webglTexture,r.TEXTURE0+te);let $=n.get(X);if(X.version!==$.__version||k===!0){t.activeTexture(r.TEXTURE0+te);let ne=Qe.getPrimaries(Qe.workingColorSpace),ie=F.colorSpace===cn?null:Qe.getPrimaries(F.colorSpace),P=F.colorSpace===cn||ne===ie?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,F.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,F.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,P);let le=F.isCompressedTexture||F.image[0].isCompressedTexture,K=F.image[0]&&F.image[0].isDataTexture,J=[];for(let Ae=0;Ae<6;Ae++)J[Ae]=le||K?K?F.image[Ae].image:F.image[Ae]:y(F.image[Ae],!1,!0,i.maxCubemapSize),J[Ae]=pe(F,J[Ae]);let de=J[0],ve=u(de)||o,_e=s.convert(F.format,F.colorSpace),Me=s.convert(F.type),De=g(F.internalFormat,_e,Me,F.colorSpace),xe=o&&F.isVideoTexture!==!0,Ee=$.__version===void 0||k===!0,Oe,Ke=T(F,de,ve);if(V(r.TEXTURE_CUBE_MAP,F,ve),le){xe&&Ee&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ke,De,de.width,de.height);for(let Ae=0;Ae<6;Ae++){Oe=J[Ae].mipmaps;for(let Xe=0;Xe<Oe.length;Xe++){let Fe=Oe[Xe];F.format!==ln?_e!==null?xe?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe,0,0,Fe.width,Fe.height,_e,Fe.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe,De,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe,0,0,Fe.width,Fe.height,_e,Me,Fe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe,De,Fe.width,Fe.height,0,_e,Me,Fe.data)}}}else{Oe=F.mipmaps,xe&&Ee&&(Oe.length>0&&Ke++,t.texStorage2D(r.TEXTURE_CUBE_MAP,Ke,De,J[0].width,J[0].height));for(let Ae=0;Ae<6;Ae++)if(K){xe?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,J[Ae].width,J[Ae].height,_e,Me,J[Ae].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,De,J[Ae].width,J[Ae].height,0,_e,Me,J[Ae].data);for(let Xe=0;Xe<Oe.length;Xe++){let Fe=Oe[Xe].image[Ae].image;xe?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe+1,0,0,Fe.width,Fe.height,_e,Me,Fe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe+1,De,Fe.width,Fe.height,0,_e,Me,Fe.data)}}else{xe?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,_e,Me,J[Ae]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,De,_e,Me,J[Ae]);for(let Xe=0;Xe<Oe.length;Xe++){let Fe=Oe[Xe];xe?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe+1,0,0,_e,Me,Fe.image[Ae]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe+1,De,_e,Me,Fe.image[Ae])}}}v(F,ve)&&_(r.TEXTURE_CUBE_MAP),$.__version=X.version,F.onUpdate&&F.onUpdate(F)}re.__version=F.version})(q,D,C):t.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture,r.TEXTURE0+C)},this.rebindTextures=function(D,C,q){let re=n.get(D);C!==void 0&&z(re.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),q!==void 0&&j(D)},this.setupRenderTarget=function(D){let C=D.texture,q=n.get(D),re=n.get(C);D.addEventListener("dispose",S),D.isWebGLMultipleRenderTargets!==!0&&(re.__webglTexture===void 0&&(re.__webglTexture=r.createTexture()),re.__version=C.version,a.memory.textures++);let F=D.isWebGLCubeRenderTarget===!0,te=D.isWebGLMultipleRenderTargets===!0,k=u(D)||o;if(F){q.__webglFramebuffer=[];for(let X=0;X<6;X++)if(o&&C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer[X]=[];for(let $=0;$<C.mipmaps.length;$++)q.__webglFramebuffer[X][$]=r.createFramebuffer()}else q.__webglFramebuffer[X]=r.createFramebuffer()}else{if(o&&C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer=[];for(let X=0;X<C.mipmaps.length;X++)q.__webglFramebuffer[X]=r.createFramebuffer()}else q.__webglFramebuffer=r.createFramebuffer();if(te)if(i.drawBuffers){let X=D.texture;for(let $=0,ne=X.length;$<ne;$++){let ie=n.get(X[$]);ie.__webglTexture===void 0&&(ie.__webglTexture=r.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&D.samples>0&&Z(D)===!1){let X=te?C:[C];q.__webglMultisampledFramebuffer=r.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let $=0;$<X.length;$++){let ne=X[$];q.__webglColorRenderbuffer[$]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,q.__webglColorRenderbuffer[$]);let ie=s.convert(ne.format,ne.colorSpace),P=s.convert(ne.type),le=g(ne.internalFormat,ie,P,ne.colorSpace,D.isXRRenderTarget===!0),K=G(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,K,le,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.RENDERBUFFER,q.__webglColorRenderbuffer[$])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=r.createRenderbuffer(),B(q.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(F){t.bindTexture(r.TEXTURE_CUBE_MAP,re.__webglTexture),V(r.TEXTURE_CUBE_MAP,C,k);for(let X=0;X<6;X++)if(o&&C.mipmaps&&C.mipmaps.length>0)for(let $=0;$<C.mipmaps.length;$++)z(q.__webglFramebuffer[X][$],D,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+X,$);else z(q.__webglFramebuffer[X],D,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);v(C,k)&&_(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(te){let X=D.texture;for(let $=0,ne=X.length;$<ne;$++){let ie=X[$],P=n.get(ie);t.bindTexture(r.TEXTURE_2D,P.__webglTexture),V(r.TEXTURE_2D,ie,k),z(q.__webglFramebuffer,D,ie,r.COLOR_ATTACHMENT0+$,r.TEXTURE_2D,0),v(ie,k)&&_(r.TEXTURE_2D)}t.unbindTexture()}else{let X=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(o?X=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(X,re.__webglTexture),V(X,C,k),o&&C.mipmaps&&C.mipmaps.length>0)for(let $=0;$<C.mipmaps.length;$++)z(q.__webglFramebuffer[$],D,C,r.COLOR_ATTACHMENT0,X,$);else z(q.__webglFramebuffer,D,C,r.COLOR_ATTACHMENT0,X,0);v(C,k)&&_(X),t.unbindTexture()}D.depthBuffer&&j(D)},this.updateRenderTargetMipmap=function(D){let C=u(D)||o,q=D.isWebGLMultipleRenderTargets===!0?D.texture:[D.texture];for(let re=0,F=q.length;re<F;re++){let te=q[re];if(v(te,C)){let k=D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,X=n.get(te).__webglTexture;t.bindTexture(k,X),_(k),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(D){if(o&&D.samples>0&&Z(D)===!1){let C=D.isWebGLMultipleRenderTargets?D.texture:[D.texture],q=D.width,re=D.height,F=r.COLOR_BUFFER_BIT,te=[],k=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,X=n.get(D),$=D.isWebGLMultipleRenderTargets===!0;if($)for(let ne=0;ne<C.length;ne++)t.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ne,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,X.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ne,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,X.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,X.__webglFramebuffer);for(let ne=0;ne<C.length;ne++){te.push(r.COLOR_ATTACHMENT0+ne),D.depthBuffer&&te.push(k);let ie=X.__ignoreDepthValues!==void 0&&X.__ignoreDepthValues;if(ie===!1&&(D.depthBuffer&&(F|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&(F|=r.STENCIL_BUFFER_BIT)),$&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,X.__webglColorRenderbuffer[ne]),ie===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[k]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[k])),$){let P=n.get(C[ne]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,P,0)}r.blitFramebuffer(0,0,q,re,0,0,q,re,F,r.NEAREST),l&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,te)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),$)for(let ne=0;ne<C.length;ne++){t.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ne,r.RENDERBUFFER,X.__webglColorRenderbuffer[ne]);let ie=n.get(C[ne]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,X.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ne,r.TEXTURE_2D,ie,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,X.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=z,this.useMultisampledRTT=Z}function rd(r,e,t){let n=t.isWebGL2;return{convert:function(i,s=""){let a,o=Qe.getTransfer(s);if(i===ai)return r.UNSIGNED_BYTE;if(i===Rc)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Ac)return r.UNSIGNED_SHORT_5_5_5_1;if(i===1010)return r.BYTE;if(i===1011)return r.SHORT;if(i===Ho)return r.UNSIGNED_SHORT;if(i===wc)return r.INT;if(i===On)return r.UNSIGNED_INT;if(i===Bn)return r.FLOAT;if(i===Sr)return n?r.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(i===1021)return r.ALPHA;if(i===ln)return r.RGBA;if(i===1024)return r.LUMINANCE;if(i===1025)return r.LUMINANCE_ALPHA;if(i===li)return r.DEPTH_COMPONENT;if(i===Zi)return r.DEPTH_STENCIL;if(i===Za)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(i===1028)return r.RED;if(i===Cc)return r.RED_INTEGER;if(i===1030)return r.RG;if(i===Pc)return r.RG_INTEGER;if(i===Lc)return r.RGBA_INTEGER;if(i===ha||i===ua||i===da||i===pa)if(o===it){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(i===ha)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ua)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===da)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(i===ha)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ua)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===da)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(i===el||i===tl||i===nl||i===il){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(i===el)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===il)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(i===Ic)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(i===rl||i===sl){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(i===rl)return o===it?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===sl)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===dl||i===pl||i===ml||i===fl||i===gl||i===vl||i===yl||i===_l){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(i===al)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ol)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ll)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cl)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hl)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ul)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===dl)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pl)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ml)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fl)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gl)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vl)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yl)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_l)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(i===ma||i===xl||i===Ml){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(i===ma)return o===it?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ml)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(i===36283||i===bl||i===El||i===Sl){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(i===ma)return a.COMPRESSED_RED_RGTC1_EXT;if(i===bl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===El)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return i===oi?n?r.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[i]!==void 0?r[i]:null}}}var ho=class extends _t{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},nt=class extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},sd={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let u=t.getJointPose(y,n),v=this._getHandJoint(l,y);u!==null&&(v.matrix.fromArray(u.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=u.radius),v.visible=u!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],m=h.position.distanceTo(d.position),p=.02,f=.005;l.inputState.pinching&&m>p+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&m<=p-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sd)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},uo=class extends Gn{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,m=null,p=null,f=null,y=t.getContextAttributes(),u=null,v=null,_=[],g=[],T=new he,M=null,b=new _t;b.layers.enable(1),b.viewport=new ut;let S=new _t;S.layers.enable(2),S.viewport=new ut;let w=[b,S],L=new ho;L.layers.enable(1),L.layers.enable(2);let I=null,N=null;function R(G){let Z=g.indexOf(G.inputSource);if(Z===-1)return;let pe=_[Z];pe!==void 0&&(pe.update(G.inputSource,G.frame,l||a),pe.dispatchEvent({type:G.type,data:G.inputSource}))}function O(){i.removeEventListener("select",R),i.removeEventListener("selectstart",R),i.removeEventListener("selectend",R),i.removeEventListener("squeeze",R),i.removeEventListener("squeezestart",R),i.removeEventListener("squeezeend",R),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",V);for(let G=0;G<_.length;G++){let Z=g[G];Z!==null&&(g[G]=null,_[G].disconnect(Z))}I=null,N=null,e.setRenderTarget(u),p=null,m=null,d=null,i=null,v=null,j.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}function V(G){for(let Z=0;Z<G.removed.length;Z++){let pe=G.removed[Z],D=g.indexOf(pe);D>=0&&(g[D]=null,_[D].disconnect(pe))}for(let Z=0;Z<G.added.length;Z++){let pe=G.added[Z],D=g.indexOf(pe);if(D===-1){for(let q=0;q<_.length;q++){if(q>=g.length){g.push(pe),D=q;break}if(g[q]===null){g[q]=pe,D=q;break}}if(D===-1)break}let C=_[D];C&&C.connect(pe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Z=_[G];return Z===void 0&&(Z=new xr,_[G]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(G){let Z=_[G];return Z===void 0&&(Z=new xr,_[G]=Z),Z.getGripSpace()},this.getHand=function(G){let Z=_[G];return Z===void 0&&(Z=new xr,_[G]=Z),Z.getHandSpace()},this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return d},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(u=e.getRenderTarget(),i.addEventListener("select",R),i.addEventListener("selectstart",R),i.addEventListener("selectend",R),i.addEventListener("squeeze",R),i.addEventListener("squeezestart",R),i.addEventListener("squeezeend",R),i.addEventListener("end",O),i.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(T),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let Z={antialias:i.renderState.layers!==void 0||y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,Z),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Rn(p.framebufferWidth,p.framebufferHeight,{format:ln,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let Z=null,pe=null,D=null;y.depth&&(D=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=y.stencil?Zi:li,pe=y.stencil?oi:On);let C={colorFormat:t.RGBA8,depthFormat:D,scaleFactor:s};d=new XRWebGLBinding(i,t),m=d.createProjectionLayer(C),i.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),v=new Rn(m.textureWidth,m.textureHeight,{format:ln,type:ai,depthTexture:new Os(m.textureWidth,m.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0}),e.properties.get(v).__ignoreDepthValues=m.ignoreDepthValues}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),j.setContext(i),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};let Y=new A,ce=new A;function z(G,Z){Z===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Z.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;L.near=S.near=b.near=G.near,L.far=S.far=b.far=G.far,I===L.near&&N===L.far||(i.updateRenderState({depthNear:L.near,depthFar:L.far}),I=L.near,N=L.far);let Z=G.parent,pe=L.cameras;z(L,Z);for(let D=0;D<pe.length;D++)z(pe[D],Z);pe.length===2?(function(D,C,q){Y.setFromMatrixPosition(C.matrixWorld),ce.setFromMatrixPosition(q.matrixWorld);let re=Y.distanceTo(ce),F=C.projectionMatrix.elements,te=q.projectionMatrix.elements,k=F[14]/(F[10]-1),X=F[14]/(F[10]+1),$=(F[9]+1)/F[5],ne=(F[9]-1)/F[5],ie=(F[8]-1)/F[0],P=(te[8]+1)/te[0],le=k*ie,K=k*P,J=re/(-ie+P),de=J*-ie;C.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(de),D.translateZ(J),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert();let ve=k+J,_e=X+J,Me=le-de,De=K+(re-de),xe=$*X/_e*ve,Ee=ne*X/_e*ve;D.projectionMatrix.makePerspective(Me,De,xe,Ee,ve,_e),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()})(L,b,S):L.projectionMatrix.copy(b.projectionMatrix),(function(D,C,q){q===null?D.matrix.copy(C.matrixWorld):(D.matrix.copy(q.matrixWorld),D.matrix.invert(),D.matrix.multiply(C.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=2*Tr*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)})(G,L,Z)},this.getCamera=function(){return L},this.getFoveation=function(){if(m!==null||p!==null)return c},this.setFoveation=function(G){c=G,m!==null&&(m.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)};let B=null,j=new Bc;j.setAnimationLoop((function(G,Z){if(h=Z.getViewerPose(l||a),f=Z,h!==null){let pe=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let D=!1;pe.length!==L.cameras.length&&(L.cameras.length=0,D=!0);for(let C=0;C<pe.length;C++){let q=pe[C],re=null;if(p!==null)re=p.getViewport(q);else{let te=d.getViewSubImage(m,q);re=te.viewport,C===0&&(e.setRenderTargetTextures(v,te.colorTexture,m.ignoreDepthValues?void 0:te.depthStencilTexture),e.setRenderTarget(v))}let F=w[C];F===void 0&&(F=new _t,F.layers.enable(C),F.viewport=new ut,w[C]=F),F.matrix.fromArray(q.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(q.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(re.x,re.y,re.width,re.height),C===0&&(L.matrix.copy(F.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),D===!0&&L.cameras.push(F)}}for(let pe=0;pe<_.length;pe++){let D=g[pe],C=_[pe];D!==null&&C!==void 0&&C.update(D,Z,l||a)}B&&B(G,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),f=null})),this.setAnimationLoop=function(G){B=G},this.dispose=function(){}}};function ad(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===Tt&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===Tt&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s).envMap;if(a&&(i.envMap.value=a,i.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap){i.lightMap.value=s.lightMap;let o=r._useLegacyLights===!0?Math.PI:1;i.lightMapIntensity.value=s.lightMapIntensity*o,t(s.lightMap,i.lightMapTransform)}s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,Oc(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),e.get(h).envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(l,h,d){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Tt&&l.clearcoatNormalScale.value.negate())),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=d.texture,l.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(i,s,c)):s.isMeshMatcapMaterial?(n(i,s),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(l,h){let d=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(d.matrixWorld),l.nearDistance.value=d.shadow.camera.near,l.farDistance.value=d.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(l,h,d,m){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*d,l.scale.value=.5*m,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function od(r,e,t,n){let i={},s={},a=[],o=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(d,m,p,f){let y=d.value,u=m+"_"+p;if(f[u]===void 0)return f[u]=typeof y=="number"||typeof y=="boolean"?y:y.clone(),!0;{let v=f[u];if(typeof y=="number"||typeof y=="boolean"){if(v!==y)return f[u]=y,!0}else if(v.equals(y)===!1)return v.copy(y),!0}return!1}function l(d){let m={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(m.boundary=4,m.storage=4):d.isVector2?(m.boundary=8,m.storage=8):d.isVector3||d.isColor?(m.boundary=16,m.storage=12):d.isVector4?(m.boundary=16,m.storage=16):d.isMatrix3?(m.boundary=48,m.storage=48):d.isMatrix4?(m.boundary=64,m.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),m}function h(d){let m=d.target;m.removeEventListener("dispose",h);let p=a.indexOf(m.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(i[m.id]),delete i[m.id],delete s[m.id]}return{bind:function(d,m){let p=m.program;n.uniformBlockBinding(d,p)},update:function(d,m){let p=i[d.id];p===void 0&&((function(u){let v=u.uniforms,_=0,g=16;for(let M=0,b=v.length;M<b;M++){let S=Array.isArray(v[M])?v[M]:[v[M]];for(let w=0,L=S.length;w<L;w++){let I=S[w],N=Array.isArray(I.value)?I.value:[I.value];for(let R=0,O=N.length;R<O;R++){let V=l(N[R]),Y=_%g;Y!==0&&g-Y<V.boundary&&(_+=g-Y),I.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=V.storage}}}let T=_%g;T>0&&(_+=g-T),u.__size=_,u.__cache={}})(d),p=(function(u){let v=(function(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();u.__bindingPointIndex=v;let _=r.createBuffer(),g=u.__size,T=u.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,g,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,_),_})(d),i[d.id]=p,d.addEventListener("dispose",h));let f=m.program;n.updateUBOMapping(d,f);let y=e.render.frame;s[d.id]!==y&&((function(u){let v=i[u.id],_=u.uniforms,g=u.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let T=0,M=_.length;T<M;T++){let b=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,w=b.length;S<w;S++){let L=b[S];if(c(L,T,S,g)===!0){let I=L.__offset,N=Array.isArray(L.value)?L.value:[L.value],R=0;for(let O=0;O<N.length;O++){let V=N[O],Y=l(V);typeof V=="number"||typeof V=="boolean"?(L.__data[0]=V,r.bufferSubData(r.UNIFORM_BUFFER,I+R,L.__data)):V.isMatrix3?(L.__data[0]=V.elements[0],L.__data[1]=V.elements[1],L.__data[2]=V.elements[2],L.__data[3]=0,L.__data[4]=V.elements[3],L.__data[5]=V.elements[4],L.__data[6]=V.elements[5],L.__data[7]=0,L.__data[8]=V.elements[6],L.__data[9]=V.elements[7],L.__data[10]=V.elements[8],L.__data[11]=0):(V.toArray(L.__data,R),R+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,I,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(d),s[d.id]=y)},dispose:function(){for(let d in i)r.deleteBuffer(i[d]);a=[],i={},s={}}}}var Vn=class{constructor(e={}){let{canvas:t=gh(),context:n=null,depth:i=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e,m;this.isWebGLRenderer=!0,m=n!==null?n.getContextAttributes().alpha:a;let p=new Uint32Array(4),f=new Int32Array(4),y=null,u=null,v=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Je,this._useLegacyLights=!1,this.toneMapping=Hn,this.toneMappingExposure=1;let g=this,T=!1,M=0,b=0,S=null,w=-1,L=null,I=new ut,N=new ut,R=null,O=new Te(0),V=0,Y=t.width,ce=t.height,z=1,B=null,j=null,G=new ut(0,0,Y,ce),Z=new ut(0,0,Y,ce),pe=!1,D=new Qi,C=!1,q=!1,re=null,F=new Ge,te=new he,k=new A,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function $(){return S===null?z:1}let ne,ie,P,le,K,J,de,ve,_e,Me,De,xe,Ee,Oe,Ke,Ae,Xe,Fe,_i,qt,sn,wt,Rt,fn,se=n;function xi(x,E){for(let U=0;U<x.length;U++){let H=x[U],W=t.getContext(H,E);if(W!==null)return W}return null}try{let x={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",ar,!1),t.addEventListener("webglcontextrestored",or,!1),t.addEventListener("webglcontextcreationerror",Mi,!1),se===null){let E=["webgl2","webgl","experimental-webgl"];if(g.isWebGL1Renderer===!0&&E.shift(),se=xi(E,x),se===null)throw xi(E)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&se instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),se.getShaderPrecisionFormat===void 0&&(se.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}function Xn(){ne=new Vh(se),ie=new Hh(se,ne,e),ne.init(ie),wt=new rd(se,ne,ie),P=new nd(se,ne,ie),le=new Xh(se),K=new qu,J=new id(se,ne,P,K,ie,wt,le),de=new zh(g),ve=new Gh(g),_e=new Uh(se,ie),Rt=new Oh(se,ne,_e,ie),Me=new kh(se,_e,le,Rt),De=new Zh(se,Me,_e,le),_i=new Yh(se,ie,J),Ae=new Fh(K),xe=new ju(g,de,ve,ne,ie,Rt,Ae),Ee=new ad(g,K),Oe=new Zu,Ke=new ed(ne,ie),Fe=new Nh(g,de,ve,P,De,m,c),Xe=new td(g,De,ie),fn=new od(se,le,ie,P),qt=new Bh(se,ne,le,ie),sn=new Wh(se,ne,le,ie),le.programs=xe.programs,g.capabilities=ie,g.extensions=ne,g.properties=K,g.renderLists=Oe,g.shadowMap=Xe,g.state=P,g.info=le}Xn();let ct=new uo(g,se);function ar(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function or(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let x=le.autoReset,E=Xe.enabled,U=Xe.autoUpdate,H=Xe.needsUpdate,W=Xe.type;Xn(),le.autoReset=x,Xe.enabled=E,Xe.autoUpdate=U,Xe.needsUpdate=H,Xe.type=W}function Mi(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Fr(x){let E=x.target;E.removeEventListener("dispose",Fr),(function(U){(function(H){let W=K.get(H).programs;W!==void 0&&(W.forEach((function(Q){xe.releaseProgram(Q)})),H.isShaderMaterial&&xe.releaseShaderCache(H))})(U),K.remove(U)})(E)}function zr(x,E,U){x.transparent===!0&&x.side===2&&x.forceSinglePass===!1?(x.side=Tt,x.needsUpdate=!0,Yn(x,E,U),x.side=zn,x.needsUpdate=!0,Yn(x,E,U),x.side=2):Yn(x,E,U)}this.xr=ct,this.getContext=function(){return se},this.getContextAttributes=function(){return se.getContextAttributes()},this.forceContextLoss=function(){let x=ne.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=ne.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(x){x!==void 0&&(z=x,this.setSize(Y,ce,!1))},this.getSize=function(x){return x.set(Y,ce)},this.setSize=function(x,E,U=!0){ct.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Y=x,ce=E,t.width=Math.floor(x*z),t.height=Math.floor(E*z),U===!0&&(t.style.width=x+"px",t.style.height=E+"px"),this.setViewport(0,0,x,E))},this.getDrawingBufferSize=function(x){return x.set(Y*z,ce*z).floor()},this.setDrawingBufferSize=function(x,E,U){Y=x,ce=E,z=U,t.width=Math.floor(x*U),t.height=Math.floor(E*U),this.setViewport(0,0,x,E)},this.getCurrentViewport=function(x){return x.copy(I)},this.getViewport=function(x){return x.copy(G)},this.setViewport=function(x,E,U,H){x.isVector4?G.set(x.x,x.y,x.z,x.w):G.set(x,E,U,H),P.viewport(I.copy(G).multiplyScalar(z).floor())},this.getScissor=function(x){return x.copy(Z)},this.setScissor=function(x,E,U,H){x.isVector4?Z.set(x.x,x.y,x.z,x.w):Z.set(x,E,U,H),P.scissor(N.copy(Z).multiplyScalar(z).floor())},this.getScissorTest=function(){return pe},this.setScissorTest=function(x){P.setScissorTest(pe=x)},this.setOpaqueSort=function(x){B=x},this.setTransparentSort=function(x){j=x},this.getClearColor=function(x){return x.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(x=!0,E=!0,U=!0){let H=0;if(x){let W=!1;if(S!==null){let Q=S.texture.format;W=Q===Lc||Q===Pc||Q===Cc}if(W){let Q=S.texture.type,ue=Q===ai||Q===On||Q===Ho||Q===oi||Q===Rc||Q===Ac,ee=Fe.getClearColor(),oe=Fe.getClearAlpha(),me=ee.r,fe=ee.g,ye=ee.b;ue?(p[0]=me,p[1]=fe,p[2]=ye,p[3]=oe,se.clearBufferuiv(se.COLOR,0,p)):(f[0]=me,f[1]=fe,f[2]=ye,f[3]=oe,se.clearBufferiv(se.COLOR,0,f))}else H|=se.COLOR_BUFFER_BIT}E&&(H|=se.DEPTH_BUFFER_BIT),U&&(H|=se.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ar,!1),t.removeEventListener("webglcontextrestored",or,!1),t.removeEventListener("webglcontextcreationerror",Mi,!1),Oe.dispose(),Ke.dispose(),K.dispose(),de.dispose(),ve.dispose(),De.dispose(),Rt.dispose(),fn.dispose(),xe.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Lt),ct.removeEventListener("sessionend",lr),re&&(re.dispose(),re=null),gn.stop()},this.renderBufferDirect=function(x,E,U,H,W,Q){E===null&&(E=X);let ue=W.isMesh&&W.matrixWorld.determinant()<0,ee=(function(Le,qe,je,Ie,Pe){qe.isScene!==!0&&(qe=X),J.resetTextureUnits();let He=qe.fog,ot=Ie.isMeshStandardMaterial?qe.environment:null,vt=S===null?g.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:wn,Ne=(Ie.isMeshStandardMaterial?ve:de).get(Ie.envMap||ot),We=Ie.vertexColors===!0&&!!je.attributes.color&&je.attributes.color.itemSize===4,xt=!!je.attributes.tangent&&(!!Ie.normalMap||Ie.anisotropy>0),Ft=!!je.morphAttributes.position,vn=!!je.morphAttributes.normal,It=!!je.morphAttributes.color,Zo=Hn;Ie.toneMapped&&(S!==null&&S.isXRRenderTarget!==!0||(Zo=g.toneMapping));let $o=je.morphAttributes.position||je.morphAttributes.normal||je.morphAttributes.color,ih=$o!==void 0?$o.length:0,$e=K.get(Ie),rh=u.state.lights;if(C===!0&&(q===!0||Le!==L)){let zt=Le===L&&Ie.id===w;Ae.setState(Ie,Le,zt)}let Yt=!1;Ie.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==rh.state.version||$e.outputColorSpace!==vt||Pe.isBatchedMesh&&$e.batching===!1?Yt=!0:Pe.isBatchedMesh||$e.batching!==!0?Pe.isInstancedMesh&&$e.instancing===!1?Yt=!0:Pe.isInstancedMesh||$e.instancing!==!0?Pe.isSkinnedMesh&&$e.skinning===!1?Yt=!0:Pe.isSkinnedMesh||$e.skinning!==!0?Pe.isInstancedMesh&&$e.instancingColor===!0&&Pe.instanceColor===null||Pe.isInstancedMesh&&$e.instancingColor===!1&&Pe.instanceColor!==null||$e.envMap!==Ne||Ie.fog===!0&&$e.fog!==He?Yt=!0:$e.numClippingPlanes===void 0||$e.numClippingPlanes===Ae.numPlanes&&$e.numIntersection===Ae.numIntersection?($e.vertexAlphas!==We||$e.vertexTangents!==xt||$e.morphTargets!==Ft||$e.morphNormals!==vn||$e.morphColors!==It||$e.toneMapping!==Zo||ie.isWebGL2===!0&&$e.morphTargetsCount!==ih)&&(Yt=!0):Yt=!0:Yt=!0:Yt=!0:Yt=!0:(Yt=!0,$e.__version=Ie.version);let Zn=$e.currentProgram;Yt===!0&&(Zn=Yn(Ie,qe,Pe));let Ko=!1,hr=!1,aa=!1,bt=Zn.getUniforms(),$n=$e.uniforms;if(P.useProgram(Zn.program)&&(Ko=!0,hr=!0,aa=!0),Ie.id!==w&&(w=Ie.id,hr=!0),Ko||L!==Le){bt.setValue(se,"projectionMatrix",Le.projectionMatrix),bt.setValue(se,"viewMatrix",Le.matrixWorldInverse);let zt=bt.map.cameraPosition;zt!==void 0&&zt.setValue(se,k.setFromMatrixPosition(Le.matrixWorld)),ie.logarithmicDepthBuffer&&bt.setValue(se,"logDepthBufFC",2/(Math.log(Le.far+1)/Math.LN2)),(Ie.isMeshPhongMaterial||Ie.isMeshToonMaterial||Ie.isMeshLambertMaterial||Ie.isMeshBasicMaterial||Ie.isMeshStandardMaterial||Ie.isShaderMaterial)&&bt.setValue(se,"isOrthographic",Le.isOrthographicCamera===!0),L!==Le&&(L=Le,hr=!0,aa=!0)}if(Pe.isSkinnedMesh){bt.setOptional(se,Pe,"bindMatrix"),bt.setOptional(se,Pe,"bindMatrixInverse");let zt=Pe.skeleton;zt&&(ie.floatVertexTextures?(zt.boneTexture===null&&zt.computeBoneTexture(),bt.setValue(se,"boneTexture",zt.boneTexture,J)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Pe.isBatchedMesh&&(bt.setOptional(se,Pe,"batchingTexture"),bt.setValue(se,"batchingTexture",Pe._matricesTexture,J));let oa=je.morphAttributes;(oa.position!==void 0||oa.normal!==void 0||oa.color!==void 0&&ie.isWebGL2===!0)&&_i.update(Pe,je,Zn),(hr||$e.receiveShadow!==Pe.receiveShadow)&&($e.receiveShadow=Pe.receiveShadow,bt.setValue(se,"receiveShadow",Pe.receiveShadow)),Ie.isMeshGouraudMaterial&&Ie.envMap!==null&&($n.envMap.value=Ne,$n.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),hr&&(bt.setValue(se,"toneMappingExposure",g.toneMappingExposure),$e.needsLights&&(Zt=aa,(an=$n).ambientLightColor.needsUpdate=Zt,an.lightProbe.needsUpdate=Zt,an.directionalLights.needsUpdate=Zt,an.directionalLightShadows.needsUpdate=Zt,an.pointLights.needsUpdate=Zt,an.pointLightShadows.needsUpdate=Zt,an.spotLights.needsUpdate=Zt,an.spotLightShadows.needsUpdate=Zt,an.rectAreaLights.needsUpdate=Zt,an.hemisphereLights.needsUpdate=Zt),He&&Ie.fog===!0&&Ee.refreshFogUniforms($n,He),Ee.refreshMaterialUniforms($n,Ie,z,ce,re),ji.upload(se,sa($e),$n,J));var an,Zt;if(Ie.isShaderMaterial&&Ie.uniformsNeedUpdate===!0&&(ji.upload(se,sa($e),$n,J),Ie.uniformsNeedUpdate=!1),Ie.isSpriteMaterial&&bt.setValue(se,"center",Pe.center),bt.setValue(se,"modelViewMatrix",Pe.modelViewMatrix),bt.setValue(se,"normalMatrix",Pe.normalMatrix),bt.setValue(se,"modelMatrix",Pe.matrixWorld),Ie.isShaderMaterial||Ie.isRawShaderMaterial){let zt=Ie.uniformsGroups;for(let la=0,sh=zt.length;la<sh;la++)if(ie.isWebGL2){let Jo=zt[la];fn.update(Jo,Zn),fn.bind(Jo,Zn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Zn})(x,E,U,H,W);P.setMaterial(H,ue);let oe=U.index,me=1;if(H.wireframe===!0){if(oe=Me.getWireframeAttribute(U),oe===void 0)return;me=2}let fe=U.drawRange,ye=U.attributes.position,Se=fe.start*me,we=(fe.start+fe.count)*me;Q!==null&&(Se=Math.max(Se,Q.start*me),we=Math.min(we,(Q.start+Q.count)*me)),oe!==null?(Se=Math.max(Se,0),we=Math.min(we,oe.count)):ye!=null&&(Se=Math.max(Se,0),we=Math.min(we,ye.count));let ke=we-Se;if(ke<0||ke===1/0)return;let Be;Rt.setup(W,H,ee,U,oe);let Re=qt;if(oe!==null&&(Be=_e.get(oe),Re=sn,Re.setIndex(Be)),W.isMesh)H.wireframe===!0?(P.setLineWidth(H.wireframeLinewidth*$()),Re.setMode(se.LINES)):Re.setMode(se.TRIANGLES);else if(W.isLine){let Le=H.linewidth;Le===void 0&&(Le=1),P.setLineWidth(Le*$()),W.isLineSegments?Re.setMode(se.LINES):W.isLineLoop?Re.setMode(se.LINE_LOOP):Re.setMode(se.LINE_STRIP)}else W.isPoints?Re.setMode(se.POINTS):W.isSprite&&Re.setMode(se.TRIANGLES);if(W.isBatchedMesh)Re.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)Re.renderInstances(Se,ke,W.count);else if(U.isInstancedBufferGeometry){let Le=U._maxInstanceCount!==void 0?U._maxInstanceCount:1/0,qe=Math.min(U.instanceCount,Le);Re.renderInstances(Se,ke,qe)}else Re.render(Se,ke)},this.compile=function(x,E,U=null){U===null&&(U=x),u=Ke.get(U),u.init(),_.push(u),U.traverseVisible((function(W){W.isLight&&W.layers.test(E.layers)&&(u.pushLight(W),W.castShadow&&u.pushShadow(W))})),x!==U&&x.traverseVisible((function(W){W.isLight&&W.layers.test(E.layers)&&(u.pushLight(W),W.castShadow&&u.pushShadow(W))})),u.setupLights(g._useLegacyLights);let H=new Set;return x.traverse((function(W){let Q=W.material;if(Q)if(Array.isArray(Q))for(let ue=0;ue<Q.length;ue++){let ee=Q[ue];zr(ee,U,W),H.add(ee)}else zr(Q,U,W),H.add(Q)})),_.pop(),u=null,H},this.compileAsync=function(x,E,U=null){let H=this.compile(x,E,U);return new Promise((W=>{function Q(){H.forEach((function(ue){K.get(ue).currentProgram.isReady()&&H.delete(ue)})),H.size!==0?setTimeout(Q,10):W(x)}ne.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)}))};let bi=null;function Lt(){gn.stop()}function lr(){gn.start()}let gn=new Bc;function Ei(x,E,U,H){if(x.visible===!1)return;if(x.layers.test(E.layers)){if(x.isGroup)U=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(E);else if(x.isLight)u.pushLight(x),x.castShadow&&u.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||D.intersectsSprite(x)){H&&k.setFromMatrixPosition(x.matrixWorld).applyMatrix4(F);let Q=De.update(x),ue=x.material;ue.visible&&y.push(x,Q,ue,U,k.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||D.intersectsObject(x))){let Q=De.update(x),ue=x.material;if(H&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),k.copy(x.boundingSphere.center)):(Q.boundingSphere===null&&Q.computeBoundingSphere(),k.copy(Q.boundingSphere.center)),k.applyMatrix4(x.matrixWorld).applyMatrix4(F)),Array.isArray(ue)){let ee=Q.groups;for(let oe=0,me=ee.length;oe<me;oe++){let fe=ee[oe],ye=ue[fe.materialIndex];ye&&ye.visible&&y.push(x,Q,ye,U,k.z,fe)}}else ue.visible&&y.push(x,Q,ue,U,k.z,null)}}let W=x.children;for(let Q=0,ue=W.length;Q<ue;Q++)Ei(W[Q],E,U,H)}function jn(x,E,U,H){let W=x.opaque,Q=x.transmissive,ue=x.transparent;u.setupLightsView(U),C===!0&&Ae.setGlobalState(g.clippingPlanes,U),Q.length>0&&(function(ee,oe,me,fe){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;let Se=ie.isWebGL2;re===null&&(re=new Rn(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")?Sr:ai,minFilter:vs,samples:Se?4:0})),g.getDrawingBufferSize(te),Se?re.setSize(te.x,te.y):re.setSize(Ss(te.x),Ss(te.y));let we=g.getRenderTarget();g.setRenderTarget(re),g.getClearColor(O),V=g.getClearAlpha(),V<1&&g.setClearColor(16777215,.5),g.clear();let ke=g.toneMapping;g.toneMapping=Hn,qn(ee,me,fe),J.updateMultisampleRenderTarget(re),J.updateRenderTargetMipmap(re);let Be=!1;for(let Re=0,Le=oe.length;Re<Le;Re++){let qe=oe[Re],je=qe.object,Ie=qe.geometry,Pe=qe.material,He=qe.group;if(Pe.side===2&&je.layers.test(fe.layers)){let ot=Pe.side;Pe.side=Tt,Pe.needsUpdate=!0,cr(je,me,fe,Ie,Pe,He),Pe.side=ot,Pe.needsUpdate=!0,Be=!0}}Be===!0&&(J.updateMultisampleRenderTarget(re),J.updateRenderTargetMipmap(re)),g.setRenderTarget(we),g.setClearColor(O,V),g.toneMapping=ke})(W,Q,E,U),H&&P.viewport(I.copy(H)),W.length>0&&qn(W,E,U),Q.length>0&&qn(Q,E,U),ue.length>0&&qn(ue,E,U),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function qn(x,E,U){let H=E.isScene===!0?E.overrideMaterial:null;for(let W=0,Q=x.length;W<Q;W++){let ue=x[W],ee=ue.object,oe=ue.geometry,me=H===null?ue.material:H,fe=ue.group;ee.layers.test(U.layers)&&cr(ee,E,U,oe,me,fe)}}function cr(x,E,U,H,W,Q){x.onBeforeRender(g,E,U,H,W,Q),x.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),W.onBeforeRender(g,E,U,H,x,Q),W.transparent===!0&&W.side===2&&W.forceSinglePass===!1?(W.side=Tt,W.needsUpdate=!0,g.renderBufferDirect(U,E,H,W,x,Q),W.side=zn,W.needsUpdate=!0,g.renderBufferDirect(U,E,H,W,x,Q),W.side=2):g.renderBufferDirect(U,E,H,W,x,Q),x.onAfterRender(g,E,U,H,W,Q)}function Yn(x,E,U){E.isScene!==!0&&(E=X);let H=K.get(x),W=u.state.lights,Q=u.state.shadowsArray,ue=W.state.version,ee=xe.getParameters(x,W.state,Q,E,U),oe=xe.getProgramCacheKey(ee),me=H.programs;H.environment=x.isMeshStandardMaterial?E.environment:null,H.fog=E.fog,H.envMap=(x.isMeshStandardMaterial?ve:de).get(x.envMap||H.environment),me===void 0&&(x.addEventListener("dispose",Fr),me=new Map,H.programs=me);let fe=me.get(oe);if(fe!==void 0){if(H.currentProgram===fe&&H.lightsStateVersion===ue)return Si(x,ee),fe}else ee.uniforms=xe.getUniforms(x),x.onBuild(U,ee,g),x.onBeforeCompile(ee,g),fe=xe.acquireProgram(ee,oe),me.set(oe,fe),H.uniforms=ee.uniforms;let ye=H.uniforms;return(x.isShaderMaterial||x.isRawShaderMaterial)&&x.clipping!==!0||(ye.clippingPlanes=Ae.uniform),Si(x,ee),H.needsLights=(function(Se){return Se.isMeshLambertMaterial||Se.isMeshToonMaterial||Se.isMeshPhongMaterial||Se.isMeshStandardMaterial||Se.isShadowMaterial||Se.isShaderMaterial&&Se.lights===!0})(x),H.lightsStateVersion=ue,H.needsLights&&(ye.ambientLightColor.value=W.state.ambient,ye.lightProbe.value=W.state.probe,ye.directionalLights.value=W.state.directional,ye.directionalLightShadows.value=W.state.directionalShadow,ye.spotLights.value=W.state.spot,ye.spotLightShadows.value=W.state.spotShadow,ye.rectAreaLights.value=W.state.rectArea,ye.ltc_1.value=W.state.rectAreaLTC1,ye.ltc_2.value=W.state.rectAreaLTC2,ye.pointLights.value=W.state.point,ye.pointLightShadows.value=W.state.pointShadow,ye.hemisphereLights.value=W.state.hemi,ye.directionalShadowMap.value=W.state.directionalShadowMap,ye.directionalShadowMatrix.value=W.state.directionalShadowMatrix,ye.spotShadowMap.value=W.state.spotShadowMap,ye.spotLightMatrix.value=W.state.spotLightMatrix,ye.spotLightMap.value=W.state.spotLightMap,ye.pointShadowMap.value=W.state.pointShadowMap,ye.pointShadowMatrix.value=W.state.pointShadowMatrix),H.currentProgram=fe,H.uniformsList=null,fe}function sa(x){if(x.uniformsList===null){let E=x.currentProgram.getUniforms();x.uniformsList=ji.seqWithValue(E.seq,x.uniforms)}return x.uniformsList}function Si(x,E){let U=K.get(x);U.outputColorSpace=E.outputColorSpace,U.batching=E.batching,U.instancing=E.instancing,U.instancingColor=E.instancingColor,U.skinning=E.skinning,U.morphTargets=E.morphTargets,U.morphNormals=E.morphNormals,U.morphColors=E.morphColors,U.morphTargetsCount=E.morphTargetsCount,U.numClippingPlanes=E.numClippingPlanes,U.numIntersection=E.numClipIntersection,U.vertexAlphas=E.vertexAlphas,U.vertexTangents=E.vertexTangents,U.toneMapping=E.toneMapping}gn.setAnimationLoop((function(x){bi&&bi(x)})),typeof self<"u"&&gn.setContext(self),this.setAnimationLoop=function(x){bi=x,ct.setAnimationLoop(x),x===null?gn.stop():gn.start()},ct.addEventListener("sessionstart",Lt),ct.addEventListener("sessionend",lr),this.render=function(x,E){if(E!==void 0&&E.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(T===!0)return;x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),E.parent===null&&E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(E),E=ct.getCamera()),x.isScene===!0&&x.onBeforeRender(g,x,E,S),u=Ke.get(x,_.length),u.init(),_.push(u),F.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),D.setFromProjectionMatrix(F),q=this.localClippingEnabled,C=Ae.init(this.clippingPlanes,q),y=Oe.get(x,v.length),y.init(),v.push(y),Ei(x,E,0,g.sortObjects),y.finish(),g.sortObjects===!0&&y.sort(B,j),this.info.render.frame++,C===!0&&Ae.beginShadows();let U=u.state.shadowsArray;if(Xe.render(U,x,E),C===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset(),Fe.render(y,x),u.setupLights(g._useLegacyLights),E.isArrayCamera){let H=E.cameras;for(let W=0,Q=H.length;W<Q;W++){let ue=H[W];jn(y,x,ue,ue.viewport)}}else jn(y,x,E);S!==null&&(J.updateMultisampleRenderTarget(S),J.updateRenderTargetMipmap(S)),x.isScene===!0&&x.onAfterRender(g,x,E),Rt.resetDefaultState(),w=-1,L=null,_.pop(),u=_.length>0?_[_.length-1]:null,v.pop(),y=v.length>0?v[v.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(x,E,U){K.get(x.texture).__webglTexture=E,K.get(x.depthTexture).__webglTexture=U;let H=K.get(x);H.__hasExternalTextures=!0,H.__hasExternalTextures&&(H.__autoAllocateDepthBuffer=U===void 0,H.__autoAllocateDepthBuffer||ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(x,E){let U=K.get(x);U.__webglFramebuffer=E,U.__useDefaultFramebuffer=E===void 0},this.setRenderTarget=function(x,E=0,U=0){S=x,M=E,b=U;let H=!0,W=null,Q=!1,ue=!1;if(x){let ee=K.get(x);ee.__useDefaultFramebuffer!==void 0?(P.bindFramebuffer(se.FRAMEBUFFER,null),H=!1):ee.__webglFramebuffer===void 0?J.setupRenderTarget(x):ee.__hasExternalTextures&&J.rebindTextures(x,K.get(x.texture).__webglTexture,K.get(x.depthTexture).__webglTexture);let oe=x.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(ue=!0);let me=K.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(W=Array.isArray(me[E])?me[E][U]:me[E],Q=!0):W=ie.isWebGL2&&x.samples>0&&J.useMultisampledRTT(x)===!1?K.get(x).__webglMultisampledFramebuffer:Array.isArray(me)?me[U]:me,I.copy(x.viewport),N.copy(x.scissor),R=x.scissorTest}else I.copy(G).multiplyScalar(z).floor(),N.copy(Z).multiplyScalar(z).floor(),R=pe;if(P.bindFramebuffer(se.FRAMEBUFFER,W)&&ie.drawBuffers&&H&&P.drawBuffers(x,W),P.viewport(I),P.scissor(N),P.setScissorTest(R),Q){let ee=K.get(x.texture);se.framebufferTexture2D(se.FRAMEBUFFER,se.COLOR_ATTACHMENT0,se.TEXTURE_CUBE_MAP_POSITIVE_X+E,ee.__webglTexture,U)}else if(ue){let ee=K.get(x.texture),oe=E||0;se.framebufferTextureLayer(se.FRAMEBUFFER,se.COLOR_ATTACHMENT0,ee.__webglTexture,U||0,oe)}w=-1},this.readRenderTargetPixels=function(x,E,U,H,W,Q,ue){if(!x||!x.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ee=K.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ue!==void 0&&(ee=ee[ue]),ee){P.bindFramebuffer(se.FRAMEBUFFER,ee);try{let oe=x.texture,me=oe.format,fe=oe.type;if(me!==ln&&wt.convert(me)!==se.getParameter(se.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let ye=fe===Sr&&(ne.has("EXT_color_buffer_half_float")||ie.isWebGL2&&ne.has("EXT_color_buffer_float"));if(!(fe===ai||wt.convert(fe)===se.getParameter(se.IMPLEMENTATION_COLOR_READ_TYPE)||fe===Bn&&(ie.isWebGL2||ne.has("OES_texture_float")||ne.has("WEBGL_color_buffer_float"))||ye))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");E>=0&&E<=x.width-H&&U>=0&&U<=x.height-W&&se.readPixels(E,U,H,W,wt.convert(me),wt.convert(fe),Q)}finally{let oe=S!==null?K.get(S).__webglFramebuffer:null;P.bindFramebuffer(se.FRAMEBUFFER,oe)}}},this.copyFramebufferToTexture=function(x,E,U=0){let H=Math.pow(2,-U),W=Math.floor(E.image.width*H),Q=Math.floor(E.image.height*H);J.setTexture2D(E,0),se.copyTexSubImage2D(se.TEXTURE_2D,U,0,0,x.x,x.y,W,Q),P.unbindTexture()},this.copyTextureToTexture=function(x,E,U,H=0){let W=E.image.width,Q=E.image.height,ue=wt.convert(U.format),ee=wt.convert(U.type);J.setTexture2D(U,0),se.pixelStorei(se.UNPACK_FLIP_Y_WEBGL,U.flipY),se.pixelStorei(se.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),se.pixelStorei(se.UNPACK_ALIGNMENT,U.unpackAlignment),E.isDataTexture?se.texSubImage2D(se.TEXTURE_2D,H,x.x,x.y,W,Q,ue,ee,E.image.data):E.isCompressedTexture?se.compressedTexSubImage2D(se.TEXTURE_2D,H,x.x,x.y,E.mipmaps[0].width,E.mipmaps[0].height,ue,E.mipmaps[0].data):se.texSubImage2D(se.TEXTURE_2D,H,x.x,x.y,ue,ee,E.image),H===0&&U.generateMipmaps&&se.generateMipmap(se.TEXTURE_2D),P.unbindTexture()},this.copyTextureToTexture3D=function(x,E,U,H,W=0){if(g.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let Q=x.max.x-x.min.x+1,ue=x.max.y-x.min.y+1,ee=x.max.z-x.min.z+1,oe=wt.convert(H.format),me=wt.convert(H.type),fe;if(H.isData3DTexture)J.setTexture3D(H,0),fe=se.TEXTURE_3D;else{if(!H.isDataArrayTexture&&!H.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");J.setTexture2DArray(H,0),fe=se.TEXTURE_2D_ARRAY}se.pixelStorei(se.UNPACK_FLIP_Y_WEBGL,H.flipY),se.pixelStorei(se.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),se.pixelStorei(se.UNPACK_ALIGNMENT,H.unpackAlignment);let ye=se.getParameter(se.UNPACK_ROW_LENGTH),Se=se.getParameter(se.UNPACK_IMAGE_HEIGHT),we=se.getParameter(se.UNPACK_SKIP_PIXELS),ke=se.getParameter(se.UNPACK_SKIP_ROWS),Be=se.getParameter(se.UNPACK_SKIP_IMAGES),Re=U.isCompressedTexture?U.mipmaps[W]:U.image;se.pixelStorei(se.UNPACK_ROW_LENGTH,Re.width),se.pixelStorei(se.UNPACK_IMAGE_HEIGHT,Re.height),se.pixelStorei(se.UNPACK_SKIP_PIXELS,x.min.x),se.pixelStorei(se.UNPACK_SKIP_ROWS,x.min.y),se.pixelStorei(se.UNPACK_SKIP_IMAGES,x.min.z),U.isDataTexture||U.isData3DTexture?se.texSubImage3D(fe,W,E.x,E.y,E.z,Q,ue,ee,oe,me,Re.data):U.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),se.compressedTexSubImage3D(fe,W,E.x,E.y,E.z,Q,ue,ee,oe,Re.data)):se.texSubImage3D(fe,W,E.x,E.y,E.z,Q,ue,ee,oe,me,Re),se.pixelStorei(se.UNPACK_ROW_LENGTH,ye),se.pixelStorei(se.UNPACK_IMAGE_HEIGHT,Se),se.pixelStorei(se.UNPACK_SKIP_PIXELS,we),se.pixelStorei(se.UNPACK_SKIP_ROWS,ke),se.pixelStorei(se.UNPACK_SKIP_IMAGES,Be),W===0&&H.generateMipmaps&&se.generateMipmap(fe),P.unbindTexture()},this.initTexture=function(x){x.isCubeTexture?J.setTextureCube(x,0):x.isData3DTexture?J.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?J.setTexture2DArray(x,0):J.setTexture2D(x,0),P.unbindTexture()},this.resetState=function(){M=0,b=0,S=null,P.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Fo?"display-p3":"srgb",t.unpackColorSpace=Qe.workingColorSpace===$s?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Je?ci:Dc}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ci?Je:wn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},po=class extends Vn{};po.prototype.isWebGL1Renderer=!0;var Bs=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Te(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},hi=class extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var zd=new A;var Gd=new A,Vd=new A,kd=new A,Wd=new he,Xd=new he,jd=new Ge,qd=new A,Yd=new A,Zd=new A,$d=new he,Kd=new he,Jd=new he;var Qd=new A,ep=new A;var tp=new A,np=new ut,ip=new ut,rp=new A,sp=new Ge,ap=new A,op=new rn,lp=new Ge,cp=new Ki;var hp=new Ge,up=new Ge;var Hs=class extends Bt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Gi=new Ge,mc=new Ge,cs=[],fc=new nn,ld=new Ge,gr=new ae,vr=new rn,Fs=class extends ae{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hs(new Float32Array(16*n),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ld)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gi),fc.copy(e.boundingBox).applyMatrix4(Gi),this.boundingBox.union(fc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gi),vr.copy(e.boundingSphere).applyMatrix4(Gi),this.boundingSphere.union(vr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(gr.geometry=this.geometry,gr.material=this.material,gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(n),e.ray.intersectsSphere(vr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Gi),mc.multiplyMatrices(n,Gi),gr.matrixWorld=mc,gr.raycast(e,cs);for(let a=0,o=cs.length;a<o;a++){let c=cs[a];c.instanceId=s,c.object=this,t.push(c)}cs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Hs(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var mo=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let s=n[this.index];i.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t}reset(){this.list.length=0,this.index=0}};var dp=new Ge,pp=new Ge,mp=new Ge,fp=new Ge,gp=new Qi,vp=new nn,yp=new rn,_p=new A,xp=new mo,Mp=new ae;var bp=new A,Ep=new A,Sp=new Ge,Tp=new Ki,wp=new rn;var Rp=new A,Ap=new A;var Cp=new Ge,Pp=new Ki,Lp=new rn,Ip=new A;var Ht=class extends Vt{constructor(e,t,n,i,s,a,o,c,l){super(e,t,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},kt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,c=0,l=s-1;for(;c<=l;)if(i=Math.floor(c+(l-c)/2),o=n[i]-a,o<0)c=i+1;else{if(!(o>0)){l=i;break}l=i-1}if(i=l,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),c=t||(a.isVector2?new he:new A);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new A,i=[],s=[],a=[],o=new A,c=new Ge;for(let p=0;p<=e;p++){let f=p/e;i[p]=this.getTangentAt(f,new A)}s[0]=new A,a[0]=new A;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),m=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),m<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(dt(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,f))}a[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos(dt(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(c.makeRotationAxis(i[f],p*f)),a[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Rr=class extends kt{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t){let n=t||new he,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),m=c-this.aX,p=l-this.aY;c=m*h-p*d+this.aX,l=m*d+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fo=class extends Rr{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Go(){let r=0,e=0,t=0,n=0;function i(s,a,o,c){r=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){i(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,d){let m=(a-s)/l-(o-s)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+d)+(c-o)/d;m*=h,p*=h,i(a,o,m,p)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var hs=new A,Ha=new Go,Fa=new Go,za=new Go,Wt=class extends kt{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new A){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,c,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:h===0&&l===s-1&&(l=s-2,h=1),this.closed||l>0?o=i[(l-1)%s]:(hs.subVectors(i[0],i[1]).add(i[0]),o=hs);let d=i[l%s],m=i[(l+1)%s];if(this.closed||l+2<s?c=i[(l+2)%s]:(hs.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=hs),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(m),p),u=Math.pow(m.distanceToSquared(c),p);y<1e-4&&(y=1),f<1e-4&&(f=y),u<1e-4&&(u=y),Ha.initNonuniformCatmullRom(o.x,d.x,m.x,c.x,f,y,u),Fa.initNonuniformCatmullRom(o.y,d.y,m.y,c.y,f,y,u),za.initNonuniformCatmullRom(o.z,d.z,m.z,c.z,f,y,u)}else this.curveType==="catmullrom"&&(Ha.initCatmullRom(o.x,d.x,m.x,c.x,this.tension),Fa.initCatmullRom(o.y,d.y,m.y,c.y,this.tension),za.initCatmullRom(o.z,d.z,m.z,c.z,this.tension));return n.set(Ha.calc(h),Fa.calc(h),za.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new A().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gc(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function Mr(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function br(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var zs=class extends kt{constructor(e=new he,t=new he,n=new he,i=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new he){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(br(e,i.x,s.x,a.x,o.x),br(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},go=class extends kt{constructor(e=new A,t=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new A){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(br(e,i.x,s.x,a.x,o.x),br(e,i.y,s.y,a.y,o.y),br(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gs=class extends kt{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends kt{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vs=class extends kt{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Mr(e,i.x,s.x,a.x),Mr(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ks=class extends kt{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Mr(e,i.x,s.x,a.x),Mr(e,i.y,s.y,a.y),Mr(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ws=class extends kt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(gc(o,c.x,l.x,h.x,d.x),gc(o,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new he().fromArray(i))}return this}},Xs=Object.freeze({__proto__:null,ArcCurve:fo,CatmullRomCurve3:Wt,CubicBezierCurve:zs,CubicBezierCurve3:go,EllipseCurve:Rr,LineCurve:Gs,LineCurve3:vo,QuadraticBezierCurve:Vs,QuadraticBezierCurve3:ks,SplineCurve:Ws}),yo=class extends kt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xs[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Xs[i.type]().fromJSON(i))}return this}},Ar=class extends yo{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Gs(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Vs(this.currentPoint.clone(),new he(e,t),new he(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new zs(this.currentPoint.clone(),new he(e,t),new he(n,i),new he(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ws(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,s,a,o,c),this}absellipse(e,t,n,i,s,a,o,c){let l=new Rr(e,t,n,i,s,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ui=class r extends et{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=dt(i,0,2*Math.PI);let s=[],a=[],o=[],c=[],l=[],h=1/t,d=new A,m=new he,p=new A,f=new A,y=new A,u=0,v=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:u=e[_+1].x-e[_].x,v=e[_+1].y-e[_].y,p.x=1*v,p.y=-u,p.z=0*v,y.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:u=e[_+1].x-e[_].x,v=e[_+1].y-e[_].y,p.x=1*v,p.y=-u,p.z=0*v,f.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),c.push(p.x,p.y,p.z),y.copy(f)}for(let _=0;_<=t;_++){let g=n+_*h*i,T=Math.sin(g),M=Math.cos(g);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*T,d.y=e[b].y,d.z=e[b].x*M,a.push(d.x,d.y,d.z),m.x=_/t,m.y=b/(e.length-1),o.push(m.x,m.y);let S=c[3*b+0]*T,w=c[3*b+1],L=c[3*b+0]*M;l.push(S,w,L)}}for(let _=0;_<t;_++)for(let g=0;g<e.length-1;g++){let T=g+_*e.length,M=T,b=T+e.length,S=T+e.length+1,w=T+1;s.push(M,b,w),s.push(S,w,b)}this.setIndex(s),this.setAttribute("position",new Ce(a,3)),this.setAttribute("uv",new Ce(o,2)),this.setAttribute("normal",new Ce(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},_o=class r extends ui{constructor(e=1,t=1,n=4,i=8){let s=new Ar;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Xt=class r extends et{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new A,h=new he;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,m=3;d<=t;d++,m+=3){let p=n+d/t*i;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[m]/e+1)/2,h.y=(a[m+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(o,3)),this.setAttribute("uv",new Ce(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ze=class r extends et{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],m=[],p=[],f=0,y=[],u=n/2,v=0;function _(g){let T=f,M=new he,b=new A,S=0,w=g===!0?e:t,L=g===!0?1:-1;for(let N=1;N<=i;N++)d.push(0,u*L,0),m.push(0,L,0),p.push(.5,.5),f++;let I=f;for(let N=0;N<=i;N++){let R=N/i*c+o,O=Math.cos(R),V=Math.sin(R);b.x=w*V,b.y=u*L,b.z=w*O,d.push(b.x,b.y,b.z),m.push(0,L,0),M.x=.5*O+.5,M.y=.5*V*L+.5,p.push(M.x,M.y),f++}for(let N=0;N<i;N++){let R=T+N,O=I+N;g===!0?h.push(O,O+1,R):h.push(O+1,O,R),S+=3}l.addGroup(v,S,g===!0?1:2),v+=S}(function(){let g=new A,T=new A,M=0,b=(t-e)/n;for(let S=0;S<=s;S++){let w=[],L=S/s,I=L*(t-e)+e;for(let N=0;N<=i;N++){let R=N/i,O=R*c+o,V=Math.sin(O),Y=Math.cos(O);T.x=I*V,T.y=-L*n+u,T.z=I*Y,d.push(T.x,T.y,T.z),g.set(V,b,Y).normalize(),m.push(g.x,g.y,g.z),p.push(R,1-L),w.push(f++)}y.push(w)}for(let S=0;S<i;S++)for(let w=0;w<s;w++){let L=y[w][S],I=y[w+1][S],N=y[w+1][S+1],R=y[w][S+1];h.push(L,I,R),h.push(I,N,R),M+=6}l.addGroup(v,M,0),v+=M})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ce(d,3)),this.setAttribute("normal",new Ce(m,3)),this.setAttribute("uv",new Ce(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jt=class r extends Ze{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},di=class r extends et{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(m,p,f,y){let u=y+1,v=[];for(let _=0;_<=u;_++){v[_]=[];let g=m.clone().lerp(f,_/u),T=p.clone().lerp(f,_/u),M=u-_;for(let b=0;b<=M;b++)v[_][b]=b===0&&_===u?g:g.clone().lerp(T,b/M)}for(let _=0;_<u;_++)for(let g=0;g<2*(u-_)-1;g++){let T=Math.floor(g/2);g%2==0?(c(v[_][T+1]),c(v[_+1][T]),c(v[_][T])):(c(v[_][T+1]),c(v[_+1][T+1]),c(v[_+1][T]))}}function c(m){s.push(m.x,m.y,m.z)}function l(m,p){let f=3*m;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(m,p,f,y){y<0&&m.x===1&&(a[p]=m.x-1),f.x===0&&f.z===0&&(a[p]=y/2/Math.PI+.5)}function d(m){return Math.atan2(m.z,-m.x)}(function(m){let p=new A,f=new A,y=new A;for(let u=0;u<t.length;u+=3)l(t[u+0],p),l(t[u+1],f),l(t[u+2],y),o(p,f,y,m)})(i),(function(m){let p=new A;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(m),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z})(n),(function(){let m=new A;for(let f=0;f<s.length;f+=3){m.x=s[f+0],m.y=s[f+1],m.z=s[f+2];let y=d(m)/2/Math.PI+.5,u=(p=m,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(y,1-u)}var p;(function(){let f=new A,y=new A,u=new A,v=new A,_=new he,g=new he,T=new he;for(let M=0,b=0;M<s.length;M+=9,b+=6){f.set(s[M+0],s[M+1],s[M+2]),y.set(s[M+3],s[M+4],s[M+5]),u.set(s[M+6],s[M+7],s[M+8]),_.set(a[b+0],a[b+1]),g.set(a[b+2],a[b+3]),T.set(a[b+4],a[b+5]),v.copy(f).add(y).add(u).divideScalar(3);let S=d(v);h(_,b+0,f,S),h(g,b+2,y,S),h(T,b+4,u,S)}})(),(function(){for(let f=0;f<a.length;f+=6){let y=a[f+0],u=a[f+2],v=a[f+4],_=Math.max(y,u,v),g=Math.min(y,u,v);_>.9&&g<.1&&(y<.2&&(a[f+0]+=1),u<.2&&(a[f+2]+=1),v<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Ce(s,3)),this.setAttribute("normal",new Ce(s.slice(),3)),this.setAttribute("uv",new Ce(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},er=class r extends di{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},us=new A,ds=new A,Ga=new A,ps=new si,xo=class extends et{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Wi*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),m={},p=[];for(let f=0;f<c;f+=3){a?(l[0]=a.getX(f),l[1]=a.getX(f+1),l[2]=a.getX(f+2)):(l[0]=f,l[1]=f+1,l[2]=f+2);let{a:y,b:u,c:v}=ps;if(y.fromBufferAttribute(o,l[0]),u.fromBufferAttribute(o,l[1]),v.fromBufferAttribute(o,l[2]),ps.getNormal(Ga),d[0]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,d[1]=`${Math.round(u.x*i)},${Math.round(u.y*i)},${Math.round(u.z*i)}`,d[2]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let _=0;_<3;_++){let g=(_+1)%3,T=d[_],M=d[g],b=ps[h[_]],S=ps[h[g]],w=`${T}_${M}`,L=`${M}_${T}`;L in m&&m[L]?(Ga.dot(m[L].normal)<=s&&(p.push(b.x,b.y,b.z),p.push(S.x,S.y,S.z)),m[L]=null):w in m||(m[w]={index0:l[_],index1:l[g],normal:Ga.clone()})}}for(let f in m)if(m[f]){let{index0:y,index1:u}=m[f];us.fromBufferAttribute(o,y),ds.fromBufferAttribute(o,u),p.push(us.x,us.y,us.z),p.push(ds.x,ds.y,ds.z)}this.setAttribute("position",new Ce(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},pi=class extends Ar{constructor(e){super(e),this.uuid=gi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ar().fromJSON(i))}return this}},cd=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=vc(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l,h,d,m,p;if(n&&(s=(function(f,y,u,v){let _=[],g,T,M,b,S;for(g=0,T=y.length;g<T;g++)M=y[g]*v,b=g<T-1?y[g+1]*v:f.length,S=vc(f,M,b,v,!1),S===S.next&&(S.steiner=!0),_.push(vd(S));for(_.sort(md),g=0;g<_.length;g++)u=fd(_[g],u);return u})(r,e,s,t)),r.length>80*t){o=l=r[0],c=h=r[1];for(let f=t;f<i;f+=t)d=r[f],m=r[f+1],d<o&&(o=d),m<c&&(c=m),d>l&&(l=d),m>h&&(h=m);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return Cr(s,a,t,o,c,p,0),a};function vc(r,e,t,n,i){let s,a;if(i===(function(o,c,l,h){let d=0;for(let m=c,p=l-h;m<l;m+=h)d+=(o[p]-o[m])*(o[m+1]+o[p+1]),p=m;return d})(r,e,t,n)>0)for(s=e;s<t;s+=n)a=yc(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=yc(s,r[s],r[s+1],a);return a&&Js(a,a.next)&&(Lr(a),a=a.next),a}function mi(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!Js(n,n.next)&&st(n.prev,n,n.next)!==0)n=n.next;else{if(Lr(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Cr(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(h,d,m,p){let f=h;do f.z===0&&(f.z=Mo(f.x,f.y,d,m,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(y){let u,v,_,g,T,M,b,S,w=1;do{for(v=y,y=null,T=null,M=0;v;){for(M++,_=v,b=0,u=0;u<w&&(b++,_=_.nextZ,_);u++);for(S=w;b>0||S>0&&_;)b!==0&&(S===0||!_||v.z<=_.z)?(g=v,v=v.nextZ,b--):(g=_,_=_.nextZ,S--),T?T.nextZ=g:y=g,g.prevZ=T,T=g;v=_}T.nextZ=null,w*=2}while(M>1)})(f)})(r,n,i,s);let o,c,l=r;for(;r.prev!==r.next;)if(o=r.prev,c=r.next,s?ud(r,n,i,s):hd(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(c.i/t|0),Lr(r),r=c.next,l=c.next;else if((r=c)===l){a?a===1?Cr(r=dd(mi(r),e,t),e,t,n,i,s,2):a===2&&pd(r,e,t,n,i,s):Cr(mi(r),e,t,n,i,s,1);break}}function hd(r){let e=r.prev,t=r,n=r.next;if(st(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=i<s?i<a?i:a:s<a?s:a,d=o<c?o<l?o:l:c<l?c:l,m=i>s?i>a?i:a:s>a?s:a,p=o>c?o>l?o:l:c>l?c:l,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=m&&f.y>=d&&f.y<=p&&ki(i,o,s,c,a,l,f.x,f.y)&&st(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function ud(r,e,t,n){let i=r.prev,s=r,a=r.next;if(st(i,s,a)>=0)return!1;let o=i.x,c=s.x,l=a.x,h=i.y,d=s.y,m=a.y,p=o<c?o<l?o:l:c<l?c:l,f=h<d?h<m?h:m:d<m?d:m,y=o>c?o>l?o:l:c>l?c:l,u=h>d?h>m?h:m:d>m?d:m,v=Mo(p,f,e,t,n),_=Mo(y,u,e,t,n),g=r.prevZ,T=r.nextZ;for(;g&&g.z>=v&&T&&T.z<=_;){if(g.x>=p&&g.x<=y&&g.y>=f&&g.y<=u&&g!==i&&g!==a&&ki(o,h,c,d,l,m,g.x,g.y)&&st(g.prev,g,g.next)>=0||(g=g.prevZ,T.x>=p&&T.x<=y&&T.y>=f&&T.y<=u&&T!==i&&T!==a&&ki(o,h,c,d,l,m,T.x,T.y)&&st(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;g&&g.z>=v;){if(g.x>=p&&g.x<=y&&g.y>=f&&g.y<=u&&g!==i&&g!==a&&ki(o,h,c,d,l,m,g.x,g.y)&&st(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;T&&T.z<=_;){if(T.x>=p&&T.x<=y&&T.y>=f&&T.y<=u&&T!==i&&T!==a&&ki(o,h,c,d,l,m,T.x,T.y)&&st(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function dd(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!Js(i,s)&&kc(i,n,n.next,s)&&Pr(i,s)&&Pr(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Lr(n),Lr(n.next),n=r=s),n=n.next}while(n!==r);return mi(n)}function pd(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&yd(a,o)){let c=Wc(a,o);return a=mi(a,a.next),c=mi(c,c.next),Cr(a,e,t,n,i,s,0),void Cr(c,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function md(r,e){return r.x-e.x}function fd(r,e){let t=(function(i,s){let a,o=s,c=-1/0,l=i.x,h=i.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let u=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(u<=l&&u>c&&(c=u,a=o.x<o.next.x?o:o.next,u===l))return a}o=o.next}while(o!==s);if(!a)return null;let d=a,m=a.x,p=a.y,f,y=1/0;o=a;do l>=o.x&&o.x>=m&&l!==o.x&&ki(h<p?l:c,h,m,p,h<p?c:l,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(l-o.x),Pr(o,i)&&(f<y||f===y&&(o.x>a.x||o.x===a.x&&gd(a,o)))&&(a=o,y=f)),o=o.next;while(o!==d);return a})(r,e);if(!t)return e;let n=Wc(t,r);return mi(n,n.next),mi(t,t.next)}function gd(r,e){return st(r.prev,r,e.prev)<0&&st(e.next,r,r.next)<0}function Mo(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function vd(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function ki(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function yd(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&kc(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(Pr(r,e)&&Pr(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(st(r.prev,r,e.prev)||st(r,e.prev,e))||Js(r,e)&&st(r.prev,r,r.next)>0&&st(e.prev,e,e.next)>0)}function st(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Js(r,e){return r.x===e.x&&r.y===e.y}function kc(r,e,t,n){let i=fs(st(r,e,t)),s=fs(st(r,e,n)),a=fs(st(t,n,r)),o=fs(st(t,n,e));return i!==s&&a!==o||!(i!==0||!ms(r,t,e))||!(s!==0||!ms(r,n,e))||!(a!==0||!ms(t,r,n))||!(o!==0||!ms(t,e,n))}function ms(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function fs(r){return r>0?1:r<0?-1:0}function Pr(r,e){return st(r.prev,r,r.next)<0?st(r,e,r.next)>=0&&st(r,r.prev,e)>=0:st(r,e,r.prev)<0||st(r,r.next,e)<0}function Wc(r,e){let t=new bo(r.i,r.x,r.y),n=new bo(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function yc(r,e,t,n){let i=new bo(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Lr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function bo(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Fn=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];_c(e),xc(n,e);let a=e.length;t.forEach(_c);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,xc(n,t[c]);let o=cd(n,i);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function _c(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function xc(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var tr=class r extends et{constructor(e=new pi([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,c=e.length;o<c;o++)a(e[o]);function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,m=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,u=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:_d,g,T,M,b,S,w=!1;v&&(g=v.getSpacedPoints(h),w=!0,m=!1,T=v.computeFrenetFrames(h,!1),M=new A,b=new A,S=new A),m||(u=0,p=0,f=0,y=0);let L=o.extractPoints(l),I=L.shape,N=L.holes;if(!Fn.isClockWise(I)){I=I.reverse();for(let k=0,X=N.length;k<X;k++){let $=N[k];Fn.isClockWise($)&&(N[k]=$.reverse())}}let R=Fn.triangulateShape(I,N),O=I;for(let k=0,X=N.length;k<X;k++){let $=N[k];I=I.concat($)}function V(k,X,$){return X||console.error("THREE.ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(X,$)}let Y=I.length,ce=R.length;function z(k,X,$){let ne,ie,P,le=k.x-X.x,K=k.y-X.y,J=$.x-k.x,de=$.y-k.y,ve=le*le+K*K,_e=le*de-K*J;if(Math.abs(_e)>Number.EPSILON){let Me=Math.sqrt(ve),De=Math.sqrt(J*J+de*de),xe=X.x-K/Me,Ee=X.y+le/Me,Oe=(($.x-de/De-xe)*de-($.y+J/De-Ee)*J)/(le*de-K*J);ne=xe+le*Oe-k.x,ie=Ee+K*Oe-k.y;let Ke=ne*ne+ie*ie;if(Ke<=2)return new he(ne,ie);P=Math.sqrt(Ke/2)}else{let Me=!1;le>Number.EPSILON?J>Number.EPSILON&&(Me=!0):le<-Number.EPSILON?J<-Number.EPSILON&&(Me=!0):Math.sign(K)===Math.sign(de)&&(Me=!0),Me?(ne=-K,ie=le,P=Math.sqrt(ve)):(ne=le,ie=K,P=Math.sqrt(ve/2))}return new he(ne/P,ie/P)}let B=[];for(let k=0,X=O.length,$=X-1,ne=k+1;k<X;k++,$++,ne++)$===X&&($=0),ne===X&&(ne=0),B[k]=z(O[k],O[$],O[ne]);let j=[],G,Z=B.concat();for(let k=0,X=N.length;k<X;k++){let $=N[k];G=[];for(let ne=0,ie=$.length,P=ie-1,le=ne+1;ne<ie;ne++,P++,le++)P===ie&&(P=0),le===ie&&(le=0),G[ne]=z($[ne],$[P],$[le]);j.push(G),Z=Z.concat(G)}for(let k=0;k<u;k++){let X=k/u,$=p*Math.cos(X*Math.PI/2),ne=f*Math.sin(X*Math.PI/2)+y;for(let ie=0,P=O.length;ie<P;ie++){let le=V(O[ie],B[ie],ne);C(le.x,le.y,-$)}for(let ie=0,P=N.length;ie<P;ie++){let le=N[ie];G=j[ie];for(let K=0,J=le.length;K<J;K++){let de=V(le[K],G[K],ne);C(de.x,de.y,-$)}}}let pe=f+y;for(let k=0;k<Y;k++){let X=m?V(I[k],Z[k],pe):I[k];w?(b.copy(T.normals[0]).multiplyScalar(X.x),M.copy(T.binormals[0]).multiplyScalar(X.y),S.copy(g[0]).add(b).add(M),C(S.x,S.y,S.z)):C(X.x,X.y,0)}for(let k=1;k<=h;k++)for(let X=0;X<Y;X++){let $=m?V(I[X],Z[X],pe):I[X];w?(b.copy(T.normals[k]).multiplyScalar($.x),M.copy(T.binormals[k]).multiplyScalar($.y),S.copy(g[k]).add(b).add(M),C(S.x,S.y,S.z)):C($.x,$.y,d/h*k)}for(let k=u-1;k>=0;k--){let X=k/u,$=p*Math.cos(X*Math.PI/2),ne=f*Math.sin(X*Math.PI/2)+y;for(let ie=0,P=O.length;ie<P;ie++){let le=V(O[ie],B[ie],ne);C(le.x,le.y,d+$)}for(let ie=0,P=N.length;ie<P;ie++){let le=N[ie];G=j[ie];for(let K=0,J=le.length;K<J;K++){let de=V(le[K],G[K],ne);w?C(de.x,de.y+g[h-1].y,g[h-1].x+$):C(de.x,de.y,d+$)}}}function D(k,X){let $=k.length;for(;--$>=0;){let ne=$,ie=$-1;ie<0&&(ie=k.length-1);for(let P=0,le=h+2*u;P<le;P++){let K=Y*P,J=Y*(P+1);re(X+ne+K,X+ie+K,X+ie+J,X+ne+J)}}}function C(k,X,$){c.push(k),c.push(X),c.push($)}function q(k,X,$){F(k),F(X),F($);let ne=i.length/3,ie=_.generateTopUV(n,i,ne-3,ne-2,ne-1);te(ie[0]),te(ie[1]),te(ie[2])}function re(k,X,$,ne){F(k),F(X),F(ne),F(X),F($),F(ne);let ie=i.length/3,P=_.generateSideWallUV(n,i,ie-6,ie-3,ie-2,ie-1);te(P[0]),te(P[1]),te(P[3]),te(P[1]),te(P[2]),te(P[3])}function F(k){i.push(c[3*k+0]),i.push(c[3*k+1]),i.push(c[3*k+2])}function te(k){s.push(k.x),s.push(k.y)}(function(){let k=i.length/3;if(m){let X=0,$=Y*X;for(let ne=0;ne<ce;ne++){let ie=R[ne];q(ie[2]+$,ie[1]+$,ie[0]+$)}X=h+2*u,$=Y*X;for(let ne=0;ne<ce;ne++){let ie=R[ne];q(ie[0]+$,ie[1]+$,ie[2]+$)}}else{for(let X=0;X<ce;X++){let $=R[X];q($[2],$[1],$[0])}for(let X=0;X<ce;X++){let $=R[X];q($[0]+Y*h,$[1]+Y*h,$[2]+Y*h)}}n.addGroup(k,i.length/3-k,0)})(),(function(){let k=i.length/3,X=0;D(O,X),X+=O.length;for(let $=0,ne=N.length;$<ne;$++){let ie=N[$];D(ie,X),X+=ie.length}n.addGroup(k,i.length/3-k,1)})()}this.setAttribute("position",new Ce(i,3)),this.setAttribute("uv",new Ce(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Xs[i.type]().fromJSON(i)),new r(n,e.options)}},_d={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],c=e[3*n+1],l=e[3*i],h=e[3*i+1];return[new he(s,a),new he(o,c),new he(l,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*n],h=e[3*n+1],d=e[3*n+2],m=e[3*i],p=e[3*i+1],f=e[3*i+2],y=e[3*s],u=e[3*s+1],v=e[3*s+2];return Math.abs(o-h)<Math.abs(a-l)?[new he(a,1-c),new he(l,1-d),new he(m,1-f),new he(y,1-v)]:[new he(o,1-c),new he(h,1-d),new he(p,1-f),new he(u,1-v)]}},nr=class r extends di{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ir=class r extends di{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Dr=class r extends et{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],c=[],l=[],h=[],d=e,m=(t-e)/(i=Math.max(1,i)),p=new A,f=new he;for(let y=0;y<=i;y++){for(let u=0;u<=n;u++){let v=s+u/n*a;p.x=d*Math.cos(v),p.y=d*Math.sin(v),c.push(p.x,p.y,p.z),l.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}d+=m}for(let y=0;y<i;y++){let u=y*(n+1);for(let v=0;v<n;v++){let _=v+u,g=_,T=_+n+1,M=_+n+2,b=_+1;o.push(g,T,b),o.push(T,M,b)}}this.setIndex(o),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Eo=class r extends et{constructor(e=new pi([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let d=i.length/3,m=h.extractPoints(t),p=m.shape,f=m.holes;Fn.isClockWise(p)===!1&&(p=p.reverse());for(let u=0,v=f.length;u<v;u++){let _=f[u];Fn.isClockWise(_)===!0&&(f[u]=_.reverse())}let y=Fn.triangulateShape(p,f);for(let u=0,v=f.length;u<v;u++){let _=f[u];p=p.concat(_)}for(let u=0,v=p.length;u<v;u++){let _=p[u];i.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let u=0,v=y.length;u<v;u++){let _=y[u],g=_[0]+d,T=_[1]+d,M=_[2]+d;n.push(g,T,M),c+=3}}this.setIndex(n),this.setAttribute("position",new Ce(i,3)),this.setAttribute("normal",new Ce(s,3)),this.setAttribute("uv",new Ce(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},ft=class r extends et{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new A,m=new A,p=[],f=[],y=[],u=[];for(let v=0;v<=n;v++){let _=[],g=v/n,T=0;v===0&&a===0?T=.5/t:v===n&&c===Math.PI&&(T=-.5/t);for(let M=0;M<=t;M++){let b=M/t;d.x=-e*Math.cos(i+b*s)*Math.sin(a+g*o),d.y=e*Math.cos(a+g*o),d.z=e*Math.sin(i+b*s)*Math.sin(a+g*o),f.push(d.x,d.y,d.z),m.copy(d).normalize(),y.push(m.x,m.y,m.z),u.push(b+T,1-g),_.push(l++)}h.push(_)}for(let v=0;v<n;v++)for(let _=0;_<t;_++){let g=h[v][_+1],T=h[v][_],M=h[v+1][_],b=h[v+1][_+1];(v!==0||a>0)&&p.push(g,T,b),(v!==n-1||c<Math.PI)&&p.push(T,M,b)}this.setIndex(p),this.setAttribute("position",new Ce(f,3)),this.setAttribute("normal",new Ce(y,3)),this.setAttribute("uv",new Ce(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},So=class r extends di{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},dn=class r extends et{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],c=[],l=[],h=new A,d=new A,m=new A;for(let p=0;p<=n;p++)for(let f=0;f<=i;f++){let y=f/i*s,u=p/n*Math.PI*2;d.x=(e+t*Math.cos(u))*Math.cos(y),d.y=(e+t*Math.cos(u))*Math.sin(y),d.z=t*Math.sin(u),o.push(d.x,d.y,d.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),m.subVectors(d,h).normalize(),c.push(m.x,m.y,m.z),l.push(f/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=i;f++){let y=(i+1)*p+f-1,u=(i+1)*(p-1)+f-1,v=(i+1)*(p-1)+f,_=(i+1)*p+f;a.push(y,u,_),a.push(u,v,_)}this.setIndex(a),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},To=class r extends et{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],c=[],l=[],h=[],d=new A,m=new A,p=new A,f=new A,y=new A,u=new A,v=new A;for(let g=0;g<=n;++g){let T=g/n*s*Math.PI*2;_(T,s,a,e,p),_(T+.01,s,a,e,f),u.subVectors(f,p),v.addVectors(f,p),y.crossVectors(u,v),v.crossVectors(y,u),y.normalize(),v.normalize();for(let M=0;M<=i;++M){let b=M/i*Math.PI*2,S=-t*Math.cos(b),w=t*Math.sin(b);d.x=p.x+(S*v.x+w*y.x),d.y=p.y+(S*v.y+w*y.y),d.z=p.z+(S*v.z+w*y.z),c.push(d.x,d.y,d.z),m.subVectors(d,p).normalize(),l.push(m.x,m.y,m.z),h.push(g/n),h.push(M/i)}}for(let g=1;g<=n;g++)for(let T=1;T<=i;T++){let M=(i+1)*(g-1)+(T-1),b=(i+1)*g+(T-1),S=(i+1)*g+T,w=(i+1)*(g-1)+T;o.push(M,b,w),o.push(b,S,w)}function _(g,T,M,b,S){let w=Math.cos(g),L=Math.sin(g),I=M/T*g,N=Math.cos(I);S.x=b*(2+N)*.5*w,S.y=b*(2+N)*L*.5,S.z=b*Math.sin(I)*.5}this.setIndex(o),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},fi=class r extends et{constructor(e=new ks(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,c=new A,l=new he,h=new A,d=[],m=[],p=[],f=[];function y(u){h=e.getPointAt(u/t,h);let v=a.normals[u],_=a.binormals[u];for(let g=0;g<=i;g++){let T=g/i*Math.PI*2,M=Math.sin(T),b=-Math.cos(T);c.x=b*v.x+M*_.x,c.y=b*v.y+M*_.y,c.z=b*v.z+M*_.z,c.normalize(),m.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}(function(){for(let u=0;u<t;u++)y(u);y(s===!1?t:0),(function(){for(let u=0;u<=t;u++)for(let v=0;v<=i;v++)l.x=u/t,l.y=v/i,p.push(l.x,l.y)})(),(function(){for(let u=1;u<=t;u++)for(let v=1;v<=i;v++){let _=(i+1)*(u-1)+(v-1),g=(i+1)*u+(v-1),T=(i+1)*u+v,M=(i+1)*(u-1)+v;f.push(_,g,M),f.push(g,T,M)}})()})(),this.setIndex(f),this.setAttribute("position",new Ce(d,3)),this.setAttribute("normal",new Ce(m,3)),this.setAttribute("uv",new Ce(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Xs[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},wo=class extends et{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new A,s=new A;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let d=c[l],m=d.start;for(let p=m,f=m+d.count;p<f;p+=3)for(let y=0;y<3;y++){let u=o.getX(p+y),v=o.getX(p+(y+1)%3);i.fromBufferAttribute(a,u),s.fromBufferAttribute(a,v),Mc(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,d=3*o+(l+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,d),Mc(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ce(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Mc(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var Dp=Object.freeze({__proto__:null,BoxGeometry:be,CapsuleGeometry:_o,CircleGeometry:Xt,ConeGeometry:jt,CylinderGeometry:Ze,DodecahedronGeometry:er,EdgesGeometry:xo,ExtrudeGeometry:tr,IcosahedronGeometry:nr,LatheGeometry:ui,OctahedronGeometry:Ir,PlaneGeometry:un,PolyhedronGeometry:di,RingGeometry:Dr,ShapeGeometry:Eo,SphereGeometry:ft,TetrahedronGeometry:So,TorusGeometry:dn,TorusKnotGeometry:To,TubeGeometry:fi,WireframeGeometry:wo});var lt=class extends An{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pn=class extends lt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},js=class extends An{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Te(16777215),this.specular=new Te(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ys,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ue=class extends An{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ys,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function gs(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function xd(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var ir=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ro=class extends ir{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tl,endingEnd:Tl}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case wl:s=e,o=2*t-n;break;case Rl:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case wl:a=e,c=2*n-t;break;case Rl:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=.5*(n-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,p=this._weightNext,f=(n-t)/(i-t),y=f*f,u=y*f,v=-m*u+2*m*y-m*f,_=(1+m)*u+(-1.5-2*m)*y+(-.5+m)*f+1,g=(-1-p)*u+(1.5+p)*y+.5*f,T=p*u-p*y;for(let M=0;M!==o;++M)s[M]=v*a[h+M]+_*a[l+M]+g*a[c+M]+T*a[d+M];return s}},Ao=class extends ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),d=1-h;for(let m=0;m!==o;++m)s[m]=a[l+m]*d+a[c+m]*h;return s}},Co=class extends ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},tn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gs(t,this.TimeBufferType),this.values=gs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gs(e.times,Array),values:gs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ro(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ys:t=this.InterpolantFactoryMethodDiscrete;break;case _s:t=this.InterpolantFactoryMethodLinear;break;case fa:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ys;case this.InterpolantFactoryMethodLinear:return _s;case this.InterpolantFactoryMethodSmooth:return fa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&xd(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===fa,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(i)c=!0;else{let h=o*n,d=h-n,m=h+n;for(let p=0;p!==n;++p){let f=t[h+p];if(f!==t[d+p]||f!==t[m+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let m=0;m!==n;++m)t[d+m]=t[h+m]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};tn.prototype.TimeBufferType=Float32Array,tn.prototype.ValueBufferType=Float32Array,tn.prototype.DefaultInterpolation=_s;var ii=class extends tn{};ii.prototype.ValueTypeName="bool",ii.prototype.ValueBufferType=Array,ii.prototype.DefaultInterpolation=ys,ii.prototype.InterpolantFactoryMethodLinear=void 0,ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends tn{};Po.prototype.ValueTypeName="color";var Lo=class extends tn{};Lo.prototype.ValueTypeName="number";var Io=class extends ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)hn.slerpFlat(s,0,a,l-o,a,l,c);return s}},Er=class extends tn{InterpolantFactoryMethodLinear(e){return new Io(this.times,this.values,this.getValueSize(),e)}};Er.prototype.ValueTypeName="quaternion",Er.prototype.DefaultInterpolation=_s,Er.prototype.InterpolantFactoryMethodSmooth=void 0;var ri=class extends tn{};ri.prototype.ValueTypeName="string",ri.prototype.ValueBufferType=Array,ri.prototype.DefaultInterpolation=ys,ri.prototype.InterpolantFactoryMethodLinear=void 0,ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends tn{};Do.prototype.ValueTypeName="vector";var Uo=class{constructor(e,t,n){let i=this,s,a=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){c++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,c),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,c),o===c&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,m=l.length;d<m;d+=2){let p=l[d],f=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},Md=new Uo,No=class{constructor(e){this.manager=e!==void 0?e:Md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,s){n.load(e,i,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};No.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ur=class extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},qs=class extends Ur{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Va=new Ge,bc=new A,Ec=new A,Oo=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;bc.setFromMatrixPosition(e.matrixWorld),t.position.copy(bc),Ec.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ec),t.updateMatrixWorld(),Va.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Va),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Va)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Up=new Ge,Np=new A,Op=new A;var Bo=class extends Oo{constructor(){super(new Us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pn=class extends Ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new Bo}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Nr=class extends Ur{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Bp=new Ge,Hp=new Ge,Fp=new Ge;var zp=new A,Gp=new hn,Vp=new A,kp=new A;var Wp=new A,Xp=new hn,jp=new A,qp=new A;var Vo="\\[\\]\\.:\\/",bd=new RegExp("["+Vo+"]","g"),ka="[^"+Vo+"]",Ed="[^"+Vo.replace("\\.","")+"]",Sd=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",ka)+/(WCOD+)?/.source.replace("WCOD",Ed)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ka)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ka)+"$"),Td=["material","materials","bones","map"],rt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bd,"")}static parseTrackName(e){let t=Sd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Td.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=class{constructor(r,e,t){let n=t||rt.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray],rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yp=new Float32Array(1);var Zp=new he;var $p=new A,Kp=new A;var Jp=new A;var Qp=new A,em=new Ge,tm=new Ge;var nm=new A,im=new Te,rm=new Te;var sm=new A,am=new A,om=new A;var lm=new A,cm=new wr;var hm=new nn;var um=new A;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var kn={coral:{id:"coral",name:"\u{1F334} \u73CA\u745A\u6D77\u7063\u74B0\u9053",subtitle:"\u6D77\u5CB8 S \u5F4E \xB7 \u8DE8\u6D77\u7ACB\u4EA4\u6A4B \xB7 \u96D9\u91CD\u9AEE\u593E",laps:2,halfWidth:10,skyColor:6010352,fogColor:10147061,fogNear:110,fogFar:360,roadColor:3093819,shoulderColorA:14870768,shoulderColorB:14251782,groundColor:15127459,waterColor:813972,waypoints:[[0,0,0],[0,0,-76],[38,0,-134],[108,0,-142],[168,0,-104],[172,0,-48],[126,0,-28],[126,0,-4],[168,0,22],[196,3.6,72],[146,7.6,108],[78,7.6,72],[24,2.2,42],[-26,0,74],[22,0,126],[92,0,118],[126,0,166],[64,0,198],[-14,0,168],[-62,0,104],[-42,0,42]],boostPadsS:[.09,.36,.62,.87],itemRowsS:[.05,.24,.46,.66,.84],ramps:[{sStart:.41,sEnd:.44,launchVy:11}],shortcutSpecs:[{sStart:.06,sEnd:.167,side:1,width:5.4,boost:!0}]},volcano:{id:"volcano",name:"\u{1F30B} \u706B\u5C71\u9AEE\u593E\u5F4E",subtitle:"\u4E09\u9023\u9AEE\u593E\u5F4E \xB7 \u7194\u5CA9\u98DB\u8E8D \xB7 \u6377\u5F91\u5929\u6A4B",laps:2,halfWidth:9.2,skyColor:2298898,fogColor:4005400,fogNear:90,fogFar:320,roadColor:2500134,shoulderColorA:14251782,shoulderColorB:1841431,groundColor:2826526,waterColor:12730636,waypoints:[[0,0,0],[0,0,-72],[48,0,-128],[112,0,-132],[130,0,-96],[78,0,-68],[74,0,-40],[124,0,-24],[172,0,-6],[174,0,36],[124,0,50],[122,0,76],[168,0,102],[126,5.6,144],[68,1.4,164],[18,0,120],[-26,0,158],[-86,0,136],[-98,0,74],[-52,0,44],[-32,0,26]],boostPadsS:[.11,.44,.69,.9],itemRowsS:[.08,.27,.49,.7,.88],ramps:[{sStart:.56,sEnd:.6,launchVy:14.5}],shortcutSpecs:[{sStart:.307,sEnd:.5,side:1,width:5,boost:!0}]},sakura:{id:"sakura",name:"\u{1F338} \u6AFB\u82B1\u96D9\u9023\u9AEE\u593E",subtitle:"8\u5B57\u7ACB\u4EA4\u6A4B \xB7 \u56DB\u9023 S \u5F4E \xB7 \u96D9\u9023\u9AEE\u593E",laps:2,halfWidth:9.4,skyColor:9356796,fogColor:13624055,fogNear:105,fogFar:360,roadColor:3621201,shoulderColorA:16020150,shoulderColorB:16317180,groundColor:5078079,waterColor:1929125,waypoints:[[0,0,0],[0,0,-76],[52,0,-134],[124,0,-124],[118,0,-76],[74,0,-60],[82,0,-32],[142,0,-34],[204,0,-82],[246,0,-30],[214,3.5,28],[152,7.6,56],[88,7.2,34],[38,1.8,66],[82,0,114],[148,0,98],[182,0,146],[118,0,182],[54,0,144],[-6,0,168],[-68,0,126],[-76,0,58],[-36,0,26]],boostPadsS:[.08,.34,.59,.84],itemRowsS:[.06,.22,.43,.65,.85],ramps:[{sStart:.47,sEnd:.51,launchVy:13.5}],shortcutSpecs:[{sStart:.153,sEnd:.333,side:-1,width:5.2,boost:!0}]},neon:{id:"neon",name:"\u{1F303} \u9713\u8679\u90FD\u6703\u9AD8\u901F",subtitle:"\u9AD8\u67B6\u8FF4\u65CB \xB7 \u9023\u7E8C\u76F4\u89D2\u7529\u5C3E \xB7 \u96D9\u8DF3\u53F0",laps:2,halfWidth:9.4,skyColor:988970,fogColor:1973067,fogNear:90,fogFar:320,roadColor:1976635,shoulderColorA:2282478,shoulderColorB:15235577,groundColor:988970,waterColor:3223169,waypoints:[[0,0,0],[0,0,-94],[66,0,-138],[154,0,-138],[172,4.2,-78],[226,7.6,-36],[228,4,28],[172,0,52],[164,0,108],[216,0,128],[208,0,166],[168,0,186],[98,4.5,164],[42,0,144],[-14,0,158],[-68,0,118],[-38,0,66],[-64,0,26]],boostPadsS:[.07,.27,.49,.7,.9],itemRowsS:[.06,.21,.42,.63,.85],ramps:[{sStart:.28,sEnd:.32,launchVy:13.5},{sStart:.69,sEnd:.73,launchVy:13.5}],shortcutSpecs:[{sStart:.733,sEnd:.907,side:1,width:5.2,boost:!0}]},highway:{id:"highway",name:"\u{1F6E3}\uFE0F \u57CE\u93AE\u9AD8\u901F\u516C\u8DEF",subtitle:"\u8DD1\u8DD1\u7D93\u5178\u5FA9\u523B \xB7 \u9AD8\u4F4E\u8D77\u4F0F\u9AD8\u67B6 \xB7 \u96D9\u9023\u9AEE\u593E",laps:2,halfWidth:10.2,skyColor:4172277,fogColor:11459833,fogNear:120,fogFar:390,roadColor:3819353,shoulderColorA:16436245,shoulderColorB:1976635,groundColor:5677894,waterColor:1929400,waypoints:[[-80,0,120],[10,0,120],[82,0,120],[114,.8,102],[116,2.4,62],[136,3.8,44],[136,4.4,18],[116,4.6,2],[116,5,-68],[90,5.2,-96],[64,4,-68],[64,2.2,-34],[38,1.6,-10],[14,2.8,-34],[14,6.2,-108],[-8,7.8,-118],[-62,7.8,-118],[-82,8.6,-134],[-124,8.6,-134],[-132,7.2,-108],[-132,4.2,-56],[-170,2.2,-38],[-172,.8,4],[-132,0,22],[-132,0,96],[-112,0,120]],boostPadsS:[.05,.42,.56,.86],itemRowsS:[.04,.22,.44,.68,.88],ramps:[],shortcutSpecs:[]}};function ko(r){let e=kn[r]||kn.coral,t=e.waypoints.map(([M,b,S])=>new A(M,b,S)),n=new Wt(t,!0,"centripetal"),i=900,s=[],a=1/0,o=-1/0,c=1/0,l=-1/0;for(let M=0;M<i;M++){let b=M/i,S=n.getPointAt(b);S.y<0&&(S.y=0);let w=n.getTangentAt(b).normalize(),L=new A(-w.z,0,w.x).normalize();S.x<a&&(a=S.x),S.x>o&&(o=S.x),S.z<c&&(c=S.z),S.z>l&&(l=S.z),s.push({idx:M,s:b,point:S,tangent:w,normal:L,halfWidth:e.halfWidth,curvature:0})}for(let M=0;M<i;M++){let b=s[(M-4+i)%i],S=s[(M+4)%i],w=b.tangent.x*S.tangent.z-b.tangent.z*S.tangent.x,L=gt.clamp(b.tangent.dot(S.tangent),-1,1),I=Math.acos(L);s[M].curvature=(w>=0?1:-1)*I}let h=n.getLength(),d=e.boostPadsS.map(M=>{let b=Math.floor(M*i)%i,S=s[b];return{s:M,idx:b,pos:S.point.clone(),tangent:S.tangent.clone(),normal:S.normal.clone(),radius:4}}),m=[];e.itemRowsS&&e.itemRowsS.forEach(M=>{let b=Math.floor(M*i)%i,S=s[b];[-3.6,0,3.6].forEach((w,L)=>{let I=S.point.clone().addScaledVector(S.normal,w);I.y+=1.05,m.push({id:`ib_${b}_${L}`,s:M,pos:I,respawnTimer:0,active:!0})})});let p=22,f={minX:a-p,maxX:o+p,minZ:c-p,maxZ:l+p,spanX:o-a+p*2,spanZ:l-c+p*2};function y(M,b,S=-1){let w=0,L=1/0;if(S>=0&&S<i){for(let Y=-55;Y<=55;Y++){let ce=(S+Y+i)%i,z=s[ce].point,B=M-z.x,j=b-z.z,G=B*B+j*j;G<L&&(L=G,w=ce)}if(L>400){L=1/0;for(let Y=0;Y<i;Y++){let ce=s[Y].point,z=M-ce.x,B=b-ce.z,j=z*z+B*B;j<L&&(L=j,w=Y)}}}else for(let V=0;V<i;V++){let Y=s[V].point,ce=M-Y.x,z=b-Y.z,B=ce*ce+z*z;B<L&&(L=B,w=V)}let I=s[w],N=M-I.point.x,R=b-I.point.z,O=N*I.normal.x+R*I.normal.z;return{idx:w,s:I.s,point:I.point,tangent:I.tangent,normal:I.normal,lateral:O,distSq:L,halfWidth:I.halfWidth,height:I.point.y,curvature:I.curvature}}let u=(e.shortcutSpecs||[]).map(M=>{let b=Math.floor(M.sStart*i)%i,S=Math.floor(M.sEnd*i)%i,w=s[b],L=s[S],I=w.point.clone().addScaledVector(w.normal,M.side*(w.halfWidth-1.2)),N=L.point.clone().addScaledVector(L.normal,M.side*(L.halfWidth-1.2));return I.y+=.05,N.y+=.05,{start:I,end:N,width:M.width||4.8,boost:!!M.boost}});function v(M,b,S){let w=M.end.x-M.start.x,L=M.end.z-M.start.z,I=w*w+L*L;if(I<.01)return null;let N=Math.sqrt(I),R=w/N,O=L/N,V=-O,Y=R,ce=b-M.start.x,z=S-M.start.z,B=(ce*w+z*L)/I,j=ce*V+z*Y;return{sc:M,t:B,lateral:j,tx:R,tz:O,nx:V,nz:Y,len:N}}function _(M,b,S=-1){if(u.length===0)return null;if(S>=0&&S<u.length){let w=v(u[S],M,b);return w&&(w.idx=S),w}for(let w=0;w<u.length;w++){let L=v(u[w],M,b);if(L&&L.t>=-.02&&L.t<=1.02&&Math.abs(L.lateral)<=L.sc.width*.58)return L.idx=w,L}return null}function g(M,b){let S=_(M,b,-1);return S?S.sc:null}function T(M,b=4){let S=Math.floor(M/2),w=M%2,I=((-.012-S*.013)%1+1)%1,N=Math.floor(I*i)%i,R=s[N],O=(w===0?-2.4:2.4)*(b>4?.9:1),V=R.point.clone().addScaledVector(R.normal,O),Y=Math.atan2(R.tangent.x,R.tangent.z);return{pos:V,yaw:Y,idx:N,s:I}}return{cfg:e,curve:n,samples:s,sampleCount:i,totalLength:h,boostPads:d,itemBoxes:m,shortcuts:u,bounds:f,projectPoint:y,getShortcutInfo:_,isOnShortcut:g,getStartTransform:T}}var tt={baseMaxSpeed:31.5,accel:27,brakeDecel:38,drag:.985,steerRate:1.34,driftSteerRate:2.35,driftGripRate:2.65,driftCounterGripRate:1.75,normalGripRate:11.5,maxSlipRad:.78,miniTurboSpeedBonus:9,miniTurboDuration:1,nitroSpeedBonus:12.5,nitroDuration:2.4,teamNitroSpeedBonus:14.8,teamNitroDuration:3.2,boostPadSpeedBonus:11.5,boostPadDuration:1.15,gravity:32};function Wo(r){for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return r}function Xc(r,e,t){return r+Wo(e-r)*Math.min(1,Math.max(0,t))}function Or({id:r,name:e,kartId:t="formula",isPlayer:n=!1,isAI:i=!1,color:s=3718648,accentColor:a=16707722,startTransform:o,skill:c=1,mode:l="speed",team:h=null}){return{id:r,name:e,kartId:t,isPlayer:n,isAI:i,color:s,accentColor:a,skill:c,mode:l,team:h,pos:o.pos.clone(),vel:new A,yaw:o.yaw,moveYaw:o.yaw,vy:0,grounded:!0,speed:0,steerInput:0,smoothSteer:0,brakeHeld:!1,driftHeld:!1,isDrifting:!1,driftDir:0,driftCharge:0,driftTime:0,slipAngle:0,wheelSpin:0,wheelSteer:0,nitroGauge:0,nitroQueue:l==="speed"?["normal"]:[],nitroSlots:l==="speed"?1:0,itemSlots:[],miniTurboWindow:0,miniTurboTimer:0,nitroTimer:0,isTeamNitro:!1,boostPadTimer:0,shieldTimer:0,spinTimer:0,bubbleTimer:0,invulnTimer:0,trackIdx:o.idx,s:o.s,lastS:o.s,checkpointMask:0,lap:1,finished:!1,finishTimeMs:0,totalProgress:o.s,rank:1,onRampBoosted:!1,_activeShortcut:-1}}function Xo(r){return r.miniTurboWindow<=0?!1:(r.miniTurboWindow=0,r.miniTurboTimer=tt.miniTurboDuration,r.speed=Math.max(r.speed,tt.baseMaxSpeed*r.skill+tt.miniTurboSpeedBonus*.75),!0)}function sr(r,e="normal"){let t=e==="team";r.isTeamNitro=t,r.nitroTimer=t?tt.teamNitroDuration:tt.nitroDuration;let n=t?tt.teamNitroSpeedBonus:tt.nitroSpeedBonus;return r.speed=Math.max(r.speed,tt.baseMaxSpeed*r.skill+n*.7),!0}function jc(r,e){let t=e.projectPoint(r.pos.x,r.pos.z,r.trackIdx);r.pos.copy(t.point),r.pos.y+=.35,r.yaw=Math.atan2(t.tangent.x,t.tangent.z),r.moveYaw=r.yaw,r.vel.set(0,0,0),r.vy=0,r.grounded=!0,r.speed=12,r.isDrifting=!1,r.driftDir=0,r.driftCharge=0,r.driftTime=0,r.slipAngle=0,r._activeShortcut=-1,r.spinTimer=0,r.bubbleTimer=0,r.invulnTimer=1}function qc(r,e,t,n={}){let{autoMiniTurbo:i=!1,raceStarted:s=!1,totalLaps:a=2,elapsedMs:o=0,onEvent:c}=n;if(r.miniTurboWindow>0&&(r.miniTurboWindow=Math.max(0,r.miniTurboWindow-t)),r.miniTurboTimer>0&&(r.miniTurboTimer=Math.max(0,r.miniTurboTimer-t)),r.nitroTimer>0&&(r.nitroTimer=Math.max(0,r.nitroTimer-t),r.nitroTimer===0&&(r.isTeamNitro=!1)),r.boostPadTimer>0&&(r.boostPadTimer=Math.max(0,r.boostPadTimer-t)),r.shieldTimer>0&&(r.shieldTimer=Math.max(0,r.shieldTimer-t)),r.invulnTimer>0&&(r.invulnTimer=Math.max(0,r.invulnTimer-t)),!s){r.speed=0;return}let l=r.spinTimer>0,h=r.bubbleTimer>0;l&&(r.spinTimer=Math.max(0,r.spinTimer-t),r.slipAngle+=t*14,r.speed*=Math.pow(.2,t),r.isDrifting=!1),h&&(r.bubbleTimer=Math.max(0,r.bubbleTimer-t),r.speed*=Math.pow(.35,t),r.isDrifting=!1);let d=tt.baseMaxSpeed*(r.isAI?r.skill:1);if(r.nitroTimer>0?d+=r.isTeamNitro?tt.teamNitroSpeedBonus:tt.nitroSpeedBonus:r.boostPadTimer>0?d+=tt.boostPadSpeedBonus:r.miniTurboTimer>0&&(d+=tt.miniTurboSpeedBonus),r.isDrifting&&(d*=.94),h&&(d*=.45),!l&&!h)if(r.brakeHeld)r.speed=Math.max(-8,r.speed-tt.brakeDecel*t);else{let M=r.nitroTimer>0?tt.accel*1.45:tt.accel;r.speed<d?r.speed=Math.min(d,r.speed+M*t):r.speed=gt.lerp(r.speed,d,Math.min(1,t*3.2))}let m=gt.clamp(r.steerInput,-1,1),p=r.isAI?16:12;if(r.smoothSteer=gt.lerp(r.smoothSteer,m,Math.min(1,t*p)),r.wheelSteer=gt.lerp(r.wheelSteer,r.smoothSteer*.48,Math.min(1,t*14)),!l&&!h&&(r.driftHeld&&r.speed>13&&r.grounded?!r.isDrifting&&Math.abs(m)>.12&&(r.isDrifting=!0,r.driftDir=m>0?1:-1,r.driftCharge=0,r.driftTime=0,r.yaw-=r.driftDir*.11):r.isDrifting&&(r.driftCharge>=.22&&(r.miniTurboWindow=1.35,i||r.isAI?Xo(r)&&c&&c("miniTurbo",r):c&&c("miniTurboReady",r)),r.isDrifting=!1,r.driftDir=0,r.driftCharge=0,r.driftTime=0)),!l){let M=gt.clamp(.48+Math.abs(r.speed)/tt.baseMaxSpeed*.46,.48,.94);if(r.isDrifting){r.driftTime+=t;let b=r.smoothSteer*r.driftDir,S;b>=0?S=(.76+.54*b)*r.driftDir:S=(.3+.42*b)*r.driftDir,r.yaw-=S*tt.driftSteerRate*M*t;let w=b<-.15?tt.driftCounterGripRate:tt.driftGripRate;r.moveYaw=Xc(r.moveYaw,r.yaw,t*w);let L=Wo(r.yaw-r.moveYaw);Math.abs(L)>tt.maxSlipRad&&(r.moveYaw=r.yaw-Math.sign(L)*tt.maxSlipRad);let I=Wo(r.yaw-r.moveYaw);r.slipAngle=gt.lerp(r.slipAngle,I*.32-r.driftDir*.12,Math.min(1,t*11));let N=Math.min(.45,Math.abs(I)*.75),R=.68+Math.abs(m)*.25+N;if(r.driftCharge=Math.min(1,r.driftCharge+R*t),r.mode==="speed"){let O=(26+Math.abs(m)*12+N*26)*t;r.nitroQueue.length<2&&(r.nitroGauge+=O,r.nitroGauge>=100&&(r.nitroGauge-=100,r.nitroQueue.push("normal"),r.nitroSlots=r.nitroQueue.length,c&&c("nitroEarned",r))),r.team&&c&&c("teamDriftCharge",r,O*.72)}}else r.yaw-=r.smoothSteer*tt.steerRate*M*t,r.moveYaw=Xc(r.moveYaw,r.yaw,t*tt.normalGripRate),r.slipAngle=gt.lerp(r.slipAngle,0,Math.min(1,t*12))}let f=Math.sin(r.moveYaw)*r.speed,y=Math.cos(r.moveYaw)*r.speed;r.pos.x+=f*t,r.pos.z+=y*t,r.wheelSpin+=r.speed*t*1.4;let u=e.projectPoint(r.pos.x,r.pos.z,r.trackIdx);r.trackIdx=u.idx;let v=e.getShortcutInfo(r.pos.x,r.pos.z,r._activeShortcut);r._activeShortcut>=0?(!v||v.t<-.02||v.t>1.02)&&(r._activeShortcut=-1,v=null):v&&(r._activeShortcut=v.idx);let _=v?v.sc.start.y+(v.sc.end.y-v.sc.start.y)*gt.clamp(v.t,0,1):u.height;if(e.cfg.ramps&&e.cfg.ramps.length>0)for(let M of e.cfg.ramps)u.s>=M.sStart&&u.s<=M.sEnd&&r.grounded&&r.speed>20&&!r.onRampBoosted?(r.vy=M.launchVy,r.grounded=!1,r.onRampBoosted=!0,r.boostPadTimer=Math.max(r.boostPadTimer,.9),c&&c("rampJump",r)):(u.s<M.sStart||u.s>M.sEnd+.04)&&(r.onRampBoosted=!1);if(!r.grounded||r.pos.y>_+.05?(r.vy-=tt.gravity*t,r.pos.y+=r.vy*t,r.pos.y<=_&&(r.pos.y=_,r.vy=0,r.grounded=!0)):(r.pos.y=gt.lerp(r.pos.y,_,Math.min(1,t*18)),r.vy=0,r.grounded=!0),v){let M=v.sc.width*.5-.75;if(Math.abs(v.lateral)>M){let b=v.lateral>0?1:-1,S=Math.abs(v.lateral)-M;r.pos.x-=v.nx*b*S,r.pos.z-=v.nz*b*S,r.speed*=Math.pow(.75,t*4);let L=Math.atan2(v.tx,v.tz)-r.yaw;for(;L>Math.PI;)L-=Math.PI*2;for(;L<-Math.PI;)L+=Math.PI*2;r.yaw+=L*Math.min(1,t*3.5)}}else{let M=u.halfWidth-.95;if(Math.abs(u.lateral)>M){let b=u.lateral>0?1:-1,S=Math.abs(u.lateral)-M;r.pos.x-=u.normal.x*b*S,r.pos.z-=u.normal.z*b*S,r.speed*=Math.pow(.75,t*4);let L=Math.atan2(u.tangent.x,u.tangent.z)-r.yaw;for(;L>Math.PI;)L-=Math.PI*2;for(;L<-Math.PI;)L+=Math.PI*2;r.yaw+=L*Math.min(1,t*3.5)}}for(let M of e.boostPads){let b=r.pos.x-M.pos.x,S=r.pos.z-M.pos.z;b*b+S*S<M.radius*M.radius&&r.grounded&&r.boostPadTimer<.85&&(r.boostPadTimer=tt.boostPadDuration,r.speed=Math.max(r.speed,tt.baseMaxSpeed+tt.boostPadSpeedBonus*.8),r.mode==="speed"&&r.nitroSlots<2&&(r.nitroGauge=Math.min(100,r.nitroGauge+25)),c&&c("boostPad",r))}let g=r.lastS,T=u.s;T>=.2&&T<=.35&&(r.checkpointMask|=1),T>=.45&&T<=.6&&(r.checkpointMask|=2),T>=.7&&T<=.85&&(r.checkpointMask|=4),g>.85&&T<.15&&(r.checkpointMask&7)===7&&(r.checkpointMask=0,r.finished||(r.lap>=a?(r.finished=!0,r.finishTimeMs=o,r.lap=a,c&&c("finish",r)):(r.lap+=1,c&&c("lap",r)))),r.lastS=T,r.s=T,r.totalProgress=r.finished?a+10-r.finishTimeMs*1e-5:r.lap-1+T}function Yc(r){for(let n=0;n<r.length;n++)for(let i=n+1;i<r.length;i++){let s=r[n],a=r[i],o=a.pos.x-s.pos.x,c=a.pos.z-s.pos.z,l=o*o+c*c;if(l>1e-4&&l<4.2025&&Math.abs(s.pos.y-a.pos.y)<1.8){let h=Math.sqrt(l),d=(2.05-h)*.5,m=o/h,p=c/h;s.pos.x-=m*d,s.pos.z-=p*d,a.pos.x+=m*d,a.pos.z+=p*d}}}var jo={banana:{id:"banana",icon:"\u{1F34C}",name:"\u9999\u8549\u76AE"},missile:{id:"missile",icon:"\u{1F680}",name:"\u8FFD\u8E64\u98DB\u5F48"},bubble:{id:"bubble",icon:"\u{1FAE7}",name:"\u6C34\u6CE1"},shield:{id:"shield",icon:"\u{1F6E1}\uFE0F",name:"\u8B77\u76FE"},nitro:{id:"nitro",icon:"\u26A1",name:"\u6C2E\u6C23\u52A0\u901F"}},wd=["banana","shield","nitro","bubble"],Rd=["missile","nitro","bubble","shield","banana"];function Ad(r,e){let t=r<=Math.ceil(e/2)?wd:Rd;return t[Math.floor(Math.random()*t.length)]}function Zc(){return{hazards:[],projectiles:[],nextId:1}}function $c(r,e,t,n){for(let i of r.itemBoxes){if(!i.active){i.respawnTimer-=t,i.respawnTimer<=0&&(i.active=!0);continue}for(let s of e){if(s.mode!=="item"||s.finished)continue;let a=s.pos.x-i.pos.x,o=s.pos.z-i.pos.z,c=s.pos.y+.8-i.pos.y;if(a*a+o*o<4.2&&Math.abs(c)<2.4){if(i.active=!1,i.respawnTimer=4,s.itemSlots.length<2){let l=Ad(s.rank,e.length);s.itemSlots.push(l),n&&n("itemPickup",s,l)}break}}}}function Qs(r,e,t,n=0,i){if(e.mode!=="item"||e.itemSlots.length===0)return!1;let s=Math.min(n,e.itemSlots.length-1),a=e.itemSlots.splice(s,1)[0];if(!a)return!1;if(a==="nitro")return sr(e),i&&i("nitro",e),!0;if(a==="shield")return e.shieldTimer=4,i&&i("shield",e),!0;if(a==="banana"){let o=-Math.sin(e.yaw)*2.6,c=-Math.cos(e.yaw)*2.6;return r.hazards.push({id:r.nextId++,type:"banana",ownerId:e.id,pos:new A(e.pos.x+o,e.pos.y+.35,e.pos.z+c),ttl:22,graceTimer:.4}),i&&i("itemUse",e,a),!0}if(a==="missile"){let o=[...t].filter(d=>d.id!==e.id&&!d.finished&&!(d.team&&e.team&&d.team===e.team)),c=o.find(d=>d.rank===e.rank-1)||o[0]||null,l=Math.sin(e.yaw)*2.2,h=Math.cos(e.yaw)*2.2;return r.projectiles.push({id:r.nextId++,type:"missile",ownerId:e.id,targetId:c?c.id:null,pos:new A(e.pos.x+l,e.pos.y+.85,e.pos.z+h),yaw:e.yaw,speed:72,ttl:4.5}),i&&i("itemUse",e,a),!0}if(a==="bubble"){let c=[...t].filter(l=>l.id!==e.id&&!l.finished&&!(l.team&&e.team&&l.team===e.team)).sort((l,h)=>l.rank-h.rank)[0];return c&&(c.shieldTimer>0?(c.shieldTimer=0,i&&i("shieldBlock",c)):c.invulnTimer<=0&&(c.bubbleTimer=1.75,c.invulnTimer=1,i&&i("bubbleHit",c,e))),i&&i("itemUse",e,a),!0}return!1}function Kc(r,e,t,n){for(let i=r.hazards.length-1;i>=0;i--){let s=r.hazards[i];if(s.ttl-=t,s.graceTimer>0&&(s.graceTimer-=t),s.ttl<=0){r.hazards.splice(i,1);continue}let a=!1;for(let o of e){if(o.id===s.ownerId&&s.graceTimer>0||o.finished)continue;let c=o.pos.x-s.pos.x,l=o.pos.z-s.pos.z;if(c*c+l*l<2.6&&Math.abs(o.pos.y-s.pos.y)<1.8){o.shieldTimer>0?(o.shieldTimer=0,n&&n("shieldBlock",o)):o.invulnTimer<=0&&(o.spinTimer=1.15,o.invulnTimer=1.2,n&&n("hit",o)),r.hazards.splice(i,1),a=!0;break}}}for(let i=r.projectiles.length-1;i>=0;i--){let s=r.projectiles[i];if(s.ttl-=t,s.ttl<=0){r.projectiles.splice(i,1);continue}let a=e.find(o=>o.id===s.targetId&&!o.finished);if(a){let o=a.pos.x-s.pos.x,c=a.pos.z-s.pos.z,h=Math.atan2(o,c)-s.yaw;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;s.yaw+=gt.clamp(h,-4.5*t,4.5*t),s.pos.y=gt.lerp(s.pos.y,a.pos.y+.85,Math.min(1,t*8))}s.pos.x+=Math.sin(s.yaw)*s.speed*t,s.pos.z+=Math.cos(s.yaw)*s.speed*t;for(let o of e){if(o.id===s.ownerId||o.finished)continue;let c=o.pos.x-s.pos.x,l=o.pos.z-s.pos.z;if(c*c+l*l<3.4&&Math.abs(o.pos.y-s.pos.y)<2.2){o.shieldTimer>0?(o.shieldTimer=0,n&&n("shieldBlock",o)):o.invulnTimer<=0&&(o.spinTimer=1.3,o.invulnTimer=1.4,n&&n("hit",o)),r.projectiles.splice(i,1);break}}}}var yi=[{id:"ai_1",name:"\u9583\u96FB\u963F\u8C6A",kartId:"formula",color:16007006,accent:16707722,skill:.99,lane:-2.2},{id:"ai_2",name:"\u6F02\u79FB\u5C0F\u8FA3\u6912",kartId:"banana",color:16436245,accent:3718648,skill:.96,lane:2.2},{id:"ai_3",name:"\u706B\u5C71\u767C\u53D4",kartId:"buggy",color:16347926,accent:16638023,skill:.93,lane:-.8},{id:"ai_4",name:"\u6D77\u7063\u54AA\u54AA",kartId:"bathtub",color:16317180,accent:3718648,skill:.9,lane:1.5},{id:"ai_5",name:"\u6975\u901F\u963F\u54F2",kartId:"formula",color:6514417,accent:16498468,skill:1.01,lane:.5},{id:"ai_6",name:"\u73CA\u745A\u5C0F\u6A58",kartId:"buggy",color:1357990,accent:16638023,skill:.94,lane:-1.6},{id:"ai_7",name:"\u9713\u8679\u51F1\u8482",kartId:"banana",color:15485081,accent:6809849,skill:.97,lane:1.8},{id:"ai_8",name:"\u6D6A\u82B1\u963F\u5B8F",kartId:"bathtub",color:440020,accent:16707722,skill:.91,lane:-.3},{id:"ai_9",name:"\u6AFB\u82B1\u5C0F\u96E8",kartId:"formula",color:11032055,accent:16639626,skill:.95,lane:1}];function Jc(r,e,t,n,i,s){if(!r.isAI||r.finished)return;let a=Math.round(14+r.speed*.22),o=(r.trackIdx+a)%e.sampleCount,c=e.samples[o],l=r._laneOffset||0,h=c.point.clone().addScaledVector(c.normal,l);if(t&&t.hazards.length>0)for(let _ of t.hazards){let g=_.pos.x-r.pos.x,T=_.pos.z-r.pos.z;if(g*g+T*T<64){let b=Math.cos(r.yaw),S=-Math.sin(r.yaw),w=g*b+T*S;h.addScaledVector(c.normal,w>0?-3:3);break}}let d=h.x-r.pos.x,m=h.z-r.pos.z,f=Math.atan2(d,m)-r.yaw;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;let y=gt.clamp(-f*2.2,-1,1);r.steerInput=y;let u=(r.trackIdx+10)%e.sampleCount,v=Math.abs(e.samples[u].curvature);if(r.driftHeld=v>.14&&Math.abs(y)>.35&&r.speed>24,r.brakeHeld=!1,r.mode==="speed"&&r.nitroSlots>0&&r.nitroTimer<=0&&v<.08){let _=r.nitroQueue&&r.nitroQueue.length>0?r.nitroQueue.shift():"normal";r.nitroSlots=r.nitroQueue?r.nitroQueue.length:Math.max(0,r.nitroSlots-1),sr(r,_),s&&s("nitro",r)}r.mode==="item"&&r.itemSlots.length>0&&(r._aiItemCooldown=(r._aiItemCooldown||0)-i,r._aiItemCooldown<=0&&(r._aiItemCooldown=1.2+Math.random()*1.8,Qs(t,r,n,0,s)))}var Qc=[{id:"formula",name:"\u70C8\u7130 F1 \u5EE0\u8ECA",icon:"\u{1F3CE}\uFE0F",tag:"\u78B3\u7E96\u5C3E\u7FFC \xB7 \u6975\u81F4\u6D41\u7DDA",price:0,color:14427686,accent:1976635},{id:"buggy",name:"\u6C99\u7058\u8D8A\u91CE\u5409\u666E",icon:"\u{1F699}",tag:"\u9632\u6EFE\u7C60 \xB7 \u8D8A\u91CE\u5927\u80CE",price:1500,color:14251782,accent:3359061},{id:"banana",name:"\u9EC3\u91D1\u9999\u8549\u8D85\u8DD1",icon:"\u{1F34C}",tag:"\u9AD8\u5149\u70E4\u6F06 \xB7 \u60E1\u641E\u92FC\u7BA1\u5E95\u76E4",price:3500,color:16436245,accent:7421714},{id:"bathtub",name:"\u7687\u5BB6\u6309\u6469\u6D74\u7F38\u8ECA",icon:"\u{1F6C1}",tag:"\u9676\u74F7\u91C9\u9762 \xB7 \u9285\u88FD\u84EE\u84EC\u982D",price:6800,color:16317180,accent:3718648}];function Ut(r){return Qc.find(e=>e.id===r)||Qc[0]}var Wn=new lt({color:6583435,metalness:.82,roughness:.26}),qo=new lt({color:1976635,metalness:.72,roughness:.35}),Br=new lt({color:15857145,metalness:.96,roughness:.1}),Dt=new lt({color:1579035,metalness:.35,roughness:.42}),Cd=new lt({color:1120295,metalness:.06,roughness:.88}),eh=new lt({color:2042167,metalness:.05,roughness:.82}),Pd=new lt({color:14870768,metalness:.9,roughness:.18}),Ld=new Pn({color:593174,metalness:.25,roughness:.06,clearcoat:1}),ea=new lt({color:988970,roughness:.78,metalness:.1}),Id=new lt({color:16317180,roughness:.55}),th=new Ye({color:16707722}),Dd=new Ye({color:15680580}),Ud=new Ye({color:198418});function nh(r,e,t,n=!1,i=1){let s=new nt,a=new nt;s.add(a);let o=r*.58,c=e*.5,l=[new he(o*.92,-c*.88),new he(r*.86,-c),new he(r,-c*.72),new he(r,c*.72),new he(r*.86,c),new he(o*.92,c*.88)],h=new ui(l,28);h.rotateZ(Math.PI/2);let d=new ae(h,Cd);a.add(d);let m=new dn(r*.76,r*.03,8,28);m.rotateY(Math.PI/2);let p=new ae(m,eh);if(p.position.x=i*(c*.86),a.add(p),n){let I=new be(e*.74,.055,.11);for(let N=0;N<12;N++){let R=N/12*Math.PI*2,O=new ae(I,eh);O.position.set(0,Math.cos(R)*(r+.015),Math.sin(R)*(r+.015)),O.rotation.x=R,a.add(O)}}let f=new Ze(o,o*.95,e*.74,22,1,!0);f.rotateZ(Math.PI/2),a.add(new ae(f,qo));let y=new dn(o,.032,10,24);y.rotateY(Math.PI/2);let u=new ae(y,Br);u.position.x=i*(c*.72),a.add(u);let v=i*(c*.56),_=new be(.038,o*1.72,.065);for(let I=0;I<5;I++){let N=new ae(_,Pd);N.position.x=v,N.rotation.x=I*Math.PI/5,a.add(N)}let g=new Ze(o*.28,o*.32,.06,14);g.rotateZ(Math.PI/2);let T=new ae(g,Br);T.position.x=i*(c*.62),a.add(T);let M=-i*(c*.36),b=new Ze(o*.72,o*.72,.025,18);b.rotateZ(Math.PI/2);let S=new ae(b,Wn);S.position.x=M,a.add(S);let w=new lt({color:t,metalness:.45,roughness:.32}),L=new ae(new be(.08,o*.44,o*.34),w);return L.position.set(M,o*.28,-o*.28),s.add(L),{pivot:s,tire:a}}function Nd(){let r=new nt,e=new ae(new be(.56,.09,.48),ea);e.position.set(0,.05,.02),r.add(e);let t=new ae(new be(.52,.54,.1),ea);t.position.set(0,.3,-.22),t.rotation.x=-.2,r.add(t);let n=new ae(new be(.3,.18,.09),ea);return n.position.set(0,.62,-.28),n.rotation.x=-.12,r.add(n),[-.26,.26].forEach(i=>{let s=new ae(new be(.08,.32,.36),ea);s.position.set(i,.19,-.02),r.add(s)}),r}function ta(r){let e=new nt,t=new lt({color:r,roughness:.52}),n=new Pn({color:r,metalness:.28,roughness:.14,clearcoat:1,clearcoatRoughness:.06}),i=Nd();i.position.set(0,-.04,-.02),e.add(i);let s=new ae(new Ze(.21,.24,.42,14),t);s.position.set(0,.24,0),s.rotation.x=.08,e.add(s),[-.23,.23].forEach((l,h)=>{let d=new ae(new ft(.095,10,10),t);d.position.set(l,.39,.02),e.add(d);let m=new ae(new Ze(.055,.048,.36,10),t);m.position.set(l*.85,.36,.2),m.rotation.x=Math.PI*.44,m.rotation.z=h===0?-.18:.18,e.add(m);let p=new ae(new ft(.062,10,10),Id);p.position.set(l*.68,.34,.37),e.add(p)});let a=new ae(new ft(.32,22,18),n);a.position.set(0,.66,.01),a.scale.set(.96,1.02,1.05),e.add(a);let o=new ae(new be(.28,.05,.14),Dt);o.position.set(0,.78,-.28),o.rotation.x=.25,e.add(o);let c=new ae(new ft(.335,18,12,-Math.PI*.34,Math.PI*.68,Math.PI*.3,Math.PI*.28),Ld);return c.position.set(0,.66,.02),c.rotation.y=Math.PI*.5,e.add(c),e}function na(r=.82,e=.34){let t=new nt,n=new ae(new Ze(.032,.038,.44,10),Wn);n.position.set(0,r-.16,e+.14),n.rotation.x=-.62,t.add(n);let i=new ae(new dn(.16,.028,10,20),Dt);i.position.set(0,r,e),i.rotation.x=-.45,t.add(i);let s=new ae(new Ze(.055,.055,.04,12),qo);return s.position.set(0,r,e),s.rotation.x=Math.PI/2-.45,t.add(s),t}function Od(r,e,t=!1){let n=new ae(new be(.96,.09,2.04),Dt);n.position.y=.24,r.add(n);let i=new Ze(.042,.042,1.68,10);i.rotateX(Math.PI/2),[-.54,.54].forEach(f=>{let y=new ae(i,Wn);y.position.set(f,.28,0),r.add(y)});let s=new Ze(.028,.028,.62,8);s.rotateZ(Math.PI/2),[-1,1].forEach(f=>{[.82,-.82].forEach(y=>{let u=new ae(s,qo);u.position.set(f*.54,.34,y),r.add(u);let v=new ae(s,Wn);v.position.set(f*.54,.26,y),r.add(v)})});let a=new Ze(.068,.078,.58,14);a.rotateX(Math.PI/2);let o=new Xt(.052,12);o.rotateY(Math.PI),[-.3,.3].forEach(f=>{let y=new ae(a,Br);y.position.set(f,.4,-1.24),r.add(y);let u=new ae(o,Ud);u.position.set(f,.4,-1.535),r.add(u)});let c=t?.41:.34,l=t?.45:.37,h=t?.34:.28,d=t?.4:.34,m=[[-.86,c,.82,!0,c,h,-1],[.86,c,.82,!0,c,h,1],[-.9,l,-.82,!1,l,d,-1],[.9,l,-.82,!1,l,d,1]],p=[];return m.forEach(([f,y,u,v,_,g,T])=>{let{pivot:M,tire:b}=nh(_,g,e,t,T);M.position.set(f,y,u),r.add(M),p.push({pivot:M,wMesh:b,isFront:v})}),p}function Hr(r,e=3718648){let t=Ut(r),n=new nt,i=new ae(new Xt(1.48,24),new Ye({color:0,transparent:!0,opacity:.34,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.y=.04,n.add(i);let s=new nt;n.add(s);let a=t.id==="buggy",o=Od(s,t.id==="formula"?15680580:t.color,a),c=new Pn({color:t.id==="formula"&&e!==3718648?e:t.color,metalness:t.id==="formula"?.42:.16,roughness:.18,clearcoat:1,clearcoatRoughness:.06});if(t.id==="formula"){let y=new pi;y.moveTo(-1.18,.28),y.lineTo(.85,.28),y.quadraticCurveTo(1.52,.3,1.72,.36),y.lineTo(1.66,.46),y.quadraticCurveTo(1.05,.58,.52,.62),y.lineTo(.15,.56),y.lineTo(-.35,.56),y.lineTo(-.55,.88),y.quadraticCurveTo(-.88,.86,-1.16,.56),y.closePath();let u=new tr(y,{depth:.68,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:3});u.center(),u.rotateY(-Math.PI/2);let v=new ae(u,c);v.position.set(0,.54,.14),s.add(v),[-.5,.5].forEach((w,L)=>{let I=new ae(new be(.28,.28,1.05),c);I.position.set(w,.44,-.08),s.add(I);let N=new ae(new be(.24,.22,.06),Dt);N.position.set(w,.44,.46),s.add(N);let R=new ae(new be(.025,.08,.92),Br);R.position.set(w+(L===0?-.145:.145),.46,-.08),s.add(R)});let _=new ae(new be(1.76,.055,.34),Dt);_.position.set(0,.24,1.62),s.add(_);let g=new ae(new be(1.72,.04,.14),c);g.position.set(0,.29,1.52),g.rotation.x=.25,s.add(g),[-.88,.88].forEach(w=>{let L=new ae(new be(.045,.18,.38),Dt);L.position.set(w,.3,1.6),s.add(L)}),[-.24,.24].forEach(w=>{let L=new ae(new be(.06,.44,.24),Dt);L.position.set(w,.84,-1.06),s.add(L)});let T=new ae(new be(1.68,.065,.36),Dt);T.position.set(0,1.06,-1.08),s.add(T);let M=new ae(new be(1.68,.05,.18),c);M.position.set(0,1.13,-1.18),M.rotation.x=.35,s.add(M),[-.84,.84].forEach(w=>{let L=new ae(new be(.05,.28,.44),Dt);L.position.set(w,1.04,-1.1),s.add(L)});let b=new ae(new be(.14,.08,.04),Dd);b.position.set(0,.44,-1.18),s.add(b),s.add(na(.76,.38));let S=ta(t.color);S.position.set(0,.46,-.14),s.add(S)}else if(t.id==="buggy"){let y=new pi;y.moveTo(-1.05,.3),y.lineTo(1.12,.3),y.lineTo(1.18,.56),y.lineTo(.45,.72),y.lineTo(.12,.58),y.lineTo(-.48,.58),y.lineTo(-.72,.8),y.lineTo(-1.08,.74),y.closePath();let u=new tr(y,{depth:1.02,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2});u.center(),u.rotateY(-Math.PI/2);let v=new ae(u,c);v.position.set(0,.56,.04),s.add(v);let _=new ae(new be(.76,.22,.06),Dt);_.position.set(0,.54,1.24),s.add(_),[-.32,.32].forEach(w=>{let L=new ae(new Ze(.11,.11,.07,14),Br);L.rotation.x=Math.PI/2,L.position.set(w,.56,1.23),s.add(L);let I=new ae(new Xt(.085,14),th);I.position.set(w,.56,1.27),s.add(I)});let g=new ae(new fi(new Wt([new A(-.56,.36,1.26),new A(-.44,.64,1.36),new A(.44,.64,1.36),new A(.56,.36,1.26)]),18,.042,10,!1),Wn);s.add(g),[-.48,.48].forEach(w=>{let L=new Wt([new A(w,.66,.48),new A(w*.94,1.48,.14),new A(w*.94,1.5,-.34),new A(w,.72,-.96)]);s.add(new ae(new fi(L,22,.042,10,!1),Wn))});let T=new ae(new Ze(.042,.042,.92,10),Wn);T.rotation.z=Math.PI/2,T.position.set(0,1.49,.04),s.add(T),[-.28,0,.28].forEach(w=>{let L=new ae(new Ze(.1,.1,.13,14),Dt);L.rotation.x=Math.PI/2,L.position.set(w,1.59,.06),s.add(L);let I=new ae(new Xt(.085,14),th);I.position.set(w,1.59,.13),s.add(I)});let M=new ae(new be(.14,.14,.26),Wn);M.position.set(0,.74,-1.06),s.add(M);let b=nh(.34,.22,t.accent,!0,1);b.pivot.rotation.y=Math.PI/2,b.pivot.rotation.x=.18,b.pivot.position.set(0,.86,-1.24),s.add(b.pivot),s.add(na(.84,.36));let S=ta(15357964);S.position.set(0,.56,-.1),s.add(S)}else if(t.id==="banana"){let y=(N,R,O,V,Y=1.18,ce=.84)=>{let z=N.computeFrenetFrames(R,!1),B=[],j=[],G=[],Z=new A,pe=new A,D=new A,C=new A;for(let ne=0;ne<=R;ne++){let ie=ne/R;N.getPointAt(ie,Z),pe.copy(z.normals[ne]),D.copy(z.binormals[ne]);let P=Math.max(.001,V(ie));for(let le=0;le<=O;le++){let K=le/O*Math.PI*2,J=Math.cos(K),de=Math.sin(K);C.copy(Z).addScaledVector(pe,J*P*ce).addScaledVector(D,de*P*Y),B.push(C.x,C.y,C.z),j.push(le/O,ie)}}let q=O+1;for(let ne=0;ne<R;ne++)for(let ie=0;ie<O;ie++){let P=ne*q+ie,le=(ne+1)*q+ie,K=(ne+1)*q+(ie+1),J=ne*q+(ie+1);G.push(P,le,J,le,K,J)}let re=B.length/3,F=N.getPointAt(0);B.push(F.x,F.y,F.z),j.push(.5,0);for(let ne=0;ne<O;ne++)G.push(re,ne+1,ne);let te=B.length/3,k=N.getPointAt(1);B.push(k.x,k.y,k.z),j.push(.5,1);let X=R*q;for(let ne=0;ne<O;ne++)G.push(te,X+ne,X+ne+1);let $=new et;return $.setAttribute("position",new Ce(B,3)),$.setAttribute("uv",new Ce(j,2)),$.setIndex(G),$.computeVertexNormals(),$},u=new ae(new be(.84,.24,1.18),Dt);u.position.set(0,.42,-.02),s.add(u);let v=new Wt([new A(0,.42,.42),new A(0,.46,.96),new A(0,.56,1.38),new A(0,.68,1.62)]),_=y(v,22,20,N=>.38*(1-.84*Math.pow(N,1.4)));s.add(new ae(_,c));let g=new Wt([new A(0,.44,-.46),new A(0,.56,-.92),new A(0,.78,-1.26),new A(0,1.04,-1.44)]),T=y(g,22,20,N=>.36*(1-.72*Math.pow(N,1.35)));s.add(new ae(T,c)),[-.46,.46].forEach((N,R)=>{let O=new ae(new be(.14,.2,1.22),c);O.position.set(N,.42,-.02),O.rotation.z=R===0?.22:-.22,s.add(O)});let M=new lt({color:4528643,roughness:.68}),b=new ae(new ft(.085,14,12),M);b.scale.set(1,.9,1.5),b.position.set(0,.69,1.63),b.rotation.x=-.35,s.add(b);let S=new Wt([new A(0,1.02,-1.43),new A(0,1.18,-1.52),new A(0,1.3,-1.56)]),w=y(S,10,12,N=>.11*(1-.35*N),1,1);s.add(new ae(w,M)),[-.44,.44].forEach(N=>{let R=new ae(new be(.055,.68,.14),Dt);R.position.set(N,.82,-1.08),s.add(R)});let L=new ae(new be(1.54,.075,.32),Dt);L.position.set(0,1.16,-1.1),s.add(L),s.add(na(.8,.36));let I=ta(16436245);I.position.set(0,.48,-.08),s.add(I)}else{let y=new Pn({color:16777215,roughness:.07,metalness:.04,clearcoat:1,clearcoatRoughness:.04}),u=new lt({color:16498468,metalness:.92,roughness:.16}),v=new Pn({color:3718648,roughness:.1,clearcoat:1,transparent:!0,opacity:.72}),_=new Pn({color:15792639,roughness:.18,clearcoat:.85,transparent:!0,opacity:.94}),g=[new he(0,.32),new he(.5,.33),new he(.6,.56),new he(.66,.88),new he(.73,.94),new he(.7,.98),new he(.6,.95),new he(.56,.86),new he(.47,.48),new he(0,.46)],T=new ui(g,32),M=new ae(T,y);M.scale.set(1,1,1.48),M.position.set(0,0,.02),s.add(M);let b=new dn(.64,.024,10,32);b.rotateX(Math.PI/2);let S=new ae(b,u);S.scale.set(1,1.48,1),S.position.set(0,.74,.02),s.add(S);let w=new Xt(.54,28);w.rotateX(-Math.PI/2);let L=new ae(w,v);L.scale.set(1,1,1.44),L.position.set(0,.78,.02),s.add(L);let I=new ft(.13,12,10);[[-.24,.84,.48,1.1],[.26,.85,.42,.95],[0,.86,.56,1.2],[-.28,.84,-.36,1],[.28,.85,-.34,.9],[-.14,.88,.34,.75],[.16,.87,-.44,.8]].forEach(([G,Z,pe,D])=>{let C=new ae(I,_);C.position.set(G,Z,pe),C.scale.setScalar(D),s.add(C)});let N=new Wt([new A(0,.95,.96),new A(0,1.34,.96),new A(0,1.42,.76),new A(0,1.3,.66)]);s.add(new ae(new fi(N,18,.036,10,!1),u));let R=new ae(new jt(.13,.16,16),u);R.rotation.x=-Math.PI*.25,R.position.set(0,1.25,.63),s.add(R);let O=new lt({color:16436245,roughness:.35}),V=new lt({color:16347926,roughness:.4}),Y=new nt,ce=new ae(new ft(.095,12,10),O);ce.scale.set(.95,.82,1.2),Y.add(ce);let z=new ae(new ft(.068,12,10),O);z.position.set(0,.095,.05),Y.add(z);let B=new ae(new jt(.03,.06,8),V);B.rotation.x=Math.PI/2,B.position.set(0,.09,.12),Y.add(B),Y.position.set(.38,1.03,.72),Y.rotation.y=-.35,s.add(Y),s.add(na(.86,.34));let j=ta(3718648);j.position.set(0,.54,-.1),s.add(j)}let l=new jt(.18,.92,12);l.rotateX(-Math.PI/2);let h=new Ye({color:3718648}),d=new ae(l,h);d.position.set(-.3,.4,-1.96),d.visible=!1,s.add(d);let m=new ae(l,h);m.position.set(.3,.4,-1.96),m.visible=!1,s.add(m);let p=new ae(new ft(1.78,18,14),new Ye({color:2282478,transparent:!0,opacity:.32,wireframe:!0}));p.position.y=.88,p.visible=!1,n.add(p);let f=new ae(new ft(1.88,18,14),new Ye({color:6333946,transparent:!0,opacity:.45}));return f.position.y=1,f.visible=!1,n.add(f),{root:n,bodyGroup:s,wheels:o,flameL:d,flameR:m,flameMat:h,shieldMesh:p,bubbleMesh:f}}var ia=class{constructor(e){this.canvas=e;let t=navigator.maxTouchPoints>0||window.innerWidth<=960;this.renderer=new Vn({canvas:e,antialias:!0,powerPreference:t?"default":"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t?1.5:2)),this.renderer.outputColorSpace=Je,this.scene=new hi,this.camera=new _t(62,16/9,.5,820),this.worldGroup=new nt,this.scene.add(this.worldGroup),this.kartMeshes=new Map,this.itemBoxMeshes=[],this.hazardMeshes=new Map,this.projectileMeshes=new Map,this.sparkPool=[],this.skidPool=[],this.skidCursor=0,this.camPos=new A(0,6,12),this.camLook=new A(0,1,0),this.currentFov=62,this._setupLights(),this._initSparkPool(),this._initSkidPool(),this.resize()}_setupLights(){this.hemiLight=new qs(16777215,3359061,1.25),this.scene.add(this.hemiLight),this.dirLight=new pn(16776171,1.45),this.dirLight.position.set(60,110,45),this.scene.add(this.dirLight),this.rimLight=new pn(9684477,.55),this.rimLight.position.set(-50,40,-60),this.scene.add(this.rimLight)}_initSparkPool(){let e=new ft(.16,6,6);for(let t=0;t<40;t++){let n=new Ye({color:16498468,transparent:!0,opacity:.9}),i=new ae(e,n);i.visible=!1,this.scene.add(i),this.sparkPool.push({mesh:i,life:0,vx:0,vy:0,vz:0})}}_initSkidPool(){let e=new un(.28,1.15);e.rotateX(-Math.PI/2);let t=new Ye({color:593174,transparent:!0,opacity:.48,depthWrite:!1});for(let n=0;n<180;n++){let i=new ae(e,t);i.visible=!1,this.scene.add(i),this.skidPool.push({mesh:i,life:0})}}spawnSkidPair(e){let t=e.yaw+(e.slipAngle||0),n=Math.sin(t),i=Math.cos(t),s=Math.cos(t),a=-Math.sin(t),o=e.moveYaw!==void 0?e.moveYaw:e.yaw;for(let c of[-.72,.72]){let l=this.skidPool[this.skidCursor];this.skidCursor=(this.skidCursor+1)%this.skidPool.length,l.mesh.position.set(e.pos.x-n*.95+s*c,e.pos.y+.045,e.pos.z-i*.95+a*c),l.mesh.rotation.y=o,l.mesh.visible=!0,l.life=2.6}}spawnSpark(e,t){for(let n of this.sparkPool)if(n.life<=0){n.life=.28,n.mesh.position.copy(e),n.mesh.material.color.setHex(t),n.mesh.visible=!0,n.vx=(Math.random()-.5)*6,n.vy=2+Math.random()*4,n.vz=(Math.random()-.5)*6;break}}resize(){let e=this.canvas.clientWidth||window.innerWidth||800,t=this.canvas.clientHeight||window.innerHeight||450;this.renderer.setSize(e,t,!1),this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix()}clearWorld(){for(;this.worldGroup.children.length>0;){let e=this.worldGroup.children[0];this.worldGroup.remove(e)}this.kartMeshes.clear(),this.itemBoxMeshes=[],this.hazardMeshes.forEach(e=>this.scene.remove(e)),this.hazardMeshes.clear(),this.projectileMeshes.forEach(e=>this.scene.remove(e)),this.projectileMeshes.clear()}buildTrackScene(e,t){this.clearWorld();let n=e.cfg;this.scene.background=new Te(n.skyColor),this.scene.fog=new Bs(n.fogColor,n.fogNear,n.fogFar+80);let i=(e.bounds.minX+e.bounds.maxX)*.5,s=(e.bounds.minZ+e.bounds.maxZ)*.5,a=Math.max(220,Math.max(e.bounds.spanX,e.bounds.spanZ)*.65),{seaTex:o,groundTex:c}=this._createEnvTextures(n),l=new un(1100,1100),h=new Ye({map:o,color:16777215}),d=new ae(l,h);d.rotation.x=-Math.PI/2,d.position.set(i,-1.6,s),this.worldGroup.add(d);let m=new Xt(a,48),p=new Ue({map:c,color:16777215}),f=new ae(m,p);f.rotation.x=-Math.PI/2,f.position.set(i,-.35,s),this.worldGroup.add(f),this._createHorizonBackdrop(n,i,s,Math.max(360,a+115)),this._buildRoadRibbon(e),this._buildElevatedSupports(e),(e.shortcuts||n.shortcuts||[]).forEach(M=>this._buildShortcutBridge(e,M)),this._buildStartGantry(e);let u=this._createBoostPadTexture(),v=new be(5.5,.08,6.8),_=new Ue({color:1976635}),g=new un(5,6.3);g.rotateX(-Math.PI/2),g.rotateY(Math.PI);let T=new Ye({map:u,side:mn});if(e.boostPads.forEach(M=>{let b=Math.atan2(M.tangent.x,M.tangent.z),S=new nt;S.position.copy(M.pos),S.rotation.y=b;let w=new ae(v,_);w.position.y=.04;let L=new ae(g,T);L.position.y=.09,S.add(w,L),this.worldGroup.add(S)}),t==="item"){let M=this._createItemBoxTexture(),b=new be(1.5,1.5,1.5),S=new Ir(.55,0),w=new Ye({color:16707722}),L=new js({map:M,color:16777215,emissive:14251782,emissiveIntensity:.25,transparent:!0,opacity:.92});e.itemBoxes.forEach(I=>{let N=new nt;N.position.copy(I.pos);let R=new ae(b,L),O=new ae(S,w);N.add(R,O),this.worldGroup.add(N),this.itemBoxMeshes.push({data:I,mesh:N})})}this._buildScenery(e)}_buildShortcutBridge(e,t){let n=e.cfg.id,i=t.start.distanceTo(t.end);if(i<1)return;let s=t.start.clone().add(t.end).multiplyScalar(.5),a=Math.atan2(t.end.x-t.start.x,t.end.z-t.start.z),o=n==="coral"?{deck:11817737,rail:3718648,post:16707722,strip:2282478}:n==="volcano"?{deck:2696484,rail:16347926,post:4472892,strip:16498468}:n==="sakura"?{deck:5722958,rail:16020150,post:16707722,strip:16361684}:n==="highway"?{deck:3359061,rail:15680580,post:16317180,strip:3718648}:{deck:988970,rail:2282478,post:15235577,strip:15235577},c=new nt;c.position.copy(s),c.rotation.y=a;let l=new be(t.width,.42,i),h=new Ue({color:o.deck}),d=new ae(l,h);d.position.y=-.18,c.add(d);let m=new be(.26,.42,i),p=new Ye({color:o.rail});for(let T of[-1,1]){let M=new ae(m,p);M.position.set(T*(t.width*.5-.14),.18,0),c.add(M)}let f=Math.max(2,Math.floor(i/14)),y=new un(t.width*.48,3.2),u=new Ye({color:o.strip,side:mn});for(let T=0;T<f;T++){let M=-i*.38+T/Math.max(1,f-1)*(i*.76),b=new ae(y,u);b.rotation.x=-Math.PI/2,b.position.set(0,.05,M),c.add(b)}let v=Math.max(2,Math.floor(i/20)),_=new be(t.width*.72,.7,1.1),g=new Ue({color:o.post});for(let T=0;T<v;T++){let M=-i*.36+T/Math.max(1,v-1)*(i*.72),b=new ae(_,g);b.position.set(0,-.52,M),c.add(b)}this.worldGroup.add(c)}_buildRoadRibbon(e){let t=e.samples,n=t.length,i=e.cfg,s=[],a=[],o=[],c=[],l=[],h=[],d=new Te(i.shoulderColorA),m=new Te(i.shoulderColorB);for(let _=0;_<=n;_++){let g=t[_%n],T=g.halfWidth,M=T+1.1,b=g.point.clone().addScaledVector(g.normal,-T),S=g.point.clone().addScaledVector(g.normal,T);s.push(b.x,b.y+.02,b.z),s.push(S.x,S.y+.02,S.z);let w=_*.22;a.push(0,w,1,w);let L=g.point.clone().addScaledVector(g.normal,-M),I=g.point.clone().addScaledVector(g.normal,M);c.push(L.x,L.y-.02,L.z),c.push(I.x,I.y-.02,I.z);let N=Math.floor(_/4)%2===0?d:m;if(l.push(N.r,N.g,N.b,N.r,N.g,N.b),_<n){let R=_*2;o.push(R,R+1,R+2,R+1,R+3,R+2),h.push(R,R+1,R+2,R+1,R+3,R+2)}}let p=new et;p.setAttribute("position",new Ce(s,3)),p.setAttribute("uv",new Ce(a,2)),p.setIndex(o),p.computeVertexNormals();let f=this._createAsphaltTexture(i.roadColor),y=new Ue({map:f,color:16777215,side:mn});this.worldGroup.add(new ae(p,y));let u=new et;u.setAttribute("position",new Ce(c,3)),u.setAttribute("color",new Ce(l,3)),u.setIndex(h),u.computeVertexNormals();let v=new Ue({vertexColors:!0,side:mn});this.worldGroup.add(new ae(u,v))}_buildElevatedSupports(e){let t=e.samples,n=t.length,i=e.cfg,s=[],a=[],o=[],c=[],l=[],h=[],d=(f,y,u,v,_,g)=>{let T=f.length/3;f.push(u.x,u.y,u.z,v.x,v.y,v.z,_.x,_.y,_.z,g.x,g.y,g.z),y.push(T,T+1,T+2,T+1,T+3,T+2)};for(let f=0;f<n;f++){let y=t[f],u=t[(f+1)%n],v=Math.max(y.point.y,u.point.y);if(v<=.22)continue;let _=y.halfWidth+1.1,g=u.halfWidth+1.1,T=y.point.clone().addScaledVector(y.normal,-_);T.y-=.02;let M=y.point.clone().addScaledVector(y.normal,_);M.y-=.02;let b=u.point.clone().addScaledVector(u.normal,-g);b.y-=.02;let S=u.point.clone().addScaledVector(u.normal,g);if(S.y-=.02,v<2.4){let w=_+Math.max(1.8,y.point.y*1.35),L=g+Math.max(1.8,u.point.y*1.35),I=y.point.clone().addScaledVector(y.normal,-w);I.y=-.45;let N=y.point.clone().addScaledVector(y.normal,w);N.y=-.45;let R=u.point.clone().addScaledVector(u.normal,-L);R.y=-.45;let O=u.point.clone().addScaledVector(u.normal,L);O.y=-.45,d(s,a,T,I,b,R),d(s,a,N,M,O,S)}else{let L=T.clone();L.y-=.9;let I=M.clone();I.y-=.9;let N=b.clone();N.y-=.9;let R=S.clone();R.y-=.9,d(o,c,T,L,b,N),d(o,c,I,M,R,S),d(o,c,L,I,N,R);let O=T.clone();O.y+=.45;let V=M.clone();V.y+=.45;let Y=b.clone();Y.y+=.45;let ce=S.clone();ce.y+=.45,d(l,h,O,T,Y,b),d(l,h,M,V,S,ce)}}if(s.length>0){let f=new et;f.setAttribute("position",new Ce(s,3)),f.setIndex(a),f.computeVertexNormals();let y=new Ue({color:i.groundColor,side:mn});this.worldGroup.add(new ae(f,y))}if(o.length>0){let f=new et;f.setAttribute("position",new Ce(o,3)),f.setIndex(c),f.computeVertexNormals();let y=new Ue({color:i.id==="neon"?1976635:i.id==="volcano"?4472892:9741240,side:mn});this.worldGroup.add(new ae(f,y))}if(l.length>0){let f=new et;f.setAttribute("position",new Ce(l,3)),f.setIndex(h),f.computeVertexNormals();let y=new Ue({color:i.shoulderColorA,side:mn});this.worldGroup.add(new ae(f,y))}let m=new Ue({color:i.id==="neon"?3359061:i.id==="volcano"?2696484:13358561}),p=new Ue({color:4674921});for(let f=0;f<n;f+=24){let y=t[f];if(y.point.y<2.4)continue;let u=!1;for(let N=0;N<n;N+=4){if(Math.min(Math.abs(f-N),n-Math.abs(f-N))<40)continue;let R=t[N];if(R.point.y>=y.point.y-1.5)continue;let O=y.point.x-R.point.x,V=y.point.z-R.point.z;if(O*O+V*V<(R.halfWidth+4)**2){u=!0;break}}if(u)continue;let v=Math.atan2(y.tangent.x,y.tangent.z),_=new nt;_.position.set(y.point.x,0,y.point.z),_.rotation.y=v;let g=y.point.y-.9,T=new be(y.halfWidth*1.5,.7,1.8),M=new ae(T,m);M.position.y=g-.35,_.add(M);let b=Math.max(1,g-.35+.5),S=new be(1.9,b,1.6),w=new ae(S,m);w.position.y=-.5+b*.5,_.add(w);let L=new be(3.1,.7,2.8),I=new ae(L,p);I.position.y=-.25,_.add(I),this.worldGroup.add(_)}}_createBoostPadTexture(){let e=document.createElement("canvas");e.width=128,e.height=160;let t=e.getContext("2d");t.fillStyle="#0f172a",t.fillRect(0,0,128,160);for(let i=0;i<3;i++){let s=26+i*44;t.fillStyle=i===0?"#22d3ee":i===1?"#38bdf8":"#fbbf24",t.beginPath(),t.moveTo(18,s+26),t.lineTo(64,s),t.lineTo(110,s+26),t.lineTo(94,s+36),t.lineTo(64,s+16),t.lineTo(34,s+36),t.closePath(),t.fill()}let n=new Ht(e);return n.colorSpace=Je,n}_createItemBoxTexture(){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d"),n=t.createLinearGradient(0,0,128,128);n.addColorStop(0,"#fbbf24"),n.addColorStop(.5,"#f59e0b"),n.addColorStop(1,"#d97706"),t.fillStyle=n,t.fillRect(0,0,128,128),t.strokeStyle="#fef08a",t.lineWidth=10,t.strokeRect(5,5,118,118),t.fillStyle="#ffffff",t.font="bold 82px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("?",64,68);let i=new Ht(e);return i.colorSpace=Je,i}_buildStartGantry(e){let t=e.samples[0],n=Math.atan2(t.tangent.x,t.tangent.z),i=new nt;i.position.copy(t.point),i.rotation.y=n;let s=t.halfWidth+1,a=new Ue({color:3359061}),o=new Ue({color:14870768}),c=new Ue({color:4674921});for(let M of[-1,1]){let b=new ae(new be(1.7,.7,1.7),c);b.position.set(M*s,.35,0);let S=new ae(new be(.85,6.6,.85),o);S.position.set(M*s,3.3,0);let w=new ae(new be(1.05,5.8,.4),a);w.position.set(M*s,3.3,0),i.add(b,S,w)}let l=new ae(new be(s*2+1.6,.55,1.1),a);l.position.set(0,6.65,0),i.add(l);let h=document.createElement("canvas");h.width=512,h.height=96;let d=h.getContext("2d");d.fillStyle="#0f172a",d.fillRect(0,0,512,96);for(let M=0;M<512;M+=24)d.fillStyle=M/24%2===0?"#f8fafc":"#1e293b",d.fillRect(M,0,24,16),d.fillRect(M,80,24,16);d.fillStyle="#ef4444",d.fillRect(0,16,512,64),d.fillStyle="#ffffff",d.font="bold 40px sans-serif",d.textAlign="center",d.textBaseline="middle",d.fillText("START  \u2022  KART ISLAND  \u2022  FINISH",256,50);let m=new Ht(h);m.colorSpace=Je;let p=new ae(new be(s*2+.6,1.35,.72),new Ue({map:m}));p.position.set(0,5.95,0),i.add(p);let f=new Ue({color:593174}),y=new Ye({color:15680580});for(let M=-2;M<=2;M++){let b=new ae(new be(.65,.5,.9),f);b.position.set(M*1.45,5.05,0);let S=new ae(new ft(.16,8,6),y);S.position.set(M*1.45,5.05,.42),i.add(b,S)}let u=document.createElement("canvas");u.width=512,u.height=64;let v=u.getContext("2d");for(let M=0;M<2;M++)for(let b=0;b<16;b++)v.fillStyle=(b+M)%2===0?"#f8fafc":"#0f172a",v.fillRect(b*32,M*32,32,32);let _=new Ht(u);_.colorSpace=Je;let g=new un(t.halfWidth*1.94,2.5),T=new ae(g,new Ye({map:_,side:mn}));T.rotation.x=-Math.PI/2,T.position.y=.05,i.add(T),this.worldGroup.add(i)}_createEnvTextures(e){let t=e.id,n=(c,l,h)=>{let d=document.createElement("canvas");d.width=c,d.height=c;let m=d.getContext("2d");l(m,c);let p=new Ht(d);return p.wrapS=Tn,p.wrapT=Tn,p.repeat.set(h,h),p.colorSpace=Je,p},i=`#${e.waterColor.toString(16).padStart(6,"0")}`,s=`#${e.groundColor.toString(16).padStart(6,"0")}`,a=n(256,(c,l)=>{if(c.fillStyle=i,c.fillRect(0,0,l,l),t==="neon"){c.strokeStyle="rgba(34, 211, 238, 0.28)",c.lineWidth=2;for(let h=0;h<l;h+=32)c.beginPath(),c.moveTo(h,0),c.lineTo(h,l),c.stroke(),c.beginPath(),c.moveTo(0,h),c.lineTo(l,h),c.stroke()}else if(t==="volcano")for(let h=0;h<28;h++)c.fillStyle=h%2===0?"rgba(251, 191, 36, 0.28)":"rgba(124, 45, 18, 0.35)",c.beginPath(),c.ellipse(h*53%l,h*97%l,26,9,h%5*.4,0,Math.PI*2),c.fill();else{c.strokeStyle="rgba(255, 255, 255, 0.22)",c.lineWidth=2.5;for(let h=16;h<l;h+=32){c.beginPath();for(let d=0;d<=l;d+=16){let m=h+Math.sin(d/l*Math.PI*4+h)*4;d===0?c.moveTo(d,m):c.lineTo(d,m)}c.stroke()}}},22),o=n(256,(c,l)=>{if(c.fillStyle=s,c.fillRect(0,0,l,l),t==="coral")for(let h=0;h<90;h++)c.fillStyle=h%3===0?"rgba(245, 158, 11, 0.16)":"rgba(255, 255, 255, 0.18)",c.fillRect(h*37%l,h*73%l,14,4);else if(t==="sakura")for(let h=0;h<80;h++)c.fillStyle=h%4===0?"rgba(244, 114, 182, 0.35)":"rgba(34, 197, 94, 0.18)",c.beginPath(),c.arc(h*41%l,h*67%l,h%4===0?3.2:8,0,Math.PI*2),c.fill();else if(t==="volcano")for(let h=0;h<70;h++)c.fillStyle=h%5===0?"rgba(249, 115, 22, 0.2)":"rgba(0, 0, 0, 0.22)",c.beginPath(),c.arc(h*59%l,h*83%l,6+h%5*2,0,Math.PI*2),c.fill();else{c.strokeStyle="rgba(139, 92, 246, 0.22)",c.lineWidth=1.5;for(let h=0;h<l;h+=32)c.beginPath(),c.moveTo(h,0),c.lineTo(h,l),c.stroke(),c.beginPath(),c.moveTo(0,h),c.lineTo(l,h),c.stroke()}},16);return{seaTex:a,groundTex:o}}_createHorizonBackdrop(e,t,n,i){let s=e.id,a=2048,o=512,c=document.createElement("canvas");c.width=a,c.height=o;let l=c.getContext("2d"),h=`#${e.skyColor.toString(16).padStart(6,"0")}`,d=`#${e.fogColor.toString(16).padStart(6,"0")}`,m=l.createLinearGradient(0,0,0,o);m.addColorStop(0,h),m.addColorStop(.62,d),m.addColorStop(1,d),l.fillStyle=m,l.fillRect(0,0,a,o);let p=s==="neon"?1480:1020,f=s==="volcano"?260:145,y=s==="volcano"?"rgba(251, 146, 60, 0.7)":s==="neon"?"rgba(224, 242, 254, 0.75)":"rgba(255, 251, 235, 0.85)",u=l.createRadialGradient(p,f,8,p,f,150);if(u.addColorStop(0,y),u.addColorStop(.35,s==="volcano"?"rgba(234, 88, 12, 0.28)":"rgba(255, 255, 255, 0.24)"),u.addColorStop(1,"rgba(255, 255, 255, 0)"),l.fillStyle=u,l.fillRect(p-160,f-160,320,320),s==="coral"||s==="sakura"||s==="highway")for(let M=0;M<20;M++){let b=(M*115+25)%a,S=78+M%4*38;l.fillStyle="rgba(148, 163, 184, 0.22)",l.beginPath(),l.ellipse(b,S+8,66,16,0,0,Math.PI*2),l.fill(),l.fillStyle="rgba(255, 255, 255, 0.75)",l.beginPath(),l.ellipse(b,S,62,18,0,0,Math.PI*2),l.ellipse(b-26,S-8,34,15,0,0,Math.PI*2),l.ellipse(b+28,S-10,38,17,0,0,Math.PI*2),l.fill()}if(s==="coral"){l.fillStyle="rgba(12, 107, 148, 0.34)",l.beginPath(),l.moveTo(0,o);for(let M=0;M<=a;M+=64)l.lineTo(M,o-105-Math.sin(M*.008)*38-Math.cos(M*.02)*18);l.lineTo(a,o),l.fill(),l.fillStyle="rgba(21, 128, 61, 0.58)";for(let M=0;M<9;M++){let b=M*240;l.beginPath(),l.moveTo(b,o),l.quadraticCurveTo(b+115,o-110-M%3*32,b+235,o),l.fill()}l.fillStyle="#f8fafc",l.fillRect(460,o-165,18,72),l.fillStyle="#dc2626",l.fillRect(460,o-148,18,14),l.fillRect(460,o-118,18,14),l.fillStyle="#fef08a",l.beginPath(),l.arc(469,o-170,9,0,Math.PI*2),l.fill();for(let M of[210,880,1420,1810])l.fillStyle="rgba(255,255,255,0.85)",l.beginPath(),l.moveTo(M,o-32),l.lineTo(M+12,o-68),l.lineTo(M+24,o-32),l.fill()}else if(s==="volcano")for(let M=0;M<2;M++){l.fillStyle=M===0?"rgba(68, 64, 60, 0.65)":"rgba(28, 25, 23, 0.92)";let b=M===0?180:145;for(let S=0;S<Math.ceil(a/b)+1;S++){let w=S*b-20,L=(M===0?175:135)+S%4*36;l.beginPath(),l.moveTo(w-30,o),l.lineTo(w+b*.45,o-L),l.lineTo(w+b*.58,o-L+12),l.lineTo(w+b+30,o),l.fill(),M===1&&S%3===0&&(l.fillStyle="rgba(249, 115, 22, 0.72)",l.beginPath(),l.ellipse(w+b*.5,o-L+8,16,6,0,0,Math.PI*2),l.fill(),l.fillStyle="rgba(28, 25, 23, 0.92)")}}else if(s==="sakura"){l.fillStyle="rgba(71, 85, 105, 0.35)",l.beginPath(),l.moveTo(0,o);for(let M=0;M<=a;M+=64)l.lineTo(M,o-115-Math.sin(M*.007)*35);l.lineTo(a,o),l.fill(),l.fillStyle="rgba(71, 85, 105, 0.68)",l.beginPath(),l.moveTo(740,o),l.lineTo(960,o-245),l.lineTo(1060,o-245),l.lineTo(1280,o),l.fill(),l.fillStyle="rgba(248, 250, 252, 0.92)",l.beginPath(),l.moveTo(902,o-180),l.lineTo(960,o-245),l.lineTo(1060,o-245),l.lineTo(1118,o-180),l.lineTo(1065,o-195),l.lineTo(1010,o-175),l.lineTo(955,o-195),l.fill(),l.fillStyle="rgba(54, 83, 20, 0.52)";for(let M=0;M<10;M++){let b=M*210;l.beginPath(),l.moveTo(b,o),l.quadraticCurveTo(b+105,o-98-M%2*28,b+215,o),l.fill()}l.fillStyle="rgba(30, 41, 59, 0.72)";for(let M=0;M<4;M++){let b=42-M*6;l.fillRect(420-b*.5,o-95-M*22,b,14)}l.fillRect(418,o-195,4,30)}else if(s==="highway"){l.fillStyle="rgba(74, 222, 128, 0.35)";for(let b=0;b<10;b++){let S=b*220;l.beginPath(),l.moveTo(S,o),l.quadraticCurveTo(S+110,o-105-b%3*22,S+225,o),l.fill()}let M=["#e2e8f0","#cbd5e1","#bae6fd","#fef3c7","#fecdd3"];for(let b=0;b<44;b++){let S=b*47,w=70+b*41%130;l.fillStyle=M[b%M.length],l.fillRect(S,o-w,38,w),l.fillStyle=b%2===0?"#ef4444":"#3b82f6",l.fillRect(S-2,o-w-8,42,10),l.fillStyle="rgba(56, 189, 248, 0.55)";for(let L=o-w+12;L<o-14;L+=16)l.fillRect(S+7,L,9,8),l.fillRect(S+22,L,9,8)}}else{for(let M=0;M<56;M++){let b=M*37,S=95+M*53%190;l.fillStyle=M%2===0?"#090d1a":"#0f172a",l.fillRect(b,o-S,33,S),l.fillStyle=M%3===0?"rgba(34, 211, 238, 0.7)":"rgba(232, 121, 249, 0.65)",l.fillRect(b+4,o-S+8,25,3);for(let w=o-S+18;w<o-14;w+=13)(w+M)%3!==0&&(l.fillStyle=(w+M)%2===0?"rgba(224, 242, 254, 0.45)":"rgba(253, 230, 138, 0.4)",l.fillRect(b+6,w,7,6),l.fillRect(b+20,w,7,6))}l.strokeStyle="rgba(56, 189, 248, 0.65)",l.lineWidth=3,l.beginPath(),l.moveTo(1200,o-180),l.quadraticCurveTo(1450,o-65,1700,o-180),l.stroke(),l.fillStyle="#1e293b",l.fillRect(1194,o-185,12,185),l.fillRect(1694,o-185,12,185)}let v=new Ht(c);v.colorSpace=Je;let _=new Ze(i,i,175,48,1,!0),g=new Ye({map:v,side:Tt,fog:!1}),T=new ae(_,g);T.position.set(t,62,n),this.worldGroup.add(T)}_createAsphaltTexture(e){let t=document.createElement("canvas");t.width=256,t.height=256;let n=t.getContext("2d"),i=`#${e.toString(16).padStart(6,"0")}`;n.fillStyle=i,n.fillRect(0,0,256,256),n.fillStyle="rgba(0, 0, 0, 0.14)",n.fillRect(54,0,38,256),n.fillRect(164,0,38,256);for(let a=0;a<650;a++){let o=a*73%256,c=a*139%256;n.fillStyle=a%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.12)",n.fillRect(o,c,2,2)}n.fillStyle="rgba(248, 250, 252, 0.72)",n.fillRect(8,0,4,256),n.fillRect(244,0,4,256),n.fillStyle="rgba(248, 250, 252, 0.55)",n.fillRect(126,16,4,96),n.fillRect(126,144,4,96);let s=new Ht(t);return s.wrapS=en,s.wrapT=Tn,s.colorSpace=Je,s}_createBarkTexture(e="#4a3222"){let t=document.createElement("canvas");t.width=64,t.height=128;let n=t.getContext("2d");n.fillStyle=e,n.fillRect(0,0,64,128);for(let s=0;s<48;s++)n.fillStyle=s%2===0?"rgba(0,0,0,0.22)":"rgba(255,255,255,0.08)",n.fillRect(s*11%64,s*19%128,3,18+s%14);let i=new Ht(t);return i.wrapS=Tn,i.wrapT=Tn,i.colorSpace=Je,i}_buildScenery(e){let t=e.cfg.id,n=t==="coral",i=t==="sakura",s=t==="neon",a=t==="highway",o=(p,f,y=4.2)=>{for(let v=0;v<e.sampleCount;v+=2){let _=e.samples[v],g=p-_.point.x,T=f-_.point.z,M=_.halfWidth+y;if(g*g+T*T<M*M)return!1}let u=e.shortcuts||[];for(let v of u){let _=v.end.x-v.start.x,g=v.end.z-v.start.z,T=_*_+g*g;if(T<.01)continue;let M=((p-v.start.x)*_+(f-v.start.z)*g)/T;if(M>=-.15&&M<=1.15){let b=v.start.x+_*Math.max(0,Math.min(1,M)),S=v.start.z+g*Math.max(0,Math.min(1,M));if(Math.hypot(p-b,f-S)<v.width*.5+y)return!1}}return!0},c=[];for(let p=0;p<e.sampleCount;p+=12){let f=e.samples[p],y=p%24===0?1:-1,u=f.halfWidth+6.2+p%6,v=f.point.clone().addScaledVector(f.normal,y*u);o(v.x,v.z,4.6)&&c.push({x:v.x,z:v.z,side:y,i:p,yaw:Math.atan2(f.tangent.x,f.tangent.z)})}if(c.length===0)return;let l=new Mt,h=new A(0,1,0),d=(p,f,y,u)=>{if(y.length===0)return null;let v=new Fs(p,f,y.length);return y.forEach((_,g)=>{u(l,_,g,v),l.updateMatrix(),v.setMatrixAt(g,l.matrix)}),v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),this.worldGroup.add(v),v},m=(p,f,y,u=1)=>{let v=y.clone().sub(f),_=v.length();p.position.copy(f).lerp(y,.5),_>.001&&p.quaternion.setFromUnitVectors(h,v.normalize()),p.scale.set(u,_,u)};if(n){let p=new Ue({map:this._createBarkTexture("#6d4c37")}),f=new Ze(.82,1,1,8),y=[],u=[],v=[],_=[],g=[],T=[];c.forEach((I,N)=>{let R=1.05+I.i%3*.14;for(let Y=0;Y<4;Y++){let ce=Y/4*Math.PI*2+I.i*.2,z=new A(I.x+Math.cos(ce)*.55,-.1,I.z+Math.sin(ce)*.55),B=new A(I.x,.85,I.z);y.push({sPt:z,ePt:B,r:.18})}let O=new A(I.x,-.1,I.z),V=I.side*.11;for(let Y=0;Y<4;Y++){let ce=V*(Y+.8),z=new A(O.x+Math.sin(-ce)*1.5*R,O.y+Math.cos(ce)*1.55*R,O.z+Math.cos(I.i+Y)*.12);u.push({sPt:O,ePt:z,r:(.34-Y*.045)*R}),O=z}for(let Y=0;Y<9;Y++){let ce=Y/9*Math.PI*2+I.i%5*.25,z=(2.7+Y%2*.45)*R,B=.35+Y%3*.18,j=new A(Math.sin(ce),.42-B*.5,Math.cos(ce)).normalize(),G=O.clone().addScaledVector(j,z);G.y-=.55*R,v.push({sPt:O,ePt:G,r:.055*R});let Z=new A(-j.z,0,j.x).normalize();for(let pe=1;pe<=5;pe++){let D=pe/5.5,C=O.clone().lerp(G,D);C.y+=Math.sin(D*Math.PI)*.35*R;let q=(1.15-Math.abs(D-.45)*.9)*R;for(let re of[-1,1]){let F=C.clone().addScaledVector(Z,re*q).addScaledVector(j,.35*R);F.y-=.38*R,_.push({sPt:C,ePt:F,r:.11*R,col:pe%2===0?1409085:2278750})}}}for(let Y=0;Y<4;Y++){let ce=Y/4*Math.PI*2;g.push({x:O.x+Math.cos(ce)*.34,y:O.y-.28,z:O.z+Math.sin(ce)*.34})}if(N%3===0){let Y=I.x+I.side*3.2,ce=I.z+1.8;o(Y,ce,3.2)&&(T.push({x:Y,y:.2,z:ce,sx:1.5,sy:.95,sz:1.3,col:9741240}),T.push({x:Y+1.1,y:0,z:ce-.6,sx:.9,sy:.65,sz:.9,col:6583435}),T.push({x:Y-.8,y:.1,z:ce+.9,sx:.75,sy:.55,sz:.8,col:13358561}))}}),d(f,p,y,(I,N)=>m(I,N.sPt,N.ePt,N.r)),d(f,p,u,(I,N)=>m(I,N.sPt,N.ePt,N.r)),d(f,new Ue({color:4153874}),v,(I,N)=>m(I,N.sPt,N.ePt,N.r));let M=new jt(1,1,4);M.scale(1,1,.22);let b=new Ue({color:16777215}),S=new Te;d(M,b,_,(I,N,R,O)=>{m(I,N.sPt,N.ePt,N.r),O.setColorAt(R,S.setHex(N.col))});let w=new ft(.24,8,6);d(w,new Ue({color:6044193}),g,(I,N)=>{I.position.set(N.x,N.y,N.z),I.rotation.set(0,0,0),I.scale.set(1,1.15,1)});let L=new nr(1,1);d(L,new Ue({color:16777215}),T,(I,N,R,O)=>{I.position.set(N.x,N.y,N.z),I.rotation.set(.2,R*.7,.1),I.scale.set(N.sx,N.sy,N.sz),O.setColorAt(R,S.setHex(N.col))})}else if(i){let p=new Ue({map:this._createBarkTexture("#3f2422")}),f=new Ze(.75,1,1,8),y=[],u=[],v=[],_=137,g=()=>(_=_*16807%2147483647,(_-1)/2147483646),T=[new A(-.95,.58,.36),new A(1.02,.65,-.26),new A(.24,.68,.96),new A(-.3,.72,-.92),new A(.08,.98,.08)];c.forEach((N,R)=>{let O=2.05+N.i%3*.18,V=N.x,Y=N.z;for(let j=0;j<4;j++){let G=j/4*Math.PI*2+.4;y.push({sPt:new A(V+Math.cos(G)*.48*O,-.1,Y+Math.sin(G)*.48*O),ePt:new A(V,.36*O,Y),r:.11*O})}let ce=new A(V-.05*O,.75*O,Y),z=new A(V+.12*O,1.32*O,Y+.05*O);y.push({sPt:new A(V,-.1,Y),ePt:ce,r:.23*O}),y.push({sPt:ce,ePt:z,r:.16*O});let B=[];if(T.forEach((j,G)=>{let Z=j.clone().normalize(),pe=(G===4?.78:1.06)*O,D=z.clone().addScaledVector(Z,pe);y.push({sPt:z,ePt:D,r:.085*O}),B.push(D);for(let C=0;C<3;C++){let q=z.clone().lerp(D,.55+C*.2),re=G*2.1+C*2.09,F=new A(Z.x*.7+Math.cos(re)*.55,.25+(C===1?.32:.08),Z.z*.7+Math.sin(re)*.55).normalize(),te=q.clone().addScaledVector(F,(.44+C%2*.14)*O);y.push({sPt:q,ePt:te,r:.036*O}),B.push(te)}}),B.forEach(j=>{for(let G=0;G<5;G++){let Z=g()*Math.PI*2,pe=(.08+Math.pow(g(),.75)*.36)*O,D=(g()-.38)*.26*O,C=(.11+g()*.09)*O;u.push({x:j.x+Math.cos(Z)*pe,y:j.y+D,z:j.z+Math.sin(Z)*pe,sc:C,rx:g()*Math.PI,ry:g()*Math.PI,tone:g()})}}),R%3===0){let j=V-N.side*2.2,G=Y;o(j,G,2.6)&&v.push({x:j,z:G})}}),d(f,p,y,(N,R)=>m(N,R.sPt,R.ePt,R.r));let M=new er(1,0),b=new Ue({color:16777215}),S=new Te(16020150),w=new Te(16361684),L=new Te(16773623),I=new Te;if(d(M,b,u,(N,R,O,V)=>{N.position.set(R.x,R.y,R.z),N.rotation.set(R.rx,R.ry,0),N.scale.set(R.sc*1.25,R.sc*.78,R.sc*1.25),V.setColorAt(O,I.copy(R.tone<.33?S:R.tone<.72?w:L))}),v.length>0){let N=new Ue({color:9741240});d(new be(.9,.35,.9),N,v,(R,O)=>{R.position.set(O.x,.05,O.z),R.rotation.set(0,0,0),R.scale.set(1,1,1)}),d(new Ze(.2,.28,1.35,6),N,v,(R,O)=>{R.position.set(O.x,.85,O.z),R.rotation.set(0,0,0),R.scale.set(1,1,1)}),d(new be(.55,.55,.55),new Ye({color:16707722}),v,(R,O)=>{R.position.set(O.x,1.75,O.z),R.rotation.set(0,0,0),R.scale.set(1,1,1)}),d(new jt(.85,.5,4),N,v,(R,O)=>{R.position.set(O.x,2.25,O.z),R.rotation.set(0,Math.PI*.25,0),R.scale.set(1,1,1)})}}else if(s){let p=document.createElement("canvas");p.width=128,p.height=256;let f=p.getContext("2d");f.fillStyle="#111827",f.fillRect(0,0,128,256);for(let T=10;T<246;T+=16)for(let M=8;M<120;M+=18){let b=(M*7+T*13)%5!==0;f.fillStyle=b?(M+T)%3===0?"#bae6fd":"#fde68a":"#1f2937",f.fillRect(M,T,10,9)}let y=new Ht(p);y.colorSpace=Je;let u=new Ue({map:y,color:16777215}),v=new Ue({color:1976635});d(new be(4.8,2.4,4.8),v,c,(T,M)=>{T.position.set(M.x,.8,M.z),T.rotation.set(0,0,0),T.scale.set(1,1,1)}),d(new be(3.8,13.5,3.8),u,c,(T,M)=>{let b=.75+M.i%4*.42;T.position.set(M.x,6.2*b+1,M.z),T.rotation.set(0,0,0),T.scale.set(1,b,1)}),d(new be(2.4,2.2,2.4),u,c,(T,M)=>{let b=.75+M.i%4*.42;T.position.set(M.x,13*b+2,M.z),T.rotation.set(0,0,0),T.scale.set(1,1,1)}),d(new Ze(.05,.18,3.2,6),new Ye({color:3718648}),c,(T,M)=>{let b=.75+M.i%4*.42;T.position.set(M.x,13*b+4.4,M.z),T.rotation.set(0,0,0),T.scale.set(1,1,1)});let _=c.filter(T=>o(T.x-T.side*2.4,T.z,2.4)),g=new Ue({color:6583435});d(new Ze(.1,.14,5.2,6),g,_,(T,M)=>{T.position.set(M.x-M.side*2.4,2.3,M.z),T.rotation.set(0,0,0),T.scale.set(1,1,1)}),d(new be(1.1,.18,.35),new Ye({color:14742270}),_,(T,M)=>{T.position.set(M.x-M.side*2.9,4.9,M.z),T.rotation.set(0,0,0),T.scale.set(1,1,1)})}else if(a){let p=document.createElement("canvas");p.width=128,p.height=256;let f=p.getContext("2d");f.fillStyle="#f1f5f9",f.fillRect(0,0,128,256);for(let z=12;z<244;z+=20)for(let B=10;B<118;B+=22)f.fillStyle=(B+z)%3===0?"#38bdf8":"#60a5fa",f.fillRect(B,z,13,12);let y=new Ht(p);y.colorSpace=Je;let u=new Ue({map:y,color:16777215}),v=c.filter((z,B)=>B%2===0),_=c.filter((z,B)=>B%2===1),g=[16708551,14742270,16698835,14482663,15857145],T=[15680580,3900150,16347926,1096065],M=new Te;d(new be(4.4,9,4.4),u,v,(z,B,j,G)=>{let Z=.7+B.i%3*.45;z.position.set(B.x,4.5*Z-.1,B.z),z.rotation.set(0,B.yaw,0),z.scale.set(1,Z,1),G.setColorAt(j,M.setHex(g[j%g.length]))}),d(new be(4.8,.7,4.8),new Ue({color:16777215}),v,(z,B,j,G)=>{let Z=.7+B.i%3*.45;z.position.set(B.x,9*Z+.25,B.z),z.rotation.set(0,B.yaw,0),z.scale.set(1,1,1),G.setColorAt(j,M.setHex(T[j%T.length]))});let b=new Ue({color:7877903}),S=new Ue({color:16777215});d(new Ze(.24,.36,2.8,7),b,_,(z,B)=>{z.position.set(B.x,1.3,B.z),z.rotation.set(0,0,0),z.scale.set(1,1,1)});let w=[];_.forEach((z,B)=>{w.push({x:z.x,y:3.3,z:z.z,r:1.55,col:B%2===0?2278750:1483594}),w.push({x:z.x-.85,y:2.8,z:z.z+.45,r:1.1,col:4906624}),w.push({x:z.x+.85,y:2.9,z:z.z-.45,r:1.15,col:1409085})}),d(new er(1,1),S,w,(z,B,j,G)=>{z.position.set(B.x,B.y,B.z),z.rotation.set(0,j*.6,0),z.scale.setScalar(B.r),G.setColorAt(j,M.setHex(B.col))});let L=[.04,.42,.56,.88],I=new Ue({color:1409085}),N=new Ue({color:1483594}),R=new Ye({color:16317180});L.forEach(z=>{let B=Math.floor(z*e.sampleCount)%e.sampleCount,j=e.samples[B],G=j.halfWidth*2+2.4,Z=new nt;Z.position.copy(j.point),Z.rotation.y=Math.atan2(j.tangent.x,j.tangent.z);for(let q of[-1,1]){let re=new ae(new Ze(.22,.26,7.2,8),I);re.position.set(q*(G*.5),3.6,0),Z.add(re)}let pe=new ae(new be(G+.6,.42,.42),I);pe.position.set(0,7,0),Z.add(pe);let D=new ae(new be(G*.58,1.9,.22),N);D.position.set(0,6.8,0),Z.add(D);let C=new ae(new be(G*.54,.16,.26),R);C.position.set(0,7.45,0),Z.add(C),this.worldGroup.add(Z)});let O=[];for(let z=0;z<e.sampleCount;z+=14){let B=e.samples[z],j=Math.atan2(B.tangent.x,B.tangent.z);for(let G of[-1,1]){let Z=B.point.x+B.normal.x*G*(B.halfWidth+1.55),pe=B.point.z+B.normal.z*G*(B.halfWidth+1.55);O.push({x:Z,y:B.point.y,z:pe,side:G,yaw:j,isYellow:(z/14+(G>0?1:0))%2===0})}}let V=new Ue({color:1467700});d(new Ze(.11,.13,5.4,6),V,O,(z,B)=>{z.position.set(B.x,B.y+2.7,B.z),z.rotation.set(0,0,0),z.scale.set(1,1,1)});let Y=new Ye({color:16777215});d(new be(.08,2.3,.95),Y,O,(z,B,j,G)=>{z.position.set(B.x,B.y+3.6,B.z),z.rotation.set(0,B.yaw,0),z.scale.set(1,1,1),G.setColorAt(j,M.setHex(B.isYellow?16436245:9647082))});let ce=O.filter((z,B)=>B%2===0);d(new be(1.5,.18,.18),new Ue({color:6583435}),ce,(z,B)=>{z.position.set(B.x,B.y+5.3,B.z),z.rotation.set(0,B.yaw,0),z.scale.set(1,1,1)})}else{let p=new nr(2.4,1),f=new Ue({color:16777215}),y=new Te,u=[],v=[],_=[];c.forEach((M,b)=>{if(u.push({x:M.x,y:1,z:M.z,sx:1.1,sy:1.6+M.i%3*.65,sz:1,col:2696484}),o(M.x+1.4,M.z-1.1,2.8)&&u.push({x:M.x+1.4,y:.3,z:M.z-1.1,sx:.75,sy:.9,sz:.8,col:4472892}),b%2===1){let S=M.x-M.side*2,w=M.z+1.6;if(o(S,w,3)){let L=new A(S+.3,3.4,w);v.push({sPt:new A(S,-.2,w),ePt:L,r:.24}),v.push({sPt:L,ePt:new A(S-1.1,4.7,w+.7),r:.1}),v.push({sPt:L,ePt:new A(S+1.3,4.5,w-.6),r:.09})}}if(b%3===0){let S=M.x+M.side*4.2,w=M.z;o(S,w,4.6)&&_.push({x:S,z:w})}}),d(p,f,u,(M,b,S,w)=>{M.position.set(b.x,b.y,b.z),M.rotation.set(.15,S*.5,.1),M.scale.set(b.sx,b.sy,b.sz),w.setColorAt(S,y.setHex(b.col))});let g=new Ze(.7,1,1,7);d(g,new Ue({color:1841431}),v,(M,b)=>m(M,b.sPt,b.ePt,b.r));let T=new Xt(4,14);T.rotateX(-Math.PI/2),d(T,new Ye({color:15357964}),_,(M,b)=>{M.position.set(b.x,-.25,b.z),M.rotation.set(0,0,0),M.scale.set(1,1,1)})}}_createKartMesh(e){let t=Hr(e.kartId||"formula",e.color);if(e.team==="red"||e.team==="blue"){let n=new Dr(1.15,1.42,24);n.rotateX(-Math.PI/2);let i=new Ye({color:e.team==="red"?15680580:3900150,transparent:!0,opacity:.72,side:mn}),s=new ae(n,i);s.position.y=.04,t.root.add(s),t.teamRing=s}return this.worldGroup.add(t.root),t}syncAndRender(e,t,n,i,s){for(let a of e){let o=this.kartMeshes.get(a.id);o||(o=this._createKartMesh(a),this.kartMeshes.set(a.id,o)),o.root.position.copy(a.pos),o.root.rotation.y=a.yaw,o.bodyGroup.rotation.y=a.slipAngle,o.bodyGroup.rotation.z=a.isDrifting?a.driftDir*-.09:a.steerInput*-.05;for(let l of o.wheels)l.isFront&&(l.pivot.rotation.y=-a.wheelSteer),l.wMesh.rotation.x=a.wheelSpin;let c=a.nitroTimer>0||a.miniTurboTimer>0||a.boostPadTimer>0;if(o.flameL.visible=c,o.flameR.visible=c,c){let l=a.nitroTimer>0&&a.isTeamNitro,h=(l?1.25:.85)+Math.sin(s*36)*.25;o.flameMat.color.setHex(l?959977:a.nitroTimer>0?3718648:16347926),o.flameL.scale.set(l?1.35:1,l?1.35:1,h),o.flameR.scale.set(l?1.35:1,l?1.35:1,h)}if(a.isDrifting&&a.grounded&&(Math.random()<.72&&this.spawnSkidPair(a),Math.random()<.7)){let l=a.driftCharge>.7?3718648:a.driftCharge>.3?16347926:16707722,h=new A(-Math.sin(a.yaw)*1.1,.25,-Math.cos(a.yaw)*1.1);this.spawnSpark(a.pos.clone().add(h),l)}o.shieldMesh.visible=a.shieldTimer>0,a.shieldTimer>0&&(o.shieldMesh.rotation.y+=i*2.2),o.bubbleMesh.visible=a.bubbleTimer>0,a.bubbleTimer>0?o.bodyGroup.position.y=Math.sin(s*8)*.22+.35:o.bodyGroup.position.y=0}for(let a of this.itemBoxMeshes)a.mesh.visible=a.data.active,a.data.active&&(a.mesh.rotation.y+=i*2.2,a.mesh.rotation.x+=i*1.1,a.mesh.position.y=a.data.pos.y+Math.sin(s*3.5+a.data.s*10)*.2);for(let a of this.sparkPool)a.life>0&&(a.life-=i,a.mesh.position.x+=a.vx*i,a.mesh.position.y+=a.vy*i,a.mesh.position.z+=a.vz*i,a.vy-=14*i,a.life<=0&&(a.mesh.visible=!1));for(let a of this.skidPool)a.life>0&&(a.life-=i,a.life<=0&&(a.mesh.visible=!1));if(this._syncDynamicEntities(n),t){let a=t.moveYaw!==void 0?t.moveYaw:t.yaw,o=t.yaw-a;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;let c=a+o*.32,l=Math.sin(c),h=Math.cos(c),d=7.4,m=3.6,p=new A(t.pos.x-l*d,t.pos.y+m,t.pos.z-h*d),f=new A(t.pos.x+l*6,t.pos.y+1.2,t.pos.z+h*6);this.camPos.lerp(p,Math.min(1,i*10)),this.camLook.lerp(f,Math.min(1,i*14)),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLook);let y=t.nitroTimer>0?74:t.miniTurboTimer>0||t.boostPadTimer>0?68:62;this.currentFov=gt.lerp(this.currentFov,y,Math.min(1,i*8)),Math.abs(this.camera.fov-this.currentFov)>.05&&(this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix())}this.renderer.render(this.scene,this.camera)}_syncDynamicEntities(e){if(!e)return;let t=new Set(e.hazards.map(i=>i.id));for(let[i,s]of this.hazardMeshes.entries())t.has(i)||(this.scene.remove(s),this.hazardMeshes.delete(i));for(let i of e.hazards)if(!this.hazardMeshes.has(i.id)){let s=new nt,a=new Ue({color:16436245});for(let c=0;c<3;c++){let l=c/3*Math.PI*2,h=new ae(new jt(.18,.72,6),a);h.position.set(Math.cos(l)*.22,.16,Math.sin(l)*.22),h.rotation.z=-Math.cos(l)*.95,h.rotation.x=Math.sin(l)*.95,s.add(h)}let o=new ae(new Ze(.06,.09,.28,6),new Ue({color:7421714}));o.position.y=.42,s.add(o),s.position.copy(i.pos),this.scene.add(s),this.hazardMeshes.set(i.id,s)}let n=new Set(e.projectiles.map(i=>i.id));for(let[i,s]of this.projectileMeshes.entries())n.has(i)||(this.scene.remove(s),this.projectileMeshes.delete(i));for(let i of e.projectiles){let s=this.projectileMeshes.get(i.id);if(!s){let a=new nt,o=new ae(new Ze(.24,.24,1.05,8),new Ue({color:14870768}));o.rotation.x=Math.PI/2;let c=new ae(new jt(.26,.5,8),new Ue({color:15680580}));c.rotation.x=Math.PI/2,c.position.z=.76;let l=new Ue({color:15680580}),h=new ae(new be(.75,.06,.35),l);h.position.z=-.35;let d=new ae(new be(.06,.75,.35),l);d.position.z=-.35;let m=new ae(new ft(.22,6,6),new Ye({color:16347926}));m.position.z=-.6,a.add(o,c,h,d,m),s=a,this.scene.add(s),this.projectileMeshes.set(i.id,s)}s.position.copy(i.pos),s.rotation.y=i.yaw}}};var Bd="https://playground-e67f0-default-rtdb.asia-southeast1.firebasedatabase.app";function Hd(){let r=[window.TOWER_RTDB_URL,window.firebaseConfig&&window.firebaseConfig.databaseURL,(()=>{try{return localStorage.getItem("tower_rtdb_url")||""}catch{return""}})(),Bd];for(let e of r)if(typeof e=="string"&&/^https:\/\/.+\.firebaseio\.com|^https:\/\/.+\.firebasedatabase\.app/i.test(e.trim()))return e.trim().replace(/\/+$/,"");return""}var ra=class{constructor(){this.rtdbUrl=Hd(),this.isRtdbReady=!!this.rtdbUrl,this.roomCode="",this.playerId="",this.isHost=!1,this.roomData=null,this.pollTimer=null,this.raceSyncTimer=null,this.racePollTimer=null,this.onRoomUpdate=null,this.onRemoteRaceUpdate=null,this._pushBusy=!1,this._pollBusy=!1,this.bc=null;try{typeof BroadcastChannel<"u"&&(this.bc=new BroadcastChannel("tower_kart_rooms_v1"),this.bc.onmessage=e=>{let t=e&&e.data;!t||!this.roomCode||t.roomCode!==this.roomCode||(t.type==="ROOM_STATE"&&t.roomData?(this.roomData=t.roomData,this.onRoomUpdate&&this.onRoomUpdate(this.roomData)):t.type==="RACE_STATE"&&this.onRemoteRaceUpdate&&this.onRemoteRaceUpdate({players:t.players||null,ai:t.ai||null}))})}catch{}}genRoomCode(){return String(Math.floor(1e5+Math.random()*9e5))}_syncClock(e){try{let t=e&&e.headers&&e.headers.get("date");if(t){let n=new Date(t).getTime();Number.isFinite(n)&&n>0&&(this.clockOffsetMs=Date.now()-n)}}catch{}}async _rtdbPut(e,t){if(!this.rtdbUrl)return null;let n=await fetch(`${this.rtdbUrl}/${e}.json`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(this._syncClock(n),!n.ok)throw new Error(`RTDB PUT ${n.status}`);return n.json()}async _rtdbPatch(e,t){if(!this.rtdbUrl)return null;let n=await fetch(`${this.rtdbUrl}/${e}.json`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(this._syncClock(n),!n.ok)throw new Error(`RTDB PATCH ${n.status}`);return n.json()}async _rtdbGet(e){if(!this.rtdbUrl)return null;let t=await fetch(`${this.rtdbUrl}/${e}.json`);return this._syncClock(t),t.ok?t.json():null}async createRoom({hostId:e,hostName:t,kartId:n="formula",trackId:i,mode:s,teamMode:a=!1,entryFee:o,aiCount:c=0}){this.cleanup();let l=this.genRoomCode();this.roomCode=l,this.playerId=e,this.isHost=!0;let h=Date.now();if(this.roomData={code:l,hostId:e,trackId:i,mode:s,teamMode:!!a,entryFee:o,status:"waiting",aiCount:c,createdAt:h,updatedAt:h,players:{[e]:{id:e,name:t,kartId:n,team:"red",ready:!0,isHost:!0,joinedAt:h}}},this.isRtdbReady)try{await this._rtdbPut(`kartRooms/${l}`,this.roomData),this._startPolling()}catch{this.isRtdbReady=!1}return this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData),this.roomData}async joinRoom(e,{playerId:t,playerName:n,kartId:i="formula"}){let s=String(e||"").trim();if(!/^\d{6}$/.test(s))return{ok:!1,error:"\u8ACB\u8F38\u5165 6 \u4F4D\u6578\u623F\u865F"};if(this.cleanup(),this.roomCode=s,this.playerId=t,this.isHost=!1,this.isRtdbReady)try{let o=await this._rtdbGet(`kartRooms/${s}`);if(!o||!o.code)return{ok:!1,error:"\u627E\u4E0D\u5230\u8A72\u623F\u9593\u6216\u5DF2\u7D50\u675F"};let c=o.players||{};if(!c[t]&&Object.keys(c).length>=10)return{ok:!1,error:"\u623F\u9593\u5DF2\u6EFF\uFF08\u4E0A\u9650 10 \u4EBA\uFF09"};let l=0,h=0;Object.values(c).forEach(f=>{f&&f.team==="blue"?h+=1:l+=1});let d=c[t]&&c[t].team||(l<=h?"red":"blue"),m=Date.now(),p={id:t,name:n,kartId:i,team:d,ready:!0,isHost:!1,joinedAt:m};return await this._rtdbPut(`kartRooms/${s}/players/${t}`,p),o.players=o.players||{},o.players[t]=p,this.roomData=o,this._startPolling(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData),{ok:!0,room:this.roomData}}catch{return{ok:!1,error:"\u9023\u7DDA\u5931\u6557\uFF0C\u5DF2\u5207\u63DB\u55AE\u4EBA AI \u6A21\u5F0F"}}let a=Date.now();return this.isHost=!0,this.roomData={code:s,hostId:t,trackId:"coral",mode:"speed",entryFee:0,status:"waiting",aiCount:0,createdAt:a,updatedAt:a,players:{[t]:{id:t,name:n,ready:!0,isHost:!0,joinedAt:a}}},this.onRoomUpdate&&this.onRoomUpdate(this.roomData),{ok:!0,room:this.roomData,fallbackSolo:!0}}async updateRoomConfig(e){if(this.roomData){if(Object.assign(this.roomData,e,{updatedAt:Date.now()}),this.isRtdbReady&&this.roomCode)try{await this._rtdbPatch(`kartRooms/${this.roomCode}`,e)}catch{}this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData)}}async updatePlayerKart(e){if(!(!this.roomData||!this.playerId)){if(this.roomData.players&&this.roomData.players[this.playerId]&&(this.roomData.players[this.playerId].kartId=e),this.isRtdbReady&&this.roomCode)try{await this._rtdbPatch(`kartRooms/${this.roomCode}/players/${this.playerId}`,{kartId:e})}catch{}this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData)}}async updatePlayerTeam(e){if(!this.roomData||!this.playerId)return;let t=e==="blue"?"blue":"red";if(this.roomData.players&&this.roomData.players[this.playerId]&&(this.roomData.players[this.playerId].team=t),this.isRtdbReady&&this.roomCode)try{await this._rtdbPatch(`kartRooms/${this.roomCode}/players/${this.playerId}`,{team:t})}catch{}this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData)}async fillAI(e=9){await this.updateRoomConfig({aiCount:Math.max(0,Math.min(9,e))})}async startRace(){if(this.isRtdbReady&&this.roomCode)try{await this._rtdbPut(`kartRooms/${this.roomCode}/raceState`,null),await this._rtdbPut(`kartRooms/${this.roomCode}/aiState`,null);let e=await this._rtdbPatch(`kartRooms/${this.roomCode}`,{status:"racing",startedAt:{".sv":"timestamp"},updatedAt:Date.now()});this.roomData&&(this.roomData.status="racing",this.roomData.startedAt=e&&typeof e.startedAt=="number"?e.startedAt:Date.now(),this.roomData.updatedAt=Date.now()),this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData);return}catch{}await this.updateRoomConfig({status:"racing",startedAt:Date.now()})}async resetRoomToWaiting(){this.stopRaceSync(),this.roomData&&await this.updateRoomConfig({status:"waiting"})}startRaceSync(e,t){if(this.stopRaceSync(),this.onRemoteRaceUpdate=t,!this.roomCode||!this.playerId)return;this._ssePlayers={},this._sseAi={};let n=!1,i=(c,l,h,d)=>{let m=String(l||"/").replace(/^\/+|\/+$/g,"");if(!m){d&&h&&typeof h=="object"?Object.assign(c,h):(Object.keys(c).forEach(y=>delete c[y]),h&&typeof h=="object"&&Object.assign(c,h));return}let p=m.split("/"),f=p[0];p.length===1?h===null?delete c[f]:d&&h&&typeof h=="object"&&c[f]&&typeof c[f]=="object"?Object.assign(c[f],h):c[f]=h:p.length>=2&&((!c[f]||typeof c[f]!="object")&&(c[f]={}),h===null?delete c[f][p[1]]:c[f][p[1]]=h)},s=(c,l,h)=>{if(typeof EventSource>"u"||!this.isRtdbReady)return null;try{let d=new EventSource(`${this.rtdbUrl}/kartRooms/${this.roomCode}/${c}.json`),m=(p,f)=>{try{let y=JSON.parse(p.data);if(!y||typeof y!="object")return;i(l,y.path,y.data,f),n=!0,this.onRemoteRaceUpdate&&this.onRemoteRaceUpdate(h?{players:null,ai:l}:{players:l,ai:null})}catch{}};return d.addEventListener("put",p=>m(p,!1)),d.addEventListener("patch",p=>m(p,!0)),d.onerror=()=>{n=!1},d}catch{return null}};this.isRtdbReady&&(this._raceEs=s("raceState",this._ssePlayers,!1),this.isHost||(this._aiEs=s("aiState",this._sseAi,!0)));let a=async()=>{if(!this.roomCode||!this.playerId||this._pushBusy)return;let c=e?e():null;if(c){if(this.bc)try{this.bc.postMessage({type:"RACE_STATE",roomCode:this.roomCode,players:{[this.playerId]:c.player},ai:this.isHost&&c.ai?c.ai:null})}catch{}if(this.isRtdbReady){this._pushBusy=!0;try{await this._rtdbPut(`kartRooms/${this.roomCode}/raceState/${this.playerId}`,c.player),this.isHost&&c.ai&&await this._rtdbPut(`kartRooms/${this.roomCode}/aiState`,c.ai)}catch{}finally{this._pushBusy=!1}}}},o=async()=>{if(!(!this.roomCode||!this.isRtdbReady||this._pollBusy||n)){this._pollBusy=!0;try{let[c,l]=await Promise.all([this._rtdbGet(`kartRooms/${this.roomCode}/raceState`),this.isHost?Promise.resolve(null):this._rtdbGet(`kartRooms/${this.roomCode}/aiState`)]);this.onRemoteRaceUpdate&&(c||l)&&this.onRemoteRaceUpdate({players:c||null,ai:l||null})}catch{}finally{this._pollBusy=!1}}};this.raceSyncTimer=setInterval(a,65),this.isRtdbReady&&(this.racePollTimer=setInterval(o,350))}stopRaceSync(){if(this._raceEs){try{this._raceEs.close()}catch{}this._raceEs=null}if(this._aiEs){try{this._aiEs.close()}catch{}this._aiEs=null}this.raceSyncTimer&&(clearInterval(this.raceSyncTimer),this.raceSyncTimer=null),this.racePollTimer&&(clearInterval(this.racePollTimer),this.racePollTimer=null),this.onRemoteRaceUpdate=null,this._pushBusy=!1,this._pollBusy=!1}async leaveRoom(){let e=this.roomCode,t=this.playerId;if(this.isRtdbReady&&e&&t)try{await this._rtdbPut(`kartRooms/${e}/players/${t}`,null)}catch{}this.cleanup()}_broadcastLocal(){if(this.bc&&this.roomData)try{this.bc.postMessage({type:"ROOM_STATE",roomCode:this.roomCode,roomData:this.roomData})}catch{}}_startPolling(){this.pollTimer&&clearInterval(this.pollTimer),!(!this.isRtdbReady||!this.roomCode)&&(this.pollTimer=setInterval(async()=>{if(this.roomCode)try{let e=await this._rtdbGet(`kartRooms/${this.roomCode}`);e&&(this.roomData=e,this.onRoomUpdate&&this.onRoomUpdate(this.roomData))}catch{}},700))}cleanup(){this.stopRaceSync(),this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null),this.roomCode="",this.playerId="",this.isHost=!1,this.roomData=null}};var Yo=class{constructor(){this.ctx=null;try{this.muted=localStorage.getItem("tower_kart_muted")==="1"}catch{this.muted=!1}}ensureCtx(){if(this.muted)return null;if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}setMuted(e){this.muted=!!e;try{localStorage.setItem("tower_kart_muted",this.muted?"1":"0")}catch{}}tone(e,t=.08,n="sine",i=.12,s=0,a=null){let o=this.ensureCtx();if(!o)return;let c=o.currentTime+s,l=o.createOscillator(),h=o.createGain();l.type=n,l.frequency.setValueAtTime(e,c),a!==null&&l.frequency.exponentialRampToValueAtTime(Math.max(20,a),c+t),h.gain.setValueAtTime(i,c),h.gain.exponentialRampToValueAtTime(.001,c+t),l.connect(h),h.connect(o.destination),l.start(c),l.stop(c+t+.02)}countdown(e=!1){e?this.tone(880,.28,"triangle",.18,0,1174):this.tone(440,.14,"sine",.14)}driftTick(){this.tone(240+Math.random()*80,.04,"sawtooth",.03)}miniTurbo(){this.tone(360,.18,"sawtooth",.12,0,720),this.tone(540,.14,"triangle",.1,.03,960)}nitro(){this.tone(280,.35,"sawtooth",.14,0,920),this.tone(420,.35,"triangle",.12,.04,1280)}boostPad(){this.tone(520,.2,"triangle",.14,0,1040)}itemPickup(){this.tone(587,.07,"sine",.12,0),this.tone(880,.12,"sine",.12,.06)}itemUse(){this.tone(660,.1,"triangle",.12,0,440)}hit(){this.tone(180,.25,"sawtooth",.16,0,65)}shieldBlock(){this.tone(740,.12,"sine",.14,0,1100)}lap(){this.tone(523,.1,"triangle",.14,0),this.tone(659,.1,"triangle",.14,.08),this.tone(784,.18,"triangle",.16,.16)}finish(e=1){e===1?[523,659,784,1046].forEach((t,n)=>{this.tone(t,.22,"triangle",.15,n*.09)}):[440,523,659].forEach((t,n)=>{this.tone(t,.18,"sine",.12,n*.1)})}},at=new Yo;(function(){"use strict";function r(x,E=""){try{return localStorage.getItem(x)||E}catch{return E}}function e(x,E){try{localStorage.setItem(x,E)}catch{}}function t(){let x=new Date;return`${String(x.getHours()).padStart(2,"0")}:${String(x.getMinutes()).padStart(2,"0")}`}function n(x){let E=Math.max(0,Math.floor(x)),U=Math.floor(E/6e4),H=Math.floor(E%6e4/1e3),W=Math.floor(E%1e3/10);return`${String(U).padStart(2,"0")}:${String(H).padStart(2,"0")}.${String(W).padStart(2,"0")}`}function i(x){return x===1?"1st":x===2?"2nd":x===3?"3rd":`${x}th`}let s={id:r("tower_guest_id","")||`guest_${Math.random().toString(36).slice(2,8)}`,towerPlayerId:r("tower_active_auth_id",""),isAuthenticated:!1,nickname:"\u9B3C\u5CF6\u8ECA\u624B",coins:500,logs:[],ownedKarts:["formula"]};e("tower_guest_id",s.id);function a(){return s.towerPlayerId?`tower_profile_mirror_v1_${s.towerPlayerId}`:`tower_guest_mirror_v1_${s.id}`}function o(x){let E=Ut(x);return E.price<=0?!0:Array.isArray(s.ownedKarts)&&s.ownedKarts.includes(E.id)}function c(x){let E=new Set(["formula"]);Array.isArray(x)&&x.forEach(U=>{typeof U=="string"&&U.startsWith("kart_")&&E.add(U.slice(5))}),s.ownedKarts=Array.from(E)}function l(){try{let x=r(a(),"");if(x){let E=JSON.parse(x);E.nickname&&(s.nickname=String(E.nickname).slice(0,12)),Number.isFinite(Number(E.coins))&&(s.coins=Math.max(0,Math.round(Number(E.coins)))),Array.isArray(E.logs)&&(s.logs=E.logs.slice(0,30)),Array.isArray(E.ownedKarts)&&(s.ownedKarts=Array.from(new Set(["formula",...E.ownedKarts])))}}catch{}N(),ie()}function h(){e(a(),JSON.stringify({nickname:s.nickname,coins:s.coins,logs:s.logs.slice(0,30),ownedKarts:s.ownedKarts}))}function d(x=!0){h(),N();try{window.parent&&window.parent!==window&&window.parent.postMessage({type:"TOWER_CHILD_PROFILE_SYNC",coins:s.coins,nickname:s.nickname,logs:s.logs,persistCloud:x,fromAuth:s.isAuthenticated,expectedPlayerId:s.towerPlayerId||""},"*")}catch{}}function m(x,E){let U=Math.round(Number(x)||0);s.coins=Math.max(0,s.coins+U),s.logs.unshift({floor:"5F",reason:E,delta:U,time:t()}),s.logs=s.logs.slice(0,30),d(!0)}function p(x){try{if(window.parent&&window.parent!==window)return window.parent.postMessage(x,"*"),!0}catch{}return!1}function f(x="lobby",E="",U=0){p({type:"TOWER_CHILD_PRESENCE_UPDATE",floor:"5F",gameName:"\u9B3C\u5CF6\u5361\u4E01\u8ECA",status:x,roomCode:E,entryFee:U})}let y=10,u={view:"lobby",trackId:"coral",mode:"speed",teamMode:!1,kartId:Ut(r("tower_kart_selected_id","formula")).id,entryFee:0,aiCount:0,autoMiniTurbo:r("tower_kart_auto_mt","0")==="1"},v=new ra,_=null,g=null,T=0,M=0,b={left:!1,right:!1,touchSteer:0,drift:!1,brake:!1};function S(){if(b.touchSteer!==0)return b.touchSteer;let x=0;return b.left&&(x-=1),b.right&&(x+=1),x}let w=x=>document.getElementById(x),L=null;function I(x){let E=w("kartToast");E&&(E.textContent=x,E.classList.add("show"),L&&clearTimeout(L),L=setTimeout(()=>E.classList.remove("show"),2e3))}function N(){let x=w("lobbyCoinValue"),E=w("lobbyNickValue");x&&(x.textContent=String(s.coins)),E&&(E.textContent=s.nickname||"\u9B3C\u5CF6\u8ECA\u624B")}function R(){let x=w("rtdbStatusBadge");x&&(v.isRtdbReady?(x.textContent="\u{1F310} \u96F2\u7AEF\u9023\u7DDA\u623F\u9593\u5C31\u7DD2",x.className="rtdb-badge online"):(x.textContent="\u{1F916} \u55AE\u4EBA / AI \u6A21\u5F0F\uFF08RTDB \u672A\u8A2D\u5B9A\uFF09",x.className="rtdb-badge fallback"))}let O={kart:"kartPickerModal",track:"trackPickerModal",mode:"modePickerModal",bet:"betPickerModal",join:"joinRoomModal"};function V(){let x=Ut(u.kartId),E=kn[u.trackId]||kn.coral;w("summaryKartName")&&(w("summaryKartName").textContent=`${x.icon} ${x.name}`),w("summaryTrackName")&&(w("summaryTrackName").textContent=E.name),w("summaryModeName")&&(u.teamMode?w("summaryModeName").textContent=u.mode==="item"?"\u{1F6E1}\uFE0F\u{1F381} \u7D44\u968A\u9053\u5177":"\u{1F534}\u{1F535} \u7D44\u968A\u7AF6\u901F":w("summaryModeName").textContent=u.mode==="item"?"\u{1F381} \u500B\u4EBA\u9053\u5177":"\u{1F3C1} \u500B\u4EBA\u7AF6\u901F"),w("summaryFeeName")&&(w("summaryFeeName").textContent=u.entryFee>0?`\u{1FA99} ${u.entryFee}`:"\u514D\u8CBB\u7DF4\u8ECA")}function Y(x){if((x==="track"||x==="mode"||x==="bet")&&v.roomData&&!v.isHost){I("\u26A0\uFE0F \u50C5\u623F\u4E3B\u53EF\u8ABF\u6574\u8CFD\u9053\u3001\u6A21\u5F0F\u8207\u8CED\u91D1");return}let E=O[x];if(!E)return;let U=w(E);U&&(U.classList.add("open"),x==="track"&&requestAnimationFrame(()=>qn()))}function ce(x){if(!x){Object.values(O).forEach(U=>w(U)?.classList.remove("open"));return}let E=O[x];E&&w(E)?.classList.remove("open")}function z(){document.querySelectorAll("[data-track]").forEach(E=>{E.classList.toggle("active",E.getAttribute("data-track")===u.trackId)}),document.querySelectorAll("[data-mode]").forEach(E=>{let U=E.getAttribute("data-mode"),H=E.getAttribute("data-team")==="true";E.classList.toggle("active",U===u.mode&&H===u.teamMode)});let x=[0,50,200].includes(u.entryFee);document.querySelectorAll("[data-fee]").forEach(E=>{let U=E.getAttribute("data-fee");U==="custom"?(E.classList.toggle("active",!x),E.textContent=x?"\u270F\uFE0F \u81EA\u8A02":`\u270F\uFE0F \u81EA\u8A02 (${u.entryFee}\u{1FA99})`):E.classList.toggle("active",Number(U)===u.entryFee)})}let B=new Map,j=null,G=null,Z=null;function pe(x,E,U){let H=Ut(x),W=E!==void 0?E:H.color,Q=U!==void 0?U:H.accent,ue=`${H.id}_${W}_${Q}`;if(B.has(ue))return B.get(ue);try{if(!j){let fe=document.createElement("canvas");fe.width=240,fe.height=144,j=new Vn({canvas:fe,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),j.setPixelRatio(1),j.setSize(240,144,!1),j.setClearColor(0,0),G=new hi,G.add(new Nr(16777215,.98));let ye=new pn(14742270,1.5);ye.position.set(4,7,5),G.add(ye);let Se=new pn(3718648,.9);Se.position.set(-5,3,-4),G.add(Se),Z=new _t(34,240/144,.1,40),Z.position.set(0,1.45,3.55),Z.lookAt(0,.45,0)}let ee=Hr(H.id,W,Q),oe=ee&&ee.root?ee.root:ee;oe.rotation.y=Math.PI*.25,G.add(oe),j.clear(),j.render(G,Z);let me=j.domElement.toDataURL("image/png");return G.remove(oe),B.set(ue,me),me}catch{return B.set(ue,""),""}}function D(x,E,U){let H=pe(x.id,E,U);return H?`<img class="paddock-kart-img" src="${H}" alt="${Ke(x.name)}" />`:`<span class="paddock-kart-ico">${x.icon}</span>`}function C(){if(!v.roomData){w("roomCodeDisplay")&&(w("roomCodeDisplay").textContent="------"),w("roomCountBadge")&&(w("roomCountBadge").textContent="\u958B\u623F\u4E2D..."),V();return}let x=v.roomData;x.trackId&&kn[x.trackId]&&(u.trackId=x.trackId),x.mode&&(u.mode=x.mode==="item"?"item":"speed"),x.teamMode!==void 0&&(u.teamMode=!!x.teamMode),x.entryFee!==void 0&&(u.entryFee=Number(x.entryFee)||0),x.aiCount!==void 0&&(u.aiCount=Math.max(0,Math.min(y-1,Number(x.aiCount)||0))),z(),V(),w("roomCodeDisplay")&&(w("roomCodeDisplay").textContent=x.code);let E=s.towerPlayerId||s.id,U=w("roomPlayersList"),H=Object.values(x.players||{}).sort((Be,Re)=>{let Le=Number(Be.joinedAt||0)-Number(Re.joinedAt||0);return Le!==0?Le:String(Be.id||"").localeCompare(String(Re.id||""))}),W=Math.max(0,Math.min(y-H.length,Number(x.aiCount)||0)),Q=Math.min(y,H.length+W),ue=w("roomCountBadge");ue&&(ue.textContent=u.teamMode?`\u7D05\u85CD\u7D44\u968A \xB7 \u771F\u4EBA ${H.length} \xB7 AI ${W} \xB7 \u9EDE\u81EA\u5DF1\u5E2D\u4F4D\u63DB\u968A`:`\u771F\u4EBA ${H.length} \xB7 AI ${W} \xB7 \u5171 ${Q}/${y} \u5E2D`);let ee=0,oe=0,me=H.slice(0,y).map((Be,Re)=>{let Le=Be.team==="blue"?"blue":Be.team==="red"||Re%2===0?"red":"blue";return Le==="blue"?oe+=1:ee+=1,Le}),fe=1,ye=H.slice(0,y).map((Be,Re)=>{let Le=Ut(Be.kartId||"formula"),qe=String(Be.id)===String(E),je=me[Re],Ie=u.teamMode?` team-${je}`:"",Pe=u.teamMode?`<span class="slot-tag team-${je}">${je==="red"?"\u{1F534} \u7D05\u968A":"\u{1F535} \u85CD\u968A"}</span>`:Be.isHost?'<span class="slot-tag host">\u{1F451} \u623F\u4E3B</span>':'<span class="slot-tag ready">\u2705 \u5C31\u7DD2</span>',He=u.teamMode&&qe?' onclick="KartApp.toggleMyTeam()" style="cursor:pointer;" title="\u9EDE\u64CA\u5207\u63DB\u7D05/\u85CD\u968A"':"";return`
        <div class="paddock-card player${qe?" is-me":""}${Ie}"${He}>
          <div class="paddock-top">
            <span class="seat-num">P${fe++}</span>
            ${Pe}
          </div>
          <div class="paddock-kart">
            ${D(Le)}
            <span class="paddock-kart-name">${Le.name}</span>
          </div>
          <div class="paddock-driver">${qe?"\u2B50 ":""}${Ke(Be.name||"\u9B3C\u5CF6\u8ECA\u624B")}</div>
        </div>
      `}).join("");for(let Be=0;Be<W;Be++){let Re=yi[Be%yi.length],Le=Ut(Re.kartId),qe="red";ee<=oe?(qe="red",ee+=1):(qe="blue",oe+=1);let je=u.teamMode?` team-${qe}`:"",Ie=u.teamMode?`<span class="slot-tag team-${qe}">${qe==="red"?"\u{1F534} \u7D05\u968AAI":"\u{1F535} \u85CD\u968AAI"}</span>`:'<span class="slot-tag ai">\u{1F916} AI</span>';ye+=`
        <div class="paddock-card ai${je}">
          <div class="paddock-top">
            <span class="seat-num">P${fe++}</span>
            ${Ie}
          </div>
          <div class="paddock-kart">
            ${D(Le,Re.color,Re.accent)}
            <span class="paddock-kart-name">${Le.name}</span>
          </div>
          <div class="paddock-driver">${Ke(Re.name)}</div>
        </div>
      `}for(;fe<=y;)ye+=`
        <button type="button" class="paddock-card empty" onclick="KartApp.openInviteModal()">
          <span class="seat-num">P${fe++}</span>
          <span>\uFF0B \u9080\u8ACB\u5CF6\u53CB</span>
        </button>
      `;U.innerHTML=ye;let Se=w("btnFillAI"),we=w("btnStartRoomRace"),ke=w("roomGuestWaitHint");Se&&(Se.style.display=v.isHost?"":"none"),we&&(we.style.display=v.isHost?"":"none"),ke&&(ke.style.display=v.isHost?"none":"")}v.onRoomUpdate=x=>{C();let E=Number(x&&x.startedAt)||0;x&&x.status==="racing"&&u.view!=="race"&&E>M&&(M=E,qt({trackId:x.trackId||u.trackId,mode:x.mode||u.mode,teamMode:!!x.teamMode,entryFee:Number(x.entryFee)||0,aiCount:Number(x.aiCount)||0,roomCode:x.code,startedAt:E}))};function q(){v.roomData&&v.isHost&&v.updateRoomConfig({trackId:u.trackId,mode:u.mode,teamMode:u.teamMode,entryFee:u.entryFee,aiCount:u.aiCount})}function re(x){u.trackId=kn[x]?x:"coral",z(),V(),q(),ce("track")}function F(x,E=!1){u.mode=x==="item"?"item":"speed",u.teamMode=!!E,z(),V(),q(),ce("mode")}function te(){if(!u.teamMode||!v.roomData)return;let x=s.towerPlayerId||s.id,E=v.roomData.players&&v.roomData.players[x],H=(E&&E.team==="blue"?"blue":"red")==="red"?"blue":"red";v.updatePlayerTeam(H),I(H==="red"?"\u{1F534} \u5DF2\u5207\u63DB\u81F3\u7D05\u968A":"\u{1F535} \u5DF2\u5207\u63DB\u81F3\u85CD\u968A")}function k(x){let E=Math.max(0,Math.round(Number(x)||0));return E>0&&s.coins<E?(I(`\u26A0\uFE0F \u7A7A\u5CF6\u91D1\u5E63\u4E0D\u8DB3\uFF08\u9700\u8981 ${E} \u{1FA99}\uFF0C\u76EE\u524D ${s.coins} \u{1FA99}\uFF09`),!1):(u.entryFee=E,z(),V(),q(),!0)}function X(){if(v.roomData&&!v.isHost){I("\u26A0\uFE0F \u50C5\u623F\u4E3B\u53EF\u8ABF\u6574\u8CFD\u9053\u3001\u6A21\u5F0F\u8207\u8CED\u91D1");return}let x=w("customFeeModal"),E=w("customFeeInput");E&&(E.value=u.entryFee>0?String(u.entryFee):"100",setTimeout(()=>E.focus(),60)),x&&x.classList.add("open")}function $(){let x=w("customFeeInput"),E=Number(x?.value);if(!Number.isFinite(E)||E<0||!Number.isInteger(E)){I("\u26A0\uFE0F \u8ACB\u8F38\u5165\u6709\u6548\u7684\u6574\u6578\u91D1\u984D\uFF080 \u4EE5\u4E0A\uFF09");return}k(E)&&(w("customFeeModal")?.classList.remove("open"),ce("bet"),I(`\u{1FA99} \u5DF2\u8A2D\u5B9A\u81EA\u8A02\u5E95\u6CE8\uFF1A${E} \u{1FA99}`))}function ne(x){u.aiCount=Math.max(0,Math.min(y-1,Number(x)||0)),z(),V(),q()}function ie(){o(u.kartId)||(u.kartId="formula",e("tower_kart_selected_id","formula")),document.querySelectorAll("[data-kart]").forEach(x=>{let E=x.getAttribute("data-kart"),U=Ut(E),H=o(E),W=H&&E===u.kartId;x.classList.toggle("active",W),x.classList.toggle("locked",!H);let Q=x.querySelector(".kart-price-badge");Q||(Q=document.createElement("div"),Q.className="kart-price-badge",x.appendChild(Q)),H?W?(Q.textContent="\u2705 \u99D5\u99DB\u4E2D",Q.className="kart-price-badge equipped"):(Q.textContent="\u5DF2\u64C1\u6709",Q.className="kart-price-badge owned"):(Q.textContent=`\u{1F512} \u{1F4B0}${U.price.toLocaleString()}`,Q.className="kart-price-badge locked")}),lr(u.kartId)}function P(x){let E=Ut(x);if(!o(E.id)){if(s.coins<E.price){I(`\u26A0\uFE0F \u7A7A\u5CF6\u91D1\u5E63\u4E0D\u8DB3\uFF08\u89E3\u9396\u300C${E.name}\u300D\u9700\u8981 \u{1F4B0}${E.price.toLocaleString()}\uFF0C\u76EE\u524D \u{1F4B0}${s.coins.toLocaleString()}\uFF09`);return}if(!window.confirm(`\u662F\u5426\u82B1\u8CBB \u{1F4B0}${E.price.toLocaleString()} \u8CFC\u8CB7\u300C${E.icon} ${E.name}\u300D\uFF1F`))return;!!(window.parent&&window.parent!==window)?(window.parent.postMessage({type:"TOWER_UNLOCK_KART",kartId:E.id,price:E.price,name:E.name},"*"),s.coins=Math.max(0,s.coins-E.price),s.ownedKarts=Array.from(new Set([...s.ownedKarts,E.id])),u.kartId=E.id,e("tower_kart_selected_id",u.kartId),h(),N(),ie(),V(),v.roomData&&v.updatePlayerKart(u.kartId),I(`\u{1F389} \u5DF2\u8CFC\u8CB7\u4E26\u88DD\u5099\u300C${E.icon} ${E.name}\u300D\uFF01`)):(m(-E.price,`\u8CFC\u8CB7\u5361\u4E01\u8ECA\uFF1A${E.name}`),s.ownedKarts=Array.from(new Set([...s.ownedKarts,E.id])),u.kartId=E.id,e("tower_kart_selected_id",u.kartId),h(),ie(),V(),v.roomData&&v.updatePlayerKart(u.kartId),I(`\u{1F389} \u5DF2\u8CFC\u8CB7\u4E26\u88DD\u5099\u300C${E.icon} ${E.name}\u300D\uFF01`)),ce("kart");return}u.kartId=E.id,e("tower_kart_selected_id",u.kartId),ie(),V(),v.roomData&&v.updatePlayerKart(u.kartId),ce("kart")}function le(x){return x>0&&s.coins<x?(I(`\u26A0\uFE0F \u7A7A\u5CF6\u91D1\u5E63\u4E0D\u8DB3\uFF08\u8CFD\u9053\u5E95\u6CE8\u9700\u8981 ${x} \u{1FA99}\uFF0C\u76EE\u524D ${s.coins} \u{1FA99}\uFF09`),!1):!0}function K(){if(!o(u.kartId)){I("\u26A0\uFE0F \u8ACB\u5148\u89E3\u9396\u6216\u9078\u64C7\u5DF2\u64C1\u6709\u7684\u8ECA\u8F1B\uFF01");return}le(u.entryFee)&&qt({trackId:u.trackId,mode:u.mode,teamMode:u.teamMode,entryFee:u.entryFee,aiCount:u.aiCount})}let J=null;async function de(x=!1){if(!o(u.kartId))if(x)u.kartId="starter";else{I("\u26A0\uFE0F \u8ACB\u5148\u89E3\u9396\u6216\u9078\u64C7\u5DF2\u64C1\u6709\u7684\u8ECA\u8F1B\uFF01");return}if(!le(u.entryFee))if(x)u.entryFee=0;else return;v.roomData&&await v.leaveRoom();let E=s.towerPlayerId||s.id;await v.createRoom({hostId:E,hostName:s.nickname||"\u9B3C\u5CF6\u8ECA\u624B",kartId:u.kartId,trackId:u.trackId,mode:u.mode,teamMode:u.teamMode,entryFee:u.entryFee,aiCount:u.aiCount}),f("waiting",v.roomCode,u.entryFee),x||I(`\u{1F388} \u5DF2\u958B\u555F\u6D6E\u7A7A\u5CF6\u8CFD\u9053\u623F ${v.roomCode}`)}async function ve(){return v.roomData||J||(J=de(!0).finally(()=>{J=null})),J}async function _e(x){let E=String(x||w("joinCodeInput")?.value||"").trim();if(!E)return;u.view==="race"&&Mi(),v.roomCode&&v.roomCode!==E&&await v.leaveRoom();let U=s.towerPlayerId||s.id,H=await v.joinRoom(E,{playerId:U,playerName:s.nickname||"\u9B3C\u5CF6\u8ECA\u624B",kartId:u.kartId});if(!H.ok){I(`\u26A0\uFE0F ${H.error}`);return}ce("join"),w("joinCodeInput")&&(w("joinCodeInput").value=""),H.fallbackSolo?I(`\u{1F916} \u5DF2\u958B\u555F\u672C\u6A5F AI \u7DF4\u8ECA\u623F ${E}`):I(`\u{1F388} \u5DF2\u767B\u5CF6\u52A0\u5165\u8CFD\u9053\u623F ${E}`)}async function Me(){await v.leaveRoom(),C(),f("lobby","",0)}function De(){let x=v.roomCode||w("roomCodeDisplay")?.textContent||"";if(!(!x||x==="000000"))try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(x);else{let E=document.createElement("textarea");E.value=x,document.body.appendChild(E),E.select(),document.execCommand("copy"),E.remove()}I(`\u{1F4CB} \u5DF2\u8907\u88FD\u623F\u865F ${x}\uFF01\u5FEB\u50B3\u7D66\u597D\u53CB\u5427`)}catch{I(`\u{1F388} \u623F\u865F\uFF1A${x}`)}}let xe=[],Ee=new Map,Oe=null;function Ke(x){return String(x??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ae(){let x=w("inviteModal"),E=w("kartInviteFriendsContainer"),U=w("kartInviteRoomCode");if(U&&(U.textContent=v.roomCode||"------"),x&&x.classList.add("open"),!!E){if(!s.isAuthenticated){E.innerHTML=`
        <div style="font-size:0.84rem;color:#fde68a;background:rgba(245,158,11,0.14);border:1px solid rgba(251,191,36,0.4);border-radius:12px;padding:12px;line-height:1.55;">
          <p style="margin:0 0 8px;">\u{1F512} \u767B\u5165\u300C\u7A7A\u5CF6\u901A\u884C\u8B49\u300D\u5F8C\uFF0C\u5373\u53EF\u76F4\u63A5\u5411\u7DDA\u4E0A\u5CF6\u53CB\u767C\u9001\u300C\u{1F388} \u79D2\u767B\u5CF6\u300D\u5373\u6642\u5C0D\u6230\u9080\u8ACB\uFF01</p>
          <p style="margin:0;color:#cbd5e1;font-size:0.78rem;">\uFF08\u65C5\u4EBA\u8A2A\u5BA2\u4ECD\u53EF\u9EDE\u4E0A\u65B9\u300C\u{1F4CB} \u8907\u88FD\u623F\u865F\u300D\u50B3\u7D66\u670B\u53CB\u8F38\u5165\u52A0\u5165\uFF09</p>
        </div>`;return}E.innerHTML='<div style="font-size:0.84rem;color:#94a3b8;text-align:center;padding:14px;">\u8F09\u5165\u7A7A\u5CF6\u597D\u53CB\u4E2D...</div>',p({type:"TOWER_REQUEST_FRIENDS_STATUS"})||(E.innerHTML='<div style="font-size:0.84rem;color:#cbd5e1;text-align:center;padding:14px;">\u8ACB\u5F9E\u300C\u{1F388} \u904A\u6232\u4E16\u754C\u5927\u6A13\u300D\u9032\u5165 5F \u9B3C\u5CF6\u5361\u4E01\u8ECA\u4EE5\u8B80\u53D6\u7A7A\u5CF6\u597D\u53CB\u5217\u8868\uFF0C\u6216\u76F4\u63A5\u8907\u88FD\u4E0A\u65B9 6 \u78BC\u623F\u865F\u50B3\u7D66\u670B\u53CB\uFF01</div>')}}function Xe(){w("inviteModal")?.classList.remove("open")}function Fe(){let x=w("kartInviteFriendsContainer");if(!x||!s.isAuthenticated)return;if(!xe.length){x.innerHTML='<div style="font-size:0.84rem;color:#cbd5e1;text-align:center;padding:14px;">\u76EE\u524D\u5C1A\u7121\u7A7A\u5CF6\u597D\u53CB\uFF01\u53EF\u56DE\u300C\u{1F388} \u7A7A\u5CF6\u5EE3\u5834 \u2192 \u{1F465} \u597D\u53CB\u300D\u65B0\u589E\u3002</div>';return}let E=Date.now(),U=xe.slice().sort((ue,ee)=>{let oe=ue.presence&&ue.presence.status!=="offline"&&E-Number(ue.presence.updatedAt||0)<75e3;return(ee.presence&&ee.presence.status!=="offline"&&E-Number(ee.presence.updatedAt||0)<75e3?1:0)-(oe?1:0)}),H=!1,W=`
      <div style="display:flex;align-items:center;justify-content:space-between;font-size:0.74rem;color:#94a3b8;padding:0 2px 4px;">
        <span>\u9EDE\u64CA\u300C\u{1F388} \u9080\u8ACB\u767B\u5CF6\u300D\uFF0C\u5C0D\u65B9\u756B\u9762\u5C07\u7ACB\u5373\u98C4\u51FA\u901A\u77E5</span>
        <button type="button" style="border:none;background:transparent;color:#38bdf8;font-weight:800;font-size:0.76rem;cursor:pointer;" onclick="KartApp.openInviteModal()">\u{1F504} \u91CD\u65B0\u6574\u7406</button>
      </div>`,Q=U.map(ue=>{let ee=String(ue.accountId||"").trim(),oe=ue.nickname||ee,me=ue.presence||{},fe=!!(me&&me.status!=="offline"&&me.updatedAt&&E-Number(me.updatedAt)<75e3),ye=fe&&me.status==="waiting"&&String(me.roomCode||"")===String(v.roomCode||""),Se=me.floor==="5F"?"\u9B3C\u5CF6\u5361\u4E01\u8ECA":me.floor==="4F"?"\u6578\u7368\u53E4\u5CF6":me.floor==="3F"?"\u9F8D\u9580\u7A7A\u5CF6":me.floor==="2F"?"\u62C9\u5BC6\u6D6E\u7A7A\u5CF6":me.floor==="1F"?"\u6C42\u751F\u71DF\u5730":"\u7A7A\u5CF6\u5EE3\u5834",we=fe?ye?`\u{1F7E2} \u5DF2\u5728\u672C\u8CFD\u9053\u623F (${v.roomCode})`:me.status==="playing"?`\u{1F3AE} ${Se} \u5C0D\u6230\u9032\u884C\u4E2D`:me.status==="waiting"&&me.roomCode?`\u{1F7E2} ${Se} \u7B49\u5F85\u5BA4 (\u623F\u865F ${me.roomCode})`:`\u{1F7E2} \u6F2B\u904A\u65BC ${me.gameName==="\u904A\u6232\u4E16\u754C\u5927\u6A13"?"\u7A7A\u5CF6\u5EE3\u5834":me.gameName||Se}`:"\u26AB \u96E2\u7DDA\uFF08\u4ECD\u53EF\u634E\u51FA\u9080\u8ACB\uFF09",ke=`${v.roomCode}_${ee}`,Be=Number(Ee.get(ke)||0),Re=Be>0?8e3-(E-Be):0,Le=Re>0,qe=Be>0;Le&&(H=!0);let je="";return ye?je='<button type="button" class="btn-secondary btn-xs" disabled>\u{1F3DD}\uFE0F \u540C\u623F\u4E2D</button>':Le?je=`<button type="button" class="btn-secondary btn-xs" style="color:#34d399;border-color:rgba(52,211,153,0.45);" disabled>\u2705 \u5DF2\u9001\u51FA (${Math.ceil(Re/1e3)}s)</button>`:qe?je=`<button type="button" class="btn-invite btn-xs" style="background:linear-gradient(135deg,#f59e0b,#eab308);color:#1e293b;" onclick="KartApp.inviteFriend('${Ke(ee)}', '${Ke(oe)}')">\u{1F501} \u518D\u6B21\u53EC\u559A</button>`:je=`<button type="button" class="btn-invite btn-xs" onclick="KartApp.inviteFriend('${Ke(ee)}', '${Ke(oe)}')">\u{1F388} \u9080\u8ACB\u767B\u5CF6</button>`,`
        <div class="friend-invite-row">
          <div style="min-width:0;">
            <div style="font-weight:800;font-size:0.86rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ke(oe)} <small style="color:#94a3b8;">(${Ke(ee)})</small></div>
            <div style="font-size:0.74rem;color:${fe?"#6ee7b7":"#94a3b8"};">${Ke(we)}</div>
          </div>
          ${je}
        </div>
      `}).join("");x.innerHTML=W+Q,H&&!Oe&&(Oe=setTimeout(()=>{Oe=null,w("inviteModal")?.classList.contains("open")&&Fe()},1e3))}function _i(x,E){if(!v.roomCode)return;let U=`${v.roomCode}_${x}`,H=Number(Ee.get(U)||0),W=H>0;H>0&&Date.now()-H<8e3||(Ee.set(U,Date.now()),Fe(),p({type:"TOWER_SEND_ROOM_INVITE",targetId:x,floor:"5F",gameName:"\u9B3C\u5CF6\u5361\u4E01\u8ECA",roomCode:v.roomCode,entryFee:Number(v.roomData?.entryFee)||0}),I(W?`\u{1F501} \u5DF2\u518D\u6B21\u53EC\u559A\u300C${E}\u300D\u964D\u843D\u623F\u865F ${v.roomCode}\uFF01`:`\u{1F388} \u5DF2\u53EC\u559A\u300C${E}\u300D\u964D\u843D\u623F\u865F ${v.roomCode}\uFF01`))}function qt({trackId:x,mode:E,teamMode:U=!1,entryFee:H,aiCount:W,roomCode:Q="",startedAt:ue=0}){if(H>0){if(!le(H))return;m(-H,`\u9B3C\u5CF6\u5361\u4E01\u8ECA\u5831\u540D\u8CBB (${kn[x]?.name||x})`)}Ei=!1,jn(),at.ensureCtx(),u.view="race",w("lobbyView").classList.remove("active"),w("raceView").classList.add("active"),w("finishModal").classList.remove("open"),w("settingsModal").classList.remove("open"),f("playing",Q,H);let ee=w("kartCanvas");_||(_=new ia(ee),window.addEventListener("resize",()=>_&&_.resize())),_.resize();let oe=ko(x);_.buildTrackScene(oe,E);let me=s.towerPlayerId||s.id,fe=Q&&v.roomData&&v.roomData.players?Object.values(v.roomData.players).sort((Pe,He)=>{let ot=Number(Pe.joinedAt||0)-Number(He.joinedAt||0);return ot!==0?ot:String(Pe.id||"").localeCompare(String(He.id||""))}):null,ye=[],Se=null,we=0,ke=0;if(fe&&fe.length>0){let Pe=fe.slice(0,y),He=Math.max(0,Math.min(y-Pe.length,Number(W)||0)),ot=Math.min(y,Pe.length+He);Pe.forEach((vt,Ne)=>{let We=String(vt.id)===String(me),xt=Ut(We?o(u.kartId)?u.kartId:"formula":vt.kartId||"formula"),Ft=oe.getStartTransform(Ne,ot),vn=null;U&&(vn=vt.team==="blue"?"blue":vt.team==="red"||Ne%2===0?"red":"blue",vn==="blue"?ke+=1:we+=1);let It=Or({id:We?me:String(vt.id),name:vt.name||"\u9B3C\u5CF6\u8ECA\u624B",kartId:xt.id,isPlayer:We,isAI:!1,color:xt.color,accentColor:xt.accent,startTransform:Ft,skill:1,mode:E,team:vn});It.isRemote=!We,It.isRemote?(It._netPos=It.pos.clone(),It._netYaw=It.yaw,It._netSteer=0):Se=It,ye.push(It)});for(let vt=0;vt<He;vt++){let Ne=yi[vt%yi.length],We=oe.getStartTransform(Pe.length+vt,ot),xt=null;U&&(we<=ke?(xt="red",we+=1):(xt="blue",ke+=1));let Ft=Or({id:Ne.id,name:Ne.name,kartId:Ne.kartId,isPlayer:!1,isAI:!0,color:Ne.color,accentColor:Ne.accent,startTransform:We,skill:Ne.skill,mode:E,team:xt});Ft._laneOffset=Ne.lane,Ft._netPos=Ft.pos.clone(),Ft._netYaw=Ft.yaw,ye.push(Ft)}}if(!Se){let Pe=Math.max(0,Math.min(y-1,Number(W)||0)),He=1+Pe,ot=Ut(o(u.kartId)?u.kartId:"formula"),vt=oe.getStartTransform(0,He),Ne=U?"red":null;U&&(we+=1),Se=Or({id:"player",name:s.nickname||"\u9B3C\u5CF6\u8ECA\u624B",kartId:ot.id,isPlayer:!0,isAI:!1,color:ot.color,accentColor:ot.accent,startTransform:vt,skill:1,mode:E,team:Ne}),ye.push(Se);for(let We=0;We<Pe;We++){let xt=yi[We%yi.length],Ft=oe.getStartTransform(We+1,He),vn=null;U&&(we<=ke?(vn="red",we+=1):(vn="blue",ke+=1));let It=Or({id:xt.id,name:xt.name,kartId:xt.kartId,isPlayer:!1,isAI:!0,color:xt.color,accentColor:xt.accent,startTransform:Ft,skill:xt.skill,mode:E,team:vn});It._laneOffset=xt.lane,ye.push(It)}}let Be=Zc(),Re=Date.now()-(v.clockOffsetMs||0),Le=Q&&ue>0?ue+4e3:0,qe=Le>0?Math.max(.5,(Le-Re)/1e3):3.2;if(g={track:oe,mode:E,teamMode:!!U,teamGauge:{red:0,blue:0},entryFee:H,roomCode:Q,goAt:Le,karts:ye,playerKart:Se,itemMgr:Be,hasRemoteAi:!1,countdown:qe,lastBeep:Math.ceil(qe)+1,started:!1,finished:!1,elapsedMs:0,lastFrameMs:performance.now(),sparkAudioCd:0},Q&&v.roomCode){let Pe=He=>({x:Math.round(He.pos.x*100)/100,y:Math.round(He.pos.y*100)/100,z:Math.round(He.pos.z*100)/100,yaw:Math.round(He.yaw*1e3)/1e3,spd:Math.round(He.speed*100)/100,str:Math.round(He.wheelSteer*100)/100,drf:He.isDrifting?He.driftDir||1:0,nt:Math.round((He.nitroTimer||0)*100)/100,itn:He.isTeamNitro?1:0,sp:Math.round((He.spinTimer||0)*100)/100,sh:Math.round((He.shieldTimer||0)*100)/100,bb:Math.round((He.bubbleTimer||0)*100)/100,lap:He.lap,prog:Math.round((He.totalProgress||0)*1e3)/1e3,fin:He.finished?1:0,ft:Math.round(He.finishTimeMs||0),t:Date.now()});v.startRaceSync(()=>{if(!g||u.view!=="race")return null;let He={};if(v.isHost)for(let ot of g.karts)ot.isAI&&(He[ot.id]=Pe(ot));return{player:Pe(g.playerKart),ai:v.isHost&&Object.keys(He).length>0?He:null}},({players:He,ai:ot})=>{if(!g||u.view!=="race")return;let vt=(Ne,We)=>{We&&(Ne._netPos&&Ne._netPos.set(Number(We.x)||0,Number(We.y)||0,Number(We.z)||0),Ne._netYaw=Number(We.yaw)||0,Ne._netSteer=Number(We.str)||0,Ne.speed=Number(We.spd)||0,Ne.isDrifting=!!We.drf,Ne.driftDir=Number(We.drf)||0,Ne.nitroTimer=Number(We.nt)||0,Ne.isTeamNitro=!!We.itn,Ne.spinTimer=Number(We.sp)||0,Ne.shieldTimer=Number(We.sh)||0,Ne.bubbleTimer=Number(We.bb)||0,Ne.lap=Number(We.lap)||1,Ne.totalProgress=Number(We.prog)||0,Ne.finished=!!We.fin,Ne.finishTimeMs=Number(We.ft)||0,Ne._netLastRxAt=performance.now(),Ne._hasNetData=!0)};if(He)for(let Ne of g.karts)Ne.isRemote&&He[Ne.id]&&vt(Ne,He[Ne.id]);if(ot&&!v.isHost){let Ne=!1;for(let We of g.karts)We.isAI&&ot[We.id]&&(vt(We,ot[We.id]),Ne=!0);Ne&&(g.hasRemoteAi=!0)}})}else v.stopRaceSync();let je=Math.sin(Se.yaw),Ie=Math.cos(Se.yaw);_.camPos.set(Se.pos.x-je*8,Se.pos.y+4,Se.pos.z-Ie*8),_.camLook.set(Se.pos.x+je*5,Se.pos.y+1,Se.pos.z+Ie*5),se(E,U),T&&cancelAnimationFrame(T),T=requestAnimationFrame(fn)}function sn(x,E,U){if(x==="teamDriftCharge"&&g&&g.teamMode&&g.mode==="speed"&&E&&E.team){let H=E.team;if(g.teamGauge[H]=(g.teamGauge[H]||0)+(Number(U)||0),g.teamGauge[H]>=100){g.teamGauge[H]-=100;for(let W of g.karts){if(W.team!==H)continue;W.nitroQueue||(W.nitroQueue=[]);let Q=W.nitroQueue.indexOf("normal");Q!==-1?W.nitroQueue[Q]="team":W.nitroQueue.length<2?W.nitroQueue.push("team"):W.nitroQueue[0]="team",W.nitroSlots=W.nitroQueue.length}g.playerKart&&g.playerKart.team===H&&(at.itemPickup(),I("\u{1F499} \u7D44\u968A\u96C6\u6C23\u5B8C\u6210\uFF01\u7372\u5F97\u85CD\u6C23 N2O\uFF01"))}return}if(!(!E||!E.isPlayer))if(x==="miniTurbo")at.miniTurbo(),I("\u26A1 \u5C0F\u5674\u767C\u52D5\uFF01");else if(x==="miniTurboReady")I("\u26A1 \u9EDE\u64CA\u5C0F\u5674\u52A0\u901F\uFF01");else if(x==="nitroEarned")at.itemPickup(),I("\u{1F525} \u7372\u5F97\u6C2E\u6C23\uFF01");else if(x==="nitro")at.nitro();else if(x==="boostPad")at.boostPad();else if(x==="itemPickup"){at.itemPickup();let H=jo[U];H&&I(`${H.icon} \u7372\u5F97 ${H.name}`)}else x==="shield"?(at.shieldBlock(),I("\u{1F6E1}\uFE0F \u8B77\u76FE\u958B\u555F\uFF01")):x==="shieldBlock"?(at.shieldBlock(),I("\u{1F6E1}\uFE0F \u8B77\u76FE\u64CB\u4E0B\u653B\u64CA\uFF01")):x==="hit"?(at.hit(),I("\u{1F4A5} \u906D\u5230\u653B\u64CA\u6253\u6ED1\uFF01")):x==="bubbleHit"?(at.hit(),I("\u{1FAE7} \u88AB\u6C34\u6CE1\u56F0\u4F4F\u4E86\uFF01")):x==="lap"?(at.lap(),I(`\u{1F3C1} \u9032\u5165\u7B2C ${E.lap} \u5708\uFF01`)):x==="finish"&&Rt()}function wt(x,E){if(x.finished&&E.finished){let U=Number(x.finishTimeMs)||1/0,H=Number(E.finishTimeMs)||1/0;if(U!==H)return U-H}return x.finished!==E.finished?x.finished?-1:1:E.totalProgress-x.totalProgress}function Rt(){if(!g||g.finished)return;g.finished=!0;let x=[...g.karts].sort(wt);x.forEach((we,ke)=>{we.rank=ke+1});let E=g.playerKart.rank;at.finish(E);let U=g.entryFee,H=g.karts.length,W=U*H,Q=0,ue=0,ee=we=>U>0?we===1?Q:we===2?ue:0:we===1?30:we===2?15:we===3?10:5;U>0&&(ue=Math.floor(W*.3),Q=W-ue);let oe=ee(E);oe>0&&m(oe,`\u9B3C\u5CF6\u5361\u4E01\u8ECA\u7B2C ${E} \u540D\u734E\u52F5`);let me=w("finishTitle"),fe=w("finishSubtitle"),ye=w("finishRankList");if(g.teamMode){let we=[10,8,6,5,4,3,2,1,0,0],ke=0,Be=0;x.forEach((je,Ie)=>{let Pe=we[Ie]||0;je.team==="blue"?Be+=Pe:ke+=Pe});let Re=ke===Be?x[0]?.team||"red":ke>Be?"red":"blue",qe=(g.playerKart.team||"red")===Re;me.textContent=Re==="red"?"\u{1F3C6} \u7D05\u968A\u52DD\u5229\uFF01":"\u{1F3C6} \u85CD\u968A\u52DD\u5229\uFF01",fe.textContent=`\u7D05\u968A ${ke} \u5206 vs \u85CD\u968A ${Be} \u5206 \xB7 ${qe?"\u4F60\u6240\u5C6C\u968A\u4F0D\u7372\u52DD\uFF01":"\u518D\u63A5\u518D\u53B2\uFF01"}`+(oe>0?` \xB7 \u500B\u4EBA\u734E\u52F5 +${oe} \u{1FA99}`:"")}else me.textContent=E===1?"\u{1F3C6} \u51A0\u8ECD\u885D\u7DDA\uFF01":`\u{1F3C1} \u7B2C ${E} \u540D\u5B8C\u8CFD\uFF01`,U>0?fe.textContent=`\u7E3D\u5F69\u6C60 ${W} \u{1FA99}\uFF0870% \u51A0\u8ECD +${Q} / 30% \u4E9E\u8ECD +${ue}\uFF09`+(oe>0?` \xB7 \u4F60\u7372\u5F97 +${oe} \u{1FA99}`:""):fe.textContent=oe>0?`\u55AE\u4EBA\u7DF4\u8ECA / AI \u8CFD\u734E\u52F5 +${oe} \u{1FA99}`:"\u518D\u63A5\u518D\u53B2\uFF0C\u4E0B\u6B21\u596A\u51A0\uFF01";ye.innerHTML=x.map((we,ke)=>{let Be=ke+1,Re=we.finished?n(we.finishTimeMs):"\u7AF6\u901F\u4E2D",Le=ee(Be),qe=Le>0?`<span class="f-prize">+${Le} \u{1FA99}</span>`:"",je=Ut(we.kartId),Ie=g.teamMode&&we.team?`<span class="slot-tag team-${we.team}">${we.team==="red"?"\u7D05":"\u85CD"}</span> `:"";return`
        <div class="finish-row ${we.isPlayer?"me":""}">
          <span class="f-rank">${i(Be)}</span>
          <span class="f-name">${Ie}${we.isPlayer?"\u2B50 ":""}${je.icon} ${we.name}</span>
          ${qe}
          <span class="f-time">${Re}</span>
        </div>
      `}).join("");let Se=document.querySelector("#finishModal .btn-primary-race");if(Se){let we=!!(g.roomCode&&v.roomData&&!v.isHost);Se.textContent=we?"\u{1F3E0} \u56DE\u623F\u7B49\u623F\u4E3B":"\u{1F504} \u518D\u4F86\u4E00\u5C40"}w("finishModal").classList.add("open"),f("lobby","",0)}function fn(x){if(u.view!=="race"||!g)return;let E=Math.min(.05,Math.max(.001,(x-g.lastFrameMs)/1e3));g.lastFrameMs=x;let U=g,H=w("countdownOverlay");if(U.started)U.finished||(U.elapsedMs+=E*1e3);else{if(U.goAt>0){let me=Date.now()-(v.clockOffsetMs||0);U.countdown=(U.goAt-me)/1e3}else U.countdown-=E;let oe=Math.ceil(U.countdown);oe>0&&oe<U.lastBeep&&(U.lastBeep=oe,at.countdown(!1)),U.countdown<=0?(U.started=!0,at.countdown(!0),H&&(H.textContent="GO!",setTimeout(()=>H.classList.remove("show"),550))):H&&(H.textContent=String(Math.max(1,oe)),H.classList.add("show"))}let W=U.playerKart;W.steerInput=S(),W.driftHeld=b.drift,W.brakeHeld=b.brake,W.isDrifting&&U.started&&(U.sparkAudioCd-=E,U.sparkAudioCd<=0&&(U.sparkAudioCd=.14,at.driftTick()));let Q=Math.min(1,E*11),ue=Math.min(1,E*13);for(let oe of U.karts){if(oe.isRemote||oe.isAI&&U.roomCode&&!v.isHost&&U.hasRemoteAi){if(oe._hasNetData&&oe._netPos){let me=x-(oe._netLastRxAt||x);U.started&&me<380&&Math.abs(oe.speed)>.2&&(oe._netPos.x+=Math.sin(oe._netYaw||0)*oe.speed*E,oe._netPos.z+=Math.cos(oe._netYaw||0)*oe.speed*E),oe.pos.distanceToSquared(oe._netPos)>324?oe.pos.copy(oe._netPos):oe.pos.lerp(oe._netPos,Q);let fe=(oe._netYaw||0)-oe.yaw;for(;fe>Math.PI;)fe-=Math.PI*2;for(;fe<-Math.PI;)fe+=Math.PI*2;oe.yaw+=fe*ue,oe.wheelSpin+=oe.speed*E*1.4,oe.wheelSteer+=((oe._netSteer||0)-oe.wheelSteer)*ue}continue}oe.isAI&&U.started&&Jc(oe,U.track,U.itemMgr,U.karts,E,sn),qc(oe,U.track,E,{autoMiniTurbo:u.autoMiniTurbo,raceStarted:U.started,totalLaps:U.track.cfg.laps,elapsedMs:U.elapsedMs,onEvent:sn})}Yc(U.karts),U.mode==="item"&&U.started&&($c(U.track,U.karts,E,sn),Kc(U.itemMgr,U.karts,E,sn)),[...U.karts].sort(wt).forEach((oe,me)=>{oe.rank=me+1}),_.syncAndRender(U.karts,W,U.itemMgr,E,x/1e3),xi(U),Xn(U),T=requestAnimationFrame(fn)}function se(x,E=!1){let U=w("nitroGaugeWrap");U&&(U.style.display=x==="speed"?"flex":"none");let H=w("teamNitroWrap");H&&(H.style.display=x==="speed"&&E?"flex":"none")}function xi(x){let E=x.playerKart;if(w("hudRank").textContent=`${i(E.rank)} / ${x.karts.length}`,w("hudLap").textContent=`LAP ${E.lap}/${x.track.cfg.laps}`,w("hudTimer").textContent=n(x.elapsedMs),w("hudSpeed").textContent=`${Math.round(Math.abs(E.speed)*4.6)} km/h`,x.mode==="speed"&&(w("nitroGaugeFill").style.width=`${Math.min(100,Math.round(E.nitroGauge))}%`,x.teamMode&&E.team)){let Q=w("teamNitroFill");Q&&(Q.style.width=`${Math.min(100,Math.round(x.teamGauge[E.team]||0))}%`)}let U=w("btnMiniTurbo");if(U){let Q=E.miniTurboWindow>0;U.classList.toggle("ready",Q),U.disabled=!Q}let H='<svg class="n2o-icon-svg" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="n2oBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ef4444"/><stop offset="55%" stop-color="#dc2626"/><stop offset="100%" stop-color="#1d4ed8"/></linearGradient></defs><rect x="19" y="4" width="10" height="5" rx="2" fill="#e2e8f0"/><rect x="21" y="8" width="6" height="4" fill="#94a3b8"/><rect x="10" y="11" width="28" height="32" rx="9" fill="url(#n2oBody)" stroke="#38bdf8" stroke-width="2.2"/><path d="M13 17h22" stroke="rgba(255,255,255,0.45)" stroke-width="2" stroke-linecap="round"/><text x="24" y="31" text-anchor="middle" fill="#ffffff" font-family="Arial Black,Impact,sans-serif" font-weight="900" font-size="13" letter-spacing="-0.5">N<tspan dy="2" font-size="9">2</tspan><tspan dy="-2">O</tspan></text></svg>',W='<svg class="n2o-icon-svg" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="n2oTeamBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="55%" stop-color="#2563eb"/><stop offset="100%" stop-color="#1e3a8a"/></linearGradient></defs><rect x="19" y="4" width="10" height="5" rx="2" fill="#bae6fd"/><rect x="21" y="8" width="6" height="4" fill="#7dd3fc"/><rect x="10" y="11" width="28" height="32" rx="9" fill="url(#n2oTeamBody)" stroke="#bae6fd" stroke-width="2.4"/><path d="M13 17h22" stroke="rgba(255,255,255,0.65)" stroke-width="2.2" stroke-linecap="round"/><text x="24" y="29" text-anchor="middle" fill="#ffffff" font-family="Arial Black,Impact,sans-serif" font-weight="900" font-size="11.5" letter-spacing="-0.5">N<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O</tspan></text><text x="24" y="39" text-anchor="middle" fill="#bae6fd" font-family="Arial,sans-serif" font-weight="900" font-size="6.5" letter-spacing="0.5">TEAM</text></svg>';for(let Q=0;Q<2;Q++){let ue=w(`actionSlot${Q}`);if(ue)if(x.mode==="speed"){let ee=E.nitroQueue||[],oe=Q<ee.length||Q<E.nitroSlots,me=ee[Q]||"normal",fe=oe&&me==="team";if(oe){let ye=fe?"n2o_team":"n2o";ue.dataset.slotKind!==ye&&(ue.innerHTML=fe?W:H,ue.dataset.slotKind=ye)}else ue.dataset.slotKind!=="empty"&&(ue.textContent="\u2014",ue.dataset.slotKind="empty");ue.classList.toggle("has-item",oe),ue.classList.toggle("has-nitro",oe),ue.classList.toggle("has-team-nitro",fe)}else{let ee=E.itemSlots[Q],oe=ee?jo[ee]:null;ue.dataset.slotKind=ee||"empty",ue.textContent=oe?oe.icon:"\u2014",ue.classList.toggle("has-item",!!oe),ue.classList.remove("has-nitro","has-team-nitro")}}}function Xn(x){let E=w("minimapCanvas");if(!E)return;let U=E.getContext("2d"),H=E.width,W=E.height;U.clearRect(0,0,H,W);let Q=x.track.bounds,ue=Math.min((H-14)/Q.spanX,(W-14)/Q.spanZ),ee=(H-Q.spanX*ue)*.5,oe=(W-Q.spanZ*ue)*.5,me=ye=>ee+(ye-Q.minX)*ue,fe=ye=>oe+(ye-Q.minZ)*ue;U.beginPath(),x.track.samples.forEach((ye,Se)=>{if(Se%4!==0)return;let we=me(ye.point.x),ke=fe(ye.point.z);Se===0?U.moveTo(we,ke):U.lineTo(we,ke)}),U.closePath(),U.strokeStyle="rgba(255,255,255,0.45)",U.lineWidth=4,U.stroke();for(let ye of x.karts){let Se=me(ye.pos.x),we=fe(ye.pos.z);U.beginPath(),U.arc(Se,we,ye.isPlayer?4.2:3,0,Math.PI*2),U.fillStyle=ye.isPlayer?"#38bdf8":"#f43f5e",U.fill(),ye.isPlayer&&(U.strokeStyle="#ffffff",U.lineWidth=1.5,U.stroke())}}function ct(x=0){if(!g||!g.started||g.finished)return;let E=g.playerKart;if(g.mode==="speed"){if(E.nitroSlots>0||E.nitroQueue&&E.nitroQueue.length>0){let U=E.nitroQueue&&E.nitroQueue.length>0?E.nitroQueue.shift():"normal";E.nitroSlots=E.nitroQueue?E.nitroQueue.length:Math.max(0,E.nitroSlots-1),sr(E,U),at.nitro(),I(U==="team"?"\u{1F499} \u85CD\u6C23 N2O \u52A0\u901F\uFF01":"\u{1F525} \u6C2E\u6C23\u52A0\u901F\uFF01")}}else Qs(g.itemMgr,E,g.karts,x,sn)}function ar(){!g||!g.started||Xo(g.playerKart)&&(at.miniTurbo(),I("\u26A1 \u5C0F\u5674\u767C\u52D5\uFF01"))}function or(){!g||!g.started||(jc(g.playerKart,g.track),I("\u{1F504} \u5DF2\u5FA9\u4F4D\u81F3\u8CFD\u9053"))}function Mi(){T&&cancelAnimationFrame(T),T=0,v.stopRaceSync(),g=null,u.view="lobby",w("finishModal").classList.remove("open"),w("settingsModal").classList.remove("open"),w("raceView").classList.remove("active"),w("lobbyView").classList.add("active"),v.roomData&&v.isHost?(v.resetRoomToWaiting().catch(()=>{}),f("waiting",v.roomCode,u.entryFee)):v.roomData?f("waiting",v.roomCode,u.entryFee):ve(),C(),V()}function Fr(){v.leaveRoom();try{if(window.parent&&window.parent!==window){window.parent.postMessage({type:"TOWER_EXIT_GAME",targetFloor:"5F"},"*");return}}catch{}window.location.href="../index.html"}function zr(){window.addEventListener("keydown",ee=>{u.view==="race"&&(ee.code==="ArrowLeft"||ee.code==="KeyA"?b.left=!0:ee.code==="ArrowRight"||ee.code==="KeyD"?b.right=!0:ee.code==="ShiftLeft"||ee.code==="ShiftRight"?b.drift=!0:ee.code==="ArrowDown"||ee.code==="KeyS"?b.brake=!0:ee.code==="Space"?(ee.preventDefault(),g&&g.playerKart.miniTurboWindow>0?ar():ct(0)):ee.code==="KeyR"&&or())}),window.addEventListener("keyup",ee=>{ee.code==="ArrowLeft"||ee.code==="KeyA"?b.left=!1:ee.code==="ArrowRight"||ee.code==="KeyD"?b.right=!1:ee.code==="ShiftLeft"||ee.code==="ShiftRight"?b.drift=!1:(ee.code==="ArrowDown"||ee.code==="KeyS")&&(b.brake=!1)});let x=w("steerPad"),E=w("btnSteerLeft"),U=w("btnSteerRight"),H=null,W=ee=>{if(!x)return;let oe=x.getBoundingClientRect(),me=oe.left+oe.width*.5,fe=ee<me?-1:1;b.touchSteer=fe,E&&E.classList.toggle("pressed",fe===-1),U&&U.classList.toggle("pressed",fe===1)},Q=()=>{H=null,b.touchSteer=0,E&&E.classList.remove("pressed"),U&&U.classList.remove("pressed")};x&&(x.addEventListener("pointerdown",ee=>{ee.preventDefault(),H=ee.pointerId;try{x.setPointerCapture(ee.pointerId)}catch{}W(ee.clientX)}),x.addEventListener("pointermove",ee=>{H===ee.pointerId&&(ee.preventDefault(),W(ee.clientX))}),x.addEventListener("pointerup",ee=>{H===ee.pointerId&&Q()}),x.addEventListener("pointercancel",Q));let ue=(ee,oe,me)=>{if(!ee)return;ee.addEventListener("pointerdown",ye=>{ye.preventDefault(),ee.classList.add("pressed"),oe()});let fe=()=>{ee.classList.remove("pressed"),me()};ee.addEventListener("pointerup",fe),ee.addEventListener("pointercancel",fe),ee.addEventListener("pointerleave",fe)};ue(w("btnDrift"),()=>{b.drift=!0},()=>{b.drift=!1}),ue(w("btnBrake"),()=>{b.brake=!0},()=>{b.brake=!1}),w("btnMiniTurbo")?.addEventListener("pointerdown",ee=>{ee.preventDefault(),ar()}),w("btnResetKart")?.addEventListener("pointerdown",ee=>{ee.preventDefault(),or()}),w("actionSlot0")?.addEventListener("pointerdown",ee=>{ee.preventDefault(),ct(0)}),w("actionSlot1")?.addEventListener("pointerdown",ee=>{ee.preventDefault(),ct(1)})}window.addEventListener("message",x=>{let E=x&&x.data;!E||typeof E!="object"||(E.type==="TOWER_SESSION_SNAPSHOT"?(E.rtdbUrl&&typeof E.rtdbUrl=="string"&&(window.TOWER_RTDB_URL=E.rtdbUrl,v.rtdbUrl=E.rtdbUrl.trim().replace(/\/+$/,""),v.isRtdbReady=!!v.rtdbUrl,R()),E.guestId&&(s.id=E.guestId,e("tower_guest_id",E.guestId)),s.isAuthenticated=!!(E.isAuthenticated&&E.playerId),s.towerPlayerId=s.isAuthenticated?String(E.playerId):"",e("tower_active_auth_id",s.towerPlayerId),E.playerData&&typeof E.playerData=="object"?(E.playerData.nickname&&(s.nickname=String(E.playerData.nickname).slice(0,12)),Number.isFinite(Number(E.playerData.coins))&&(s.coins=Math.max(0,Math.round(Number(E.playerData.coins)))),Array.isArray(E.playerData.logs)&&(s.logs=E.playerData.logs.slice(0,30)),Array.isArray(E.playerData.ownedItems)&&c(E.playerData.ownedItems),h()):l(),N(),ie(),V(),u.view==="lobby"&&!v.roomData?ve():f(u.view==="race"?"playing":"waiting",v.roomCode,u.entryFee)):E.type==="TOWER_KART_UNLOCKED"?E.ok&&E.kartId&&(s.ownedKarts=Array.from(new Set([...s.ownedKarts,E.kartId])),h(),ie()):E.type==="TOWER_JOIN_ROOM"&&/^\d{6}$/.test(String(E.roomCode||"").trim())?_e(E.roomCode):E.type==="TOWER_FRIENDS_STATUS"?(xe=Array.isArray(E.friends)?E.friends:[],Fe()):E.type==="TOWER_INVITE_SENT"&&(E.ok||I("\u26A0\uFE0F \u767C\u9001\u9080\u8ACB\u5931\u6557\uFF0C\u8ACB\u78BA\u8A8D\u5DF2\u767B\u5165\u7A7A\u5CF6\u901A\u884C\u8B49")))}),window.KartApp={openPicker:Y,closePicker:ce,selectTrack:re,selectMode:F,toggleMyTeam:te,selectFee:k,openCustomFeeModal:X,confirmCustomFee:$,selectAiCount:ne,selectKart:P,startQuickRace:K,createRoom:de,joinRoom:()=>_e(),fillAI:()=>{let x=v.roomData?.players?Object.keys(v.roomData.players).length:1,E=Math.max(0,y-x);v.fillAI(E),I(E>0?`\u{1F916} \u5DF2\u88DC\u6EFF ${E} \u4F4D AI \u8ECA\u624B\uFF08\u5171 ${y} \u5E2D\uFF09`:`\u{1F3C1} \u771F\u4EBA\u8ECA\u624B\u5DF2\u6EFF ${y} \u5E2D\uFF01`)},startRoomRace:()=>{le(Number(v.roomData?.entryFee)||0)&&v.startRace()},leaveRoom:Me,copyRoomCode:De,openInviteModal:Ae,closeInviteModal:Xe,inviteFriend:_i,returnToLobby:Mi,replayRace:()=>{if(v.roomData&&v.roomCode){if(v.isHost){if(!le(Number(v.roomData?.entryFee)||0))return;u.view="lobby",w("finishModal").classList.remove("open"),v.startRace();return}let E=Number(v.roomData.startedAt)||0;if(v.roomData.status==="racing"&&E>M){M=E,qt({trackId:v.roomData.trackId||u.trackId,mode:v.roomData.mode||u.mode,teamMode:!!v.roomData.teamMode,entryFee:Number(v.roomData.entryFee)||0,aiCount:Number(v.roomData.aiCount)||0,roomCode:v.roomData.code,startedAt:E});return}Mi(),I("\u{1F3E0} \u5DF2\u56DE\u5230\u8CFD\u9053\u623F\uFF0C\u7B49\u5F85\u623F\u4E3B\u6309\u300C\u518D\u4F86\u4E00\u5C40\u300D");return}let x=g?{trackId:g.track.cfg.id,mode:g.mode,teamMode:g.teamMode,entryFee:g.entryFee,aiCount:g.karts.filter(E=>E.isAI).length}:{trackId:u.trackId,mode:u.mode,teamMode:u.teamMode,entryFee:u.entryFee,aiCount:u.aiCount};qt(x)},openSettings:()=>w("settingsModal")?.classList.add("open"),closeSettings:()=>w("settingsModal")?.classList.remove("open"),openControls:()=>w("controlsModal")?.classList.add("open"),closeControls:()=>w("controlsModal")?.classList.remove("open"),toggleAutoMiniTurbo:()=>{u.autoMiniTurbo=!u.autoMiniTurbo,e("tower_kart_auto_mt",u.autoMiniTurbo?"1":"0");let x=w("btnToggleAutoMT");x&&(x.textContent=u.autoMiniTurbo?"\u2705 \u958B\u555F":"\u274C \u95DC\u9589")},toggleMute:()=>{at.setMuted(!at.muted);let x=w("btnToggleMute");x&&(x.textContent=at.muted?"\u{1F507} \u975C\u97F3":"\u{1F50A} \u958B\u555F")},dismissRotatePrompt:()=>{Ei=!0,w("rotateLandscapeOverlay")?.classList.remove("open")},exitToTower:Fr};let bi={formula:{tier:"CLASSIC",stats:[86,82,88,84]},buggy:{tier:"R \xB7 \u8D8A\u91CE",stats:[80,90,84,82]},banana:{tier:"SR \xB7 \u9650\u5B9A",stats:[92,88,86,90]},bathtub:{tier:"SSR \xB7 \u50B3\u8AAA",stats:[94,92,90,95]}},Lt=null;function lr(x){let E=Ut(x),U=bi[E.id]||bi.formula,H=w("showcaseKartTitle"),W=w("showcaseKartTag"),Q=w("showcaseTierBadge");if(H&&(H.textContent=`${E.icon} ${E.name}`),W&&(W.textContent=E.tag),Q&&(Q.textContent=U.tier),["statSpeed","statAccel","statDrift","statNitro"].forEach((oe,me)=>{let fe=w(oe);fe&&(fe.style.width=`${U.stats[me]}%`)}),!Lt||Lt.currentKartId===E.id)return;Lt.kartGroup&&Lt.turntable.remove(Lt.kartGroup);let ee=Hr(E.id,E.color);ee.root.position.y=.04,Lt.turntable.add(ee.root),Lt.kartGroup=ee.root,Lt.currentKartId=E.id}function gn(){let x=w("lobbyShowcaseCanvas");if(!(!x||Lt))try{let E=new Vn({canvas:x,antialias:!0,alpha:!0,powerPreference:"low-power"});E.setPixelRatio(Math.min(window.devicePixelRatio||1,2));let U=new hi,H=new _t(36,16/9,.1,40);H.position.set(0,2.05,5.1),H.lookAt(0,.55,0),U.add(new Nr(16777215,.85));let W=new pn(14742270,1.35);W.position.set(4,7,5),U.add(W);let Q=new pn(3718648,.8);Q.position.set(-5,3,-4),U.add(Q);let ue=new nt,ee=new Ze(1.95,2.1,.16,36),oe=new lt({color:988970,metalness:.7,roughness:.25}),me=new ae(ee,oe);me.position.y=-.08,ue.add(me);let fe=new dn(1.98,.04,10,48);fe.rotateX(Math.PI/2);let ye=new Ye({color:3718648}),Se=new ae(fe,ye);Se.position.y=.01,ue.add(Se),U.add(ue),Lt={renderer:E,scene:U,camera:H,turntable:ue,kartGroup:null,currentKartId:""},lr(u.kartId);let we=()=>{if(!Lt||!x.parentElement)return;let Re=x.parentElement.clientWidth||400,Le=x.parentElement.clientHeight||238;E.setSize(Re,Le,!1),H.aspect=Re/Le,H.updateProjectionMatrix()};we(),window.addEventListener("resize",we);let ke=0,Be=Re=>{requestAnimationFrame(Be),u.view==="lobby"&&(Re-ke<30||(ke=Re,ue.rotation.y+=.014,E.render(U,H)))};requestAnimationFrame(Be)}catch{}}let Ei=!1;function jn(){let x=w("rotateLandscapeOverlay");if(!x)return;let E=navigator.maxTouchPoints>0||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,U=window.innerHeight>window.innerWidth,H=window.innerWidth<=900;if(!U){x.classList.remove("open");return}let W=E&&U&&H&&!Ei;x.classList.toggle("open",W)}function qn(){document.querySelectorAll("[data-track-preview]").forEach(x=>{let E=x.getAttribute("data-track-preview"),U=ko(E),H=x.getContext("2d");if(!H||!U)return;let W=x.width,Q=x.height,ue=U.cfg,ee=10,oe=Math.min((W-ee*2)/U.bounds.spanX,(Q-ee*2)/U.bounds.spanZ),me=(W-U.bounds.spanX*oe)*.5,fe=(Q-U.bounds.spanZ*oe)*.5,ye=Le=>me+(Le-U.bounds.minX)*oe,Se=Le=>fe+(Le-U.bounds.minZ)*oe,we=`#${ue.waterColor.toString(16).padStart(6,"0")}`,ke=`#${ue.groundColor.toString(16).padStart(6,"0")}`,Be=H.createLinearGradient(0,0,W,Q);Be.addColorStop(0,we),Be.addColorStop(1,ke),H.fillStyle=Be,H.fillRect(0,0,W,Q),H.fillStyle="rgba(15, 23, 42, 0.42)",H.fillRect(0,0,W,Q),H.beginPath(),U.samples.forEach((Le,qe)=>{let je=ye(Le.point.x),Ie=Se(Le.point.z);qe===0?H.moveTo(je,Ie):H.lineTo(je,Ie)}),H.closePath(),H.lineWidth=7,H.strokeStyle=`#${ue.shoulderColorA.toString(16).padStart(6,"0")}`,H.stroke(),H.lineWidth=4.5,H.strokeStyle=`#${ue.roadColor.toString(16).padStart(6,"0")}`,H.stroke();let Re=U.samples[0];Re&&(H.fillStyle="#ffffff",H.beginPath(),H.arc(ye(Re.point.x),Se(Re.point.z),3.4,0,Math.PI*2),H.fill())})}l(),gn(),qn(),ie(),z(),V(),R(),zr(),jn(),window.addEventListener("resize",jn),window.addEventListener("orientationchange",()=>setTimeout(jn,60));let cr=w("btnToggleAutoMT");cr&&(cr.textContent=u.autoMiniTurbo?"\u2705 \u958B\u555F":"\u274C \u95DC\u9589");let Yn=w("btnToggleMute");Yn&&(Yn.textContent=at.muted?"\u{1F507} \u975C\u97F3":"\u{1F50A} \u958B\u555F");try{window.parent&&window.parent!==window&&window.parent.postMessage({type:"TOWER_REQUEST_SESSION"},"*")}catch{}let Si=new URLSearchParams(window.location.search).get("join");Si&&/^\d{6}$/.test(Si.trim())?setTimeout(()=>_e(Si.trim()),250):setTimeout(()=>{u.view==="lobby"&&!v.roomData&&ve()},450)})();})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
