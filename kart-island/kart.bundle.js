(()=>{var Sc=1,ah=2,En=3,Fn=0,Tt=1,sn=2;var ni=100;var Wa=204,Xa=205;var Ys=0,oh=1,lh=2,Bn=0,ch=1,hh=2,uh=3,dh=4,ph=5,fh=6;var Tc=300,Yi=301,Zi=302,ja=303,qa=304,Zs=306,Tn=1e3,en=1001,Ya=1002,Pt=1003,Qo=1004;var ca=1005;var Qt=1006,mh=1007;var ys=1008;var ai=1009;var Bo=1012,wc=1013,On=1014,Hn=1015,Tr=1016,Rc=1017,Ac=1018,oi=1020;var hn=1023;var li=1026,$i=1027;var Cc=1029;var Pc=1031,Lc=1033,ha=33776,ua=33777,da=33778,pa=33779,el=35840,tl=35841,nl=35842,il=35843,Ic=36196,rl=37492,sl=37496,al=37808,ol=37809,ll=37810,cl=37811,hl=37812,ul=37813,dl=37814,pl=37815,fl=37816,ml=37817,gl=37818,yl=37819,vl=37820,_l=37821,fa=36492,xl=36494,Ml=36495;var bl=36284,El=36285,Sl=36286;var vs=2300,_s=2301,ma=2302,Tl=2400,wl=2401,Rl=2402;var Dc=3e3,ci=3001;var un="",Je="srgb",wn="srgb-linear",zo="display-p3",$s="display-p3-linear",xs="linear",it="srgb",Ms="rec709",bs="p3";var wi=7680;var Al=35044;var Cl="300 es",Za=1035,Ki=2e3,Es=2001,Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}},Et=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pl=1234567,Xi=Math.PI/180,wr=180/Math.PI;function yi(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Et[255&r]+Et[r>>8&255]+Et[r>>16&255]+Et[r>>24&255]+"-"+Et[255&e]+Et[e>>8&255]+"-"+Et[e>>16&15|64]+Et[e>>24&255]+"-"+Et[63&t|128]+Et[t>>8&255]+"-"+Et[t>>16&255]+Et[t>>24&255]+Et[255&n]+Et[n>>8&255]+Et[n>>16&255]+Et[n>>24&255]).toLowerCase()}function pt(r,e,t){return Math.max(e,Math.min(t,r))}function $a(r,e){return(r%e+e)%e}function _r(r,e,t){return(1-t)*r+t*e}function Ka(r){return(r&r-1)==0&&r!==0}function Ss(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Vi(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function At(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var ct={DEG2RAD:Xi,RAD2DEG:wr,generateUUID:yi,clamp:pt,euclideanModulo:$a,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:_r,damp:function(r,e,t,n){return _r(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs($a(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(Pl=r);let e=Pl+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Xi},radToDeg:function(r){return r*wr},isPowerOfTwo:Ka,ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:Ss,setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),h=a((e+n)/2),d=s((e-n)/2),p=a((e-n)/2),f=s((n-e)/2),v=a((n-e)/2);switch(i){case"XYX":r.set(o*h,c*d,c*p,o*l);break;case"YZY":r.set(c*p,o*h,c*d,o*l);break;case"ZXZ":r.set(c*d,c*p,o*h,o*l);break;case"XZX":r.set(o*h,c*v,c*f,o*l);break;case"YXY":r.set(c*f,o*h,c*v,o*l);break;case"ZYZ":r.set(c*v,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:At,denormalize:Vi},ue=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class r{constructor(e,t,n,i,s,a,o,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l)}set(e,t,n,i,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],p=n[2],f=n[5],v=n[8],y=i[0],u=i[3],m=i[6],x=i[1],g=i[4],w=i[7],_=i[2],M=i[5],S=i[8];return s[0]=a*y+o*x+c*_,s[3]=a*u+o*g+c*M,s[6]=a*m+o*w+c*S,s[1]=l*y+h*x+d*_,s[4]=l*u+h*g+d*M,s[7]=l*m+h*w+d*S,s[2]=p*y+f*x+v*_,s[5]=p*u+f*g+v*M,s[8]=p*m+f*w+v*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,p=o*c-h*s,f=l*s-a*c,v=t*d+n*p+i*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/v;return e[0]=d*y,e[1]=(i*l-h*n)*y,e[2]=(o*n-i*a)*y,e[3]=p*y,e[4]=(h*t-i*c)*y,e[5]=(i*s-o*t)*y,e[6]=f*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ga.makeScale(e,t)),this}rotate(e){return this.premultiply(ga.makeRotation(-e)),this}translate(e,t){return this.premultiply(ga.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ga=new ke;function Uc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ts(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function gh(){let r=Ts("canvas");return r.style.display="block",r}var Ll={};function xr(r){r in Ll||(Ll[r]=!0,console.warn(r))}var Il=new ke().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Dl=new ke().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Gr={[wn]:{transfer:xs,primaries:Ms,toReference:r=>r,fromReference:r=>r},[Je]:{transfer:it,primaries:Ms,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[$s]:{transfer:xs,primaries:bs,toReference:r=>r.applyMatrix3(Dl),fromReference:r=>r.applyMatrix3(Il)},[zo]:{transfer:it,primaries:bs,toReference:r=>r.convertSRGBToLinear().applyMatrix3(Dl),fromReference:r=>r.applyMatrix3(Il).convertLinearToSRGB()}},yh=new Set([wn,$s]),et={enabled:!0,_workingColorSpace:wn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!yh.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let n=Gr[e].toReference;return(0,Gr[t].fromReference)(n(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return Gr[r].primaries},getTransfer:function(r){return r===un?xs:Gr[r].transfer}};function ji(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function ya(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var Ri,ws=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ri===void 0&&(Ri=Ts("canvas")),Ri.width=e.width,Ri.height=e.height;let n=Ri.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ri}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ts("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*ji(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*ji(t[n]/255)):t[n]=ji(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vh=0,Rs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=yi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(va(i[a].image)):s.push(va(i[a]))}else s=va(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function va(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ws.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _h=0,Vt=class r extends Gn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,c=1009,l=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_h++}),this.uuid=yi(),this.name="",this.source=new Rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(xr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ci?Je:un),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tn:e.x=e.x-Math.floor(e.x);break;case en:e.x=e.x<0?0:1;break;case Ya:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Tn:e.y=e.y-Math.floor(e.y);break;case en:e.y=e.y<0?0:1;break;case Ya:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return xr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Je?ci:Dc}set encoding(e){xr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ci?Je:un}};Vt.DEFAULT_IMAGE=null,Vt.DEFAULT_MAPPING=Tc,Vt.DEFAULT_ANISOTROPY=1;var dt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],h=c[4],d=c[8],p=c[1],f=c[5],v=c[9],y=c[2],u=c[6],m=c[10];if(Math.abs(h-p)<.01&&Math.abs(d-y)<.01&&Math.abs(v-u)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+y)<.1&&Math.abs(v+u)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(l+1)/2,w=(f+1)/2,_=(m+1)/2,M=(h+p)/4,S=(d+y)/4,E=(v+u)/4;return g>w&&g>_?g<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(g),i=M/n,s=S/n):w>_?w<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(w),n=M/i,s=E/i):_<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(_),n=S/s,i=E/s),this.set(n,i,s,t),this}let x=Math.sqrt((u-v)*(u-v)+(d-y)*(d-y)+(p-h)*(p-h));return Math.abs(x)<.001&&(x=1),this.x=(u-v)/x,this.y=(d-y)/x,this.z=(p-h)/x,this.w=Math.acos((l+f+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends Gn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(xr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ci?Je:un),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Vt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){this.width===e&&this.height===t&&this.depth===n||(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Rs(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends Ja{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},As=class extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qa=class extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3],p=s[a+0],f=s[a+1],v=s[a+2],y=s[a+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=p,e[t+1]=f,e[t+2]=v,void(e[t+3]=y);if(d!==y||c!==p||l!==f||h!==v){let u=1-o,m=c*p+l*f+h*v+d*y,x=m>=0?1:-1,g=1-m*m;if(g>Number.EPSILON){let _=Math.sqrt(g),M=Math.atan2(_,m*x);u=Math.sin(u*M)/_,o=Math.sin(o*M)/_}let w=o*x;if(c=c*u+p*w,l=l*u+f*w,h=h*u+v*w,d=d*u+y*w,u===1-o){let _=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=_,l*=_,h*=_,d*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=s[a],p=s[a+1],f=s[a+2],v=s[a+3];return e[t]=o*v+h*d+c*f-l*p,e[t+1]=c*v+h*p+l*d-o*f,e[t+2]=l*v+h*f+o*p-c*d,e[t+3]=h*v-o*d-c*p-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),d=o(s/2),p=c(n/2),f=c(i/2),v=c(s/2);switch(a){case"XYZ":this._x=p*h*d+l*f*v,this._y=l*f*d-p*h*v,this._z=l*h*v+p*f*d,this._w=l*h*d-p*f*v;break;case"YXZ":this._x=p*h*d+l*f*v,this._y=l*f*d-p*h*v,this._z=l*h*v-p*f*d,this._w=l*h*d+p*f*v;break;case"ZXY":this._x=p*h*d-l*f*v,this._y=l*f*d+p*h*v,this._z=l*h*v+p*f*d,this._w=l*h*d-p*f*v;break;case"ZYX":this._x=p*h*d-l*f*v,this._y=l*f*d+p*h*v,this._z=l*h*v-p*f*d,this._w=l*h*d+p*f*v;break;case"YZX":this._x=p*h*d+l*f*v,this._y=l*f*d+p*h*v,this._z=l*h*v-p*f*d,this._w=l*h*d-p*f*v;break;case"XZY":this._x=p*h*d-l*f*v,this._y=l*f*d-p*h*v,this._z=l*h*v+p*f*d,this._w=l*h*d+p*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],p=n+o+d;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(s-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-t)*h)/l,p=Math.sin(t*h)/l;return this._w=a*d+this._w*p,this._x=n*d+this._x*p,this._y=i*d+this._y*p,this._z=s*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(s),n*Math.cos(s),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ul.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ul.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-s*i),d=2*(s*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-s*d,this.z=i+c*d+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _a.copy(this).projectOnVector(e),this.sub(_a)}reflect(e){return this.sub(_a.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_a=new I,Ul=new dn,nn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($t.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($t.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$t.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,$t):$t.fromBufferAttribute(s,a),$t.applyMatrix4(e.matrixWorld),this.expandByPoint($t);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),kr.copy(n.boundingBox)),kr.applyMatrix4(e.matrixWorld),this.union(kr)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,$t),$t.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dr),Vr.subVectors(this.max,dr),Ai.subVectors(e.a,dr),Ci.subVectors(e.b,dr),Pi.subVectors(e.c,dr),Ln.subVectors(Ci,Ai),In.subVectors(Pi,Ci),Kn.subVectors(Ai,Pi);let t=[0,-Ln.z,Ln.y,0,-In.z,In.y,0,-Kn.z,Kn.y,Ln.z,0,-Ln.x,In.z,0,-In.x,Kn.z,0,-Kn.x,-Ln.y,Ln.x,0,-In.y,In.x,0,-Kn.y,Kn.x,0];return!!xa(t,Ai,Ci,Pi,Vr)&&(t=[1,0,0,0,1,0,0,0,1],!!xa(t,Ai,Ci,Pi,Vr)&&(Wr.crossVectors(Ln,In),t=[Wr.x,Wr.y,Wr.z],xa(t,Ai,Ci,Pi,Vr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$t).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize($t).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},vn=[new I,new I,new I,new I,new I,new I,new I,new I],$t=new I,kr=new nn,Ai=new I,Ci=new I,Pi=new I,Ln=new I,In=new I,Kn=new I,dr=new I,Vr=new I,Wr=new I,Jn=new I;function xa(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Jn.fromArray(r,s);let o=i.x*Math.abs(Jn.x)+i.y*Math.abs(Jn.y)+i.z*Math.abs(Jn.z),c=e.dot(Jn),l=t.dot(Jn),h=n.dot(Jn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var xh=new nn,pr=new I,Ma=new I,rn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):xh.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pr.subVectors(e,this.center);let t=pr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(pr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ma.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pr.copy(e.center).add(Ma)),this.expandByPoint(pr.copy(e.center).sub(Ma))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},_n=new I,ba=new I,Xr=new I,Dn=new I,Ea=new I,jr=new I,Sa=new I,Ji=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_n.copy(this.origin).addScaledVector(this.direction,t),_n.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ba.copy(e).add(t).multiplyScalar(.5),Xr.copy(t).sub(e).normalize(),Dn.copy(this.origin).sub(ba);let s=.5*e.distanceTo(t),a=-this.direction.dot(Xr),o=Dn.dot(this.direction),c=-Dn.dot(Xr),l=Dn.lengthSq(),h=Math.abs(1-a*a),d,p,f,v;if(h>0)if(d=a*c-o,p=a*o-c,v=s*h,d>=0)if(p>=-v)if(p<=v){let y=1/h;d*=y,p*=y,f=d*(d+a*p+2*o)+p*(a*d+p+2*c)+l}else p=s,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*c)+l;else p=-s,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*c)+l;else p<=-v?(d=Math.max(0,-(-a*s+o)),p=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+p*(p+2*c)+l):p<=v?(d=0,p=Math.min(Math.max(-s,-c),s),f=p*(p+2*c)+l):(d=Math.max(0,-(a*s+o)),p=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+p*(p+2*c)+l);else p=a>0?-s:s,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ba).addScaledVector(Xr,p),f}intersectSphere(e,t){_n.subVectors(e.center,this.origin);let n=_n.dot(this.direction),i=_n.dot(_n)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,i=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,i=(e.min.x-p.x)*l),h>=0?(s=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(s=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-p.z)*d,c=(e.max.z-p.z)*d):(o=(e.max.z-p.z)*d,c=(e.min.z-p.z)*d),n>c||o>i?null:((o>n||n!=n)&&(n=o),(c<i||i!=i)&&(i=c),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,_n)!==null}intersectTriangle(e,t,n,i,s){Ea.subVectors(t,e),jr.subVectors(n,e),Sa.crossVectors(Ea,jr);let a,o=this.direction.dot(Sa);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Dn.subVectors(this.origin,e);let c=a*this.direction.dot(jr.crossVectors(Dn,jr));if(c<0)return null;let l=a*this.direction.dot(Ea.cross(Dn));if(l<0||c+l>o)return null;let h=-a*Dn.dot(Sa);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ge=class r{constructor(e,t,n,i,s,a,o,c,l,h,d,p,f,v,y,u){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l,h,d,p,f,v,y,u)}set(e,t,n,i,s,a,o,c,l,h,d,p,f,v,y,u){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=p,m[3]=f,m[7]=v,m[11]=y,m[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Li.setFromMatrixColumn(e,0).length(),s=1/Li.setFromMatrixColumn(e,1).length(),a=1/Li.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let p=a*h,f=a*d,v=o*h,y=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+v*l,t[5]=p-y*l,t[9]=-o*c,t[2]=y-p*l,t[6]=v+f*l,t[10]=a*c}else if(e.order==="YXZ"){let p=c*h,f=c*d,v=l*h,y=l*d;t[0]=p+y*o,t[4]=v*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-v,t[6]=y+p*o,t[10]=a*c}else if(e.order==="ZXY"){let p=c*h,f=c*d,v=l*h,y=l*d;t[0]=p-y*o,t[4]=-a*d,t[8]=v+f*o,t[1]=f+v*o,t[5]=a*h,t[9]=y-p*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let p=a*h,f=a*d,v=o*h,y=o*d;t[0]=c*h,t[4]=v*l-f,t[8]=p*l+y,t[1]=c*d,t[5]=y*l+p,t[9]=f*l-v,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let p=a*c,f=a*l,v=o*c,y=o*l;t[0]=c*h,t[4]=y-p*d,t[8]=v*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*d+v,t[10]=p-y*d}else if(e.order==="XZY"){let p=a*c,f=a*l,v=o*c,y=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=p*d+y,t[5]=a*h,t[9]=f*d-v,t[2]=v*d-f,t[6]=o*h,t[10]=y*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mh,e,bh)}lookAt(e,t,n){let i=this.elements;return Ot.subVectors(e,t),Ot.lengthSq()===0&&(Ot.z=1),Ot.normalize(),Un.crossVectors(n,Ot),Un.lengthSq()===0&&(Math.abs(n.z)===1?Ot.x+=1e-4:Ot.z+=1e-4,Ot.normalize(),Un.crossVectors(n,Ot)),Un.normalize(),qr.crossVectors(Ot,Un),i[0]=Un.x,i[4]=qr.x,i[8]=Ot.x,i[1]=Un.y,i[5]=qr.y,i[9]=Ot.y,i[2]=Un.z,i[6]=qr.z,i[10]=Ot.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],p=n[9],f=n[13],v=n[2],y=n[6],u=n[10],m=n[14],x=n[3],g=n[7],w=n[11],_=n[15],M=i[0],S=i[4],E=i[8],R=i[12],P=i[1],O=i[5],L=i[9],F=i[13],N=i[2],j=i[6],J=i[10],W=i[14],$=i[3],Y=i[7],V=i[11],B=i[15];return s[0]=a*M+o*P+c*N+l*$,s[4]=a*S+o*O+c*j+l*Y,s[8]=a*E+o*L+c*J+l*V,s[12]=a*R+o*F+c*W+l*B,s[1]=h*M+d*P+p*N+f*$,s[5]=h*S+d*O+p*j+f*Y,s[9]=h*E+d*L+p*J+f*V,s[13]=h*R+d*F+p*W+f*B,s[2]=v*M+y*P+u*N+m*$,s[6]=v*S+y*O+u*j+m*Y,s[10]=v*E+y*L+u*J+m*V,s[14]=v*R+y*F+u*W+m*B,s[3]=x*M+g*P+w*N+_*$,s[7]=x*S+g*O+w*j+_*Y,s[11]=x*E+g*L+w*J+_*V,s[15]=x*R+g*F+w*W+_*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],p=e[10],f=e[14];return e[3]*(+s*c*d-i*l*d-s*o*p+n*l*p+i*o*f-n*c*f)+e[7]*(+t*c*f-t*l*p+s*a*p-i*a*f+i*l*h-s*c*h)+e[11]*(+t*l*d-t*o*f-s*a*d+n*a*f+s*o*h-n*l*h)+e[15]*(-i*o*h-t*c*d+t*o*p+i*a*d-n*a*p+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],p=e[10],f=e[11],v=e[12],y=e[13],u=e[14],m=e[15],x=d*u*l-y*p*l+y*c*f-o*u*f-d*c*m+o*p*m,g=v*p*l-h*u*l-v*c*f+a*u*f+h*c*m-a*p*m,w=h*y*l-v*d*l+v*o*f-a*y*f-h*o*m+a*d*m,_=v*d*c-h*y*c-v*o*p+a*y*p+h*o*u-a*d*u,M=t*x+n*g+i*w+s*_;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/M;return e[0]=x*S,e[1]=(y*p*s-d*u*s-y*i*f+n*u*f+d*i*m-n*p*m)*S,e[2]=(o*u*s-y*c*s+y*i*l-n*u*l-o*i*m+n*c*m)*S,e[3]=(d*c*s-o*p*s-d*i*l+n*p*l+o*i*f-n*c*f)*S,e[4]=g*S,e[5]=(h*u*s-v*p*s+v*i*f-t*u*f-h*i*m+t*p*m)*S,e[6]=(v*c*s-a*u*s-v*i*l+t*u*l+a*i*m-t*c*m)*S,e[7]=(a*p*s-h*c*s+h*i*l-t*p*l-a*i*f+t*c*f)*S,e[8]=w*S,e[9]=(v*d*s-h*y*s-v*n*f+t*y*f+h*n*m-t*d*m)*S,e[10]=(a*y*s-v*o*s+v*n*l-t*y*l-a*n*m+t*o*m)*S,e[11]=(h*o*s-a*d*s-h*n*l+t*d*l+a*n*f-t*o*f)*S,e[12]=_*S,e[13]=(h*y*i-v*d*i+v*n*p-t*y*p-h*n*u+t*d*u)*S,e[14]=(v*o*i-a*y*i-v*n*c+t*y*c+a*n*u-t*o*u)*S,e[15]=(a*d*i-h*o*i+h*n*c-t*d*c-a*n*p+t*o*p)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,d=o+o,p=s*l,f=s*h,v=s*d,y=a*h,u=a*d,m=o*d,x=c*l,g=c*h,w=c*d,_=n.x,M=n.y,S=n.z;return i[0]=(1-(y+m))*_,i[1]=(f+w)*_,i[2]=(v-g)*_,i[3]=0,i[4]=(f-w)*M,i[5]=(1-(p+m))*M,i[6]=(u+x)*M,i[7]=0,i[8]=(v+g)*S,i[9]=(u-x)*S,i[10]=(1-(p+y))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Li.set(i[0],i[1],i[2]).length(),a=Li.set(i[4],i[5],i[6]).length(),o=Li.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Kt.copy(this);let c=1/s,l=1/a,h=1/o;return Kt.elements[0]*=c,Kt.elements[1]*=c,Kt.elements[2]*=c,Kt.elements[4]*=l,Kt.elements[5]*=l,Kt.elements[6]*=l,Kt.elements[8]*=h,Kt.elements[9]*=h,Kt.elements[10]*=h,t.setFromRotationMatrix(Kt),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3){let c=this.elements,l=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),f,v;if(o===Ki)f=-(a+s)/(a-s),v=-2*a*s/(a-s);else{if(o!==Es)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-a/(a-s),v=-a*s/(a-s)}return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3){let c=this.elements,l=1/(t-e),h=1/(n-i),d=1/(a-s),p=(t+e)*l,f=(n+i)*h,v,y;if(o===Ki)v=(a+s)*d,y=-2*d;else{if(o!==Es)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);v=s*d,y=-1*d}return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=y,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Li=new I,Kt=new Ge,Mh=new I(0,0,0),bh=new I(1,1,1),Un=new I,qr=new I,Ot=new I,Nl=new Ge,Ol=new dn,Cs=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],d=i[2],p=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(pt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ol.setFromEuler(this),this.setFromQuaternion(Ol,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cs.DEFAULT_ORDER="XYZ";var Ps=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},Eh=0,Hl=new I,Ii=new dn,xn=new Ge,Yr=new I,fr=new I,Sh=new I,Th=new dn,Bl=new I(1,0,0),zl=new I(0,1,0),Fl=new I(0,0,1),wh={type:"added"},Rh={type:"removed"},Mt=class r extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new I,t=new Cs,n=new dn,i=new I(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ge},normalMatrix:{value:new ke}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ii.setFromAxisAngle(e,t),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(e,t){return Ii.setFromAxisAngle(e,t),this.quaternion.premultiply(Ii),this}rotateX(e){return this.rotateOnAxis(Bl,e)}rotateY(e){return this.rotateOnAxis(zl,e)}rotateZ(e){return this.rotateOnAxis(Fl,e)}translateOnAxis(e,t){return Hl.copy(e).applyQuaternion(this.quaternion),this.position.add(Hl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bl,e)}translateY(e){return this.translateOnAxis(zl,e)}translateZ(e){return this.translateOnAxis(Fl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yr.copy(e):Yr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(fr,Yr,this.up):xn.lookAt(Yr,fr,this.up),this.quaternion.setFromRotationMatrix(xn),i&&(xn.extractRotation(i.matrixWorld),Ii.setFromRotationMatrix(xn),this.quaternion.premultiply(Ii.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(wh)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rh)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(xn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,e,Sh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,Th,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let s=t[n];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++){let o=i[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),p=a(e.skeletons),f=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),v.length>0&&(n.nodes=v)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Mt.DEFAULT_UP=new I(0,1,0),Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jt=new I,Mn=new I,Ta=new I,bn=new I,Di=new I,Ui=new I,Gl=new I,wa=new I,Ra=new I,Aa=new I,Zr=!1,si=class r{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Jt.subVectors(e,t),i.cross(Jt);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Jt.subVectors(i,t),Mn.subVectors(n,t),Ta.subVectors(e,t);let a=Jt.dot(Jt),o=Jt.dot(Mn),c=Jt.dot(Ta),l=Mn.dot(Mn),h=Mn.dot(Ta),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;let p=1/d,f=(l*c-o*h)*p,v=(a*h-o*c)*p;return s.set(1-f-v,v,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,bn)!==null&&bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getUV(e,t,n,i,s,a,o,c){return Zr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Zr=!0),this.getInterpolation(e,t,n,i,s,a,o,c)}static getInterpolation(e,t,n,i,s,a,o,c){return this.getBarycoord(e,t,n,i,bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,bn.x),c.addScaledVector(a,bn.y),c.addScaledVector(o,bn.z),c)}static isFrontFacing(e,t,n,i){return Jt.subVectors(n,t),Mn.subVectors(e,t),Jt.cross(Mn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jt.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),.5*Jt.cross(Mn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,s){return Zr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Zr=!0),r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;Di.subVectors(i,n),Ui.subVectors(s,n),wa.subVectors(e,n);let c=Di.dot(wa),l=Ui.dot(wa);if(c<=0&&l<=0)return t.copy(n);Ra.subVectors(e,i);let h=Di.dot(Ra),d=Ui.dot(Ra);if(h>=0&&d<=h)return t.copy(i);let p=c*d-h*l;if(p<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Di,a);Aa.subVectors(e,s);let f=Di.dot(Aa),v=Ui.dot(Aa);if(v>=0&&f<=v)return t.copy(s);let y=f*l-c*v;if(y<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(n).addScaledVector(Ui,o);let u=h*v-f*d;if(u<=0&&d-h>=0&&f-v>=0)return Gl.subVectors(s,i),o=(d-h)/(d-h+(f-v)),t.copy(i).addScaledVector(Gl,o);let m=1/(u+y+p);return a=y*m,o=p*m,t.copy(n).addScaledVector(Di,a).addScaledVector(Ui,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},$r={h:0,s:0,l:0};function Ca(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Je){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=et.workingColorSpace){if(e=$a(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Ca(a,s,e+1/3),this.g=Ca(a,s,e),this.b=Ca(a,s,e-1/3)}return et.toWorkingColorSpace(this,i),this}setStyle(e,t=Je){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Je){let n=Nc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=ya(e.r),this.g=ya(e.g),this.b=ya(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Je){return et.fromWorkingColorSpace(St.copy(this),e),65536*Math.round(pt(255*St.r,0,255))+256*Math.round(pt(255*St.g,0,255))+Math.round(pt(255*St.b,0,255))}getHexString(e=Je){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(St.copy(this),t);let n=St.r,i=St.g,s=St.b,a=Math.max(n,i,s),o=Math.min(n,i,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(i-s)/d+(i<s?6:0);break;case i:c=(s-n)/d+2;break;case s:c=(n-i)/d+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(St.copy(this),t),e.r=St.r,e.g=St.g,e.b=St.b,e}getStyle(e=Je){et.fromWorkingColorSpace(St.copy(this),e);let t=St.r,n=St.g,i=St.b;return e!==Je?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(Nn),this.setHSL(Nn.h+e,Nn.s+t,Nn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Nn),e.getHSL($r);let n=_r(Nn.h,$r.h,t),i=_r(Nn.s,$r.s,t),s=_r(Nn.l,$r.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},St=new Te;Te.NAMES=Nc;var Ah=0,An=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=1,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wa,this.blendDst=Xa,this.blendEquation=ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wi,this.stencilZFail=wi,this.stencilZPass=wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==Fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wa&&(n.blendSrc=this.blendSrc),this.blendDst!==Xa&&(n.blendDst=this.blendDst),this.blendEquation!==ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ze=class extends An{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ys,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zd=Ch();function Ch(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[256|c]=32768,i[c]=24,i[256|c]=24):l<-14?(n[c]=1024>>-l-14,n[256|c]=1024>>-l-14|32768,i[c]=-l-1,i[256|c]=-l-1):l<=15?(n[c]=l+15<<10,n[256|c]=l+15<<10|32768,i[c]=13,i[256|c]=13):l<128?(n[c]=31744,n[256|c]=64512,i[c]=24,i[256|c]=24):(n[c]=31744,n[256|c]=64512,i[c]=13,i[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(8388608&l)==0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var ut=new I,Kr=new ue,Bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Al,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Kr.fromBufferAttribute(this,t),Kr.applyMatrix3(e),this.setXY(t,Kr.x,Kr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix3(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix4(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyNormalMatrix(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.transformDirection(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=At(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array),i=At(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array),i=At(i,this.array),s=At(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Al&&(e.usage=this.usage),e}};var Ls=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Is=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ae=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Ph=0,kt=new Ge,Pa=new Mt,Ni=new I,Ht=new nn,mr=new nn,vt=new I,Qe=class r extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uc(e)?Is:Ls)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ke().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kt.makeRotationFromQuaternion(e),this.applyMatrix4(kt),this}rotateX(e){return kt.makeRotationX(e),this.applyMatrix4(kt),this}rotateY(e){return kt.makeRotationY(e),this.applyMatrix4(kt),this}rotateZ(e){return kt.makeRotationZ(e),this.applyMatrix4(kt),this}translate(e,t,n){return kt.makeTranslation(e,t,n),this.applyMatrix4(kt),this}scale(e,t,n){return kt.makeScale(e,t,n),this.applyMatrix4(kt),this}lookAt(e){return Pa.lookAt(e),Pa.updateMatrix(),this.applyMatrix4(Pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ae(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Ht.setFromBufferAttribute(s),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,Ht.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,Ht.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(Ht.min),this.boundingBox.expandByPoint(Ht.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new I,1/0);if(e){let n=this.boundingSphere.center;if(Ht.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];mr.setFromBufferAttribute(o),this.morphTargetsRelative?(vt.addVectors(Ht.min,mr.min),Ht.expandByPoint(vt),vt.addVectors(Ht.max,mr.max),Ht.expandByPoint(vt)):(Ht.expandByPoint(mr.min),Ht.expandByPoint(mr.max))}Ht.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)vt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(vt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)vt.fromBufferAttribute(o,l),c&&(Ni.fromBufferAttribute(e,l),vt.add(Ni)),i=Math.max(i,n.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.array,i=t.position.array,s=t.normal.array,a=t.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let P=0;P<o;P++)l[P]=new I,h[P]=new I;let d=new I,p=new I,f=new I,v=new ue,y=new ue,u=new ue,m=new I,x=new I;function g(P,O,L){d.fromArray(i,3*P),p.fromArray(i,3*O),f.fromArray(i,3*L),v.fromArray(a,2*P),y.fromArray(a,2*O),u.fromArray(a,2*L),p.sub(d),f.sub(d),y.sub(v),u.sub(v);let F=1/(y.x*u.y-u.x*y.y);isFinite(F)&&(m.copy(p).multiplyScalar(u.y).addScaledVector(f,-y.y).multiplyScalar(F),x.copy(f).multiplyScalar(y.x).addScaledVector(p,-u.x).multiplyScalar(F),l[P].add(m),l[O].add(m),l[L].add(m),h[P].add(x),h[O].add(x),h[L].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:n.length}]);for(let P=0,O=w.length;P<O;++P){let L=w[P],F=L.start;for(let N=F,j=F+L.count;N<j;N+=3)g(n[N+0],n[N+1],n[N+2])}let _=new I,M=new I,S=new I,E=new I;function R(P){S.fromArray(s,3*P),E.copy(S);let O=l[P];_.copy(O),_.sub(S.multiplyScalar(S.dot(O))).normalize(),M.crossVectors(E,O);let L=M.dot(h[P])<0?-1:1;c[4*P]=_.x,c[4*P+1]=_.y,c[4*P+2]=_.z,c[4*P+3]=L}for(let P=0,O=w.length;P<O;++P){let L=w[P],F=L.start;for(let N=F,j=F+L.count;N<j;N+=3)R(n[N+0]),R(n[N+1]),R(n[N+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let i=new I,s=new I,a=new I,o=new I,c=new I,l=new I,h=new I,d=new I;if(e)for(let p=0,f=e.count;p<f;p+=3){let v=e.getX(p+0),y=e.getX(p+1),u=e.getX(p+2);i.fromBufferAttribute(t,v),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,u),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,u),o.add(h),c.add(h),l.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(u,l.x,l.y,l.z)}else for(let p=0,f=t.count;p<f;p+=3)i.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vt.fromBufferAttribute(e,t),vt.normalize(),e.setXYZ(t,vt.x,vt.y,vt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,p=new l.constructor(c.length*h),f=0,v=0;for(let y=0,u=c.length;y<u;y++){f=o.isInterleavedBufferAttribute?c[y]*o.data.stride+o.offset:c[y]*h;for(let m=0;m<h;m++)p[v++]=l[f++]}return new Bt(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let c=e(i[o],n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,d=l.length;h<d;h++){let p=e(l[h],n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,p=l.length;d<p;d++){let f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],d=s[l];for(let p=0,f=d.length;p<f;p++)h.push(d[p].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kl=new Ge,Qn=new Ji,Jr=new rn,Vl=new I,Oi=new I,Hi=new I,Bi=new I,La=new I,Qr=new I,es=new ue,ts=new ue,ns=new ue,Wl=new I,Xl=new I,jl=new I,is=new I,rs=new I,le=class extends Mt{constructor(e=new Qe,t=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Qr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],d=s[c];h!==0&&(La.fromBufferAttribute(d,e),a?Qr.addScaledVector(La,h):Qr.addScaledVector(La.sub(t),h))}t.add(Qr)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(s),Qn.copy(e.ray).recast(e.near),Jr.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(Jr,Vl)===null||Qn.origin.distanceToSquared(Vl)>(e.far-e.near)**2))return;kl.copy(s).invert(),Qn.copy(e.ray).applyMatrix4(kl),n.boundingBox!==null&&Qn.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Qn)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,p=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,y=p.length;v<y;v++){let u=p[v],m=a[u.materialIndex];for(let x=Math.max(u.start,f.start),g=Math.min(o.count,Math.min(u.start+u.count,f.start+f.count));x<g;x+=3)i=ss(this,m,e,n,l,h,d,o.getX(x),o.getX(x+1),o.getX(x+2)),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=u.materialIndex,t.push(i))}else for(let v=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);v<y;v+=3)i=ss(this,a,e,n,l,h,d,o.getX(v),o.getX(v+1),o.getX(v+2)),i&&(i.faceIndex=Math.floor(v/3),t.push(i));else if(c!==void 0)if(Array.isArray(a))for(let v=0,y=p.length;v<y;v++){let u=p[v],m=a[u.materialIndex];for(let x=Math.max(u.start,f.start),g=Math.min(c.count,Math.min(u.start+u.count,f.start+f.count));x<g;x+=3)i=ss(this,m,e,n,l,h,d,x,x+1,x+2),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=u.materialIndex,t.push(i))}else for(let v=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);v<y;v+=3)i=ss(this,a,e,n,l,h,d,v,v+1,v+2),i&&(i.faceIndex=Math.floor(v/3),t.push(i))}};function ss(r,e,t,n,i,s,a,o,c,l){r.getVertexPosition(o,Oi),r.getVertexPosition(c,Hi),r.getVertexPosition(l,Bi);let h=(function(d,p,f,v,y,u,m,x){let g;if(g=p.side===Tt?v.intersectTriangle(m,u,y,!0,x):v.intersectTriangle(y,u,m,p.side===Fn,x),g===null)return null;rs.copy(x),rs.applyMatrix4(d.matrixWorld);let w=f.ray.origin.distanceTo(rs);return w<f.near||w>f.far?null:{distance:w,point:rs.clone(),object:d}})(r,e,t,n,Oi,Hi,Bi,is);if(h){i&&(es.fromBufferAttribute(i,o),ts.fromBufferAttribute(i,c),ns.fromBufferAttribute(i,l),h.uv=si.getInterpolation(is,Oi,Hi,Bi,es,ts,ns,new ue)),s&&(es.fromBufferAttribute(s,o),ts.fromBufferAttribute(s,c),ns.fromBufferAttribute(s,l),h.uv1=si.getInterpolation(is,Oi,Hi,Bi,es,ts,ns,new ue),h.uv2=h.uv1),a&&(Wl.fromBufferAttribute(a,o),Xl.fromBufferAttribute(a,c),jl.fromBufferAttribute(a,l),h.normal=si.getInterpolation(is,Oi,Hi,Bi,Wl,Xl,jl,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new I,materialIndex:0};si.getNormal(Oi,Hi,Bi,d.normal),h.face=d}return h}var be=class r extends Qe{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],d=[],p=0,f=0;function v(y,u,m,x,g,w,_,M,S,E,R){let P=w/S,O=_/E,L=w/2,F=_/2,N=M/2,j=S+1,J=E+1,W=0,$=0,Y=new I;for(let V=0;V<J;V++){let B=V*O-F;for(let Z=0;Z<j;Z++){let C=Z*P-L;Y[y]=C*x,Y[u]=B*g,Y[m]=N,l.push(Y.x,Y.y,Y.z),Y[y]=0,Y[u]=0,Y[m]=M>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(Z/S),d.push(1-V/E),W+=1}}for(let V=0;V<E;V++)for(let B=0;B<S;B++){let Z=p+B+j*V,C=p+B+j*(V+1),A=p+(B+1)+j*(V+1),G=p+(B+1)+j*V;c.push(Z,C,G),c.push(C,A,G),$+=6}o.addGroup(f,$,R),f+=$,p+=W}v("z","y","x",-1,-1,n,t,e,a,s,0),v("z","y","x",1,-1,n,t,-e,a,s,1),v("x","z","y",1,1,e,n,t,i,a,2),v("x","z","y",1,-1,e,n,-t,i,a,3),v("x","y","z",1,-1,e,t,n,i,s,4),v("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Qi(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ct(r){let e={};for(let t=0;t<r.length;t++){let n=Qi(r[t]);for(let i in n)e[i]=n[i]}return e}function Oc(r){return r.getRenderTarget()===null?r.outputColorSpace:et.workingColorSpace}var Lh={clone:Qi,merge:Ct},Cn=class extends An{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Rr=class extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=Ki}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_t=class extends Rr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*wr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Xi*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*wr*Math.atan(Math.tan(.5*Xi*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Xi*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},zi=-90,eo=class extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new _t(zi,1,e,t);i.layers=this.layers,this.add(i);let s=new _t(zi,1,e,t);s.layers=this.layers,this.add(s);let a=new _t(zi,1,e,t);a.layers=this.layers,this.add(a);let o=new _t(zi,1,e,t);o.layers=this.layers,this.add(o);let c=new _t(zi,1,e,t);c.layers=this.layers,this.add(c);let l=new _t(zi,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===Ki)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==Es)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,p,f),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Ds=class extends Vt{constructor(e,t,n,i,s,a,o,c,l,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Yi,n,i,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},to=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(xr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===ci?Je:un),this.texture=new Ds(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Qt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new be(5,5,5),s=new Cn({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tt,blending:0});s.uniforms.tEquirect.value=t;let a=new le(i,s),o=t.minFilter;return t.minFilter===ys&&(t.minFilter=Qt),new eo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},Ia=new I,Ih=new I,Dh=new ke,Sn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ia.subVectors(n,t).cross(Ih.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ia),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Dh.getNormalMatrix(e),i=this.coplanarPoint(Ia).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ei=new rn,as=new I,er=class{constructor(e=new Sn,t=new Sn,n=new Sn,i=new Sn,s=new Sn,a=new Sn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],d=i[6],p=i[7],f=i[8],v=i[9],y=i[10],u=i[11],m=i[12],x=i[13],g=i[14],w=i[15];if(n[0].setComponents(c-s,p-l,u-f,w-m).normalize(),n[1].setComponents(c+s,p+l,u+f,w+m).normalize(),n[2].setComponents(c+a,p+h,u+v,w+x).normalize(),n[3].setComponents(c-a,p-h,u-v,w-x).normalize(),n[4].setComponents(c-o,p-d,u-y,w-g).normalize(),t===Ki)n[5].setComponents(c+o,p+d,u+y,w+g).normalize();else{if(t!==Es)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,d,y,g).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(e){return ei.center.set(0,0,0),ei.radius=.7071067811865476,ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(as.x=i.normal.x>0?e.max.x:e.min.x,as.y=i.normal.y>0?e.max.y:e.min.y,as.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(as)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Hc(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Uh(r,e){let t=e.isWebGL2,n=new WeakMap;return{get:function(i){return i.isInterleavedBufferAttribute&&(i=i.data),n.get(i)},remove:function(i){i.isInterleavedBufferAttribute&&(i=i.data);let s=n.get(i);s&&(r.deleteBuffer(s.buffer),n.delete(i))},update:function(i,s){if(i.isGLBufferAttribute){let o=n.get(i);return void((!o||o.version<i.version)&&n.set(i,{buffer:i.buffer,type:i.type,bytesPerElement:i.elementSize,version:i.version}))}i.isInterleavedBufferAttribute&&(i=i.data);let a=n.get(i);if(a===void 0)n.set(i,(function(o,c){let l=o.array,h=o.usage,d=l.byteLength,p=r.createBuffer(),f;if(r.bindBuffer(c,p),r.bufferData(c,l,h),o.onUploadCallback(),l instanceof Float32Array)f=r.FLOAT;else if(l instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");f=r.HALF_FLOAT}else f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else{if(!(l instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);f=r.UNSIGNED_BYTE}return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}})(i,s));else if(a.version<i.version){if(a.size!==i.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,c,l){let h=c.array,d=c._updateRange,p=c.updateRanges;if(r.bindBuffer(l,o),d.count===-1&&p.length===0&&r.bufferSubData(l,0,h),p.length!==0){for(let f=0,v=p.length;f<v;f++){let y=p[f];t?r.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count):r.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h.subarray(y.start,y.start+y.count))}c.clearUpdateRanges()}d.count!==-1&&(t?r.bufferSubData(l,d.offset*h.BYTES_PER_ELEMENT,h,d.offset,d.count):r.bufferSubData(l,d.offset*h.BYTES_PER_ELEMENT,h.subarray(d.offset,d.offset+d.count)),d.count=-1),c.onUploadCallback()})(a.buffer,i,s),a.version=i.version}}}}var pn=class r extends Qe{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,d=e/o,p=t/c,f=[],v=[],y=[],u=[];for(let m=0;m<h;m++){let x=m*p-a;for(let g=0;g<l;g++){let w=g*d-s;v.push(w,-x,0),y.push(0,0,1),u.push(g/o),u.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<o;x++){let g=x+l*m,w=x+l*(m+1),_=x+1+l*(m+1),M=x+1+l*m;f.push(g,w,M),f.push(w,_,M)}this.setIndex(f),this.setAttribute("position",new Ae(v,3)),this.setAttribute("normal",new Ae(y,3)),this.setAttribute("uv",new Ae(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Fe={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},ye={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},cn={basic:{uniforms:Ct([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Ct([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Te(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Ct([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Ct([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Ct([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Te(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Ct([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Ct([ye.points,ye.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Ct([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Ct([ye.common,ye.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Ct([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Ct([ye.sprite,ye.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:Ct([ye.common,ye.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:Ct([ye.lights,ye.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};cn.physical={uniforms:Ct([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var os={r:0,b:0,g:0};function Nh(r,e,t,n,i,s,a){let o=new Te(0),c,l,h=s===!0?0:1,d=null,p=0,f=null;function v(y,u){y.getRGB(os,Oc(r)),n.buffers.color.setClear(os.r,os.g,os.b,u,a)}return{getClearColor:function(){return o},setClearColor:function(y,u=1){o.set(y),h=u,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(y){h=y,v(o,h)},render:function(y,u){let m=!1,x=u.isScene===!0?u.background:null;x&&x.isTexture&&(x=(u.backgroundBlurriness>0?t:e).get(x)),x===null?v(o,h):x&&x.isColor&&(v(x,1),m=!0);let g=r.xr.getEnvironmentBlendMode();g==="additive"?n.buffers.color.setClear(0,0,0,1,a):g==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||m)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Zs)?(l===void 0&&(l=new le(new be(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:Qi(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:Tt,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,_,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,l.material.toneMapped=et.getTransfer(x.colorSpace)!==it,d===x&&p===x.version&&f===r.toneMapping||(l.material.needsUpdate=!0,d=x,p=x.version,f=r.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new le(new pn(2,2),new Cn({name:"BackgroundMaterial",uniforms:Qi(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,c.material.toneMapped=et.getTransfer(x.colorSpace)!==it,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),d===x&&p===x.version&&f===r.toneMapping||(c.material.needsUpdate=!0,d=x,p=x.version,f=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}}}function Oh(r,e,t,n){let i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||s!==null,o={},c=f(null),l=c,h=!1;function d(_){return n.isWebGL2?r.bindVertexArray(_):s.bindVertexArrayOES(_)}function p(_){return n.isWebGL2?r.deleteVertexArray(_):s.deleteVertexArrayOES(_)}function f(_){let M=[],S=[],E=[];for(let R=0;R<i;R++)M[R]=0,S[R]=0,E[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:S,attributeDivisors:E,object:_,attributes:{},index:null}}function v(){let _=l.newAttributes;for(let M=0,S=_.length;M<S;M++)_[M]=0}function y(_){u(_,0)}function u(_,M){let S=l.newAttributes,E=l.enabledAttributes,R=l.attributeDivisors;S[_]=1,E[_]===0&&(r.enableVertexAttribArray(_),E[_]=1),R[_]!==M&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](_,M),R[_]=M)}function m(){let _=l.newAttributes,M=l.enabledAttributes;for(let S=0,E=M.length;S<E;S++)M[S]!==_[S]&&(r.disableVertexAttribArray(S),M[S]=0)}function x(_,M,S,E,R,P,O){O===!0?r.vertexAttribIPointer(_,M,S,R,P):r.vertexAttribPointer(_,M,S,E,R,P)}function g(){w(),h=!0,l!==c&&(l=c,d(l.object))}function w(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:function(_,M,S,E,R){let P=!1;if(a){let O=(function(L,F,N){let j=N.wireframe===!0,J=o[L.id];J===void 0&&(J={},o[L.id]=J);let W=J[F.id];W===void 0&&(W={},J[F.id]=W);let $=W[j];return $===void 0&&($=f(n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()),W[j]=$),$})(E,S,M);l!==O&&(l=O,d(l.object)),P=(function(L,F,N,j){let J=l.attributes,W=F.attributes,$=0,Y=N.getAttributes();for(let V in Y)if(Y[V].location>=0){let B=J[V],Z=W[V];if(Z===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),B===void 0||B.attribute!==Z||Z&&B.data!==Z.data)return!0;$++}return l.attributesNum!==$||l.index!==j})(_,E,S,R),P&&(function(L,F,N,j){let J={},W=F.attributes,$=0,Y=N.getAttributes();for(let V in Y)if(Y[V].location>=0){let B=W[V];B===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(B=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(B=L.instanceColor));let Z={};Z.attribute=B,B&&B.data&&(Z.data=B.data),J[V]=Z,$++}l.attributes=J,l.attributesNum=$,l.index=j})(_,E,S,R)}else{let O=M.wireframe===!0;l.geometry===E.id&&l.program===S.id&&l.wireframe===O||(l.geometry=E.id,l.program=S.id,l.wireframe=O,P=!0)}R!==null&&t.update(R,r.ELEMENT_ARRAY_BUFFER),(P||h)&&(h=!1,(function(O,L,F,N){if(n.isWebGL2===!1&&(O.isInstancedMesh||N.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let j=N.attributes,J=F.getAttributes(),W=L.defaultAttributeValues;for(let $ in J){let Y=J[$];if(Y.location>=0){let V=j[$];if(V===void 0&&($==="instanceMatrix"&&O.instanceMatrix&&(V=O.instanceMatrix),$==="instanceColor"&&O.instanceColor&&(V=O.instanceColor)),V!==void 0){let B=V.normalized,Z=V.itemSize,C=t.get(V);if(C===void 0)continue;let A=C.buffer,G=C.type,Q=C.bytesPerElement,H=n.isWebGL2===!0&&(G===r.INT||G===r.UNSIGNED_INT||V.gpuType===wc);if(V.isInterleavedBufferAttribute){let K=V.data,k=K.stride,X=V.offset;if(K.isInstancedInterleavedBuffer){for(let ee=0;ee<Y.locationSize;ee++)u(Y.location+ee,K.meshPerAttribute);O.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ee=0;ee<Y.locationSize;ee++)y(Y.location+ee);r.bindBuffer(r.ARRAY_BUFFER,A);for(let ee=0;ee<Y.locationSize;ee++)x(Y.location+ee,Z/Y.locationSize,G,B,k*Q,(X+Z/Y.locationSize*ee)*Q,H)}else{if(V.isInstancedBufferAttribute){for(let K=0;K<Y.locationSize;K++)u(Y.location+K,V.meshPerAttribute);O.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let K=0;K<Y.locationSize;K++)y(Y.location+K);r.bindBuffer(r.ARRAY_BUFFER,A);for(let K=0;K<Y.locationSize;K++)x(Y.location+K,Z/Y.locationSize,G,B,Z*Q,Z/Y.locationSize*K*Q,H)}}else if(W!==void 0){let B=W[$];if(B!==void 0)switch(B.length){case 2:r.vertexAttrib2fv(Y.location,B);break;case 3:r.vertexAttrib3fv(Y.location,B);break;case 4:r.vertexAttrib4fv(Y.location,B);break;default:r.vertexAttrib1fv(Y.location,B)}}}}m()})(_,M,S,E),R!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))},reset:g,resetDefaultState:w,dispose:function(){g();for(let _ in o){let M=o[_];for(let S in M){let E=M[S];for(let R in E)p(E[R].object),delete E[R];delete M[S]}delete o[_]}},releaseStatesOfGeometry:function(_){if(o[_.id]===void 0)return;let M=o[_.id];for(let S in M){let E=M[S];for(let R in E)p(E[R].object),delete E[R];delete M[S]}delete o[_.id]},releaseStatesOfProgram:function(_){for(let M in o){let S=o[M];if(S[_.id]===void 0)continue;let E=S[_.id];for(let R in E)p(E[R].object),delete E[R];delete S[_.id]}},initAttributes:v,enableAttribute:y,disableUnusedAttributes:m}}function Hh(r,e,t,n){let i=n.isWebGL2,s;this.setMode=function(a){s=a},this.render=function(a,o){r.drawArrays(s,a,o),t.update(o,s,1)},this.renderInstances=function(a,o,c){if(c===0)return;let l,h;if(i)l=r,h="drawArraysInstanced";else if(l=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",l===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");l[h](s,a,o,c),t.update(o,s,c)},this.renderMultiDraw=function(a,o,c){if(c===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<c;h++)this.render(a[h],o[h]);else{l.multiDrawArraysWEBGL(s,a,0,o,0,c);let h=0;for(let d=0;d<c;d++)h+=o[d];t.update(h,s,1)}}}function Bh(r,e,t){let n;function i(w){if(w==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=i(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let c=s||e.has("WEBGL_draw_buffers"),l=t.logarithmicDepthBuffer===!0,h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_TEXTURE_SIZE),f=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),v=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),u=r.getParameter(r.MAX_VARYING_VECTORS),m=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,g=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:c,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:i,precision:a,logarithmicDepthBuffer:l,maxTextures:h,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:f,maxAttributes:v,maxVertexUniforms:y,maxVaryings:u,maxFragmentUniforms:m,vertexTextures:x,floatFragmentTextures:g,floatVertexTextures:x&&g,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}function zh(r){let e=this,t=null,n=0,i=!1,s=!1,a=new Sn,o=new ke,c={value:null,needsUpdate:!1};function l(h,d,p,f){let v=h!==null?h.length:0,y=null;if(v!==0){if(y=c.value,f!==!0||y===null){let u=p+4*v,m=d.matrixWorldInverse;o.getNormalMatrix(m),(y===null||y.length<u)&&(y=new Float32Array(u));for(let x=0,g=p;x!==v;++x,g+=4)a.copy(h[x]).applyMatrix4(m,o),a.normal.toArray(y,g),y[g+3]=a.constant}c.value=y,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,y}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||i;return i=d,n=h.length,p},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=l(h,d,0)},this.setState=function(h,d,p){let f=h.clippingPlanes,v=h.clipIntersection,y=h.clipShadows,u=r.get(h);if(!i||f===null||f.length===0||s&&!y)s?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let m=s?0:n,x=4*m,g=u.clippingState||null;c.value=g,g=l(f,d,x,p);for(let w=0;w!==x;++w)g[w]=t[w];u.clippingState=g,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=m}}}function Fh(r){let e=new WeakMap;function t(i,s){return s===ja?i.mapping=Yi:s===qa&&(i.mapping=Zi),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===ja||s===qa){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new to(a.height/2);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var Us=class extends Rr{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ql=[.125,.215,.35,.446,.526,.582],gr=20,Da=new Us,Yl=new Te,Ua=null,Na=0,Oa=0,ti=(1+Math.sqrt(5))/2,Fi=1/ti,Zl=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,ti,Fi),new I(0,ti,-Fi),new I(Fi,0,ti),new I(-Fi,0,ti),new I(ti,Fi,0),new I(-ti,Fi,0)],Ns=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Ua=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Oa=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ua,Na,Oa),e.scissorTest=!1,ls(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Yi||e.mapping===Zi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ua=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Oa=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:Tr,format:hn,colorSpace:wn,depthBuffer:!1},i=$l(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$l(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],c=[],l=[],h=a,d=a-4+1+ql.length;for(let p=0;p<d;p++){let f=Math.pow(2,h);c.push(f);let v=1/f;p>a-4?v=ql[p-a+4-1]:p===0&&(v=0),l.push(v);let y=1/(f-2),u=-y,m=1+y,x=[u,u,m,u,m,m,u,u,m,m,u,m],g=6,w=6,_=3,M=2,S=1,E=new Float32Array(_*w*g),R=new Float32Array(M*w*g),P=new Float32Array(S*w*g);for(let L=0;L<g;L++){let F=L%3*2/3-1,N=L>2?0:-1,j=[F,N,0,F+2/3,N,0,F+2/3,N+1,0,F,N,0,F+2/3,N+1,0,F,N+1,0];E.set(j,_*w*L),R.set(x,M*w*L);let J=[L,L,L,L,L,L];P.set(J,S*w*L)}let O=new Qe;O.setAttribute("position",new Bt(E,_)),O.setAttribute("uv",new Bt(R,M)),O.setAttribute("faceIndex",new Bt(P,S)),o.push(O),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(s)),this._blurMaterial=(function(a,o,c){let l=new Float32Array(gr),h=new I(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:gr,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Fo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new le(this._lodPlanes[0],e);this._renderer.compile(t,Da)}_sceneToCubeUV(e,t,n,i){let s=new _t(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,h=c.toneMapping;c.getClearColor(Yl),c.toneMapping=Bn,c.autoClear=!1;let d=new Ze({name:"PMREM.Background",side:Tt,depthWrite:!1,depthTest:!1}),p=new le(new be,d),f=!1,v=e.background;v?v.isColor&&(d.color.copy(v),e.background=null,f=!0):(d.color.copy(Yl),f=!0);for(let y=0;y<6;y++){let u=y%3;u===0?(s.up.set(0,a[y],0),s.lookAt(o[y],0,0)):u===1?(s.up.set(0,0,a[y]),s.lookAt(0,o[y],0)):(s.up.set(0,a[y],0),s.lookAt(0,0,o[y]));let m=this._cubeSize;ls(i,u*m,y>2?m:0,m,m),c.setRenderTarget(i),f&&c.render(p,s),c.render(e,s)}p.geometry.dispose(),p.material.dispose(),c.toneMapping=h,c.autoClear=l,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Yi||e.mapping===Zi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kl());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new le(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;ls(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Da)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=Zl[(i-1)%Zl.length];this._blur(e,i-1,i,s,a)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new le(this._lodPlanes[i],l),d=l.uniforms,p=this._sizeLods[n]-1,f=isFinite(s)?Math.PI/(2*p):2*Math.PI/39,v=s/f,y=isFinite(s)?1+Math.floor(3*v):gr;y>gr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to 20`);let u=[],m=0;for(let w=0;w<gr;++w){let _=w/v,M=Math.exp(-_*_/2);u.push(M),w===0?m+=M:w<y&&(m+=2*M)}for(let w=0;w<u.length;w++)u[w]=u[w]/m;d.envMap.value=e.texture,d.samples.value=y,d.weights.value=u,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:x}=this;d.dTheta.value=f,d.mipInt.value=x-n;let g=this._sizeLods[i];ls(t,3*g*(i>x-4?i-x+4:0),4*(this._cubeSize-g),3*g,2*g),c.setRenderTarget(t),c.render(h,Da)}};function $l(r,e,t){let n=new Rn(r,e,t);return n.texture.mapping=Zs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ls(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Kl(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Jl(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Fo(){return`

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
	`}function Gh(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===ja||s===qa,o=s===Yi||s===Zi;if(a||o){if(i.isRenderTargetTexture&&i.needsPMREMUpdate===!0){i.needsPMREMUpdate=!1;let c=e.get(i);return t===null&&(t=new Ns(r)),c=a?t.fromEquirectangular(i,c):t.fromCubemap(i,c),e.set(i,c),c.texture}if(e.has(i))return e.get(i).texture;{let c=i.image;if(a&&c&&c.height>0||o&&c&&(function(l){let h=0,d=6;for(let p=0;p<d;p++)l[p]!==void 0&&h++;return h===d})(c)){t===null&&(t=new Ns(r));let l=a?t.fromEquirectangular(i):t.fromCubemap(i);return e.set(i,l),i.addEventListener("dispose",n),l.texture}return null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function kh(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Vh(r,e,t,n){let i={},s=new WeakMap;function a(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let d in l.attributes)e.remove(l.attributes[d]);for(let d in l.morphAttributes){let p=l.morphAttributes[d];for(let f=0,v=p.length;f<v;f++)e.remove(p[f])}l.removeEventListener("dispose",a),delete i[l.id];let h=s.get(l);h&&(e.remove(h),s.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,d=c.attributes.position,p=0;if(h!==null){let y=h.array;p=h.version;for(let u=0,m=y.length;u<m;u+=3){let x=y[u+0],g=y[u+1],w=y[u+2];l.push(x,g,g,w,w,x)}}else{if(d===void 0)return;{let y=d.array;p=d.version;for(let u=0,m=y.length/3-1;u<m;u+=3){let x=u+0,g=u+1,w=u+2;l.push(x,g,g,w,w,x)}}}let f=new(Uc(l)?Is:Ls)(l,1);f.version=p;let v=s.get(c);v&&e.remove(v),s.set(c,f)}return{get:function(c,l){return i[l.id]===!0||(l.addEventListener("dispose",a),i[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let d in l)e.update(l[d],r.ARRAY_BUFFER);let h=c.morphAttributes;for(let d in h){let p=h[d];for(let f=0,v=p.length;f<v;f++)e.update(p[f],r.ARRAY_BUFFER)}},getWireframeAttribute:function(c){let l=s.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return s.get(c)}}}function Wh(r,e,t,n){let i=n.isWebGL2,s,a,o;this.setMode=function(c){s=c},this.setIndex=function(c){a=c.type,o=c.bytesPerElement},this.render=function(c,l){r.drawElements(s,l,a,c*o),t.update(l,s,1)},this.renderInstances=function(c,l,h){if(h===0)return;let d,p;if(i)d=r,p="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",d===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");d[p](s,l,a,c*o,h),t.update(l,s,h)},this.renderMultiDraw=function(c,l,h){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<h;p++)this.render(c[p]/o,l[p]);else{d.multiDrawElementsWEBGL(s,l,0,a,c,0,h);let p=0;for(let f=0;f<h;f++)p+=l[f];t.update(p,s,1)}}}function Xh(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function jh(r,e){return r[0]-e[0]}function qh(r,e){return Math.abs(e[1])-Math.abs(r[1])}function Yh(r,e,t){let n={},i=new Float32Array(8),s=new WeakMap,a=new dt,o=[];for(let c=0;c<8;c++)o[c]=[c,0];return{update:function(c,l,h){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let p=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=p!==void 0?p.length:0,v=s.get(l);if(v===void 0||v.count!==f){let F=function(){O.dispose(),s.delete(l),l.removeEventListener("dispose",F)};v!==void 0&&v.texture.dispose();let m=l.morphAttributes.position!==void 0,x=l.morphAttributes.normal!==void 0,g=l.morphAttributes.color!==void 0,w=l.morphAttributes.position||[],_=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],S=0;m===!0&&(S=1),x===!0&&(S=2),g===!0&&(S=3);let E=l.attributes.position.count*S,R=1;E>e.maxTextureSize&&(R=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let P=new Float32Array(E*R*4*f),O=new As(P,E,R,f);O.type=Hn,O.needsUpdate=!0;let L=4*S;for(let N=0;N<f;N++){let j=w[N],J=_[N],W=M[N],$=E*R*4*N;for(let Y=0;Y<j.count;Y++){let V=Y*L;m===!0&&(a.fromBufferAttribute(j,Y),P[$+V+0]=a.x,P[$+V+1]=a.y,P[$+V+2]=a.z,P[$+V+3]=0),x===!0&&(a.fromBufferAttribute(J,Y),P[$+V+4]=a.x,P[$+V+5]=a.y,P[$+V+6]=a.z,P[$+V+7]=0),g===!0&&(a.fromBufferAttribute(W,Y),P[$+V+8]=a.x,P[$+V+9]=a.y,P[$+V+10]=a.z,P[$+V+11]=W.itemSize===4?a.w:1)}}v={count:f,texture:O,size:new ue(E,R)},s.set(l,v),l.addEventListener("dispose",F)}let y=0;for(let m=0;m<d.length;m++)y+=d[m];let u=l.morphTargetsRelative?1:1-y;h.getUniforms().setValue(r,"morphTargetBaseInfluence",u),h.getUniforms().setValue(r,"morphTargetInfluences",d),h.getUniforms().setValue(r,"morphTargetsTexture",v.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",v.size)}else{let p=d===void 0?0:d.length,f=n[l.id];if(f===void 0||f.length!==p){f=[];for(let x=0;x<p;x++)f[x]=[x,0];n[l.id]=f}for(let x=0;x<p;x++){let g=f[x];g[0]=x,g[1]=d[x]}f.sort(qh);for(let x=0;x<8;x++)x<p&&f[x][1]?(o[x][0]=f[x][0],o[x][1]=f[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(jh);let v=l.morphAttributes.position,y=l.morphAttributes.normal,u=0;for(let x=0;x<8;x++){let g=o[x],w=g[0],_=g[1];w!==Number.MAX_SAFE_INTEGER&&_?(v&&l.getAttribute("morphTarget"+x)!==v[w]&&l.setAttribute("morphTarget"+x,v[w]),y&&l.getAttribute("morphNormal"+x)!==y[w]&&l.setAttribute("morphNormal"+x,y[w]),i[x]=_,u+=_):(v&&l.hasAttribute("morphTarget"+x)===!0&&l.deleteAttribute("morphTarget"+x),y&&l.hasAttribute("morphNormal"+x)===!0&&l.deleteAttribute("morphNormal"+x),i[x]=0)}let m=l.morphTargetsRelative?1:1-u;h.getUniforms().setValue(r,"morphTargetBaseInfluence",m),h.getUniforms().setValue(r,"morphTargetInfluences",i)}}}}function Zh(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,c=a.geometry,l=e.get(a,c);if(i.get(l)!==o&&(e.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return l},dispose:function(){i=new WeakMap}}}var Os=class extends Vt{constructor(e,t,n,i,s,a,o,c,l,h){if((h=h!==void 0?h:li)!==li&&h!==$i)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===li&&(n=On),n===void 0&&h===$i&&(n=oi),super(null,i,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Pt,this.minFilter=c!==void 0?c:Pt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Bc=new Vt,zc=new Os(1,1);zc.compareFunction=515;var Fc=new As,Gc=new Qa,kc=new Ds,Ql=[],ec=[],tc=new Float32Array(16),nc=new Float32Array(9),ic=new Float32Array(4);function sr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Ql[i];if(s===void 0&&(s=new Float32Array(i),Ql[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function ft(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function mt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Ks(r,e){let t=ec[e];t===void 0&&(t=new Int32Array(e),ec[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function $h(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Kh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ft(t,e))return;r.uniform2fv(this.addr,e),mt(t,e)}}function Jh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ft(t,e))return;r.uniform3fv(this.addr,e),mt(t,e)}}function Qh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ft(t,e))return;r.uniform4fv(this.addr,e),mt(t,e)}}function eu(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(ft(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),mt(t,e)}else{if(ft(t,n))return;ic.set(n),r.uniformMatrix2fv(this.addr,!1,ic),mt(t,n)}}function tu(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(ft(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),mt(t,e)}else{if(ft(t,n))return;nc.set(n),r.uniformMatrix3fv(this.addr,!1,nc),mt(t,n)}}function nu(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(ft(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),mt(t,e)}else{if(ft(t,n))return;tc.set(n),r.uniformMatrix4fv(this.addr,!1,tc),mt(t,n)}}function iu(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function ru(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ft(t,e))return;r.uniform2iv(this.addr,e),mt(t,e)}}function su(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ft(t,e))return;r.uniform3iv(this.addr,e),mt(t,e)}}function au(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ft(t,e))return;r.uniform4iv(this.addr,e),mt(t,e)}}function ou(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function lu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ft(t,e))return;r.uniform2uiv(this.addr,e),mt(t,e)}}function cu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ft(t,e))return;r.uniform3uiv(this.addr,e),mt(t,e)}}function hu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ft(t,e))return;r.uniform4uiv(this.addr,e),mt(t,e)}}function uu(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s=this.type===r.SAMPLER_2D_SHADOW?zc:Bc;t.setTexture2D(e||s,i)}function du(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Gc,i)}function pu(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||kc,i)}function fu(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Fc,i)}function mu(r,e){r.uniform1fv(this.addr,e)}function gu(r,e){let t=sr(e,this.size,2);r.uniform2fv(this.addr,t)}function yu(r,e){let t=sr(e,this.size,3);r.uniform3fv(this.addr,t)}function vu(r,e){let t=sr(e,this.size,4);r.uniform4fv(this.addr,t)}function _u(r,e){let t=sr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function xu(r,e){let t=sr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Mu(r,e){let t=sr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function bu(r,e){r.uniform1iv(this.addr,e)}function Eu(r,e){r.uniform2iv(this.addr,e)}function Su(r,e){r.uniform3iv(this.addr,e)}function Tu(r,e){r.uniform4iv(this.addr,e)}function wu(r,e){r.uniform1uiv(this.addr,e)}function Ru(r,e){r.uniform2uiv(this.addr,e)}function Au(r,e){r.uniform3uiv(this.addr,e)}function Cu(r,e){r.uniform4uiv(this.addr,e)}function Pu(r,e,t){let n=this.cache,i=e.length,s=Ks(t,i);ft(n,s)||(r.uniform1iv(this.addr,s),mt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Bc,s[a])}function Lu(r,e,t){let n=this.cache,i=e.length,s=Ks(t,i);ft(n,s)||(r.uniform1iv(this.addr,s),mt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Gc,s[a])}function Iu(r,e,t){let n=this.cache,i=e.length,s=Ks(t,i);ft(n,s)||(r.uniform1iv(this.addr,s),mt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||kc,s[a])}function Du(r,e,t){let n=this.cache,i=e.length,s=Ks(t,i);ft(n,s)||(r.uniform1iv(this.addr,s),mt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Fc,s[a])}var no=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return $h;case 35664:return Kh;case 35665:return Jh;case 35666:return Qh;case 35674:return eu;case 35675:return tu;case 35676:return nu;case 5124:case 35670:return iu;case 35667:case 35671:return ru;case 35668:case 35672:return su;case 35669:case 35673:return au;case 5125:return ou;case 36294:return lu;case 36295:return cu;case 36296:return hu;case 35678:case 36198:case 36298:case 36306:case 35682:return uu;case 35679:case 36299:case 36307:return du;case 35680:case 36300:case 36308:case 36293:return pu;case 36289:case 36303:case 36311:case 36292:return fu}})(t.type)}},io=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return mu;case 35664:return gu;case 35665:return yu;case 35666:return vu;case 35674:return _u;case 35675:return xu;case 35676:return Mu;case 5124:case 35670:return bu;case 35667:case 35671:return Eu;case 35668:case 35672:return Su;case 35669:case 35673:return Tu;case 5125:return wu;case 36294:return Ru;case 36295:return Au;case 36296:return Cu;case 35678:case 36198:case 36298:case 36306:case 35682:return Pu;case 35679:case 36299:case 36307:return Lu;case 35680:case 36300:case 36308:case 36293:return Iu;case 36289:case 36303:case 36311:case 36292:return Du}})(t.type)}},ro=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},Ha=/(\w+)(\])?(\[|\.)?/g;function rc(r,e){r.seq.push(e),r.map[e.id]=e}function Uu(r,e,t){let n=r.name,i=n.length;for(Ha.lastIndex=0;;){let s=Ha.exec(n),a=Ha.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o|=0),l===void 0||l==="["&&a+2===i){rc(t,l===void 0?new no(o,r,e):new io(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new ro(o),rc(t,h)),t=h}}}var qi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);Uu(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function sc(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var Nu=37297,Ou=0;function ac(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,c){let l=o.split(`
`),h=[],d=Math.max(c-6,0),p=Math.min(c+6,l.length);for(let f=d;f<p;f++){let v=f+1;h.push(`${v===c?">":" "} ${v}: ${l[f]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function Hu(r,e){let t=(function(n){let i=et.getPrimaries(et.workingColorSpace),s=et.getPrimaries(n),a;switch(i===s?a="":i===bs&&s===Ms?a="LinearDisplayP3ToLinearSRGB":i===Ms&&s===bs&&(a="LinearSRGBToLinearDisplayP3"),n){case wn:case $s:return[a,"LinearTransferOETF"];case Je:case zo:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[a,"LinearTransferOETF"]}})(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Bu(r,e){let t;switch(e){case ch:t="Linear";break;case hh:t="Reinhard";break;case uh:t="OptimizedCineon";break;case dh:t="ACESFilmic";break;case fh:t="AgX";break;case ph:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Gi(r){return r!==""}function oc(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lc(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zu=/^[ \t]*#include +<([\w\d./]+)>/gm;function so(r){return r.replace(zu,Gu)}var Fu=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Gu(r,e){let t=Fe[e];if(t===void 0){let n=Fu.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return so(t)}var ku=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cc(r){return r.replace(ku,Vu)}function Vu(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function hc(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Wu(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=(function(L){let F="SHADOWMAP_TYPE_BASIC";return L.shadowMapType===Sc?F="SHADOWMAP_TYPE_PCF":L.shadowMapType===ah?F="SHADOWMAP_TYPE_PCF_SOFT":L.shadowMapType===En&&(F="SHADOWMAP_TYPE_VSM"),F})(t),l=(function(L){let F="ENVMAP_TYPE_CUBE";if(L.envMap)switch(L.envMapMode){case Yi:case Zi:F="ENVMAP_TYPE_CUBE";break;case Zs:F="ENVMAP_TYPE_CUBE_UV"}return F})(t),h=(function(L){let F="ENVMAP_MODE_REFLECTION";return L.envMap&&L.envMapMode===Zi&&(F="ENVMAP_MODE_REFRACTION"),F})(t),d=(function(L){let F="ENVMAP_BLENDING_NONE";if(L.envMap)switch(L.combine){case Ys:F="ENVMAP_BLENDING_MULTIPLY";break;case oh:F="ENVMAP_BLENDING_MIX";break;case lh:F="ENVMAP_BLENDING_ADD"}return F})(t),p=(function(L){let F=L.envMapCubeUVHeight;if(F===null)return null;let N=Math.log2(F)-2,j=1/F;return{texelWidth:1/(3*Math.max(Math.pow(2,N),112)),texelHeight:j,maxMip:N}})(t),f=t.isWebGL2?"":(function(L){return[L.extensionDerivatives||L.envMapCubeUVHeight||L.bumpMap||L.normalMapTangentSpace||L.clearcoatNormalMap||L.flatShading||L.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(L.extensionFragDepth||L.logarithmicDepthBuffer)&&L.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",L.extensionDrawBuffers&&L.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(L.extensionShaderTextureLOD||L.envMap||L.transmission)&&L.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Gi).join(`
`)})(t),v=(function(L){return[L.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Gi).join(`
`)})(t),y=(function(L){let F=[];for(let N in L){let j=L[N];j!==!1&&F.push("#define "+N+" "+j)}return F.join(`
`)})(s),u=i.createProgram(),m,x,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Gi).join(`
`),m.length>0&&(m+=`
`),x=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Gi).join(`
`),x.length>0&&(x+=`
`)):(m=[hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gi).join(`
`),x=[f,hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bn?"#define TONE_MAPPING":"",t.toneMapping!==Bn?Fe.tonemapping_pars_fragment:"",t.toneMapping!==Bn?Bu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,Hu("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gi).join(`
`)),a=so(a),a=oc(a,t),a=lc(a,t),o=so(o),o=oc(o,t),o=lc(o,t),a=cc(a),o=cc(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[v,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let w=g+m+a,_=g+x+o,M=sc(i,i.VERTEX_SHADER,w),S=sc(i,i.FRAGMENT_SHADER,_);function E(L){if(r.debug.checkShaderErrors){let F=i.getProgramInfoLog(u).trim(),N=i.getShaderInfoLog(M).trim(),j=i.getShaderInfoLog(S).trim(),J=!0,W=!0;if(i.getProgramParameter(u,i.LINK_STATUS)===!1)if(J=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,u,M,S);else{let $=ac(i,M,"vertex"),Y=ac(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(u,i.VALIDATE_STATUS)+`

Program Info Log: `+F+`
`+$+`
`+Y)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):N!==""&&j!==""||(W=!1);W&&(L.diagnostics={runnable:J,programLog:F,vertexShader:{log:N,prefix:m},fragmentShader:{log:j,prefix:x}})}i.deleteShader(M),i.deleteShader(S),R=new qi(i,u),P=(function(F,N){let j={},J=F.getProgramParameter(N,F.ACTIVE_ATTRIBUTES);for(let W=0;W<J;W++){let $=F.getActiveAttrib(N,W),Y=$.name,V=1;$.type===F.FLOAT_MAT2&&(V=2),$.type===F.FLOAT_MAT3&&(V=3),$.type===F.FLOAT_MAT4&&(V=4),j[Y]={type:$.type,location:F.getAttribLocation(N,Y),locationSize:V}}return j})(i,u)}let R,P;i.attachShader(u,M),i.attachShader(u,S),t.index0AttributeName!==void 0?i.bindAttribLocation(u,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(u,0,"position"),i.linkProgram(u),this.getUniforms=function(){return R===void 0&&E(this),R},this.getAttributes=function(){return P===void 0&&E(this),P};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=i.getProgramParameter(u,Nu)),O},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(u),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ou++,this.cacheKey=e,this.usedTimes=1,this.program=u,this.vertexShader=M,this.fragmentShader=S,this}var Xu=0,ao=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new oo(e),t.set(e,n)),n}},oo=class{constructor(e){this.id=Xu++,this.code=e,this.usedTimes=0}};function ju(r,e,t,n,i,s,a){let o=new Ps,c=new ao,l=[],h=i.isWebGL2,d=i.logarithmicDepthBuffer,p=i.vertexTextures,f=i.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(u){return u===0?"uv":`uv${u}`}return{getParameters:function(u,m,x,g,w){let _=g.fog,M=w.geometry,S=u.isMeshStandardMaterial?g.environment:null,E=(u.isMeshStandardMaterial?t:e).get(u.envMap||S),R=E&&E.mapping===Zs?E.image.height:null,P=v[u.type];u.precision!==null&&(f=i.getMaxPrecision(u.precision),f!==u.precision&&console.warn("THREE.WebGLProgram.getParameters:",u.precision,"not supported, using",f,"instead."));let O=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,L=O!==void 0?O.length:0,F,N,j,J,W=0;if(M.morphAttributes.position!==void 0&&(W=1),M.morphAttributes.normal!==void 0&&(W=2),M.morphAttributes.color!==void 0&&(W=3),P){let ht=cn[P];F=ht.vertexShader,N=ht.fragmentShader}else F=u.vertexShader,N=u.fragmentShader,c.update(u),j=c.getVertexShaderID(u),J=c.getFragmentShaderID(u);let $=r.getRenderTarget(),Y=w.isInstancedMesh===!0,V=w.isBatchedMesh===!0,B=!!u.map,Z=!!u.matcap,C=!!E,A=!!u.aoMap,G=!!u.lightMap,Q=!!u.bumpMap,H=!!u.normalMap,K=!!u.displacementMap,k=!!u.emissiveMap,X=!!u.metalnessMap,ee=!!u.roughnessMap,re=u.anisotropy>0,ae=u.clearcoat>0,D=u.iridescence>0,ce=u.sheen>0,te=u.transmission>0,ne=re&&!!u.anisotropyMap,pe=ae&&!!u.clearcoatMap,ve=ae&&!!u.clearcoatNormalMap,_e=ae&&!!u.clearcoatRoughnessMap,Me=D&&!!u.iridescenceMap,Ue=D&&!!u.iridescenceThicknessMap,xe=ce&&!!u.sheenColorMap,Ee=ce&&!!u.sheenRoughnessMap,Oe=!!u.specularMap,Ke=!!u.specularColorMap,Ce=!!u.specularIntensityMap,je=te&&!!u.transmissionMap,ze=te&&!!u.thicknessMap,xi=!!u.gradientMap,qt=!!u.alphaMap,an=u.alphaTest>0,wt=!!u.alphaHash,Rt=!!u.extensions,on=!!M.attributes.uv1,oe=!!M.attributes.uv2,Mi=!!M.attributes.uv3,Xn=Bn;return u.toneMapped&&($!==null&&$.isXRRenderTarget!==!0||(Xn=r.toneMapping)),{isWebGL2:h,shaderID:P,shaderType:u.type,shaderName:u.name,vertexShader:F,fragmentShader:N,defines:u.defines,customVertexShaderID:j,customFragmentShaderID:J,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:f,batching:V,instancing:Y,instancingColor:Y&&w.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:$===null?r.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:wn,map:B,matcap:Z,envMap:C,envMapMode:C&&E.mapping,envMapCubeUVHeight:R,aoMap:A,lightMap:G,bumpMap:Q,normalMap:H,displacementMap:p&&K,emissiveMap:k,normalMapObjectSpace:H&&u.normalMapType===1,normalMapTangentSpace:H&&u.normalMapType===0,metalnessMap:X,roughnessMap:ee,anisotropy:re,anisotropyMap:ne,clearcoat:ae,clearcoatMap:pe,clearcoatNormalMap:ve,clearcoatRoughnessMap:_e,iridescence:D,iridescenceMap:Me,iridescenceThicknessMap:Ue,sheen:ce,sheenColorMap:xe,sheenRoughnessMap:Ee,specularMap:Oe,specularColorMap:Ke,specularIntensityMap:Ce,transmission:te,transmissionMap:je,thicknessMap:ze,gradientMap:xi,opaque:u.transparent===!1&&u.blending===1,alphaMap:qt,alphaTest:an,alphaHash:wt,combine:u.combine,mapUv:B&&y(u.map.channel),aoMapUv:A&&y(u.aoMap.channel),lightMapUv:G&&y(u.lightMap.channel),bumpMapUv:Q&&y(u.bumpMap.channel),normalMapUv:H&&y(u.normalMap.channel),displacementMapUv:K&&y(u.displacementMap.channel),emissiveMapUv:k&&y(u.emissiveMap.channel),metalnessMapUv:X&&y(u.metalnessMap.channel),roughnessMapUv:ee&&y(u.roughnessMap.channel),anisotropyMapUv:ne&&y(u.anisotropyMap.channel),clearcoatMapUv:pe&&y(u.clearcoatMap.channel),clearcoatNormalMapUv:ve&&y(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&y(u.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&y(u.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&y(u.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&y(u.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&y(u.sheenRoughnessMap.channel),specularMapUv:Oe&&y(u.specularMap.channel),specularColorMapUv:Ke&&y(u.specularColorMap.channel),specularIntensityMapUv:Ce&&y(u.specularIntensityMap.channel),transmissionMapUv:je&&y(u.transmissionMap.channel),thicknessMapUv:ze&&y(u.thicknessMap.channel),alphaMapUv:qt&&y(u.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(H||re),vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,vertexUv1s:on,vertexUv2s:oe,vertexUv3s:Mi,pointsUvs:w.isPoints===!0&&!!M.attributes.uv&&(B||qt),fog:!!_,useFog:u.fog===!0,fogExp2:_&&_.isFogExp2,flatShading:u.flatShading===!0,sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:w.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:W,numDirLights:m.directional.length,numPointLights:m.point.length,numSpotLights:m.spot.length,numSpotLightMaps:m.spotLightMap.length,numRectAreaLights:m.rectArea.length,numHemiLights:m.hemi.length,numDirLightShadows:m.directionalShadowMap.length,numPointLightShadows:m.pointShadowMap.length,numSpotLightShadows:m.spotShadowMap.length,numSpotLightShadowsWithMaps:m.numSpotLightShadowsWithMaps,numLightProbes:m.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:u.dithering,shadowMapEnabled:r.shadowMap.enabled&&x.length>0,shadowMapType:r.shadowMap.type,toneMapping:Xn,useLegacyLights:r._useLegacyLights,decodeVideoTexture:B&&u.map.isVideoTexture===!0&&et.getTransfer(u.map.colorSpace)===it,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===2,flipSided:u.side===Tt,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionDerivatives:Rt&&u.extensions.derivatives===!0,extensionFragDepth:Rt&&u.extensions.fragDepth===!0,extensionDrawBuffers:Rt&&u.extensions.drawBuffers===!0,extensionShaderTextureLOD:Rt&&u.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Rt&&u.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()}},getProgramCacheKey:function(u){let m=[];if(u.shaderID?m.push(u.shaderID):(m.push(u.customVertexShaderID),m.push(u.customFragmentShaderID)),u.defines!==void 0)for(let x in u.defines)m.push(x),m.push(u.defines[x]);return u.isRawShaderMaterial===!1&&((function(x,g){x.push(g.precision),x.push(g.outputColorSpace),x.push(g.envMapMode),x.push(g.envMapCubeUVHeight),x.push(g.mapUv),x.push(g.alphaMapUv),x.push(g.lightMapUv),x.push(g.aoMapUv),x.push(g.bumpMapUv),x.push(g.normalMapUv),x.push(g.displacementMapUv),x.push(g.emissiveMapUv),x.push(g.metalnessMapUv),x.push(g.roughnessMapUv),x.push(g.anisotropyMapUv),x.push(g.clearcoatMapUv),x.push(g.clearcoatNormalMapUv),x.push(g.clearcoatRoughnessMapUv),x.push(g.iridescenceMapUv),x.push(g.iridescenceThicknessMapUv),x.push(g.sheenColorMapUv),x.push(g.sheenRoughnessMapUv),x.push(g.specularMapUv),x.push(g.specularColorMapUv),x.push(g.specularIntensityMapUv),x.push(g.transmissionMapUv),x.push(g.thicknessMapUv),x.push(g.combine),x.push(g.fogExp2),x.push(g.sizeAttenuation),x.push(g.morphTargetsCount),x.push(g.morphAttributeCount),x.push(g.numDirLights),x.push(g.numPointLights),x.push(g.numSpotLights),x.push(g.numSpotLightMaps),x.push(g.numHemiLights),x.push(g.numRectAreaLights),x.push(g.numDirLightShadows),x.push(g.numPointLightShadows),x.push(g.numSpotLightShadows),x.push(g.numSpotLightShadowsWithMaps),x.push(g.numLightProbes),x.push(g.shadowMapType),x.push(g.toneMapping),x.push(g.numClippingPlanes),x.push(g.numClipIntersection),x.push(g.depthPacking)})(m,u),(function(x,g){o.disableAll(),g.isWebGL2&&o.enable(0),g.supportsVertexTextures&&o.enable(1),g.instancing&&o.enable(2),g.instancingColor&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),x.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.skinning&&o.enable(4),g.morphTargets&&o.enable(5),g.morphNormals&&o.enable(6),g.morphColors&&o.enable(7),g.premultipliedAlpha&&o.enable(8),g.shadowMapEnabled&&o.enable(9),g.useLegacyLights&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),x.push(o.mask)})(m,u),m.push(r.outputColorSpace)),m.push(u.customProgramCacheKey),m.join()},getUniforms:function(u){let m=v[u.type],x;if(m){let g=cn[m];x=Lh.clone(g.uniforms)}else x=u.uniforms;return x},acquireProgram:function(u,m){let x;for(let g=0,w=l.length;g<w;g++){let _=l[g];if(_.cacheKey===m){x=_,++x.usedTimes;break}}return x===void 0&&(x=new Wu(r,m,u,s),l.push(x)),x},releaseProgram:function(u){if(--u.usedTimes==0){let m=l.indexOf(u);l[m]=l[l.length-1],l.pop(),u.destroy()}},releaseShaderCache:function(u){c.remove(u)},programs:l,dispose:function(){c.dispose()}}}function qu(){let r=new WeakMap;return{get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function Yu(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function uc(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function dc(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,c,l,h,d){let p=r[e];return p===void 0?(p={id:a.id,object:a,geometry:o,material:c,groupOrder:l,renderOrder:a.renderOrder,z:h,group:d},r[e]=p):(p.id=a.id,p.object=a,p.geometry=o,p.material=c,p.groupOrder=l,p.renderOrder=a.renderOrder,p.z=h,p.group=d),e++,p}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,c,l,h,d){let p=s(a,o,c,l,h,d);c.transmission>0?n.push(p):c.transparent===!0?i.push(p):t.push(p)},unshift:function(a,o,c,l,h,d){let p=s(a,o,c,l,h,d);c.transmission>0?n.unshift(p):c.transparent===!0?i.unshift(p):t.unshift(p)},finish:function(){for(let a=e,o=r.length;a<o;a++){let c=r[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Yu),n.length>1&&n.sort(o||uc),i.length>1&&i.sort(o||uc)}}}function Zu(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new dc,r.set(e,[i])):t>=n.length?(i=new dc,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function $u(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Te};break;case"SpotLight":t={position:new I,direction:new I,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new I,halfWidth:new I,halfHeight:new I}}return r[e.id]=t,t}}}var Ku=0;function Ju(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Qu(r,e){let t=new $u,n=(function(){let c={};return{get:function(l){if(c[l.id]!==void 0)return c[l.id];let h;switch(l.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3}}return c[l.id]=h,h}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let s=new I,a=new Ge,o=new Ge;return{setup:function(c,l){let h=0,d=0,p=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let f=0,v=0,y=0,u=0,m=0,x=0,g=0,w=0,_=0,M=0,S=0;c.sort(Ju);let E=l===!0?Math.PI:1;for(let P=0,O=c.length;P<O;P++){let L=c[P],F=L.color,N=L.intensity,j=L.distance,J=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=F.r*N*E,d+=F.g*N*E,p+=F.b*N*E;else if(L.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(L.sh.coefficients[W],N);S++}else if(L.isDirectionalLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity*E),L.castShadow){let $=L.shadow,Y=n.get(L);Y.shadowBias=$.bias,Y.shadowNormalBias=$.normalBias,Y.shadowRadius=$.radius,Y.shadowMapSize=$.mapSize,i.directionalShadow[f]=Y,i.directionalShadowMap[f]=J,i.directionalShadowMatrix[f]=L.shadow.matrix,x++}i.directional[f]=W,f++}else if(L.isSpotLight){let W=t.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(F).multiplyScalar(N*E),W.distance=j,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,i.spot[y]=W;let $=L.shadow;if(L.map&&(i.spotLightMap[_]=L.map,_++,$.updateMatrices(L),L.castShadow&&M++),i.spotLightMatrix[y]=$.matrix,L.castShadow){let Y=n.get(L);Y.shadowBias=$.bias,Y.shadowNormalBias=$.normalBias,Y.shadowRadius=$.radius,Y.shadowMapSize=$.mapSize,i.spotShadow[y]=Y,i.spotShadowMap[y]=J,w++}y++}else if(L.isRectAreaLight){let W=t.get(L);W.color.copy(F).multiplyScalar(N),W.halfWidth.set(.5*L.width,0,0),W.halfHeight.set(0,.5*L.height,0),i.rectArea[u]=W,u++}else if(L.isPointLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity*E),W.distance=L.distance,W.decay=L.decay,L.castShadow){let $=L.shadow,Y=n.get(L);Y.shadowBias=$.bias,Y.shadowNormalBias=$.normalBias,Y.shadowRadius=$.radius,Y.shadowMapSize=$.mapSize,Y.shadowCameraNear=$.camera.near,Y.shadowCameraFar=$.camera.far,i.pointShadow[v]=Y,i.pointShadowMap[v]=J,i.pointShadowMatrix[v]=L.shadow.matrix,g++}i.point[v]=W,v++}else if(L.isHemisphereLight){let W=t.get(L);W.skyColor.copy(L.color).multiplyScalar(N*E),W.groundColor.copy(L.groundColor).multiplyScalar(N*E),i.hemi[m]=W,m++}}u>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=p;let R=i.hash;R.directionalLength===f&&R.pointLength===v&&R.spotLength===y&&R.rectAreaLength===u&&R.hemiLength===m&&R.numDirectionalShadows===x&&R.numPointShadows===g&&R.numSpotShadows===w&&R.numSpotMaps===_&&R.numLightProbes===S||(i.directional.length=f,i.spot.length=y,i.rectArea.length=u,i.point.length=v,i.hemi.length=m,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=w+_-M,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=S,R.directionalLength=f,R.pointLength=v,R.spotLength=y,R.rectAreaLength=u,R.hemiLength=m,R.numDirectionalShadows=x,R.numPointShadows=g,R.numSpotShadows=w,R.numSpotMaps=_,R.numLightProbes=S,i.version=Ku++)},setupView:function(c,l){let h=0,d=0,p=0,f=0,v=0,y=l.matrixWorldInverse;for(let u=0,m=c.length;u<m;u++){let x=c[u];if(x.isDirectionalLight){let g=i.directional[h];g.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(y),h++}else if(x.isSpotLight){let g=i.spot[p];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(y),g.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(y),p++}else if(x.isRectAreaLight){let g=i.rectArea[f];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(y),o.identity(),a.copy(x.matrixWorld),a.premultiply(y),o.extractRotation(a),g.halfWidth.set(.5*x.width,0,0),g.halfHeight.set(0,.5*x.height,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),f++}else if(x.isPointLight){let g=i.point[d];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(y),d++}else if(x.isHemisphereLight){let g=i.hemi[v];g.direction.setFromMatrixPosition(x.matrixWorld),g.direction.transformDirection(y),v++}}},state:i}}function pc(r,e){let t=new Qu(r,e),n=[],i=[];return{init:function(){n.length=0,i.length=0},state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:function(s){t.setup(n,s)},setupLightsView:function(s){t.setupView(n,s)},pushLight:function(s){n.push(s)},pushShadow:function(s){i.push(s)}}}function ed(r,e){let t=new WeakMap;return{get:function(n,i=0){let s=t.get(n),a;return s===void 0?(a=new pc(r,e),t.set(n,[a])):i>=s.length?(a=new pc(r,e),s.push(a)):a=s[i],a},dispose:function(){t=new WeakMap}}}var lo=class extends An{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},co=class extends An{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function td(r,e,t){let n=new er,i=new ue,s=new ue,a=new dt,o=new lo({depthPacking:3201}),c=new co,l={},h=t.maxTextureSize,d={[Fn]:Tt,[Tt]:Fn,2:2},p=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:`void main() {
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
}`}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let v=new Qe;v.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new le(v,p),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sc;let m=this.type;function x(M,S){let E=e.update(y);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Rn(i.x,i.y)),p.uniforms.shadow_pass.value=M.map.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(S,null,E,p,y,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(S,null,E,f,y,null)}function g(M,S,E,R){let P=null,O=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(O!==void 0)P=O;else if(P=E.isPointLight===!0?c:o,r.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let L=P.uuid,F=S.uuid,N=l[L];N===void 0&&(N={},l[L]=N);let j=N[F];j===void 0&&(j=P.clone(),N[F]=j,S.addEventListener("dispose",_)),P=j}return P.visible=S.visible,P.wireframe=S.wireframe,P.side=R===En?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:d[S.side],P.alphaMap=S.alphaMap,P.alphaTest=S.alphaTest,P.map=S.map,P.clipShadows=S.clipShadows,P.clippingPlanes=S.clippingPlanes,P.clipIntersection=S.clipIntersection,P.displacementMap=S.displacementMap,P.displacementScale=S.displacementScale,P.displacementBias=S.displacementBias,P.wireframeLinewidth=S.wireframeLinewidth,P.linewidth=S.linewidth,E.isPointLight===!0&&P.isMeshDistanceMaterial===!0&&(r.properties.get(P).light=E),P}function w(M,S,E,R,P){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===En)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let L=e.update(M),F=M.material;if(Array.isArray(F)){let N=L.groups;for(let j=0,J=N.length;j<J;j++){let W=N[j],$=F[W.materialIndex];if($&&$.visible){let Y=g(M,$,R,P);M.onBeforeShadow(r,M,S,E,L,Y,W),r.renderBufferDirect(E,null,L,Y,M,W),M.onAfterShadow(r,M,S,E,L,Y,W)}}}else if(F.visible){let N=g(M,F,R,P);M.onBeforeShadow(r,M,S,E,L,N,null),r.renderBufferDirect(E,null,L,N,M,null),M.onAfterShadow(r,M,S,E,L,N,null)}}let O=M.children;for(let L=0,F=O.length;L<F;L++)w(O[L],S,E,R,P)}function _(M){M.target.removeEventListener("dispose",_);for(let S in l){let E=l[S],R=M.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}this.render=function(M,S,E){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||M.length===0)return;let R=r.getRenderTarget(),P=r.getActiveCubeFace(),O=r.getActiveMipmapLevel(),L=r.state;L.setBlending(0),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let F=m!==En&&this.type===En,N=m===En&&this.type!==En;for(let j=0,J=M.length;j<J;j++){let W=M[j],$=W.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;i.copy($.mapSize);let Y=$.getFrameExtents();if(i.multiply(Y),s.copy($.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Y.x),i.x=s.x*Y.x,$.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Y.y),i.y=s.y*Y.y,$.mapSize.y=s.y)),$.map===null||F===!0||N===!0){let B=this.type!==En?{minFilter:Pt,magFilter:Pt}:{};$.map!==null&&$.map.dispose(),$.map=new Rn(i.x,i.y,B),$.map.texture.name=W.name+".shadowMap",$.camera.updateProjectionMatrix()}r.setRenderTarget($.map),r.clear();let V=$.getViewportCount();for(let B=0;B<V;B++){let Z=$.getViewport(B);a.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),L.viewport(a),$.updateMatrices(W,B),n=$.getFrustum(),w(S,E,$.camera,W,this.type)}$.isPointLightShadow!==!0&&this.type===En&&x($,E),$.needsUpdate=!1}m=this.type,u.needsUpdate=!1,r.setRenderTarget(R,P,O)}}function nd(r,e,t){let n=t.isWebGL2,i=new function(){let D=!1,ce=new dt,te=null,ne=new dt(0,0,0,0);return{setMask:function(pe){te===pe||D||(r.colorMask(pe,pe,pe,pe),te=pe)},setLocked:function(pe){D=pe},setClear:function(pe,ve,_e,Me,Ue){Ue===!0&&(pe*=Me,ve*=Me,_e*=Me),ce.set(pe,ve,_e,Me),ne.equals(ce)===!1&&(r.clearColor(pe,ve,_e,Me),ne.copy(ce))},reset:function(){D=!1,te=null,ne.set(-1,0,0,0)}}},s=new function(){let D=!1,ce=null,te=null,ne=null;return{setTest:function(pe){pe?Q(r.DEPTH_TEST):H(r.DEPTH_TEST)},setMask:function(pe){ce===pe||D||(r.depthMask(pe),ce=pe)},setFunc:function(pe){if(te!==pe){switch(pe){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}te=pe}},setLocked:function(pe){D=pe},setClear:function(pe){ne!==pe&&(r.clearDepth(pe),ne=pe)},reset:function(){D=!1,ce=null,te=null,ne=null}}},a=new function(){let D=!1,ce=null,te=null,ne=null,pe=null,ve=null,_e=null,Me=null,Ue=null;return{setTest:function(xe){D||(xe?Q(r.STENCIL_TEST):H(r.STENCIL_TEST))},setMask:function(xe){ce===xe||D||(r.stencilMask(xe),ce=xe)},setFunc:function(xe,Ee,Oe){te===xe&&ne===Ee&&pe===Oe||(r.stencilFunc(xe,Ee,Oe),te=xe,ne=Ee,pe=Oe)},setOp:function(xe,Ee,Oe){ve===xe&&_e===Ee&&Me===Oe||(r.stencilOp(xe,Ee,Oe),ve=xe,_e=Ee,Me=Oe)},setLocked:function(xe){D=xe},setClear:function(xe){Ue!==xe&&(r.clearStencil(xe),Ue=xe)},reset:function(){D=!1,ce=null,te=null,ne=null,pe=null,ve=null,_e=null,Me=null,Ue=null}}},o=new WeakMap,c=new WeakMap,l={},h={},d=new WeakMap,p=[],f=null,v=!1,y=null,u=null,m=null,x=null,g=null,w=null,_=null,M=new Te(0,0,0),S=0,E=!1,R=null,P=null,O=null,L=null,F=null,N=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,J=0,W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),j=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),j=J>=2);let $=null,Y={},V=r.getParameter(r.SCISSOR_BOX),B=r.getParameter(r.VIEWPORT),Z=new dt().fromArray(V),C=new dt().fromArray(B);function A(D,ce,te,ne){let pe=new Uint8Array(4),ve=r.createTexture();r.bindTexture(D,ve),r.texParameteri(D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(D,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let _e=0;_e<te;_e++)!n||D!==r.TEXTURE_3D&&D!==r.TEXTURE_2D_ARRAY?r.texImage2D(ce+_e,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,pe):r.texImage3D(ce,0,r.RGBA,1,1,ne,0,r.RGBA,r.UNSIGNED_BYTE,pe);return ve}let G={};function Q(D){l[D]!==!0&&(r.enable(D),l[D]=!0)}function H(D){l[D]!==!1&&(r.disable(D),l[D]=!1)}G[r.TEXTURE_2D]=A(r.TEXTURE_2D,r.TEXTURE_2D,1),G[r.TEXTURE_CUBE_MAP]=A(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(G[r.TEXTURE_2D_ARRAY]=A(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),G[r.TEXTURE_3D]=A(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),i.setClear(0,0,0,1),s.setClear(1),a.setClear(0),Q(r.DEPTH_TEST),s.setFunc(3),ee(!1),re(1),Q(r.CULL_FACE),X(0);let K={[ni]:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};if(n)K[103]=r.MIN,K[104]=r.MAX;else{let D=e.get("EXT_blend_minmax");D!==null&&(K[103]=D.MIN_EXT,K[104]=D.MAX_EXT)}let k={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,[Wa]:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,[Xa]:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function X(D,ce,te,ne,pe,ve,_e,Me,Ue,xe){if(D!==0){if(v===!1&&(Q(r.BLEND),v=!0),D===5)pe=pe||ce,ve=ve||te,_e=_e||ne,ce===u&&pe===g||(r.blendEquationSeparate(K[ce],K[pe]),u=ce,g=pe),te===m&&ne===x&&ve===w&&_e===_||(r.blendFuncSeparate(k[te],k[ne],k[ve],k[_e]),m=te,x=ne,w=ve,_=_e),Me.equals(M)!==!1&&Ue===S||(r.blendColor(Me.r,Me.g,Me.b,Ue),M.copy(Me),S=Ue),y=D,E=!1;else if(D!==y||xe!==E){if(u===ni&&g===ni||(r.blendEquation(r.FUNC_ADD),u=ni,g=ni),xe)switch(D){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D)}else switch(D){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D)}m=null,x=null,w=null,_=null,M.set(0,0,0),S=0,y=D,E=xe}}else v===!0&&(H(r.BLEND),v=!1)}function ee(D){R!==D&&(D?r.frontFace(r.CW):r.frontFace(r.CCW),R=D)}function re(D){D!==0?(Q(r.CULL_FACE),D!==P&&(D===1?r.cullFace(r.BACK):D===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):H(r.CULL_FACE),P=D}function ae(D,ce,te){D?(Q(r.POLYGON_OFFSET_FILL),L===ce&&F===te||(r.polygonOffset(ce,te),L=ce,F=te)):H(r.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:s,stencil:a},enable:Q,disable:H,bindFramebuffer:function(D,ce){return h[D]!==ce&&(r.bindFramebuffer(D,ce),h[D]=ce,n&&(D===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=ce),D===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=ce)),!0)},drawBuffers:function(D,ce){let te=p,ne=!1;if(D)if(te=d.get(ce),te===void 0&&(te=[],d.set(ce,te)),D.isWebGLMultipleRenderTargets){let pe=D.texture;if(te.length!==pe.length||te[0]!==r.COLOR_ATTACHMENT0){for(let ve=0,_e=pe.length;ve<_e;ve++)te[ve]=r.COLOR_ATTACHMENT0+ve;te.length=pe.length,ne=!0}}else te[0]!==r.COLOR_ATTACHMENT0&&(te[0]=r.COLOR_ATTACHMENT0,ne=!0);else te[0]!==r.BACK&&(te[0]=r.BACK,ne=!0);ne&&(t.isWebGL2?r.drawBuffers(te):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(te))},useProgram:function(D){return f!==D&&(r.useProgram(D),f=D,!0)},setBlending:X,setMaterial:function(D,ce){D.side===2?H(r.CULL_FACE):Q(r.CULL_FACE);let te=D.side===Tt;ce&&(te=!te),ee(te),D.blending===1&&D.transparent===!1?X(0):X(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),s.setFunc(D.depthFunc),s.setTest(D.depthTest),s.setMask(D.depthWrite),i.setMask(D.colorWrite);let ne=D.stencilWrite;a.setTest(ne),ne&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ae(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Q(r.SAMPLE_ALPHA_TO_COVERAGE):H(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ee,setCullFace:re,setLineWidth:function(D){D!==O&&(j&&r.lineWidth(D),O=D)},setPolygonOffset:ae,setScissorTest:function(D){D?Q(r.SCISSOR_TEST):H(r.SCISSOR_TEST)},activeTexture:function(D){D===void 0&&(D=r.TEXTURE0+N-1),$!==D&&(r.activeTexture(D),$=D)},bindTexture:function(D,ce,te){te===void 0&&(te=$===null?r.TEXTURE0+N-1:$);let ne=Y[te];ne===void 0&&(ne={type:void 0,texture:void 0},Y[te]=ne),ne.type===D&&ne.texture===ce||($!==te&&(r.activeTexture(te),$=te),r.bindTexture(D,ce||G[D]),ne.type=D,ne.texture=ce)},unbindTexture:function(){let D=Y[$];D!==void 0&&D.type!==void 0&&(r.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},updateUBOMapping:function(D,ce){let te=c.get(ce);te===void 0&&(te=new WeakMap,c.set(ce,te));let ne=te.get(D);ne===void 0&&(ne=r.getUniformBlockIndex(ce,D.name),te.set(D,ne))},uniformBlockBinding:function(D,ce){let te=c.get(ce).get(D);o.get(ce)!==te&&(r.uniformBlockBinding(ce,te,D.__bindingPointIndex),o.set(ce,te))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},scissor:function(D){Z.equals(D)===!1&&(r.scissor(D.x,D.y,D.z,D.w),Z.copy(D))},viewport:function(D){C.equals(D)===!1&&(r.viewport(D.x,D.y,D.z,D.w),C.copy(D))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),n===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),l={},$=null,Y={},h={},d=new WeakMap,p=[],f=null,v=!1,y=null,u=null,m=null,x=null,g=null,w=null,_=null,M=new Te(0,0,0),S=0,E=!1,R=null,P=null,O=null,L=null,F=null,Z.set(0,0,r.canvas.width,r.canvas.height),C.set(0,0,r.canvas.width,r.canvas.height),i.reset(),s.reset(),a.reset()}}}function id(r,e,t,n,i,s,a){let o=i.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,A){return f?new OffscreenCanvas(C,A):Ts("canvas")}function y(C,A,G,Q){let H=1;if((C.width>Q||C.height>Q)&&(H=Q/Math.max(C.width,C.height)),H<1||A===!0){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){let K=A?Ss:Math.floor,k=K(H*C.width),X=K(H*C.height);d===void 0&&(d=v(k,X));let ee=G?v(k,X):d;return ee.width=k,ee.height=X,ee.getContext("2d").drawImage(C,0,0,k,X),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+k+"x"+X+")."),ee}return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C}return C}function u(C){return Ka(C.width)&&Ka(C.height)}function m(C,A){return C.generateMipmaps&&A&&C.minFilter!==Pt&&C.minFilter!==Qt}function x(C){r.generateMipmap(C)}function g(C,A,G,Q,H=!1){if(o===!1)return A;if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K=A;if(A===r.RED&&(G===r.FLOAT&&(K=r.R32F),G===r.HALF_FLOAT&&(K=r.R16F),G===r.UNSIGNED_BYTE&&(K=r.R8)),A===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(K=r.R8UI),G===r.UNSIGNED_SHORT&&(K=r.R16UI),G===r.UNSIGNED_INT&&(K=r.R32UI),G===r.BYTE&&(K=r.R8I),G===r.SHORT&&(K=r.R16I),G===r.INT&&(K=r.R32I)),A===r.RG&&(G===r.FLOAT&&(K=r.RG32F),G===r.HALF_FLOAT&&(K=r.RG16F),G===r.UNSIGNED_BYTE&&(K=r.RG8)),A===r.RGBA){let k=H?xs:et.getTransfer(Q);G===r.FLOAT&&(K=r.RGBA32F),G===r.HALF_FLOAT&&(K=r.RGBA16F),G===r.UNSIGNED_BYTE&&(K=k===it?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return K!==r.R16F&&K!==r.R32F&&K!==r.RG16F&&K!==r.RG32F&&K!==r.RGBA16F&&K!==r.RGBA32F||e.get("EXT_color_buffer_float"),K}function w(C,A,G){return m(C,G)===!0||C.isFramebufferTexture&&C.minFilter!==Pt&&C.minFilter!==Qt?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function _(C){return C===Pt||C===Qo||C===ca?r.NEAREST:r.LINEAR}function M(C){let A=C.target;A.removeEventListener("dispose",M),(function(G){let Q=n.get(G);if(Q.__webglInit===void 0)return;let H=G.source,K=p.get(H);if(K){let k=K[Q.__cacheKey];k.usedTimes--,k.usedTimes===0&&E(G),Object.keys(K).length===0&&p.delete(H)}n.remove(G)})(A),A.isVideoTexture&&h.delete(A)}function S(C){let A=C.target;A.removeEventListener("dispose",S),(function(G){let Q=G.texture,H=n.get(G),K=n.get(Q);if(K.__webglTexture!==void 0&&(r.deleteTexture(K.__webglTexture),a.memory.textures--),G.depthTexture&&G.depthTexture.dispose(),G.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(H.__webglFramebuffer[k]))for(let X=0;X<H.__webglFramebuffer[k].length;X++)r.deleteFramebuffer(H.__webglFramebuffer[k][X]);else r.deleteFramebuffer(H.__webglFramebuffer[k]);H.__webglDepthbuffer&&r.deleteRenderbuffer(H.__webglDepthbuffer[k])}else{if(Array.isArray(H.__webglFramebuffer))for(let k=0;k<H.__webglFramebuffer.length;k++)r.deleteFramebuffer(H.__webglFramebuffer[k]);else r.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer&&r.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&r.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let k=0;k<H.__webglColorRenderbuffer.length;k++)H.__webglColorRenderbuffer[k]&&r.deleteRenderbuffer(H.__webglColorRenderbuffer[k]);H.__webglDepthRenderbuffer&&r.deleteRenderbuffer(H.__webglDepthRenderbuffer)}if(G.isWebGLMultipleRenderTargets)for(let k=0,X=Q.length;k<X;k++){let ee=n.get(Q[k]);ee.__webglTexture&&(r.deleteTexture(ee.__webglTexture),a.memory.textures--),n.remove(Q[k])}n.remove(Q),n.remove(G)})(A)}function E(C){let A=n.get(C);r.deleteTexture(A.__webglTexture);let G=C.source;delete p.get(G)[A.__cacheKey],a.memory.textures--}let R=0;function P(C,A){let G=n.get(C);if(C.isVideoTexture&&(function(Q){let H=a.render.frame;h.get(Q)!==H&&(h.set(Q,H),Q.update())})(C),C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){let Q=C.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(Q.complete!==!1)return void J(G,C,A);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+A)}let O={[Tn]:r.REPEAT,[en]:r.CLAMP_TO_EDGE,[Ya]:r.MIRRORED_REPEAT},L={[Pt]:r.NEAREST,[Qo]:r.NEAREST_MIPMAP_NEAREST,[ca]:r.NEAREST_MIPMAP_LINEAR,[Qt]:r.LINEAR,[mh]:r.LINEAR_MIPMAP_NEAREST,[ys]:r.LINEAR_MIPMAP_LINEAR},F={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function N(C,A,G){if(G?(r.texParameteri(C,r.TEXTURE_WRAP_S,O[A.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,O[A.wrapT]),C!==r.TEXTURE_3D&&C!==r.TEXTURE_2D_ARRAY||r.texParameteri(C,r.TEXTURE_WRAP_R,O[A.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,L[A.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,L[A.minFilter])):(r.texParameteri(C,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(C,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),C!==r.TEXTURE_3D&&C!==r.TEXTURE_2D_ARRAY||r.texParameteri(C,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),A.wrapS===en&&A.wrapT===en||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(C,r.TEXTURE_MAG_FILTER,_(A.magFilter)),r.texParameteri(C,r.TEXTURE_MIN_FILTER,_(A.minFilter)),A.minFilter!==Pt&&A.minFilter!==Qt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,F[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let Q=e.get("EXT_texture_filter_anisotropic");if(A.magFilter===Pt||A.minFilter!==ca&&A.minFilter!==ys||A.type===Hn&&e.has("OES_texture_float_linear")===!1||o===!1&&A.type===Tr&&e.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||n.get(A).__currentAnisotropy)&&(r.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy)}}function j(C,A){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",M));let Q=A.source,H=p.get(Q);H===void 0&&(H={},p.set(Q,H));let K=(function(k){let X=[];return X.push(k.wrapS),X.push(k.wrapT),X.push(k.wrapR||0),X.push(k.magFilter),X.push(k.minFilter),X.push(k.anisotropy),X.push(k.internalFormat),X.push(k.format),X.push(k.type),X.push(k.generateMipmaps),X.push(k.premultiplyAlpha),X.push(k.flipY),X.push(k.unpackAlignment),X.push(k.colorSpace),X.join()})(A);if(K!==C.__cacheKey){H[K]===void 0&&(H[K]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,G=!0),H[K].usedTimes++;let k=H[C.__cacheKey];k!==void 0&&(H[C.__cacheKey].usedTimes--,k.usedTimes===0&&E(A)),C.__cacheKey=K,C.__webglTexture=H[K].texture}return G}function J(C,A,G){let Q=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Q=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Q=r.TEXTURE_3D);let H=j(C,A),K=A.source;t.bindTexture(Q,C.__webglTexture,r.TEXTURE0+G);let k=n.get(K);if(K.version!==k.__version||H===!0){t.activeTexture(r.TEXTURE0+G);let X=et.getPrimaries(et.workingColorSpace),ee=A.colorSpace===un?null:et.getPrimaries(A.colorSpace),re=A.colorSpace===un||X===ee?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let ae=(function(Ee){return!o&&(Ee.wrapS!==en||Ee.wrapT!==en||Ee.minFilter!==Pt&&Ee.minFilter!==Qt)})(A)&&u(A.image)===!1,D=y(A.image,ae,!1,i.maxTextureSize);D=Z(A,D);let ce=u(D)||o,te=s.convert(A.format,A.colorSpace),ne,pe=s.convert(A.type),ve=g(A.internalFormat,te,pe,A.colorSpace,A.isVideoTexture);N(Q,A,ce);let _e=A.mipmaps,Me=o&&A.isVideoTexture!==!0&&ve!==Ic,Ue=k.__version===void 0||H===!0,xe=w(A,D,ce);if(A.isDepthTexture)ve=r.DEPTH_COMPONENT,o?ve=A.type===Hn?r.DEPTH_COMPONENT32F:A.type===On?r.DEPTH_COMPONENT24:A.type===oi?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT16:A.type===Hn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===li&&ve===r.DEPTH_COMPONENT&&A.type!==Bo&&A.type!==On&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=On,pe=s.convert(A.type)),A.format===$i&&ve===r.DEPTH_COMPONENT&&(ve=r.DEPTH_STENCIL,A.type!==oi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=oi,pe=s.convert(A.type))),Ue&&(Me?t.texStorage2D(r.TEXTURE_2D,1,ve,D.width,D.height):t.texImage2D(r.TEXTURE_2D,0,ve,D.width,D.height,0,te,pe,null));else if(A.isDataTexture)if(_e.length>0&&ce){Me&&Ue&&t.texStorage2D(r.TEXTURE_2D,xe,ve,_e[0].width,_e[0].height);for(let Ee=0,Oe=_e.length;Ee<Oe;Ee++)ne=_e[Ee],Me?t.texSubImage2D(r.TEXTURE_2D,Ee,0,0,ne.width,ne.height,te,pe,ne.data):t.texImage2D(r.TEXTURE_2D,Ee,ve,ne.width,ne.height,0,te,pe,ne.data);A.generateMipmaps=!1}else Me?(Ue&&t.texStorage2D(r.TEXTURE_2D,xe,ve,D.width,D.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,D.width,D.height,te,pe,D.data)):t.texImage2D(r.TEXTURE_2D,0,ve,D.width,D.height,0,te,pe,D.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Me&&Ue&&t.texStorage3D(r.TEXTURE_2D_ARRAY,xe,ve,_e[0].width,_e[0].height,D.depth);for(let Ee=0,Oe=_e.length;Ee<Oe;Ee++)ne=_e[Ee],A.format!==hn?te!==null?Me?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Ee,0,0,0,ne.width,ne.height,D.depth,te,ne.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Ee,ve,ne.width,ne.height,D.depth,0,ne.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?t.texSubImage3D(r.TEXTURE_2D_ARRAY,Ee,0,0,0,ne.width,ne.height,D.depth,te,pe,ne.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Ee,ve,ne.width,ne.height,D.depth,0,te,pe,ne.data)}else{Me&&Ue&&t.texStorage2D(r.TEXTURE_2D,xe,ve,_e[0].width,_e[0].height);for(let Ee=0,Oe=_e.length;Ee<Oe;Ee++)ne=_e[Ee],A.format!==hn?te!==null?Me?t.compressedTexSubImage2D(r.TEXTURE_2D,Ee,0,0,ne.width,ne.height,te,ne.data):t.compressedTexImage2D(r.TEXTURE_2D,Ee,ve,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?t.texSubImage2D(r.TEXTURE_2D,Ee,0,0,ne.width,ne.height,te,pe,ne.data):t.texImage2D(r.TEXTURE_2D,Ee,ve,ne.width,ne.height,0,te,pe,ne.data)}else if(A.isDataArrayTexture)Me?(Ue&&t.texStorage3D(r.TEXTURE_2D_ARRAY,xe,ve,D.width,D.height,D.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,D.width,D.height,D.depth,te,pe,D.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,ve,D.width,D.height,D.depth,0,te,pe,D.data);else if(A.isData3DTexture)Me?(Ue&&t.texStorage3D(r.TEXTURE_3D,xe,ve,D.width,D.height,D.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,D.width,D.height,D.depth,te,pe,D.data)):t.texImage3D(r.TEXTURE_3D,0,ve,D.width,D.height,D.depth,0,te,pe,D.data);else if(A.isFramebufferTexture){if(Ue)if(Me)t.texStorage2D(r.TEXTURE_2D,xe,ve,D.width,D.height);else{let Ee=D.width,Oe=D.height;for(let Ke=0;Ke<xe;Ke++)t.texImage2D(r.TEXTURE_2D,Ke,ve,Ee,Oe,0,te,pe,null),Ee>>=1,Oe>>=1}}else if(_e.length>0&&ce){Me&&Ue&&t.texStorage2D(r.TEXTURE_2D,xe,ve,_e[0].width,_e[0].height);for(let Ee=0,Oe=_e.length;Ee<Oe;Ee++)ne=_e[Ee],Me?t.texSubImage2D(r.TEXTURE_2D,Ee,0,0,te,pe,ne):t.texImage2D(r.TEXTURE_2D,Ee,ve,te,pe,ne);A.generateMipmaps=!1}else Me?(Ue&&t.texStorage2D(r.TEXTURE_2D,xe,ve,D.width,D.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,te,pe,D)):t.texImage2D(r.TEXTURE_2D,0,ve,te,pe,D);m(A,ce)&&x(Q),k.__version=K.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function W(C,A,G,Q,H,K){let k=s.convert(G.format,G.colorSpace),X=s.convert(G.type),ee=g(G.internalFormat,k,X,G.colorSpace);if(!n.get(A).__hasExternalTextures){let re=Math.max(1,A.width>>K),ae=Math.max(1,A.height>>K);H===r.TEXTURE_3D||H===r.TEXTURE_2D_ARRAY?t.texImage3D(H,K,ee,re,ae,A.depth,0,k,X,null):t.texImage2D(H,K,ee,re,ae,0,k,X,null)}t.bindFramebuffer(r.FRAMEBUFFER,C),B(A)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Q,H,n.get(G).__webglTexture,0,V(A)):(H===r.TEXTURE_2D||H>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Q,H,n.get(G).__webglTexture,K),t.bindFramebuffer(r.FRAMEBUFFER,null)}function $(C,A,G){if(r.bindRenderbuffer(r.RENDERBUFFER,C),A.depthBuffer&&!A.stencilBuffer){let Q=o===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(G||B(A)){let H=A.depthTexture;H&&H.isDepthTexture&&(H.type===Hn?Q=r.DEPTH_COMPONENT32F:H.type===On&&(Q=r.DEPTH_COMPONENT24));let K=V(A);B(A)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,K,Q,A.width,A.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,K,Q,A.width,A.height)}else r.renderbufferStorage(r.RENDERBUFFER,Q,A.width,A.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,C)}else if(A.depthBuffer&&A.stencilBuffer){let Q=V(A);G&&B(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Q,r.DEPTH24_STENCIL8,A.width,A.height):B(A)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Q,r.DEPTH24_STENCIL8,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,C)}else{let Q=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let H=0;H<Q.length;H++){let K=Q[H],k=s.convert(K.format,K.colorSpace),X=s.convert(K.type),ee=g(K.internalFormat,k,X,K.colorSpace),re=V(A);G&&B(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,re,ee,A.width,A.height):B(A)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,re,ee,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,ee,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Y(C){let A=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!A.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");(function(Q,H){if(H&&H.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,Q),!H.depthTexture||!H.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(H.depthTexture).__webglTexture&&H.depthTexture.image.width===H.width&&H.depthTexture.image.height===H.height||(H.depthTexture.image.width=H.width,H.depthTexture.image.height=H.height,H.depthTexture.needsUpdate=!0),P(H.depthTexture,0);let K=n.get(H.depthTexture).__webglTexture,k=V(H);if(H.depthTexture.format===li)B(H)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,K,0,k):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,K,0);else{if(H.depthTexture.format!==$i)throw new Error("Unknown depthTexture format");B(H)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,K,0,k):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,K,0)}})(A.__webglFramebuffer,C)}else if(G){A.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[Q]),A.__webglDepthbuffer[Q]=r.createRenderbuffer(),$(A.__webglDepthbuffer[Q],C,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=r.createRenderbuffer(),$(A.__webglDepthbuffer,C,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function V(C){return Math.min(i.maxSamples,C.samples)}function B(C){let A=n.get(C);return o&&C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Z(C,A){let G=C.colorSpace,Q=C.format,H=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===Za||G!==wn&&G!==un&&(et.getTransfer(G)===it?o===!1?e.has("EXT_sRGB")===!0&&Q===hn?(C.format=Za,C.minFilter=Qt,C.generateMipmaps=!1):A=ws.sRGBToLinear(A):Q===hn&&H===ai||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),A}this.allocateTextureUnit=function(){let C=R;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),R+=1,C},this.resetTextureUnits=function(){R=0},this.setTexture2D=P,this.setTexture2DArray=function(C,A){let G=n.get(C);C.version>0&&G.__version!==C.version?J(G,C,A):t.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+A)},this.setTexture3D=function(C,A){let G=n.get(C);C.version>0&&G.__version!==C.version?J(G,C,A):t.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+A)},this.setTextureCube=function(C,A){let G=n.get(C);C.version>0&&G.__version!==C.version?(function(Q,H,K){if(H.image.length!==6)return;let k=j(Q,H),X=H.source;t.bindTexture(r.TEXTURE_CUBE_MAP,Q.__webglTexture,r.TEXTURE0+K);let ee=n.get(X);if(X.version!==ee.__version||k===!0){t.activeTexture(r.TEXTURE0+K);let re=et.getPrimaries(et.workingColorSpace),ae=H.colorSpace===un?null:et.getPrimaries(H.colorSpace),D=H.colorSpace===un||re===ae?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,H.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,H.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,D);let ce=H.isCompressedTexture||H.image[0].isCompressedTexture,te=H.image[0]&&H.image[0].isDataTexture,ne=[];for(let Ce=0;Ce<6;Ce++)ne[Ce]=ce||te?te?H.image[Ce].image:H.image[Ce]:y(H.image[Ce],!1,!0,i.maxCubemapSize),ne[Ce]=Z(H,ne[Ce]);let pe=ne[0],ve=u(pe)||o,_e=s.convert(H.format,H.colorSpace),Me=s.convert(H.type),Ue=g(H.internalFormat,_e,Me,H.colorSpace),xe=o&&H.isVideoTexture!==!0,Ee=ee.__version===void 0||k===!0,Oe,Ke=w(H,pe,ve);if(N(r.TEXTURE_CUBE_MAP,H,ve),ce){xe&&Ee&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ke,Ue,pe.width,pe.height);for(let Ce=0;Ce<6;Ce++){Oe=ne[Ce].mipmaps;for(let je=0;je<Oe.length;je++){let ze=Oe[je];H.format!==hn?_e!==null?xe?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,je,0,0,ze.width,ze.height,_e,ze.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,je,Ue,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,je,0,0,ze.width,ze.height,_e,Me,ze.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,je,Ue,ze.width,ze.height,0,_e,Me,ze.data)}}}else{Oe=H.mipmaps,xe&&Ee&&(Oe.length>0&&Ke++,t.texStorage2D(r.TEXTURE_CUBE_MAP,Ke,Ue,ne[0].width,ne[0].height));for(let Ce=0;Ce<6;Ce++)if(te){xe?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ne[Ce].width,ne[Ce].height,_e,Me,ne[Ce].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ue,ne[Ce].width,ne[Ce].height,0,_e,Me,ne[Ce].data);for(let je=0;je<Oe.length;je++){let ze=Oe[je].image[Ce].image;xe?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,je+1,0,0,ze.width,ze.height,_e,Me,ze.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,je+1,Ue,ze.width,ze.height,0,_e,Me,ze.data)}}else{xe?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,_e,Me,ne[Ce]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ue,_e,Me,ne[Ce]);for(let je=0;je<Oe.length;je++){let ze=Oe[je];xe?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,je+1,0,0,_e,Me,ze.image[Ce]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,je+1,Ue,_e,Me,ze.image[Ce])}}}m(H,ve)&&x(r.TEXTURE_CUBE_MAP),ee.__version=X.version,H.onUpdate&&H.onUpdate(H)}Q.__version=H.version})(G,C,A):t.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+A)},this.rebindTextures=function(C,A,G){let Q=n.get(C);A!==void 0&&W(Q.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&Y(C)},this.setupRenderTarget=function(C){let A=C.texture,G=n.get(C),Q=n.get(A);C.addEventListener("dispose",S),C.isWebGLMultipleRenderTargets!==!0&&(Q.__webglTexture===void 0&&(Q.__webglTexture=r.createTexture()),Q.__version=A.version,a.memory.textures++);let H=C.isWebGLCubeRenderTarget===!0,K=C.isWebGLMultipleRenderTargets===!0,k=u(C)||o;if(H){G.__webglFramebuffer=[];for(let X=0;X<6;X++)if(o&&A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer[X]=[];for(let ee=0;ee<A.mipmaps.length;ee++)G.__webglFramebuffer[X][ee]=r.createFramebuffer()}else G.__webglFramebuffer[X]=r.createFramebuffer()}else{if(o&&A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer=[];for(let X=0;X<A.mipmaps.length;X++)G.__webglFramebuffer[X]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(K)if(i.drawBuffers){let X=C.texture;for(let ee=0,re=X.length;ee<re;ee++){let ae=n.get(X[ee]);ae.__webglTexture===void 0&&(ae.__webglTexture=r.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&C.samples>0&&B(C)===!1){let X=K?A:[A];G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ee=0;ee<X.length;ee++){let re=X[ee];G.__webglColorRenderbuffer[ee]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[ee]);let ae=s.convert(re.format,re.colorSpace),D=s.convert(re.type),ce=g(re.internalFormat,ae,D,re.colorSpace,C.isXRRenderTarget===!0),te=V(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,te,ce,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ee,r.RENDERBUFFER,G.__webglColorRenderbuffer[ee])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),$(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(H){t.bindTexture(r.TEXTURE_CUBE_MAP,Q.__webglTexture),N(r.TEXTURE_CUBE_MAP,A,k);for(let X=0;X<6;X++)if(o&&A.mipmaps&&A.mipmaps.length>0)for(let ee=0;ee<A.mipmaps.length;ee++)W(G.__webglFramebuffer[X][ee],C,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+X,ee);else W(G.__webglFramebuffer[X],C,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);m(A,k)&&x(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(K){let X=C.texture;for(let ee=0,re=X.length;ee<re;ee++){let ae=X[ee],D=n.get(ae);t.bindTexture(r.TEXTURE_2D,D.__webglTexture),N(r.TEXTURE_2D,ae,k),W(G.__webglFramebuffer,C,ae,r.COLOR_ATTACHMENT0+ee,r.TEXTURE_2D,0),m(ae,k)&&x(r.TEXTURE_2D)}t.unbindTexture()}else{let X=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(o?X=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(X,Q.__webglTexture),N(X,A,k),o&&A.mipmaps&&A.mipmaps.length>0)for(let ee=0;ee<A.mipmaps.length;ee++)W(G.__webglFramebuffer[ee],C,A,r.COLOR_ATTACHMENT0,X,ee);else W(G.__webglFramebuffer,C,A,r.COLOR_ATTACHMENT0,X,0);m(A,k)&&x(X),t.unbindTexture()}C.depthBuffer&&Y(C)},this.updateRenderTargetMipmap=function(C){let A=u(C)||o,G=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let Q=0,H=G.length;Q<H;Q++){let K=G[Q];if(m(K,A)){let k=C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,X=n.get(K).__webglTexture;t.bindTexture(k,X),x(k),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(C){if(o&&C.samples>0&&B(C)===!1){let A=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],G=C.width,Q=C.height,H=r.COLOR_BUFFER_BIT,K=[],k=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,X=n.get(C),ee=C.isWebGLMultipleRenderTargets===!0;if(ee)for(let re=0;re<A.length;re++)t.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+re,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,X.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+re,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,X.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,X.__webglFramebuffer);for(let re=0;re<A.length;re++){K.push(r.COLOR_ATTACHMENT0+re),C.depthBuffer&&K.push(k);let ae=X.__ignoreDepthValues!==void 0&&X.__ignoreDepthValues;if(ae===!1&&(C.depthBuffer&&(H|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&(H|=r.STENCIL_BUFFER_BIT)),ee&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,X.__webglColorRenderbuffer[re]),ae===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[k]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[k])),ee){let D=n.get(A[re]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,D,0)}r.blitFramebuffer(0,0,G,Q,0,0,G,Q,H,r.NEAREST),l&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,K)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ee)for(let re=0;re<A.length;re++){t.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+re,r.RENDERBUFFER,X.__webglColorRenderbuffer[re]);let ae=n.get(A[re]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,X.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+re,r.TEXTURE_2D,ae,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,X.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=Y,this.setupFrameBufferTexture=W,this.useMultisampledRTT=B}function rd(r,e,t){let n=t.isWebGL2;return{convert:function(i,s=""){let a,o=et.getTransfer(s);if(i===ai)return r.UNSIGNED_BYTE;if(i===Rc)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Ac)return r.UNSIGNED_SHORT_5_5_5_1;if(i===1010)return r.BYTE;if(i===1011)return r.SHORT;if(i===Bo)return r.UNSIGNED_SHORT;if(i===wc)return r.INT;if(i===On)return r.UNSIGNED_INT;if(i===Hn)return r.FLOAT;if(i===Tr)return n?r.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(i===1021)return r.ALPHA;if(i===hn)return r.RGBA;if(i===1024)return r.LUMINANCE;if(i===1025)return r.LUMINANCE_ALPHA;if(i===li)return r.DEPTH_COMPONENT;if(i===$i)return r.DEPTH_STENCIL;if(i===Za)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(i===1028)return r.RED;if(i===Cc)return r.RED_INTEGER;if(i===1030)return r.RG;if(i===Pc)return r.RG_INTEGER;if(i===Lc)return r.RGBA_INTEGER;if(i===ha||i===ua||i===da||i===pa)if(o===it){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(i===ha)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ua)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===da)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(i===ha)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ua)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===da)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(i===el||i===tl||i===nl||i===il){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(i===el)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===il)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(i===Ic)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(i===rl||i===sl){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(i===rl)return o===it?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===sl)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===dl||i===pl||i===fl||i===ml||i===gl||i===yl||i===vl||i===_l){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(i===al)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ol)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ll)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cl)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hl)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ul)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===dl)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pl)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fl)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ml)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gl)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yl)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vl)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_l)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(i===fa||i===xl||i===Ml){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(i===fa)return o===it?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ml)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(i===36283||i===bl||i===El||i===Sl){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(i===fa)return a.COMPRESSED_RED_RGTC1_EXT;if(i===bl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===El)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return i===oi?n?r.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[i]!==void 0?r[i]:null}}}var ho=class extends _t{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},tt=class extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},sd={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let u=t.getJointPose(y,n),m=this._getHandJoint(l,y);u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=u.radius),m.visible=u!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=h.position.distanceTo(d.position),f=.02,v=.005;l.inputState.pinching&&p>f+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=f-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sd)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},uo=class extends Gn{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,p=null,f=null,v=null,y=t.getContextAttributes(),u=null,m=null,x=[],g=[],w=new ue,_=null,M=new _t;M.layers.enable(1),M.viewport=new dt;let S=new _t;S.layers.enable(2),S.viewport=new dt;let E=[M,S],R=new ho;R.layers.enable(1),R.layers.enable(2);let P=null,O=null;function L(V){let B=g.indexOf(V.inputSource);if(B===-1)return;let Z=x[B];Z!==void 0&&(Z.update(V.inputSource,V.frame,l||a),Z.dispatchEvent({type:V.type,data:V.inputSource}))}function F(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",N);for(let V=0;V<x.length;V++){let B=g[V];B!==null&&(g[V]=null,x[V].disconnect(B))}P=null,O=null,e.setRenderTarget(u),f=null,p=null,d=null,i=null,m=null,Y.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}function N(V){for(let B=0;B<V.removed.length;B++){let Z=V.removed[B],C=g.indexOf(Z);C>=0&&(g[C]=null,x[C].disconnect(Z))}for(let B=0;B<V.added.length;B++){let Z=V.added[B],C=g.indexOf(Z);if(C===-1){for(let G=0;G<x.length;G++){if(G>=g.length){g.push(Z),C=G;break}if(g[G]===null){g[G]=Z,C=G;break}}if(C===-1)break}let A=x[C];A&&A.connect(Z)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let B=x[V];return B===void 0&&(B=new Mr,x[V]=B),B.getTargetRaySpace()},this.getControllerGrip=function(V){let B=x[V];return B===void 0&&(B=new Mr,x[V]=B),B.getGripSpace()},this.getHand=function(V){let B=x[V];return B===void 0&&(B=new Mr,x[V]=B),B.getHandSpace()},this.setFramebufferScaleFactor=function(V){s=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(u=e.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",F),i.addEventListener("inputsourceschange",N),y.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(w),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let B={antialias:i.renderState.layers!==void 0||y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,B),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),m=new Rn(f.framebufferWidth,f.framebufferHeight,{format:hn,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let B=null,Z=null,C=null;y.depth&&(C=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,B=y.stencil?$i:li,Z=y.stencil?oi:On);let A={colorFormat:t.RGBA8,depthFormat:C,scaleFactor:s};d=new XRWebGLBinding(i,t),p=d.createProjectionLayer(A),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),m=new Rn(p.textureWidth,p.textureHeight,{format:hn,type:ai,depthTexture:new Os(p.textureWidth,p.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0}),e.properties.get(m).__ignoreDepthValues=p.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Y.setContext(i),Y.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};let j=new I,J=new I;function W(V,B){B===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(B.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;R.near=S.near=M.near=V.near,R.far=S.far=M.far=V.far,P===R.near&&O===R.far||(i.updateRenderState({depthNear:R.near,depthFar:R.far}),P=R.near,O=R.far);let B=V.parent,Z=R.cameras;W(R,B);for(let C=0;C<Z.length;C++)W(Z[C],B);Z.length===2?(function(C,A,G){j.setFromMatrixPosition(A.matrixWorld),J.setFromMatrixPosition(G.matrixWorld);let Q=j.distanceTo(J),H=A.projectionMatrix.elements,K=G.projectionMatrix.elements,k=H[14]/(H[10]-1),X=H[14]/(H[10]+1),ee=(H[9]+1)/H[5],re=(H[9]-1)/H[5],ae=(H[8]-1)/H[0],D=(K[8]+1)/K[0],ce=k*ae,te=k*D,ne=Q/(-ae+D),pe=ne*-ae;A.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(pe),C.translateZ(ne),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert();let ve=k+ne,_e=X+ne,Me=ce-pe,Ue=te+(Q-pe),xe=ee*X/_e*ve,Ee=re*X/_e*ve;C.projectionMatrix.makePerspective(Me,Ue,xe,Ee,ve,_e),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()})(R,M,S):R.projectionMatrix.copy(M.projectionMatrix),(function(C,A,G){G===null?C.matrix.copy(A.matrixWorld):(C.matrix.copy(G.matrixWorld),C.matrix.invert(),C.matrix.multiply(A.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(A.projectionMatrix),C.projectionMatrixInverse.copy(A.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=2*wr*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)})(V,R,B)},this.getCamera=function(){return R},this.getFoveation=function(){if(p!==null||f!==null)return c},this.setFoveation=function(V){c=V,p!==null&&(p.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)};let $=null,Y=new Hc;Y.setAnimationLoop((function(V,B){if(h=B.getViewerPose(l||a),v=B,h!==null){let Z=h.views;f!==null&&(e.setRenderTargetFramebuffer(m,f.framebuffer),e.setRenderTarget(m));let C=!1;Z.length!==R.cameras.length&&(R.cameras.length=0,C=!0);for(let A=0;A<Z.length;A++){let G=Z[A],Q=null;if(f!==null)Q=f.getViewport(G);else{let K=d.getViewSubImage(p,G);Q=K.viewport,A===0&&(e.setRenderTargetTextures(m,K.colorTexture,p.ignoreDepthValues?void 0:K.depthStencilTexture),e.setRenderTarget(m))}let H=E[A];H===void 0&&(H=new _t,H.layers.enable(A),H.viewport=new dt,E[A]=H),H.matrix.fromArray(G.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(G.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(Q.x,Q.y,Q.width,Q.height),A===0&&(R.matrix.copy(H.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),C===!0&&R.cameras.push(H)}}for(let Z=0;Z<x.length;Z++){let C=g[Z],A=x[Z];C!==null&&A!==void 0&&A.update(C,B,l||a)}$&&$(V,B),B.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:B}),v=null})),this.setAnimationLoop=function(V){$=V},this.dispose=function(){}}};function ad(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===Tt&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===Tt&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s).envMap;if(a&&(i.envMap.value=a,i.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap){i.lightMap.value=s.lightMap;let o=r._useLegacyLights===!0?Math.PI:1;i.lightMapIntensity.value=s.lightMapIntensity*o,t(s.lightMap,i.lightMapTransform)}s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,Oc(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),e.get(h).envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(l,h,d){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Tt&&l.clearcoatNormalScale.value.negate())),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=d.texture,l.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(i,s,c)):s.isMeshMatcapMaterial?(n(i,s),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(l,h){let d=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(d.matrixWorld),l.nearDistance.value=d.shadow.camera.near,l.farDistance.value=d.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(l,h,d,p){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*d,l.scale.value=.5*p,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function od(r,e,t,n){let i={},s={},a=[],o=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(d,p,f,v){let y=d.value,u=p+"_"+f;if(v[u]===void 0)return v[u]=typeof y=="number"||typeof y=="boolean"?y:y.clone(),!0;{let m=v[u];if(typeof y=="number"||typeof y=="boolean"){if(m!==y)return v[u]=y,!0}else if(m.equals(y)===!1)return m.copy(y),!0}return!1}function l(d){let p={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(p.boundary=4,p.storage=4):d.isVector2?(p.boundary=8,p.storage=8):d.isVector3||d.isColor?(p.boundary=16,p.storage=12):d.isVector4?(p.boundary=16,p.storage=16):d.isMatrix3?(p.boundary=48,p.storage=48):d.isMatrix4?(p.boundary=64,p.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),p}function h(d){let p=d.target;p.removeEventListener("dispose",h);let f=a.indexOf(p.__bindingPointIndex);a.splice(f,1),r.deleteBuffer(i[p.id]),delete i[p.id],delete s[p.id]}return{bind:function(d,p){let f=p.program;n.uniformBlockBinding(d,f)},update:function(d,p){let f=i[d.id];f===void 0&&((function(u){let m=u.uniforms,x=0,g=16;for(let _=0,M=m.length;_<M;_++){let S=Array.isArray(m[_])?m[_]:[m[_]];for(let E=0,R=S.length;E<R;E++){let P=S[E],O=Array.isArray(P.value)?P.value:[P.value];for(let L=0,F=O.length;L<F;L++){let N=l(O[L]),j=x%g;j!==0&&g-j<N.boundary&&(x+=g-j),P.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=x,x+=N.storage}}}let w=x%g;w>0&&(x+=g-w),u.__size=x,u.__cache={}})(d),f=(function(u){let m=(function(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();u.__bindingPointIndex=m;let x=r.createBuffer(),g=u.__size,w=u.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,g,w),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,m,x),x})(d),i[d.id]=f,d.addEventListener("dispose",h));let v=p.program;n.updateUBOMapping(d,v);let y=e.render.frame;s[d.id]!==y&&((function(u){let m=i[u.id],x=u.uniforms,g=u.__cache;r.bindBuffer(r.UNIFORM_BUFFER,m);for(let w=0,_=x.length;w<_;w++){let M=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,E=M.length;S<E;S++){let R=M[S];if(c(R,w,S,g)===!0){let P=R.__offset,O=Array.isArray(R.value)?R.value:[R.value],L=0;for(let F=0;F<O.length;F++){let N=O[F],j=l(N);typeof N=="number"||typeof N=="boolean"?(R.__data[0]=N,r.bufferSubData(r.UNIFORM_BUFFER,P+L,R.__data)):N.isMatrix3?(R.__data[0]=N.elements[0],R.__data[1]=N.elements[1],R.__data[2]=N.elements[2],R.__data[3]=0,R.__data[4]=N.elements[3],R.__data[5]=N.elements[4],R.__data[6]=N.elements[5],R.__data[7]=0,R.__data[8]=N.elements[6],R.__data[9]=N.elements[7],R.__data[10]=N.elements[8],R.__data[11]=0):(N.toArray(R.__data,L),L+=j.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,P,R.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(d),s[d.id]=y)},dispose:function(){for(let d in i)r.deleteBuffer(i[d]);a=[],i={},s={}}}}var kn=class{constructor(e={}){let{canvas:t=gh(),context:n=null,depth:i=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e,p;this.isWebGLRenderer=!0,p=n!==null?n.getContextAttributes().alpha:a;let f=new Uint32Array(4),v=new Int32Array(4),y=null,u=null,m=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Je,this._useLegacyLights=!1,this.toneMapping=Bn,this.toneMappingExposure=1;let g=this,w=!1,_=0,M=0,S=null,E=-1,R=null,P=new dt,O=new dt,L=null,F=new Te(0),N=0,j=t.width,J=t.height,W=1,$=null,Y=null,V=new dt(0,0,j,J),B=new dt(0,0,j,J),Z=!1,C=new er,A=!1,G=!1,Q=null,H=new Ge,K=new ue,k=new I,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ee(){return S===null?W:1}let re,ae,D,ce,te,ne,pe,ve,_e,Me,Ue,xe,Ee,Oe,Ke,Ce,je,ze,xi,qt,an,wt,Rt,on,oe=n;function Mi(b,T){for(let U=0;U<b.length;U++){let z=b[U],q=t.getContext(z,T);if(q!==null)return q}return null}try{let b={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",or,!1),t.addEventListener("webglcontextrestored",lr,!1),t.addEventListener("webglcontextcreationerror",bi,!1),oe===null){let T=["webgl2","webgl","experimental-webgl"];if(g.isWebGL1Renderer===!0&&T.shift(),oe=Mi(T,b),oe===null)throw Mi(T)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&oe instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),oe.getShaderPrecisionFormat===void 0&&(oe.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}function Xn(){re=new kh(oe),ae=new Bh(oe,re,e),re.init(ae),wt=new rd(oe,re,ae),D=new nd(oe,re,ae),ce=new Xh(oe),te=new qu,ne=new id(oe,re,D,te,ae,wt,ce),pe=new Fh(g),ve=new Gh(g),_e=new Uh(oe,ae),Rt=new Oh(oe,re,_e,ae),Me=new Vh(oe,_e,ce,Rt),Ue=new Zh(oe,Me,_e,ce),xi=new Yh(oe,ae,ne),Ce=new zh(te),xe=new ju(g,pe,ve,re,ae,Rt,Ce),Ee=new ad(g,te),Oe=new Zu,Ke=new ed(re,ae),ze=new Nh(g,pe,ve,D,Ue,p,c),je=new td(g,Ue,ae),on=new od(oe,ce,ae,D),qt=new Hh(oe,re,ce,ae),an=new Wh(oe,re,ce,ae),ce.programs=xe.programs,g.capabilities=ae,g.extensions=re,g.properties=te,g.renderLists=Oe,g.shadowMap=je,g.state=D,g.info=ce}Xn();let ht=new uo(g,oe);function or(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function lr(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let b=ce.autoReset,T=je.enabled,U=je.autoUpdate,z=je.needsUpdate,q=je.type;Xn(),ce.autoReset=b,je.enabled=T,je.autoUpdate=U,je.needsUpdate=z,je.type=q}function bi(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function zr(b){let T=b.target;T.removeEventListener("dispose",zr),(function(U){(function(z){let q=te.get(z).programs;q!==void 0&&(q.forEach((function(ie){xe.releaseProgram(ie)})),z.isShaderMaterial&&xe.releaseShaderCache(z))})(U),te.remove(U)})(T)}function Fr(b,T,U){b.transparent===!0&&b.side===2&&b.forceSinglePass===!1?(b.side=Tt,b.needsUpdate=!0,Yn(b,T,U),b.side=Fn,b.needsUpdate=!0,Yn(b,T,U),b.side=2):Yn(b,T,U)}this.xr=ht,this.getContext=function(){return oe},this.getContextAttributes=function(){return oe.getContextAttributes()},this.forceContextLoss=function(){let b=re.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=re.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(b){b!==void 0&&(W=b,this.setSize(j,J,!1))},this.getSize=function(b){return b.set(j,J)},this.setSize=function(b,T,U=!0){ht.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(j=b,J=T,t.width=Math.floor(b*W),t.height=Math.floor(T*W),U===!0&&(t.style.width=b+"px",t.style.height=T+"px"),this.setViewport(0,0,b,T))},this.getDrawingBufferSize=function(b){return b.set(j*W,J*W).floor()},this.setDrawingBufferSize=function(b,T,U){j=b,J=T,W=U,t.width=Math.floor(b*U),t.height=Math.floor(T*U),this.setViewport(0,0,b,T)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(V)},this.setViewport=function(b,T,U,z){b.isVector4?V.set(b.x,b.y,b.z,b.w):V.set(b,T,U,z),D.viewport(P.copy(V).multiplyScalar(W).floor())},this.getScissor=function(b){return b.copy(B)},this.setScissor=function(b,T,U,z){b.isVector4?B.set(b.x,b.y,b.z,b.w):B.set(b,T,U,z),D.scissor(O.copy(B).multiplyScalar(W).floor())},this.getScissorTest=function(){return Z},this.setScissorTest=function(b){D.setScissorTest(Z=b)},this.setOpaqueSort=function(b){$=b},this.setTransparentSort=function(b){Y=b},this.getClearColor=function(b){return b.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor.apply(ze,arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha.apply(ze,arguments)},this.clear=function(b=!0,T=!0,U=!0){let z=0;if(b){let q=!1;if(S!==null){let ie=S.texture.format;q=ie===Lc||ie===Pc||ie===Cc}if(q){let ie=S.texture.type,de=ie===ai||ie===On||ie===Bo||ie===oi||ie===Rc||ie===Ac,se=ze.getClearColor(),fe=ze.getClearAlpha(),he=se.r,me=se.g,ge=se.b;de?(f[0]=he,f[1]=me,f[2]=ge,f[3]=fe,oe.clearBufferuiv(oe.COLOR,0,f)):(v[0]=he,v[1]=me,v[2]=ge,v[3]=fe,oe.clearBufferiv(oe.COLOR,0,v))}else z|=oe.COLOR_BUFFER_BIT}T&&(z|=oe.DEPTH_BUFFER_BIT),U&&(z|=oe.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),oe.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",or,!1),t.removeEventListener("webglcontextrestored",lr,!1),t.removeEventListener("webglcontextcreationerror",bi,!1),Oe.dispose(),Ke.dispose(),te.dispose(),pe.dispose(),ve.dispose(),Ue.dispose(),Rt.dispose(),on.dispose(),xe.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Lt),ht.removeEventListener("sessionend",cr),Q&&(Q.dispose(),Q=null),gn.stop()},this.renderBufferDirect=function(b,T,U,z,q,ie){T===null&&(T=X);let de=q.isMesh&&q.matrixWorld.determinant()<0,se=(function(Ie,Ye,qe,De,Pe){Ye.isScene!==!0&&(Ye=X),ne.resetTextureUnits();let Be=Ye.fog,ot=De.isMeshStandardMaterial?Ye.environment:null,yt=S===null?g.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:wn,Ne=(De.isMeshStandardMaterial?ve:pe).get(De.envMap||ot),We=De.vertexColors===!0&&!!qe.attributes.color&&qe.attributes.color.itemSize===4,xt=!!qe.attributes.tangent&&(!!De.normalMap||De.anisotropy>0),Ft=!!qe.morphAttributes.position,yn=!!qe.morphAttributes.normal,It=!!qe.morphAttributes.color,Zo=Bn;De.toneMapped&&(S!==null&&S.isXRRenderTarget!==!0||(Zo=g.toneMapping));let $o=qe.morphAttributes.position||qe.morphAttributes.normal||qe.morphAttributes.color,ih=$o!==void 0?$o.length:0,$e=te.get(De),rh=u.state.lights;if(A===!0&&(G===!0||Ie!==R)){let Gt=Ie===R&&De.id===E;Ce.setState(De,Ie,Gt)}let Yt=!1;De.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==rh.state.version||$e.outputColorSpace!==yt||Pe.isBatchedMesh&&$e.batching===!1?Yt=!0:Pe.isBatchedMesh||$e.batching!==!0?Pe.isInstancedMesh&&$e.instancing===!1?Yt=!0:Pe.isInstancedMesh||$e.instancing!==!0?Pe.isSkinnedMesh&&$e.skinning===!1?Yt=!0:Pe.isSkinnedMesh||$e.skinning!==!0?Pe.isInstancedMesh&&$e.instancingColor===!0&&Pe.instanceColor===null||Pe.isInstancedMesh&&$e.instancingColor===!1&&Pe.instanceColor!==null||$e.envMap!==Ne||De.fog===!0&&$e.fog!==Be?Yt=!0:$e.numClippingPlanes===void 0||$e.numClippingPlanes===Ce.numPlanes&&$e.numIntersection===Ce.numIntersection?($e.vertexAlphas!==We||$e.vertexTangents!==xt||$e.morphTargets!==Ft||$e.morphNormals!==yn||$e.morphColors!==It||$e.toneMapping!==Zo||ae.isWebGL2===!0&&$e.morphTargetsCount!==ih)&&(Yt=!0):Yt=!0:Yt=!0:Yt=!0:Yt=!0:(Yt=!0,$e.__version=De.version);let Zn=$e.currentProgram;Yt===!0&&(Zn=Yn(De,Ye,Pe));let Ko=!1,ur=!1,aa=!1,bt=Zn.getUniforms(),$n=$e.uniforms;if(D.useProgram(Zn.program)&&(Ko=!0,ur=!0,aa=!0),De.id!==E&&(E=De.id,ur=!0),Ko||R!==Ie){bt.setValue(oe,"projectionMatrix",Ie.projectionMatrix),bt.setValue(oe,"viewMatrix",Ie.matrixWorldInverse);let Gt=bt.map.cameraPosition;Gt!==void 0&&Gt.setValue(oe,k.setFromMatrixPosition(Ie.matrixWorld)),ae.logarithmicDepthBuffer&&bt.setValue(oe,"logDepthBufFC",2/(Math.log(Ie.far+1)/Math.LN2)),(De.isMeshPhongMaterial||De.isMeshToonMaterial||De.isMeshLambertMaterial||De.isMeshBasicMaterial||De.isMeshStandardMaterial||De.isShaderMaterial)&&bt.setValue(oe,"isOrthographic",Ie.isOrthographicCamera===!0),R!==Ie&&(R=Ie,ur=!0,aa=!0)}if(Pe.isSkinnedMesh){bt.setOptional(oe,Pe,"bindMatrix"),bt.setOptional(oe,Pe,"bindMatrixInverse");let Gt=Pe.skeleton;Gt&&(ae.floatVertexTextures?(Gt.boneTexture===null&&Gt.computeBoneTexture(),bt.setValue(oe,"boneTexture",Gt.boneTexture,ne)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Pe.isBatchedMesh&&(bt.setOptional(oe,Pe,"batchingTexture"),bt.setValue(oe,"batchingTexture",Pe._matricesTexture,ne));let oa=qe.morphAttributes;(oa.position!==void 0||oa.normal!==void 0||oa.color!==void 0&&ae.isWebGL2===!0)&&xi.update(Pe,qe,Zn),(ur||$e.receiveShadow!==Pe.receiveShadow)&&($e.receiveShadow=Pe.receiveShadow,bt.setValue(oe,"receiveShadow",Pe.receiveShadow)),De.isMeshGouraudMaterial&&De.envMap!==null&&($n.envMap.value=Ne,$n.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),ur&&(bt.setValue(oe,"toneMappingExposure",g.toneMappingExposure),$e.needsLights&&(Zt=aa,(ln=$n).ambientLightColor.needsUpdate=Zt,ln.lightProbe.needsUpdate=Zt,ln.directionalLights.needsUpdate=Zt,ln.directionalLightShadows.needsUpdate=Zt,ln.pointLights.needsUpdate=Zt,ln.pointLightShadows.needsUpdate=Zt,ln.spotLights.needsUpdate=Zt,ln.spotLightShadows.needsUpdate=Zt,ln.rectAreaLights.needsUpdate=Zt,ln.hemisphereLights.needsUpdate=Zt),Be&&De.fog===!0&&Ee.refreshFogUniforms($n,Be),Ee.refreshMaterialUniforms($n,De,W,J,Q),qi.upload(oe,sa($e),$n,ne));var ln,Zt;if(De.isShaderMaterial&&De.uniformsNeedUpdate===!0&&(qi.upload(oe,sa($e),$n,ne),De.uniformsNeedUpdate=!1),De.isSpriteMaterial&&bt.setValue(oe,"center",Pe.center),bt.setValue(oe,"modelViewMatrix",Pe.modelViewMatrix),bt.setValue(oe,"normalMatrix",Pe.normalMatrix),bt.setValue(oe,"modelMatrix",Pe.matrixWorld),De.isShaderMaterial||De.isRawShaderMaterial){let Gt=De.uniformsGroups;for(let la=0,sh=Gt.length;la<sh;la++)if(ae.isWebGL2){let Jo=Gt[la];on.update(Jo,Zn),on.bind(Jo,Zn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Zn})(b,T,U,z,q);D.setMaterial(z,de);let fe=U.index,he=1;if(z.wireframe===!0){if(fe=Me.getWireframeAttribute(U),fe===void 0)return;he=2}let me=U.drawRange,ge=U.attributes.position,Se=me.start*he,we=(me.start+me.count)*he;ie!==null&&(Se=Math.max(Se,ie.start*he),we=Math.min(we,(ie.start+ie.count)*he)),fe!==null?(Se=Math.max(Se,0),we=Math.min(we,fe.count)):ge!=null&&(Se=Math.max(Se,0),we=Math.min(we,ge.count));let Ve=we-Se;if(Ve<0||Ve===1/0)return;let He;Rt.setup(q,z,se,U,fe);let Re=qt;if(fe!==null&&(He=_e.get(fe),Re=an,Re.setIndex(He)),q.isMesh)z.wireframe===!0?(D.setLineWidth(z.wireframeLinewidth*ee()),Re.setMode(oe.LINES)):Re.setMode(oe.TRIANGLES);else if(q.isLine){let Ie=z.linewidth;Ie===void 0&&(Ie=1),D.setLineWidth(Ie*ee()),q.isLineSegments?Re.setMode(oe.LINES):q.isLineLoop?Re.setMode(oe.LINE_LOOP):Re.setMode(oe.LINE_STRIP)}else q.isPoints?Re.setMode(oe.POINTS):q.isSprite&&Re.setMode(oe.TRIANGLES);if(q.isBatchedMesh)Re.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)Re.renderInstances(Se,Ve,q.count);else if(U.isInstancedBufferGeometry){let Ie=U._maxInstanceCount!==void 0?U._maxInstanceCount:1/0,Ye=Math.min(U.instanceCount,Ie);Re.renderInstances(Se,Ve,Ye)}else Re.render(Se,Ve)},this.compile=function(b,T,U=null){U===null&&(U=b),u=Ke.get(U),u.init(),x.push(u),U.traverseVisible((function(q){q.isLight&&q.layers.test(T.layers)&&(u.pushLight(q),q.castShadow&&u.pushShadow(q))})),b!==U&&b.traverseVisible((function(q){q.isLight&&q.layers.test(T.layers)&&(u.pushLight(q),q.castShadow&&u.pushShadow(q))})),u.setupLights(g._useLegacyLights);let z=new Set;return b.traverse((function(q){let ie=q.material;if(ie)if(Array.isArray(ie))for(let de=0;de<ie.length;de++){let se=ie[de];Fr(se,U,q),z.add(se)}else Fr(ie,U,q),z.add(ie)})),x.pop(),u=null,z},this.compileAsync=function(b,T,U=null){let z=this.compile(b,T,U);return new Promise((q=>{function ie(){z.forEach((function(de){te.get(de).currentProgram.isReady()&&z.delete(de)})),z.size!==0?setTimeout(ie,10):q(b)}re.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)}))};let Ei=null;function Lt(){gn.stop()}function cr(){gn.start()}let gn=new Hc;function Si(b,T,U,z){if(b.visible===!1)return;if(b.layers.test(T.layers)){if(b.isGroup)U=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(T);else if(b.isLight)u.pushLight(b),b.castShadow&&u.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||C.intersectsSprite(b)){z&&k.setFromMatrixPosition(b.matrixWorld).applyMatrix4(H);let ie=Ue.update(b),de=b.material;de.visible&&y.push(b,ie,de,U,k.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||C.intersectsObject(b))){let ie=Ue.update(b),de=b.material;if(z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),k.copy(b.boundingSphere.center)):(ie.boundingSphere===null&&ie.computeBoundingSphere(),k.copy(ie.boundingSphere.center)),k.applyMatrix4(b.matrixWorld).applyMatrix4(H)),Array.isArray(de)){let se=ie.groups;for(let fe=0,he=se.length;fe<he;fe++){let me=se[fe],ge=de[me.materialIndex];ge&&ge.visible&&y.push(b,ie,ge,U,k.z,me)}}else de.visible&&y.push(b,ie,de,U,k.z,null)}}let q=b.children;for(let ie=0,de=q.length;ie<de;ie++)Si(q[ie],T,U,z)}function jn(b,T,U,z){let q=b.opaque,ie=b.transmissive,de=b.transparent;u.setupLightsView(U),A===!0&&Ce.setGlobalState(g.clippingPlanes,U),ie.length>0&&(function(se,fe,he,me){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;let Se=ae.isWebGL2;Q===null&&(Q=new Rn(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")?Tr:ai,minFilter:ys,samples:Se?4:0})),g.getDrawingBufferSize(K),Se?Q.setSize(K.x,K.y):Q.setSize(Ss(K.x),Ss(K.y));let we=g.getRenderTarget();g.setRenderTarget(Q),g.getClearColor(F),N=g.getClearAlpha(),N<1&&g.setClearColor(16777215,.5),g.clear();let Ve=g.toneMapping;g.toneMapping=Bn,qn(se,he,me),ne.updateMultisampleRenderTarget(Q),ne.updateRenderTargetMipmap(Q);let He=!1;for(let Re=0,Ie=fe.length;Re<Ie;Re++){let Ye=fe[Re],qe=Ye.object,De=Ye.geometry,Pe=Ye.material,Be=Ye.group;if(Pe.side===2&&qe.layers.test(me.layers)){let ot=Pe.side;Pe.side=Tt,Pe.needsUpdate=!0,hr(qe,he,me,De,Pe,Be),Pe.side=ot,Pe.needsUpdate=!0,He=!0}}He===!0&&(ne.updateMultisampleRenderTarget(Q),ne.updateRenderTargetMipmap(Q)),g.setRenderTarget(we),g.setClearColor(F,N),g.toneMapping=Ve})(q,ie,T,U),z&&D.viewport(P.copy(z)),q.length>0&&qn(q,T,U),ie.length>0&&qn(ie,T,U),de.length>0&&qn(de,T,U),D.buffers.depth.setTest(!0),D.buffers.depth.setMask(!0),D.buffers.color.setMask(!0),D.setPolygonOffset(!1)}function qn(b,T,U){let z=T.isScene===!0?T.overrideMaterial:null;for(let q=0,ie=b.length;q<ie;q++){let de=b[q],se=de.object,fe=de.geometry,he=z===null?de.material:z,me=de.group;se.layers.test(U.layers)&&hr(se,T,U,fe,he,me)}}function hr(b,T,U,z,q,ie){b.onBeforeRender(g,T,U,z,q,ie),b.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),q.onBeforeRender(g,T,U,z,b,ie),q.transparent===!0&&q.side===2&&q.forceSinglePass===!1?(q.side=Tt,q.needsUpdate=!0,g.renderBufferDirect(U,T,z,q,b,ie),q.side=Fn,q.needsUpdate=!0,g.renderBufferDirect(U,T,z,q,b,ie),q.side=2):g.renderBufferDirect(U,T,z,q,b,ie),b.onAfterRender(g,T,U,z,q,ie)}function Yn(b,T,U){T.isScene!==!0&&(T=X);let z=te.get(b),q=u.state.lights,ie=u.state.shadowsArray,de=q.state.version,se=xe.getParameters(b,q.state,ie,T,U),fe=xe.getProgramCacheKey(se),he=z.programs;z.environment=b.isMeshStandardMaterial?T.environment:null,z.fog=T.fog,z.envMap=(b.isMeshStandardMaterial?ve:pe).get(b.envMap||z.environment),he===void 0&&(b.addEventListener("dispose",zr),he=new Map,z.programs=he);let me=he.get(fe);if(me!==void 0){if(z.currentProgram===me&&z.lightsStateVersion===de)return Ti(b,se),me}else se.uniforms=xe.getUniforms(b),b.onBuild(U,se,g),b.onBeforeCompile(se,g),me=xe.acquireProgram(se,fe),he.set(fe,me),z.uniforms=se.uniforms;let ge=z.uniforms;return(b.isShaderMaterial||b.isRawShaderMaterial)&&b.clipping!==!0||(ge.clippingPlanes=Ce.uniform),Ti(b,se),z.needsLights=(function(Se){return Se.isMeshLambertMaterial||Se.isMeshToonMaterial||Se.isMeshPhongMaterial||Se.isMeshStandardMaterial||Se.isShadowMaterial||Se.isShaderMaterial&&Se.lights===!0})(b),z.lightsStateVersion=de,z.needsLights&&(ge.ambientLightColor.value=q.state.ambient,ge.lightProbe.value=q.state.probe,ge.directionalLights.value=q.state.directional,ge.directionalLightShadows.value=q.state.directionalShadow,ge.spotLights.value=q.state.spot,ge.spotLightShadows.value=q.state.spotShadow,ge.rectAreaLights.value=q.state.rectArea,ge.ltc_1.value=q.state.rectAreaLTC1,ge.ltc_2.value=q.state.rectAreaLTC2,ge.pointLights.value=q.state.point,ge.pointLightShadows.value=q.state.pointShadow,ge.hemisphereLights.value=q.state.hemi,ge.directionalShadowMap.value=q.state.directionalShadowMap,ge.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ge.spotShadowMap.value=q.state.spotShadowMap,ge.spotLightMatrix.value=q.state.spotLightMatrix,ge.spotLightMap.value=q.state.spotLightMap,ge.pointShadowMap.value=q.state.pointShadowMap,ge.pointShadowMatrix.value=q.state.pointShadowMatrix),z.currentProgram=me,z.uniformsList=null,me}function sa(b){if(b.uniformsList===null){let T=b.currentProgram.getUniforms();b.uniformsList=qi.seqWithValue(T.seq,b.uniforms)}return b.uniformsList}function Ti(b,T){let U=te.get(b);U.outputColorSpace=T.outputColorSpace,U.batching=T.batching,U.instancing=T.instancing,U.instancingColor=T.instancingColor,U.skinning=T.skinning,U.morphTargets=T.morphTargets,U.morphNormals=T.morphNormals,U.morphColors=T.morphColors,U.morphTargetsCount=T.morphTargetsCount,U.numClippingPlanes=T.numClippingPlanes,U.numIntersection=T.numClipIntersection,U.vertexAlphas=T.vertexAlphas,U.vertexTangents=T.vertexTangents,U.toneMapping=T.toneMapping}gn.setAnimationLoop((function(b){Ei&&Ei(b)})),typeof self<"u"&&gn.setContext(self),this.setAnimationLoop=function(b){Ei=b,ht.setAnimationLoop(b),b===null?gn.stop():gn.start()},ht.addEventListener("sessionstart",Lt),ht.addEventListener("sessionend",cr),this.render=function(b,T){if(T!==void 0&&T.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(w===!0)return;b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),T.parent===null&&T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(T),T=ht.getCamera()),b.isScene===!0&&b.onBeforeRender(g,b,T,S),u=Ke.get(b,x.length),u.init(),x.push(u),H.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),C.setFromProjectionMatrix(H),G=this.localClippingEnabled,A=Ce.init(this.clippingPlanes,G),y=Oe.get(b,m.length),y.init(),m.push(y),Si(b,T,0,g.sortObjects),y.finish(),g.sortObjects===!0&&y.sort($,Y),this.info.render.frame++,A===!0&&Ce.beginShadows();let U=u.state.shadowsArray;if(je.render(U,b,T),A===!0&&Ce.endShadows(),this.info.autoReset===!0&&this.info.reset(),ze.render(y,b),u.setupLights(g._useLegacyLights),T.isArrayCamera){let z=T.cameras;for(let q=0,ie=z.length;q<ie;q++){let de=z[q];jn(y,b,de,de.viewport)}}else jn(y,b,T);S!==null&&(ne.updateMultisampleRenderTarget(S),ne.updateRenderTargetMipmap(S)),b.isScene===!0&&b.onAfterRender(g,b,T),Rt.resetDefaultState(),E=-1,R=null,x.pop(),u=x.length>0?x[x.length-1]:null,m.pop(),y=m.length>0?m[m.length-1]:null},this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(b,T,U){te.get(b.texture).__webglTexture=T,te.get(b.depthTexture).__webglTexture=U;let z=te.get(b);z.__hasExternalTextures=!0,z.__hasExternalTextures&&(z.__autoAllocateDepthBuffer=U===void 0,z.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(b,T){let U=te.get(b);U.__webglFramebuffer=T,U.__useDefaultFramebuffer=T===void 0},this.setRenderTarget=function(b,T=0,U=0){S=b,_=T,M=U;let z=!0,q=null,ie=!1,de=!1;if(b){let se=te.get(b);se.__useDefaultFramebuffer!==void 0?(D.bindFramebuffer(oe.FRAMEBUFFER,null),z=!1):se.__webglFramebuffer===void 0?ne.setupRenderTarget(b):se.__hasExternalTextures&&ne.rebindTextures(b,te.get(b.texture).__webglTexture,te.get(b.depthTexture).__webglTexture);let fe=b.texture;(fe.isData3DTexture||fe.isDataArrayTexture||fe.isCompressedArrayTexture)&&(de=!0);let he=te.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(q=Array.isArray(he[T])?he[T][U]:he[T],ie=!0):q=ae.isWebGL2&&b.samples>0&&ne.useMultisampledRTT(b)===!1?te.get(b).__webglMultisampledFramebuffer:Array.isArray(he)?he[U]:he,P.copy(b.viewport),O.copy(b.scissor),L=b.scissorTest}else P.copy(V).multiplyScalar(W).floor(),O.copy(B).multiplyScalar(W).floor(),L=Z;if(D.bindFramebuffer(oe.FRAMEBUFFER,q)&&ae.drawBuffers&&z&&D.drawBuffers(b,q),D.viewport(P),D.scissor(O),D.setScissorTest(L),ie){let se=te.get(b.texture);oe.framebufferTexture2D(oe.FRAMEBUFFER,oe.COLOR_ATTACHMENT0,oe.TEXTURE_CUBE_MAP_POSITIVE_X+T,se.__webglTexture,U)}else if(de){let se=te.get(b.texture),fe=T||0;oe.framebufferTextureLayer(oe.FRAMEBUFFER,oe.COLOR_ATTACHMENT0,se.__webglTexture,U||0,fe)}E=-1},this.readRenderTargetPixels=function(b,T,U,z,q,ie,de){if(!b||!b.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let se=te.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&de!==void 0&&(se=se[de]),se){D.bindFramebuffer(oe.FRAMEBUFFER,se);try{let fe=b.texture,he=fe.format,me=fe.type;if(he!==hn&&wt.convert(he)!==oe.getParameter(oe.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let ge=me===Tr&&(re.has("EXT_color_buffer_half_float")||ae.isWebGL2&&re.has("EXT_color_buffer_float"));if(!(me===ai||wt.convert(me)===oe.getParameter(oe.IMPLEMENTATION_COLOR_READ_TYPE)||me===Hn&&(ae.isWebGL2||re.has("OES_texture_float")||re.has("WEBGL_color_buffer_float"))||ge))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");T>=0&&T<=b.width-z&&U>=0&&U<=b.height-q&&oe.readPixels(T,U,z,q,wt.convert(he),wt.convert(me),ie)}finally{let fe=S!==null?te.get(S).__webglFramebuffer:null;D.bindFramebuffer(oe.FRAMEBUFFER,fe)}}},this.copyFramebufferToTexture=function(b,T,U=0){let z=Math.pow(2,-U),q=Math.floor(T.image.width*z),ie=Math.floor(T.image.height*z);ne.setTexture2D(T,0),oe.copyTexSubImage2D(oe.TEXTURE_2D,U,0,0,b.x,b.y,q,ie),D.unbindTexture()},this.copyTextureToTexture=function(b,T,U,z=0){let q=T.image.width,ie=T.image.height,de=wt.convert(U.format),se=wt.convert(U.type);ne.setTexture2D(U,0),oe.pixelStorei(oe.UNPACK_FLIP_Y_WEBGL,U.flipY),oe.pixelStorei(oe.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),oe.pixelStorei(oe.UNPACK_ALIGNMENT,U.unpackAlignment),T.isDataTexture?oe.texSubImage2D(oe.TEXTURE_2D,z,b.x,b.y,q,ie,de,se,T.image.data):T.isCompressedTexture?oe.compressedTexSubImage2D(oe.TEXTURE_2D,z,b.x,b.y,T.mipmaps[0].width,T.mipmaps[0].height,de,T.mipmaps[0].data):oe.texSubImage2D(oe.TEXTURE_2D,z,b.x,b.y,de,se,T.image),z===0&&U.generateMipmaps&&oe.generateMipmap(oe.TEXTURE_2D),D.unbindTexture()},this.copyTextureToTexture3D=function(b,T,U,z,q=0){if(g.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let ie=b.max.x-b.min.x+1,de=b.max.y-b.min.y+1,se=b.max.z-b.min.z+1,fe=wt.convert(z.format),he=wt.convert(z.type),me;if(z.isData3DTexture)ne.setTexture3D(z,0),me=oe.TEXTURE_3D;else{if(!z.isDataArrayTexture&&!z.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");ne.setTexture2DArray(z,0),me=oe.TEXTURE_2D_ARRAY}oe.pixelStorei(oe.UNPACK_FLIP_Y_WEBGL,z.flipY),oe.pixelStorei(oe.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),oe.pixelStorei(oe.UNPACK_ALIGNMENT,z.unpackAlignment);let ge=oe.getParameter(oe.UNPACK_ROW_LENGTH),Se=oe.getParameter(oe.UNPACK_IMAGE_HEIGHT),we=oe.getParameter(oe.UNPACK_SKIP_PIXELS),Ve=oe.getParameter(oe.UNPACK_SKIP_ROWS),He=oe.getParameter(oe.UNPACK_SKIP_IMAGES),Re=U.isCompressedTexture?U.mipmaps[q]:U.image;oe.pixelStorei(oe.UNPACK_ROW_LENGTH,Re.width),oe.pixelStorei(oe.UNPACK_IMAGE_HEIGHT,Re.height),oe.pixelStorei(oe.UNPACK_SKIP_PIXELS,b.min.x),oe.pixelStorei(oe.UNPACK_SKIP_ROWS,b.min.y),oe.pixelStorei(oe.UNPACK_SKIP_IMAGES,b.min.z),U.isDataTexture||U.isData3DTexture?oe.texSubImage3D(me,q,T.x,T.y,T.z,ie,de,se,fe,he,Re.data):U.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),oe.compressedTexSubImage3D(me,q,T.x,T.y,T.z,ie,de,se,fe,Re.data)):oe.texSubImage3D(me,q,T.x,T.y,T.z,ie,de,se,fe,he,Re),oe.pixelStorei(oe.UNPACK_ROW_LENGTH,ge),oe.pixelStorei(oe.UNPACK_IMAGE_HEIGHT,Se),oe.pixelStorei(oe.UNPACK_SKIP_PIXELS,we),oe.pixelStorei(oe.UNPACK_SKIP_ROWS,Ve),oe.pixelStorei(oe.UNPACK_SKIP_IMAGES,He),q===0&&z.generateMipmaps&&oe.generateMipmap(me),D.unbindTexture()},this.initTexture=function(b){b.isCubeTexture?ne.setTextureCube(b,0):b.isData3DTexture?ne.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ne.setTexture2DArray(b,0):ne.setTexture2D(b,0),D.unbindTexture()},this.resetState=function(){_=0,M=0,S=null,D.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===zo?"display-p3":"srgb",t.unpackColorSpace=et.workingColorSpace===$s?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Je?ci:Dc}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ci?Je:wn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},po=class extends kn{};po.prototype.isWebGL1Renderer=!0;var Hs=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Te(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},hi=class extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var Fd=new I;var Gd=new I,kd=new I,Vd=new I,Wd=new ue,Xd=new ue,jd=new Ge,qd=new I,Yd=new I,Zd=new I,$d=new ue,Kd=new ue,Jd=new ue;var Qd=new I,ep=new I;var tp=new I,np=new dt,ip=new dt,rp=new I,sp=new Ge,ap=new I,op=new rn,lp=new Ge,cp=new Ji;var hp=new Ge,up=new Ge;var Bs=class extends Bt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ki=new Ge,fc=new Ge,cs=[],mc=new nn,ld=new Ge,yr=new le,vr=new rn,zs=class extends le{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bs(new Float32Array(16*n),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ld)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ki),mc.copy(e.boundingBox).applyMatrix4(ki),this.boundingBox.union(mc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ki),vr.copy(e.boundingSphere).applyMatrix4(ki),this.boundingSphere.union(vr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(n),e.ray.intersectsSphere(vr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ki),fc.multiplyMatrices(n,ki),yr.matrixWorld=fc,yr.raycast(e,cs);for(let a=0,o=cs.length;a<o;a++){let c=cs[a];c.instanceId=s,c.object=this,t.push(c)}cs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Bs(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var fo=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let s=n[this.index];i.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t}reset(){this.list.length=0,this.index=0}};var dp=new Ge,pp=new Ge,fp=new Ge,mp=new Ge,gp=new er,yp=new nn,vp=new rn,_p=new I,xp=new fo,Mp=new le;var bp=new I,Ep=new I,Sp=new Ge,Tp=new Ji,wp=new rn;var Rp=new I,Ap=new I;var Cp=new Ge,Pp=new Ji,Lp=new rn,Ip=new I;var zt=class extends Vt{constructor(e,t,n,i,s,a,o,c,l){super(e,t,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,c=0,l=s-1;for(;c<=l;)if(i=Math.floor(c+(l-c)/2),o=n[i]-a,o<0)c=i+1;else{if(!(o>0)){l=i;break}l=i-1}if(i=l,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),c=t||(a.isVector2?new ue:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new I,i=[],s=[],a=[],o=new I,c=new Ge;for(let f=0;f<=e;f++){let v=f/e;i[f]=this.getTangentAt(v,new I)}s[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),p<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(pt(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(o,v))}a[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(pt(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let v=1;v<=e;v++)s[v].applyMatrix4(c.makeRotationAxis(i[v],f*v)),a[v].crossVectors(i[v],s[v])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ar=class extends Wt{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t){let n=t||new ue,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,f=l-this.aY;c=p*h-f*d+this.aX,l=p*d+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},mo=class extends Ar{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Go(){let r=0,e=0,t=0,n=0;function i(s,a,o,c){r=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){i(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,d){let p=(a-s)/l-(o-s)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;p*=h,f*=h,i(a,o,p,f)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var hs=new I,Ba=new Go,za=new Go,Fa=new Go,Xt=class extends Wt{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,c,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:h===0&&l===s-1&&(l=s-2,h=1),this.closed||l>0?o=i[(l-1)%s]:(hs.subVectors(i[0],i[1]).add(i[0]),o=hs);let d=i[l%s],p=i[(l+1)%s];if(this.closed||l+2<s?c=i[(l+2)%s]:(hs.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=hs),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,v=Math.pow(o.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(p),f),u=Math.pow(p.distanceToSquared(c),f);y<1e-4&&(y=1),v<1e-4&&(v=y),u<1e-4&&(u=y),Ba.initNonuniformCatmullRom(o.x,d.x,p.x,c.x,v,y,u),za.initNonuniformCatmullRom(o.y,d.y,p.y,c.y,v,y,u),Fa.initNonuniformCatmullRom(o.z,d.z,p.z,c.z,v,y,u)}else this.curveType==="catmullrom"&&(Ba.initCatmullRom(o.x,d.x,p.x,c.x,this.tension),za.initCatmullRom(o.y,d.y,p.y,c.y,this.tension),Fa.initCatmullRom(o.z,d.z,p.z,c.z,this.tension));return n.set(Ba.calc(h),za.calc(h),Fa.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gc(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function br(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function Er(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var Fs=class extends Wt{constructor(e=new ue,t=new ue,n=new ue,i=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ue){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Er(e,i.x,s.x,a.x,o.x),Er(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},go=class extends Wt{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Er(e,i.x,s.x,a.x,o.x),Er(e,i.y,s.y,a.y,o.y),Er(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gs=class extends Wt{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends Wt{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ks=class extends Wt{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(br(e,i.x,s.x,a.x),br(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vs=class extends Wt{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(br(e,i.x,s.x,a.x),br(e,i.y,s.y,a.y),br(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ws=class extends Wt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(gc(o,c.x,l.x,h.x,d.x),gc(o,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ue().fromArray(i))}return this}},Xs=Object.freeze({__proto__:null,ArcCurve:mo,CatmullRomCurve3:Xt,CubicBezierCurve:Fs,CubicBezierCurve3:go,EllipseCurve:Ar,LineCurve:Gs,LineCurve3:yo,QuadraticBezierCurve:ks,QuadraticBezierCurve3:Vs,SplineCurve:Ws}),vo=class extends Wt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xs[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Xs[i.type]().fromJSON(i))}return this}},Cr=class extends vo{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Gs(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new ks(this.currentPoint.clone(),new ue(e,t),new ue(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new Fs(this.currentPoint.clone(),new ue(e,t),new ue(n,i),new ue(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ws(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,s,a,o,c),this}absellipse(e,t,n,i,s,a,o,c){let l=new Ar(e,t,n,i,s,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ui=class r extends Qe{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=pt(i,0,2*Math.PI);let s=[],a=[],o=[],c=[],l=[],h=1/t,d=new I,p=new ue,f=new I,v=new I,y=new I,u=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:u=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=1*m,f.y=-u,f.z=0*m,y.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:u=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=1*m,f.y=-u,f.z=0*m,v.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),c.push(f.x,f.y,f.z),y.copy(v)}for(let x=0;x<=t;x++){let g=n+x*h*i,w=Math.sin(g),_=Math.cos(g);for(let M=0;M<=e.length-1;M++){d.x=e[M].x*w,d.y=e[M].y,d.z=e[M].x*_,a.push(d.x,d.y,d.z),p.x=x/t,p.y=M/(e.length-1),o.push(p.x,p.y);let S=c[3*M+0]*w,E=c[3*M+1],R=c[3*M+0]*_;l.push(S,E,R)}}for(let x=0;x<t;x++)for(let g=0;g<e.length-1;g++){let w=g+x*e.length,_=w,M=w+e.length,S=w+e.length+1,E=w+1;s.push(_,M,E),s.push(S,E,M)}this.setIndex(s),this.setAttribute("position",new Ae(a,3)),this.setAttribute("uv",new Ae(o,2)),this.setAttribute("normal",new Ae(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},_o=class r extends ui{constructor(e=1,t=1,n=4,i=8){let s=new Cr;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},jt=class r extends Qe{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new I,h=new ue;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,p=3;d<=t;d++,p+=3){let f=n+d/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[p]/e+1)/2,h.y=(a[p+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ae(a,3)),this.setAttribute("normal",new Ae(o,3)),this.setAttribute("uv",new Ae(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Xe=class r extends Qe{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],p=[],f=[],v=0,y=[],u=n/2,m=0;function x(g){let w=v,_=new ue,M=new I,S=0,E=g===!0?e:t,R=g===!0?1:-1;for(let O=1;O<=i;O++)d.push(0,u*R,0),p.push(0,R,0),f.push(.5,.5),v++;let P=v;for(let O=0;O<=i;O++){let L=O/i*c+o,F=Math.cos(L),N=Math.sin(L);M.x=E*N,M.y=u*R,M.z=E*F,d.push(M.x,M.y,M.z),p.push(0,R,0),_.x=.5*F+.5,_.y=.5*N*R+.5,f.push(_.x,_.y),v++}for(let O=0;O<i;O++){let L=w+O,F=P+O;g===!0?h.push(F,F+1,L):h.push(F+1,F,L),S+=3}l.addGroup(m,S,g===!0?1:2),m+=S}(function(){let g=new I,w=new I,_=0,M=(t-e)/n;for(let S=0;S<=s;S++){let E=[],R=S/s,P=R*(t-e)+e;for(let O=0;O<=i;O++){let L=O/i,F=L*c+o,N=Math.sin(F),j=Math.cos(F);w.x=P*N,w.y=-R*n+u,w.z=P*j,d.push(w.x,w.y,w.z),g.set(N,M,j).normalize(),p.push(g.x,g.y,g.z),f.push(L,1-R),E.push(v++)}y.push(E)}for(let S=0;S<i;S++)for(let E=0;E<s;E++){let R=y[E][S],P=y[E+1][S],O=y[E+1][S+1],L=y[E][S+1];h.push(R,P,L),h.push(P,O,L),_+=6}l.addGroup(m,_,0),m+=_})(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ae(d,3)),this.setAttribute("normal",new Ae(p,3)),this.setAttribute("uv",new Ae(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Dt=class r extends Xe{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},di=class r extends Qe{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(p,f,v,y){let u=y+1,m=[];for(let x=0;x<=u;x++){m[x]=[];let g=p.clone().lerp(v,x/u),w=f.clone().lerp(v,x/u),_=u-x;for(let M=0;M<=_;M++)m[x][M]=M===0&&x===u?g:g.clone().lerp(w,M/_)}for(let x=0;x<u;x++)for(let g=0;g<2*(u-x)-1;g++){let w=Math.floor(g/2);g%2==0?(c(m[x][w+1]),c(m[x+1][w]),c(m[x][w])):(c(m[x][w+1]),c(m[x+1][w+1]),c(m[x+1][w]))}}function c(p){s.push(p.x,p.y,p.z)}function l(p,f){let v=3*p;f.x=e[v+0],f.y=e[v+1],f.z=e[v+2]}function h(p,f,v,y){y<0&&p.x===1&&(a[f]=p.x-1),v.x===0&&v.z===0&&(a[f]=y/2/Math.PI+.5)}function d(p){return Math.atan2(p.z,-p.x)}(function(p){let f=new I,v=new I,y=new I;for(let u=0;u<t.length;u+=3)l(t[u+0],f),l(t[u+1],v),l(t[u+2],y),o(f,v,y,p)})(i),(function(p){let f=new I;for(let v=0;v<s.length;v+=3)f.x=s[v+0],f.y=s[v+1],f.z=s[v+2],f.normalize().multiplyScalar(p),s[v+0]=f.x,s[v+1]=f.y,s[v+2]=f.z})(n),(function(){let p=new I;for(let v=0;v<s.length;v+=3){p.x=s[v+0],p.y=s[v+1],p.z=s[v+2];let y=d(p)/2/Math.PI+.5,u=(f=p,Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))/Math.PI+.5);a.push(y,1-u)}var f;(function(){let v=new I,y=new I,u=new I,m=new I,x=new ue,g=new ue,w=new ue;for(let _=0,M=0;_<s.length;_+=9,M+=6){v.set(s[_+0],s[_+1],s[_+2]),y.set(s[_+3],s[_+4],s[_+5]),u.set(s[_+6],s[_+7],s[_+8]),x.set(a[M+0],a[M+1]),g.set(a[M+2],a[M+3]),w.set(a[M+4],a[M+5]),m.copy(v).add(y).add(u).divideScalar(3);let S=d(m);h(x,M+0,v,S),h(g,M+2,y,S),h(w,M+4,u,S)}})(),(function(){for(let v=0;v<a.length;v+=6){let y=a[v+0],u=a[v+2],m=a[v+4],x=Math.max(y,u,m),g=Math.min(y,u,m);x>.9&&g<.1&&(y<.2&&(a[v+0]+=1),u<.2&&(a[v+2]+=1),m<.2&&(a[v+4]+=1))}})()})(),this.setAttribute("position",new Ae(s,3)),this.setAttribute("normal",new Ae(s.slice(),3)),this.setAttribute("uv",new Ae(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},pi=class r extends di{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},us=new I,ds=new I,Ga=new I,ps=new si,xo=class extends Qe{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Xi*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),p={},f=[];for(let v=0;v<c;v+=3){a?(l[0]=a.getX(v),l[1]=a.getX(v+1),l[2]=a.getX(v+2)):(l[0]=v,l[1]=v+1,l[2]=v+2);let{a:y,b:u,c:m}=ps;if(y.fromBufferAttribute(o,l[0]),u.fromBufferAttribute(o,l[1]),m.fromBufferAttribute(o,l[2]),ps.getNormal(Ga),d[0]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,d[1]=`${Math.round(u.x*i)},${Math.round(u.y*i)},${Math.round(u.z*i)}`,d[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let x=0;x<3;x++){let g=(x+1)%3,w=d[x],_=d[g],M=ps[h[x]],S=ps[h[g]],E=`${w}_${_}`,R=`${_}_${w}`;R in p&&p[R]?(Ga.dot(p[R].normal)<=s&&(f.push(M.x,M.y,M.z),f.push(S.x,S.y,S.z)),p[R]=null):E in p||(p[E]={index0:l[x],index1:l[g],normal:Ga.clone()})}}for(let v in p)if(p[v]){let{index0:y,index1:u}=p[v];us.fromBufferAttribute(o,y),ds.fromBufferAttribute(o,u),f.push(us.x,us.y,us.z),f.push(ds.x,ds.y,ds.z)}this.setAttribute("position",new Ae(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},fi=class extends Cr{constructor(e){super(e),this.uuid=yi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Cr().fromJSON(i))}return this}},cd=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=yc(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l,h,d,p,f;if(n&&(s=(function(v,y,u,m){let x=[],g,w,_,M,S;for(g=0,w=y.length;g<w;g++)_=y[g]*m,M=g<w-1?y[g+1]*m:v.length,S=yc(v,_,M,m,!1),S===S.next&&(S.steiner=!0),x.push(yd(S));for(x.sort(fd),g=0;g<x.length;g++)u=md(x[g],u);return u})(r,e,s,t)),r.length>80*t){o=l=r[0],c=h=r[1];for(let v=t;v<i;v+=t)d=r[v],p=r[v+1],d<o&&(o=d),p<c&&(c=p),d>l&&(l=d),p>h&&(h=p);f=Math.max(l-o,h-c),f=f!==0?32767/f:0}return Pr(s,a,t,o,c,f,0),a};function yc(r,e,t,n,i){let s,a;if(i===(function(o,c,l,h){let d=0;for(let p=c,f=l-h;p<l;p+=h)d+=(o[f]-o[p])*(o[p+1]+o[f+1]),f=p;return d})(r,e,t,n)>0)for(s=e;s<t;s+=n)a=vc(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=vc(s,r[s],r[s+1],a);return a&&Js(a,a.next)&&(Ir(a),a=a.next),a}function mi(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!Js(n,n.next)&&st(n.prev,n,n.next)!==0)n=n.next;else{if(Ir(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Pr(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(h,d,p,f){let v=h;do v.z===0&&(v.z=Mo(v.x,v.y,d,p,f)),v.prevZ=v.prev,v.nextZ=v.next,v=v.next;while(v!==h);v.prevZ.nextZ=null,v.prevZ=null,(function(y){let u,m,x,g,w,_,M,S,E=1;do{for(m=y,y=null,w=null,_=0;m;){for(_++,x=m,M=0,u=0;u<E&&(M++,x=x.nextZ,x);u++);for(S=E;M>0||S>0&&x;)M!==0&&(S===0||!x||m.z<=x.z)?(g=m,m=m.nextZ,M--):(g=x,x=x.nextZ,S--),w?w.nextZ=g:y=g,g.prevZ=w,w=g;m=x}w.nextZ=null,E*=2}while(_>1)})(v)})(r,n,i,s);let o,c,l=r;for(;r.prev!==r.next;)if(o=r.prev,c=r.next,s?ud(r,n,i,s):hd(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(c.i/t|0),Ir(r),r=c.next,l=c.next;else if((r=c)===l){a?a===1?Pr(r=dd(mi(r),e,t),e,t,n,i,s,2):a===2&&pd(r,e,t,n,i,s):Pr(mi(r),e,t,n,i,s,1);break}}function hd(r){let e=r.prev,t=r,n=r.next;if(st(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=i<s?i<a?i:a:s<a?s:a,d=o<c?o<l?o:l:c<l?c:l,p=i>s?i>a?i:a:s>a?s:a,f=o>c?o>l?o:l:c>l?c:l,v=n.next;for(;v!==e;){if(v.x>=h&&v.x<=p&&v.y>=d&&v.y<=f&&Wi(i,o,s,c,a,l,v.x,v.y)&&st(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function ud(r,e,t,n){let i=r.prev,s=r,a=r.next;if(st(i,s,a)>=0)return!1;let o=i.x,c=s.x,l=a.x,h=i.y,d=s.y,p=a.y,f=o<c?o<l?o:l:c<l?c:l,v=h<d?h<p?h:p:d<p?d:p,y=o>c?o>l?o:l:c>l?c:l,u=h>d?h>p?h:p:d>p?d:p,m=Mo(f,v,e,t,n),x=Mo(y,u,e,t,n),g=r.prevZ,w=r.nextZ;for(;g&&g.z>=m&&w&&w.z<=x;){if(g.x>=f&&g.x<=y&&g.y>=v&&g.y<=u&&g!==i&&g!==a&&Wi(o,h,c,d,l,p,g.x,g.y)&&st(g.prev,g,g.next)>=0||(g=g.prevZ,w.x>=f&&w.x<=y&&w.y>=v&&w.y<=u&&w!==i&&w!==a&&Wi(o,h,c,d,l,p,w.x,w.y)&&st(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;g&&g.z>=m;){if(g.x>=f&&g.x<=y&&g.y>=v&&g.y<=u&&g!==i&&g!==a&&Wi(o,h,c,d,l,p,g.x,g.y)&&st(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;w&&w.z<=x;){if(w.x>=f&&w.x<=y&&w.y>=v&&w.y<=u&&w!==i&&w!==a&&Wi(o,h,c,d,l,p,w.x,w.y)&&st(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function dd(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!Js(i,s)&&Vc(i,n,n.next,s)&&Lr(i,s)&&Lr(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Ir(n),Ir(n.next),n=r=s),n=n.next}while(n!==r);return mi(n)}function pd(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&vd(a,o)){let c=Wc(a,o);return a=mi(a,a.next),c=mi(c,c.next),Pr(a,e,t,n,i,s,0),void Pr(c,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function fd(r,e){return r.x-e.x}function md(r,e){let t=(function(i,s){let a,o=s,c=-1/0,l=i.x,h=i.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let u=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(u<=l&&u>c&&(c=u,a=o.x<o.next.x?o:o.next,u===l))return a}o=o.next}while(o!==s);if(!a)return null;let d=a,p=a.x,f=a.y,v,y=1/0;o=a;do l>=o.x&&o.x>=p&&l!==o.x&&Wi(h<f?l:c,h,p,f,h<f?c:l,h,o.x,o.y)&&(v=Math.abs(h-o.y)/(l-o.x),Lr(o,i)&&(v<y||v===y&&(o.x>a.x||o.x===a.x&&gd(a,o)))&&(a=o,y=v)),o=o.next;while(o!==d);return a})(r,e);if(!t)return e;let n=Wc(t,r);return mi(n,n.next),mi(t,t.next)}function gd(r,e){return st(r.prev,r,e.prev)<0&&st(e.next,r,r.next)<0}function Mo(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function yd(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Wi(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function vd(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&Vc(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(Lr(r,e)&&Lr(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(st(r.prev,r,e.prev)||st(r,e.prev,e))||Js(r,e)&&st(r.prev,r,r.next)>0&&st(e.prev,e,e.next)>0)}function st(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Js(r,e){return r.x===e.x&&r.y===e.y}function Vc(r,e,t,n){let i=ms(st(r,e,t)),s=ms(st(r,e,n)),a=ms(st(t,n,r)),o=ms(st(t,n,e));return i!==s&&a!==o||!(i!==0||!fs(r,t,e))||!(s!==0||!fs(r,n,e))||!(a!==0||!fs(t,r,n))||!(o!==0||!fs(t,e,n))}function fs(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function ms(r){return r>0?1:r<0?-1:0}function Lr(r,e){return st(r.prev,r,r.next)<0?st(r,e,r.next)>=0&&st(r,r.prev,e)>=0:st(r,e,r.prev)<0||st(r,r.next,e)<0}function Wc(r,e){let t=new bo(r.i,r.x,r.y),n=new bo(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function vc(r,e,t,n){let i=new bo(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ir(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function bo(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var zn=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];_c(e),xc(n,e);let a=e.length;t.forEach(_c);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,xc(n,t[c]);let o=cd(n,i);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function _c(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function xc(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var tr=class r extends Qe{constructor(e=new fi([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,c=e.length;o<c;o++)a(e[o]);function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,p=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,u=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:_d,g,w,_,M,S,E=!1;m&&(g=m.getSpacedPoints(h),E=!0,p=!1,w=m.computeFrenetFrames(h,!1),_=new I,M=new I,S=new I),p||(u=0,f=0,v=0,y=0);let R=o.extractPoints(l),P=R.shape,O=R.holes;if(!zn.isClockWise(P)){P=P.reverse();for(let k=0,X=O.length;k<X;k++){let ee=O[k];zn.isClockWise(ee)&&(O[k]=ee.reverse())}}let L=zn.triangulateShape(P,O),F=P;for(let k=0,X=O.length;k<X;k++){let ee=O[k];P=P.concat(ee)}function N(k,X,ee){return X||console.error("THREE.ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(X,ee)}let j=P.length,J=L.length;function W(k,X,ee){let re,ae,D,ce=k.x-X.x,te=k.y-X.y,ne=ee.x-k.x,pe=ee.y-k.y,ve=ce*ce+te*te,_e=ce*pe-te*ne;if(Math.abs(_e)>Number.EPSILON){let Me=Math.sqrt(ve),Ue=Math.sqrt(ne*ne+pe*pe),xe=X.x-te/Me,Ee=X.y+ce/Me,Oe=((ee.x-pe/Ue-xe)*pe-(ee.y+ne/Ue-Ee)*ne)/(ce*pe-te*ne);re=xe+ce*Oe-k.x,ae=Ee+te*Oe-k.y;let Ke=re*re+ae*ae;if(Ke<=2)return new ue(re,ae);D=Math.sqrt(Ke/2)}else{let Me=!1;ce>Number.EPSILON?ne>Number.EPSILON&&(Me=!0):ce<-Number.EPSILON?ne<-Number.EPSILON&&(Me=!0):Math.sign(te)===Math.sign(pe)&&(Me=!0),Me?(re=-te,ae=ce,D=Math.sqrt(ve)):(re=ce,ae=te,D=Math.sqrt(ve/2))}return new ue(re/D,ae/D)}let $=[];for(let k=0,X=F.length,ee=X-1,re=k+1;k<X;k++,ee++,re++)ee===X&&(ee=0),re===X&&(re=0),$[k]=W(F[k],F[ee],F[re]);let Y=[],V,B=$.concat();for(let k=0,X=O.length;k<X;k++){let ee=O[k];V=[];for(let re=0,ae=ee.length,D=ae-1,ce=re+1;re<ae;re++,D++,ce++)D===ae&&(D=0),ce===ae&&(ce=0),V[re]=W(ee[re],ee[D],ee[ce]);Y.push(V),B=B.concat(V)}for(let k=0;k<u;k++){let X=k/u,ee=f*Math.cos(X*Math.PI/2),re=v*Math.sin(X*Math.PI/2)+y;for(let ae=0,D=F.length;ae<D;ae++){let ce=N(F[ae],$[ae],re);A(ce.x,ce.y,-ee)}for(let ae=0,D=O.length;ae<D;ae++){let ce=O[ae];V=Y[ae];for(let te=0,ne=ce.length;te<ne;te++){let pe=N(ce[te],V[te],re);A(pe.x,pe.y,-ee)}}}let Z=v+y;for(let k=0;k<j;k++){let X=p?N(P[k],B[k],Z):P[k];E?(M.copy(w.normals[0]).multiplyScalar(X.x),_.copy(w.binormals[0]).multiplyScalar(X.y),S.copy(g[0]).add(M).add(_),A(S.x,S.y,S.z)):A(X.x,X.y,0)}for(let k=1;k<=h;k++)for(let X=0;X<j;X++){let ee=p?N(P[X],B[X],Z):P[X];E?(M.copy(w.normals[k]).multiplyScalar(ee.x),_.copy(w.binormals[k]).multiplyScalar(ee.y),S.copy(g[k]).add(M).add(_),A(S.x,S.y,S.z)):A(ee.x,ee.y,d/h*k)}for(let k=u-1;k>=0;k--){let X=k/u,ee=f*Math.cos(X*Math.PI/2),re=v*Math.sin(X*Math.PI/2)+y;for(let ae=0,D=F.length;ae<D;ae++){let ce=N(F[ae],$[ae],re);A(ce.x,ce.y,d+ee)}for(let ae=0,D=O.length;ae<D;ae++){let ce=O[ae];V=Y[ae];for(let te=0,ne=ce.length;te<ne;te++){let pe=N(ce[te],V[te],re);E?A(pe.x,pe.y+g[h-1].y,g[h-1].x+ee):A(pe.x,pe.y,d+ee)}}}function C(k,X){let ee=k.length;for(;--ee>=0;){let re=ee,ae=ee-1;ae<0&&(ae=k.length-1);for(let D=0,ce=h+2*u;D<ce;D++){let te=j*D,ne=j*(D+1);Q(X+re+te,X+ae+te,X+ae+ne,X+re+ne)}}}function A(k,X,ee){c.push(k),c.push(X),c.push(ee)}function G(k,X,ee){H(k),H(X),H(ee);let re=i.length/3,ae=x.generateTopUV(n,i,re-3,re-2,re-1);K(ae[0]),K(ae[1]),K(ae[2])}function Q(k,X,ee,re){H(k),H(X),H(re),H(X),H(ee),H(re);let ae=i.length/3,D=x.generateSideWallUV(n,i,ae-6,ae-3,ae-2,ae-1);K(D[0]),K(D[1]),K(D[3]),K(D[1]),K(D[2]),K(D[3])}function H(k){i.push(c[3*k+0]),i.push(c[3*k+1]),i.push(c[3*k+2])}function K(k){s.push(k.x),s.push(k.y)}(function(){let k=i.length/3;if(p){let X=0,ee=j*X;for(let re=0;re<J;re++){let ae=L[re];G(ae[2]+ee,ae[1]+ee,ae[0]+ee)}X=h+2*u,ee=j*X;for(let re=0;re<J;re++){let ae=L[re];G(ae[0]+ee,ae[1]+ee,ae[2]+ee)}}else{for(let X=0;X<J;X++){let ee=L[X];G(ee[2],ee[1],ee[0])}for(let X=0;X<J;X++){let ee=L[X];G(ee[0]+j*h,ee[1]+j*h,ee[2]+j*h)}}n.addGroup(k,i.length/3-k,0)})(),(function(){let k=i.length/3,X=0;C(F,X),X+=F.length;for(let ee=0,re=O.length;ee<re;ee++){let ae=O[ee];C(ae,X),X+=ae.length}n.addGroup(k,i.length/3-k,1)})()}this.setAttribute("position",new Ae(i,3)),this.setAttribute("uv",new Ae(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Xs[i.type]().fromJSON(i)),new r(n,e.options)}},_d={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],c=e[3*n+1],l=e[3*i],h=e[3*i+1];return[new ue(s,a),new ue(o,c),new ue(l,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*n],h=e[3*n+1],d=e[3*n+2],p=e[3*i],f=e[3*i+1],v=e[3*i+2],y=e[3*s],u=e[3*s+1],m=e[3*s+2];return Math.abs(o-h)<Math.abs(a-l)?[new ue(a,1-c),new ue(l,1-d),new ue(p,1-v),new ue(y,1-m)]:[new ue(o,1-c),new ue(h,1-d),new ue(f,1-v),new ue(u,1-m)]}},nr=class r extends di{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ir=class r extends di{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Dr=class r extends Qe{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],c=[],l=[],h=[],d=e,p=(t-e)/(i=Math.max(1,i)),f=new I,v=new ue;for(let y=0;y<=i;y++){for(let u=0;u<=n;u++){let m=s+u/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),v.x=(f.x/t+1)/2,v.y=(f.y/t+1)/2,h.push(v.x,v.y)}d+=p}for(let y=0;y<i;y++){let u=y*(n+1);for(let m=0;m<n;m++){let x=m+u,g=x,w=x+n+1,_=x+n+2,M=x+1;o.push(g,w,M),o.push(w,_,M)}}this.setIndex(o),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(l,3)),this.setAttribute("uv",new Ae(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Eo=class r extends Qe{constructor(e=new fi([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let d=i.length/3,p=h.extractPoints(t),f=p.shape,v=p.holes;zn.isClockWise(f)===!1&&(f=f.reverse());for(let u=0,m=v.length;u<m;u++){let x=v[u];zn.isClockWise(x)===!0&&(v[u]=x.reverse())}let y=zn.triangulateShape(f,v);for(let u=0,m=v.length;u<m;u++){let x=v[u];f=f.concat(x)}for(let u=0,m=f.length;u<m;u++){let x=f[u];i.push(x.x,x.y,0),s.push(0,0,1),a.push(x.x,x.y)}for(let u=0,m=y.length;u<m;u++){let x=y[u],g=x[0]+d,w=x[1]+d,_=x[2]+d;n.push(g,w,_),c+=3}}this.setIndex(n),this.setAttribute("position",new Ae(i,3)),this.setAttribute("normal",new Ae(s,3)),this.setAttribute("uv",new Ae(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},gt=class r extends Qe{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new I,p=new I,f=[],v=[],y=[],u=[];for(let m=0;m<=n;m++){let x=[],g=m/n,w=0;m===0&&a===0?w=.5/t:m===n&&c===Math.PI&&(w=-.5/t);for(let _=0;_<=t;_++){let M=_/t;d.x=-e*Math.cos(i+M*s)*Math.sin(a+g*o),d.y=e*Math.cos(a+g*o),d.z=e*Math.sin(i+M*s)*Math.sin(a+g*o),v.push(d.x,d.y,d.z),p.copy(d).normalize(),y.push(p.x,p.y,p.z),u.push(M+w,1-g),x.push(l++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){let g=h[m][x+1],w=h[m][x],_=h[m+1][x],M=h[m+1][x+1];(m!==0||a>0)&&f.push(g,w,M),(m!==n-1||c<Math.PI)&&f.push(w,_,M)}this.setIndex(f),this.setAttribute("position",new Ae(v,3)),this.setAttribute("normal",new Ae(y,3)),this.setAttribute("uv",new Ae(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},So=class r extends di{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},fn=class r extends Qe{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],c=[],l=[],h=new I,d=new I,p=new I;for(let f=0;f<=n;f++)for(let v=0;v<=i;v++){let y=v/i*s,u=f/n*Math.PI*2;d.x=(e+t*Math.cos(u))*Math.cos(y),d.y=(e+t*Math.cos(u))*Math.sin(y),d.z=t*Math.sin(u),o.push(d.x,d.y,d.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),p.subVectors(d,h).normalize(),c.push(p.x,p.y,p.z),l.push(v/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let v=1;v<=i;v++){let y=(i+1)*f+v-1,u=(i+1)*(f-1)+v-1,m=(i+1)*(f-1)+v,x=(i+1)*f+v;a.push(y,u,x),a.push(u,m,x)}this.setIndex(a),this.setAttribute("position",new Ae(o,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},To=class r extends Qe{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],c=[],l=[],h=[],d=new I,p=new I,f=new I,v=new I,y=new I,u=new I,m=new I;for(let g=0;g<=n;++g){let w=g/n*s*Math.PI*2;x(w,s,a,e,f),x(w+.01,s,a,e,v),u.subVectors(v,f),m.addVectors(v,f),y.crossVectors(u,m),m.crossVectors(y,u),y.normalize(),m.normalize();for(let _=0;_<=i;++_){let M=_/i*Math.PI*2,S=-t*Math.cos(M),E=t*Math.sin(M);d.x=f.x+(S*m.x+E*y.x),d.y=f.y+(S*m.y+E*y.y),d.z=f.z+(S*m.z+E*y.z),c.push(d.x,d.y,d.z),p.subVectors(d,f).normalize(),l.push(p.x,p.y,p.z),h.push(g/n),h.push(_/i)}}for(let g=1;g<=n;g++)for(let w=1;w<=i;w++){let _=(i+1)*(g-1)+(w-1),M=(i+1)*g+(w-1),S=(i+1)*g+w,E=(i+1)*(g-1)+w;o.push(_,M,E),o.push(M,S,E)}function x(g,w,_,M,S){let E=Math.cos(g),R=Math.sin(g),P=_/w*g,O=Math.cos(P);S.x=M*(2+O)*.5*E,S.y=M*(2+O)*R*.5,S.z=M*Math.sin(P)*.5}this.setIndex(o),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(l,3)),this.setAttribute("uv",new Ae(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},gi=class r extends Qe{constructor(e=new Vs(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,c=new I,l=new ue,h=new I,d=[],p=[],f=[],v=[];function y(u){h=e.getPointAt(u/t,h);let m=a.normals[u],x=a.binormals[u];for(let g=0;g<=i;g++){let w=g/i*Math.PI*2,_=Math.sin(w),M=-Math.cos(w);c.x=M*m.x+_*x.x,c.y=M*m.y+_*x.y,c.z=M*m.z+_*x.z,c.normalize(),p.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}(function(){for(let u=0;u<t;u++)y(u);y(s===!1?t:0),(function(){for(let u=0;u<=t;u++)for(let m=0;m<=i;m++)l.x=u/t,l.y=m/i,f.push(l.x,l.y)})(),(function(){for(let u=1;u<=t;u++)for(let m=1;m<=i;m++){let x=(i+1)*(u-1)+(m-1),g=(i+1)*u+(m-1),w=(i+1)*u+m,_=(i+1)*(u-1)+m;v.push(x,g,_),v.push(g,w,_)}})()})(),this.setIndex(v),this.setAttribute("position",new Ae(d,3)),this.setAttribute("normal",new Ae(p,3)),this.setAttribute("uv",new Ae(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Xs[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},wo=class extends Qe{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new I,s=new I;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let d=c[l],p=d.start;for(let f=p,v=p+d.count;f<v;f+=3)for(let y=0;y<3;y++){let u=o.getX(f+y),m=o.getX(f+(y+1)%3);i.fromBufferAttribute(a,u),s.fromBufferAttribute(a,m),Mc(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,d=3*o+(l+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,d),Mc(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ae(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Mc(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var Dp=Object.freeze({__proto__:null,BoxGeometry:be,CapsuleGeometry:_o,CircleGeometry:jt,ConeGeometry:Dt,CylinderGeometry:Xe,DodecahedronGeometry:pi,EdgesGeometry:xo,ExtrudeGeometry:tr,IcosahedronGeometry:nr,LatheGeometry:ui,OctahedronGeometry:ir,PlaneGeometry:pn,PolyhedronGeometry:di,RingGeometry:Dr,ShapeGeometry:Eo,SphereGeometry:gt,TetrahedronGeometry:So,TorusGeometry:fn,TorusKnotGeometry:To,TubeGeometry:gi,WireframeGeometry:wo});var lt=class extends An{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pn=class extends lt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},js=class extends An{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Te(16777215),this.specular=new Te(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ys,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Le=class extends An{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ys,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function gs(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function xd(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var rr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ro=class extends rr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tl,endingEnd:Tl}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case wl:s=e,o=2*t-n;break;case Rl:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case wl:a=e,c=2*n-t;break;case Rl:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=.5*(n-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,f=this._weightNext,v=(n-t)/(i-t),y=v*v,u=y*v,m=-p*u+2*p*y-p*v,x=(1+p)*u+(-1.5-2*p)*y+(-.5+p)*v+1,g=(-1-f)*u+(1.5+f)*y+.5*v,w=f*u-f*y;for(let _=0;_!==o;++_)s[_]=m*a[h+_]+x*a[l+_]+g*a[c+_]+w*a[d+_];return s}},Ao=class extends rr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),d=1-h;for(let p=0;p!==o;++p)s[p]=a[l+p]*d+a[c+p]*h;return s}},Co=class extends rr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},tn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gs(t,this.TimeBufferType),this.values=gs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gs(e.times,Array),values:gs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ro(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case vs:t=this.InterpolantFactoryMethodDiscrete;break;case _s:t=this.InterpolantFactoryMethodLinear;break;case ma:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vs;case this.InterpolantFactoryMethodLinear:return _s;case this.InterpolantFactoryMethodSmooth:return ma}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&xd(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ma,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(i)c=!0;else{let h=o*n,d=h-n,p=h+n;for(let f=0;f!==n;++f){let v=t[h+f];if(v!==t[d+f]||v!==t[p+f]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[h+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};tn.prototype.TimeBufferType=Float32Array,tn.prototype.ValueBufferType=Float32Array,tn.prototype.DefaultInterpolation=_s;var ii=class extends tn{};ii.prototype.ValueTypeName="bool",ii.prototype.ValueBufferType=Array,ii.prototype.DefaultInterpolation=vs,ii.prototype.InterpolantFactoryMethodLinear=void 0,ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends tn{};Po.prototype.ValueTypeName="color";var Lo=class extends tn{};Lo.prototype.ValueTypeName="number";var Io=class extends rr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)dn.slerpFlat(s,0,a,l-o,a,l,c);return s}},Sr=class extends tn{InterpolantFactoryMethodLinear(e){return new Io(this.times,this.values,this.getValueSize(),e)}};Sr.prototype.ValueTypeName="quaternion",Sr.prototype.DefaultInterpolation=_s,Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var ri=class extends tn{};ri.prototype.ValueTypeName="string",ri.prototype.ValueBufferType=Array,ri.prototype.DefaultInterpolation=vs,ri.prototype.InterpolantFactoryMethodLinear=void 0,ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends tn{};Do.prototype.ValueTypeName="vector";var Uo=class{constructor(e,t,n){let i=this,s,a=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){c++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,c),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,c),o===c&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=l.length;d<p;d+=2){let f=l[d],v=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return v}return null}}},Md=new Uo,No=class{constructor(e){this.manager=e!==void 0?e:Md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,s){n.load(e,i,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};No.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ur=class extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},qs=class extends Ur{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ka=new Ge,bc=new I,Ec=new I,Oo=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new er,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;bc.setFromMatrixPosition(e.matrixWorld),t.position.copy(bc),Ec.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ec),t.updateMatrixWorld(),ka.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ka),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ka)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Up=new Ge,Np=new I,Op=new I;var Ho=class extends Oo{constructor(){super(new Us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mn=class extends Ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new Ho}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Nr=class extends Ur{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Hp=new Ge,Bp=new Ge,zp=new Ge;var Fp=new I,Gp=new dn,kp=new I,Vp=new I;var Wp=new I,Xp=new dn,jp=new I,qp=new I;var ko="\\[\\]\\.:\\/",bd=new RegExp("["+ko+"]","g"),Va="[^"+ko+"]",Ed="[^"+ko.replace("\\.","")+"]",Sd=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Va)+/(WCOD+)?/.source.replace("WCOD",Ed)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Va)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Va)+"$"),Td=["material","materials","bones","map"],rt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bd,"")}static parseTrackName(e){let t=Sd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Td.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=class{constructor(r,e,t){let n=t||rt.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray],rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yp=new Float32Array(1);var Zp=new ue;var $p=new I,Kp=new I;var Jp=new I;var Qp=new I,ef=new Ge,tf=new Ge;var nf=new I,rf=new Te,sf=new Te;var af=new I,of=new I,lf=new I;var cf=new I,hf=new Rr;var uf=new nn;var df=new I;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Vn={coral:{id:"coral",name:"\u{1F334} \u73CA\u745A\u6D77\u7063\u74B0\u9053",subtitle:"\u6D77\u5CB8 S \u5F4E \xB7 \u8DE8\u6D77\u7ACB\u4EA4\u6A4B \xB7 \u96D9\u91CD\u9AEE\u593E",laps:2,halfWidth:10,skyColor:6010352,fogColor:10147061,fogNear:110,fogFar:360,roadColor:3093819,shoulderColorA:14870768,shoulderColorB:14251782,groundColor:15127459,waterColor:813972,waypoints:[[0,0,0],[0,0,-76],[38,0,-134],[108,0,-142],[168,0,-104],[172,0,-48],[126,0,-28],[126,0,-4],[168,0,22],[196,3.6,72],[146,7.6,108],[78,7.6,72],[24,2.2,42],[-26,0,74],[22,0,126],[92,0,118],[126,0,166],[64,0,198],[-14,0,168],[-62,0,104],[-42,0,42]],boostPadsS:[.09,.36,.62,.87],itemRowsS:[.05,.24,.46,.66,.84],ramps:[{sStart:.41,sEnd:.44,launchVy:11}],shortcutSpecs:[{sStart:.06,sEnd:.167,side:1,width:5.4,boost:!0}]},volcano:{id:"volcano",name:"\u{1F30B} \u706B\u5C71\u9AEE\u593E\u5F4E",subtitle:"\u4E09\u9023\u9AEE\u593E\u5F4E \xB7 \u7194\u5CA9\u98DB\u8E8D \xB7 \u6377\u5F91\u5929\u6A4B",laps:2,halfWidth:9.2,skyColor:2298898,fogColor:4005400,fogNear:90,fogFar:320,roadColor:2500134,shoulderColorA:14251782,shoulderColorB:1841431,groundColor:2826526,waterColor:12730636,waypoints:[[0,0,0],[0,0,-72],[48,0,-128],[112,0,-132],[130,0,-96],[78,0,-68],[74,0,-40],[124,0,-24],[172,0,-6],[174,0,36],[124,0,50],[122,0,76],[168,0,102],[126,5.6,144],[68,1.4,164],[18,0,120],[-26,0,158],[-86,0,136],[-98,0,74],[-52,0,44],[-32,0,26]],boostPadsS:[.11,.44,.69,.9],itemRowsS:[.08,.27,.49,.7,.88],ramps:[{sStart:.56,sEnd:.6,launchVy:14.5}],shortcutSpecs:[{sStart:.307,sEnd:.5,side:1,width:5,boost:!0}]},sakura:{id:"sakura",name:"\u{1F338} \u6AFB\u82B1\u96D9\u9023\u9AEE\u593E",subtitle:"8\u5B57\u7ACB\u4EA4\u6A4B \xB7 \u56DB\u9023 S \u5F4E \xB7 \u96D9\u9023\u9AEE\u593E",laps:2,halfWidth:9.4,skyColor:9356796,fogColor:13624055,fogNear:105,fogFar:360,roadColor:3621201,shoulderColorA:16020150,shoulderColorB:16317180,groundColor:5078079,waterColor:1929125,waypoints:[[0,0,0],[0,0,-76],[52,0,-134],[124,0,-124],[118,0,-76],[74,0,-60],[82,0,-32],[142,0,-34],[204,0,-82],[246,0,-30],[214,3.5,28],[152,7.6,56],[88,7.2,34],[38,1.8,66],[82,0,114],[148,0,98],[182,0,146],[118,0,182],[54,0,144],[-6,0,168],[-68,0,126],[-76,0,58],[-36,0,26]],boostPadsS:[.08,.34,.59,.84],itemRowsS:[.06,.22,.43,.65,.85],ramps:[{sStart:.47,sEnd:.51,launchVy:13.5}],shortcutSpecs:[{sStart:.153,sEnd:.333,side:-1,width:5.2,boost:!0}]},neon:{id:"neon",name:"\u{1F303} \u9713\u8679\u90FD\u6703\u9AD8\u901F",subtitle:"\u9AD8\u67B6\u8FF4\u65CB \xB7 \u9023\u7E8C\u76F4\u89D2\u7529\u5C3E \xB7 \u96D9\u8DF3\u53F0",laps:2,halfWidth:9.4,skyColor:988970,fogColor:1973067,fogNear:90,fogFar:320,roadColor:1976635,shoulderColorA:2282478,shoulderColorB:15235577,groundColor:988970,waterColor:3223169,waypoints:[[0,0,0],[0,0,-94],[66,0,-138],[154,0,-138],[172,4.2,-78],[226,7.6,-36],[228,4,28],[172,0,52],[164,0,108],[216,0,128],[208,0,166],[168,0,186],[98,4.5,164],[42,0,144],[-14,0,158],[-68,0,118],[-38,0,66],[-64,0,26]],boostPadsS:[.07,.27,.49,.7,.9],itemRowsS:[.06,.21,.42,.63,.85],ramps:[{sStart:.28,sEnd:.32,launchVy:13.5},{sStart:.69,sEnd:.73,launchVy:13.5}],shortcutSpecs:[{sStart:.733,sEnd:.907,side:1,width:5.2,boost:!0}]},highway:{id:"highway",name:"\u{1F6E3}\uFE0F \u57CE\u93AE\u9AD8\u901F\u516C\u8DEF",subtitle:"\u8DD1\u8DD1\u7D93\u5178\u5FA9\u523B \xB7 \u9AD8\u4F4E\u8D77\u4F0F\u9AD8\u67B6 \xB7 \u96D9\u9023\u9AEE\u593E",laps:2,halfWidth:10.2,skyColor:4172277,fogColor:11459833,fogNear:120,fogFar:390,roadColor:3819353,shoulderColorA:16436245,shoulderColorB:1976635,groundColor:5677894,waterColor:1929400,waypoints:[[-80,0,120],[10,0,120],[82,0,120],[114,.8,102],[116,2.4,62],[136,3.8,44],[136,4.4,18],[116,4.6,2],[116,5,-68],[90,5.2,-96],[64,4,-68],[64,2.2,-34],[38,1.6,-10],[14,2.8,-34],[14,6.2,-108],[-8,7.8,-118],[-62,7.8,-118],[-82,8.6,-134],[-124,8.6,-134],[-132,7.2,-108],[-132,4.2,-56],[-170,2.2,-38],[-172,.8,4],[-132,0,22],[-132,0,96],[-112,0,120]],boostPadsS:[.05,.42,.56,.86],itemRowsS:[.04,.22,.44,.68,.88],ramps:[],shortcutSpecs:[]},glacier:{id:"glacier",name:"\u2744\uFE0F \u51B0\u6CB3\u96EA\u5C71\u8FF4\u5ECA",subtitle:"\u96D9\u91CD8\u5B57\u7ACB\u4EA4 \xB7 4\u9023S\u5F4E \xB7 \u96D9\u98DB\u8E8D\u6377\u5F91",laps:2,halfWidth:9.6,skyColor:8246268,fogColor:14412542,fogNear:110,fogFar:370,roadColor:3359061,shoulderColorA:16317180,shoulderColorB:3718648,groundColor:14870768,waterColor:165063,waypoints:[[0,0,0],[0,0,-76],[68,0,-110],[146,0,-110],[176,3.6,-54],[124,8.6,-34],[74,8.8,-110],[28,8.6,-158],[-44,4.2,-138],[-54,0,-74],[-28,4.6,-48],[14,8.8,-32],[68,4.2,2],[104,0,28],[176,3.8,72],[122,8.8,108],[88,8.8,28],[42,4.5,86],[96,.8,152],[24,0,186],[-56,0,134],[-48,0,52]],boostPadsS:[.07,.3,.56,.78,.92],itemRowsS:[.05,.25,.49,.72,.89],ramps:[{sStart:.73,sEnd:.76,launchVy:12.5}],shortcutSpecs:[{sStart:.84,sEnd:.94,side:1,width:5,boost:!0}]},desert:{id:"desert",name:"\u{1F3DC}\uFE0F \u6C99\u6F20\u91D1\u5B57\u5854\u5CFD\u8C37",subtitle:"\u56DB\u9023\u86C7\u884C\u9AEE\u593E \xB7 \u795E\u6BBF\u5341\u5B57\u7ACB\u4EA4 \xB7 \u53E4\u77F3\u6A4B\u6377\u5F91",laps:2,halfWidth:9.6,skyColor:16096779,fogColor:16639626,fogNear:110,fogFar:360,roadColor:4472892,shoulderColorA:16708551,shoulderColorB:14251782,groundColor:14251782,waterColor:959977,waypoints:[[0,0,0],[0,0,-68],[0,0,-142],[62,0,-162],[88,0,-118],[42,0,-96],[42,0,-62],[104,0,-54],[136,0,-14],[82,0,10],[82,0,46],[152,3.6,72],[166,8.6,128],[96,8.6,134],[34,8.6,48],[44,8.6,-105],[-48,8.6,-105],[-86,4.2,-52],[-74,0,42],[-48,0,108],[-16,0,68]],boostPadsS:[.06,.42,.68,.89],itemRowsS:[.05,.24,.48,.72,.9],ramps:[{sStart:.75,sEnd:.78,launchVy:13}],shortcutSpecs:[{sStart:.24,sEnd:.36,side:1,width:5,boost:!0}]},forest:{id:"forest",name:"\u{1F332} \u68EE\u6797\u6728\u6A4B\u7011\u5E03",subtitle:"\u516D\u9023\u76E4\u5C71\u9AEE\u593E \xB7 \u8DE8\u8C37\u6728\u6A4B\u4EA4\u53C9 \xB7 \u96D9\u6377\u5F91",laps:2,halfWidth:9.2,skyColor:6333946,fogColor:12318672,fogNear:105,fogFar:350,roadColor:3621201,shoulderColorA:8843180,shoulderColorB:7877903,groundColor:4153874,waterColor:165063,waypoints:[[0,0,0],[0,0,-64],[58,1.2,-104],[78,2,-72],[34,2.8,-50],[34,3.4,-18],[96,4.2,-10],[122,4.8,22],[72,5.6,44],[72,6.2,76],[134,7.2,88],[158,8.2,122],[104,8.8,146],[42,8.8,112],[0,8.8,-64],[-54,4.6,-42],[-76,1.8,12],[-78,0,96],[-32,0,142],[-24,0,68]],boostPadsS:[.06,.38,.68,.88],itemRowsS:[.05,.25,.5,.74,.9],ramps:[{sStart:.66,sEnd:.69,launchVy:10.5}],shortcutSpecs:[{sStart:.46,sEnd:.56,side:1,width:4.8,boost:!0}]},harbor:{id:"harbor",name:"\u2693 \u9727\u6E2F\u8CA8\u6AC3\u78BC\u982D",subtitle:"\u8CA8\u6AC3\u8FF7\u5BAE90\xB0\u9023\u7529 \xB7 \u8DE8\u6E2F\u92FC\u9AA8\u7ACB\u4EA4 \xB7 \u7532\u677F\u6377\u5F91",laps:2,halfWidth:9.6,skyColor:6583435,fogColor:9741240,fogNear:105,fogFar:350,roadColor:1976635,shoulderColorA:16436245,shoulderColorB:15680580,groundColor:4674921,waterColor:223649,waypoints:[[0,0,0],[0,0,-68],[58,0,-68],[58,0,-124],[118,0,-124],[118,0,-56],[176,0,-56],[176,0,12],[124,0,32],[124,0,108],[186,4,146],[196,9.2,68],[118,9.2,16],[52,9.2,-18],[-18,9.2,-14],[-104,4.6,20],[-118,0,92],[-86,0,158],[-32,0,154],[-48,0,92],[-40,0,42]],boostPadsS:[.05,.34,.62,.87],itemRowsS:[.05,.24,.46,.68,.88],ramps:[{sStart:.7,sEnd:.74,launchVy:12.5}],shortcutSpecs:[{sStart:.2,sEnd:.29,side:1,width:5.2,boost:!0}]}};function Vo(r){let e=Vn[r]||Vn.coral,t=e.waypoints.map(([_,M,S])=>new I(_,M,S)),n=new Xt(t,!0,"centripetal"),i=900,s=[],a=1/0,o=-1/0,c=1/0,l=-1/0;for(let _=0;_<i;_++){let M=_/i,S=n.getPointAt(M);S.y<0&&(S.y=0),s.push({idx:_,s:M,point:S,tangent:new I,normal:new I,halfWidth:e.halfWidth,curvature:0})}for(let _=0;_<35;_++){let M=new Float64Array(i),S=new Float64Array(i);for(let E=0;E<i;E++){let R=s[(E-1+i)%i].point,P=s[E].point,O=s[(E+1)%i].point;M[E]=P.x*.5+(R.x+O.x)*.25,S[E]=P.z*.5+(R.z+O.z)*.25}for(let E=0;E<i;E++)s[E].point.x=M[E],s[E].point.z=S[E]}for(let _=0;_<i;_++){let M=s[(_-1+i)%i].point,S=s[(_+1)%i].point,E=s[_];E.tangent.subVectors(S,M).normalize(),E.normal.set(-E.tangent.z,0,E.tangent.x).normalize(),E.point.x<a&&(a=E.point.x),E.point.x>o&&(o=E.point.x),E.point.z<c&&(c=E.point.z),E.point.z>l&&(l=E.point.z)}for(let _=0;_<i;_++){let M=s[(_-4+i)%i],S=s[(_+4)%i],E=M.tangent.x*S.tangent.z-M.tangent.z*S.tangent.x,R=ct.clamp(M.tangent.dot(S.tangent),-1,1),P=Math.acos(R);s[_].curvature=(E>=0?1:-1)*P}let h=n.getLength(),d=e.boostPadsS.map(_=>{let M=Math.floor(_*i)%i,S=s[M];return{s:_,idx:M,pos:S.point.clone(),tangent:S.tangent.clone(),normal:S.normal.clone(),radius:4}}),p=[];e.itemRowsS&&e.itemRowsS.forEach(_=>{let M=Math.floor(_*i)%i,S=s[M];[-3.6,0,3.6].forEach((E,R)=>{let P=S.point.clone().addScaledVector(S.normal,E);P.y+=1.05,p.push({id:`ib_${M}_${R}`,s:_,pos:P,respawnTimer:0,active:!0})})});let f=22,v={minX:a-f,maxX:o+f,minZ:c-f,maxZ:l+f,spanX:o-a+f*2,spanZ:l-c+f*2};function y(_,M,S=-1,E=null){let R=0,P=1/0,O=1/0,L=E!==null&&Number.isFinite(E),F=V=>{let B=s[V].point,Z=_-B.x,C=M-B.z,A=Z*Z+C*C,G=L?B.y-E:0,Q=A+G*G*400;Q<P&&(P=Q,O=A,R=V)};if(S>=0&&S<i){for(let B=-40;B<=40;B++)F((S+B+i)%i);if(P>625){P=1/0,O=1/0;for(let B=0;B<i;B++)F(B)}}else for(let V=0;V<i;V++)F(V);let N=s[R],j=_-N.point.x,J=M-N.point.z,W=j*N.normal.x+J*N.normal.z,$=j*N.tangent.x+J*N.tangent.z,Y=Math.max(0,N.point.y+$*N.tangent.y);return{idx:R,s:N.s,point:N.point,tangent:N.tangent,normal:N.normal,lateral:W,distSq:O,halfWidth:N.halfWidth,height:Y,curvature:N.curvature}}let u=(e.shortcutSpecs||[]).map(_=>{let M=Math.floor(_.sStart*i)%i,S=Math.floor(_.sEnd*i)%i,E=s[M],R=s[S],P=E.normal.clone().multiplyScalar(_.side),O=R.normal.clone().multiplyScalar(_.side),L=E.point.clone().addScaledVector(P,E.halfWidth),F=R.point.clone().addScaledVector(O,R.halfWidth);L.y+=.02,F.y+=.02;let N=L.clone().addScaledVector(P,.1),j=F.clone().addScaledVector(O,.1);return{start:N,end:j,edge1:L,edge2:F,nOut1:P,nOut2:O,width:_.width||4.8,boost:!!_.boost}});function m(_,M,S){let E=_.end.x-_.start.x,R=_.end.z-_.start.z,P=E*E+R*R;if(P<.01)return null;let O=Math.sqrt(P),L=E/O,F=R/O,N=-F,j=L,J=M-_.start.x,W=S-_.start.z,$=(J*E+W*R)/P,Y=J*N+W*j;return{sc:_,t:$,lateral:Y,tx:L,tz:F,nx:N,nz:j,len:O}}function x(_,M,S=-1,E=null){if(u.length===0)return null;if(S>=0&&S<u.length){let P=m(u[S],_,M);return P&&(P.idx=S),P}let R=E!==null&&Number.isFinite(E);for(let P=0;P<u.length;P++){let O=m(u[P],_,M);if(O&&O.t>=-.02&&O.t<=1.02&&Math.abs(O.lateral)<=O.sc.width*.58){if(R){let L=O.sc.start.y+(O.sc.end.y-O.sc.start.y)*Math.max(0,Math.min(1,O.t));if(Math.abs(L-E)>3)continue}return O.idx=P,O}}return null}function g(_,M){let S=x(_,M,-1);return S?S.sc:null}function w(_,M=4){let S=Math.floor(_/2),E=_%2,P=((-.012-S*.013)%1+1)%1,O=Math.floor(P*i)%i,L=s[O],F=(E===0?-2.4:2.4)*(M>4?.9:1),N=L.point.clone().addScaledVector(L.normal,F),j=Math.atan2(L.tangent.x,L.tangent.z);return{pos:N,yaw:j,idx:O,s:P}}return{cfg:e,curve:n,samples:s,sampleCount:i,totalLength:h,boostPads:d,itemBoxes:p,shortcuts:u,bounds:v,projectPoint:y,getShortcutInfo:x,isOnShortcut:g,getStartTransform:w}}var nt={baseMaxSpeed:31.5,accel:27,brakeDecel:38,drag:.985,steerRate:1.34,driftSteerRate:2.35,driftGripRate:2.65,driftCounterGripRate:1.75,normalGripRate:11.5,maxSlipRad:.78,miniTurboSpeedBonus:9,miniTurboDuration:1,nitroSpeedBonus:12.5,nitroDuration:2.4,teamNitroSpeedBonus:14.8,teamNitroDuration:3.2,boostPadSpeedBonus:11.5,boostPadDuration:1.15,gravity:32};function Wo(r){for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return r}function Xc(r,e,t){return r+Wo(e-r)*Math.min(1,Math.max(0,t))}function Or({id:r,name:e,kartId:t="formula",isPlayer:n=!1,isAI:i=!1,color:s=3718648,accentColor:a=16707722,startTransform:o,skill:c=1,mode:l="speed",team:h=null}){return{id:r,name:e,kartId:t,isPlayer:n,isAI:i,color:s,accentColor:a,skill:c,mode:l,team:h,pos:o.pos.clone(),vel:new I,yaw:o.yaw,moveYaw:o.yaw,vy:0,grounded:!0,speed:0,steerInput:0,smoothSteer:0,brakeHeld:!1,driftHeld:!1,isDrifting:!1,driftDir:0,driftCharge:0,driftTime:0,slipAngle:0,wheelSpin:0,wheelSteer:0,nitroGauge:0,nitroQueue:l==="speed"?["normal"]:[],nitroSlots:l==="speed"?1:0,itemSlots:[],miniTurboWindow:0,miniTurboTimer:0,nitroTimer:0,isTeamNitro:!1,boostPadTimer:0,shieldTimer:0,spinTimer:0,bubbleTimer:0,invulnTimer:0,trackIdx:o.idx,s:o.s,lastS:o.s,checkpointMask:0,lap:1,finished:!1,finishTimeMs:0,totalProgress:o.s,rank:1,onRampBoosted:!1,_activeShortcut:-1}}function Xo(r){return r.miniTurboWindow<=0?!1:(r.miniTurboWindow=0,r.miniTurboTimer=nt.miniTurboDuration,r.speed=Math.max(r.speed,nt.baseMaxSpeed*r.skill+nt.miniTurboSpeedBonus*.75),!0)}function ar(r,e="normal"){let t=e==="team";r.isTeamNitro=t,r.nitroTimer=t?nt.teamNitroDuration:nt.nitroDuration;let n=t?nt.teamNitroSpeedBonus:nt.nitroSpeedBonus;return r.speed=Math.max(r.speed,nt.baseMaxSpeed*r.skill+n*.7),!0}function jc(r,e){let t=e.projectPoint(r.pos.x,r.pos.z,r.trackIdx,r.pos.y);r.pos.copy(t.point),r.yaw=Math.atan2(t.tangent.x,t.tangent.z),r.moveYaw=r.yaw,r.vel.set(0,0,0),r.vy=0,r.grounded=!0,r.speed=12,r.isDrifting=!1,r.driftDir=0,r.driftCharge=0,r.driftTime=0,r.slipAngle=0,r._activeShortcut=-1,r.spinTimer=0,r.bubbleTimer=0,r.invulnTimer=1}function qc(r,e,t,n={}){let{autoMiniTurbo:i=!1,raceStarted:s=!1,totalLaps:a=2,elapsedMs:o=0,onEvent:c}=n;if(r.miniTurboWindow>0&&(r.miniTurboWindow=Math.max(0,r.miniTurboWindow-t)),r.miniTurboTimer>0&&(r.miniTurboTimer=Math.max(0,r.miniTurboTimer-t)),r.nitroTimer>0&&(r.nitroTimer=Math.max(0,r.nitroTimer-t),r.nitroTimer===0&&(r.isTeamNitro=!1)),r.boostPadTimer>0&&(r.boostPadTimer=Math.max(0,r.boostPadTimer-t)),r.shieldTimer>0&&(r.shieldTimer=Math.max(0,r.shieldTimer-t)),r.invulnTimer>0&&(r.invulnTimer=Math.max(0,r.invulnTimer-t)),!s){r.speed=0;return}let l=r.spinTimer>0,h=r.bubbleTimer>0;l&&(r.spinTimer=Math.max(0,r.spinTimer-t),r.slipAngle+=t*14,r.speed*=Math.pow(.2,t),r.isDrifting=!1),h&&(r.bubbleTimer=Math.max(0,r.bubbleTimer-t),r.speed*=Math.pow(.35,t),r.isDrifting=!1);let d=nt.baseMaxSpeed*(r.isAI?r.skill:1);if(r.nitroTimer>0?d+=r.isTeamNitro?nt.teamNitroSpeedBonus:nt.nitroSpeedBonus:r.boostPadTimer>0?d+=nt.boostPadSpeedBonus:r.miniTurboTimer>0&&(d+=nt.miniTurboSpeedBonus),r.isDrifting&&(d*=.94),h&&(d*=.45),!l&&!h)if(r.brakeHeld)r.speed=Math.max(-8,r.speed-nt.brakeDecel*t);else{let M=r.nitroTimer>0?nt.accel*1.45:nt.accel;r.speed<d?r.speed=Math.min(d,r.speed+M*t):r.speed=ct.lerp(r.speed,d,Math.min(1,t*3.2))}let p=ct.clamp(r.steerInput,-1,1),f=r.isAI?16:12;if(r.smoothSteer=ct.lerp(r.smoothSteer,p,Math.min(1,t*f)),r.wheelSteer=ct.lerp(r.wheelSteer,r.smoothSteer*.48,Math.min(1,t*14)),!l&&!h&&(r.driftHeld&&r.speed>13&&r.grounded?!r.isDrifting&&Math.abs(p)>.12&&(r.isDrifting=!0,r.driftDir=p>0?1:-1,r.driftCharge=0,r.driftTime=0,r.yaw-=r.driftDir*.11):r.isDrifting&&(r.driftCharge>=.22&&(r.miniTurboWindow=1.35,i||r.isAI?Xo(r)&&c&&c("miniTurbo",r):c&&c("miniTurboReady",r)),r.isDrifting=!1,r.driftDir=0,r.driftCharge=0,r.driftTime=0)),!l){let M=ct.clamp(.48+Math.abs(r.speed)/nt.baseMaxSpeed*.46,.48,.94);if(r.isDrifting){r.driftTime+=t;let S=r.smoothSteer*r.driftDir,E;S>=0?E=(.76+.54*S)*r.driftDir:E=(.3+.42*S)*r.driftDir,r.yaw-=E*nt.driftSteerRate*M*t;let R=S<-.15?nt.driftCounterGripRate:nt.driftGripRate;r.moveYaw=Xc(r.moveYaw,r.yaw,t*R);let P=Wo(r.yaw-r.moveYaw);Math.abs(P)>nt.maxSlipRad&&(r.moveYaw=r.yaw-Math.sign(P)*nt.maxSlipRad);let O=Wo(r.yaw-r.moveYaw);r.slipAngle=ct.lerp(r.slipAngle,O*.32-r.driftDir*.12,Math.min(1,t*11));let L=Math.min(.45,Math.abs(O)*.75),F=.68+Math.abs(p)*.25+L;if(r.driftCharge=Math.min(1,r.driftCharge+F*t),r.mode==="speed"){let N=(26+Math.abs(p)*12+L*26)*t;r.nitroQueue.length<2&&(r.nitroGauge+=N,r.nitroGauge>=100&&(r.nitroGauge-=100,r.nitroQueue.push("normal"),r.nitroSlots=r.nitroQueue.length,c&&c("nitroEarned",r))),r.team&&c&&c("teamDriftCharge",r,N*.72)}}else r.yaw-=r.smoothSteer*nt.steerRate*M*t,r.moveYaw=Xc(r.moveYaw,r.yaw,t*nt.normalGripRate),r.slipAngle=ct.lerp(r.slipAngle,0,Math.min(1,t*12))}let v=Math.sin(r.moveYaw)*r.speed,y=Math.cos(r.moveYaw)*r.speed;r.pos.x+=v*t,r.pos.z+=y*t,r.wheelSpin+=r.speed*t*1.4;let u=e.projectPoint(r.pos.x,r.pos.z,r.trackIdx,r.pos.y);r.trackIdx=u.idx;let m=e.getShortcutInfo(r.pos.x,r.pos.z,r._activeShortcut,r.pos.y);r._activeShortcut>=0?(!m||m.t<-.02||m.t>1.02)&&(r._activeShortcut=-1,m=null):m&&(r._activeShortcut=m.idx);let x=m?m.sc.start.y+(m.sc.end.y-m.sc.start.y)*ct.clamp(m.t,0,1):u.height;r.onRampBoosted=!1,Math.abs(r.pos.y-x)<1.2?r.pos.y=x:r.pos.y=ct.lerp(r.pos.y,x,Math.min(1,t*28)),r.vy=0,r.grounded=!0;let g=0;if(m){let S=(m.sc.end.y-m.sc.start.y)/Math.max(1,m.len),E=Math.sin(r.yaw)*m.tx+Math.cos(r.yaw)*m.tz;g=Math.atan(S*E)}else{let M=Math.sin(r.yaw)*u.tangent.x+Math.cos(r.yaw)*u.tangent.z;g=Math.asin(ct.clamp(u.tangent.y*M,-.35,.35))}if(r.pitch=ct.lerp(r.pitch||0,g,Math.min(1,t*16)),m){let M=m.sc.width*.5-.75;if(Math.abs(m.lateral)>M){let S=m.lateral>0?1:-1,E=Math.abs(m.lateral)-M;r.pos.x-=m.nx*S*E,r.pos.z-=m.nz*S*E,r.speed*=Math.pow(.75,t*4);let P=Math.atan2(m.tx,m.tz)-r.yaw;for(;P>Math.PI;)P-=Math.PI*2;for(;P<-Math.PI;)P+=Math.PI*2;r.yaw+=P*Math.min(1,t*3.5)}}else{let M=u.halfWidth-.95;if(Math.abs(u.lateral)>M){let S=u.lateral>0?1:-1,E=Math.abs(u.lateral)-M;r.pos.x-=u.normal.x*S*E,r.pos.z-=u.normal.z*S*E,r.speed*=Math.pow(.75,t*4);let P=Math.atan2(u.tangent.x,u.tangent.z)-r.yaw;for(;P>Math.PI;)P-=Math.PI*2;for(;P<-Math.PI;)P+=Math.PI*2;r.yaw+=P*Math.min(1,t*3.5)}}for(let M of e.boostPads){let S=r.pos.x-M.pos.x,E=r.pos.z-M.pos.z;S*S+E*E<M.radius*M.radius&&r.grounded&&r.boostPadTimer<.85&&(r.boostPadTimer=nt.boostPadDuration,r.speed=Math.max(r.speed,nt.baseMaxSpeed+nt.boostPadSpeedBonus*.8),r.mode==="speed"&&r.nitroSlots<2&&(r.nitroGauge=Math.min(100,r.nitroGauge+25)),c&&c("boostPad",r))}let w=r.lastS,_=u.s;_>=.2&&_<=.35&&(r.checkpointMask|=1),_>=.45&&_<=.6&&(r.checkpointMask|=2),_>=.7&&_<=.85&&(r.checkpointMask|=4),w>.85&&_<.15&&(r.checkpointMask&7)===7&&(r.checkpointMask=0,r.finished||(r.lap>=a?(r.finished=!0,r.finishTimeMs=o,r.lap=a,c&&c("finish",r)):(r.lap+=1,c&&c("lap",r)))),r.lastS=_,r.s=_,r.totalProgress=r.finished?a+10-r.finishTimeMs*1e-5:r.lap-1+_}function Yc(r){for(let n=0;n<r.length;n++)for(let i=n+1;i<r.length;i++){let s=r[n],a=r[i],o=a.pos.x-s.pos.x,c=a.pos.z-s.pos.z,l=o*o+c*c;if(l>1e-4&&l<4.2025&&Math.abs(s.pos.y-a.pos.y)<1.8){let h=Math.sqrt(l),d=(2.05-h)*.5,p=o/h,f=c/h;s.pos.x-=p*d,s.pos.z-=f*d,a.pos.x+=p*d,a.pos.z+=f*d}}}var jo={banana:{id:"banana",icon:"\u{1F34C}",name:"\u9999\u8549\u76AE"},missile:{id:"missile",icon:"\u{1F680}",name:"\u8FFD\u8E64\u98DB\u5F48"},bubble:{id:"bubble",icon:"\u{1FAE7}",name:"\u6C34\u6CE1"},shield:{id:"shield",icon:"\u{1F6E1}\uFE0F",name:"\u8B77\u76FE"},nitro:{id:"nitro",icon:"\u26A1",name:"\u6C2E\u6C23\u52A0\u901F"}},wd=["banana","shield","nitro","bubble"],Rd=["missile","nitro","bubble","shield","banana"];function Ad(r,e){let t=r<=Math.ceil(e/2)?wd:Rd;return t[Math.floor(Math.random()*t.length)]}function Zc(){return{hazards:[],projectiles:[],nextId:1}}function $c(r,e,t,n){for(let i of r.itemBoxes){if(!i.active){i.respawnTimer-=t,i.respawnTimer<=0&&(i.active=!0);continue}for(let s of e){if(s.mode!=="item"||s.finished)continue;let a=s.pos.x-i.pos.x,o=s.pos.z-i.pos.z,c=s.pos.y+.8-i.pos.y;if(a*a+o*o<4.2&&Math.abs(c)<2.4){if(i.active=!1,i.respawnTimer=4,s.itemSlots.length<2){let l=Ad(s.rank,e.length);s.itemSlots.push(l),n&&n("itemPickup",s,l)}break}}}}function Qs(r,e,t,n=0,i){if(e.mode!=="item"||e.itemSlots.length===0)return!1;let s=Math.min(n,e.itemSlots.length-1),a=e.itemSlots.splice(s,1)[0];if(!a)return!1;if(a==="nitro")return ar(e),i&&i("nitro",e),!0;if(a==="shield")return e.shieldTimer=4,i&&i("shield",e),!0;if(a==="banana"){let o=-Math.sin(e.yaw)*2.6,c=-Math.cos(e.yaw)*2.6;return r.hazards.push({id:r.nextId++,type:"banana",ownerId:e.id,pos:new I(e.pos.x+o,e.pos.y+.35,e.pos.z+c),ttl:22,graceTimer:.4}),i&&i("itemUse",e,a),!0}if(a==="missile"){let o=[...t].filter(d=>d.id!==e.id&&!d.finished&&!(d.team&&e.team&&d.team===e.team)),c=o.find(d=>d.rank===e.rank-1)||o[0]||null,l=Math.sin(e.yaw)*2.2,h=Math.cos(e.yaw)*2.2;return r.projectiles.push({id:r.nextId++,type:"missile",ownerId:e.id,targetId:c?c.id:null,pos:new I(e.pos.x+l,e.pos.y+.85,e.pos.z+h),yaw:e.yaw,speed:72,ttl:4.5}),i&&i("itemUse",e,a),!0}if(a==="bubble"){let c=[...t].filter(l=>l.id!==e.id&&!l.finished&&!(l.team&&e.team&&l.team===e.team)).sort((l,h)=>l.rank-h.rank)[0];return c&&(c.shieldTimer>0?(c.shieldTimer=0,i&&i("shieldBlock",c)):c.invulnTimer<=0&&(c.bubbleTimer=1.75,c.invulnTimer=1,i&&i("bubbleHit",c,e))),i&&i("itemUse",e,a),!0}return!1}function Kc(r,e,t,n){for(let i=r.hazards.length-1;i>=0;i--){let s=r.hazards[i];if(s.ttl-=t,s.graceTimer>0&&(s.graceTimer-=t),s.ttl<=0){r.hazards.splice(i,1);continue}let a=!1;for(let o of e){if(o.id===s.ownerId&&s.graceTimer>0||o.finished)continue;let c=o.pos.x-s.pos.x,l=o.pos.z-s.pos.z;if(c*c+l*l<2.6&&Math.abs(o.pos.y-s.pos.y)<1.8){o.shieldTimer>0?(o.shieldTimer=0,n&&n("shieldBlock",o)):o.invulnTimer<=0&&(o.spinTimer=1.15,o.invulnTimer=1.2,n&&n("hit",o)),r.hazards.splice(i,1),a=!0;break}}}for(let i=r.projectiles.length-1;i>=0;i--){let s=r.projectiles[i];if(s.ttl-=t,s.ttl<=0){r.projectiles.splice(i,1);continue}let a=e.find(o=>o.id===s.targetId&&!o.finished);if(a){let o=a.pos.x-s.pos.x,c=a.pos.z-s.pos.z,h=Math.atan2(o,c)-s.yaw;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;s.yaw+=ct.clamp(h,-4.5*t,4.5*t),s.pos.y=ct.lerp(s.pos.y,a.pos.y+.85,Math.min(1,t*8))}s.pos.x+=Math.sin(s.yaw)*s.speed*t,s.pos.z+=Math.cos(s.yaw)*s.speed*t;for(let o of e){if(o.id===s.ownerId||o.finished)continue;let c=o.pos.x-s.pos.x,l=o.pos.z-s.pos.z;if(c*c+l*l<3.4&&Math.abs(o.pos.y-s.pos.y)<2.2){o.shieldTimer>0?(o.shieldTimer=0,n&&n("shieldBlock",o)):o.invulnTimer<=0&&(o.spinTimer=1.3,o.invulnTimer=1.4,n&&n("hit",o)),r.projectiles.splice(i,1);break}}}}var _i=[{id:"ai_1",name:"\u9583\u96FB\u963F\u8C6A",kartId:"formula",color:16007006,accent:16707722,skill:.99,lane:-2.2},{id:"ai_2",name:"\u6F02\u79FB\u5C0F\u8FA3\u6912",kartId:"banana",color:16436245,accent:3718648,skill:.96,lane:2.2},{id:"ai_3",name:"\u706B\u5C71\u767C\u53D4",kartId:"buggy",color:16347926,accent:16638023,skill:.93,lane:-.8},{id:"ai_4",name:"\u6D77\u7063\u54AA\u54AA",kartId:"bathtub",color:16317180,accent:3718648,skill:.9,lane:1.5},{id:"ai_5",name:"\u6975\u901F\u963F\u54F2",kartId:"formula",color:6514417,accent:16498468,skill:1.01,lane:.5},{id:"ai_6",name:"\u73CA\u745A\u5C0F\u6A58",kartId:"buggy",color:1357990,accent:16638023,skill:.94,lane:-1.6},{id:"ai_7",name:"\u9713\u8679\u51F1\u8482",kartId:"banana",color:15485081,accent:6809849,skill:.97,lane:1.8},{id:"ai_8",name:"\u6D6A\u82B1\u963F\u5B8F",kartId:"bathtub",color:440020,accent:16707722,skill:.91,lane:-.3},{id:"ai_9",name:"\u6AFB\u82B1\u5C0F\u96E8",kartId:"formula",color:11032055,accent:16639626,skill:.95,lane:1}];function Jc(r,e,t,n,i,s){if(!r.isAI||r.finished)return;let a=Math.round(14+r.speed*.22),o=(r.trackIdx+a)%e.sampleCount,c=e.samples[o],l=r._laneOffset||0,h=c.point.clone().addScaledVector(c.normal,l);if(t&&t.hazards.length>0)for(let x of t.hazards){let g=x.pos.x-r.pos.x,w=x.pos.z-r.pos.z;if(g*g+w*w<64){let M=Math.cos(r.yaw),S=-Math.sin(r.yaw),E=g*M+w*S;h.addScaledVector(c.normal,E>0?-3:3);break}}let d=h.x-r.pos.x,p=h.z-r.pos.z,v=Math.atan2(d,p)-r.yaw;for(;v>Math.PI;)v-=Math.PI*2;for(;v<-Math.PI;)v+=Math.PI*2;let y=ct.clamp(-v*2.2,-1,1);r.steerInput=y;let u=(r.trackIdx+10)%e.sampleCount,m=Math.abs(e.samples[u].curvature);if(r.driftHeld=m>.14&&Math.abs(y)>.35&&r.speed>24,r.brakeHeld=!1,r.mode==="speed"&&r.nitroSlots>0&&r.nitroTimer<=0&&m<.08){let x=r.nitroQueue&&r.nitroQueue.length>0?r.nitroQueue.shift():"normal";r.nitroSlots=r.nitroQueue?r.nitroQueue.length:Math.max(0,r.nitroSlots-1),ar(r,x),s&&s("nitro",r)}r.mode==="item"&&r.itemSlots.length>0&&(r._aiItemCooldown=(r._aiItemCooldown||0)-i,r._aiItemCooldown<=0&&(r._aiItemCooldown=1.2+Math.random()*1.8,Qs(t,r,n,0,s)))}var Qc=[{id:"formula",name:"\u70C8\u7130 F1 \u5EE0\u8ECA",icon:"\u{1F3CE}\uFE0F",tag:"\u78B3\u7E96\u5C3E\u7FFC \xB7 \u6975\u81F4\u6D41\u7DDA",price:0,color:14427686,accent:1976635},{id:"buggy",name:"\u6C99\u7058\u8D8A\u91CE\u5409\u666E",icon:"\u{1F699}",tag:"\u9632\u6EFE\u7C60 \xB7 \u8D8A\u91CE\u5927\u80CE",price:1500,color:14251782,accent:3359061},{id:"banana",name:"\u9EC3\u91D1\u9999\u8549\u8D85\u8DD1",icon:"\u{1F34C}",tag:"\u9AD8\u5149\u70E4\u6F06 \xB7 \u60E1\u641E\u92FC\u7BA1\u5E95\u76E4",price:3500,color:16436245,accent:7421714},{id:"bathtub",name:"\u7687\u5BB6\u6309\u6469\u6D74\u7F38\u8ECA",icon:"\u{1F6C1}",tag:"\u9676\u74F7\u91C9\u9762 \xB7 \u9285\u88FD\u84EE\u84EC\u982D",price:6800,color:16317180,accent:3718648}];function Nt(r){return Qc.find(e=>e.id===r)||Qc[0]}var Wn=new lt({color:6583435,metalness:.82,roughness:.26}),qo=new lt({color:1976635,metalness:.72,roughness:.35}),Hr=new lt({color:15857145,metalness:.96,roughness:.1}),Ut=new lt({color:1579035,metalness:.35,roughness:.42}),Cd=new lt({color:1120295,metalness:.06,roughness:.88}),eh=new lt({color:2042167,metalness:.05,roughness:.82}),Pd=new lt({color:14870768,metalness:.9,roughness:.18}),Ld=new Pn({color:593174,metalness:.25,roughness:.06,clearcoat:1}),ea=new lt({color:988970,roughness:.78,metalness:.1}),Id=new lt({color:16317180,roughness:.55}),th=new Ze({color:16707722}),Dd=new Ze({color:15680580}),Ud=new Ze({color:198418});function nh(r,e,t,n=!1,i=1){let s=new tt,a=new tt;s.add(a);let o=r*.58,c=e*.5,l=[new ue(o*.92,-c*.88),new ue(r*.86,-c),new ue(r,-c*.72),new ue(r,c*.72),new ue(r*.86,c),new ue(o*.92,c*.88)],h=new ui(l,28);h.rotateZ(Math.PI/2);let d=new le(h,Cd);a.add(d);let p=new fn(r*.76,r*.03,8,28);p.rotateY(Math.PI/2);let f=new le(p,eh);if(f.position.x=i*(c*.86),a.add(f),n){let P=new be(e*.74,.055,.11);for(let O=0;O<12;O++){let L=O/12*Math.PI*2,F=new le(P,eh);F.position.set(0,Math.cos(L)*(r+.015),Math.sin(L)*(r+.015)),F.rotation.x=L,a.add(F)}}let v=new Xe(o,o*.95,e*.74,22,1,!0);v.rotateZ(Math.PI/2),a.add(new le(v,qo));let y=new fn(o,.032,10,24);y.rotateY(Math.PI/2);let u=new le(y,Hr);u.position.x=i*(c*.72),a.add(u);let m=i*(c*.56),x=new be(.038,o*1.72,.065);for(let P=0;P<5;P++){let O=new le(x,Pd);O.position.x=m,O.rotation.x=P*Math.PI/5,a.add(O)}let g=new Xe(o*.28,o*.32,.06,14);g.rotateZ(Math.PI/2);let w=new le(g,Hr);w.position.x=i*(c*.62),a.add(w);let _=-i*(c*.36),M=new Xe(o*.72,o*.72,.025,18);M.rotateZ(Math.PI/2);let S=new le(M,Wn);S.position.x=_,a.add(S);let E=new lt({color:t,metalness:.45,roughness:.32}),R=new le(new be(.08,o*.44,o*.34),E);return R.position.set(_,o*.28,-o*.28),s.add(R),{pivot:s,tire:a}}function Nd(){let r=new tt,e=new le(new be(.56,.09,.48),ea);e.position.set(0,.05,.02),r.add(e);let t=new le(new be(.52,.54,.1),ea);t.position.set(0,.3,-.22),t.rotation.x=-.2,r.add(t);let n=new le(new be(.3,.18,.09),ea);return n.position.set(0,.62,-.28),n.rotation.x=-.12,r.add(n),[-.26,.26].forEach(i=>{let s=new le(new be(.08,.32,.36),ea);s.position.set(i,.19,-.02),r.add(s)}),r}function ta(r){let e=new tt,t=new lt({color:r,roughness:.52}),n=new Pn({color:r,metalness:.28,roughness:.14,clearcoat:1,clearcoatRoughness:.06}),i=Nd();i.position.set(0,-.04,-.02),e.add(i);let s=new le(new Xe(.21,.24,.42,14),t);s.position.set(0,.24,0),s.rotation.x=.08,e.add(s),[-.23,.23].forEach((l,h)=>{let d=new le(new gt(.095,10,10),t);d.position.set(l,.39,.02),e.add(d);let p=new le(new Xe(.055,.048,.36,10),t);p.position.set(l*.85,.36,.2),p.rotation.x=Math.PI*.44,p.rotation.z=h===0?-.18:.18,e.add(p);let f=new le(new gt(.062,10,10),Id);f.position.set(l*.68,.34,.37),e.add(f)});let a=new le(new gt(.32,22,18),n);a.position.set(0,.66,.01),a.scale.set(.96,1.02,1.05),e.add(a);let o=new le(new be(.28,.05,.14),Ut);o.position.set(0,.78,-.28),o.rotation.x=.25,e.add(o);let c=new le(new gt(.335,18,12,-Math.PI*.34,Math.PI*.68,Math.PI*.3,Math.PI*.28),Ld);return c.position.set(0,.66,.02),c.rotation.y=Math.PI*.5,e.add(c),e}function na(r=.82,e=.34){let t=new tt,n=new le(new Xe(.032,.038,.44,10),Wn);n.position.set(0,r-.16,e+.14),n.rotation.x=-.62,t.add(n);let i=new le(new fn(.16,.028,10,20),Ut);i.position.set(0,r,e),i.rotation.x=-.45,t.add(i);let s=new le(new Xe(.055,.055,.04,12),qo);return s.position.set(0,r,e),s.rotation.x=Math.PI/2-.45,t.add(s),t}function Od(r,e,t=!1){let n=new le(new be(.96,.09,2.04),Ut);n.position.y=.24,r.add(n);let i=new Xe(.042,.042,1.68,10);i.rotateX(Math.PI/2),[-.54,.54].forEach(v=>{let y=new le(i,Wn);y.position.set(v,.28,0),r.add(y)});let s=new Xe(.028,.028,.62,8);s.rotateZ(Math.PI/2),[-1,1].forEach(v=>{[.82,-.82].forEach(y=>{let u=new le(s,qo);u.position.set(v*.54,.34,y),r.add(u);let m=new le(s,Wn);m.position.set(v*.54,.26,y),r.add(m)})});let a=new Xe(.068,.078,.58,14);a.rotateX(Math.PI/2);let o=new jt(.052,12);o.rotateY(Math.PI),[-.3,.3].forEach(v=>{let y=new le(a,Hr);y.position.set(v,.4,-1.24),r.add(y);let u=new le(o,Ud);u.position.set(v,.4,-1.535),r.add(u)});let c=t?.41:.34,l=t?.45:.37,h=t?.34:.28,d=t?.4:.34,p=[[-.86,c,.82,!0,c,h,-1],[.86,c,.82,!0,c,h,1],[-.9,l,-.82,!1,l,d,-1],[.9,l,-.82,!1,l,d,1]],f=[];return p.forEach(([v,y,u,m,x,g,w])=>{let{pivot:_,tire:M}=nh(x,g,e,t,w);_.position.set(v,y,u),r.add(_),f.push({pivot:_,wMesh:M,isFront:m})}),f}function Br(r,e=3718648){let t=Nt(r),n=new tt,i=new le(new jt(1.48,24),new Ze({color:0,transparent:!0,opacity:.34,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.y=.04,n.add(i);let s=new tt;n.add(s);let a=t.id==="buggy",o=Od(s,t.id==="formula"?15680580:t.color,a),c=new Pn({color:t.id==="formula"&&e!==3718648?e:t.color,metalness:t.id==="formula"?.42:.16,roughness:.18,clearcoat:1,clearcoatRoughness:.06});if(t.id==="formula"){let y=new fi;y.moveTo(-1.18,.28),y.lineTo(.85,.28),y.quadraticCurveTo(1.52,.3,1.72,.36),y.lineTo(1.66,.46),y.quadraticCurveTo(1.05,.58,.52,.62),y.lineTo(.15,.56),y.lineTo(-.35,.56),y.lineTo(-.55,.88),y.quadraticCurveTo(-.88,.86,-1.16,.56),y.closePath();let u=new tr(y,{depth:.68,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:3});u.center(),u.rotateY(-Math.PI/2);let m=new le(u,c);m.position.set(0,.54,.14),s.add(m),[-.5,.5].forEach((E,R)=>{let P=new le(new be(.28,.28,1.05),c);P.position.set(E,.44,-.08),s.add(P);let O=new le(new be(.24,.22,.06),Ut);O.position.set(E,.44,.46),s.add(O);let L=new le(new be(.025,.08,.92),Hr);L.position.set(E+(R===0?-.145:.145),.46,-.08),s.add(L)});let x=new le(new be(1.76,.055,.34),Ut);x.position.set(0,.24,1.62),s.add(x);let g=new le(new be(1.72,.04,.14),c);g.position.set(0,.29,1.52),g.rotation.x=.25,s.add(g),[-.88,.88].forEach(E=>{let R=new le(new be(.045,.18,.38),Ut);R.position.set(E,.3,1.6),s.add(R)}),[-.24,.24].forEach(E=>{let R=new le(new be(.06,.44,.24),Ut);R.position.set(E,.84,-1.06),s.add(R)});let w=new le(new be(1.68,.065,.36),Ut);w.position.set(0,1.06,-1.08),s.add(w);let _=new le(new be(1.68,.05,.18),c);_.position.set(0,1.13,-1.18),_.rotation.x=.35,s.add(_),[-.84,.84].forEach(E=>{let R=new le(new be(.05,.28,.44),Ut);R.position.set(E,1.04,-1.1),s.add(R)});let M=new le(new be(.14,.08,.04),Dd);M.position.set(0,.44,-1.18),s.add(M),s.add(na(.76,.38));let S=ta(t.color);S.position.set(0,.46,-.14),s.add(S)}else if(t.id==="buggy"){let y=new fi;y.moveTo(-1.05,.3),y.lineTo(1.12,.3),y.lineTo(1.18,.56),y.lineTo(.45,.72),y.lineTo(.12,.58),y.lineTo(-.48,.58),y.lineTo(-.72,.8),y.lineTo(-1.08,.74),y.closePath();let u=new tr(y,{depth:1.02,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2});u.center(),u.rotateY(-Math.PI/2);let m=new le(u,c);m.position.set(0,.56,.04),s.add(m);let x=new le(new be(.76,.22,.06),Ut);x.position.set(0,.54,1.24),s.add(x),[-.32,.32].forEach(E=>{let R=new le(new Xe(.11,.11,.07,14),Hr);R.rotation.x=Math.PI/2,R.position.set(E,.56,1.23),s.add(R);let P=new le(new jt(.085,14),th);P.position.set(E,.56,1.27),s.add(P)});let g=new le(new gi(new Xt([new I(-.56,.36,1.26),new I(-.44,.64,1.36),new I(.44,.64,1.36),new I(.56,.36,1.26)]),18,.042,10,!1),Wn);s.add(g),[-.48,.48].forEach(E=>{let R=new Xt([new I(E,.66,.48),new I(E*.94,1.48,.14),new I(E*.94,1.5,-.34),new I(E,.72,-.96)]);s.add(new le(new gi(R,22,.042,10,!1),Wn))});let w=new le(new Xe(.042,.042,.92,10),Wn);w.rotation.z=Math.PI/2,w.position.set(0,1.49,.04),s.add(w),[-.28,0,.28].forEach(E=>{let R=new le(new Xe(.1,.1,.13,14),Ut);R.rotation.x=Math.PI/2,R.position.set(E,1.59,.06),s.add(R);let P=new le(new jt(.085,14),th);P.position.set(E,1.59,.13),s.add(P)});let _=new le(new be(.14,.14,.26),Wn);_.position.set(0,.74,-1.06),s.add(_);let M=nh(.34,.22,t.accent,!0,1);M.pivot.rotation.y=Math.PI/2,M.pivot.rotation.x=.18,M.pivot.position.set(0,.86,-1.24),s.add(M.pivot),s.add(na(.84,.36));let S=ta(15357964);S.position.set(0,.56,-.1),s.add(S)}else if(t.id==="banana"){let y=(O,L,F,N,j=1.18,J=.84)=>{let W=O.computeFrenetFrames(L,!1),$=[],Y=[],V=[],B=new I,Z=new I,C=new I,A=new I;for(let re=0;re<=L;re++){let ae=re/L;O.getPointAt(ae,B),Z.copy(W.normals[re]),C.copy(W.binormals[re]);let D=Math.max(.001,N(ae));for(let ce=0;ce<=F;ce++){let te=ce/F*Math.PI*2,ne=Math.cos(te),pe=Math.sin(te);A.copy(B).addScaledVector(Z,ne*D*J).addScaledVector(C,pe*D*j),$.push(A.x,A.y,A.z),Y.push(ce/F,ae)}}let G=F+1;for(let re=0;re<L;re++)for(let ae=0;ae<F;ae++){let D=re*G+ae,ce=(re+1)*G+ae,te=(re+1)*G+(ae+1),ne=re*G+(ae+1);V.push(D,ce,ne,ce,te,ne)}let Q=$.length/3,H=O.getPointAt(0);$.push(H.x,H.y,H.z),Y.push(.5,0);for(let re=0;re<F;re++)V.push(Q,re+1,re);let K=$.length/3,k=O.getPointAt(1);$.push(k.x,k.y,k.z),Y.push(.5,1);let X=L*G;for(let re=0;re<F;re++)V.push(K,X+re,X+re+1);let ee=new Qe;return ee.setAttribute("position",new Ae($,3)),ee.setAttribute("uv",new Ae(Y,2)),ee.setIndex(V),ee.computeVertexNormals(),ee},u=new le(new be(.84,.24,1.18),Ut);u.position.set(0,.42,-.02),s.add(u);let m=new Xt([new I(0,.42,.42),new I(0,.46,.96),new I(0,.56,1.38),new I(0,.68,1.62)]),x=y(m,22,20,O=>.38*(1-.84*Math.pow(O,1.4)));s.add(new le(x,c));let g=new Xt([new I(0,.44,-.46),new I(0,.56,-.92),new I(0,.78,-1.26),new I(0,1.04,-1.44)]),w=y(g,22,20,O=>.36*(1-.72*Math.pow(O,1.35)));s.add(new le(w,c)),[-.46,.46].forEach((O,L)=>{let F=new le(new be(.14,.2,1.22),c);F.position.set(O,.42,-.02),F.rotation.z=L===0?.22:-.22,s.add(F)});let _=new lt({color:4528643,roughness:.68}),M=new le(new gt(.085,14,12),_);M.scale.set(1,.9,1.5),M.position.set(0,.69,1.63),M.rotation.x=-.35,s.add(M);let S=new Xt([new I(0,1.02,-1.43),new I(0,1.18,-1.52),new I(0,1.3,-1.56)]),E=y(S,10,12,O=>.11*(1-.35*O),1,1);s.add(new le(E,_)),[-.44,.44].forEach(O=>{let L=new le(new be(.055,.68,.14),Ut);L.position.set(O,.82,-1.08),s.add(L)});let R=new le(new be(1.54,.075,.32),Ut);R.position.set(0,1.16,-1.1),s.add(R),s.add(na(.8,.36));let P=ta(16436245);P.position.set(0,.48,-.08),s.add(P)}else{let y=new Pn({color:16777215,roughness:.07,metalness:.04,clearcoat:1,clearcoatRoughness:.04}),u=new lt({color:16498468,metalness:.92,roughness:.16}),m=new Pn({color:3718648,roughness:.1,clearcoat:1,transparent:!0,opacity:.72}),x=new Pn({color:15792639,roughness:.18,clearcoat:.85,transparent:!0,opacity:.94}),g=[new ue(0,.32),new ue(.5,.33),new ue(.6,.56),new ue(.66,.88),new ue(.73,.94),new ue(.7,.98),new ue(.6,.95),new ue(.56,.86),new ue(.47,.48),new ue(0,.46)],w=new ui(g,32),_=new le(w,y);_.scale.set(1,1,1.48),_.position.set(0,0,.02),s.add(_);let M=new fn(.64,.024,10,32);M.rotateX(Math.PI/2);let S=new le(M,u);S.scale.set(1,1.48,1),S.position.set(0,.74,.02),s.add(S);let E=new jt(.54,28);E.rotateX(-Math.PI/2);let R=new le(E,m);R.scale.set(1,1,1.44),R.position.set(0,.78,.02),s.add(R);let P=new gt(.13,12,10);[[-.24,.84,.48,1.1],[.26,.85,.42,.95],[0,.86,.56,1.2],[-.28,.84,-.36,1],[.28,.85,-.34,.9],[-.14,.88,.34,.75],[.16,.87,-.44,.8]].forEach(([V,B,Z,C])=>{let A=new le(P,x);A.position.set(V,B,Z),A.scale.setScalar(C),s.add(A)});let O=new Xt([new I(0,.95,.96),new I(0,1.34,.96),new I(0,1.42,.76),new I(0,1.3,.66)]);s.add(new le(new gi(O,18,.036,10,!1),u));let L=new le(new Dt(.13,.16,16),u);L.rotation.x=-Math.PI*.25,L.position.set(0,1.25,.63),s.add(L);let F=new lt({color:16436245,roughness:.35}),N=new lt({color:16347926,roughness:.4}),j=new tt,J=new le(new gt(.095,12,10),F);J.scale.set(.95,.82,1.2),j.add(J);let W=new le(new gt(.068,12,10),F);W.position.set(0,.095,.05),j.add(W);let $=new le(new Dt(.03,.06,8),N);$.rotation.x=Math.PI/2,$.position.set(0,.09,.12),j.add($),j.position.set(.38,1.03,.72),j.rotation.y=-.35,s.add(j),s.add(na(.86,.34));let Y=ta(3718648);Y.position.set(0,.54,-.1),s.add(Y)}let l=new Dt(.18,.92,12);l.rotateX(-Math.PI/2);let h=new Ze({color:3718648}),d=new le(l,h);d.position.set(-.3,.4,-1.96),d.visible=!1,s.add(d);let p=new le(l,h);p.position.set(.3,.4,-1.96),p.visible=!1,s.add(p);let f=new le(new gt(1.78,18,14),new Ze({color:2282478,transparent:!0,opacity:.32,wireframe:!0}));f.position.y=.88,f.visible=!1,n.add(f);let v=new le(new gt(1.88,18,14),new Ze({color:6333946,transparent:!0,opacity:.45}));return v.position.y=1,v.visible=!1,n.add(v),{root:n,bodyGroup:s,wheels:o,flameL:d,flameR:p,flameMat:h,shieldMesh:f,bubbleMesh:v}}var ia=class{constructor(e){this.canvas=e;let t=navigator.maxTouchPoints>0||window.innerWidth<=960;this.renderer=new kn({canvas:e,antialias:!0,powerPreference:t?"default":"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t?1.5:2)),this.renderer.outputColorSpace=Je,this.scene=new hi,this.camera=new _t(62,16/9,.5,820),this.worldGroup=new tt,this.scene.add(this.worldGroup),this.kartMeshes=new Map,this.itemBoxMeshes=[],this.hazardMeshes=new Map,this.projectileMeshes=new Map,this.sparkPool=[],this.skidPool=[],this.skidCursor=0,this.camPos=new I(0,6,12),this.camLook=new I(0,1,0),this.currentFov=62,this._setupLights(),this._initSparkPool(),this._initSkidPool(),this.resize()}_setupLights(){this.hemiLight=new qs(16777215,3359061,1.25),this.scene.add(this.hemiLight),this.dirLight=new mn(16776171,1.45),this.dirLight.position.set(60,110,45),this.scene.add(this.dirLight),this.rimLight=new mn(9684477,.55),this.rimLight.position.set(-50,40,-60),this.scene.add(this.rimLight)}_initSparkPool(){let e=new gt(.16,6,6);for(let t=0;t<40;t++){let n=new Ze({color:16498468,transparent:!0,opacity:.9}),i=new le(e,n);i.visible=!1,this.scene.add(i),this.sparkPool.push({mesh:i,life:0,vx:0,vy:0,vz:0})}}_initSkidPool(){let e=new pn(.28,1.15);e.rotateX(-Math.PI/2);let t=new Ze({color:593174,transparent:!0,opacity:.48,depthWrite:!1});for(let n=0;n<180;n++){let i=new le(e,t);i.visible=!1,this.scene.add(i),this.skidPool.push({mesh:i,life:0})}}spawnSkidPair(e){let t=e.yaw+(e.slipAngle||0),n=Math.sin(t),i=Math.cos(t),s=Math.cos(t),a=-Math.sin(t),o=e.moveYaw!==void 0?e.moveYaw:e.yaw;for(let c of[-.72,.72]){let l=this.skidPool[this.skidCursor];this.skidCursor=(this.skidCursor+1)%this.skidPool.length,l.mesh.position.set(e.pos.x-n*.95+s*c,e.pos.y+.045,e.pos.z-i*.95+a*c),l.mesh.rotation.y=o,l.mesh.visible=!0,l.life=2.6}}spawnSpark(e,t){for(let n of this.sparkPool)if(n.life<=0){n.life=.28,n.mesh.position.copy(e),n.mesh.material.color.setHex(t),n.mesh.visible=!0,n.vx=(Math.random()-.5)*6,n.vy=2+Math.random()*4,n.vz=(Math.random()-.5)*6;break}}resize(){let e=this.canvas.clientWidth||window.innerWidth||800,t=this.canvas.clientHeight||window.innerHeight||450;this.renderer.setSize(e,t,!1),this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix()}clearWorld(){for(;this.worldGroup.children.length>0;){let e=this.worldGroup.children[0];this.worldGroup.remove(e)}this.kartMeshes.clear(),this.itemBoxMeshes=[],this.hazardMeshes.forEach(e=>this.scene.remove(e)),this.hazardMeshes.clear(),this.projectileMeshes.forEach(e=>this.scene.remove(e)),this.projectileMeshes.clear()}buildTrackScene(e,t){this.clearWorld();let n=e.cfg;this.scene.background=new Te(n.skyColor),this.scene.fog=new Hs(n.fogColor,n.fogNear,n.fogFar+80);let i=(e.bounds.minX+e.bounds.maxX)*.5,s=(e.bounds.minZ+e.bounds.maxZ)*.5,a=Math.max(220,Math.max(e.bounds.spanX,e.bounds.spanZ)*.65),{seaTex:o,groundTex:c}=this._createEnvTextures(n),l=new pn(1100,1100),h=new Ze({map:o,color:16777215}),d=new le(l,h);d.rotation.x=-Math.PI/2,d.position.set(i,-1.6,s),this.worldGroup.add(d);let p=new jt(a,48),f=new Le({map:c,color:16777215}),v=new le(p,f);v.rotation.x=-Math.PI/2,v.position.set(i,-.35,s),this.worldGroup.add(v),this._createHorizonBackdrop(n,i,s,Math.max(360,a+115)),this._buildRoadRibbon(e),this._buildElevatedSupports(e),(e.shortcuts||n.shortcuts||[]).forEach(_=>this._buildShortcutBridge(e,_)),this._buildStartGantry(e);let u=this._createBoostPadTexture(),m=new be(5.5,.08,6.8),x=new Le({color:1976635}),g=new pn(5,6.3);g.rotateX(-Math.PI/2),g.rotateY(Math.PI);let w=new Ze({map:u,side:sn});if(e.boostPads.forEach(_=>{let M=Math.atan2(_.tangent.x,_.tangent.z),S=new tt;S.position.copy(_.pos),S.rotation.y=M;let E=new le(m,x);E.position.y=.04;let R=new le(g,w);R.position.y=.09,S.add(E,R),this.worldGroup.add(S)}),t==="item"){let _=this._createItemBoxTexture(),M=new be(1.5,1.5,1.5),S=new ir(.55,0),E=new Ze({color:16707722}),R=new js({map:_,color:16777215,emissive:14251782,emissiveIntensity:.25,transparent:!0,opacity:.92});e.itemBoxes.forEach(P=>{let O=new tt;O.position.copy(P.pos);let L=new le(M,R),F=new le(S,E);O.add(L,F),this.worldGroup.add(O),this.itemBoxMeshes.push({data:P,mesh:O})})}this._buildScenery(e)}_buildShortcutBridge(e,t){let n=e.cfg.id,i=t.start.distanceTo(t.end);if(i<1)return;let s=t.start.clone().add(t.end).multiplyScalar(.5),a=Math.atan2(t.end.x-t.start.x,t.end.z-t.start.z),o=n==="coral"?{deck:11817737,rail:3718648,post:16707722,strip:2282478}:n==="volcano"?{deck:2696484,rail:16347926,post:4472892,strip:16498468}:n==="sakura"?{deck:5722958,rail:16020150,post:16707722,strip:16361684}:n==="highway"?{deck:3359061,rail:15680580,post:16317180,strip:3718648}:n==="glacier"?{deck:9684477,rail:16317180,post:3718648,strip:14742270}:n==="desert"?{deck:11817737,rail:16639626,post:7877903,strip:16096779}:n==="forest"?{deck:7877903,rail:4906624,post:4528643,strip:8843180}:n==="harbor"?{deck:4674921,rail:16436245,post:15680580,strip:3718648}:{deck:988970,rail:2282478,post:15235577,strip:15235577},c=t.end.clone().sub(t.start).normalize(),l=new I(-c.z,0,c.x).normalize(),h=t.width*.5,d=(B,Z,C,A,G)=>{let Q=B.clone().addScaledVector(l,Z);if(C&&A){let H=c.x*A.x+c.z*A.z;if(Math.abs(H)>.15){let K=-((Q.x-C.x)*A.x+(Q.z-C.z)*A.z)/H,k=Math.max(-h*2.5,Math.min(h*2.5,K));Q.addScaledVector(c,k)}}for(let H=0;H<30;H++){let K=e.projectPoint(Q.x,Q.z,-1,Q.y);if(Math.abs(K.lateral)>=K.halfWidth-.02)break;Q.addScaledVector(c,G*.35)}return Q},p=d(t.start,-h,t.edge1,t.nOut1,1),f=d(t.start,h,t.edge1,t.nOut1,1),v=d(t.end,-h,t.edge2,t.nOut2,-1),y=d(t.end,h,t.edge2,t.nOut2,-1),u=.42,m=p.clone();m.y-=u;let x=f.clone();x.y-=u;let g=v.clone();g.y-=u;let w=y.clone();w.y-=u;let _=[],M=[],S=(B,Z,C,A)=>{let G=_.length/3;_.push(B.x,B.y,B.z,Z.x,Z.y,Z.z,C.x,C.y,C.z,A.x,A.y,A.z),M.push(G,G+1,G+2,G+1,G+3,G+2)};S(p,f,v,y),S(x,m,w,g),S(p,m,v,g),S(x,f,w,y);let E=new Qe;E.setAttribute("position",new Ae(_,3)),E.setIndex(M),E.computeVertexNormals();let R=new Le({color:o.deck,side:sn});this.worldGroup.add(new le(E,R));let P=new Ze({color:o.rail});for(let[B,Z,C]of[[p,v,1],[f,y,-1]]){let A=B.distanceTo(Z);if(A<=2)continue;let G=B.clone().add(Z).multiplyScalar(.5),Q=Math.atan2(Z.x-B.x,Z.z-B.z),H=new le(new be(.24,.42,A-1.6),P);H.position.copy(G).addScaledVector(l,C*.14),H.position.y+=.2,H.rotation.y=Q,this.worldGroup.add(H)}let O=new tt;O.position.copy(s),O.rotation.y=a;let L=Math.max(2,Math.floor(i/14)),F=new pn(t.width*.46,3),N=new Ze({color:o.strip,side:sn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),j=Math.max(4,i-h*2.4);for(let B=0;B<L;B++){let Z=-j*.42+B/Math.max(1,L-1)*(j*.84),C=new le(F,N);C.rotation.x=-Math.PI/2,C.position.set(0,.025,Z),O.add(C)}let J=Math.max(2,Math.floor(i/20)),W=new be(t.width*.72,.7,1.1),$=new Le({color:o.post}),Y=Math.sin(a),V=Math.cos(a);for(let B=0;B<J;B++){let Z=-j*.38+B/Math.max(1,J-1)*(j*.76),C=s.x+Y*Z,A=s.z+V*Z,G=!1;for(let H=0;H<e.sampleCount;H+=6){let K=e.samples[H];if(K.point.y>=s.y-1.2)continue;let k=C-K.point.x,X=A-K.point.z;if(k*k+X*X<(K.halfWidth+2)**2){G=!0;break}}if(G)continue;let Q=new le(W,$);Q.position.set(0,-.55,Z),O.add(Q)}this.worldGroup.add(O)}_buildRoadRibbon(e){let t=e.samples,n=t.length,i=e.cfg,s=[],a=[],o=[],c=[],l=[],h=[],d=new Te(i.shoulderColorA),p=new Te(i.shoulderColorB),f=[],v=[],y=[],u=[];for(let S=0;S<n;S++){let E=t[S],R=E.halfWidth,P=R+1.1;f.push(E.point.clone().addScaledVector(E.normal,-R)),v.push(E.point.clone().addScaledVector(E.normal,R)),y.push(E.point.clone().addScaledVector(E.normal,-P)),u.push(E.point.clone().addScaledVector(E.normal,P))}let m=S=>{for(let E=1;E<n;E++){let R=S[E-1],P=S[E],O=t[E].tangent;(P.x-R.x)*O.x+(P.z-R.z)*O.z<0&&(P.x=R.x,P.z=R.z)}};m(f),m(v),m(y),m(u);for(let S=0;S<=n;S++){let E=S%n,R=f[E],P=v[E];s.push(R.x,R.y+.02,R.z),s.push(P.x,P.y+.02,P.z);let O=S*.22;a.push(0,O,1,O);let L=y[E],F=u[E];c.push(L.x,L.y+.01,L.z,R.x,R.y+.01,R.z,P.x,P.y+.01,P.z,F.x,F.y+.01,F.z);let N=Math.floor(S/4)%2===0?d:p;if(l.push(N.r,N.g,N.b,N.r,N.g,N.b,N.r,N.g,N.b,N.r,N.g,N.b),S<n){let j=S*2;o.push(j,j+1,j+2,j+1,j+3,j+2);let J=S*4;h.push(J,J+1,J+4,J+1,J+5,J+4),h.push(J+2,J+3,J+6,J+3,J+7,J+6)}}let x=new Qe;x.setAttribute("position",new Ae(s,3)),x.setAttribute("uv",new Ae(a,2)),x.setIndex(o),x.computeVertexNormals();let g=this._createAsphaltTexture(i.roadColor),w=new Le({map:g,color:16777215,side:sn});this.worldGroup.add(new le(x,w));let _=new Qe;_.setAttribute("position",new Ae(c,3)),_.setAttribute("color",new Ae(l,3)),_.setIndex(h),_.computeVertexNormals();let M=new Le({vertexColors:!0,side:sn});this.worldGroup.add(new le(_,M))}_buildElevatedSupports(e){let t=e.samples,n=t.length,i=e.cfg,s=[],a=[],o=[],c=[],l=[],h=[],d=(y,u,m,x,g,w)=>{let _=y.length/3;y.push(m.x,m.y,m.z,x.x,x.y,x.z,g.x,g.y,g.z,w.x,w.y,w.z),u.push(_,_+1,_+2,_+1,_+3,_+2)},p=(y,u,m,x)=>{for(let g=0;g<n;g+=4){if(Math.min(Math.abs(m-g),n-Math.abs(m-g))<35)continue;let w=t[g];if(w.point.y>=x-1)continue;let _=y-w.point.x,M=u-w.point.z;if(_*_+M*M<(w.halfWidth+2.2)**2)return!0}return!1};for(let y=0;y<n;y++){let u=t[y],m=t[(y+1)%n],x=Math.max(u.point.y,m.point.y);if(x<=.22)continue;let g=u.halfWidth+1.1,w=m.halfWidth+1.1,_=u.point.clone().addScaledVector(u.normal,-g);_.y-=.02;let M=u.point.clone().addScaledVector(u.normal,g);M.y-=.02;let S=m.point.clone().addScaledVector(m.normal,-w);S.y-=.02;let E=m.point.clone().addScaledVector(m.normal,w);if(E.y-=.02,x<2.4){let R=g+Math.max(1.8,u.point.y*1.35),P=w+Math.max(1.8,m.point.y*1.35),O=u.point.clone().addScaledVector(u.normal,-R),L=u.point.clone().addScaledVector(u.normal,R),F=m.point.clone().addScaledVector(m.normal,-P),N=m.point.clone().addScaledVector(m.normal,P);p(O.x,O.z,y,u.point.y)&&O.copy(_),p(L.x,L.z,y,u.point.y)&&L.copy(M),p(F.x,F.z,y,m.point.y)&&F.copy(S),p(N.x,N.z,y,m.point.y)&&N.copy(E),O.y=-.45,L.y=-.45,F.y=-.45,N.y=-.45,d(s,a,_,O,S,F),d(s,a,L,M,N,E)}else{let P=_.clone();P.y-=.9;let O=M.clone();O.y-=.9;let L=S.clone();L.y-=.9;let F=E.clone();F.y-=.9,d(o,c,_,P,S,L),d(o,c,O,M,F,E),d(o,c,P,O,L,F);let N=_.clone();N.y+=.45;let j=M.clone();j.y+=.45;let J=S.clone();J.y+=.45;let W=E.clone();W.y+=.45,d(l,h,N,_,J,S),d(l,h,M,j,E,W)}}if(s.length>0){let y=new Qe;y.setAttribute("position",new Ae(s,3)),y.setIndex(a),y.computeVertexNormals();let u=new Le({color:i.groundColor,side:sn});this.worldGroup.add(new le(y,u))}if(o.length>0){let y=new Qe;y.setAttribute("position",new Ae(o,3)),y.setIndex(c),y.computeVertexNormals();let u=new Le({color:i.id==="neon"?1976635:i.id==="volcano"?4472892:9741240,side:sn});this.worldGroup.add(new le(y,u))}if(l.length>0){let y=new Qe;y.setAttribute("position",new Ae(l,3)),y.setIndex(h),y.computeVertexNormals();let u=new Le({color:i.shoulderColorA,side:sn});this.worldGroup.add(new le(y,u))}let f=new Le({color:i.id==="neon"?3359061:i.id==="volcano"?2696484:13358561}),v=new Le({color:4674921});for(let y=0;y<n;y+=24){let u=t[y];if(u.point.y<2.4)continue;let m=!1;for(let L=0;L<n;L+=4){if(Math.min(Math.abs(y-L),n-Math.abs(y-L))<40)continue;let F=t[L];if(F.point.y>=u.point.y-1.5)continue;let N=u.point.x-F.point.x,j=u.point.z-F.point.z;if(N*N+j*j<(F.halfWidth+4)**2){m=!0;break}}if(!m&&e.shortcuts)for(let L of e.shortcuts){let F=L.end.x-L.start.x,N=L.end.z-L.start.z,j=F*F+N*N;if(j<.01)continue;let J=Math.max(0,Math.min(1,((u.point.x-L.start.x)*F+(u.point.z-L.start.z)*N)/j)),W=L.start.x+F*J,$=L.start.z+N*J;if(Math.hypot(u.point.x-W,u.point.z-$)<L.width*.5+3.5){m=!0;break}}if(m)continue;let x=Math.atan2(u.tangent.x,u.tangent.z),g=new tt;g.position.set(u.point.x,0,u.point.z),g.rotation.y=x;let w=u.point.y-.9,_=new be(u.halfWidth*1.5,.7,1.8),M=new le(_,f);M.position.y=w-.35,g.add(M);let S=Math.max(1,w-.35+.5),E=new be(1.9,S,1.6),R=new le(E,f);R.position.y=-.5+S*.5,g.add(R);let P=new be(3.1,.7,2.8),O=new le(P,v);O.position.y=-.25,g.add(O),this.worldGroup.add(g)}}_createBoostPadTexture(){let e=document.createElement("canvas");e.width=128,e.height=160;let t=e.getContext("2d");t.fillStyle="#0f172a",t.fillRect(0,0,128,160);for(let i=0;i<3;i++){let s=26+i*44;t.fillStyle=i===0?"#22d3ee":i===1?"#38bdf8":"#fbbf24",t.beginPath(),t.moveTo(18,s+26),t.lineTo(64,s),t.lineTo(110,s+26),t.lineTo(94,s+36),t.lineTo(64,s+16),t.lineTo(34,s+36),t.closePath(),t.fill()}let n=new zt(e);return n.colorSpace=Je,n}_createItemBoxTexture(){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d"),n=t.createLinearGradient(0,0,128,128);n.addColorStop(0,"#fbbf24"),n.addColorStop(.5,"#f59e0b"),n.addColorStop(1,"#d97706"),t.fillStyle=n,t.fillRect(0,0,128,128),t.strokeStyle="#fef08a",t.lineWidth=10,t.strokeRect(5,5,118,118),t.fillStyle="#ffffff",t.font="bold 82px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("?",64,68);let i=new zt(e);return i.colorSpace=Je,i}_buildStartGantry(e){let t=e.samples[0],n=Math.atan2(t.tangent.x,t.tangent.z),i=new tt;i.position.copy(t.point),i.rotation.y=n;let s=t.halfWidth+1,a=new Le({color:3359061}),o=new Le({color:14870768}),c=new Le({color:4674921});for(let _ of[-1,1]){let M=new le(new be(1.7,.7,1.7),c);M.position.set(_*s,.35,0);let S=new le(new be(.85,6.6,.85),o);S.position.set(_*s,3.3,0);let E=new le(new be(1.05,5.8,.4),a);E.position.set(_*s,3.3,0),i.add(M,S,E)}let l=new le(new be(s*2+1.6,.55,1.1),a);l.position.set(0,6.65,0),i.add(l);let h=document.createElement("canvas");h.width=512,h.height=96;let d=h.getContext("2d");d.fillStyle="#0f172a",d.fillRect(0,0,512,96);for(let _=0;_<512;_+=24)d.fillStyle=_/24%2===0?"#f8fafc":"#1e293b",d.fillRect(_,0,24,16),d.fillRect(_,80,24,16);d.fillStyle="#ef4444",d.fillRect(0,16,512,64),d.fillStyle="#ffffff",d.font="bold 40px sans-serif",d.textAlign="center",d.textBaseline="middle",d.fillText("START  \u2022  KART ISLAND  \u2022  FINISH",256,50);let p=new zt(h);p.colorSpace=Je;let f=new le(new be(s*2+.6,1.35,.72),new Le({map:p}));f.position.set(0,5.95,0),i.add(f);let v=new Le({color:593174}),y=new Ze({color:15680580});for(let _=-2;_<=2;_++){let M=new le(new be(.65,.5,.9),v);M.position.set(_*1.45,5.05,0);let S=new le(new gt(.16,8,6),y);S.position.set(_*1.45,5.05,.42),i.add(M,S)}let u=document.createElement("canvas");u.width=512,u.height=64;let m=u.getContext("2d");for(let _=0;_<2;_++)for(let M=0;M<16;M++)m.fillStyle=(M+_)%2===0?"#f8fafc":"#0f172a",m.fillRect(M*32,_*32,32,32);let x=new zt(u);x.colorSpace=Je;let g=new pn(t.halfWidth*1.94,2.5),w=new le(g,new Ze({map:x,side:sn}));w.rotation.x=-Math.PI/2,w.position.y=.05,i.add(w),this.worldGroup.add(i)}_createEnvTextures(e){let t=e.id,n=(c,l,h)=>{let d=document.createElement("canvas");d.width=c,d.height=c;let p=d.getContext("2d");l(p,c);let f=new zt(d);return f.wrapS=Tn,f.wrapT=Tn,f.repeat.set(h,h),f.colorSpace=Je,f},i=`#${e.waterColor.toString(16).padStart(6,"0")}`,s=`#${e.groundColor.toString(16).padStart(6,"0")}`,a=n(256,(c,l)=>{if(c.fillStyle=i,c.fillRect(0,0,l,l),t==="neon"){c.strokeStyle="rgba(34, 211, 238, 0.28)",c.lineWidth=2;for(let h=0;h<l;h+=32)c.beginPath(),c.moveTo(h,0),c.lineTo(h,l),c.stroke(),c.beginPath(),c.moveTo(0,h),c.lineTo(l,h),c.stroke()}else if(t==="volcano")for(let h=0;h<28;h++)c.fillStyle=h%2===0?"rgba(251, 191, 36, 0.28)":"rgba(124, 45, 18, 0.35)",c.beginPath(),c.ellipse(h*53%l,h*97%l,26,9,h%5*.4,0,Math.PI*2),c.fill();else{c.strokeStyle="rgba(255, 255, 255, 0.22)",c.lineWidth=2.5;for(let h=16;h<l;h+=32){c.beginPath();for(let d=0;d<=l;d+=16){let p=h+Math.sin(d/l*Math.PI*4+h)*4;d===0?c.moveTo(d,p):c.lineTo(d,p)}c.stroke()}}},22),o=n(256,(c,l)=>{if(c.fillStyle=s,c.fillRect(0,0,l,l),t==="coral")for(let h=0;h<90;h++)c.fillStyle=h%3===0?"rgba(245, 158, 11, 0.16)":"rgba(255, 255, 255, 0.18)",c.fillRect(h*37%l,h*73%l,14,4);else if(t==="sakura")for(let h=0;h<80;h++)c.fillStyle=h%4===0?"rgba(244, 114, 182, 0.35)":"rgba(34, 197, 94, 0.18)",c.beginPath(),c.arc(h*41%l,h*67%l,h%4===0?3.2:8,0,Math.PI*2),c.fill();else if(t==="volcano")for(let h=0;h<70;h++)c.fillStyle=h%5===0?"rgba(249, 115, 22, 0.2)":"rgba(0, 0, 0, 0.22)",c.beginPath(),c.arc(h*59%l,h*83%l,6+h%5*2,0,Math.PI*2),c.fill();else{c.strokeStyle="rgba(139, 92, 246, 0.22)",c.lineWidth=1.5;for(let h=0;h<l;h+=32)c.beginPath(),c.moveTo(h,0),c.lineTo(h,l),c.stroke(),c.beginPath(),c.moveTo(0,h),c.lineTo(l,h),c.stroke()}},16);return{seaTex:a,groundTex:o}}_createHorizonBackdrop(e,t,n,i){let s=e.id,a=2048,o=512,c=document.createElement("canvas");c.width=a,c.height=o;let l=c.getContext("2d"),h=`#${e.skyColor.toString(16).padStart(6,"0")}`,d=`#${e.fogColor.toString(16).padStart(6,"0")}`,p=l.createLinearGradient(0,0,0,o);p.addColorStop(0,h),p.addColorStop(.62,d),p.addColorStop(1,d),l.fillStyle=p,l.fillRect(0,0,a,o);let f=s==="neon"?1480:1020,v=s==="volcano"?260:145,y=s==="volcano"?"rgba(251, 146, 60, 0.7)":s==="neon"?"rgba(224, 242, 254, 0.75)":"rgba(255, 251, 235, 0.85)",u=l.createRadialGradient(f,v,8,f,v,150);if(u.addColorStop(0,y),u.addColorStop(.35,s==="volcano"?"rgba(234, 88, 12, 0.28)":"rgba(255, 255, 255, 0.24)"),u.addColorStop(1,"rgba(255, 255, 255, 0)"),l.fillStyle=u,l.fillRect(f-160,v-160,320,320),s==="coral"||s==="sakura"||s==="highway"||s==="glacier"||s==="forest"||s==="harbor")for(let _=0;_<20;_++){let M=(_*115+25)%a,S=78+_%4*38;l.fillStyle="rgba(148, 163, 184, 0.22)",l.beginPath(),l.ellipse(M,S+8,66,16,0,0,Math.PI*2),l.fill(),l.fillStyle="rgba(255, 255, 255, 0.75)",l.beginPath(),l.ellipse(M,S,62,18,0,0,Math.PI*2),l.ellipse(M-26,S-8,34,15,0,0,Math.PI*2),l.ellipse(M+28,S-10,38,17,0,0,Math.PI*2),l.fill()}if(s==="coral"){l.fillStyle="rgba(12, 107, 148, 0.34)",l.beginPath(),l.moveTo(0,o);for(let _=0;_<=a;_+=64)l.lineTo(_,o-105-Math.sin(_*.008)*38-Math.cos(_*.02)*18);l.lineTo(a,o),l.fill(),l.fillStyle="rgba(21, 128, 61, 0.58)";for(let _=0;_<9;_++){let M=_*240;l.beginPath(),l.moveTo(M,o),l.quadraticCurveTo(M+115,o-110-_%3*32,M+235,o),l.fill()}l.fillStyle="#f8fafc",l.fillRect(460,o-165,18,72),l.fillStyle="#dc2626",l.fillRect(460,o-148,18,14),l.fillRect(460,o-118,18,14),l.fillStyle="#fef08a",l.beginPath(),l.arc(469,o-170,9,0,Math.PI*2),l.fill();for(let _ of[210,880,1420,1810])l.fillStyle="rgba(255,255,255,0.85)",l.beginPath(),l.moveTo(_,o-32),l.lineTo(_+12,o-68),l.lineTo(_+24,o-32),l.fill()}else if(s==="volcano")for(let _=0;_<2;_++){l.fillStyle=_===0?"rgba(68, 64, 60, 0.65)":"rgba(28, 25, 23, 0.92)";let M=_===0?180:145;for(let S=0;S<Math.ceil(a/M)+1;S++){let E=S*M-20,R=(_===0?175:135)+S%4*36;l.beginPath(),l.moveTo(E-30,o),l.lineTo(E+M*.45,o-R),l.lineTo(E+M*.58,o-R+12),l.lineTo(E+M+30,o),l.fill(),_===1&&S%3===0&&(l.fillStyle="rgba(249, 115, 22, 0.72)",l.beginPath(),l.ellipse(E+M*.5,o-R+8,16,6,0,0,Math.PI*2),l.fill(),l.fillStyle="rgba(28, 25, 23, 0.92)")}}else if(s==="sakura"){l.fillStyle="rgba(71, 85, 105, 0.35)",l.beginPath(),l.moveTo(0,o);for(let _=0;_<=a;_+=64)l.lineTo(_,o-115-Math.sin(_*.007)*35);l.lineTo(a,o),l.fill(),l.fillStyle="rgba(71, 85, 105, 0.68)",l.beginPath(),l.moveTo(740,o),l.lineTo(960,o-245),l.lineTo(1060,o-245),l.lineTo(1280,o),l.fill(),l.fillStyle="rgba(248, 250, 252, 0.92)",l.beginPath(),l.moveTo(902,o-180),l.lineTo(960,o-245),l.lineTo(1060,o-245),l.lineTo(1118,o-180),l.lineTo(1065,o-195),l.lineTo(1010,o-175),l.lineTo(955,o-195),l.fill(),l.fillStyle="rgba(54, 83, 20, 0.52)";for(let _=0;_<10;_++){let M=_*210;l.beginPath(),l.moveTo(M,o),l.quadraticCurveTo(M+105,o-98-_%2*28,M+215,o),l.fill()}l.fillStyle="rgba(30, 41, 59, 0.72)";for(let _=0;_<4;_++){let M=42-_*6;l.fillRect(420-M*.5,o-95-_*22,M,14)}l.fillRect(418,o-195,4,30)}else if(s==="highway"){l.fillStyle="rgba(74, 222, 128, 0.35)";for(let M=0;M<10;M++){let S=M*220;l.beginPath(),l.moveTo(S,o),l.quadraticCurveTo(S+110,o-105-M%3*22,S+225,o),l.fill()}let _=["#e2e8f0","#cbd5e1","#bae6fd","#fef3c7","#fecdd3"];for(let M=0;M<44;M++){let S=M*47,E=70+M*41%130;l.fillStyle=_[M%_.length],l.fillRect(S,o-E,38,E),l.fillStyle=M%2===0?"#ef4444":"#3b82f6",l.fillRect(S-2,o-E-8,42,10),l.fillStyle="rgba(56, 189, 248, 0.55)";for(let R=o-E+12;R<o-14;R+=16)l.fillRect(S+7,R,9,8),l.fillRect(S+22,R,9,8)}}else if(s==="glacier")for(let _=0;_<14;_++){let M=_*165-20,S=130+_%4*38;l.fillStyle="rgba(100, 116, 139, 0.55)",l.beginPath(),l.moveTo(M-35,o),l.lineTo(M+80,o-S),l.lineTo(M+195,o),l.fill(),l.fillStyle="rgba(248, 250, 252, 0.92)",l.beginPath(),l.moveTo(M+36,o-S*.62),l.lineTo(M+80,o-S),l.lineTo(M+124,o-S*.62),l.fill()}else if(s==="desert"){l.fillStyle="rgba(180, 83, 9, 0.45)";for(let _=0;_<9;_++){let M=_*240;l.beginPath(),l.moveTo(M,o),l.quadraticCurveTo(M+120,o-85-_%2*24,M+245,o),l.fill()}for(let _ of[280,720,1240,1680]){let M=140+_%55;l.fillStyle="#b45309",l.beginPath(),l.moveTo(_-110,o),l.lineTo(_,o-M),l.lineTo(_+110,o),l.fill(),l.fillStyle="#d97706",l.beginPath(),l.moveTo(_-110,o),l.lineTo(_,o-M),l.lineTo(_+10,o),l.fill()}}else if(s==="forest"){l.fillStyle="rgba(22, 101, 52, 0.45)",l.beginPath(),l.moveTo(0,o);for(let _=0;_<=a;_+=48)l.lineTo(_,o-125-Math.sin(_*.01)*35);l.lineTo(a,o),l.fill(),l.fillStyle="rgba(21, 128, 61, 0.72)";for(let _=0;_<36;_++){let M=_*60,S=75+_%4*22;l.beginPath(),l.moveTo(M-24,o),l.lineTo(M,o-S),l.lineTo(M+24,o),l.fill()}}else if(s==="harbor"){l.fillStyle="rgba(51, 65, 85, 0.55)",l.fillRect(0,o-42,a,42);for(let _ of[260,640,1180,1580])l.fillStyle="#dc2626",l.fillRect(_,o-165,10,125),l.fillRect(_+46,o-165,10,125),l.fillRect(_-26,o-158,110,9)}else{for(let _=0;_<56;_++){let M=_*37,S=95+_*53%190;l.fillStyle=_%2===0?"#090d1a":"#0f172a",l.fillRect(M,o-S,33,S),l.fillStyle=_%3===0?"rgba(34, 211, 238, 0.7)":"rgba(232, 121, 249, 0.65)",l.fillRect(M+4,o-S+8,25,3);for(let E=o-S+18;E<o-14;E+=13)(E+_)%3!==0&&(l.fillStyle=(E+_)%2===0?"rgba(224, 242, 254, 0.45)":"rgba(253, 230, 138, 0.4)",l.fillRect(M+6,E,7,6),l.fillRect(M+20,E,7,6))}l.strokeStyle="rgba(56, 189, 248, 0.65)",l.lineWidth=3,l.beginPath(),l.moveTo(1200,o-180),l.quadraticCurveTo(1450,o-65,1700,o-180),l.stroke(),l.fillStyle="#1e293b",l.fillRect(1194,o-185,12,185),l.fillRect(1694,o-185,12,185)}let m=new zt(c);m.colorSpace=Je;let x=new Xe(i,i,175,48,1,!0),g=new Ze({map:m,side:Tt,fog:!1}),w=new le(x,g);w.position.set(t,62,n),this.worldGroup.add(w)}_createAsphaltTexture(e){let t=document.createElement("canvas");t.width=256,t.height=256;let n=t.getContext("2d"),i=`#${e.toString(16).padStart(6,"0")}`;n.fillStyle=i,n.fillRect(0,0,256,256),n.fillStyle="rgba(0, 0, 0, 0.14)",n.fillRect(54,0,38,256),n.fillRect(164,0,38,256);for(let a=0;a<650;a++){let o=a*73%256,c=a*139%256;n.fillStyle=a%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.12)",n.fillRect(o,c,2,2)}n.fillStyle="rgba(248, 250, 252, 0.72)",n.fillRect(8,0,4,256),n.fillRect(244,0,4,256),n.fillStyle="rgba(248, 250, 252, 0.55)",n.fillRect(126,16,4,96),n.fillRect(126,144,4,96);let s=new zt(t);return s.wrapS=en,s.wrapT=Tn,s.colorSpace=Je,s}_createBarkTexture(e="#4a3222"){let t=document.createElement("canvas");t.width=64,t.height=128;let n=t.getContext("2d");n.fillStyle=e,n.fillRect(0,0,64,128);for(let s=0;s<48;s++)n.fillStyle=s%2===0?"rgba(0,0,0,0.22)":"rgba(255,255,255,0.08)",n.fillRect(s*11%64,s*19%128,3,18+s%14);let i=new zt(t);return i.wrapS=Tn,i.wrapT=Tn,i.colorSpace=Je,i}_buildScenery(e){let t=e.cfg.id,n=t==="coral",i=t==="sakura",s=t==="neon",a=t==="highway",o=t==="glacier",c=t==="desert",l=t==="forest",h=t==="harbor",d=(m,x,g=4.2)=>{for(let _=0;_<e.sampleCount;_+=2){let M=e.samples[_],S=m-M.point.x,E=x-M.point.z,R=M.halfWidth+g;if(S*S+E*E<R*R)return!1}let w=e.shortcuts||[];for(let _ of w){let M=_.end.x-_.start.x,S=_.end.z-_.start.z,E=M*M+S*S;if(E<.01)continue;let R=((m-_.start.x)*M+(x-_.start.z)*S)/E;if(R>=-.15&&R<=1.15){let P=_.start.x+M*Math.max(0,Math.min(1,R)),O=_.start.z+S*Math.max(0,Math.min(1,R));if(Math.hypot(m-P,x-O)<_.width*.5+g)return!1}}return!0},p=[];for(let m=0;m<e.sampleCount;m+=12){let x=e.samples[m],g=m%24===0?1:-1,w=x.halfWidth+6.2+m%6,_=x.point.clone().addScaledVector(x.normal,g*w);d(_.x,_.z,4.6)&&p.push({x:_.x,z:_.z,side:g,i:m,yaw:Math.atan2(x.tangent.x,x.tangent.z)})}if(p.length===0)return;let f=new Mt,v=new I(0,1,0),y=(m,x,g,w)=>{if(g.length===0)return null;let _=new zs(m,x,g.length);return g.forEach((M,S)=>{w(f,M,S,_),f.updateMatrix(),_.setMatrixAt(S,f.matrix)}),_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0),this.worldGroup.add(_),_},u=(m,x,g,w=1)=>{let _=g.clone().sub(x),M=_.length();m.position.copy(x).lerp(g,.5),M>.001&&m.quaternion.setFromUnitVectors(v,_.normalize()),m.scale.set(w,M,w)};if(n){let m=new Le({map:this._createBarkTexture("#6d4c37")}),x=new Xe(.82,1,1,8),g=[],w=[],_=[],M=[],S=[],E=[];p.forEach((N,j)=>{let J=1.05+N.i%3*.14;for(let Y=0;Y<4;Y++){let V=Y/4*Math.PI*2+N.i*.2,B=new I(N.x+Math.cos(V)*.55,-.1,N.z+Math.sin(V)*.55),Z=new I(N.x,.85,N.z);g.push({sPt:B,ePt:Z,r:.18})}let W=new I(N.x,-.1,N.z),$=N.side*.11;for(let Y=0;Y<4;Y++){let V=$*(Y+.8),B=new I(W.x+Math.sin(-V)*1.5*J,W.y+Math.cos(V)*1.55*J,W.z+Math.cos(N.i+Y)*.12);w.push({sPt:W,ePt:B,r:(.34-Y*.045)*J}),W=B}for(let Y=0;Y<9;Y++){let V=Y/9*Math.PI*2+N.i%5*.25,B=(2.7+Y%2*.45)*J,Z=.35+Y%3*.18,C=new I(Math.sin(V),.42-Z*.5,Math.cos(V)).normalize(),A=W.clone().addScaledVector(C,B);A.y-=.55*J,_.push({sPt:W,ePt:A,r:.055*J});let G=new I(-C.z,0,C.x).normalize();for(let Q=1;Q<=5;Q++){let H=Q/5.5,K=W.clone().lerp(A,H);K.y+=Math.sin(H*Math.PI)*.35*J;let k=(1.15-Math.abs(H-.45)*.9)*J;for(let X of[-1,1]){let ee=K.clone().addScaledVector(G,X*k).addScaledVector(C,.35*J);ee.y-=.38*J,M.push({sPt:K,ePt:ee,r:.11*J,col:Q%2===0?1409085:2278750})}}}for(let Y=0;Y<4;Y++){let V=Y/4*Math.PI*2;S.push({x:W.x+Math.cos(V)*.34,y:W.y-.28,z:W.z+Math.sin(V)*.34})}if(j%3===0){let Y=N.x+N.side*3.2,V=N.z+1.8;d(Y,V,3.2)&&(E.push({x:Y,y:.2,z:V,sx:1.5,sy:.95,sz:1.3,col:9741240}),E.push({x:Y+1.1,y:0,z:V-.6,sx:.9,sy:.65,sz:.9,col:6583435}),E.push({x:Y-.8,y:.1,z:V+.9,sx:.75,sy:.55,sz:.8,col:13358561}))}}),y(x,m,g,(N,j)=>u(N,j.sPt,j.ePt,j.r)),y(x,m,w,(N,j)=>u(N,j.sPt,j.ePt,j.r)),y(x,new Le({color:4153874}),_,(N,j)=>u(N,j.sPt,j.ePt,j.r));let R=new Dt(1,1,4);R.scale(1,1,.22);let P=new Le({color:16777215}),O=new Te;y(R,P,M,(N,j,J,W)=>{u(N,j.sPt,j.ePt,j.r),W.setColorAt(J,O.setHex(j.col))});let L=new gt(.24,8,6);y(L,new Le({color:6044193}),S,(N,j)=>{N.position.set(j.x,j.y,j.z),N.rotation.set(0,0,0),N.scale.set(1,1.15,1)});let F=new nr(1,1);y(F,new Le({color:16777215}),E,(N,j,J,W)=>{N.position.set(j.x,j.y,j.z),N.rotation.set(.2,J*.7,.1),N.scale.set(j.sx,j.sy,j.sz),W.setColorAt(J,O.setHex(j.col))})}else if(i){let m=new Le({map:this._createBarkTexture("#3f2422")}),x=new Xe(.75,1,1,8),g=[],w=[],_=[],M=137,S=()=>(M=M*16807%2147483647,(M-1)/2147483646),E=[new I(-.95,.58,.36),new I(1.02,.65,-.26),new I(.24,.68,.96),new I(-.3,.72,-.92),new I(.08,.98,.08)];p.forEach((j,J)=>{let W=2.05+j.i%3*.18,$=j.x,Y=j.z;for(let C=0;C<4;C++){let A=C/4*Math.PI*2+.4;g.push({sPt:new I($+Math.cos(A)*.48*W,-.1,Y+Math.sin(A)*.48*W),ePt:new I($,.36*W,Y),r:.11*W})}let V=new I($-.05*W,.75*W,Y),B=new I($+.12*W,1.32*W,Y+.05*W);g.push({sPt:new I($,-.1,Y),ePt:V,r:.23*W}),g.push({sPt:V,ePt:B,r:.16*W});let Z=[];if(E.forEach((C,A)=>{let G=C.clone().normalize(),Q=(A===4?.78:1.06)*W,H=B.clone().addScaledVector(G,Q);g.push({sPt:B,ePt:H,r:.085*W}),Z.push(H);for(let K=0;K<3;K++){let k=B.clone().lerp(H,.55+K*.2),X=A*2.1+K*2.09,ee=new I(G.x*.7+Math.cos(X)*.55,.25+(K===1?.32:.08),G.z*.7+Math.sin(X)*.55).normalize(),re=k.clone().addScaledVector(ee,(.44+K%2*.14)*W);g.push({sPt:k,ePt:re,r:.036*W}),Z.push(re)}}),Z.forEach(C=>{for(let A=0;A<5;A++){let G=S()*Math.PI*2,Q=(.08+Math.pow(S(),.75)*.36)*W,H=(S()-.38)*.26*W,K=(.11+S()*.09)*W;w.push({x:C.x+Math.cos(G)*Q,y:C.y+H,z:C.z+Math.sin(G)*Q,sc:K,rx:S()*Math.PI,ry:S()*Math.PI,tone:S()})}}),J%3===0){let C=$-j.side*2.2,A=Y;d(C,A,2.6)&&_.push({x:C,z:A})}}),y(x,m,g,(j,J)=>u(j,J.sPt,J.ePt,J.r));let R=new pi(1,0),P=new Le({color:16777215}),O=new Te(16020150),L=new Te(16361684),F=new Te(16773623),N=new Te;if(y(R,P,w,(j,J,W,$)=>{j.position.set(J.x,J.y,J.z),j.rotation.set(J.rx,J.ry,0),j.scale.set(J.sc*1.25,J.sc*.78,J.sc*1.25),$.setColorAt(W,N.copy(J.tone<.33?O:J.tone<.72?L:F))}),_.length>0){let j=new Le({color:9741240});y(new be(.9,.35,.9),j,_,(J,W)=>{J.position.set(W.x,.05,W.z),J.rotation.set(0,0,0),J.scale.set(1,1,1)}),y(new Xe(.2,.28,1.35,6),j,_,(J,W)=>{J.position.set(W.x,.85,W.z),J.rotation.set(0,0,0),J.scale.set(1,1,1)}),y(new be(.55,.55,.55),new Ze({color:16707722}),_,(J,W)=>{J.position.set(W.x,1.75,W.z),J.rotation.set(0,0,0),J.scale.set(1,1,1)}),y(new Dt(.85,.5,4),j,_,(J,W)=>{J.position.set(W.x,2.25,W.z),J.rotation.set(0,Math.PI*.25,0),J.scale.set(1,1,1)})}}else if(s){let m=document.createElement("canvas");m.width=128,m.height=256;let x=m.getContext("2d");x.fillStyle="#111827",x.fillRect(0,0,128,256);for(let E=10;E<246;E+=16)for(let R=8;R<120;R+=18){let P=(R*7+E*13)%5!==0;x.fillStyle=P?(R+E)%3===0?"#bae6fd":"#fde68a":"#1f2937",x.fillRect(R,E,10,9)}let g=new zt(m);g.colorSpace=Je;let w=new Le({map:g,color:16777215}),_=new Le({color:1976635});y(new be(4.8,2.4,4.8),_,p,(E,R)=>{E.position.set(R.x,.8,R.z),E.rotation.set(0,0,0),E.scale.set(1,1,1)}),y(new be(3.8,13.5,3.8),w,p,(E,R)=>{let P=.75+R.i%4*.42;E.position.set(R.x,6.2*P+1,R.z),E.rotation.set(0,0,0),E.scale.set(1,P,1)}),y(new be(2.4,2.2,2.4),w,p,(E,R)=>{let P=.75+R.i%4*.42;E.position.set(R.x,13*P+2,R.z),E.rotation.set(0,0,0),E.scale.set(1,1,1)}),y(new Xe(.05,.18,3.2,6),new Ze({color:3718648}),p,(E,R)=>{let P=.75+R.i%4*.42;E.position.set(R.x,13*P+4.4,R.z),E.rotation.set(0,0,0),E.scale.set(1,1,1)});let M=p.filter(E=>d(E.x-E.side*2.4,E.z,2.4)),S=new Le({color:6583435});y(new Xe(.1,.14,5.2,6),S,M,(E,R)=>{E.position.set(R.x-R.side*2.4,2.3,R.z),E.rotation.set(0,0,0),E.scale.set(1,1,1)}),y(new be(1.1,.18,.35),new Ze({color:14742270}),M,(E,R)=>{E.position.set(R.x-R.side*2.9,4.9,R.z),E.rotation.set(0,0,0),E.scale.set(1,1,1)})}else if(a){let m=document.createElement("canvas");m.width=128,m.height=256;let x=m.getContext("2d");x.fillStyle="#f1f5f9",x.fillRect(0,0,128,256);for(let B=12;B<244;B+=20)for(let Z=10;Z<118;Z+=22)x.fillStyle=(Z+B)%3===0?"#38bdf8":"#60a5fa",x.fillRect(Z,B,13,12);let g=new zt(m);g.colorSpace=Je;let w=new Le({map:g,color:16777215}),_=p.filter((B,Z)=>Z%2===0),M=p.filter((B,Z)=>Z%2===1),S=[16708551,14742270,16698835,14482663,15857145],E=[15680580,3900150,16347926,1096065],R=new Te;y(new be(4.4,9,4.4),w,_,(B,Z,C,A)=>{let G=.7+Z.i%3*.45;B.position.set(Z.x,4.5*G-.1,Z.z),B.rotation.set(0,Z.yaw,0),B.scale.set(1,G,1),A.setColorAt(C,R.setHex(S[C%S.length]))}),y(new be(4.8,.7,4.8),new Le({color:16777215}),_,(B,Z,C,A)=>{let G=.7+Z.i%3*.45;B.position.set(Z.x,9*G+.25,Z.z),B.rotation.set(0,Z.yaw,0),B.scale.set(1,1,1),A.setColorAt(C,R.setHex(E[C%E.length]))});let P=new Le({color:7877903}),O=new Le({color:16777215});y(new Xe(.24,.36,2.8,7),P,M,(B,Z)=>{B.position.set(Z.x,1.3,Z.z),B.rotation.set(0,0,0),B.scale.set(1,1,1)});let L=[];M.forEach((B,Z)=>{L.push({x:B.x,y:3.3,z:B.z,r:1.55,col:Z%2===0?2278750:1483594}),L.push({x:B.x-.85,y:2.8,z:B.z+.45,r:1.1,col:4906624}),L.push({x:B.x+.85,y:2.9,z:B.z-.45,r:1.15,col:1409085})}),y(new pi(1,1),O,L,(B,Z,C,A)=>{B.position.set(Z.x,Z.y,Z.z),B.rotation.set(0,C*.6,0),B.scale.setScalar(Z.r),A.setColorAt(C,R.setHex(Z.col))});let F=[.04,.42,.56,.88],N=new Le({color:1409085}),j=new Le({color:1483594}),J=new Ze({color:16317180});F.forEach(B=>{let Z=Math.floor(B*e.sampleCount)%e.sampleCount,C=e.samples[Z],A=C.halfWidth*2+2.4,G=new tt;G.position.copy(C.point),G.rotation.y=Math.atan2(C.tangent.x,C.tangent.z);for(let k of[-1,1]){let X=new le(new Xe(.22,.26,7.2,8),N);X.position.set(k*(A*.5),3.6,0),G.add(X)}let Q=new le(new be(A+.6,.42,.42),N);Q.position.set(0,7,0),G.add(Q);let H=new le(new be(A*.58,1.9,.22),j);H.position.set(0,6.8,0),G.add(H);let K=new le(new be(A*.54,.16,.26),J);K.position.set(0,7.45,0),G.add(K),this.worldGroup.add(G)});let W=[];for(let B=0;B<e.sampleCount;B+=14){let Z=e.samples[B],C=Math.atan2(Z.tangent.x,Z.tangent.z);for(let A of[-1,1]){let G=Z.point.x+Z.normal.x*A*(Z.halfWidth+1.55),Q=Z.point.z+Z.normal.z*A*(Z.halfWidth+1.55);W.push({x:G,y:Z.point.y,z:Q,side:A,yaw:C,isYellow:(B/14+(A>0?1:0))%2===0})}}let $=new Le({color:1467700});y(new Xe(.11,.13,5.4,6),$,W,(B,Z)=>{B.position.set(Z.x,Z.y+2.7,Z.z),B.rotation.set(0,0,0),B.scale.set(1,1,1)});let Y=new Ze({color:16777215});y(new be(.08,2.3,.95),Y,W,(B,Z,C,A)=>{B.position.set(Z.x,Z.y+3.6,Z.z),B.rotation.set(0,Z.yaw,0),B.scale.set(1,1,1),A.setColorAt(C,R.setHex(Z.isYellow?16436245:9647082))});let V=W.filter((B,Z)=>Z%2===0);y(new be(1.5,.18,.18),new Le({color:6583435}),V,(B,Z)=>{B.position.set(Z.x,Z.y+5.3,Z.z),B.rotation.set(0,Z.yaw,0),B.scale.set(1,1,1)})}else if(o){let m=new Le({color:6045747}),x=new Le({color:16777215}),g=new Te,w=p.filter((S,E)=>E%3!==0),_=p.filter((S,E)=>E%3===0);y(new Xe(.24,.36,2.4,7),m,w,(S,E)=>{S.position.set(E.x,1.1,E.z),S.rotation.set(0,0,0),S.scale.set(1,1,1)});let M=[];w.forEach(S=>{M.push({x:S.x,y:2.7,z:S.z,r:2,h:2.4,col:1981023}),M.push({x:S.x,y:4.1,z:S.z,r:1.55,h:2.1,col:165063}),M.push({x:S.x,y:5.2,z:S.z,r:1.05,h:1.6,col:16317180})}),y(new Dt(1,1,8),x,M,(S,E,R,P)=>{S.position.set(E.x,E.y,E.z),S.rotation.set(0,R*.4,0),S.scale.set(E.r,E.h,E.r),P.setColorAt(R,g.setHex(E.col))}),y(new ir(2,0),new Le({color:8246268}),_,(S,E)=>{let R=1.1+E.i%3*.5;S.position.set(E.x,1.6*R,E.z),S.rotation.set(.1,E.i*.5,.1),S.scale.set(.9,R,.9)})}else if(c){let m=p.filter((w,_)=>_%4===0),x=p.filter((w,_)=>_%4!==0);y(new Dt(4.8,7.2,4),new Le({color:14251782}),m,(w,_)=>{let M=.9+_.i%3*.35;w.position.set(_.x,3.4*M,_.z),w.rotation.set(0,Math.PI*.25,0),w.scale.setScalar(M)});let g=new Le({color:1409085});y(new Xe(.32,.38,3.6,8),g,x,(w,_)=>{w.position.set(_.x,1.7,_.z),w.rotation.set(0,0,0),w.scale.set(1,1,1)}),y(new Xe(.22,.24,1.4,7),g,x,(w,_)=>{w.position.set(_.x+.55,2.3,_.z),w.rotation.set(0,0,-.45),w.scale.set(1,1,1)})}else if(l){let m=new Le({color:6045747}),x=new Le({color:16777215}),g=new Te;y(new Xe(.28,.42,3.4,7),m,p,(_,M)=>{_.position.set(M.x,1.6,M.z),_.rotation.set(0,0,0),_.scale.set(1,1,1)});let w=[];p.forEach((_,M)=>{w.push({x:_.x,y:4.1,z:_.z,r:1.85,col:M%2===0?1409085:1467700}),w.push({x:_.x-1,y:3.4,z:_.z+.6,r:1.35,col:2278750}),w.push({x:_.x+1,y:3.5,z:_.z-.5,r:1.3,col:4906624})}),y(new pi(1,1),x,w,(_,M,S,E)=>{_.position.set(M.x,M.y,M.z),_.rotation.set(0,S*.5,0),_.scale.setScalar(M.r),E.setColorAt(S,g.setHex(M.col))})}else if(h){let m=new be(5.2,2.5,2.4),x=new Le({color:16777215}),g=new Te,w=[15680580,3900150,16096779,1096065,6514417],_=[];p.forEach((M,S)=>{_.push({x:M.x,y:1.2,z:M.z,yaw:M.yaw,col:w[S%w.length]}),S%2===0&&_.push({x:M.x,y:3.7,z:M.z,yaw:M.yaw,col:w[(S+2)%w.length]})}),y(m,x,_,(M,S,E,R)=>{M.position.set(S.x,S.y,S.z),M.rotation.set(0,S.yaw,0),M.scale.set(1,1,1),R.setColorAt(E,g.setHex(S.col))})}else{let m=new nr(2.4,1),x=new Le({color:16777215}),g=new Te,w=[],_=[],M=[];p.forEach((R,P)=>{if(w.push({x:R.x,y:1,z:R.z,sx:1.1,sy:1.6+R.i%3*.65,sz:1,col:2696484}),d(R.x+1.4,R.z-1.1,2.8)&&w.push({x:R.x+1.4,y:.3,z:R.z-1.1,sx:.75,sy:.9,sz:.8,col:4472892}),P%2===1){let O=R.x-R.side*2,L=R.z+1.6;if(d(O,L,3)){let F=new I(O+.3,3.4,L);_.push({sPt:new I(O,-.2,L),ePt:F,r:.24}),_.push({sPt:F,ePt:new I(O-1.1,4.7,L+.7),r:.1}),_.push({sPt:F,ePt:new I(O+1.3,4.5,L-.6),r:.09})}}if(P%3===0){let O=R.x+R.side*4.2,L=R.z;d(O,L,4.6)&&M.push({x:O,z:L})}}),y(m,x,w,(R,P,O,L)=>{R.position.set(P.x,P.y,P.z),R.rotation.set(.15,O*.5,.1),R.scale.set(P.sx,P.sy,P.sz),L.setColorAt(O,g.setHex(P.col))});let S=new Xe(.7,1,1,7);y(S,new Le({color:1841431}),_,(R,P)=>u(R,P.sPt,P.ePt,P.r));let E=new jt(4,14);E.rotateX(-Math.PI/2),y(E,new Ze({color:15357964}),M,(R,P)=>{R.position.set(P.x,-.25,P.z),R.rotation.set(0,0,0),R.scale.set(1,1,1)})}}_createKartMesh(e){let t=Br(e.kartId||"formula",e.color);if(e.team==="red"||e.team==="blue"){let n=new Dr(1.15,1.42,24);n.rotateX(-Math.PI/2);let i=new Ze({color:e.team==="red"?15680580:3900150,transparent:!0,opacity:.72,side:sn}),s=new le(n,i);s.position.y=.04,t.root.add(s),t.teamRing=s}return this.worldGroup.add(t.root),t}syncAndRender(e,t,n,i,s){for(let a of e){let o=this.kartMeshes.get(a.id);o||(o=this._createKartMesh(a),this.kartMeshes.set(a.id,o)),o.root.position.set(a.pos.x,a.pos.y+.05,a.pos.z),o.root.rotation.order="YXZ",o.root.rotation.y=a.yaw,o.root.rotation.x=-(a.pitch||0),o.bodyGroup.rotation.y=a.slipAngle,o.bodyGroup.rotation.z=a.isDrifting?a.driftDir*-.09:a.steerInput*-.05;for(let l of o.wheels)l.isFront&&(l.pivot.rotation.y=-a.wheelSteer),l.wMesh.rotation.x=a.wheelSpin;let c=a.nitroTimer>0||a.miniTurboTimer>0||a.boostPadTimer>0;if(o.flameL.visible=c,o.flameR.visible=c,c){let l=a.nitroTimer>0&&a.isTeamNitro,h=(l?1.25:.85)+Math.sin(s*36)*.25;o.flameMat.color.setHex(l?959977:a.nitroTimer>0?3718648:16347926),o.flameL.scale.set(l?1.35:1,l?1.35:1,h),o.flameR.scale.set(l?1.35:1,l?1.35:1,h)}if(a.isDrifting&&a.grounded&&(Math.random()<.72&&this.spawnSkidPair(a),Math.random()<.7)){let l=a.driftCharge>.7?3718648:a.driftCharge>.3?16347926:16707722,h=new I(-Math.sin(a.yaw)*1.1,.25,-Math.cos(a.yaw)*1.1);this.spawnSpark(a.pos.clone().add(h),l)}o.shieldMesh.visible=a.shieldTimer>0,a.shieldTimer>0&&(o.shieldMesh.rotation.y+=i*2.2),o.bubbleMesh.visible=a.bubbleTimer>0,a.bubbleTimer>0?o.bodyGroup.position.y=Math.sin(s*8)*.22+.35:o.bodyGroup.position.y=0}for(let a of this.itemBoxMeshes)a.mesh.visible=a.data.active,a.data.active&&(a.mesh.rotation.y+=i*2.2,a.mesh.rotation.x+=i*1.1,a.mesh.position.y=a.data.pos.y+Math.sin(s*3.5+a.data.s*10)*.2);for(let a of this.sparkPool)a.life>0&&(a.life-=i,a.mesh.position.x+=a.vx*i,a.mesh.position.y+=a.vy*i,a.mesh.position.z+=a.vz*i,a.vy-=14*i,a.life<=0&&(a.mesh.visible=!1));for(let a of this.skidPool)a.life>0&&(a.life-=i,a.life<=0&&(a.mesh.visible=!1));if(this._syncDynamicEntities(n),t){let a=t.moveYaw!==void 0?t.moveYaw:t.yaw,o=t.yaw-a;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;let c=a+o*.32,l=Math.sin(c),h=Math.cos(c),d=7.4,p=3.6,f=new I(t.pos.x-l*d,t.pos.y+p,t.pos.z-h*d),v=new I(t.pos.x+l*6,t.pos.y+1.2,t.pos.z+h*6);this.camPos.lerp(f,Math.min(1,i*10)),this.camLook.lerp(v,Math.min(1,i*14)),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLook);let y=t.nitroTimer>0?74:t.miniTurboTimer>0||t.boostPadTimer>0?68:62;this.currentFov=ct.lerp(this.currentFov,y,Math.min(1,i*8)),Math.abs(this.camera.fov-this.currentFov)>.05&&(this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix())}this.renderer.render(this.scene,this.camera)}_syncDynamicEntities(e){if(!e)return;let t=new Set(e.hazards.map(i=>i.id));for(let[i,s]of this.hazardMeshes.entries())t.has(i)||(this.scene.remove(s),this.hazardMeshes.delete(i));for(let i of e.hazards)if(!this.hazardMeshes.has(i.id)){let s=new tt,a=new Le({color:16436245});for(let c=0;c<3;c++){let l=c/3*Math.PI*2,h=new le(new Dt(.18,.72,6),a);h.position.set(Math.cos(l)*.22,.16,Math.sin(l)*.22),h.rotation.z=-Math.cos(l)*.95,h.rotation.x=Math.sin(l)*.95,s.add(h)}let o=new le(new Xe(.06,.09,.28,6),new Le({color:7421714}));o.position.y=.42,s.add(o),s.position.copy(i.pos),this.scene.add(s),this.hazardMeshes.set(i.id,s)}let n=new Set(e.projectiles.map(i=>i.id));for(let[i,s]of this.projectileMeshes.entries())n.has(i)||(this.scene.remove(s),this.projectileMeshes.delete(i));for(let i of e.projectiles){let s=this.projectileMeshes.get(i.id);if(!s){let a=new tt,o=new le(new Xe(.24,.24,1.05,8),new Le({color:14870768}));o.rotation.x=Math.PI/2;let c=new le(new Dt(.26,.5,8),new Le({color:15680580}));c.rotation.x=Math.PI/2,c.position.z=.76;let l=new Le({color:15680580}),h=new le(new be(.75,.06,.35),l);h.position.z=-.35;let d=new le(new be(.06,.75,.35),l);d.position.z=-.35;let p=new le(new gt(.22,6,6),new Ze({color:16347926}));p.position.z=-.6,a.add(o,c,h,d,p),s=a,this.scene.add(s),this.projectileMeshes.set(i.id,s)}s.position.copy(i.pos),s.rotation.y=i.yaw}}};var Hd="https://playground-e67f0-default-rtdb.asia-southeast1.firebasedatabase.app";function Bd(){let r=[window.TOWER_RTDB_URL,window.firebaseConfig&&window.firebaseConfig.databaseURL,(()=>{try{return localStorage.getItem("tower_rtdb_url")||""}catch{return""}})(),Hd];for(let e of r)if(typeof e=="string"&&/^https:\/\/.+\.firebaseio\.com|^https:\/\/.+\.firebasedatabase\.app/i.test(e.trim()))return e.trim().replace(/\/+$/,"");return""}var ra=class{constructor(){this.rtdbUrl=Bd(),this.isRtdbReady=!!this.rtdbUrl,this.roomCode="",this.playerId="",this.isHost=!1,this.roomData=null,this.pollTimer=null,this.raceSyncTimer=null,this.racePollTimer=null,this.onRoomUpdate=null,this.onRemoteRaceUpdate=null,this._pushBusy=!1,this._pollBusy=!1,this.bc=null;try{typeof BroadcastChannel<"u"&&(this.bc=new BroadcastChannel("tower_kart_rooms_v1"),this.bc.onmessage=e=>{let t=e&&e.data;!t||!this.roomCode||t.roomCode!==this.roomCode||(t.type==="ROOM_STATE"&&t.roomData?(this.roomData=t.roomData,this.onRoomUpdate&&this.onRoomUpdate(this.roomData)):t.type==="RACE_STATE"&&this.onRemoteRaceUpdate&&this.onRemoteRaceUpdate({players:t.players||null,ai:t.ai||null}))})}catch{}}genRoomCode(){return String(Math.floor(1e5+Math.random()*9e5))}_syncClock(e){try{let t=e&&e.headers&&e.headers.get("date");if(t){let n=new Date(t).getTime();Number.isFinite(n)&&n>0&&(this.clockOffsetMs=Date.now()-n)}}catch{}}async _rtdbPut(e,t){if(!this.rtdbUrl)return null;let n=await fetch(`${this.rtdbUrl}/${e}.json`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(this._syncClock(n),!n.ok)throw new Error(`RTDB PUT ${n.status}`);return n.json()}async _rtdbPatch(e,t){if(!this.rtdbUrl)return null;let n=await fetch(`${this.rtdbUrl}/${e}.json`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(this._syncClock(n),!n.ok)throw new Error(`RTDB PATCH ${n.status}`);return n.json()}async _rtdbGet(e){if(!this.rtdbUrl)return null;let t=await fetch(`${this.rtdbUrl}/${e}.json`);return this._syncClock(t),t.ok?t.json():null}async createRoom({hostId:e,hostName:t,kartId:n="formula",trackId:i,mode:s,teamMode:a=!1,entryFee:o,aiCount:c=0}){this.cleanup();let l=this.genRoomCode();this.roomCode=l,this.playerId=e,this.isHost=!0;let h=Date.now();if(this.roomData={code:l,hostId:e,trackId:i,mode:s,teamMode:!!a,entryFee:o,status:"waiting",aiCount:c,createdAt:h,updatedAt:h,players:{[e]:{id:e,name:t,kartId:n,team:"red",ready:!0,isHost:!0,joinedAt:h}}},this.isRtdbReady)try{await this._rtdbPut(`kartRooms/${l}`,this.roomData),this._startPolling()}catch{this.isRtdbReady=!1}return this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData),this.roomData}async joinRoom(e,{playerId:t,playerName:n,kartId:i="formula"}){let s=String(e||"").trim();if(!/^\d{6}$/.test(s))return{ok:!1,error:"\u8ACB\u8F38\u5165 6 \u4F4D\u6578\u623F\u865F"};if(this.cleanup(),this.roomCode=s,this.playerId=t,this.isHost=!1,this.isRtdbReady)try{let o=await this._rtdbGet(`kartRooms/${s}`);if(!o||!o.code)return{ok:!1,error:"\u627E\u4E0D\u5230\u8A72\u623F\u9593\u6216\u5DF2\u7D50\u675F"};let c=o.players||{};if(!c[t]&&Object.keys(c).length>=10)return{ok:!1,error:"\u623F\u9593\u5DF2\u6EFF\uFF08\u4E0A\u9650 10 \u4EBA\uFF09"};let l=0,h=0;Object.values(c).forEach(v=>{v&&v.team==="blue"?h+=1:l+=1});let d=c[t]&&c[t].team||(l<=h?"red":"blue"),p=Date.now(),f={id:t,name:n,kartId:i,team:d,ready:!0,isHost:!1,joinedAt:p};return await this._rtdbPut(`kartRooms/${s}/players/${t}`,f),o.players=o.players||{},o.players[t]=f,this.roomData=o,this._startPolling(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData),{ok:!0,room:this.roomData}}catch{return{ok:!1,error:"\u9023\u7DDA\u5931\u6557\uFF0C\u5DF2\u5207\u63DB\u55AE\u4EBA AI \u6A21\u5F0F"}}let a=Date.now();return this.isHost=!0,this.roomData={code:s,hostId:t,trackId:"coral",mode:"speed",entryFee:0,status:"waiting",aiCount:0,createdAt:a,updatedAt:a,players:{[t]:{id:t,name:n,ready:!0,isHost:!0,joinedAt:a}}},this.onRoomUpdate&&this.onRoomUpdate(this.roomData),{ok:!0,room:this.roomData,fallbackSolo:!0}}async updateRoomConfig(e){if(this.roomData){if(Object.assign(this.roomData,e,{updatedAt:Date.now()}),this.isRtdbReady&&this.roomCode)try{await this._rtdbPatch(`kartRooms/${this.roomCode}`,e)}catch{}this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData)}}async updatePlayerKart(e){if(!(!this.roomData||!this.playerId)){if(this.roomData.players&&this.roomData.players[this.playerId]&&(this.roomData.players[this.playerId].kartId=e),this.isRtdbReady&&this.roomCode)try{await this._rtdbPatch(`kartRooms/${this.roomCode}/players/${this.playerId}`,{kartId:e})}catch{}this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData)}}async updatePlayerTeam(e){if(!this.roomData||!this.playerId)return;let t=e==="blue"?"blue":"red";if(this.roomData.players&&this.roomData.players[this.playerId]&&(this.roomData.players[this.playerId].team=t),this.isRtdbReady&&this.roomCode)try{await this._rtdbPatch(`kartRooms/${this.roomCode}/players/${this.playerId}`,{team:t})}catch{}this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData)}async fillAI(e=9){await this.updateRoomConfig({aiCount:Math.max(0,Math.min(9,e))})}async startRace(){if(this.isRtdbReady&&this.roomCode)try{await this._rtdbPut(`kartRooms/${this.roomCode}/raceState`,null),await this._rtdbPut(`kartRooms/${this.roomCode}/aiState`,null);let e=await this._rtdbPatch(`kartRooms/${this.roomCode}`,{status:"racing",startedAt:{".sv":"timestamp"},updatedAt:Date.now()});this.roomData&&(this.roomData.status="racing",this.roomData.startedAt=e&&typeof e.startedAt=="number"?e.startedAt:Date.now(),this.roomData.updatedAt=Date.now()),this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData);return}catch{}await this.updateRoomConfig({status:"racing",startedAt:Date.now()})}async resetRoomToWaiting(){this.stopRaceSync(),this.roomData&&await this.updateRoomConfig({status:"waiting"})}startRaceSync(e,t){if(this.stopRaceSync(),this.onRemoteRaceUpdate=t,!this.roomCode||!this.playerId)return;this._ssePlayers={},this._sseAi={};let n=!1,i=(c,l,h,d)=>{let p=String(l||"/").replace(/^\/+|\/+$/g,"");if(!p){d&&h&&typeof h=="object"?Object.assign(c,h):(Object.keys(c).forEach(y=>delete c[y]),h&&typeof h=="object"&&Object.assign(c,h));return}let f=p.split("/"),v=f[0];f.length===1?h===null?delete c[v]:d&&h&&typeof h=="object"&&c[v]&&typeof c[v]=="object"?Object.assign(c[v],h):c[v]=h:f.length>=2&&((!c[v]||typeof c[v]!="object")&&(c[v]={}),h===null?delete c[v][f[1]]:c[v][f[1]]=h)},s=(c,l,h)=>{if(typeof EventSource>"u"||!this.isRtdbReady)return null;try{let d=new EventSource(`${this.rtdbUrl}/kartRooms/${this.roomCode}/${c}.json`),p=(f,v)=>{try{let y=JSON.parse(f.data);if(!y||typeof y!="object")return;i(l,y.path,y.data,v),n=!0,this.onRemoteRaceUpdate&&this.onRemoteRaceUpdate(h?{players:null,ai:l}:{players:l,ai:null})}catch{}};return d.addEventListener("put",f=>p(f,!1)),d.addEventListener("patch",f=>p(f,!0)),d.onerror=()=>{n=!1},d}catch{return null}};this.isRtdbReady&&(this._raceEs=s("raceState",this._ssePlayers,!1),this.isHost||(this._aiEs=s("aiState",this._sseAi,!0)));let a=async()=>{if(!this.roomCode||!this.playerId||this._pushBusy)return;let c=e?e():null;if(c){if(this.bc)try{this.bc.postMessage({type:"RACE_STATE",roomCode:this.roomCode,players:{[this.playerId]:c.player},ai:this.isHost&&c.ai?c.ai:null})}catch{}if(this.isRtdbReady){this._pushBusy=!0;try{await this._rtdbPut(`kartRooms/${this.roomCode}/raceState/${this.playerId}`,c.player),this.isHost&&c.ai&&await this._rtdbPut(`kartRooms/${this.roomCode}/aiState`,c.ai)}catch{}finally{this._pushBusy=!1}}}},o=async()=>{if(!(!this.roomCode||!this.isRtdbReady||this._pollBusy||n)){this._pollBusy=!0;try{let[c,l]=await Promise.all([this._rtdbGet(`kartRooms/${this.roomCode}/raceState`),this.isHost?Promise.resolve(null):this._rtdbGet(`kartRooms/${this.roomCode}/aiState`)]);this.onRemoteRaceUpdate&&(c||l)&&this.onRemoteRaceUpdate({players:c||null,ai:l||null})}catch{}finally{this._pollBusy=!1}}};this.raceSyncTimer=setInterval(a,65),this.isRtdbReady&&(this.racePollTimer=setInterval(o,350))}stopRaceSync(){if(this._raceEs){try{this._raceEs.close()}catch{}this._raceEs=null}if(this._aiEs){try{this._aiEs.close()}catch{}this._aiEs=null}this.raceSyncTimer&&(clearInterval(this.raceSyncTimer),this.raceSyncTimer=null),this.racePollTimer&&(clearInterval(this.racePollTimer),this.racePollTimer=null),this.onRemoteRaceUpdate=null,this._pushBusy=!1,this._pollBusy=!1}async leaveRoom(){let e=this.roomCode,t=this.playerId;if(this.isRtdbReady&&e&&t)try{await this._rtdbPut(`kartRooms/${e}/players/${t}`,null)}catch{}this.cleanup()}leaveRoomBeacon(){let e=this.roomCode,t=this.playerId;if(this.isRtdbReady&&this.rtdbUrl&&e&&t)try{fetch(`${this.rtdbUrl}/kartRooms/${encodeURIComponent(e)}/players/${encodeURIComponent(t)}.json`,{method:"DELETE",keepalive:!0}).catch(()=>{})}catch{}this.cleanup()}_broadcastLocal(){if(this.bc&&this.roomData)try{this.bc.postMessage({type:"ROOM_STATE",roomCode:this.roomCode,roomData:this.roomData})}catch{}}_startPolling(){this.pollTimer&&clearInterval(this.pollTimer),!(!this.isRtdbReady||!this.roomCode)&&(this.pollTimer=setInterval(async()=>{if(this.roomCode)try{let e=await this._rtdbGet(`kartRooms/${this.roomCode}`);e&&(this.roomData=e,this.onRoomUpdate&&this.onRoomUpdate(this.roomData))}catch{}},700))}cleanup(){this.stopRaceSync(),this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null),this.roomCode="",this.playerId="",this.isHost=!1,this.roomData=null}};var Yo=class{constructor(){this.ctx=null;try{this.muted=localStorage.getItem("tower_kart_muted")==="1"}catch{this.muted=!1}}ensureCtx(){if(this.muted)return null;if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}setMuted(e){this.muted=!!e;try{localStorage.setItem("tower_kart_muted",this.muted?"1":"0")}catch{}}tone(e,t=.08,n="sine",i=.12,s=0,a=null){let o=this.ensureCtx();if(!o)return;let c=o.currentTime+s,l=o.createOscillator(),h=o.createGain();l.type=n,l.frequency.setValueAtTime(e,c),a!==null&&l.frequency.exponentialRampToValueAtTime(Math.max(20,a),c+t),h.gain.setValueAtTime(i,c),h.gain.exponentialRampToValueAtTime(.001,c+t),l.connect(h),h.connect(o.destination),l.start(c),l.stop(c+t+.02)}countdown(e=!1){e?this.tone(880,.28,"triangle",.18,0,1174):this.tone(440,.14,"sine",.14)}driftTick(){this.tone(240+Math.random()*80,.04,"sawtooth",.03)}miniTurbo(){this.tone(360,.18,"sawtooth",.12,0,720),this.tone(540,.14,"triangle",.1,.03,960)}nitro(){this.tone(280,.35,"sawtooth",.14,0,920),this.tone(420,.35,"triangle",.12,.04,1280)}boostPad(){this.tone(520,.2,"triangle",.14,0,1040)}itemPickup(){this.tone(587,.07,"sine",.12,0),this.tone(880,.12,"sine",.12,.06)}itemUse(){this.tone(660,.1,"triangle",.12,0,440)}hit(){this.tone(180,.25,"sawtooth",.16,0,65)}shieldBlock(){this.tone(740,.12,"sine",.14,0,1100)}lap(){this.tone(523,.1,"triangle",.14,0),this.tone(659,.1,"triangle",.14,.08),this.tone(784,.18,"triangle",.16,.16)}finish(e=1){e===1?[523,659,784,1046].forEach((t,n)=>{this.tone(t,.22,"triangle",.15,n*.09)}):[440,523,659].forEach((t,n)=>{this.tone(t,.18,"sine",.12,n*.1)})}},at=new Yo;(function(){"use strict";function r(b,T=""){try{return localStorage.getItem(b)||T}catch{return T}}function e(b,T){try{localStorage.setItem(b,T)}catch{}}function t(){let b=new Date;return`${String(b.getHours()).padStart(2,"0")}:${String(b.getMinutes()).padStart(2,"0")}`}function n(b){let T=Math.max(0,Math.floor(b)),U=Math.floor(T/6e4),z=Math.floor(T%6e4/1e3),q=Math.floor(T%1e3/10);return`${String(U).padStart(2,"0")}:${String(z).padStart(2,"0")}.${String(q).padStart(2,"0")}`}function i(b){return b===1?"1st":b===2?"2nd":b===3?"3rd":`${b}th`}let s={id:r("tower_guest_id","")||`guest_${Math.random().toString(36).slice(2,8)}`,towerPlayerId:r("tower_active_auth_id",""),isAuthenticated:!1,nickname:"\u9B3C\u5CF6\u8ECA\u624B",coins:500,logs:[],ownedKarts:["formula"]};e("tower_guest_id",s.id);function a(){return s.towerPlayerId?`tower_profile_mirror_v1_${s.towerPlayerId}`:`tower_guest_mirror_v1_${s.id}`}function o(b){let T=Nt(b);return T.price<=0?!0:Array.isArray(s.ownedKarts)&&s.ownedKarts.includes(T.id)}function c(b){let T=new Set(["formula"]);Array.isArray(b)&&b.forEach(U=>{typeof U=="string"&&U.startsWith("kart_")&&T.add(U.slice(5))}),s.ownedKarts=Array.from(T)}function l(){try{let b=r(a(),"");if(b){let T=JSON.parse(b);T.nickname&&(s.nickname=String(T.nickname).slice(0,12)),Number.isFinite(Number(T.coins))&&(s.coins=Math.max(0,Math.round(Number(T.coins)))),Array.isArray(T.logs)&&(s.logs=T.logs.slice(0,30)),Array.isArray(T.ownedKarts)&&(s.ownedKarts=Array.from(new Set(["formula",...T.ownedKarts])))}}catch{}O(),ae()}function h(){e(a(),JSON.stringify({nickname:s.nickname,coins:s.coins,logs:s.logs.slice(0,30),ownedKarts:s.ownedKarts}))}function d(b=!0){h(),O();try{window.parent&&window.parent!==window&&window.parent.postMessage({type:"TOWER_CHILD_PROFILE_SYNC",coins:s.coins,nickname:s.nickname,logs:s.logs,persistCloud:b,fromAuth:s.isAuthenticated,expectedPlayerId:s.towerPlayerId||""},"*")}catch{}}function p(b,T){let U=Math.max(0,Math.round(Number(s.coins)||0)),z=Math.max(0,Math.round(U+(Number(b)||0))),q=z-U;q&&(s.coins=z,s.logs.unshift({floor:"5F",reason:T,delta:q,time:t()}),s.logs=s.logs.slice(0,30),h(),O(),f({type:"TOWER_SYNC_COINS",delta:q,coins:s.coins,floor:"5F",reason:T||"\u9B3C\u5CF6\u5361\u4E01\u8ECA\u7D50\u7B97",fromAuth:!!s.isAuthenticated,expectedPlayerId:s.towerPlayerId||""}))}function f(b){try{if(window.parent&&window.parent!==window)return window.parent.postMessage(b,"*"),!0}catch{}return!1}function v(b="lobby",T="",U=0){f({type:"TOWER_CHILD_PRESENCE_UPDATE",floor:"5F",gameName:"\u9B3C\u5CF6\u5361\u4E01\u8ECA",status:b,roomCode:T,entryFee:U})}let y=10,u={view:"lobby",trackId:"coral",mode:"speed",teamMode:!1,kartId:Nt(r("tower_kart_selected_id","formula")).id,entryFee:0,aiCount:0,autoMiniTurbo:r("tower_kart_auto_mt","0")==="1"},m=new ra,x=null,g=null,w=0,_=0,M={left:!1,right:!1,touchSteer:0,drift:!1,brake:!1};function S(){if(M.touchSteer!==0)return M.touchSteer;let b=0;return M.left&&(b-=1),M.right&&(b+=1),b}let E=b=>document.getElementById(b),R=null;function P(b){let T=E("kartToast");T&&(T.textContent=b,T.classList.add("show"),R&&clearTimeout(R),R=setTimeout(()=>T.classList.remove("show"),2e3))}function O(){let b=E("lobbyCoinValue"),T=E("lobbyNickValue");b&&(b.textContent=String(s.coins)),T&&(T.textContent=s.nickname||"\u9B3C\u5CF6\u8ECA\u624B")}function L(){let b=E("rtdbStatusBadge");b&&(m.isRtdbReady?(b.textContent="\u{1F310} \u96F2\u7AEF\u9023\u7DDA\u623F\u9593\u5C31\u7DD2",b.className="rtdb-badge online"):(b.textContent="\u{1F916} \u55AE\u4EBA / AI \u6A21\u5F0F\uFF08RTDB \u672A\u8A2D\u5B9A\uFF09",b.className="rtdb-badge fallback"))}let F={kart:"kartPickerModal",track:"trackPickerModal",mode:"modePickerModal",bet:"betPickerModal",join:"joinRoomModal"};function N(){let b=Nt(u.kartId),T=Vn[u.trackId]||Vn.coral;E("summaryKartName")&&(E("summaryKartName").textContent=`${b.icon} ${b.name}`),E("summaryTrackName")&&(E("summaryTrackName").textContent=T.name),E("summaryModeName")&&(u.teamMode?E("summaryModeName").textContent=u.mode==="item"?"\u{1F6E1}\uFE0F\u{1F381} \u7D44\u968A\u9053\u5177":"\u{1F534}\u{1F535} \u7D44\u968A\u7AF6\u901F":E("summaryModeName").textContent=u.mode==="item"?"\u{1F381} \u500B\u4EBA\u9053\u5177":"\u{1F3C1} \u500B\u4EBA\u7AF6\u901F"),E("summaryFeeName")&&(E("summaryFeeName").textContent=u.entryFee>0?`\u{1FA99} ${u.entryFee}`:"\u514D\u8CBB\u7DF4\u8ECA")}function j(b){if((b==="track"||b==="mode"||b==="bet")&&m.roomData&&!m.isHost){P("\u26A0\uFE0F \u50C5\u623F\u4E3B\u53EF\u8ABF\u6574\u8CFD\u9053\u3001\u6A21\u5F0F\u8207\u8CED\u91D1");return}let T=F[b];if(!T)return;let U=E(T);U&&(U.classList.add("open"),b==="track"&&requestAnimationFrame(()=>qn()))}function J(b){if(!b){Object.values(F).forEach(U=>E(U)?.classList.remove("open"));return}let T=F[b];T&&E(T)?.classList.remove("open")}function W(){document.querySelectorAll("[data-track]").forEach(T=>{T.classList.toggle("active",T.getAttribute("data-track")===u.trackId)}),document.querySelectorAll("[data-mode]").forEach(T=>{let U=T.getAttribute("data-mode"),z=T.getAttribute("data-team")==="true";T.classList.toggle("active",U===u.mode&&z===u.teamMode)});let b=[0,50,200].includes(u.entryFee);document.querySelectorAll("[data-fee]").forEach(T=>{let U=T.getAttribute("data-fee");U==="custom"?(T.classList.toggle("active",!b),T.textContent=b?"\u270F\uFE0F \u81EA\u8A02":`\u270F\uFE0F \u81EA\u8A02 (${u.entryFee}\u{1FA99})`):T.classList.toggle("active",Number(U)===u.entryFee)})}let $=new Map,Y=null,V=null,B=null;function Z(b,T,U){let z=Nt(b),q=T!==void 0?T:z.color,ie=U!==void 0?U:z.accent,de=`${z.id}_${q}_${ie}`;if($.has(de))return $.get(de);try{if(!Y){let me=document.createElement("canvas");me.width=240,me.height=144,Y=new kn({canvas:me,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),Y.setPixelRatio(1),Y.setSize(240,144,!1),Y.setClearColor(0,0),V=new hi,V.add(new Nr(16777215,.98));let ge=new mn(14742270,1.5);ge.position.set(4,7,5),V.add(ge);let Se=new mn(3718648,.9);Se.position.set(-5,3,-4),V.add(Se),B=new _t(34,240/144,.1,40),B.position.set(0,1.45,3.55),B.lookAt(0,.45,0)}let se=Br(z.id,q,ie),fe=se&&se.root?se.root:se;fe.rotation.y=Math.PI*.25,V.add(fe),Y.clear(),Y.render(V,B);let he=Y.domElement.toDataURL("image/png");return V.remove(fe),$.set(de,he),he}catch{return $.set(de,""),""}}function C(b,T,U){let z=Z(b.id,T,U);return z?`<img class="paddock-kart-img" src="${z}" alt="${Ke(b.name)}" />`:`<span class="paddock-kart-ico">${b.icon}</span>`}function A(){if(!m.roomData){E("roomCodeDisplay")&&(E("roomCodeDisplay").textContent="------"),E("roomCountBadge")&&(E("roomCountBadge").textContent="\u958B\u623F\u4E2D..."),N();return}let b=m.roomData;b.trackId&&Vn[b.trackId]&&(u.trackId=b.trackId),b.mode&&(u.mode=b.mode==="item"?"item":"speed"),b.teamMode!==void 0&&(u.teamMode=!!b.teamMode),b.entryFee!==void 0&&(u.entryFee=Number(b.entryFee)||0),b.aiCount!==void 0&&(u.aiCount=Math.max(0,Math.min(y-1,Number(b.aiCount)||0))),W(),N(),E("roomCodeDisplay")&&(E("roomCodeDisplay").textContent=b.code);let T=s.towerPlayerId||s.id,U=E("roomPlayersList"),z=Object.values(b.players||{}).sort((He,Re)=>{let Ie=Number(He.joinedAt||0)-Number(Re.joinedAt||0);return Ie!==0?Ie:String(He.id||"").localeCompare(String(Re.id||""))}),q=Math.max(0,Math.min(y-z.length,Number(b.aiCount)||0)),ie=Math.min(y,z.length+q),de=E("roomCountBadge");de&&(de.textContent=u.teamMode?`\u7D05\u85CD\u7D44\u968A \xB7 \u771F\u4EBA ${z.length} \xB7 AI ${q} \xB7 \u9EDE\u81EA\u5DF1\u5E2D\u4F4D\u63DB\u968A`:`\u771F\u4EBA ${z.length} \xB7 AI ${q} \xB7 \u5171 ${ie}/${y} \u5E2D`);let se=0,fe=0,he=z.slice(0,y).map((He,Re)=>{let Ie=He.team==="blue"?"blue":He.team==="red"||Re%2===0?"red":"blue";return Ie==="blue"?fe+=1:se+=1,Ie}),me=1,ge=z.slice(0,y).map((He,Re)=>{let Ie=Nt(He.kartId||"formula"),Ye=String(He.id)===String(T),qe=he[Re],De=u.teamMode?` team-${qe}`:"",Pe=u.teamMode?`<span class="slot-tag team-${qe}">${qe==="red"?"\u{1F534} \u7D05\u968A":"\u{1F535} \u85CD\u968A"}</span>`:He.isHost?'<span class="slot-tag host">\u{1F451} \u623F\u4E3B</span>':'<span class="slot-tag ready">\u2705 \u5C31\u7DD2</span>',Be=u.teamMode&&Ye?' onclick="KartApp.toggleMyTeam()" style="cursor:pointer;" title="\u9EDE\u64CA\u5207\u63DB\u7D05/\u85CD\u968A"':"";return`
        <div class="paddock-card player${Ye?" is-me":""}${De}"${Be}>
          <div class="paddock-top">
            <span class="seat-num">P${me++}</span>
            ${Pe}
          </div>
          <div class="paddock-kart">
            ${C(Ie)}
            <span class="paddock-kart-name">${Ie.name}</span>
          </div>
          <div class="paddock-driver">${Ye?"\u2B50 ":""}${Ke(He.name||"\u9B3C\u5CF6\u8ECA\u624B")}</div>
        </div>
      `}).join("");for(let He=0;He<q;He++){let Re=_i[He%_i.length],Ie=Nt(Re.kartId),Ye="red";se<=fe?(Ye="red",se+=1):(Ye="blue",fe+=1);let qe=u.teamMode?` team-${Ye}`:"",De=u.teamMode?`<span class="slot-tag team-${Ye}">${Ye==="red"?"\u{1F534} \u7D05\u968AAI":"\u{1F535} \u85CD\u968AAI"}</span>`:'<span class="slot-tag ai">\u{1F916} AI</span>';ge+=`
        <div class="paddock-card ai${qe}">
          <div class="paddock-top">
            <span class="seat-num">P${me++}</span>
            ${De}
          </div>
          <div class="paddock-kart">
            ${C(Ie,Re.color,Re.accent)}
            <span class="paddock-kart-name">${Ie.name}</span>
          </div>
          <div class="paddock-driver">${Ke(Re.name)}</div>
        </div>
      `}for(;me<=y;)ge+=`
        <button type="button" class="paddock-card empty" onclick="KartApp.openInviteModal()">
          <span class="seat-num">P${me++}</span>
          <span>\uFF0B \u9080\u8ACB\u5CF6\u53CB</span>
        </button>
      `;U.innerHTML=ge;let Se=E("btnFillAI"),we=E("btnStartRoomRace"),Ve=E("roomGuestWaitHint");Se&&(Se.style.display=m.isHost?"":"none"),we&&(we.style.display=m.isHost?"":"none"),Ve&&(Ve.style.display=m.isHost?"none":"")}m.onRoomUpdate=b=>{A();let T=Number(b&&b.startedAt)||0;b&&b.status==="racing"&&u.view!=="race"&&T>_&&(_=T,qt({trackId:b.trackId||u.trackId,mode:b.mode||u.mode,teamMode:!!b.teamMode,entryFee:Number(b.entryFee)||0,aiCount:Number(b.aiCount)||0,roomCode:b.code,startedAt:T}))};function G(){m.roomData&&m.isHost&&m.updateRoomConfig({trackId:u.trackId,mode:u.mode,teamMode:u.teamMode,entryFee:u.entryFee,aiCount:u.aiCount})}function Q(b){u.trackId=Vn[b]?b:"coral",W(),N(),G(),J("track")}function H(b,T=!1){u.mode=b==="item"?"item":"speed",u.teamMode=!!T,W(),N(),G(),J("mode")}function K(){if(!u.teamMode||!m.roomData)return;let b=s.towerPlayerId||s.id,T=m.roomData.players&&m.roomData.players[b],z=(T&&T.team==="blue"?"blue":"red")==="red"?"blue":"red";m.updatePlayerTeam(z),P(z==="red"?"\u{1F534} \u5DF2\u5207\u63DB\u81F3\u7D05\u968A":"\u{1F535} \u5DF2\u5207\u63DB\u81F3\u85CD\u968A")}function k(b){let T=Math.max(0,Math.round(Number(b)||0));return T>0&&s.coins<T?(P(`\u26A0\uFE0F \u7A7A\u5CF6\u91D1\u5E63\u4E0D\u8DB3\uFF08\u9700\u8981 ${T} \u{1FA99}\uFF0C\u76EE\u524D ${s.coins} \u{1FA99}\uFF09`),!1):(u.entryFee=T,W(),N(),G(),!0)}function X(){if(m.roomData&&!m.isHost){P("\u26A0\uFE0F \u50C5\u623F\u4E3B\u53EF\u8ABF\u6574\u8CFD\u9053\u3001\u6A21\u5F0F\u8207\u8CED\u91D1");return}let b=E("customFeeModal"),T=E("customFeeInput");T&&(T.value=u.entryFee>0?String(u.entryFee):"100",setTimeout(()=>T.focus(),60)),b&&b.classList.add("open")}function ee(){let b=E("customFeeInput"),T=Number(b?.value);if(!Number.isFinite(T)||T<0||!Number.isInteger(T)){P("\u26A0\uFE0F \u8ACB\u8F38\u5165\u6709\u6548\u7684\u6574\u6578\u91D1\u984D\uFF080 \u4EE5\u4E0A\uFF09");return}k(T)&&(E("customFeeModal")?.classList.remove("open"),J("bet"),P(`\u{1FA99} \u5DF2\u8A2D\u5B9A\u81EA\u8A02\u5E95\u6CE8\uFF1A${T} \u{1FA99}`))}function re(b){u.aiCount=Math.max(0,Math.min(y-1,Number(b)||0)),W(),N(),G()}function ae(){o(u.kartId)||(u.kartId="formula",e("tower_kart_selected_id","formula")),document.querySelectorAll("[data-kart]").forEach(b=>{let T=b.getAttribute("data-kart"),U=Nt(T),z=o(T),q=z&&T===u.kartId;b.classList.toggle("active",q),b.classList.toggle("locked",!z);let ie=b.querySelector(".kart-price-badge");ie||(ie=document.createElement("div"),ie.className="kart-price-badge",b.appendChild(ie)),z?q?(ie.textContent="\u2705 \u99D5\u99DB\u4E2D",ie.className="kart-price-badge equipped"):(ie.textContent="\u5DF2\u64C1\u6709",ie.className="kart-price-badge owned"):(ie.textContent=`\u{1F512} \u{1F4B0}${U.price.toLocaleString()}`,ie.className="kart-price-badge locked")}),cr(u.kartId)}function D(b){let T=Nt(b);if(!o(T.id)){if(s.coins<T.price){P(`\u26A0\uFE0F \u7A7A\u5CF6\u91D1\u5E63\u4E0D\u8DB3\uFF08\u89E3\u9396\u300C${T.name}\u300D\u9700\u8981 \u{1F4B0}${T.price.toLocaleString()}\uFF0C\u76EE\u524D \u{1F4B0}${s.coins.toLocaleString()}\uFF09`);return}if(!window.confirm(`\u662F\u5426\u82B1\u8CBB \u{1F4B0}${T.price.toLocaleString()} \u8CFC\u8CB7\u300C${T.icon} ${T.name}\u300D\uFF1F`))return;!!(window.parent&&window.parent!==window)?(window.parent.postMessage({type:"TOWER_UNLOCK_KART",kartId:T.id,price:T.price,name:T.name},"*"),s.coins=Math.max(0,s.coins-T.price),s.ownedKarts=Array.from(new Set([...s.ownedKarts,T.id])),u.kartId=T.id,e("tower_kart_selected_id",u.kartId),h(),O(),ae(),N(),m.roomData&&m.updatePlayerKart(u.kartId),P(`\u{1F389} \u5DF2\u8CFC\u8CB7\u4E26\u88DD\u5099\u300C${T.icon} ${T.name}\u300D\uFF01`)):(p(-T.price,`\u8CFC\u8CB7\u5361\u4E01\u8ECA\uFF1A${T.name}`),s.ownedKarts=Array.from(new Set([...s.ownedKarts,T.id])),u.kartId=T.id,e("tower_kart_selected_id",u.kartId),h(),ae(),N(),m.roomData&&m.updatePlayerKart(u.kartId),P(`\u{1F389} \u5DF2\u8CFC\u8CB7\u4E26\u88DD\u5099\u300C${T.icon} ${T.name}\u300D\uFF01`)),J("kart");return}u.kartId=T.id,e("tower_kart_selected_id",u.kartId),ae(),N(),m.roomData&&m.updatePlayerKart(u.kartId),J("kart")}function ce(b){return b>0&&s.coins<b?(P(`\u26A0\uFE0F \u7A7A\u5CF6\u91D1\u5E63\u4E0D\u8DB3\uFF08\u8CFD\u9053\u5E95\u6CE8\u9700\u8981 ${b} \u{1FA99}\uFF0C\u76EE\u524D ${s.coins} \u{1FA99}\uFF09`),!1):!0}function te(){if(!o(u.kartId)){P("\u26A0\uFE0F \u8ACB\u5148\u89E3\u9396\u6216\u9078\u64C7\u5DF2\u64C1\u6709\u7684\u8ECA\u8F1B\uFF01");return}ce(u.entryFee)&&qt({trackId:u.trackId,mode:u.mode,teamMode:u.teamMode,entryFee:u.entryFee,aiCount:u.aiCount})}let ne=null;async function pe(b=!1){if(!o(u.kartId))if(b)u.kartId="starter";else{P("\u26A0\uFE0F \u8ACB\u5148\u89E3\u9396\u6216\u9078\u64C7\u5DF2\u64C1\u6709\u7684\u8ECA\u8F1B\uFF01");return}if(!ce(u.entryFee))if(b)u.entryFee=0;else return;m.roomData&&await m.leaveRoom();let T=s.towerPlayerId||s.id;await m.createRoom({hostId:T,hostName:s.nickname||"\u9B3C\u5CF6\u8ECA\u624B",kartId:u.kartId,trackId:u.trackId,mode:u.mode,teamMode:u.teamMode,entryFee:u.entryFee,aiCount:u.aiCount}),v("waiting",m.roomCode,u.entryFee),b||P(`\u{1F388} \u5DF2\u958B\u555F\u6D6E\u7A7A\u5CF6\u8CFD\u9053\u623F ${m.roomCode}`)}async function ve(){return m.roomData||ne||(ne=pe(!0).finally(()=>{ne=null})),ne}async function _e(b){let T=String(b||E("joinCodeInput")?.value||"").trim();if(!T)return;u.view==="race"&&bi(),m.roomCode&&m.roomCode!==T&&await m.leaveRoom();let U=s.towerPlayerId||s.id,z=await m.joinRoom(T,{playerId:U,playerName:s.nickname||"\u9B3C\u5CF6\u8ECA\u624B",kartId:u.kartId});if(!z.ok){P(`\u26A0\uFE0F ${z.error}`);return}J("join"),E("joinCodeInput")&&(E("joinCodeInput").value=""),z.fallbackSolo?P(`\u{1F916} \u5DF2\u958B\u555F\u672C\u6A5F AI \u7DF4\u8ECA\u623F ${T}`):P(`\u{1F388} \u5DF2\u767B\u5CF6\u52A0\u5165\u8CFD\u9053\u623F ${T}`)}async function Me(){await m.leaveRoom(),A(),v("lobby","",0)}function Ue(){let b=m.roomCode||E("roomCodeDisplay")?.textContent||"";if(!(!b||b==="000000"))try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(b);else{let T=document.createElement("textarea");T.value=b,document.body.appendChild(T),T.select(),document.execCommand("copy"),T.remove()}P(`\u{1F4CB} \u5DF2\u8907\u88FD\u623F\u865F ${b}\uFF01\u5FEB\u50B3\u7D66\u597D\u53CB\u5427`)}catch{P(`\u{1F388} \u623F\u865F\uFF1A${b}`)}}let xe=[],Ee=new Map,Oe=null;function Ke(b){return String(b??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ce(){if(window.TowerInviteDm){window.TowerInviteDm.open({floor:"5F",gameName:"\u9B3C\u5CF6\u5361\u4E01\u8ECA",shortName:"\u5361\u4E01\u8ECA",roomCode:m.roomCode||"",entryFee:Number(m.roomData?.entryFee)||0,isAuthenticated:!!s.isAuthenticated,playerId:s.towerPlayerId||s.id||"",friends:xe||[],onToast:z=>P(z),onCopyCode:z=>Ue(z),onOpenAuth:()=>f({type:"TOWER_OPEN_AUTH"}),onJoinRoom:z=>_e(z)});return}let b=E("inviteModal"),T=E("kartInviteFriendsContainer"),U=E("kartInviteRoomCode");if(U&&(U.textContent=m.roomCode||"------"),b&&b.classList.add("open"),!!T){if(!s.isAuthenticated){T.innerHTML=`
        <div style="font-size:0.84rem;color:#fde68a;background:rgba(245,158,11,0.14);border:1px solid rgba(251,191,36,0.4);border-radius:12px;padding:12px;line-height:1.55;">
          <p style="margin:0 0 8px;">\u{1F512} \u767B\u5165\u300C\u7A7A\u5CF6\u901A\u884C\u8B49\u300D\u5F8C\uFF0C\u5373\u53EF\u76F4\u63A5\u5411\u7DDA\u4E0A\u5CF6\u53CB\u767C\u9001\u300C\u{1F388} \u79D2\u767B\u5CF6\u300D\u5373\u6642\u5C0D\u6230\u9080\u8ACB\uFF01</p>
          <p style="margin:0;color:#cbd5e1;font-size:0.78rem;">\uFF08\u65C5\u4EBA\u8A2A\u5BA2\u4ECD\u53EF\u9EDE\u4E0A\u65B9\u300C\u{1F4CB} \u8907\u88FD\u623F\u865F\u300D\u50B3\u7D66\u670B\u53CB\u8F38\u5165\u52A0\u5165\uFF09</p>
        </div>`;return}T.innerHTML='<div style="font-size:0.84rem;color:#94a3b8;text-align:center;padding:14px;">\u8F09\u5165\u7A7A\u5CF6\u597D\u53CB\u4E2D...</div>',f({type:"TOWER_REQUEST_FRIENDS_STATUS"})||(T.innerHTML='<div style="font-size:0.84rem;color:#cbd5e1;text-align:center;padding:14px;">\u8ACB\u5F9E\u300C\u{1F388} \u7A7A\u5CF6\u4E16\u754C\u300D\u9032\u5165\u9B3C\u5CF6\u5361\u4E01\u8ECA\u4EE5\u8B80\u53D6\u7A7A\u5CF6\u597D\u53CB\u5217\u8868\uFF0C\u6216\u76F4\u63A5\u8907\u88FD\u4E0A\u65B9 6 \u78BC\u623F\u865F\u50B3\u7D66\u670B\u53CB\uFF01</div>')}}function je(){E("inviteModal")?.classList.remove("open")}function ze(){let b=E("kartInviteFriendsContainer");if(!b||!s.isAuthenticated)return;if(!xe.length){b.innerHTML='<div style="font-size:0.84rem;color:#cbd5e1;text-align:center;padding:14px;">\u76EE\u524D\u5C1A\u7121\u7A7A\u5CF6\u597D\u53CB\uFF01\u53EF\u56DE\u300C\u{1F388} \u7A7A\u5CF6\u5EE3\u5834 \u2192 \u{1F465} \u597D\u53CB\u300D\u65B0\u589E\u3002</div>';return}let T=Date.now(),U=xe.slice().sort((de,se)=>{let fe=de.presence&&de.presence.status!=="offline"&&T-Number(de.presence.updatedAt||0)<75e3;return(se.presence&&se.presence.status!=="offline"&&T-Number(se.presence.updatedAt||0)<75e3?1:0)-(fe?1:0)}),z=!1,q=`
      <div style="display:flex;align-items:center;justify-content:space-between;font-size:0.74rem;color:#94a3b8;padding:0 2px 4px;">
        <span>\u9EDE\u64CA\u300C\u{1F388} \u9080\u8ACB\u767B\u5CF6\u300D\uFF0C\u5C0D\u65B9\u756B\u9762\u5C07\u7ACB\u5373\u98C4\u51FA\u901A\u77E5</span>
        <button type="button" style="border:none;background:transparent;color:#38bdf8;font-weight:800;font-size:0.76rem;cursor:pointer;" onclick="KartApp.openInviteModal()">\u{1F504} \u91CD\u65B0\u6574\u7406</button>
      </div>`,ie=U.map(de=>{let se=String(de.accountId||"").trim(),fe=de.nickname||se,he=de.presence||{},me=!!(he&&he.status!=="offline"&&he.updatedAt&&T-Number(he.updatedAt)<75e3),ge=me&&he.status==="waiting"&&String(he.roomCode||"")===String(m.roomCode||""),Se=he.floor==="5F"?"\u9B3C\u5CF6\u5361\u4E01\u8ECA":he.floor==="4F"?"\u6578\u7368\u53E4\u5CF6":he.floor==="3F"?"\u9F8D\u9580\u7A7A\u5CF6":he.floor==="2F"?"\u62C9\u5BC6\u6D6E\u7A7A\u5CF6":he.floor==="1F"?"\u6C42\u751F\u71DF\u5730":"\u7A7A\u5CF6\u5EE3\u5834",we=me?ge?`\u{1F7E2} \u5DF2\u5728\u672C\u8CFD\u9053\u623F (${m.roomCode})`:he.status==="playing"?`\u{1F3AE} ${Se} \u5C0D\u6230\u9032\u884C\u4E2D`:he.status==="waiting"&&he.roomCode?`\u{1F7E2} ${Se} \u7B49\u5F85\u5BA4 (\u623F\u865F ${he.roomCode})`:`\u{1F7E2} \u6F2B\u904A\u65BC ${he.gameName==="\u904A\u6232\u4E16\u754C\u5927\u6A13"?"\u7A7A\u5CF6\u5EE3\u5834":he.gameName||Se}`:"\u26AB \u96E2\u7DDA\uFF08\u4ECD\u53EF\u634E\u51FA\u9080\u8ACB\uFF09",Ve=`${m.roomCode}_${se}`,He=Number(Ee.get(Ve)||0),Re=He>0?8e3-(T-He):0,Ie=Re>0,Ye=He>0;Ie&&(z=!0);let qe="";return ge?qe='<button type="button" class="btn-secondary btn-xs" disabled>\u{1F3DD}\uFE0F \u540C\u623F\u4E2D</button>':Ie?qe=`<button type="button" class="btn-secondary btn-xs" style="color:#34d399;border-color:rgba(52,211,153,0.45);" disabled>\u2705 \u5DF2\u9001\u51FA (${Math.ceil(Re/1e3)}s)</button>`:Ye?qe=`<button type="button" class="btn-invite btn-xs" style="background:linear-gradient(135deg,#f59e0b,#eab308);color:#1e293b;" onclick="KartApp.inviteFriend('${Ke(se)}', '${Ke(fe)}')">\u{1F501} \u518D\u6B21\u53EC\u559A</button>`:qe=`<button type="button" class="btn-invite btn-xs" onclick="KartApp.inviteFriend('${Ke(se)}', '${Ke(fe)}')">\u{1F388} \u9080\u8ACB\u767B\u5CF6</button>`,`
        <div class="friend-invite-row">
          <div style="min-width:0;">
            <div style="font-weight:800;font-size:0.86rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ke(fe)} <small style="color:#94a3b8;">(${Ke(se)})</small></div>
            <div style="font-size:0.74rem;color:${me?"#6ee7b7":"#94a3b8"};">${Ke(we)}</div>
          </div>
          ${qe}
        </div>
      `}).join("");b.innerHTML=q+ie,z&&!Oe&&(Oe=setTimeout(()=>{Oe=null,E("inviteModal")?.classList.contains("open")&&ze()},1e3))}function xi(b,T){if(!m.roomCode)return;let U=`${m.roomCode}_${b}`,z=Number(Ee.get(U)||0),q=z>0;z>0&&Date.now()-z<8e3||(Ee.set(U,Date.now()),ze(),f({type:"TOWER_SEND_ROOM_INVITE",targetId:b,floor:"5F",gameName:"\u9B3C\u5CF6\u5361\u4E01\u8ECA",roomCode:m.roomCode,entryFee:Number(m.roomData?.entryFee)||0}),P(q?`\u{1F501} \u5DF2\u518D\u6B21\u53EC\u559A\u300C${T}\u300D\u964D\u843D\u623F\u865F ${m.roomCode}\uFF01`:`\u{1F388} \u5DF2\u53EC\u559A\u300C${T}\u300D\u964D\u843D\u623F\u865F ${m.roomCode}\uFF01`))}function qt({trackId:b,mode:T,teamMode:U=!1,entryFee:z,aiCount:q,roomCode:ie="",startedAt:de=0}){if(z>0){if(!ce(z))return;p(-z,`\u9B3C\u5CF6\u5361\u4E01\u8ECA\u5831\u540D\u8CBB (${Vn[b]?.name||b})`)}Si=!1,jn(),at.ensureCtx(),u.view="race",E("lobbyView").classList.remove("active"),E("raceView").classList.add("active"),E("finishModal").classList.remove("open"),E("settingsModal").classList.remove("open"),v("playing",ie,z);let se=E("kartCanvas");x||(x=new ia(se),window.addEventListener("resize",()=>x&&x.resize())),x.resize();let fe=Vo(b);x.buildTrackScene(fe,T);let he=s.towerPlayerId||s.id,me=ie&&m.roomData&&m.roomData.players?Object.values(m.roomData.players).sort((Pe,Be)=>{let ot=Number(Pe.joinedAt||0)-Number(Be.joinedAt||0);return ot!==0?ot:String(Pe.id||"").localeCompare(String(Be.id||""))}):null,ge=[],Se=null,we=0,Ve=0;if(me&&me.length>0){let Pe=me.slice(0,y),Be=Math.max(0,Math.min(y-Pe.length,Number(q)||0)),ot=Math.min(y,Pe.length+Be);Pe.forEach((yt,Ne)=>{let We=String(yt.id)===String(he),xt=Nt(We?o(u.kartId)?u.kartId:"formula":yt.kartId||"formula"),Ft=fe.getStartTransform(Ne,ot),yn=null;U&&(yn=yt.team==="blue"?"blue":yt.team==="red"||Ne%2===0?"red":"blue",yn==="blue"?Ve+=1:we+=1);let It=Or({id:We?he:String(yt.id),name:yt.name||"\u9B3C\u5CF6\u8ECA\u624B",kartId:xt.id,isPlayer:We,isAI:!1,color:xt.color,accentColor:xt.accent,startTransform:Ft,skill:1,mode:T,team:yn});It.isRemote=!We,It.isRemote?(It._netPos=It.pos.clone(),It._netYaw=It.yaw,It._netSteer=0):Se=It,ge.push(It)});for(let yt=0;yt<Be;yt++){let Ne=_i[yt%_i.length],We=fe.getStartTransform(Pe.length+yt,ot),xt=null;U&&(we<=Ve?(xt="red",we+=1):(xt="blue",Ve+=1));let Ft=Or({id:Ne.id,name:Ne.name,kartId:Ne.kartId,isPlayer:!1,isAI:!0,color:Ne.color,accentColor:Ne.accent,startTransform:We,skill:Ne.skill,mode:T,team:xt});Ft._laneOffset=Ne.lane,Ft._netPos=Ft.pos.clone(),Ft._netYaw=Ft.yaw,ge.push(Ft)}}if(!Se){let Pe=Math.max(0,Math.min(y-1,Number(q)||0)),Be=1+Pe,ot=Nt(o(u.kartId)?u.kartId:"formula"),yt=fe.getStartTransform(0,Be),Ne=U?"red":null;U&&(we+=1),Se=Or({id:"player",name:s.nickname||"\u9B3C\u5CF6\u8ECA\u624B",kartId:ot.id,isPlayer:!0,isAI:!1,color:ot.color,accentColor:ot.accent,startTransform:yt,skill:1,mode:T,team:Ne}),ge.push(Se);for(let We=0;We<Pe;We++){let xt=_i[We%_i.length],Ft=fe.getStartTransform(We+1,Be),yn=null;U&&(we<=Ve?(yn="red",we+=1):(yn="blue",Ve+=1));let It=Or({id:xt.id,name:xt.name,kartId:xt.kartId,isPlayer:!1,isAI:!0,color:xt.color,accentColor:xt.accent,startTransform:Ft,skill:xt.skill,mode:T,team:yn});It._laneOffset=xt.lane,ge.push(It)}}let He=Zc(),Re=Date.now()-(m.clockOffsetMs||0),Ie=ie&&de>0?de+4e3:0,Ye=Ie>0?Math.max(.5,(Ie-Re)/1e3):3.2;if(g={track:fe,mode:T,teamMode:!!U,teamGauge:{red:0,blue:0},entryFee:z,roomCode:ie,goAt:Ie,karts:ge,playerKart:Se,itemMgr:He,hasRemoteAi:!1,countdown:Ye,lastBeep:Math.ceil(Ye)+1,started:!1,finished:!1,elapsedMs:0,lastFrameMs:performance.now(),sparkAudioCd:0},ie&&m.roomCode){let Pe=Be=>({x:Math.round(Be.pos.x*100)/100,y:Math.round(Be.pos.y*100)/100,z:Math.round(Be.pos.z*100)/100,yaw:Math.round(Be.yaw*1e3)/1e3,spd:Math.round(Be.speed*100)/100,str:Math.round(Be.wheelSteer*100)/100,drf:Be.isDrifting?Be.driftDir||1:0,nt:Math.round((Be.nitroTimer||0)*100)/100,itn:Be.isTeamNitro?1:0,sp:Math.round((Be.spinTimer||0)*100)/100,sh:Math.round((Be.shieldTimer||0)*100)/100,bb:Math.round((Be.bubbleTimer||0)*100)/100,lap:Be.lap,prog:Math.round((Be.totalProgress||0)*1e3)/1e3,fin:Be.finished?1:0,ft:Math.round(Be.finishTimeMs||0),t:Date.now()});m.startRaceSync(()=>{if(!g||u.view!=="race")return null;let Be={};if(m.isHost)for(let ot of g.karts)ot.isAI&&(Be[ot.id]=Pe(ot));return{player:Pe(g.playerKart),ai:m.isHost&&Object.keys(Be).length>0?Be:null}},({players:Be,ai:ot})=>{if(!g||u.view!=="race")return;let yt=(Ne,We)=>{We&&(Ne._netPos&&Ne._netPos.set(Number(We.x)||0,Number(We.y)||0,Number(We.z)||0),Ne._netYaw=Number(We.yaw)||0,Ne._netSteer=Number(We.str)||0,Ne.speed=Number(We.spd)||0,Ne.isDrifting=!!We.drf,Ne.driftDir=Number(We.drf)||0,Ne.nitroTimer=Number(We.nt)||0,Ne.isTeamNitro=!!We.itn,Ne.spinTimer=Number(We.sp)||0,Ne.shieldTimer=Number(We.sh)||0,Ne.bubbleTimer=Number(We.bb)||0,Ne.lap=Number(We.lap)||1,Ne.totalProgress=Number(We.prog)||0,Ne.finished=!!We.fin,Ne.finishTimeMs=Number(We.ft)||0,Ne._netLastRxAt=performance.now(),Ne._hasNetData=!0)};if(Be)for(let Ne of g.karts)Ne.isRemote&&Be[Ne.id]&&yt(Ne,Be[Ne.id]);if(ot&&!m.isHost){let Ne=!1;for(let We of g.karts)We.isAI&&ot[We.id]&&(yt(We,ot[We.id]),Ne=!0);Ne&&(g.hasRemoteAi=!0)}})}else m.stopRaceSync();let qe=Math.sin(Se.yaw),De=Math.cos(Se.yaw);x.camPos.set(Se.pos.x-qe*8,Se.pos.y+4,Se.pos.z-De*8),x.camLook.set(Se.pos.x+qe*5,Se.pos.y+1,Se.pos.z+De*5),oe(T,U),w&&cancelAnimationFrame(w),w=requestAnimationFrame(on)}function an(b,T,U){if(b==="teamDriftCharge"&&g&&g.teamMode&&g.mode==="speed"&&T&&T.team){let z=T.team;if(g.teamGauge[z]=(g.teamGauge[z]||0)+(Number(U)||0),g.teamGauge[z]>=100){g.teamGauge[z]-=100;for(let q of g.karts){if(q.team!==z)continue;q.nitroQueue||(q.nitroQueue=[]);let ie=q.nitroQueue.indexOf("normal");ie!==-1?q.nitroQueue[ie]="team":q.nitroQueue.length<2?q.nitroQueue.push("team"):q.nitroQueue[0]="team",q.nitroSlots=q.nitroQueue.length}g.playerKart&&g.playerKart.team===z&&(at.itemPickup(),P("\u{1F499} \u7D44\u968A\u96C6\u6C23\u5B8C\u6210\uFF01\u7372\u5F97\u85CD\u6C23 N2O\uFF01"))}return}if(!(!T||!T.isPlayer))if(b==="miniTurbo")at.miniTurbo(),P("\u26A1 \u5C0F\u5674\u767C\u52D5\uFF01");else if(b==="miniTurboReady")P("\u26A1 \u9EDE\u64CA\u5C0F\u5674\u52A0\u901F\uFF01");else if(b==="nitroEarned")at.itemPickup(),P("\u{1F525} \u7372\u5F97\u6C2E\u6C23\uFF01");else if(b==="nitro")at.nitro();else if(b==="boostPad")at.boostPad();else if(b==="itemPickup"){at.itemPickup();let z=jo[U];z&&P(`${z.icon} \u7372\u5F97 ${z.name}`)}else b==="shield"?(at.shieldBlock(),P("\u{1F6E1}\uFE0F \u8B77\u76FE\u958B\u555F\uFF01")):b==="shieldBlock"?(at.shieldBlock(),P("\u{1F6E1}\uFE0F \u8B77\u76FE\u64CB\u4E0B\u653B\u64CA\uFF01")):b==="hit"?(at.hit(),P("\u{1F4A5} \u906D\u5230\u653B\u64CA\u6253\u6ED1\uFF01")):b==="bubbleHit"?(at.hit(),P("\u{1FAE7} \u88AB\u6C34\u6CE1\u56F0\u4F4F\u4E86\uFF01")):b==="lap"?(at.lap(),P(`\u{1F3C1} \u9032\u5165\u7B2C ${T.lap} \u5708\uFF01`)):b==="finish"&&Rt()}function wt(b,T){if(b.finished&&T.finished){let U=Number(b.finishTimeMs)||1/0,z=Number(T.finishTimeMs)||1/0;if(U!==z)return U-z}return b.finished!==T.finished?b.finished?-1:1:T.totalProgress-b.totalProgress}function Rt(){if(!g||g.finished)return;g.finished=!0;let b=[...g.karts].sort(wt);b.forEach((we,Ve)=>{we.rank=Ve+1});let T=g.playerKart.rank;at.finish(T);let U=g.entryFee,z=g.karts.length,q=U*z,ie=0,de=0,se=we=>U>0?we===1?ie:we===2?de:0:we===1?30:we===2?15:we===3?10:5;U>0&&(de=Math.floor(q*.3),ie=q-de);let fe=se(T);fe>0&&p(fe,`\u9B3C\u5CF6\u5361\u4E01\u8ECA\u7B2C ${T} \u540D\u734E\u52F5`);let he=E("finishTitle"),me=E("finishSubtitle"),ge=E("finishRankList");if(g.teamMode){let we=[10,8,6,5,4,3,2,1,0,0],Ve=0,He=0;b.forEach((qe,De)=>{let Pe=we[De]||0;qe.team==="blue"?He+=Pe:Ve+=Pe});let Re=Ve===He?b[0]?.team||"red":Ve>He?"red":"blue",Ye=(g.playerKart.team||"red")===Re;he.textContent=Re==="red"?"\u{1F3C6} \u7D05\u968A\u52DD\u5229\uFF01":"\u{1F3C6} \u85CD\u968A\u52DD\u5229\uFF01",me.textContent=`\u7D05\u968A ${Ve} \u5206 vs \u85CD\u968A ${He} \u5206 \xB7 ${Ye?"\u4F60\u6240\u5C6C\u968A\u4F0D\u7372\u52DD\uFF01":"\u518D\u63A5\u518D\u53B2\uFF01"}`+(fe>0?` \xB7 \u500B\u4EBA\u734E\u52F5 +${fe} \u{1FA99}`:"")}else he.textContent=T===1?"\u{1F3C6} \u51A0\u8ECD\u885D\u7DDA\uFF01":`\u{1F3C1} \u7B2C ${T} \u540D\u5B8C\u8CFD\uFF01`,U>0?me.textContent=`\u7E3D\u5F69\u6C60 ${q} \u{1FA99}\uFF0870% \u51A0\u8ECD +${ie} / 30% \u4E9E\u8ECD +${de}\uFF09`+(fe>0?` \xB7 \u4F60\u7372\u5F97 +${fe} \u{1FA99}`:""):me.textContent=fe>0?`\u55AE\u4EBA\u7DF4\u8ECA / AI \u8CFD\u734E\u52F5 +${fe} \u{1FA99}`:"\u518D\u63A5\u518D\u53B2\uFF0C\u4E0B\u6B21\u596A\u51A0\uFF01";ge.innerHTML=b.map((we,Ve)=>{let He=Ve+1,Re=we.finished?n(we.finishTimeMs):"\u7AF6\u901F\u4E2D",Ie=se(He),Ye=Ie>0?`<span class="f-prize">+${Ie} \u{1FA99}</span>`:"",qe=Nt(we.kartId),De=g.teamMode&&we.team?`<span class="slot-tag team-${we.team}">${we.team==="red"?"\u7D05":"\u85CD"}</span> `:"";return`
        <div class="finish-row ${we.isPlayer?"me":""}">
          <span class="f-rank">${i(He)}</span>
          <span class="f-name">${De}${we.isPlayer?"\u2B50 ":""}${qe.icon} ${we.name}</span>
          ${Ye}
          <span class="f-time">${Re}</span>
        </div>
      `}).join("");let Se=document.querySelector("#finishModal .btn-primary-race");if(Se){let we=!!(g.roomCode&&m.roomData&&!m.isHost);Se.textContent=we?"\u{1F3E0} \u56DE\u623F\u7B49\u623F\u4E3B":"\u{1F504} \u518D\u4F86\u4E00\u5C40"}E("finishModal").classList.add("open"),v("lobby","",0)}function on(b){if(u.view!=="race"||!g)return;let T=Math.min(.05,Math.max(.001,(b-g.lastFrameMs)/1e3));g.lastFrameMs=b;let U=g,z=E("countdownOverlay"),q=m&&m.roomData&&m.roomData.players?Object.keys(m.roomData.players).length:1;if((!U.roomCode||q<=1)&&E("settingsModal")?.classList.contains("open")){U.lastTs=b,w=requestAnimationFrame(on);return}if(U.started)U.finished||(U.elapsedMs+=T*1e3);else{if(U.goAt>0){let me=Date.now()-(m.clockOffsetMs||0);U.countdown=(U.goAt-me)/1e3}else U.countdown-=T;let he=Math.ceil(U.countdown);he>0&&he<U.lastBeep&&(U.lastBeep=he,at.countdown(!1)),U.countdown<=0?(U.started=!0,at.countdown(!0),z&&(z.textContent="GO!",setTimeout(()=>z.classList.remove("show"),550))):z&&(z.textContent=String(Math.max(1,he)),z.classList.add("show"))}let ie=U.playerKart;ie.steerInput=S(),ie.driftHeld=M.drift,ie.brakeHeld=M.brake,ie.isDrifting&&U.started&&(U.sparkAudioCd-=T,U.sparkAudioCd<=0&&(U.sparkAudioCd=.14,at.driftTick()));let de=Math.min(1,T*11),se=Math.min(1,T*13);for(let he of U.karts){if(he.isRemote||he.isAI&&U.roomCode&&!m.isHost&&U.hasRemoteAi){if(he._hasNetData&&he._netPos){let me=b-(he._netLastRxAt||b);U.started&&me<380&&Math.abs(he.speed)>.2&&(he._netPos.x+=Math.sin(he._netYaw||0)*he.speed*T,he._netPos.z+=Math.cos(he._netYaw||0)*he.speed*T),he.pos.distanceToSquared(he._netPos)>324?he.pos.copy(he._netPos):he.pos.lerp(he._netPos,de);let ge=(he._netYaw||0)-he.yaw;for(;ge>Math.PI;)ge-=Math.PI*2;for(;ge<-Math.PI;)ge+=Math.PI*2;he.yaw+=ge*se,he.wheelSpin+=he.speed*T*1.4,he.wheelSteer+=((he._netSteer||0)-he.wheelSteer)*se}continue}he.isAI&&U.started&&Jc(he,U.track,U.itemMgr,U.karts,T,an),qc(he,U.track,T,{autoMiniTurbo:u.autoMiniTurbo,raceStarted:U.started,totalLaps:U.track.cfg.laps,elapsedMs:U.elapsedMs,onEvent:an})}Yc(U.karts),U.mode==="item"&&U.started&&($c(U.track,U.karts,T,an),Kc(U.itemMgr,U.karts,T,an)),[...U.karts].sort(wt).forEach((he,me)=>{he.rank=me+1}),x.syncAndRender(U.karts,ie,U.itemMgr,T,b/1e3),Mi(U),Xn(U),w=requestAnimationFrame(on)}function oe(b,T=!1){let U=E("nitroGaugeWrap");U&&(U.style.display=b==="speed"?"flex":"none");let z=E("teamNitroWrap");z&&(z.style.display=b==="speed"&&T?"flex":"none")}function Mi(b){let T=b.playerKart;if(E("hudRank").textContent=`${i(T.rank)} / ${b.karts.length}`,E("hudLap").textContent=`LAP ${T.lap}/${b.track.cfg.laps}`,E("hudTimer").textContent=n(b.elapsedMs),E("hudSpeed").textContent=`${Math.round(Math.abs(T.speed)*4.6)} km/h`,b.mode==="speed"&&(E("nitroGaugeFill").style.width=`${Math.min(100,Math.round(T.nitroGauge))}%`,b.teamMode&&T.team)){let ie=E("teamNitroFill");ie&&(ie.style.width=`${Math.min(100,Math.round(b.teamGauge[T.team]||0))}%`)}let U=E("btnMiniTurbo");if(U){let ie=T.miniTurboWindow>0;U.classList.toggle("ready",ie),U.disabled=!ie}let z='<svg class="n2o-icon-svg" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="n2oBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ef4444"/><stop offset="55%" stop-color="#dc2626"/><stop offset="100%" stop-color="#1d4ed8"/></linearGradient></defs><rect x="19" y="4" width="10" height="5" rx="2" fill="#e2e8f0"/><rect x="21" y="8" width="6" height="4" fill="#94a3b8"/><rect x="10" y="11" width="28" height="32" rx="9" fill="url(#n2oBody)" stroke="#38bdf8" stroke-width="2.2"/><path d="M13 17h22" stroke="rgba(255,255,255,0.45)" stroke-width="2" stroke-linecap="round"/><text x="24" y="31" text-anchor="middle" fill="#ffffff" font-family="Arial Black,Impact,sans-serif" font-weight="900" font-size="13" letter-spacing="-0.5">N<tspan dy="2" font-size="9">2</tspan><tspan dy="-2">O</tspan></text></svg>',q='<svg class="n2o-icon-svg" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="n2oTeamBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="55%" stop-color="#2563eb"/><stop offset="100%" stop-color="#1e3a8a"/></linearGradient></defs><rect x="19" y="4" width="10" height="5" rx="2" fill="#bae6fd"/><rect x="21" y="8" width="6" height="4" fill="#7dd3fc"/><rect x="10" y="11" width="28" height="32" rx="9" fill="url(#n2oTeamBody)" stroke="#bae6fd" stroke-width="2.4"/><path d="M13 17h22" stroke="rgba(255,255,255,0.65)" stroke-width="2.2" stroke-linecap="round"/><text x="24" y="29" text-anchor="middle" fill="#ffffff" font-family="Arial Black,Impact,sans-serif" font-weight="900" font-size="11.5" letter-spacing="-0.5">N<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O</tspan></text><text x="24" y="39" text-anchor="middle" fill="#bae6fd" font-family="Arial,sans-serif" font-weight="900" font-size="6.5" letter-spacing="0.5">TEAM</text></svg>';for(let ie=0;ie<2;ie++){let de=E(`actionSlot${ie}`);if(de)if(b.mode==="speed"){let se=T.nitroQueue||[],fe=ie<se.length||ie<T.nitroSlots,he=se[ie]||"normal",me=fe&&he==="team";if(fe){let ge=me?"n2o_team":"n2o";de.dataset.slotKind!==ge&&(de.innerHTML=me?q:z,de.dataset.slotKind=ge)}else de.dataset.slotKind!=="empty"&&(de.textContent="\u2014",de.dataset.slotKind="empty");de.classList.toggle("has-item",fe),de.classList.toggle("has-nitro",fe),de.classList.toggle("has-team-nitro",me)}else{let se=T.itemSlots[ie],fe=se?jo[se]:null;de.dataset.slotKind=se||"empty",de.textContent=fe?fe.icon:"\u2014",de.classList.toggle("has-item",!!fe),de.classList.remove("has-nitro","has-team-nitro")}}}function Xn(b){let T=E("minimapCanvas");if(!T)return;let U=T.getContext("2d"),z=T.width,q=T.height;U.clearRect(0,0,z,q);let ie=b.track.bounds,de=Math.min((z-14)/ie.spanX,(q-14)/ie.spanZ),se=(z-ie.spanX*de)*.5,fe=(q-ie.spanZ*de)*.5,he=ge=>se+(ge-ie.minX)*de,me=ge=>fe+(ge-ie.minZ)*de;U.beginPath(),b.track.samples.forEach((ge,Se)=>{if(Se%4!==0)return;let we=he(ge.point.x),Ve=me(ge.point.z);Se===0?U.moveTo(we,Ve):U.lineTo(we,Ve)}),U.closePath(),U.strokeStyle="rgba(255,255,255,0.45)",U.lineWidth=4,U.stroke();for(let ge of b.karts){let Se=he(ge.pos.x),we=me(ge.pos.z);U.beginPath(),U.arc(Se,we,ge.isPlayer?4.2:3,0,Math.PI*2),U.fillStyle=ge.isPlayer?"#38bdf8":"#f43f5e",U.fill(),ge.isPlayer&&(U.strokeStyle="#ffffff",U.lineWidth=1.5,U.stroke())}}function ht(b=0){if(!g||!g.started||g.finished)return;let T=g.playerKart;if(g.mode==="speed"){if(T.nitroSlots>0||T.nitroQueue&&T.nitroQueue.length>0){let U=T.nitroQueue&&T.nitroQueue.length>0?T.nitroQueue.shift():"normal";T.nitroSlots=T.nitroQueue?T.nitroQueue.length:Math.max(0,T.nitroSlots-1),ar(T,U),at.nitro(),P(U==="team"?"\u{1F499} \u85CD\u6C23 N2O \u52A0\u901F\uFF01":"\u{1F525} \u6C2E\u6C23\u52A0\u901F\uFF01")}}else Qs(g.itemMgr,T,g.karts,b,an)}function or(){!g||!g.started||Xo(g.playerKart)&&(at.miniTurbo(),P("\u26A1 \u5C0F\u5674\u767C\u52D5\uFF01"))}function lr(){!g||!g.started||(jc(g.playerKart,g.track),P("\u{1F504} \u5DF2\u5FA9\u4F4D\u81F3\u8CFD\u9053"))}function bi(){w&&cancelAnimationFrame(w),w=0,m.stopRaceSync(),g=null,u.view="lobby",E("finishModal").classList.remove("open"),E("settingsModal").classList.remove("open"),E("raceView").classList.remove("active"),E("lobbyView").classList.add("active"),m.roomData&&m.isHost?(m.resetRoomToWaiting().catch(()=>{}),v("waiting",m.roomCode,u.entryFee)):m.roomData?v("waiting",m.roomCode,u.entryFee):ve(),A(),N()}function zr(){m.leaveRoomBeacon();try{if(window.parent&&window.parent!==window){window.parent.postMessage({type:"TOWER_EXIT_GAME",targetFloor:"5F"},"*");return}}catch{}window.location.href="../index.html"}window.addEventListener("pagehide",()=>m.leaveRoomBeacon());function Fr(){window.addEventListener("keydown",se=>{u.view==="race"&&(se.code==="ArrowLeft"||se.code==="KeyA"?M.left=!0:se.code==="ArrowRight"||se.code==="KeyD"?M.right=!0:se.code==="ShiftLeft"||se.code==="ShiftRight"?M.drift=!0:se.code==="ArrowDown"||se.code==="KeyS"?M.brake=!0:se.code==="Space"?(se.preventDefault(),g&&g.playerKart.miniTurboWindow>0?or():ht(0)):se.code==="KeyR"&&lr())}),window.addEventListener("keyup",se=>{se.code==="ArrowLeft"||se.code==="KeyA"?M.left=!1:se.code==="ArrowRight"||se.code==="KeyD"?M.right=!1:se.code==="ShiftLeft"||se.code==="ShiftRight"?M.drift=!1:(se.code==="ArrowDown"||se.code==="KeyS")&&(M.brake=!1)});let b=E("steerPad"),T=E("btnSteerLeft"),U=E("btnSteerRight"),z=null,q=se=>{if(!b)return;let fe=b.getBoundingClientRect(),he=fe.left+fe.width*.5,me=se<he?-1:1;M.touchSteer=me,T&&T.classList.toggle("pressed",me===-1),U&&U.classList.toggle("pressed",me===1)},ie=()=>{z=null,M.touchSteer=0,T&&T.classList.remove("pressed"),U&&U.classList.remove("pressed")};b&&(b.addEventListener("pointerdown",se=>{se.preventDefault(),z=se.pointerId;try{b.setPointerCapture(se.pointerId)}catch{}q(se.clientX)}),b.addEventListener("pointermove",se=>{z===se.pointerId&&(se.preventDefault(),q(se.clientX))}),b.addEventListener("pointerup",se=>{z===se.pointerId&&ie()}),b.addEventListener("pointercancel",ie));let de=(se,fe,he)=>{if(!se)return;se.addEventListener("pointerdown",ge=>{ge.preventDefault(),se.classList.add("pressed"),fe()});let me=()=>{se.classList.remove("pressed"),he()};se.addEventListener("pointerup",me),se.addEventListener("pointercancel",me),se.addEventListener("pointerleave",me)};de(E("btnDrift"),()=>{M.drift=!0},()=>{M.drift=!1}),de(E("btnBrake"),()=>{M.brake=!0},()=>{M.brake=!1}),E("btnMiniTurbo")?.addEventListener("pointerdown",se=>{se.preventDefault(),or()}),E("btnResetKart")?.addEventListener("pointerdown",se=>{se.preventDefault(),lr()}),E("actionSlot0")?.addEventListener("pointerdown",se=>{se.preventDefault(),ht(0)}),E("actionSlot1")?.addEventListener("pointerdown",se=>{se.preventDefault(),ht(1)})}window.addEventListener("message",b=>{let T=b&&b.data;!T||typeof T!="object"||(T.type==="TOWER_SESSION_SNAPSHOT"?(T.rtdbUrl&&typeof T.rtdbUrl=="string"&&(window.TOWER_RTDB_URL=T.rtdbUrl,m.rtdbUrl=T.rtdbUrl.trim().replace(/\/+$/,""),m.isRtdbReady=!!m.rtdbUrl,L()),T.guestId&&(s.id=T.guestId,e("tower_guest_id",T.guestId)),s.isAuthenticated=!!(T.isAuthenticated&&T.playerId),s.towerPlayerId=s.isAuthenticated?String(T.playerId):"",e("tower_active_auth_id",s.towerPlayerId),T.playerData&&typeof T.playerData=="object"?(T.playerData.nickname&&(s.nickname=String(T.playerData.nickname).slice(0,12)),Number.isFinite(Number(T.playerData.coins))&&(s.coins=Math.max(0,Math.round(Number(T.playerData.coins)))),Array.isArray(T.playerData.logs)&&(s.logs=T.playerData.logs.slice(0,30)),Array.isArray(T.playerData.ownedItems)&&c(T.playerData.ownedItems),h()):l(),O(),ae(),N(),u.view==="lobby"&&!m.roomData?ve():v(u.view==="race"?"playing":"waiting",m.roomCode,u.entryFee)):T.type==="TOWER_KART_UNLOCKED"?T.ok&&T.kartId&&(s.ownedKarts=Array.from(new Set([...s.ownedKarts,T.kartId])),h(),ae()):T.type==="TOWER_JOIN_ROOM"&&/^\d{6}$/.test(String(T.roomCode||"").trim())?_e(T.roomCode):T.type==="TOWER_FRIENDS_STATUS"?(xe=Array.isArray(T.friends)?T.friends:[],ze()):T.type==="TOWER_INVITE_SENT"&&(T.ok||P("\u26A0\uFE0F \u767C\u9001\u9080\u8ACB\u5931\u6557\uFF0C\u8ACB\u78BA\u8A8D\u5DF2\u767B\u5165\u7A7A\u5CF6\u901A\u884C\u8B49")))}),window.KartApp={openPicker:j,closePicker:J,selectTrack:Q,selectMode:H,toggleMyTeam:K,selectFee:k,openCustomFeeModal:X,confirmCustomFee:ee,selectAiCount:re,selectKart:D,startQuickRace:te,createRoom:pe,joinRoom:()=>_e(),fillAI:()=>{let b=m.roomData?.players?Object.keys(m.roomData.players).length:1,T=Math.max(0,y-b);m.fillAI(T),P(T>0?`\u{1F916} \u5DF2\u88DC\u6EFF ${T} \u4F4D AI \u8ECA\u624B\uFF08\u5171 ${y} \u5E2D\uFF09`:`\u{1F3C1} \u771F\u4EBA\u8ECA\u624B\u5DF2\u6EFF ${y} \u5E2D\uFF01`)},startRoomRace:()=>{ce(Number(m.roomData?.entryFee)||0)&&m.startRace()},leaveRoom:Me,copyRoomCode:Ue,openInviteModal:Ce,closeInviteModal:je,inviteFriend:xi,returnToLobby:bi,replayRace:()=>{if(m.roomData&&m.roomCode){if(m.isHost){if(!ce(Number(m.roomData?.entryFee)||0))return;u.view="lobby",E("finishModal").classList.remove("open"),m.startRace();return}let T=Number(m.roomData.startedAt)||0;if(m.roomData.status==="racing"&&T>_){_=T,qt({trackId:m.roomData.trackId||u.trackId,mode:m.roomData.mode||u.mode,teamMode:!!m.roomData.teamMode,entryFee:Number(m.roomData.entryFee)||0,aiCount:Number(m.roomData.aiCount)||0,roomCode:m.roomData.code,startedAt:T});return}bi(),P("\u{1F3E0} \u5DF2\u56DE\u5230\u8CFD\u9053\u623F\uFF0C\u7B49\u5F85\u623F\u4E3B\u6309\u300C\u518D\u4F86\u4E00\u5C40\u300D");return}let b=g?{trackId:g.track.cfg.id,mode:g.mode,teamMode:g.teamMode,entryFee:g.entryFee,aiCount:g.karts.filter(T=>T.isAI).length}:{trackId:u.trackId,mode:u.mode,teamMode:u.teamMode,entryFee:u.entryFee,aiCount:u.aiCount};qt(b)},openSettings:()=>E("settingsModal")?.classList.add("open"),closeSettings:()=>E("settingsModal")?.classList.remove("open"),openControls:()=>E("controlsModal")?.classList.add("open"),closeControls:()=>E("controlsModal")?.classList.remove("open"),toggleAutoMiniTurbo:()=>{u.autoMiniTurbo=!u.autoMiniTurbo,e("tower_kart_auto_mt",u.autoMiniTurbo?"1":"0");let b=E("btnToggleAutoMT");b&&(b.textContent=u.autoMiniTurbo?"\u2705 \u958B\u555F":"\u274C \u95DC\u9589")},toggleMute:()=>{at.setMuted(!at.muted);let b=E("btnToggleMute");b&&(b.textContent=at.muted?"\u{1F507} \u975C\u97F3":"\u{1F50A} \u958B\u555F")},dismissRotatePrompt:()=>{Si=!0,E("rotateLandscapeOverlay")?.classList.remove("open")},exitToTower:zr};let Ei={formula:{tier:"CLASSIC",stats:[86,82,88,84]},buggy:{tier:"R \xB7 \u8D8A\u91CE",stats:[80,90,84,82]},banana:{tier:"SR \xB7 \u9650\u5B9A",stats:[92,88,86,90]},bathtub:{tier:"SSR \xB7 \u50B3\u8AAA",stats:[94,92,90,95]}},Lt=null;function cr(b){let T=Nt(b),U=Ei[T.id]||Ei.formula,z=E("showcaseKartTitle"),q=E("showcaseKartTag"),ie=E("showcaseTierBadge");if(z&&(z.textContent=`${T.icon} ${T.name}`),q&&(q.textContent=T.tag),ie&&(ie.textContent=U.tier),["statSpeed","statAccel","statDrift","statNitro"].forEach((fe,he)=>{let me=E(fe);me&&(me.style.width=`${U.stats[he]}%`)}),!Lt||Lt.currentKartId===T.id)return;Lt.kartGroup&&Lt.turntable.remove(Lt.kartGroup);let se=Br(T.id,T.color);se.root.position.y=.04,Lt.turntable.add(se.root),Lt.kartGroup=se.root,Lt.currentKartId=T.id}function gn(){let b=E("lobbyShowcaseCanvas");if(!(!b||Lt))try{let T=new kn({canvas:b,antialias:!0,alpha:!0,powerPreference:"low-power"});T.setPixelRatio(Math.min(window.devicePixelRatio||1,2));let U=new hi,z=new _t(36,16/9,.1,40);z.position.set(0,2.05,5.1),z.lookAt(0,.55,0),U.add(new Nr(16777215,.85));let q=new mn(14742270,1.35);q.position.set(4,7,5),U.add(q);let ie=new mn(3718648,.8);ie.position.set(-5,3,-4),U.add(ie);let de=new tt,se=new Xe(1.95,2.1,.16,36),fe=new lt({color:988970,metalness:.7,roughness:.25}),he=new le(se,fe);he.position.y=-.08,de.add(he);let me=new fn(1.98,.04,10,48);me.rotateX(Math.PI/2);let ge=new Ze({color:3718648}),Se=new le(me,ge);Se.position.y=.01,de.add(Se),U.add(de),Lt={renderer:T,scene:U,camera:z,turntable:de,kartGroup:null,currentKartId:""},cr(u.kartId);let we=()=>{if(!Lt||!b.parentElement)return;let Re=b.parentElement.clientWidth||400,Ie=b.parentElement.clientHeight||238;T.setSize(Re,Ie,!1),z.aspect=Re/Ie,z.updateProjectionMatrix()};we(),window.addEventListener("resize",we);let Ve=0,He=Re=>{requestAnimationFrame(He),u.view==="lobby"&&(Re-Ve<30||(Ve=Re,de.rotation.y+=.014,T.render(U,z)))};requestAnimationFrame(He)}catch{}}let Si=!1;function jn(){let b=E("rotateLandscapeOverlay");if(!b)return;let T=navigator.maxTouchPoints>0||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,U=window.innerHeight>window.innerWidth,z=window.innerWidth<=900;if(!U){b.classList.remove("open");return}let q=T&&U&&z&&!Si;b.classList.toggle("open",q)}function qn(){document.querySelectorAll("[data-track-preview]").forEach(b=>{let T=b.getAttribute("data-track-preview"),U=Vo(T),z=b.getContext("2d");if(!z||!U)return;let q=b.width,ie=b.height,de=U.cfg,se=10,fe=Math.min((q-se*2)/U.bounds.spanX,(ie-se*2)/U.bounds.spanZ),he=(q-U.bounds.spanX*fe)*.5,me=(ie-U.bounds.spanZ*fe)*.5,ge=Ie=>he+(Ie-U.bounds.minX)*fe,Se=Ie=>me+(Ie-U.bounds.minZ)*fe,we=`#${de.waterColor.toString(16).padStart(6,"0")}`,Ve=`#${de.groundColor.toString(16).padStart(6,"0")}`,He=z.createLinearGradient(0,0,q,ie);He.addColorStop(0,we),He.addColorStop(1,Ve),z.fillStyle=He,z.fillRect(0,0,q,ie),z.fillStyle="rgba(15, 23, 42, 0.42)",z.fillRect(0,0,q,ie),z.beginPath(),U.samples.forEach((Ie,Ye)=>{let qe=ge(Ie.point.x),De=Se(Ie.point.z);Ye===0?z.moveTo(qe,De):z.lineTo(qe,De)}),z.closePath(),z.lineWidth=7,z.strokeStyle=`#${de.shoulderColorA.toString(16).padStart(6,"0")}`,z.stroke(),z.lineWidth=4.5,z.strokeStyle=`#${de.roadColor.toString(16).padStart(6,"0")}`,z.stroke();let Re=U.samples[0];Re&&(z.fillStyle="#ffffff",z.beginPath(),z.arc(ge(Re.point.x),Se(Re.point.z),3.4,0,Math.PI*2),z.fill())})}l(),gn(),qn(),ae(),W(),N(),L(),Fr(),jn(),window.addEventListener("resize",jn),window.addEventListener("orientationchange",()=>setTimeout(jn,60));let hr=E("btnToggleAutoMT");hr&&(hr.textContent=u.autoMiniTurbo?"\u2705 \u958B\u555F":"\u274C \u95DC\u9589");let Yn=E("btnToggleMute");Yn&&(Yn.textContent=at.muted?"\u{1F507} \u975C\u97F3":"\u{1F50A} \u958B\u555F");try{window.parent&&window.parent!==window&&window.parent.postMessage({type:"TOWER_REQUEST_SESSION"},"*")}catch{}let Ti=new URLSearchParams(window.location.search).get("join");Ti&&/^\d{6}$/.test(Ti.trim())?setTimeout(()=>_e(Ti.trim()),250):setTimeout(()=>{u.view==="lobby"&&!m.roomData&&ve()},450)})();})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
