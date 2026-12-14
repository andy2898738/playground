(()=>{var $t={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},rn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3};var kh=1,Wl=2,jn=3,di=0,jt=1,Bn=2;var Xl=2;var Li=100;var Wa=204,Xa=205;var Fh=0,Id=1,Hd=2,ci=0,Dd=1,Ud=2,Nd=3,jl=4,Bd=5,Gd=6;var zh=300,xs=301,Es=302,ja=303,$a=304,Vo=306,ui=1e3,$n=1001,qa=1002,Zt=1003,oc=1004;var oa=1005;var nn=1006,Od=1007;var so=1008;var Di=1009;var $l=1012,Vh=1013,oi=1014,ai=1015,ir=1016,Wh=1017,Xh=1018,Ui=1020;var Ln=1023;var Ni=1026,_s=1027,jh=1028,$h=1029;var qh=1031,Yh=1033,aa=33776,la=33777,ca=33778,ha=33779,ac=35840,lc=35841,cc=35842,hc=35843,Zh=36196,dc=37492,uc=37496,pc=37808,fc=37809,mc=37810,gc=37811,yc=37812,vc=37813,xc=37814,Ec=37815,_c=37816,Mc=37817,bc=37818,wc=37819,Tc=37820,Sc=37821,da=36492,Rc=36494,Ac=36495;var Cc=36284,Pc=36285,Lc=36286;var ro=2300,oo=2301,ua=2302,Ic=2400,Hc=2401,Dc=2402;var Jh=3e3,Bi=3001;var In="",vt="srgb",qn="srgb-linear",ql="display-p3",Wo="display-p3-linear",ao="linear",mt="srgb",lo="rec709",co="p3";var Yi=7680;var Ya=35044;var Uc="300 es",Za=1035,Ms=2e3,ho=2001,Un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,r=n.length;i<r;i++)n[i].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nc=1234567,gs=Math.PI/180,sr=180/Math.PI;function Dn(){let s=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Wt[255&s]+Wt[s>>8&255]+Wt[s>>16&255]+Wt[s>>24&255]+"-"+Wt[255&e]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[63&t|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[255&n]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function Pt(s,e,t){return Math.max(e,Math.min(t,s))}function Ja(s,e){return(s%e+e)%e}function Js(s,e,t){return(1-t)*s+t*e}function Ka(s){return(s&s-1)==0&&s!==0}function uo(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Hn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ct(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(4294967295*s);case Uint16Array:return Math.round(65535*s);case Uint8Array:return Math.round(255*s);case Int32Array:return Math.round(2147483647*s);case Int16Array:return Math.round(32767*s);case Int8Array:return Math.round(127*s);default:throw new Error("Invalid component type.")}}var Mt={DEG2RAD:gs,RAD2DEG:sr,generateUUID:Dn,clamp:Pt,euclideanModulo:Ja,mapLinear:function(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)},inverseLerp:function(s,e,t){return s!==e?(t-s)/(e-s):0},lerp:Js,damp:function(s,e,t,n){return Js(s,e,1-Math.exp(-t*n))},pingpong:function(s,e=1){return e-Math.abs(Ja(s,2*e)-e)},smoothstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*(3-2*s)},smootherstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*s*(s*(6*s-15)+10)},randInt:function(s,e){return s+Math.floor(Math.random()*(e-s+1))},randFloat:function(s,e){return s+Math.random()*(e-s)},randFloatSpread:function(s){return s*(.5-Math.random())},seededRandom:function(s){s!==void 0&&(Nc=s);let e=Nc+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(s){return s*gs},radToDeg:function(s){return s*sr},isPowerOfTwo:Ka,ceilPowerOfTwo:function(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))},floorPowerOfTwo:uo,setQuaternionFromProperEuler:function(s,e,t,n,i){let r=Math.cos,o=Math.sin,l=r(t/2),c=o(t/2),a=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),p=o((e-n)/2),d=r((n-e)/2),f=o((n-e)/2);switch(i){case"XYX":s.set(l*h,c*u,c*p,l*a);break;case"YZY":s.set(c*p,l*h,c*u,l*a);break;case"ZXZ":s.set(c*u,c*p,l*h,l*a);break;case"XZX":s.set(l*h,c*f,c*d,l*a);break;case"YXY":s.set(c*d,l*h,c*f,l*a);break;case"ZYZ":s.set(c*f,c*d,l*h,l*a);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:ct,denormalize:Hn},ve=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class s{constructor(e,t,n,i,r,o,l,c,a){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,l,c,a)}set(e,t,n,i,r,o,l,c,a){let h=this.elements;return h[0]=e,h[1]=i,h[2]=l,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],l=n[3],c=n[6],a=n[1],h=n[4],u=n[7],p=n[2],d=n[5],f=n[8],g=i[0],m=i[3],x=i[6],y=i[1],v=i[4],E=i[7],b=i[2],_=i[5],w=i[8];return r[0]=o*g+l*y+c*b,r[3]=o*m+l*v+c*_,r[6]=o*x+l*E+c*w,r[1]=a*g+h*y+u*b,r[4]=a*m+h*v+u*_,r[7]=a*x+h*E+u*w,r[2]=p*g+d*y+f*b,r[5]=p*m+d*v+f*_,r[8]=p*x+d*E+f*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],l=e[5],c=e[6],a=e[7],h=e[8];return t*o*h-t*l*a-n*r*h+n*l*c+i*r*a-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],l=e[5],c=e[6],a=e[7],h=e[8],u=h*o-l*a,p=l*c-h*r,d=a*r-o*c,f=t*u+n*p+i*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=u*g,e[1]=(i*a-h*n)*g,e[2]=(l*n-i*o)*g,e[3]=p*g,e[4]=(h*t-i*c)*g,e[5]=(i*r-l*t)*g,e[6]=d*g,e[7]=(n*c-a*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,l){let c=Math.cos(r),a=Math.sin(r);return this.set(n*c,n*a,-n*(c*o+a*l)+o+e,-i*a,i*c,-i*(-a*o+c*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(pa.makeScale(e,t)),this}rotate(e){return this.premultiply(pa.makeRotation(-e)),this}translate(e,t){return this.premultiply(pa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pa=new Je;function Kh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function po(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function kd(){let s=po("canvas");return s.style.display="block",s}var Bc={};function Ks(s){s in Bc||(Bc[s]=!0,console.warn(s))}var Gc=new Je().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Oc=new Je().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),br={[qn]:{transfer:ao,primaries:lo,toReference:s=>s,fromReference:s=>s},[vt]:{transfer:mt,primaries:lo,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Wo]:{transfer:ao,primaries:co,toReference:s=>s.applyMatrix3(Oc),fromReference:s=>s.applyMatrix3(Gc)},[ql]:{transfer:mt,primaries:co,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Oc),fromReference:s=>s.applyMatrix3(Gc).convertLinearToSRGB()}},Fd=new Set([qn,Wo]),ht={enabled:!0,_workingColorSpace:qn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Fd.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let n=br[e].toReference;return(0,br[t].fromReference)(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return br[s].primaries},getTransfer:function(s){return s===In?ao:br[s].transfer}};function ys(s){return s<.04045?.0773993808*s:Math.pow(.9478672986*s+.0521327014,2.4)}function fa(s){return s<.0031308?12.92*s:1.055*Math.pow(s,.41666)-.055}var Zi,fo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Zi===void 0&&(Zi=po("canvas")),Zi.width=e.width,Zi.height=e.height;let n=Zi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Zi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=po("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=255*ys(r[o]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*ys(t[n]/255)):t[n]=ys(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zd=0,mo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Dn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,l=i.length;o<l;o++)i[o].isDataTexture?r.push(ma(i[o].image)):r.push(ma(i[o]))}else r=ma(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function ma(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?fo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vd=0,cn=class s extends Un{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=1001,i=1001,r=1006,o=1008,l=1023,c=1009,a=s.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Dn(),this.name="",this.source=new mo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=a,this.format=l,this.internalFormat=null,this.type=c,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Ks("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Bi?vt:In),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ui:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ui:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ks("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===vt?Bi:Jh}set encoding(e){Ks("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Bi?vt:In}};cn.DEFAULT_IMAGE=null,cn.DEFAULT_MAPPING=zh,cn.DEFAULT_ANISOTROPY=1;var pt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,a=c[0],h=c[4],u=c[8],p=c[1],d=c[5],f=c[9],g=c[2],m=c[6],x=c[10];if(Math.abs(h-p)<.01&&Math.abs(u-g)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+g)<.1&&Math.abs(f+m)<.1&&Math.abs(a+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(a+1)/2,E=(d+1)/2,b=(x+1)/2,_=(h+p)/4,w=(u+g)/4,L=(f+m)/4;return v>E&&v>b?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=_/n,r=w/n):E>b?E<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(E),n=_/i,r=L/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=w/r,i=L/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-f)*(m-f)+(u-g)*(u-g)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(m-f)/y,this.y=(u-g)/y,this.z=(p-h)/y,this.w=Math.acos((a+d+x-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qa=class extends Un{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(Ks("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Bi?vt:In),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new cn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){this.width===e&&this.height===t&&this.depth===n||(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new mo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends Qa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},go=class extends cn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var el=class extends cn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,l){let c=n[i+0],a=n[i+1],h=n[i+2],u=n[i+3],p=r[o+0],d=r[o+1],f=r[o+2],g=r[o+3];if(l===0)return e[t+0]=c,e[t+1]=a,e[t+2]=h,void(e[t+3]=u);if(l===1)return e[t+0]=p,e[t+1]=d,e[t+2]=f,void(e[t+3]=g);if(u!==g||c!==p||a!==d||h!==f){let m=1-l,x=c*p+a*d+h*f+u*g,y=x>=0?1:-1,v=1-x*x;if(v>Number.EPSILON){let b=Math.sqrt(v),_=Math.atan2(b,x*y);m=Math.sin(m*_)/b,l=Math.sin(l*_)/b}let E=l*y;if(c=c*m+p*E,a=a*m+d*E,h=h*m+f*E,u=u*m+g*E,m===1-l){let b=1/Math.sqrt(c*c+a*a+h*h+u*u);c*=b,a*=b,h*=b,u*=b}}e[t]=c,e[t+1]=a,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let l=n[i],c=n[i+1],a=n[i+2],h=n[i+3],u=r[o],p=r[o+1],d=r[o+2],f=r[o+3];return e[t]=l*f+h*u+c*d-a*p,e[t+1]=c*f+h*p+a*u-l*d,e[t+2]=a*f+h*d+l*p-c*u,e[t+3]=h*f-l*u-c*p-a*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,l=Math.cos,c=Math.sin,a=l(n/2),h=l(i/2),u=l(r/2),p=c(n/2),d=c(i/2),f=c(r/2);switch(o){case"XYZ":this._x=p*h*u+a*d*f,this._y=a*d*u-p*h*f,this._z=a*h*f+p*d*u,this._w=a*h*u-p*d*f;break;case"YXZ":this._x=p*h*u+a*d*f,this._y=a*d*u-p*h*f,this._z=a*h*f-p*d*u,this._w=a*h*u+p*d*f;break;case"ZXY":this._x=p*h*u-a*d*f,this._y=a*d*u+p*h*f,this._z=a*h*f+p*d*u,this._w=a*h*u-p*d*f;break;case"ZYX":this._x=p*h*u-a*d*f,this._y=a*d*u+p*h*f,this._z=a*h*f-p*d*u,this._w=a*h*u+p*d*f;break;case"YZX":this._x=p*h*u+a*d*f,this._y=a*d*u+p*h*f,this._z=a*h*f-p*d*u,this._w=a*h*u-p*d*f;break;case"XZY":this._x=p*h*u-a*d*f,this._y=a*d*u-p*h*f,this._z=a*h*f+p*d*u,this._w=a*h*u+p*d*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],l=t[5],c=t[9],a=t[2],h=t[6],u=t[10],p=n+l+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-a)*d,this._z=(o-i)*d}else if(n>l&&n>u){let d=2*Math.sqrt(1+n-l-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+a)/d}else if(l>u){let d=2*Math.sqrt(1+l-n-u);this._w=(r-a)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-l);this._w=(o-i)/d,this._x=(r+a)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,l=t._x,c=t._y,a=t._z,h=t._w;return this._x=n*h+o*l+i*a-r*c,this._y=i*h+o*c+r*l-n*a,this._z=r*h+o*a+n*c-i*l,this._w=o*h-n*l-i*c-r*a,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,l=o*e._w+n*e._x+i*e._y+r*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-l*l;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let a=Math.sqrt(c),h=Math.atan2(a,l),u=Math.sin((1-t)*h)/a,p=Math.sin(t*h)/a;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=i*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,l=e.z,c=e.w,a=2*(o*i-l*n),h=2*(l*t-r*i),u=2*(r*n-o*t);return this.x=t+c*a+o*u-l*h,this.y=n+c*h+l*a-r*u,this.z=i+c*u+r*h-o*a,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,l=t.y,c=t.z;return this.x=i*c-r*l,this.y=r*o-n*c,this.z=n*l-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ga.copy(this).projectOnVector(e),this.sub(ga)}reflect(e){return this.sub(ga.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ga=new P,kc=new hn,gn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,_n):_n.fromBufferAttribute(r,o),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wr.copy(n.boundingBox)),wr.applyMatrix4(e.matrixWorld),this.union(wr)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zs),Tr.subVectors(this.max,zs),Ji.subVectors(e.a,zs),Ki.subVectors(e.b,zs),Qi.subVectors(e.c,zs),ti.subVectors(Ki,Ji),ni.subVectors(Qi,Ki),Si.subVectors(Ji,Qi);let t=[0,-ti.z,ti.y,0,-ni.z,ni.y,0,-Si.z,Si.y,ti.z,0,-ti.x,ni.z,0,-ni.x,Si.z,0,-Si.x,-ti.y,ti.x,0,-ni.y,ni.x,0,-Si.y,Si.x,0];return!!ya(t,Ji,Ki,Qi,Tr)&&(t=[1,0,0,0,1,0,0,0,1],!!ya(t,Ji,Ki,Qi,Tr)&&(Sr.crossVectors(ti,ni),t=[Sr.x,Sr.y,Sr.z],ya(t,Ji,Ki,Qi,Tr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(_n).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Fn=[new P,new P,new P,new P,new P,new P,new P,new P],_n=new P,wr=new gn,Ji=new P,Ki=new P,Qi=new P,ti=new P,ni=new P,Si=new P,zs=new P,Tr=new P,Sr=new P,Ri=new P;function ya(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ri.fromArray(s,r);let l=i.x*Math.abs(Ri.x)+i.y*Math.abs(Ri.y)+i.z*Math.abs(Ri.z),c=e.dot(Ri),a=t.dot(Ri),h=n.dot(Ri);if(Math.max(-Math.max(c,a,h),Math.min(c,a,h))>l)return!1}return!0}var Wd=new gn,Vs=new P,va=new P,Nn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Wd.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vs.subVectors(e,this.center);let t=Vs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Vs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(va.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vs.copy(e.center).add(va)),this.expandByPoint(Vs.copy(e.center).sub(va))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},zn=new P,xa=new P,Rr=new P,ii=new P,Ea=new P,Ar=new P,_a=new P,Zn=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zn.copy(this.origin).addScaledVector(this.direction,t),zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){xa.copy(e).add(t).multiplyScalar(.5),Rr.copy(t).sub(e).normalize(),ii.copy(this.origin).sub(xa);let r=.5*e.distanceTo(t),o=-this.direction.dot(Rr),l=ii.dot(this.direction),c=-ii.dot(Rr),a=ii.lengthSq(),h=Math.abs(1-o*o),u,p,d,f;if(h>0)if(u=o*c-l,p=o*l-c,f=r*h,u>=0)if(p>=-f)if(p<=f){let g=1/h;u*=g,p*=g,d=u*(u+o*p+2*l)+p*(o*u+p+2*c)+a}else p=r,u=Math.max(0,-(o*p+l)),d=-u*u+p*(p+2*c)+a;else p=-r,u=Math.max(0,-(o*p+l)),d=-u*u+p*(p+2*c)+a;else p<=-f?(u=Math.max(0,-(-o*r+l)),p=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+p*(p+2*c)+a):p<=f?(u=0,p=Math.min(Math.max(-r,-c),r),d=p*(p+2*c)+a):(u=Math.max(0,-(o*r+l)),p=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+p*(p+2*c)+a);else p=o>0?-r:r,u=Math.max(0,-(o*p+l)),d=-u*u+p*(p+2*c)+a;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(xa).addScaledVector(Rr,p),d}intersectSphere(e,t){zn.subVectors(e.center,this.origin);let n=zn.dot(this.direction),i=zn.dot(zn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),l=n-o,c=n+o;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,l,c,a=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return a>=0?(n=(e.min.x-p.x)*a,i=(e.max.x-p.x)*a):(n=(e.max.x-p.x)*a,i=(e.min.x-p.x)*a),h>=0?(r=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),n>o||r>i?null:((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(l=(e.min.z-p.z)*u,c=(e.max.z-p.z)*u):(l=(e.max.z-p.z)*u,c=(e.min.z-p.z)*u),n>c||l>i?null:((l>n||n!=n)&&(n=l),(c<i||i!=i)&&(i=c),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,zn)!==null}intersectTriangle(e,t,n,i,r){Ea.subVectors(t,e),Ar.subVectors(n,e),_a.crossVectors(Ea,Ar);let o,l=this.direction.dot(_a);if(l>0){if(i)return null;o=1}else{if(!(l<0))return null;o=-1,l=-l}ii.subVectors(this.origin,e);let c=o*this.direction.dot(Ar.crossVectors(ii,Ar));if(c<0)return null;let a=o*this.direction.dot(Ea.cross(ii));if(a<0||c+a>l)return null;let h=-o*ii.dot(_a);return h<0?null:this.at(h/l,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class s{constructor(e,t,n,i,r,o,l,c,a,h,u,p,d,f,g,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,l,c,a,h,u,p,d,f,g,m)}set(e,t,n,i,r,o,l,c,a,h,u,p,d,f,g,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=r,x[5]=o,x[9]=l,x[13]=c,x[2]=a,x[6]=h,x[10]=u,x[14]=p,x[3]=d,x[7]=f,x[11]=g,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/es.setFromMatrixColumn(e,0).length(),r=1/es.setFromMatrixColumn(e,1).length(),o=1/es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),l=Math.sin(n),c=Math.cos(i),a=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=o*h,d=o*u,f=l*h,g=l*u;t[0]=c*h,t[4]=-c*u,t[8]=a,t[1]=d+f*a,t[5]=p-g*a,t[9]=-l*c,t[2]=g-p*a,t[6]=f+d*a,t[10]=o*c}else if(e.order==="YXZ"){let p=c*h,d=c*u,f=a*h,g=a*u;t[0]=p+g*l,t[4]=f*l-d,t[8]=o*a,t[1]=o*u,t[5]=o*h,t[9]=-l,t[2]=d*l-f,t[6]=g+p*l,t[10]=o*c}else if(e.order==="ZXY"){let p=c*h,d=c*u,f=a*h,g=a*u;t[0]=p-g*l,t[4]=-o*u,t[8]=f+d*l,t[1]=d+f*l,t[5]=o*h,t[9]=g-p*l,t[2]=-o*a,t[6]=l,t[10]=o*c}else if(e.order==="ZYX"){let p=o*h,d=o*u,f=l*h,g=l*u;t[0]=c*h,t[4]=f*a-d,t[8]=p*a+g,t[1]=c*u,t[5]=g*a+p,t[9]=d*a-f,t[2]=-a,t[6]=l*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,d=o*a,f=l*c,g=l*a;t[0]=c*h,t[4]=g-p*u,t[8]=f*u+d,t[1]=u,t[5]=o*h,t[9]=-l*h,t[2]=-a*h,t[6]=d*u+f,t[10]=p-g*u}else if(e.order==="XZY"){let p=o*c,d=o*a,f=l*c,g=l*a;t[0]=c*h,t[4]=-u,t[8]=a*h,t[1]=p*u+g,t[5]=o*h,t[9]=d*u-f,t[2]=f*u-d,t[6]=l*h,t[10]=g*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xd,e,jd)}lookAt(e,t,n){let i=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),si.crossVectors(n,an),si.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),si.crossVectors(n,an)),si.normalize(),Cr.crossVectors(an,si),i[0]=si.x,i[4]=Cr.x,i[8]=an.x,i[1]=si.y,i[5]=Cr.y,i[9]=an.y,i[2]=si.z,i[6]=Cr.z,i[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],l=n[4],c=n[8],a=n[12],h=n[1],u=n[5],p=n[9],d=n[13],f=n[2],g=n[6],m=n[10],x=n[14],y=n[3],v=n[7],E=n[11],b=n[15],_=i[0],w=i[4],L=i[8],I=i[12],B=i[1],j=i[5],S=i[9],H=i[13],D=i[2],z=i[6],oe=i[10],Z=i[14],V=i[3],k=i[7],F=i[11],q=i[15];return r[0]=o*_+l*B+c*D+a*V,r[4]=o*w+l*j+c*z+a*k,r[8]=o*L+l*S+c*oe+a*F,r[12]=o*I+l*H+c*Z+a*q,r[1]=h*_+u*B+p*D+d*V,r[5]=h*w+u*j+p*z+d*k,r[9]=h*L+u*S+p*oe+d*F,r[13]=h*I+u*H+p*Z+d*q,r[2]=f*_+g*B+m*D+x*V,r[6]=f*w+g*j+m*z+x*k,r[10]=f*L+g*S+m*oe+x*F,r[14]=f*I+g*H+m*Z+x*q,r[3]=y*_+v*B+E*D+b*V,r[7]=y*w+v*j+E*z+b*k,r[11]=y*L+v*S+E*oe+b*F,r[15]=y*I+v*H+E*Z+b*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],l=e[5],c=e[9],a=e[13],h=e[2],u=e[6],p=e[10],d=e[14];return e[3]*(+r*c*u-i*a*u-r*l*p+n*a*p+i*l*d-n*c*d)+e[7]*(+t*c*d-t*a*p+r*o*p-i*o*d+i*a*h-r*c*h)+e[11]*(+t*a*u-t*l*d-r*o*u+n*o*d+r*l*h-n*a*h)+e[15]*(-i*l*h-t*c*u+t*l*p+i*o*u-n*o*p+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],l=e[5],c=e[6],a=e[7],h=e[8],u=e[9],p=e[10],d=e[11],f=e[12],g=e[13],m=e[14],x=e[15],y=u*m*a-g*p*a+g*c*d-l*m*d-u*c*x+l*p*x,v=f*p*a-h*m*a-f*c*d+o*m*d+h*c*x-o*p*x,E=h*g*a-f*u*a+f*l*d-o*g*d-h*l*x+o*u*x,b=f*u*c-h*g*c-f*l*p+o*g*p+h*l*m-o*u*m,_=t*y+n*v+i*E+r*b;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/_;return e[0]=y*w,e[1]=(g*p*r-u*m*r-g*i*d+n*m*d+u*i*x-n*p*x)*w,e[2]=(l*m*r-g*c*r+g*i*a-n*m*a-l*i*x+n*c*x)*w,e[3]=(u*c*r-l*p*r-u*i*a+n*p*a+l*i*d-n*c*d)*w,e[4]=v*w,e[5]=(h*m*r-f*p*r+f*i*d-t*m*d-h*i*x+t*p*x)*w,e[6]=(f*c*r-o*m*r-f*i*a+t*m*a+o*i*x-t*c*x)*w,e[7]=(o*p*r-h*c*r+h*i*a-t*p*a-o*i*d+t*c*d)*w,e[8]=E*w,e[9]=(f*u*r-h*g*r-f*n*d+t*g*d+h*n*x-t*u*x)*w,e[10]=(o*g*r-f*l*r+f*n*a-t*g*a-o*n*x+t*l*x)*w,e[11]=(h*l*r-o*u*r-h*n*a+t*u*a+o*n*d-t*l*d)*w,e[12]=b*w,e[13]=(h*g*i-f*u*i+f*n*p-t*g*p-h*n*m+t*u*m)*w,e[14]=(f*l*i-o*g*i-f*n*c+t*g*c+o*n*m-t*l*m)*w,e[15]=(o*u*i-h*l*i+h*n*c-t*u*c-o*n*p+t*l*p)*w,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,l=e.y,c=e.z,a=r*o,h=r*l;return this.set(a*o+n,a*l-i*c,a*c+i*l,0,a*l+i*c,h*l+n,h*c-i*o,0,a*c-i*l,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,l=t._z,c=t._w,a=r+r,h=o+o,u=l+l,p=r*a,d=r*h,f=r*u,g=o*h,m=o*u,x=l*u,y=c*a,v=c*h,E=c*u,b=n.x,_=n.y,w=n.z;return i[0]=(1-(g+x))*b,i[1]=(d+E)*b,i[2]=(f-v)*b,i[3]=0,i[4]=(d-E)*_,i[5]=(1-(p+x))*_,i[6]=(m+y)*_,i[7]=0,i[8]=(f+v)*w,i[9]=(m-y)*w,i[10]=(1-(p+g))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=es.set(i[0],i[1],i[2]).length(),o=es.set(i[4],i[5],i[6]).length(),l=es.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Mn.copy(this);let c=1/r,a=1/o,h=1/l;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=a,Mn.elements[5]*=a,Mn.elements[6]*=a,Mn.elements[8]*=h,Mn.elements[9]*=h,Mn.elements[10]*=h,t.setFromRotationMatrix(Mn),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,o,l=2e3){let c=this.elements,a=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),p=(n+i)/(n-i),d,f;if(l===Ms)d=-(o+r)/(o-r),f=-2*o*r/(o-r);else{if(l!==ho)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);d=-o/(o-r),f=-o*r/(o-r)}return c[0]=a,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=f,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,l=2e3){let c=this.elements,a=1/(t-e),h=1/(n-i),u=1/(o-r),p=(t+e)*a,d=(n+i)*h,f,g;if(l===Ms)f=(o+r)*u,g=-2*u;else{if(l!==ho)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);f=r*u,g=-1*u}return c[0]=2*a,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=g,c[14]=-f,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},es=new P,Mn=new Ze,Xd=new P(0,0,0),jd=new P(1,1,1),si=new P,Cr=new P,an=new P,Fc=new Ze,zc=new hn,yo=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],l=i[8],c=i[1],a=i[5],h=i[9],u=i[2],p=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,a),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(c,a)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,a)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,a));break;case"YZX":this._z=Math.asin(Pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,a),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,a),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zc.setFromEuler(this),this.setFromQuaternion(zc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yo.DEFAULT_ORDER="XYZ";var rr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},$d=0,Vc=new P,ts=new hn,Vn=new Ze,Pr=new P,Ws=new P,qd=new P,Yd=new hn,Wc=new P(1,0,0),Xc=new P(0,1,0),jc=new P(0,0,1),Zd={type:"added"},Jd={type:"removed"},Ot=class s extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new yo,n=new hn,i=new P(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ze},normalMatrix:{value:new Je}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.multiply(ts),this}rotateOnWorldAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.premultiply(ts),this}rotateX(e){return this.rotateOnAxis(Wc,e)}rotateY(e){return this.rotateOnAxis(Xc,e)}rotateZ(e){return this.rotateOnAxis(jc,e)}translateOnAxis(e,t){return Vc.copy(e).applyQuaternion(this.quaternion),this.position.add(Vc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wc,e)}translateY(e){return this.translateOnAxis(Xc,e)}translateZ(e){return this.translateOnAxis(jc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pr.copy(e):Pr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Ws,Pr,this.up):Vn.lookAt(Pr,Ws,this.up),this.quaternion.setFromRotationMatrix(Vn),i&&(Vn.extractRotation(i.matrixWorld),ts.setFromRotationMatrix(Vn),this.quaternion.premultiply(ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Zd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jd)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,e,qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,Yd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let r=t[n];r.matrixWorldAutoUpdate!==!0&&e!==!0||r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let l=i[r];l.matrixWorldAutoUpdate===!0&&l.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()}))),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let a=0,h=c.length;a<h;a++){let u=c[a];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,a=this.material.length;c<a;c++)l.push(r(e.materials,this.material[c]));i.material=l}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];i.animations.push(r(e.animations,c))}}if(t){let l=o(e.geometries),c=o(e.materials),a=o(e.textures),h=o(e.images),u=o(e.shapes),p=o(e.skeletons),d=o(e.animations),f=o(e.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),a.length>0&&(n.textures=a),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),f.length>0&&(n.nodes=f)}return n.object=i,n;function o(l){let c=[];for(let a in l){let h=l[a];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Ot.DEFAULT_UP=new P(0,1,0),Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new P,Wn=new P,Ma=new P,Xn=new P,ns=new P,is=new P,$c=new P,ba=new P,wa=new P,Ta=new P,Lr=!1,li=class s{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),bn.subVectors(e,t),i.cross(bn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){bn.subVectors(i,t),Wn.subVectors(n,t),Ma.subVectors(e,t);let o=bn.dot(bn),l=bn.dot(Wn),c=bn.dot(Ma),a=Wn.dot(Wn),h=Wn.dot(Ma),u=o*a-l*l;if(u===0)return r.set(0,0,0),null;let p=1/u,d=(a*c-l*h)*p,f=(o*h-l*c)*p;return r.set(1-d-f,f,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Xn)!==null&&Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getUV(e,t,n,i,r,o,l,c){return Lr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Lr=!0),this.getInterpolation(e,t,n,i,r,o,l,c)}static getInterpolation(e,t,n,i,r,o,l,c){return this.getBarycoord(e,t,n,i,Xn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xn.x),c.addScaledVector(o,Xn.y),c.addScaledVector(l,Xn.z),c)}static isFrontFacing(e,t,n,i){return bn.subVectors(n,t),Wn.subVectors(e,t),bn.cross(Wn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),.5*bn.cross(Wn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return Lr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Lr=!0),s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,l;ns.subVectors(i,n),is.subVectors(r,n),ba.subVectors(e,n);let c=ns.dot(ba),a=is.dot(ba);if(c<=0&&a<=0)return t.copy(n);wa.subVectors(e,i);let h=ns.dot(wa),u=is.dot(wa);if(h>=0&&u<=h)return t.copy(i);let p=c*u-h*a;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(ns,o);Ta.subVectors(e,r);let d=ns.dot(Ta),f=is.dot(Ta);if(f>=0&&d<=f)return t.copy(r);let g=d*a-c*f;if(g<=0&&a>=0&&f<=0)return l=a/(a-f),t.copy(n).addScaledVector(is,l);let m=h*f-d*u;if(m<=0&&u-h>=0&&d-f>=0)return $c.subVectors(r,i),l=(u-h)/(u-h+(d-f)),t.copy(i).addScaledVector($c,l);let x=1/(m+g+p);return o=g*x,l=p*x,t.copy(n).addScaledVector(ns,o).addScaledVector(is,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function Sa(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+6*(e-s)*t:t<.5?e:t<2/3?s+6*(e-s)*(2/3-t):s}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,ht.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ht.workingColorSpace){if(e=Ja(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Sa(o,r,e+1/3),this.g=Sa(o,r,e),this.b=Sa(o,r,e-1/3)}return ht.toWorkingColorSpace(this,i),this}setStyle(e,t=vt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],l=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=Qh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}copyLinearToSRGB(e){return this.r=fa(e.r),this.g=fa(e.g),this.b=fa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return ht.fromWorkingColorSpace(Xt.copy(this),e),65536*Math.round(Pt(255*Xt.r,0,255))+256*Math.round(Pt(255*Xt.g,0,255))+Math.round(Pt(255*Xt.b,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.fromWorkingColorSpace(Xt.copy(this),t);let n=Xt.r,i=Xt.g,r=Xt.b,o=Math.max(n,i,r),l=Math.min(n,i,r),c,a,h=(l+o)/2;if(l===o)c=0,a=0;else{let u=o-l;switch(a=h<=.5?u/(o+l):u/(2-o-l),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4}c/=6}return e.h=c,e.s=a,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.fromWorkingColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=vt){ht.fromWorkingColorSpace(Xt.copy(this),e);let t=Xt.r,n=Xt.g,i=Xt.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(Ir);let n=Js(ri.h,Ir.h,t),i=Js(ri.s,Ir.s,t),r=Js(ri.l,Ir.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new Ue;Ue.NAMES=Qh;var Kd=0,Tn=class extends Un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Dn(),this.name="",this.type="Material",this.blending=1,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wa,this.blendDst=Xa,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(r){let o=[];for(let l in r){let c=r[l];delete c.metadata,o.push(c)}return o}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wa&&(n.blendSrc=this.blendSrc),this.blendDst!==Xa&&(n.blendDst=this.blendDst),this.blendEquation!==Li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ht=class extends Tn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yf=Qd();function Qd(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let a=c-127;a<-27?(n[c]=0,n[256|c]=32768,i[c]=24,i[256|c]=24):a<-14?(n[c]=1024>>-a-14,n[256|c]=1024>>-a-14|32768,i[c]=-a-1,i[256|c]=-a-1):a<=15?(n[c]=a+15<<10,n[256|c]=a+15<<10|32768,i[c]=13,i[256|c]=13):a<128?(n[c]=31744,n[256|c]=64512,i[c]=24,i[256|c]=24):(n[c]=31744,n[256|c]=64512,i[c]=13,i[256|c]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),l=new Uint32Array(64);for(let c=1;c<1024;++c){let a=c<<13,h=0;for(;(8388608&a)==0;)a<<=1,h-=8388608;a&=-8388609,h+=947912704,r[c]=a|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(l[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:l}}var Ct=new P,Hr=new ve,Lt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ya,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Hr.fromBufferAttribute(this,t),Hr.applyMatrix3(e),this.setXY(t,Hr.x,Hr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ya&&(e.usage=this.usage),e}};var vo=class extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xo=class extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var We=class extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var eu=0,mn=new Ze,Ra=new Ot,ss=new P,ln=new gn,Xs=new gn,Bt=new P,rt=class s extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kh(e)?xo:vo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,n){return mn.makeTranslation(e,t,n),this.applyMatrix4(mn),this}scale(e,t,n){return mn.makeScale(e,t,n),this.applyMatrix4(mn),this}lookAt(e){return Ra.lookAt(e),Ra.updateMatrix(),this.applyMatrix4(Ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new We(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new P,1/0);if(e){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];Xs.setFromBufferAttribute(l),this.morphTargetsRelative?(Bt.addVectors(ln.min,Xs.min),ln.expandByPoint(Bt),Bt.addVectors(ln.max,Xs.max),ln.expandByPoint(Bt)):(ln.expandByPoint(Xs.min),ln.expandByPoint(Xs.max))}ln.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Bt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Bt));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],c=this.morphTargetsRelative;for(let a=0,h=l.count;a<h;a++)Bt.fromBufferAttribute(l,a),c&&(ss.fromBufferAttribute(e,a),Bt.add(ss)),i=Math.max(i,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.array,i=t.position.array,r=t.normal.array,o=t.uv.array,l=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*l),4));let c=this.getAttribute("tangent").array,a=[],h=[];for(let B=0;B<l;B++)a[B]=new P,h[B]=new P;let u=new P,p=new P,d=new P,f=new ve,g=new ve,m=new ve,x=new P,y=new P;function v(B,j,S){u.fromArray(i,3*B),p.fromArray(i,3*j),d.fromArray(i,3*S),f.fromArray(o,2*B),g.fromArray(o,2*j),m.fromArray(o,2*S),p.sub(u),d.sub(u),g.sub(f),m.sub(f);let H=1/(g.x*m.y-m.x*g.y);isFinite(H)&&(x.copy(p).multiplyScalar(m.y).addScaledVector(d,-g.y).multiplyScalar(H),y.copy(d).multiplyScalar(g.x).addScaledVector(p,-m.x).multiplyScalar(H),a[B].add(x),a[j].add(x),a[S].add(x),h[B].add(y),h[j].add(y),h[S].add(y))}let E=this.groups;E.length===0&&(E=[{start:0,count:n.length}]);for(let B=0,j=E.length;B<j;++B){let S=E[B],H=S.start;for(let D=H,z=H+S.count;D<z;D+=3)v(n[D+0],n[D+1],n[D+2])}let b=new P,_=new P,w=new P,L=new P;function I(B){w.fromArray(r,3*B),L.copy(w);let j=a[B];b.copy(j),b.sub(w.multiplyScalar(w.dot(j))).normalize(),_.crossVectors(L,j);let S=_.dot(h[B])<0?-1:1;c[4*B]=b.x,c[4*B+1]=b.y,c[4*B+2]=b.z,c[4*B+3]=S}for(let B=0,j=E.length;B<j;++B){let S=E[B],H=S.start;for(let D=H,z=H+S.count;D<z;D+=3)I(n[D+0]),I(n[D+1]),I(n[D+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Lt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let i=new P,r=new P,o=new P,l=new P,c=new P,a=new P,h=new P,u=new P;if(e)for(let p=0,d=e.count;p<d;p+=3){let f=e.getX(p+0),g=e.getX(p+1),m=e.getX(p+2);i.fromBufferAttribute(t,f),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),l.fromBufferAttribute(n,f),c.fromBufferAttribute(n,g),a.fromBufferAttribute(n,m),l.add(h),c.add(h),a.add(h),n.setXYZ(f,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,a.x,a.y,a.z)}else for(let p=0,d=t.count;p<d;p+=3)i.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(l,c){let a=l.array,h=l.itemSize,u=l.normalized,p=new a.constructor(c.length*h),d=0,f=0;for(let g=0,m=c.length;g<m;g++){d=l.isInterleavedBufferAttribute?c[g]*l.data.stride+l.offset:c[g]*h;for(let x=0;x<h;x++)p[f++]=a[d++]}return new Lt(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let l in i){let c=e(i[l],n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let c=[],a=r[l];for(let h=0,u=a.length;h<u;h++){let p=e(a[h],n);c.push(p)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,c=o.length;l<c;l++){let a=o[l];t.addGroup(a.start,a.count,a.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let a in c)c[a]!==void 0&&(e[a]=c[a]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let a=n[c];e.data.attributes[c]=a.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let a=this.morphAttributes[c],h=[];for(let u=0,p=a.length;u<p;u++){let d=a[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let a in i){let h=i[a];this.setAttribute(a,h.clone(t))}let r=e.morphAttributes;for(let a in r){let h=[],u=r[a];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(t));this.morphAttributes[a]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let a=0,h=o.length;a<h;a++){let u=o[a];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qc=new Ze,Ai=new Zn,Dr=new Nn,Yc=new P,rs=new P,os=new P,as=new P,Aa=new P,Ur=new P,Nr=new ve,Br=new ve,Gr=new ve,Zc=new P,Jc=new P,Kc=new P,Or=new P,kr=new P,M=class extends Ot{constructor(e=new rt,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let o=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let l=this.morphTargetInfluences;if(r&&l){Ur.set(0,0,0);for(let c=0,a=r.length;c<a;c++){let h=l[c],u=r[c];h!==0&&(Aa.fromBufferAttribute(u,e),o?Ur.addScaledVector(Aa,h):Ur.addScaledVector(Aa.sub(t),h))}t.add(Ur)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(r),Ai.copy(e.ray).recast(e.near),Dr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Dr,Yc)===null||Ai.origin.distanceToSquared(Yc)>(e.far-e.near)**2))return;qc.copy(r).invert(),Ai.copy(e.ray).applyMatrix4(qc),n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Ai)}}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,l=r.index,c=r.attributes.position,a=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(o))for(let f=0,g=p.length;f<g;f++){let m=p[f],x=o[m.materialIndex];for(let y=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));y<v;y+=3)i=Fr(this,x,e,n,a,h,u,l.getX(y),l.getX(y+1),l.getX(y+2)),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);f<g;f+=3)i=Fr(this,o,e,n,a,h,u,l.getX(f),l.getX(f+1),l.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),t.push(i));else if(c!==void 0)if(Array.isArray(o))for(let f=0,g=p.length;f<g;f++){let m=p[f],x=o[m.materialIndex];for(let y=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));y<v;y+=3)i=Fr(this,x,e,n,a,h,u,y,y+1,y+2),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);f<g;f+=3)i=Fr(this,o,e,n,a,h,u,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}};function Fr(s,e,t,n,i,r,o,l,c,a){s.getVertexPosition(l,rs),s.getVertexPosition(c,os),s.getVertexPosition(a,as);let h=(function(u,p,d,f,g,m,x,y){let v;if(v=p.side===jt?f.intersectTriangle(x,m,g,!0,y):f.intersectTriangle(g,m,x,p.side===di,y),v===null)return null;kr.copy(y),kr.applyMatrix4(u.matrixWorld);let E=d.ray.origin.distanceTo(kr);return E<d.near||E>d.far?null:{distance:E,point:kr.clone(),object:u}})(s,e,t,n,rs,os,as,Or);if(h){i&&(Nr.fromBufferAttribute(i,l),Br.fromBufferAttribute(i,c),Gr.fromBufferAttribute(i,a),h.uv=li.getInterpolation(Or,rs,os,as,Nr,Br,Gr,new ve)),r&&(Nr.fromBufferAttribute(r,l),Br.fromBufferAttribute(r,c),Gr.fromBufferAttribute(r,a),h.uv1=li.getInterpolation(Or,rs,os,as,Nr,Br,Gr,new ve),h.uv2=h.uv1),o&&(Zc.fromBufferAttribute(o,l),Jc.fromBufferAttribute(o,c),Kc.fromBufferAttribute(o,a),h.normal=li.getInterpolation(Or,rs,os,as,Zc,Jc,Kc,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:c,c:a,normal:new P,materialIndex:0};li.getNormal(rs,os,as,u.normal),h.face=u}return h}var U=class s extends rt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let l=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],a=[],h=[],u=[],p=0,d=0;function f(g,m,x,y,v,E,b,_,w,L,I){let B=E/w,j=b/L,S=E/2,H=b/2,D=_/2,z=w+1,oe=L+1,Z=0,V=0,k=new P;for(let F=0;F<oe;F++){let q=F*j-H;for(let pe=0;pe<z;pe++){let R=pe*B-S;k[g]=R*y,k[m]=q*v,k[x]=D,a.push(k.x,k.y,k.z),k[g]=0,k[m]=0,k[x]=_>0?1:-1,h.push(k.x,k.y,k.z),u.push(pe/w),u.push(1-F/L),Z+=1}}for(let F=0;F<L;F++)for(let q=0;q<w;q++){let pe=p+q+z*F,R=p+q+z*(F+1),C=p+(q+1)+z*(F+1),W=p+(q+1)+z*F;c.push(pe,R,W),c.push(R,C,W),V+=6}l.addGroup(d,V,I),d+=V,p+=Z}f("z","y","x",-1,-1,n,t,e,o,r,0),f("z","y","x",1,-1,n,t,-e,o,r,1),f("x","z","y",1,1,e,n,t,i,o,2),f("x","z","y",1,-1,e,n,-t,i,o,3),f("x","y","z",1,-1,e,t,n,i,r,4),f("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function bs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Yt(s){let e={};for(let t=0;t<s.length;t++){let n=bs(s[t]);for(let i in n)e[i]=n[i]}return e}function ed(s){return s.getRenderTarget()===null?s.outputColorSpace:ht.workingColorSpace}var tu={clone:bs,merge:Yt},Jn=class extends Tn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},or=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Ms}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gt=class extends or{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*sr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*gs*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*sr*Math.atan(Math.tan(.5*gs*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*gs*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,a=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/a,i*=o.width/c,n*=o.height/a}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ls=-90,tl=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Gt(ls,1,e,t);i.layers=this.layers,this.add(i);let r=new Gt(ls,1,e,t);r.layers=this.layers,this.add(r);let o=new Gt(ls,1,e,t);o.layers=this.layers,this.add(o);let l=new Gt(ls,1,e,t);l.layers=this.layers,this.add(l);let c=new Gt(ls,1,e,t);c.layers=this.layers,this.add(c);let a=new Gt(ls,1,e,t);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,l,c]=t;for(let a of t)this.remove(a);if(e===Ms)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==ho)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let a of t)this.add(a),a.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,c,a,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,l),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,a),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,p,d),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Eo=class extends cn{constructor(e,t,n,i,r,o,l,c,a,h){super(e=e!==void 0?e:[],t=t!==void 0?t:xs,n,i,r,o,l,c,a,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nl=class extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(Ks("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Bi?vt:In),this.texture=new Eo(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:nn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new U(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:0});r.uniforms.tEquirect.value=t;let o=new M(i,r),l=t.minFilter;return t.minFilter===so&&(t.minFilter=nn),new tl(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Ca=new P,nu=new P,iu=new Je,Jt=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ca.subVectors(n,t).cross(nu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ca),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||iu.getNormalMatrix(e),i=this.coplanarPoint(Ca).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ci=new Nn,zr=new P,ws=class{constructor(e=new Jt,t=new Jt,n=new Jt,i=new Jt,r=new Jt,o=new Jt){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(i),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,r=i[0],o=i[1],l=i[2],c=i[3],a=i[4],h=i[5],u=i[6],p=i[7],d=i[8],f=i[9],g=i[10],m=i[11],x=i[12],y=i[13],v=i[14],E=i[15];if(n[0].setComponents(c-r,p-a,m-d,E-x).normalize(),n[1].setComponents(c+r,p+a,m+d,E+x).normalize(),n[2].setComponents(c+o,p+h,m+f,E+y).normalize(),n[3].setComponents(c-o,p-h,m-f,E-y).normalize(),n[4].setComponents(c-l,p-u,m-g,E-v).normalize(),t===Ms)n[5].setComponents(c+l,p+u,m+g,E+v).normalize();else{if(t!==ho)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(l,u,g,v).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(e){return Ci.center.set(0,0,0),Ci.radius=.7071067811865476,Ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(zr.x=i.normal.x>0?e.max.x:e.min.x,zr.y=i.normal.y>0?e.max.y:e.min.y,zr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(zr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function td(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function su(s,e){let t=e.isWebGL2,n=new WeakMap;return{get:function(i){return i.isInterleavedBufferAttribute&&(i=i.data),n.get(i)},remove:function(i){i.isInterleavedBufferAttribute&&(i=i.data);let r=n.get(i);r&&(s.deleteBuffer(r.buffer),n.delete(i))},update:function(i,r){if(i.isGLBufferAttribute){let l=n.get(i);return void((!l||l.version<i.version)&&n.set(i,{buffer:i.buffer,type:i.type,bytesPerElement:i.elementSize,version:i.version}))}i.isInterleavedBufferAttribute&&(i=i.data);let o=n.get(i);if(o===void 0)n.set(i,(function(l,c){let a=l.array,h=l.usage,u=a.byteLength,p=s.createBuffer(),d;if(s.bindBuffer(c,p),s.bufferData(c,a,h),l.onUploadCallback(),a instanceof Float32Array)d=s.FLOAT;else if(a instanceof Uint16Array)if(l.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");d=s.HALF_FLOAT}else d=s.UNSIGNED_SHORT;else if(a instanceof Int16Array)d=s.SHORT;else if(a instanceof Uint32Array)d=s.UNSIGNED_INT;else if(a instanceof Int32Array)d=s.INT;else if(a instanceof Int8Array)d=s.BYTE;else if(a instanceof Uint8Array)d=s.UNSIGNED_BYTE;else{if(!(a instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);d=s.UNSIGNED_BYTE}return{buffer:p,type:d,bytesPerElement:a.BYTES_PER_ELEMENT,version:l.version,size:u}})(i,r));else if(o.version<i.version){if(o.size!==i.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(l,c,a){let h=c.array,u=c._updateRange,p=c.updateRanges;if(s.bindBuffer(a,l),u.count===-1&&p.length===0&&s.bufferSubData(a,0,h),p.length!==0){for(let d=0,f=p.length;d<f;d++){let g=p[d];t?s.bufferSubData(a,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count):s.bufferSubData(a,g.start*h.BYTES_PER_ELEMENT,h.subarray(g.start,g.start+g.count))}c.clearUpdateRanges()}u.count!==-1&&(t?s.bufferSubData(a,u.offset*h.BYTES_PER_ELEMENT,h,u.offset,u.count):s.bufferSubData(a,u.offset*h.BYTES_PER_ELEMENT,h.subarray(u.offset,u.offset+u.count)),u.count=-1),c.onUploadCallback()})(o.buffer,i,r),o.version=i.version}}}}var sn=class s extends rt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,l=Math.floor(n),c=Math.floor(i),a=l+1,h=c+1,u=e/l,p=t/c,d=[],f=[],g=[],m=[];for(let x=0;x<h;x++){let y=x*p-o;for(let v=0;v<a;v++){let E=v*u-r;f.push(E,-y,0),g.push(0,0,1),m.push(v/l),m.push(1-x/c)}}for(let x=0;x<c;x++)for(let y=0;y<l;y++){let v=y+a*x,E=y+a*(x+1),b=y+1+a*(x+1),_=y+1+a*x;d.push(v,E,_),d.push(E,b,_)}this.setIndex(d),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(g,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Ye={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Re={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Pn={basic:{uniforms:Yt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Yt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Yt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Yt([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Yt([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Yt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Yt([Re.points,Re.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Yt([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Yt([Re.common,Re.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Yt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Yt([Re.sprite,Re.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Yt([Re.common,Re.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Yt([Re.lights,Re.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Pn.physical={uniforms:Yt([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Vr={r:0,b:0,g:0};function ru(s,e,t,n,i,r,o){let l=new Ue(0),c,a,h=r===!0?0:1,u=null,p=0,d=null;function f(g,m){g.getRGB(Vr,ed(s)),n.buffers.color.setClear(Vr.r,Vr.g,Vr.b,m,o)}return{getClearColor:function(){return l},setClearColor:function(g,m=1){l.set(g),h=m,f(l,h)},getClearAlpha:function(){return h},setClearAlpha:function(g){h=g,f(l,h)},render:function(g,m){let x=!1,y=m.isScene===!0?m.background:null;y&&y.isTexture&&(y=(m.backgroundBlurriness>0?t:e).get(y)),y===null?f(l,h):y&&y.isColor&&(f(y,1),x=!0);let v=s.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Vo)?(a===void 0&&(a=new M(new U(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:bs(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(E,b,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(a)),a.material.uniforms.envMap.value=y,a.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,a.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,a.material.toneMapped=ht.getTransfer(y.colorSpace)!==mt,u===y&&p===y.version&&d===s.toneMapping||(a.material.needsUpdate=!0,u=y,p=y.version,d=s.toneMapping),a.layers.enableAll(),g.unshift(a,a.geometry,a.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new M(new sn(2,2),new Jn({name:"BackgroundMaterial",uniforms:bs(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=ht.getTransfer(y.colorSpace)!==mt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),u===y&&p===y.version&&d===s.toneMapping||(c.material.needsUpdate=!0,u=y,p=y.version,d=s.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}}}function ou(s,e,t,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,l={},c=d(null),a=c,h=!1;function u(b){return n.isWebGL2?s.bindVertexArray(b):r.bindVertexArrayOES(b)}function p(b){return n.isWebGL2?s.deleteVertexArray(b):r.deleteVertexArrayOES(b)}function d(b){let _=[],w=[],L=[];for(let I=0;I<i;I++)_[I]=0,w[I]=0,L[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:w,attributeDivisors:L,object:b,attributes:{},index:null}}function f(){let b=a.newAttributes;for(let _=0,w=b.length;_<w;_++)b[_]=0}function g(b){m(b,0)}function m(b,_){let w=a.newAttributes,L=a.enabledAttributes,I=a.attributeDivisors;w[b]=1,L[b]===0&&(s.enableVertexAttribArray(b),L[b]=1),I[b]!==_&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](b,_),I[b]=_)}function x(){let b=a.newAttributes,_=a.enabledAttributes;for(let w=0,L=_.length;w<L;w++)_[w]!==b[w]&&(s.disableVertexAttribArray(w),_[w]=0)}function y(b,_,w,L,I,B,j){j===!0?s.vertexAttribIPointer(b,_,w,I,B):s.vertexAttribPointer(b,_,w,L,I,B)}function v(){E(),h=!0,a!==c&&(a=c,u(a.object))}function E(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:function(b,_,w,L,I){let B=!1;if(o){let j=(function(S,H,D){let z=D.wireframe===!0,oe=l[S.id];oe===void 0&&(oe={},l[S.id]=oe);let Z=oe[H.id];Z===void 0&&(Z={},oe[H.id]=Z);let V=Z[z];return V===void 0&&(V=d(n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()),Z[z]=V),V})(L,w,_);a!==j&&(a=j,u(a.object)),B=(function(S,H,D,z){let oe=a.attributes,Z=H.attributes,V=0,k=D.getAttributes();for(let F in k)if(k[F].location>=0){let q=oe[F],pe=Z[F];if(pe===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(pe=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(pe=S.instanceColor)),q===void 0||q.attribute!==pe||pe&&q.data!==pe.data)return!0;V++}return a.attributesNum!==V||a.index!==z})(b,L,w,I),B&&(function(S,H,D,z){let oe={},Z=H.attributes,V=0,k=D.getAttributes();for(let F in k)if(k[F].location>=0){let q=Z[F];q===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(q=S.instanceColor));let pe={};pe.attribute=q,q&&q.data&&(pe.data=q.data),oe[F]=pe,V++}a.attributes=oe,a.attributesNum=V,a.index=z})(b,L,w,I)}else{let j=_.wireframe===!0;a.geometry===L.id&&a.program===w.id&&a.wireframe===j||(a.geometry=L.id,a.program=w.id,a.wireframe=j,B=!0)}I!==null&&t.update(I,s.ELEMENT_ARRAY_BUFFER),(B||h)&&(h=!1,(function(j,S,H,D){if(n.isWebGL2===!1&&(j.isInstancedMesh||D.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;f();let z=D.attributes,oe=H.getAttributes(),Z=S.defaultAttributeValues;for(let V in oe){let k=oe[V];if(k.location>=0){let F=z[V];if(F===void 0&&(V==="instanceMatrix"&&j.instanceMatrix&&(F=j.instanceMatrix),V==="instanceColor"&&j.instanceColor&&(F=j.instanceColor)),F!==void 0){let q=F.normalized,pe=F.itemSize,R=t.get(F);if(R===void 0)continue;let C=R.buffer,W=R.type,ae=R.bytesPerElement,G=n.isWebGL2===!0&&(W===s.INT||W===s.UNSIGNED_INT||F.gpuType===Vh);if(F.isInterleavedBufferAttribute){let se=F.data,X=se.stride,$=F.offset;if(se.isInstancedInterleavedBuffer){for(let ne=0;ne<k.locationSize;ne++)m(k.location+ne,se.meshPerAttribute);j.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ne=0;ne<k.locationSize;ne++)g(k.location+ne);s.bindBuffer(s.ARRAY_BUFFER,C);for(let ne=0;ne<k.locationSize;ne++)y(k.location+ne,pe/k.locationSize,W,q,X*ae,($+pe/k.locationSize*ne)*ae,G)}else{if(F.isInstancedBufferAttribute){for(let se=0;se<k.locationSize;se++)m(k.location+se,F.meshPerAttribute);j.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let se=0;se<k.locationSize;se++)g(k.location+se);s.bindBuffer(s.ARRAY_BUFFER,C);for(let se=0;se<k.locationSize;se++)y(k.location+se,pe/k.locationSize,W,q,pe*ae,pe/k.locationSize*se*ae,G)}}else if(Z!==void 0){let q=Z[V];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(k.location,q);break;case 3:s.vertexAttrib3fv(k.location,q);break;case 4:s.vertexAttrib4fv(k.location,q);break;default:s.vertexAttrib1fv(k.location,q)}}}}x()})(b,_,w,L),I!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))},reset:v,resetDefaultState:E,dispose:function(){v();for(let b in l){let _=l[b];for(let w in _){let L=_[w];for(let I in L)p(L[I].object),delete L[I];delete _[w]}delete l[b]}},releaseStatesOfGeometry:function(b){if(l[b.id]===void 0)return;let _=l[b.id];for(let w in _){let L=_[w];for(let I in L)p(L[I].object),delete L[I];delete _[w]}delete l[b.id]},releaseStatesOfProgram:function(b){for(let _ in l){let w=l[_];if(w[b.id]===void 0)continue;let L=w[b.id];for(let I in L)p(L[I].object),delete L[I];delete w[b.id]}},initAttributes:f,enableAttribute:g,disableUnusedAttributes:x}}function au(s,e,t,n){let i=n.isWebGL2,r;this.setMode=function(o){r=o},this.render=function(o,l){s.drawArrays(r,o,l),t.update(l,r,1)},this.renderInstances=function(o,l,c){if(c===0)return;let a,h;if(i)a=s,h="drawArraysInstanced";else if(a=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",a===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");a[h](r,o,l,c),t.update(l,r,c)},this.renderMultiDraw=function(o,l,c){if(c===0)return;let a=e.get("WEBGL_multi_draw");if(a===null)for(let h=0;h<c;h++)this.render(o[h],l[h]);else{a.multiDrawArraysWEBGL(r,o,0,l,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,r,1)}}}function lu(s,e,t){let n;function i(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let r=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=i(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=r||e.has("WEBGL_draw_buffers"),a=t.logarithmicDepthBuffer===!0,h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_TEXTURE_SIZE),d=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),g=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),m=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),y=u>0,v=r||e.has("OES_texture_float");return{isWebGL2:r,drawBuffers:c,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:i,precision:o,logarithmicDepthBuffer:a,maxTextures:h,maxVertexTextures:u,maxTextureSize:p,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:g,maxVaryings:m,maxFragmentUniforms:x,vertexTextures:y,floatFragmentTextures:v,floatVertexTextures:y&&v,maxSamples:r?s.getParameter(s.MAX_SAMPLES):0}}function cu(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Jt,l=new Je,c={value:null,needsUpdate:!1};function a(h,u,p,d){let f=h!==null?h.length:0,g=null;if(f!==0){if(g=c.value,d!==!0||g===null){let m=p+4*f,x=u.matrixWorldInverse;l.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,v=p;y!==f;++y,v+=4)o.copy(h[y]).applyMatrix4(x,l),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,g}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||n!==0||i;return i=u,n=h.length,p},this.beginShadows=function(){r=!0,a(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=a(h,u,0)},this.setState=function(h,u,p){let d=h.clippingPlanes,f=h.clipIntersection,g=h.clipShadows,m=s.get(h);if(!i||d===null||d.length===0||r&&!g)r?a(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let x=r?0:n,y=4*x,v=m.clippingState||null;c.value=v,v=a(d,u,y,p);for(let E=0;E!==y;++E)v[E]=t[E];m.clippingState=v,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=x}}}function hu(s){let e=new WeakMap;function t(i,r){return r===ja?i.mapping=xs:r===$a&&(i.mapping=Es),i}function n(i){let r=i.target;r.removeEventListener("dispose",n);let o=e.get(r);o!==void 0&&(e.delete(r),o.dispose())}return{get:function(i){if(i&&i.isTexture){let r=i.mapping;if(r===ja||r===$a){if(e.has(i))return t(e.get(i).texture,i.mapping);{let o=i.image;if(o&&o.height>0){let l=new nl(o.height/2);return l.fromEquirectangularTexture(s,i),e.set(i,l),i.addEventListener("dispose",n),t(l.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var _o=class extends or{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,l=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=a*this.view.offsetX,o=r+a*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qc=[.125,.215,.35,.446,.526,.582],js=20,Pa=new _o,eh=new Ue,La=null,Ia=0,Ha=0,Pi=(1+Math.sqrt(5))/2,cs=1/Pi,th=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,Pi,cs),new P(0,Pi,-cs),new P(cs,0,Pi),new P(-cs,0,Pi),new P(Pi,cs,0),new P(-Pi,cs,0)],Mo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){La=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(La,Ia,Ha),e.scissorTest=!1,Wr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xs||e.mapping===Es?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),La=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:ir,format:Ln,colorSpace:qn,depthBuffer:!1},i=nh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(o){let l=[],c=[],a=[],h=o,u=o-4+1+Qc.length;for(let p=0;p<u;p++){let d=Math.pow(2,h);c.push(d);let f=1/d;p>o-4?f=Qc[p-o+4-1]:p===0&&(f=0),a.push(f);let g=1/(d-2),m=-g,x=1+g,y=[m,m,x,m,x,x,m,m,x,x,m,x],v=6,E=6,b=3,_=2,w=1,L=new Float32Array(b*E*v),I=new Float32Array(_*E*v),B=new Float32Array(w*E*v);for(let S=0;S<v;S++){let H=S%3*2/3-1,D=S>2?0:-1,z=[H,D,0,H+2/3,D,0,H+2/3,D+1,0,H,D,0,H+2/3,D+1,0,H,D+1,0];L.set(z,b*E*S),I.set(y,_*E*S);let oe=[S,S,S,S,S,S];B.set(oe,w*E*S)}let j=new rt;j.setAttribute("position",new Lt(L,b)),j.setAttribute("uv",new Lt(I,_)),j.setAttribute("faceIndex",new Lt(B,w)),l.push(j),h>4&&h--}return{lodPlanes:l,sizeLods:c,sigmas:a}})(r)),this._blurMaterial=(function(o,l,c){let a=new Float32Array(js),h=new P(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:js,CUBEUV_TEXEL_WIDTH:1/l,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(r,e,t)}return i}_compileMaterial(e){let t=new M(this._lodPlanes[0],e);this._renderer.compile(t,Pa)}_sceneToCubeUV(e,t,n,i){let r=new Gt(90,1,t,n),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,a=c.autoClear,h=c.toneMapping;c.getClearColor(eh),c.toneMapping=ci,c.autoClear=!1;let u=new Ht({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),p=new M(new U,u),d=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,d=!0):(u.color.copy(eh),d=!0);for(let g=0;g<6;g++){let m=g%3;m===0?(r.up.set(0,o[g],0),r.lookAt(l[g],0,0)):m===1?(r.up.set(0,0,o[g]),r.lookAt(0,l[g],0)):(r.up.set(0,o[g],0),r.lookAt(0,0,l[g]));let x=this._cubeSize;Wr(i,m*x,g>2?x:0,x,x),c.setRenderTarget(i),d&&c.render(p,r),c.render(e,r)}p.geometry.dispose(),p.material.dispose(),c.toneMapping=h,c.autoClear=a,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===xs||e.mapping===Es;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ih());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new M(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let l=this._cubeSize;Wr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Pa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=th[(i-1)%th.length];this._blur(e,i-1,i,r,o)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,l){let c=this._renderer,a=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new M(this._lodPlanes[i],a),u=a.uniforms,p=this._sizeLods[n]-1,d=isFinite(r)?Math.PI/(2*p):2*Math.PI/39,f=r/d,g=isFinite(r)?1+Math.floor(3*f):js;g>js&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let m=[],x=0;for(let E=0;E<js;++E){let b=E/f,_=Math.exp(-b*b/2);m.push(_),E===0?x+=_:E<g&&(x+=2*_)}for(let E=0;E<m.length;E++)m[E]=m[E]/x;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",l&&(u.poleAxis.value=l);let{_lodMax:y}=this;u.dTheta.value=d,u.mipInt.value=y-n;let v=this._sizeLods[i];Wr(t,3*v*(i>y-4?i-y+4:0),4*(this._cubeSize-v),3*v,2*v),c.setRenderTarget(t),c.render(h,Pa)}};function nh(s,e,t){let n=new Yn(s,e,t);return n.texture.mapping=Vo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function ih(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function sh(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Yl(){return`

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
	`}function du(s){let e=new WeakMap,t=null;function n(i){let r=i.target;r.removeEventListener("dispose",n);let o=e.get(r);o!==void 0&&(e.delete(r),o.dispose())}return{get:function(i){if(i&&i.isTexture){let r=i.mapping,o=r===ja||r===$a,l=r===xs||r===Es;if(o||l){if(i.isRenderTargetTexture&&i.needsPMREMUpdate===!0){i.needsPMREMUpdate=!1;let c=e.get(i);return t===null&&(t=new Mo(s)),c=o?t.fromEquirectangular(i,c):t.fromCubemap(i,c),e.set(i,c),c.texture}if(e.has(i))return e.get(i).texture;{let c=i.image;if(o&&c&&c.height>0||l&&c&&(function(a){let h=0,u=6;for(let p=0;p<u;p++)a[p]!==void 0&&h++;return h===u})(c)){t===null&&(t=new Mo(s));let a=o?t.fromEquirectangular(i):t.fromCubemap(i);return e.set(i,a),i.addEventListener("dispose",n),a.texture}return null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function uu(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function pu(s,e,t,n){let i={},r=new WeakMap;function o(c){let a=c.target;a.index!==null&&e.remove(a.index);for(let u in a.attributes)e.remove(a.attributes[u]);for(let u in a.morphAttributes){let p=a.morphAttributes[u];for(let d=0,f=p.length;d<f;d++)e.remove(p[d])}a.removeEventListener("dispose",o),delete i[a.id];let h=r.get(a);h&&(e.remove(h),r.delete(a)),n.releaseStatesOfGeometry(a),a.isInstancedBufferGeometry===!0&&delete a._maxInstanceCount,t.memory.geometries--}function l(c){let a=[],h=c.index,u=c.attributes.position,p=0;if(h!==null){let g=h.array;p=h.version;for(let m=0,x=g.length;m<x;m+=3){let y=g[m+0],v=g[m+1],E=g[m+2];a.push(y,v,v,E,E,y)}}else{if(u===void 0)return;{let g=u.array;p=u.version;for(let m=0,x=g.length/3-1;m<x;m+=3){let y=m+0,v=m+1,E=m+2;a.push(y,v,v,E,E,y)}}}let d=new(Kh(a)?xo:vo)(a,1);d.version=p;let f=r.get(c);f&&e.remove(f),r.set(c,d)}return{get:function(c,a){return i[a.id]===!0||(a.addEventListener("dispose",o),i[a.id]=!0,t.memory.geometries++),a},update:function(c){let a=c.attributes;for(let u in a)e.update(a[u],s.ARRAY_BUFFER);let h=c.morphAttributes;for(let u in h){let p=h[u];for(let d=0,f=p.length;d<f;d++)e.update(p[d],s.ARRAY_BUFFER)}},getWireframeAttribute:function(c){let a=r.get(c);if(a){let h=c.index;h!==null&&a.version<h.version&&l(c)}else l(c);return r.get(c)}}}function fu(s,e,t,n){let i=n.isWebGL2,r,o,l;this.setMode=function(c){r=c},this.setIndex=function(c){o=c.type,l=c.bytesPerElement},this.render=function(c,a){s.drawElements(r,a,o,c*l),t.update(a,r,1)},this.renderInstances=function(c,a,h){if(h===0)return;let u,p;if(i)u=s,p="drawElementsInstanced";else if(u=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",u===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");u[p](r,a,o,c*l,h),t.update(a,r,h)},this.renderMultiDraw=function(c,a,h){if(h===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<h;p++)this.render(c[p]/l,a[p]);else{u.multiDrawElementsWEBGL(r,a,0,o,c,0,h);let p=0;for(let d=0;d<h;d++)p+=a[d];t.update(p,r,1)}}}function mu(s){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case s.TRIANGLES:e.triangles+=i*(t/3);break;case s.LINES:e.lines+=i*(t/2);break;case s.LINE_STRIP:e.lines+=i*(t-1);break;case s.LINE_LOOP:e.lines+=i*t;break;case s.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function gu(s,e){return s[0]-e[0]}function yu(s,e){return Math.abs(e[1])-Math.abs(s[1])}function vu(s,e,t){let n={},i=new Float32Array(8),r=new WeakMap,o=new pt,l=[];for(let c=0;c<8;c++)l[c]=[c,0];return{update:function(c,a,h){let u=c.morphTargetInfluences;if(e.isWebGL2===!0){let p=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=p!==void 0?p.length:0,f=r.get(a);if(f===void 0||f.count!==d){let H=function(){j.dispose(),r.delete(a),a.removeEventListener("dispose",H)};f!==void 0&&f.texture.dispose();let x=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,E=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;x===!0&&(w=1),y===!0&&(w=2),v===!0&&(w=3);let L=a.attributes.position.count*w,I=1;L>e.maxTextureSize&&(I=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);let B=new Float32Array(L*I*4*d),j=new go(B,L,I,d);j.type=ai,j.needsUpdate=!0;let S=4*w;for(let D=0;D<d;D++){let z=E[D],oe=b[D],Z=_[D],V=L*I*4*D;for(let k=0;k<z.count;k++){let F=k*S;x===!0&&(o.fromBufferAttribute(z,k),B[V+F+0]=o.x,B[V+F+1]=o.y,B[V+F+2]=o.z,B[V+F+3]=0),y===!0&&(o.fromBufferAttribute(oe,k),B[V+F+4]=o.x,B[V+F+5]=o.y,B[V+F+6]=o.z,B[V+F+7]=0),v===!0&&(o.fromBufferAttribute(Z,k),B[V+F+8]=o.x,B[V+F+9]=o.y,B[V+F+10]=o.z,B[V+F+11]=Z.itemSize===4?o.w:1)}}f={count:d,texture:j,size:new ve(L,I)},r.set(a,f),a.addEventListener("dispose",H)}let g=0;for(let x=0;x<u.length;x++)g+=u[x];let m=a.morphTargetsRelative?1:1-g;h.getUniforms().setValue(s,"morphTargetBaseInfluence",m),h.getUniforms().setValue(s,"morphTargetInfluences",u),h.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}else{let p=u===void 0?0:u.length,d=n[a.id];if(d===void 0||d.length!==p){d=[];for(let y=0;y<p;y++)d[y]=[y,0];n[a.id]=d}for(let y=0;y<p;y++){let v=d[y];v[0]=y,v[1]=u[y]}d.sort(yu);for(let y=0;y<8;y++)y<p&&d[y][1]?(l[y][0]=d[y][0],l[y][1]=d[y][1]):(l[y][0]=Number.MAX_SAFE_INTEGER,l[y][1]=0);l.sort(gu);let f=a.morphAttributes.position,g=a.morphAttributes.normal,m=0;for(let y=0;y<8;y++){let v=l[y],E=v[0],b=v[1];E!==Number.MAX_SAFE_INTEGER&&b?(f&&a.getAttribute("morphTarget"+y)!==f[E]&&a.setAttribute("morphTarget"+y,f[E]),g&&a.getAttribute("morphNormal"+y)!==g[E]&&a.setAttribute("morphNormal"+y,g[E]),i[y]=b,m+=b):(f&&a.hasAttribute("morphTarget"+y)===!0&&a.deleteAttribute("morphTarget"+y),g&&a.hasAttribute("morphNormal"+y)===!0&&a.deleteAttribute("morphNormal"+y),i[y]=0)}let x=a.morphTargetsRelative?1:1-m;h.getUniforms().setValue(s,"morphTargetBaseInfluence",x),h.getUniforms().setValue(s,"morphTargetInfluences",i)}}}}function xu(s,e,t,n){let i=new WeakMap;function r(o){let l=o.target;l.removeEventListener("dispose",r),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(o){let l=n.render.frame,c=o.geometry,a=e.get(o,c);if(i.get(a)!==l&&(e.update(a),i.set(a,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",r)===!1&&o.addEventListener("dispose",r),i.get(o)!==l&&(t.update(o.instanceMatrix,s.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,s.ARRAY_BUFFER),i.set(o,l))),o.isSkinnedMesh){let h=o.skeleton;i.get(h)!==l&&(h.update(),i.set(h,l))}return a},dispose:function(){i=new WeakMap}}}var bo=class extends cn{constructor(e,t,n,i,r,o,l,c,a,h){if((h=h!==void 0?h:Ni)!==Ni&&h!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ni&&(n=oi),n===void 0&&h===_s&&(n=Ui),super(null,i,r,o,l,c,h,n,a),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=l!==void 0?l:Zt,this.minFilter=c!==void 0?c:Zt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},nd=new cn,id=new bo(1,1);id.compareFunction=515;var sd=new go,rd=new el,od=new Eo,rh=[],oh=[],ah=new Float32Array(16),lh=new Float32Array(9),ch=new Float32Array(4);function Ps(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=rh[i];if(r===void 0&&(r=new Float32Array(i),rh[i]=r),e!==0){n.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,s[o].toArray(r,l)}return r}function Dt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ut(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Xo(s,e){let t=oh[e];t===void 0&&(t=new Int32Array(e),oh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Eu(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function _u(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;s.uniform2fv(this.addr,e),Ut(t,e)}}function Mu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;s.uniform3fv(this.addr,e),Ut(t,e)}}function bu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;s.uniform4fv(this.addr,e),Ut(t,e)}}function wu(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,n))return;ch.set(n),s.uniformMatrix2fv(this.addr,!1,ch),Ut(t,n)}}function Tu(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,n))return;lh.set(n),s.uniformMatrix3fv(this.addr,!1,lh),Ut(t,n)}}function Su(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,n))return;ah.set(n),s.uniformMatrix4fv(this.addr,!1,ah),Ut(t,n)}}function Ru(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Au(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;s.uniform2iv(this.addr,e),Ut(t,e)}}function Cu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;s.uniform3iv(this.addr,e),Ut(t,e)}}function Pu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;s.uniform4iv(this.addr,e),Ut(t,e)}}function Lu(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Iu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;s.uniform2uiv(this.addr,e),Ut(t,e)}}function Hu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;s.uniform3uiv(this.addr,e),Ut(t,e)}}function Du(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;s.uniform4uiv(this.addr,e),Ut(t,e)}}function Uu(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?id:nd;t.setTexture2D(e||r,i)}function Nu(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||rd,i)}function Bu(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||od,i)}function Gu(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||sd,i)}function Ou(s,e){s.uniform1fv(this.addr,e)}function ku(s,e){let t=Ps(e,this.size,2);s.uniform2fv(this.addr,t)}function Fu(s,e){let t=Ps(e,this.size,3);s.uniform3fv(this.addr,t)}function zu(s,e){let t=Ps(e,this.size,4);s.uniform4fv(this.addr,t)}function Vu(s,e){let t=Ps(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Wu(s,e){let t=Ps(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Xu(s,e){let t=Ps(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function ju(s,e){s.uniform1iv(this.addr,e)}function $u(s,e){s.uniform2iv(this.addr,e)}function qu(s,e){s.uniform3iv(this.addr,e)}function Yu(s,e){s.uniform4iv(this.addr,e)}function Zu(s,e){s.uniform1uiv(this.addr,e)}function Ju(s,e){s.uniform2uiv(this.addr,e)}function Ku(s,e){s.uniform3uiv(this.addr,e)}function Qu(s,e){s.uniform4uiv(this.addr,e)}function ep(s,e,t){let n=this.cache,i=e.length,r=Xo(t,i);Dt(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||nd,r[o])}function tp(s,e,t){let n=this.cache,i=e.length,r=Xo(t,i);Dt(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||rd,r[o])}function np(s,e,t){let n=this.cache,i=e.length,r=Xo(t,i);Dt(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||od,r[o])}function ip(s,e,t){let n=this.cache,i=e.length,r=Xo(t,i);Dt(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||sd,r[o])}var il=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return Eu;case 35664:return _u;case 35665:return Mu;case 35666:return bu;case 35674:return wu;case 35675:return Tu;case 35676:return Su;case 5124:case 35670:return Ru;case 35667:case 35671:return Au;case 35668:case 35672:return Cu;case 35669:case 35673:return Pu;case 5125:return Lu;case 36294:return Iu;case 36295:return Hu;case 36296:return Du;case 35678:case 36198:case 36298:case 36306:case 35682:return Uu;case 35679:case 36299:case 36307:return Nu;case 35680:case 36300:case 36308:case 36293:return Bu;case 36289:case 36303:case 36311:case 36292:return Gu}})(t.type)}},sl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return Ou;case 35664:return ku;case 35665:return Fu;case 35666:return zu;case 35674:return Vu;case 35675:return Wu;case 35676:return Xu;case 5124:case 35670:return ju;case 35667:case 35671:return $u;case 35668:case 35672:return qu;case 35669:case 35673:return Yu;case 5125:return Zu;case 36294:return Ju;case 36295:return Ku;case 36296:return Qu;case 35678:case 36198:case 36298:case 36306:case 35682:return ep;case 35679:case 36299:case 36307:return tp;case 35680:case 36300:case 36308:case 36293:return np;case 36289:case 36303:case 36311:case 36292:return ip}})(t.type)}},rl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let l=i[r];l.setValue(e,t[l.id],n)}}},Da=/(\w+)(\])?(\[|\.)?/g;function hh(s,e){s.seq.push(e),s.map[e.id]=e}function sp(s,e,t){let n=s.name,i=n.length;for(Da.lastIndex=0;;){let r=Da.exec(n),o=Da.lastIndex,l=r[1],c=r[2]==="]",a=r[3];if(c&&(l|=0),a===void 0||a==="["&&o+2===i){hh(t,a===void 0?new il(l,s,e):new sl(l,s,e));break}{let h=t.map[l];h===void 0&&(h=new rl(l),hh(t,h)),t=h}}}var vs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i);sp(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let l=t[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function dh(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var rp=37297,op=0;function uh(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+(function(l,c){let a=l.split(`
`),h=[],u=Math.max(c-6,0),p=Math.min(c+6,a.length);for(let d=u;d<p;d++){let f=d+1;h.push(`${f===c?">":" "} ${f}: ${a[d]}`)}return h.join(`
`)})(s.getShaderSource(e),o)}return i}function ap(s,e){let t=(function(n){let i=ht.getPrimaries(ht.workingColorSpace),r=ht.getPrimaries(n),o;switch(i===r?o="":i===co&&r===lo?o="LinearDisplayP3ToLinearSRGB":i===lo&&r===co&&(o="LinearSRGBToLinearDisplayP3"),n){case qn:case Wo:return[o,"LinearTransferOETF"];case vt:case ql:return[o,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[o,"LinearTransferOETF"]}})(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function lp(s,e){let t;switch(e){case Dd:t="Linear";break;case Ud:t="Reinhard";break;case Nd:t="OptimizedCineon";break;case jl:t="ACESFilmic";break;case Gd:t="AgX";break;case Bd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function hs(s){return s!==""}function ph(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var cp=/^[ \t]*#include +<([\w\d./]+)>/gm;function ol(s){return s.replace(cp,dp)}var hp=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function dp(s,e){let t=Ye[e];if(t===void 0){let n=hp.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return ol(t)}var up=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mh(s){return s.replace(up,pp)}function pp(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function gh(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function fp(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,c=(function(S){let H="SHADOWMAP_TYPE_BASIC";return S.shadowMapType===kh?H="SHADOWMAP_TYPE_PCF":S.shadowMapType===Wl?H="SHADOWMAP_TYPE_PCF_SOFT":S.shadowMapType===jn&&(H="SHADOWMAP_TYPE_VSM"),H})(t),a=(function(S){let H="ENVMAP_TYPE_CUBE";if(S.envMap)switch(S.envMapMode){case xs:case Es:H="ENVMAP_TYPE_CUBE";break;case Vo:H="ENVMAP_TYPE_CUBE_UV"}return H})(t),h=(function(S){let H="ENVMAP_MODE_REFLECTION";return S.envMap&&S.envMapMode===Es&&(H="ENVMAP_MODE_REFRACTION"),H})(t),u=(function(S){let H="ENVMAP_BLENDING_NONE";if(S.envMap)switch(S.combine){case Fh:H="ENVMAP_BLENDING_MULTIPLY";break;case Id:H="ENVMAP_BLENDING_MIX";break;case Hd:H="ENVMAP_BLENDING_ADD"}return H})(t),p=(function(S){let H=S.envMapCubeUVHeight;if(H===null)return null;let D=Math.log2(H)-2,z=1/H;return{texelWidth:1/(3*Math.max(Math.pow(2,D),112)),texelHeight:z,maxMip:D}})(t),d=t.isWebGL2?"":(function(S){return[S.extensionDerivatives||S.envMapCubeUVHeight||S.bumpMap||S.normalMapTangentSpace||S.clearcoatNormalMap||S.flatShading||S.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(S.extensionFragDepth||S.logarithmicDepthBuffer)&&S.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",S.extensionDrawBuffers&&S.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(S.extensionShaderTextureLOD||S.envMap||S.transmission)&&S.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(hs).join(`
`)})(t),f=(function(S){return[S.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(hs).join(`
`)})(t),g=(function(S){let H=[];for(let D in S){let z=S[D];z!==!1&&H.push("#define "+D+" "+z)}return H.join(`
`)})(r),m=i.createProgram(),x,y,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(hs).join(`
`),x.length>0&&(x+=`
`),y=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(hs).join(`
`),y.length>0&&(y+=`
`)):(x=[gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hs).join(`
`),y=[d,gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+a:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?Ye.tonemapping_pars_fragment:"",t.toneMapping!==ci?lp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,ap("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hs).join(`
`)),o=ol(o),o=ph(o,t),o=fh(o,t),l=ol(l),l=ph(l,t),l=fh(l,t),o=mh(o),l=mh(l),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[f,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let E=v+x+o,b=v+y+l,_=dh(i,i.VERTEX_SHADER,E),w=dh(i,i.FRAGMENT_SHADER,b);function L(S){if(s.debug.checkShaderErrors){let H=i.getProgramInfoLog(m).trim(),D=i.getShaderInfoLog(_).trim(),z=i.getShaderInfoLog(w).trim(),oe=!0,Z=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(oe=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,_,w);else{let V=uh(i,_,"vertex"),k=uh(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+H+`
`+V+`
`+k)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):D!==""&&z!==""||(Z=!1);Z&&(S.diagnostics={runnable:oe,programLog:H,vertexShader:{log:D,prefix:x},fragmentShader:{log:z,prefix:y}})}i.deleteShader(_),i.deleteShader(w),I=new vs(i,m),B=(function(H,D){let z={},oe=H.getProgramParameter(D,H.ACTIVE_ATTRIBUTES);for(let Z=0;Z<oe;Z++){let V=H.getActiveAttrib(D,Z),k=V.name,F=1;V.type===H.FLOAT_MAT2&&(F=2),V.type===H.FLOAT_MAT3&&(F=3),V.type===H.FLOAT_MAT4&&(F=4),z[k]={type:V.type,location:H.getAttribLocation(D,k),locationSize:F}}return z})(i,m)}let I,B;i.attachShader(m,_),i.attachShader(m,w),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m),this.getUniforms=function(){return I===void 0&&L(this),I},this.getAttributes=function(){return B===void 0&&L(this),B};let j=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return j===!1&&(j=i.getProgramParameter(m,rp)),j},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=op++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=w,this}var mp=0,al=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ll(e),t.set(e,n)),n}},ll=class{constructor(e){this.id=mp++,this.code=e,this.usedTimes=0}};function gp(s,e,t,n,i,r,o){let l=new rr,c=new al,a=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,p=i.vertexTextures,d=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return m===0?"uv":`uv${m}`}return{getParameters:function(m,x,y,v,E){let b=v.fog,_=E.geometry,w=m.isMeshStandardMaterial?v.environment:null,L=(m.isMeshStandardMaterial?t:e).get(m.envMap||w),I=L&&L.mapping===Vo?L.image.height:null,B=f[m.type];m.precision!==null&&(d=i.getMaxPrecision(m.precision),d!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",d,"instead."));let j=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,S=j!==void 0?j.length:0,H,D,z,oe,Z=0;if(_.morphAttributes.position!==void 0&&(Z=1),_.morphAttributes.normal!==void 0&&(Z=2),_.morphAttributes.color!==void 0&&(Z=3),B){let ut=Pn[B];H=ut.vertexShader,D=ut.fragmentShader}else H=m.vertexShader,D=m.fragmentShader,c.update(m),z=c.getVertexShaderID(m),oe=c.getFragmentShaderID(m);let V=s.getRenderTarget(),k=E.isInstancedMesh===!0,F=E.isBatchedMesh===!0,q=!!m.map,pe=!!m.matcap,R=!!L,C=!!m.aoMap,W=!!m.lightMap,ae=!!m.bumpMap,G=!!m.normalMap,se=!!m.displacementMap,X=!!m.emissiveMap,$=!!m.metalnessMap,ne=!!m.roughnessMap,fe=m.anisotropy>0,te=m.clearcoat>0,A=m.iridescence>0,he=m.sheen>0,Q=m.transmission>0,ee=fe&&!!m.anisotropyMap,ge=te&&!!m.clearcoatMap,we=te&&!!m.clearcoatNormalMap,Te=te&&!!m.clearcoatRoughnessMap,Le=A&&!!m.iridescenceMap,Xe=A&&!!m.iridescenceThicknessMap,He=he&&!!m.sheenColorMap,J=he&&!!m.sheenRoughnessMap,xe=!!m.specularMap,Ie=!!m.specularColorMap,ye=!!m.specularIntensityMap,_e=Q&&!!m.transmissionMap,be=Q&&!!m.thicknessMap,gt=!!m.gradientMap,lt=!!m.alphaMap,O=m.alphaTest>0,Se=!!m.alphaHash,Oe=!!m.extensions,Ve=!!_.attributes.uv1,ie=!!_.attributes.uv2,nt=!!_.attributes.uv3,st=ci;return m.toneMapped&&(V!==null&&V.isXRRenderTarget!==!0||(st=s.toneMapping)),{isWebGL2:h,shaderID:B,shaderType:m.type,shaderName:m.name,vertexShader:H,fragmentShader:D,defines:m.defines,customVertexShaderID:z,customFragmentShaderID:oe,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:d,batching:F,instancing:k,instancingColor:k&&E.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:V===null?s.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:qn,map:q,matcap:pe,envMap:R,envMapMode:R&&L.mapping,envMapCubeUVHeight:I,aoMap:C,lightMap:W,bumpMap:ae,normalMap:G,displacementMap:p&&se,emissiveMap:X,normalMapObjectSpace:G&&m.normalMapType===1,normalMapTangentSpace:G&&m.normalMapType===0,metalnessMap:$,roughnessMap:ne,anisotropy:fe,anisotropyMap:ee,clearcoat:te,clearcoatMap:ge,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,iridescence:A,iridescenceMap:Le,iridescenceThicknessMap:Xe,sheen:he,sheenColorMap:He,sheenRoughnessMap:J,specularMap:xe,specularColorMap:Ie,specularIntensityMap:ye,transmission:Q,transmissionMap:_e,thicknessMap:be,gradientMap:gt,opaque:m.transparent===!1&&m.blending===1,alphaMap:lt,alphaTest:O,alphaHash:Se,combine:m.combine,mapUv:q&&g(m.map.channel),aoMapUv:C&&g(m.aoMap.channel),lightMapUv:W&&g(m.lightMap.channel),bumpMapUv:ae&&g(m.bumpMap.channel),normalMapUv:G&&g(m.normalMap.channel),displacementMapUv:se&&g(m.displacementMap.channel),emissiveMapUv:X&&g(m.emissiveMap.channel),metalnessMapUv:$&&g(m.metalnessMap.channel),roughnessMapUv:ne&&g(m.roughnessMap.channel),anisotropyMapUv:ee&&g(m.anisotropyMap.channel),clearcoatMapUv:ge&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:we&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:Xe&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:He&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:J&&g(m.sheenRoughnessMap.channel),specularMapUv:xe&&g(m.specularMap.channel),specularColorMapUv:Ie&&g(m.specularColorMap.channel),specularIntensityMapUv:ye&&g(m.specularIntensityMap.channel),transmissionMapUv:_e&&g(m.transmissionMap.channel),thicknessMapUv:be&&g(m.thicknessMap.channel),alphaMapUv:lt&&g(m.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(G||fe),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,vertexUv1s:Ve,vertexUv2s:ie,vertexUv3s:nt,pointsUvs:E.isPoints===!0&&!!_.attributes.uv&&(q||lt),fog:!!b,useFog:m.fog===!0,fogExp2:b&&b.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:E.isSkinnedMesh===!0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:S,morphTextureStride:Z,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:m.dithering,shadowMapEnabled:s.shadowMap.enabled&&y.length>0,shadowMapType:s.shadowMap.type,toneMapping:st,useLegacyLights:s._useLegacyLights,decodeVideoTexture:q&&m.map.isVideoTexture===!0&&ht.getTransfer(m.map.colorSpace)===mt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===jt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionDerivatives:Oe&&m.extensions.derivatives===!0,extensionFragDepth:Oe&&m.extensions.fragDepth===!0,extensionDrawBuffers:Oe&&m.extensions.drawBuffers===!0,extensionShaderTextureLOD:Oe&&m.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Oe&&m.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()}},getProgramCacheKey:function(m){let x=[];if(m.shaderID?x.push(m.shaderID):(x.push(m.customVertexShaderID),x.push(m.customFragmentShaderID)),m.defines!==void 0)for(let y in m.defines)x.push(y),x.push(m.defines[y]);return m.isRawShaderMaterial===!1&&((function(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)})(x,m),(function(y,v){l.disableAll(),v.isWebGL2&&l.enable(0),v.supportsVertexTextures&&l.enable(1),v.instancing&&l.enable(2),v.instancingColor&&l.enable(3),v.matcap&&l.enable(4),v.envMap&&l.enable(5),v.normalMapObjectSpace&&l.enable(6),v.normalMapTangentSpace&&l.enable(7),v.clearcoat&&l.enable(8),v.iridescence&&l.enable(9),v.alphaTest&&l.enable(10),v.vertexColors&&l.enable(11),v.vertexAlphas&&l.enable(12),v.vertexUv1s&&l.enable(13),v.vertexUv2s&&l.enable(14),v.vertexUv3s&&l.enable(15),v.vertexTangents&&l.enable(16),v.anisotropy&&l.enable(17),v.alphaHash&&l.enable(18),v.batching&&l.enable(19),y.push(l.mask),l.disableAll(),v.fog&&l.enable(0),v.useFog&&l.enable(1),v.flatShading&&l.enable(2),v.logarithmicDepthBuffer&&l.enable(3),v.skinning&&l.enable(4),v.morphTargets&&l.enable(5),v.morphNormals&&l.enable(6),v.morphColors&&l.enable(7),v.premultipliedAlpha&&l.enable(8),v.shadowMapEnabled&&l.enable(9),v.useLegacyLights&&l.enable(10),v.doubleSided&&l.enable(11),v.flipSided&&l.enable(12),v.useDepthPacking&&l.enable(13),v.dithering&&l.enable(14),v.transmission&&l.enable(15),v.sheen&&l.enable(16),v.opaque&&l.enable(17),v.pointsUvs&&l.enable(18),v.decodeVideoTexture&&l.enable(19),y.push(l.mask)})(x,m),x.push(s.outputColorSpace)),x.push(m.customProgramCacheKey),x.join()},getUniforms:function(m){let x=f[m.type],y;if(x){let v=Pn[x];y=tu.clone(v.uniforms)}else y=m.uniforms;return y},acquireProgram:function(m,x){let y;for(let v=0,E=a.length;v<E;v++){let b=a[v];if(b.cacheKey===x){y=b,++y.usedTimes;break}}return y===void 0&&(y=new fp(s,x,m,r),a.push(y)),y},releaseProgram:function(m){if(--m.usedTimes==0){let x=a.indexOf(m);a[x]=a[a.length-1],a.pop(),m.destroy()}},releaseShaderCache:function(m){c.remove(m)},programs:a,dispose:function(){c.dispose()}}}function yp(){let s=new WeakMap;return{get:function(e){let t=s.get(e);return t===void 0&&(t={},s.set(e,t)),t},remove:function(e){s.delete(e)},update:function(e,t,n){s.get(e)[t]=n},dispose:function(){s=new WeakMap}}}function vp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function yh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function vh(){let s=[],e=0,t=[],n=[],i=[];function r(o,l,c,a,h,u){let p=s[e];return p===void 0?(p={id:o.id,object:o,geometry:l,material:c,groupOrder:a,renderOrder:o.renderOrder,z:h,group:u},s[e]=p):(p.id=o.id,p.object=o,p.geometry=l,p.material=c,p.groupOrder=a,p.renderOrder=o.renderOrder,p.z=h,p.group=u),e++,p}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(o,l,c,a,h,u){let p=r(o,l,c,a,h,u);c.transmission>0?n.push(p):c.transparent===!0?i.push(p):t.push(p)},unshift:function(o,l,c,a,h,u){let p=r(o,l,c,a,h,u);c.transmission>0?n.unshift(p):c.transparent===!0?i.unshift(p):t.unshift(p)},finish:function(){for(let o=e,l=s.length;o<l;o++){let c=s[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){t.length>1&&t.sort(o||vp),n.length>1&&n.sort(l||yh),i.length>1&&i.sort(l||yh)}}}function xp(){let s=new WeakMap;return{get:function(e,t){let n=s.get(e),i;return n===void 0?(i=new vh,s.set(e,[i])):t>=n.length?(i=new vh,n.push(i)):i=n[t],i},dispose:function(){s=new WeakMap}}}function Ep(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Ue};break;case"SpotLight":t={position:new P,direction:new P,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new P,halfWidth:new P,halfHeight:new P}}return s[e.id]=t,t}}}var _p=0;function Mp(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function bp(s,e){let t=new Ep,n=(function(){let c={};return{get:function(a){if(c[a.id]!==void 0)return c[a.id];let h;switch(a.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3}}return c[a.id]=h,h}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let r=new P,o=new Ze,l=new Ze;return{setup:function(c,a){let h=0,u=0,p=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let d=0,f=0,g=0,m=0,x=0,y=0,v=0,E=0,b=0,_=0,w=0;c.sort(Mp);let L=a===!0?Math.PI:1;for(let B=0,j=c.length;B<j;B++){let S=c[B],H=S.color,D=S.intensity,z=S.distance,oe=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=H.r*D*L,u+=H.g*D*L,p+=H.b*D*L;else if(S.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(S.sh.coefficients[Z],D);w++}else if(S.isDirectionalLight){let Z=t.get(S);if(Z.color.copy(S.color).multiplyScalar(S.intensity*L),S.castShadow){let V=S.shadow,k=n.get(S);k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,i.directionalShadow[d]=k,i.directionalShadowMap[d]=oe,i.directionalShadowMatrix[d]=S.shadow.matrix,y++}i.directional[d]=Z,d++}else if(S.isSpotLight){let Z=t.get(S);Z.position.setFromMatrixPosition(S.matrixWorld),Z.color.copy(H).multiplyScalar(D*L),Z.distance=z,Z.coneCos=Math.cos(S.angle),Z.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),Z.decay=S.decay,i.spot[g]=Z;let V=S.shadow;if(S.map&&(i.spotLightMap[b]=S.map,b++,V.updateMatrices(S),S.castShadow&&_++),i.spotLightMatrix[g]=V.matrix,S.castShadow){let k=n.get(S);k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,i.spotShadow[g]=k,i.spotShadowMap[g]=oe,E++}g++}else if(S.isRectAreaLight){let Z=t.get(S);Z.color.copy(H).multiplyScalar(D),Z.halfWidth.set(.5*S.width,0,0),Z.halfHeight.set(0,.5*S.height,0),i.rectArea[m]=Z,m++}else if(S.isPointLight){let Z=t.get(S);if(Z.color.copy(S.color).multiplyScalar(S.intensity*L),Z.distance=S.distance,Z.decay=S.decay,S.castShadow){let V=S.shadow,k=n.get(S);k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,k.shadowCameraNear=V.camera.near,k.shadowCameraFar=V.camera.far,i.pointShadow[f]=k,i.pointShadowMap[f]=oe,i.pointShadowMatrix[f]=S.shadow.matrix,v++}i.point[f]=Z,f++}else if(S.isHemisphereLight){let Z=t.get(S);Z.skyColor.copy(S.color).multiplyScalar(D*L),Z.groundColor.copy(S.groundColor).multiplyScalar(D*L),i.hemi[x]=Z,x++}}m>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;let I=i.hash;I.directionalLength===d&&I.pointLength===f&&I.spotLength===g&&I.rectAreaLength===m&&I.hemiLength===x&&I.numDirectionalShadows===y&&I.numPointShadows===v&&I.numSpotShadows===E&&I.numSpotMaps===b&&I.numLightProbes===w||(i.directional.length=d,i.spot.length=g,i.rectArea.length=m,i.point.length=f,i.hemi.length=x,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=E+b-_,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=w,I.directionalLength=d,I.pointLength=f,I.spotLength=g,I.rectAreaLength=m,I.hemiLength=x,I.numDirectionalShadows=y,I.numPointShadows=v,I.numSpotShadows=E,I.numSpotMaps=b,I.numLightProbes=w,i.version=_p++)},setupView:function(c,a){let h=0,u=0,p=0,d=0,f=0,g=a.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){let y=c[m];if(y.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),h++}else if(y.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let v=i.rectArea[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),l.identity(),o.copy(y.matrixWorld),o.premultiply(g),l.extractRotation(o),v.halfWidth.set(.5*y.width,0,0),v.halfHeight.set(0,.5*y.height,0),v.halfWidth.applyMatrix4(l),v.halfHeight.applyMatrix4(l),d++}else if(y.isPointLight){let v=i.point[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){let v=i.hemi[f];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),f++}}},state:i}}function xh(s,e){let t=new bp(s,e),n=[],i=[];return{init:function(){n.length=0,i.length=0},state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:function(r){t.setup(n,r)},setupLightsView:function(r){t.setupView(n,r)},pushLight:function(r){n.push(r)},pushShadow:function(r){i.push(r)}}}function wp(s,e){let t=new WeakMap;return{get:function(n,i=0){let r=t.get(n),o;return r===void 0?(o=new xh(s,e),t.set(n,[o])):i>=r.length?(o=new xh(s,e),r.push(o)):o=r[i],o},dispose:function(){t=new WeakMap}}}var cl=class extends Tn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hl=class extends Tn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Tp(s,e,t){let n=new ws,i=new ve,r=new ve,o=new pt,l=new cl({depthPacking:3201}),c=new hl,a={},h=t.maxTextureSize,u={[di]:jt,[jt]:di,2:2},p=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:`void main() {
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
}`}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let f=new rt;f.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new M(f,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kh;let x=this.type;function y(_,w){let L=e.update(g);p.defines.VSM_SAMPLES!==_.blurSamples&&(p.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Yn(i.x,i.y)),p.uniforms.shadow_pass.value=_.map.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.radius.value=_.radius,s.setRenderTarget(_.mapPass),s.clear(),s.renderBufferDirect(w,null,L,p,g,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,s.setRenderTarget(_.map),s.clear(),s.renderBufferDirect(w,null,L,d,g,null)}function v(_,w,L,I){let B=null,j=L.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(j!==void 0)B=j;else if(B=L.isPointLight===!0?c:l,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let S=B.uuid,H=w.uuid,D=a[S];D===void 0&&(D={},a[S]=D);let z=D[H];z===void 0&&(z=B.clone(),D[H]=z,w.addEventListener("dispose",b)),B=z}return B.visible=w.visible,B.wireframe=w.wireframe,B.side=I===jn?w.shadowSide!==null?w.shadowSide:w.side:w.shadowSide!==null?w.shadowSide:u[w.side],B.alphaMap=w.alphaMap,B.alphaTest=w.alphaTest,B.map=w.map,B.clipShadows=w.clipShadows,B.clippingPlanes=w.clippingPlanes,B.clipIntersection=w.clipIntersection,B.displacementMap=w.displacementMap,B.displacementScale=w.displacementScale,B.displacementBias=w.displacementBias,B.wireframeLinewidth=w.wireframeLinewidth,B.linewidth=w.linewidth,L.isPointLight===!0&&B.isMeshDistanceMaterial===!0&&(s.properties.get(B).light=L),B}function E(_,w,L,I,B){if(_.visible===!1)return;if(_.layers.test(w.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&B===jn)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,_.matrixWorld);let S=e.update(_),H=_.material;if(Array.isArray(H)){let D=S.groups;for(let z=0,oe=D.length;z<oe;z++){let Z=D[z],V=H[Z.materialIndex];if(V&&V.visible){let k=v(_,V,I,B);_.onBeforeShadow(s,_,w,L,S,k,Z),s.renderBufferDirect(L,null,S,k,_,Z),_.onAfterShadow(s,_,w,L,S,k,Z)}}}else if(H.visible){let D=v(_,H,I,B);_.onBeforeShadow(s,_,w,L,S,D,null),s.renderBufferDirect(L,null,S,D,_,null),_.onAfterShadow(s,_,w,L,S,D,null)}}let j=_.children;for(let S=0,H=j.length;S<H;S++)E(j[S],w,L,I,B)}function b(_){_.target.removeEventListener("dispose",b);for(let w in a){let L=a[w],I=_.target.uuid;I in L&&(L[I].dispose(),delete L[I])}}this.render=function(_,w,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;let I=s.getRenderTarget(),B=s.getActiveCubeFace(),j=s.getActiveMipmapLevel(),S=s.state;S.setBlending(0),S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);let H=x!==jn&&this.type===jn,D=x===jn&&this.type!==jn;for(let z=0,oe=_.length;z<oe;z++){let Z=_[z],V=Z.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let k=V.getFrameExtents();if(i.multiply(k),r.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/k.x),i.x=r.x*k.x,V.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/k.y),i.y=r.y*k.y,V.mapSize.y=r.y)),V.map===null||H===!0||D===!0){let q=this.type!==jn?{minFilter:Zt,magFilter:Zt}:{};V.map!==null&&V.map.dispose(),V.map=new Yn(i.x,i.y,q),V.map.texture.name=Z.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();let F=V.getViewportCount();for(let q=0;q<F;q++){let pe=V.getViewport(q);o.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),S.viewport(o),V.updateMatrices(Z,q),n=V.getFrustum(),E(w,L,V.camera,Z,this.type)}V.isPointLightShadow!==!0&&this.type===jn&&y(V,L),V.needsUpdate=!1}x=this.type,m.needsUpdate=!1,s.setRenderTarget(I,B,j)}}function Sp(s,e,t){let n=t.isWebGL2,i=new function(){let A=!1,he=new pt,Q=null,ee=new pt(0,0,0,0);return{setMask:function(ge){Q===ge||A||(s.colorMask(ge,ge,ge,ge),Q=ge)},setLocked:function(ge){A=ge},setClear:function(ge,we,Te,Le,Xe){Xe===!0&&(ge*=Le,we*=Le,Te*=Le),he.set(ge,we,Te,Le),ee.equals(he)===!1&&(s.clearColor(ge,we,Te,Le),ee.copy(he))},reset:function(){A=!1,Q=null,ee.set(-1,0,0,0)}}},r=new function(){let A=!1,he=null,Q=null,ee=null;return{setTest:function(ge){ge?ae(s.DEPTH_TEST):G(s.DEPTH_TEST)},setMask:function(ge){he===ge||A||(s.depthMask(ge),he=ge)},setFunc:function(ge){if(Q!==ge){switch(ge){case 0:s.depthFunc(s.NEVER);break;case 1:s.depthFunc(s.ALWAYS);break;case 2:s.depthFunc(s.LESS);break;case 3:default:s.depthFunc(s.LEQUAL);break;case 4:s.depthFunc(s.EQUAL);break;case 5:s.depthFunc(s.GEQUAL);break;case 6:s.depthFunc(s.GREATER);break;case 7:s.depthFunc(s.NOTEQUAL)}Q=ge}},setLocked:function(ge){A=ge},setClear:function(ge){ee!==ge&&(s.clearDepth(ge),ee=ge)},reset:function(){A=!1,he=null,Q=null,ee=null}}},o=new function(){let A=!1,he=null,Q=null,ee=null,ge=null,we=null,Te=null,Le=null,Xe=null;return{setTest:function(He){A||(He?ae(s.STENCIL_TEST):G(s.STENCIL_TEST))},setMask:function(He){he===He||A||(s.stencilMask(He),he=He)},setFunc:function(He,J,xe){Q===He&&ee===J&&ge===xe||(s.stencilFunc(He,J,xe),Q=He,ee=J,ge=xe)},setOp:function(He,J,xe){we===He&&Te===J&&Le===xe||(s.stencilOp(He,J,xe),we=He,Te=J,Le=xe)},setLocked:function(He){A=He},setClear:function(He){Xe!==He&&(s.clearStencil(He),Xe=He)},reset:function(){A=!1,he=null,Q=null,ee=null,ge=null,we=null,Te=null,Le=null,Xe=null}}},l=new WeakMap,c=new WeakMap,a={},h={},u=new WeakMap,p=[],d=null,f=!1,g=null,m=null,x=null,y=null,v=null,E=null,b=null,_=new Ue(0,0,0),w=0,L=!1,I=null,B=null,j=null,S=null,H=null,D=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,oe=0,Z=s.getParameter(s.VERSION);Z.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(Z)[1]),z=oe>=1):Z.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),z=oe>=2);let V=null,k={},F=s.getParameter(s.SCISSOR_BOX),q=s.getParameter(s.VIEWPORT),pe=new pt().fromArray(F),R=new pt().fromArray(q);function C(A,he,Q,ee){let ge=new Uint8Array(4),we=s.createTexture();s.bindTexture(A,we),s.texParameteri(A,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(A,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Te=0;Te<Q;Te++)!n||A!==s.TEXTURE_3D&&A!==s.TEXTURE_2D_ARRAY?s.texImage2D(he+Te,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ge):s.texImage3D(he,0,s.RGBA,1,1,ee,0,s.RGBA,s.UNSIGNED_BYTE,ge);return we}let W={};function ae(A){a[A]!==!0&&(s.enable(A),a[A]=!0)}function G(A){a[A]!==!1&&(s.disable(A),a[A]=!1)}W[s.TEXTURE_2D]=C(s.TEXTURE_2D,s.TEXTURE_2D,1),W[s.TEXTURE_CUBE_MAP]=C(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(W[s.TEXTURE_2D_ARRAY]=C(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),W[s.TEXTURE_3D]=C(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),i.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ae(s.DEPTH_TEST),r.setFunc(3),ne(!1),fe(1),ae(s.CULL_FACE),$(0);let se={[Li]:s.FUNC_ADD,101:s.FUNC_SUBTRACT,102:s.FUNC_REVERSE_SUBTRACT};if(n)se[103]=s.MIN,se[104]=s.MAX;else{let A=e.get("EXT_blend_minmax");A!==null&&(se[103]=A.MIN_EXT,se[104]=A.MAX_EXT)}let X={200:s.ZERO,201:s.ONE,202:s.SRC_COLOR,[Wa]:s.SRC_ALPHA,210:s.SRC_ALPHA_SATURATE,208:s.DST_COLOR,206:s.DST_ALPHA,203:s.ONE_MINUS_SRC_COLOR,[Xa]:s.ONE_MINUS_SRC_ALPHA,209:s.ONE_MINUS_DST_COLOR,207:s.ONE_MINUS_DST_ALPHA,211:s.CONSTANT_COLOR,212:s.ONE_MINUS_CONSTANT_COLOR,213:s.CONSTANT_ALPHA,214:s.ONE_MINUS_CONSTANT_ALPHA};function $(A,he,Q,ee,ge,we,Te,Le,Xe,He){if(A!==0){if(f===!1&&(ae(s.BLEND),f=!0),A===5)ge=ge||he,we=we||Q,Te=Te||ee,he===m&&ge===v||(s.blendEquationSeparate(se[he],se[ge]),m=he,v=ge),Q===x&&ee===y&&we===E&&Te===b||(s.blendFuncSeparate(X[Q],X[ee],X[we],X[Te]),x=Q,y=ee,E=we,b=Te),Le.equals(_)!==!1&&Xe===w||(s.blendColor(Le.r,Le.g,Le.b,Xe),_.copy(Le),w=Xe),g=A,L=!1;else if(A!==g||He!==L){if(m===Li&&v===Li||(s.blendEquation(s.FUNC_ADD),m=Li,v=Li),He)switch(A){case 1:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.ONE,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",A)}else switch(A){case 1:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",A)}x=null,y=null,E=null,b=null,_.set(0,0,0),w=0,g=A,L=He}}else f===!0&&(G(s.BLEND),f=!1)}function ne(A){I!==A&&(A?s.frontFace(s.CW):s.frontFace(s.CCW),I=A)}function fe(A){A!==0?(ae(s.CULL_FACE),A!==B&&(A===1?s.cullFace(s.BACK):A===2?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):G(s.CULL_FACE),B=A}function te(A,he,Q){A?(ae(s.POLYGON_OFFSET_FILL),S===he&&H===Q||(s.polygonOffset(he,Q),S=he,H=Q)):G(s.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:r,stencil:o},enable:ae,disable:G,bindFramebuffer:function(A,he){return h[A]!==he&&(s.bindFramebuffer(A,he),h[A]=he,n&&(A===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=he),A===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=he)),!0)},drawBuffers:function(A,he){let Q=p,ee=!1;if(A)if(Q=u.get(he),Q===void 0&&(Q=[],u.set(he,Q)),A.isWebGLMultipleRenderTargets){let ge=A.texture;if(Q.length!==ge.length||Q[0]!==s.COLOR_ATTACHMENT0){for(let we=0,Te=ge.length;we<Te;we++)Q[we]=s.COLOR_ATTACHMENT0+we;Q.length=ge.length,ee=!0}}else Q[0]!==s.COLOR_ATTACHMENT0&&(Q[0]=s.COLOR_ATTACHMENT0,ee=!0);else Q[0]!==s.BACK&&(Q[0]=s.BACK,ee=!0);ee&&(t.isWebGL2?s.drawBuffers(Q):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Q))},useProgram:function(A){return d!==A&&(s.useProgram(A),d=A,!0)},setBlending:$,setMaterial:function(A,he){A.side===2?G(s.CULL_FACE):ae(s.CULL_FACE);let Q=A.side===jt;he&&(Q=!Q),ne(Q),A.blending===1&&A.transparent===!1?$(0):$(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),r.setFunc(A.depthFunc),r.setTest(A.depthTest),r.setMask(A.depthWrite),i.setMask(A.colorWrite);let ee=A.stencilWrite;o.setTest(ee),ee&&(o.setMask(A.stencilWriteMask),o.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),o.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),te(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?ae(s.SAMPLE_ALPHA_TO_COVERAGE):G(s.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ne,setCullFace:fe,setLineWidth:function(A){A!==j&&(z&&s.lineWidth(A),j=A)},setPolygonOffset:te,setScissorTest:function(A){A?ae(s.SCISSOR_TEST):G(s.SCISSOR_TEST)},activeTexture:function(A){A===void 0&&(A=s.TEXTURE0+D-1),V!==A&&(s.activeTexture(A),V=A)},bindTexture:function(A,he,Q){Q===void 0&&(Q=V===null?s.TEXTURE0+D-1:V);let ee=k[Q];ee===void 0&&(ee={type:void 0,texture:void 0},k[Q]=ee),ee.type===A&&ee.texture===he||(V!==Q&&(s.activeTexture(Q),V=Q),s.bindTexture(A,he||W[A]),ee.type=A,ee.texture=he)},unbindTexture:function(){let A=k[V];A!==void 0&&A.type!==void 0&&(s.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)},compressedTexImage2D:function(){try{s.compressedTexImage2D.apply(s,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexImage3D:function(){try{s.compressedTexImage3D.apply(s,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texImage2D:function(){try{s.texImage2D.apply(s,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texImage3D:function(){try{s.texImage3D.apply(s,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},updateUBOMapping:function(A,he){let Q=c.get(he);Q===void 0&&(Q=new WeakMap,c.set(he,Q));let ee=Q.get(A);ee===void 0&&(ee=s.getUniformBlockIndex(he,A.name),Q.set(A,ee))},uniformBlockBinding:function(A,he){let Q=c.get(he).get(A);l.get(he)!==Q&&(s.uniformBlockBinding(he,Q,A.__bindingPointIndex),l.set(he,Q))},texStorage2D:function(){try{s.texStorage2D.apply(s,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texStorage3D:function(){try{s.texStorage3D.apply(s,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texSubImage2D:function(){try{s.texSubImage2D.apply(s,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texSubImage3D:function(){try{s.texSubImage3D.apply(s,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexSubImage2D:function(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexSubImage3D:function(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},scissor:function(A){pe.equals(A)===!1&&(s.scissor(A.x,A.y,A.z,A.w),pe.copy(A))},viewport:function(A){R.equals(A)===!1&&(s.viewport(A.x,A.y,A.z,A.w),R.copy(A))},reset:function(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),a={},V=null,k={},h={},u=new WeakMap,p=[],d=null,f=!1,g=null,m=null,x=null,y=null,v=null,E=null,b=null,_=new Ue(0,0,0),w=0,L=!1,I=null,B=null,j=null,S=null,H=null,pe.set(0,0,s.canvas.width,s.canvas.height),R.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),o.reset()}}}function Rp(s,e,t,n,i,r,o){let l=i.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,C){return d?new OffscreenCanvas(R,C):po("canvas")}function g(R,C,W,ae){let G=1;if((R.width>ae||R.height>ae)&&(G=ae/Math.max(R.width,R.height)),G<1||C===!0){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){let se=C?uo:Math.floor,X=se(G*R.width),$=se(G*R.height);u===void 0&&(u=f(X,$));let ne=W?f(X,$):u;return ne.width=X,ne.height=$,ne.getContext("2d").drawImage(R,0,0,X,$),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+X+"x"+$+")."),ne}return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R}return R}function m(R){return Ka(R.width)&&Ka(R.height)}function x(R,C){return R.generateMipmaps&&C&&R.minFilter!==Zt&&R.minFilter!==nn}function y(R){s.generateMipmap(R)}function v(R,C,W,ae,G=!1){if(l===!1)return C;if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let se=C;if(C===s.RED&&(W===s.FLOAT&&(se=s.R32F),W===s.HALF_FLOAT&&(se=s.R16F),W===s.UNSIGNED_BYTE&&(se=s.R8)),C===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(se=s.R8UI),W===s.UNSIGNED_SHORT&&(se=s.R16UI),W===s.UNSIGNED_INT&&(se=s.R32UI),W===s.BYTE&&(se=s.R8I),W===s.SHORT&&(se=s.R16I),W===s.INT&&(se=s.R32I)),C===s.RG&&(W===s.FLOAT&&(se=s.RG32F),W===s.HALF_FLOAT&&(se=s.RG16F),W===s.UNSIGNED_BYTE&&(se=s.RG8)),C===s.RGBA){let X=G?ao:ht.getTransfer(ae);W===s.FLOAT&&(se=s.RGBA32F),W===s.HALF_FLOAT&&(se=s.RGBA16F),W===s.UNSIGNED_BYTE&&(se=X===mt?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(se=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(se=s.RGB5_A1)}return se!==s.R16F&&se!==s.R32F&&se!==s.RG16F&&se!==s.RG32F&&se!==s.RGBA16F&&se!==s.RGBA32F||e.get("EXT_color_buffer_float"),se}function E(R,C,W){return x(R,W)===!0||R.isFramebufferTexture&&R.minFilter!==Zt&&R.minFilter!==nn?Math.log2(Math.max(C.width,C.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?C.mipmaps.length:1}function b(R){return R===Zt||R===oc||R===oa?s.NEAREST:s.LINEAR}function _(R){let C=R.target;C.removeEventListener("dispose",_),(function(W){let ae=n.get(W);if(ae.__webglInit===void 0)return;let G=W.source,se=p.get(G);if(se){let X=se[ae.__cacheKey];X.usedTimes--,X.usedTimes===0&&L(W),Object.keys(se).length===0&&p.delete(G)}n.remove(W)})(C),C.isVideoTexture&&h.delete(C)}function w(R){let C=R.target;C.removeEventListener("dispose",w),(function(W){let ae=W.texture,G=n.get(W),se=n.get(ae);if(se.__webglTexture!==void 0&&(s.deleteTexture(se.__webglTexture),o.memory.textures--),W.depthTexture&&W.depthTexture.dispose(),W.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(G.__webglFramebuffer[X]))for(let $=0;$<G.__webglFramebuffer[X].length;$++)s.deleteFramebuffer(G.__webglFramebuffer[X][$]);else s.deleteFramebuffer(G.__webglFramebuffer[X]);G.__webglDepthbuffer&&s.deleteRenderbuffer(G.__webglDepthbuffer[X])}else{if(Array.isArray(G.__webglFramebuffer))for(let X=0;X<G.__webglFramebuffer.length;X++)s.deleteFramebuffer(G.__webglFramebuffer[X]);else s.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&s.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&s.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let X=0;X<G.__webglColorRenderbuffer.length;X++)G.__webglColorRenderbuffer[X]&&s.deleteRenderbuffer(G.__webglColorRenderbuffer[X]);G.__webglDepthRenderbuffer&&s.deleteRenderbuffer(G.__webglDepthRenderbuffer)}if(W.isWebGLMultipleRenderTargets)for(let X=0,$=ae.length;X<$;X++){let ne=n.get(ae[X]);ne.__webglTexture&&(s.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(ae[X])}n.remove(ae),n.remove(W)})(C)}function L(R){let C=n.get(R);s.deleteTexture(C.__webglTexture);let W=R.source;delete p.get(W)[C.__cacheKey],o.memory.textures--}let I=0;function B(R,C){let W=n.get(R);if(R.isVideoTexture&&(function(ae){let G=o.render.frame;h.get(ae)!==G&&(h.set(ae,G),ae.update())})(R),R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){let ae=R.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(ae.complete!==!1)return void oe(W,R,C);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+C)}let j={[ui]:s.REPEAT,[$n]:s.CLAMP_TO_EDGE,[qa]:s.MIRRORED_REPEAT},S={[Zt]:s.NEAREST,[oc]:s.NEAREST_MIPMAP_NEAREST,[oa]:s.NEAREST_MIPMAP_LINEAR,[nn]:s.LINEAR,[Od]:s.LINEAR_MIPMAP_NEAREST,[so]:s.LINEAR_MIPMAP_LINEAR},H={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function D(R,C,W){if(W?(s.texParameteri(R,s.TEXTURE_WRAP_S,j[C.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,j[C.wrapT]),R!==s.TEXTURE_3D&&R!==s.TEXTURE_2D_ARRAY||s.texParameteri(R,s.TEXTURE_WRAP_R,j[C.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,S[C.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,S[C.minFilter])):(s.texParameteri(R,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(R,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),R!==s.TEXTURE_3D&&R!==s.TEXTURE_2D_ARRAY||s.texParameteri(R,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),C.wrapS===$n&&C.wrapT===$n||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(R,s.TEXTURE_MAG_FILTER,b(C.magFilter)),s.texParameteri(R,s.TEXTURE_MIN_FILTER,b(C.minFilter)),C.minFilter!==Zt&&C.minFilter!==nn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),C.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,H[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ae=e.get("EXT_texture_filter_anisotropic");if(C.magFilter===Zt||C.minFilter!==oa&&C.minFilter!==so||C.type===ai&&e.has("OES_texture_float_linear")===!1||l===!1&&C.type===ir&&e.has("OES_texture_half_float_linear")===!1)return;(C.anisotropy>1||n.get(C).__currentAnisotropy)&&(s.texParameterf(R,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy)}}function z(R,C){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,C.addEventListener("dispose",_));let ae=C.source,G=p.get(ae);G===void 0&&(G={},p.set(ae,G));let se=(function(X){let $=[];return $.push(X.wrapS),$.push(X.wrapT),$.push(X.wrapR||0),$.push(X.magFilter),$.push(X.minFilter),$.push(X.anisotropy),$.push(X.internalFormat),$.push(X.format),$.push(X.type),$.push(X.generateMipmaps),$.push(X.premultiplyAlpha),$.push(X.flipY),$.push(X.unpackAlignment),$.push(X.colorSpace),$.join()})(C);if(se!==R.__cacheKey){G[se]===void 0&&(G[se]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),G[se].usedTimes++;let X=G[R.__cacheKey];X!==void 0&&(G[R.__cacheKey].usedTimes--,X.usedTimes===0&&L(C)),R.__cacheKey=se,R.__webglTexture=G[se].texture}return W}function oe(R,C,W){let ae=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ae=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ae=s.TEXTURE_3D);let G=z(R,C),se=C.source;t.bindTexture(ae,R.__webglTexture,s.TEXTURE0+W);let X=n.get(se);if(se.version!==X.__version||G===!0){t.activeTexture(s.TEXTURE0+W);let $=ht.getPrimaries(ht.workingColorSpace),ne=C.colorSpace===In?null:ht.getPrimaries(C.colorSpace),fe=C.colorSpace===In||$===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let te=(function(J){return!l&&(J.wrapS!==$n||J.wrapT!==$n||J.minFilter!==Zt&&J.minFilter!==nn)})(C)&&m(C.image)===!1,A=g(C.image,te,!1,i.maxTextureSize);A=pe(C,A);let he=m(A)||l,Q=r.convert(C.format,C.colorSpace),ee,ge=r.convert(C.type),we=v(C.internalFormat,Q,ge,C.colorSpace,C.isVideoTexture);D(ae,C,he);let Te=C.mipmaps,Le=l&&C.isVideoTexture!==!0&&we!==Zh,Xe=X.__version===void 0||G===!0,He=E(C,A,he);if(C.isDepthTexture)we=s.DEPTH_COMPONENT,l?we=C.type===ai?s.DEPTH_COMPONENT32F:C.type===oi?s.DEPTH_COMPONENT24:C.type===Ui?s.DEPTH24_STENCIL8:s.DEPTH_COMPONENT16:C.type===ai&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),C.format===Ni&&we===s.DEPTH_COMPONENT&&C.type!==$l&&C.type!==oi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),C.type=oi,ge=r.convert(C.type)),C.format===_s&&we===s.DEPTH_COMPONENT&&(we=s.DEPTH_STENCIL,C.type!==Ui&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),C.type=Ui,ge=r.convert(C.type))),Xe&&(Le?t.texStorage2D(s.TEXTURE_2D,1,we,A.width,A.height):t.texImage2D(s.TEXTURE_2D,0,we,A.width,A.height,0,Q,ge,null));else if(C.isDataTexture)if(Te.length>0&&he){Le&&Xe&&t.texStorage2D(s.TEXTURE_2D,He,we,Te[0].width,Te[0].height);for(let J=0,xe=Te.length;J<xe;J++)ee=Te[J],Le?t.texSubImage2D(s.TEXTURE_2D,J,0,0,ee.width,ee.height,Q,ge,ee.data):t.texImage2D(s.TEXTURE_2D,J,we,ee.width,ee.height,0,Q,ge,ee.data);C.generateMipmaps=!1}else Le?(Xe&&t.texStorage2D(s.TEXTURE_2D,He,we,A.width,A.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,Q,ge,A.data)):t.texImage2D(s.TEXTURE_2D,0,we,A.width,A.height,0,Q,ge,A.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Le&&Xe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,He,we,Te[0].width,Te[0].height,A.depth);for(let J=0,xe=Te.length;J<xe;J++)ee=Te[J],C.format!==Ln?Q!==null?Le?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,ee.width,ee.height,A.depth,Q,ee.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,J,we,ee.width,ee.height,A.depth,0,ee.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?t.texSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,ee.width,ee.height,A.depth,Q,ge,ee.data):t.texImage3D(s.TEXTURE_2D_ARRAY,J,we,ee.width,ee.height,A.depth,0,Q,ge,ee.data)}else{Le&&Xe&&t.texStorage2D(s.TEXTURE_2D,He,we,Te[0].width,Te[0].height);for(let J=0,xe=Te.length;J<xe;J++)ee=Te[J],C.format!==Ln?Q!==null?Le?t.compressedTexSubImage2D(s.TEXTURE_2D,J,0,0,ee.width,ee.height,Q,ee.data):t.compressedTexImage2D(s.TEXTURE_2D,J,we,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?t.texSubImage2D(s.TEXTURE_2D,J,0,0,ee.width,ee.height,Q,ge,ee.data):t.texImage2D(s.TEXTURE_2D,J,we,ee.width,ee.height,0,Q,ge,ee.data)}else if(C.isDataArrayTexture)Le?(Xe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,He,we,A.width,A.height,A.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,A.width,A.height,A.depth,Q,ge,A.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,we,A.width,A.height,A.depth,0,Q,ge,A.data);else if(C.isData3DTexture)Le?(Xe&&t.texStorage3D(s.TEXTURE_3D,He,we,A.width,A.height,A.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,A.width,A.height,A.depth,Q,ge,A.data)):t.texImage3D(s.TEXTURE_3D,0,we,A.width,A.height,A.depth,0,Q,ge,A.data);else if(C.isFramebufferTexture){if(Xe)if(Le)t.texStorage2D(s.TEXTURE_2D,He,we,A.width,A.height);else{let J=A.width,xe=A.height;for(let Ie=0;Ie<He;Ie++)t.texImage2D(s.TEXTURE_2D,Ie,we,J,xe,0,Q,ge,null),J>>=1,xe>>=1}}else if(Te.length>0&&he){Le&&Xe&&t.texStorage2D(s.TEXTURE_2D,He,we,Te[0].width,Te[0].height);for(let J=0,xe=Te.length;J<xe;J++)ee=Te[J],Le?t.texSubImage2D(s.TEXTURE_2D,J,0,0,Q,ge,ee):t.texImage2D(s.TEXTURE_2D,J,we,Q,ge,ee);C.generateMipmaps=!1}else Le?(Xe&&t.texStorage2D(s.TEXTURE_2D,He,we,A.width,A.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,Q,ge,A)):t.texImage2D(s.TEXTURE_2D,0,we,Q,ge,A);x(C,he)&&y(ae),X.__version=se.version,C.onUpdate&&C.onUpdate(C)}R.__version=C.version}function Z(R,C,W,ae,G,se){let X=r.convert(W.format,W.colorSpace),$=r.convert(W.type),ne=v(W.internalFormat,X,$,W.colorSpace);if(!n.get(C).__hasExternalTextures){let fe=Math.max(1,C.width>>se),te=Math.max(1,C.height>>se);G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?t.texImage3D(G,se,ne,fe,te,C.depth,0,X,$,null):t.texImage2D(G,se,ne,fe,te,0,X,$,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),q(C)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ae,G,n.get(W).__webglTexture,0,F(C)):(G===s.TEXTURE_2D||G>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ae,G,n.get(W).__webglTexture,se),t.bindFramebuffer(s.FRAMEBUFFER,null)}function V(R,C,W){if(s.bindRenderbuffer(s.RENDERBUFFER,R),C.depthBuffer&&!C.stencilBuffer){let ae=l===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(W||q(C)){let G=C.depthTexture;G&&G.isDepthTexture&&(G.type===ai?ae=s.DEPTH_COMPONENT32F:G.type===oi&&(ae=s.DEPTH_COMPONENT24));let se=F(C);q(C)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,se,ae,C.width,C.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,se,ae,C.width,C.height)}else s.renderbufferStorage(s.RENDERBUFFER,ae,C.width,C.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,R)}else if(C.depthBuffer&&C.stencilBuffer){let ae=F(C);W&&q(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ae,s.DEPTH24_STENCIL8,C.width,C.height):q(C)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ae,s.DEPTH24_STENCIL8,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,R)}else{let ae=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let G=0;G<ae.length;G++){let se=ae[G],X=r.convert(se.format,se.colorSpace),$=r.convert(se.type),ne=v(se.internalFormat,X,$,se.colorSpace),fe=F(C);W&&q(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe,ne,C.width,C.height):q(C)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe,ne,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,ne,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function k(R){let C=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!C.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");(function(ae,G){if(G&&G.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,ae),!G.depthTexture||!G.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(G.depthTexture).__webglTexture&&G.depthTexture.image.width===G.width&&G.depthTexture.image.height===G.height||(G.depthTexture.image.width=G.width,G.depthTexture.image.height=G.height,G.depthTexture.needsUpdate=!0),B(G.depthTexture,0);let se=n.get(G.depthTexture).__webglTexture,X=F(G);if(G.depthTexture.format===Ni)q(G)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0);else{if(G.depthTexture.format!==_s)throw new Error("Unknown depthTexture format");q(G)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0)}})(C.__webglFramebuffer,R)}else if(W){C.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[ae]),C.__webglDepthbuffer[ae]=s.createRenderbuffer(),V(C.__webglDepthbuffer[ae],R,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer=s.createRenderbuffer(),V(C.__webglDepthbuffer,R,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function F(R){return Math.min(i.maxSamples,R.samples)}function q(R){let C=n.get(R);return l&&R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function pe(R,C){let W=R.colorSpace,ae=R.format,G=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===Za||W!==qn&&W!==In&&(ht.getTransfer(W)===mt?l===!1?e.has("EXT_sRGB")===!0&&ae===Ln?(R.format=Za,R.minFilter=nn,R.generateMipmaps=!1):C=fo.sRGBToLinear(C):ae===Ln&&G===Di||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),C}this.allocateTextureUnit=function(){let R=I;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),I+=1,R},this.resetTextureUnits=function(){I=0},this.setTexture2D=B,this.setTexture2DArray=function(R,C){let W=n.get(R);R.version>0&&W.__version!==R.version?oe(W,R,C):t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+C)},this.setTexture3D=function(R,C){let W=n.get(R);R.version>0&&W.__version!==R.version?oe(W,R,C):t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+C)},this.setTextureCube=function(R,C){let W=n.get(R);R.version>0&&W.__version!==R.version?(function(ae,G,se){if(G.image.length!==6)return;let X=z(ae,G),$=G.source;t.bindTexture(s.TEXTURE_CUBE_MAP,ae.__webglTexture,s.TEXTURE0+se);let ne=n.get($);if($.version!==ne.__version||X===!0){t.activeTexture(s.TEXTURE0+se);let fe=ht.getPrimaries(ht.workingColorSpace),te=G.colorSpace===In?null:ht.getPrimaries(G.colorSpace),A=G.colorSpace===In||fe===te?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,G.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,G.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,A);let he=G.isCompressedTexture||G.image[0].isCompressedTexture,Q=G.image[0]&&G.image[0].isDataTexture,ee=[];for(let ye=0;ye<6;ye++)ee[ye]=he||Q?Q?G.image[ye].image:G.image[ye]:g(G.image[ye],!1,!0,i.maxCubemapSize),ee[ye]=pe(G,ee[ye]);let ge=ee[0],we=m(ge)||l,Te=r.convert(G.format,G.colorSpace),Le=r.convert(G.type),Xe=v(G.internalFormat,Te,Le,G.colorSpace),He=l&&G.isVideoTexture!==!0,J=ne.__version===void 0||X===!0,xe,Ie=E(G,ge,we);if(D(s.TEXTURE_CUBE_MAP,G,we),he){He&&J&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ie,Xe,ge.width,ge.height);for(let ye=0;ye<6;ye++){xe=ee[ye].mipmaps;for(let _e=0;_e<xe.length;_e++){let be=xe[_e];G.format!==Ln?Te!==null?He?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,_e,0,0,be.width,be.height,Te,be.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,_e,Xe,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,_e,0,0,be.width,be.height,Te,Le,be.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,_e,Xe,be.width,be.height,0,Te,Le,be.data)}}}else{xe=G.mipmaps,He&&J&&(xe.length>0&&Ie++,t.texStorage2D(s.TEXTURE_CUBE_MAP,Ie,Xe,ee[0].width,ee[0].height));for(let ye=0;ye<6;ye++)if(Q){He?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ee[ye].width,ee[ye].height,Te,Le,ee[ye].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Xe,ee[ye].width,ee[ye].height,0,Te,Le,ee[ye].data);for(let _e=0;_e<xe.length;_e++){let be=xe[_e].image[ye].image;He?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,_e+1,0,0,be.width,be.height,Te,Le,be.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,_e+1,Xe,be.width,be.height,0,Te,Le,be.data)}}else{He?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Te,Le,ee[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Xe,Te,Le,ee[ye]);for(let _e=0;_e<xe.length;_e++){let be=xe[_e];He?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,_e+1,0,0,Te,Le,be.image[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,_e+1,Xe,Te,Le,be.image[ye])}}}x(G,we)&&y(s.TEXTURE_CUBE_MAP),ne.__version=$.version,G.onUpdate&&G.onUpdate(G)}ae.__version=G.version})(W,R,C):t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+C)},this.rebindTextures=function(R,C,W){let ae=n.get(R);C!==void 0&&Z(ae.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&k(R)},this.setupRenderTarget=function(R){let C=R.texture,W=n.get(R),ae=n.get(C);R.addEventListener("dispose",w),R.isWebGLMultipleRenderTargets!==!0&&(ae.__webglTexture===void 0&&(ae.__webglTexture=s.createTexture()),ae.__version=C.version,o.memory.textures++);let G=R.isWebGLCubeRenderTarget===!0,se=R.isWebGLMultipleRenderTargets===!0,X=m(R)||l;if(G){W.__webglFramebuffer=[];for(let $=0;$<6;$++)if(l&&C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer[$]=[];for(let ne=0;ne<C.mipmaps.length;ne++)W.__webglFramebuffer[$][ne]=s.createFramebuffer()}else W.__webglFramebuffer[$]=s.createFramebuffer()}else{if(l&&C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer=[];for(let $=0;$<C.mipmaps.length;$++)W.__webglFramebuffer[$]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(se)if(i.drawBuffers){let $=R.texture;for(let ne=0,fe=$.length;ne<fe;ne++){let te=n.get($[ne]);te.__webglTexture===void 0&&(te.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(l&&R.samples>0&&q(R)===!1){let $=se?C:[C];W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ne=0;ne<$.length;ne++){let fe=$[ne];W.__webglColorRenderbuffer[ne]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[ne]);let te=r.convert(fe.format,fe.colorSpace),A=r.convert(fe.type),he=v(fe.internalFormat,te,A,fe.colorSpace,R.isXRRenderTarget===!0),Q=F(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,he,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ne,s.RENDERBUFFER,W.__webglColorRenderbuffer[ne])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),V(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(G){t.bindTexture(s.TEXTURE_CUBE_MAP,ae.__webglTexture),D(s.TEXTURE_CUBE_MAP,C,X);for(let $=0;$<6;$++)if(l&&C.mipmaps&&C.mipmaps.length>0)for(let ne=0;ne<C.mipmaps.length;ne++)Z(W.__webglFramebuffer[$][ne],R,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,ne);else Z(W.__webglFramebuffer[$],R,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);x(C,X)&&y(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(se){let $=R.texture;for(let ne=0,fe=$.length;ne<fe;ne++){let te=$[ne],A=n.get(te);t.bindTexture(s.TEXTURE_2D,A.__webglTexture),D(s.TEXTURE_2D,te,X),Z(W.__webglFramebuffer,R,te,s.COLOR_ATTACHMENT0+ne,s.TEXTURE_2D,0),x(te,X)&&y(s.TEXTURE_2D)}t.unbindTexture()}else{let $=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(l?$=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture($,ae.__webglTexture),D($,C,X),l&&C.mipmaps&&C.mipmaps.length>0)for(let ne=0;ne<C.mipmaps.length;ne++)Z(W.__webglFramebuffer[ne],R,C,s.COLOR_ATTACHMENT0,$,ne);else Z(W.__webglFramebuffer,R,C,s.COLOR_ATTACHMENT0,$,0);x(C,X)&&y($),t.unbindTexture()}R.depthBuffer&&k(R)},this.updateRenderTargetMipmap=function(R){let C=m(R)||l,W=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let ae=0,G=W.length;ae<G;ae++){let se=W[ae];if(x(se,C)){let X=R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,$=n.get(se).__webglTexture;t.bindTexture(X,$),y(X),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(R){if(l&&R.samples>0&&q(R)===!1){let C=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],W=R.width,ae=R.height,G=s.COLOR_BUFFER_BIT,se=[],X=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=n.get(R),ne=R.isWebGLMultipleRenderTargets===!0;if(ne)for(let fe=0;fe<C.length;fe++)t.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,$.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,$.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,$.__webglFramebuffer);for(let fe=0;fe<C.length;fe++){se.push(s.COLOR_ATTACHMENT0+fe),R.depthBuffer&&se.push(X);let te=$.__ignoreDepthValues!==void 0&&$.__ignoreDepthValues;if(te===!1&&(R.depthBuffer&&(G|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&(G|=s.STENCIL_BUFFER_BIT)),ne&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,$.__webglColorRenderbuffer[fe]),te===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[X]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[X])),ne){let A=n.get(C[fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,A,0)}s.blitFramebuffer(0,0,W,ae,0,0,W,ae,G,s.NEAREST),a&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,se)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ne)for(let fe=0;fe<C.length;fe++){t.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,$.__webglColorRenderbuffer[fe]);let te=n.get(C[fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,$.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,te,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,$.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=k,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=q}function Ap(s,e,t){let n=t.isWebGL2;return{convert:function(i,r=""){let o,l=ht.getTransfer(r);if(i===Di)return s.UNSIGNED_BYTE;if(i===Wh)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Xh)return s.UNSIGNED_SHORT_5_5_5_1;if(i===1010)return s.BYTE;if(i===1011)return s.SHORT;if(i===$l)return s.UNSIGNED_SHORT;if(i===Vh)return s.INT;if(i===oi)return s.UNSIGNED_INT;if(i===ai)return s.FLOAT;if(i===ir)return n?s.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(i===1021)return s.ALPHA;if(i===Ln)return s.RGBA;if(i===1024)return s.LUMINANCE;if(i===1025)return s.LUMINANCE_ALPHA;if(i===Ni)return s.DEPTH_COMPONENT;if(i===_s)return s.DEPTH_STENCIL;if(i===Za)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(i===1028)return s.RED;if(i===$h)return s.RED_INTEGER;if(i===1030)return s.RG;if(i===qh)return s.RG_INTEGER;if(i===Yh)return s.RGBA_INTEGER;if(i===aa||i===la||i===ca||i===ha)if(l===mt){if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o===null)return null;if(i===aa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===la)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ca)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ha)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(o=e.get("WEBGL_compressed_texture_s3tc"),o===null)return null;if(i===aa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===la)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ca)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ha)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(i===ac||i===lc||i===cc||i===hc){if(o=e.get("WEBGL_compressed_texture_pvrtc"),o===null)return null;if(i===ac)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(i===Zh)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(i===dc||i===uc){if(o=e.get("WEBGL_compressed_texture_etc"),o===null)return null;if(i===dc)return l===mt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===uc)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}if(i===pc||i===fc||i===mc||i===gc||i===yc||i===vc||i===xc||i===Ec||i===_c||i===Mc||i===bc||i===wc||i===Tc||i===Sc){if(o=e.get("WEBGL_compressed_texture_astc"),o===null)return null;if(i===pc)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fc)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mc)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gc)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yc)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vc)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xc)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ec)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_c)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mc)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bc)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wc)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tc)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sc)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}if(i===da||i===Rc||i===Ac){if(o=e.get("EXT_texture_compression_bptc"),o===null)return null;if(i===da)return l===mt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ac)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(i===36283||i===Cc||i===Pc||i===Lc){if(o=e.get("EXT_texture_compression_rgtc"),o===null)return null;if(i===da)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Cc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return i===Ui?n?s.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[i]!==void 0?s[i]:null}}}var dl=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Pe=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cp={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,l=this._targetRay,c=this._grip,a=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(a&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),x=this._getHandJoint(a,g);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=a.joints["index-finger-tip"],u=a.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,f=.005;a.inputState.pinching&&p>d+f?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!a.inputState.pinching&&p<=d-f&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));l!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Cp)))}return l!==null&&(l.visible=i!==null),c!==null&&(c.visible=r!==null),a!==null&&(a.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ul=class extends Un{constructor(e,t){super();let n=this,i=null,r=1,o=null,l="local-floor",c=1,a=null,h=null,u=null,p=null,d=null,f=null,g=t.getContextAttributes(),m=null,x=null,y=[],v=[],E=new ve,b=null,_=new Gt;_.layers.enable(1),_.viewport=new pt;let w=new Gt;w.layers.enable(2),w.viewport=new pt;let L=[_,w],I=new dl;I.layers.enable(1),I.layers.enable(2);let B=null,j=null;function S(F){let q=v.indexOf(F.inputSource);if(q===-1)return;let pe=y[q];pe!==void 0&&(pe.update(F.inputSource,F.frame,a||o),pe.dispatchEvent({type:F.type,data:F.inputSource}))}function H(){i.removeEventListener("select",S),i.removeEventListener("selectstart",S),i.removeEventListener("selectend",S),i.removeEventListener("squeeze",S),i.removeEventListener("squeezestart",S),i.removeEventListener("squeezeend",S),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",D);for(let F=0;F<y.length;F++){let q=v[F];q!==null&&(v[F]=null,y[F].disconnect(q))}B=null,j=null,e.setRenderTarget(m),d=null,p=null,u=null,i=null,x=null,k.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}function D(F){for(let q=0;q<F.removed.length;q++){let pe=F.removed[q],R=v.indexOf(pe);R>=0&&(v[R]=null,y[R].disconnect(pe))}for(let q=0;q<F.added.length;q++){let pe=F.added[q],R=v.indexOf(pe);if(R===-1){for(let W=0;W<y.length;W++){if(W>=v.length){v.push(pe),R=W;break}if(v[W]===null){v[W]=pe,R=W;break}}if(R===-1)break}let C=y[R];C&&C.connect(pe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let q=y[F];return q===void 0&&(q=new Qs,y[F]=q),q.getTargetRaySpace()},this.getControllerGrip=function(F){let q=y[F];return q===void 0&&(q=new Qs,y[F]=q),q.getGripSpace()},this.getHand=function(F){let q=y[F];return q===void 0&&(q=new Qs,y[F]=q),q.getHandSpace()},this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){l=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||o},this.setReferenceSpace=function(F){a=F},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(F){if(i=F,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",S),i.addEventListener("selectstart",S),i.addEventListener("selectend",S),i.addEventListener("squeeze",S),i.addEventListener("squeezestart",S),i.addEventListener("squeezeend",S),i.addEventListener("end",H),i.addEventListener("inputsourceschange",D),g.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(E),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let q={antialias:i.renderState.layers!==void 0||g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,q),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Yn(d.framebufferWidth,d.framebufferHeight,{format:Ln,type:Di,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let q=null,pe=null,R=null;g.depth&&(R=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=g.stencil?_s:Ni,pe=g.stencil?Ui:oi);let C={colorFormat:t.RGBA8,depthFormat:R,scaleFactor:r};u=new XRWebGLBinding(i,t),p=u.createProjectionLayer(C),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),x=new Yn(p.textureWidth,p.textureHeight,{format:Ln,type:Di,depthTexture:new bo(p.textureWidth,p.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0}),e.properties.get(x).__ignoreDepthValues=p.ignoreDepthValues}x.isXRRenderTarget=!0,this.setFoveation(c),a=null,o=await i.requestReferenceSpace(l),k.setContext(i),k.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};let z=new P,oe=new P;function Z(F,q){q===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(q.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(i===null)return;I.near=w.near=_.near=F.near,I.far=w.far=_.far=F.far,B===I.near&&j===I.far||(i.updateRenderState({depthNear:I.near,depthFar:I.far}),B=I.near,j=I.far);let q=F.parent,pe=I.cameras;Z(I,q);for(let R=0;R<pe.length;R++)Z(pe[R],q);pe.length===2?(function(R,C,W){z.setFromMatrixPosition(C.matrixWorld),oe.setFromMatrixPosition(W.matrixWorld);let ae=z.distanceTo(oe),G=C.projectionMatrix.elements,se=W.projectionMatrix.elements,X=G[14]/(G[10]-1),$=G[14]/(G[10]+1),ne=(G[9]+1)/G[5],fe=(G[9]-1)/G[5],te=(G[8]-1)/G[0],A=(se[8]+1)/se[0],he=X*te,Q=X*A,ee=ae/(-te+A),ge=ee*-te;C.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(ge),R.translateZ(ee),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert();let we=X+ee,Te=$+ee,Le=he-ge,Xe=Q+(ae-ge),He=ne*$/Te*we,J=fe*$/Te*we;R.projectionMatrix.makePerspective(Le,Xe,He,J,we,Te),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()})(I,_,w):I.projectionMatrix.copy(_.projectionMatrix),(function(R,C,W){W===null?R.matrix.copy(C.matrixWorld):(R.matrix.copy(W.matrixWorld),R.matrix.invert(),R.matrix.multiply(C.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(C.projectionMatrix),R.projectionMatrixInverse.copy(C.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=2*sr*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)})(F,I,q)},this.getCamera=function(){return I},this.getFoveation=function(){if(p!==null||d!==null)return c},this.setFoveation=function(F){c=F,p!==null&&(p.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)};let V=null,k=new td;k.setAnimationLoop((function(F,q){if(h=q.getViewerPose(a||o),f=q,h!==null){let pe=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let R=!1;pe.length!==I.cameras.length&&(I.cameras.length=0,R=!0);for(let C=0;C<pe.length;C++){let W=pe[C],ae=null;if(d!==null)ae=d.getViewport(W);else{let se=u.getViewSubImage(p,W);ae=se.viewport,C===0&&(e.setRenderTargetTextures(x,se.colorTexture,p.ignoreDepthValues?void 0:se.depthStencilTexture),e.setRenderTarget(x))}let G=L[C];G===void 0&&(G=new Gt,G.layers.enable(C),G.viewport=new pt,L[C]=G),G.matrix.fromArray(W.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(W.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(ae.x,ae.y,ae.width,ae.height),C===0&&(I.matrix.copy(G.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),R===!0&&I.cameras.push(G)}}for(let pe=0;pe<y.length;pe++){let R=v[pe],C=y[pe];R!==null&&C!==void 0&&C.update(R,q,a||o)}V&&V(F,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),f=null})),this.setAnimationLoop=function(F){V=F},this.dispose=function(){}}};function Pp(s,e){function t(i,r){i.matrixAutoUpdate===!0&&i.updateMatrix(),r.value.copy(i.matrix)}function n(i,r){i.opacity.value=r.opacity,r.color&&i.diffuse.value.copy(r.color),r.emissive&&i.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(i.map.value=r.map,t(r.map,i.mapTransform)),r.alphaMap&&(i.alphaMap.value=r.alphaMap,t(r.alphaMap,i.alphaMapTransform)),r.bumpMap&&(i.bumpMap.value=r.bumpMap,t(r.bumpMap,i.bumpMapTransform),i.bumpScale.value=r.bumpScale,r.side===jt&&(i.bumpScale.value*=-1)),r.normalMap&&(i.normalMap.value=r.normalMap,t(r.normalMap,i.normalMapTransform),i.normalScale.value.copy(r.normalScale),r.side===jt&&i.normalScale.value.negate()),r.displacementMap&&(i.displacementMap.value=r.displacementMap,t(r.displacementMap,i.displacementMapTransform),i.displacementScale.value=r.displacementScale,i.displacementBias.value=r.displacementBias),r.emissiveMap&&(i.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,i.emissiveMapTransform)),r.specularMap&&(i.specularMap.value=r.specularMap,t(r.specularMap,i.specularMapTransform)),r.alphaTest>0&&(i.alphaTest.value=r.alphaTest);let o=e.get(r).envMap;if(o&&(i.envMap.value=o,i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=r.reflectivity,i.ior.value=r.ior,i.refractionRatio.value=r.refractionRatio),r.lightMap){i.lightMap.value=r.lightMap;let l=s._useLegacyLights===!0?Math.PI:1;i.lightMapIntensity.value=r.lightMapIntensity*l,t(r.lightMap,i.lightMapTransform)}r.aoMap&&(i.aoMap.value=r.aoMap,i.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,r){r.color.getRGB(i.fogColor.value,ed(s)),r.isFog?(i.fogNear.value=r.near,i.fogFar.value=r.far):r.isFogExp2&&(i.fogDensity.value=r.density)},refreshMaterialUniforms:function(i,r,o,l,c){r.isMeshBasicMaterial||r.isMeshLambertMaterial?n(i,r):r.isMeshToonMaterial?(n(i,r),(function(a,h){h.gradientMap&&(a.gradientMap.value=h.gradientMap)})(i,r)):r.isMeshPhongMaterial?(n(i,r),(function(a,h){a.specular.value.copy(h.specular),a.shininess.value=Math.max(h.shininess,1e-4)})(i,r)):r.isMeshStandardMaterial?(n(i,r),(function(a,h){a.metalness.value=h.metalness,h.metalnessMap&&(a.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,a.metalnessMapTransform)),a.roughness.value=h.roughness,h.roughnessMap&&(a.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,a.roughnessMapTransform)),e.get(h).envMap&&(a.envMapIntensity.value=h.envMapIntensity)})(i,r),r.isMeshPhysicalMaterial&&(function(a,h,u){a.ior.value=h.ior,h.sheen>0&&(a.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),a.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(a.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,a.sheenColorMapTransform)),h.sheenRoughnessMap&&(a.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,a.sheenRoughnessMapTransform))),h.clearcoat>0&&(a.clearcoat.value=h.clearcoat,a.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(a.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,a.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(a.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,a.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(a.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,a.clearcoatNormalMapTransform),a.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===jt&&a.clearcoatNormalScale.value.negate())),h.iridescence>0&&(a.iridescence.value=h.iridescence,a.iridescenceIOR.value=h.iridescenceIOR,a.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],a.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(a.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,a.iridescenceMapTransform)),h.iridescenceThicknessMap&&(a.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,a.iridescenceThicknessMapTransform))),h.transmission>0&&(a.transmission.value=h.transmission,a.transmissionSamplerMap.value=u.texture,a.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(a.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,a.transmissionMapTransform)),a.thickness.value=h.thickness,h.thicknessMap&&(a.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,a.thicknessMapTransform)),a.attenuationDistance.value=h.attenuationDistance,a.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(a.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(a.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,a.anisotropyMapTransform))),a.specularIntensity.value=h.specularIntensity,a.specularColor.value.copy(h.specularColor),h.specularColorMap&&(a.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,a.specularColorMapTransform)),h.specularIntensityMap&&(a.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,a.specularIntensityMapTransform))})(i,r,c)):r.isMeshMatcapMaterial?(n(i,r),(function(a,h){h.matcap&&(a.matcap.value=h.matcap)})(i,r)):r.isMeshDepthMaterial?n(i,r):r.isMeshDistanceMaterial?(n(i,r),(function(a,h){let u=e.get(h).light;a.referencePosition.value.setFromMatrixPosition(u.matrixWorld),a.nearDistance.value=u.shadow.camera.near,a.farDistance.value=u.shadow.camera.far})(i,r)):r.isMeshNormalMaterial?n(i,r):r.isLineBasicMaterial?((function(a,h){a.diffuse.value.copy(h.color),a.opacity.value=h.opacity,h.map&&(a.map.value=h.map,t(h.map,a.mapTransform))})(i,r),r.isLineDashedMaterial&&(function(a,h){a.dashSize.value=h.dashSize,a.totalSize.value=h.dashSize+h.gapSize,a.scale.value=h.scale})(i,r)):r.isPointsMaterial?(function(a,h,u,p){a.diffuse.value.copy(h.color),a.opacity.value=h.opacity,a.size.value=h.size*u,a.scale.value=.5*p,h.map&&(a.map.value=h.map,t(h.map,a.uvTransform)),h.alphaMap&&(a.alphaMap.value=h.alphaMap,t(h.alphaMap,a.alphaMapTransform)),h.alphaTest>0&&(a.alphaTest.value=h.alphaTest)})(i,r,o,l):r.isSpriteMaterial?(function(a,h){a.diffuse.value.copy(h.color),a.opacity.value=h.opacity,a.rotation.value=h.rotation,h.map&&(a.map.value=h.map,t(h.map,a.mapTransform)),h.alphaMap&&(a.alphaMap.value=h.alphaMap,t(h.alphaMap,a.alphaMapTransform)),h.alphaTest>0&&(a.alphaTest.value=h.alphaTest)})(i,r):r.isShadowMaterial?(i.color.value.copy(r.color),i.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function Lp(s,e,t,n){let i={},r={},o=[],l=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(u,p,d,f){let g=u.value,m=p+"_"+d;if(f[m]===void 0)return f[m]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let x=f[m];if(typeof g=="number"||typeof g=="boolean"){if(x!==g)return f[m]=g,!0}else if(x.equals(g)===!1)return x.copy(g),!0}return!1}function a(u){let p={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(p.boundary=4,p.storage=4):u.isVector2?(p.boundary=8,p.storage=8):u.isVector3||u.isColor?(p.boundary=16,p.storage=12):u.isVector4?(p.boundary=16,p.storage=16):u.isMatrix3?(p.boundary=48,p.storage=48):u.isMatrix4?(p.boundary=64,p.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),p}function h(u){let p=u.target;p.removeEventListener("dispose",h);let d=o.indexOf(p.__bindingPointIndex);o.splice(d,1),s.deleteBuffer(i[p.id]),delete i[p.id],delete r[p.id]}return{bind:function(u,p){let d=p.program;n.uniformBlockBinding(u,d)},update:function(u,p){let d=i[u.id];d===void 0&&((function(m){let x=m.uniforms,y=0,v=16;for(let b=0,_=x.length;b<_;b++){let w=Array.isArray(x[b])?x[b]:[x[b]];for(let L=0,I=w.length;L<I;L++){let B=w[L],j=Array.isArray(B.value)?B.value:[B.value];for(let S=0,H=j.length;S<H;S++){let D=a(j[S]),z=y%v;z!==0&&v-z<D.boundary&&(y+=v-z),B.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=D.storage}}}let E=y%v;E>0&&(y+=v-E),m.__size=y,m.__cache={}})(u),d=(function(m){let x=(function(){for(let b=0;b<l;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=x;let y=s.createBuffer(),v=m.__size,E=m.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,v,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,y),y})(u),i[u.id]=d,u.addEventListener("dispose",h));let f=p.program;n.updateUBOMapping(u,f);let g=e.render.frame;r[u.id]!==g&&((function(m){let x=i[m.id],y=m.uniforms,v=m.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let E=0,b=y.length;E<b;E++){let _=Array.isArray(y[E])?y[E]:[y[E]];for(let w=0,L=_.length;w<L;w++){let I=_[w];if(c(I,E,w,v)===!0){let B=I.__offset,j=Array.isArray(I.value)?I.value:[I.value],S=0;for(let H=0;H<j.length;H++){let D=j[H],z=a(D);typeof D=="number"||typeof D=="boolean"?(I.__data[0]=D,s.bufferSubData(s.UNIFORM_BUFFER,B+S,I.__data)):D.isMatrix3?(I.__data[0]=D.elements[0],I.__data[1]=D.elements[1],I.__data[2]=D.elements[2],I.__data[3]=0,I.__data[4]=D.elements[3],I.__data[5]=D.elements[4],I.__data[6]=D.elements[5],I.__data[7]=0,I.__data[8]=D.elements[6],I.__data[9]=D.elements[7],I.__data[10]=D.elements[8],I.__data[11]=0):(D.toArray(I.__data,S),S+=z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)})(u),r[u.id]=g)},dispose:function(){for(let u in i)s.deleteBuffer(i[u]);o=[],i={},r={}}}}var Gi=class{constructor(e={}){let{canvas:t=kd(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:a=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e,p;this.isWebGLRenderer=!0,p=n!==null?n.getContextAttributes().alpha:o;let d=new Uint32Array(4),f=new Int32Array(4),g=null,m=null,x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vt,this._useLegacyLights=!1,this.toneMapping=ci,this.toneMappingExposure=1;let v=this,E=!1,b=0,_=0,w=null,L=-1,I=null,B=new pt,j=new pt,S=null,H=new Ue(0),D=0,z=t.width,oe=t.height,Z=1,V=null,k=null,F=new pt(0,0,z,oe),q=new pt(0,0,z,oe),pe=!1,R=new ws,C=!1,W=!1,ae=null,G=new Ze,se=new ve,X=new P,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ne(){return w===null?Z:1}let fe,te,A,he,Q,ee,ge,we,Te,Le,Xe,He,J,xe,Ie,ye,_e,be,gt,lt,O,Se,Oe,Ve,ie=n;function nt(T,N){for(let Y=0;Y<T.length;Y++){let de=T[Y],ue=t.getContext(de,N);if(ue!==null)return ue}return null}try{let T={alpha:!0,depth:i,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:a,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",on,!1),t.addEventListener("webglcontextrestored",en,!1),t.addEventListener("webglcontextcreationerror",St,!1),ie===null){let N=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&N.shift(),ie=nt(N,T),ie===null)throw nt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ie instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ie.getShaderPrecisionFormat===void 0&&(ie.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}function st(){fe=new uu(ie),te=new lu(ie,fe,e),fe.init(te),Se=new Ap(ie,fe,te),A=new Sp(ie,fe,te),he=new mu(ie),Q=new yp,ee=new Rp(ie,fe,A,Q,te,Se,he),ge=new hu(v),we=new du(v),Te=new su(ie,te),Oe=new ou(ie,fe,Te,te),Le=new pu(ie,Te,he,Oe),Xe=new xu(ie,Le,Te,he),gt=new vu(ie,te,ee),ye=new cu(Q),He=new gp(v,ge,we,fe,te,Oe,ye),J=new Pp(v,Q),xe=new xp,Ie=new wp(fe,te),be=new ru(v,ge,we,A,Xe,p,c),_e=new Tp(v,Xe,te),Ve=new Lp(ie,he,te,A),lt=new au(ie,fe,he,te),O=new fu(ie,fe,he,te),he.programs=He.programs,v.capabilities=te,v.extensions=fe,v.properties=Q,v.renderLists=xe,v.shadowMap=_e,v.state=A,v.info=he}st();let ut=new ul(v,ie);function on(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function en(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let T=he.autoReset,N=_e.enabled,Y=_e.autoUpdate,de=_e.needsUpdate,ue=_e.type;st(),he.autoReset=T,_e.enabled=N,_e.autoUpdate=Y,_e.needsUpdate=de,_e.type=ue}function St(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Rt(T){let N=T.target;N.removeEventListener("dispose",Rt),(function(Y){(function(de){let ue=Q.get(de).programs;ue!==void 0&&(ue.forEach((function(Ee){He.releaseProgram(Ee)})),de.isShaderMaterial&&He.releaseShaderCache(de))})(Y),Q.remove(Y)})(N)}function kn(T,N,Y){T.transparent===!0&&T.side===2&&T.forceSinglePass===!1?(T.side=jt,T.needsUpdate=!0,bi(T,N,Y),T.side=di,T.needsUpdate=!0,bi(T,N,Y),T.side=2):bi(T,N,Y)}this.xr=ut,this.getContext=function(){return ie},this.getContextAttributes=function(){return ie.getContextAttributes()},this.forceContextLoss=function(){let T=fe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=fe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(T){T!==void 0&&(Z=T,this.setSize(z,oe,!1))},this.getSize=function(T){return T.set(z,oe)},this.setSize=function(T,N,Y=!0){ut.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(z=T,oe=N,t.width=Math.floor(T*Z),t.height=Math.floor(N*Z),Y===!0&&(t.style.width=T+"px",t.style.height=N+"px"),this.setViewport(0,0,T,N))},this.getDrawingBufferSize=function(T){return T.set(z*Z,oe*Z).floor()},this.setDrawingBufferSize=function(T,N,Y){z=T,oe=N,Z=Y,t.width=Math.floor(T*Y),t.height=Math.floor(N*Y),this.setViewport(0,0,T,N)},this.getCurrentViewport=function(T){return T.copy(B)},this.getViewport=function(T){return T.copy(F)},this.setViewport=function(T,N,Y,de){T.isVector4?F.set(T.x,T.y,T.z,T.w):F.set(T,N,Y,de),A.viewport(B.copy(F).multiplyScalar(Z).floor())},this.getScissor=function(T){return T.copy(q)},this.setScissor=function(T,N,Y,de){T.isVector4?q.set(T.x,T.y,T.z,T.w):q.set(T,N,Y,de),A.scissor(j.copy(q).multiplyScalar(Z).floor())},this.getScissorTest=function(){return pe},this.setScissorTest=function(T){A.setScissorTest(pe=T)},this.setOpaqueSort=function(T){V=T},this.setTransparentSort=function(T){k=T},this.getClearColor=function(T){return T.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor.apply(be,arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha.apply(be,arguments)},this.clear=function(T=!0,N=!0,Y=!0){let de=0;if(T){let ue=!1;if(w!==null){let Ee=w.texture.format;ue=Ee===Yh||Ee===qh||Ee===$h}if(ue){let Ee=w.texture.type,Ae=Ee===Di||Ee===oi||Ee===$l||Ee===Ui||Ee===Wh||Ee===Xh,Ce=be.getClearColor(),Ge=be.getClearAlpha(),Ne=Ce.r,ke=Ce.g,De=Ce.b;Ae?(d[0]=Ne,d[1]=ke,d[2]=De,d[3]=Ge,ie.clearBufferuiv(ie.COLOR,0,d)):(f[0]=Ne,f[1]=ke,f[2]=De,f[3]=Ge,ie.clearBufferiv(ie.COLOR,0,f))}else de|=ie.COLOR_BUFFER_BIT}N&&(de|=ie.DEPTH_BUFFER_BIT),Y&&(de|=ie.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",on,!1),t.removeEventListener("webglcontextrestored",en,!1),t.removeEventListener("webglcontextcreationerror",St,!1),xe.dispose(),Ie.dispose(),Q.dispose(),ge.dispose(),we.dispose(),Xe.dispose(),Oe.dispose(),Ve.dispose(),He.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",vn),ut.removeEventListener("sessionend",Rn),ae&&(ae.dispose(),ae=null),An.stop()},this.renderBufferDirect=function(T,N,Y,de,ue,Ee){N===null&&(N=$);let Ae=ue.isMesh&&ue.matrixWorld.determinant()<0,Ce=(function(_t,pn,tn,Qe,tt){pn.isScene!==!0&&(pn=$),ee.resetTextureUnits();let ks=pn.fog,na=Qe.isMeshStandardMaterial?pn.environment:null,bd=w===null?v.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:qn,Mr=(Qe.isMeshStandardMaterial?we:ge).get(Qe.envMap||na),wd=Qe.vertexColors===!0&&!!tn.attributes.color&&tn.attributes.color.itemSize===4,Td=!!tn.attributes.tangent&&(!!Qe.normalMap||Qe.anisotropy>0),Sd=!!tn.morphAttributes.position,Rd=!!tn.morphAttributes.normal,Ad=!!tn.morphAttributes.color,nc=ci;Qe.toneMapped&&(w!==null&&w.isXRRenderTarget!==!0||(nc=v.toneMapping));let ic=tn.morphAttributes.position||tn.morphAttributes.normal||tn.morphAttributes.color,Cd=ic!==void 0?ic.length:0,it=Q.get(Qe),Pd=m.state.lights;if(C===!0&&(W===!0||_t!==I)){let fn=_t===I&&Qe.id===L;ye.setState(Qe,_t,fn)}let xn=!1;Qe.version===it.__version?it.needsLights&&it.lightsStateVersion!==Pd.state.version||it.outputColorSpace!==bd||tt.isBatchedMesh&&it.batching===!1?xn=!0:tt.isBatchedMesh||it.batching!==!0?tt.isInstancedMesh&&it.instancing===!1?xn=!0:tt.isInstancedMesh||it.instancing!==!0?tt.isSkinnedMesh&&it.skinning===!1?xn=!0:tt.isSkinnedMesh||it.skinning!==!0?tt.isInstancedMesh&&it.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&it.instancingColor===!1&&tt.instanceColor!==null||it.envMap!==Mr||Qe.fog===!0&&it.fog!==ks?xn=!0:it.numClippingPlanes===void 0||it.numClippingPlanes===ye.numPlanes&&it.numIntersection===ye.numIntersection?(it.vertexAlphas!==wd||it.vertexTangents!==Td||it.morphTargets!==Sd||it.morphNormals!==Rd||it.morphColors!==Ad||it.toneMapping!==nc||te.isWebGL2===!0&&it.morphTargetsCount!==Cd)&&(xn=!0):xn=!0:xn=!0:xn=!0:xn=!0:(xn=!0,it.__version=Qe.version);let wi=it.currentProgram;xn===!0&&(wi=bi(Qe,pn,tt));let sc=!1,Fs=!1,ia=!1,Vt=wi.getUniforms(),Ti=it.uniforms;if(A.useProgram(wi.program)&&(sc=!0,Fs=!0,ia=!0),Qe.id!==L&&(L=Qe.id,Fs=!0),sc||I!==_t){Vt.setValue(ie,"projectionMatrix",_t.projectionMatrix),Vt.setValue(ie,"viewMatrix",_t.matrixWorldInverse);let fn=Vt.map.cameraPosition;fn!==void 0&&fn.setValue(ie,X.setFromMatrixPosition(_t.matrixWorld)),te.logarithmicDepthBuffer&&Vt.setValue(ie,"logDepthBufFC",2/(Math.log(_t.far+1)/Math.LN2)),(Qe.isMeshPhongMaterial||Qe.isMeshToonMaterial||Qe.isMeshLambertMaterial||Qe.isMeshBasicMaterial||Qe.isMeshStandardMaterial||Qe.isShaderMaterial)&&Vt.setValue(ie,"isOrthographic",_t.isOrthographicCamera===!0),I!==_t&&(I=_t,Fs=!0,ia=!0)}if(tt.isSkinnedMesh){Vt.setOptional(ie,tt,"bindMatrix"),Vt.setOptional(ie,tt,"bindMatrixInverse");let fn=tt.skeleton;fn&&(te.floatVertexTextures?(fn.boneTexture===null&&fn.computeBoneTexture(),Vt.setValue(ie,"boneTexture",fn.boneTexture,ee)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}tt.isBatchedMesh&&(Vt.setOptional(ie,tt,"batchingTexture"),Vt.setValue(ie,"batchingTexture",tt._matricesTexture,ee));let sa=tn.morphAttributes;(sa.position!==void 0||sa.normal!==void 0||sa.color!==void 0&&te.isWebGL2===!0)&&gt.update(tt,tn,wi),(Fs||it.receiveShadow!==tt.receiveShadow)&&(it.receiveShadow=tt.receiveShadow,Vt.setValue(ie,"receiveShadow",tt.receiveShadow)),Qe.isMeshGouraudMaterial&&Qe.envMap!==null&&(Ti.envMap.value=Mr,Ti.flipEnvMap.value=Mr.isCubeTexture&&Mr.isRenderTargetTexture===!1?-1:1),Fs&&(Vt.setValue(ie,"toneMappingExposure",v.toneMappingExposure),it.needsLights&&(En=ia,(Cn=Ti).ambientLightColor.needsUpdate=En,Cn.lightProbe.needsUpdate=En,Cn.directionalLights.needsUpdate=En,Cn.directionalLightShadows.needsUpdate=En,Cn.pointLights.needsUpdate=En,Cn.pointLightShadows.needsUpdate=En,Cn.spotLights.needsUpdate=En,Cn.spotLightShadows.needsUpdate=En,Cn.rectAreaLights.needsUpdate=En,Cn.hemisphereLights.needsUpdate=En),ks&&Qe.fog===!0&&J.refreshFogUniforms(Ti,ks),J.refreshMaterialUniforms(Ti,Qe,Z,oe,ae),vs.upload(ie,K(it),Ti,ee));var Cn,En;if(Qe.isShaderMaterial&&Qe.uniformsNeedUpdate===!0&&(vs.upload(ie,K(it),Ti,ee),Qe.uniformsNeedUpdate=!1),Qe.isSpriteMaterial&&Vt.setValue(ie,"center",tt.center),Vt.setValue(ie,"modelViewMatrix",tt.modelViewMatrix),Vt.setValue(ie,"normalMatrix",tt.normalMatrix),Vt.setValue(ie,"modelMatrix",tt.matrixWorld),Qe.isShaderMaterial||Qe.isRawShaderMaterial){let fn=Qe.uniformsGroups;for(let ra=0,Ld=fn.length;ra<Ld;ra++)if(te.isWebGL2){let rc=fn[ra];Ve.update(rc,wi),Ve.bind(rc,wi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return wi})(T,N,Y,de,ue);A.setMaterial(de,Ae);let Ge=Y.index,Ne=1;if(de.wireframe===!0){if(Ge=Le.getWireframeAttribute(Y),Ge===void 0)return;Ne=2}let ke=Y.drawRange,De=Y.attributes.position,$e=ke.start*Ne,qe=(ke.start+ke.count)*Ne;Ee!==null&&($e=Math.max($e,Ee.start*Ne),qe=Math.min(qe,(Ee.start+Ee.count)*Ne)),Ge!==null?($e=Math.max($e,0),qe=Math.min(qe,Ge.count)):De!=null&&($e=Math.max($e,0),qe=Math.min(qe,De.count));let dt=qe-$e;if(dt<0||dt===1/0)return;let At;Oe.setup(ue,de,Ce,Y,Ge);let et=lt;if(Ge!==null&&(At=Te.get(Ge),et=O,et.setIndex(At)),ue.isMesh)de.wireframe===!0?(A.setLineWidth(de.wireframeLinewidth*ne()),et.setMode(ie.LINES)):et.setMode(ie.TRIANGLES);else if(ue.isLine){let _t=de.linewidth;_t===void 0&&(_t=1),A.setLineWidth(_t*ne()),ue.isLineSegments?et.setMode(ie.LINES):ue.isLineLoop?et.setMode(ie.LINE_LOOP):et.setMode(ie.LINE_STRIP)}else ue.isPoints?et.setMode(ie.POINTS):ue.isSprite&&et.setMode(ie.TRIANGLES);if(ue.isBatchedMesh)et.renderMultiDraw(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount);else if(ue.isInstancedMesh)et.renderInstances($e,dt,ue.count);else if(Y.isInstancedBufferGeometry){let _t=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,pn=Math.min(Y.instanceCount,_t);et.renderInstances($e,dt,pn)}else et.render($e,dt)},this.compile=function(T,N,Y=null){Y===null&&(Y=T),m=Ie.get(Y),m.init(),y.push(m),Y.traverseVisible((function(ue){ue.isLight&&ue.layers.test(N.layers)&&(m.pushLight(ue),ue.castShadow&&m.pushShadow(ue))})),T!==Y&&T.traverseVisible((function(ue){ue.isLight&&ue.layers.test(N.layers)&&(m.pushLight(ue),ue.castShadow&&m.pushShadow(ue))})),m.setupLights(v._useLegacyLights);let de=new Set;return T.traverse((function(ue){let Ee=ue.material;if(Ee)if(Array.isArray(Ee))for(let Ae=0;Ae<Ee.length;Ae++){let Ce=Ee[Ae];kn(Ce,Y,ue),de.add(Ce)}else kn(Ee,Y,ue),de.add(Ee)})),y.pop(),m=null,de},this.compileAsync=function(T,N,Y=null){let de=this.compile(T,N,Y);return new Promise((ue=>{function Ee(){de.forEach((function(Ae){Q.get(Ae).currentProgram.isReady()&&de.delete(Ae)})),de.size!==0?setTimeout(Ee,10):ue(T)}fe.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)}))};let un=null;function vn(){An.stop()}function Rn(){An.start()}let An=new td;function Gs(T,N,Y,de){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||R.intersectsSprite(T)){de&&X.setFromMatrixPosition(T.matrixWorld).applyMatrix4(G);let Ee=Xe.update(T),Ae=T.material;Ae.visible&&g.push(T,Ee,Ae,Y,X.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||R.intersectsObject(T))){let Ee=Xe.update(T),Ae=T.material;if(de&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),X.copy(T.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),X.copy(Ee.boundingSphere.center)),X.applyMatrix4(T.matrixWorld).applyMatrix4(G)),Array.isArray(Ae)){let Ce=Ee.groups;for(let Ge=0,Ne=Ce.length;Ge<Ne;Ge++){let ke=Ce[Ge],De=Ae[ke.materialIndex];De&&De.visible&&g.push(T,Ee,De,Y,X.z,ke)}}else Ae.visible&&g.push(T,Ee,Ae,Y,X.z,null)}}let ue=T.children;for(let Ee=0,Ae=ue.length;Ee<Ae;Ee++)Gs(ue[Ee],N,Y,de)}function qi(T,N,Y,de){let ue=T.opaque,Ee=T.transmissive,Ae=T.transparent;m.setupLightsView(Y),C===!0&&ye.setGlobalState(v.clippingPlanes,Y),Ee.length>0&&(function(Ce,Ge,Ne,ke){if((Ne.isScene===!0?Ne.overrideMaterial:null)!==null)return;let $e=te.isWebGL2;ae===null&&(ae=new Yn(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")?ir:Di,minFilter:so,samples:$e?4:0})),v.getDrawingBufferSize(se),$e?ae.setSize(se.x,se.y):ae.setSize(uo(se.x),uo(se.y));let qe=v.getRenderTarget();v.setRenderTarget(ae),v.getClearColor(H),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear();let dt=v.toneMapping;v.toneMapping=ci,Mi(Ce,Ne,ke),ee.updateMultisampleRenderTarget(ae),ee.updateRenderTargetMipmap(ae);let At=!1;for(let et=0,_t=Ge.length;et<_t;et++){let pn=Ge[et],tn=pn.object,Qe=pn.geometry,tt=pn.material,ks=pn.group;if(tt.side===2&&tn.layers.test(ke.layers)){let na=tt.side;tt.side=jt,tt.needsUpdate=!0,Os(tn,Ne,ke,Qe,tt,ks),tt.side=na,tt.needsUpdate=!0,At=!0}}At===!0&&(ee.updateMultisampleRenderTarget(ae),ee.updateRenderTargetMipmap(ae)),v.setRenderTarget(qe),v.setClearColor(H,D),v.toneMapping=dt})(ue,Ee,N,Y),de&&A.viewport(B.copy(de)),ue.length>0&&Mi(ue,N,Y),Ee.length>0&&Mi(Ee,N,Y),Ae.length>0&&Mi(Ae,N,Y),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function Mi(T,N,Y){let de=N.isScene===!0?N.overrideMaterial:null;for(let ue=0,Ee=T.length;ue<Ee;ue++){let Ae=T[ue],Ce=Ae.object,Ge=Ae.geometry,Ne=de===null?Ae.material:de,ke=Ae.group;Ce.layers.test(Y.layers)&&Os(Ce,N,Y,Ge,Ne,ke)}}function Os(T,N,Y,de,ue,Ee){T.onBeforeRender(v,N,Y,de,ue,Ee),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),ue.onBeforeRender(v,N,Y,de,T,Ee),ue.transparent===!0&&ue.side===2&&ue.forceSinglePass===!1?(ue.side=jt,ue.needsUpdate=!0,v.renderBufferDirect(Y,N,de,ue,T,Ee),ue.side=di,ue.needsUpdate=!0,v.renderBufferDirect(Y,N,de,ue,T,Ee),ue.side=2):v.renderBufferDirect(Y,N,de,ue,T,Ee),T.onAfterRender(v,N,Y,de,ue,Ee)}function bi(T,N,Y){N.isScene!==!0&&(N=$);let de=Q.get(T),ue=m.state.lights,Ee=m.state.shadowsArray,Ae=ue.state.version,Ce=He.getParameters(T,ue.state,Ee,N,Y),Ge=He.getProgramCacheKey(Ce),Ne=de.programs;de.environment=T.isMeshStandardMaterial?N.environment:null,de.fog=N.fog,de.envMap=(T.isMeshStandardMaterial?we:ge).get(T.envMap||de.environment),Ne===void 0&&(T.addEventListener("dispose",Rt),Ne=new Map,de.programs=Ne);let ke=Ne.get(Ge);if(ke!==void 0){if(de.currentProgram===ke&&de.lightsStateVersion===Ae)return re(T,Ce),ke}else Ce.uniforms=He.getUniforms(T),T.onBuild(Y,Ce,v),T.onBeforeCompile(Ce,v),ke=He.acquireProgram(Ce,Ge),Ne.set(Ge,ke),de.uniforms=Ce.uniforms;let De=de.uniforms;return(T.isShaderMaterial||T.isRawShaderMaterial)&&T.clipping!==!0||(De.clippingPlanes=ye.uniform),re(T,Ce),de.needsLights=(function($e){return $e.isMeshLambertMaterial||$e.isMeshToonMaterial||$e.isMeshPhongMaterial||$e.isMeshStandardMaterial||$e.isShadowMaterial||$e.isShaderMaterial&&$e.lights===!0})(T),de.lightsStateVersion=Ae,de.needsLights&&(De.ambientLightColor.value=ue.state.ambient,De.lightProbe.value=ue.state.probe,De.directionalLights.value=ue.state.directional,De.directionalLightShadows.value=ue.state.directionalShadow,De.spotLights.value=ue.state.spot,De.spotLightShadows.value=ue.state.spotShadow,De.rectAreaLights.value=ue.state.rectArea,De.ltc_1.value=ue.state.rectAreaLTC1,De.ltc_2.value=ue.state.rectAreaLTC2,De.pointLights.value=ue.state.point,De.pointLightShadows.value=ue.state.pointShadow,De.hemisphereLights.value=ue.state.hemi,De.directionalShadowMap.value=ue.state.directionalShadowMap,De.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,De.spotShadowMap.value=ue.state.spotShadowMap,De.spotLightMatrix.value=ue.state.spotLightMatrix,De.spotLightMap.value=ue.state.spotLightMap,De.pointShadowMap.value=ue.state.pointShadowMap,De.pointShadowMatrix.value=ue.state.pointShadowMatrix),de.currentProgram=ke,de.uniformsList=null,ke}function K(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=vs.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function re(T,N){let Y=Q.get(T);Y.outputColorSpace=N.outputColorSpace,Y.batching=N.batching,Y.instancing=N.instancing,Y.instancingColor=N.instancingColor,Y.skinning=N.skinning,Y.morphTargets=N.morphTargets,Y.morphNormals=N.morphNormals,Y.morphColors=N.morphColors,Y.morphTargetsCount=N.morphTargetsCount,Y.numClippingPlanes=N.numClippingPlanes,Y.numIntersection=N.numClipIntersection,Y.vertexAlphas=N.vertexAlphas,Y.vertexTangents=N.vertexTangents,Y.toneMapping=N.toneMapping}An.setAnimationLoop((function(T){un&&un(T)})),typeof self<"u"&&An.setContext(self),this.setAnimationLoop=function(T){un=T,ut.setAnimationLoop(T),T===null?An.stop():An.start()},ut.addEventListener("sessionstart",vn),ut.addEventListener("sessionend",Rn),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(E===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(N),N=ut.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,N,w),m=Ie.get(T,y.length),m.init(),y.push(m),G.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),R.setFromProjectionMatrix(G),W=this.localClippingEnabled,C=ye.init(this.clippingPlanes,W),g=xe.get(T,x.length),g.init(),x.push(g),Gs(T,N,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(V,k),this.info.render.frame++,C===!0&&ye.beginShadows();let Y=m.state.shadowsArray;if(_e.render(Y,T,N),C===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset(),be.render(g,T),m.setupLights(v._useLegacyLights),N.isArrayCamera){let de=N.cameras;for(let ue=0,Ee=de.length;ue<Ee;ue++){let Ae=de[ue];qi(g,T,Ae,Ae.viewport)}}else qi(g,T,N);w!==null&&(ee.updateMultisampleRenderTarget(w),ee.updateRenderTargetMipmap(w)),T.isScene===!0&&T.onAfterRender(v,T,N),Oe.resetDefaultState(),L=-1,I=null,y.pop(),m=y.length>0?y[y.length-1]:null,x.pop(),g=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(T,N,Y){Q.get(T.texture).__webglTexture=N,Q.get(T.depthTexture).__webglTexture=Y;let de=Q.get(T);de.__hasExternalTextures=!0,de.__hasExternalTextures&&(de.__autoAllocateDepthBuffer=Y===void 0,de.__autoAllocateDepthBuffer||fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),de.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,N){let Y=Q.get(T);Y.__webglFramebuffer=N,Y.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,Y=0){w=T,b=N,_=Y;let de=!0,ue=null,Ee=!1,Ae=!1;if(T){let Ce=Q.get(T);Ce.__useDefaultFramebuffer!==void 0?(A.bindFramebuffer(ie.FRAMEBUFFER,null),de=!1):Ce.__webglFramebuffer===void 0?ee.setupRenderTarget(T):Ce.__hasExternalTextures&&ee.rebindTextures(T,Q.get(T.texture).__webglTexture,Q.get(T.depthTexture).__webglTexture);let Ge=T.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Ae=!0);let Ne=Q.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(ue=Array.isArray(Ne[N])?Ne[N][Y]:Ne[N],Ee=!0):ue=te.isWebGL2&&T.samples>0&&ee.useMultisampledRTT(T)===!1?Q.get(T).__webglMultisampledFramebuffer:Array.isArray(Ne)?Ne[Y]:Ne,B.copy(T.viewport),j.copy(T.scissor),S=T.scissorTest}else B.copy(F).multiplyScalar(Z).floor(),j.copy(q).multiplyScalar(Z).floor(),S=pe;if(A.bindFramebuffer(ie.FRAMEBUFFER,ue)&&te.drawBuffers&&de&&A.drawBuffers(T,ue),A.viewport(B),A.scissor(j),A.setScissorTest(S),Ee){let Ce=Q.get(T.texture);ie.framebufferTexture2D(ie.FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ie.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ce.__webglTexture,Y)}else if(Ae){let Ce=Q.get(T.texture),Ge=N||0;ie.framebufferTextureLayer(ie.FRAMEBUFFER,ie.COLOR_ATTACHMENT0,Ce.__webglTexture,Y||0,Ge)}L=-1},this.readRenderTargetPixels=function(T,N,Y,de,ue,Ee,Ae){if(!T||!T.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Q.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ce=Ce[Ae]),Ce){A.bindFramebuffer(ie.FRAMEBUFFER,Ce);try{let Ge=T.texture,Ne=Ge.format,ke=Ge.type;if(Ne!==Ln&&Se.convert(Ne)!==ie.getParameter(ie.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let De=ke===ir&&(fe.has("EXT_color_buffer_half_float")||te.isWebGL2&&fe.has("EXT_color_buffer_float"));if(!(ke===Di||Se.convert(ke)===ie.getParameter(ie.IMPLEMENTATION_COLOR_READ_TYPE)||ke===ai&&(te.isWebGL2||fe.has("OES_texture_float")||fe.has("WEBGL_color_buffer_float"))||De))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");N>=0&&N<=T.width-de&&Y>=0&&Y<=T.height-ue&&ie.readPixels(N,Y,de,ue,Se.convert(Ne),Se.convert(ke),Ee)}finally{let Ge=w!==null?Q.get(w).__webglFramebuffer:null;A.bindFramebuffer(ie.FRAMEBUFFER,Ge)}}},this.copyFramebufferToTexture=function(T,N,Y=0){let de=Math.pow(2,-Y),ue=Math.floor(N.image.width*de),Ee=Math.floor(N.image.height*de);ee.setTexture2D(N,0),ie.copyTexSubImage2D(ie.TEXTURE_2D,Y,0,0,T.x,T.y,ue,Ee),A.unbindTexture()},this.copyTextureToTexture=function(T,N,Y,de=0){let ue=N.image.width,Ee=N.image.height,Ae=Se.convert(Y.format),Ce=Se.convert(Y.type);ee.setTexture2D(Y,0),ie.pixelStorei(ie.UNPACK_FLIP_Y_WEBGL,Y.flipY),ie.pixelStorei(ie.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),ie.pixelStorei(ie.UNPACK_ALIGNMENT,Y.unpackAlignment),N.isDataTexture?ie.texSubImage2D(ie.TEXTURE_2D,de,T.x,T.y,ue,Ee,Ae,Ce,N.image.data):N.isCompressedTexture?ie.compressedTexSubImage2D(ie.TEXTURE_2D,de,T.x,T.y,N.mipmaps[0].width,N.mipmaps[0].height,Ae,N.mipmaps[0].data):ie.texSubImage2D(ie.TEXTURE_2D,de,T.x,T.y,Ae,Ce,N.image),de===0&&Y.generateMipmaps&&ie.generateMipmap(ie.TEXTURE_2D),A.unbindTexture()},this.copyTextureToTexture3D=function(T,N,Y,de,ue=0){if(v.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let Ee=T.max.x-T.min.x+1,Ae=T.max.y-T.min.y+1,Ce=T.max.z-T.min.z+1,Ge=Se.convert(de.format),Ne=Se.convert(de.type),ke;if(de.isData3DTexture)ee.setTexture3D(de,0),ke=ie.TEXTURE_3D;else{if(!de.isDataArrayTexture&&!de.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");ee.setTexture2DArray(de,0),ke=ie.TEXTURE_2D_ARRAY}ie.pixelStorei(ie.UNPACK_FLIP_Y_WEBGL,de.flipY),ie.pixelStorei(ie.UNPACK_PREMULTIPLY_ALPHA_WEBGL,de.premultiplyAlpha),ie.pixelStorei(ie.UNPACK_ALIGNMENT,de.unpackAlignment);let De=ie.getParameter(ie.UNPACK_ROW_LENGTH),$e=ie.getParameter(ie.UNPACK_IMAGE_HEIGHT),qe=ie.getParameter(ie.UNPACK_SKIP_PIXELS),dt=ie.getParameter(ie.UNPACK_SKIP_ROWS),At=ie.getParameter(ie.UNPACK_SKIP_IMAGES),et=Y.isCompressedTexture?Y.mipmaps[ue]:Y.image;ie.pixelStorei(ie.UNPACK_ROW_LENGTH,et.width),ie.pixelStorei(ie.UNPACK_IMAGE_HEIGHT,et.height),ie.pixelStorei(ie.UNPACK_SKIP_PIXELS,T.min.x),ie.pixelStorei(ie.UNPACK_SKIP_ROWS,T.min.y),ie.pixelStorei(ie.UNPACK_SKIP_IMAGES,T.min.z),Y.isDataTexture||Y.isData3DTexture?ie.texSubImage3D(ke,ue,N.x,N.y,N.z,Ee,Ae,Ce,Ge,Ne,et.data):Y.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ie.compressedTexSubImage3D(ke,ue,N.x,N.y,N.z,Ee,Ae,Ce,Ge,et.data)):ie.texSubImage3D(ke,ue,N.x,N.y,N.z,Ee,Ae,Ce,Ge,Ne,et),ie.pixelStorei(ie.UNPACK_ROW_LENGTH,De),ie.pixelStorei(ie.UNPACK_IMAGE_HEIGHT,$e),ie.pixelStorei(ie.UNPACK_SKIP_PIXELS,qe),ie.pixelStorei(ie.UNPACK_SKIP_ROWS,dt),ie.pixelStorei(ie.UNPACK_SKIP_IMAGES,At),ue===0&&de.generateMipmaps&&ie.generateMipmap(ke),A.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?ee.setTextureCube(T,0):T.isData3DTexture?ee.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ee.setTexture2DArray(T,0):ee.setTexture2D(T,0),A.unbindTexture()},this.resetState=function(){b=0,_=0,w=null,A.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ms}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===ql?"display-p3":"srgb",t.unpackColorSpace=ht.workingColorSpace===Wo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===vt?Bi:Jh}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Bi?vt:qn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},pl=class extends Gi{};pl.prototype.isWebGL1Renderer=!0;var wo=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ts=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},fl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ya,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Dn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},qt=new P,To=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Hn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Hn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Hn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Hn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ar=class extends Tn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ds,$s=new P,us=new P,ps=new P,fs=new ve,qs=new ve,ad=new Ze,Xr=new P,Ys=new P,jr=new P,Eh=new ve,Ua=new ve,_h=new ve,So=class extends Ot{constructor(e=new ar){if(super(),this.isSprite=!0,this.type="Sprite",ds===void 0){ds=new rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new fl(t,5);ds.setIndex([0,1,2,0,2,3]),ds.setAttribute("position",new To(n,3,0,!1)),ds.setAttribute("uv",new To(n,2,3,!1))}this.geometry=ds,this.material=e,this.center=new ve(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),us.setFromMatrixScale(this.matrixWorld),ad.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ps.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&us.multiplyScalar(-ps.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;$r(Xr.set(-.5,-.5,0),ps,o,us,i,r),$r(Ys.set(.5,-.5,0),ps,o,us,i,r),$r(jr.set(.5,.5,0),ps,o,us,i,r),Eh.set(0,0),Ua.set(1,0),_h.set(1,1);let l=e.ray.intersectTriangle(Xr,Ys,jr,!1,$s);if(l===null&&($r(Ys.set(-.5,.5,0),ps,o,us,i,r),Ua.set(0,1),l=e.ray.intersectTriangle(Xr,jr,Ys,!1,$s),l===null))return;let c=e.ray.origin.distanceTo($s);c<e.near||c>e.far||t.push({distance:c,point:$s.clone(),uv:li.getInterpolation($s,Xr,Ys,jr,Eh,Ua,_h,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function $r(s,e,t,n,i,r){fs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(qs.x=r*fs.x-i*fs.y,qs.y=i*fs.x+r*fs.y):qs.copy(fs),s.copy(e),s.x+=qs.x,s.y+=qs.y,s.applyMatrix4(ad)}var vf=new P,xf=new P;var Ef=new P,_f=new pt,Mf=new pt,bf=new P,wf=new Ze,Tf=new P,Sf=new Nn,Rf=new Ze,Af=new Zn;var Ro=class extends cn{constructor(e=null,t=1,n=1,i,r,o,l,c,a=1003,h=1003,u,p){super(null,o,l,c,a,h,i,r,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cf=new Ze,Pf=new Ze;var Lf=new Ze,If=new Ze;var Hf=new gn,Df=new Ze,Uf=new M,Nf=new Nn;var ml=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let r=n[this.index];i.push(r),this.index++,r.start=e.start,r.count=e.count,r.z=t}reset(){this.list.length=0,this.index=0}};var Bf=new Ze,Gf=new Ze,Of=new Ze,kf=new Ze,Ff=new ws,zf=new gn,Vf=new Nn,Wf=new P,Xf=new ml,jf=new M;var Ao=class extends Tn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Mh=new P,bh=new P,wh=new Ze,Na=new Zn,qr=new Nn,gl=class extends Ot{constructor(e=new rt,t=new Ao){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Mh.fromBufferAttribute(t,i-1),bh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Mh.distanceTo(bh);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(i),qr.radius+=r,e.ray.intersectsSphere(qr)===!1)return;wh.copy(i).invert(),Na.copy(e.ray).applyMatrix4(wh);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,a=new P,h=new P,u=new P,p=new P,d=this.isLineSegments?2:1,f=n.index,g=n.attributes.position;if(f!==null)for(let m=Math.max(0,o.start),x=Math.min(f.count,o.start+o.count)-1;m<x;m+=d){let y=f.getX(m),v=f.getX(m+1);if(a.fromBufferAttribute(g,y),h.fromBufferAttribute(g,v),Na.distanceSqToSegment(a,h,p,u)>c)continue;p.applyMatrix4(this.matrixWorld);let E=e.ray.origin.distanceTo(p);E<e.near||E>e.far||t.push({distance:E,point:u.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}else for(let m=Math.max(0,o.start),x=Math.min(g.count,o.start+o.count)-1;m<x;m+=d){if(a.fromBufferAttribute(g,m),h.fromBufferAttribute(g,m+1),Na.distanceSqToSegment(a,h,p,u)>c)continue;p.applyMatrix4(this.matrixWorld);let y=e.ray.origin.distanceTo(p);y<e.near||y>e.far||t.push({distance:y,point:u.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let o=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}},Th=new P,Sh=new P,yl=class extends gl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Th.fromBufferAttribute(t,i),Sh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Th.distanceTo(Sh);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var pi=class extends Tn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rh=new Ze,vl=new Zn,Yr=new Nn,Zr=new P,Oi=class extends Ot{constructor(e=new rt,t=new pi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(i),Yr.radius+=r,e.ray.intersectsSphere(Yr)===!1)return;Rh.copy(i).invert(),vl.copy(e.ray).applyMatrix4(Rh);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,a=n.index,h=n.attributes.position;if(a!==null)for(let u=Math.max(0,o.start),p=Math.min(a.count,o.start+o.count);u<p;u++){let d=a.getX(u);Zr.fromBufferAttribute(h,d),Ah(Zr,d,c,i,e,t,this)}else for(let u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);u<p;u++)Zr.fromBufferAttribute(h,u),Ah(Zr,u,c,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let o=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}};function Ah(s,e,t,n,i,r,o){let l=vl.distanceSqToPoint(s);if(l<t){let c=new P;vl.closestPointToPoint(s,c),c.applyMatrix4(n);let a=i.ray.origin.distanceTo(c);if(a<i.near||a>i.far)return;r.push({distance:a,distanceToRay:Math.sqrt(l),point:c,index:e,face:null,object:o})}}var fi=class extends cn{constructor(e,t,n,i,r,o,l,c,a){super(e,t,n,i,r,o,l,c,a),this.isCanvasTexture=!0,this.needsUpdate=!0}},yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;o=t||e*n[r-1];let l,c=0,a=r-1;for(;c<=a;)if(i=Math.floor(c+(a-c)/2),l=n[i]-o,l<0)c=i+1;else{if(!(l>0)){a=i;break}a=i-1}if(i=a,n[i]===o)return i/(r-1);let h=n[i];return(i+(o-h)/(n[i+1]-h))/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),l=this.getPoint(r),c=t||(o.isVector2?new ve:new P);return c.copy(l).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new P,i=[],r=[],o=[],l=new P,c=new Ze;for(let d=0;d<=e;d++){let f=d/e;i[d]=this.getTangentAt(f,new P)}r[0]=new P,o[0]=new P;let a=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=a&&(a=h,n.set(1,0,0)),u<=a&&(a=u,n.set(0,1,0)),p<=a&&n.set(0,0,1),l.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],l),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),l.crossVectors(i[d-1],i[d]),l.length()>Number.EPSILON){l.normalize();let f=Math.acos(Pt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(l,f))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Pt(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(l.crossVectors(r[0],r[e]))>0&&(d=-d);for(let f=1;f<=e;f++)r[f].applyMatrix4(c.makeRotationAxis(i[f],d*f)),o[f].crossVectors(i[f],r[f])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},lr=class extends yn{constructor(e=0,t=0,n=1,i=1,r=0,o=2*Math.PI,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=c}getPoint(e,t){let n=t||new ve,i=2*Math.PI,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(r=o?0:i),this.aClockwise!==!0||o||(r===i?r=-i:r-=i);let l=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(l),a=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,d=a-this.aY;c=p*h-d*u+this.aX,a=p*u+d*h+this.aY}return n.set(c,a)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xl=class extends lr{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Zl(){let s=0,e=0,t=0,n=0;function i(r,o,l,c){s=r,e=l,t=-3*r+3*o-2*l-c,n=2*r-2*o+l+c}return{initCatmullRom:function(r,o,l,c,a){i(o,l,a*(l-r),a*(c-o))},initNonuniformCatmullRom:function(r,o,l,c,a,h,u){let p=(o-r)/a-(l-r)/(a+h)+(l-o)/h,d=(l-o)/h-(c-o)/(h+u)+(c-l)/u;p*=h,d*=h,i(o,l,p,d)},calc:function(r){let o=r*r;return s+e*r+t*o+n*(o*r)}}}var Jr=new P,Ba=new Zl,Ga=new Zl,Oa=new Zl,El=class extends yn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,l,c,a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:h===0&&a===r-1&&(a=r-2,h=1),this.closed||a>0?l=i[(a-1)%r]:(Jr.subVectors(i[0],i[1]).add(i[0]),l=Jr);let u=i[a%r],p=i[(a+1)%r];if(this.closed||a+2<r?c=i[(a+2)%r]:(Jr.subVectors(i[r-1],i[r-2]).add(i[r-1]),c=Jr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(c),d);g<1e-4&&(g=1),f<1e-4&&(f=g),m<1e-4&&(m=g),Ba.initNonuniformCatmullRom(l.x,u.x,p.x,c.x,f,g,m),Ga.initNonuniformCatmullRom(l.y,u.y,p.y,c.y,f,g,m),Oa.initNonuniformCatmullRom(l.z,u.z,p.z,c.z,f,g,m)}else this.curveType==="catmullrom"&&(Ba.initCatmullRom(l.x,u.x,p.x,c.x,this.tension),Ga.initCatmullRom(l.y,u.y,p.y,c.y,this.tension),Oa.initCatmullRom(l.z,u.z,p.z,c.z,this.tension));return n.set(Ba.calc(h),Ga.calc(h),Oa.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ch(s,e,t,n,i){let r=.5*(n-e),o=.5*(i-t),l=s*s;return(2*t-2*n+r+o)*(s*l)+(-3*t+3*n-2*r-o)*l+r*s+t}function er(s,e,t,n){return(function(i,r){let o=1-i;return o*o*r})(s,e)+(function(i,r){return 2*(1-i)*i*r})(s,t)+(function(i,r){return i*i*r})(s,n)}function tr(s,e,t,n,i){return(function(r,o){let l=1-r;return l*l*l*o})(s,e)+(function(r,o){let l=1-r;return 3*l*l*r*o})(s,t)+(function(r,o){return 3*(1-r)*r*r*o})(s,n)+(function(r,o){return r*r*r*o})(s,i)}var Co=class extends yn{constructor(e=new ve,t=new ve,n=new ve,i=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ve){let n=t,i=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(tr(e,i.x,r.x,o.x,l.x),tr(e,i.y,r.y,o.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_l=class extends yn{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(tr(e,i.x,r.x,o.x,l.x),tr(e,i.y,r.y,o.y,l.y),tr(e,i.z,r.z,o.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Po=class extends yn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ml=class extends yn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lo=class extends yn{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(er(e,i.x,r.x,o.x),er(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Io=class extends yn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(er(e,i.x,r.x,o.x),er(e,i.y,r.y,o.y),er(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ho=class extends yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),l=r-o,c=i[o===0?o:o-1],a=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Ch(l,c.x,a.x,h.x,u.x),Ch(l,c.y,a.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ve().fromArray(i))}return this}},Do=Object.freeze({__proto__:null,ArcCurve:xl,CatmullRomCurve3:El,CubicBezierCurve:Co,CubicBezierCurve3:_l,EllipseCurve:lr,LineCurve:Po,LineCurve3:Ml,QuadraticBezierCurve:Lo,QuadraticBezierCurve3:Io,SplineCurve:Ho}),bl=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Do[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,l=this.curves[r],c=l.getLength(),a=c===0?0:1-o/c;return l.getPointAt(a,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],l=o.isEllipseCurve?2*e:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(l);for(let a=0;a<c.length;a++){let h=c[a];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Do[i.type]().fromJSON(i))}return this}},cr=class extends bl{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Po(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Lo(this.currentPoint.clone(),new ve(e,t),new ve(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let l=new Co(this.currentPoint.clone(),new ve(e,t),new ve(n,i),new ve(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ho(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+l,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,l,c){let a=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+a,t+h,n,i,r,o,l,c),this}absellipse(e,t,n,i,r,o,l,c){let a=new lr(e,t,n,i,r,o,l,c);if(this.curves.length>0){let u=a.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(a);let h=a.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Uo=class s extends rt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Pt(i,0,2*Math.PI);let r=[],o=[],l=[],c=[],a=[],h=1/t,u=new P,p=new ve,d=new P,f=new P,g=new P,m=0,x=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,x=e[y+1].y-e[y].y,d.x=1*x,d.y=-m,d.z=0*x,g.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:m=e[y+1].x-e[y].x,x=e[y+1].y-e[y].y,d.x=1*x,d.y=-m,d.z=0*x,f.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),c.push(d.x,d.y,d.z),g.copy(f)}for(let y=0;y<=t;y++){let v=n+y*h*i,E=Math.sin(v),b=Math.cos(v);for(let _=0;_<=e.length-1;_++){u.x=e[_].x*E,u.y=e[_].y,u.z=e[_].x*b,o.push(u.x,u.y,u.z),p.x=y/t,p.y=_/(e.length-1),l.push(p.x,p.y);let w=c[3*_+0]*E,L=c[3*_+1],I=c[3*_+0]*b;a.push(w,L,I)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let E=v+y*e.length,b=E,_=E+e.length,w=E+e.length+1,L=E+1;r.push(b,_,L),r.push(w,L,_)}this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("uv",new We(l,2)),this.setAttribute("normal",new We(a,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},hr=class s extends Uo{constructor(e=1,t=1,n=4,i=8){let r=new cr;r.absarc(0,-t/2,e,1.5*Math.PI,0),r.absarc(0,t/2,e,0,.5*Math.PI),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},dr=class s extends rt{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],l=[],c=[],a=new P,h=new ve;o.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let d=n+u/t*i;a.x=e*Math.cos(d),a.y=e*Math.sin(d),o.push(a.x,a.y,a.z),l.push(0,0,1),h.x=(o[p]/e+1)/2,h.y=(o[p+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},le=class s extends rt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,l=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:c};let a=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],p=[],d=[],f=0,g=[],m=n/2,x=0;function y(v){let E=f,b=new ve,_=new P,w=0,L=v===!0?e:t,I=v===!0?1:-1;for(let j=1;j<=i;j++)u.push(0,m*I,0),p.push(0,I,0),d.push(.5,.5),f++;let B=f;for(let j=0;j<=i;j++){let S=j/i*c+l,H=Math.cos(S),D=Math.sin(S);_.x=L*D,_.y=m*I,_.z=L*H,u.push(_.x,_.y,_.z),p.push(0,I,0),b.x=.5*H+.5,b.y=.5*D*I+.5,d.push(b.x,b.y),f++}for(let j=0;j<i;j++){let S=E+j,H=B+j;v===!0?h.push(H,H+1,S):h.push(H+1,H,S),w+=3}a.addGroup(x,w,v===!0?1:2),x+=w}(function(){let v=new P,E=new P,b=0,_=(t-e)/n;for(let w=0;w<=r;w++){let L=[],I=w/r,B=I*(t-e)+e;for(let j=0;j<=i;j++){let S=j/i,H=S*c+l,D=Math.sin(H),z=Math.cos(H);E.x=B*D,E.y=-I*n+m,E.z=B*z,u.push(E.x,E.y,E.z),v.set(D,_,z).normalize(),p.push(v.x,v.y,v.z),d.push(S,1-I),L.push(f++)}g.push(L)}for(let w=0;w<i;w++)for(let L=0;L<r;L++){let I=g[L][w],B=g[L+1][w],j=g[L+1][w+1],S=g[L][w+1];h.push(I,B,S),h.push(B,j,S),b+=6}a.addGroup(x,b,0),x+=b})(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(p,3)),this.setAttribute("uv",new We(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ot=class s extends le{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,l=2*Math.PI){super(0,e,t,n,i,r,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ki=class s extends rt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];function l(p,d,f,g){let m=g+1,x=[];for(let y=0;y<=m;y++){x[y]=[];let v=p.clone().lerp(f,y/m),E=d.clone().lerp(f,y/m),b=m-y;for(let _=0;_<=b;_++)x[y][_]=_===0&&y===m?v:v.clone().lerp(E,_/b)}for(let y=0;y<m;y++)for(let v=0;v<2*(m-y)-1;v++){let E=Math.floor(v/2);v%2==0?(c(x[y][E+1]),c(x[y+1][E]),c(x[y][E])):(c(x[y][E+1]),c(x[y+1][E+1]),c(x[y+1][E]))}}function c(p){r.push(p.x,p.y,p.z)}function a(p,d){let f=3*p;d.x=e[f+0],d.y=e[f+1],d.z=e[f+2]}function h(p,d,f,g){g<0&&p.x===1&&(o[d]=p.x-1),f.x===0&&f.z===0&&(o[d]=g/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}(function(p){let d=new P,f=new P,g=new P;for(let m=0;m<t.length;m+=3)a(t[m+0],d),a(t[m+1],f),a(t[m+2],g),l(d,f,g,p)})(i),(function(p){let d=new P;for(let f=0;f<r.length;f+=3)d.x=r[f+0],d.y=r[f+1],d.z=r[f+2],d.normalize().multiplyScalar(p),r[f+0]=d.x,r[f+1]=d.y,r[f+2]=d.z})(n),(function(){let p=new P;for(let f=0;f<r.length;f+=3){p.x=r[f+0],p.y=r[f+1],p.z=r[f+2];let g=u(p)/2/Math.PI+.5,m=(d=p,Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))/Math.PI+.5);o.push(g,1-m)}var d;(function(){let f=new P,g=new P,m=new P,x=new P,y=new ve,v=new ve,E=new ve;for(let b=0,_=0;b<r.length;b+=9,_+=6){f.set(r[b+0],r[b+1],r[b+2]),g.set(r[b+3],r[b+4],r[b+5]),m.set(r[b+6],r[b+7],r[b+8]),y.set(o[_+0],o[_+1]),v.set(o[_+2],o[_+3]),E.set(o[_+4],o[_+5]),x.copy(f).add(g).add(m).divideScalar(3);let w=u(x);h(y,_+0,f,w),h(v,_+2,g,w),h(E,_+4,m,w)}})(),(function(){for(let f=0;f<o.length;f+=6){let g=o[f+0],m=o[f+2],x=o[f+4],y=Math.max(g,m,x),v=Math.min(g,m,x);y>.9&&v<.1&&(g<.2&&(o[f+0]+=1),m<.2&&(o[f+2]+=1),x<.2&&(o[f+4]+=1))}})()})(),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(r.slice(),3)),this.setAttribute("uv",new We(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},Et=class s extends ki{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Kr=new P,Qr=new P,ka=new P,eo=new li,wl=class extends rt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(gs*t),o=e.getIndex(),l=e.getAttribute("position"),c=o?o.count:l.count,a=[0,0,0],h=["a","b","c"],u=new Array(3),p={},d=[];for(let f=0;f<c;f+=3){o?(a[0]=o.getX(f),a[1]=o.getX(f+1),a[2]=o.getX(f+2)):(a[0]=f,a[1]=f+1,a[2]=f+2);let{a:g,b:m,c:x}=eo;if(g.fromBufferAttribute(l,a[0]),m.fromBufferAttribute(l,a[1]),x.fromBufferAttribute(l,a[2]),eo.getNormal(ka),u[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let y=0;y<3;y++){let v=(y+1)%3,E=u[y],b=u[v],_=eo[h[y]],w=eo[h[v]],L=`${E}_${b}`,I=`${b}_${E}`;I in p&&p[I]?(ka.dot(p[I].normal)<=r&&(d.push(_.x,_.y,_.z),d.push(w.x,w.y,w.z)),p[I]=null):L in p||(p[L]={index0:a[y],index1:a[v],normal:ka.clone()})}}for(let f in p)if(p[f]){let{index0:g,index1:m}=p[f];Kr.fromBufferAttribute(l,g),Qr.fromBufferAttribute(l,m),d.push(Kr.x,Kr.y,Kr.z),d.push(Qr.x,Qr.y,Qr.z)}this.setAttribute("position",new We(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Kn=class extends cr{constructor(e){super(e),this.uuid=Dn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new cr().fromJSON(i))}return this}},Ip=function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Ph(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let l,c,a,h,u,p,d;if(n&&(r=(function(f,g,m,x){let y=[],v,E,b,_,w;for(v=0,E=g.length;v<E;v++)b=g[v]*x,_=v<E-1?g[v+1]*x:f.length,w=Ph(f,b,_,x,!1),w===w.next&&(w.steiner=!0),y.push(kp(w));for(y.sort(Bp),v=0;v<y.length;v++)m=Gp(y[v],m);return m})(s,e,r,t)),s.length>80*t){l=a=s[0],c=h=s[1];for(let f=t;f<i;f+=t)u=s[f],p=s[f+1],u<l&&(l=u),p<c&&(c=p),u>a&&(a=u),p>h&&(h=p);d=Math.max(a-l,h-c),d=d!==0?32767/d:0}return ur(r,o,t,l,c,d,0),o};function Ph(s,e,t,n,i){let r,o;if(i===(function(l,c,a,h){let u=0;for(let p=c,d=a-h;p<a;p+=h)u+=(l[d]-l[p])*(l[p+1]+l[d+1]),d=p;return u})(s,e,t,n)>0)for(r=e;r<t;r+=n)o=Lh(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=Lh(r,s[r],s[r+1],o);return o&&jo(o,o.next)&&(fr(o),o=o.next),o}function Fi(s,e){if(!s)return s;e||(e=s);let t,n=s;do if(t=!1,n.steiner||!jo(n,n.next)&&xt(n.prev,n,n.next)!==0)n=n.next;else{if(fr(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function ur(s,e,t,n,i,r,o){if(!s)return;!o&&r&&(function(h,u,p,d){let f=h;do f.z===0&&(f.z=Tl(f.x,f.y,u,p,d)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(g){let m,x,y,v,E,b,_,w,L=1;do{for(x=g,g=null,E=null,b=0;x;){for(b++,y=x,_=0,m=0;m<L&&(_++,y=y.nextZ,y);m++);for(w=L;_>0||w>0&&y;)_!==0&&(w===0||!y||x.z<=y.z)?(v=x,x=x.nextZ,_--):(v=y,y=y.nextZ,w--),E?E.nextZ=v:g=v,v.prevZ=E,E=v;x=y}E.nextZ=null,L*=2}while(b>1)})(f)})(s,n,i,r);let l,c,a=s;for(;s.prev!==s.next;)if(l=s.prev,c=s.next,r?Dp(s,n,i,r):Hp(s))e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),fr(s),s=c.next,a=c.next;else if((s=c)===a){o?o===1?ur(s=Up(Fi(s),e,t),e,t,n,i,r,2):o===2&&Np(s,e,t,n,i,r):ur(Fi(s),e,t,n,i,r,1);break}}function Hp(s){let e=s.prev,t=s,n=s.next;if(xt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,l=e.y,c=t.y,a=n.y,h=i<r?i<o?i:o:r<o?r:o,u=l<c?l<a?l:a:c<a?c:a,p=i>r?i>o?i:o:r>o?r:o,d=l>c?l>a?l:a:c>a?c:a,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=p&&f.y>=u&&f.y<=d&&ms(i,l,r,c,o,a,f.x,f.y)&&xt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Dp(s,e,t,n){let i=s.prev,r=s,o=s.next;if(xt(i,r,o)>=0)return!1;let l=i.x,c=r.x,a=o.x,h=i.y,u=r.y,p=o.y,d=l<c?l<a?l:a:c<a?c:a,f=h<u?h<p?h:p:u<p?u:p,g=l>c?l>a?l:a:c>a?c:a,m=h>u?h>p?h:p:u>p?u:p,x=Tl(d,f,e,t,n),y=Tl(g,m,e,t,n),v=s.prevZ,E=s.nextZ;for(;v&&v.z>=x&&E&&E.z<=y;){if(v.x>=d&&v.x<=g&&v.y>=f&&v.y<=m&&v!==i&&v!==o&&ms(l,h,c,u,a,p,v.x,v.y)&&xt(v.prev,v,v.next)>=0||(v=v.prevZ,E.x>=d&&E.x<=g&&E.y>=f&&E.y<=m&&E!==i&&E!==o&&ms(l,h,c,u,a,p,E.x,E.y)&&xt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;v&&v.z>=x;){if(v.x>=d&&v.x<=g&&v.y>=f&&v.y<=m&&v!==i&&v!==o&&ms(l,h,c,u,a,p,v.x,v.y)&&xt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;E&&E.z<=y;){if(E.x>=d&&E.x<=g&&E.y>=f&&E.y<=m&&E!==i&&E!==o&&ms(l,h,c,u,a,p,E.x,E.y)&&xt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Up(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!jo(i,r)&&ld(i,n,n.next,r)&&pr(i,r)&&pr(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),fr(n),fr(n.next),n=s=r),n=n.next}while(n!==s);return Fi(n)}function Np(s,e,t,n,i,r){let o=s;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&Fp(o,l)){let c=cd(o,l);return o=Fi(o,o.next),c=Fi(c,c.next),ur(o,e,t,n,i,r,0),void ur(c,e,t,n,i,r,0)}l=l.next}o=o.next}while(o!==s)}function Bp(s,e){return s.x-e.x}function Gp(s,e){let t=(function(i,r){let o,l=r,c=-1/0,a=i.x,h=i.y;do{if(h<=l.y&&h>=l.next.y&&l.next.y!==l.y){let m=l.x+(h-l.y)*(l.next.x-l.x)/(l.next.y-l.y);if(m<=a&&m>c&&(c=m,o=l.x<l.next.x?l:l.next,m===a))return o}l=l.next}while(l!==r);if(!o)return null;let u=o,p=o.x,d=o.y,f,g=1/0;l=o;do a>=l.x&&l.x>=p&&a!==l.x&&ms(h<d?a:c,h,p,d,h<d?c:a,h,l.x,l.y)&&(f=Math.abs(h-l.y)/(a-l.x),pr(l,i)&&(f<g||f===g&&(l.x>o.x||l.x===o.x&&Op(o,l)))&&(o=l,g=f)),l=l.next;while(l!==u);return o})(s,e);if(!t)return e;let n=cd(t,s);return Fi(n,n.next),Fi(t,t.next)}function Op(s,e){return xt(s.prev,s,e.prev)<0&&xt(e.next,s,s.next)<0}function Tl(s,e,t,n,i){return(s=1431655765&((s=858993459&((s=252645135&((s=16711935&((s=(s-t)*i|0)|s<<8))|s<<4))|s<<2))|s<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function kp(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function ms(s,e,t,n,i,r,o,l){return(i-o)*(e-l)>=(s-o)*(r-l)&&(s-o)*(n-l)>=(t-o)*(e-l)&&(t-o)*(r-l)>=(i-o)*(n-l)}function Fp(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&ld(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(s,e)&&(pr(s,e)&&pr(e,s)&&(function(t,n){let i=t,r=!1,o=(t.x+n.x)/2,l=(t.y+n.y)/2;do i.y>l!=i.next.y>l&&i.next.y!==i.y&&o<(i.next.x-i.x)*(l-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==t);return r})(s,e)&&(xt(s.prev,s,e.prev)||xt(s,e.prev,e))||jo(s,e)&&xt(s.prev,s,s.next)>0&&xt(e.prev,e,e.next)>0)}function xt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function jo(s,e){return s.x===e.x&&s.y===e.y}function ld(s,e,t,n){let i=no(xt(s,e,t)),r=no(xt(s,e,n)),o=no(xt(t,n,s)),l=no(xt(t,n,e));return i!==r&&o!==l||!(i!==0||!to(s,t,e))||!(r!==0||!to(s,n,e))||!(o!==0||!to(t,s,n))||!(l!==0||!to(t,e,n))}function to(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function no(s){return s>0?1:s<0?-1:0}function pr(s,e){return xt(s.prev,s,s.next)<0?xt(s,e,s.next)>=0&&xt(s,s.prev,e)>=0:xt(s,e,s.prev)<0||xt(s,s.next,e)<0}function cd(s,e){let t=new Sl(s.i,s.x,s.y),n=new Sl(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Lh(s,e,t,n){let i=new Sl(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function fr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Sl(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var hi=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return .5*n}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Ih(e),Hh(n,e);let o=e.length;t.forEach(Ih);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Hh(n,t[c]);let l=Ip(n,i);for(let c=0;c<l.length;c+=3)r.push(l.slice(c,c+3));return r}};function Ih(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Hh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var mi=class s extends rt{constructor(e=new Kn([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let l=0,c=e.length;l<c;l++)o(e[l]);function o(l){let c=[],a=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,p=t.bevelEnabled===void 0||t.bevelEnabled,d=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:zp,v,E,b,_,w,L=!1;x&&(v=x.getSpacedPoints(h),L=!0,p=!1,E=x.computeFrenetFrames(h,!1),b=new P,_=new P,w=new P),p||(m=0,d=0,f=0,g=0);let I=l.extractPoints(a),B=I.shape,j=I.holes;if(!hi.isClockWise(B)){B=B.reverse();for(let X=0,$=j.length;X<$;X++){let ne=j[X];hi.isClockWise(ne)&&(j[X]=ne.reverse())}}let S=hi.triangulateShape(B,j),H=B;for(let X=0,$=j.length;X<$;X++){let ne=j[X];B=B.concat(ne)}function D(X,$,ne){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector($,ne)}let z=B.length,oe=S.length;function Z(X,$,ne){let fe,te,A,he=X.x-$.x,Q=X.y-$.y,ee=ne.x-X.x,ge=ne.y-X.y,we=he*he+Q*Q,Te=he*ge-Q*ee;if(Math.abs(Te)>Number.EPSILON){let Le=Math.sqrt(we),Xe=Math.sqrt(ee*ee+ge*ge),He=$.x-Q/Le,J=$.y+he/Le,xe=((ne.x-ge/Xe-He)*ge-(ne.y+ee/Xe-J)*ee)/(he*ge-Q*ee);fe=He+he*xe-X.x,te=J+Q*xe-X.y;let Ie=fe*fe+te*te;if(Ie<=2)return new ve(fe,te);A=Math.sqrt(Ie/2)}else{let Le=!1;he>Number.EPSILON?ee>Number.EPSILON&&(Le=!0):he<-Number.EPSILON?ee<-Number.EPSILON&&(Le=!0):Math.sign(Q)===Math.sign(ge)&&(Le=!0),Le?(fe=-Q,te=he,A=Math.sqrt(we)):(fe=he,te=Q,A=Math.sqrt(we/2))}return new ve(fe/A,te/A)}let V=[];for(let X=0,$=H.length,ne=$-1,fe=X+1;X<$;X++,ne++,fe++)ne===$&&(ne=0),fe===$&&(fe=0),V[X]=Z(H[X],H[ne],H[fe]);let k=[],F,q=V.concat();for(let X=0,$=j.length;X<$;X++){let ne=j[X];F=[];for(let fe=0,te=ne.length,A=te-1,he=fe+1;fe<te;fe++,A++,he++)A===te&&(A=0),he===te&&(he=0),F[fe]=Z(ne[fe],ne[A],ne[he]);k.push(F),q=q.concat(F)}for(let X=0;X<m;X++){let $=X/m,ne=d*Math.cos($*Math.PI/2),fe=f*Math.sin($*Math.PI/2)+g;for(let te=0,A=H.length;te<A;te++){let he=D(H[te],V[te],fe);C(he.x,he.y,-ne)}for(let te=0,A=j.length;te<A;te++){let he=j[te];F=k[te];for(let Q=0,ee=he.length;Q<ee;Q++){let ge=D(he[Q],F[Q],fe);C(ge.x,ge.y,-ne)}}}let pe=f+g;for(let X=0;X<z;X++){let $=p?D(B[X],q[X],pe):B[X];L?(_.copy(E.normals[0]).multiplyScalar($.x),b.copy(E.binormals[0]).multiplyScalar($.y),w.copy(v[0]).add(_).add(b),C(w.x,w.y,w.z)):C($.x,$.y,0)}for(let X=1;X<=h;X++)for(let $=0;$<z;$++){let ne=p?D(B[$],q[$],pe):B[$];L?(_.copy(E.normals[X]).multiplyScalar(ne.x),b.copy(E.binormals[X]).multiplyScalar(ne.y),w.copy(v[X]).add(_).add(b),C(w.x,w.y,w.z)):C(ne.x,ne.y,u/h*X)}for(let X=m-1;X>=0;X--){let $=X/m,ne=d*Math.cos($*Math.PI/2),fe=f*Math.sin($*Math.PI/2)+g;for(let te=0,A=H.length;te<A;te++){let he=D(H[te],V[te],fe);C(he.x,he.y,u+ne)}for(let te=0,A=j.length;te<A;te++){let he=j[te];F=k[te];for(let Q=0,ee=he.length;Q<ee;Q++){let ge=D(he[Q],F[Q],fe);L?C(ge.x,ge.y+v[h-1].y,v[h-1].x+ne):C(ge.x,ge.y,u+ne)}}}function R(X,$){let ne=X.length;for(;--ne>=0;){let fe=ne,te=ne-1;te<0&&(te=X.length-1);for(let A=0,he=h+2*m;A<he;A++){let Q=z*A,ee=z*(A+1);ae($+fe+Q,$+te+Q,$+te+ee,$+fe+ee)}}}function C(X,$,ne){c.push(X),c.push($),c.push(ne)}function W(X,$,ne){G(X),G($),G(ne);let fe=i.length/3,te=y.generateTopUV(n,i,fe-3,fe-2,fe-1);se(te[0]),se(te[1]),se(te[2])}function ae(X,$,ne,fe){G(X),G($),G(fe),G($),G(ne),G(fe);let te=i.length/3,A=y.generateSideWallUV(n,i,te-6,te-3,te-2,te-1);se(A[0]),se(A[1]),se(A[3]),se(A[1]),se(A[2]),se(A[3])}function G(X){i.push(c[3*X+0]),i.push(c[3*X+1]),i.push(c[3*X+2])}function se(X){r.push(X.x),r.push(X.y)}(function(){let X=i.length/3;if(p){let $=0,ne=z*$;for(let fe=0;fe<oe;fe++){let te=S[fe];W(te[2]+ne,te[1]+ne,te[0]+ne)}$=h+2*m,ne=z*$;for(let fe=0;fe<oe;fe++){let te=S[fe];W(te[0]+ne,te[1]+ne,te[2]+ne)}}else{for(let $=0;$<oe;$++){let ne=S[$];W(ne[2],ne[1],ne[0])}for(let $=0;$<oe;$++){let ne=S[$];W(ne[0]+z*h,ne[1]+z*h,ne[2]+z*h)}}n.addGroup(X,i.length/3-X,0)})(),(function(){let X=i.length/3,$=0;R(H,$),$+=H.length;for(let ne=0,fe=j.length;ne<fe;ne++){let te=j[ne];R(te,$),$+=te.length}n.addGroup(X,i.length/3-X,1)})()}this.setAttribute("position",new We(i,3)),this.setAttribute("uv",new We(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let r=0,o=t.length;r<o;r++){let l=t[r];i.shapes.push(l.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let l=t[e.shapes[r]];n.push(l)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Do[i.type]().fromJSON(i)),new s(n,e.options)}},zp={generateTopUV:function(s,e,t,n,i){let r=e[3*t],o=e[3*t+1],l=e[3*n],c=e[3*n+1],a=e[3*i],h=e[3*i+1];return[new ve(r,o),new ve(l,c),new ve(a,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[3*t],l=e[3*t+1],c=e[3*t+2],a=e[3*n],h=e[3*n+1],u=e[3*n+2],p=e[3*i],d=e[3*i+1],f=e[3*i+2],g=e[3*r],m=e[3*r+1],x=e[3*r+2];return Math.abs(l-h)<Math.abs(o-a)?[new ve(o,1-c),new ve(a,1-u),new ve(p,1-f),new ve(g,1-x)]:[new ve(l,1-c),new ve(h,1-u),new ve(d,1-f),new ve(m,1-x)]}},Ss=class s extends ki{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Nt=class s extends ki{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},mr=class s extends rt{constructor(e=.5,t=1,n=32,i=1,r=0,o=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n);let l=[],c=[],a=[],h=[],u=e,p=(t-e)/(i=Math.max(1,i)),d=new P,f=new ve;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){let x=r+m/n*o;d.x=u*Math.cos(x),d.y=u*Math.sin(x),c.push(d.x,d.y,d.z),a.push(0,0,1),f.x=(d.x/t+1)/2,f.y=(d.y/t+1)/2,h.push(f.x,f.y)}u+=p}for(let g=0;g<i;g++){let m=g*(n+1);for(let x=0;x<n;x++){let y=x+m,v=y,E=y+n+1,b=y+n+2,_=y+1;l.push(v,E,_),l.push(E,b,_)}}this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Rl=class s extends rt{constructor(e=new Kn([new ve(0,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],l=0,c=0;if(Array.isArray(e)===!1)a(e);else for(let h=0;h<e.length;h++)a(e[h]),this.addGroup(l,c,h),l+=c,c=0;function a(h){let u=i.length/3,p=h.extractPoints(t),d=p.shape,f=p.holes;hi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,x=f.length;m<x;m++){let y=f[m];hi.isClockWise(y)===!0&&(f[m]=y.reverse())}let g=hi.triangulateShape(d,f);for(let m=0,x=f.length;m<x;m++){let y=f[m];d=d.concat(y)}for(let m=0,x=d.length;m<x;m++){let y=d[m];i.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,x=g.length;m<x;m++){let y=g[m],v=y[0]+u,E=y[1]+u,b=y[2]+u;n.push(v,E,b),c+=3}}this.setIndex(n),this.setAttribute("position",new We(i,3)),this.setAttribute("normal",new We(r,3)),this.setAttribute("uv",new We(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){let o=t[i];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}},Ke=class s extends rt{constructor(e=1,t=32,n=16,i=0,r=2*Math.PI,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+l,Math.PI),a=0,h=[],u=new P,p=new P,d=[],f=[],g=[],m=[];for(let x=0;x<=n;x++){let y=[],v=x/n,E=0;x===0&&o===0?E=.5/t:x===n&&c===Math.PI&&(E=-.5/t);for(let b=0;b<=t;b++){let _=b/t;u.x=-e*Math.cos(i+_*r)*Math.sin(o+v*l),u.y=e*Math.cos(o+v*l),u.z=e*Math.sin(i+_*r)*Math.sin(o+v*l),f.push(u.x,u.y,u.z),p.copy(u).normalize(),g.push(p.x,p.y,p.z),m.push(_+E,1-v),y.push(a++)}h.push(y)}for(let x=0;x<n;x++)for(let y=0;y<t;y++){let v=h[x][y+1],E=h[x][y],b=h[x+1][y],_=h[x+1][y+1];(x!==0||o>0)&&d.push(v,E,_),(x!==n-1||c<Math.PI)&&d.push(E,b,_)}this.setIndex(d),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(g,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Al=class s extends ki{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},dn=class s extends rt{constructor(e=1,t=.4,n=12,i=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],a=[],h=new P,u=new P,p=new P;for(let d=0;d<=n;d++)for(let f=0;f<=i;f++){let g=f/i*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),l.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),p.subVectors(u,h).normalize(),c.push(p.x,p.y,p.z),a.push(f/i),a.push(d/n)}for(let d=1;d<=n;d++)for(let f=1;f<=i;f++){let g=(i+1)*d+f-1,m=(i+1)*(d-1)+f-1,x=(i+1)*(d-1)+f,y=(i+1)*d+f;o.push(g,m,y),o.push(m,x,y)}this.setIndex(o),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Cl=class s extends rt{constructor(e=1,t=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],a=[],h=[],u=new P,p=new P,d=new P,f=new P,g=new P,m=new P,x=new P;for(let v=0;v<=n;++v){let E=v/n*r*Math.PI*2;y(E,r,o,e,d),y(E+.01,r,o,e,f),m.subVectors(f,d),x.addVectors(f,d),g.crossVectors(m,x),x.crossVectors(g,m),g.normalize(),x.normalize();for(let b=0;b<=i;++b){let _=b/i*Math.PI*2,w=-t*Math.cos(_),L=t*Math.sin(_);u.x=d.x+(w*x.x+L*g.x),u.y=d.y+(w*x.y+L*g.y),u.z=d.z+(w*x.z+L*g.z),c.push(u.x,u.y,u.z),p.subVectors(u,d).normalize(),a.push(p.x,p.y,p.z),h.push(v/n),h.push(b/i)}}for(let v=1;v<=n;v++)for(let E=1;E<=i;E++){let b=(i+1)*(v-1)+(E-1),_=(i+1)*v+(E-1),w=(i+1)*v+E,L=(i+1)*(v-1)+E;l.push(b,_,L),l.push(_,w,L)}function y(v,E,b,_,w){let L=Math.cos(v),I=Math.sin(v),B=b/E*v,j=Math.cos(B);w.x=_*(2+j)*.5*L,w.y=_*(2+j)*I*.5,w.z=_*Math.sin(B)*.5}this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Pl=class s extends rt{constructor(e=new Io(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let l=new P,c=new P,a=new ve,h=new P,u=[],p=[],d=[],f=[];function g(m){h=e.getPointAt(m/t,h);let x=o.normals[m],y=o.binormals[m];for(let v=0;v<=i;v++){let E=v/i*Math.PI*2,b=Math.sin(E),_=-Math.cos(E);c.x=_*x.x+b*y.x,c.y=_*x.y+b*y.y,c.z=_*x.z+b*y.z,c.normalize(),p.push(c.x,c.y,c.z),l.x=h.x+n*c.x,l.y=h.y+n*c.y,l.z=h.z+n*c.z,u.push(l.x,l.y,l.z)}}(function(){for(let m=0;m<t;m++)g(m);g(r===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let x=0;x<=i;x++)a.x=m/t,a.y=x/i,d.push(a.x,a.y)})(),(function(){for(let m=1;m<=t;m++)for(let x=1;x<=i;x++){let y=(i+1)*(m-1)+(x-1),v=(i+1)*m+(x-1),E=(i+1)*m+x,b=(i+1)*(m-1)+x;f.push(y,v,b),f.push(v,E,b)}})()})(),this.setIndex(f),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(p,3)),this.setAttribute("uv",new We(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Do[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Ll=class extends rt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new P,r=new P;if(e.index!==null){let o=e.attributes.position,l=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:l.count,materialIndex:0}]);for(let a=0,h=c.length;a<h;++a){let u=c[a],p=u.start;for(let d=p,f=p+u.count;d<f;d+=3)for(let g=0;g<3;g++){let m=l.getX(d+g),x=l.getX(d+(g+1)%3);i.fromBufferAttribute(o,m),r.fromBufferAttribute(o,x),Dh(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let l=0,c=o.count/3;l<c;l++)for(let a=0;a<3;a++){let h=3*l+a,u=3*l+(a+1)%3;i.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),Dh(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new We(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Dh(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var $f=Object.freeze({__proto__:null,BoxGeometry:U,CapsuleGeometry:hr,CircleGeometry:dr,ConeGeometry:ot,CylinderGeometry:le,DodecahedronGeometry:Et,EdgesGeometry:wl,ExtrudeGeometry:mi,IcosahedronGeometry:Ss,LatheGeometry:Uo,OctahedronGeometry:Nt,PlaneGeometry:sn,PolyhedronGeometry:ki,RingGeometry:mr,ShapeGeometry:Rl,SphereGeometry:Ke,TetrahedronGeometry:Al,TorusGeometry:dn,TorusKnotGeometry:Cl,TubeGeometry:Pl,WireframeGeometry:Ll});var It=class extends Tn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},No=class extends It{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Bo=class extends Tn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ue(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function io(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Vp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Rs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let l=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(e>=r)break e;{let l=t[1];e<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0}}for(;n<o;){let l=n+o>>>1;e<t[l]?o=l:n=l+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Il=class extends Rs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ic,endingEnd:Ic}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,l=i[r],c=i[o];if(l===void 0)switch(this.getSettings_().endingStart){case Hc:r=e,l=2*t-n;break;case Dc:r=i.length-2,l=t+i[r]-i[r+1];break;default:r=e,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Hc:o=e,c=2*n-t;break;case Dc:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let a=.5*(n-t),h=this.valueSize;this._weightPrev=a/(t-l),this._weightNext=a/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=e*l,a=c-l,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,f=(n-t)/(i-t),g=f*f,m=g*f,x=-p*m+2*p*g-p*f,y=(1+p)*m+(-1.5-2*p)*g+(-.5+p)*f+1,v=(-1-d)*m+(1.5+d)*g+.5*f,E=d*m-d*g;for(let b=0;b!==l;++b)r[b]=x*o[h+b]+y*o[a+b]+v*o[c+b]+E*o[u+b];return r}},Hl=class extends Rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=e*l,a=c-l,h=(n-t)/(i-t),u=1-h;for(let p=0;p!==l;++p)r[p]=o[a+p]*u+o[c+p]*h;return r}},Dl=class extends Rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},wn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=io(t,this.TimeBufferType),this.values=io(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:io(e.times,Array),values:io(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Il(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ro:t=this.InterpolantFactoryMethodDiscrete;break;case oo:t=this.InterpolantFactoryMethodLinear;break;case ua:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ro;case this.InterpolantFactoryMethodLinear:return oo;case this.InterpolantFactoryMethodSmooth:return ua}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,c,o),e=!1;break}o=c}if(i!==void 0&&Vp(i))for(let l=0,c=i.length;l!==c;++l){let a=i[l];if(isNaN(a)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,a),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ua,r=e.length-1,o=1;for(let l=1;l<r;++l){let c=!1,a=e[l];if(a!==e[l+1]&&(l!==1||a!==e[0]))if(i)c=!0;else{let h=l*n,u=h-n,p=h+n;for(let d=0;d!==n;++d){let f=t[h+d];if(f!==t[u+d]||f!==t[p+d]){c=!0;break}}}if(c){if(l!==o){e[o]=e[l];let h=l*n,u=o*n;for(let p=0;p!==n;++p)t[u+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let l=r*n,c=o*n,a=0;a!==n;++a)t[c+a]=t[l+a];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};wn.prototype.TimeBufferType=Float32Array,wn.prototype.ValueBufferType=Float32Array,wn.prototype.DefaultInterpolation=oo;var Ii=class extends wn{};Ii.prototype.ValueTypeName="bool",Ii.prototype.ValueBufferType=Array,Ii.prototype.DefaultInterpolation=ro,Ii.prototype.InterpolantFactoryMethodLinear=void 0,Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends wn{};Ul.prototype.ValueTypeName="color";var Nl=class extends wn{};Nl.prototype.ValueTypeName="number";var Bl=class extends Rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=(n-t)/(i-t),a=e*l;for(let h=a+l;a!==h;a+=4)hn.slerpFlat(r,0,o,a-l,o,a,c);return r}},nr=class extends wn{InterpolantFactoryMethodLinear(e){return new Bl(this.times,this.values,this.getValueSize(),e)}};nr.prototype.ValueTypeName="quaternion",nr.prototype.DefaultInterpolation=oo,nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends wn{};Hi.prototype.ValueTypeName="string",Hi.prototype.ValueBufferType=Array,Hi.prototype.DefaultInterpolation=ro,Hi.prototype.InterpolantFactoryMethodLinear=void 0,Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends wn{};Gl.prototype.ValueTypeName="vector";var Ol=class{constructor(e,t,n){let i=this,r,o=!1,l=0,c=0,a=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){c++,o===!1&&i.onStart!==void 0&&i.onStart(h,l,c),o=!0},this.itemEnd=function(h){l++,i.onProgress!==void 0&&i.onProgress(h,l,c),l===c&&(o=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return r?r(h):h},this.setURLModifier=function(h){return r=h,this},this.addHandler=function(h,u){return a.push(h,u),this},this.removeHandler=function(h){let u=a.indexOf(h);return u!==-1&&a.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=a.length;u<p;u+=2){let d=a[u],f=a[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return f}return null}}},Wp=new Ol,kl=class{constructor(e){this.manager=e!==void 0?e:Wp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,r){n.load(e,i,t,r)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var As=class extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Go=class extends As{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Fa=new Ze,Uh=new P,Nh=new P,Oo=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ws,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Uh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uh),Nh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nh),t.updateMatrixWorld(),Fa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Bh=new Ze,Zs=new P,za=new P,Fl=class extends Oo{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Zs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Zs),za.copy(n.position),za.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(za),n.updateMatrixWorld(),i.makeTranslation(-Zs.x,-Zs.y,-Zs.z),Bh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bh)}},ko=class extends As{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Fl}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},zl=class extends Oo{constructor(){super(new _o(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zi=class extends As{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new zl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Fo=class extends As{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var qf=new Ze,Yf=new Ze,Zf=new Ze;var zo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Gh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Gh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Gh(){return(typeof performance>"u"?Date:performance).now()}var Jf=new P,Kf=new hn,Qf=new P,em=new P;var tm=new P,nm=new hn,im=new P,sm=new P;var Jl="\\[\\]\\.:\\/",Xp=new RegExp("["+Jl+"]","g"),Va="[^"+Jl+"]",jp="[^"+Jl.replace("\\.","")+"]",$p=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Va)+/(WCOD+)?/.source.replace("WCOD",jp)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Va)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Va)+"$"),qp=["material","materials","bones","map"],yt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xp,"")}static parseTrackName(e){let t=$p.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);qp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let c=n(l.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let a=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===a){a=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(a!==void 0){if(e[a]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[a]}}let o=e[i];if(o===void 0){let a=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+a+"."+i+" but it wasn't found.",e)}let l=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?l=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=class{constructor(s,e,t){let n=t||yt.parseTrackName(e);this._targetGroup=s,this._bindings=s.subscribe_(e,n)}getValue(s,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(s,e)}setValue(s,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(s,e)}bind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].bind()}unbind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].unbind()}},yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray],yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rm=new Float32Array(1);var Cs=class{constructor(e,t,n=0,i=1/0){this.ray=new Zn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Vl(e,this,n,t),n.sort(Oh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Vl(e[i],this,n,t);return n.sort(Oh),n}};function Oh(s,e){return s.distance-e.distance}function Vl(s,e,t,n){if(s.layers.test(e.layers)&&s.raycast(e,t),n===!0){let i=s.children;for(let r=0,o=i.length;r<o;r++)Vl(i[r],e,t,!0)}}var gr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Pt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var om=new ve;var am=new P,lm=new P;var cm=new P;var hm=new P,dm=new Ze,um=new Ze;var pm=new P,fm=new Ue,mm=new Ue;var yr=class extends yl{constructor(e=10,t=10,n=4473924,i=8947848){n=new Ue(n),i=new Ue(i);let r=t/2,o=e/t,l=e/2,c=[],a=[];for(let u=0,p=0,d=-l;u<=t;u++,d+=o){c.push(-l,0,d,l,0,d),c.push(d,0,-l,d,0,l);let f=u===r?n:i;f.toArray(a,p),p+=3,f.toArray(a,p),p+=3,f.toArray(a,p),p+=3,f.toArray(a,p),p+=3}let h=new rt;h.setAttribute("position",new We(c,3)),h.setAttribute("color",new We(a,3)),super(h,new Ao({vertexColors:!0,toneMapped:!1})),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var gm=new P,ym=new P,vm=new P;var xm=new P,Em=new or;var _m=new gn;var Mm=new P;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var qo=[{id:"furn_bed",name:"\u6696\u85CD\u7761\u888B\u5E8A",icon:"\u{1F6CF}\uFE0F",price:0,desc:"\u521D\u671F\u8D08\u9001\u7684\u8212\u9069\u6C42\u751F\u7761\u888B\u3002"},{id:"furn_rug",name:"\u6696\u6A58\u7DE8\u7E54\u5730\u6BEF",icon:"\u{1F9F6}",price:0,desc:"\u92EA\u5728\u5E33\u7BF7\u4E2D\u592E\u7684\u6EAB\u6696\u5730\u6BEF\u3002"},{id:"furn_lantern",name:"\u9B54\u6676\u71DF\u71C8\u67B6",icon:"\u{1F3EE}",price:60,desc:"\u6563\u767C\u9752\u91D1\u5FAE\u5149\u7684\u9B54\u6676\u7ACB\u71C8\u3002"},{id:"furn_table",name:"\u539F\u6728\u5C0F\u8336\u51E0",icon:"\u{1FA91}",price:80,desc:"\u64FA\u653E\u8336\u676F\u8207\u7B46\u8A18\u7684\u5BE6\u6728\u5C0F\u684C\u3002"},{id:"furn_plant",name:"\u7FE0\u7DA0\u76C6\u683D",icon:"\u{1FAB4}",price:50,desc:"\u70BA\u5E33\u7BF7\u589E\u6DFB\u751F\u6C23\u7684\u6D6E\u5CF6\u690D\u683D\u3002"},{id:"furn_trophy",name:"\u9EC3\u91D1\u9B54\u6676\u64FA\u98FE",icon:"\u{1F48E}",price:160,desc:"\u9583\u8000\u5962\u83EF\u5149\u8292\u7684\u5CF6\u5DBC\u7D00\u5FF5\u6C34\u6676\u3002"}],kt={sweet_potato:{id:"sweet_potato",name:"\u5730\u74DC",seedName:"\u5730\u74DC\u82D7",icon:"\u{1F360}",seedPrice:0,growSec:600,sellPrice:12,feedBoost:.2,color:"#a84a7a",leafColor:"#579c68"},corn:{id:"corn",name:"\u7389\u7C73",seedName:"\u7389\u7C73\u7A2E\u5B50",icon:"\u{1F33D}",seedPrice:10,growSec:1500,sellPrice:24,feedBoost:.35,color:"#fbbf24",leafColor:"#579c68"},tomato:{id:"tomato",name:"\u756A\u8304",seedName:"\u756A\u8304\u7A2E\u5B50",icon:"\u{1F345}",seedPrice:20,growSec:3600,sellPrice:45,feedBoost:.5,color:"#ef4444",leafColor:"#3d7c54"},strawberry:{id:"strawberry",name:"\u6D77\u5CF6\u8349\u8393",seedName:"\u8349\u8393\u7A2E\u5B50",icon:"\u{1F353}",seedPrice:35,growSec:7200,sellPrice:75,feedBoost:.65,color:"#f43f5e",leafColor:"#4da365"},pumpkin:{id:"pumpkin",name:"\u9EC3\u91D1\u5357\u74DC",seedName:"\u5357\u74DC\u7A2E\u5B50",icon:"\u{1F383}",seedPrice:60,growSec:14400,sellPrice:130,feedBoost:.8,color:"#f97316",leafColor:"#3d7c54"}},bt={chicken:{id:"chicken",name:"\u5C0F\u96DE",eggName:"\u5C0F\u96DE\u86CB",icon:"\u{1F423}",animalIcon:"\u{1F414}",eggPrice:25,hatchSec:900,growSec:2700,meatId:"meat_chicken",meatName:"\u751F\u96DE\u8089",meatIcon:"\u{1F357}",meatSellPrice:60,bodyColor:"#fff8e7",accentColor:"#e65239",scale:.72,favCrop:"corn",byproduct:{id:"prod_egg_chicken",name:"\u65B0\u9BAE\u96DE\u86CB",icon:"\u{1F95A}",sellPrice:22,intervalSec:720}},duck:{id:"duck",name:"\u5C0F\u9D28",eggName:"\u5C0F\u9D28\u86CB",icon:"\u{1F95A}",animalIcon:"\u{1F986}",eggPrice:45,hatchSec:1800,growSec:5400,meatId:"meat_duck",meatName:"\u751F\u9D28\u8089",meatIcon:"\u{1F356}",meatSellPrice:105,bodyColor:"#f7e07e",accentColor:"#eb8a2f",scale:.8,favCrop:"tomato",byproduct:{id:"prod_egg_duck",name:"\u65B0\u9BAE\u9D28\u86CB",icon:"\u{1F95A}\u2728",sellPrice:38,intervalSec:1080}},pig:{id:"pig",name:"\u5C0F\u8C6C",eggName:"\u5C0F\u8C6C\u86CB",icon:"\u{1FA77}",animalIcon:"\u{1F437}",eggPrice:75,hatchSec:2700,growSec:9e3,meatId:"meat_pig",meatName:"\u751F\u8C6C\u8089",meatIcon:"\u{1F953}",meatSellPrice:175,bodyColor:"#f7b2be",accentColor:"#de7c90",scale:.96,favCrop:"sweet_potato",byproduct:null},sheep:{id:"sheep",name:"\u5C0F\u7DBF\u7F8A",eggName:"\u7DBF\u7F8A\u86CB",icon:"\u{1F411}",animalIcon:"\u{1F411}",eggPrice:90,hatchSec:3e3,growSec:10800,meatId:"meat_sheep",meatName:"\u9BAE\u5AE9\u7F8A\u8089",meatIcon:"\u{1F356}",meatSellPrice:210,bodyColor:"#f8fafc",accentColor:"#cbd5e1",scale:.94,favCrop:"strawberry",byproduct:{id:"prod_wool",name:"\u84EC\u9B06\u7F8A\u6BDB",icon:"\u{1F9F6}",sellPrice:95,intervalSec:1680}},cow:{id:"cow",name:"\u5C0F\u725B",eggName:"\u5C0F\u725B\u86CB",icon:"\u{1F90D}",animalIcon:"\u{1F42E}",eggPrice:120,hatchSec:3600,growSec:14400,meatId:"meat_cow",meatName:"\u9802\u7D1A\u725B\u8089",meatIcon:"\u{1F969}",meatSellPrice:280,bodyColor:"#f5f5f5",accentColor:"#333333",scale:1.12,favCrop:"pumpkin",byproduct:{id:"prod_milk",name:"\u9999\u9187\u9BAE\u5976",icon:"\u{1F95B}",sellPrice:65,intervalSec:1440}}},Ls=[{id:"dish_roasted_sweet_potato",name:"\u70AD\u70E4\u5730\u74DC",icon:"\u{1F360}\u{1F525}",station:"campfire",ingredients:{crop_sweet_potato:1},sellPrice:20,desc:"\u71DF\u706B\u6162\u70E4\u51FA\u7684\u871C\u9999\u5730\u74DC\uFF0C\u7834\u7522\u7FFB\u8EAB\u795E\u7269\u3002"},{id:"dish_butter_corn",name:"\u5976\u6CB9\u70E4\u7389\u7C73",icon:"\u{1F33D}\u{1F525}",station:"campfire",ingredients:{crop_corn:1},sellPrice:40,desc:"\u7126\u9999\u751C\u8106\u7684\u71DF\u706B\u70E4\u7389\u7C73\u3002"},{id:"dish_grilled_chicken",name:"\u70AD\u70E4\u96DE\u817F\u6392",icon:"\u{1F357}\u{1F525}",station:"campfire",ingredients:{meat_chicken:1},sellPrice:95,desc:"\u5916\u76AE\u9165\u8106\u3001\u8089\u6C41\u98FD\u6EFF\u7684\u76F4\u706B\u70E4\u96DE\u817F\u3002"},{id:"dish_omelet",name:"\u6D77\u5CF6\u5AE9\u714E\u86CB\u6372",icon:"\u{1F373}\u{1F345}",station:"campfire",ingredients:{prod_egg_chicken:1,crop_tomato:1},sellPrice:85,desc:"\u65B0\u9BAE\u96DE\u86CB\u642D\u914D\u591A\u6C41\u756A\u8304\u714E\u51FA\u7684\u91D1\u9EC3\u86CB\u6372\u3002"},{id:"dish_tomato_soup",name:"\u7FA9\u5F0F\u756A\u8304\u6FC3\u6E6F",icon:"\u{1F345}\u{1F372}",station:"kitchen",ingredients:{crop_tomato:1},sellPrice:75,desc:"\u9178\u751C\u6FC3\u90C1\u7684\u9444\u9435\u934B\u71C9\u6E6F\u3002"},{id:"dish_salted_duck_egg",name:"\u9EC3\u91D1\u9E79\u9D28\u86CB",icon:"\u{1F95A}\u{1F525}",station:"kitchen",ingredients:{prod_egg_duck:1},sellPrice:65,desc:"\u6CB9\u9999\u8D77\u6C99\u7684\u79D8\u88FD\u6D77\u5CF6\u9E79\u9D28\u86CB\u3002"},{id:"dish_strawberry_jam",name:"\u6D77\u5CF6\u8349\u8393\u679C\u91AC",icon:"\u{1F353}\u{1FAD9}",station:"kitchen",ingredients:{crop_strawberry:1},sellPrice:125,desc:"\u624B\u5DE5\u6162\u71AC\u7684\u9999\u751C\u679C\u91AC\uFF0C\u78BC\u982D\u5546\u5E97\u71B1\u92B7\u4E2D\u3002"},{id:"dish_strawberry_milk",name:"\u6D77\u5CF6\u8349\u8393\u725B\u5976",icon:"\u{1F353}\u{1F95B}",station:"kitchen",ingredients:{prod_milk:1,crop_strawberry:1},sellPrice:185,desc:"\u9999\u9187\u9BAE\u5976\u8ABF\u548C\u9BAE\u751C\u8349\u8393\uFF0C\u71DF\u5730\u4EBA\u6C23\u98F2\u54C1\u3002"},{id:"dish_pumpkin_soup",name:"\u9EC3\u91D1\u5357\u74DC\u6FC3\u6E6F",icon:"\u{1F383}\u{1F372}",station:"kitchen",ingredients:{crop_pumpkin:1},sellPrice:220,desc:"\u7DBF\u5BC6\u9999\u6FC3\u7684\u9AD8\u7D1A\u91D1\u9EC3\u6E6F\u54C1\u3002"},{id:"dish_creamy_pumpkin_soup",name:"\u5976\u6CB9\u6FC3\u90C1\u5357\u74DC\u6E6F",icon:"\u{1F95B}\u{1F383}",station:"kitchen",ingredients:{prod_milk:1,crop_pumpkin:1},sellPrice:280,desc:"\u52A0\u5165\u9BAE\u5976\u71AC\u716E\u7684\u6975\u81F4\u6FC3\u90C1\u5357\u74DC\u6E6F\u3002"},{id:"dish_roast_duck",name:"\u8106\u76AE\u70E4\u9D28",icon:"\u{1F986}\u{1F525}",station:"kitchen",ingredients:{meat_duck:1},sellPrice:165,desc:"\u6CB9\u4EAE\u9165\u8106\u7684\u79D8\u88FD\u6D77\u5CF6\u70E4\u9D28\u3002"},{id:"dish_smoked_bacon",name:"\u7159\u71FB\u57F9\u6839\u6392",icon:"\u{1F953}\u2728",station:"kitchen",ingredients:{meat_pig:1},sellPrice:280,desc:"\u679C\u6728\u7159\u71FB\u539A\u5207\u8C5A\u8089\uFF0C\u9999\u6C23\u56DB\u6EA2\u3002"},{id:"dish_roast_lamb",name:"\u8FF7\u8FED\u9999\u70E4\u7F8A\u6392",icon:"\u{1F356}\u{1F33F}",station:"kitchen",ingredients:{meat_sheep:1},sellPrice:340,desc:"\u5916\u7126\u88E1\u5AE9\u7684\u6D77\u5CF6\u9999\u8349\u70E4\u7F8A\u6392\u3002"},{id:"dish_charcoal_steak",name:"\u539A\u5207\u70AD\u70E4\u725B\u6392",icon:"\u{1F969}\u{1F525}",station:"kitchen",ingredients:{meat_cow:1},sellPrice:450,desc:"\u4E94\u661F\u7D1A\u4E3B\u5EDA\u706B\u5019\u714E\u70E4\u7684\u9802\u7D1A\u725B\u6392\u3002"},{id:"dish_chicken_corn_soup",name:"\u9109\u6751\u96DE\u8089\u6FC3\u6E6F",icon:"\u{1F372}\u{1F357}",station:"kitchen",ingredients:{crop_corn:1,meat_chicken:1},sellPrice:150,desc:"\u7389\u7C73\u8207\u96DE\u8089\u4EA4\u7E54\u7684\u6696\u80C3\u62DB\u724C\u6E6F\u3002"},{id:"dish_pumpkin_pork",name:"\u9EC3\u91D1\u5357\u74DC\u7099\u71D2\u8C5A\u6392",icon:"\u{1F383}\u{1F953}",station:"kitchen",ingredients:{crop_pumpkin:1,meat_pig:1},sellPrice:560,desc:"\u5357\u74DC\u6CE5\u642D\u914D\u7126\u9999\u8C5A\u6392\uFF0C\u9AD8\u50F9\u5BB4\u5BA2\u4F73\u991A\u3002"},{id:"dish_beef_tomato_stew",name:"\u7D05\u9152\u756A\u8304\u71C9\u725B\u8089",icon:"\u{1F345}\u{1F969}",station:"kitchen",ingredients:{crop_tomato:1,meat_cow:1},sellPrice:580,desc:"\u71DF\u5730\u6700\u9AD8\u968E\u6599\u7406\uFF01\u5165\u53E3\u5373\u5316\u7684\u6975\u54C1\u71C9\u8089\u3002"}],wt={pine:{id:"pine",name:"\u677E\u6A39",seedlingName:"\u677E\u6A39\u82D7",icon:"\u{1F332}",seedPrice:12,growSec:720,woodId:"wood_pine",woodName:"\u677E\u6728\u539F\u6728",woodIcon:"\u{1FAB5}",woodQty:2,decorId:"decor_pine",decorName:"\u88DD\u98FE\u677E\u6A39",sellPrice:12},oak:{id:"oak",name:"\u6A61\u6A39",seedlingName:"\u6A61\u6A39\u82D7",icon:"\u{1F333}",seedPrice:35,growSec:2100,woodId:"wood_oak",woodName:"\u6A61\u6728\u539A\u677F",woodIcon:"\u{1FAB5}",woodQty:2,decorId:"decor_oak",decorName:"\u88DD\u98FE\u6A61\u6A39",sellPrice:35},sakura:{id:"sakura",name:"\u6AFB\u82B1\u6A39",seedlingName:"\u6AFB\u82B1\u6A39\u82D7",icon:"\u{1F338}",seedPrice:80,growSec:5400,woodId:"wood_sakura",woodName:"\u73CD\u7A00\u6AFB\u6728",woodIcon:"\u{1FAB5}",woodQty:2,decorId:"decor_sakura",decorName:"\u88DD\u98FE\u6AFB\u82B1\u6A39",sellPrice:75}},Is=[{id:"craft_chair",name:"\u539F\u6728\u4F11\u9592\u6905",icon:"\u{1FA91}",ingredients:{wood_pine:2},sellPrice:36,desc:"\u677E\u6728\u88FD\u6210\u7684\u8F15\u5DE7\u4F11\u9592\u6728\u6905\uFF0C\u5BA4\u5167\u5916\u7686\u53EF\u64FA\u653E\u3002"},{id:"craft_bench",name:"\u7F8A\u6BDB\u9577\u6905",icon:"\u{1F6CB}\uFE0F",ingredients:{wood_pine:2,prod_wool:1},sellPrice:120,desc:"\u92EA\u4E0A\u84EC\u9B06\u7F8A\u6BDB\u5750\u588A\u7684\u96D9\u4EBA\u9577\u6905\uFF0C\u67D4\u8EDF\u8212\u9069\u3002"},{id:"craft_fence",name:"\u6A61\u6728\u82B1\u67B6\u6B04",icon:"\u{1FAB4}",ingredients:{wood_oak:2},sellPrice:85,desc:"\u8CEA\u611F\u539A\u5BE6\u7684\u6A61\u6728\u82B1\u69FD\u570D\u6B04\uFF0C\u70BA\u71DF\u5730\u589E\u6DFB\u751F\u6C23\u3002"},{id:"craft_carpet",name:"\u6696\u5FC3\u7F8A\u6BDB\u6BEF",icon:"\u{1F9F6}",ingredients:{prod_wool:2},sellPrice:190,desc:"\u7D14\u624B\u5DE5\u7DE8\u7E54\u7684\u539A\u5BE6\u7F8A\u6BDB\u5730\u6BEF\uFF0C\u6EAB\u6696\u53C8\u6C23\u6D3E\u3002"},{id:"craft_table",name:"\u6A61\u6728\u5713\u9910\u684C",icon:"\u{1FAB5}",ingredients:{wood_oak:3,wood_pine:1},sellPrice:140,desc:"\u539A\u5BE6\u6A61\u6728\u62FC\u63A5\u7684\u5713\u5F62\u9910\u684C\uFF0C\u805A\u6703\u91CE\u9910\u5FC5\u5099\u3002"},{id:"craft_swing",name:"\u6AFB\u82B1\u96D9\u4EBA\u97A6\u97C6",icon:"\u{1F338}",ingredients:{wood_sakura:2,prod_wool:1},sellPrice:260,desc:"\u5922\u5E7B\u6AFB\u6728\u6253\u9020\u7684\u96D9\u4EBA\u5EAD\u5712\u97A6\u97C6\uFF0C\u5CF6\u5DBC\u4EBA\u6C23\u9020\u666F\u3002"},{id:"craft_gazebo",name:"\u6AFB\u6728\u548C\u98A8\u6DBC\u4EAD",icon:"\u{1F3EE}",ingredients:{wood_sakura:3,wood_oak:2,prod_wool:2},sellPrice:520,desc:"\u73CD\u7A00\u6AFB\u6728\u8207\u7F8A\u6BDB\u7E54\u5E33\u6253\u9020\u7684\u5962\u83EF\u6D77\u5CF6\u6DBC\u4EAD\uFF01"}],Yo=[{id:"shop_tv",name:"\u5FA9\u53E4\u6620\u50CF\u7BA1\u96FB\u8996",icon:"\u{1F4FA}",price:4800,desc:"\u5546\u8239\u5E36\u4F86\u7684\u5F69\u8272\u96FB\u8996\uFF0C\u5929\u7DDA\u9084\u6536\u5F97\u5230\u6D77\u5CF6\u983B\u9053\uFF01"},{id:"shop_fridge",name:"\u96D9\u9580\u5C0F\u51B0\u7BB1",icon:"\u{1F9CA}",price:6800,desc:"\u5FA9\u53E4\u8584\u8377\u7DA0\u96FB\u51B0\u7BB1\uFF0C\u51B0\u93AE\u679C\u6C41\u8207\u98DF\u6750\u5FC5\u5099\u3002"},{id:"shop_gramophone",name:"\u9ED1\u81A0\u7559\u8072\u6A5F",icon:"\u{1F4FB}",price:3500,desc:"\u9EC3\u9285\u5587\u53ED\u7559\u8072\u6A5F\uFF0C\u70BA\u71DF\u5730\u8207\u5C0F\u5C4B\u64AD\u653E\u7235\u58EB\u6A02\u3002"},{id:"shop_coffee",name:"\u7FA9\u5F0F\u5496\u5561\u6A5F",icon:"\u2615",price:5600,desc:"\u4E0D\u93FD\u92FC\u6FC3\u7E2E\u5496\u5561\u6A5F\uFF0C\u65E9\u6668\u4F86\u676F\u9999\u9187\u6D77\u5CF6\u62FF\u9435\u3002"},{id:"shop_arcade",name:"\u8FF7\u4F60\u8857\u6A5F\u53F0",icon:"\u{1F579}\uFE0F",price:9500,desc:"\u61F7\u820A\u50CF\u7D20\u98A8\u904A\u6232\u6A5F\u53F0\uFF0C\u87A2\u5E55\u9583\u720D\u9713\u8679\u5149\u5F69\uFF01"},{id:"shop_aquarium",name:"\u73CA\u745A\u71B1\u5E36\u9B5A\u7F38",icon:"\u{1F420}",price:12e3,desc:"\u767C\u5149\u85CD\u6D77\u73BB\u7483\u6C34\u65CF\u7BB1\uFF0C\u88E1\u9762\u6709\u71B1\u5E36\u9B5A\u60A0\u6E38\u3002"}],Sn=[...Is,...Yo],je={};Object.values(kt).forEach(s=>{je[`seed_${s.id}`]={id:`seed_${s.id}`,name:s.seedName,icon:`${s.icon}\u{1F331}`,category:"seed",cropId:s.id,buyPrice:s.seedPrice,sellPrice:0},je[`crop_${s.id}`]={id:`crop_${s.id}`,name:s.name,icon:s.icon,category:"crop",cropId:s.id,sellPrice:s.sellPrice,feedBoost:s.feedBoost}});Object.values(wt).forEach(s=>{je[`seedling_${s.id}`]={id:`seedling_${s.id}`,name:s.seedlingName,icon:`${s.icon}\u{1F331}`,category:"seedling",treeId:s.id,buyPrice:s.seedPrice,sellPrice:0},je[s.woodId]={id:s.woodId,name:s.woodName,icon:s.woodIcon,category:"wood",treeId:s.id,sellPrice:s.sellPrice},je[s.decorId]={id:s.decorId,name:s.decorName,icon:s.icon,category:"decor_tree",treeId:s.id,sellPrice:s.sellPrice*2}});Is.forEach(s=>{je[s.id]={id:s.id,name:s.name,icon:s.icon,category:"craft_furn",furnId:s.id,sellPrice:s.sellPrice}});Yo.forEach(s=>{je[s.id]={id:s.id,name:s.name,icon:s.icon,category:"shop_furn",furnId:s.id,buyPrice:s.price,sellPrice:Math.floor(s.price*.5)}});Object.values(bt).forEach(s=>{je[`egg_${s.id}`]={id:`egg_${s.id}`,name:s.eggName,icon:s.icon,category:"egg",animalId:s.id,buyPrice:s.eggPrice,sellPrice:Math.floor(s.eggPrice*.5)},je[s.meatId]={id:s.meatId,name:s.meatName,icon:s.meatIcon,category:"meat",animalId:s.id,sellPrice:s.meatSellPrice},s.byproduct&&(je[s.byproduct.id]={id:s.byproduct.id,name:s.byproduct.name,icon:s.byproduct.icon,category:"byproduct",animalId:s.id,sellPrice:s.byproduct.sellPrice})});Ls.forEach(s=>{je[s.id]={id:s.id,name:s.name,icon:s.icon,category:"dish",sellPrice:s.sellPrice}});var gi=[{id:"kitchen",name:"\u89E3\u9396\u6599\u7406\u53F0\u8207\u9444\u9435\u934B",icon:"\u{1F372}",price:450,desc:"\u5728\u71DF\u706B\u65C1\u67B6\u8A2D\u6599\u7406\u53F0\uFF0C\u89E3\u9396\u9AD8\u50F9\u6E6F\u54C1\u3001\u70E4\u9D28\u3001\u725B\u6392\u8207\u8907\u5408\u8C6A\u83EF\u6599\u7406\uFF01"},{id:"farm_9",name:"\u64F4\u5145\u8FB2\u5730\uFF086 \u2192 9 \u683C\uFF09",icon:"\u{1F33E}",price:500,desc:"\u958B\u58BE\u66F4\u591A\u80A5\u6C83\u571F\u5730\uFF0C\u4E00\u6B21\u7A2E\u690D 9 \u683C\u4F5C\u7269\u3002"},{id:"farm_12",name:"\u64F4\u5145\u8FB2\u5730\uFF089 \u2192 12 \u683C\uFF09",icon:"\u{1F33B}",price:1200,requires:"farm_9",desc:"\u89E3\u9396\u5168\u90E8 12 \u683C\u9EC3\u91D1\u8FB2\u5730\uFF0C\u6253\u9020\u9AD8\u6548\u8FB2\u5834\u3002"},{id:"farm_greenhouse",name:"\u6649\u7D1A\u6EAB\u5BA4\u8FB2\u7530\uFF08\u7B2C\u4E00\u8FB2\u7530\u52A0\u901F 35%\uFF09",icon:"\u{1F33F}",price:2800,requires:"farm_12",desc:"\u70BA\u7B2C\u4E00\u8FB2\u7530\u642D\u8A2D\u6046\u6EAB\u73BB\u7483\u6EAB\u5BA4\uFF0C\u7B2C\u4E00\u8FB2\u7530\u4F5C\u7269\u6210\u9577\u52A0\u901F 35%\uFF08\u53EF\u8207\u6F86\u6C34\u758A\u52A0\uFF09\uFF01"},{id:"farm2_unlock",name:"\u958B\u95E2\u7B2C\u4E8C\u8FB2\u7530\uFF08\u89E3\u9396 6 \u683C\uFF09",icon:"\u{1F33E}\u2728",price:1500,desc:"\u5728\u7A7A\u5CF6\u5317\u5074\u7368\u7ACB\u958B\u95E2\u7B2C\u4E8C\u5EA7\u8FB2\u7530\uFF0C\u984D\u5916\u7372\u5F97 6 \u683C\u53EF\u8015\u4F5C\u571F\u5730\uFF08\u8207\u7B2C\u4E00\u8FB2\u7530\u4E92\u4E0D\u5F71\u97FF\uFF09\uFF01"},{id:"farm2_9",name:"\u64F4\u5145\u7B2C\u4E8C\u8FB2\u7530\uFF086 \u2192 9 \u683C\uFF09",icon:"\u{1F33E}",price:2200,requires:"farm2_unlock",desc:"\u958B\u58BE\u7B2C\u4E8C\u8FB2\u7530\u66F4\u591A\u80A5\u6C83\u571F\u5730\uFF0C\u64F4\u5145\u81F3 9 \u683C\u4F5C\u7269\u3002"},{id:"farm2_12",name:"\u64F4\u5145\u7B2C\u4E8C\u8FB2\u7530\uFF089 \u2192 12 \u683C\uFF09",icon:"\u{1F33B}",price:3200,requires:"farm2_9",desc:"\u89E3\u9396\u7B2C\u4E8C\u8FB2\u7530\u5168\u90E8 12 \u683C\u9EC3\u91D1\u8FB2\u5730\u3002"},{id:"farm2_greenhouse",name:"\u6649\u7D1A\u7B2C\u4E8C\u6EAB\u5BA4\u8FB2\u7530\uFF08\u7B2C\u4E8C\u8FB2\u7530\u52A0\u901F 35%\uFF09",icon:"\u{1F33F}\u2728",price:4500,requires:"farm2_12",desc:"\u70BA\u7B2C\u4E8C\u8FB2\u7530\u642D\u8A2D\u6046\u6EAB\u73BB\u7483\u6EAB\u5BA4\uFF0C\u7B2C\u4E8C\u8FB2\u7530\u4F5C\u7269\u6210\u9577\u52A0\u901F 35%\uFF08\u53EF\u8207\u6F86\u6C34\u758A\u52A0\uFF09\uFF01"},{id:"forest_6",name:"\u64F4\u5EFA\u6797\u5834\uFF084 \u2192 6 \u683C\uFF09",icon:"\u{1F332}",price:600,desc:"\u64F4\u5927\u5CF6\u5DBC\u6797\u5834\u9762\u7A4D\uFF0C\u540C\u6642\u683D\u7A2E\u6700\u591A 6 \u68F5\u6A39\u6728\u3002"},{id:"forest_9",name:"\u6649\u7D1A\u5927\u578B\u6797\u5834\uFF086 \u2192 9 \u683C\uFF09",icon:"\u{1F333}",price:1500,requires:"forest_6",desc:"\u5C07\u6797\u5834\u64F4\u5EFA\u81F3 9 \u683C\u6EFF\u7DE8\uFF0C\u7A69\u5B9A\u7522\u51FA\u5927\u91CF\u9AD8\u7D1A\u6728\u6750\u8207\u88DD\u98FE\u6A39\uFF01"},{id:"pen_6",name:"\u64F4\u5145\u52D5\u7269\u570D\u6B04\uFF083 \u2192 6 \u96BB\uFF09",icon:"\u{1F3E1}",price:750,desc:"\u64F4\u5927\u7B2C\u4E00\u7267\u5834\u570D\u6B04\u8207\u8A2D\u65BD\uFF0C\u540C\u6642\u5B75\u5316\u8207\u98FC\u990A\u6700\u591A 6 \u96BB\u52D5\u7269\u3002"},{id:"pen_9",name:"\u6649\u7D1A\u5927\u578B\u7267\u5834\uFF086 \u2192 9 \u96BB\uFF09",icon:"\u{1F33E}\u{1F3E1}",price:1800,requires:"pen_6",desc:"\u5927\u5E45\u64F4\u5EFA\u7B2C\u4E00\u7267\u5834\u8349\u5730\u8207\u570D\u6B04\u7A7A\u9593\uFF0C\u6700\u591A\u540C\u6642\u98FC\u990A 9 \u96BB\u52D5\u7269\uFF01"},{id:"pen_nursery",name:"\u6649\u7D1A\u6046\u6EAB\u751F\u614B\u7267\u5834\uFF08\u7B2C\u4E00\u7267\u5834\u52A0\u901F 35%\uFF09",icon:"\u{1F31F}",price:3500,requires:"pen_9",desc:"\u70BA\u7B2C\u4E00\u7267\u5834\u642D\u8A2D\u6046\u6EAB\u80B2\u5E7C\u68DA\uFF0C\u7B2C\u4E00\u7267\u5834\u52D5\u7269\u5B75\u5316\u8207\u6210\u9577\u901F\u5EA6\u63D0\u5347 35%\uFF01"},{id:"pen2_unlock",name:"\u64F4\u5EFA\u7B2C\u4E8C\u7267\u5834\uFF08\u89E3\u9396 3 \u96BB\uFF09",icon:"\u{1F3E1}\u2728",price:2e3,desc:"\u5728\u7A7A\u5CF6\u5357\u5074\u8349\u5730\u7368\u7ACB\u64F4\u5EFA\u7B2C\u4E8C\u5EA7\u7267\u5834\uFF0C\u984D\u5916\u7372\u5F97 3 \u96BB\u52D5\u7269\u98FC\u990A\u7A7A\u9593\uFF08\u8207\u7B2C\u4E00\u7267\u5834\u4E92\u4E0D\u5F71\u97FF\uFF09\uFF01"},{id:"pen2_6",name:"\u64F4\u5145\u7B2C\u4E8C\u7267\u5834\u570D\u6B04\uFF083 \u2192 6 \u96BB\uFF09",icon:"\u{1F3E1}",price:2800,requires:"pen2_unlock",desc:"\u64F4\u5927\u7B2C\u4E8C\u7267\u5834\u570D\u6B04\u8207\u8A2D\u65BD\uFF0C\u7B2C\u4E8C\u7267\u5834\u53EF\u98FC\u990A\u6700\u591A 6 \u96BB\u52D5\u7269\u3002"},{id:"pen2_9",name:"\u6649\u7D1A\u7B2C\u4E8C\u5927\u578B\u7267\u5834\uFF086 \u2192 9 \u96BB\uFF09",icon:"\u{1F33E}\u{1F3E1}",price:4e3,requires:"pen2_6",desc:"\u64F4\u5EFA\u7B2C\u4E8C\u7267\u5834\u8349\u5730\u7A7A\u9593\uFF0C\u7B2C\u4E8C\u7267\u5834\u6700\u591A\u540C\u6642\u98FC\u990A 9 \u96BB\u52D5\u7269\uFF01"},{id:"pen2_nursery",name:"\u6649\u7D1A\u7B2C\u4E8C\u6046\u6EAB\u7267\u5834\uFF08\u7B2C\u4E8C\u7267\u5834\u52A0\u901F 35%\uFF09",icon:"\u{1F31F}\u2728",price:5500,requires:"pen2_9",desc:"\u70BA\u7B2C\u4E8C\u7267\u5834\u642D\u8A2D\u6046\u6EAB\u80B2\u5E7C\u8A2D\u65BD\uFF0C\u7B2C\u4E8C\u7267\u5834\u52D5\u7269\u5B75\u5316\u8207\u6210\u9577\u901F\u5EA6\u63D0\u5347 35%\uFF01"},{id:"chest_40",name:"\u5347\u7D1A\u5E33\u7BF7\u5132\u7269\u7BB1\uFF0820 \u2192 40 \u683C\uFF09",icon:"\u{1F4E6}",price:350,desc:"\u64F4\u5145\u5E33\u7BF7\u5167\u7684\u5132\u7269\u7BB1\u5BB9\u91CF\uFF0C\u56E4\u7A4D\u66F4\u591A\u73CD\u8CB4\u98DF\u6750\u8207\u6599\u7406\u3002"},{id:"chest_60",name:"\u64F4\u5EFA\u5927\u578B\u5132\u7269\u7BB1\uFF0840 \u2192 60 \u683C\uFF09",icon:"\u{1F4E6}",price:800,requires:"chest_40",desc:"\u52A0\u88DD\u96D9\u5C64\u5BE6\u6728\u5132\u7269\u6AC3\uFF0C\u5BB9\u91CF\u63D0\u5347\u81F3 60 \u683C\u3002"},{id:"chest_80",name:"\u5347\u7D1A\u8C6A\u83EF\u5132\u7269\u5EAB\uFF0860 \u2192 80 \u683C\uFF09",icon:"\u{1F5C4}\uFE0F",price:1500,requires:"chest_60",desc:"\u6253\u9020\u5206\u985E\u4FDD\u9BAE\u5132\u7269\u5EAB\uFF0C\u8F15\u9B06\u5B58\u653E 80 \u4EF6\u7269\u8CC7\u3002"},{id:"chest_100",name:"\u6649\u7D1A\u7D42\u6975\u9B54\u6676\u5009\u5EAB\uFF0880 \u2192 100 \u683C\uFF09",icon:"\u{1F48E}\u{1F4E6}",price:2500,requires:"chest_80",desc:"\u6CE8\u5165\u9B54\u6676\u4FDD\u9BAE\u6280\u8853\u7684\u9802\u7D1A\u5009\u5EAB\uFF0C\u6700\u5927\u5BB9\u91CF\u64F4\u5145\u81F3 100 \u683C\uFF01"},{id:"tent_lv2",name:"\u5347\u7D1A\u96D9\u5C64\u5E06\u5E03\u5927\u5E33\u7BF7\uFF08Lv.1 \u2192 Lv.2\uFF09",icon:"\u26FA",price:2500,requires:["farm_9","pen_6"],desc:"\u689D\u4EF6\uFF1A\u7B2C\u4E00\u8FB2\u7530 9 \u683C + \u7B2C\u4E00\u7267\u5834 6 \u96BB\u3002\u5347\u7D1A\u5F8C\u4EAB\u3010\u6BCF\u5C0F\u6642\u56FA\u5B9A\u6536\u76CA +30 \u5E63\u3011\u8207\u3010\u5168\u7522\u7269\u552E\u50F9 +5%\u3011\uFF01"},{id:"tent_lv3",name:"\u6539\u5EFA\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B\uFF08Lv.2 \u2192 Lv.3\uFF09",icon:"\u{1FAB5}",price:6500,requires:["tent_lv2","farm2_unlock","pen2_unlock"],desc:"\u689D\u4EF6\uFF1ALv.2 \u5927\u5E33\u7BF7 + \u7B2C\u4E8C\u8FB2\u7530 + \u7B2C\u4E8C\u7267\u5834\u3002\u6539\u5EFA\u5F8C\u4EAB\u3010\u6BCF\u5C0F\u6642\u56FA\u5B9A\u6536\u76CA +80 \u5E63\u3011\u8207\u3010\u5168\u7522\u7269\u552E\u50F9 +12%\u3011\uFF01"},{id:"tent_lv4",name:"\u6649\u7D1A\u77F3\u780C\u838A\u5712\u5B85\u90B8\uFF08Lv.3 \u2192 Lv.4\uFF09",icon:"\u{1F3F0}",price:15e3,requires:["tent_lv3","farm_greenhouse","pen_nursery"],desc:"\u689D\u4EF6\uFF1ALv.3 \u5C0F\u5C4B + \u7B2C\u4E00\u6EAB\u5BA4 + \u7B2C\u4E00\u6046\u6EAB\u7267\u5834\u3002\u6649\u7D1A\u5F8C\u4EAB\u3010\u6BCF\u5C0F\u6642\u56FA\u5B9A\u6536\u76CA +200 \u5E63\u3011\u8207\u3010\u5168\u7522\u7269\u552E\u50F9 +25%\u3011\uFF01"}],hd=[{id:"tent_group",name:"\u5E33\u7BF7\u8207\u5C0F\u5C4B\u5347\u7D1A",icon:"\u26FA",steps:["tent_lv2","tent_lv3","tent_lv4"]},{id:"kitchen_group",name:"\u6599\u7406\u53F0\u8207\u9444\u9435\u934B",icon:"\u{1F372}",steps:["kitchen"]},{id:"farm_group",name:"\u7B2C\u4E00\u8FB2\u7530\u64F4\u5145\u8207\u6EAB\u5BA4",icon:"\u{1F33E}",steps:["farm_9","farm_12","farm_greenhouse"]},{id:"farm2_group",name:"\u7B2C\u4E8C\u8FB2\u7530\u958B\u767C\u8207\u6EAB\u5BA4",icon:"\u{1F33E}\u2728",steps:["farm2_unlock","farm2_9","farm2_12","farm2_greenhouse"]},{id:"forest_group",name:"\u5CF6\u5DBC\u6797\u5834\u64F4\u5EFA",icon:"\u{1F332}",steps:["forest_6","forest_9"]},{id:"pen_group",name:"\u7B2C\u4E00\u7267\u5834\u64F4\u5EFA\u8207\u6046\u6EAB",icon:"\u{1F3E1}",steps:["pen_6","pen_9","pen_nursery"]},{id:"pen2_group",name:"\u7B2C\u4E8C\u7267\u5834\u958B\u767C\u8207\u6046\u6EAB",icon:"\u{1F3E1}\u2728",steps:["pen2_unlock","pen2_6","pen2_9","pen2_nursery"]},{id:"chest_group",name:"\u5E33\u7BF7\u5132\u7269\u7BB1\u64F4\u5BB9",icon:"\u{1F4E6}",steps:["chest_40","chest_60","chest_80","chest_100"]}];function Ft(s){let e=Math.max(0,Math.ceil(s));if(e<=0)return"\u5DF2\u5B8C\u6210";let t=Math.floor(e/3600),n=Math.floor(e%3600/60),i=e%60;return t>0?`${t}\u6642${n>0?n+"\u5206":""}`:n>0?`${n}\u5206${i>0&&n<5?i+"\u79D2":""}`:`${i}\u79D2`}var Yp="tower_camp_v3_";function ud(){return{version:3,ownedFurniture:["furn_bed","furn_rug"],placedFurniture:["furn_bed","furn_rug"],upgrades:[],plots:Array.from({length:24},(s,e)=>({index:e,cropId:null,plantedAt:0,watered:!1})),forestPlots:Array.from({length:9},(s,e)=>({index:e,treeId:null,plantedAt:0,watered:!1})),placedDecors:[],incubators:[],animals:[],bag:{seed_sweet_potato:3,egg_chicken:1},chest:{},stats:{totalEarned:0,harvestedCrops:0,cookedDishes:0,raisedAnimals:0},updatedAt:0}}function dd(s){let e=ud();if(!s||typeof s!="object")return e;let t=Array.from({length:24},(l,c)=>{let a=Array.isArray(s.plots)&&s.plots[c]?s.plots[c]:null;return{index:c,cropId:a&&kt[a.cropId]?a.cropId:null,plantedAt:a&&Number(a.plantedAt)||0,watered:!!(a&&a.watered)}}),n=Array.from({length:9},(l,c)=>{let a=Array.isArray(s.forestPlots)&&s.forestPlots[c]?s.forestPlots[c]:null;return{index:c,treeId:a&&wt[a.treeId]?a.treeId:null,plantedAt:a&&Number(a.plantedAt)||0,watered:!!(a&&a.watered)}}),i=Array.isArray(s.placedDecors)?s.placedDecors.filter(l=>l&&typeof l=="object"&&l.uid&&(wt[l.treeId]||Sn.some(c=>c.id===l.furnId))).map(l=>{let c=!!wt[l.treeId];return{uid:String(l.uid),itemId:String(l.itemId||(c?wt[l.treeId].decorId:l.furnId)),...c?{treeId:String(l.treeId)}:{furnId:String(l.furnId)},x:Number(l.x)||0,z:Number(l.z)||0,rot:Number(l.rot)||0}}):[],r=new Set([...e.ownedFurniture,...Array.isArray(s.ownedFurniture)?s.ownedFurniture:[]]),o=Array.isArray(s.placedFurniture)?[...new Set(s.placedFurniture)].filter(l=>qo.some(c=>c.id===l)):[...e.placedFurniture];return{version:3,ownedFurniture:[...r],placedFurniture:o,upgrades:Array.isArray(s.upgrades)?[...new Set(s.upgrades)]:[],plots:t,forestPlots:n,placedDecors:i,incubators:Array.isArray(s.incubators)?s.incubators.filter(l=>l&&bt[l.animalId]):[],animals:Array.isArray(s.animals)?s.animals.filter(l=>l&&bt[l.animalId]):[],bag:s.bag&&typeof s.bag=="object"?{...s.bag}:{...e.bag},chest:s.chest&&typeof s.chest=="object"?{...s.chest}:{},stats:{...e.stats,...s.stats||{}},lastTentClaimAt:Number(s.lastTentClaimAt)||0,tentLayout:s.tentLayout&&typeof s.tentLayout=="object"?{placed:s.tentLayout.placed&&typeof s.tentLayout.placed=="object"?{...s.tentLayout.placed}:{},customPlaced:Array.isArray(s.tentLayout.customPlaced)?s.tentLayout.customPlaced.map(l=>({...l})):[],themeIdx:typeof s.tentLayout.themeIdx=="number"?s.tentLayout.themeIdx:null}:null,campLayout:s.campLayout&&typeof s.campLayout=="object"?s.campLayout:null,updatedAt:Number(s.updatedAt)||0}}var Zo=class{constructor(){this.isEmbedded=window.parent&&window.parent!==window,this.isAuthenticated=!1,this.playerId="",this.guestId="guest",this.nickname="\u6C42\u751F\u5192\u96AA\u8005",this.coins=100,this.logs=[],this.skyMode="day",this.camp=ud(),this.listeners=new Set,this.toastListeners=new Set,this._syncTimer=null,this._lastCampMutationAt=0,this._lastSyncReason="",this._sessionInitialized=!1,this._loadLocalFallback(),this._setupBridge()}_storageKey(){return`${Yp}${this.playerId||this.guestId||"local"}`}_loadLocalFallback(){try{let e=localStorage.getItem(this._storageKey());if(e){let t=JSON.parse(e);t.camp&&(this.camp=dd(t.camp)),Number.isFinite(Number(t.coins))&&(this.coins=Math.max(0,Math.round(Number(t.coins)))),t.nickname&&(this.nickname=String(t.nickname))}}catch{}}_saveLocal(){try{localStorage.setItem(this._storageKey(),JSON.stringify({coins:this.coins,nickname:this.nickname,camp:this.camp,updatedAt:Date.now()}))}catch{}}_setupBridge(){try{window.parent&&window.parent.document&&window.parent.document.body.classList.contains("day-mode")&&(this.skyMode="day")}catch{}if(window.addEventListener("message",e=>{let t=e&&e.data;if(!(!t||typeof t!="object"))if(t.type==="TOWER_SESSION_SNAPSHOT"){let n=`${this.isAuthenticated?"auth":"guest"}:${this.playerId||this.guestId||"local"}`;this.isAuthenticated=!!t.isAuthenticated,this.playerId=t.playerId||"",this._hasAuthSnapshot=!!(t.isAuthenticated&&t.playerId),this.guestId=t.guestId||"guest";let i=`${this.isAuthenticated?"auth":"guest"}:${this.playerId||this.guestId||"local"}`,r=!this._sessionInitialized||n!==i;(t.skyMode==="day"||t.skyMode==="night")&&(this.skyMode=t.skyMode);let o=t.playerData||{};if(Number.isFinite(Number(o.coins))&&(this.coins=Math.max(0,Math.round(Number(o.coins)))),o.nickname&&(this.nickname=String(o.nickname)),typeof o.lastClaimDate=="string"&&(this.lastClaimDate=o.lastClaimDate),Array.isArray(o.logs)&&(this.logs=o.logs.slice(0,30)),!(!r&&(!!this._syncTimer||Date.now()-(this._lastCampMutationAt||0)<2500))&&(r&&this._loadLocalFallback(),o.camp)){let c=dd(o.camp),a=Number(this.camp&&this.camp.updatedAt)||0,h=Number(c.updatedAt)||0;a===0||h>=a?this.camp=c:this._hasAuthSnapshot&&this._flushSync()}this._sessionInitialized=!0,this._saveLocal(),this.emit()}else t.type==="TOWER_HUB_BADGES"&&(Number.isFinite(Number(t.unreadSocial))&&(this.unreadSocial=Math.max(0,Number(t.unreadSocial))),Number.isFinite(Number(t.onlineCount))&&(this.onlineCount=Math.max(0,Number(t.onlineCount))),this.emit())}),this.isEmbedded){let e=()=>{this._syncTimer&&this._flushSync()};window.addEventListener("pagehide",e),window.addEventListener("beforeunload",e),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&e()});try{window.parent.postMessage({type:"TOWER_REQUEST_SESSION"},"*")}catch{}}}openHubModal(e){if(this.isEmbedded)try{window.parent.postMessage({type:"TOWER_OPEN_MODAL",modal:e},"*");return}catch{}window.location.href="../index.html"}claimDaily(){if(this.isEmbedded)try{window.parent.postMessage({type:"TOWER_CLAIM_DAILY"},"*");return}catch{}this.toast("\u8ACB\u5F9E\u4E3B\u9801\u958B\u555F\u4EE5\u9818\u53D6\u6BCF\u65E5\u7C3D\u5230\uFF01")}claimRelief(){if(this.isEmbedded)try{window.parent.postMessage({type:"TOWER_CLAIM_RELIEF"},"*");return}catch{}this.toast("\u8ACB\u5F9E\u4E3B\u9801\u958B\u555F\u4EE5\u9818\u53D6\u7834\u7522\u6551\u6FDF\u91D1\uFF01")}onChange(e){return this.listeners.add(e),()=>this.listeners.delete(e)}onToast(e){return this.toastListeners.add(e),()=>this.toastListeners.delete(e)}toast(e){this.toastListeners.forEach(t=>t(e))}emit(){this.listeners.forEach(e=>e(this))}_flushSync(){if(this._syncTimer&&(clearTimeout(this._syncTimer),this._syncTimer=null),!!this.isEmbedded)try{window.parent.postMessage({type:"TOWER_CHILD_PROFILE_SYNC",coins:this.coins,nickname:this.nickname,logs:this.logs.slice(0,30),camp:this.camp,fromAuth:!!this._hasAuthSnapshot,expectedPlayerId:this.playerId||"",persistCloud:!!this._hasAuthSnapshot,reason:this._lastSyncReason||""},"*")}catch{}}persist(e=""){let t=Date.now();this._lastCampMutationAt=t,this._lastSyncReason=e,this.camp&&typeof this.camp=="object"&&(this.camp.updatedAt=Math.max(t,(Number(this.camp.updatedAt)||0)+1)),this._saveLocal(),this.emit(),this.isEmbedded&&(this._syncTimer&&clearTimeout(this._syncTimer),this._syncTimer=setTimeout(()=>this._flushSync(),120))}exitToLobby(){(this._hasAuthSnapshot||!this.isEmbedded)&&(this.persist("\u524D\u5F80\u7A7A\u5CF6\u5927\u5EF3\u7E3D\u89BD"),this._flushSync()),this.isEmbedded?window.parent.postMessage({type:"TOWER_EXIT_GAME",targetFloor:"OVERVIEW"},"*"):window.location.href="../index.html"}flyToFloor(e){(this._hasAuthSnapshot||!this.isEmbedded)&&(this.persist(`\u642D\u4E58\u98DB\u8247\u524D\u5F80 ${e}`),this._flushSync()),this.isEmbedded?window.parent.postMessage({type:"TOWER_SWITCH_FLOOR",targetFloor:e},"*"):window.location.href=`../index.html?floor=${encodeURIComponent(e)}`}addLog(e,t){let n={time:new Date().toLocaleTimeString("zh-TW",{hour12:!1,hour:"2-digit",minute:"2-digit"}),floor:"1F",delta:e,label:t};this.logs=[n,...this.logs||[]].slice(0,30)}mutateCoins(e,t=""){let n=Math.round(this.coins+e);return n<0?!1:(this.coins=n,e>0&&(this.camp.stats.totalEarned+=e),t&&this.addLog(e,t),this.persist(t),!0)}hasUpgrade(e){return this.camp.upgrades.includes(e)}hasSecondFarm(){return this.hasUpgrade("farm2_unlock")}hasSecondPen(){return this.hasUpgrade("pen2_unlock")}getFarm1UnlockedCount(){return this.hasUpgrade("farm_12")?12:this.hasUpgrade("farm_9")?9:6}getFarm2UnlockedCount(){return this.hasSecondFarm()?this.hasUpgrade("farm2_12")?12:this.hasUpgrade("farm2_9")?9:6:0}isPlotUnlocked(e){return e>=0&&e<12?e<this.getFarm1UnlockedCount():e>=12&&e<24?e-12<this.getFarm2UnlockedCount():!1}getUnlockedPlotCount(){return this.getFarm1UnlockedCount()+this.getFarm2UnlockedCount()}getPen1Capacity(){return this.hasUpgrade("pen_9")?9:this.hasUpgrade("pen_6")?6:3}getPen2Capacity(){return this.hasSecondPen()?this.hasUpgrade("pen2_9")?9:this.hasUpgrade("pen2_6")?6:3:0}getPenCapacity(){return this.getPen1Capacity()+this.getPen2Capacity()}getChestCapacity(){return this.hasUpgrade("chest_100")?100:this.hasUpgrade("chest_80")?80:this.hasUpgrade("chest_60")?60:this.hasUpgrade("chest_40")?40:20}getTentLevel(){return this.hasUpgrade("tent_lv4")?4:this.hasUpgrade("tent_lv3")?3:this.hasUpgrade("tent_lv2")?2:1}getTentBuffs(){let e=this.getTentLevel();return e===4?{level:4,name:"\u77F3\u780C\u838A\u5712\u5B85\u90B8",incomePerHour:200,maxHours:24,sellBonusPct:25}:e===3?{level:3,name:"\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B",incomePerHour:80,maxHours:12,sellBonusPct:12}:e===2?{level:2,name:"\u96D9\u5C64\u5E06\u5E03\u5927\u5E33\u7BF7",incomePerHour:30,maxHours:12,sellBonusPct:5}:{level:1,name:"\u5192\u96AA\u5E06\u5E03\u5E33\u7BF7",incomePerHour:0,maxHours:0,sellBonusPct:0}}getTentAccumulatedIncome(e=Date.now()){let t=this.getTentBuffs();if(t.incomePerHour<=0)return{coins:0,hours:0,maxCoins:0,...t};let n=Number(this.camp.lastTentClaimAt)||e,i=Math.min(t.maxHours,Math.max(0,(e-n)/36e5));return{coins:Math.floor(i*t.incomePerHour),hours:i,maxCoins:t.incomePerHour*t.maxHours,...t}}claimTentIncome(){let e=this.getTentAccumulatedIncome();return e.incomePerHour<=0?(this.toast("\u26FA \u5347\u7D1A\u81F3 Lv.2 \u5927\u5E33\u7BF7\u5373\u53EF\u958B\u555F\u56FA\u5B9A\u6536\u76CA\uFF01"),0):e.coins<=0?(this.toast(`\u23F3 \u76EE\u524D\u7D2F\u7A4D\u4E2D\uFF0C\u6BCF\u5C0F\u6642\u7522\u51FA +${e.incomePerHour} \u5E63\uFF01`),0):(this.camp.lastTentClaimAt=Date.now(),this.mutateCoins(e.coins,`\u5E33\u7BF7\u56FA\u5B9A\u6536\u76CA\uFF08Lv.${e.level}\uFF09`),this.toast(`\u{1F3E0} \u9818\u53D6\u71DF\u5730\u56FA\u5B9A\u6536\u76CA +${e.coins} \u5E63\uFF01`),e.coins)}getSellPriceWithBuff(e){let t=this.getTentBuffs().sellBonusPct;return Math.round(e*(1+t/100))}saveTentLayout(e){this.camp.tentLayout=e,this.persist("\u8ABF\u6574\u5E33\u7BF7\u5167\u88DD")}getTotalChestCount(){return Object.values(this.camp.chest).reduce((e,t)=>e+(Number(t)||0),0)}getTotalItemCount(e){return(this.camp.bag[e]||0)+(this.camp.chest[e]||0)}consumeItem(e,t=1){if(t<=0||this.getTotalItemCount(e)<t)return!1;let n=this.camp.bag[e]||0,i=Math.min(n,t),r=t-i;return i>0&&this.addItem("bag",e,-i),r>0&&this.addItem("chest",e,-r),!0}addItem(e,t,n=1){let i=e==="chest"?this.camp.chest:this.camp.bag;i[t]=(i[t]||0)+n,i[t]<=0&&delete i[t]}saveAvatar(e,t=!0){this.camp.avatar={...this.camp.avatar,...e},t&&(this.camp.created=!0),this.persist("\u66F4\u65B0\u89D2\u8272\u5916\u89C0"),this.toast("\u2728 \u89D2\u8272\u9020\u578B\u5DF2\u5132\u5B58\uFF01")}buyOrEquipOutfit(e,t){let i=(OUTFIT_SLOTS[e]||[]).find(o=>o.id===t);if(!i)return!1;let r=this.camp.ownedOutfits.includes(t);if(!r){if(this.coins<i.price)return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${i.price} \u5E63`),!1;this.mutateCoins(-i.price,`\u8CFC\u8CB7\u670D\u88DD\uFF1A${i.name}`),this.camp.ownedOutfits.push(t)}return this.camp.avatar[e]=t,this.persist("\u66F4\u63DB\u670D\u88DD"),this.toast(r?`\u{1F455} \u5DF2\u63DB\u4E0A\u300C${i.name}\u300D`:`\u{1F6CD}\uFE0F \u5DF2\u8CFC\u8CB7\u4E26\u7A7F\u4E0A\u300C${i.name}\u300D\uFF01`),!0}buyOrToggleFurniture(e){let t=qo.find(r=>r.id===e);if(!t)return!1;if(!this.camp.ownedFurniture.includes(e))return this.coins<t.price?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${t.price} \u5E63`),!1):(this.mutateCoins(-t.price,`\u8CFC\u8CB7\u5E33\u7BF7\u5BB6\u5177\uFF1A${t.name}`),this.camp.ownedFurniture.push(e),this.camp.placedFurniture.includes(e)||this.camp.placedFurniture.push(e),this.persist(`\u8CFC\u8CB7\u4E26\u64FA\u653E ${t.name}`),this.toast(`\u{1F6CB}\uFE0F \u5DF2\u8CFC\u8CB7\u4E26\u64FA\u51FA\u300C${t.name}\u300D\uFF01`),!0);let i=this.camp.placedFurniture.indexOf(e);return i>=0?(this.camp.placedFurniture.splice(i,1),this.toast(`\u{1F4E6} \u5DF2\u6536\u8D77\u300C${t.name}\u300D`)):(this.camp.placedFurniture.push(e),this.toast(`\u2728 \u5DF2\u64FA\u51FA\u300C${t.name}\u300D`)),this.persist("\u8ABF\u6574\u5E33\u7BF7\u5E03\u7F6E"),!0}hasGreenhouse(){return this.hasUpgrade("farm_greenhouse")}hasGreenhouse2(){return this.hasUpgrade("farm2_greenhouse")}hasNursery(){return this.hasUpgrade("pen_nursery")}hasNursery2(){return this.hasUpgrade("pen2_nursery")}getPlotProgress(e,t=Date.now()){if(!e||!e.cropId)return{state:"empty",pct:0,remSec:0};let n=kt[e.cropId],i=e.index>=12?this.hasGreenhouse2():this.hasGreenhouse(),r=1;i&&(r*=.65),e.watered&&(r*=.8);let o=n.growSec*r,l=Math.max(0,(t-e.plantedAt)/1e3),c=Math.min(1,l/o);return{state:c>=1?"ready":"growing",pct:c,remSec:Math.max(0,o-l)}}plantPlot(e,t){if(!this.isPlotUnlocked(e))return!1;let n=this.camp.plots[e],i=kt[t];if(!n||!i||n.cropId)return!1;let r=`seed_${t}`;if(this.getTotalItemCount(r)>0)this.consumeItem(r,1);else if(i.seedPrice!==0)if(this.coins>=i.seedPrice)this.mutateCoins(-i.seedPrice,`\u8CFC\u8CB7\u4E26\u7A2E\u690D ${i.seedName}`);else return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF08\u9700 ${i.seedPrice} \u5E63\uFF09\uFF0C\u53EF\u5148\u7A2E\u514D\u8CBB\u7684\u{1F360}\u5730\u74DC\u56DE\u8840\uFF01`),!1;return n.cropId=t,n.plantedAt=Date.now(),n.watered=!1,this.persist(`\u7A2E\u690D ${i.name}`),this.toast(`\u{1F331} \u5DF2\u7A2E\u4E0B ${i.icon} ${i.name}\uFF01`),!0}waterPlot(e){let t=this.camp.plots[e];return!t||!t.cropId||t.watered?!1:(t.watered=!0,this.persist("\u8FB2\u5730\u6F86\u6C34"),this.toast("\u{1F4A7} \u6F86\u6C34\u5B8C\u6210\uFF01\u6210\u9577\u901F\u5EA6\u52A0\u5FEB 20%"),!0)}harvestPlot(e){let t=this.camp.plots[e];if(!t||!t.cropId||this.getPlotProgress(t).state!=="ready")return!1;let n=kt[t.cropId];return this.addItem("bag",`crop_${n.id}`,1),t.cropId=null,t.plantedAt=0,t.watered=!1,this.camp.stats.harvestedCrops+=1,this.persist(`\u6536\u6210 ${n.name}`),this.toast(`\u{1F389} \u6536\u6210 ${n.icon} ${n.name} x1\uFF01`),!0}harvestAllReady(){let e=0,t=Date.now();for(let n=0;n<24;n++){if(!this.isPlotUnlocked(n))continue;let i=this.camp.plots[n];i.cropId&&this.getPlotProgress(i,t).state==="ready"&&(this.addItem("bag",`crop_${kt[i.cropId].id}`,1),i.cropId=null,i.plantedAt=0,i.watered=!1,this.camp.stats.harvestedCrops+=1,e++)}return e>0?(this.persist("\u4E00\u9375\u6536\u6210\u8FB2\u4F5C\u7269"),this.toast(`\u{1F33E} \u4E00\u9375\u6536\u6210\u4E86 ${e} \u683C\u6210\u719F\u4F5C\u7269\uFF01`)):this.toast("\u{1F331} \u76EE\u524D\u9084\u6C92\u6709\u6210\u719F\u7684\u4F5C\u7269\u5594\uFF01"),e}canCook(e){return e.station==="kitchen"&&!this.hasUpgrade("kitchen")?!1:Object.entries(e.ingredients).every(([t,n])=>this.getTotalItemCount(t)>=n)}cookRecipe(e,t=!1){let n=Ls.find(i=>i.id===e);if(!n)return!1;if(n.station==="kitchen"&&!this.hasUpgrade("kitchen")){let i=gi.find(r=>r.id==="kitchen")?.price??450;return this.toast(`\u{1F512} \u9700\u8981\u5148\u5728\u78BC\u982D\u5546\u5E97\u89E3\u9396\u300C\u6599\u7406\u53F0\u300D\uFF08${i} \u5E63\uFF09\uFF01`),!1}if(!this.canCook(n))return this.toast("\u{1F9FA} \u98DF\u6750\u4E0D\u8DB3\uFF0C\u5FEB\u53BB\u8FB2\u5730\u6216\u7267\u5834\u63A1\u6536\u5427\uFF01"),!1;if(Object.entries(n.ingredients).forEach(([i,r])=>this.consumeItem(i,r)),this.addItem("bag",n.id,1),this.camp.stats.cookedDishes+=1,t){let i=Math.max(5,Math.round(n.sellPrice*.25));this.mutateCoins(i,`\u5B8C\u7F8E\u706B\u5019\u52A0\u6210\uFF1A${n.name}`),this.toast(`\u2728 \u5B8C\u7F8E\u706B\u5019\uFF01\u505A\u51FA ${n.icon} ${n.name}\uFF0C\u984D\u5916\u7372\u5F97 +${i} \u5E63\u5C0F\u8CBB\uFF01`)}else this.persist(`\u6599\u7406 ${n.name}`),this.toast(`\u{1F373} \u6599\u7406\u5B8C\u6210\uFF1A${n.icon} ${n.name} x1\uFF01`);return!0}getCurrentAnimalSlotsUsed(){return this.camp.incubators.length+this.camp.animals.length}getPenSlotsUsed(e=1){let t=n=>(n.pen===2?2:1)===e;return this.camp.incubators.filter(t).length+this.camp.animals.filter(t).length}startIncubate(e,t=null){let n=bt[e];if(!n)return!1;let i=t===2?2:t===1?1:null;if(i||(this.getPenSlotsUsed(1)<this.getPen1Capacity()?i=1:this.hasSecondPen()&&this.getPenSlotsUsed(2)<this.getPen2Capacity()?i=2:i=1),i===2&&!this.hasSecondPen())return!1;let r=i===2?this.getPen2Capacity():this.getPen1Capacity();if(this.getPenSlotsUsed(i)>=r)return this.toast(`\u{1F3E1} \u7B2C${i===2?"\u4E8C":"\u4E00"}\u7267\u5834\u5DF2\u6EFF\uFF08\u4E0A\u9650 ${r} \u96BB\uFF09\uFF0C\u8ACB\u5148\u6536\u6210\u6216\u64F4\u5145\u570D\u6B04\uFF01`),!1;let o=`egg_${e}`;return this.getTotalItemCount(o)<=0?!1:(this.consumeItem(o,1),this.camp.incubators.push({uid:`egg_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,animalId:e,pen:i,startAt:Date.now()}),this.persist(`\u653E\u5165\u5B75\u5316\uFF1A${n.eggName}`),this.toast(`\u{1FABA} \u5DF2\u5C07 ${n.eggName} \u653E\u9032\u7B2C${i===2?"\u4E8C":"\u4E00"}\u7267\u5834\u5B75\u86CB\u5DE2\uFF01`),!0)}getEggProgress(e,t=Date.now()){let n=bt[e.animalId],r=(e.pen===2?this.hasNursery2():this.hasNursery())?.65:1,o=n.hatchSec*r,l=Math.max(0,(t-e.startAt)/1e3),c=Math.min(1,l/o);return{ready:c>=1,pct:c,remSec:Math.max(0,o-l)}}hatchEgg(e){let t=this.camp.incubators.findIndex(o=>o.uid===e);if(t<0)return!1;let n=this.camp.incubators[t];if(!this.getEggProgress(n).ready)return!1;let i=bt[n.animalId],r=n.pen===2?2:1;return this.camp.incubators.splice(t,1),this.camp.animals.push({uid:`ani_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,animalId:n.animalId,pen:r,bornAt:Date.now(),fedCount:0}),this.persist(`\u5B75\u5316 ${i.name}`),this.toast(`\u{1F423} \u7834\u6BBC\u5566\uFF01\u53EF\u611B\u7684 ${i.animalIcon} ${i.name} \u9032\u5165\u7B2C${r===2?"\u4E8C":"\u4E00"}\u7267\u5834\u570D\u6B04\u4E86\uFF01`),!0}getAnimalProgress(e,t=Date.now()){let n=bt[e.animalId],i=typeof e.fedBoost=="number"?e.fedBoost:e.fedCount>0?.5:0,o=(e.pen===2?this.hasNursery2():this.hasNursery())?.65:1,l=i>0?Math.max(.1,1-i):1,c=n.growSec*o*l,a=Math.max(0,(t-e.bornAt)/1e3),h=Math.min(1,a/c);return{ready:h>=1,pct:h,remSec:Math.max(0,c-a),boost:i,effectiveGrowSec:c}}feedAnimal(e,t=null){let n=this.camp.animals.find(u=>u.uid===e);if(!n||n.fedCount>0||this.getAnimalProgress(n).ready)return!1;let i=null;if(t){let u=t.startsWith("crop_")?t:`crop_${t}`;this.getTotalItemCount(u)>0&&je[u]?.category==="crop"&&(i=u)}else i=Object.keys(je).find(u=>u.startsWith("crop_")&&je[u]?.category==="crop"&&this.getTotalItemCount(u)>0);if(!i)return this.toast("\u{1F331} \u80CC\u5305\u8207\u5132\u7269\u7BB1\u90FD\u6C92\u6709\u8FB2\u4F5C\u7269\u53EF\u4EE5\u9935\u98DF\uFF0C\u5148\u6536\u6210\u4E00\u4E9B\u4F5C\u7269\u5427\uFF01"),!1;let r=bt[n.animalId],o=kt[je[i].cropId],l=o?.feedBoost??.5,c=!!(o&&r?.favCrop===o.id),a=c?Math.min(.9,l*1.5):l,h=Math.round(a*100);return this.consumeItem(i,1),n.fedCount=1,n.fedCropId=o?.id||null,n.fedBoost=a,n.fedFav=c,this.persist(`\u9935\u98DF\u52D5\u7269\uFF1A${o?o.name:je[i].name}`),this.toast(c?`\u{1F496} \u6700\u611B\u98FC\u6599\uFF01\u9935\u98DF ${o.icon}${o.name} \u6210\u9577\u52A0\u901F ${h}%\uFF01`:`${o?o.icon:"\u{1F955}"} \u9935\u98DF ${je[i].name}\uFF08\u50F9\u503C ${o?.sellPrice??0} \u5E63\uFF09\u6210\u529F\uFF01\u52D5\u7269\u6210\u9577\u52A0\u901F ${h}%\uFF01`),!0}getByproductProgress(e,t=Date.now()){let n=bt[e.animalId];if(!n?.byproduct)return null;let i=this.getAnimalProgress(e,t);if(!i.ready)return null;let r=typeof e.lastProdAt=="number"?e.lastProdAt:e.bornAt+i.effectiveGrowSec*1e3,o=Math.max(0,(t-r)/1e3),l=Math.min(1,o/n.byproduct.intervalSec);return{ready:l>=1,pct:l,remSec:Math.max(0,n.byproduct.intervalSec-o),byproduct:n.byproduct}}collectByproduct(e){let t=this.camp.animals.find(i=>i.uid===e);if(!t)return!1;let n=this.getByproductProgress(t);return!n||!n.ready?!1:(t.lastProdAt=Date.now(),this.addItem("bag",n.byproduct.id,1),this.persist(`\u63A1\u6536\u526F\u7522\u7269\uFF1A${n.byproduct.name}`),this.toast(`\u{1F9FA} \u63A1\u6536\u6210\u529F\uFF01\u7372\u5F97 ${n.byproduct.icon} ${n.byproduct.name} x1\uFF01`),!0)}processAnimalToMeat(e){let t=this.camp.animals.findIndex(r=>r.uid===e);if(t<0)return!1;let n=this.camp.animals[t];if(!this.getAnimalProgress(n).ready)return!1;let i=bt[n.animalId];return this.camp.animals.splice(t,1),this.addItem("bag",i.meatId,1),this.camp.stats.raisedAnimals+=1,this.persist(`\u52D5\u7269\u52A0\u5DE5\uFF1A${i.meatName}`),this.toast(`\u{1F4E6} \u6536\u6210\u5B8C\u6210\uFF01\u7372\u5F97 ${i.meatIcon} ${i.meatName} x1\uFF01`),!0}buyItem(e,t=1){let n=je[e];if(!n||typeof n.buyPrice!="number")return!1;let i=n.buyPrice*t;return i>0&&this.coins<i?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${i} \u5E63`),!1):(i>0&&this.mutateCoins(-i,`\u8CFC\u8CB7 ${n.name} x${t}`),this.addItem("bag",e,t),this.persist(`\u8CFC\u8CB7 ${n.name}`),this.toast(`\u{1F6D2} \u5DF2\u8CFC\u8CB7 ${n.icon} ${n.name} x${t}`),!0)}sellItem(e,t=1){let n=je[e],i=this.camp.bag[e]||0;if(!n||!n.sellPrice||i<t)return!1;this.addItem("bag",e,-t);let r=this.getSellPriceWithBuff(n.sellPrice)*t;return this.mutateCoins(r,`\u8CA9\u8CE3 ${n.name} x${t}`),this.toast(`\u{1F4B0} \u8CE3\u51FA ${n.name} x${t}\uFF0C\u7372\u5F97 +${r} \u5E63\uFF01`),!0}sellAllProduce(){let e=0,t=0;return Object.entries({...this.camp.bag}).forEach(([n,i])=>{let r=je[n];!r||!r.sellPrice||i<=0||(r.category==="crop"||r.category==="meat"||r.category==="dish"||r.category==="byproduct")&&(this.addItem("bag",n,-i),e+=this.getSellPriceWithBuff(r.sellPrice)*i,t+=i)}),t===0?(this.toast("\u{1F9FA} \u80CC\u5305\u6C92\u6709\u53EF\u8CA9\u8CE3\u7684\u4F5C\u7269\u3001\u8089\u54C1\u6216\u6599\u7406\u5594\uFF01"),0):(this.mutateCoins(e,`\u78BC\u982D\u4E00\u9375\u6536\u8CFC\uFF08${t} \u4EF6\uFF09`),this.toast(`\u{1F4B0} \u78BC\u982D\u5546\u5E97\u6536\u8CFC\u4E86 ${t} \u4EF6\u5546\u54C1\uFF0C\u9032\u5E33 +${e} \u5E63\uFF01`),e)}buyUpgrade(e){let t=gi.find(r=>r.id===e);if(!t||this.hasUpgrade(e))return!1;let i=(t.requires?Array.isArray(t.requires)?t.requires:[t.requires]:[]).filter(r=>!this.hasUpgrade(r));if(i.length>0){let r=i.map(o=>gi.find(l=>l.id===o)?.name||o).join("\u3001");return this.toast(`\u{1F512} \u9700\u5148\u5B8C\u6210\u524D\u7F6E\u5347\u7D1A\uFF1A${r}`),!1}return this.coins<t.price?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${t.price} \u5E63`),!1):(this.camp.upgrades.push(e),e.startsWith("tent_lv")&&!this.camp.lastTentClaimAt&&(this.camp.lastTentClaimAt=Date.now()),this.mutateCoins(-t.price,`\u5347\u7D1A\uFF1A${t.name}`),this.toast(`\u{1F389} \u5347\u7D1A\u5B8C\u6210\uFF1A${t.name}\uFF01`),!0)}moveToChest(e,t=1){return(this.camp.bag[e]||0)<t?!1:this.getTotalChestCount()+t>this.getChestCapacity()?(this.toast(`\u{1F4E6} \u5132\u7269\u7BB1\u5DF2\u6EFF\uFF08\u4E0A\u9650 ${this.getChestCapacity()} \u4EF6\uFF09\uFF0C\u53EF\u5347\u7D1A\u64F4\u5BB9\uFF01`),!1):(this.addItem("bag",e,-t),this.addItem("chest",e,t),this.persist("\u5B58\u5165\u5132\u7269\u7BB1"),!0)}takeFromChest(e,t=1){return(this.camp.chest[e]||0)<t?!1:(this.addItem("chest",e,-t),this.addItem("bag",e,t),this.persist("\u53D6\u51FA\u5132\u7269\u7BB1"),!0)}saveCampLayout(e){this.camp.campLayout=e&&typeof e=="object"?JSON.parse(JSON.stringify(e)):null,this.persist("\u8ABF\u6574\u71DF\u5730\u914D\u7F6E")}resetCampLayout(){this.camp.campLayout=null,this.persist("\u6062\u5FA9\u9810\u8A2D\u71DF\u5730\u914D\u7F6E")}getUnlockedForestCount(){return this.hasUpgrade("forest_9")?9:this.hasUpgrade("forest_6")?6:4}isForestPlotUnlocked(e){return e>=0&&e<this.getUnlockedForestCount()}getForestProgress(e,t=Date.now()){if(!e||!e.treeId||!wt[e.treeId])return{state:"empty",pct:0,remSec:0};let i=wt[e.treeId].growSec*(e.watered?.8:1),r=Math.max(0,(t-e.plantedAt)/1e3),o=Math.min(1,r/i);return{state:o>=1?"ready":"growing",pct:o,remSec:Math.max(0,i-r),effectiveGrowSec:i}}plantTree(e,t){if(!this.isForestPlotUnlocked(e))return!1;let n=this.camp.forestPlots[e],i=wt[t];if(!n||n.treeId||!i)return!1;let r=`seedling_${i.id}`;if(this.getTotalItemCount(r)>0)this.consumeItem(r,1);else if(i.seedPrice>0){if(this.coins<i.seedPrice)return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${i.seedPrice.toLocaleString()} \u5E63\u8CFC\u8CB7${i.seedlingName}`),!1;this.mutateCoins(-i.seedPrice,`\u8CFC\u8CB7${i.seedlingName}`)}return n.treeId=t,n.plantedAt=Date.now(),n.watered=!1,this.persist(`\u6797\u5834\u683D\u7A2E\uFF1A${i.name}`),!0}waterForestPlot(e){let t=this.camp.forestPlots[e];return!t||!t.treeId||t.watered?!1:(t.watered=!0,this.persist("\u6797\u5834\u6F86\u6C34"),!0)}chopForestPlot(e,t=!1){let n=this.camp.forestPlots[e];if(!n||!n.treeId||this.getForestProgress(n).state!=="ready")return!1;let r=wt[n.treeId];return this.addItem("bag",r.woodId,r.woodQty),n.treeId=null,n.plantedAt=0,n.watered=!1,t||(this.persist(`\u780D\u4F10${r.name}`),this.toast(`\u{1FA93} \u780D\u4F10\u5B8C\u6210\uFF01\u7372\u5F97 ${r.woodIcon} ${r.woodName} \xD7${r.woodQty}`)),!0}transplantForestPlot(e){let t=this.camp.forestPlots[e];if(!t||!t.treeId||this.getForestProgress(t).state!=="ready")return!1;let i=wt[t.treeId];return this.addItem("bag",i.decorId,1),t.treeId=null,t.plantedAt=0,t.watered=!1,this.persist(`\u79FB\u690D\u88DD\u98FE\u6A39\uFF1A${i.decorName}`),this.toast(`\u{1F332} \u5DF2\u79FB\u690D\u300C${i.decorName}\u300D\u9032\u80CC\u5305\uFF0C\u53EF\u65BC\u5EFA\u9020\u6A21\u5F0F\u64FA\u653E\uFF01`),!0}chopAllForestReady(){let e=0,t=Date.now();for(let n=0;n<9;n++){if(!this.isForestPlotUnlocked(n))continue;let i=this.camp.forestPlots[n];i&&i.treeId&&this.getForestProgress(i,t).state==="ready"&&this.chopForestPlot(n,!0)&&e++}return e>0?(this.persist(`\u4E00\u9375\u780D\u4F10 ${e} \u68F5\u6A39\u6728`),this.toast(`\u{1FA93} \u4E00\u9375\u780D\u4F10 ${e} \u68F5\u6A39\u6728\uFF0C\u6728\u6750\u5DF2\u5B58\u5165\u80CC\u5305\uFF01`)):this.toast("\u{1F332} \u76EE\u524D\u6C92\u6709\u6210\u719F\u7684\u6A39\u6728\u53EF\u780D\u4F10"),e}chopNativePine(){this.addItem("bag","wood_pine",2),this.toast("\u{1FA93} \u5DF2\u780D\u9664\u677E\u6A39\uFF01\u7372\u5F97 \u{1FAB5} \u677E\u6728\u539F\u6728 \xD72")}canCraftFurniture(e){return!e||!e.ingredients?!1:Object.entries(e.ingredients).every(([t,n])=>this.getTotalItemCount(t)>=n)}craftFurniture(e){let t=Is.find(n=>n.id===e);return t?this.canCraftFurniture(t)?(Object.entries(t.ingredients).forEach(([n,i])=>{this.consumeItem(n,i)}),this.addItem("bag",t.id,1),this.persist(`\u88FD\u4F5C\u5BB6\u5177\uFF1A${t.name}`),this.toast(`\u{1F528} \u6210\u529F\u88FD\u4F5C\u300C${t.icon} ${t.name}\u300D\uFF01\u53EF\u65BC\u5EFA\u9020\u6A21\u5F0F\u6216\u5E33\u7BF7\u5167\u64FA\u653E`),!0):(this.toast("\u{1FAB5} \u6750\u6599\u4E0D\u8DB3\uFF01\u8ACB\u5148\u53BB\u6797\u5834\u780D\u4F10\u6728\u6750\u6216\u7267\u5834\u63A1\u96C6\u7F8A\u6BDB"),!1):!1}placeDecorTree(e,t,n,i=0){let r=je[e],o=!!(r&&r.category==="decor_tree"&&wt[r.treeId]),l=!!(r&&(r.category==="craft_furn"||r.category==="shop_furn")&&r.furnId);if(!o&&!l)return null;if((this.camp.placedDecors||[]).length>=50)return this.toast("\u26A0\uFE0F \u5CF6\u4E0A\u88DD\u98FE\u7269\u8207\u5BB6\u5177\u5DF2\u9054\u4E0A\u9650\uFF0850 \u4EF6\uFF09\uFF0C\u8ACB\u5148\u6536\u8D77\u90E8\u5206\u64FA\u8A2D"),null;if(this.getTotalItemCount(e)<=0)return this.toast(`\u80CC\u5305\u6C92\u6709\u300C${r.name}\u300D`),null;this.consumeItem(e,1);let a={uid:`${o?"decor":"cfurn"}_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,itemId:e,...o?{treeId:r.treeId}:{furnId:r.furnId},x:Math.round(t*100)/100,z:Math.round(n*100)/100,rot:Math.round(i*1e3)/1e3};return Array.isArray(this.camp.placedDecors)||(this.camp.placedDecors=[]),this.camp.placedDecors.push(a),this.persist(`\u64FA\u653E\u88DD\u98FE\uFF1A${r.name}`),a}updateDecorTreeTransform(e,t,n,i){let r=(this.camp.placedDecors||[]).find(o=>o.uid===e);return r?(r.x=Math.round(t*100)/100,r.z=Math.round(n*100)/100,r.rot=Math.round(i*1e3)/1e3,this.persist("\u8ABF\u6574\u88DD\u98FE\u7269\u4F4D\u7F6E"),!0):!1}storeDecorTree(e){let t=(this.camp.placedDecors||[]).findIndex(i=>i.uid===e);if(t<0)return!1;let n=this.camp.placedDecors[t];return this.camp.placedDecors.splice(t,1),this.addItem("bag",n.itemId,1),this.persist(`\u6536\u56DE\u64FA\u8A2D\uFF1A${je[n.itemId]?.name||"\u88DD\u98FE\u7269"}`),this.toast(`\u{1F4E6} \u5DF2\u5C07\u300C${je[n.itemId]?.name||"\u88DD\u98FE\u7269"}\u300D\u6536\u56DE\u80CC\u5305`),!0}chopDecorTree(e){let t=(this.camp.placedDecors||[]).findIndex(r=>r.uid===e);if(t<0)return!1;let n=this.camp.placedDecors[t],i=wt[n.treeId];return this.camp.placedDecors.splice(t,1),i&&(this.addItem("bag",i.woodId,i.woodQty),this.persist(`\u780D\u4F10\u88DD\u98FE\u6A39\uFF1A${i.name}`),this.toast(`\u{1FA93} \u5DF2\u780D\u9664\uFF01\u7372\u5F97 ${i.woodIcon} ${i.woodName} \xD7${i.woodQty}`)),!0}};var pd={type:"change"},Kl={type:"start"},fd={type:"end"},Jo=new Zn,md=new Jt,Zp=Math.cos(70*Mt.DEG2RAD),Ko=class extends Un{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$t.ROTATE,MIDDLE:$t.DOLLY,RIGHT:$t.PAN},this.touches={ONE:rn.ROTATE,TWO:rn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return l.phi},this.getAzimuthalAngle=function(){return l.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(O){O.addEventListener("keydown",J),this._domElementKeyEvents=O},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",J),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(pd),n.update(),r=i.NONE},this.update=(function(){let O=new P,Se=new hn().setFromUnitVectors(e.up,new P(0,1,0)),Oe=Se.clone().invert(),Ve=new P,ie=new hn,nt=new P,st=2*Math.PI;return function(on=null){let en=n.object.position;O.copy(en).sub(n.target),O.applyQuaternion(Se),l.setFromVector3(O),n.autoRotate&&r===i.NONE&&j(I(on)),n.enableDamping?(l.theta+=c.theta*n.dampingFactor,l.phi+=c.phi*n.dampingFactor):(l.theta+=c.theta,l.phi+=c.phi);let St=n.minAzimuthAngle,Rt=n.maxAzimuthAngle;isFinite(St)&&isFinite(Rt)&&(St<-Math.PI?St+=st:St>Math.PI&&(St-=st),Rt<-Math.PI?Rt+=st:Rt>Math.PI&&(Rt-=st),St<=Rt?l.theta=Math.max(St,Math.min(Rt,l.theta)):l.theta=l.theta>(St+Rt)/2?Math.max(St,l.theta):Math.min(Rt,l.theta)),l.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,l.phi)),l.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&_||n.object.isOrthographicCamera?l.radius=k(l.radius):l.radius=k(l.radius*a),O.setFromSpherical(l),O.applyQuaternion(Oe),en.copy(n.target).add(O),n.object.lookAt(n.target),n.enableDamping===!0?(c.theta*=1-n.dampingFactor,c.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(c.set(0,0,0),h.set(0,0,0));let kn=!1;if(n.zoomToCursor&&_){let un=null;if(n.object.isPerspectiveCamera){let vn=O.length();un=k(vn*a);let Rn=vn-un;n.object.position.addScaledVector(E,Rn),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let vn=new P(b.x,b.y,0);vn.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/a)),n.object.updateProjectionMatrix(),kn=!0;let Rn=new P(b.x,b.y,0);Rn.unproject(n.object),n.object.position.sub(Rn).add(vn),n.object.updateMatrixWorld(),un=O.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;un!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(un).add(n.object.position):(Jo.origin.copy(n.object.position),Jo.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(Jo.direction))<Zp?e.lookAt(n.target):(md.setFromNormalAndCoplanarPoint(n.object.up,n.target),Jo.intersectPlane(md,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/a)),n.object.updateProjectionMatrix(),kn=!0);return a=1,_=!1,kn||Ve.distanceToSquared(n.object.position)>o||8*(1-ie.dot(n.object.quaternion))>o||nt.distanceToSquared(n.target)>0?(n.dispatchEvent(pd),Ve.copy(n.object.position),ie.copy(n.object.quaternion),nt.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",ye),n.domElement.removeEventListener("pointerdown",ge),n.domElement.removeEventListener("pointercancel",Te),n.domElement.removeEventListener("wheel",He),n.domElement.removeEventListener("pointermove",we),n.domElement.removeEventListener("pointerup",Te),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",J),n._domElementKeyEvents=null)};let n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=i.NONE,o=1e-6,l=new gr,c=new gr,a=1,h=new P,u=new ve,p=new ve,d=new ve,f=new ve,g=new ve,m=new ve,x=new ve,y=new ve,v=new ve,E=new P,b=new ve,_=!1,w=[],L={};function I(O){return O!==null?2*Math.PI/60*n.autoRotateSpeed*O:2*Math.PI/60/60*n.autoRotateSpeed}function B(O){let Se=Math.abs(O)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*Se)}function j(O){c.theta-=O}function S(O){c.phi-=O}let H=(function(){let O=new P;return function(Oe,Ve){O.setFromMatrixColumn(Ve,0),O.multiplyScalar(-Oe),h.add(O)}})(),D=(function(){let O=new P;return function(Oe,Ve){n.screenSpacePanning===!0?O.setFromMatrixColumn(Ve,1):(O.setFromMatrixColumn(Ve,0),O.crossVectors(n.object.up,O)),O.multiplyScalar(Oe),h.add(O)}})(),z=(function(){let O=new P;return function(Oe,Ve){let ie=n.domElement;if(n.object.isPerspectiveCamera){let nt=n.object.position;O.copy(nt).sub(n.target);let st=O.length();st*=Math.tan(n.object.fov/2*Math.PI/180),H(2*Oe*st/ie.clientHeight,n.object.matrix),D(2*Ve*st/ie.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(H(Oe*(n.object.right-n.object.left)/n.object.zoom/ie.clientWidth,n.object.matrix),D(Ve*(n.object.top-n.object.bottom)/n.object.zoom/ie.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function oe(O){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?a/=O:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function Z(O){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?a*=O:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function V(O,Se){if(!n.zoomToCursor)return;_=!0;let Oe=n.domElement.getBoundingClientRect(),Ve=O-Oe.left,ie=Se-Oe.top,nt=Oe.width,st=Oe.height;b.x=Ve/nt*2-1,b.y=-(ie/st)*2+1,E.set(b.x,b.y,1).unproject(n.object).sub(n.object.position).normalize()}function k(O){return Math.max(n.minDistance,Math.min(n.maxDistance,O))}function F(O){u.set(O.clientX,O.clientY)}function q(O){V(O.clientX,O.clientX),x.set(O.clientX,O.clientY)}function pe(O){f.set(O.clientX,O.clientY)}function R(O){p.set(O.clientX,O.clientY),d.subVectors(p,u).multiplyScalar(n.rotateSpeed);let Se=n.domElement;j(2*Math.PI*d.x/Se.clientHeight),S(2*Math.PI*d.y/Se.clientHeight),u.copy(p),n.update()}function C(O){y.set(O.clientX,O.clientY),v.subVectors(y,x),v.y>0?oe(B(v.y)):v.y<0&&Z(B(v.y)),x.copy(y),n.update()}function W(O){g.set(O.clientX,O.clientY),m.subVectors(g,f).multiplyScalar(n.panSpeed),z(m.x,m.y),f.copy(g),n.update()}function ae(O){V(O.clientX,O.clientY),O.deltaY<0?Z(B(O.deltaY)):O.deltaY>0&&oe(B(O.deltaY)),n.update()}function G(O){let Se=!1;switch(O.code){case n.keys.UP:O.ctrlKey||O.metaKey||O.shiftKey?S(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):z(0,n.keyPanSpeed),Se=!0;break;case n.keys.BOTTOM:O.ctrlKey||O.metaKey||O.shiftKey?S(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):z(0,-n.keyPanSpeed),Se=!0;break;case n.keys.LEFT:O.ctrlKey||O.metaKey||O.shiftKey?j(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):z(n.keyPanSpeed,0),Se=!0;break;case n.keys.RIGHT:O.ctrlKey||O.metaKey||O.shiftKey?j(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):z(-n.keyPanSpeed,0),Se=!0;break}Se&&(O.preventDefault(),n.update())}function se(O){if(w.length===1)u.set(O.pageX,O.pageY);else{let Se=lt(O),Oe=.5*(O.pageX+Se.x),Ve=.5*(O.pageY+Se.y);u.set(Oe,Ve)}}function X(O){if(w.length===1)f.set(O.pageX,O.pageY);else{let Se=lt(O),Oe=.5*(O.pageX+Se.x),Ve=.5*(O.pageY+Se.y);f.set(Oe,Ve)}}function $(O){let Se=lt(O),Oe=O.pageX-Se.x,Ve=O.pageY-Se.y,ie=Math.sqrt(Oe*Oe+Ve*Ve);x.set(0,ie)}function ne(O){n.enableZoom&&$(O),n.enablePan&&X(O)}function fe(O){n.enableZoom&&$(O),n.enableRotate&&se(O)}function te(O){if(w.length==1)p.set(O.pageX,O.pageY);else{let Oe=lt(O),Ve=.5*(O.pageX+Oe.x),ie=.5*(O.pageY+Oe.y);p.set(Ve,ie)}d.subVectors(p,u).multiplyScalar(n.rotateSpeed);let Se=n.domElement;j(2*Math.PI*d.x/Se.clientHeight),S(2*Math.PI*d.y/Se.clientHeight),u.copy(p)}function A(O){if(w.length===1)g.set(O.pageX,O.pageY);else{let Se=lt(O),Oe=.5*(O.pageX+Se.x),Ve=.5*(O.pageY+Se.y);g.set(Oe,Ve)}m.subVectors(g,f).multiplyScalar(n.panSpeed),z(m.x,m.y),f.copy(g)}function he(O){let Se=lt(O),Oe=O.pageX-Se.x,Ve=O.pageY-Se.y,ie=Math.sqrt(Oe*Oe+Ve*Ve);y.set(0,ie),v.set(0,Math.pow(y.y/x.y,n.zoomSpeed)),oe(v.y),x.copy(y);let nt=(O.pageX+Se.x)*.5,st=(O.pageY+Se.y)*.5;V(nt,st)}function Q(O){n.enableZoom&&he(O),n.enablePan&&A(O)}function ee(O){n.enableZoom&&he(O),n.enableRotate&&te(O)}function ge(O){n.enabled!==!1&&(w.length===0&&(n.domElement.setPointerCapture(O.pointerId),n.domElement.addEventListener("pointermove",we),n.domElement.addEventListener("pointerup",Te)),_e(O),O.pointerType==="touch"?xe(O):Le(O))}function we(O){n.enabled!==!1&&(O.pointerType==="touch"?Ie(O):Xe(O))}function Te(O){be(O),w.length===0&&(n.domElement.releasePointerCapture(O.pointerId),n.domElement.removeEventListener("pointermove",we),n.domElement.removeEventListener("pointerup",Te)),n.dispatchEvent(fd),r=i.NONE}function Le(O){let Se;switch(O.button){case 0:Se=n.mouseButtons.LEFT;break;case 1:Se=n.mouseButtons.MIDDLE;break;case 2:Se=n.mouseButtons.RIGHT;break;default:Se=-1}switch(Se){case $t.DOLLY:if(n.enableZoom===!1)return;q(O),r=i.DOLLY;break;case $t.ROTATE:if(O.ctrlKey||O.metaKey||O.shiftKey){if(n.enablePan===!1)return;pe(O),r=i.PAN}else{if(n.enableRotate===!1)return;F(O),r=i.ROTATE}break;case $t.PAN:if(O.ctrlKey||O.metaKey||O.shiftKey){if(n.enableRotate===!1)return;F(O),r=i.ROTATE}else{if(n.enablePan===!1)return;pe(O),r=i.PAN}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(Kl)}function Xe(O){switch(r){case i.ROTATE:if(n.enableRotate===!1)return;R(O);break;case i.DOLLY:if(n.enableZoom===!1)return;C(O);break;case i.PAN:if(n.enablePan===!1)return;W(O);break}}function He(O){n.enabled===!1||n.enableZoom===!1||r!==i.NONE||(O.preventDefault(),n.dispatchEvent(Kl),ae(O),n.dispatchEvent(fd))}function J(O){n.enabled===!1||n.enablePan===!1||G(O)}function xe(O){switch(gt(O),w.length){case 1:switch(n.touches.ONE){case rn.ROTATE:if(n.enableRotate===!1)return;se(O),r=i.TOUCH_ROTATE;break;case rn.PAN:if(n.enablePan===!1)return;X(O),r=i.TOUCH_PAN;break;default:r=i.NONE}break;case 2:switch(n.touches.TWO){case rn.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;ne(O),r=i.TOUCH_DOLLY_PAN;break;case rn.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;fe(O),r=i.TOUCH_DOLLY_ROTATE;break;default:r=i.NONE}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(Kl)}function Ie(O){switch(gt(O),r){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;te(O),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;A(O),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Q(O),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;ee(O),n.update();break;default:r=i.NONE}}function ye(O){n.enabled!==!1&&O.preventDefault()}function _e(O){w.push(O.pointerId)}function be(O){delete L[O.pointerId];for(let Se=0;Se<w.length;Se++)if(w[Se]==O.pointerId){w.splice(Se,1);return}}function gt(O){let Se=L[O.pointerId];Se===void 0&&(Se=new ve,L[O.pointerId]=Se),Se.set(O.pageX,O.pageY)}function lt(O){let Se=O.pointerId===w[0]?w[1]:w[0];return L[Se]}n.domElement.addEventListener("contextmenu",ye),n.domElement.addEventListener("pointerdown",ge),n.domElement.addEventListener("pointercancel",Te),n.domElement.addEventListener("wheel",He,{passive:!1}),this.update()}};var Jp={2025:[1,29],2026:[2,17],2027:[2,6],2028:[1,26],2029:[2,13],2030:[2,3],2031:[1,23],2032:[2,11],2033:[1,31],2034:[2,19],2035:[2,8]},Kp={2025:[10,6],2026:[9,25],2027:[9,15],2028:[10,3],2029:[9,22],2030:[9,12],2031:[10,1],2032:[9,19],2033:[9,8],2034:[9,27],2035:[9,16]},Hs={christmas:{id:"christmas",label:"\u{1F384} \u8056\u8A95\u51AC\u96EA\u5B63"},lunar_new_year:{id:"lunar_new_year",label:"\u{1F3EE} \u8FB2\u66C6\u6625\u7BC0"},halloween:{id:"halloween",label:"\u{1F383} \u842C\u8056\u591C"},mid_autumn:{id:"mid_autumn",label:"\u{1F315} \u4E2D\u79CB\u4F73\u7BC0"}};function Ds(s,e,t,n,i=10){let r=Date.UTC(s.getFullYear(),s.getMonth(),s.getDate()),o=Date.UTC(e,t-1,n);return Math.abs(r-o)/864e5<=i}function gd(s=new Date){try{if(typeof window<"u"){let n=[];try{window.location&&window.location.search&&n.push(window.location.search)}catch{}try{window.parent&&window.parent!==window&&window.parent.location&&window.parent.location.search&&n.push(window.parent.location.search)}catch{}try{window.top&&window.top!==window&&window.top.location&&window.top.location.search&&n.push(window.top.location.search)}catch{}for(let i of n){let r=new URLSearchParams(i).get("festival");if(r==="none")return null;if(r&&Hs[r])return Hs[r]}}}catch{}let e=s.getFullYear();if(Ds(s,e,12,25,10)||Ds(s,e-1,12,25,10)||Ds(s,e+1,12,25,10))return Hs.christmas;for(let n of[e-1,e,e+1]){let i=Jp[n];if(i&&Ds(s,n,i[0],i[1],10))return Hs.lunar_new_year}let t=Kp[e];return t&&Ds(s,e,t[0],t[1],10)?Hs.mid_autumn:Ds(s,e,10,31,10)?Hs.halloween:null}var Be=(s,e={})=>new It({color:s,roughness:e.roughness??.82,metalness:e.metalness??.06,...e}),Us={craft_chair:{halfW:.42,halfD:.42,radius:.72},craft_bench:{halfW:.78,halfD:.42,radius:.95},craft_fence:{halfW:.65,halfD:.34,radius:.85},craft_carpet:{halfW:1.05,halfD:.82,radius:1.15},craft_table:{halfW:.68,halfD:.68,radius:.92},craft_swing:{halfW:.95,halfD:.62,radius:1.15},craft_gazebo:{halfW:1.25,halfD:1.25,radius:1.55},shop_tv:{halfW:.48,halfD:.36,radius:.72},shop_fridge:{halfW:.42,halfD:.4,radius:.72},shop_gramophone:{halfW:.36,halfD:.36,radius:.62},shop_coffee:{halfW:.38,halfD:.34,radius:.62},shop_arcade:{halfW:.44,halfD:.44,radius:.75},shop_aquarium:{halfW:.68,halfD:.38,radius:.88}};function Vi(s){let e=new Pe,t=Be(13935475,{roughness:.82}),n=Be(9263922,{roughness:.8}),i=Be(15902648,{roughness:.78}),r=Be(10312803,{roughness:.82}),o=Be(16710127,{roughness:.94}),l=Be(16020150,{roughness:.9}),c=Be(5086040,{roughness:.85});if(s==="craft_chair"){let a=new le(.032,.024,.42,8);[[-.22,-.22],[.22,-.22],[-.22,.22],[.22,.22]].forEach(([g,m])=>{let x=new M(a,t);x.position.set(g,.21,m),x.castShadow=!0,e.add(x)});let h=new M(new U(.44,.03,.03),t);h.position.set(0,.14,0);let u=new M(new U(.56,.06,.54),t);u.position.y=.43,u.castShadow=!0;let p=new M(new U(.48,.04,.46),o);p.position.set(0,.475,.01);let d=new le(.028,.028,.5,8);[-.22,.22].forEach(g=>{let m=new M(d,t);m.position.set(g,.7,-.23),m.castShadow=!0;let x=new M(new le(.024,.024,.22,8),t);x.position.set(g,.56,.18);let y=new M(new U(.06,.04,.46),t);y.position.set(g,.67,-.02),y.castShadow=!0,e.add(m,x,y)}),[-.1,0,.1].forEach(g=>{let m=new M(new U(.045,.42,.025),t);m.position.set(g,.68,-.23),e.add(m)});let f=new M(new U(.54,.08,.05),t);f.position.set(0,.94,-.23),f.castShadow=!0,e.add(h,u,p,f)}else if(s==="craft_bench"){[-.56,.56].forEach(f=>{let g=new M(new U(.08,.38,.08),t);g.position.set(f,.19,.24),g.castShadow=!0;let m=new M(new U(.08,.78,.08),t);m.position.set(f,.39,-.26),m.castShadow=!0;let x=new M(new U(.09,.05,.58),t);x.position.set(f,.58,-.01),x.castShadow=!0;let y=new M(new U(.06,.2,.06),t);y.position.set(f,.48,.22),e.add(g,m,x,y)});let a=new M(new U(1.26,.07,.56),t);a.position.set(0,.38,0),a.castShadow=!0;let h=new M(new U(1.12,.1,.48),o);h.position.set(0,.46,.02),h.castShadow=!0;let u=new M(new U(.26,.24,.1),l);u.position.set(-.38,.61,-.15),u.rotation.x=-.2,u.rotation.z=.12;let p=new M(new U(.26,.24,.1),Be(16498468,{roughness:.9}));p.position.set(.38,.61,-.15),p.rotation.x=-.2,p.rotation.z=-.12;for(let f=-.45;f<=.46;f+=.15){let g=new M(new U(.06,.36,.03),t);g.position.set(f,.58,-.26),e.add(g)}let d=new M(new U(1.26,.08,.06),t);d.position.set(0,.78,-.26),d.castShadow=!0,e.add(a,h,u,p,d)}else if(s==="craft_fence"){[-.54,.54].forEach(p=>{let d=new M(new U(.1,.56,.48),Be(7029286,{roughness:.85}));d.position.set(p,.28,0),d.castShadow=!0;let f=new M(new U(.13,.05,.52),n);f.position.set(p,.57,0),e.add(d,f)});let a=new M(new U(1.04,.44,.42),n);a.position.y=.24,a.castShadow=!0;let h=new M(new U(1.1,.05,.48),Be(10776904,{roughness:.8}));h.position.y=.47;let u=new M(new U(.96,.06,.34),Be(4927003,{roughness:.95}));u.position.y=.48,e.add(a,h,u),[-.3,0,.3].forEach((p,d)=>{let f=new M(new Et(.19,1),c);f.position.set(p,.62,0),f.castShadow=!0;let g=d===1?Be(16498468):d===0?l:Be(16007006),m=new M(new Ke(.05,8,8),g);m.position.set(p,.78,.05);let x=m.clone();x.position.set(p+.08,.72,-.06),e.add(f,m,x)})}else if(s==="craft_carpet"){let a=new M(new U(1.86,.035,1.4),o);a.position.y=.018,a.receiveShadow=!0;let h=new M(new U(1.66,.04,1.2),Be(14251782,{roughness:.92}));h.position.y=.02;let u=new M(new U(1.42,.044,.96),Be(16096779,{roughness:.92}));u.position.y=.022;let p=new M(new U(.62,.048,.62),o);p.position.y=.025,p.rotation.y=Math.PI/4;let d=new M(new U(.32,.052,.32),l);d.position.y=.027,d.rotation.y=Math.PI/4;for(let f=-.58;f<=.6;f+=.16)[-.97,.97].forEach(g=>{let m=new M(new le(.014,.014,.1,6),o);m.rotation.z=Math.PI/2,m.position.set(g,.015,f),e.add(m)});e.add(a,h,u,p,d)}else if(s==="craft_table"){let a=new M(new le(.64,.61,.08,24),n);a.position.y=.66,a.castShadow=!0,a.receiveShadow=!0;let h=new M(new le(.52,.52,.06,20),Be(7029286));h.position.y=.6;let u=new M(new le(.11,.15,.5,12),n);u.position.y=.34,u.castShadow=!0;let p=new M(new le(.18,.18,.06,12),Be(7029286));p.position.y=.12;for(let x=0;x<4;x++){let y=x/4*Math.PI*2+Math.PI/4,v=new M(new U(.1,.08,.36),n);v.position.set(Math.cos(y)*.22,.04,Math.sin(y)*.22),v.rotation.y=-y+Math.PI/2,e.add(v)}let d=new M(new Ke(.1,10,10),Be(3718648,{roughness:.25}));d.scale.set(1,.85,1),d.position.set(-.08,.77,-.04);let f=new M(new Ke(.035,8,8),o);f.position.set(-.08,.86,-.04);let g=new M(new le(.045,.035,.07,10),o);g.position.set(.18,.735,.12);let m=g.clone();m.position.set(.06,.735,.22),e.add(a,h,u,p,d,f,g,m)}else if(s==="craft_swing"){let a=new le(.055,.068,1.82,8);[[-.86,-.38],[-.86,.38],[.86,-.38],[.86,.38]].forEach(([m,x])=>{let y=new M(a,r);y.position.set(m,.88,x),y.rotation.z=m<0?-.12:.12,y.rotation.x=x<0?.18:-.18,y.castShadow=!0,e.add(y)}),[-.78,.78].forEach(m=>{let x=new M(new U(.06,.06,.65),r);x.position.set(m,.42,0),e.add(x)});let h=new M(new le(.06,.06,1.92,8),r);h.rotation.z=Math.PI/2,h.position.y=1.72,h.castShadow=!0;let u=new M(new U(1.78,.06,.88),i);u.position.set(0,1.84,0),u.rotation.x=.08,u.castShadow=!0;let p=new M(new U(1.08,.07,.48),i);p.position.y=.5,p.castShadow=!0;let d=new M(new U(1.08,.36,.06),i);d.position.set(0,.68,-.22),d.rotation.x=-.12;let f=new M(new U(.98,.08,.4),o);f.position.set(0,.56,.02);let g=new le(.018,.018,1.18,6);[[-.46,-.16],[-.46,.16],[.46,-.16],[.46,.16]].forEach(([m,x])=>{let y=new M(g,Be(15197668));y.position.set(m,1.12,x*.5),e.add(y)}),e.add(h,u,p,d,f)}else if(s==="craft_gazebo"){let a=new M(new le(1.22,1.28,.14,8),n);a.position.y=.07,a.receiveShadow=!0,a.castShadow=!0;let h=new M(new U(.7,.08,.24),Be(10776904));h.position.set(0,.04,1.24),e.add(a,h);let u=new le(.065,.075,1.68,8);for(let x=0;x<4;x++){let y=x/4*Math.PI*2+Math.PI/4,v=new M(u,r);v.position.set(Math.cos(y)*.9,.92,Math.sin(y)*.9),v.castShadow=!0,e.add(v)}[[0,-.92,0],[-.92,0,Math.PI/2],[.92,0,Math.PI/2]].forEach(([x,y,v])=>{let E=new M(new U(1.18,.06,.06),r);E.position.set(x,.56,y),E.rotation.y=v;let b=new M(new U(1.18,.04,.04),n);b.position.set(x,.28,y),b.rotation.y=v,e.add(E,b)});let p=new M(new ot(1.48,.56,8),i);p.position.y=1.98,p.castShadow=!0;let d=new M(new ot(.95,.48,8),Be(16020150,{roughness:.72}));d.position.y=2.34,d.castShadow=!0;let f=new M(new Ke(.1,10,10),Be(16498468,{metalness:.65}));f.position.y=2.62;let g=new M(new le(.11,.11,.22,8),Be(16707722,{emissive:16096779,emissiveIntensity:.95}));g.position.y=1.56;let m=new M(new le(.92,.95,.2,8,1,!0),o);m.position.y=1.66,e.add(p,d,f,g,m)}else if(s==="shop_tv"){[[-.36,-.2],[.36,-.2],[-.36,.2],[.36,.2]].forEach(([v,E])=>{let b=new M(new le(.025,.018,.14,8),n);b.position.set(v,.07,E),e.add(b)});let a=new M(new U(.86,.22,.48),n);a.position.y=.25,a.castShadow=!0;let h=new M(new U(.76,.1,.44),Be(4137748));h.position.set(0,.24,.03);let u=new M(new U(.78,.56,.44),Be(8138002,{roughness:.65}));u.position.y=.64,u.castShadow=!0;let p=new M(new U(.54,.44,.04),Be(1976635,{roughness:.4}));p.position.set(-.08,.64,.21);let d=new M(new U(.46,.36,.05),Be(165063,{emissive:3718648,emissiveIntensity:.8,roughness:.15}));d.position.set(-.08,.64,.215);for(let v=.48;v<=.56;v+=.04){let E=new M(new U(.12,.015,.02),Be(4528643));E.position.set(.28,v,.22),e.add(E)}let f=new M(new le(.042,.042,.04,10),Be(16498468,{metalness:.7}));f.rotation.x=Math.PI/2,f.position.set(.28,.76,.22);let g=f.clone();g.position.y=.65;let m=new M(new le(.05,.06,.04,8),Be(3359061));m.position.set(0,.94,0);let x=new M(new le(.01,.012,.46,6),Be(14870768,{metalness:.85}));x.position.set(-.12,1.12,0),x.rotation.z=.5;let y=x.clone();y.position.x=.12,y.rotation.z=-.5,e.add(a,h,u,p,d,f,g,m,x,y)}else if(s==="shop_fridge"){let a=Be(7268279,{roughness:.32,metalness:.18}),h=Be(14870768,{metalness:.8,roughness:.2});[[-.26,-.22],[.26,-.22],[-.26,.22],[.26,.22]].forEach(([v,E])=>{let b=new M(new le(.035,.03,.08,8),h);b.position.set(v,.04,E),e.add(b)});let u=new M(new U(.7,1.24,.6),a);u.position.y=.7,u.castShadow=!0;let p=new M(new U(.66,.36,.05),a);p.position.set(0,1.11,.31);let d=new M(new U(.66,.78,.05),a);d.position.set(0,.5,.31);let f=new M(new U(.16,.03,.02),h);f.position.set(0,1.21,.34);let g=new M(new U(.04,.2,.06),h);g.position.set(-.22,1.1,.36);let m=new M(new U(.04,.32,.06),h);m.position.set(-.22,.68,.36);let x=new M(new U(.11,.11,.01),Be(16707722));x.position.set(.14,.72,.34),x.rotation.z=.08;let y=new M(new Ke(.022,8,8),Be(15680580));y.position.set(.14,.76,.345),e.add(u,p,d,f,g,m,x,y)}else if(s==="shop_gramophone"){let a=Be(7153687,{roughness:.55}),h=Be(16498468,{metalness:.82,roughness:.22}),u=new M(new U(.58,.28,.58),a);u.position.y=.14,u.castShadow=!0;let p=new M(new U(.62,.04,.62),n);p.position.y=.29;let d=new M(new le(.22,.22,.02,20),h);d.position.y=.32;let f=new M(new le(.2,.2,.018,20),Be(988970,{roughness:.25}));f.position.y=.335;let g=new M(new le(.065,.065,.02,14),Be(14427686));g.position.y=.338;let m=new M(new U(.12,.02,.02),h);m.position.set(.32,.16,0);let x=new M(new U(.18,.018,.02),h);x.position.set(.12,.37,-.1),x.rotation.y=.5;let y=new M(new le(.032,.045,.34,10),h);y.position.set(-.16,.48,-.16);let v=new M(new ot(.28,.42,8,1,!0),Be(16096779,{metalness:.8,roughness:.22,side:Bn}));v.position.set(-.01,.74,-.01),v.rotation.x=Math.PI*.62,v.rotation.z=-.35,e.add(u,p,d,f,g,m,x,y,v)}else if(s==="shop_coffee"){let a=Be(14870768,{metalness:.82,roughness:.2}),h=Be(1976635,{metalness:.55,roughness:.35}),u=Be(12131356,{metalness:.25,roughness:.32}),p=Be(4137748,{roughness:.45}),d=new M(new U(.76,.46,.58),n);d.position.y=.23,d.castShadow=!0,d.receiveShadow=!0;let f=new M(new U(.8,.05,.62),Be(6044193,{roughness:.72}));f.position.y=.47,f.castShadow=!0;let g=new M(new U(.58,.44,.22),u);g.position.set(0,.71,-.09),g.castShadow=!0;let m=new M(new U(.58,.06,.24),a);m.position.set(0,.52,.12),m.castShadow=!0;let x=new M(new U(.52,.015,.18),h);x.position.set(0,.555,.12);let y=new M(new U(.6,.14,.4),a);y.position.set(0,.9,0),y.castShadow=!0;let v=new M(new U(.56,.05,.36),u);v.position.set(0,.98,0);let E=new M(new U(.54,.025,.02),a);E.position.set(0,1.03,.16),[-.14,.14].forEach(B=>{let j=new M(new le(.06,.06,.05,12),a);j.position.set(B,.81,.1);let S=new M(new le(.055,.045,.04,12),h);S.position.set(B,.77,.1);let H=new M(new le(.016,.022,.14,8),h);H.rotation.x=Math.PI/2,H.position.set(B,.77,.19);let D=new M(new le(.048,.036,.08,10),o);D.position.set(B,.6,.11);let z=new M(new le(.04,.04,.01,10),p);z.position.set(B,.64,.11),e.add(j,S,H,D,z)});let b=new M(new le(.05,.05,.02,14),Be(16498468,{metalness:.75}));b.rotation.x=Math.PI/2,b.position.set(0,.9,.205);let _=new M(new le(.038,.038,.024,14),o);_.rotation.x=Math.PI/2,_.position.set(0,.9,.207);let w=new M(new le(.01,.01,.2,8),a);w.position.set(.25,.73,.14),w.rotation.z=-.35,w.rotation.x=.2;let L=new M(new le(.085,.045,.16,12),Be(7877903,{transparent:!0,opacity:.85,roughness:.25}));L.position.set(-.18,1.08,-.06);let I=new M(new le(.09,.09,.02,12),h);I.position.set(-.18,1.17,-.06),e.add(d,f,g,m,x,y,v,E,b,_,w,L,I)}else if(s==="shop_arcade"){let a=Be(1973067,{roughness:.45}),h=Be(16007006,{roughness:.4}),u=new M(new U(.7,.78,.64),a);u.position.set(0,.39,-.02),u.castShadow=!0;let p=new M(new U(.38,.36,.04),Be(3359061,{metalness:.6}));p.position.set(0,.36,.31),[-.08,.08].forEach(x=>{let y=new M(new U(.06,.08,.02),Be(16347926,{emissive:15357964,emissiveIntensity:.7}));y.position.set(x,.4,.33),e.add(y)});let d=new M(new U(.74,.1,.34),Be(3223169,{roughness:.4}));d.position.set(0,.8,.18),d.rotation.x=.14,d.castShadow=!0,[-.2,.12].forEach(x=>{let y=new M(new le(.016,.016,.09,6),Be(14870768,{metalness:.8}));y.position.set(x,.89,.2);let v=new M(new Ke(.036,8,8),Be(x<0?15680580:3900150));v.position.set(x,.94,.2),e.add(y,v)}),[2278750,16436245,15680580].forEach((x,y)=>{let v=new M(new le(.022,.022,.025,8),Be(x,{emissive:x,emissiveIntensity:.3}));v.position.set(-.04+y*.055,.86,.24),e.add(v)});let f=new M(new U(.7,.68,.46),a);f.position.set(0,1.12,-.1),f.castShadow=!0,[-.36,.36].forEach(x=>{let y=new M(new U(.03,1.44,.04),h);y.position.set(x,.74,.29),e.add(y)});let g=new M(new U(.54,.42,.04),Be(132631,{emissive:15485081,emissiveIntensity:.85,roughness:.18}));g.position.set(0,1.12,.13),g.rotation.x=-.16;let m=new M(new U(.68,.16,.14),Be(16436245,{emissive:16096779,emissiveIntensity:.75}));m.position.set(0,1.44,.18),m.rotation.x=.2,e.add(u,p,d,f,g,m)}else if(s==="shop_aquarium"){let a=Be(14870768,{metalness:.75}),h=new M(new U(1.2,.5,.6),n);h.position.y=.25,h.castShadow=!0,h.receiveShadow=!0,[-.28,.28].forEach(E=>{let b=new M(new U(.5,.4,.04),Be(7029286));b.position.set(E,.25,.3);let _=new M(new Ke(.025,8,8),a);_.position.set(E+(E<0?.18:-.18),.26,.33),e.add(b,_)});let u=new M(new U(1.08,.08,.48),Be(16639626,{roughness:.95}));u.position.y=.54;let p=new M(new Et(.14,0),Be(6583435));p.position.set(.24,.62,-.04);let d=new M(new Et(.12,0),l);d.position.set(-.32,.64,.04);let f=new M(new ot(.08,.22,6),Be(11032055));f.position.set(-.14,.66,-.08);let g=new M(new le(.02,.03,.36,6),c);g.position.set(.38,.72,.06),g.rotation.z=.15;let m=new M(new U(1.14,.72,.54),Be(165063,{emissive:959977,emissiveIntensity:.38,transparent:!0,opacity:.55,roughness:.12}));m.position.y=.88;let x=(E,b,_,w)=>{let L=new Pe,I=new M(new Ke(.065,8,8),Be(w,{emissive:w,emissiveIntensity:.3}));I.scale.set(1.45,.85,.6);let B=new M(new ot(.045,.07,4),Be(w));return B.rotation.z=-Math.PI/2,B.position.x=-.1,L.add(I,B),L.position.set(E,b,_),L},y=new M(new U(1.18,.07,.58),Be(988970));y.position.y=1.26;let v=new M(new U(.9,.02,.18),Be(12248829,{emissive:8246268,emissiveIntensity:.9}));v.position.y=1.22,e.add(h,u,p,d,f,g,m,x(-.08,.94,.06,16347926),x(.22,.84,-.04,16436245),x(-.28,1.02,-.06,3718648),y,v)}return e}function Xi(s,e=1,t=1){let n=document.createElement("canvas");n.width=256,n.height=256,s(n.getContext("2d"),256);let i=new fi(n);return i.wrapS=i.wrapT=ui,i.repeat.set(e,t),i.colorSpace=vt,i}var Fe=(s,e={})=>new It({color:s,roughness:e.roughness??.84,metalness:e.metalness??.05,...e});function yd(s){let e=new Pe;e.position.set(1.2,0,-11);let t=(a=.72,h=.68,u=5387035)=>{let p=new Pe,d=Fe(u,{roughness:.85}),f=new M(new U(a,h,.1),d),g=new M(new U(a-.14,h-.14,.12),Fe(1981023,{emissive:16498468,emissiveIntensity:.85,roughness:.25})),m=new M(new U(a-.1,.05,.13),d),x=new M(new U(.05,h-.1,.13),d);return p.add(f,g,m,x),p},n=(a=16498468,h=16096779)=>{let u=new Pe,p=new M(new le(.06,.11,.06,6),Fe(3359061,{metalness:.6}));p.position.y=.11;let d=new M(new le(.08,.07,.16,6),Fe(a,{emissive:h,emissiveIntensity:1.5,roughness:.2}));return u.add(p,d),u},i=new Pe;{let a=Fe(15786436,{roughness:.9,side:Bn}),h=Fe(14205851,{roughness:.9}),u=Fe(8146219,{roughness:.85}),p=new M(new U(3.2,.14,3.2),Fe(9263922,{roughness:.88}));p.position.y=.07,p.receiveShadow=!0;let d=new Kn;d.moveTo(-1.25,0),d.lineTo(1.25,0),d.lineTo(0,1.85),d.closePath();let f=new mi(d,{depth:2.5,bevelEnabled:!1});f.translate(0,.12,-1.25);let g=new M(f,a);g.castShadow=!0,g.receiveShadow=!0;let m=new M(new le(.045,.045,2.85,8),u);m.rotation.x=Math.PI/2,m.position.set(0,1.98,0);let x=new M(new le(.04,.05,1.95,8),u);x.position.set(0,1.04,1.32);let y=new M(new ot(.55,1.28,3),Fe(1976635,{roughness:.95}));y.scale.set(.95,1,.15),y.position.set(0,.76,1.24);let v=new M(new le(.11,.13,1.15,8),h);v.position.set(-.46,.7,1.28),v.rotation.z=-.35;let E=v.clone();E.position.x=.46,E.rotation.z=.35;let b=n(6220500,1357990);b.position.set(0,1.7,1.38);let _=new M(new U(.46,.38,.46),u);_.position.set(1.38,.31,.55),_.castShadow=!0,i.add(p,g,m,x,y,v,E,b,_)}let r=new Pe;{let a=Fe(15918799,{roughness:.9}),h=Fe(5401919,{roughness:.85,side:Bn}),u=Fe(14337699,{roughness:.9}),p=Fe(7029286,{roughness:.85}),d=new M(new U(3.2,.14,3.4),Fe(9263922,{roughness:.85}));d.position.set(0,.07,.16),d.receiveShadow=!0,d.castShadow=!0;let f=new Kn;f.moveTo(-1.38,0),f.lineTo(1.38,0),f.lineTo(1.18,.82),f.lineTo(0,2.02),f.lineTo(-1.18,.82),f.closePath();let g=new mi(f,{depth:2.35,bevelEnabled:!1});g.translate(0,.14,-1.35);let m=new M(g,a);m.castShadow=!0,m.receiveShadow=!0;let x=new M(new U(1.75,.06,3.25),h);x.position.set(-.72,1.6,.12),x.rotation.z=.78,x.castShadow=!0;let y=new M(new U(1.75,.06,3.25),h);y.position.set(.72,1.6,.12),y.rotation.z=-.78,y.castShadow=!0;let v=new M(new le(.045,.045,3.35,8),p);v.rotation.x=Math.PI/2,v.position.set(0,2.22,.12);let E=new M(new le(.04,.045,2.15,8),p);E.position.set(0,1.16,1.68);let b=new M(new U(.76,1.25,.08),Fe(1976635,{roughness:.95}));b.position.set(0,.78,1);let _=new M(new le(.11,.13,1.25,8),u);_.position.set(-.46,.78,1.05),_.rotation.z=-.18;let w=_.clone();w.position.x=.46,w.rotation.z=.18;let L=n();L.position.set(0,1.93,1.56),r.add(d,m,x,y,v,E,b,_,w,L),[-1.12,1.12].forEach(I=>{let B=new M(new le(.035,.04,1.15,8),p);B.position.set(I,.66,1.62),B.castShadow=!0,r.add(B)})}let o=new Pe;{let a=Xi((D,z)=>{D.fillStyle="#b68456",D.fillRect(0,0,z,z);for(let oe=0;oe<8;oe++)D.fillStyle=oe%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)",D.fillRect(0,oe*32,z,29),D.fillStyle="#6b4226",D.fillRect(0,oe*32+29,z,3)}),h=Xi((D,z)=>{D.fillStyle="#6d3a24",D.fillRect(0,0,z,z);for(let oe=0;oe<10;oe++)D.fillStyle="#432214",D.fillRect(0,oe*25.6+22,z,3)}),u=Fe(16777215,{map:a,roughness:.84}),p=Fe(5123865,{roughness:.86}),d=Fe(16777215,{map:h,roughness:.82}),f=Fe(7898779,{roughness:.9,flatShading:!0}),g=new M(new U(3.4,.24,3.4),f);g.position.set(0,.12,0),g.receiveShadow=!0,g.castShadow=!0;let m=new M(new U(2.9,1.65,2.8),u);m.position.set(0,1.06,0),m.castShadow=!0,m.receiveShadow=!0,o.add(g,m),[[-1.45,-1.4],[1.45,-1.4],[-1.45,1.4],[1.45,1.4]].forEach(([D,z])=>{let oe=new M(new U(.18,1.7,.18),p);oe.position.set(D,1.06,z),oe.castShadow=!0,o.add(oe)});let x=new M(new U(3.08,.12,.14),p);x.position.set(0,1.88,1.4);let y=new M(new U(2.05,.16,3.3),d);y.position.set(-.85,2.34,0),y.rotation.z=.56,y.castShadow=!0;let v=new M(new U(2.05,.16,3.3),d);v.position.set(.85,2.34,0),v.rotation.z=-.56,v.castShadow=!0;let E=new Kn;E.moveTo(-1.45,0),E.lineTo(1.45,0),E.lineTo(0,.96),E.closePath();let b=new mi(E,{depth:2.78,bevelEnabled:!1});b.translate(0,1.88,-1.39);let _=new M(b,Fe(14202249,{roughness:.85})),w=new M(new U(.58,2.75,.58),f);w.position.set(1.22,1.61,-.55),w.castShadow=!0;let L=new M(new U(.7,.14,.7),f);L.position.set(1.22,3.01,-.55);let I=new M(new U(.78,1.24,.12),p);I.position.set(-.45,.86,1.42);let B=new M(new U(1.1,.14,.5),p);B.position.set(-.45,.14,1.65);let j=t(.76,.68,5387035);j.position.set(.65,1.11,1.41);let S=t(.84,.72,5387035);S.rotation.y=Math.PI/2,S.position.set(-1.46,1.11,0);let H=n();H.position.set(-.98,1.31,1.48),o.add(x,y,v,_,w,L,I,B,j,S,H)}let l=new Pe;{let a=Fe(6583435,{roughness:.9,flatShading:!0}),h=Fe(9741240,{roughness:.85}),u=Fe(15195336,{roughness:.88}),p=Fe(4138516,{roughness:.86}),d=Fe(3359061,{roughness:.75}),f=new M(new U(4,.3,4),a);f.position.set(0,.15,0),f.receiveShadow=!0,f.castShadow=!0;let g=new M(new U(1.4,.14,.55),h);g.position.set(0,.08,2.2);let m=new M(new U(3.5,1.45,3.2),a);m.position.set(0,1.02,-.1),m.castShadow=!0,m.receiveShadow=!0;let x=new M(new U(3.4,.85,3.1),u);x.position.set(0,2.16,-.1),x.castShadow=!0,l.add(f,g,m,x),[[-1.72,-1.68],[1.72,-1.68],[-1.72,1.48],[1.72,1.48]].forEach(([oe,Z])=>{let V=new M(new U(.22,2.35,.22),p);V.position.set(oe,1.46,Z),V.castShadow=!0,l.add(V)});let y=new M(new U(3.62,.14,3.32),p);y.position.set(0,1.76,-.1);let v=new Kn;v.moveTo(-1.82,0),v.lineTo(1.82,0),v.lineTo(0,1.35),v.closePath();let E=new mi(v,{depth:3.14,bevelEnabled:!1});E.translate(0,2.58,-1.67);let b=new M(E,u),_=new M(new U(2.55,.18,3.65),d);_.position.set(-1.05,3.2,-.1),_.rotation.z=.65,_.castShadow=!0;let w=new M(new U(2.55,.18,3.65),d);w.position.set(1.05,3.2,-.1),w.rotation.z=-.65,w.castShadow=!0;let L=new M(new U(.76,2.4,.76),a);L.position.set(1.52,1.34,-.65),L.castShadow=!0;let I=new M(new U(.58,1.85,.58),a);I.position.set(1.52,3.14,-.65),I.castShadow=!0;let B=new M(new U(.74,.14,.74),h);B.position.set(1.52,4.09,-.65);let j=new M(new U(.92,1.36,.14),p);j.position.set(0,.99,1.51);let S=new M(new U(1.45,.12,.65),d);S.position.set(0,1.8,1.76),S.rotation.x=.22;let H=t(.68,.74,4138516);H.position.set(-1.05,1.09,1.52);let D=t(.68,.74,4138516);D.position.set(1.05,1.09,1.52);let z=t(.64,.64,4138516);z.position.set(0,2.19,1.46),l.add(y,b,_,w,L,I,B,j,S,H,D,z),[-.78,.78].forEach(oe=>{let Z=n(16707722,16096779);Z.position.set(oe,1.39,1.62);let V=new M(new le(.18,.14,.26,8),h);V.position.set(oe*1.15,.44,1.75);let k=new M(new Et(.24,0),Fe(1483594));k.position.set(oe*1.15,.66,1.75),l.add(Z,V,k)})}let c={1:i,2:r,3:o,4:l};return Object.values(c).forEach(a=>{a.visible=!1,a.traverse(h=>{h.isMesh&&s(h,"tent")}),e.add(a)}),i.visible=!0,{group:e,levels:c}}var Wi=[{lv:1,name:"\u5192\u96AA\u5E06\u5E03\u5E33\u7BF7",size:6,wallH:3.8,camD:17.8,targetY:1.45,floorTex:"woodFloor",floorBaseColor:4929057,wallTex:"wallCanvas",trimColor:8740412,showBackWin:!1,showSideWin:!1,showBaseboard:!1},{lv:2,name:"\u96D9\u5C64\u5E06\u5E03\u5927\u5E33\u7BF7",size:7,wallH:4.2,camD:18.6,targetY:1.5,floorTex:"woodFloor",floorBaseColor:6044193,wallTex:"wallCanvas",trimColor:7029286,showBackWin:!0,showSideWin:!1,showBaseboard:!0},{lv:3,name:"\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B",size:8,wallH:4.6,camD:19.5,targetY:1.6,floorTex:"woodFloor",floorBaseColor:6044193,wallTex:"wallWood",trimColor:7029286,showBackWin:!0,showSideWin:!1,showBaseboard:!0},{lv:4,name:"\u77F3\u780C\u838A\u5712\u5B85\u90B8",size:9.5,wallH:5.2,camD:21.2,targetY:1.75,floorTex:"stoneFloor",floorBaseColor:4674921,wallTex:"wallWood",trimColor:4860950,showBackWin:!0,showSideWin:!0,showBaseboard:!0}],Ns=[{id:"bed",name:"\u6696\u85CD\u7761\u888B\u5E8A",icon:"\u{1F6CF}\uFE0F",defaultX:-2.2,defaultZ:-2.2,halfW:.8,halfD:1.1},{id:"rug",name:"\u6696\u6A58\u7DE8\u7E54\u5730\u6BEF",icon:"\u{1F9F6}",defaultX:.5,defaultZ:.5,halfW:1.35,halfD:1.05},{id:"lantern",name:"\u9B54\u6676\u71DF\u71C8\u67B6",icon:"\u{1F3EE}",defaultX:-3,defaultZ:1.8,halfW:.52,halfD:.38},{id:"table",name:"\u539F\u6728\u5C0F\u8336\u51E0",icon:"\u{1FA91}",defaultX:.5,defaultZ:.5,halfW:.72,halfD:.72},{id:"plant",name:"\u7FE0\u7DA0\u76C6\u683D",icon:"\u{1FAB4}",defaultX:2.8,defaultZ:-2.6,halfW:.42,halfD:.42},{id:"trophy",name:"\u9EC3\u91D1\u9B54\u6676",icon:"\u{1F48E}",defaultX:2.8,defaultZ:2.4,halfW:.4,halfD:.4},{id:"hearth",name:"\u77F3\u780C\u6696\u58C1\u7210",icon:"\u{1F525}",defaultX:1,defaultZ:-3.2,halfW:.8,halfD:.45},{id:"chest",name:"\u9435\u7B8D\u5132\u7269\u7BB1",icon:"\u{1F4E6}",defaultX:-3,defaultZ:.2,halfW:.52,halfD:.36}];function vd({scene:s,camera:e,controls:t,canvas:n,store:i,onOpenChest:r,onExit:o}){let l={woodFloor:Xi((K,re)=>{K.fillStyle="#b78352",K.fillRect(0,0,re,re);for(let T=0;T<re;T+=32)K.fillStyle=T/32%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)",K.fillRect(0,T,re,30),K.fillStyle="rgba(65,34,12,0.35)",K.fillRect(0,T+30,re,2),K.fillRect(T*7%180+36,T,2,30)},3,3),stoneFloor:Xi((K,re)=>{K.fillStyle="#64748b",K.fillRect(0,0,re,re);for(let T=0;T<re;T+=64)for(let N=0;N<re;N+=64)K.fillStyle=(N+T)/64%2===0?"#7c8ea3":"#6c7e93",K.fillRect(N+2,T+2,60,60)},3,3),wallWood:Xi((K,re)=>{K.fillStyle="#d9b991",K.fillRect(0,0,re,re);for(let T=0;T<re;T+=32)K.fillStyle=T/32%2===0?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.05)",K.fillRect(T,0,30,re),K.fillStyle="rgba(92,55,25,0.22)",K.fillRect(T+30,0,2,re)},3,1.5),wallCanvas:Xi((K,re)=>{K.fillStyle="#efe2cc",K.fillRect(0,0,re,re),K.strokeStyle="rgba(140,105,65,0.12)";for(let T=0;T<re;T+=16)K.beginPath(),K.moveTo(T,0),K.lineTo(T,re),K.stroke(),K.beginPath(),K.moveTo(0,T),K.lineTo(re,T),K.stroke()},3,2.5),rug:Xi((K,re)=>{K.fillStyle="#ea580c",K.fillRect(0,0,re,re),K.strokeStyle="#fde68a",K.lineWidth=10,K.strokeRect(18,18,re-36,re-36),K.fillStyle="#fed7aa",K.beginPath(),K.moveTo(re/2,48),K.lineTo(re-48,re/2),K.lineTo(re/2,re-48),K.lineTo(48,re/2),K.closePath(),K.fill()},1,1)},c=new Pe;c.visible=!1,s.add(c);let a=Fe(6044193,{roughness:.9}),h=new M(new U(1,.4,1),a);h.position.y=-.2,h.receiveShadow=!0,c.add(h);let u=Fe(16777215,{map:l.woodFloor,roughness:.78}),p=new M(new U(1,.04,1),u);p.position.y=.02,p.receiveShadow=!0,c.add(p);let d=new yr(8,8,6220500,9741240);d.position.y=.045,d.material.transparent=!0,d.material.opacity=.35,d.visible=!1,c.add(d);let f=Fe(16777215,{map:l.wallWood,roughness:.85}),g=new M(new U(1,1,.2),f);g.receiveShadow=!0,g.castShadow=!0;let m=new M(new U(.2,1,1),f);m.receiveShadow=!0,m.castShadow=!0,c.add(g,m);let x=Fe(7029286,{roughness:.85}),y=new M(new U(.26,1,.26),x),v=new M(new U(1,.16,.26),x),E=new M(new U(.26,.16,1),x),b=new M(new U(1,.36,.08),x),_=new M(new U(.08,.36,1),x);c.add(y,v,E,b,_);let w=()=>{let K=new Pe,re=new M(new U(1.8,1.55,.24),x),T=new M(new U(1.48,1.26,.26),Fe(1981023,{emissive:3718648,emissiveIntensity:.45,roughness:.2})),N=new M(new U(1.52,.07,.28),x),Y=new M(new U(.07,1.28,.28),x);return K.add(re,T,N,Y),K},L=w(),I=w();I.rotation.y=Math.PI/2,c.add(L,I);let B=new Pe,j=new Ht({color:16498468,side:Bn}),S=new M(new sn(1,.08),j);S.rotation.x=-Math.PI/2;let H=new M(new sn(1,.08),j);H.rotation.x=-Math.PI/2;let D=new M(new sn(.08,1),j);D.rotation.x=-Math.PI/2;let z=new M(new sn(.08,1),j);z.rotation.x=-Math.PI/2,B.add(S,H,D,z),B.position.y=.065,B.visible=!1,c.add(B);let oe=[];function Z(K){let re=new Pe,T=Fe(9263922,{roughness:.85}),N=Fe(5387035,{roughness:.88}),Y=Fe(4674921,{roughness:.35,metalness:.8}),de=Fe(16498468,{roughness:.25,metalness:.78}),ue=Fe(16710127,{roughness:.92});if(K==="bed"){[[-.7,-.98],[.7,-.98],[-.7,.98],[.7,.98]].forEach(([qe,dt])=>{let At=dt<0,et=new M(new le(.055,.065,At?.96:.56,8),N);et.position.set(qe,At?.48:.28,dt),et.castShadow=!0;let _t=new M(new Ke(.07,8,8),T);_t.position.set(qe,At?.98:.58,dt),re.add(et,_t)});let Ee=new M(new U(1.44,.18,1.98),N);Ee.position.y=.22,Ee.castShadow=!0;let Ae=new M(new U(1.44,.1,.08),N);Ae.position.set(0,.84,-.98);for(let qe=-.45;qe<=.46;qe+=.225){let dt=new M(new U(.07,.46,.04),T);dt.position.set(qe,.58,-.98),re.add(dt)}let Ce=new M(new U(1.44,.22,.07),N);Ce.position.set(0,.4,.98);let Ge=new M(new U(1.34,.18,1.88),Fe(16317180,{roughness:.9}));Ge.position.y=.38;let Ne=new M(new U(1.4,.2,1.24),Fe(165063,{roughness:.85}));Ne.position.set(0,.4,.34),Ne.castShadow=!0;let ke=new M(new U(1.42,.06,.22),Fe(12248829,{roughness:.88}));ke.position.set(0,.49,-.2);let De=new M(new U(.56,.13,.36),ue);De.position.set(-.34,.52,-.7),De.rotation.x=.16;let $e=De.clone();$e.position.x=.34,re.add(Ee,Ae,Ce,Ge,Ne,ke,De,$e)}else if(K==="rug"){let Ee=new M(new U(2.56,.03,1.96),Fe(16777215,{map:l.rug,roughness:.95}));Ee.position.y=.045,Ee.receiveShadow=!0,re.add(Ee);for(let Ae=-.84;Ae<=.86;Ae+=.18)[-1.33,1.33].forEach(Ce=>{let Ge=new M(new le(.015,.015,.11,6),ue);Ge.rotation.z=Math.PI/2,Ge.position.set(Ce,.04,Ae),re.add(Ge)})}else if(K==="lantern"){let Ee=new M(new le(.24,.3,.1,8),N);Ee.position.y=.05;let Ae=new M(new le(.14,.2,.1,8),Y);Ae.position.y=.14;let Ce=new M(new le(.04,.055,1.72,10),Y);Ce.position.y=1,Ce.castShadow=!0;let Ge=new M(new U(.46,.05,.05),Y);Ge.position.set(.2,1.82,0);let Ne=new M(new U(.26,.035,.035),Y);Ne.position.set(.12,1.7,0),Ne.rotation.z=.72;let ke=new M(new le(.015,.015,.14,6),Y);ke.position.set(.38,1.74,0);let De=new M(new ot(.18,.12,6),Y);De.position.set(.38,1.66,0);let $e=new M(new le(.14,.12,.05,6),Y);$e.position.set(.38,1.34,0);let qe=new M(new Nt(.12,0),Fe(6220500,{emissive:1357990,emissiveIntensity:1.8,roughness:.15}));qe.position.set(.38,1.5,0),re.add(Ee,Ae,Ce,Ge,Ne,ke,De,$e,qe),oe.push({type:"spin",mesh:qe})}else if(K==="table"){let Ee=new M(new le(.68,.65,.08,24),T);Ee.position.y=.62,Ee.castShadow=!0,Ee.receiveShadow=!0;let Ae=new M(new le(.55,.55,.06,20),N);Ae.position.y=.56;let Ce=new M(new le(.09,.13,.48,12),N);Ce.position.y=.32,Ce.castShadow=!0;for(let dt=0;dt<4;dt++){let At=dt/4*Math.PI*2+Math.PI/4,et=new M(new U(.09,.07,.34),N);et.position.set(Math.cos(At)*.2,.04,Math.sin(At)*.2),et.rotation.y=-At+Math.PI/2,re.add(et)}let Ge=new M(new le(.11,.08,.02,12),ue);Ge.position.set(.22,.67,.14);let Ne=new M(new le(.07,.06,.12,10),Fe(3718648));Ne.position.set(.22,.73,.14);let ke=new M(new U(.32,.05,.22),Fe(11817737));ke.position.set(-.2,.685,-.08),ke.rotation.y=.35;let De=new M(new U(.28,.04,.2),Fe(1920728));De.position.set(-.18,.73,-.06),De.rotation.y=.18;let $e=new M(new le(.035,.04,.12,8),ue);$e.position.set(.05,.72,-.22);let qe=new M(new ot(.022,.06,6),new Ht({color:16498468}));qe.position.set(.05,.8,-.22),re.add(Ee,Ae,Ce,Ge,Ne,ke,De,$e,qe)}else if(K==="plant"){let Ee=new M(new le(.27,.19,.34,14),Fe(11817737,{roughness:.78}));Ee.position.y=.17,Ee.castShadow=!0;let Ae=new M(new le(.3,.28,.07,14),Fe(12730636,{roughness:.75}));Ae.position.y=.35;let Ce=new M(new le(.25,.25,.04,12),Fe(4137748,{roughness:.95}));Ce.position.y=.36;let Ge=new M(new le(.035,.045,.28,8),Fe(5078031));Ge.position.y=.48,re.add(Ee,Ae,Ce,Ge);for(let Ne=0;Ne<8;Ne++){let ke=Ne/8*Math.PI*2,De=new M(new Ke(.16,8,6),Fe(Ne%2===0?2278750:1483594,{roughness:.75}));De.scale.set(.75,.22,1.75),De.position.set(Math.cos(ke)*.2,.56+Ne%2*.12,Math.sin(ke)*.2),De.rotation.y=-ke+Math.PI/2,De.rotation.x=Ne%2===0?.45:.25,De.castShadow=!0,re.add(De)}}else if(K==="trophy"){let Ee=new M(new le(.32,.36,.12,8),Fe(3359061));Ee.position.y=.06;let Ae=new M(new le(.24,.28,.5,8),Fe(4674921));Ae.position.y=.36,Ae.castShadow=!0;let Ce=new M(new le(.3,.26,.08,8),de);Ce.position.y=.64;let Ge=new M(new U(.22,.12,.03),de);Ge.position.set(0,.36,.26);let Ne=new M(new Nt(.24,0),Fe(16436245,{emissive:16096779,emissiveIntensity:1.25,metalness:.4,roughness:.15}));Ne.position.y=.96,re.add(Ee,Ae,Ce,Ge,Ne),oe.push({type:"spin",mesh:Ne})}else if(K==="hearth"){let Ee=Fe(6583435,{roughness:.92,flatShading:!0}),Ae=Fe(4674921,{roughness:.94,flatShading:!0}),Ce=new M(new U(1.66,.12,.92),Ae);Ce.position.set(0,.06,.06),Ce.receiveShadow=!0;let Ge=new M(new U(1.48,1.18,.7),Ee);Ge.position.y=.68,Ge.castShadow=!0;let Ne=new M(new U(1.64,.12,.8),N);Ne.position.set(0,1.32,.02),Ne.castShadow=!0;let ke=new M(new le(.34,.52,2,4),Ee);ke.rotation.y=Math.PI/4,ke.position.y=2.34,ke.castShadow=!0;let De=new M(new U(.84,.62,.26),Fe(988970));De.position.set(0,.44,.26);let $e=new M(new le(.06,.06,.56,8),N);$e.rotation.z=Math.PI/2,$e.position.set(0,.18,.3);let qe=new M(new ot(.22,.44,7),new Ht({color:16747039}));qe.position.set(0,.4,.32),[-.52,.52].forEach(At=>{let et=new M(new le(.03,.05,.14,8),de);et.position.set(At,1.45,.1),re.add(et)});let dt=new M(new U(.36,.28,.04),N);dt.position.set(0,1.54,.12),re.add(Ce,Ge,Ne,ke,De,$e,qe,dt),oe.push({type:"flame",mesh:qe})}else if(K==="chest"){[[-.42,-.24],[.42,-.24],[-.42,.24],[.42,.24]].forEach(([De,$e])=>{let qe=new M(new U(.11,.08,.11),Y);qe.position.set(De,.04,$e),re.add(qe)});let Ee=new M(new U(.92,.42,.58),N);Ee.position.y=.27,Ee.castShadow=!0,Ee.receiveShadow=!0;let Ae=new M(new U(.94,.04,.6),T);Ae.position.y=.27;let Ce=new M(new le(.29,.29,.92,16,1,!1,0,Math.PI),T);Ce.rotation.z=Math.PI/2,Ce.position.y=.48,Ce.castShadow=!0,[-.27,.27].forEach(De=>{let $e=new M(new U(.075,.44,.61),Y);$e.position.set(De,.28,0);let qe=new M(new le(.302,.302,.075,16,1,!1,0,Math.PI),Y);qe.rotation.z=Math.PI/2,qe.position.set(De,.48,0);let dt=new M(new Ke(.018,6,6),de);dt.position.set(De,.32,.31);let At=dt.clone();At.position.z=-.31,re.add($e,qe,dt,At)}),[-.47,.47].forEach(De=>{let $e=new M(new U(.03,.14,.14),Y);$e.position.set(De,.3,0);let qe=new M(new dn(.065,.014,6,12),de);qe.rotation.y=Math.PI/2,qe.position.set(De+(De<0?-.02:.02),.26,0),re.add($e,qe)});let Ge=new M(new U(.95,.055,.61),Y);Ge.position.y=.48;let Ne=new M(new U(.14,.18,.04),de);Ne.position.set(0,.45,.31);let ke=new M(new U(.03,.06,.02),Fe(988970));ke.position.set(0,.43,.33),re.add(Ee,Ae,Ce,Ge,Ne,ke)}return re}let V=0,k=Wi[0].size,F=Wi[0].wallH,q=k/2,pe=!1,R=null,C=null,W=new Map;function ae(K){let re=W.get(K);if(re&&re.customFurnId){let T=Sn.find(Y=>Y.id===re.customFurnId),N=Us[re.customFurnId]||{halfW:.6,halfD:.6};return T?{id:T.id,name:T.name,icon:T.icon,halfW:N.halfW,halfD:N.halfD}:null}return Ns.find(T=>T.id===K)||null}function G(K,re=0){let T=ae(K);if(!T)return{hw:.6,hd:.6};let N=Math.abs(Math.cos(re)),Y=Math.abs(Math.sin(re));return{hw:T.halfW*N+T.halfD*Y,hd:T.halfW*Y+T.halfD*N}}function se(K,re,T,N,Y=!1){let{hw:de,hd:ue}=G(K,re),Ae=Wi[V].showBaseboard?.08:.04,Ce=-q+Ae+de,Ge=q-.04-de,Ne=-q+Ae+ue,ke=q-.04-ue,De=Y?Math.round(T*2)/2:T,$e=Y?Math.round(N*2)/2:N;return{x:Mt.clamp(De,Ce,Ge),z:Mt.clamp($e,Ne,ke)}}let X="";function $(){let K={},re=[];W.forEach((N,Y)=>{let de={x:Math.round(N.group.position.x*1e3)/1e3,z:Math.round(N.group.position.z*1e3)/1e3,rotRad:Math.round((Number(N.rotRad)||0)*1e4)/1e4};N.customFurnId?re.push({uid:Y,furnId:N.customFurnId,...de}):K[Y]=de});let T={placed:K,customPlaced:re,themeIdx:C};X=JSON.stringify(T),i.saveTentLayout(T)}function ne(){if(!R||!W.has(R)){B.visible=!1;return}let K=W.get(R),{hw:re,hd:T}=G(R,K.rotRad),N=re*2,Y=T*2;S.scale.set(N+.08,1,1),S.position.set(0,0,-T),H.scale.set(N+.08,1,1),H.position.set(0,0,T),D.scale.set(1,Y+.08,1),D.position.set(-re,0,0),z.scale.set(1,Y+.08,1),z.position.set(re,0,0),B.position.set(K.group.position.x,.065,K.group.position.z),B.visible=!0}let fe=document.getElementById("tentFurnCatalog"),te=document.getElementById("tentSelBar"),A=document.getElementById("tentSelTitle"),he=document.getElementById("tentLevelBadge"),Q=document.getElementById("btnRotateFloat"),ee=document.getElementById("tentRotSlider"),ge=document.getElementById("tentRotDeg");function we(){if(!R||!W.has(R))return;let K=W.get(R),re=(Math.round((Number(K.rotRad)||0)*180/Math.PI)%360+360)%360;ee&&document.activeElement!==ee&&(ee.value=String(re)),ge&&(ge.textContent=`${re}\xB0`)}function Te(){if(fe){let K=Ns.map(N=>{let Y=W.has(N.id),de=R===N.id;return`<button type="button" class="tent-furn-chip ${Y?"placed":""} ${de?"selected":""}" data-fid="${N.id}"><span>${N.icon}</span><small>${N.name}</small></button>`}).join(""),re=i.camp?.bag||{},T=Sn.filter(N=>(re[N.id]||0)>0).map(N=>`<button type="button" class="tent-furn-chip" data-cfurn="${N.id}"><span>${N.icon}</span><small>${N.name} \xD7${re[N.id]}</small></button>`).join("");fe.innerHTML=K+T,fe.querySelectorAll("[data-fid]").forEach(N=>{N.onclick=()=>He(N.dataset.fid)}),fe.querySelectorAll("[data-cfurn]").forEach(N=>{N.onclick=()=>Xe(N.dataset.cfurn)})}if(te)if(R&&W.has(R)){let K=ae(R);te.classList.add("show"),A&&(A.textContent=K?`${K.icon} ${K.name}`:"\u5BB6\u5177"),we()}else te.classList.remove("show")}function Le(K){R=K,d.visible=!!K,ne(),Te()}function Xe(K){let re=Sn.find(de=>de.id===K);if(!re)return;if(i.getTotalItemCount(K)<=0){i.toast(`\u80CC\u5305\u6C92\u6709\u300C${re.name}\u300D`);return}i.consumeItem(K,1);let T=`cfurn_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,N=Vi(K);N.traverse(de=>{de.isMesh&&(de.userData.furnId=T)}),c.add(N),W.set(T,{group:N,rotRad:0,customFurnId:K});let Y=se(T,0,0,0,!1);N.position.set(Y.x,0,Y.z),Le(T),$(),i.toast(`\u5DF2\u64FA\u653E\u300C${re.name}\u300D`)}function He(K){let re=Ns.find(T=>T.id===K);if(re)if(W.has(K))Le(K),i.toast(`\u5DF2\u9078\u53D6\u300C${re.name}\u300D\uFF0C\u518D\u6309\u4F4F\u50A2\u4FF1\u5373\u53EF\u62D6\u79FB`);else{let T=Z(K),N=se(K,0,re.defaultX,re.defaultZ,!1);T.position.set(N.x,0,N.z),T.traverse(Y=>{Y.isMesh&&(Y.userData.furnId=K)}),c.add(T),W.set(K,{group:T,rotRad:0}),Le(K),$(),i.toast(`\u5DF2\u64FA\u653E\u300C${re.name}\u300D`)}}function J(){W.forEach(re=>c.remove(re.group)),W.clear();let K=i.camp.tentLayout||null;X=JSON.stringify(K),K&&K.placed&&typeof K.placed=="object"?(C=typeof K.themeIdx=="number"?K.themeIdx:null,Object.entries(K.placed).forEach(([re,T])=>{if(!Ns.some(ue=>ue.id===re))return;let N=Z(re),Y=Number.isFinite(Number(T.rotRad))?Number(T.rotRad):(Number(T.rotIdx)||0)*(Math.PI/2),de=se(re,Y,Number(T.x)||0,Number(T.z)||0,!1);N.position.set(de.x,0,de.z),N.rotation.y=Y,N.traverse(ue=>{ue.isMesh&&(ue.userData.furnId=re)}),c.add(N),W.set(re,{group:N,rotRad:Y})}),Array.isArray(K.customPlaced)&&K.customPlaced.forEach(re=>{if(!(!re||!re.uid||!Sn.some(T=>T.id===re.furnId)))try{let T=Vi(re.furnId),N=Number(re.rotRad)||0;T.traverse(de=>{de.isMesh&&(de.userData.furnId=re.uid)}),c.add(T),W.set(re.uid,{group:T,rotRad:N,customFurnId:re.furnId});let Y=se(re.uid,N,Number(re.x)||0,Number(re.z)||0,!1);T.position.set(Y.x,0,Y.z),T.rotation.y=N}catch(T){console.warn("Failed to restore custom tent furniture:",re,T)}})):(C=null,["rug","bed","table","lantern","plant","chest"].forEach(re=>{let T=Ns.find(de=>de.id===re),N=Z(re),Y=se(re,0,T.defaultX,T.defaultZ,!1);N.position.set(Y.x,0,Y.z),N.traverse(de=>{de.isMesh&&(de.userData.furnId=re)}),c.add(N),W.set(re,{group:N,rotRad:0})})),Te()}function xe(){let K=Wi[V],T=window.innerWidth/Math.max(1,window.innerHeight)<1?K.camD:K.camD*.76;t.target.set(0,K.targetY,0),e.position.set(T*.58,K.targetY+T*.58,T*.58),t.minDistance=8,t.maxDistance=30,t.minPolarAngle=Math.PI*.16,t.maxPolarAngle=Math.PI*.44,t.minAzimuthAngle=Math.PI*.06,t.maxAzimuthAngle=Math.PI*.44,t.enablePan=!1,t.update()}function Ie(K){K===0?(u.map=l.woodFloor,f.map=l.wallWood):K===1?(u.map=l.woodFloor,f.map=l.wallCanvas):(u.map=l.stoneFloor,f.map=l.wallWood),u.map.repeat.set(k/2.6,k/2.6),f.map.repeat.set(k/2.6,F/3),u.needsUpdate=!0,f.needsUpdate=!0}let ye=-1;function _e(K){let re=Math.max(0,Math.min(Wi.length-1,(K||1)-1));if(re===ye)return;ye=re,V=re;let T=Wi[re];k=T.size,F=T.wallH,q=k/2,h.scale.set(k+.4,1,k+.4),a.color.setHex(T.floorBaseColor),p.scale.set(k,1,k),u.map=l[T.floorTex],u.map.repeat.set(k/2.6,k/2.6),u.needsUpdate=!0,g.scale.set(k+.2,F,1),g.position.set(0,F/2,-q-.1),m.scale.set(1,F,k+.2),m.position.set(-q-.1,F/2,0),f.map=l[T.wallTex],f.map.repeat.set(k/2.6,F/3),f.needsUpdate=!0,C!==null&&Ie(C),x.color.setHex(T.trimColor),y.scale.set(1,F+.12,1),y.position.set(-q-.09,F/2+.04,-q-.09),v.scale.set(k+.28,1,1),v.position.set(0,F+.04,-q-.1),E.scale.set(1,1,k+.28),E.position.set(-q-.1,F+.04,0),b.visible=T.showBaseboard,_.visible=T.showBaseboard,b.scale.set(k,1,1),b.position.set(0,.2,-q+.02),_.scale.set(1,1,k),_.position.set(-q+.02,.2,0),L.visible=T.showBackWin,T.showBackWin&&L.position.set(-1,2.6,-q-.09),I.visible=T.showSideWin,T.showSideWin&&I.position.set(-q-.09,2.6,.8);let N=d.visible;c.remove(d),d=new yr(k,Math.round(k),6220500,9741240),d.position.y=.045,d.material.transparent=!0,d.material.opacity=.35,d.visible=N,c.add(d),W.forEach((Y,de)=>{let ue=se(de,Y.rotRad,Y.group.position.x,Y.group.position.z,!1);Y.group.position.set(ue.x,0,ue.z)}),ne(),he&&(he.textContent=`\u26FA Lv.${T.lv} ${T.name} (${T.size}\xD7${T.size})`)}let be=new Cs,gt=new ve,lt=new Jt(new P(0,1,0),-.04),O=new P,Se=new P,Oe=null,Ve=null,ie=!1,nt=K=>{gt.x=K.clientX/window.innerWidth*2-1,gt.y=-(K.clientY/window.innerHeight)*2+1,be.setFromCamera(gt,e)},st=()=>{let K=[];return W.forEach(re=>re.group.traverse(T=>{T.isMesh&&K.push(T)})),K};n.addEventListener("pointerdown",K=>{if(pe&&(Oe={x:K.clientX,y:K.clientY},ie=!1,R&&W.has(R))){nt(K);let re=be.intersectObjects(st(),!1);if(re.length>0&&re[0].object.userData.furnId===R){Ve=R,t.enabled=!1;let T=W.get(Ve);be.ray.intersectPlane(lt,O)?Se.set(T.group.position.x-O.x,0,T.group.position.z-O.z):Se.set(0,0,0);try{n.setPointerCapture(K.pointerId)}catch{}K.stopPropagation()}}},{capture:!0}),n.addEventListener("pointermove",K=>{if(!(!pe||!Ve||!W.has(Ve))&&(nt(K),be.ray.intersectPlane(lt,O))){let re=W.get(Ve),T=se(Ve,re.rotRad,O.x+Se.x,O.z+Se.z,!0);(re.group.position.x!==T.x||re.group.position.z!==T.z)&&(re.group.position.set(T.x,0,T.z),B.position.set(T.x,.065,T.z),ie=!0)}});let ut=K=>{if(!pe)return;if(Ve){Ve=null,t.enabled=!0;try{n.releasePointerCapture(K.pointerId)}catch{}ie&&($(),i.toast("\u5DF2\u79FB\u52D5\u4F4D\u7F6E")),Oe=null;return}if(!Oe||Math.hypot(K.clientX-Oe.x,K.clientY-Oe.y)>8){Oe=null;return}Oe=null,nt(K);let re=be.intersectObjects(st(),!1);if(re.length>0&&re[0].object.userData.furnId){let T=re[0].object.userData.furnId;if(T!==R){let N=ae(T);Le(T),N&&i.toast(`\u5DF2\u9078\u53D6\u300C${N.name}\u300D\uFF0C\u518D\u6309\u4F4F\u50A2\u4FF1\u5373\u53EF\u62D6\u79FB`)}}else R&&Le(null)};n.addEventListener("pointerup",ut),n.addEventListener("pointercancel",()=>{Ve&&(Ve=null,t.enabled=!0),Oe=null});let on=(K,re=!0)=>{if(!R||!W.has(R))return;let T=W.get(R),N=(Math.round(Number(K)||0)%360+360)%360;T.rotRad=N*(Math.PI/180),T.group.rotation.y=T.rotRad;let Y=se(R,T.rotRad,T.group.position.x,T.group.position.z,!1);T.group.position.set(Y.x,0,Y.z),ne(),ee&&document.activeElement!==ee&&(ee.value=String(N)),ge&&(ge.textContent=`${N}\xB0`),re&&$()},en=0,St=K=>{K&&(K.stopPropagation(),K.preventDefault());let re=Date.now();if(re-en<140||(en=re,!R||!W.has(R)))return;let T=W.get(R),N=Math.round((Number(T.rotRad)||0)*180/Math.PI);on(N+15,!0)};ee&&(ee.addEventListener("pointerdown",K=>K.stopPropagation()),ee.addEventListener("input",()=>on(ee.value,!1)),ee.addEventListener("change",()=>on(ee.value,!0))),Q&&(Q.addEventListener("pointerdown",K=>K.stopPropagation()),Q.addEventListener("pointerup",St),Q.onclick=St);let Rt=document.getElementById("btnTentRotateBar");Rt&&(Rt.addEventListener("pointerdown",K=>K.stopPropagation()),Rt.onclick=St);let kn=document.getElementById("btnTentStore");kn&&(kn.onclick=()=>{if(!R||!W.has(R))return;let K=W.get(R);c.remove(K.group),W.delete(R),K.customFurnId&&i.addItem("bag",K.customFurnId,1),i.toast("\u{1F4E6} \u5DF2\u5C07\u50A2\u4FF1\u6536\u56DE\u5132\u85CF\u5BA4"),Le(null),$()});let un=document.getElementById("btnTentDone");un&&(un.onclick=()=>Le(null));let vn=document.getElementById("btnTentResetCam");vn&&(vn.onclick=()=>xe());let Rn=document.getElementById("btnTentTheme");Rn&&(Rn.onclick=()=>{C=((C??0)+1)%3,Ie(C),$(),i.toast(["\u4E3B\u984C\uFF1A\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B","\u4E3B\u984C\uFF1A\u7D93\u5178\u7C73\u767D\u5E06\u5E03\u5E33\u7BF7","\u4E3B\u984C\uFF1A\u5192\u96AA\u77F3\u78DA\u5730\u677F"][C])});let An=document.getElementById("btnExitTent");An&&(An.onclick=()=>{Le(null),o&&o()});let Gs=document.getElementById("btnTentChest");Gs&&(Gs.onclick=()=>r&&r()),_e(i.getTentLevel()),J();let qi=new P,Mi=-9999,Os=-9999;function bi(){if(Ve)return;_e(i.getTentLevel()),JSON.stringify(i.camp.tentLayout||null)!==X&&(J(),Ie(C!==null?C:Wi[V].theme))}return{tentGroup:c,applyLevel:_e,resetCamera:xe,syncFromState:bi,getBuiltInCatalogStatus(){return Ns.map(K=>({id:K.id,name:K.name,icon:K.icon,placed:W.has(K.id)}))},togglePlaceFurniture:He,placeCraftFurnitureInTent:Xe,setActive(K){pe=K,c.visible=K,document.body.classList.toggle("in-tent",K);let re=document.getElementById("tentDecorOverlay");re&&re.classList.toggle("show",K);let T=document.querySelector(".top-hud");T&&(T.style.display=K?"none":"");let N=document.querySelector(".control-hint");if(N&&(N.style.display=K?"none":""),K){let Y=document.getElementById("campBuildOverlay");Y&&Y.classList.remove("show"),document.body.classList.remove("in-build"),_e(i.getTentLevel()),bi(),xe()}else Le(null),t.enablePan=!0,Q&&Q.classList.remove("show")},update(K,re){if(pe&&(oe.forEach(T=>{T.type==="spin"&&(T.mesh.rotation.y+=K*1.4),T.type==="flame"&&T.mesh.scale.set(1,.85+Math.sin(re*10)*.2,1)}),Q))if(R&&W.has(R)&&!Ve){let T=W.get(R);qi.set(T.group.position.x,.06,T.group.position.z).project(e);let N=Math.round((qi.x*.5+.5)*window.innerWidth),Y=Math.round((-qi.y*.5+.5)*window.innerHeight+42);(Math.abs(N-Mi)>=1||Math.abs(Y-Os)>=1)&&(Mi=N,Os=Y,Q.style.left=`${N}px`,Q.style.top=`${Y}px`),Q.classList.add("show")}else Q.classList.remove("show")}}}var yi=[{id:"tent",label:"\u26FA \u5192\u96AA\u5E33\u7BF7",pos:new P(1.2,0,-11),labelY:2.8},{id:"farm",label:"\u{1F331} \u6236\u5916\u8FB2\u5730",pos:new P(-2.4,0,-1.8),labelY:3.3},{id:"forest",label:"\u{1F332} \u5CF6\u5DBC\u6797\u5834",pos:new P(6.6,0,5.2),labelY:2.8},{id:"campfire",label:"\u{1F525} \u71DF\u706B\uFF06\u6599\u7406",pos:new P(3.4,0,-7.2),labelY:2.2},{id:"animals",label:"\u{1F95A} \u5B75\u86CB\u8207\u7267\u5834",pos:new P(-2.4,0,5.2),labelY:.7},{id:"merchant",label:"\u2693 \u78BC\u982D\u5546\u5E97",pos:new P(-2.8,0,-12.8),labelY:2.3},{id:"airship",label:"\u{1F388} \u98DB\u8247\u78BC\u982D",pos:new P(7.5,.2,-1.6),labelY:2.9}];function Qp(s){s&&s.traverse(e=>{e.geometry&&typeof e.geometry.dispose=="function"&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(n=>{n&&(e.isSprite&&n.map&&typeof n.map.dispose=="function"&&n.map.dispose(),typeof n.dispose=="function"&&n.dispose())})})}function Qn(s){if(s)for(;s.children.length;){let e=s.children[0];s.remove(e),Qp(e)}}function zt(s,e,t=1,n=1){let i=document.createElement("canvas");i.width=s,i.height=s;let r=i.getContext("2d");e(r,s);let o=new fi(i);return o.wrapS=ui,o.wrapT=ui,o.repeat.set(t,n),o.colorSpace=vt,o.needsUpdate=!0,o}var ze=(()=>{let s=(E,b,_,w,L,I)=>{let B=E.createRadialGradient(b,_,0,b,_,w);B.addColorStop(0,L),B.addColorStop(1,I),E.fillStyle=B,E.beginPath(),E.arc(b,_,w,0,Math.PI*2),E.fill()},e=(E,b,_,w,L,I,B)=>{let j=[0],S=[0];_-L<0&&j.push(b),_+L>b&&j.push(-b),w-L<0&&S.push(b),w+L>b&&S.push(-b);for(let H of j)for(let D of S)s(E,_+H,w+D,L,I,B)},t=zt(1024,(E,b)=>{E.fillStyle="#3f8258",E.fillRect(0,0,b,b);for(let _=0;_<140;_++){let w=(Math.sin(_*12.9898)*43758.5453%1+1)%1*b,L=(Math.sin(_*78.233)*19283.13%1+1)%1*b,I=48+_%64;e(E,b,w,L,I,_%2===0?"rgba(92,168,112,0.18)":"rgba(38,88,56,0.16)","rgba(63,130,88,0)")}for(let _=0;_<520;_++){let w=(Math.sin(_*45.1)*9182.3%1+1)%1*b,L=(Math.sin(_*91.7)*3719.7%1+1)%1*b,I=6+_%10;e(E,b,w,L,I,_%3===0?"rgba(167,243,208,0.14)":"rgba(74,158,104,0.16)","rgba(63,130,88,0)")}E.lineCap="round";for(let _=0;_<900;_++){let w=(Math.sin(_*27.3+.7)*51823.7%1+1)%1*b,L=(Math.sin(_*63.9+1.9)*29173.3%1+1)%1*b,I=7+_%9,B=((Math.sin(_*11.1)+1)*.5-.5)*6,j=_%3===0?"rgba(134,239,172,0.22)":_%2===0?"rgba(52,120,76,0.25)":"rgba(92,175,118,0.22)",S=[0],H=[0];w-I<0&&S.push(b),w+I>b&&S.push(-b),L-I<0&&H.push(b),L+I>b&&H.push(-b),E.strokeStyle=j,E.lineWidth=1.6+_%2*.8;for(let D of S)for(let z of H)E.beginPath(),E.moveTo(w+D,L+z),E.lineTo(w+D+B,L+z-I),E.stroke()}},4,4);t.anisotropy=4;let n=zt(256,(E,b)=>{E.fillStyle="#cfd8e3",E.fillRect(0,0,b,b);for(let _=0;_<80;_++){let w=(Math.sin(_*19.7)*24182.3%1+1)%1*b,L=(Math.sin(_*53.3)*17192.7%1+1)%1*b,I=16+_%28;s(E,w,L,I,_%2===0?"rgba(100,116,139,0.22)":"rgba(248,250,252,0.24)","rgba(207,216,227,0)")}for(let _=0;_<140;_++){let w=(Math.sin(_*31.3)*11923.1%1+1)%1*b,L=(Math.sin(_*67.1)*28192.7%1+1)%1*b;s(E,w,L,4+_%5,"rgba(255,255,255,0.16)","rgba(255,255,255,0)")}},2,2),i=zt(256,(E,b)=>{E.fillStyle="#9b6d43",E.fillRect(0,0,b,b);let _=32;for(let w=0;w<b/_;w++){let L=w*_,I=E.createLinearGradient(0,L,0,L+_);I.addColorStop(0,"rgba(69,26,3,0.16)"),I.addColorStop(.15,w%2===0?"rgba(255,235,205,0.07)":"rgba(69,26,3,0.04)"),I.addColorStop(.85,"rgba(0,0,0,0)"),I.addColorStop(1,"rgba(45,20,6,0.26)"),E.fillStyle=I,E.fillRect(0,L,b,_);for(let B=0;B<10;B++)s(E,(B*37+w*23)%b,L+8+B*7%16,14,"rgba(69,26,3,0.08)","rgba(69,26,3,0)")}},1,1),r=zt(256,(E,b)=>{let w=b/8;for(let L=0;L<8;L++){let I=E.createLinearGradient(L*w,0,(L+1)*w,0),B=L%2===0?"#dc2626":"#fef3c7",j=L%2===0?"#b91c1c":"#fde68a";I.addColorStop(0,j),I.addColorStop(.5,B),I.addColorStop(1,j),E.fillStyle=I,E.fillRect(L*w,0,w+1,b)}},1,1),o=zt(128,(E,b)=>{E.fillStyle="#ffffff",E.fillRect(0,0,b,b);for(let _=0;_<b;_+=20){let w=E.createLinearGradient(0,_,0,_+20);w.addColorStop(0,"rgba(0,0,0,0.14)"),w.addColorStop(.5,"rgba(0,0,0,0)"),w.addColorStop(1,"rgba(0,0,0,0.14)"),E.fillStyle=w,E.fillRect(0,_,b,20)}for(let _=0;_<40;_++)s(E,_*37%b,_*53%b,6,"rgba(0,0,0,0.08)","rgba(0,0,0,0)")},1,1),l=zt(256,(E,b)=>{let _=E.createLinearGradient(0,0,0,b);_.addColorStop(0,"#d6c5b8"),_.addColorStop(.6,"#c2ac9b"),_.addColorStop(1,"#a68e7c"),E.fillStyle=_,E.fillRect(0,0,b,b);for(let w=0;w<b;w+=64)E.fillStyle="rgba(80,60,45,0.12)",E.fillRect(w,0,2,b);for(let w=0;w<40;w++)s(E,w*41%b,w*67%b,18,"rgba(255,248,242,0.1)","rgba(255,248,242,0)")},1,1),c=zt(128,(E,b)=>{E.fillStyle="#ffffff",E.fillRect(0,0,b,b);for(let _=0;_<55;_++){let w=(Math.sin(_*19.1)*19283.7%1+1)%1*b,L=(Math.sin(_*47.7)*43758.5%1+1)%1*b;s(E,w,L,14,_%2===0?"rgba(0,0,0,0.06)":"rgba(255,255,255,0.18)","rgba(255,255,255,0)")}},1,1),a=zt(128,(E,b)=>{E.fillStyle="#ffffff",E.fillRect(0,0,b,b);for(let _=0;_<65;_++){let w=(Math.sin(_*23.1)*19283.7%1+1)%1*b,L=(Math.sin(_*61.7)*43758.5%1+1)%1*b;s(E,w,L,12,_%2===0?"rgba(0,0,0,0.07)":"rgba(255,255,255,0.14)","rgba(255,255,255,0)")}},1,1),h=zt(128,(E,b)=>{E.fillStyle="#f8fafc",E.fillRect(0,0,b,b),[[26,30,22],[90,38,24],[54,88,25],[108,98,17]].forEach(([w,L,I])=>{s(E,w,L,I,"rgba(30,41,59,0.94)","rgba(30,41,59,0)")})},1,1),u=zt(128,(E,b)=>{E.clearRect(0,0,b,b);let _=E.createRadialGradient(b*.5,b*.72,4,b*.5,b*.52,b*.48);_.addColorStop(0,"rgba(255,255,235,1)"),_.addColorStop(.32,"rgba(253,224,71,0.92)"),_.addColorStop(.62,"rgba(249,115,22,0.58)"),_.addColorStop(.88,"rgba(239,68,68,0.14)"),_.addColorStop(1,"rgba(239,68,68,0)"),E.fillStyle=_,E.fillRect(0,0,b,b)},1,1),p=zt(128,(E,b)=>{E.fillStyle="#6d3b1a",E.fillRect(0,0,b,b);for(let _=0;_<b;_+=12){let w=E.createLinearGradient(_,0,_+12,0);w.addColorStop(0,"rgba(30,15,5,0.22)"),w.addColorStop(.5,"rgba(180,110,60,0.12)"),w.addColorStop(1,"rgba(30,15,5,0.22)"),E.fillStyle=w,E.fillRect(_,0,12,b)}},1,1),d=zt(128,(E,b)=>{E.fillStyle="#ffffff",E.fillRect(0,0,b,b);for(let _=0;_<70;_++){let w=(Math.sin(_*15.7)*29182.3%1+1)%1*b,L=(Math.sin(_*49.3)*18293.7%1+1)%1*b;s(E,w,L,16,_%2===0?"rgba(20,83,45,0.2)":"rgba(134,239,172,0.18)","rgba(255,255,255,0)")}},1,1),f=zt(128,(E,b)=>{let _=E.createLinearGradient(0,0,b,b);_.addColorStop(0,"#d4dce6"),_.addColorStop(.5,"#eef2f6"),_.addColorStop(1,"#bfc9d6"),E.fillStyle=_,E.fillRect(0,0,b,b);for(let w=0;w<b;w+=2)E.fillStyle=w%4===0?"rgba(255,255,255,0.12)":"rgba(30,41,59,0.07)",E.fillRect(0,w,b,1)},1,1),g=zt(128,(E,b)=>{let _=E.createLinearGradient(0,0,0,b);_.addColorStop(0,"#ffffff"),_.addColorStop(1,"#e2e8f0"),E.fillStyle=_,E.fillRect(0,0,b,b);for(let w=0;w<160;w++){let L=(Math.sin(w*31.7)*19283.7%1+1)%1*b,I=(Math.sin(w*73.1)*43758.5%1+1)%1*b;E.fillStyle=w%2===0?"rgba(255,255,255,0.12)":"rgba(15,23,42,0.09)",E.fillRect(L,I,2,2)}},1,1),m=zt(256,(E,b)=>{E.fillStyle="#e3b57c",E.fillRect(0,0,b,b);let _=8,w=b/_;for(let L=0;L<_;L++){let I=L*w,B=E.createLinearGradient(0,I,0,I+w);B.addColorStop(0,"rgba(120,53,15,0.18)"),B.addColorStop(.14,L%2===0?"rgba(254,243,199,0.16)":"rgba(217,119,6,0.08)"),B.addColorStop(.88,"rgba(0,0,0,0)"),B.addColorStop(1,"rgba(92,45,14,0.24)"),E.fillStyle=B,E.fillRect(0,I,b,w);for(let j=0;j<6;j++)E.fillStyle="rgba(120,53,15,0.12)",E.fillRect((j*43+L*29)%(b-18),I+w*.45,16,1.5)}},1,1),x=zt(128,(E,b)=>{E.fillStyle="#262c36",E.fillRect(0,0,b,b);for(let _=0;_<220;_++){let w=(Math.sin(_*17.3)*29182.3%1+1)%1*b,L=(Math.sin(_*53.9)*18293.7%1+1)%1*b;E.fillStyle=_%2===0?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.18)",E.fillRect(w,L,2,2)}},1,1),y=zt(128,(E,b)=>{E.fillStyle="#54ccf6",E.fillRect(0,0,b,b);for(let _=0;_<16;_++)E.fillStyle=_%2===0?"rgba(255,255,255,0.34)":"rgba(224,242,254,0.22)",E.fillRect(_*19%(b-8),_*23%b,5,24)},1,2),v=zt(128,(E,b)=>{E.fillStyle="#54ccf6",E.fillRect(0,0,b,b);for(let _=0;_<24;_++){let w=(Math.sin(_*17.1)*19283.7%1+1)%1*b,L=(Math.sin(_*43.3)*43758.5%1+1)%1*b;s(E,w,L,12+_%8,"rgba(255,255,255,0.16)","rgba(255,255,255,0)")}},1,1);return{grass:t,rock:n,wood:i,awning:r,soil:o,tent:l,feather:c,fur:a,cowSpots:h,flame:u,bark:p,foliage:d,metalBrushed:f,enamelCoat:g,bambooTop:m,castIron:x,water:y,poolWater:v}})(),ef=(()=>{let s=new Uint8Array([122,168,216,255]),e=new Ro(s,4,1,jh);return e.minFilter=nn,e.magFilter=nn,e.needsUpdate=!0,e})();function me(s,e=.82,t=.06,n={}){if(t>=.38||n.transparent)return new It({color:s,roughness:e,metalness:t,flatShading:!1,...n});let i={...n};return delete i.roughness,delete i.metalness,new Bo({color:s,gradientMap:ef,...i})}function tf(s,e=1.035,t=2498870){if(!s||!s.geometry)return s;let n=new M(s.geometry,new Ht({color:t,side:jt}));return n.scale.setScalar(e),s.add(n),s}var Ql=new Map;function nf(s){if(!Ql.has(s)){let n=document.createElement("canvas");n.width=128,n.height=128;let i=n.getContext("2d");i.fillStyle="rgba(15, 23, 42, 0.78)",i.beginPath(),i.arc(64,58,44,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(255, 255, 255, 0.75)",i.lineWidth=4,i.stroke(),i.beginPath(),i.moveTo(52,98),i.lineTo(64,118),i.lineTo(76,98),i.closePath(),i.fill(),i.font="54px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(s,64,60);let r=new fi(n);r.colorSpace=vt,Ql.set(s,r)}let e=new ar({map:Ql.get(s),transparent:!0,depthTest:!1}),t=new So(e);return t.scale.set(.46,.46,1),t}function sf(s,e){let t=bt[s]||bt.chicken,n=new Pe,i=s==="chicken"||s==="duck",r=i?ze.feather:s==="cow"?ze.cowSpots:ze.fur,o=me(s==="cow"?16777215:t.bodyColor,.74,.04,{map:r}),l=me(t.accentColor,.65,.05),c=me(1777192,.2),a=null,h=null;if(i){let u=new M(new Et(.28,0),o);u.scale.set(.95,.88,1.2),u.position.y=.28,u.castShadow=!0,n.add(u);for(let g of[-1,1]){let m=new M(new U(.08,.18,.34),o);m.position.set(g*.24,.3,-.02),m.rotation.z=g*-.18,m.rotation.x=.12,m.castShadow=!0,n.add(m);let x=new M(new le(.025,.025,.14,5),l);x.position.set(g*.09,.07,.02),n.add(x)}let p=new M(new ot(.11,.22,5),o);p.position.set(0,.37,-.3),p.rotation.x=-.65,n.add(p),h=p,a=new Pe,a.position.set(0,.44,.14),n.add(a);let d=new M(new Et(.18,0),o);if(d.position.set(0,.08,.03),d.castShadow=!0,a.add(d),s==="chicken"){let g=new M(new U(.05,.1,.14),me(14427686,.6));g.position.set(0,.24,.03),a.add(g)}let f=new M(s==="duck"?new U(.14,.05,.16):new ot(.05,.12,5),l);f.position.set(0,.06,.21),s==="chicken"&&(f.rotation.x=Math.PI/2),a.add(f);for(let g of[-1,1]){let m=new M(new U(.036,.036,.036),c);m.position.set(g*.1,.11,.16),a.add(m)}}else{let u=new M(new U(.48,.36,.68),o);if(u.position.y=.36,u.castShadow=!0,n.add(u),s==="sheep"){let g=me(16777215,.92,.02);[[0,.42,.05,.32],[-.18,.38,-.1,.24],[.18,.38,-.1,.24],[0,.4,-.24,.25],[0,.56,.35,.14]].forEach(([m,x,y,v])=>{let E=new M(new Et(v,1),g);E.position.set(m,x,y),E.castShadow=!0,n.add(E)})}a=new Pe,a.position.set(0,.46,.28),n.add(a);let p=new M(new U(.35,.32,.34),s==="sheep"?me(3359061,.8):o);p.position.set(0,.04,.14),p.castShadow=!0,a.add(p);let d=new M(new U(.22,.14,.11),l);d.position.set(0,-.02,.32),a.add(d);for(let g of[-1,1]){let m=new M(new U(.12,.08,.1),o);if(m.position.set(g*.21,.14,.1),m.rotation.z=g*-.35,a.add(m),s==="cow"){let y=new M(new ot(.04,.14,5),me(16708551,.5));y.position.set(g*.13,.25,.14),y.rotation.z=g*-.35,a.add(y)}let x=new M(new U(.04,.04,.04),c);x.position.set(g*.1,.08,.31),a.add(x);for(let y of[-.2,.2]){let v=new M(new le(.052,.046,.22,6),o);v.position.set(g*.15,.11,y),n.add(v);let E=new M(new le(.05,.052,.05,6),l);E.position.set(g*.15,.025,y),n.add(E)}}let f=new M(new le(.025,.018,.22,5),l);f.position.set(0,.4,-.38),f.rotation.x=.55,n.add(f),h=f}return n.userData={animalId:s,headGroup:a,tail:h},n.scale.setScalar(t.scale*(e?.92:.56)),n}var Qo=class{constructor(e,t,n,i={}){this.canvas=e,this.labelsContainer=t,this.store=n,this.callbacks=i,this.mode="island",this.clock=new zo,this.elapsed=0,this.raycaster=new Cs,this.pointer=new ve,this.plotMeshes=[],this.forestMeshes=[],this.placedDecorGroups=new Map,this.animalActors=[],this.flameParts=[],this.crystals=[],this.clouds=[],this.zoneLabels={},this.tentFurnMeshes={},this.activeFestival=gd(),this.festivalSkyLanterns=[],this.festivalPoints=null,this.festivalGroup=null,this.buildSelectedId=null,this.buildDragging=!1,this.buildDragLastValid=null,this.buildGroundPlane=new Jt(new P(0,1,0),0),this.buildHighlightMesh=null,this._initRenderer(),this._initLighting(),this._buildIslandScene(),this._buildTentInteriorScene(),this._buildLabels(),this._bindEvents(),this.applySkyMode(this.store.skyMode),this._updateCameraPose(),this.syncFromState(),this._animate()}_initRenderer(){this.scene=new Ts,this.scene.background=new Ue(727340),this.scene.fog=new wo(13101307,36,98),this.camera=new Gt(40,window.innerWidth/window.innerHeight,.2,220),this.renderer=new Gi({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"});let e="ontouchstart"in window||navigator.maxTouchPoints>0;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,e?1.5:2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Wl,this.renderer.toneMapping=jl,this.renderer.toneMappingExposure=1.08,this._contextLost=!1,this.canvas.addEventListener("webglcontextlost",t=>{t.preventDefault(),this._contextLost=!0},!1),this.canvas.addEventListener("webglcontextrestored",()=>{this._contextLost=!1,this.applySkyMode(this.store.skyMode),this.syncFromState(),this._updateCameraPose(),this.renderer.render(this.scene,this.camera)},!1),this._fixedAzimuth=Math.PI/4,this._fixedPolar=Math.acos(.68/Math.hypot(.56,.68,.56)),this.camGestureMode="pan",this.controls=new Ko(this.camera,this.canvas),this.controls.enableDamping=!0,this.controls.dampingFactor=.09,this.controls.enablePan=!0,this.controls.zoomSpeed=.9,this.controls.addEventListener("change",()=>{this.mode!=="tent"&&this.controls&&(this.controls.target.x=Mt.clamp(this.controls.target.x,-14,14),this.controls.target.z=Mt.clamp(this.controls.target.z,-14,14))}),this._applyControlsMode(!1)}setCamGestureMode(e){return this.camGestureMode=e==="rotate"?"rotate":"pan",this.mode!=="tent"&&this._applyControlsMode(!1),this.camGestureMode}resetCampCamera(){this.mode!=="tent"&&this._updateCameraPose()}_applyControlsMode(e){if(this.controls)if(e)this.controls.enableRotate=!0,this.controls.minAzimuthAngle=-1/0,this.controls.maxAzimuthAngle=1/0,this.controls.minPolarAngle=Math.PI*.14,this.controls.maxPolarAngle=Math.PI*.65,this.controls.screenSpacePanning=!0,this.controls.panSpeed=.7,this.controls.rotateSpeed=.75,this.controls.mouseButtons={LEFT:$t.ROTATE,MIDDLE:$t.DOLLY,RIGHT:$t.PAN},this.controls.touches={ONE:rn.ROTATE,TWO:rn.DOLLY_PAN};else{let t=this.camGestureMode==="rotate";this.controls.enableRotate=!0,this.controls.enablePan=!0,this.controls.minAzimuthAngle=-1/0,this.controls.maxAzimuthAngle=1/0,this.controls.minPolarAngle=0,this.controls.maxPolarAngle=Math.PI/2,this.controls.screenSpacePanning=!1,this.controls.panSpeed=1.05,this.controls.rotateSpeed=.78,this.controls.mouseButtons={LEFT:t?$t.ROTATE:$t.PAN,MIDDLE:$t.DOLLY,RIGHT:t?$t.PAN:$t.ROTATE},this.controls.touches={ONE:t?rn.ROTATE:rn.PAN,TWO:t?rn.DOLLY_PAN:rn.DOLLY_ROTATE}}}_initLighting(){this.hemiLight=new Go(6591981,727340,.94),this.scene.add(this.hemiLight),this.sunLight=new zi(12244991,1.38),this.sunLight.position.set(12,22,12),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=65;let e=21;this.sunLight.shadow.camera.left=-e,this.sunLight.shadow.camera.right=e,this.sunLight.shadow.camera.top=e,this.sunLight.shadow.camera.bottom=-e,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight),this.fireLight=new ko(16747556,2.4,9),this.fireLight.position.set(3.4,1.2,-7.2),this.scene.add(this.fireLight);let t=new rt,n=[];for(let i=0;i<180;i++)n.push((Math.random()-.5)*90,8+Math.random()*35,(Math.random()-.5)*90);t.setAttribute("position",new We(n,3)),this.stars=new Oi(t,new pi({color:14870768,size:.22,transparent:!0,opacity:.75})),this.scene.add(this.stars)}_updateFogRange(){if(!this.scene.fog||!this.camera)return;let e=this.camera.position.length();this.scene.fog.near=e+11,this.scene.fog.far=e+68}applySkyMode(e){let t=e==="day";this.scene.background.setHex(t?8702965:1714762),this.scene.fog.color.setHex(t?13101307:2373724),this._updateFogRange(),this.hemiLight.color.setHex(t?16776171:8038133),this.hemiLight.groundColor.setHex(t?8040602:1516864),this.hemiLight.intensity=t?1.12:.85,this.sunLight.color.setHex(t?16773316:12901631),this.sunLight.intensity=t?1.75:1.3,this.stars&&(this.stars.visible=!t)}_updateCameraPose(){let e=window.innerWidth||1280,t=window.innerHeight||800,n=e/t;if(this.camera.aspect=n,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.mode==="tent"){this.tentCtrl&&this.tentCtrl.resetCamera();return}let i=0,r=0,o=-.5,l=n<1?46:34;this.camera.position.set(i+l*.56,r+l*.68,o+l*.56),this.controls?(this.controls.target.set(i,r,o),this.controls.minDistance=16,this.controls.maxDistance=68,this.controls.update()):this.camera.lookAt(i,r,o),this._updateFogRange()}_buildIslandScene(){this.islandGroup=new Pe,this.scene.add(this.islandGroup);let e=J=>1+.11*Math.sin(J*2+.4)+.08*Math.cos(J*3-.9)+.05*Math.sin(J*5+1.2),t=16.5;this._islandScaleFn=e;let n=-2.1,i=t*e(n),r=Math.cos(n)*i,o=Math.sin(n)*i;this.airshipDockMeta={x:r,z:o,ang:n};let l=yi.find(J=>J.id==="airship");l&&(l.pos.set(r+Math.cos(n)*3.5,.2,o+Math.sin(n)*3.5),l.labelY=8.8);let c=r-Math.cos(n)*2.2+Math.sin(n)*3.1,a=o-Math.sin(n)*2.2-Math.cos(n)*3.1;this.merchantMeta={x:c,z:a};let h=yi.find(J=>J.id==="merchant");h&&h.pos.set(c,0,a);let u=[{x:1.2,z:-11,rx:2.3,rz:2.3},{x:4.1,z:-7.2,rx:2.4,rz:1.6},{x:-2.4,z:-1.8,rx:2.9,rz:2.4},{x:2.4,z:-1.8,rx:2.9,rz:2.4},{x:0,z:5.2,rx:8.4,rz:3.8},{x:6.6,z:5.2,rx:2.4,rz:2.4},{x:c,z:a,rx:2.2,rz:2},{x:r,z:o,rx:2.6,rz:2.2},{x:-10.5,z:-4.5,rx:1.1,rz:1.1},{x:-10.5,z:1.5,rx:1.1,rz:1.1},{x:10.5,z:-3.2,rx:1.1,rz:1.1},{x:10.5,z:1.5,rx:1,rz:1},{x:7.8,z:11.4,rx:1.1,rz:1.1}],p=(J,xe,Ie)=>{let ye=Ie>.86?Mt.clamp((1-Ie)/.14,0,1):1;for(let _e of u){let be=Math.hypot((J-_e.x)/_e.rx,(xe-_e.z)/_e.rz);be<1.35&&(ye*=Mt.clamp((be-.85)/.5,0,1))}return ye},d=48,f=14,g=4,m=[],x=[],y=[],v=[],E=new Ue(16777215),b=new Ue(16187368),_=new Ue(13823446),w=new Ue(7049054),L=new Ue(2972236),I=new Ue,B=(J,xe,Ie,ye)=>(m.push(J,xe,Ie),x.push(J/32+.5,Ie/32+.5),y.push(ye.r,ye.g,ye.b),m.length/3-1),j=(J,xe,Ie=Math.hypot(J,xe)/t)=>{let ye=p(J,xe,Ie);return(.24*Math.sin(J*.48+.5)*Math.cos(xe*.45-.3)+.14*Math.sin((J+xe)*.65)+.08*Math.cos((J-xe)*.9))*ye},S=B(0,0,0,E),H=[];for(let J=1;J<=f;J++){H.push(m.length/3);let xe=J/f;for(let Ie=0;Ie<d;Ie++){let ye=Ie/d*Math.PI*2,_e=t*xe*e(ye),be=Math.cos(ye)*_e,gt=Math.sin(ye)*_e,lt=j(be,gt,xe);I.copy(E),lt>.02?I.lerp(b,Math.min(1,lt*2.5)):lt<-.02&&I.lerp(_,Math.min(1,-lt*3)),B(be,lt,gt,I)}}for(let J=0;J<d;J++){let xe=(J+1)%d;v.push(S,H[0]+xe,H[0]+J)}for(let J=0;J<f-1;J++){let xe=H[J],Ie=H[J+1];for(let ye=0;ye<d;ye++){let _e=(ye+1)%d;v.push(xe+ye,xe+_e,Ie+_e),v.push(xe+ye,Ie+_e,Ie+ye)}}let D=[];for(let J=0;J<=g;J++){D.push(m.length/3);let xe=J/g,Ie=Mt.lerp(1,.92,xe);for(let ye=0;ye<d;ye++){let _e=ye/d*Math.PI*2,be=t*e(_e)*Ie,gt=Math.cos(_e)*be,lt=Math.sin(_e)*be,O=.16*Math.sin(_e*5+.7)+.1*Math.cos(_e*9-.4)+.06*Math.sin(_e*13+1.1),Se=-.82*xe+O*xe;I.copy(E).lerp(w,xe),B(gt,Se,lt,I)}}for(let J=0;J<g;J++){let xe=D[J],Ie=D[J+1];for(let ye=0;ye<d;ye++){let _e=(ye+1)%d;v.push(xe+ye,Ie+_e,xe+_e),v.push(xe+ye,Ie+ye,Ie+_e)}}let z=new rt;z.setAttribute("position",new We(m,3)),z.setAttribute("uv",new We(x,2)),z.setAttribute("color",new We(y,3)),z.setIndex(v),z.computeVertexNormals();let oe=new M(z,me(16777215,.88,.04,{map:ze.grass,vertexColors:!0}));oe.receiveShadow=!0,this.islandGroup.add(oe);let Z=[11187910,10135738,12635096],V=14,k=new ot(t+.1,V,48,12),F=k.attributes.position,q=new Float32Array(F.count*3),pe=new P,R=new Ue(6589538),C=new Ue(10137764),W=new Ue(12109524),ae=new Ue(8294307),G=new Ue;for(let J=0;J<F.count;J++){pe.fromBufferAttribute(F,J);let xe=Math.hypot(pe.x,pe.z),Ie=1-Mt.clamp((pe.y+V*.5)/V,0,1);if(xe>.15){let ye=Math.atan2(-pe.z,pe.x),_e=1+(e(ye)-1)*(.25+.75*Ie),be=Math.atan2(pe.z,pe.x),gt=1-Math.pow(Ie,3)*.72,lt=(Math.sin(be*4+pe.y*.45)*.58+Math.cos(be*7-pe.y*.6)*.28)*gt,O=Math.sin(pe.y*1.15+be*2)*.32*Math.sin(Ie*Math.PI),Se=Math.max(.42,_e*((xe+lt+O)/xe));pe.x*=Se,pe.z*=Se,F.setXYZ(J,pe.x,pe.y,pe.z)}Ie>.88?G.copy(C).lerp(R,(Ie-.88)/.12):Ie>.5?G.copy(W).lerp(C,(Ie-.5)/.38):G.copy(ae).lerp(W,Ie/.5),q[J*3]=G.r,q[J*3+1]=G.g,q[J*3+2]=G.b}k.setAttribute("color",new Lt(q,3)),k.computeVertexNormals();let se=new M(k,me(16777215,.92,.04,{map:ze.rock,vertexColors:!0,emissive:3885662,emissiveIntensity:.28}));se.rotation.x=Math.PI,se.position.y=-7.18,se.castShadow=!0,se.receiveShadow=!1,this.islandGroup.add(se);for(let J=0;J<3;J++){let xe=J/3*Math.PI*2+.5,Ie=new ot(1.25,3.6,12,4),ye=new M(Ie,me(Z[(J+1)%3],.92,.04,{map:ze.rock}));ye.rotation.x=Math.PI+(J%2===0?.08:-.08),ye.rotation.z=J%2===0?-.08:.08,ye.position.set(Math.cos(xe)*1.95,-12.6-J%2*.35,Math.sin(xe)*1.95),this.islandGroup.add(ye);let _e=new M(new Ss(.46+J%2*.16,1),me(Z[J%3],.9,.04,{map:ze.rock}));_e.scale.set(1.15,.85,1),_e.position.set(Math.cos(xe+.6)*(4.8+J%2*1.4),-12.8-J%3*.5,Math.sin(xe+.6)*(4.8+J%2*1.4)),this.islandGroup.add(_e)}let X=me(3003583,.22,.3,{emissive:3003583,emissiveIntensity:.85});for(let J=0;J<8;J++){let xe=J/8*Math.PI*2+.35,Ie=new M(new Nt(.9,0),X);Ie.scale.set(.62,1.7,.62);let ye=J%2===0?10.6:7.4,_e=J%2===0?-4.4:-7.6;Ie.position.set(Math.cos(xe)*ye,_e,Math.sin(xe)*ye),Ie.rotation.set(Math.sin(xe)*.45,xe,Math.cos(xe)*.45),this.islandGroup.add(Ie),this.crystals.push(Ie)}this.getGrassHeight=j,this.pasturePathStones=[],this.secondPasturePathStones=[],this.secondPasturePathGroup=null,this.swayingFlora=[];let $=me(5021279,.86,.02),ne=me(6601332,.86,.02),fe=me(4164178,.9,.02),A=[16707722,16622767,16317180,14202110].map(J=>me(J,.68,.02)),he=[],Q=[],ee=(J,xe)=>{let Ie=Math.atan2(xe,J),ye=Math.hypot(J,xe);if(ye<.8||ye>15*e(Ie))return!1;for(let _e of u)if(Math.hypot((J-_e.x)/(_e.rx+.42),(xe-_e.z)/(_e.rz+.42))<1)return!1;for(let[_e,be]of Q)if(Math.hypot(J-_e,xe-be)<.98)return!1;for(let[_e,be]of he)if(Math.hypot(J-_e,xe-be)<.68)return!1;return!0},ge=new ot(.068,.34,4);ge.translate(0,.16,0);let we=new Et(.15,0),Te=new Et(.062,0);for(let J=0;J<750&&he.length<96;J++){let xe=Math.sin(J*12.9898+1.7)*43758.5453%1,Ie=Math.sin(J*78.233+3.1)*19283.13%1,ye=((xe+1)%1-.5)*32,_e=((Ie+1)%1-.5)*32;if(!ee(ye,_e))continue;he.push([ye,_e]);let be=new Pe,gt=j(ye,_e);be.position.set(ye,gt-.025,_e);let lt=.88+J%4*.16;be.scale.setScalar(lt);let O=new M(we,fe);O.scale.set(1.45,.34,1.35),O.position.y=.02,be.add(O);let Se=10+J%4;for(let Oe=0;Oe<Se;Oe++){let Ve=Oe/Se*Math.PI*2+J*.37+Oe%2*.2,ie=Oe%2===0,nt=new M(ge,Oe%3===0?ne:$),st=ie?.09:.035,ut=ie?.52+Oe%3*.08:.18+Oe%3*.06;nt.position.set(Math.cos(Ve)*st,0,Math.sin(Ve)*st),nt.rotation.order="YXZ",nt.rotation.y=-Ve,nt.rotation.x=ut;let on=ie?.68+Oe%3*.14:.92+Oe%3*.18;nt.scale.set(1+Oe%2*.25,on,.72),be.add(nt)}if(J%3===0){let Oe=A[J%A.length],Ve=A[(J+2)%A.length],ie=4+J%3;for(let nt=0;nt<ie;nt++){let st=nt/ie*Math.PI*2+J*.7,ut=.06+nt%2*.08,on=.17+nt%3*.065,en=new M(ge,$);en.scale.set(.42,on/.32,.42),en.position.set(Math.cos(st)*ut,0,Math.sin(st)*ut),en.rotation.z=Math.cos(st)*.12,en.rotation.x=Math.sin(st)*.12;let St=new M(Te,nt%3===0?Ve:Oe),Rt=.75+nt%3*.22;St.scale.set(Rt*1.15,Rt*.62,Rt*1.15),St.position.set(Math.cos(st)*(ut+.015),on,Math.sin(st)*(ut+.015)),be.add(en,St)}}this.islandGroup.add(be),this.swayingFlora.push({group:be,phase:ye*.45+_e*.35+J*.2,amp:.075+J%3*.02})}this.pineTrees=[],[[-10.5,-4.5,.95],[-10.5,1.5,.88],[10.5,-3.2,.88],[10.5,1.5,.72],[7.8,11.4,.84]].forEach(([J,xe,Ie],ye)=>{let _e=this._makePineTree();_e.position.set(J,0,xe),_e.scale.setScalar(Ie);let be=new M(new le(1,1,2.8,8),new Ht({visible:!1}));be.position.y=1.4,_e.add(be),this.islandGroup.add(_e),this.pineTrees.push({id:`tree_${ye}`,label:`\u{1F332} \u677E\u6A39 #${ye+1}`,group:_e,hitMesh:be,defaultPos:{x:J,z:xe,rot:0}})}),[[-4.8,-1.9,8.7,-.35],[3,-2.05,8.6,.3],[4.5,-2.35,7.6,.55]].forEach(([J,xe,Ie,ye],_e)=>{let be=new M(new Nt(.52,0),X);be.scale.set(.62,1.7,.62),be.position.set(J,xe,Ie),be.rotation.set(.35,ye,(_e%2===0?1:-1)*.25),this.islandGroup.add(be),this.crystals.push(be)});let Xe=me(16775920,.95),He=me(14675196,.95);for(let J=0;J<22;J++){let xe=new Pe,Ie=4+J%2;for(let be=0;be<Ie;be++){let gt=new M(new Et(1.35+be%3*.42,1),be===0?He:Xe);gt.position.set((be-Ie*.5)*1.15,be%2*.32-(be===0?.35:0),(be*37%3-1)*.55),gt.scale.set(1.45,.62,1.15),xe.add(gt)}let ye=J/22*Math.PI*2,_e=15.2+J%4*5.2;xe.position.set(Math.cos(ye)*_e,-3.2-J%3*1.35,Math.sin(ye)*_e),xe.userData={angle:ye,dist:_e,speed:.015+J%3*.008},this.scene.add(xe),this.clouds.push(xe)}this.zoneHitMeshes=[],(this.pineTrees||[]).forEach(J=>{this._registerHit(J.hitMesh,null,{buildId:J.id})}),this._buildTentZone(),this._buildFarmZone(),this._buildForestZone(),this._buildCampfireZone(),this._buildAnimalZone(),this._buildMerchantZone(),this._buildAirshipDockZone(),this._buildDistantIslands(),this.applyCampLayout(),this._buildFestivalScenery()}_buildDistantIslands(){this.distantIslands=[],this.distantSpinners=[];let e=(j,S,H,D=3.2,z=3.8,oe=.5)=>{let Z=new Pe,V=te=>1+.13*Math.sin(te*2+oe)+.09*Math.cos(te*3-oe*1.4)+.05*Math.sin(te*5+oe*.7),k=new le(D,D*1.05,.42,24,2),F=k.attributes.position,q=new P;for(let te=0;te<F.count;te++){if(q.fromBufferAttribute(F,te),Math.hypot(q.x,q.z)>.2){let A=V(Math.atan2(q.z,q.x));q.x*=A,q.z*=A}F.setXYZ(te,q.x,q.y,q.z)}k.computeVertexNormals();let pe=new M(k,me(j,.88,.04,{map:ze.grass}));pe.position.y=-.2,Z.add(pe);let R=new ot(D*.98,z,24,6),C=R.attributes.position,W=new Float32Array(C.count*3),ae=new P,G=new Ue(S).lerp(new Ue(11583183),.35),se=new Ue(S).lerp(new Ue(8096670),.35),X=new Ue;for(let te=0;te<C.count;te++){ae.fromBufferAttribute(C,te);let A=Math.atan2(ae.z,ae.x),he=Mt.clamp((ae.y+z*.5)/z,0,1),Q=1+Math.sin(A*4+he*3.5+oe)*.09*(1-he*.4),ee=V(A);ae.x*=ee*Q,ae.z*=ee*Q,C.setXYZ(te,ae.x,ae.y,ae.z),X.copy(se).lerp(G,he),W[te*3]=X.r,W[te*3+1]=X.g,W[te*3+2]=X.b}R.setAttribute("color",new Lt(W,3)),R.computeVertexNormals();let $=new M(R,me(16777215,.92,.04,{map:ze.rock,vertexColors:!0,emissive:3885662,emissiveIntensity:.28}));$.rotation.x=Math.PI,$.position.y=-.38-z*.5,Z.add($);let ne=me(H,.22,.25,{emissive:H,emissiveIntensity:1.05});for(let te=0;te<3;te++){let A=te/3*Math.PI*2+oe,he=new M(new Nt(.32,0),ne);he.scale.set(.58,1.55,.58),he.rotation.z=te%2===0?.25:-.25,he.position.set(Math.cos(A)*D*.65,-1.35-te%2*.35,Math.sin(A)*D*.65),Z.add(he)}let fe=me(S,.92,.04,{map:ze.rock});for(let te=0;te<3;te++){let A=te/3*Math.PI*2+oe+.9,he=new M(new Et(.28+te%2*.12,0),fe);he.scale.set(1.1,.75,.95),he.position.set(Math.cos(A)*(D+.85),-.9-te*.45,Math.sin(A)*(D+.85)),Z.add(he)}return Z},t=e(3436620,4674921,3003583,3.2,3.8,.4),n=new M(new U(1.75,.12,1.45),me(9263922,.88,.04,{map:ze.wood}));n.position.set(-.55,.06,-.25);let i=new M(new U(1.35,.88,1.05),me(10186051,.85,.04,{map:ze.wood}));i.position.set(-.55,.52,-.25);let r=new M(new ot(1.12,.78,4),me(3359061,.82));r.rotation.y=Math.PI/4,r.position.set(-.55,1.32,-.25);let o=me(16707722,.2,.1,{emissive:16498468,emissiveIntensity:1.3}),l=new M(new U(.32,.3,.06),o);l.position.set(-.55,.56,.28),t.add(n,i,r,l);let c=this._makePineTree();c.scale.setScalar(.46),c.position.set(-1.65,0,.85);let a=this._makePineTree();a.scale.setScalar(.36),a.position.set(.35,0,-1.35),t.add(c,a);let h=new Pe;h.position.set(1.05,0,.55);let u=new M(new Nt(.34,0),me(3718648,.2,.25,{emissive:3003583,emissiveIntensity:1.35}));u.position.y=.82;let p=new M(new dn(.56,.035,6,18),me(3003583,.2,.3,{emissive:3003583,emissiveIntensity:.9}));p.rotation.x=Math.PI/2,p.position.y=.82,h.add(u,p),this.distantSpinners.push({mesh:u,speed:.9});for(let j=0;j<5;j++){let S=j/5*Math.PI*2,H=new M(new U(.16,.48+j%2*.16,.16),me(6583435,.9));H.position.set(Math.cos(S)*.85,.24,Math.sin(S)*.85),H.rotation.y=-S,h.add(H)}t.add(h),t.position.set(6.2,2.2,-34),t.userData={baseY:2.2,phase:.3},this.islandGroup.add(t),this.distantIslands.push(t);let d=e(5781052,3879738,16347926,3.4,4.1,1.8),f=me(4674921,.88,.05),g=new M(new U(3.2,.18,1.9),f);g.position.set(0,.09,0);let m=new M(new U(2.6,.16,1.35),f);m.position.set(0,.26,0),d.add(g,m);let x=me(12131356,.6,.18),y=me(16498468,.28,.65,{emissive:14251782,emissiveIntensity:.65});for(let j of[-.95,.95]){let S=new M(new le(.34,.38,.26,8),f);S.position.set(j,.45,0);let H=new M(new le(.21,.26,2.25,10),x);H.position.set(j,1.55,0);let D=new M(new Nt(.28,0),y);D.position.set(j,2.82,0);let z=new M(new Ke(.14,8,8),me(16707722,.2,.1,{emissive:16347926,emissiveIntensity:1.4}));z.position.set(j*.65,1.82,.22),d.add(S,H,D,z)}let v=new M(new U(2.55,.2,.38),x);v.position.set(0,2.15,0);let E=new M(new U(2.95,.22,.48),y);E.position.set(0,2.52,0);let b=new M(new Nt(.28,1),y);b.position.set(0,1.48,0),this.distantSpinners.push({mesh:b,speed:1.1}),d.add(v,E,b),d.position.set(11.8,0,-24),d.rotation.y=-.35,d.userData={baseY:0,phase:1.9},this.islandGroup.add(d),this.distantIslands.push(d);let _=e(3029838,2568255,11032055,3.6,4.5,3.1),w=me(4148320,.88,.08),L=me(12616956,.2,.2,{emissive:11032055,emissiveIntensity:1.3});for(let j=0;j<4;j++){let S=j/4*Math.PI*2+.35,H=Math.cos(S)*1.45,D=Math.sin(S)*1.45,z=1.7+j%2*.45,oe=new M(new le(.12,.28,z,4),w);oe.position.set(H,z*.5,D),oe.rotation.y=S+Math.PI/4,oe.rotation.z=j%2===0?.06:-.06;let Z=new M(new U(.32,.1,.32),L);Z.position.set(H,z*.58,D),Z.rotation.y=S,_.add(oe,Z)}let I=new M(new dn(.75,.06,8,22),me(11032055,.2,.25,{emissive:12616956,emissiveIntensity:1.3}));I.position.set(0,1.15,0),this.distantSpinners.push({mesh:I,speed:.7}),_.add(I);let B=me(13358561,.95,0,{transparent:!0,opacity:.24,depthWrite:!1});for(let j=0;j<6;j++){let S=j/6*Math.PI*2,H=new M(new Et(1.1,1),B);H.scale.set(1.85,.32,1.45),H.position.set(Math.cos(S)*2.25,.1+j%2*.22,Math.sin(S)*2.25),_.add(H)}_.position.set(13.5,2.6,-46),_.userData={baseY:2.6,phase:3.4},this.islandGroup.add(_),this.distantIslands.push(_)}_makePineTree(){let e=this.activeFestival?this.activeFestival.id:null,t=new Pe,n=new M(new le(.13,.24,.95,10),me(10115890,.9,.04,{map:ze.bark}));n.position.y=.48,n.castShadow=!0,t.add(n);let i=new Ss(1,2),r=i.attributes.position,o=new Float32Array(r.count*3),l=new P,c=new Ue(e==="halloween"?3874130:e==="christmas"?1723702:2381888),a=new Ue(e==="halloween"?12730636:e==="christmas"?3046741:5024121),h=new Ue(15857145),u=new Ue;for(let d=0;d<r.count;d++){l.fromBufferAttribute(r,d);let f=Mt.clamp((l.y+1)*.5,0,1),g=1.15-f*.88,m=1+Math.sin(Math.atan2(l.z,l.x)*4+f*3)*.08;l.x*=g*m,l.z*=g*m,l.y=(l.y+.5)*1.35+.55,r.setXYZ(d,l.x,l.y,l.z),u.copy(c).lerp(a,f),e==="christmas"&&f>.68&&u.lerp(h,(f-.68)/.32*.72),o[d*3]=u.r,o[d*3+1]=u.g,o[d*3+2]=u.b}i.setAttribute("color",new Lt(o,3)),i.computeVertexNormals();let p=new M(i,me(16777215,.86,.03,{map:ze.foliage,vertexColors:!0}));if(p.castShadow=!0,p.receiveShadow=!0,tf(p,1.032,1914152),t.add(p),e==="christmas"){let d=new It({color:16638023,emissive:16096779,emissiveIntensity:.9,roughness:.25,metalness:.5}),f=new M(new Nt(.22,0),d);f.position.y=2.66,f.scale.set(1,1.2,.5),t.add(f);let g=[15680580,16498468,3718648,16020150];for(let m=0;m<8;m++){let x=.22+m/7*.56,y=m*2.35,v=(1.15-x*.88)*1.02,E=(x*2-.5)*1.35+.55,b=g[m%g.length],_=new M(new Ke(.095,8,8),new It({color:b,emissive:b,emissiveIntensity:.55,roughness:.22,metalness:.35}));_.position.set(Math.cos(y)*v,E,Math.sin(y)*v),t.add(_)}}else if(e==="lunar_new_year"){let d=new It({color:14427686,emissive:15680580,emissiveIntensity:.7,roughness:.35});for(let f=0;f<4;f++){let g=.28+f%2*.22,m=f*(Math.PI*.5)+.4,x=(1.15-g*.88)*1.06,y=(g*2-.5)*1.35+.55,v=new M(new Ke(.11,8,8),d);v.scale.set(1,1.25,1),v.position.set(Math.cos(m)*x,y,Math.sin(m)*x),t.add(v)}}return t}_makeOakTree(){let e=new Pe,t=me(7028257,.92,.04,{map:ze.bark});for(let c=0;c<4;c++){let a=c/4*Math.PI*2+.3,h=new M(new le(.11,.18,.45,7),t);h.position.set(Math.cos(a)*.22,.14,Math.sin(a)*.22),h.rotation.z=-Math.cos(a)*.55,h.rotation.x=Math.sin(a)*.55,h.castShadow=!0,e.add(h)}let n=new M(new le(.22,.34,1.18,10),t);n.position.y=.59,n.castShadow=!0,n.receiveShadow=!0,e.add(n),[[-.28,1.15,.14,.42,-.25],[.3,1.18,-.1,-.45,.2],[.04,1.2,.28,.1,.48]].forEach(([c,a,h,u,p])=>{let d=new M(new le(.08,.14,.65,8),t);d.position.set(c,a,h),d.rotation.z=u,d.rotation.x=p,d.castShadow=!0,e.add(d)});let i=me(2976318,.88,.03,{map:ze.foliage}),r=me(4165454,.85,.03,{map:ze.foliage}),o=me(6666344,.82,.03,{map:ze.foliage});return[[0,1.72,0,.82,.72,r],[-.62,1.46,.24,.58,.75,i],[.62,1.5,-.2,.6,.75,i],[.14,1.48,.58,.56,.74,r],[-.18,1.52,-.56,.54,.75,i],[-.36,1.88,-.16,.52,.78,o],[.32,1.86,.22,.5,.78,o],[0,2.04,0,.46,.76,o]].forEach(([c,a,h,u,p,d])=>{let f=new M(new Et(u,1),d);f.scale.set(1.08,p,1.08),f.position.set(c,a,h),f.castShadow=!0,f.receiveShadow=!0,e.add(f)}),e}_makeSakuraTree(){let e=new Pe,t=me(4860970,.9,.04,{map:ze.bark}),n=new M(new le(.16,.26,.72,10),t);n.position.set(-.04,.35,0),n.rotation.z=-.14,n.castShadow=!0;let i=new M(new le(.11,.16,.78,10),t);if(i.position.set(.08,.96,.04),i.rotation.z=.22,i.rotation.x=.08,i.castShadow=!0,e.add(n,i),[[-.32,1.24,.14,.75,-.22],[.42,1.32,-.12,-.68,.2],[.12,1.28,.38,.15,.72],[-.14,1.38,-.34,-.2,-.65]].forEach(([a,h,u,p,d])=>{let f=new M(new le(.045,.085,.85,8),t);f.position.set(a,h,u),f.rotation.z=p,f.rotation.x=d,f.castShadow=!0,e.add(f)}),!this._sakuraGradMat){let a=document.createElement("canvas");a.width=256,a.height=256;let h=a.getContext("2d"),u=h.createLinearGradient(0,0,0,256);u.addColorStop(0,"#fff5f9"),u.addColorStop(.35,"#fbcfe8"),u.addColorStop(.72,"#f472b6"),u.addColorStop(1,"#db2777"),h.fillStyle=u,h.fillRect(0,0,256,256);for(let d=0;d<90;d++){let f=d*73%256,g=d*47%256,m=8+d%14;h.fillStyle=d%2===0?"rgba(255,255,255,0.08)":"rgba(244,114,182,0.08)",h.beginPath(),h.arc(f,g,m,0,Math.PI*2),h.fill()}let p=new fi(a);p.colorSpace=vt,this._sakuraGradMat=me(16777215,.72,.02,{map:p})}[[.12,1.82,.04,.78,.46],[-.62,1.48,.28,.56,.44],[.72,1.56,-.18,.58,.44],[.24,1.54,.64,.52,.44],[-.26,1.62,-.58,.54,.45],[-.38,1.88,.12,.48,.46],[.44,1.9,.18,.46,.46],[-.86,1.24,.36,.3,.68],[.92,1.3,-.22,.32,.68]].forEach(([a,h,u,p,d])=>{let f=new M(new Ke(p,18,12),this._sakuraGradMat);f.scale.set(1.22,d,1.22),f.position.set(a,h,u),f.castShadow=!0,f.receiveShadow=!0,e.add(f)});let o=new dr(.085,8);o.rotateX(-Math.PI/2);let l=me(16502760,.72,.02),c=me(16642808,.72,.02);return[[-.5,.03,.45],[.55,.03,.35],[-.35,.03,-.55],[.4,.03,-.48],[.1,.03,.68],[-.72,.03,-.12]].forEach(([a,h,u],p)=>{let d=new M(o,p%2===0?l:c);d.position.set(a,h,u),e.add(d)}),e}_makeTreeById(e){return e==="oak"?this._makeOakTree():e==="sakura"?this._makeSakuraTree():this._makePineTree()}_buildFestivalScenery(){if(!this.activeFestival)return;let e=this.activeFestival.id,t=new Pe;this.festivalGroup=t,this.islandGroup.add(t);let n=this.airshipDockMeta||{x:-7.1,z:-12.1},i=[...this.getBuildLayoutOccupiedPads(),{x:n.x,z:n.z,rx:2.9,rz:2.5}],r=(o,l)=>{if(Math.hypot(o,l)>12.6)return!1;for(let c of i)if(Math.hypot((o-c.x)/c.rx,(l-c.z)/c.rz)<1)return!1;return!0};if(e==="christmas"){let l=new Float32Array(630),c=new Float32Array(210);for(let f=0;f<210;f++)l[f*3]=(Math.random()-.5)*32,l[f*3+1]=-2+Math.random()*18,l[f*3+2]=-18+Math.random()*30,c[f]=1.1+Math.random()*1.4;let a=new rt;a.setAttribute("position",new Lt(l,3));let h=new pi({color:16777215,size:.28,transparent:!0,opacity:.88,depthWrite:!1});this.festivalPoints=new Oi(a,h),this.festivalPoints.userData={mode:"fall",speeds:c,count:210},this.scene.add(this.festivalPoints);let u=(f,g,m,x=1)=>{if(!r(f,g))return;let y=new Pe,v=me(16317180,.85,.02),E=new M(new Ke(.42,12,10),v);E.position.y=.36,E.castShadow=!0;let b=new M(new Ke(.28,12,10),v);b.position.y=.88,b.castShadow=!0;let _=new M(new dn(.24,.06,6,12),me(15680580,.7));_.rotation.x=Math.PI*.5,_.position.y=.66;let w=new M(new ot(.05,.22,6),me(16347926,.6));w.rotation.x=Math.PI*.5,w.position.set(0,.88,.31);let L=new M(new le(.28,.28,.04,12),me(1976635,.7));L.position.y=1.12;let I=new M(new le(.18,.2,.26,12),me(1976635,.7));I.position.y=1.26,y.add(E,b,_,w,L,I),y.position.set(f,.02,g),y.rotation.y=m,y.scale.setScalar(x),t.add(y)};u(-1.3,-1.4,.35,1),u(5.4,2.3,-.55,.92),[{x:-1.85,z:-1.85,s:.4,box:15680580,rib:16638023,r:.3},{x:-.78,z:-1.95,s:.32,box:2450411,rib:16317180,r:-.4},{x:-1.35,z:-5.8,s:.42,box:1096065,rib:16707722,r:.6},{x:-1.85,z:-5.5,s:.3,box:15680580,rib:16317180,r:-.2},{x:.4,z:-10.4,s:.44,box:2450411,rib:16638023,r:.45},{x:.95,z:-10.1,s:.32,box:16096779,rib:16777215,r:-.5}].forEach(f=>{if(!r(f.x,f.z))return;let g=new Pe,m=new M(new U(f.s,f.s*.85,f.s),me(f.box,.5,.1));m.position.y=f.s*.425,m.castShadow=!0;let x=new M(new U(f.s*1.05,f.s*.88,f.s*.18),me(f.rib,.35,.25));x.position.y=f.s*.425;let y=new M(new U(f.s*.18,f.s*.88,f.s*1.05),me(f.rib,.35,.25));y.position.y=f.s*.425,g.add(m,x,y),g.position.set(f.x,.02,f.z),g.rotation.y=f.r,t.add(g)});let d=(f,g)=>{if(!r(f,g))return;let m=new Pe,x=new M(new le(.06,.08,1.5,8),me(16777215,.5));x.position.y=.75,x.castShadow=!0;let y=new M(new le(.065,.065,.35,8),me(15680580,.5));y.position.y=.95;let v=new M(new le(.068,.068,.28,8),me(15680580,.5));v.position.y=.42;let E=new M(new Ke(.17,10,8),new It({color:16707722,emissive:16498468,emissiveIntensity:1,roughness:.25}));E.position.y=1.62,m.add(x,y,v,E),m.position.set(f,.02,g),t.add(m)};d(-8.4,-5.6),d(6.4,4.4),d(-4.2,10.6)}else if(e==="lunar_new_year"){let l=new Float32Array(420),c=new Float32Array(140);for(let f=0;f<140;f++)l[f*3]=(Math.random()-.5)*30,l[f*3+1]=-1+Math.random()*16,l[f*3+2]=-17+Math.random()*28,c[f]=.7+Math.random()*.9;let a=new rt;a.setAttribute("position",new Lt(l,3));let h=new pi({color:16498468,size:.25,transparent:!0,opacity:.85,depthWrite:!1});this.festivalPoints=new Oi(a,h),this.festivalPoints.userData={mode:"fall",speeds:c,count:140},this.scene.add(this.festivalPoints);let u=me(10033947,.75),p=new It({color:14427686,emissive:15680580,emissiveIntensity:.85,roughness:.35}),d=me(16498468,.4,.4);[[-1.3,-1.6],[5.3,2.2],[-8.4,-5.6],[-4.2,10.6],[.4,-10.4]].forEach(([f,g])=>{if(!r(f,g))return;let m=new Pe,x=new M(new le(.06,.08,1.65,8),u);x.position.y=.825,x.castShadow=!0;let y=new M(new Ke(.22,10,8),p);y.scale.set(1.05,1.25,1.05),y.position.y=1.75;let v=new M(new le(.14,.14,.06,8),d);v.position.y=2.02,m.add(x,y,v),m.position.set(f,.02,g),t.add(m)})}else if(e==="halloween"){let l=new Float32Array(330),c=new Float32Array(110);for(let d=0;d<110;d++)l[d*3]=(Math.random()-.5)*28,l[d*3+1]=-1+Math.random()*14,l[d*3+2]=-16+Math.random()*26,c[d]=.6+Math.random()*.8;let a=new rt;a.setAttribute("position",new Lt(l,3));let h=new pi({color:12616956,size:.26,transparent:!0,opacity:.82,depthWrite:!1});this.festivalPoints=new Oi(a,h),this.festivalPoints.userData={mode:"rise",speeds:c,count:110},this.scene.add(this.festivalPoints);let u=new It({color:15357964,emissive:16347926,emissiveIntensity:.55,roughness:.55}),p=me(1467700,.85);[[-1.3,-1.6],[5.3,2.2],[-8.4,-5.6],[-1.4,-5.8],[-4.2,10.6],[.4,-10.4]].forEach(([d,f])=>{if(!r(d,f))return;let g=new Pe,m=new M(new Ke(.32,10,8),u);m.scale.set(1.15,.82,1.15),m.position.y=.24,m.castShadow=!0;let x=new M(new le(.035,.055,.16,6),p);x.position.y=.5,g.add(m,x),g.position.set(d,.02,f),t.add(g)})}else if(e==="mid_autumn"){let o=new It({color:16498468,emissive:16347926,emissiveIntensity:.95,roughness:.4});for(let a=0;a<12;a++){let h=new M(new le(.2,.14,.34,6),o);h.position.set((Math.random()-.5)*24,1+Math.random()*14,-14+Math.random()*22),h.userData={speed:.55+Math.random()*.5,phase:Math.random()*Math.PI*2,baseX:h.position.x},this.scene.add(h),this.festivalSkyLanterns.push(h)}let l=me(16317180,.85),c=new It({color:16707722,emissive:16638023,emissiveIntensity:.8,roughness:.3});[[-1.3,-1.6],[5.3,2.2],[-4.2,10.6]].forEach(([a,h])=>{if(!r(a,h))return;let u=new Pe,p=new M(new Ke(.24,10,8),l);p.position.y=.2;let d=new M(new Ke(.16,10,8),l);d.position.set(0,.42,.08);let f=new M(new hr?new le(.03,.04,.2,6):new le(.03,.04,.2,6),l);f.position.set(-.06,.6,.06);let g=f.clone();g.position.x=.06;let m=new M(new Ke(.18,10,8),c);m.position.set(.36,.18,.1),u.add(p,d,f,g,m),u.position.set(a,.02,h),t.add(u)})}}_registerHit(e,t,n={}){e.userData={zoneId:t,...n},this.zoneHitMeshes.push(e)}_buildTentZone(){let e=yd((t,n)=>this._registerHit(t,n,{buildId:"tent"}));this.tentExtRoot=e.group,this.tentExteriors=e.levels,this.islandGroup.add(e.group)}_buildFarmZone(){let e=new Pe;e.position.set(-2.4,0,-1.8),e.rotation.y=0,this.farmGroup=e;let t=new M(new U(4.8,.14,3.8),me(10120002,.9,.04,{map:ze.wood}));t.position.y=.04,t.receiveShadow=!0,e.add(t),this.plotMeshes=[];for(let m=0;m<12;m++){let x=m%4,y=Math.floor(m/4),v=(x-1.5)*1.1,E=(y-1)*1.1,b=new Pe;b.position.set(v,.12,E);let _=new M(new U(.95,.12,.95),me(7029800,.95,.02,{map:ze.soil}));_.receiveShadow=!0,b.add(_);let w=new Pe;w.position.y=.08,b.add(w),this._registerHit(_,"farm",{plotIndex:m,buildId:"farm1"}),e.add(b),this.plotMeshes.push({slotGroup:b,soil:_,cropHolder:w,index:m})}this.greenhouseGroup=new Pe;let n=me(14870768,.36,.62,{map:ze.metalBrushed}),i=new It({color:11006928,transparent:!0,opacity:.18,roughness:.1,metalness:.15,depthWrite:!1,side:Bn}),r=me(16710083,.2,.1,{emissive:16638023,emissiveIntensity:.9}),o=1.62,l=2.28,c=2.36,a=1.86;[-c,0,c].forEach(m=>{[-a,a].forEach(v=>{let E=new M(new U(.08,o-.1,.08),n);E.position.set(m,(o+.1)*.5,v),E.castShadow=!0,this.greenhouseGroup.add(E)});let x=Math.hypot(a,l-o),y=Math.atan2(l-o,a);[-1,1].forEach(v=>{let E=new M(new U(.06,.06,x),n);E.position.set(m,(o+l)*.5,v*a*.5),E.rotation.x=-v*y,this.greenhouseGroup.add(E)})});let h=new M(new U(c*2+.1,.08,.08),n);h.position.set(0,l,0),this.greenhouseGroup.add(h);let u=new M(new U(c*1.75,.04,.09),r);u.position.set(0,l-.06,0),this.greenhouseGroup.add(u),[-a,a].forEach(m=>{let x=new M(new U(c*2+.08,.07,.07),n);x.position.set(0,o,m),this.greenhouseGroup.add(x)}),[-c,c].forEach(m=>{let x=new M(new U(.07,.07,a*2),n);x.position.set(m,o,0),this.greenhouseGroup.add(x)});let p=Math.hypot(a,l-o),d=Math.atan2(l-o,a);[-1,1].forEach(m=>{let x=new M(new sn(c*2,p),i);x.position.set(0,(o+l)*.5,m*a*.5),x.rotation.x=Math.PI/2-m*d,this.greenhouseGroup.add(x)}),[-c,c].forEach(m=>{let x=new M(new sn(a*2,o-.12),i);x.position.set(m,(o+.12)*.5,0),x.rotation.y=Math.PI/2,this.greenhouseGroup.add(x)});let f=new M(new sn(c*2,o-.12),i);f.position.set(0,(o+.12)*.5,-a),this.greenhouseGroup.add(f),this.greenhouseGroup.visible=!1,e.add(this.greenhouseGroup),this.islandGroup.add(e),this.secondFarmGroup=new Pe,this.secondFarmGroup.position.set(2.4,0,-1.8),this.secondFarmGroup.rotation.y=0;let g=new M(new U(4.8,.14,3.8),me(10120002,.9,.04,{map:ze.wood}));g.position.y=.04,g.receiveShadow=!0,this.secondFarmGroup.add(g);for(let m=0;m<12;m++){let x=m%4,y=Math.floor(m/4),v=(x-1.5)*1.1,E=(y-1)*1.1,b=new Pe;b.position.set(v,.12,E);let _=new M(new U(.95,.12,.95),me(7029800,.95,.02,{map:ze.soil}));_.receiveShadow=!0,b.add(_);let w=new Pe;w.position.y=.08,b.add(w),this._registerHit(_,"farm",{plotIndex:12+m,buildId:"farm2"}),this.secondFarmGroup.add(b),this.plotMeshes.push({slotGroup:b,soil:_,cropHolder:w,index:12+m})}this.secondGreenhouseGroup=this.greenhouseGroup.clone(),this.secondGreenhouseGroup.visible=!1,this.secondFarmGroup.add(this.secondGreenhouseGroup),this.secondFarmGroup.visible=!1,this.islandGroup.add(this.secondFarmGroup)}_buildForestZone(){let e=new Pe;e.position.set(6.6,0,5.2),e.rotation.y=0,this.forestGroup=e;let t=me(8147763,.9,.04,{map:ze.wood}),n=new M(new U(4,.12,4),me(6061128,.92,.02,{map:ze.grass}));n.position.y=.04,n.receiveShadow=!0,e.add(n),[[4,.1,.1,0,.36,-1.95],[4,.1,.1,0,.36,1.95],[.1,.1,4,-1.95,.36,0],[.1,.1,4,1.95,.36,0]].forEach(([c,a,h,u,p,d])=>{let f=new M(new U(c,a,h),t);f.position.set(u,p,d),f.castShadow=!0,e.add(f)}),[[-1.95,-1.95],[1.95,-1.95],[-1.95,1.95],[1.95,1.95]].forEach(([c,a])=>{let h=new M(new U(.16,.65,.16),t);h.position.set(c,.32,a),h.castShadow=!0,e.add(h)});let r=new M(new le(.05,.06,.85,6),t);r.position.set(-1.6,.42,-2.12);let o=new M(new U(.75,.36,.08),me(14066802,.86,.04,{map:ze.wood}));o.position.set(-1.6,.78,-2.12),e.add(r,o),this.forestMeshes=[];for(let c=0;c<9;c++){let a=c%3,h=Math.floor(c/3),u=(a-1)*1.15,p=(h-1)*1.15,d=new Pe;d.position.set(u,.11,p);let f=new M(new le(.42,.48,.1,10),me(5978916,.95,.02,{map:ze.soil}));f.receiveShadow=!0,d.add(f);let g=new Pe;g.position.y=.05,d.add(g),this._registerHit(f,"forest",{forestIndex:c,buildId:"forest"}),e.add(d),this.forestMeshes.push({slotGroup:d,soil:f,treeHolder:g,index:c})}let l=new M(new U(4,1.2,4),new Ht({visible:!1}));l.position.y=.6,e.add(l),this._registerHit(l,"forest",{buildId:"forest"}),this.islandGroup.add(e)}_buildCampfireZone(){let e=new Pe;e.position.set(3.4,0,-7.2),this.campfireGroup=e;for(let V=0;V<7;V++){let k=V/7*Math.PI*2,F=new M(new Et(.2,0),me(9741240,.92,.05,{map:ze.rock}));F.position.set(Math.cos(k)*.72,.13,Math.sin(k)*.72),F.castShadow=!0,e.add(F)}let t=me(7028257,.92,.04,{map:ze.bark});for(let V=0;V<3;V++){let k=new M(new le(.085,.1,1.1,6),t),F=V/3*Math.PI;k.position.set(Math.cos(F)*.05,.13+V*.02,Math.sin(F)*.05),k.rotation.z=Math.PI/2-.14,k.rotation.y=F,k.castShadow=!0,e.add(k)}let n=new M(new le(.38,.44,.09,8),me(10033947,.8,0,{emissive:15680580,emissiveIntensity:1.15}));n.position.y=.07,e.add(n),this.flameParts=[];let i=new Ht({map:ze.flame,transparent:!0,opacity:.92,blending:Xl,depthWrite:!1,side:Bn});for(let V=0;V<3;V++){let k=new M(new sn(.95,1.18),i);k.position.set(0,.58,0),k.rotation.y=V/3*Math.PI,e.add(k),this.flameParts.push(k)}let r=new M(new Ke(.18,12,10),new Ht({color:16707722,transparent:!0,opacity:.72,blending:Xl,depthWrite:!1}));r.scale.set(.85,1.45,.85),r.position.y=.38,e.add(r),this.flameParts.push(r),this.flameSparks=[];for(let V=0;V<4;V++){let k=new M(new Nt(.045,0),me(16707722,.2,0,{emissive:16498468,emissiveIntensity:1.8}));k.position.set((V-1.5)*.1,.6+V*.25,(V%2-.5)*.14),k.userData={baseX:k.position.x,baseZ:k.position.z,phase:V*1.6},e.add(k),this.flameSparks.push(k)}this.kitchenGroup=new Pe,this.kitchenGroup.position.set(1.48,0,-.18);let o=me(14410990,.34,.72,{map:ze.metalBrushed}),l=me(4674921,.42,.65,{map:ze.metalBrushed}),c=me(5205842,.72,.12,{map:ze.enamelCoat}),a=me(14074789,.74,.08,{map:ze.enamelCoat}),h=me(16777215,.68,.04,{map:ze.bambooTop}),u=me(16777215,.62,.45,{map:ze.castIron}),p=me(1976635,.92,.02);[[-.62,-.34],[.62,-.34],[-.62,.34],[.62,.34]].forEach(([V,k])=>{let F=new M(new le(.028,.028,.72,8),o);F.position.set(V,.36,k),F.castShadow=!0,this.kitchenGroup.add(F);let q=new M(new le(.04,.044,.05,8),p);q.position.set(V,.025,k),this.kitchenGroup.add(q)}),[-.62,.62].forEach(V=>{let k=new M(new U(.026,.026,.76),l);k.position.set(V,.36,0),k.rotation.x=.62,this.kitchenGroup.add(k);let F=new M(new U(.026,.026,.76),l);F.position.set(V,.36,0),F.rotation.x=-.62,this.kitchenGroup.add(F)});let f=new M(new U(.64,.44,.62),c);f.position.set(-.28,.42,0),f.castShadow=!0,this.kitchenGroup.add(f);let g=new M(new U(.54,.34,.03),a);g.position.set(-.28,.42,.315),this.kitchenGroup.add(g);let m=new M(new U(.16,.03,.03),p);m.position.set(-.28,.5,.335),this.kitchenGroup.add(m);let x=new M(new U(.52,.035,.58),l);x.position.set(.34,.24,0),this.kitchenGroup.add(x);let y=new M(new U(.76,.06,.76),h);y.position.set(-.31,.73,0),y.castShadow=!0,y.receiveShadow=!0,this.kitchenGroup.add(y);let v=new M(new U(.66,.08,.74),o);v.position.set(.36,.74,0),v.castShadow=!0,this.kitchenGroup.add(v);let E=new M(new U(.42,.025,.34),me(16109737,.72,.03,{map:ze.bambooTop}));E.position.set(-.32,.77,.06),this.kitchenGroup.add(E),[.2,.52].forEach(V=>{let k=new M(new dn(.085,.016,6,14),me(3718648,.2,.1,{emissive:16347926,emissiveIntensity:.9}));k.rotation.x=Math.PI/2,k.position.set(V,.785,.02),this.kitchenGroup.add(k);let F=new M(new dn(.125,.014,6,8),u);F.rotation.x=Math.PI/2,F.position.set(V,.805,.02),this.kitchenGroup.add(F);let q=new M(new le(.028,.028,.03,10),me(14251782,.35,.5));q.rotation.x=Math.PI/2,q.position.set(V,.74,.38),this.kitchenGroup.add(q)});let b=new M(new U(.66,.24,.025),c);b.position.set(.36,.89,-.35),this.kitchenGroup.add(b),[-.32,.32].forEach(V=>{let k=new M(new U(.025,.24,.52),c);k.position.set(.36+V,.89,-.09),this.kitchenGroup.add(k)});let _=new M(new le(.145,.13,.16,12),u);_.position.set(.2,.89,.02),_.castShadow=!0,this.kitchenGroup.add(_);let w=new M(new le(.15,.15,.025,12),u);w.position.set(.2,.98,.02),this.kitchenGroup.add(w);let L=new M(new Ke(.026,8,8),me(16498468,.28,.7));L.position.set(.2,1.01,.02),this.kitchenGroup.add(L);let I=new M(new le(.13,.11,.05,12),u);I.position.set(.52,.835,.02),this.kitchenGroup.add(I);let B=new M(new U(.03,.025,.22),h);B.position.set(.52,.845,.22),this.kitchenGroup.add(B);let j=new M(new le(.02,.02,.82,8),o);j.position.set(-.62,1.14,-.32),this.kitchenGroup.add(j);let S=new M(new le(.02,.02,.82,8),o);S.position.set(.02,1.14,-.32),this.kitchenGroup.add(S);let H=new M(new le(.016,.016,.72,8),o);H.rotation.z=Math.PI/2,H.position.set(-.3,1.52,-.32),this.kitchenGroup.add(H),[-.44,-.28].forEach((V,k)=>{let F=new M(new le(.008,.008,.2,6),o);F.position.set(V,1.4,-.32),this.kitchenGroup.add(F);let q=k===0?new M(new Ke(.032,8,6),o):new M(new U(.055,.07,.012),o);q.position.set(V,1.29,-.32),this.kitchenGroup.add(q)});let D=new M(new ot(.08,.06,8),c);D.position.set(-.08,1.43,-.32),this.kitchenGroup.add(D);let z=new M(new le(.048,.042,.1,8),me(16707722,.2,.1,{emissive:16498468,emissiveIntensity:1.4}));z.position.set(-.08,1.36,-.32),this.kitchenGroup.add(z);let oe=new M(new U(1.5,1.5,.9),new Ht({visible:!1}));oe.position.set(0,.75,0),this.kitchenGroup.add(oe),this.kitchenGroup.visible=!1,e.add(this.kitchenGroup);let Z=new M(new le(1.4,1.4,1.2,10),new Ht({visible:!1}));Z.position.y=.6,e.add(Z),this._registerHit(Z,"campfire",{buildId:"campfire"}),this._registerHit(oe,"campfire",{buildId:"campfire"}),this.islandGroup.add(e)}_buildAnimalZone(){let e=new Pe;e.position.set(-4.4,0,6.2),e.rotation.y=0,this.firstPastureGroup=e;let t=new M(new U(4,.08,3.5),me(12121030,.9,.03,{map:ze.grass}));t.position.y=.04,t.receiveShadow=!0,e.add(t),this.pastureMesh=t,this.pastureFenceGroup=new Pe,e.add(this.pastureFenceGroup);let n=new M(new dn(.6,.16,6,12),me(14464092,.92));n.rotation.x=Math.PI/2,n.position.set(-1.05,.18,-.85),e.add(n);let i=me(15381256,.92,.02);this.hayStarter=new M(new le(.24,.28,.24,8),i),this.hayStarter.position.set(1.48,.2,-1.25),this.hayStarter.castShadow=!0,e.add(this.hayStarter),this.pastureUpgradeGroup=new Pe;let r=me(9263922,.88,.04,{map:ze.wood}),o=me(12745544,.85,.04,{map:ze.wood});this.pastureShelterGroup=new Pe,[[-.72,-.62],[.72,-.62],[-.72,.62],[.72,.62]].forEach(([z,oe])=>{let Z=new M(new U(.1,1.35,.1),r);Z.position.set(z,.72,oe),Z.castShadow=!0,this.pastureShelterGroup.add(Z)});let l=new M(new U(1.75,.1,1.55),o);l.position.set(0,1.42,0),l.rotation.z=-.14,l.castShadow=!0,this.pastureShelterGroup.add(l),[[-.22,.26,-.05,0],[.2,.26,-.07,.3],[-.01,.56,-.06,-.2]].forEach(([z,oe,Z,V])=>{let k=new M(new le(.22,.22,.38,10),i);k.rotation.z=Math.PI/2,k.rotation.y=V,k.position.set(z,oe,Z),k.castShadow=!0,this.pastureShelterGroup.add(k)}),this.pastureUpgradeGroup.add(this.pastureShelterGroup),this.pastureTroughGroup=new Pe;let c=new M(new U(.85,.22,.38),r);c.position.set(0,.19,0),c.castShadow=!0;let a=new M(new U(.74,.06,.28),new Ht({color:5557494}));a.position.set(0,.28,0),this.pastureTroughGroup.add(c,a),this.pastureUpgradeGroup.add(this.pastureTroughGroup);let h=new M(new le(.035,.04,1.15,6),r);h.position.set(-1.68,.65,-1.35);let u=new M(new U(.75,.05,.05),r);u.position.set(-1.35,1.2,-1.1),u.rotation.y=-.4;let p=new M(new ot(.18,.18,8),me(14251782,.4,.4));p.position.set(-1.05,1.1,-.85);let d=new M(new Ke(.08,8,8),me(16638023,.2,.1,{emissive:16498468,emissiveIntensity:1.6}));d.position.set(-1.05,1,-.85),this.pastureUpgradeGroup.add(h,u,p,d),this.pastureUpgradeGroup.visible=!1,e.add(this.pastureUpgradeGroup),this.pastureNurseryGroup=new Pe;let f=me(14251782,.65,.2),g=new No({color:16708551,transparent:!0,opacity:.34,roughness:.15,metalness:.05}),m=[-1.05,-.85];[[-.68,-.68],[.68,-.68],[-.68,.68],[.68,.68]].forEach(([z,oe])=>{let Z=new M(new U(.07,1.38,.07),f);Z.position.set(m[0]+z,.72,m[1]+oe),Z.castShadow=!0,this.pastureNurseryGroup.add(Z)});let x=new M(new ot(1.08,.48,4),g);x.position.set(m[0],1.62,m[1]),x.rotation.y=Math.PI/4,this.pastureNurseryGroup.add(x);let y=new M(new Nt(.14,0),me(16096779,.2,.3,{emissive:16498468,emissiveIntensity:1.4}));y.position.set(m[0],1.88,m[1]),this.pastureNurseryGroup.add(y),this.pastureFeederGroup=new Pe;let v=new M(new U(.76,.24,.42),r);v.position.set(0,.16,0),v.castShadow=!0;let E=new M(new U(.64,.08,.3),me(16436245,.85));E.position.set(0,.28,0);let b=new M(new le(.16,.22,.46,8),me(14251782,.7,.15));b.position.set(-.22,.48,0),b.castShadow=!0,this.pastureFeederGroup.add(v,E,b),this.pastureNurseryGroup.add(this.pastureFeederGroup),this.pastureNurseryGroup.visible=!1,e.add(this.pastureNurseryGroup),this.eggsGroup=new Pe,this.eggsGroup.position.set(-1.05,.2,-.85),e.add(this.eggsGroup),this.animalsGroup=new Pe,e.add(this.animalsGroup),this._pastureTier=-1,this._applyPastureTier(0),this._registerHit(t,"animals",{buildId:"pasture1"}),this.islandGroup.add(e),this.secondPastureGroup=new Pe,this.secondPastureGroup.position.set(.4,0,6.2),this.secondPastureGroup.rotation.y=0;let _=new M(new U(4.8,.08,4.2),me(12121030,.9,.03,{map:ze.grass}));_.position.y=.04,_.receiveShadow=!0,this.secondPastureGroup.add(_),this.secondPastureMesh=_,this.secondPastureFenceGroup=new Pe,this.secondPastureGroup.add(this.secondPastureFenceGroup);let w=n.clone();w.position.set(-1.05,.18,-.85),this.secondPastureGroup.add(w),this.spHayStarter=this.hayStarter.clone(),this.secondPastureGroup.add(this.spHayStarter);let L=me(12093013,.88,.04,{map:ze.wood});this.secondPastureUpgradeGroup=new Pe,this.spShelter=this.pastureShelterGroup.clone(),this.spTrough=this.pastureTroughGroup.clone();let I=h.clone(),B=u.clone(),j=p.clone(),S=d.clone();this.secondPastureUpgradeGroup.add(this.spShelter,this.spTrough,I,B,j,S),this.secondPastureUpgradeGroup.visible=!1,this.secondPastureGroup.add(this.secondPastureUpgradeGroup),this.secondPastureNurseryGroup=new Pe,[[-.68,-.68],[.68,-.68],[-.68,.68],[.68,.68]].forEach(([z,oe])=>{let Z=new M(new U(.07,1.38,.07),f);Z.position.set(m[0]+z,.72,m[1]+oe),Z.castShadow=!0,this.secondPastureNurseryGroup.add(Z)});let H=x.clone(),D=y.clone();this.spFeederGroup=this.pastureFeederGroup.clone(),this.secondPastureNurseryGroup.add(H,D,this.spFeederGroup),this.secondPastureNurseryGroup.visible=!1,this.secondPastureGroup.add(this.secondPastureNurseryGroup),this.secondPastureEggsGroup=new Pe,this.secondPastureEggsGroup.position.set(-1.05,.2,-.85),this.secondPastureGroup.add(this.secondPastureEggsGroup),this.secondPastureAnimalsGroup=new Pe,this.secondPastureGroup.add(this.secondPastureAnimalsGroup),this._secondPastureTier=-1,this._applySecondPastureTier(0),this._registerHit(_,"animals",{buildId:"pasture2"}),this.secondPastureGroup.visible=!1,this.islandGroup.add(this.secondPastureGroup)}_applySecondPastureTier(e){if(this._secondPastureTier===e)return;this._secondPastureTier=e;let t=[{w:4.8,d:4.2},{w:6.4,d:5.4},{w:8,d:6.6}][e]||{w:4.8,d:4.2},n=t.w*.5,i=t.d*.5;for(this.secondPastureMesh.scale.set(t.w/4.8,1,t.d/4.2),this.secondPastureBounds={minX:-(n-.38),maxX:n-.38,minZ:-(i-.38),maxZ:i-.38};this.secondPastureFenceGroup.children.length;)this.secondPastureFenceGroup.remove(this.secondPastureFenceGroup.children[0]);let r=me(12093013,.88,.04,{map:ze.wood}),o=(a,h,u,p,d,f)=>{let g=new M(new U(a,h,u),r);g.position.set(p,d,f),g.castShadow=!0,this.secondPastureFenceGroup.add(g)},l=Math.max(.8,(t.w-1.2)*.5);o(l,.11,.1,-(n-l*.5),.48,-i),o(l,.11,.1,n-l*.5,.48,-i),o(t.w,.11,.1,0,.48,i),o(.1,.11,t.d,-n,.48,0),o(.1,.11,t.d,n,.48,0);let c=e===2?8:e===1?7:5;for(let a=0;a<c;a++){let h=-n+a/(c-1)*t.w;o(.14,.72,.14,h,.36,-i),o(.14,.72,.14,h,.36,i)}if(this.spHayStarter.position.set(n-.52,.2,-(i-.5)),this.spShelter.position.set(n-.95,0,-(i-.92)),this.spTrough.position.set(n-.55,0,i-.5),this.spFeederGroup.position.set(-(n-.78),0,i-.54),this.secondPastureDefaultPos={x:0+n,z:5.2},this.store?.camp?.campLayout?.pasture2||this.secondPastureGroup.position.set(0+n,0,5.2),this.secondPasturePathStones&&this.secondPasturePathStones.length>=2){let a=this.secondPastureGroup.position.x,h=this.secondPastureGroup.position.z;[[a,h-(i+1.35)],[a,h-(i+.56)]].forEach(([p,d],f)=>{let g=this.secondPasturePathStones[f],m=this.getGrassHeight?this.getGrassHeight(p,d):0;g.position.set(p,m+.03,d)})}}_applyPastureTier(e){if(this._pastureTier===e)return;this._pastureTier=e;let t=[{w:4.8,d:4.2},{w:6.4,d:5.4},{w:8,d:6.6}][e]||{w:4.8,d:4.2},n=t.w*.5,i=t.d*.5;if(this.firstPastureDefaultPos={x:0-n,z:5.2},this.firstPastureGroup&&!this.store?.camp?.campLayout?.pasture1){this.firstPastureGroup.position.set(0-n,0,5.2);let a=yi.find(h=>h.id==="animals");a&&a.pos.set(0-n,0,5.2)}for(this.pastureMesh.scale.set(t.w/4,1,t.d/3.5),this.pastureBounds={minX:-(n-.38),maxX:n-.38,minZ:-(i-.38),maxZ:i-.38};this.pastureFenceGroup.children.length;)this.pastureFenceGroup.remove(this.pastureFenceGroup.children[0]);let r=me(12093013,.88,.04,{map:ze.wood}),o=(a,h,u,p,d,f)=>{let g=new M(new U(a,h,u),r);g.position.set(p,d,f),g.castShadow=!0,this.pastureFenceGroup.add(g)},l=Math.max(.8,(t.w-1.2)*.5);o(l,.11,.1,-(n-l*.5),.48,-i),o(l,.11,.1,n-l*.5,.48,-i),o(t.w,.11,.1,0,.48,i),o(.1,.11,t.d,-n,.48,0),o(.1,.11,t.d,n,.48,0);let c=e===2?8:e===1?7:5;for(let a=0;a<c;a++){let h=-n+a/(c-1)*t.w;o(.14,.72,.14,h,.36,-i),o(.14,.72,.14,h,.36,i)}if(this.hayStarter.position.set(n-.52,.2,-(i-.5)),this.pastureShelterGroup.position.set(n-.95,0,-(i-.92)),this.pastureTroughGroup.position.set(n-.55,0,i-.5),this.pastureFeederGroup&&this.pastureFeederGroup.position.set(-(n-.78),0,i-.54),this.pasturePathStones&&this.pasturePathStones.length>=2){let a=0-n,h=5.2;[[a,h-(i+1.35)],[a,h-(i+.56)]].forEach(([p,d],f)=>{let g=this.pasturePathStones[f],m=this.getGrassHeight?this.getGrassHeight(p,d):0;g.position.set(p,m+.03,d)})}}_buildMerchantZone(){let e=this.merchantMeta||{x:-9.8,z:-10.5},t=new Pe;t.position.set(e.x,0,e.z),t.rotation.y=.45,this.merchantGroup=t;let n=me(14066802,.86,.05,{map:ze.wood}),i=me(9263922,.88,.05,{map:ze.wood}),r=new M(new U(2.7,.22,2.8),n);r.position.set(0,.1,.2),r.receiveShadow=!0,t.add(r);for(let[d,f]of[[-1.2,-1],[1.2,-1],[-1.2,1.4],[1.2,1.4]]){let g=new M(new le(.1,.12,.55,7),i);g.position.set(d,.28,f),g.castShadow=!0,t.add(g)}let o=new M(new U(2.05,.78,.85),i);o.position.set(0,.52,-.35),o.castShadow=!0,t.add(o);let l=new M(new U(2.15,.1,.96),n);l.position.set(0,.92,-.35),l.castShadow=!0,t.add(l);let c=new M(new U(2.35,.14,1.3),me(16777215,.74,.04,{map:ze.awning}));c.position.set(0,1.88,-.25),c.rotation.x=.2,c.castShadow=!0,t.add(c);for(let d of[-.95,.95]){let f=new M(new le(.055,.06,1.78,6),i);f.position.set(d,1,-.7),f.castShadow=!0,t.add(f)}let a=new M(new Nt(.16,0),me(16638023,.2,.1,{emissive:16096779,emissiveIntensity:1.4}));a.position.set(-.75,1.56,.22),t.add(a);let h=new M(new U(.54,.44,.54),n);h.position.set(-.62,1.18,-.35),h.castShadow=!0,t.add(h),[15680580,16498468,2278750].forEach((d,f)=>{let g=new M(new Et(.13,0),me(d,.55));g.position.set(.25+f*.28,1.08,-.32+f%2*.14),t.add(g)});let p=new M(new U(.76,.36,.06),n);p.position.set(.95,1.45,-.15),p.rotation.y=.25,t.add(p),this._registerHit(o,"merchant",{buildId:"merchant"}),this._registerHit(l,"merchant",{buildId:"merchant"}),this._registerHit(c,"merchant",{buildId:"merchant"}),this._registerHit(r,"merchant",{buildId:"merchant"}),this.islandGroup.add(t)}_buildAirshipDockZone(){let e=this.airshipDockMeta||{x:-9.24,z:-15.81,ang:-2.1},t=new Pe;t.position.set(e.x,0,e.z),t.rotation.y=-e.ang;let n=me(14066802,.86,.05,{map:ze.wood}),i=me(9263922,.88,.05,{map:ze.wood}),r=new M(new U(5.2,.26,2.5),n);r.position.set(.8,.14,0),r.receiveShadow=!0,r.castShadow=!0,t.add(r);for(let[H,D]of[[-1.3,-1],[1.1,-1],[3.1,-1],[-1.3,1],[1.1,1],[3.1,1]]){let z=new M(new le(.11,.13,.95,7),i);z.position.set(H,.42,D),z.castShadow=!0,t.add(z)}for(let H of[-1.1,1.1]){let D=new M(new U(4.6,.09,.09),i);D.position.set(.9,.86,H),t.add(D)}for(let H of[-.95,.95]){let D=new M(new le(.14,.16,.7,8),i);D.position.set(3.05,.56,H),t.add(D)}let o=new M(new le(.06,.07,2,6),i);o.position.set(-1.1,1.12,-1),t.add(o);let l=new M(new Nt(.24,0),me(3718648,.2,.1,{emissive:959977,emissiveIntensity:1.6}));l.position.set(-1.1,2.18,-1),t.add(l);let c=new M(new U(2.8,.16,1.35),n);c.position.set(4.55,.34,0),c.rotation.z=.08,c.castShadow=!0,t.add(c);let a=me(14870768,.8,.05);for(let H of[-.95,.95]){let D=new M(new le(.035,.035,3.2,5),a);D.rotation.z=Math.PI/2-.14,D.position.set(4.65,.82,H*.86),t.add(D)}let h=new Pe;h.position.set(7.6,5.1,0),h.rotation.y=Math.PI/2-.18,h.scale.setScalar(4.7);let u=new Ke(.92,24,16);u.scale(1.65,.78,.92);let p=new M(u,me(16708551,.6,.06));p.castShadow=!0,h.add(p);let d=me(14251782,.42,.42),f=new M(new Ke(.14,12,10),d);f.scale.set(.7,1,1),f.position.set(1.48,0,0),h.add(f),[-.52,.52].forEach(H=>{let D=new M(new dn(.7,.06,10,24),d);D.rotation.y=Math.PI/2,D.scale.set(.92,.78,1),D.position.set(H,0,0),h.add(D)});let g=me(889992,.56,.12);[-1,1].forEach(H=>{let D=new M(new U(.68,.08,.64),g);D.position.set(-.7,0,H*.88),D.rotation.x=H*.18,h.add(D);let z=new M(new U(.08,.09,.65),d);z.position.set(-.38,0,H*.88),z.rotation.x=H*.18,h.add(z)});let m=me(7877903,.8,.06),x=me(9584654,.72,.1),y=new M(new U(1.45,.44,.7),m);y.position.set(0,-1,0),y.castShadow=!0,h.add(y);let v=new M(new U(1.5,.07,.76),x);v.position.set(0,-.77,0),h.add(v);let E=new M(new U(1.36,.07,.58),x);E.position.set(0,-1.23,0),h.add(E);let b=me(16707722,.2,.2,{emissive:16498468,emissiveIntensity:.9}),_=new M(new U(.04,.16,.44),b);_.position.set(.73,-.95,0),h.add(_),[-.42,0,.42].forEach(H=>{[-1,1].forEach(D=>{let z=new M(new U(.2,.14,.03),b);z.position.set(H,-.96,D*.355),h.add(z)})});let w=me(13358561,.45,.2);[[-.44,-.28],[.44,-.28],[-.44,.28],[.44,.28]].forEach(([H,D])=>{let z=new M(new le(.028,.028,.84,8),w);z.position.set(H,-.54,D),h.add(z)});let L=new M(new le(.11,.14,.12,10),d);L.rotation.z=Math.PI/2,L.position.set(.76,-.92,0),h.add(L);let I=new M(new Ke(.12,10,10),me(16710083,.2,.1,{emissive:16498468,emissiveIntensity:2}));I.position.set(.84,-.92,0),h.add(I);let B=new Pe;B.position.set(-.82,-.96,0);let j=me(16498468,.3,.6),S=new M(new Ke(.08,8,8),d);B.add(S,new M(new U(.04,.74,.11),j),new M(new U(.04,.11,.74),j)),h.add(B),t.add(h),this.airshipMesh=h,this.airshipBaseY=5.1,this.airshipProp=B,this.airshipProps=null,t.traverse(H=>{H.isMesh&&this._registerHit(H,"airship")}),this.islandGroup.add(t)}_buildTentInteriorScene(){this.tentCtrl=vd({scene:this.scene,camera:this.camera,controls:this.controls,canvas:this.canvas,store:this.store,onOpenChest:()=>this.callbacks.onTentObjectClick&&this.callbacks.onTentObjectClick("chest"),onExit:()=>this.setMode("island")}),this.tentGroup=this.tentCtrl.tentGroup,this.tentFurnMeshes={},this.tentHitMeshes=[]}_buildLabels(){this.labelsContainer.innerHTML="",this.zoneLabels={},yi.forEach(e=>{let t=document.createElement("button");t.type="button",t.className="world-label",t.textContent=e.label,t.addEventListener("click",n=>{n.stopPropagation(),this.callbacks.onZoneInteract&&this.callbacks.onZoneInteract(e.id)}),this.labelsContainer.appendChild(t),this.zoneLabels[e.id]=t})}setMode(e){this.mode=e;let t=e==="tent";this.islandGroup.visible=!t,this.clouds.forEach(n=>n.visible=!t),this.labelsContainer.style.display=t?"none":"block",this.tentCtrl&&this.tentCtrl.setActive(t),t||(this._applyControlsMode(!1),this._updateCameraPose())}getTentFurnitureStatus(){return this.tentCtrl?this.tentCtrl.getBuiltInCatalogStatus():[]}placeTentFurniture(e,t=!1){this.tentCtrl&&(t?this.tentCtrl.placeCraftFurnitureInTent(e):this.tentCtrl.togglePlaceFurniture(e))}syncFromState(){let e=this.store.camp,t=Date.now(),n=this.store.getTentLevel?this.store.getTentLevel():1;if(this.tentExteriors&&[1,2,3,4].forEach(S=>{this.tentExteriors[S]&&(this.tentExteriors[S].visible=S===n)}),this.tentCtrl&&(this.tentCtrl.syncFromState(),this.tentCtrl.applyLevel(n)),this.zoneLabels&&this.zoneLabels.tent){let S={1:"\u26FA \u5E33\u7BF7\u5132\u7269\u7BB1",2:"\u26FA Lv.2 \u96D9\u5C64\u5927\u5E33\u7BF7",3:"\u{1FAB5} Lv.3 \u539F\u6728\u5C0F\u5C4B",4:"\u{1F3F0} Lv.4 \u77F3\u780C\u5B85\u90B8"},H=this.store.getTentAccumulatedIncome?this.store.getTentAccumulatedIncome(t):{coins:0},D=S[n]||"\u26FA \u5E33\u7BF7\u5132\u7269\u7BB1";this.zoneLabels.tent.textContent=H.coins>0?`${D} (\u{1F4B0}+${H.coins})`:D}this.kitchenGroup&&(this.kitchenGroup.visible=this.store.hasUpgrade("kitchen")),this.greenhouseGroup&&(this.greenhouseGroup.visible=this.store.hasGreenhouse()),this.secondFarmGroup&&(this.secondFarmGroup.visible=this.store.hasSecondFarm()),this.secondGreenhouseGroup&&(this.secondGreenhouseGroup.visible=this.store.hasGreenhouse2()),Object.entries(this.tentFurnMeshes).forEach(([S,H])=>{H&&(H.visible=e.placedFurniture.includes(S))}),this.plotMeshes.forEach(S=>{if(S.index>=12&&!this.store.hasSecondFarm())return;let H=this.store.isPlotUnlocked(S.index),D=e.plots[S.index];if(S.soil.material.color.setHex(H?D.watered?4927260:7029800:4937059),Qn(S.cropHolder),!H){let pe=new M(new U(.1,.34,.1),me(6583435));pe.position.y=.17,S.cropHolder.add(pe);return}if(!D||!D.cropId)return;let z=kt[D.cropId],oe=this.store.getPlotProgress(D,t),Z=new Pe,V=me(z.leafColor,.8,.03,{map:ze.foliage}),k=me(z.leafColor,.85,.02,{map:ze.foliage}),F=me(z.color,.52,.06),q=new M(new le(.035,.05,.32,5),k);q.position.y=.16,Z.add(q);for(let pe=0;pe<4;pe++){let R=pe/4*Math.PI*2,C=new M(new ot(.14,.36,5),V);C.position.set(Math.cos(R)*.15,.15,Math.sin(R)*.15),C.rotation.z=Math.cos(R)*.55,C.rotation.x=Math.sin(R)*.55,Z.add(C)}for(let pe=0;pe<3;pe++){let R=pe/3*Math.PI*2+.5,C=new M(new ot(.1,.26,5),V);C.position.set(Math.cos(R)*.09,.27,Math.sin(R)*.09),C.rotation.z=Math.cos(R)*.35,C.rotation.x=Math.sin(R)*.35,Z.add(C)}if(oe.pct>.45){let pe=new M(new Et(.17,0),F);pe.position.y=.32,Z.add(pe);let R=new M(new ot(.08,.08,5),k);R.position.y=.47,Z.add(R)}if(oe.state==="ready"){let pe=new M(new Nt(.11),me(16498468,.2,.2,{emissive:16498468,emissiveIntensity:1.2}));pe.position.y=.78,Z.add(pe)}Z.scale.setScalar(.35+oe.pct*.65),S.cropHolder.add(Z)});let i=this.store.hasUpgrade("pen_9")?2:this.store.hasUpgrade("pen_6")?1:0;this._applyPastureTier(i),this.pastureUpgradeGroup&&(this.pastureUpgradeGroup.visible=i>=1),this.pastureNurseryGroup&&(this.pastureNurseryGroup.visible=this.store.hasNursery());let r=this.store.hasSecondPen(),o=this.store.hasUpgrade("pen2_9")?2:this.store.hasUpgrade("pen2_6")?1:0;this._applySecondPastureTier(o),this.secondPastureGroup&&(this.secondPastureGroup.visible=r),this.secondPasturePathGroup&&(this.secondPasturePathGroup.visible=r),this.secondPastureUpgradeGroup&&(this.secondPastureUpgradeGroup.visible=o>=1),this.secondPastureNurseryGroup&&(this.secondPastureNurseryGroup.visible=this.store.hasNursery2()),Qn(this.eggsGroup),this.secondPastureEggsGroup&&Qn(this.secondPastureEggsGroup);let l=[],c=[];e.incubators.forEach(S=>{r&&this.secondPastureEggsGroup&&S.pen===2?c.push(S):l.push(S)});let a=(S,H)=>{let D=S.length;S.forEach((z,oe)=>{let Z=bt[z.animalId],V=this.store.getEggProgress(z,t),k=new M(new Et(.16,0),me(V.ready?16498468:Z.bodyColor,.5));k.scale.set(.85,1.2,.85);let F=0,q=0;if(D===1)F=0,q=0;else if(D<=5){let pe=oe/D*Math.PI*2;F=Math.cos(pe)*.25,q=Math.sin(pe)*.25}else if(oe===0)F=0,q=0;else if(oe<=4){let pe=(oe-1)/Math.min(4,D-1)*Math.PI*2;F=Math.cos(pe)*.24,q=Math.sin(pe)*.24}else{let pe=D-5,R=(oe-5)/Math.max(1,pe)*Math.PI*2+.4;F=Math.cos(R)*.44,q=Math.sin(R)*.44}k.position.set(F,.18,q),k.userData.wobble=V.ready?6:1.5,H.add(k)})};a(l,this.eggsGroup),this.secondPastureEggsGroup&&a(c,this.secondPastureEggsGroup);let h=new Map;(this.animalActors||[]).forEach(S=>{S&&S.uid&&h.set(S.uid,S)}),Qn(this.animalsGroup),this.secondPastureAnimalsGroup&&Qn(this.secondPastureAnimalsGroup),this.animalActors=[];let u=this.pastureBounds,p=this.secondPastureBounds||u,d=S=>[[S.maxX*.45,S.minZ*.45],[S.minX*.25,S.maxZ*.45],[S.maxX*.65,S.maxZ*.4],[S.minX*.6,S.maxZ*.35],[.2,-.15],[S.maxX*.72,-.1],[S.minX*.65,S.maxZ*.68],[.1,S.maxZ*.72],[S.maxX*.68,S.maxZ*.66]],f=d(u),g=d(p),m=0,x=0;e.animals.forEach((S,H)=>{let D=bt[S.animalId],z=this.store.getAnimalProgress(S,t),oe=this.store.getByproductProgress(S,t),Z=sf(S.animalId,z.ready),V=r&&this.secondPastureAnimalsGroup&&S.pen===2,k=V?2:1,F=V?this.secondPastureAnimalsGroup:this.animalsGroup,q=V?p:u,pe=V?g:f,R=V?x++:m++,[C,W]=pe[R%pe.length],ae=S.uid||`idx_${H}`,G=h.get(ae),se=Math.max(.32,Math.min(.62,(D?.scale||.85)*(z.ready?.52:.36))),X=C,$=W,ne,fe;if(G&&G.group===k)X=Mt.clamp(G.mesh.position.x,q.minX,q.maxX),$=Mt.clamp(G.mesh.position.z,q.minZ,q.maxZ),Z.position.set(X,G.mesh.position.y||.08,$),Z.rotation.y=G.mesh.rotation.y||0,ne=G.target?G.target.clone():new P(X,.08,$),fe=typeof G.wait=="number"?G.wait:1.5;else{Z.position.set(X,.08,$);let A=X,he=$,Q=q.maxX-q.minX,ee=q.maxZ-q.minZ;for(let ge=0;ge<12;ge++){let we=q.minX+Math.random()*Q,Te=q.minZ+Math.random()*ee;if(!(Math.hypot(we- -1.05,Te- -.85)<.85+se)&&Math.hypot(we-X,Te-$)>=.7){A=we,he=Te;break}}Z.rotation.y=Math.atan2(A-X,he-$),ne=new P(A,.08,he),fe=2+Math.random()*2.5}let te=null;if(oe?.ready?te=oe.byproduct.icon:z.ready?te="\u2728":S.fedFav?te="\u{1F496}":S.fedCount===0&&(te="\u{1F955}"),te){let A=nf(te);A.position.set(0,1.15,0),Z.add(A),Z.userData.statusSprite=A}F.add(Z),this.animalActors.push({uid:ae,mesh:Z,animalId:S.animalId,radius:se,bounds:q,group:k,nestCenter:[-1.05,-.85],target:ne,wait:fe})});let y=e.plots.filter(S=>this.store.isPlotUnlocked(S.index)&&S.cropId&&this.store.getPlotProgress(S,t).state==="ready").length,v=e.incubators.filter(S=>this.store.getEggProgress(S,t).ready).length,E=e.animals.filter(S=>this.store.getAnimalProgress(S,t).ready).length,b=e.animals.filter(S=>this.store.getByproductProgress(S,t)?.ready).length,_=this.store.hasSecondFarm()?this.store.hasGreenhouse()&&this.store.hasGreenhouse2()?"\u{1F33F} \u96D9\u5340\u6EAB\u5BA4\u8FB2\u7530":"\u{1F33E} \u96D9\u5340\u8FB2\u7530":this.store.hasGreenhouse()?"\u{1F33F} \u6EAB\u5BA4\u8FB2\u7530":"\u{1F331} \u6236\u5916\u8FB2\u5730";this.zoneLabels.farm&&(this.zoneLabels.farm.textContent=y>0?`${_} (\u2728${y}\u53EF\u6536)`:_);let w=this.store.hasSecondPen()?this.store.hasNursery()&&this.store.hasNursery2()?"\u{1F31F} \u96D9\u5340\u6046\u6EAB\u7267\u5834":"\u{1F3E1} \u96D9\u5340\u7267\u5834":this.store.hasNursery()?"\u{1F31F} \u6046\u6EAB\u7267\u5834":"\u{1F95A} \u5B75\u86CB\u8207\u7267\u5834";if(this.zoneLabels.animals){let S=v+E+b;this.zoneLabels.animals.textContent=S>0?`${w} (\u2728${S}\u5C31\u7DD2)`:w}let L=e.forestPlots||[],I=0;for(let S of this.forestMeshes){let H=L[S.index],D=this.store.isForestPlotUnlocked(S.index);if(S.soil.material.color.setHex(D?5978916:3879725),Qn(S.treeHolder),D&&H&&H.treeId){let z=this.store.getForestProgress(H,t);z.state==="ready"&&I++;let oe=this._makeTreeById(H.treeId),Z=z.state==="ready"?.62:.24+(z.pct||0)*.36;oe.scale.setScalar(Z),S.treeHolder.add(oe)}}this.zoneLabels.forest&&(this.zoneLabels.forest.textContent=I>0?`\u{1F332} \u5CF6\u5DBC\u6797\u5834 (\u2728${I}\u53EF\u63A1)`:"\u{1F332} \u5CF6\u5DBC\u6797\u5834");let B=Array.isArray(e.placedDecors)?e.placedDecors:[],j=new Set(B.map(S=>S.uid));for(let[S,H]of this.placedDecorGroups.entries())j.has(S)||(Qn(H.group),this.islandGroup.remove(H.group),this.zoneHitMeshes=this.zoneHitMeshes.filter(D=>D.userData?.buildId!==S),this.placedDecorGroups.delete(S));for(let S of B){let H=this.placedDecorGroups.get(S.uid);if(!H||H.treeId!==S.treeId||H.furnId!==S.furnId){H&&(Qn(H.group),this.islandGroup.remove(H.group),this.zoneHitMeshes=this.zoneHitMeshes.filter(F=>F.userData?.buildId!==S.uid));let z=new Pe,oe=S.furnId?Vi(S.furnId):this._makeTreeById(S.treeId);oe.position.set(0,0,0),z.add(oe);let Z=S.furnId?Us[S.furnId]?.radius||.95:1.05,V=S.furnId?1.8:2.8,k=new M(new le(Z*.92,Z,V,10),new Ht({visible:!1}));k.position.y=V*.5,z.add(k),this._registerHit(k,null,{buildId:S.uid}),this.islandGroup.add(z),H={group:z,treeId:S.treeId||null,furnId:S.furnId||null,hitMesh:k,data:S},this.placedDecorGroups.set(S.uid,H)}else H.data=S}this.applyCampLayout()}_getPastureHw(e){let t=e===2?this._secondPastureTier>=0?this._secondPastureTier:0:this._pastureTier>=0?this._pastureTier:0;return([{w:4.8,d:4.2},{w:6.4,d:5.4},{w:8,d:6.6}][t]||{w:4.8,d:4.2}).w*.5}getBuildSpecs(){let e=this.merchantMeta||{x:-9.8,z:-10.5},t=this.firstPastureDefaultPos?this.firstPastureDefaultPos.x:-this._getPastureHw(1),n=this.secondPastureDefaultPos?this.secondPastureDefaultPos.x:this._getPastureHw(2),i={tent:{id:"tent",label:"\u26FA \u5E33\u7BF7",group:this.tentExtRoot,radius:2.15,defaultPos:{x:1.2,z:-11,rot:0},zoneId:"tent",visible:()=>!0},campfire:{id:"campfire",label:"\u{1F525} \u71DF\u706B\uFF06\u6599\u7406",group:this.campfireGroup,radius:1.85,defaultPos:{x:3.4,z:-7.2,rot:0},zoneId:"campfire",visible:()=>!0},merchant:{id:"merchant",label:"\u2693 \u78BC\u982D\u5546\u5E97",group:this.merchantGroup,radius:1.85,defaultPos:{x:e.x,z:e.z,rot:.45},zoneId:"merchant",visible:()=>!0},farm1:{id:"farm1",label:"\u{1F331} \u7B2C\u4E00\u8FB2\u7530",group:this.farmGroup,radius:2.35,pairGroup:"farm",snapStepX:4.8,snapStepZ:3.85,defaultPos:{x:-2.4,z:-1.8,rot:0},zoneId:"farm",visible:()=>!0},farm2:{id:"farm2",label:"\u{1F33E} \u7B2C\u4E8C\u8FB2\u7530",group:this.secondFarmGroup,radius:2.35,pairGroup:"farm",snapStepX:4.8,snapStepZ:3.85,defaultPos:{x:2.4,z:-1.8,rot:0},zoneId:null,visible:()=>!!this.store?.hasSecondFarm?.()},pasture1:{id:"pasture1",label:"\u{1F95A} \u7B2C\u4E00\u7267\u5834",group:this.firstPastureGroup,radius:2.55,pairGroup:"pasture",snapStepX:this._getPastureHw(1)+this._getPastureHw(2),snapStepZ:4.5,defaultPos:{x:t,z:5.2,rot:0},zoneId:"animals",visible:()=>!0},pasture2:{id:"pasture2",label:"\u{1F3E1} \u7B2C\u4E8C\u7267\u5834",group:this.secondPastureGroup,radius:2.55,pairGroup:"pasture",snapStepX:this._getPastureHw(1)+this._getPastureHw(2),snapStepZ:4.5,defaultPos:{x:n,z:5.2,rot:0},zoneId:null,visible:()=>!!this.store?.hasSecondPen?.()},forest:{id:"forest",label:"\u{1F332} \u5CF6\u5DBC\u6797\u5834",group:this.forestGroup,radius:2.35,defaultPos:{x:6.6,z:5.2,rot:0},zoneId:"forest",visible:()=>!0}};return(this.pineTrees||[]).forEach(r=>{i[r.id]={id:r.id,label:r.label,group:r.group,radius:1.05,pairGroup:"tree",snapStepX:2.25,snapStepZ:2.25,defaultPos:r.defaultPos,zoneId:null,isTree:!0,visible:()=>!this.store?.camp?.campLayout?.[r.id]?.removed}}),this.placedDecorGroups.forEach((r,o)=>{if(r.furnId){let l=Sn.find(a=>a.id===r.furnId),c=Us[r.furnId]?.radius||.95;i[o]={id:o,label:`${l?.icon||"\u{1FA91}"} ${l?.name||"\u81EA\u88FD\u5BB6\u5177"}`,group:r.group,radius:c,defaultPos:{x:r.data.x,z:r.data.z,rot:r.data.rot||0},zoneId:null,isPlacedDecor:!0,isPlacedFurn:!0,visible:()=>!0}}else{let l=wt[r.treeId]?.name||"\u88DD\u98FE\u6A39",c=wt[r.treeId]?.icon||"\u{1F332}";i[o]={id:o,label:`${c} ${l}`,group:r.group,radius:1.05,pairGroup:"tree",snapStepX:2.25,snapStepZ:2.25,defaultPos:{x:r.data.x,z:r.data.z,rot:r.data.rot||0},zoneId:null,isPlacedDecor:!0,visible:()=>!0}}}),i}getBuildLayoutOccupiedPads(){let e=this.getBuildSpecs(),t=this.store?.camp?.campLayout||{},n=[];return Object.values(e).forEach(i=>{if(!i.visible())return;let r=i.isPlacedDecor?null:t[i.id],o=r&&Number.isFinite(Number(r.x))?Number(r.x):i.group?i.group.position.x:i.defaultPos.x,l=r&&Number.isFinite(Number(r.z))?Number(r.z):i.group?i.group.position.z:i.defaultPos.z,c=i.radius+.45;n.push({x:o,z:l,rx:c,rz:c})}),n}applyCampLayout(){let e=this.getBuildSpecs(),t=this.store?.camp?.campLayout||{};Object.values(e).forEach(n=>{if(!n.group)return;let i=n.isPlacedDecor?null:t[n.id];if(n.isTree&&(n.group.visible=!(i&&i.removed),!n.group.visible))return;let r=i&&Number.isFinite(Number(i.x))?Number(i.x):n.defaultPos.x,o=i&&Number.isFinite(Number(i.z))?Number(i.z):n.defaultPos.z,l=i&&Number.isFinite(Number(i.rot))?Number(i.rot):n.defaultPos.rot,c=this.getGrassHeight?this.getGrassHeight(r,o):0;if(n.group.position.set(r,c,o),n.group.rotation.y=l,n.zoneId){let a=yi.find(h=>h.id===n.zoneId);a&&a.pos.set(r,c,o)}n.id==="campfire"&&this.fireLight&&this.fireLight.position.set(r,c+1.2,o)}),this.buildSelectedId&&this._updateBuildHighlight()}setBuildMode(e){this.mode==="tent"&&e||(this.mode=e?"build":"island",this.buildDragging=!1,this.buildDragLastValid=null,this.controls&&(this.controls.enabled=!0),this.labelsContainer&&(this.labelsContainer.style.display=e?"none":"block"),this.selectBuildItem(null),e||this._rebuildFestivalScenery())}selectBuildItem(e){let t=this.getBuildSpecs(),n=e&&t[e]&&t[e].visible()?t[e]:null;if(this.buildSelectedId=n?n.id:null,this._updateBuildHighlight(),this.callbacks.onBuildSelect){let i=n&&n.group?(Math.round((Number(n.group.rotation.y)||0)*180/Math.PI)%360+360)%360:0;this.callbacks.onBuildSelect(n?{id:n.id,label:n.label,isTree:!!n.isTree,isPlacedDecor:!!n.isPlacedDecor,isPlacedFurn:!!n.isPlacedFurn,rotDeg:i}:null)}}setSelectedBuildRotationDeg(e,t=!0){if(!this.buildSelectedId)return 0;let i=this.getBuildSpecs()[this.buildSelectedId];if(!i||!i.group)return 0;let r=(Math.round(Number(e)||0)%360+360)%360;return i.group.rotation.y=r*(Math.PI/180),t&&this.saveCurrentCampLayout(),r}rotateSelectedBuildItem(){if(!this.buildSelectedId)return 0;let t=this.getBuildSpecs()[this.buildSelectedId];if(!t||!t.group)return 0;let n=Math.round((Number(t.group.rotation.y)||0)*180/Math.PI);return this.setSelectedBuildRotationDeg(n+15,!0)}removeSelectedBuildItem(){if(!this.buildSelectedId)return;let t=this.getBuildSpecs()[this.buildSelectedId];!t||!t.isTree&&!t.isPlacedDecor||!t.group||(t.isTree?(t.group.visible=!1,this.saveCurrentCampLayout(t.id),this.store.chopNativePine()):t.isPlacedDecor&&(this.store.chopDecorTree(t.id),this.syncFromState()),this.selectBuildItem(null))}storeSelectedBuildItem(){if(!this.buildSelectedId)return;let t=this.getBuildSpecs()[this.buildSelectedId];!t||!t.isPlacedDecor||(this.store.storeDecorTree(t.id),this.syncFromState(),this.selectBuildItem(null))}placeDecorItemFromCatalog(e){let t=this.getBuildSpecs(),n=this.airshipDockMeta||{x:-7.1,z:-12.1},i=Us[e]?.radius||1.05,r=(h,u)=>{let p=Math.atan2(u,h),d=this._islandScaleFn?this._islandScaleFn(p):1,f=Math.max(4,14.2*d-i*.45);if(Math.hypot(h,u)>f||Math.hypot(h-n.x,u-n.z)<i+2.4)return!1;for(let g of Object.values(t)){if(!g.visible()||!g.group)continue;let m=(i+g.radius)*.88;if(Math.hypot(h-g.group.position.x,u-g.group.position.z)<m)return!1}return!0},o=0,l=0,c=r(0,0);if(!c)e:for(let h=1.6;h<=12;h+=1.2){let u=Math.max(8,Math.round(2*Math.PI*h/1.4));for(let p=0;p<u;p++){let d=p/u*Math.PI*2,f=Math.round(Math.cos(d)*h*100)/100,g=Math.round(Math.sin(d)*h*100)/100;if(r(f,g)){o=f,l=g,c=!0;break e}}}if(!c)return this.store.toast("\u26A0\uFE0F \u5CF6\u4E0A\u66AB\u7121\u7A7A\u4F4D\u53EF\u653E\u7F6E\u64FA\u8A2D"),null;let a=this.store.placeDecorTree(e,o,l,0);return!a||!a.uid?null:(this.syncFromState(),this.selectBuildItem(a.uid),a.uid)}resetCampLayout(){this.store.resetCampLayout(),this.applyCampLayout(),this.selectBuildItem(null),this._rebuildFestivalScenery(),this.store.toast("\u21BA \u5DF2\u6062\u5FA9\u9810\u8A2D\u71DF\u5730\u914D\u7F6E")}_applyBuildSnap(e,t,n){let i=this.getBuildSpecs(),r=t,o=n,l=null;if(e.pairGroup){let c=1.05;for(let a of Object.values(i)){if(a.id===e.id||!a.visible()||!a.group||a.pairGroup!==e.pairGroup)continue;let h=a.group.position.x,u=a.group.position.z,p=e.snapStepX||e.radius+a.radius,d=e.snapStepZ||e.radius+a.radius;if(Math.hypot(t-h,n-u)>Math.max(p,d)+1.6)continue;let f=a.group.rotation.y,g=Math.cos(f),m=Math.sin(f),x=[[h+p*g,u-p*m],[h-p*g,u+p*m],[h+d*m,u+d*g],[h-d*m,u-d*g]];for(let[y,v]of x){let E=Math.hypot(t-y,n-v);E<c&&(c=E,r=y,o=v,l=f)}}}if(l===null)for(let c of Object.values(i))c.id===e.id||!c.visible()||!c.group||e.pairGroup&&c.pairGroup!==e.pairGroup||!e.pairGroup&&Math.hypot(t-c.group.position.x,n-c.group.position.z)>6.5||(Math.abs(r-c.group.position.x)<.32&&(r=c.group.position.x),Math.abs(o-c.group.position.z)<.32&&(o=c.group.position.z));return{x:r,z:o,snappedRot:l}}isBuildSpotValid(e,t,n){let i=this.getBuildSpecs(),r=i[e];if(!r)return!1;let o=Math.atan2(n,t),l=this._islandScaleFn?this._islandScaleFn(o):1,c=Math.max(4,14.2*l-r.radius*.45);if(Math.hypot(t,n)>c)return!1;for(let h of Object.values(i)){if(h.id===e||!h.visible()||!h.group)continue;let u=r.pairGroup&&h.pairGroup===r.pairGroup?.78:.88,p=(r.radius+h.radius)*u;if(Math.hypot(t-h.group.position.x,n-h.group.position.z)<p)return!1}let a=this.airshipDockMeta||{x:-7.1,z:-12.1};return!(Math.hypot(t-a.x,n-a.z)<r.radius+2.4)}saveCurrentCampLayout(e=null){let t=this.getBuildSpecs(),n=this.store?.camp?.campLayout||{},i={};Object.values(t).forEach(r=>{if(!r.group)return;let o=Math.round(r.group.position.x*100)/100,l=Math.round(r.group.position.z*100)/100,c=Math.round(r.group.rotation.y*1e3)/1e3;if(r.isPlacedDecor){this.store.updateDecorTreeTransform(r.id,o,l,c);return}let a=r.isTree&&(r.id===e||!r.group.visible||!!(n[r.id]?.removed&&!r.group.visible));i[r.id]={x:o,z:l,rot:c,...a?{removed:!0}:{}}}),this.store.saveCampLayout(i)}_updateBuildHighlight(e=!0){if(!this.buildHighlightMesh){let n=new mr(.88,1,36);n.rotateX(-Math.PI/2);let i=new Ht({color:3003583,side:Bn,transparent:!0,opacity:.9});this.buildHighlightMesh=new M(n,i),this.buildHighlightMesh.visible=!1,this.islandGroup.add(this.buildHighlightMesh)}if(this.mode!=="build"||!this.buildSelectedId){this.buildHighlightMesh.visible=!1;return}let t=this.getBuildSpecs()[this.buildSelectedId];if(!t||!t.group){this.buildHighlightMesh.visible=!1;return}this.buildHighlightMesh.visible=!0,this.buildHighlightMesh.position.set(t.group.position.x,t.group.position.y+.14,t.group.position.z),this.buildHighlightMesh.scale.setScalar(t.radius),this.buildHighlightMesh.material.color.setHex(e?3003583:15680580)}_rebuildFestivalScenery(){this.activeFestival&&(this.festivalGroup&&(Qn(this.festivalGroup),this.islandGroup.remove(this.festivalGroup),this.festivalGroup=null),this.festivalPoints&&(this.scene.remove(this.festivalPoints),this.festivalPoints.geometry&&this.festivalPoints.geometry.dispose(),this.festivalPoints.material&&this.festivalPoints.material.dispose(),this.festivalPoints=null),this.festivalSkyLanterns=[],this._buildFestivalScenery())}_bindEvents(){window.addEventListener("resize",()=>this._updateCameraPose());let e=0,t=0,n=new P;this.canvas.addEventListener("pointerdown",i=>{if(e=i.clientX,t=i.clientY,this.mode!=="build")return;let r=this.canvas.getBoundingClientRect();this.pointer.x=(i.clientX-r.left)/r.width*2-1,this.pointer.y=-((i.clientY-r.top)/r.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);let l=this.raycaster.intersectObjects(this.zoneHitMeshes,!1).find(c=>c.object.userData.buildId)?.object.userData.buildId||null;if(l){this.buildSelectedId!==l&&this.selectBuildItem(l);let c=this.getBuildSpecs()[l];c&&c.group&&(this.buildDragging=!0,this.buildDragLastValid={x:c.group.position.x,z:c.group.position.z},this.controls&&(this.controls.enabled=!1))}}),this.canvas.addEventListener("pointermove",i=>{if(this.mode!=="build"||!this.buildDragging||!this.buildSelectedId)return;let r=this.canvas.getBoundingClientRect();if(this.pointer.x=(i.clientX-r.left)/r.width*2-1,this.pointer.y=-((i.clientY-r.top)/r.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),!this.raycaster.ray.intersectPlane(this.buildGroundPlane,n))return;let o=this.getBuildSpecs()[this.buildSelectedId];if(!o||!o.group)return;let l=Math.atan2(n.z,n.x),c=this._islandScaleFn?this._islandScaleFn(l):1,a=Math.max(4,14.2*c-o.radius*.45),h=Math.hypot(n.x,n.z),u=h>a?n.x/h*a:n.x,p=h>a?n.z/h*a:n.z,d=this._applyBuildSnap(o,u,p),f=d.x,g=d.z,m=this.getGrassHeight?this.getGrassHeight(f,g):0;if(o.group.position.set(f,m,g),d.snappedRot!==null&&Math.abs(o.group.rotation.y-d.snappedRot)>.001&&(o.group.rotation.y=d.snappedRot,this.callbacks.onBuildSelect)){let y=(Math.round((d.snappedRot||0)*180/Math.PI)%360+360)%360;this.callbacks.onBuildSelect({id:o.id,label:o.label,isTree:!!o.isTree,rotDeg:y})}if(o.zoneId){let y=yi.find(v=>v.id===o.zoneId);y&&y.pos.set(f,m,g)}o.id==="campfire"&&this.fireLight&&this.fireLight.position.set(f,m+1.2,g);let x=this.isBuildSpotValid(o.id,f,g);this._updateBuildHighlight(x)}),this.canvas.addEventListener("pointerup",i=>{if(this.mode==="build"){if(this.buildDragging&&this.buildSelectedId){let l=this.getBuildSpecs()[this.buildSelectedId];if(this.buildDragging=!1,this.controls&&(this.controls.enabled=!0),l&&l.group){if(!this.isBuildSpotValid(l.id,l.group.position.x,l.group.position.z)&&this.buildDragLastValid){let a=this.buildDragLastValid.x,h=this.buildDragLastValid.z,u=this.getGrassHeight?this.getGrassHeight(a,h):0;if(l.group.position.set(a,u,h),l.zoneId){let p=yi.find(d=>d.id===l.zoneId);p&&p.pos.set(a,u,h)}l.id==="campfire"&&this.fireLight&&this.fireLight.position.set(a,u+1.2,h),this.store.toast("\u26A0\uFE0F \u6B64\u8655\u8207\u5176\u4ED6\u8A2D\u65BD\u6216\u908A\u754C\u91CD\u758A")}else this.saveCurrentCampLayout();this._updateBuildHighlight(!0)}this.buildDragLastValid=null;return}if(Math.hypot(i.clientX-e,i.clientY-t)<=8){let l=this.canvas.getBoundingClientRect();this.pointer.x=(i.clientX-l.left)/l.width*2-1,this.pointer.y=-((i.clientY-l.top)/l.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);let a=this.raycaster.intersectObjects(this.zoneHitMeshes,!1).find(h=>h.object.userData.buildId)?.object.userData.buildId||null;this.selectBuildItem(a)}return}if(Math.hypot(i.clientX-e,i.clientY-t)>8)return;let r=this.canvas.getBoundingClientRect();if(this.pointer.x=(i.clientX-r.left)/r.width*2-1,this.pointer.y=-((i.clientY-r.top)/r.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),this.mode==="tent"){let l=this.raycaster.intersectObjects(this.tentHitMeshes,!0);l.length>0&&l[0].object.userData.tentObj&&this.callbacks.onTentObjectClick&&this.callbacks.onTentObjectClick(l[0].object.userData.tentObj);return}let o=this.raycaster.intersectObjects(this.zoneHitMeshes,!1);o.length>0&&o[0].object.userData.zoneId&&this.callbacks.onZoneInteract&&this.callbacks.onZoneInteract(o[0].object.userData.zoneId)})}_updateAnimations(e){if(this.flameParts.forEach((n,i)=>{let r=.86+Math.sin(this.elapsed*(8.5+i*2.4)+i*1.3)*.18,o=.94+Math.cos(this.elapsed*(6+i*1.9)+i)*.08;n.scale.set(o,r,o),n.rotation.x=Math.sin(this.elapsed*(4.5+i)+i)*.09}),this.flameSparks&&this.flameSparks.forEach(n=>{let i=(this.elapsed*.9+n.userData.phase)%1.4;n.position.y=.45+i*.95,n.position.x=n.userData.baseX+Math.sin(this.elapsed*5+n.userData.phase)*.08,n.position.z=n.userData.baseZ+Math.cos(this.elapsed*4.5+n.userData.phase)*.08;let r=Math.max(.05,1-i/1.4);n.scale.setScalar(r)}),ze.water&&(ze.water.offset.y+=e*.85),this.swayingFlora&&this.swayingFlora.forEach(n=>{n.group.rotation.z=Math.sin(this.elapsed*2.1+n.phase)*n.amp,n.group.rotation.x=Math.cos(this.elapsed*1.6+n.phase*.7)*(n.amp*.65)}),this.distantIslands&&this.distantIslands.forEach(n=>{n.position.y=n.userData.baseY+Math.sin(this.elapsed*.75+n.userData.phase)*.35}),this.distantSpinners&&this.distantSpinners.forEach(n=>{n.mesh.rotation.y+=e*n.speed}),this.festivalPoints&&this.festivalPoints.geometry){let n=this.festivalPoints.geometry.getAttribute("position"),{mode:i,speeds:r,count:o}=this.festivalPoints.userData;for(let l=0;l<o;l++){let c=n.getX(l),a=n.getY(l),h=r[l]||1;i==="rise"?(a+=e*h,a>14&&(a=-1)):(a-=e*h,a<-2&&(a=16)),c+=Math.sin(this.elapsed*.9+l*.7)*e*.25,n.setXY(l,c,a)}n.needsUpdate=!0}if(this.festivalSkyLanterns&&this.festivalSkyLanterns.length&&this.festivalSkyLanterns.forEach(n=>{n.position.y+=e*n.userData.speed,n.position.x=n.userData.baseX+Math.sin(this.elapsed*.7+n.userData.phase)*.45,n.position.y>16&&(n.position.y=.5)}),this.airshipMesh){let n=this.airshipBaseY||2.6;this.airshipMesh.position.y=n+Math.sin(this.elapsed*1.35)*.14,this.airshipMesh.rotation.z=Math.sin(this.elapsed*.85)*.025,this.airshipMesh.rotation.x=Math.cos(this.elapsed*1.05)*.018}this.airshipProps&&this.airshipProps.length?this.airshipProps.forEach(n=>{n.rotation.x+=e*12}):this.airshipProp&&(this.airshipProp.rotation.x+=e*11),this.fireLight.intensity=2.3+Math.sin(this.elapsed*11)*.45,this.crystals.forEach((n,i)=>{n.rotation.y+=e*(.4+i%2*.2)}),this.clouds.forEach(n=>{n.userData.angle+=n.userData.speed*e,n.position.x=Math.cos(n.userData.angle)*n.userData.dist,n.position.z=Math.sin(n.userData.angle)*n.userData.dist}),this.eggsGroup.children.forEach((n,i)=>{n.rotation.z=Math.sin(this.elapsed*(n.userData.wobble||1.5)+i)*.16}),this.secondPastureEggsGroup&&this.secondPastureEggsGroup.children.forEach((n,i)=>{n.rotation.z=Math.sin(this.elapsed*(n.userData.wobble||1.5)+i)*.16});let t=this.pastureBounds||{minX:-1.62,maxX:1.62,minZ:-1.36,maxZ:1.36};this.animalActors.forEach((n,i)=>{let r=n.bounds||t,o=r.maxX-r.minX,l=r.maxZ-r.minZ;if(n.wait-=e,n.wait<=0){let f=n.mesh.position.x,g=n.mesh.position.z;for(let m=0;m<14;m++){let x=r.minX+Math.random()*o,y=r.minZ+Math.random()*l;if(n.nestCenter&&Math.hypot(x-n.nestCenter[0],y-n.nestCenter[1])<.85+n.radius)continue;let v=!0;for(let E=0;E<this.animalActors.length;E++){if(E===i)continue;let b=this.animalActors[E];if(b.group!==n.group)continue;let _=n.radius+b.radius+.22;if(Math.hypot(x-b.mesh.position.x,y-b.mesh.position.z)<_||Math.hypot(x-b.target.x,y-b.target.z)<_){v=!1;break}}if(v){f=x,g=y;break}}n.target.set(f,.08,g),n.wait=2.4+Math.random()*3.2}let c=n.target.x-n.mesh.position.x,a=n.target.z-n.mesh.position.z,h=Math.hypot(c,a),{headGroup:u,tail:p,statusSprite:d}=n.mesh.userData;if(h>.12){let f=Math.min(h,e*.78);n.mesh.position.x+=c/h*f,n.mesh.position.z+=a/h*f;let m=Math.atan2(c,a)-n.mesh.rotation.y;for(;m>Math.PI;)m-=Math.PI*2;for(;m<-Math.PI;)m+=Math.PI*2;n.mesh.rotation.y+=m*Math.min(1,e*8),n.mesh.position.y=.08+Math.abs(Math.sin(this.elapsed*7+i))*.06,u&&(u.rotation.x=Math.sin(this.elapsed*7+i)*.08,u.rotation.y=0)}else{n.mesh.position.y=.08;let f=this.elapsed*2.4+i*1.7;if(u)if(n.animalId==="chicken"||n.animalId==="duck"){let g=Math.max(0,Math.sin(f*2.2));u.rotation.x=g>.55?(g-.55)*1.35:0,u.rotation.y=Math.sin(f*.7)*.18}else n.animalId==="pig"?(u.rotation.x=.25+Math.max(0,Math.sin(f*1.8))*.3,u.rotation.y=Math.sin(f*3.1)*.16):(u.rotation.x=Math.max(0,Math.sin(f*.9))*.42,u.rotation.y=Math.sin(f*.5)*.12)}p&&(n.animalId==="cow"||n.animalId==="sheep"||n.animalId==="pig")&&(p.rotation.z=Math.sin(this.elapsed*5.2+i*2.1)*.32),d&&(d.position.y=1.15+Math.sin(this.elapsed*3.4+i)*.06)});for(let n=0;n<this.animalActors.length;n++)for(let i=n+1;i<this.animalActors.length;i++){let r=this.animalActors[n],o=this.animalActors[i];if(r.group!==o.group)continue;let l=o.mesh.position.x-r.mesh.position.x,c=o.mesh.position.z-r.mesh.position.z,a=Math.hypot(l,c),h=r.radius+o.radius+.16;if(a<h){a<.001&&(l=1,c=0,a=1);let u=(h-a)*.5,p=l/a,d=c/a;r.mesh.position.x-=p*u,r.mesh.position.z-=d*u,o.mesh.position.x+=p*u,o.mesh.position.z+=d*u,(Math.hypot(r.target.x-o.mesh.position.x,r.target.z-o.mesh.position.z)<h||Math.hypot(r.target.x-r.mesh.position.x,r.target.z-r.mesh.position.z)<.35)&&(r.target.set(r.mesh.position.x,.08,r.mesh.position.z),r.wait=Math.max(r.wait,1.2+Math.random()*1.5)),(Math.hypot(o.target.x-r.mesh.position.x,o.target.z-r.mesh.position.z)<h||Math.hypot(o.target.x-o.mesh.position.x,o.target.z-o.mesh.position.z)<.35)&&(o.target.set(o.mesh.position.x,.08,o.mesh.position.z),o.wait=Math.max(o.wait,1.2+Math.random()*1.5))}}this.animalActors.forEach(n=>{let i=n.bounds||t;if(n.mesh.position.x=Mt.clamp(n.mesh.position.x,i.minX,i.maxX),n.mesh.position.z=Mt.clamp(n.mesh.position.z,i.minZ,i.maxZ),n.nestCenter){let r=n.mesh.position.x-n.nestCenter[0],o=n.mesh.position.z-n.nestCenter[1],l=Math.hypot(r,o),c=.8+n.radius;l<c&&l>.001&&(n.mesh.position.x=n.nestCenter[0]+r/l*c,n.mesh.position.z=n.nestCenter[1]+o/l*c)}n.target.x=Mt.clamp(n.target.x,i.minX,i.maxX),n.target.z=Mt.clamp(n.target.z,i.minZ,i.maxZ)})}_updateLabelPositions(){if(this.mode!=="island")return;let e=window.innerWidth,t=window.innerHeight;yi.forEach(n=>{let i=this.zoneLabels[n.id];if(!i)return;let r=new P(n.pos.x,n.labelY??2.2,n.pos.z).project(this.camera);if(r.z>1)i.style.opacity="0",i.style.pointerEvents="none";else{let o=(r.x*.5+.5)*e,l=(-r.y*.5+.5)*t;i.style.opacity="1",i.style.pointerEvents="auto",i.style.transform=`translate(-50%, -50%) translate(${o}px, ${l}px)`}})}_animate(){requestAnimationFrame(()=>this._animate());let e=Math.min(.05,this.clock.getDelta());if(!(this._contextLost||document.visibilityState==="hidden")){if(this.elapsed+=e,this._updateAnimations(e),this.tentCtrl&&this.tentCtrl.update(e,this.elapsed),this.controls){if(this.mode!=="tent"){let t=this.controls.target.x,n=this.controls.target.z,i=Mt.clamp(t,-11,11),r=Mt.clamp(n,-11,11);(i!==t||r!==n)&&(this.camera.position.x+=i-t,this.camera.position.z+=r-n,this.controls.target.x=i,this.controls.target.z=r),this.controls.target.y!==0&&(this.camera.position.y-=this.controls.target.y,this.controls.target.y=0)}this.controls.update()}this.renderer.render(this.scene,this.camera),this._updateLabelPositions()}}};var ea={egg_chicken:`<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <radialGradient id="ic_chk" cx="42%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="65%" stop-color="#facc15"/>
        <stop offset="100%" stop-color="#eab308"/>
      </radialGradient>
    </defs>
    <ellipse cx="24" cy="42" rx="12" ry="2.6" fill="#000" opacity="0.22"/>
    <path d="M20 35 V40 M18 40 H22 M27 35 V40 M25 40 H29" stroke="#ea580c" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M22 12 Q24 6.5 27 10.5 Q30 6.5 31 12" fill="#f97316" stroke="#9a3412" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M10 24 Q9 19 14 21 Q17 12 27 12 Q36 12 36 22 Q36 35 23 36 Q12 36 10 24 Z" fill="url(#ic_chk)" stroke="#854d0e" stroke-width="2" stroke-linejoin="round"/>
    <path d="M35 20 L41 22 L35.5 25 Z" fill="#fb923c" stroke="#9a3412" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M17 24 Q22 22 25 27 Q21 31 16 28 Z" fill="#fde047" stroke="#ca8a04" stroke-width="1.5" stroke-linejoin="round"/>
    <circle cx="30" cy="19.5" r="2.1" fill="#1e293b"/>
    <circle cx="30.7" cy="18.8" r="0.75" fill="#fff"/>
    <ellipse cx="27.5" cy="23" rx="2.2" ry="1.2" fill="#fb7185" opacity="0.65"/>
  </svg>`,egg_duck:`<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <radialGradient id="ic_dck" cx="42%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#fef9c3"/>
        <stop offset="65%" stop-color="#fde047"/>
        <stop offset="100%" stop-color="#eab308"/>
      </radialGradient>
    </defs>
    <ellipse cx="24" cy="42" rx="13" ry="2.6" fill="#000" opacity="0.22"/>
    <path d="M21 35 V40 M18 40 H23 M28 35 V40 M26 40 H31" stroke="#ea580c" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M9 24 Q7 18 13 21 Q16 20 19 22 Q20 11 29 11 Q36 11 36 19 Q36 24 33 26 Q35 35 22 36 Q11 36 9 24 Z" fill="url(#ic_dck)" stroke="#a16207" stroke-width="2" stroke-linejoin="round"/>
    <ellipse cx="38" cy="20" rx="4.8" ry="2.5" fill="#fb923c" stroke="#9a3412" stroke-width="1.6"/>
    <path d="M16 25 Q22 23 25 28 Q21 32 16 29 Z" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5" stroke-linejoin="round"/>
    <circle cx="30.5" cy="16.5" r="2" fill="#1e293b"/>
    <circle cx="31.2" cy="15.8" r="0.75" fill="#fff"/>
    <ellipse cx="28" cy="20" rx="2.1" ry="1.2" fill="#fb7185" opacity="0.6"/>
  </svg>`,egg_pig:`<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <radialGradient id="ic_pig" cx="45%" cy="35%" r="68%">
        <stop offset="0%" stop-color="#fce7f3"/>
        <stop offset="55%" stop-color="#f9a8d4"/>
        <stop offset="100%" stop-color="#f472b6"/>
      </radialGradient>
    </defs>
    <ellipse cx="24" cy="41.5" rx="14" ry="2.8" fill="#000" opacity="0.22"/>
    <path d="M9 22 Q5 19 8 17 Q11 16 9 20" stroke="#db2777" stroke-width="2" stroke-linecap="round" fill="none"/>
    <rect x="13" y="32" width="4.2" height="7" rx="2" fill="#f472b6" stroke="#9d174d" stroke-width="1.6"/>
    <rect x="20" y="33" width="4.2" height="6.5" rx="2" fill="#ec4899" stroke="#9d174d" stroke-width="1.6"/>
    <rect x="28" y="32" width="4.2" height="7" rx="2" fill="#f472b6" stroke="#9d174d" stroke-width="1.6"/>
    <path d="M27 14 L29 8 L34 13 Z" fill="#f472b6" stroke="#9d174d" stroke-width="1.8" stroke-linejoin="round"/>
    <ellipse cx="23.5" cy="25.5" rx="14" ry="10.5" fill="url(#ic_pig)" stroke="#9d174d" stroke-width="2"/>
    <circle cx="31.5" cy="22.5" r="8.5" fill="url(#ic_pig)" stroke="#9d174d" stroke-width="2"/>
    <ellipse cx="39.5" cy="24.5" rx="3.4" ry="4.4" fill="#f472b6" stroke="#9d174d" stroke-width="1.6"/>
    <circle cx="39.8" cy="23.5" r="1" fill="#831843"/>
    <circle cx="39.8" cy="25.8" r="1" fill="#831843"/>
    <circle cx="32.5" cy="20" r="2" fill="#1e293b"/>
    <circle cx="33.2" cy="19.3" r="0.7" fill="#fff"/>
    <ellipse cx="29.5" cy="23.8" rx="2.1" ry="1.2" fill="#fb7185" opacity="0.65"/>
  </svg>`,egg_sheep:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="41.5" rx="14" ry="2.8" fill="#000" opacity="0.22"/>
    <rect x="13" y="32" width="4" height="7" rx="2" fill="#475569" stroke="#1e293b" stroke-width="1.5"/>
    <rect x="20" y="33" width="4" height="6.5" rx="2" fill="#334155" stroke="#1e293b" stroke-width="1.5"/>
    <rect x="28" y="32" width="4" height="7" rx="2" fill="#475569" stroke="#1e293b" stroke-width="1.5"/>
    <path d="M9 24 Q7 17 14 15 Q18 10 25 13 Q32 11 35 18 Q39 23 34 29 Q29 35 21 34 Q13 35 10 29 Q7 27 9 24 Z" fill="#ffffff" stroke="#64748b" stroke-width="2" stroke-linejoin="round"/>
    <ellipse cx="34.5" cy="23" rx="6.8" ry="6.2" fill="#f3d8bc" stroke="#78350f" stroke-width="1.8"/>
    <ellipse cx="29.5" cy="22" rx="3.4" ry="2" transform="rotate(-35 29.5 22)" fill="#475569" stroke="#1e293b" stroke-width="1.4"/>
    <path d="M30 16.5 Q34 13.5 38 17 Q35 19.5 31 18.5 Z" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>
    <circle cx="35.5" cy="22" r="1.85" fill="#1e293b"/>
    <circle cx="36.1" cy="21.3" r="0.65" fill="#fff"/>
    <ellipse cx="33" cy="25" rx="1.8" ry="1" fill="#fb7185" opacity="0.6"/>
  </svg>`,egg_cow:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="41.5" rx="14.5" ry="2.8" fill="#000" opacity="0.22"/>
    <path d="M9 22 Q5 26 7 31" stroke="#334155" stroke-width="2" stroke-linecap="round"/>
    <circle cx="7" cy="31.5" r="1.8" fill="#334155"/>
    <rect x="12" y="32" width="4.2" height="7" rx="1.8" fill="#f8fafc" stroke="#334155" stroke-width="1.6"/>
    <rect x="19" y="33" width="4.2" height="6.5" rx="1.8" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>
    <rect x="28" y="32" width="4.2" height="7" rx="1.8" fill="#f8fafc" stroke="#334155" stroke-width="1.6"/>
    <ellipse cx="22.5" cy="25.5" rx="13.5" ry="10" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
    <path d="M14 19 Q21 17 20 24 Q15 26 12 22 Z" fill="#334155"/>
    <path d="M23 28 Q27 26 28 31 Q24 33 21 30 Z" fill="#334155"/>
    <path d="M29 14 Q28 9 32 11.5" fill="#fde68a" stroke="#78350f" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M36 14 Q39 9 35 12" fill="#fde68a" stroke="#78350f" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="33" cy="21" r="7.8" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
    <ellipse cx="26.5" cy="18.5" rx="3.2" ry="1.8" transform="rotate(-25 26.5 18.5)" fill="#334155"/>
    <ellipse cx="37.5" cy="24.5" rx="4.8" ry="3.8" fill="#fbcfe8" stroke="#be185d" stroke-width="1.5"/>
    <circle cx="36.5" cy="24.5" r="1" fill="#9d174d"/>
    <circle cx="39.2" cy="24.5" r="1" fill="#9d174d"/>
    <circle cx="33.5" cy="19" r="1.9" fill="#0f172a"/>
    <circle cx="34.1" cy="18.3" r="0.65" fill="#fff"/>
  </svg>`,crop_sweet_potato:`<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <linearGradient id="ic_sp" x1="15%" y1="20%" x2="85%" y2="85%">
        <stop offset="0%" stop-color="#db2777"/>
        <stop offset="55%" stop-color="#9d174d"/>
        <stop offset="100%" stop-color="#500724"/>
      </linearGradient>
    </defs>
    <ellipse cx="24" cy="39.5" rx="12" ry="3" fill="#000" opacity="0.22"/>
    <path d="M29 17 Q34 8 41 11 Q38 17 31 19" fill="#22c55e" stroke="#14532d" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M25 18 Q25 10 31 9 Q31 15 27 19" fill="#4ade80" stroke="#14532d" stroke-width="1.5" stroke-linejoin="round"/>
    <ellipse cx="23" cy="27" rx="14.5" ry="9" transform="rotate(-22 23 27)" fill="url(#ic_sp)" stroke="#500724" stroke-width="2"/>
    <ellipse cx="20.5" cy="24" rx="7" ry="2.6" transform="rotate(-22 20.5 24)" fill="#f472b6" opacity="0.45"/>
    <circle cx="15" cy="30" r="1" fill="#fde047" opacity="0.7"/>
    <circle cx="29" cy="26" r="1" fill="#fde047" opacity="0.7"/>
  </svg>`,crop_corn:`<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <linearGradient id="ic_crn" x1="25%" y1="15%" x2="75%" y2="85%">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="60%" stop-color="#facc15"/>
        <stop offset="100%" stop-color="#ca8a04"/>
      </linearGradient>
    </defs>
    <ellipse cx="24" cy="41.5" rx="10" ry="2.8" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="22.5" rx="8.2" ry="14.5" fill="url(#ic_crn)" stroke="#854d0e" stroke-width="2"/>
    <path d="M18 15 H30 M16.8 20 H31.2 M16.8 25 H31.2 M18 30 H30" stroke="#ca8a04" stroke-width="1.4"/>
    <path d="M21 10 V34 M27 10 V34" stroke="#ca8a04" stroke-width="1.2" opacity="0.65"/>
    <ellipse cx="20.5" cy="17" rx="2" ry="6" fill="#fff" opacity="0.35"/>
    <path d="M14 23 Q12 38 24 41.5 Q19 33 18 24 Z" fill="#22c55e" stroke="#14532d" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M34 23 Q36 38 24 41.5 Q29 33 30 24 Z" fill="#16a34a" stroke="#14532d" stroke-width="1.8" stroke-linejoin="round"/>
  </svg>`,crop_tomato:`<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <radialGradient id="ic_tom" cx="35%" cy="30%" r="68%">
        <stop offset="0%" stop-color="#fca5a5"/>
        <stop offset="35%" stop-color="#ef4444"/>
        <stop offset="100%" stop-color="#991b1b"/>
      </radialGradient>
    </defs>
    <ellipse cx="24" cy="40.5" rx="12.5" ry="3" fill="#000" opacity="0.22"/>
    <circle cx="24" cy="27" r="13.5" fill="url(#ic_tom)" stroke="#7f1d1d" stroke-width="2"/>
    <ellipse cx="18.5" cy="21" rx="4.2" ry="2.2" transform="rotate(-30 18.5 21)" fill="#fff" opacity="0.55"/>
    <path d="M24 14 L18.5 8.5 L24 10.5 L29.5 8.5 Z" fill="#22c55e" stroke="#14532d" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M16 15.5 Q24 12.5 32 15.5" stroke="#15803d" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`,crop_strawberry:`<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <radialGradient id="ic_str" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#fda4af"/>
        <stop offset="40%" stop-color="#f43f5e"/>
        <stop offset="100%" stop-color="#9f1239"/>
      </radialGradient>
    </defs>
    <ellipse cx="24" cy="41" rx="10" ry="2.8" fill="#000" opacity="0.22"/>
    <path d="M12 20 Q12 13 24 14 Q36 13 36 20 Q35 34 24 40 Q13 34 12 20 Z" fill="url(#ic_str)" stroke="#881337" stroke-width="2"/>
    <ellipse cx="18" cy="20" rx="3" ry="1.8" transform="rotate(-25 18 20)" fill="#fff" opacity="0.42"/>
    <path d="M15.5 14 L24 8 L32.5 14 L24 16.5 Z" fill="#22c55e" stroke="#14532d" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="19" cy="23.5" r="1.25" fill="#fde047"/>
    <circle cx="25" cy="21.5" r="1.25" fill="#fde047"/>
    <circle cx="29.5" cy="25.5" r="1.25" fill="#fde047"/>
    <circle cx="21.5" cy="29.5" r="1.25" fill="#fde047"/>
    <circle cx="26.5" cy="32.5" r="1.25" fill="#fde047"/>
  </svg>`,crop_pumpkin:`<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <linearGradient id="ic_pmp" x1="20%" y1="15%" x2="80%" y2="85%">
        <stop offset="0%" stop-color="#fdba74"/>
        <stop offset="45%" stop-color="#f97316"/>
        <stop offset="100%" stop-color="#c2410c"/>
      </linearGradient>
    </defs>
    <ellipse cx="24" cy="40.5" rx="14" ry="3" fill="#000" opacity="0.22"/>
    <path d="M23 16 Q24 8.5 30 9.5" stroke="#15803d" stroke-width="3.2" stroke-linecap="round"/>
    <ellipse cx="16.5" cy="28" rx="8.5" ry="11.5" fill="#ea580c" stroke="#7c2d12" stroke-width="1.8"/>
    <ellipse cx="31.5" cy="28" rx="8.5" ry="11.5" fill="#ea580c" stroke="#7c2d12" stroke-width="1.8"/>
    <ellipse cx="24" cy="28" rx="8.2" ry="12" fill="url(#ic_pmp)" stroke="#7c2d12" stroke-width="1.8"/>
    <ellipse cx="22" cy="22" rx="2.4" ry="4.5" fill="#fff" opacity="0.32"/>
  </svg>`,meat_chicken:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="12" ry="2.8" fill="#000" opacity="0.22"/>
    <path d="M15 28 L8.5 34.5" stroke="#fef3c7" stroke-width="5.5" stroke-linecap="round"/>
    <circle cx="8" cy="35" r="3.2" fill="#fef3c7" stroke="#b45309" stroke-width="1.3"/>
    <path d="M14 28 Q12 15 24 14 Q35 13 35 23.5 Q35 32.5 23 32.5 Z" fill="#fb923c" stroke="#7c2d12" stroke-width="2"/>
    <ellipse cx="25" cy="20" rx="5.5" ry="2.5" transform="rotate(-15 25 20)" fill="#fed7aa" opacity="0.6"/>
  </svg>`,meat_duck:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="12" ry="2.8" fill="#000" opacity="0.22"/>
    <path d="M14 30 L8.5 35.5" stroke="#fef3c7" stroke-width="4.8" stroke-linecap="round"/>
    <circle cx="8" cy="36" r="2.8" fill="#fef3c7" stroke="#b45309" stroke-width="1.2"/>
    <ellipse cx="26" cy="23.5" rx="12.5" ry="9.5" transform="rotate(-18 26 23.5)" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>
    <ellipse cx="27.5" cy="21" rx="6" ry="3" transform="rotate(-18 27.5 21)" fill="#fca5a5" opacity="0.5"/>
  </svg>`,meat_pig:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="13" ry="2.8" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="25" rx="14.5" ry="11" fill="#fb7185" stroke="#881337" stroke-width="2"/>
    <ellipse cx="24" cy="25" rx="10" ry="7" fill="#fecdd3"/>
    <circle cx="22" cy="25" r="3" fill="#fef3c7" stroke="#881337" stroke-width="1.4"/>
    <path d="M16 18 Q24 16 32 18" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity="0.7"/>
  </svg>`,meat_sheep:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="12.5" ry="2.8" fill="#000" opacity="0.22"/>
    <path d="M13 33 L9 37" stroke="#fef3c7" stroke-width="4.5" stroke-linecap="round"/>
    <ellipse cx="26" cy="24" rx="13" ry="10.5" transform="rotate(-14 26 24)" fill="#e11d48" stroke="#881337" stroke-width="2"/>
    <path d="M18 22 Q25 18 33 21" stroke="#fecdd3" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`,meat_cow:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="13.5" ry="2.8" fill="#000" opacity="0.22"/>
    <path d="M10 25 Q10 14 25 14 Q38 14 38 24 Q38 35 23 35 Q10 35 10 25 Z" fill="#b91c1c" stroke="#450a0a" stroke-width="2"/>
    <path d="M15 20 Q22 23 28 19 M18 28 Q26 26 32 29" stroke="#fecdd3" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="20" cy="23" r="2.2" fill="#fef3c7"/>
  </svg>`,prod_egg_chicken:`<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <radialGradient id="ic_pe1" cx="38%" cy="30%" r="68%">
        <stop offset="0%" stop-color="#fffbeb"/>
        <stop offset="65%" stop-color="#fde68a"/>
        <stop offset="100%" stop-color="#d97706"/>
      </radialGradient>
    </defs>
    <ellipse cx="24" cy="40.5" rx="11" ry="2.8" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="26" rx="12.5" ry="15" fill="url(#ic_pe1)" stroke="#92400e" stroke-width="2"/>
    <ellipse cx="19" cy="19" rx="3.2" ry="5.5" transform="rotate(-15 19 19)" fill="#fff" opacity="0.65"/>
  </svg>`,prod_egg_duck:`<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <radialGradient id="ic_pe2" cx="38%" cy="30%" r="68%">
        <stop offset="0%" stop-color="#ecfeff"/>
        <stop offset="65%" stop-color="#a5f3fc"/>
        <stop offset="100%" stop-color="#0891b2"/>
      </radialGradient>
    </defs>
    <ellipse cx="24" cy="40.5" rx="11" ry="2.8" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="26" rx="12.5" ry="15" fill="url(#ic_pe2)" stroke="#155e75" stroke-width="2"/>
    <ellipse cx="19" cy="19" rx="3.2" ry="5.5" transform="rotate(-15 19 19)" fill="#fff" opacity="0.65"/>
  </svg>`,prod_wool:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="13" ry="3" fill="#000" opacity="0.22"/>
    <circle cx="24" cy="25" r="13.5" fill="#f8fafc" stroke="#475569" stroke-width="2"/>
    <path d="M13 20 Q24 15 35 20 M12 26 Q24 22 36 26 M15 32 Q24 29 33 32" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
    <path d="M32 34 Q38 36 40 31" stroke="#cbd5e1" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`,prod_milk:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="41.5" rx="9" ry="2.5" fill="#000" opacity="0.22"/>
    <path d="M18 11 H30 L32 19 V38 A3 3 0 0 1 29 41 H19 A3 3 0 0 1 16 38 V19 Z" fill="#f8fafc" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>
    <rect x="17" y="7" width="14" height="5" rx="2" fill="#38bdf8" stroke="#0369a1" stroke-width="1.6"/>
    <rect x="16.5" y="23" width="15" height="9" fill="#0ea5e9"/>
    <path d="M19 27.5 H29" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
  </svg>`,dish_roasted_sweet_potato:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="14" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="15" ry="5.5" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <ellipse cx="24" cy="27" rx="13" ry="7.5" transform="rotate(-12 24 27)" fill="#9d174d" stroke="#500724" stroke-width="1.8"/>
    <ellipse cx="24" cy="26" rx="7" ry="4.2" transform="rotate(-12 24 26)" fill="#facc15"/>
    <path d="M18 14 Q16 10 19 7 M26 13 Q24 9 27 6" stroke="#fed7aa" stroke-width="2" stroke-linecap="round" opacity="0.8"/>
  </svg>`,dish_butter_corn:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="14" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="15" ry="5.5" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <ellipse cx="24" cy="26" rx="13" ry="6.5" fill="#facc15" stroke="#a16207" stroke-width="1.8"/>
    <path d="M15 24 H33 M15 28 H33" stroke="#ca8a04" stroke-width="1.2"/>
    <rect x="20" y="19" width="8" height="5" rx="1.5" fill="#fef08a" stroke="#ca8a04" stroke-width="1.4"/>
  </svg>`,dish_grilled_chicken:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="15" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="16" ry="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <path d="M14 29 L9 33" stroke="#fef3c7" stroke-width="4.5" stroke-linecap="round"/>
    <ellipse cx="25" cy="25" rx="11.5" ry="8" fill="#d97706" stroke="#78350f" stroke-width="1.8"/>
    <path d="M19 22 L23 27 M25 21 L29 26" stroke="#78350f" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="32" cy="28" r="2.2" fill="#22c55e"/>
  </svg>`,dish_omelet:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="15" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="33" rx="16" ry="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <ellipse cx="24" cy="27" rx="12.5" ry="7.5" fill="#fde047" stroke="#ca8a04" stroke-width="1.8"/>
    <path d="M16 25 Q24 29 32 25" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="22" cy="24" r="1.4" fill="#22c55e"/>
    <circle cx="27" cy="24.5" r="1.4" fill="#22c55e"/>
  </svg>`,dish_tomato_soup:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="13" ry="3" fill="#000" opacity="0.22"/>
    <path d="M10 24 H38 Q37 38 24 38 Q11 38 10 24 Z" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
    <ellipse cx="24" cy="24" rx="14" ry="5" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.6"/>
    <path d="M19 24 Q24 26 29 23" stroke="#fef3c7" stroke-width="2" stroke-linecap="round"/>
    <path d="M19 14 Q17 10 20 7 M27 13 Q25 9 28 6" stroke="#fca5a5" stroke-width="2" stroke-linecap="round"/>
  </svg>`,dish_salted_duck_egg:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="14" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="15" ry="5.5" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <ellipse cx="18" cy="27" rx="7.5" ry="6.5" fill="#f8fafc" stroke="#475569" stroke-width="1.6"/>
    <circle cx="18" cy="27" r="3.6" fill="#f97316"/>
    <ellipse cx="30" cy="27" rx="7.5" ry="6.5" fill="#f8fafc" stroke="#475569" stroke-width="1.6"/>
    <circle cx="30" cy="27" r="3.6" fill="#f97316"/>
  </svg>`,dish_strawberry_jam:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="41" rx="10" ry="2.5" fill="#000" opacity="0.22"/>
    <rect x="14" y="16" width="20" height="23" rx="5" fill="#f43f5e" stroke="#881337" stroke-width="2"/>
    <rect x="15" y="10" width="18" height="6" rx="2" fill="#e2e8f0" stroke="#475569" stroke-width="1.6"/>
    <rect x="17" y="23" width="14" height="9" rx="2" fill="#fff1f2"/>
    <circle cx="24" cy="27.5" r="2.8" fill="#e11d48"/>
  </svg>`,dish_strawberry_milk:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="41.5" rx="9" ry="2.5" fill="#000" opacity="0.22"/>
    <path d="M17 16 H31 L29 40 H19 Z" fill="#fbcfe8" stroke="#be185d" stroke-width="2" stroke-linejoin="round"/>
    <path d="M26 16 L31 7" stroke="#f43f5e" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="22" cy="14" r="3.2" fill="#f43f5e" stroke="#881337" stroke-width="1.2"/>
  </svg>`,dish_pumpkin_soup:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="13" ry="3" fill="#000" opacity="0.22"/>
    <path d="M10 24 H38 Q37 38 24 38 Q11 38 10 24 Z" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
    <ellipse cx="24" cy="24" rx="14" ry="5" fill="#f97316" stroke="#9a3412" stroke-width="1.6"/>
    <circle cx="24" cy="24" r="2.4" fill="#fef08a"/>
    <path d="M20 14 Q18 10 21 7 M28 13 Q26 9 29 6" stroke="#fed7aa" stroke-width="2" stroke-linecap="round"/>
  </svg>`,dish_creamy_pumpkin_soup:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="13" ry="3" fill="#000" opacity="0.22"/>
    <path d="M10 24 H38 Q37 38 24 38 Q11 38 10 24 Z" fill="#fef3c7" stroke="#78350f" stroke-width="2"/>
    <ellipse cx="24" cy="24" rx="14" ry="5" fill="#fb923c" stroke="#9a3412" stroke-width="1.6"/>
    <path d="M18 24 Q24 21 30 24 Q24 27 18 24 Z" fill="#fffbeb"/>
    <circle cx="24" cy="24" r="1.5" fill="#22c55e"/>
  </svg>`,dish_roast_duck:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="15" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="16" ry="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <ellipse cx="24" cy="26" rx="12.5" ry="8" fill="#b45309" stroke="#451a03" stroke-width="1.8"/>
    <ellipse cx="22" cy="23" rx="6" ry="2.5" fill="#fbbf24" opacity="0.45"/>
    <circle cx="33" cy="29" r="2.2" fill="#22c55e"/>
  </svg>`,dish_smoked_bacon:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="15" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="16" ry="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <path d="M12 27 Q18 21 24 25 Q30 29 36 23" stroke="#e11d48" stroke-width="6" stroke-linecap="round"/>
    <path d="M12 27 Q18 21 24 25 Q30 29 36 23" stroke="#fecdd3" stroke-width="2" stroke-linecap="round"/>
  </svg>`,dish_roast_lamb:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="15" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="16" ry="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <path d="M14 29 L9 33" stroke="#fef3c7" stroke-width="4.5" stroke-linecap="round"/>
    <ellipse cx="25" cy="25" rx="12" ry="8" fill="#9a3412" stroke="#431407" stroke-width="1.8"/>
    <path d="M21 22 H29" stroke="#fed7aa" stroke-width="2" stroke-linecap="round"/>
  </svg>`,dish_charcoal_steak:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="15" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="16" ry="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <ellipse cx="24" cy="26" rx="12.5" ry="7.5" fill="#7f1d1d" stroke="#450a0a" stroke-width="1.8"/>
    <path d="M17 23 L22 29 M23 22 L28 28 M29 23 L32 27" stroke="#450a0a" stroke-width="2" stroke-linecap="round"/>
    <rect x="21" y="21" width="6" height="4" rx="1" fill="#fde047"/>
  </svg>`,dish_chicken_corn_soup:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="13" ry="3" fill="#000" opacity="0.22"/>
    <path d="M10 24 H38 Q37 38 24 38 Q11 38 10 24 Z" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
    <ellipse cx="24" cy="24" rx="14" ry="5" fill="#fde047" stroke="#ca8a04" stroke-width="1.6"/>
    <circle cx="20" cy="24" r="1.6" fill="#f97316"/>
    <circle cx="26" cy="23.5" r="1.6" fill="#f97316"/>
    <circle cx="24" cy="25.5" r="1.4" fill="#22c55e"/>
  </svg>`,dish_pumpkin_pork:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="15" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="16" ry="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <ellipse cx="20" cy="26" rx="7" ry="6" fill="#f97316" stroke="#9a3412" stroke-width="1.6"/>
    <ellipse cx="29" cy="27" rx="7" ry="5.5" fill="#e11d48" stroke="#881337" stroke-width="1.6"/>
  </svg>`,dish_beef_tomato_stew:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="13" ry="3" fill="#000" opacity="0.22"/>
    <path d="M9 22 H39 Q38 38 24 38 Q10 38 9 22 Z" fill="#334155" stroke="#0f172a" stroke-width="2"/>
    <ellipse cx="24" cy="22" rx="14.5" ry="5.5" fill="#991b1b" stroke="#450a0a" stroke-width="1.6"/>
    <rect x="16" y="20" width="5" height="4" rx="1" fill="#78350f"/>
    <rect x="25" y="21" width="5" height="4" rx="1" fill="#78350f"/>
    <circle cx="22" cy="22" r="2.2" fill="#ef4444"/>
    <circle cx="29" cy="20.5" r="1.6" fill="#22c55e"/>
  </svg>`};function rf(s){return`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="43" rx="12" ry="2.5" fill="#000" opacity="0.22"/>
    <rect x="9" y="8" width="30" height="34" rx="5" fill="#e7cfa8" stroke="#78350f" stroke-width="2"/>
    <path d="M9 14 H39" stroke="#92400e" stroke-width="1.6"/>
    <rect x="12" y="17" width="24" height="21" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
    <g transform="translate(12 16) scale(0.5)">${s.replace(/<svg[^>]*>|<\/svg>/g,"").replace(/id="ic_/g,'id="seed_ic_').replace(/url\(#ic_/g,"url(#seed_ic_")}</g>
    <circle cx="36" cy="37" r="6.5" fill="#22c55e" stroke="#14532d" stroke-width="1.6"/>
    <path d="M36 40 V34 M36 36 Q39 33 40 35" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`}function ft(s,e="\u{1F4E6}",t=""){let n=t?`rpg-svg-icon sz-${t}`:"rpg-svg-icon";if(ea[s])return`<span class="${n}">${ea[s]}</span>`;if(s.startsWith("seed_")){let i="crop_"+s.slice(5);if(ea[i])return`<span class="${n}">${rf(ea[i])}</span>`}return`<span class="rpg-emoji-fallback">${e}</span>`}var Me=s=>document.getElementById(s),ce=new Zo,at=null,Qt=null,vi="buy";var Bs="campfire",_r=null;function ei(s){let e=Me("toast");e&&(e.textContent=s,e.classList.add("show"),clearTimeout(ei._t),ei._t=setTimeout(()=>e.classList.remove("show"),2600))}ce.onToast(ei);function xd(){Me("hudCoins").textContent=ce.coins.toLocaleString(),Me("hudName").textContent=ce.nickname||"\u6C42\u751F\u5192\u96AA\u8005";let s=Object.values(ce.camp.bag).reduce((l,c)=>l+(Number(c)||0),0);Me("hudBagCount").textContent=String(s);let e=Me("hudFriendBadge");if(e){let l=Number(ce.unreadSocial||0);e.textContent=l>9?"9+":String(l),e.style.display=l>0?"inline-block":"none"}let t=Me("hudRadarCount");if(t){let l=Number(ce.onlineCount||0);t.textContent=l>0?`${l}\u4EBA`:"\u5728\u7DDA"}let n=new Date,i=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,r=Me("btnDailyClaim");if(r){let l=ce.lastClaimDate===i;r.textContent=l?"\u2705 \u5DF2\u7C3D\u5230":"\u{1FA82} \u7C3D\u5230 +100",r.className=`hud-mini-btn ${l?"done":"ready"}`}let o=Me("btnReliefClaim");if(o){let l=ce.coins<50;o.textContent=l?"\u{1F6DF} \u9818\u6551\u6FDF +100":"\u{1F6DF} \u6551\u6FDF\u91D1",o.className=`hud-mini-btn ${l?"relief-ready":"done"}`}}function $i(){ta();let s=Me("feedPromptBackdrop"),e=Me("feedPromptBody");s&&s.classList.remove("active"),e&&(e.innerHTML="")}function Ei(){$i(),Qt=null,Me("modalBackdrop").classList.remove("active"),Me("modalBody").innerHTML="",ta()}var _d=0;function On(s,e,t){_d=Date.now(),Qt={type:s,title:e,renderFn:t},Me("modalTitle").textContent=typeof e=="function"?e():e,Me("modalBackdrop").classList.add("active"),t()}function _i(){Qt&&typeof Qt.renderFn=="function"&&(typeof Qt.title=="function"&&(Me("modalTitle").textContent=Qt.title()),Qt.renderFn())}var vr="sweet_potato";function of(){On("farm",()=>ce.hasSecondFarm()?`${ce.hasGreenhouse()&&ce.hasGreenhouse2()?"\u{1F33F} \u96D9\u5340\u6EAB\u5BA4\u8FB2\u7530":"\u{1F33E} \u96D9\u5340\u8FB2\u7530"}\uFF08\u5171 ${ce.getUnlockedPlotCount()} \u683C\uFF09`:ce.hasGreenhouse()?"\u{1F33F} \u6EAB\u5BA4\u8FB2\u7530\uFF08\u52A0\u901F 35% \xB7 \u96E2\u7DDA\u7167\u5E38\u6210\u9577\uFF09":"\u{1F331} \u6236\u5916\u8FB2\u5730\uFF08\u96E2\u7DDA\u7167\u5E38\u6210\u9577\uFF09",()=>{let e=ce.getUnlockedPlotCount(),t=ce.hasGreenhouse(),n=ce.hasSecondFarm(),i=Date.now(),r=Me("modalBody"),o=Object.values(kt).map(h=>{let u=ce.getTotalItemCount(`seed_${h.id}`),p=h.seedPrice===0?"\u514D\u8CBB\u7121\u9650":u>0?`\u5EAB\u5B58 ${u}`:`\u{1F4B0}${h.seedPrice.toLocaleString()}`,d=t?h.growSec*.65:h.growSec;return`
          <button type="button" class="seed-pill ${vr===h.id?"active":""}" data-crop="${h.id}">
            <div class="seed-pill-icon">${ft(`seed_${h.id}`,h.icon,"plot")}</div>
            <span class="seed-pill-name">${h.name}</span>
            <small class="seed-pill-meta">${Ft(d)} \xB7 ${p}</small>
          </button>
        `}).join(""),l=(h,u)=>{if(!ce.isPlotUnlocked(u))return'<div class="plot-card locked"><div>\u{1F512}</div><small>\u672A\u958B\u58BE</small></div>';if(!h.cropId)return`
          <button type="button" class="plot-card empty" data-plant="${u}">
            <div class="plot-icon">\u{1F7EB}</div>
            <div class="plot-title">\u7A7A\u5730 #${u+1}</div>
            <small>\u9EDE\u6B64\u7A2E\u690D</small>
          </button>
        `;let p=kt[h.cropId],d=ce.getPlotProgress(h,i);return d.state==="ready"?`
          <button type="button" class="plot-card ready" data-harvest="${u}">
            <div class="plot-icon">${ft(`crop_${p.id}`,p.icon,"plot")}</div>
            <div class="plot-title">${p.name}</div>
            <small class="ready-tag">\u2728 \u9EDE\u64CA\u6536\u6210</small>
          </button>
        `:`
        <div class="plot-card growing" data-plot-state="growing" data-plot-idx="${u}">
          <div class="plot-icon">${ft(`crop_${p.id}`,p.icon,"plot")}</div>
          <div class="plot-title">${p.name}</div>
          <div class="mini-bar"><span data-plot-bar="${u}" style="width:${Math.round(d.pct*100)}%"></span></div>
          <small data-plot-rem="${u}">${Ft(d.remSec)}</small>
          ${h.watered?'<span class="watered-badge">\u{1F4A7}\u5DF2\u52A0\u901F</span>':`<button type="button" class="btn-tiny" data-water="${u}">\u{1F4A7}\u6F86\u6C34 -20%</button>`}
        </div>
      `},c=ce.camp.plots.slice(0,12).map((h,u)=>l(h,u)).join(""),a=n?ce.camp.plots.slice(12,24).map((h,u)=>l(h,u+12)).join(""):"";r.innerHTML=`
      <div class="panel-tip">\u9078\u64C7\u4E0A\u65B9\u7A2E\u5B50\uFF0C\u9EDE\u64CA\u4E0B\u65B9\u7A7A\u5730\u7ACB\u5373\u7A2E\u690D\uFF01<b>\u5730\u74DC\u82D7\u6C38\u4E45\u514D\u8CBB</b>\uFF0C\u7834\u7522\u4E5F\u80FD\u96A8\u6642\u6771\u5C71\u518D\u8D77\u3002</div>
      <div class="seed-picker">${o}</div>
      <div class="action-bar">
        <button type="button" class="btn-gold" id="btnHarvestAll">\u{1F33E} \u4E00\u9375\u6536\u6210\u5168\u90E8</button>
        <button type="button" class="btn-secondary" id="btnPlantAll">\u{1F331} \u7A7A\u5730\u5168\u7A2E\u300C${kt[vr].name}\u300D</button>
      </div>
      ${n?`<div class="section-head">\u{1F33F} \u7B2C\u4E00\u8FB2\u7530\uFF08#1\uFF5E#12${ce.hasGreenhouse()?" \xB7 \u6EAB\u5BA4\u52A0\u901F 35%":""}\uFF09</div>`:""}
      <div class="plots-grid">${c}</div>
      ${n?`<div class="section-head">\u{1F33E} \u7B2C\u4E8C\u8FB2\u7530\uFF08#13\uFF5E#24${ce.hasGreenhouse2()?" \xB7 \u6EAB\u5BA4\u52A0\u901F 35%":""}\uFF09</div><div class="plots-grid">${a}</div>`:""}
    `,r.querySelectorAll("[data-crop]").forEach(h=>{h.onclick=()=>{vr=h.dataset.crop,_i()}}),r.querySelectorAll("[data-plant]").forEach(h=>{h.onclick=()=>ce.plantPlot(Number(h.dataset.plant),vr)}),r.querySelectorAll("[data-water]").forEach(h=>{h.onclick=()=>ce.waterPlot(Number(h.dataset.water))}),r.querySelectorAll("[data-harvest]").forEach(h=>{h.onclick=()=>ce.harvestPlot(Number(h.dataset.harvest))}),Me("btnHarvestAll").onclick=()=>ce.harvestAllReady(),Me("btnPlantAll").onclick=()=>{let h=0;for(let u=0;u<24;u++)if(ce.isPlotUnlocked(u)&&!ce.camp.plots[u].cropId)if(ce.plantPlot(u,vr))h++;else break;h===0&&ei("\u{1F331} \u76EE\u524D\u6C92\u6709\u7A7A\u5730\u6216\u91D1\u5E63\u4E0D\u8DB3")}})}var xr="pine";function af(){On("forest",()=>`\u{1F332} \u5CF6\u5DBC\u6797\u5834\uFF08${ce.getUnlockedForestCount()}/9 \u683C\uFF09`,()=>{let s=Me("modalBody"),e=Date.now(),t=ce.camp.bag||{},n=Object.values(wt).map(o=>{let l=xr===o.id?"active":"",c=t[`seedling_${o.id}`]||0,a=c>0?`\u{1F392}\xD7${c}`:`\u{1F4B0}${Kt(o.seedPrice)}`;return`
          <button type="button" class="seed-pill ${l}" data-ftree="${o.id}">
            <div class="seed-pill-icon">${ft(`seedling_${o.id}`,o.icon,"lg")}</div>
            <div class="seed-pill-name">${o.name}</div>
            <div class="seed-pill-meta">${Ft(o.growSec)} \xB7 ${a}</div>
          </button>
        `}).join(""),i=(o,l)=>{if(!ce.isForestPlotUnlocked(l))return'<div class="plot-card locked"><div>\u{1F512}</div><small>\u6797\u5834\u64F4\u5EFA\u89E3\u9396</small></div>';if(!o||!o.treeId)return`
          <button type="button" class="plot-card empty" data-fplant="${l}">
            <div style="font-size:22px;">\u{1F331}</div>
            <div class="plot-title">\u7A7A\u6797\u5730</div>
            <small>\u9EDE\u6B64\u7A2E\u690D</small>
          </button>
        `;let c=wt[o.treeId]||wt.pine,a=ce.getForestProgress(o,e);return a.state==="ready"?`
          <div class="plot-card ready">
            <div style="font-size:24px;">${ft(`decor_${c.id}`,c.icon,"md")}</div>
            <div class="plot-title">${c.name}</div>
            <div class="ranch-cell-actions" style="width:100%;margin-top:4px;">
              <button type="button" class="btn-xs btn-gold" data-fchop="${l}">\u{1FA93} \u780D\u4F10</button>
              <button type="button" class="btn-xs btn-primary" data-ftrans="${l}">\u{1F332} \u79FB\u690D</button>
            </div>
          </div>
        `:`
        <div class="plot-card growing">
          <div style="font-size:22px;">${ft(`seedling_${c.id}`,c.icon,"md")}</div>
          <div class="plot-title">${c.name}</div>
          <div class="mini-bar"><span data-forest-bar="${l}" style="width:${Math.round(a.pct*100)}%"></span></div>
          <small data-forest-rem="${l}">${Ft(a.remSec)}</small>
          ${o.watered?'<span class="watered-badge">\u{1F4A7}\u5DF2\u52A0\u901F</span>':`<button type="button" class="btn-tiny" data-fwater="${l}">\u{1F4A7}\u6F86\u6C34 -20%</button>`}
        </div>
      `},r=(ce.camp.forestPlots||[]).map((o,l)=>i(o,l)).join("");s.innerHTML=`
      <div class="panel-tip">\u7A2E\u690D\u6A39\u82D7\u4E26\u7B49\u5F85\u719F\u6210\uFF0C\u53EF\u9078\u64C7 <b>\u{1FA93} \u780D\u4F10\u6210\u6728\u6750</b> \u6216 <b>\u{1F332} \u79FB\u690D\u6210\u5CF6\u5DBC\u88DD\u98FE\u6A39</b>\uFF01</div>
      <div class="seed-picker">${n}</div>
      <div class="action-bar">
        <button type="button" class="btn-gold" id="btnChopAllForest">\u{1FA93} \u4E00\u9375\u780D\u4F10</button>
        <button type="button" class="btn-secondary" id="btnPlantAllForest">\u{1F332} \u5168\u7A2E\u300C${wt[xr].name}\u300D</button>
        <button type="button" class="btn-primary" id="btnOpenCraftFromForest">\u{1F528} \u88FD\u4F5C\u5BB6\u5177</button>
      </div>
      <div class="plots-grid">${r}</div>
    `,s.querySelectorAll("[data-ftree]").forEach(o=>{o.onclick=()=>{xr=o.dataset.ftree,_i()}}),s.querySelectorAll("[data-fplant]").forEach(o=>{o.onclick=()=>ce.plantTree(Number(o.dataset.fplant),xr)}),s.querySelectorAll("[data-fwater]").forEach(o=>{o.onclick=()=>ce.waterForestPlot(Number(o.dataset.fwater))}),s.querySelectorAll("[data-fchop]").forEach(o=>{o.onclick=()=>ce.chopForestPlot(Number(o.dataset.fchop))}),s.querySelectorAll("[data-ftrans]").forEach(o=>{o.onclick=()=>ce.transplantForestPlot(Number(o.dataset.ftrans))}),Me("btnChopAllForest").onclick=()=>ce.chopAllForestReady(),Me("btnPlantAllForest").onclick=()=>{let o=0;for(let l=0;l<9;l++)if(ce.isForestPlotUnlocked(l)&&!ce.camp.forestPlots[l]?.treeId)if(ce.plantTree(l,xr))o++;else break;o===0&&ei("\u{1F332} \u76EE\u524D\u6C92\u6709\u7A7A\u6797\u5730\u6216\u91D1\u5E63\u4E0D\u8DB3")},Me("btnOpenCraftFromForest").onclick=()=>tc()})}var Tt=null;function ec(){let s=Me("furnPreviewBackdrop");s&&s.classList.remove("active"),Tt&&(Tt.active=!1,Tt.raf&&(cancelAnimationFrame(Tt.raf),Tt.raf=0))}function Md(s){let e=Sn.find(v=>v.id===s);if(!e)return;let t=Me("furnPreviewBackdrop"),n=Me("furnPreviewCanvas"),i=Me("furnPreviewTitle"),r=Me("furnPreviewDesc");if(!t||!n)return;if(i&&(i.textContent=`${e.icon} ${e.name}`),r&&(r.textContent=e.desc||""),t.classList.add("active"),!Tt){let v=new Gi({canvas:n,antialias:!0,alpha:!0});v.setPixelRatio(Math.min(window.devicePixelRatio||1,2));let E=new Ts,b=new Gt(36,1.5,.1,40),_=new Fo(16777215,.9),w=new zi(16775149,1.25);w.position.set(4,7,5);let L=new zi(8246268,.55);L.position.set(-4,3,-4),E.add(_,w,L);let I=new M(new le(1.45,1.55,.12,28),new It({color:3359061,roughness:.75,metalness:.15}));I.position.y=-.06,E.add(I);let B=new Pe;E.add(B),Tt={renderer:v,scene:E,camera:b,pivot:B,active:!1,raf:0,dragging:!1,lastX:0},n.addEventListener("pointerdown",z=>{Tt.dragging=!0,Tt.lastX=z.clientX;try{n.setPointerCapture(z.pointerId)}catch{}}),n.addEventListener("pointermove",z=>{if(!Tt.dragging)return;let oe=z.clientX-Tt.lastX;Tt.lastX=z.clientX,Tt.pivot.rotation.y+=oe*.015});let j=z=>{Tt.dragging=!1;try{n.releasePointerCapture(z.pointerId)}catch{}};n.addEventListener("pointerup",j),n.addEventListener("pointercancel",j);let S=Me("furnPreviewClose"),H=Me("furnPreviewOk");S&&(S.onclick=ec),H&&(H.onclick=ec);let D=!1;t.addEventListener("pointerdown",z=>{D=z.target===t}),t.addEventListener("click",z=>{D&&z.target===t&&ec(),D=!1})}let{renderer:o,scene:l,camera:c,pivot:a}=Tt;for(;a.children.length>0;){let v=a.children[0];a.remove(v)}let h=Vi(s);a.add(h),a.rotation.y=.55;let u=new gn().setFromObject(h),p=new P,d=new P;u.getSize(p),u.getCenter(d);let f=Math.max(p.x,p.y,p.z,.8),g=f*2.15+.5;c.position.set(0,d.y+f*.65,g),c.lookAt(0,d.y,0);let m=Math.max(260,n.clientWidth||320),x=Math.max(180,n.clientHeight||220);o.setSize(m,x,!1),c.aspect=m/x,c.updateProjectionMatrix(),Tt.active=!0,Tt.raf&&cancelAnimationFrame(Tt.raf);let y=()=>{Tt.active&&(Tt.dragging||(a.rotation.y+=.01),o.render(l,c),Tt.raf=requestAnimationFrame(y))};Tt.raf=requestAnimationFrame(y)}function tc(){On("craft","\u{1F528} \u6728\u5DE5\u8207\u7E54\u5E03\u574A",()=>{let s=Me("modalBody"),e=Is.map(t=>{let n=ce.canCraftFurniture(t),i=ce.getTotalItemCount(t.id),r=Object.entries(t.ingredients).map(([o,l])=>{let c=je[o]||{name:o,icon:"\u{1F4E6}"},a=ce.getTotalItemCount(o);return`<span class="${a>=l?"ing-ok":"ing-miss"}">${c.icon}${c.name} ${a}/${l}</span>`}).join(" \xB7 ");return`
        <div class="shop-card">
          <div class="card-top-badges">
            <span class="badge-own">\u6301\u6709 x${i}</span>
            <span class="badge-price">\u53EF\u8CE3 \u{1F4B0}${Kt(t.sellPrice)}</span>
          </div>
          <div class="card-mid">
            <div class="card-icon is-previewable" data-preview-furn="${t.id}" title="\u9EDE\u64CA\u6AA2\u8996 3D \u5BE6\u666F\u5916\u89C0">${ft(t.id,t.icon)}</div>
            <div class="card-name">${t.name}</div>
            <div class="card-sub">${r}</div>
          </div>
          <div class="card-actions">
            <button type="button" class="btn-act btn-buy" data-craft="${t.id}" ${n?"":"disabled"}>\u{1F528} \u88FD\u4F5C</button>
          </div>
        </div>
      `}).join("");s.innerHTML=`
      <div class="panel-tip">\u4F7F\u7528\u6797\u5834<b>\u6728\u6750</b>\u8207\u7267\u5834<b>\u7F8A\u6BDB</b>\u6253\u9020\u624B\u5DE5\u5BB6\u5177\uFF0C\u9EDE\u64CA\u5716\u793A\u53EF\u9810\u89BD 3D \u5BE6\u666F\uFF01</div>
      <div class="shop-card-grid">${e}</div>
    `,s.querySelectorAll("[data-preview-furn]").forEach(t=>{t.onclick=()=>Md(t.dataset.previewFurn)}),s.querySelectorAll("[data-craft]").forEach(t=>{t.onclick=()=>ce.craftFurniture(t.dataset.craft)})})}function ta(){_r&&_r.raf&&cancelAnimationFrame(_r.raf),_r=null}function lf(s){ta();let e=Ls.find(c=>c.id===s);if(!e||!ce.canCook(e)){ce.cookRecipe(s,!1);return}let t=Me("feedPromptBackdrop"),n=Me("feedPromptBody");if(!t||!n){ce.cookRecipe(s,!1);return}Me("feedPromptTitle").textContent=`\u{1F525} \u6293\u6E96\u706B\u5019\u30FB${e.icon} ${e.name}`,n.innerHTML=`
    <div class="fire-game-box" style="margin-bottom:0;">
      <div class="fire-game-title">\u7784\u6E96\u7DA0\u8272\u5340\u57DF\u8D77\u934B\uFF0C\u53EF\u5F97 +25% \u5B8C\u7F8E\u5C0F\u8CBB\uFF01</div>
      <div class="fire-track"><div class="fire-sweet"></div><div class="fire-cursor" id="fireCursor"></div></div>
      <div style="display:flex;gap:8px;margin-top:4px;">
        <button type="button" class="btn-secondary btn-sm" id="btnCancelFire">\u53D6\u6D88</button>
        <button type="button" class="btn-gold full" id="btnHitFire" style="flex:1;">\u{1F525} \u5C31\u662F\u73FE\u5728\u30FB\u8D77\u934B\uFF01</button>
      </div>
    </div>
  `,t.classList.add("active");let i=performance.now(),r={pos:0,raf:0};_r=r;let o=c=>{r.pos=(Math.sin((c-i)/1e3*1.45*Math.PI)+1)/2;let a=Me("fireCursor");a&&(a.style.left=`${r.pos*100}%`),r.raf=requestAnimationFrame(o)};r.raf=requestAnimationFrame(o);let l=Me("btnCancelFire");l&&(l.onclick=$i),Me("btnHitFire").onclick=()=>{let c=r.pos>=.38&&r.pos<=.62;$i(),ce.cookRecipe(s,c)}}function cf(){ce.hasUpgrade("kitchen")||(Bs="campfire"),On("campfire","\u{1F525} \u71DF\u706B\u8207\u6599\u7406\u52A0\u5DE5\u53F0",()=>{let s=Me("modalBody"),e=ce.hasUpgrade("kitchen"),t=Ls.filter(i=>i.station===Bs);s.innerHTML=`
      <div class="subtabs">
        <button type="button" class="subtab ${Bs==="campfire"?"active":""}" data-st="campfire">\u{1F525} \u71DF\u706B\u76F4\u70E4\uFF08\u514D\u8CBB\uFF09</button>
        <button type="button" class="subtab ${Bs==="kitchen"?"active":""}" data-st="kitchen">\u{1F372} \u9032\u968E\u6599\u7406\u53F0 ${e?"":"\u{1F512}"}</button>
      </div>
      ${Bs==="kitchen"&&!e?`<div class="lock-banner"><div>\u{1F512} \u5C1A\u672A\u89E3\u9396\u6599\u7406\u53F0\uFF01\u89E3\u9396\u5F8C\u53EF\u88FD\u4F5C\u9AD8\u50F9\u6FC3\u6E6F\u3001\u70E4\u9D28\u3001\u7159\u71FB\u57F9\u6839\u3001\u725B\u6392\u8207 580 \u5E63\u8907\u5408\u6599\u7406\u3002</div><button type="button" class="btn-gold" id="btnQuickUnlockKitchen">\u89E3\u9396\u6599\u7406\u53F0\uFF08\u{1F4B0} ${gi.find(i=>i.id==="kitchen")?.price??450} \u5E63\uFF09</button></div>`:""}
      <div class="recipe-list">
        ${t.map(i=>{let r=Object.entries(i.ingredients).map(([l,c])=>`<span class="${ce.getTotalItemCount(l)>=c?"ok":"lack"}">${ft(l,je[l].icon,"xs")} ${je[l].name} ${ce.getTotalItemCount(l)}/${c}</span>`).join(" \uFF0B "),o=ce.canCook(i);return`
              <div class="recipe-card">
                <div class="recipe-main">
                  <div class="recipe-title">${ft(i.id,i.icon,"sm")} ${i.name} <span class="price-tag">\u8CE3 \u{1F4B0}${i.sellPrice}</span></div>
                  <div class="recipe-desc">${i.desc}</div>
                  <div class="recipe-ing">${r}</div>
                </div>
                <div class="recipe-btns">
                  <button type="button" class="btn-primary btn-sm" data-cook="${i.id}" ${o?"":"disabled"}>\u4E00\u9375\u505A</button>
                  <button type="button" class="btn-gold btn-sm" data-fire="${i.id}" ${o?"":"disabled"}>\u{1F525}\u6293\u706B\u5019</button>
                </div>
              </div>
            `}).join("")}
      </div>
    `,s.querySelectorAll("[data-st]").forEach(i=>{i.onclick=()=>{Bs=i.dataset.st,ta(),_i()}});let n=Me("btnQuickUnlockKitchen");n&&(n.onclick=()=>ce.buyUpgrade("kitchen")),s.querySelectorAll("[data-cook]").forEach(i=>{i.onclick=()=>ce.cookRecipe(i.dataset.cook,!1)}),s.querySelectorAll("[data-fire]").forEach(i=>{i.onclick=()=>lf(i.dataset.fire)})})}var Er=1;function hf(){On("animals",()=>ce.hasSecondPen()?`\u{1F31F} \u96D9\u5340\u52D5\u7269\u7267\u5834\uFF08\u5171 ${ce.getPenCapacity()} \u96BB\uFF09`:ce.hasNursery()?"\u{1F31F} \u6046\u6EAB\u751F\u614B\u7267\u5834\uFF08\u5B75\u5316\u30FB\u6210\u9577\u52A0\u901F 35%\uFF09":"\u{1F95A} \u5B75\u86CB\u5DE2\u8207\u52D5\u7269\u7267\u5834",()=>{let e=Me("modalBody"),t=Date.now(),n=ce.hasSecondPen();n||(Er=1);let i=ce.hasNursery(),r=ce.hasNursery2(),o=ce.getPenSlotsUsed(1),l=ce.getPen1Capacity(),c=ce.getPenSlotsUsed(2),a=ce.getPen2Capacity(),h=Object.values(bt).map(p=>({a:p,count:ce.getTotalItemCount(`egg_${p.id}`)})).filter(p=>p.count>0),u=(p,d)=>{let f=ce.camp.animals.filter(y=>(y.pen||1)===p),g=ce.camp.incubators.filter(y=>(y.pen||1)===p),m=[...f.map(y=>({kind:"animal",item:y})),...g.map(y=>({kind:"egg",item:y}))],x=[];for(let y=0;y<9;y++)if(y<m.length){let v=m[y];if(v.kind==="egg"){let E=v.item,b=bt[E.animalId],_=ce.getEggProgress(E,t);x.push(`
              <div class="ranch-cell occupied ${_.ready?"ready":""}">
                <div class="ranch-cell-top">
                  <span class="ranch-cell-name">${b.eggName}</span>
                  <span class="ranch-cell-fav">${_.ready?"\u2728":"\u{1F95A}"}</span>
                </div>
                <div class="ranch-cell-icon">${ft(`egg_${b.id}`,b.icon,"plot")}</div>
                <div class="mini-bar"><span data-egg-bar="${E.uid}" style="width:${Math.round(_.pct*100)}%"></span></div>
                <small class="ranch-cell-rem" data-egg-rem="${E.uid}">${_.ready?"\u2728\u53EF\u7834\u6BBC":Ft(_.remSec)}</small>
                <div class="ranch-cell-actions">
                  <button type="button" class="btn-gold btn-xs" data-hatch="${E.uid}" ${_.ready?"":"disabled"}>\u{1F423} \u7834\u6BBC</button>
                </div>
              </div>
            `)}else{let E=v.item,b=bt[E.animalId],_=ce.getAnimalProgress(E,t),w=ce.getByproductProgress(E,t),L=Math.round((_.boost||0)*100),I=b.favCrop?kt[b.favCrop]:null;x.push(`
              <div class="ranch-cell occupied ${_.ready?"ready":""}">
                <div class="ranch-cell-top">
                  <span class="ranch-cell-name">${b.name}</span>
                  ${E.fedCount>0?`<span class="ranch-cell-boost">\u26A1${L}%</span>`:I&&!_.ready?`<span class="ranch-cell-fav" title="\u6700\u611B ${I.name}">\u{1F496}${ft(`crop_${I.id}`,I.icon,"xs")}</span>`:""}
                </div>
                <div class="ranch-cell-icon">${ft(`egg_${b.id}`,b.animalIcon,"plot")}</div>
                <div class="mini-bar"><span data-ani-bar="${E.uid}" style="width:${Math.round(_.pct*100)}%"></span></div>
                <small class="ranch-cell-rem" data-ani-rem="${E.uid}">${_.ready?"\u2728\u53EF\u52A0\u5DE5":Ft(_.remSec)}</small>
                ${w?`<div class="mini-bar"><span data-prod-bar="${E.uid}" style="width:${Math.round(w.pct*100)}%;background:#f59e0b;"></span></div>
                       <small class="ranch-cell-rem" data-prod-rem="${E.uid}">${w.ready?`\u2728${ft(w.byproduct.id,w.byproduct.icon,"xs")}\u53EF\u6536`:`${ft(w.byproduct.id,w.byproduct.icon,"xs")} ${Ft(w.remSec)}`}</small>`:""}
                <div class="ranch-cell-actions">
                  ${!_.ready&&E.fedCount===0?`<button type="button" class="btn-secondary btn-xs" data-feed="${E.uid}">\u{1F955}\u9935</button>`:""}
                  ${w?`<button type="button" class="btn-gold btn-xs" data-prod="${E.uid}" ${w.ready?"":"disabled"}>\u{1F9FA}\u6536</button>`:""}
                  ${_.ready?`<button type="button" class="btn-primary btn-xs" data-meat="${E.uid}">\u{1F4E6}\u52A0\u5DE5</button>`:""}
                </div>
              </div>
            `)}}else y<d?x.push('<div class="ranch-cell empty"><span>\u{1F43E}</span><small>\u7A7A\u6B04\u4F4D</small></div>'):x.push('<div class="ranch-cell locked"><span>\u{1F512}</span><small>\u672A\u64F4\u5EFA</small></div>');return`<div class="ranch-grid-3x3">${x.join("")}</div>`};e.innerHTML=`
      <div class="section-head">\u{1FABA} \u653E\u5165\u52D5\u7269\u86CB\u5B75\u5316</div>
      ${n?`<div class="subtabs" style="margin-bottom:8px;">
              <button type="button" class="subtab ${Er===1?"active":""}" data-pen="1">\u{1F3E1} \u653E\u5165\u7B2C\u4E00\u7267\u5834 (${o}/${l})</button>
              <button type="button" class="subtab ${Er===2?"active":""}" data-pen="2">\u{1F3E1}\u2728 \u653E\u5165\u7B2C\u4E8C\u7267\u5834 (${c}/${a})</button>
            </div>`:""}
      <div class="chip-row wrap">
        ${h.length>0?h.map(({a:p,count:d})=>`<button type="button" class="btn-secondary" data-incubate="${p.id}">${ft(`egg_${p.id}`,p.icon,"inline")} \u5B75\u5316 ${p.eggName}\uFF08\u6301\u6709 ${d}\uFF09</button>`).join(""):'<span class="muted">\u80CC\u5305\u76EE\u524D\u6C92\u6709\u52D5\u7269\u86CB\uFF0C\u8ACB\u5230\u300C\u2693 \u78BC\u982D\u5546\u5E97\u300D\u8CFC\u8CB7\uFF01</span>'}
      </div>
      <div class="section-head">\u{1F3E1} \u7B2C\u4E00\u7267\u5834\uFF08${o}/${l}\uFF09${i?" \xB7 \u{1F31F}\u52A0\u901F35%":""}</div>
      ${u(1,l)}
      ${n?`<div class="section-head">\u{1F3E1}\u2728 \u7B2C\u4E8C\u7267\u5834\uFF08${c}/${a}\uFF09${r?" \xB7 \u{1F31F}\u52A0\u901F35%":""}</div>
             ${u(2,a)}`:""}
    `,e.querySelectorAll("[data-pen]").forEach(p=>{p.onclick=()=>{Er=Number(p.dataset.pen),_i()}}),e.querySelectorAll("[data-incubate]").forEach(p=>{p.onclick=()=>ce.startIncubate(p.dataset.incubate,n?Er:1)}),e.querySelectorAll("[data-hatch]").forEach(p=>{p.onclick=()=>ce.hatchEgg(p.dataset.hatch)}),e.querySelectorAll("[data-feed]").forEach(p=>{p.onclick=()=>df(p.dataset.feed)}),e.querySelectorAll("[data-prod]").forEach(p=>{p.onclick=()=>ce.collectByproduct(p.dataset.prod)}),e.querySelectorAll("[data-meat]").forEach(p=>{p.onclick=()=>ce.processAnimalToMeat(p.dataset.meat)})})}function df(s){let e=ce.camp.animals.find(h=>h.uid===s);if(!e||e.fedCount>0)return;let t=Date.now(),n=ce.getAnimalProgress(e,t);if(n.ready)return;let i=Object.values(kt).filter(h=>ce.getTotalItemCount(`crop_${h.id}`)>0);if(i.length===0){ce.toast("\u{1F331} \u80CC\u5305\u8207\u5132\u7269\u7BB1\u90FD\u6C92\u6709\u8FB2\u4F5C\u7269\u53EF\u4EE5\u9935\u98DF\uFF0C\u5148\u6536\u6210\u4E00\u4E9B\u4F5C\u7269\u5427\uFF01");return}let r=bt[e.animalId],o=Math.max(0,(t-e.bornAt)/1e3);Me("feedPromptTitle").textContent=`\u{1F955} \u9935\u98DF ${r.animalIcon} ${r.name}`;let l=Me("feedPromptBody"),c=r.favCrop?kt[r.favCrop]:null;l.innerHTML=`
    <div class="panel-tip">
      \u8ACB\u9078\u64C7\u8981\u9935\u98DF\u7684\u8FB2\u4F5C\u7269\uFF01${c?`<b>${ft(`egg_${r.id}`,r.animalIcon,"xs")} ${r.name} \u6700\u611B ${ft(`crop_${c.id}`,c.icon,"xs")} ${c.name}</b>\uFF08\u52A0\u901F\u6548\u679C <b>1.5 \u500D</b>\uFF09`:"\u4F5C\u7269\u50F9\u503C\u8D8A\u9AD8\uFF0C\u52D5\u7269\u6210\u9577\u901F\u5EA6\u63D0\u5347\u8D8A\u591A"}\uFF08\u76EE\u524D\u5269\u9918 <b>${Ft(n.remSec)}</b>\uFF09\u3002
    </div>
    <div class="card-list">
      ${i.map(h=>{let u=ce.getTotalItemCount(`crop_${h.id}`),p=r.favCrop===h.id,d=p?Math.min(.9,(h.feedBoost||0)*1.5):h.feedBoost||0,f=Math.round(d*100),g=(e.pen===2?ce.hasNursery2():ce.hasNursery())?.65:1,m=r.growSec*g*Math.max(.1,1-d),x=Math.max(0,m-o),y=x<=0?"\u2728 \u7ACB\u5373\u9577\u5927\uFF01":`\u5269\u9918 ${Ft(x)}`;return`
            <div class="item-row">
              <div>
                <b>${ft(`crop_${h.id}`,h.icon,"inline")} ${h.name}</b> ${p?'<span class="tag-boost">\u{1F496} \u6700\u611B x1.5</span>':""} <span class="muted">\u5EAB\u5B58 x${u} \xB7 \u50F9\u503C \u{1F4B0}${h.sellPrice}</span>
                <div class="recipe-desc"><span class="tag-boost">\u26A1 \u6210\u9577\u52A0\u901F ${f}%</span> \xB7 \u9935\u98DF\u5F8C ${y}</div>
              </div>
              <button type="button" class="btn-gold btn-sm" data-feed-crop="${h.id}">\u9935\u98DF ${ft(`crop_${h.id}`,h.icon,"xs")}</button>
            </div>
          `}).join("")}
    </div>
    <div class="feed-prompt-actions">
      <button type="button" id="feedPromptCancel" class="btn-secondary btn-sm">\u53D6\u6D88</button>
    </div>
  `,l.querySelectorAll("[data-feed-crop]").forEach(h=>{h.onclick=()=>{ce.feedAnimal(s,h.dataset.feedCrop),$i()}});let a=Me("feedPromptCancel");a&&(a.onclick=$i),Me("feedPromptBackdrop").classList.add("active")}var ji={},Gn=(s,e=99)=>Math.max(1,Math.min(e,ji[s]||1)),Kt=s=>Number(s||0).toLocaleString("en-US"),xi="seeds";function uf(){On("merchant",()=>`\u2693 \u78BC\u982D\u5546\u5E97 \xB7 \u{1F4B0} ${Kt(ce.coins)}`,()=>{let s=Me("modalBody"),e="",t=[...Object.values(kt).map(a=>({id:`seed_${a.id}`,icon:a.icon,name:a.seedName,price:a.seedPrice,desc:`\u719F\u6210 ${Ft(a.growSec)} \xB7 \u8CE3 \u{1F4B0}${Kt(ce.getSellPriceWithBuff(a.sellPrice))}`})),...Object.values(wt).map(a=>({id:`seedling_${a.id}`,icon:a.icon,name:a.seedlingName,price:a.seedPrice,desc:`\u719F\u6210 ${Ft(a.growSec)} \xB7 \u7522 ${a.woodName}`}))],n=Object.values(bt).map(a=>({id:`egg_${a.id}`,icon:a.icon,name:a.eggName,price:a.eggPrice,desc:`\u5B75 ${Ft(a.hatchSec*(ce.hasNursery()?.65:1))} \xB7 \u7522 ${a.meatName}`})),i=Yo.map(a=>({id:a.id,icon:a.icon,name:a.name,price:a.price,desc:a.desc})),r=xi==="animals"?n:xi==="furniture"?i:t,o=Object.entries(ce.camp.bag).filter(([a,h])=>h>0&&je[a]&&je[a].sellPrice>0).map(([a,h])=>({id:a,icon:je[a].icon,name:je[a].name,price:ce.getSellPriceWithBuff(je[a].sellPrice),maxQty:h}));if(vi==="buy")e=`
        <div class="subtabs" style="margin-bottom:10px;">
          <button type="button" class="subtab ${xi==="seeds"?"active":""}" data-bcat="seeds">\u{1F331} \u7A2E\u5B50</button>
          <button type="button" class="subtab ${xi==="animals"?"active":""}" data-bcat="animals">\u{1F95A} \u52D5\u7269</button>
          <button type="button" class="subtab ${xi==="furniture"?"active":""}" data-bcat="furniture">\u{1F6CB}\uFE0F \u50A2\u4FF1</button>
        </div>
        <div class="shop-card-grid">
          ${r.map(a=>{let h=Gn(a.id,99),u=a.price*h,p=ce.coins>=u;return`
                <div class="shop-card">
                  <div class="card-top-badges">
                    <span class="badge-price">${a.price===0?"\u514D\u8CBB":`\u{1F4B0} ${Kt(a.price)}`}</span>
                  </div>
                  <div class="card-mid">
                    <div class="card-icon ${xi==="furniture"?"is-previewable":""}" ${xi==="furniture"?`data-preview-furn="${a.id}" title="\u9EDE\u64CA\u6AA2\u8996 3D \u5BE6\u666F\u5916\u89C0"`:""}>${ft(a.id,a.icon)}</div>
                    <div class="card-name">${a.name}</div>
                    <div class="card-sub">${a.desc}</div>
                  </div>
                  <div class="card-qty-row">
                    <button type="button" class="qty-btn" data-cminus="${a.id}" data-hold="1" aria-label="\u6E1B\u5C11\u6578\u91CF">\uFF0D</button>
                    <span class="qty-val" data-cqval="${a.id}">${h}</span>
                    <button type="button" class="qty-btn" data-cplus="${a.id}" data-hold="1" aria-label="\u589E\u52A0\u6578\u91CF">\uFF0B</button>
                  </div>
                  <div class="card-actions">
                    <button type="button" class="btn-act btn-buy" data-cbuy="${a.id}" ${p?"":"disabled"}>\u8CFC\u8CB7 ${u===0?"\u514D\u8CBB":`\u{1F4B0}${Kt(u)}`}</button>
                  </div>
                </div>
              `}).join("")}
        </div>
      `;else if(vi==="sell"){let a=o.reduce((h,u)=>h+u.price*u.maxQty,0);e=`
        <div class="action-bar">
          <button type="button" class="btn-gold full" id="btnSellAll" ${a>0?"":"disabled"}>\u{1F4B0} \u4E00\u9375\u8CE3\u51FA\u5168\u90E8\uFF08\u5171 +${Kt(a)} \u5E63\uFF09</button>
        </div>
        ${o.length===0?'<div class="muted" style="padding:18px 8px;text-align:center;">\u80CC\u5305\u76EE\u524D\u6C92\u6709\u53EF\u8CA9\u552E\u7684\u6210\u54C1\uFF0C\u5148\u53BB\u7A2E\u83DC\u3001\u990A\u52D5\u7269\u6216\u71DF\u706B\u6599\u7406\u5427\uFF01</div>':`
              <div class="shop-card-grid">
                ${o.map(h=>{let u=Gn(h.id,h.maxQty),p=h.price*u,d=h.price*h.maxQty,f=je[h.id]?.category==="craft_furn"||je[h.id]?.category==="shop_furn";return`
                      <div class="shop-card">
                        <div class="card-top-badges">
                          <span class="badge-own">\u6301\u6709 x${h.maxQty}</span>
                          <span class="badge-price">\u{1F4B0} ${Kt(h.price)}</span>
                        </div>
                        <div class="card-mid">
                          <div class="card-icon ${f?"is-previewable":""}" ${f?`data-preview-furn="${h.id}" title="\u9EDE\u64CA\u6AA2\u8996 3D \u5BE6\u666F\u5916\u89C0"`:""}>${ft(h.id,h.icon)}</div>
                          <div class="card-name">${h.name}</div>
                        </div>
                        <div class="card-qty-row">
                          <button type="button" class="qty-btn" data-cminus="${h.id}" data-hold="1" aria-label="\u6E1B\u5C11\u6578\u91CF">\uFF0D</button>
                          <span class="qty-val" data-cqval="${h.id}">${u}</span>
                          <button type="button" class="qty-btn" data-cplus="${h.id}" data-hold="1" aria-label="\u589E\u52A0\u6578\u91CF">\uFF0B</button>
                        </div>
                        <div class="card-actions">
                          <button type="button" class="btn-act btn-sell" data-csell="${h.id}">\u8CA9\u552E +${Kt(p)}</button>
                          <button type="button" class="btn-act btn-sell-all" data-csellall="${h.id}">\u5168\u8CE3 +${Kt(d)}</button>
                        </div>
                      </div>
                    `}).join("")}
              </div>
            `}
      `}else e=`
        <div class="card-list">
          ${hd.map(a=>{let h=a.steps.map(_=>gi.find(w=>w.id===_)).filter(Boolean),u=h.filter(_=>ce.hasUpgrade(_.id)).length,p=h.length,d=h.find(_=>!ce.hasUpgrade(_.id))||null,f=u>0?h[u-1]:null,g=p>1,m=d||f,y=(d&&d.requires?Array.isArray(d.requires)?d.requires:[d.requires]:[]).filter(_=>!ce.hasUpgrade(_)),v=y.length>0,E=y.map(_=>gi.find(w=>w.id===_)?.name||_).join("\u3001"),b=Math.round(u/Math.max(1,p)*100);return`
              <div class="item-row">
                <div style="flex:1;min-width:0;">
                  <b>${m?m.icon:a.icon} ${g?a.name:m.name}</b>
                  ${g?`<span class="tag-boost">Lv.${u}/${p}</span>`:""}
                  ${g&&d?`<div class="recipe-desc">\u4E0B\u4E00\u968E\uFF1A<b>${d.name}</b></div>`:""}
                  ${g&&!d&&f?`<div class="recipe-desc">\u5DF2\u9054\u6210\u6700\u9AD8\u968E\uFF1A<b>${f.name}</b></div>`:""}
                  ${v?`<div class="recipe-desc" style="color:#fca5a5;">\u{1F512} \u9700\u524D\u7F6E\uFF1A${E}</div>`:""}
                  <small>${m?m.desc:""}</small>
                  ${g?`<div class="mini-bar" style="margin-top:5px;"><span style="width:${b}%"></span></div>`:""}
                </div>
                <button type="button" class="${d?"btn-gold":"btn-secondary"} btn-sm" ${d?`data-up="${d.id}"`:""} ${!d||v?"disabled":""}>
                  ${d?v?"\u{1F512} \u672A\u89E3\u9396":`\u{1F4B0} ${Kt(d.price)}`:g?"\u2705 \u5DF2\u6EFF\u7D1A":"\u2705 \u5DF2\u5B8C\u6210"}
                </button>
              </div>
            `}).join("")}
        </div>
      `;s.innerHTML=`
      <div class="subtabs">
        <button type="button" class="subtab ${vi==="buy"?"active":""}" data-mtab="buy">\u8CFC\u8CB7</button>
        <button type="button" class="subtab ${vi==="sell"?"active":""}" data-mtab="sell">\u8CA9\u552E</button>
        <button type="button" class="subtab ${vi==="upgrades"?"active":""}" data-mtab="upgrades">\u5347\u7D1A</button>
      </div>
      ${e}
    `,s.querySelectorAll("[data-mtab]").forEach(a=>{a.onclick=()=>{vi=a.dataset.mtab,_i()}}),s.querySelectorAll("[data-bcat]").forEach(a=>{a.onclick=()=>{xi=a.dataset.bcat,_i()}}),s.querySelectorAll("[data-preview-furn]").forEach(a=>{a.onclick=()=>Md(a.dataset.previewFurn)});let l=(a,h)=>{if(!a)return;let u=null,p=null,d=()=>{clearTimeout(u),clearInterval(p),u=null,p=null,window._activeShopHoldStop===d&&(window._activeShopHoldStop=null)};a.addEventListener("pointerdown",f=>{f.pointerType==="mouse"&&f.button!==0||(f.preventDefault(),window._activeShopHoldStop&&window._activeShopHoldStop(),window._activeShopHoldStop=d,h(),u=setTimeout(()=>{p=setInterval(()=>{if(!a.isConnected){d();return}h()},80)},420))}),["pointerup","pointercancel","pointerleave"].forEach(f=>a.addEventListener(f,d))};if(!window._shopHoldListenersBound){window._shopHoldListenersBound=!0;let a=()=>{window._activeShopHoldStop&&window._activeShopHoldStop()};window.addEventListener("pointerup",a,!0),window.addEventListener("pointercancel",a,!0),window.addEventListener("blur",a),document.addEventListener("visibilitychange",a)}vi==="buy"?r.forEach(a=>{let h=s.querySelector(`[data-cminus="${a.id}"]`),u=s.querySelector(`[data-cplus="${a.id}"]`),p=s.querySelector(`[data-cbuy="${a.id}"]`),d=s.querySelector(`[data-cqval="${a.id}"]`),f=()=>{let g=Gn(a.id,99),m=a.price*g;d&&(d.textContent=String(g)),p&&(p.textContent=`\u8CFC\u8CB7 ${m===0?"\u514D\u8CBB":`\u{1F4B0}${Kt(m)}`}`,p.disabled=ce.coins<m)};l(h,()=>{ji[a.id]=Math.max(1,Gn(a.id,99)-1),f()}),l(u,()=>{ji[a.id]=Math.min(99,Gn(a.id,99)+1),f()}),p&&(p.onclick=()=>ce.buyItem(a.id,Gn(a.id,99)))}):vi==="sell"&&o.forEach(a=>{let h=s.querySelector(`[data-cminus="${a.id}"]`),u=s.querySelector(`[data-cplus="${a.id}"]`),p=s.querySelector(`[data-csell="${a.id}"]`),d=s.querySelector(`[data-csellall="${a.id}"]`),f=s.querySelector(`[data-cqval="${a.id}"]`),g=()=>{let m=Gn(a.id,a.maxQty);f&&(f.textContent=String(m)),p&&(p.textContent=`\u8CA9\u552E +${Kt(a.price*m)}`)};l(h,()=>{ji[a.id]=Math.max(1,Gn(a.id,a.maxQty)-1),g()}),l(u,()=>{ji[a.id]=Math.min(a.maxQty,Gn(a.id,a.maxQty)+1),g()}),p&&(p.onclick=()=>{let m=Gn(a.id,a.maxQty);ji[a.id]=1,ce.sellItem(a.id,m)}),d&&(d.onclick=()=>{ji[a.id]=1,ce.sellItem(a.id,a.maxQty)})});let c=Me("btnSellAll");c&&(c.onclick=()=>ce.sellAllProduce()),s.querySelectorAll("[data-up]").forEach(a=>{a.onclick=()=>ce.buyUpgrade(a.dataset.up)})})}function pf(){On("tentInfo","\u26FA \u5E33\u7BF7\u8CC7\u8A0A",()=>{let s=Me("modalBody"),e=ce.getTentAccumulatedIncome(),t=e.incomePerHour>0&&e.coins>0;s.innerHTML=`
      <div class="item-row" style="margin-bottom:14px;background:rgba(245,158,11,0.12);border-color:rgba(251,191,36,0.35);">
        <div style="flex:1;min-width:0;">
          <b style="font-size:15px;">\u26FA Lv.${e.level} ${e.name}</b>
          <small style="display:block;margin-top:4px;line-height:1.5;">
            ${e.incomePerHour>0?`\u56FA\u5B9A\u6536\u76CA\uFF1A<b>+${e.incomePerHour} \u5E63/\u6642</b>\uFF08\u4E0A\u9650 ${e.maxCoins} \u5E63\uFF09<br>\u5168\u7522\u7269\u552E\u50F9\u52A0\u6210\uFF1A<b>+${e.sellBonusPct}%</b>\uFF5C\u76EE\u524D\u53EF\u9818\uFF1A<b>\u{1F4B0} ${Kt(e.coins)} \u5E63</b>`:"\u76EE\u524D\u70BA\u57FA\u790E\u5E33\u7BF7\uFF1B\u524D\u5F80\u78BC\u982D\u5546\u5E97\u5347\u7D1A\u81F3 Lv.2 \u5373\u53EF\u958B\u555F\u56FA\u5B9A\u6536\u76CA\u8207\u552E\u50F9\u52A0\u6210\uFF01"}
          </small>
        </div>
      </div>
      <div class="action-bar" style="gap:10px;">
        <button type="button" id="btnEnterTentDecor" class="btn-primary" style="flex:1;">\u{1F6AA} \u9032\u5165\u5BA4\u5167</button>
        <button type="button" id="btnClaimTentIncome" class="btn-gold" style="flex:1;" ${t?"":"disabled"}>\u{1F4B0} \u9818\u53D6\u91D1\u5E63${e.coins>0?` (${Kt(e.coins)})`:""}</button>
      </div>
    `;let n=Me("btnEnterTentDecor");n&&(n.onclick=()=>{Ei(),at&&at.setMode("tent")});let i=Me("btnClaimTentIncome");i&&(i.onclick=()=>ce.claimTentIncome())})}function Ed(s="tent"){let e=s==="tent";On("storage",e?"\u{1F4E6} \u5E33\u7BF7\u5132\u85CF\u5BA4":"\u{1F4E6} \u71DF\u5730\u5132\u85CF\u5BA4",()=>{let t=Me("modalBody"),n=ce.camp.bag||{};if(e){let r=at?at.getTentFurnitureStatus():[],o=Object.entries(n).filter(([a,h])=>h>0&&(je[a]?.category==="craft_furn"||je[a]?.category==="shop_furn")).map(([a,h])=>({id:a,qty:h,item:je[a]})),l=r.map(a=>`
        <button type="button" class="storage-cell ${a.placed?"is-placed":""}" data-st-builtin="${a.id}">
          <div class="storage-cell-icon">${a.icon}</div>
          <div class="storage-cell-name">${a.name}</div>
          <span class="storage-cell-badge">${a.placed?"\u2705 \u5DF2\u64FA\u653E":"\u9EDE\u64CA\u64FA\u653E"}</span>
        </button>
      `).join(""),c=o.map(({id:a,qty:h,item:u})=>`
        <button type="button" class="storage-cell" data-st-tentcustom="${a}">
          <div class="storage-cell-icon">${ft(a,u.icon,"md")}</div>
          <div class="storage-cell-name">${u.name}</div>
          <span class="storage-cell-badge">\u6301\u6709 \xD7${h}</span>
        </button>
      `).join("");t.innerHTML=`
        <div class="panel-tip">\u9EDE\u64CA\u50A2\u4FF1\u5373\u53EF\u64FA\u653E\u9032\u5E33\u7BF7\u6216\u9078\u53D6\u8ABF\u6574\u4F4D\u7F6E\uFF08\u65BC\u300C\u6728\u5DE5\u574A\u300D\u6216\u300C\u78BC\u982D\u5546\u5E97\u300D\u53EF\u7372\u5F97\u66F4\u591A\u50A2\u4FF1\uFF09\u3002</div>
        <div class="storage-grid">${l}${c}</div>
      `,t.querySelectorAll("[data-st-builtin]").forEach(a=>{a.onclick=()=>{Ei(),at&&at.placeTentFurniture(a.dataset.stBuiltin,!1)}}),t.querySelectorAll("[data-st-tentcustom]").forEach(a=>{a.onclick=()=>{Ei(),at&&at.placeTentFurniture(a.dataset.stTentcustom,!0)}});return}let i=Object.entries(n).filter(([r,o])=>o>0&&(je[r]?.category==="decor_tree"||je[r]?.category==="craft_furn"||je[r]?.category==="shop_furn")).map(([r,o])=>({id:r,qty:o,item:je[r]}));if(i.length===0){t.innerHTML=`
        <div class="panel-tip">\u5132\u85CF\u5BA4\u76EE\u524D\u6C92\u6709\u53EF\u64FA\u653E\u7684\u50A2\u4FF1\u6216\u88DD\u98FE\u6A39\uFF01</div>
        <div class="muted" style="text-align:center;padding:12px 6px;">\u53EF\u524D\u5F80\u300C\u{1F528} \u88FD\u4F5C\u5BB6\u5177\u300D\u3001\u300C\u2693 \u78BC\u982D\u5546\u5E97\u300D\u6216\u300C\u{1F332} \u5CF6\u5DBC\u6797\u5834\uFF08\u79FB\u690D\u6A39\u6728\uFF09\u300D\u7372\u5F97\u64FA\u8A2D\u3002</div>
        <div class="action-bar" style="margin-top:8px;">
          <button type="button" class="btn-primary full" id="btnStorageOpenCraft">\u{1F528} \u524D\u5F80\u88FD\u4F5C\u5BB6\u5177</button>
        </div>
      `;let r=Me("btnStorageOpenCraft");r&&(r.onclick=()=>tc());return}t.innerHTML=`
      <div class="panel-tip">\u9EDE\u64CA\u4E0B\u65B9\u50A2\u4FF1\u6216\u88DD\u98FE\u6A39\uFF0C\u5373\u53EF\u76F4\u63A5\u64FA\u653E\u5230\u71DF\u5730\u5CF6\u4E0A\u4E26\u62D6\u79FB\uFF0F\u65CB\u8F49\uFF01</div>
      <div class="storage-grid">
        ${i.map(({id:r,qty:o,item:l})=>`
          <button type="button" class="storage-cell" data-st-island="${r}">
            <div class="storage-cell-icon">${ft(r,l.icon,"md")}</div>
            <div class="storage-cell-name">${l.name}</div>
            <span class="storage-cell-badge">\u6301\u6709 \xD7${o}</span>
          </button>
        `).join("")}
      </div>
    `,t.querySelectorAll("[data-st-island]").forEach(r=>{r.onclick=()=>{Ei(),at&&at.placeDecorItemFromCatalog(r.dataset.stIsland)}})})}function ff(){On("bag","\u{1F392} \u96A8\u8EAB\u80CC\u5305\u8207\u7D71\u8A08",()=>{let s=Me("modalBody"),e=Object.entries(ce.camp.bag).filter(([n,i])=>i>0&&je[n]),t=ce.camp.stats;s.innerHTML=`
      <div class="stats-strip">
        <span>\u{1F4B0} \u7D2F\u8A08\u8CFA\u53D6 <b>${t.totalEarned}</b> \u5E63</span>
        <span>\u{1F33E} \u6536\u6210 <b>${t.harvestedCrops}</b></span>
        <span>\u{1F373} \u6599\u7406 <b>${t.cookedDishes}</b></span>
        <span>\u{1F43E} \u990A\u6B96 <b>${t.raisedAnimals}</b></span>
      </div>
      <div class="card-list">
        ${e.length===0?'<div class="muted">\u80CC\u5305\u76EE\u524D\u7A7A\u7A7A\u7684\uFF0C\u53BB\u8FB2\u5730\u7A2E\u514D\u8CBB\u5730\u74DC\u5427\uFF01</div>':e.map(([n,i])=>`<div class="item-row"><span>${ft(n,je[n].icon,"sm")} <b>${je[n].name}</b> x${i}</span><span class="muted">${je[n].sellPrice>0?`\u53EF\u8CE3 \u{1F4B0}${je[n].sellPrice}/\u500B`:"\u6750\u6599\uFF0F\u6D88\u8017\u54C1"}</span></div>`).join("")}
      </div>
    `})}function mf(){On("airship","\u{1F388} \u98DB\u8247\u78BC\u982D\u30FB\u9EDE\u64CA\u6982\u5FF5\u5716\u642D\u4E58\u98DB\u8247",()=>{let s=Me("modalBody"),e=[{floor:"1F",name:"\u6C42\u751F\u71DF\u5730",img:"assets/camp_1f.jpg",current:!0},{floor:"2F",name:"\u6D6E\u7A7A\u62C9\u5BC6\u5CF6",img:"assets/rummikub_2f.jpg",current:!1},{floor:"3F",name:"\u9F8D\u9580\u7AF6\u6280\u5CF6",img:"assets/dragongate_3f.jpg",current:!1},{floor:"4F",name:"\u8FF7\u9727\u6578\u7368\u53E4\u5CF6",img:"assets/sudoku_4f.jpg",current:!1}];s.innerHTML=`
      <div class="airship-map-grid">
        ${e.map(t=>`
          <button type="button" class="airship-map-card${t.current?" is-current":""}" data-fly="${t.floor}">
            <div class="airship-map-thumb">
              <img src="${t.img}" alt="${t.name}" loading="eager" />
              ${t.current?'<span class="airship-current-pill">\u76EE\u524D\u6240\u5728</span>':""}
            </div>
            <div class="airship-map-title">${t.name}</div>
          </button>
        `).join("")}
      </div>
    `,s.querySelectorAll("[data-fly]").forEach(t=>{t.onclick=()=>{let n=t.getAttribute("data-fly");if(Ei(),n==="1F"){ei("\u4F60\u76EE\u524D\u5C31\u5728\u6C42\u751F\u71DF\u5730\u56C9\uFF01");return}ce.flyToFloor(n)}})})}function gf(s){s==="tent"?pf():s==="farm"?of():s==="forest"?af():s==="campfire"?cf():s==="animals"?hf():s==="merchant"?uf():s==="airship"&&mf()}window.addEventListener("DOMContentLoaded",()=>{at=new Qo(Me("campCanvas"),Me("worldLabels"),ce,{onZoneInteract:gf,onTentObjectClick:d=>{d==="chest"&&Ed("tent")},onBuildSelect:d=>{let f=Me("campBuildSelBar"),g=Me("campBuildSelTitle"),m=Me("btnBuildRotate"),x=Me("btnBuildStore"),y=Me("btnBuildChop"),v=Me("campBuildRotSlider"),E=Me("campBuildRotDeg");f&&f.classList.toggle("show",!!d),m&&m.classList.toggle("show",!!d),x&&(x.style.display=d&&d.isPlacedDecor?"":"none"),y&&(y.style.display=d&&(d.isTree||d.isPlacedDecor&&!d.isPlacedFurn)?"":"none"),g&&(g.textContent=d?d.label:""),d&&(v&&(v.value=String(d.rotDeg||0)),E&&(E.textContent=`${d.rotDeg||0}\xB0`))}}),xd(),setTimeout(()=>{["assets/camp_1f.jpg","assets/rummikub_2f.jpg","assets/dragongate_3f.jpg","assets/sudoku_4f.jpg"].forEach(d=>{let f=new Image;f.decoding="async",f.src=d,typeof f.decode=="function"&&f.decode().catch(()=>{})})},500);let s=d=>{let f=Me("campBuildRotSlider"),g=Me("campBuildRotDeg");f&&document.activeElement!==f&&(f.value=String(d)),g&&(g.textContent=`${d}\xB0`)};Me("btnBuildMode").onclick=()=>{Ei(),document.body.classList.add("in-build"),Me("campBuildOverlay").classList.add("show"),at.setBuildMode(!0),ei("\u{1F6E0}\uFE0F \u9032\u5165\u5EFA\u9020\u6A21\u5F0F\uFF1A\u9EDE\u9078\u8A2D\u65BD\u6216\u6A39\u6728\u5373\u53EF\u79FB\u52D5\u3001\u65CB\u8F49\u6216\u780D\u9664")},Me("btnBuildDone").onclick=()=>{at.setBuildMode(!1),document.body.classList.remove("in-build"),Me("campBuildOverlay").classList.remove("show"),ei("\u2705 \u5DF2\u5B8C\u6210\u71DF\u5730\u64FA\u8A2D")};let e=Me("btnBuildCraft");e&&(e.onclick=()=>tc());let t=Me("btnBuildStorage");t&&(t.onclick=()=>Ed("island")),Me("btnBuildReset").onclick=()=>{at.resetCampLayout()},Me("btnBuildRotate").onclick=()=>s(at.rotateSelectedBuildItem()),Me("btnBuildRotateBar").onclick=()=>s(at.rotateSelectedBuildItem());let n=Me("campBuildRotSlider");n&&(n.addEventListener("pointerdown",d=>d.stopPropagation()),n.addEventListener("input",()=>s(at.setSelectedBuildRotationDeg(n.value,!1))),n.addEventListener("change",()=>s(at.setSelectedBuildRotationDeg(n.value,!0))));let i=Me("btnBuildStore");i&&(i.onclick=()=>{at.storeSelectedBuildItem()}),Me("btnBuildChop").onclick=()=>{at.removeSelectedBuildItem()},Me("btnBuildDeselect").onclick=()=>at.selectBuildItem(null);let r=Me("btnToggleCamMode"),o=Me("controlHint");r&&(r.onclick=()=>{let d=at.camGestureMode==="rotate"?"pan":"rotate";at.setCamGestureMode(d);let f=d==="rotate";r.textContent=f?"\u{1F3A5} \u65CB\u8F49\u4E2D":"\u{1F590}\uFE0F \u5E73\u79FB\u4E2D",r.classList.toggle("active",f),o&&(o.textContent=f?"\u55AE\u6307\u65CB\u8F49\u8996\u89D2 (0\xB0~90\xB0) \xB7 \u96D9\u6307\u7E2E\u653E\u8207\u5E73\u79FB \xB7 \u9EDE\u64CA\u8A2D\u5099\u4E92\u52D5":"\u55AE\u6307\u5E73\u79FB\u5730\u5716 \xB7 \u96D9\u6307\u7E2E\u653E\u8207\u65CB\u8F49 \xB7 \u9EDE\u64CA\u8A2D\u5099\u4E92\u52D5")});let l=Me("btnResetCam");l&&(l.onclick=()=>{at.resetCampCamera(),ei("\u{1F9ED} \u8996\u89D2\u5DF2\u56DE\u6B63")}),Me("btnOpenAccount").onclick=()=>ce.openHubModal("player"),Me("btnDailyClaim").onclick=()=>ce.claimDaily(),Me("btnReliefClaim").onclick=()=>ce.claimRelief(),Me("btnOpenFriends").onclick=()=>ce.openHubModal("friends"),Me("btnOpenRadar").onclick=()=>ce.openHubModal("radar"),Me("btnOpenBag").onclick=()=>ff(),Me("modalClose").onclick=Ei;let c=!1;Me("modalBackdrop").addEventListener("pointerdown",d=>{c=d.target===Me("modalBackdrop")}),Me("modalBackdrop").addEventListener("click",d=>{c&&d.target===Me("modalBackdrop")&&Date.now()-_d>250&&Ei(),c=!1}),Me("feedPromptClose").onclick=$i;let a=!1;Me("feedPromptBackdrop").addEventListener("pointerdown",d=>{a=d.target===Me("feedPromptBackdrop")}),Me("feedPromptBackdrop").addEventListener("click",d=>{a&&d.target===Me("feedPromptBackdrop")&&$i(),a=!1});let h=d=>{if(!d)return;let f=null;d._suppressNativeClickUntil=0,d.addEventListener("pointerdown",g=>{if(g.pointerType==="mouse"&&g.button!==0)return;let m=g.target&&g.target.closest?g.target.closest("button:not(:disabled)"):null;if(!m||m.dataset.hold||!d.contains(m)){f=null;return}f={id:g.pointerId,x:g.clientX,y:g.clientY,at:Date.now()}}),d.addEventListener("pointercancel",()=>{f=null}),d.addEventListener("pointerup",g=>{if(!f||f.id!==g.pointerId)return;let m=g.clientX-f.x,x=g.clientY-f.y,y=Date.now()-f.at;if(f=null,Math.hypot(m,x)>14||y>600)return;let v=document.elementFromPoint(g.clientX,g.clientY)||g.target,E=v&&v.closest?v.closest("button:not(:disabled)"):null;!E||!d.contains(E)||(d._suppressNativeClickUntil=Date.now()+350,E.click())}),d.addEventListener("click",g=>{g.isTrusted&&Date.now()<(d._suppressNativeClickUntil||0)&&(g.preventDefault(),g.stopImmediatePropagation(),d._suppressNativeClickUntil=0)},!0)};h(Me("modalBody")),h(Me("feedPromptBody"));let u=0;ce.onChange(()=>{xd(),at&&(at.applySkyMode(ce.skyMode),u||(u=requestAnimationFrame(()=>{u=0,at&&at.syncFromState()}))),_i()});let p="";setInterval(()=>{let d=Date.now(),f=ce.camp.plots.filter(E=>ce.isPlotUnlocked(E.index)&&E.cropId&&ce.getPlotProgress(E,d).state==="ready").map(E=>E.index),g=(ce.camp.forestPlots||[]).filter(E=>ce.isForestPlotUnlocked(E.index)&&E.treeId&&ce.getForestProgress(E,d).state==="ready").map(E=>E.index),m=ce.camp.incubators.filter(E=>ce.getEggProgress(E,d).ready).map(E=>E.uid),x=ce.camp.animals.filter(E=>ce.getAnimalProgress(E,d).ready).map(E=>E.uid),y=ce.camp.animals.filter(E=>ce.getByproductProgress(E,d)?.ready).map(E=>E.uid),v=`${f.join(",")}|${g.join(",")}|${m.join(",")}|${x.join(",")}|${y.join(",")}`;if(v!==p&&(p=v,at&&at.syncFromState(),Qt&&["farm","forest","animals"].includes(Qt.type))){_i();return}if(Qt&&Qt.type==="farm")for(let E=0;E<24;E++){if(!ce.isPlotUnlocked(E))continue;let b=ce.camp.plots[E];if(!b||!b.cropId)continue;let _=ce.getPlotProgress(b,d),w=document.querySelector(`[data-plot-bar="${E}"]`),L=document.querySelector(`[data-plot-rem="${E}"]`);w&&(w.style.width=`${Math.round(_.pct*100)}%`),L&&(L.textContent=Ft(_.remSec))}else if(Qt&&Qt.type==="forest")for(let E=0;E<9;E++){if(!ce.isForestPlotUnlocked(E))continue;let b=(ce.camp.forestPlots||[])[E];if(!b||!b.treeId)continue;let _=ce.getForestProgress(b,d),w=document.querySelector(`[data-forest-bar="${E}"]`),L=document.querySelector(`[data-forest-rem="${E}"]`);w&&(w.style.width=`${Math.round(_.pct*100)}%`),L&&(L.textContent=Ft(_.remSec))}else Qt&&Qt.type==="animals"&&(ce.camp.incubators.forEach(E=>{let b=ce.getEggProgress(E,d),_=document.querySelector(`[data-egg-bar="${E.uid}"]`),w=document.querySelector(`[data-egg-rem="${E.uid}"]`);_&&(_.style.width=`${Math.round(b.pct*100)}%`),w&&!b.ready&&(w.textContent=Ft(b.remSec))}),ce.camp.animals.forEach(E=>{let b=ce.getAnimalProgress(E,d),_=document.querySelector(`[data-ani-bar="${E.uid}"]`),w=document.querySelector(`[data-ani-rem="${E.uid}"]`);_&&(_.style.width=`${Math.round(b.pct*100)}%`),w&&!b.ready&&(w.textContent=Ft(b.remSec));let L=ce.getByproductProgress(E,d);if(L){let I=document.querySelector(`[data-prod-bar="${E.uid}"]`),B=document.querySelector(`[data-prod-rem="${E.uid}"]`);I&&(I.style.width=`${Math.round(L.pct*100)}%`),B&&!L.ready&&(B.innerHTML=`${ft(L.byproduct.id,L.byproduct.icon,"xs")} ${Ft(L.remSec)}`)}}))},1e3)});})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
