(()=>{var Zt={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},cn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3};var Yo=1,Jc=2,Zn=3,mi=0,nn=1,Cn=2;var Gs=2;var Ui=100;var Za=204,Ja=205;var qh=0,kd=1,Od=2,pi=0,Fd=1,zd=2,Vd=3,Kc=4,Wd=5,Xd=6;var Yh=300,bs=301,Ts=302,Ka=303,Qa=304,Zo=306,gi=1e3,Jn=1001,ec=1002,en=1003,ul=1004;var ua=1005;var an=1006,jd=1007;var uo=1008;var Bi=1009;var Qc=1012,Zh=1013,hi=1014,di=1015,dr=1016,Jh=1017,Kh=1018,ki=1020;var Gn=1023;var Oi=1026,Ss=1027,Qh=1028,ed=1029;var td=1031,nd=1033,pa=33776,fa=33777,ma=33778,ga=33779,pl=35840,fl=35841,ml=35842,gl=35843,id=36196,yl=37492,El=37496,vl=37808,xl=37809,_l=37810,Ml=37811,wl=37812,bl=37813,Tl=37814,Sl=37815,Rl=37816,Al=37817,Cl=37818,Pl=37819,Hl=37820,Ll=37821,ya=36492,Il=36494,Dl=36495;var Ul=36284,Gl=36285,Nl=36286;var po=2300,fo=2301,Ea=2302,Bl=2400,kl=2401,Ol=2402;var sd=3e3,Fi=3001;var Nn="",wt="srgb",Kn="srgb-linear",el="display-p3",Jo="display-p3-linear",mo="linear",Et="srgb",go="rec709",yo="p3";var Qi=7680;var tc=35044;var Fl="300 es",nc=1035,Rs=2e3,Eo=2001,On=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,r=n.length;i<r;i++)n[i].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zl=1234567,_s=Math.PI/180,ur=180/Math.PI;function kn(){let s=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(qt[255&s]+qt[s>>8&255]+qt[s>>16&255]+qt[s>>24&255]+"-"+qt[255&e]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[63&t|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[255&n]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function Nt(s,e,t){return Math.max(e,Math.min(t,s))}function ic(s,e){return(s%e+e)%e}function rr(s,e,t){return(1-t)*s+t*e}function sc(s){return(s&s-1)==0&&s!==0}function vo(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Bn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function pt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(4294967295*s);case Uint16Array:return Math.round(65535*s);case Uint8Array:return Math.round(255*s);case Int32Array:return Math.round(2147483647*s);case Int16Array:return Math.round(32767*s);case Int8Array:return Math.round(127*s);default:throw new Error("Invalid component type.")}}var ht={DEG2RAD:_s,RAD2DEG:ur,generateUUID:kn,clamp:Nt,euclideanModulo:ic,mapLinear:function(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)},inverseLerp:function(s,e,t){return s!==e?(t-s)/(e-s):0},lerp:rr,damp:function(s,e,t,n){return rr(s,e,1-Math.exp(-t*n))},pingpong:function(s,e=1){return e-Math.abs(ic(s,2*e)-e)},smoothstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*(3-2*s)},smootherstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*s*(s*(6*s-15)+10)},randInt:function(s,e){return s+Math.floor(Math.random()*(e-s+1))},randFloat:function(s,e){return s+Math.random()*(e-s)},randFloatSpread:function(s){return s*(.5-Math.random())},seededRandom:function(s){s!==void 0&&(zl=s);let e=zl+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(s){return s*_s},radToDeg:function(s){return s*ur},isPowerOfTwo:sc,ceilPowerOfTwo:function(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))},floorPowerOfTwo:vo,setQuaternionFromProperEuler:function(s,e,t,n,i){let r=Math.cos,o=Math.sin,c=r(t/2),h=o(t/2),a=r((e+n)/2),l=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),p=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(c*l,h*d,h*u,c*a);break;case"YZY":s.set(h*u,c*l,h*d,c*a);break;case"ZXZ":s.set(h*d,h*u,c*l,c*a);break;case"XZX":s.set(c*l,h*m,h*p,c*a);break;case"YXY":s.set(h*p,c*l,h*m,c*a);break;case"ZYZ":s.set(h*m,h*p,c*l,c*a);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:pt,denormalize:Bn},Ee=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nt=class s{constructor(e,t,n,i,r,o,c,h,a){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,c,h,a)}set(e,t,n,i,r,o,c,h,a){let l=this.elements;return l[0]=e,l[1]=i,l[2]=c,l[3]=t,l[4]=r,l[5]=h,l[6]=n,l[7]=o,l[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],c=n[3],h=n[6],a=n[1],l=n[4],d=n[7],u=n[2],p=n[5],m=n[8],y=i[0],f=i[3],_=i[6],E=i[1],x=i[4],w=i[7],v=i[2],g=i[5],T=i[8];return r[0]=o*y+c*E+h*v,r[3]=o*f+c*x+h*g,r[6]=o*_+c*w+h*T,r[1]=a*y+l*E+d*v,r[4]=a*f+l*x+d*g,r[7]=a*_+l*w+d*T,r[2]=u*y+p*E+m*v,r[5]=u*f+p*x+m*g,r[8]=u*_+p*w+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],c=e[5],h=e[6],a=e[7],l=e[8];return t*o*l-t*c*a-n*r*l+n*c*h+i*r*a-i*o*h}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],c=e[5],h=e[6],a=e[7],l=e[8],d=l*o-c*a,u=c*h-l*r,p=a*r-o*h,m=t*d+n*u+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=d*y,e[1]=(i*a-l*n)*y,e[2]=(c*n-i*o)*y,e[3]=u*y,e[4]=(l*t-i*h)*y,e[5]=(i*r-c*t)*y,e[6]=p*y,e[7]=(n*h-a*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,c){let h=Math.cos(r),a=Math.sin(r);return this.set(n*h,n*a,-n*(h*o+a*c)+o+e,-i*a,i*h,-i*(-a*o+h*c)+c+t,0,0,1),this}scale(e,t){return this.premultiply(va.makeScale(e,t)),this}rotate(e){return this.premultiply(va.makeRotation(-e)),this}translate(e,t){return this.premultiply(va.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},va=new nt;function rd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function xo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function $d(){let s=xo("canvas");return s.style.display="block",s}var Vl={};function or(s){s in Vl||(Vl[s]=!0,console.warn(s))}var Wl=new nt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Xl=new nt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Cr={[Kn]:{transfer:mo,primaries:go,toReference:s=>s,fromReference:s=>s},[wt]:{transfer:Et,primaries:go,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Jo]:{transfer:mo,primaries:yo,toReference:s=>s.applyMatrix3(Xl),fromReference:s=>s.applyMatrix3(Wl)},[el]:{transfer:Et,primaries:yo,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Xl),fromReference:s=>s.applyMatrix3(Wl).convertLinearToSRGB()}},qd=new Set([Kn,Jo]),ft={enabled:!0,_workingColorSpace:Kn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!qd.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let n=Cr[e].toReference;return(0,Cr[t].fromReference)(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return Cr[s].primaries},getTransfer:function(s){return s===Nn?mo:Cr[s].transfer}};function Ms(s){return s<.04045?.0773993808*s:Math.pow(.9478672986*s+.0521327014,2.4)}function xa(s){return s<.0031308?12.92*s:1.055*Math.pow(s,.41666)-.055}var es,_o=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{es===void 0&&(es=xo("canvas")),es.width=e.width,es.height=e.height;let n=es.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=es}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=255*Ms(r[o]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Ms(t[n]/255)):t[n]=Ms(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yd=0,Mo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=kn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,c=i.length;o<c;o++)i[o].isDataTexture?r.push(_a(i[o].image)):r.push(_a(i[o]))}else r=_a(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function _a(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?_o.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zd=0,un=class s extends On{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=1001,i=1001,r=1006,o=1008,c=1023,h=1009,a=s.DEFAULT_ANISOTROPY,l=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=kn(),this.name="",this.source=new Mo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=a,this.format=c,this.internalFormat=null,this.type=h,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof l=="string"?this.colorSpace=l:(or("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=l===Fi?wt:Nn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gi:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case ec:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case gi:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case ec:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return or("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===wt?Fi:sd}set encoding(e){or("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Fi?wt:Nn}};un.DEFAULT_IMAGE=null,un.DEFAULT_MAPPING=Yh,un.DEFAULT_ANISOTROPY=1;var gt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,h=e.elements,a=h[0],l=h[4],d=h[8],u=h[1],p=h[5],m=h[9],y=h[2],f=h[6],_=h[10];if(Math.abs(l-u)<.01&&Math.abs(d-y)<.01&&Math.abs(m-f)<.01){if(Math.abs(l+u)<.1&&Math.abs(d+y)<.1&&Math.abs(m+f)<.1&&Math.abs(a+p+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(a+1)/2,w=(p+1)/2,v=(_+1)/2,g=(l+u)/4,T=(d+y)/4,R=(m+f)/4;return x>w&&x>v?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=g/n,r=T/n):w>v?w<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(w),n=g/i,r=R/i):v<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(v),n=T/r,i=R/r),this.set(n,i,r,t),this}let E=Math.sqrt((f-m)*(f-m)+(d-y)*(d-y)+(u-l)*(u-l));return Math.abs(E)<.001&&(E=1),this.x=(f-m)/E,this.y=(d-y)/E,this.z=(u-l)/E,this.w=Math.acos((a+p+_-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rc=class extends On{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(or("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Fi?wt:Nn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new un(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){this.width===e&&this.height===t&&this.depth===n||(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Mo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends rc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wo=class extends un{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oc=class extends un{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,c){let h=n[i+0],a=n[i+1],l=n[i+2],d=n[i+3],u=r[o+0],p=r[o+1],m=r[o+2],y=r[o+3];if(c===0)return e[t+0]=h,e[t+1]=a,e[t+2]=l,void(e[t+3]=d);if(c===1)return e[t+0]=u,e[t+1]=p,e[t+2]=m,void(e[t+3]=y);if(d!==y||h!==u||a!==p||l!==m){let f=1-c,_=h*u+a*p+l*m+d*y,E=_>=0?1:-1,x=1-_*_;if(x>Number.EPSILON){let v=Math.sqrt(x),g=Math.atan2(v,_*E);f=Math.sin(f*g)/v,c=Math.sin(c*g)/v}let w=c*E;if(h=h*f+u*w,a=a*f+p*w,l=l*f+m*w,d=d*f+y*w,f===1-c){let v=1/Math.sqrt(h*h+a*a+l*l+d*d);h*=v,a*=v,l*=v,d*=v}}e[t]=h,e[t+1]=a,e[t+2]=l,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){let c=n[i],h=n[i+1],a=n[i+2],l=n[i+3],d=r[o],u=r[o+1],p=r[o+2],m=r[o+3];return e[t]=c*m+l*d+h*p-a*u,e[t+1]=h*m+l*u+a*d-c*p,e[t+2]=a*m+l*p+c*u-h*d,e[t+3]=l*m-c*d-h*u-a*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,c=Math.cos,h=Math.sin,a=c(n/2),l=c(i/2),d=c(r/2),u=h(n/2),p=h(i/2),m=h(r/2);switch(o){case"XYZ":this._x=u*l*d+a*p*m,this._y=a*p*d-u*l*m,this._z=a*l*m+u*p*d,this._w=a*l*d-u*p*m;break;case"YXZ":this._x=u*l*d+a*p*m,this._y=a*p*d-u*l*m,this._z=a*l*m-u*p*d,this._w=a*l*d+u*p*m;break;case"ZXY":this._x=u*l*d-a*p*m,this._y=a*p*d+u*l*m,this._z=a*l*m+u*p*d,this._w=a*l*d-u*p*m;break;case"ZYX":this._x=u*l*d-a*p*m,this._y=a*p*d+u*l*m,this._z=a*l*m-u*p*d,this._w=a*l*d+u*p*m;break;case"YZX":this._x=u*l*d+a*p*m,this._y=a*p*d+u*l*m,this._z=a*l*m-u*p*d,this._w=a*l*d-u*p*m;break;case"XZY":this._x=u*l*d-a*p*m,this._y=a*p*d-u*l*m,this._z=a*l*m+u*p*d,this._w=a*l*d+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],c=t[5],h=t[9],a=t[2],l=t[6],d=t[10],u=n+c+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(l-h)*p,this._y=(r-a)*p,this._z=(o-i)*p}else if(n>c&&n>d){let p=2*Math.sqrt(1+n-c-d);this._w=(l-h)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+a)/p}else if(c>d){let p=2*Math.sqrt(1+c-n-d);this._w=(r-a)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(h+l)/p}else{let p=2*Math.sqrt(1+d-n-c);this._w=(o-i)/p,this._x=(r+a)/p,this._y=(h+l)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,c=t._x,h=t._y,a=t._z,l=t._w;return this._x=n*l+o*c+i*a-r*h,this._y=i*l+o*h+r*c-n*a,this._z=r*l+o*a+n*h-i*c,this._w=o*l-n*c-i*h-r*a,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,c=o*e._w+n*e._x+i*e._y+r*e._z;if(c<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,c=-c):this.copy(e),c>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let h=1-c*c;if(h<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let a=Math.sqrt(h),l=Math.atan2(a,c),d=Math.sin((1-t)*l)/a,u=Math.sin(t*l)/a;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,c=e.z,h=e.w,a=2*(o*i-c*n),l=2*(c*t-r*i),d=2*(r*n-o*t);return this.x=t+h*a+o*d-c*l,this.y=n+h*l+c*a-r*d,this.z=i+h*d+r*l-o*a,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,c=t.y,h=t.z;return this.x=i*h-r*c,this.y=r*o-n*h,this.z=n*c-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ma.copy(this).projectOnVector(e),this.sub(Ma)}reflect(e){return this.sub(Ma.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ma=new D,jl=new pn,fn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,c=r.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,wn):wn.fromBufferAttribute(r,o),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pr.copy(n.boundingBox)),Pr.applyMatrix4(e.matrixWorld),this.union(Pr)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qs),Hr.subVectors(this.max,qs),ts.subVectors(e.a,qs),ns.subVectors(e.b,qs),is.subVectors(e.c,qs),ri.subVectors(ns,ts),oi.subVectors(is,ns),Pi.subVectors(ts,is);let t=[0,-ri.z,ri.y,0,-oi.z,oi.y,0,-Pi.z,Pi.y,ri.z,0,-ri.x,oi.z,0,-oi.x,Pi.z,0,-Pi.x,-ri.y,ri.x,0,-oi.y,oi.x,0,-Pi.y,Pi.x,0];return!!wa(t,ts,ns,is,Hr)&&(t=[1,0,0,0,1,0,0,0,1],!!wa(t,ts,ns,is,Hr)&&(Lr.crossVectors(ri,oi),t=[Lr.x,Lr.y,Lr.z],wa(t,ts,ns,is,Hr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(wn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Xn=[new D,new D,new D,new D,new D,new D,new D,new D],wn=new D,Pr=new fn,ts=new D,ns=new D,is=new D,ri=new D,oi=new D,Pi=new D,qs=new D,Hr=new D,Lr=new D,Hi=new D;function wa(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Hi.fromArray(s,r);let c=i.x*Math.abs(Hi.x)+i.y*Math.abs(Hi.y)+i.z*Math.abs(Hi.z),h=e.dot(Hi),a=t.dot(Hi),l=n.dot(Hi);if(Math.max(-Math.max(h,a,l),Math.min(h,a,l))>c)return!1}return!0}var Jd=new fn,Ys=new D,ba=new D,Rn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Jd.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ys.subVectors(e,this.center);let t=Ys.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Ys,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ba.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ys.copy(e.center).add(ba)),this.expandByPoint(Ys.copy(e.center).sub(ba))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},jn=new D,Ta=new D,Ir=new D,ai=new D,Sa=new D,Dr=new D,Ra=new D,ei=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ta.copy(e).add(t).multiplyScalar(.5),Ir.copy(t).sub(e).normalize(),ai.copy(this.origin).sub(Ta);let r=.5*e.distanceTo(t),o=-this.direction.dot(Ir),c=ai.dot(this.direction),h=-ai.dot(Ir),a=ai.lengthSq(),l=Math.abs(1-o*o),d,u,p,m;if(l>0)if(d=o*h-c,u=o*c-h,m=r*l,d>=0)if(u>=-m)if(u<=m){let y=1/l;d*=y,u*=y,p=d*(d+o*u+2*c)+u*(o*d+u+2*h)+a}else u=r,d=Math.max(0,-(o*u+c)),p=-d*d+u*(u+2*h)+a;else u=-r,d=Math.max(0,-(o*u+c)),p=-d*d+u*(u+2*h)+a;else u<=-m?(d=Math.max(0,-(-o*r+c)),u=d>0?-r:Math.min(Math.max(-r,-h),r),p=-d*d+u*(u+2*h)+a):u<=m?(d=0,u=Math.min(Math.max(-r,-h),r),p=u*(u+2*h)+a):(d=Math.max(0,-(o*r+c)),u=d>0?r:Math.min(Math.max(-r,-h),r),p=-d*d+u*(u+2*h)+a);else u=o>0?-r:r,d=Math.max(0,-(o*u+c)),p=-d*d+u*(u+2*h)+a;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Ta).addScaledVector(Ir,u),p}intersectSphere(e,t){jn.subVectors(e.center,this.origin);let n=jn.dot(this.direction),i=jn.dot(jn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),c=n-o,h=n+o;return h<0?null:c<0?this.at(h,t):this.at(c,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,c,h,a=1/this.direction.x,l=1/this.direction.y,d=1/this.direction.z,u=this.origin;return a>=0?(n=(e.min.x-u.x)*a,i=(e.max.x-u.x)*a):(n=(e.max.x-u.x)*a,i=(e.min.x-u.x)*a),l>=0?(r=(e.min.y-u.y)*l,o=(e.max.y-u.y)*l):(r=(e.max.y-u.y)*l,o=(e.min.y-u.y)*l),n>o||r>i?null:((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(c=(e.min.z-u.z)*d,h=(e.max.z-u.z)*d):(c=(e.max.z-u.z)*d,h=(e.min.z-u.z)*d),n>h||c>i?null:((c>n||n!=n)&&(n=c),(h<i||i!=i)&&(i=h),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,n,i,r){Sa.subVectors(t,e),Dr.subVectors(n,e),Ra.crossVectors(Sa,Dr);let o,c=this.direction.dot(Ra);if(c>0){if(i)return null;o=1}else{if(!(c<0))return null;o=-1,c=-c}ai.subVectors(this.origin,e);let h=o*this.direction.dot(Dr.crossVectors(ai,Dr));if(h<0)return null;let a=o*this.direction.dot(Sa.cross(ai));if(a<0||h+a>c)return null;let l=-o*ai.dot(Ra);return l<0?null:this.at(l/c,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class s{constructor(e,t,n,i,r,o,c,h,a,l,d,u,p,m,y,f){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,c,h,a,l,d,u,p,m,y,f)}set(e,t,n,i,r,o,c,h,a,l,d,u,p,m,y,f){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=r,_[5]=o,_[9]=c,_[13]=h,_[2]=a,_[6]=l,_[10]=d,_[14]=u,_[3]=p,_[7]=m,_[11]=y,_[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ss.setFromMatrixColumn(e,0).length(),r=1/ss.setFromMatrixColumn(e,1).length(),o=1/ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),c=Math.sin(n),h=Math.cos(i),a=Math.sin(i),l=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*l,p=o*d,m=c*l,y=c*d;t[0]=h*l,t[4]=-h*d,t[8]=a,t[1]=p+m*a,t[5]=u-y*a,t[9]=-c*h,t[2]=y-u*a,t[6]=m+p*a,t[10]=o*h}else if(e.order==="YXZ"){let u=h*l,p=h*d,m=a*l,y=a*d;t[0]=u+y*c,t[4]=m*c-p,t[8]=o*a,t[1]=o*d,t[5]=o*l,t[9]=-c,t[2]=p*c-m,t[6]=y+u*c,t[10]=o*h}else if(e.order==="ZXY"){let u=h*l,p=h*d,m=a*l,y=a*d;t[0]=u-y*c,t[4]=-o*d,t[8]=m+p*c,t[1]=p+m*c,t[5]=o*l,t[9]=y-u*c,t[2]=-o*a,t[6]=c,t[10]=o*h}else if(e.order==="ZYX"){let u=o*l,p=o*d,m=c*l,y=c*d;t[0]=h*l,t[4]=m*a-p,t[8]=u*a+y,t[1]=h*d,t[5]=y*a+u,t[9]=p*a-m,t[2]=-a,t[6]=c*h,t[10]=o*h}else if(e.order==="YZX"){let u=o*h,p=o*a,m=c*h,y=c*a;t[0]=h*l,t[4]=y-u*d,t[8]=m*d+p,t[1]=d,t[5]=o*l,t[9]=-c*l,t[2]=-a*l,t[6]=p*d+m,t[10]=u-y*d}else if(e.order==="XZY"){let u=o*h,p=o*a,m=c*h,y=c*a;t[0]=h*l,t[4]=-d,t[8]=a*l,t[1]=u*d+y,t[5]=o*l,t[9]=p*d-m,t[2]=m*d-p,t[6]=c*l,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kd,e,Qd)}lookAt(e,t,n){let i=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),ci.crossVectors(n,hn),ci.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),ci.crossVectors(n,hn)),ci.normalize(),Ur.crossVectors(hn,ci),i[0]=ci.x,i[4]=Ur.x,i[8]=hn.x,i[1]=ci.y,i[5]=Ur.y,i[9]=hn.y,i[2]=ci.z,i[6]=Ur.z,i[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],c=n[4],h=n[8],a=n[12],l=n[1],d=n[5],u=n[9],p=n[13],m=n[2],y=n[6],f=n[10],_=n[14],E=n[3],x=n[7],w=n[11],v=n[15],g=i[0],T=i[4],R=i[8],C=i[12],A=i[1],G=i[5],M=i[9],P=i[13],H=i[2],N=i[6],W=i[10],X=i[14],F=i[3],k=i[7],V=i[11],$=i[15];return r[0]=o*g+c*A+h*H+a*F,r[4]=o*T+c*G+h*N+a*k,r[8]=o*R+c*M+h*W+a*V,r[12]=o*C+c*P+h*X+a*$,r[1]=l*g+d*A+u*H+p*F,r[5]=l*T+d*G+u*N+p*k,r[9]=l*R+d*M+u*W+p*V,r[13]=l*C+d*P+u*X+p*$,r[2]=m*g+y*A+f*H+_*F,r[6]=m*T+y*G+f*N+_*k,r[10]=m*R+y*M+f*W+_*V,r[14]=m*C+y*P+f*X+_*$,r[3]=E*g+x*A+w*H+v*F,r[7]=E*T+x*G+w*N+v*k,r[11]=E*R+x*M+w*W+v*V,r[15]=E*C+x*P+w*X+v*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],c=e[5],h=e[9],a=e[13],l=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+r*h*d-i*a*d-r*c*u+n*a*u+i*c*p-n*h*p)+e[7]*(+t*h*p-t*a*u+r*o*u-i*o*p+i*a*l-r*h*l)+e[11]*(+t*a*d-t*c*p-r*o*d+n*o*p+r*c*l-n*a*l)+e[15]*(-i*c*l-t*h*d+t*c*u+i*o*d-n*o*u+n*h*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],c=e[5],h=e[6],a=e[7],l=e[8],d=e[9],u=e[10],p=e[11],m=e[12],y=e[13],f=e[14],_=e[15],E=d*f*a-y*u*a+y*h*p-c*f*p-d*h*_+c*u*_,x=m*u*a-l*f*a-m*h*p+o*f*p+l*h*_-o*u*_,w=l*y*a-m*d*a+m*c*p-o*y*p-l*c*_+o*d*_,v=m*d*h-l*y*h-m*c*u+o*y*u+l*c*f-o*d*f,g=t*E+n*x+i*w+r*v;if(g===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/g;return e[0]=E*T,e[1]=(y*u*r-d*f*r-y*i*p+n*f*p+d*i*_-n*u*_)*T,e[2]=(c*f*r-y*h*r+y*i*a-n*f*a-c*i*_+n*h*_)*T,e[3]=(d*h*r-c*u*r-d*i*a+n*u*a+c*i*p-n*h*p)*T,e[4]=x*T,e[5]=(l*f*r-m*u*r+m*i*p-t*f*p-l*i*_+t*u*_)*T,e[6]=(m*h*r-o*f*r-m*i*a+t*f*a+o*i*_-t*h*_)*T,e[7]=(o*u*r-l*h*r+l*i*a-t*u*a-o*i*p+t*h*p)*T,e[8]=w*T,e[9]=(m*d*r-l*y*r-m*n*p+t*y*p+l*n*_-t*d*_)*T,e[10]=(o*y*r-m*c*r+m*n*a-t*y*a-o*n*_+t*c*_)*T,e[11]=(l*c*r-o*d*r-l*n*a+t*d*a+o*n*p-t*c*p)*T,e[12]=v*T,e[13]=(l*y*i-m*d*i+m*n*u-t*y*u-l*n*f+t*d*f)*T,e[14]=(m*c*i-o*y*i-m*n*h+t*y*h+o*n*f-t*c*f)*T,e[15]=(o*d*i-l*c*i+l*n*h-t*d*h-o*n*u+t*c*u)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,c=e.y,h=e.z,a=r*o,l=r*c;return this.set(a*o+n,a*c-i*h,a*h+i*c,0,a*c+i*h,l*c+n,l*h-i*o,0,a*h-i*c,l*h+i*o,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,c=t._z,h=t._w,a=r+r,l=o+o,d=c+c,u=r*a,p=r*l,m=r*d,y=o*l,f=o*d,_=c*d,E=h*a,x=h*l,w=h*d,v=n.x,g=n.y,T=n.z;return i[0]=(1-(y+_))*v,i[1]=(p+w)*v,i[2]=(m-x)*v,i[3]=0,i[4]=(p-w)*g,i[5]=(1-(u+_))*g,i[6]=(f+E)*g,i[7]=0,i[8]=(m+x)*T,i[9]=(f-E)*T,i[10]=(1-(u+y))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=ss.set(i[0],i[1],i[2]).length(),o=ss.set(i[4],i[5],i[6]).length(),c=ss.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],bn.copy(this);let h=1/r,a=1/o,l=1/c;return bn.elements[0]*=h,bn.elements[1]*=h,bn.elements[2]*=h,bn.elements[4]*=a,bn.elements[5]*=a,bn.elements[6]*=a,bn.elements[8]*=l,bn.elements[9]*=l,bn.elements[10]*=l,t.setFromRotationMatrix(bn),n.x=r,n.y=o,n.z=c,this}makePerspective(e,t,n,i,r,o,c=2e3){let h=this.elements,a=2*r/(t-e),l=2*r/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),p,m;if(c===Rs)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else{if(c!==Eo)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);p=-o/(o-r),m=-o*r/(o-r)}return h[0]=a,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=l,h[9]=u,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=m,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,i,r,o,c=2e3){let h=this.elements,a=1/(t-e),l=1/(n-i),d=1/(o-r),u=(t+e)*a,p=(n+i)*l,m,y;if(c===Rs)m=(o+r)*d,y=-2*d;else{if(c!==Eo)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);m=r*d,y=-1*d}return h[0]=2*a,h[4]=0,h[8]=0,h[12]=-u,h[1]=0,h[5]=2*l,h[9]=0,h[13]=-p,h[2]=0,h[6]=0,h[10]=y,h[14]=-m,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ss=new D,bn=new Qe,Kd=new D(0,0,0),Qd=new D(1,1,1),ci=new D,Ur=new D,hn=new D,$l=new Qe,ql=new pn,bo=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],c=i[8],h=i[1],a=i[5],l=i[9],d=i[2],u=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,a),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(c,p),this._z=Math.atan2(h,a)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,a)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,a));break;case"YZX":this._z=Math.asin(Nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,a),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(c,p));break;case"XZY":this._z=Math.asin(-Nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,a),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-l,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $l.makeRotationFromQuaternion(e),this.setFromRotationMatrix($l,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ql.setFromEuler(this),this.setFromQuaternion(ql,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bo.DEFAULT_ORDER="XYZ";var pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},eu=0,Yl=new D,rs=new pn,$n=new Qe,Gr=new D,Zs=new D,tu=new D,nu=new pn,Zl=new D(1,0,0),Jl=new D(0,1,0),Kl=new D(0,0,1),iu={type:"added"},su={type:"removed"},vt=class s extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new D,t=new bo,n=new pn,i=new D(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Qe},normalMatrix:{value:new nt}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.multiply(rs),this}rotateOnWorldAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.premultiply(rs),this}rotateX(e){return this.rotateOnAxis(Zl,e)}rotateY(e){return this.rotateOnAxis(Jl,e)}rotateZ(e){return this.rotateOnAxis(Kl,e)}translateOnAxis(e,t){return Yl.copy(e).applyQuaternion(this.quaternion),this.position.add(Yl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zl,e)}translateY(e){return this.translateOnAxis(Jl,e)}translateZ(e){return this.translateOnAxis(Kl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gr.copy(e):Gr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Zs,Gr,this.up):$n.lookAt(Gr,Zs,this.up),this.quaternion.setFromRotationMatrix($n),i&&($n.extractRotation(i.matrixWorld),rs.setFromRotationMatrix($n),this.quaternion.premultiply(rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(iu)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(su)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$n.multiply(e.parent.matrixWorld)),e.applyMatrix4($n),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,e,tu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,nu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let r=t[n];r.matrixWorldAutoUpdate!==!0&&e!==!0||r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let c=i[r];c.matrixWorldAutoUpdate===!0&&c.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function r(c,h){return c[h.uuid]===void 0&&(c[h.uuid]=h.toJSON(e)),h.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((c=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()}))),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let h=c.shapes;if(Array.isArray(h))for(let a=0,l=h.length;a<l;a++){let d=h[a];r(e.shapes,d)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let h=0,a=this.material.length;h<a;h++)c.push(r(e.materials,this.material[h]));i.material=c}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let c=0;c<this.children.length;c++)i.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let c=0;c<this.animations.length;c++){let h=this.animations[c];i.animations.push(r(e.animations,h))}}if(t){let c=o(e.geometries),h=o(e.materials),a=o(e.textures),l=o(e.images),d=o(e.shapes),u=o(e.skeletons),p=o(e.animations),m=o(e.nodes);c.length>0&&(n.geometries=c),h.length>0&&(n.materials=h),a.length>0&&(n.textures=a),l.length>0&&(n.images=l),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(c){let h=[];for(let a in c){let l=c[a];delete l.metadata,h.push(l)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};vt.DEFAULT_UP=new D(0,1,0),vt.DEFAULT_MATRIX_AUTO_UPDATE=!0,vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new D,qn=new D,Aa=new D,Yn=new D,os=new D,as=new D,Ql=new D,Ca=new D,Pa=new D,Ha=new D,Nr=!1,ui=class s{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Tn.subVectors(e,t),i.cross(Tn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Tn.subVectors(i,t),qn.subVectors(n,t),Aa.subVectors(e,t);let o=Tn.dot(Tn),c=Tn.dot(qn),h=Tn.dot(Aa),a=qn.dot(qn),l=qn.dot(Aa),d=o*a-c*c;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(a*h-c*l)*u,m=(o*l-c*h)*u;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Yn)!==null&&Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getUV(e,t,n,i,r,o,c,h){return Nr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Nr=!0),this.getInterpolation(e,t,n,i,r,o,c,h)}static getInterpolation(e,t,n,i,r,o,c,h){return this.getBarycoord(e,t,n,i,Yn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Yn.x),h.addScaledVector(o,Yn.y),h.addScaledVector(c,Yn.z),h)}static isFrontFacing(e,t,n,i){return Tn.subVectors(n,t),qn.subVectors(e,t),Tn.cross(qn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),.5*Tn.cross(qn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return Nr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Nr=!0),s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,c;os.subVectors(i,n),as.subVectors(r,n),Ca.subVectors(e,n);let h=os.dot(Ca),a=as.dot(Ca);if(h<=0&&a<=0)return t.copy(n);Pa.subVectors(e,i);let l=os.dot(Pa),d=as.dot(Pa);if(l>=0&&d<=l)return t.copy(i);let u=h*d-l*a;if(u<=0&&h>=0&&l<=0)return o=h/(h-l),t.copy(n).addScaledVector(os,o);Ha.subVectors(e,r);let p=os.dot(Ha),m=as.dot(Ha);if(m>=0&&p<=m)return t.copy(r);let y=p*a-h*m;if(y<=0&&a>=0&&m<=0)return c=a/(a-m),t.copy(n).addScaledVector(as,c);let f=l*m-p*d;if(f<=0&&d-l>=0&&p-m>=0)return Ql.subVectors(r,i),c=(d-l)/(d-l+(p-m)),t.copy(i).addScaledVector(Ql,c);let _=1/(f+y+u);return o=y*_,c=u*_,t.copy(n).addScaledVector(os,o).addScaledVector(as,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Br={h:0,s:0,l:0};function La(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+6*(e-s)*t:t<.5?e:t<2/3?s+6*(e-s)*(2/3-t):s}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,ft.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ft.workingColorSpace){if(e=ic(e,1),t=Nt(t,0,1),n=Nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=La(o,r,e+1/3),this.g=La(o,r,e),this.b=La(o,r,e-1/3)}return ft.toWorkingColorSpace(this,i),this}setStyle(e,t=wt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],c=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){let n=od[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}copyLinearToSRGB(e){return this.r=xa(e.r),this.g=xa(e.g),this.b=xa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return ft.fromWorkingColorSpace(Yt.copy(this),e),65536*Math.round(Nt(255*Yt.r,0,255))+256*Math.round(Nt(255*Yt.g,0,255))+Math.round(Nt(255*Yt.b,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.fromWorkingColorSpace(Yt.copy(this),t);let n=Yt.r,i=Yt.g,r=Yt.b,o=Math.max(n,i,r),c=Math.min(n,i,r),h,a,l=(c+o)/2;if(c===o)h=0,a=0;else{let d=o-c;switch(a=l<=.5?d/(o+c):d/(2-o-c),o){case n:h=(i-r)/d+(i<r?6:0);break;case i:h=(r-n)/d+2;break;case r:h=(n-i)/d+4}h/=6}return e.h=h,e.s=a,e.l=l,e}getRGB(e,t=ft.workingColorSpace){return ft.fromWorkingColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=wt){ft.fromWorkingColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,i=Yt.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(li),this.setHSL(li.h+e,li.s+t,li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(li),e.getHSL(Br);let n=rr(li.h,Br.h,t),i=rr(li.s,Br.s,t),r=rr(li.l,Br.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new Te;Te.NAMES=od;var ru=0,An=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=kn(),this.name="",this.type="Material",this.blending=1,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Za,this.blendDst=Ja,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(r){let o=[];for(let c in r){let h=r[c];delete h.metadata,o.push(h)}return o}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Za&&(n.blendSrc=this.blendSrc),this.blendDst!==Ja&&(n.blendDst=this.blendDst),this.blendEquation!==Ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ct=class extends An{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},b0=ou();function ou(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let h=0;h<256;++h){let a=h-127;a<-27?(n[h]=0,n[256|h]=32768,i[h]=24,i[256|h]=24):a<-14?(n[h]=1024>>-a-14,n[256|h]=1024>>-a-14|32768,i[h]=-a-1,i[256|h]=-a-1):a<=15?(n[h]=a+15<<10,n[256|h]=a+15<<10|32768,i[h]=13,i[256|h]=13):a<128?(n[h]=31744,n[256|h]=64512,i[h]=24,i[256|h]=24):(n[h]=31744,n[256|h]=64512,i[h]=13,i[256|h]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),c=new Uint32Array(64);for(let h=1;h<1024;++h){let a=h<<13,l=0;for(;(8388608&a)==0;)a<<=1,l-=8388608;a&=-8388609,l+=947912704,r[h]=a|l}for(let h=1024;h<2048;++h)r[h]=939524096+(h-1024<<13);for(let h=1;h<31;++h)o[h]=h<<23;o[31]=1199570944,o[32]=2147483648;for(let h=33;h<63;++h)o[h]=2147483648+(h-32<<23);o[63]=3347054592;for(let h=1;h<64;++h)h!==32&&(c[h]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:c}}var Dt=new D,kr=new Ee,Ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=tc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)kr.fromBufferAttribute(this,t),kr.applyMatrix3(e),this.setXY(t,kr.x,kr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bn(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bn(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bn(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==tc&&(e.usage=this.usage),e}};var To=class extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var So=class extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}};var au=0,yn=new Qe,Ia=new vt,cs=new D,dn=new fn,Js=new fn,zt=new D,at=class s extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=kn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rd(e)?So:To)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return Ia.lookAt(e),Ia.updateMatrix(),this.applyMatrix4(Ia.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Xe(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new D,1/0);if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let c=t[r];Js.setFromBufferAttribute(c),this.morphTargetsRelative?(zt.addVectors(dn.min,Js.min),dn.expandByPoint(zt),zt.addVectors(dn.max,Js.max),dn.expandByPoint(zt)):(dn.expandByPoint(Js.min),dn.expandByPoint(Js.max))}dn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)zt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(zt));if(t)for(let r=0,o=t.length;r<o;r++){let c=t[r],h=this.morphTargetsRelative;for(let a=0,l=c.count;a<l;a++)zt.fromBufferAttribute(c,a),h&&(cs.fromBufferAttribute(e,a),zt.add(cs)),i=Math.max(i,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.array,i=t.position.array,r=t.normal.array,o=t.uv.array,c=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*c),4));let h=this.getAttribute("tangent").array,a=[],l=[];for(let A=0;A<c;A++)a[A]=new D,l[A]=new D;let d=new D,u=new D,p=new D,m=new Ee,y=new Ee,f=new Ee,_=new D,E=new D;function x(A,G,M){d.fromArray(i,3*A),u.fromArray(i,3*G),p.fromArray(i,3*M),m.fromArray(o,2*A),y.fromArray(o,2*G),f.fromArray(o,2*M),u.sub(d),p.sub(d),y.sub(m),f.sub(m);let P=1/(y.x*f.y-f.x*y.y);isFinite(P)&&(_.copy(u).multiplyScalar(f.y).addScaledVector(p,-y.y).multiplyScalar(P),E.copy(p).multiplyScalar(y.x).addScaledVector(u,-f.x).multiplyScalar(P),a[A].add(_),a[G].add(_),a[M].add(_),l[A].add(E),l[G].add(E),l[M].add(E))}let w=this.groups;w.length===0&&(w=[{start:0,count:n.length}]);for(let A=0,G=w.length;A<G;++A){let M=w[A],P=M.start;for(let H=P,N=P+M.count;H<N;H+=3)x(n[H+0],n[H+1],n[H+2])}let v=new D,g=new D,T=new D,R=new D;function C(A){T.fromArray(r,3*A),R.copy(T);let G=a[A];v.copy(G),v.sub(T.multiplyScalar(T.dot(G))).normalize(),g.crossVectors(R,G);let M=g.dot(l[A])<0?-1:1;h[4*A]=v.x,h[4*A+1]=v.y,h[4*A+2]=v.z,h[4*A+3]=M}for(let A=0,G=w.length;A<G;++A){let M=w[A],P=M.start;for(let H=P,N=P+M.count;H<N;H+=3)C(n[H+0]),C(n[H+1]),C(n[H+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ut(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let i=new D,r=new D,o=new D,c=new D,h=new D,a=new D,l=new D,d=new D;if(e)for(let u=0,p=e.count;u<p;u+=3){let m=e.getX(u+0),y=e.getX(u+1),f=e.getX(u+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,f),l.subVectors(o,r),d.subVectors(i,r),l.cross(d),c.fromBufferAttribute(n,m),h.fromBufferAttribute(n,y),a.fromBufferAttribute(n,f),c.add(l),h.add(l),a.add(l),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(y,h.x,h.y,h.z),n.setXYZ(f,a.x,a.y,a.z)}else for(let u=0,p=t.count;u<p;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),l.subVectors(o,r),d.subVectors(i,r),l.cross(d),n.setXYZ(u+0,l.x,l.y,l.z),n.setXYZ(u+1,l.x,l.y,l.z),n.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(c,h){let a=c.array,l=c.itemSize,d=c.normalized,u=new a.constructor(h.length*l),p=0,m=0;for(let y=0,f=h.length;y<f;y++){p=c.isInterleavedBufferAttribute?h[y]*c.data.stride+c.offset:h[y]*l;for(let _=0;_<l;_++)u[m++]=a[p++]}return new Ut(u,l,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let c in i){let h=e(i[c],n);t.setAttribute(c,h)}let r=this.morphAttributes;for(let c in r){let h=[],a=r[c];for(let l=0,d=a.length;l<d;l++){let u=e(a[l],n);h.push(u)}t.morphAttributes[c]=h}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,h=o.length;c<h;c++){let a=o[c];t.addGroup(a.start,a.count,a.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let a in h)h[a]!==void 0&&(e[a]=h[a]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let a=n[h];e.data.attributes[h]=a.toJSON(e.data)}let i={},r=!1;for(let h in this.morphAttributes){let a=this.morphAttributes[h],l=[];for(let d=0,u=a.length;d<u;d++){let p=a[d];l.push(p.toJSON(e.data))}l.length>0&&(i[h]=l,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let a in i){let l=i[a];this.setAttribute(a,l.clone(t))}let r=e.morphAttributes;for(let a in r){let l=[],d=r[a];for(let u=0,p=d.length;u<p;u++)l.push(d[u].clone(t));this.morphAttributes[a]=l}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let a=0,l=o.length;a<l;a++){let d=o[a];this.addGroup(d.start,d.count,d.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},eh=new Qe,Li=new ei,Or=new Rn,th=new D,ls=new D,hs=new D,ds=new D,Da=new D,Fr=new D,zr=new Ee,Vr=new Ee,Wr=new Ee,nh=new D,ih=new D,sh=new D,Xr=new D,jr=new D,b=class extends vt{constructor(e=new at,t=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let o=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let c=this.morphTargetInfluences;if(r&&c){Fr.set(0,0,0);for(let h=0,a=r.length;h<a;h++){let l=c[h],d=r[h];l!==0&&(Da.fromBufferAttribute(d,e),o?Fr.addScaledVector(Da,l):Fr.addScaledVector(Da.sub(t),l))}t.add(Fr)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(r),Li.copy(e.ray).recast(e.near),Or.containsPoint(Li.origin)===!1&&(Li.intersectSphere(Or,th)===null||Li.origin.distanceToSquared(th)>(e.far-e.near)**2))return;eh.copy(r).invert(),Li.copy(e.ray).applyMatrix4(eh),n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Li)}}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,c=r.index,h=r.attributes.position,a=r.attributes.uv,l=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(c!==null)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){let f=u[m],_=o[f.materialIndex];for(let E=Math.max(f.start,p.start),x=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));E<x;E+=3)i=$r(this,_,e,n,a,l,d,c.getX(E),c.getX(E+1),c.getX(E+2)),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let m=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);m<y;m+=3)i=$r(this,o,e,n,a,l,d,c.getX(m),c.getX(m+1),c.getX(m+2)),i&&(i.faceIndex=Math.floor(m/3),t.push(i));else if(h!==void 0)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){let f=u[m],_=o[f.materialIndex];for(let E=Math.max(f.start,p.start),x=Math.min(h.count,Math.min(f.start+f.count,p.start+p.count));E<x;E+=3)i=$r(this,_,e,n,a,l,d,E,E+1,E+2),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let m=Math.max(0,p.start),y=Math.min(h.count,p.start+p.count);m<y;m+=3)i=$r(this,o,e,n,a,l,d,m,m+1,m+2),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}};function $r(s,e,t,n,i,r,o,c,h,a){s.getVertexPosition(c,ls),s.getVertexPosition(h,hs),s.getVertexPosition(a,ds);let l=(function(d,u,p,m,y,f,_,E){let x;if(x=u.side===nn?m.intersectTriangle(_,f,y,!0,E):m.intersectTriangle(y,f,_,u.side===mi,E),x===null)return null;jr.copy(E),jr.applyMatrix4(d.matrixWorld);let w=p.ray.origin.distanceTo(jr);return w<p.near||w>p.far?null:{distance:w,point:jr.clone(),object:d}})(s,e,t,n,ls,hs,ds,Xr);if(l){i&&(zr.fromBufferAttribute(i,c),Vr.fromBufferAttribute(i,h),Wr.fromBufferAttribute(i,a),l.uv=ui.getInterpolation(Xr,ls,hs,ds,zr,Vr,Wr,new Ee)),r&&(zr.fromBufferAttribute(r,c),Vr.fromBufferAttribute(r,h),Wr.fromBufferAttribute(r,a),l.uv1=ui.getInterpolation(Xr,ls,hs,ds,zr,Vr,Wr,new Ee),l.uv2=l.uv1),o&&(nh.fromBufferAttribute(o,c),ih.fromBufferAttribute(o,h),sh.fromBufferAttribute(o,a),l.normal=ui.getInterpolation(Xr,ls,hs,ds,nh,ih,sh,new D),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let d={a:c,b:h,c:a,normal:new D,materialIndex:0};ui.getNormal(ls,hs,ds,d.normal),l.face=d}return l}var O=class s extends at{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let c=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let h=[],a=[],l=[],d=[],u=0,p=0;function m(y,f,_,E,x,w,v,g,T,R,C){let A=w/T,G=v/R,M=w/2,P=v/2,H=g/2,N=T+1,W=R+1,X=0,F=0,k=new D;for(let V=0;V<W;V++){let $=V*G-P;for(let de=0;de<N;de++){let L=de*A-M;k[y]=L*E,k[f]=$*x,k[_]=H,a.push(k.x,k.y,k.z),k[y]=0,k[f]=0,k[_]=g>0?1:-1,l.push(k.x,k.y,k.z),d.push(de/T),d.push(1-V/R),X+=1}}for(let V=0;V<R;V++)for(let $=0;$<T;$++){let de=u+$+N*V,L=u+$+N*(V+1),U=u+($+1)+N*(V+1),j=u+($+1)+N*V;h.push(de,L,j),h.push(L,U,j),F+=6}c.addGroup(p,F,C),p+=F,u+=X}m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(h),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function As(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Qt(s){let e={};for(let t=0;t<s.length;t++){let n=As(s[t]);for(let i in n)e[i]=n[i]}return e}function ad(s){return s.getRenderTarget()===null?s.outputColorSpace:ft.workingColorSpace}var cu={clone:As,merge:Qt},ti=class extends An{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=As(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},fr=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Rs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vt=class extends fr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*ur*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*_s*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*ur*Math.atan(Math.tan(.5*_s*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*_s*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,a=o.fullHeight;r+=o.offsetX*i/h,t-=o.offsetY*n/a,i*=o.width/h,n*=o.height/a}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},us=-90,ac=class extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Vt(us,1,e,t);i.layers=this.layers,this.add(i);let r=new Vt(us,1,e,t);r.layers=this.layers,this.add(r);let o=new Vt(us,1,e,t);o.layers=this.layers,this.add(o);let c=new Vt(us,1,e,t);c.layers=this.layers,this.add(c);let h=new Vt(us,1,e,t);h.layers=this.layers,this.add(h);let a=new Vt(us,1,e,t);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,c,h]=t;for(let a of t)this.remove(a);if(e===Rs)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else{if(e!==Eo)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1)}for(let a of t)this.add(a),a.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,c,h,a,l]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,c),e.setRenderTarget(n,3,i),e.render(t,h),e.setRenderTarget(n,4,i),e.render(t,a),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,l),e.setRenderTarget(d,u,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ro=class extends un{constructor(e,t,n,i,r,o,c,h,a,l){super(e=e!==void 0?e:[],t=t!==void 0?t:bs,n,i,r,o,c,h,a,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cc=class extends Qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(or("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Fi?wt:Nn),this.texture=new Ro(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:an}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new O(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:0});r.uniforms.tEquirect.value=t;let o=new b(i,r),c=t.minFilter;return t.minFilter===uo&&(t.minFilter=an),new ac(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Ua=new D,lu=new D,hu=new nt,tn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ua.subVectors(n,t).cross(lu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ua),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hu.getNormalMatrix(e),i=this.coplanarPoint(Ua).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ii=new Rn,qr=new D,Cs=class{constructor(e=new tn,t=new tn,n=new tn,i=new tn,r=new tn,o=new tn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(i),c[4].copy(r),c[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,r=i[0],o=i[1],c=i[2],h=i[3],a=i[4],l=i[5],d=i[6],u=i[7],p=i[8],m=i[9],y=i[10],f=i[11],_=i[12],E=i[13],x=i[14],w=i[15];if(n[0].setComponents(h-r,u-a,f-p,w-_).normalize(),n[1].setComponents(h+r,u+a,f+p,w+_).normalize(),n[2].setComponents(h+o,u+l,f+m,w+E).normalize(),n[3].setComponents(h-o,u-l,f-m,w-E).normalize(),n[4].setComponents(h-c,u-d,f-y,w-x).normalize(),t===Rs)n[5].setComponents(h+c,u+d,f+y,w+x).normalize();else{if(t!==Eo)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(c,d,y,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(e){return Ii.center.set(0,0,0),Ii.radius=.7071067811865476,Ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(qr.x=i.normal.x>0?e.max.x:e.min.x,qr.y=i.normal.y>0?e.max.y:e.min.y,qr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(qr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function cd(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function du(s,e){let t=e.isWebGL2,n=new WeakMap;return{get:function(i){return i.isInterleavedBufferAttribute&&(i=i.data),n.get(i)},remove:function(i){i.isInterleavedBufferAttribute&&(i=i.data);let r=n.get(i);r&&(s.deleteBuffer(r.buffer),n.delete(i))},update:function(i,r){if(i.isGLBufferAttribute){let c=n.get(i);return void((!c||c.version<i.version)&&n.set(i,{buffer:i.buffer,type:i.type,bytesPerElement:i.elementSize,version:i.version}))}i.isInterleavedBufferAttribute&&(i=i.data);let o=n.get(i);if(o===void 0)n.set(i,(function(c,h){let a=c.array,l=c.usage,d=a.byteLength,u=s.createBuffer(),p;if(s.bindBuffer(h,u),s.bufferData(h,a,l),c.onUploadCallback(),a instanceof Float32Array)p=s.FLOAT;else if(a instanceof Uint16Array)if(c.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");p=s.HALF_FLOAT}else p=s.UNSIGNED_SHORT;else if(a instanceof Int16Array)p=s.SHORT;else if(a instanceof Uint32Array)p=s.UNSIGNED_INT;else if(a instanceof Int32Array)p=s.INT;else if(a instanceof Int8Array)p=s.BYTE;else if(a instanceof Uint8Array)p=s.UNSIGNED_BYTE;else{if(!(a instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);p=s.UNSIGNED_BYTE}return{buffer:u,type:p,bytesPerElement:a.BYTES_PER_ELEMENT,version:c.version,size:d}})(i,r));else if(o.version<i.version){if(o.size!==i.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(c,h,a){let l=h.array,d=h._updateRange,u=h.updateRanges;if(s.bindBuffer(a,c),d.count===-1&&u.length===0&&s.bufferSubData(a,0,l),u.length!==0){for(let p=0,m=u.length;p<m;p++){let y=u[p];t?s.bufferSubData(a,y.start*l.BYTES_PER_ELEMENT,l,y.start,y.count):s.bufferSubData(a,y.start*l.BYTES_PER_ELEMENT,l.subarray(y.start,y.start+y.count))}h.clearUpdateRanges()}d.count!==-1&&(t?s.bufferSubData(a,d.offset*l.BYTES_PER_ELEMENT,l,d.offset,d.count):s.bufferSubData(a,d.offset*l.BYTES_PER_ELEMENT,l.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()})(o.buffer,i,r),o.version=i.version}}}}var sn=class s extends at{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,c=Math.floor(n),h=Math.floor(i),a=c+1,l=h+1,d=e/c,u=t/h,p=[],m=[],y=[],f=[];for(let _=0;_<l;_++){let E=_*u-o;for(let x=0;x<a;x++){let w=x*d-r;m.push(w,-E,0),y.push(0,0,1),f.push(x/c),f.push(1-_/h)}}for(let _=0;_<h;_++)for(let E=0;E<c;E++){let x=E+a*_,w=E+a*(_+1),v=E+1+a*(_+1),g=E+1+a*_;p.push(x,w,g),p.push(w,v,g)}this.setIndex(p),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Je={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Pe={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Un={basic:{uniforms:Qt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Qt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Te(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Qt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Qt([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Qt([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Te(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Qt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Qt([Pe.points,Pe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Qt([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Qt([Pe.common,Pe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Qt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Qt([Pe.sprite,Pe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:Qt([Pe.common,Pe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:Qt([Pe.lights,Pe.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Un.physical={uniforms:Qt([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Yr={r:0,b:0,g:0};function uu(s,e,t,n,i,r,o){let c=new Te(0),h,a,l=r===!0?0:1,d=null,u=0,p=null;function m(y,f){y.getRGB(Yr,ad(s)),n.buffers.color.setClear(Yr.r,Yr.g,Yr.b,f,o)}return{getClearColor:function(){return c},setClearColor:function(y,f=1){c.set(y),l=f,m(c,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(c,l)},render:function(y,f){let _=!1,E=f.isScene===!0?f.background:null;E&&E.isTexture&&(E=(f.backgroundBlurriness>0?t:e).get(E)),E===null?m(c,l):E&&E.isColor&&(m(E,1),_=!0);let x=s.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,o):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),E&&(E.isCubeTexture||E.mapping===Zo)?(a===void 0&&(a=new b(new O(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:As(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(w,v,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(a)),a.material.uniforms.envMap.value=E,a.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,a.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,a.material.toneMapped=ft.getTransfer(E.colorSpace)!==Et,d===E&&u===E.version&&p===s.toneMapping||(a.material.needsUpdate=!0,d=E,u=E.version,p=s.toneMapping),a.layers.enableAll(),y.unshift(a,a.geometry,a.material,0,0,null)):E&&E.isTexture&&(h===void 0&&(h=new b(new sn(2,2),new ti({name:"BackgroundMaterial",uniforms:As(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=E,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=ft.getTransfer(E.colorSpace)!==Et,E.matrixAutoUpdate===!0&&E.updateMatrix(),h.material.uniforms.uvTransform.value.copy(E.matrix),d===E&&u===E.version&&p===s.toneMapping||(h.material.needsUpdate=!0,d=E,u=E.version,p=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}}}function pu(s,e,t,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,c={},h=p(null),a=h,l=!1;function d(v){return n.isWebGL2?s.bindVertexArray(v):r.bindVertexArrayOES(v)}function u(v){return n.isWebGL2?s.deleteVertexArray(v):r.deleteVertexArrayOES(v)}function p(v){let g=[],T=[],R=[];for(let C=0;C<i;C++)g[C]=0,T[C]=0,R[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:T,attributeDivisors:R,object:v,attributes:{},index:null}}function m(){let v=a.newAttributes;for(let g=0,T=v.length;g<T;g++)v[g]=0}function y(v){f(v,0)}function f(v,g){let T=a.newAttributes,R=a.enabledAttributes,C=a.attributeDivisors;T[v]=1,R[v]===0&&(s.enableVertexAttribArray(v),R[v]=1),C[v]!==g&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](v,g),C[v]=g)}function _(){let v=a.newAttributes,g=a.enabledAttributes;for(let T=0,R=g.length;T<R;T++)g[T]!==v[T]&&(s.disableVertexAttribArray(T),g[T]=0)}function E(v,g,T,R,C,A,G){G===!0?s.vertexAttribIPointer(v,g,T,C,A):s.vertexAttribPointer(v,g,T,R,C,A)}function x(){w(),l=!0,a!==h&&(a=h,d(a.object))}function w(){h.geometry=null,h.program=null,h.wireframe=!1}return{setup:function(v,g,T,R,C){let A=!1;if(o){let G=(function(M,P,H){let N=H.wireframe===!0,W=c[M.id];W===void 0&&(W={},c[M.id]=W);let X=W[P.id];X===void 0&&(X={},W[P.id]=X);let F=X[N];return F===void 0&&(F=p(n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()),X[N]=F),F})(R,T,g);a!==G&&(a=G,d(a.object)),A=(function(M,P,H,N){let W=a.attributes,X=P.attributes,F=0,k=H.getAttributes();for(let V in k)if(k[V].location>=0){let $=W[V],de=X[V];if(de===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(de=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(de=M.instanceColor)),$===void 0||$.attribute!==de||de&&$.data!==de.data)return!0;F++}return a.attributesNum!==F||a.index!==N})(v,R,T,C),A&&(function(M,P,H,N){let W={},X=P.attributes,F=0,k=H.getAttributes();for(let V in k)if(k[V].location>=0){let $=X[V];$===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&($=M.instanceColor));let de={};de.attribute=$,$&&$.data&&(de.data=$.data),W[V]=de,F++}a.attributes=W,a.attributesNum=F,a.index=N})(v,R,T,C)}else{let G=g.wireframe===!0;a.geometry===R.id&&a.program===T.id&&a.wireframe===G||(a.geometry=R.id,a.program=T.id,a.wireframe=G,A=!0)}C!==null&&t.update(C,s.ELEMENT_ARRAY_BUFFER),(A||l)&&(l=!1,(function(G,M,P,H){if(n.isWebGL2===!1&&(G.isInstancedMesh||H.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;m();let N=H.attributes,W=P.getAttributes(),X=M.defaultAttributeValues;for(let F in W){let k=W[F];if(k.location>=0){let V=N[F];if(V===void 0&&(F==="instanceMatrix"&&G.instanceMatrix&&(V=G.instanceMatrix),F==="instanceColor"&&G.instanceColor&&(V=G.instanceColor)),V!==void 0){let $=V.normalized,de=V.itemSize,L=t.get(V);if(L===void 0)continue;let U=L.buffer,j=L.type,ae=L.bytesPerElement,z=n.isWebGL2===!0&&(j===s.INT||j===s.UNSIGNED_INT||V.gpuType===Zh);if(V.isInterleavedBufferAttribute){let ce=V.data,Y=ce.stride,Z=V.offset;if(ce.isInstancedInterleavedBuffer){for(let ie=0;ie<k.locationSize;ie++)f(k.location+ie,ce.meshPerAttribute);G.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ie=0;ie<k.locationSize;ie++)y(k.location+ie);s.bindBuffer(s.ARRAY_BUFFER,U);for(let ie=0;ie<k.locationSize;ie++)E(k.location+ie,de/k.locationSize,j,$,Y*ae,(Z+de/k.locationSize*ie)*ae,z)}else{if(V.isInstancedBufferAttribute){for(let ce=0;ce<k.locationSize;ce++)f(k.location+ce,V.meshPerAttribute);G.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ce=0;ce<k.locationSize;ce++)y(k.location+ce);s.bindBuffer(s.ARRAY_BUFFER,U);for(let ce=0;ce<k.locationSize;ce++)E(k.location+ce,de/k.locationSize,j,$,de*ae,de/k.locationSize*ce*ae,z)}}else if(X!==void 0){let $=X[F];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(k.location,$);break;case 3:s.vertexAttrib3fv(k.location,$);break;case 4:s.vertexAttrib4fv(k.location,$);break;default:s.vertexAttrib1fv(k.location,$)}}}}_()})(v,g,T,R),C!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))},reset:x,resetDefaultState:w,dispose:function(){x();for(let v in c){let g=c[v];for(let T in g){let R=g[T];for(let C in R)u(R[C].object),delete R[C];delete g[T]}delete c[v]}},releaseStatesOfGeometry:function(v){if(c[v.id]===void 0)return;let g=c[v.id];for(let T in g){let R=g[T];for(let C in R)u(R[C].object),delete R[C];delete g[T]}delete c[v.id]},releaseStatesOfProgram:function(v){for(let g in c){let T=c[g];if(T[v.id]===void 0)continue;let R=T[v.id];for(let C in R)u(R[C].object),delete R[C];delete T[v.id]}},initAttributes:m,enableAttribute:y,disableUnusedAttributes:_}}function fu(s,e,t,n){let i=n.isWebGL2,r;this.setMode=function(o){r=o},this.render=function(o,c){s.drawArrays(r,o,c),t.update(c,r,1)},this.renderInstances=function(o,c,h){if(h===0)return;let a,l;if(i)a=s,l="drawArraysInstanced";else if(a=e.get("ANGLE_instanced_arrays"),l="drawArraysInstancedANGLE",a===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");a[l](r,o,c,h),t.update(c,r,h)},this.renderMultiDraw=function(o,c,h){if(h===0)return;let a=e.get("WEBGL_multi_draw");if(a===null)for(let l=0;l<h;l++)this.render(o[l],c[l]);else{a.multiDrawArraysWEBGL(r,o,0,c,0,h);let l=0;for(let d=0;d<h;d++)l+=c[d];t.update(l,r,1)}}}function mu(s,e,t){let n;function i(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let r=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",c=i(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let h=r||e.has("WEBGL_draw_buffers"),a=t.logarithmicDepthBuffer===!0,l=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),f=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=d>0,x=r||e.has("OES_texture_float");return{isWebGL2:r,drawBuffers:h,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:i,precision:o,logarithmicDepthBuffer:a,maxTextures:l,maxVertexTextures:d,maxTextureSize:u,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:f,maxFragmentUniforms:_,vertexTextures:E,floatFragmentTextures:x,floatVertexTextures:E&&x,maxSamples:r?s.getParameter(s.MAX_SAMPLES):0}}function gu(s){let e=this,t=null,n=0,i=!1,r=!1,o=new tn,c=new nt,h={value:null,needsUpdate:!1};function a(l,d,u,p){let m=l!==null?l.length:0,y=null;if(m!==0){if(y=h.value,p!==!0||y===null){let f=u+4*m,_=d.matrixWorldInverse;c.getNormalMatrix(_),(y===null||y.length<f)&&(y=new Float32Array(f));for(let E=0,x=u;E!==m;++E,x+=4)o.copy(l[E]).applyMatrix4(_,c),o.normal.toArray(y,x),y[x+3]=o.constant}h.value=y,h.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,y}this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(l,d){let u=l.length!==0||d||n!==0||i;return i=d,n=l.length,u},this.beginShadows=function(){r=!0,a(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,d){t=a(l,d,0)},this.setState=function(l,d,u){let p=l.clippingPlanes,m=l.clipIntersection,y=l.clipShadows,f=s.get(l);if(!i||p===null||p.length===0||r&&!y)r?a(null):(function(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let _=r?0:n,E=4*_,x=f.clippingState||null;h.value=x,x=a(p,d,E,u);for(let w=0;w!==E;++w)x[w]=t[w];f.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}}}function yu(s){let e=new WeakMap;function t(i,r){return r===Ka?i.mapping=bs:r===Qa&&(i.mapping=Ts),i}function n(i){let r=i.target;r.removeEventListener("dispose",n);let o=e.get(r);o!==void 0&&(e.delete(r),o.dispose())}return{get:function(i){if(i&&i.isTexture){let r=i.mapping;if(r===Ka||r===Qa){if(e.has(i))return t(e.get(i).texture,i.mapping);{let o=i.image;if(o&&o.height>0){let c=new cc(o.height/2);return c.fromEquirectangularTexture(s,i),e.set(i,c),i.addEventListener("dispose",n),t(c.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var Ao=class extends fr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,c=i+t,h=i-t;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=a*this.view.offsetX,o=r+a*this.view.width,c-=l*this.view.offsetY,h=c-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,c,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rh=[.125,.215,.35,.446,.526,.582],Ks=20,Ga=new Ao,oh=new Te,Na=null,Ba=0,ka=0,Di=(1+Math.sqrt(5))/2,ps=1/Di,ah=[new D(1,1,1),new D(-1,1,1),new D(1,1,-1),new D(-1,1,-1),new D(0,Di,ps),new D(0,Di,-ps),new D(ps,0,Di),new D(-ps,0,Di),new D(Di,ps,0),new D(-Di,ps,0)],Co=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Na=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Na,Ba,ka),e.scissorTest=!1,Zr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===bs||e.mapping===Ts?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Na=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:dr,format:Gn,colorSpace:Kn,depthBuffer:!1},i=ch(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ch(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(o){let c=[],h=[],a=[],l=o,d=o-4+1+rh.length;for(let u=0;u<d;u++){let p=Math.pow(2,l);h.push(p);let m=1/p;u>o-4?m=rh[u-o+4-1]:u===0&&(m=0),a.push(m);let y=1/(p-2),f=-y,_=1+y,E=[f,f,_,f,_,_,f,f,_,_,f,_],x=6,w=6,v=3,g=2,T=1,R=new Float32Array(v*w*x),C=new Float32Array(g*w*x),A=new Float32Array(T*w*x);for(let M=0;M<x;M++){let P=M%3*2/3-1,H=M>2?0:-1,N=[P,H,0,P+2/3,H,0,P+2/3,H+1,0,P,H,0,P+2/3,H+1,0,P,H+1,0];R.set(N,v*w*M),C.set(E,g*w*M);let W=[M,M,M,M,M,M];A.set(W,T*w*M)}let G=new at;G.setAttribute("position",new Ut(R,v)),G.setAttribute("uv",new Ut(C,g)),G.setAttribute("faceIndex",new Ut(A,T)),c.push(G),l>4&&l--}return{lodPlanes:c,sizeLods:h,sigmas:a}})(r)),this._blurMaterial=(function(o,c,h){let a=new Float32Array(Ks),l=new D(0,1,0);return new ti({name:"SphericalGaussianBlur",defines:{n:Ks,CUBEUV_TEXEL_WIDTH:1/c,CUBEUV_TEXEL_HEIGHT:1/h,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:tl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(r,e,t)}return i}_compileMaterial(e){let t=new b(this._lodPlanes[0],e);this._renderer.compile(t,Ga)}_sceneToCubeUV(e,t,n,i){let r=new Vt(90,1,t,n),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,a=h.autoClear,l=h.toneMapping;h.getClearColor(oh),h.toneMapping=pi,h.autoClear=!1;let d=new Ct({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),u=new b(new O,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(oh),p=!0);for(let y=0;y<6;y++){let f=y%3;f===0?(r.up.set(0,o[y],0),r.lookAt(c[y],0,0)):f===1?(r.up.set(0,0,o[y]),r.lookAt(0,c[y],0)):(r.up.set(0,o[y],0),r.lookAt(0,0,c[y]));let _=this._cubeSize;Zr(i,f*_,y>2?_:0,_,_),h.setRenderTarget(i),p&&h.render(u,r),h.render(e,r)}u.geometry.dispose(),u.material.dispose(),h.toneMapping=l,h.autoClear=a,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===bs||e.mapping===Ts;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=hh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lh());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new b(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let c=this._cubeSize;Zr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ga)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=ah[(i-1)%ah.length];this._blur(e,i-1,i,r,o)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,c){let h=this._renderer,a=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=new b(this._lodPlanes[i],a),d=a.uniforms,u=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*u):2*Math.PI/39,m=r/p,y=isFinite(r)?1+Math.floor(3*m):Ks;y>Ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${y} samples when the maximum is set to 20`);let f=[],_=0;for(let w=0;w<Ks;++w){let v=w/m,g=Math.exp(-v*v/2);f.push(g),w===0?_+=g:w<y&&(_+=2*g)}for(let w=0;w<f.length;w++)f[w]=f[w]/_;d.envMap.value=e.texture,d.samples.value=y,d.weights.value=f,d.latitudinal.value=o==="latitudinal",c&&(d.poleAxis.value=c);let{_lodMax:E}=this;d.dTheta.value=p,d.mipInt.value=E-n;let x=this._sizeLods[i];Zr(t,3*x*(i>E-4?i-E+4:0),4*(this._cubeSize-x),3*x,2*x),h.setRenderTarget(t),h.render(l,Ga)}};function ch(s,e,t){let n=new Qn(s,e,t);return n.texture.mapping=Zo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function lh(){return new ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function hh(){return new ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function tl(){return`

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
	`}function Eu(s){let e=new WeakMap,t=null;function n(i){let r=i.target;r.removeEventListener("dispose",n);let o=e.get(r);o!==void 0&&(e.delete(r),o.dispose())}return{get:function(i){if(i&&i.isTexture){let r=i.mapping,o=r===Ka||r===Qa,c=r===bs||r===Ts;if(o||c){if(i.isRenderTargetTexture&&i.needsPMREMUpdate===!0){i.needsPMREMUpdate=!1;let h=e.get(i);return t===null&&(t=new Co(s)),h=o?t.fromEquirectangular(i,h):t.fromCubemap(i,h),e.set(i,h),h.texture}if(e.has(i))return e.get(i).texture;{let h=i.image;if(o&&h&&h.height>0||c&&h&&(function(a){let l=0,d=6;for(let u=0;u<d;u++)a[u]!==void 0&&l++;return l===d})(h)){t===null&&(t=new Co(s));let a=o?t.fromEquirectangular(i):t.fromCubemap(i);return e.set(i,a),i.addEventListener("dispose",n),a.texture}return null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function vu(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function xu(s,e,t,n){let i={},r=new WeakMap;function o(h){let a=h.target;a.index!==null&&e.remove(a.index);for(let d in a.attributes)e.remove(a.attributes[d]);for(let d in a.morphAttributes){let u=a.morphAttributes[d];for(let p=0,m=u.length;p<m;p++)e.remove(u[p])}a.removeEventListener("dispose",o),delete i[a.id];let l=r.get(a);l&&(e.remove(l),r.delete(a)),n.releaseStatesOfGeometry(a),a.isInstancedBufferGeometry===!0&&delete a._maxInstanceCount,t.memory.geometries--}function c(h){let a=[],l=h.index,d=h.attributes.position,u=0;if(l!==null){let y=l.array;u=l.version;for(let f=0,_=y.length;f<_;f+=3){let E=y[f+0],x=y[f+1],w=y[f+2];a.push(E,x,x,w,w,E)}}else{if(d===void 0)return;{let y=d.array;u=d.version;for(let f=0,_=y.length/3-1;f<_;f+=3){let E=f+0,x=f+1,w=f+2;a.push(E,x,x,w,w,E)}}}let p=new(rd(a)?So:To)(a,1);p.version=u;let m=r.get(h);m&&e.remove(m),r.set(h,p)}return{get:function(h,a){return i[a.id]===!0||(a.addEventListener("dispose",o),i[a.id]=!0,t.memory.geometries++),a},update:function(h){let a=h.attributes;for(let d in a)e.update(a[d],s.ARRAY_BUFFER);let l=h.morphAttributes;for(let d in l){let u=l[d];for(let p=0,m=u.length;p<m;p++)e.update(u[p],s.ARRAY_BUFFER)}},getWireframeAttribute:function(h){let a=r.get(h);if(a){let l=h.index;l!==null&&a.version<l.version&&c(h)}else c(h);return r.get(h)}}}function _u(s,e,t,n){let i=n.isWebGL2,r,o,c;this.setMode=function(h){r=h},this.setIndex=function(h){o=h.type,c=h.bytesPerElement},this.render=function(h,a){s.drawElements(r,a,o,h*c),t.update(a,r,1)},this.renderInstances=function(h,a,l){if(l===0)return;let d,u;if(i)d=s,u="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",d===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");d[u](r,a,o,h*c,l),t.update(a,r,l)},this.renderMultiDraw=function(h,a,l){if(l===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<l;u++)this.render(h[u]/c,a[u]);else{d.multiDrawElementsWEBGL(r,a,0,o,h,0,l);let u=0;for(let p=0;p<l;p++)u+=a[p];t.update(u,r,1)}}}function Mu(s){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case s.TRIANGLES:e.triangles+=i*(t/3);break;case s.LINES:e.lines+=i*(t/2);break;case s.LINE_STRIP:e.lines+=i*(t-1);break;case s.LINE_LOOP:e.lines+=i*t;break;case s.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function wu(s,e){return s[0]-e[0]}function bu(s,e){return Math.abs(e[1])-Math.abs(s[1])}function Tu(s,e,t){let n={},i=new Float32Array(8),r=new WeakMap,o=new gt,c=[];for(let h=0;h<8;h++)c[h]=[h,0];return{update:function(h,a,l){let d=h.morphTargetInfluences;if(e.isWebGL2===!0){let u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=u!==void 0?u.length:0,m=r.get(a);if(m===void 0||m.count!==p){let P=function(){G.dispose(),r.delete(a),a.removeEventListener("dispose",P)};m!==void 0&&m.texture.dispose();let _=a.morphAttributes.position!==void 0,E=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,w=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],T=0;_===!0&&(T=1),E===!0&&(T=2),x===!0&&(T=3);let R=a.attributes.position.count*T,C=1;R>e.maxTextureSize&&(C=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);let A=new Float32Array(R*C*4*p),G=new wo(A,R,C,p);G.type=di,G.needsUpdate=!0;let M=4*T;for(let H=0;H<p;H++){let N=w[H],W=v[H],X=g[H],F=R*C*4*H;for(let k=0;k<N.count;k++){let V=k*M;_===!0&&(o.fromBufferAttribute(N,k),A[F+V+0]=o.x,A[F+V+1]=o.y,A[F+V+2]=o.z,A[F+V+3]=0),E===!0&&(o.fromBufferAttribute(W,k),A[F+V+4]=o.x,A[F+V+5]=o.y,A[F+V+6]=o.z,A[F+V+7]=0),x===!0&&(o.fromBufferAttribute(X,k),A[F+V+8]=o.x,A[F+V+9]=o.y,A[F+V+10]=o.z,A[F+V+11]=X.itemSize===4?o.w:1)}}m={count:p,texture:G,size:new Ee(R,C)},r.set(a,m),a.addEventListener("dispose",P)}let y=0;for(let _=0;_<d.length;_++)y+=d[_];let f=a.morphTargetsRelative?1:1-y;l.getUniforms().setValue(s,"morphTargetBaseInfluence",f),l.getUniforms().setValue(s,"morphTargetInfluences",d),l.getUniforms().setValue(s,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",m.size)}else{let u=d===void 0?0:d.length,p=n[a.id];if(p===void 0||p.length!==u){p=[];for(let E=0;E<u;E++)p[E]=[E,0];n[a.id]=p}for(let E=0;E<u;E++){let x=p[E];x[0]=E,x[1]=d[E]}p.sort(bu);for(let E=0;E<8;E++)E<u&&p[E][1]?(c[E][0]=p[E][0],c[E][1]=p[E][1]):(c[E][0]=Number.MAX_SAFE_INTEGER,c[E][1]=0);c.sort(wu);let m=a.morphAttributes.position,y=a.morphAttributes.normal,f=0;for(let E=0;E<8;E++){let x=c[E],w=x[0],v=x[1];w!==Number.MAX_SAFE_INTEGER&&v?(m&&a.getAttribute("morphTarget"+E)!==m[w]&&a.setAttribute("morphTarget"+E,m[w]),y&&a.getAttribute("morphNormal"+E)!==y[w]&&a.setAttribute("morphNormal"+E,y[w]),i[E]=v,f+=v):(m&&a.hasAttribute("morphTarget"+E)===!0&&a.deleteAttribute("morphTarget"+E),y&&a.hasAttribute("morphNormal"+E)===!0&&a.deleteAttribute("morphNormal"+E),i[E]=0)}let _=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",i)}}}}function Su(s,e,t,n){let i=new WeakMap;function r(o){let c=o.target;c.removeEventListener("dispose",r),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:function(o){let c=n.render.frame,h=o.geometry,a=e.get(o,h);if(i.get(a)!==c&&(e.update(a),i.set(a,c)),o.isInstancedMesh&&(o.hasEventListener("dispose",r)===!1&&o.addEventListener("dispose",r),i.get(o)!==c&&(t.update(o.instanceMatrix,s.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,s.ARRAY_BUFFER),i.set(o,c))),o.isSkinnedMesh){let l=o.skeleton;i.get(l)!==c&&(l.update(),i.set(l,c))}return a},dispose:function(){i=new WeakMap}}}var Po=class extends un{constructor(e,t,n,i,r,o,c,h,a,l){if((l=l!==void 0?l:Oi)!==Oi&&l!==Ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&l===Oi&&(n=hi),n===void 0&&l===Ss&&(n=ki),super(null,i,r,o,c,h,l,n,a),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=c!==void 0?c:en,this.minFilter=h!==void 0?h:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ld=new un,hd=new Po(1,1);hd.compareFunction=515;var dd=new wo,ud=new oc,pd=new Ro,dh=[],uh=[],ph=new Float32Array(16),fh=new Float32Array(9),mh=new Float32Array(4);function Ns(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=dh[i];if(r===void 0&&(r=new Float32Array(i),dh[i]=r),e!==0){n.toArray(r,0);for(let o=1,c=0;o!==e;++o)c+=t,s[o].toArray(r,c)}return r}function Bt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function kt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ko(s,e){let t=uh[e];t===void 0&&(t=new Int32Array(e),uh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Ru(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Au(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2fv(this.addr,e),kt(t,e)}}function Cu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;s.uniform3fv(this.addr,e),kt(t,e)}}function Pu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4fv(this.addr,e),kt(t,e)}}function Hu(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;mh.set(n),s.uniformMatrix2fv(this.addr,!1,mh),kt(t,n)}}function Lu(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;fh.set(n),s.uniformMatrix3fv(this.addr,!1,fh),kt(t,n)}}function Iu(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;ph.set(n),s.uniformMatrix4fv(this.addr,!1,ph),kt(t,n)}}function Du(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Uu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2iv(this.addr,e),kt(t,e)}}function Gu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;s.uniform3iv(this.addr,e),kt(t,e)}}function Nu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4iv(this.addr,e),kt(t,e)}}function Bu(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function ku(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2uiv(this.addr,e),kt(t,e)}}function Ou(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;s.uniform3uiv(this.addr,e),kt(t,e)}}function Fu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4uiv(this.addr,e),kt(t,e)}}function zu(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?hd:ld;t.setTexture2D(e||r,i)}function Vu(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||ud,i)}function Wu(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||pd,i)}function Xu(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||dd,i)}function ju(s,e){s.uniform1fv(this.addr,e)}function $u(s,e){let t=Ns(e,this.size,2);s.uniform2fv(this.addr,t)}function qu(s,e){let t=Ns(e,this.size,3);s.uniform3fv(this.addr,t)}function Yu(s,e){let t=Ns(e,this.size,4);s.uniform4fv(this.addr,t)}function Zu(s,e){let t=Ns(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Ju(s,e){let t=Ns(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Ku(s,e){let t=Ns(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Qu(s,e){s.uniform1iv(this.addr,e)}function ep(s,e){s.uniform2iv(this.addr,e)}function tp(s,e){s.uniform3iv(this.addr,e)}function np(s,e){s.uniform4iv(this.addr,e)}function ip(s,e){s.uniform1uiv(this.addr,e)}function sp(s,e){s.uniform2uiv(this.addr,e)}function rp(s,e){s.uniform3uiv(this.addr,e)}function op(s,e){s.uniform4uiv(this.addr,e)}function ap(s,e,t){let n=this.cache,i=e.length,r=Ko(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||ld,r[o])}function cp(s,e,t){let n=this.cache,i=e.length,r=Ko(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||ud,r[o])}function lp(s,e,t){let n=this.cache,i=e.length,r=Ko(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||pd,r[o])}function hp(s,e,t){let n=this.cache,i=e.length,r=Ko(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||dd,r[o])}var lc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return Ru;case 35664:return Au;case 35665:return Cu;case 35666:return Pu;case 35674:return Hu;case 35675:return Lu;case 35676:return Iu;case 5124:case 35670:return Du;case 35667:case 35671:return Uu;case 35668:case 35672:return Gu;case 35669:case 35673:return Nu;case 5125:return Bu;case 36294:return ku;case 36295:return Ou;case 36296:return Fu;case 35678:case 36198:case 36298:case 36306:case 35682:return zu;case 35679:case 36299:case 36307:return Vu;case 35680:case 36300:case 36308:case 36293:return Wu;case 36289:case 36303:case 36311:case 36292:return Xu}})(t.type)}},hc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return ju;case 35664:return $u;case 35665:return qu;case 35666:return Yu;case 35674:return Zu;case 35675:return Ju;case 35676:return Ku;case 5124:case 35670:return Qu;case 35667:case 35671:return ep;case 35668:case 35672:return tp;case 35669:case 35673:return np;case 5125:return ip;case 36294:return sp;case 36295:return rp;case 36296:return op;case 35678:case 36198:case 36298:case 36306:case 35682:return ap;case 35679:case 36299:case 36307:return cp;case 35680:case 36300:case 36308:case 36293:return lp;case 36289:case 36303:case 36311:case 36292:return hp}})(t.type)}},dc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let c=i[r];c.setValue(e,t[c.id],n)}}},Oa=/(\w+)(\])?(\[|\.)?/g;function gh(s,e){s.seq.push(e),s.map[e.id]=e}function dp(s,e,t){let n=s.name,i=n.length;for(Oa.lastIndex=0;;){let r=Oa.exec(n),o=Oa.lastIndex,c=r[1],h=r[2]==="]",a=r[3];if(h&&(c|=0),a===void 0||a==="["&&o+2===i){gh(t,a===void 0?new lc(c,s,e):new hc(c,s,e));break}{let l=t.map[c];l===void 0&&(l=new dc(c),gh(t,l)),t=l}}}var ws=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i);dp(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let c=t[r],h=n[c.id];h.needsUpdate!==!1&&c.setValue(e,h.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function yh(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var up=37297,pp=0;function Eh(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+(function(c,h){let a=c.split(`
`),l=[],d=Math.max(h-6,0),u=Math.min(h+6,a.length);for(let p=d;p<u;p++){let m=p+1;l.push(`${m===h?">":" "} ${m}: ${a[p]}`)}return l.join(`
`)})(s.getShaderSource(e),o)}return i}function fp(s,e){let t=(function(n){let i=ft.getPrimaries(ft.workingColorSpace),r=ft.getPrimaries(n),o;switch(i===r?o="":i===yo&&r===go?o="LinearDisplayP3ToLinearSRGB":i===go&&r===yo&&(o="LinearSRGBToLinearDisplayP3"),n){case Kn:case Jo:return[o,"LinearTransferOETF"];case wt:case el:return[o,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[o,"LinearTransferOETF"]}})(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function mp(s,e){let t;switch(e){case Fd:t="Linear";break;case zd:t="Reinhard";break;case Vd:t="OptimizedCineon";break;case Kc:t="ACESFilmic";break;case Xd:t="AgX";break;case Wd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function fs(s){return s!==""}function vh(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gp=/^[ \t]*#include +<([\w\d./]+)>/gm;function uc(s){return s.replace(gp,Ep)}var yp=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Ep(s,e){let t=Je[e];if(t===void 0){let n=yp.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return uc(t)}var vp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _h(s){return s.replace(vp,xp)}function xp(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Mh(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function _p(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,c=t.fragmentShader,h=(function(M){let P="SHADOWMAP_TYPE_BASIC";return M.shadowMapType===Yo?P="SHADOWMAP_TYPE_PCF":M.shadowMapType===Jc?P="SHADOWMAP_TYPE_PCF_SOFT":M.shadowMapType===Zn&&(P="SHADOWMAP_TYPE_VSM"),P})(t),a=(function(M){let P="ENVMAP_TYPE_CUBE";if(M.envMap)switch(M.envMapMode){case bs:case Ts:P="ENVMAP_TYPE_CUBE";break;case Zo:P="ENVMAP_TYPE_CUBE_UV"}return P})(t),l=(function(M){let P="ENVMAP_MODE_REFLECTION";return M.envMap&&M.envMapMode===Ts&&(P="ENVMAP_MODE_REFRACTION"),P})(t),d=(function(M){let P="ENVMAP_BLENDING_NONE";if(M.envMap)switch(M.combine){case qh:P="ENVMAP_BLENDING_MULTIPLY";break;case kd:P="ENVMAP_BLENDING_MIX";break;case Od:P="ENVMAP_BLENDING_ADD"}return P})(t),u=(function(M){let P=M.envMapCubeUVHeight;if(P===null)return null;let H=Math.log2(P)-2,N=1/P;return{texelWidth:1/(3*Math.max(Math.pow(2,H),112)),texelHeight:N,maxMip:H}})(t),p=t.isWebGL2?"":(function(M){return[M.extensionDerivatives||M.envMapCubeUVHeight||M.bumpMap||M.normalMapTangentSpace||M.clearcoatNormalMap||M.flatShading||M.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(M.extensionFragDepth||M.logarithmicDepthBuffer)&&M.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",M.extensionDrawBuffers&&M.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(M.extensionShaderTextureLOD||M.envMap||M.transmission)&&M.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(fs).join(`
`)})(t),m=(function(M){return[M.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(fs).join(`
`)})(t),y=(function(M){let P=[];for(let H in M){let N=M[H];N!==!1&&P.push("#define "+H+" "+N)}return P.join(`
`)})(r),f=i.createProgram(),_,E,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(fs).join(`
`),_.length>0&&(_+=`
`),E=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(fs).join(`
`),E.length>0&&(E+=`
`)):(_=[Mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fs).join(`
`),E=[p,Mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+a:"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?Je.tonemapping_pars_fragment:"",t.toneMapping!==pi?mp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,fp("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fs).join(`
`)),o=uc(o),o=vh(o,t),o=xh(o,t),c=uc(c),c=vh(c,t),c=xh(c,t),o=_h(o),c=_h(c),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,E=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E);let w=x+_+o,v=x+E+c,g=yh(i,i.VERTEX_SHADER,w),T=yh(i,i.FRAGMENT_SHADER,v);function R(M){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(f).trim(),H=i.getShaderInfoLog(g).trim(),N=i.getShaderInfoLog(T).trim(),W=!0,X=!0;if(i.getProgramParameter(f,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,f,g,T);else{let F=Eh(i,g,"vertex"),k=Eh(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(f,i.VALIDATE_STATUS)+`

Program Info Log: `+P+`
`+F+`
`+k)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):H!==""&&N!==""||(X=!1);X&&(M.diagnostics={runnable:W,programLog:P,vertexShader:{log:H,prefix:_},fragmentShader:{log:N,prefix:E}})}i.deleteShader(g),i.deleteShader(T),C=new ws(i,f),A=(function(P,H){let N={},W=P.getProgramParameter(H,P.ACTIVE_ATTRIBUTES);for(let X=0;X<W;X++){let F=P.getActiveAttrib(H,X),k=F.name,V=1;F.type===P.FLOAT_MAT2&&(V=2),F.type===P.FLOAT_MAT3&&(V=3),F.type===P.FLOAT_MAT4&&(V=4),N[k]={type:F.type,location:P.getAttribLocation(H,k),locationSize:V}}return N})(i,f)}let C,A;i.attachShader(f,g),i.attachShader(f,T),t.index0AttributeName!==void 0?i.bindAttribLocation(f,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(f,0,"position"),i.linkProgram(f),this.getUniforms=function(){return C===void 0&&R(this),C},this.getAttributes=function(){return A===void 0&&R(this),A};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=i.getProgramParameter(f,up)),G},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pp++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=g,this.fragmentShader=T,this}var Mp=0,pc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fc(e),t.set(e,n)),n}},fc=class{constructor(e){this.id=Mp++,this.code=e,this.usedTimes=0}};function wp(s,e,t,n,i,r,o){let c=new pr,h=new pc,a=[],l=i.isWebGL2,d=i.logarithmicDepthBuffer,u=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(f){return f===0?"uv":`uv${f}`}return{getParameters:function(f,_,E,x,w){let v=x.fog,g=w.geometry,T=f.isMeshStandardMaterial?x.environment:null,R=(f.isMeshStandardMaterial?t:e).get(f.envMap||T),C=R&&R.mapping===Zo?R.image.height:null,A=m[f.type];f.precision!==null&&(p=i.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let G=g.morphAttributes.position||g.morphAttributes.normal||g.morphAttributes.color,M=G!==void 0?G.length:0,P,H,N,W,X=0;if(g.morphAttributes.position!==void 0&&(X=1),g.morphAttributes.normal!==void 0&&(X=2),g.morphAttributes.color!==void 0&&(X=3),A){let mt=Un[A];P=mt.vertexShader,H=mt.fragmentShader}else P=f.vertexShader,H=f.fragmentShader,h.update(f),N=h.getVertexShaderID(f),W=h.getFragmentShaderID(f);let F=s.getRenderTarget(),k=w.isInstancedMesh===!0,V=w.isBatchedMesh===!0,$=!!f.map,de=!!f.matcap,L=!!R,U=!!f.aoMap,j=!!f.lightMap,ae=!!f.bumpMap,z=!!f.normalMap,ce=!!f.displacementMap,Y=!!f.emissiveMap,Z=!!f.metalnessMap,ie=!!f.roughnessMap,me=f.anisotropy>0,re=f.clearcoat>0,I=f.iridescence>0,ue=f.sheen>0,te=f.transmission>0,se=me&&!!f.anisotropyMap,ge=re&&!!f.clearcoatMap,Se=re&&!!f.clearcoatNormalMap,Ae=re&&!!f.clearcoatRoughnessMap,Ie=I&&!!f.iridescenceMap,je=I&&!!f.iridescenceThicknessMap,Ue=ue&&!!f.sheenColorMap,K=ue&&!!f.sheenRoughnessMap,ve=!!f.specularMap,De=!!f.specularColorMap,ye=!!f.specularIntensityMap,Me=te&&!!f.transmissionMap,be=te&&!!f.thicknessMap,xt=!!f.gradientMap,dt=!!f.alphaMap,q=f.alphaTest>0,Ce=!!f.alphaHash,Oe=!!f.extensions,We=!!g.attributes.uv1,oe=!!g.attributes.uv2,st=!!g.attributes.uv3,ot=pi;return f.toneMapped&&(F!==null&&F.isXRRenderTarget!==!0||(ot=s.toneMapping)),{isWebGL2:l,shaderID:A,shaderType:f.type,shaderName:f.name,vertexShader:P,fragmentShader:H,defines:f.defines,customVertexShaderID:N,customFragmentShaderID:W,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:V,instancing:k,instancingColor:k&&w.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:F===null?s.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Kn,map:$,matcap:de,envMap:L,envMapMode:L&&R.mapping,envMapCubeUVHeight:C,aoMap:U,lightMap:j,bumpMap:ae,normalMap:z,displacementMap:u&&ce,emissiveMap:Y,normalMapObjectSpace:z&&f.normalMapType===1,normalMapTangentSpace:z&&f.normalMapType===0,metalnessMap:Z,roughnessMap:ie,anisotropy:me,anisotropyMap:se,clearcoat:re,clearcoatMap:ge,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ae,iridescence:I,iridescenceMap:Ie,iridescenceThicknessMap:je,sheen:ue,sheenColorMap:Ue,sheenRoughnessMap:K,specularMap:ve,specularColorMap:De,specularIntensityMap:ye,transmission:te,transmissionMap:Me,thicknessMap:be,gradientMap:xt,opaque:f.transparent===!1&&f.blending===1,alphaMap:dt,alphaTest:q,alphaHash:Ce,combine:f.combine,mapUv:$&&y(f.map.channel),aoMapUv:U&&y(f.aoMap.channel),lightMapUv:j&&y(f.lightMap.channel),bumpMapUv:ae&&y(f.bumpMap.channel),normalMapUv:z&&y(f.normalMap.channel),displacementMapUv:ce&&y(f.displacementMap.channel),emissiveMapUv:Y&&y(f.emissiveMap.channel),metalnessMapUv:Z&&y(f.metalnessMap.channel),roughnessMapUv:ie&&y(f.roughnessMap.channel),anisotropyMapUv:se&&y(f.anisotropyMap.channel),clearcoatMapUv:ge&&y(f.clearcoatMap.channel),clearcoatNormalMapUv:Se&&y(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&y(f.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&y(f.iridescenceMap.channel),iridescenceThicknessMapUv:je&&y(f.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&y(f.sheenColorMap.channel),sheenRoughnessMapUv:K&&y(f.sheenRoughnessMap.channel),specularMapUv:ve&&y(f.specularMap.channel),specularColorMapUv:De&&y(f.specularColorMap.channel),specularIntensityMapUv:ye&&y(f.specularIntensityMap.channel),transmissionMapUv:Me&&y(f.transmissionMap.channel),thicknessMapUv:be&&y(f.thicknessMap.channel),alphaMapUv:dt&&y(f.alphaMap.channel),vertexTangents:!!g.attributes.tangent&&(z||me),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!g.attributes.color&&g.attributes.color.itemSize===4,vertexUv1s:We,vertexUv2s:oe,vertexUv3s:st,pointsUvs:w.isPoints===!0&&!!g.attributes.uv&&($||dt),fog:!!v,useFog:f.fog===!0,fogExp2:v&&v.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:w.isSkinnedMesh===!0,morphTargets:g.morphAttributes.position!==void 0,morphNormals:g.morphAttributes.normal!==void 0,morphColors:g.morphAttributes.color!==void 0,morphTargetsCount:M,morphTextureStride:X,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:f.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:ot,useLegacyLights:s._useLegacyLights,decodeVideoTexture:$&&f.map.isVideoTexture===!0&&ft.getTransfer(f.map.colorSpace)===Et,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===2,flipSided:f.side===nn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionDerivatives:Oe&&f.extensions.derivatives===!0,extensionFragDepth:Oe&&f.extensions.fragDepth===!0,extensionDrawBuffers:Oe&&f.extensions.drawBuffers===!0,extensionShaderTextureLOD:Oe&&f.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Oe&&f.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:l||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:l||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:l||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()}},getProgramCacheKey:function(f){let _=[];if(f.shaderID?_.push(f.shaderID):(_.push(f.customVertexShaderID),_.push(f.customFragmentShaderID)),f.defines!==void 0)for(let E in f.defines)_.push(E),_.push(f.defines[E]);return f.isRawShaderMaterial===!1&&((function(E,x){E.push(x.precision),E.push(x.outputColorSpace),E.push(x.envMapMode),E.push(x.envMapCubeUVHeight),E.push(x.mapUv),E.push(x.alphaMapUv),E.push(x.lightMapUv),E.push(x.aoMapUv),E.push(x.bumpMapUv),E.push(x.normalMapUv),E.push(x.displacementMapUv),E.push(x.emissiveMapUv),E.push(x.metalnessMapUv),E.push(x.roughnessMapUv),E.push(x.anisotropyMapUv),E.push(x.clearcoatMapUv),E.push(x.clearcoatNormalMapUv),E.push(x.clearcoatRoughnessMapUv),E.push(x.iridescenceMapUv),E.push(x.iridescenceThicknessMapUv),E.push(x.sheenColorMapUv),E.push(x.sheenRoughnessMapUv),E.push(x.specularMapUv),E.push(x.specularColorMapUv),E.push(x.specularIntensityMapUv),E.push(x.transmissionMapUv),E.push(x.thicknessMapUv),E.push(x.combine),E.push(x.fogExp2),E.push(x.sizeAttenuation),E.push(x.morphTargetsCount),E.push(x.morphAttributeCount),E.push(x.numDirLights),E.push(x.numPointLights),E.push(x.numSpotLights),E.push(x.numSpotLightMaps),E.push(x.numHemiLights),E.push(x.numRectAreaLights),E.push(x.numDirLightShadows),E.push(x.numPointLightShadows),E.push(x.numSpotLightShadows),E.push(x.numSpotLightShadowsWithMaps),E.push(x.numLightProbes),E.push(x.shadowMapType),E.push(x.toneMapping),E.push(x.numClippingPlanes),E.push(x.numClipIntersection),E.push(x.depthPacking)})(_,f),(function(E,x){c.disableAll(),x.isWebGL2&&c.enable(0),x.supportsVertexTextures&&c.enable(1),x.instancing&&c.enable(2),x.instancingColor&&c.enable(3),x.matcap&&c.enable(4),x.envMap&&c.enable(5),x.normalMapObjectSpace&&c.enable(6),x.normalMapTangentSpace&&c.enable(7),x.clearcoat&&c.enable(8),x.iridescence&&c.enable(9),x.alphaTest&&c.enable(10),x.vertexColors&&c.enable(11),x.vertexAlphas&&c.enable(12),x.vertexUv1s&&c.enable(13),x.vertexUv2s&&c.enable(14),x.vertexUv3s&&c.enable(15),x.vertexTangents&&c.enable(16),x.anisotropy&&c.enable(17),x.alphaHash&&c.enable(18),x.batching&&c.enable(19),E.push(c.mask),c.disableAll(),x.fog&&c.enable(0),x.useFog&&c.enable(1),x.flatShading&&c.enable(2),x.logarithmicDepthBuffer&&c.enable(3),x.skinning&&c.enable(4),x.morphTargets&&c.enable(5),x.morphNormals&&c.enable(6),x.morphColors&&c.enable(7),x.premultipliedAlpha&&c.enable(8),x.shadowMapEnabled&&c.enable(9),x.useLegacyLights&&c.enable(10),x.doubleSided&&c.enable(11),x.flipSided&&c.enable(12),x.useDepthPacking&&c.enable(13),x.dithering&&c.enable(14),x.transmission&&c.enable(15),x.sheen&&c.enable(16),x.opaque&&c.enable(17),x.pointsUvs&&c.enable(18),x.decodeVideoTexture&&c.enable(19),E.push(c.mask)})(_,f),_.push(s.outputColorSpace)),_.push(f.customProgramCacheKey),_.join()},getUniforms:function(f){let _=m[f.type],E;if(_){let x=Un[_];E=cu.clone(x.uniforms)}else E=f.uniforms;return E},acquireProgram:function(f,_){let E;for(let x=0,w=a.length;x<w;x++){let v=a[x];if(v.cacheKey===_){E=v,++E.usedTimes;break}}return E===void 0&&(E=new _p(s,_,f,r),a.push(E)),E},releaseProgram:function(f){if(--f.usedTimes==0){let _=a.indexOf(f);a[_]=a[a.length-1],a.pop(),f.destroy()}},releaseShaderCache:function(f){h.remove(f)},programs:a,dispose:function(){h.dispose()}}}function bp(){let s=new WeakMap;return{get:function(e){let t=s.get(e);return t===void 0&&(t={},s.set(e,t)),t},remove:function(e){s.delete(e)},update:function(e,t,n){s.get(e)[t]=n},dispose:function(){s=new WeakMap}}}function Tp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function wh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function bh(){let s=[],e=0,t=[],n=[],i=[];function r(o,c,h,a,l,d){let u=s[e];return u===void 0?(u={id:o.id,object:o,geometry:c,material:h,groupOrder:a,renderOrder:o.renderOrder,z:l,group:d},s[e]=u):(u.id=o.id,u.object=o,u.geometry=c,u.material=h,u.groupOrder=a,u.renderOrder=o.renderOrder,u.z=l,u.group=d),e++,u}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(o,c,h,a,l,d){let u=r(o,c,h,a,l,d);h.transmission>0?n.push(u):h.transparent===!0?i.push(u):t.push(u)},unshift:function(o,c,h,a,l,d){let u=r(o,c,h,a,l,d);h.transmission>0?n.unshift(u):h.transparent===!0?i.unshift(u):t.unshift(u)},finish:function(){for(let o=e,c=s.length;o<c;o++){let h=s[o];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}},sort:function(o,c){t.length>1&&t.sort(o||Tp),n.length>1&&n.sort(c||wh),i.length>1&&i.sort(c||wh)}}}function Sp(){let s=new WeakMap;return{get:function(e,t){let n=s.get(e),i;return n===void 0?(i=new bh,s.set(e,[i])):t>=n.length?(i=new bh,n.push(i)):i=n[t],i},dispose:function(){s=new WeakMap}}}function Rp(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Te};break;case"SpotLight":t={position:new D,direction:new D,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new D,halfWidth:new D,halfHeight:new D}}return s[e.id]=t,t}}}var Ap=0;function Cp(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Pp(s,e){let t=new Rp,n=(function(){let h={};return{get:function(a){if(h[a.id]!==void 0)return h[a.id];let l;switch(a.type){case"DirectionalLight":case"SpotLight":l={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":l={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3}}return h[a.id]=l,l}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new D);let r=new D,o=new Qe,c=new Qe;return{setup:function(h,a){let l=0,d=0,u=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let p=0,m=0,y=0,f=0,_=0,E=0,x=0,w=0,v=0,g=0,T=0;h.sort(Cp);let R=a===!0?Math.PI:1;for(let A=0,G=h.length;A<G;A++){let M=h[A],P=M.color,H=M.intensity,N=M.distance,W=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)l+=P.r*H*R,d+=P.g*H*R,u+=P.b*H*R;else if(M.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(M.sh.coefficients[X],H);T++}else if(M.isDirectionalLight){let X=t.get(M);if(X.color.copy(M.color).multiplyScalar(M.intensity*R),M.castShadow){let F=M.shadow,k=n.get(M);k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,i.directionalShadow[p]=k,i.directionalShadowMap[p]=W,i.directionalShadowMatrix[p]=M.shadow.matrix,E++}i.directional[p]=X,p++}else if(M.isSpotLight){let X=t.get(M);X.position.setFromMatrixPosition(M.matrixWorld),X.color.copy(P).multiplyScalar(H*R),X.distance=N,X.coneCos=Math.cos(M.angle),X.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),X.decay=M.decay,i.spot[y]=X;let F=M.shadow;if(M.map&&(i.spotLightMap[v]=M.map,v++,F.updateMatrices(M),M.castShadow&&g++),i.spotLightMatrix[y]=F.matrix,M.castShadow){let k=n.get(M);k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,i.spotShadow[y]=k,i.spotShadowMap[y]=W,w++}y++}else if(M.isRectAreaLight){let X=t.get(M);X.color.copy(P).multiplyScalar(H),X.halfWidth.set(.5*M.width,0,0),X.halfHeight.set(0,.5*M.height,0),i.rectArea[f]=X,f++}else if(M.isPointLight){let X=t.get(M);if(X.color.copy(M.color).multiplyScalar(M.intensity*R),X.distance=M.distance,X.decay=M.decay,M.castShadow){let F=M.shadow,k=n.get(M);k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,k.shadowCameraNear=F.camera.near,k.shadowCameraFar=F.camera.far,i.pointShadow[m]=k,i.pointShadowMap[m]=W,i.pointShadowMatrix[m]=M.shadow.matrix,x++}i.point[m]=X,m++}else if(M.isHemisphereLight){let X=t.get(M);X.skyColor.copy(M.color).multiplyScalar(H*R),X.groundColor.copy(M.groundColor).multiplyScalar(H*R),i.hemi[_]=X,_++}}f>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=l,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;C.directionalLength===p&&C.pointLength===m&&C.spotLength===y&&C.rectAreaLength===f&&C.hemiLength===_&&C.numDirectionalShadows===E&&C.numPointShadows===x&&C.numSpotShadows===w&&C.numSpotMaps===v&&C.numLightProbes===T||(i.directional.length=p,i.spot.length=y,i.rectArea.length=f,i.point.length=m,i.hemi.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=w+v-g,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=g,i.numLightProbes=T,C.directionalLength=p,C.pointLength=m,C.spotLength=y,C.rectAreaLength=f,C.hemiLength=_,C.numDirectionalShadows=E,C.numPointShadows=x,C.numSpotShadows=w,C.numSpotMaps=v,C.numLightProbes=T,i.version=Ap++)},setupView:function(h,a){let l=0,d=0,u=0,p=0,m=0,y=a.matrixWorldInverse;for(let f=0,_=h.length;f<_;f++){let E=h[f];if(E.isDirectionalLight){let x=i.directional[l];x.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(y),l++}else if(E.isSpotLight){let x=i.spot[u];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(y),x.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(y),u++}else if(E.isRectAreaLight){let x=i.rectArea[p];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(y),c.identity(),o.copy(E.matrixWorld),o.premultiply(y),c.extractRotation(o),x.halfWidth.set(.5*E.width,0,0),x.halfHeight.set(0,.5*E.height,0),x.halfWidth.applyMatrix4(c),x.halfHeight.applyMatrix4(c),p++}else if(E.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(y),d++}else if(E.isHemisphereLight){let x=i.hemi[m];x.direction.setFromMatrixPosition(E.matrixWorld),x.direction.transformDirection(y),m++}}},state:i}}function Th(s,e){let t=new Pp(s,e),n=[],i=[];return{init:function(){n.length=0,i.length=0},state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:function(r){t.setup(n,r)},setupLightsView:function(r){t.setupView(n,r)},pushLight:function(r){n.push(r)},pushShadow:function(r){i.push(r)}}}function Hp(s,e){let t=new WeakMap;return{get:function(n,i=0){let r=t.get(n),o;return r===void 0?(o=new Th(s,e),t.set(n,[o])):i>=r.length?(o=new Th(s,e),r.push(o)):o=r[i],o},dispose:function(){t=new WeakMap}}}var mc=class extends An{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gc=class extends An{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Lp(s,e,t){let n=new Cs,i=new Ee,r=new Ee,o=new gt,c=new mc({depthPacking:3201}),h=new gc,a={},l=t.maxTextureSize,d={[mi]:nn,[nn]:mi,2:2},u=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new at;m.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new b(m,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yo;let _=this.type;function E(g,T){let R=e.update(y);u.defines.VSM_SAMPLES!==g.blurSamples&&(u.defines.VSM_SAMPLES=g.blurSamples,p.defines.VSM_SAMPLES=g.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),g.mapPass===null&&(g.mapPass=new Qn(i.x,i.y)),u.uniforms.shadow_pass.value=g.map.texture,u.uniforms.resolution.value=g.mapSize,u.uniforms.radius.value=g.radius,s.setRenderTarget(g.mapPass),s.clear(),s.renderBufferDirect(T,null,R,u,y,null),p.uniforms.shadow_pass.value=g.mapPass.texture,p.uniforms.resolution.value=g.mapSize,p.uniforms.radius.value=g.radius,s.setRenderTarget(g.map),s.clear(),s.renderBufferDirect(T,null,R,p,y,null)}function x(g,T,R,C){let A=null,G=R.isPointLight===!0?g.customDistanceMaterial:g.customDepthMaterial;if(G!==void 0)A=G;else if(A=R.isPointLight===!0?h:c,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let M=A.uuid,P=T.uuid,H=a[M];H===void 0&&(H={},a[M]=H);let N=H[P];N===void 0&&(N=A.clone(),H[P]=N,T.addEventListener("dispose",v)),A=N}return A.visible=T.visible,A.wireframe=T.wireframe,A.side=C===Zn?T.shadowSide!==null?T.shadowSide:T.side:T.shadowSide!==null?T.shadowSide:d[T.side],A.alphaMap=T.alphaMap,A.alphaTest=T.alphaTest,A.map=T.map,A.clipShadows=T.clipShadows,A.clippingPlanes=T.clippingPlanes,A.clipIntersection=T.clipIntersection,A.displacementMap=T.displacementMap,A.displacementScale=T.displacementScale,A.displacementBias=T.displacementBias,A.wireframeLinewidth=T.wireframeLinewidth,A.linewidth=T.linewidth,R.isPointLight===!0&&A.isMeshDistanceMaterial===!0&&(s.properties.get(A).light=R),A}function w(g,T,R,C,A){if(g.visible===!1)return;if(g.layers.test(T.layers)&&(g.isMesh||g.isLine||g.isPoints)&&(g.castShadow||g.receiveShadow&&A===Zn)&&(!g.frustumCulled||n.intersectsObject(g))){g.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,g.matrixWorld);let M=e.update(g),P=g.material;if(Array.isArray(P)){let H=M.groups;for(let N=0,W=H.length;N<W;N++){let X=H[N],F=P[X.materialIndex];if(F&&F.visible){let k=x(g,F,C,A);g.onBeforeShadow(s,g,T,R,M,k,X),s.renderBufferDirect(R,null,M,k,g,X),g.onAfterShadow(s,g,T,R,M,k,X)}}}else if(P.visible){let H=x(g,P,C,A);g.onBeforeShadow(s,g,T,R,M,H,null),s.renderBufferDirect(R,null,M,H,g,null),g.onAfterShadow(s,g,T,R,M,H,null)}}let G=g.children;for(let M=0,P=G.length;M<P;M++)w(G[M],T,R,C,A)}function v(g){g.target.removeEventListener("dispose",v);for(let T in a){let R=a[T],C=g.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}this.render=function(g,T,R){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||g.length===0)return;let C=s.getRenderTarget(),A=s.getActiveCubeFace(),G=s.getActiveMipmapLevel(),M=s.state;M.setBlending(0),M.buffers.color.setClear(1,1,1,1),M.buffers.depth.setTest(!0),M.setScissorTest(!1);let P=_!==Zn&&this.type===Zn,H=_===Zn&&this.type!==Zn;for(let N=0,W=g.length;N<W;N++){let X=g[N],F=X.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let k=F.getFrameExtents();if(i.multiply(k),r.copy(F.mapSize),(i.x>l||i.y>l)&&(i.x>l&&(r.x=Math.floor(l/k.x),i.x=r.x*k.x,F.mapSize.x=r.x),i.y>l&&(r.y=Math.floor(l/k.y),i.y=r.y*k.y,F.mapSize.y=r.y)),F.map===null||P===!0||H===!0){let $=this.type!==Zn?{minFilter:en,magFilter:en}:{};F.map!==null&&F.map.dispose(),F.map=new Qn(i.x,i.y,$),F.map.texture.name=X.name+".shadowMap",F.camera.updateProjectionMatrix()}s.setRenderTarget(F.map),s.clear();let V=F.getViewportCount();for(let $=0;$<V;$++){let de=F.getViewport($);o.set(r.x*de.x,r.y*de.y,r.x*de.z,r.y*de.w),M.viewport(o),F.updateMatrices(X,$),n=F.getFrustum(),w(T,R,F.camera,X,this.type)}F.isPointLightShadow!==!0&&this.type===Zn&&E(F,R),F.needsUpdate=!1}_=this.type,f.needsUpdate=!1,s.setRenderTarget(C,A,G)}}function Ip(s,e,t){let n=t.isWebGL2,i=new function(){let I=!1,ue=new gt,te=null,se=new gt(0,0,0,0);return{setMask:function(ge){te===ge||I||(s.colorMask(ge,ge,ge,ge),te=ge)},setLocked:function(ge){I=ge},setClear:function(ge,Se,Ae,Ie,je){je===!0&&(ge*=Ie,Se*=Ie,Ae*=Ie),ue.set(ge,Se,Ae,Ie),se.equals(ue)===!1&&(s.clearColor(ge,Se,Ae,Ie),se.copy(ue))},reset:function(){I=!1,te=null,se.set(-1,0,0,0)}}},r=new function(){let I=!1,ue=null,te=null,se=null;return{setTest:function(ge){ge?ae(s.DEPTH_TEST):z(s.DEPTH_TEST)},setMask:function(ge){ue===ge||I||(s.depthMask(ge),ue=ge)},setFunc:function(ge){if(te!==ge){switch(ge){case 0:s.depthFunc(s.NEVER);break;case 1:s.depthFunc(s.ALWAYS);break;case 2:s.depthFunc(s.LESS);break;case 3:default:s.depthFunc(s.LEQUAL);break;case 4:s.depthFunc(s.EQUAL);break;case 5:s.depthFunc(s.GEQUAL);break;case 6:s.depthFunc(s.GREATER);break;case 7:s.depthFunc(s.NOTEQUAL)}te=ge}},setLocked:function(ge){I=ge},setClear:function(ge){se!==ge&&(s.clearDepth(ge),se=ge)},reset:function(){I=!1,ue=null,te=null,se=null}}},o=new function(){let I=!1,ue=null,te=null,se=null,ge=null,Se=null,Ae=null,Ie=null,je=null;return{setTest:function(Ue){I||(Ue?ae(s.STENCIL_TEST):z(s.STENCIL_TEST))},setMask:function(Ue){ue===Ue||I||(s.stencilMask(Ue),ue=Ue)},setFunc:function(Ue,K,ve){te===Ue&&se===K&&ge===ve||(s.stencilFunc(Ue,K,ve),te=Ue,se=K,ge=ve)},setOp:function(Ue,K,ve){Se===Ue&&Ae===K&&Ie===ve||(s.stencilOp(Ue,K,ve),Se=Ue,Ae=K,Ie=ve)},setLocked:function(Ue){I=Ue},setClear:function(Ue){je!==Ue&&(s.clearStencil(Ue),je=Ue)},reset:function(){I=!1,ue=null,te=null,se=null,ge=null,Se=null,Ae=null,Ie=null,je=null}}},c=new WeakMap,h=new WeakMap,a={},l={},d=new WeakMap,u=[],p=null,m=!1,y=null,f=null,_=null,E=null,x=null,w=null,v=null,g=new Te(0,0,0),T=0,R=!1,C=null,A=null,G=null,M=null,P=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,W=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(X)[1]),N=W>=1):X.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),N=W>=2);let F=null,k={},V=s.getParameter(s.SCISSOR_BOX),$=s.getParameter(s.VIEWPORT),de=new gt().fromArray(V),L=new gt().fromArray($);function U(I,ue,te,se){let ge=new Uint8Array(4),Se=s.createTexture();s.bindTexture(I,Se),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ae=0;Ae<te;Ae++)!n||I!==s.TEXTURE_3D&&I!==s.TEXTURE_2D_ARRAY?s.texImage2D(ue+Ae,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ge):s.texImage3D(ue,0,s.RGBA,1,1,se,0,s.RGBA,s.UNSIGNED_BYTE,ge);return Se}let j={};function ae(I){a[I]!==!0&&(s.enable(I),a[I]=!0)}function z(I){a[I]!==!1&&(s.disable(I),a[I]=!1)}j[s.TEXTURE_2D]=U(s.TEXTURE_2D,s.TEXTURE_2D,1),j[s.TEXTURE_CUBE_MAP]=U(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(j[s.TEXTURE_2D_ARRAY]=U(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),j[s.TEXTURE_3D]=U(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),i.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ae(s.DEPTH_TEST),r.setFunc(3),ie(!1),me(1),ae(s.CULL_FACE),Z(0);let ce={[Ui]:s.FUNC_ADD,101:s.FUNC_SUBTRACT,102:s.FUNC_REVERSE_SUBTRACT};if(n)ce[103]=s.MIN,ce[104]=s.MAX;else{let I=e.get("EXT_blend_minmax");I!==null&&(ce[103]=I.MIN_EXT,ce[104]=I.MAX_EXT)}let Y={200:s.ZERO,201:s.ONE,202:s.SRC_COLOR,[Za]:s.SRC_ALPHA,210:s.SRC_ALPHA_SATURATE,208:s.DST_COLOR,206:s.DST_ALPHA,203:s.ONE_MINUS_SRC_COLOR,[Ja]:s.ONE_MINUS_SRC_ALPHA,209:s.ONE_MINUS_DST_COLOR,207:s.ONE_MINUS_DST_ALPHA,211:s.CONSTANT_COLOR,212:s.ONE_MINUS_CONSTANT_COLOR,213:s.CONSTANT_ALPHA,214:s.ONE_MINUS_CONSTANT_ALPHA};function Z(I,ue,te,se,ge,Se,Ae,Ie,je,Ue){if(I!==0){if(m===!1&&(ae(s.BLEND),m=!0),I===5)ge=ge||ue,Se=Se||te,Ae=Ae||se,ue===f&&ge===x||(s.blendEquationSeparate(ce[ue],ce[ge]),f=ue,x=ge),te===_&&se===E&&Se===w&&Ae===v||(s.blendFuncSeparate(Y[te],Y[se],Y[Se],Y[Ae]),_=te,E=se,w=Se,v=Ae),Ie.equals(g)!==!1&&je===T||(s.blendColor(Ie.r,Ie.g,Ie.b,je),g.copy(Ie),T=je),y=I,R=!1;else if(I!==y||Ue!==R){if(f===Ui&&x===Ui||(s.blendEquation(s.FUNC_ADD),f=Ui,x=Ui),Ue)switch(I){case 1:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.ONE,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I)}else switch(I){case 1:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I)}_=null,E=null,w=null,v=null,g.set(0,0,0),T=0,y=I,R=Ue}}else m===!0&&(z(s.BLEND),m=!1)}function ie(I){C!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),C=I)}function me(I){I!==0?(ae(s.CULL_FACE),I!==A&&(I===1?s.cullFace(s.BACK):I===2?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):z(s.CULL_FACE),A=I}function re(I,ue,te){I?(ae(s.POLYGON_OFFSET_FILL),M===ue&&P===te||(s.polygonOffset(ue,te),M=ue,P=te)):z(s.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:r,stencil:o},enable:ae,disable:z,bindFramebuffer:function(I,ue){return l[I]!==ue&&(s.bindFramebuffer(I,ue),l[I]=ue,n&&(I===s.DRAW_FRAMEBUFFER&&(l[s.FRAMEBUFFER]=ue),I===s.FRAMEBUFFER&&(l[s.DRAW_FRAMEBUFFER]=ue)),!0)},drawBuffers:function(I,ue){let te=u,se=!1;if(I)if(te=d.get(ue),te===void 0&&(te=[],d.set(ue,te)),I.isWebGLMultipleRenderTargets){let ge=I.texture;if(te.length!==ge.length||te[0]!==s.COLOR_ATTACHMENT0){for(let Se=0,Ae=ge.length;Se<Ae;Se++)te[Se]=s.COLOR_ATTACHMENT0+Se;te.length=ge.length,se=!0}}else te[0]!==s.COLOR_ATTACHMENT0&&(te[0]=s.COLOR_ATTACHMENT0,se=!0);else te[0]!==s.BACK&&(te[0]=s.BACK,se=!0);se&&(t.isWebGL2?s.drawBuffers(te):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(te))},useProgram:function(I){return p!==I&&(s.useProgram(I),p=I,!0)},setBlending:Z,setMaterial:function(I,ue){I.side===2?z(s.CULL_FACE):ae(s.CULL_FACE);let te=I.side===nn;ue&&(te=!te),ie(te),I.blending===1&&I.transparent===!1?Z(0):Z(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),i.setMask(I.colorWrite);let se=I.stencilWrite;o.setTest(se),se&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),re(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ae(s.SAMPLE_ALPHA_TO_COVERAGE):z(s.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ie,setCullFace:me,setLineWidth:function(I){I!==G&&(N&&s.lineWidth(I),G=I)},setPolygonOffset:re,setScissorTest:function(I){I?ae(s.SCISSOR_TEST):z(s.SCISSOR_TEST)},activeTexture:function(I){I===void 0&&(I=s.TEXTURE0+H-1),F!==I&&(s.activeTexture(I),F=I)},bindTexture:function(I,ue,te){te===void 0&&(te=F===null?s.TEXTURE0+H-1:F);let se=k[te];se===void 0&&(se={type:void 0,texture:void 0},k[te]=se),se.type===I&&se.texture===ue||(F!==te&&(s.activeTexture(te),F=te),s.bindTexture(I,ue||j[I]),se.type=I,se.texture=ue)},unbindTexture:function(){let I=k[F];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)},compressedTexImage2D:function(){try{s.compressedTexImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}},compressedTexImage3D:function(){try{s.compressedTexImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}},texImage2D:function(){try{s.texImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}},texImage3D:function(){try{s.texImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}},updateUBOMapping:function(I,ue){let te=h.get(ue);te===void 0&&(te=new WeakMap,h.set(ue,te));let se=te.get(I);se===void 0&&(se=s.getUniformBlockIndex(ue,I.name),te.set(I,se))},uniformBlockBinding:function(I,ue){let te=h.get(ue).get(I);c.get(ue)!==te&&(s.uniformBlockBinding(ue,te,I.__bindingPointIndex),c.set(ue,te))},texStorage2D:function(){try{s.texStorage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}},texStorage3D:function(){try{s.texStorage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}},texSubImage2D:function(){try{s.texSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}},texSubImage3D:function(){try{s.texSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}},compressedTexSubImage2D:function(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}},compressedTexSubImage3D:function(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}},scissor:function(I){de.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),de.copy(I))},viewport:function(I){L.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),L.copy(I))},reset:function(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),a={},F=null,k={},l={},d=new WeakMap,u=[],p=null,m=!1,y=null,f=null,_=null,E=null,x=null,w=null,v=null,g=new Te(0,0,0),T=0,R=!1,C=null,A=null,G=null,M=null,P=null,de.set(0,0,s.canvas.width,s.canvas.height),L.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),o.reset()}}}function Dp(s,e,t,n,i,r,o){let c=i.isWebGL2,h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,U){return p?new OffscreenCanvas(L,U):xo("canvas")}function y(L,U,j,ae){let z=1;if((L.width>ae||L.height>ae)&&(z=ae/Math.max(L.width,L.height)),z<1||U===!0){if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap){let ce=U?vo:Math.floor,Y=ce(z*L.width),Z=ce(z*L.height);d===void 0&&(d=m(Y,Z));let ie=j?m(Y,Z):d;return ie.width=Y,ie.height=Z,ie.getContext("2d").drawImage(L,0,0,Y,Z),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+Y+"x"+Z+")."),ie}return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),L}return L}function f(L){return sc(L.width)&&sc(L.height)}function _(L,U){return L.generateMipmaps&&U&&L.minFilter!==en&&L.minFilter!==an}function E(L){s.generateMipmap(L)}function x(L,U,j,ae,z=!1){if(c===!1)return U;if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ce=U;if(U===s.RED&&(j===s.FLOAT&&(ce=s.R32F),j===s.HALF_FLOAT&&(ce=s.R16F),j===s.UNSIGNED_BYTE&&(ce=s.R8)),U===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(ce=s.R8UI),j===s.UNSIGNED_SHORT&&(ce=s.R16UI),j===s.UNSIGNED_INT&&(ce=s.R32UI),j===s.BYTE&&(ce=s.R8I),j===s.SHORT&&(ce=s.R16I),j===s.INT&&(ce=s.R32I)),U===s.RG&&(j===s.FLOAT&&(ce=s.RG32F),j===s.HALF_FLOAT&&(ce=s.RG16F),j===s.UNSIGNED_BYTE&&(ce=s.RG8)),U===s.RGBA){let Y=z?mo:ft.getTransfer(ae);j===s.FLOAT&&(ce=s.RGBA32F),j===s.HALF_FLOAT&&(ce=s.RGBA16F),j===s.UNSIGNED_BYTE&&(ce=Y===Et?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT_4_4_4_4&&(ce=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(ce=s.RGB5_A1)}return ce!==s.R16F&&ce!==s.R32F&&ce!==s.RG16F&&ce!==s.RG32F&&ce!==s.RGBA16F&&ce!==s.RGBA32F||e.get("EXT_color_buffer_float"),ce}function w(L,U,j){return _(L,j)===!0||L.isFramebufferTexture&&L.minFilter!==en&&L.minFilter!==an?Math.log2(Math.max(U.width,U.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?U.mipmaps.length:1}function v(L){return L===en||L===ul||L===ua?s.NEAREST:s.LINEAR}function g(L){let U=L.target;U.removeEventListener("dispose",g),(function(j){let ae=n.get(j);if(ae.__webglInit===void 0)return;let z=j.source,ce=u.get(z);if(ce){let Y=ce[ae.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&R(j),Object.keys(ce).length===0&&u.delete(z)}n.remove(j)})(U),U.isVideoTexture&&l.delete(U)}function T(L){let U=L.target;U.removeEventListener("dispose",T),(function(j){let ae=j.texture,z=n.get(j),ce=n.get(ae);if(ce.__webglTexture!==void 0&&(s.deleteTexture(ce.__webglTexture),o.memory.textures--),j.depthTexture&&j.depthTexture.dispose(),j.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(z.__webglFramebuffer[Y]))for(let Z=0;Z<z.__webglFramebuffer[Y].length;Z++)s.deleteFramebuffer(z.__webglFramebuffer[Y][Z]);else s.deleteFramebuffer(z.__webglFramebuffer[Y]);z.__webglDepthbuffer&&s.deleteRenderbuffer(z.__webglDepthbuffer[Y])}else{if(Array.isArray(z.__webglFramebuffer))for(let Y=0;Y<z.__webglFramebuffer.length;Y++)s.deleteFramebuffer(z.__webglFramebuffer[Y]);else s.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&s.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&s.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let Y=0;Y<z.__webglColorRenderbuffer.length;Y++)z.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(z.__webglColorRenderbuffer[Y]);z.__webglDepthRenderbuffer&&s.deleteRenderbuffer(z.__webglDepthRenderbuffer)}if(j.isWebGLMultipleRenderTargets)for(let Y=0,Z=ae.length;Y<Z;Y++){let ie=n.get(ae[Y]);ie.__webglTexture&&(s.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(ae[Y])}n.remove(ae),n.remove(j)})(U)}function R(L){let U=n.get(L);s.deleteTexture(U.__webglTexture);let j=L.source;delete u.get(j)[U.__cacheKey],o.memory.textures--}let C=0;function A(L,U){let j=n.get(L);if(L.isVideoTexture&&(function(ae){let z=o.render.frame;l.get(ae)!==z&&(l.set(ae,z),ae.update())})(L),L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){let ae=L.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(ae.complete!==!1)return void W(j,L,U);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+U)}let G={[gi]:s.REPEAT,[Jn]:s.CLAMP_TO_EDGE,[ec]:s.MIRRORED_REPEAT},M={[en]:s.NEAREST,[ul]:s.NEAREST_MIPMAP_NEAREST,[ua]:s.NEAREST_MIPMAP_LINEAR,[an]:s.LINEAR,[jd]:s.LINEAR_MIPMAP_NEAREST,[uo]:s.LINEAR_MIPMAP_LINEAR},P={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function H(L,U,j){if(j?(s.texParameteri(L,s.TEXTURE_WRAP_S,G[U.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,G[U.wrapT]),L!==s.TEXTURE_3D&&L!==s.TEXTURE_2D_ARRAY||s.texParameteri(L,s.TEXTURE_WRAP_R,G[U.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,M[U.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,M[U.minFilter])):(s.texParameteri(L,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(L,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),L!==s.TEXTURE_3D&&L!==s.TEXTURE_2D_ARRAY||s.texParameteri(L,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),U.wrapS===Jn&&U.wrapT===Jn||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(L,s.TEXTURE_MAG_FILTER,v(U.magFilter)),s.texParameteri(L,s.TEXTURE_MIN_FILTER,v(U.minFilter)),U.minFilter!==en&&U.minFilter!==an&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),U.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,P[U.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ae=e.get("EXT_texture_filter_anisotropic");if(U.magFilter===en||U.minFilter!==ua&&U.minFilter!==uo||U.type===di&&e.has("OES_texture_float_linear")===!1||c===!1&&U.type===dr&&e.has("OES_texture_half_float_linear")===!1)return;(U.anisotropy>1||n.get(U).__currentAnisotropy)&&(s.texParameterf(L,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,i.getMaxAnisotropy())),n.get(U).__currentAnisotropy=U.anisotropy)}}function N(L,U){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,U.addEventListener("dispose",g));let ae=U.source,z=u.get(ae);z===void 0&&(z={},u.set(ae,z));let ce=(function(Y){let Z=[];return Z.push(Y.wrapS),Z.push(Y.wrapT),Z.push(Y.wrapR||0),Z.push(Y.magFilter),Z.push(Y.minFilter),Z.push(Y.anisotropy),Z.push(Y.internalFormat),Z.push(Y.format),Z.push(Y.type),Z.push(Y.generateMipmaps),Z.push(Y.premultiplyAlpha),Z.push(Y.flipY),Z.push(Y.unpackAlignment),Z.push(Y.colorSpace),Z.join()})(U);if(ce!==L.__cacheKey){z[ce]===void 0&&(z[ce]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,j=!0),z[ce].usedTimes++;let Y=z[L.__cacheKey];Y!==void 0&&(z[L.__cacheKey].usedTimes--,Y.usedTimes===0&&R(U)),L.__cacheKey=ce,L.__webglTexture=z[ce].texture}return j}function W(L,U,j){let ae=s.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(ae=s.TEXTURE_2D_ARRAY),U.isData3DTexture&&(ae=s.TEXTURE_3D);let z=N(L,U),ce=U.source;t.bindTexture(ae,L.__webglTexture,s.TEXTURE0+j);let Y=n.get(ce);if(ce.version!==Y.__version||z===!0){t.activeTexture(s.TEXTURE0+j);let Z=ft.getPrimaries(ft.workingColorSpace),ie=U.colorSpace===Nn?null:ft.getPrimaries(U.colorSpace),me=U.colorSpace===Nn||Z===ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,U.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,U.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let re=(function(K){return!c&&(K.wrapS!==Jn||K.wrapT!==Jn||K.minFilter!==en&&K.minFilter!==an)})(U)&&f(U.image)===!1,I=y(U.image,re,!1,i.maxTextureSize);I=de(U,I);let ue=f(I)||c,te=r.convert(U.format,U.colorSpace),se,ge=r.convert(U.type),Se=x(U.internalFormat,te,ge,U.colorSpace,U.isVideoTexture);H(ae,U,ue);let Ae=U.mipmaps,Ie=c&&U.isVideoTexture!==!0&&Se!==id,je=Y.__version===void 0||z===!0,Ue=w(U,I,ue);if(U.isDepthTexture)Se=s.DEPTH_COMPONENT,c?Se=U.type===di?s.DEPTH_COMPONENT32F:U.type===hi?s.DEPTH_COMPONENT24:U.type===ki?s.DEPTH24_STENCIL8:s.DEPTH_COMPONENT16:U.type===di&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),U.format===Oi&&Se===s.DEPTH_COMPONENT&&U.type!==Qc&&U.type!==hi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),U.type=hi,ge=r.convert(U.type)),U.format===Ss&&Se===s.DEPTH_COMPONENT&&(Se=s.DEPTH_STENCIL,U.type!==ki&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),U.type=ki,ge=r.convert(U.type))),je&&(Ie?t.texStorage2D(s.TEXTURE_2D,1,Se,I.width,I.height):t.texImage2D(s.TEXTURE_2D,0,Se,I.width,I.height,0,te,ge,null));else if(U.isDataTexture)if(Ae.length>0&&ue){Ie&&je&&t.texStorage2D(s.TEXTURE_2D,Ue,Se,Ae[0].width,Ae[0].height);for(let K=0,ve=Ae.length;K<ve;K++)se=Ae[K],Ie?t.texSubImage2D(s.TEXTURE_2D,K,0,0,se.width,se.height,te,ge,se.data):t.texImage2D(s.TEXTURE_2D,K,Se,se.width,se.height,0,te,ge,se.data);U.generateMipmaps=!1}else Ie?(je&&t.texStorage2D(s.TEXTURE_2D,Ue,Se,I.width,I.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,I.width,I.height,te,ge,I.data)):t.texImage2D(s.TEXTURE_2D,0,Se,I.width,I.height,0,te,ge,I.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){Ie&&je&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ue,Se,Ae[0].width,Ae[0].height,I.depth);for(let K=0,ve=Ae.length;K<ve;K++)se=Ae[K],U.format!==Gn?te!==null?Ie?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,se.width,se.height,I.depth,te,se.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,Se,se.width,se.height,I.depth,0,se.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?t.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,se.width,se.height,I.depth,te,ge,se.data):t.texImage3D(s.TEXTURE_2D_ARRAY,K,Se,se.width,se.height,I.depth,0,te,ge,se.data)}else{Ie&&je&&t.texStorage2D(s.TEXTURE_2D,Ue,Se,Ae[0].width,Ae[0].height);for(let K=0,ve=Ae.length;K<ve;K++)se=Ae[K],U.format!==Gn?te!==null?Ie?t.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,se.width,se.height,te,se.data):t.compressedTexImage2D(s.TEXTURE_2D,K,Se,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?t.texSubImage2D(s.TEXTURE_2D,K,0,0,se.width,se.height,te,ge,se.data):t.texImage2D(s.TEXTURE_2D,K,Se,se.width,se.height,0,te,ge,se.data)}else if(U.isDataArrayTexture)Ie?(je&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ue,Se,I.width,I.height,I.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,I.width,I.height,I.depth,te,ge,I.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,Se,I.width,I.height,I.depth,0,te,ge,I.data);else if(U.isData3DTexture)Ie?(je&&t.texStorage3D(s.TEXTURE_3D,Ue,Se,I.width,I.height,I.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,I.width,I.height,I.depth,te,ge,I.data)):t.texImage3D(s.TEXTURE_3D,0,Se,I.width,I.height,I.depth,0,te,ge,I.data);else if(U.isFramebufferTexture){if(je)if(Ie)t.texStorage2D(s.TEXTURE_2D,Ue,Se,I.width,I.height);else{let K=I.width,ve=I.height;for(let De=0;De<Ue;De++)t.texImage2D(s.TEXTURE_2D,De,Se,K,ve,0,te,ge,null),K>>=1,ve>>=1}}else if(Ae.length>0&&ue){Ie&&je&&t.texStorage2D(s.TEXTURE_2D,Ue,Se,Ae[0].width,Ae[0].height);for(let K=0,ve=Ae.length;K<ve;K++)se=Ae[K],Ie?t.texSubImage2D(s.TEXTURE_2D,K,0,0,te,ge,se):t.texImage2D(s.TEXTURE_2D,K,Se,te,ge,se);U.generateMipmaps=!1}else Ie?(je&&t.texStorage2D(s.TEXTURE_2D,Ue,Se,I.width,I.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,te,ge,I)):t.texImage2D(s.TEXTURE_2D,0,Se,te,ge,I);_(U,ue)&&E(ae),Y.__version=ce.version,U.onUpdate&&U.onUpdate(U)}L.__version=U.version}function X(L,U,j,ae,z,ce){let Y=r.convert(j.format,j.colorSpace),Z=r.convert(j.type),ie=x(j.internalFormat,Y,Z,j.colorSpace);if(!n.get(U).__hasExternalTextures){let me=Math.max(1,U.width>>ce),re=Math.max(1,U.height>>ce);z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?t.texImage3D(z,ce,ie,me,re,U.depth,0,Y,Z,null):t.texImage2D(z,ce,ie,me,re,0,Y,Z,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),$(U)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ae,z,n.get(j).__webglTexture,0,V(U)):(z===s.TEXTURE_2D||z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ae,z,n.get(j).__webglTexture,ce),t.bindFramebuffer(s.FRAMEBUFFER,null)}function F(L,U,j){if(s.bindRenderbuffer(s.RENDERBUFFER,L),U.depthBuffer&&!U.stencilBuffer){let ae=c===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(j||$(U)){let z=U.depthTexture;z&&z.isDepthTexture&&(z.type===di?ae=s.DEPTH_COMPONENT32F:z.type===hi&&(ae=s.DEPTH_COMPONENT24));let ce=V(U);$(U)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce,ae,U.width,U.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,ae,U.width,U.height)}else s.renderbufferStorage(s.RENDERBUFFER,ae,U.width,U.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,L)}else if(U.depthBuffer&&U.stencilBuffer){let ae=V(U);j&&$(U)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ae,s.DEPTH24_STENCIL8,U.width,U.height):$(U)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ae,s.DEPTH24_STENCIL8,U.width,U.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,L)}else{let ae=U.isWebGLMultipleRenderTargets===!0?U.texture:[U.texture];for(let z=0;z<ae.length;z++){let ce=ae[z],Y=r.convert(ce.format,ce.colorSpace),Z=r.convert(ce.type),ie=x(ce.internalFormat,Y,Z,ce.colorSpace),me=V(U);j&&$(U)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,me,ie,U.width,U.height):$(U)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me,ie,U.width,U.height):s.renderbufferStorage(s.RENDERBUFFER,ie,U.width,U.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function k(L){let U=n.get(L),j=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!U.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");(function(ae,z){if(z&&z.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,ae),!z.depthTexture||!z.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(z.depthTexture).__webglTexture&&z.depthTexture.image.width===z.width&&z.depthTexture.image.height===z.height||(z.depthTexture.image.width=z.width,z.depthTexture.image.height=z.height,z.depthTexture.needsUpdate=!0),A(z.depthTexture,0);let ce=n.get(z.depthTexture).__webglTexture,Y=V(z);if(z.depthTexture.format===Oi)$(z)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ce,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ce,0);else{if(z.depthTexture.format!==Ss)throw new Error("Unknown depthTexture format");$(z)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ce,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ce,0)}})(U.__webglFramebuffer,L)}else if(j){U.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)t.bindFramebuffer(s.FRAMEBUFFER,U.__webglFramebuffer[ae]),U.__webglDepthbuffer[ae]=s.createRenderbuffer(),F(U.__webglDepthbuffer[ae],L,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer=s.createRenderbuffer(),F(U.__webglDepthbuffer,L,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function V(L){return Math.min(i.maxSamples,L.samples)}function $(L){let U=n.get(L);return c&&L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function de(L,U){let j=L.colorSpace,ae=L.format,z=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===nc||j!==Kn&&j!==Nn&&(ft.getTransfer(j)===Et?c===!1?e.has("EXT_sRGB")===!0&&ae===Gn?(L.format=nc,L.minFilter=an,L.generateMipmaps=!1):U=_o.sRGBToLinear(U):ae===Gn&&z===Bi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),U}this.allocateTextureUnit=function(){let L=C;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),C+=1,L},this.resetTextureUnits=function(){C=0},this.setTexture2D=A,this.setTexture2DArray=function(L,U){let j=n.get(L);L.version>0&&j.__version!==L.version?W(j,L,U):t.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+U)},this.setTexture3D=function(L,U){let j=n.get(L);L.version>0&&j.__version!==L.version?W(j,L,U):t.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+U)},this.setTextureCube=function(L,U){let j=n.get(L);L.version>0&&j.__version!==L.version?(function(ae,z,ce){if(z.image.length!==6)return;let Y=N(ae,z),Z=z.source;t.bindTexture(s.TEXTURE_CUBE_MAP,ae.__webglTexture,s.TEXTURE0+ce);let ie=n.get(Z);if(Z.version!==ie.__version||Y===!0){t.activeTexture(s.TEXTURE0+ce);let me=ft.getPrimaries(ft.workingColorSpace),re=z.colorSpace===Nn?null:ft.getPrimaries(z.colorSpace),I=z.colorSpace===Nn||me===re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,z.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,z.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,I);let ue=z.isCompressedTexture||z.image[0].isCompressedTexture,te=z.image[0]&&z.image[0].isDataTexture,se=[];for(let ye=0;ye<6;ye++)se[ye]=ue||te?te?z.image[ye].image:z.image[ye]:y(z.image[ye],!1,!0,i.maxCubemapSize),se[ye]=de(z,se[ye]);let ge=se[0],Se=f(ge)||c,Ae=r.convert(z.format,z.colorSpace),Ie=r.convert(z.type),je=x(z.internalFormat,Ae,Ie,z.colorSpace),Ue=c&&z.isVideoTexture!==!0,K=ie.__version===void 0||Y===!0,ve,De=w(z,ge,Se);if(H(s.TEXTURE_CUBE_MAP,z,Se),ue){Ue&&K&&t.texStorage2D(s.TEXTURE_CUBE_MAP,De,je,ge.width,ge.height);for(let ye=0;ye<6;ye++){ve=se[ye].mipmaps;for(let Me=0;Me<ve.length;Me++){let be=ve[Me];z.format!==Gn?Ae!==null?Ue?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Me,0,0,be.width,be.height,Ae,be.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Me,je,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Me,0,0,be.width,be.height,Ae,Ie,be.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Me,je,be.width,be.height,0,Ae,Ie,be.data)}}}else{ve=z.mipmaps,Ue&&K&&(ve.length>0&&De++,t.texStorage2D(s.TEXTURE_CUBE_MAP,De,je,se[0].width,se[0].height));for(let ye=0;ye<6;ye++)if(te){Ue?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,se[ye].width,se[ye].height,Ae,Ie,se[ye].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,je,se[ye].width,se[ye].height,0,Ae,Ie,se[ye].data);for(let Me=0;Me<ve.length;Me++){let be=ve[Me].image[ye].image;Ue?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Me+1,0,0,be.width,be.height,Ae,Ie,be.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Me+1,je,be.width,be.height,0,Ae,Ie,be.data)}}else{Ue?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Ae,Ie,se[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,je,Ae,Ie,se[ye]);for(let Me=0;Me<ve.length;Me++){let be=ve[Me];Ue?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Me+1,0,0,Ae,Ie,be.image[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Me+1,je,Ae,Ie,be.image[ye])}}}_(z,Se)&&E(s.TEXTURE_CUBE_MAP),ie.__version=Z.version,z.onUpdate&&z.onUpdate(z)}ae.__version=z.version})(j,L,U):t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+U)},this.rebindTextures=function(L,U,j){let ae=n.get(L);U!==void 0&&X(ae.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&k(L)},this.setupRenderTarget=function(L){let U=L.texture,j=n.get(L),ae=n.get(U);L.addEventListener("dispose",T),L.isWebGLMultipleRenderTargets!==!0&&(ae.__webglTexture===void 0&&(ae.__webglTexture=s.createTexture()),ae.__version=U.version,o.memory.textures++);let z=L.isWebGLCubeRenderTarget===!0,ce=L.isWebGLMultipleRenderTargets===!0,Y=f(L)||c;if(z){j.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(c&&U.mipmaps&&U.mipmaps.length>0){j.__webglFramebuffer[Z]=[];for(let ie=0;ie<U.mipmaps.length;ie++)j.__webglFramebuffer[Z][ie]=s.createFramebuffer()}else j.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(c&&U.mipmaps&&U.mipmaps.length>0){j.__webglFramebuffer=[];for(let Z=0;Z<U.mipmaps.length;Z++)j.__webglFramebuffer[Z]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(ce)if(i.drawBuffers){let Z=L.texture;for(let ie=0,me=Z.length;ie<me;ie++){let re=n.get(Z[ie]);re.__webglTexture===void 0&&(re.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(c&&L.samples>0&&$(L)===!1){let Z=ce?U:[U];j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ie=0;ie<Z.length;ie++){let me=Z[ie];j.__webglColorRenderbuffer[ie]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[ie]);let re=r.convert(me.format,me.colorSpace),I=r.convert(me.type),ue=x(me.internalFormat,re,I,me.colorSpace,L.isXRRenderTarget===!0),te=V(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,te,ue,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ie,s.RENDERBUFFER,j.__webglColorRenderbuffer[ie])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),F(j.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(z){t.bindTexture(s.TEXTURE_CUBE_MAP,ae.__webglTexture),H(s.TEXTURE_CUBE_MAP,U,Y);for(let Z=0;Z<6;Z++)if(c&&U.mipmaps&&U.mipmaps.length>0)for(let ie=0;ie<U.mipmaps.length;ie++)X(j.__webglFramebuffer[Z][ie],L,U,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ie);else X(j.__webglFramebuffer[Z],L,U,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);_(U,Y)&&E(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ce){let Z=L.texture;for(let ie=0,me=Z.length;ie<me;ie++){let re=Z[ie],I=n.get(re);t.bindTexture(s.TEXTURE_2D,I.__webglTexture),H(s.TEXTURE_2D,re,Y),X(j.__webglFramebuffer,L,re,s.COLOR_ATTACHMENT0+ie,s.TEXTURE_2D,0),_(re,Y)&&E(s.TEXTURE_2D)}t.unbindTexture()}else{let Z=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(c?Z=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Z,ae.__webglTexture),H(Z,U,Y),c&&U.mipmaps&&U.mipmaps.length>0)for(let ie=0;ie<U.mipmaps.length;ie++)X(j.__webglFramebuffer[ie],L,U,s.COLOR_ATTACHMENT0,Z,ie);else X(j.__webglFramebuffer,L,U,s.COLOR_ATTACHMENT0,Z,0);_(U,Y)&&E(Z),t.unbindTexture()}L.depthBuffer&&k(L)},this.updateRenderTargetMipmap=function(L){let U=f(L)||c,j=L.isWebGLMultipleRenderTargets===!0?L.texture:[L.texture];for(let ae=0,z=j.length;ae<z;ae++){let ce=j[ae];if(_(ce,U)){let Y=L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Z=n.get(ce).__webglTexture;t.bindTexture(Y,Z),E(Y),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(L){if(c&&L.samples>0&&$(L)===!1){let U=L.isWebGLMultipleRenderTargets?L.texture:[L.texture],j=L.width,ae=L.height,z=s.COLOR_BUFFER_BIT,ce=[],Y=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=n.get(L),ie=L.isWebGLMultipleRenderTargets===!0;if(ie)for(let me=0;me<U.length;me++)t.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Z.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Z.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Z.__webglFramebuffer);for(let me=0;me<U.length;me++){ce.push(s.COLOR_ATTACHMENT0+me),L.depthBuffer&&ce.push(Y);let re=Z.__ignoreDepthValues!==void 0&&Z.__ignoreDepthValues;if(re===!1&&(L.depthBuffer&&(z|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&(z|=s.STENCIL_BUFFER_BIT)),ie&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Z.__webglColorRenderbuffer[me]),re===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Y]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Y])),ie){let I=n.get(U[me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,I,0)}s.blitFramebuffer(0,0,j,ae,0,0,j,ae,z,s.NEAREST),a&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ce)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ie)for(let me=0;me<U.length;me++){t.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,Z.__webglColorRenderbuffer[me]);let re=n.get(U[me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Z.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,re,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Z.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=k,this.setupFrameBufferTexture=X,this.useMultisampledRTT=$}function Up(s,e,t){let n=t.isWebGL2;return{convert:function(i,r=""){let o,c=ft.getTransfer(r);if(i===Bi)return s.UNSIGNED_BYTE;if(i===Jh)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Kh)return s.UNSIGNED_SHORT_5_5_5_1;if(i===1010)return s.BYTE;if(i===1011)return s.SHORT;if(i===Qc)return s.UNSIGNED_SHORT;if(i===Zh)return s.INT;if(i===hi)return s.UNSIGNED_INT;if(i===di)return s.FLOAT;if(i===dr)return n?s.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(i===1021)return s.ALPHA;if(i===Gn)return s.RGBA;if(i===1024)return s.LUMINANCE;if(i===1025)return s.LUMINANCE_ALPHA;if(i===Oi)return s.DEPTH_COMPONENT;if(i===Ss)return s.DEPTH_STENCIL;if(i===nc)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(i===1028)return s.RED;if(i===ed)return s.RED_INTEGER;if(i===1030)return s.RG;if(i===td)return s.RG_INTEGER;if(i===nd)return s.RGBA_INTEGER;if(i===pa||i===fa||i===ma||i===ga)if(c===Et){if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o===null)return null;if(i===pa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ma)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ga)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(o=e.get("WEBGL_compressed_texture_s3tc"),o===null)return null;if(i===pa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fa)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ma)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ga)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(i===pl||i===fl||i===ml||i===gl){if(o=e.get("WEBGL_compressed_texture_pvrtc"),o===null)return null;if(i===pl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ml)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(i===id)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(i===yl||i===El){if(o=e.get("WEBGL_compressed_texture_etc"),o===null)return null;if(i===yl)return c===Et?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===El)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}if(i===vl||i===xl||i===_l||i===Ml||i===wl||i===bl||i===Tl||i===Sl||i===Rl||i===Al||i===Cl||i===Pl||i===Hl||i===Ll){if(o=e.get("WEBGL_compressed_texture_astc"),o===null)return null;if(i===vl)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xl)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_l)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ml)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wl)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bl)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Tl)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sl)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rl)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Al)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Cl)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pl)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hl)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ll)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}if(i===ya||i===Il||i===Dl){if(o=e.get("EXT_texture_compression_bptc"),o===null)return null;if(i===ya)return c===Et?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Il)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(i===36283||i===Ul||i===Gl||i===Nl){if(o=e.get("EXT_texture_compression_rgtc"),o===null)return null;if(i===ya)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Ul)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return i===ki?n?s.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[i]!==void 0?s[i]:null}}}var yc=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},we=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gp={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,c=this._targetRay,h=this._grip,a=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(a&&e.hand){o=!0;for(let y of e.hand.values()){let f=t.getJointPose(y,n),_=this._getHandJoint(a,y);f!==null&&(_.matrix.fromArray(f.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=f.radius),_.visible=f!==null}let l=a.joints["index-finger-tip"],d=a.joints["thumb-tip"],u=l.position.distanceTo(d.position),p=.02,m=.005;a.inputState.pinching&&u>p+m?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!a.inputState.pinching&&u<=p-m&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));c!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(c.matrix.fromArray(i.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,i.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(i.linearVelocity)):c.hasLinearVelocity=!1,i.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(i.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Gp)))}return c!==null&&(c.visible=i!==null),h!==null&&(h.visible=r!==null),a!==null&&(a.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new we;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ec=class extends On{constructor(e,t){super();let n=this,i=null,r=1,o=null,c="local-floor",h=1,a=null,l=null,d=null,u=null,p=null,m=null,y=t.getContextAttributes(),f=null,_=null,E=[],x=[],w=new Ee,v=null,g=new Vt;g.layers.enable(1),g.viewport=new gt;let T=new Vt;T.layers.enable(2),T.viewport=new gt;let R=[g,T],C=new yc;C.layers.enable(1),C.layers.enable(2);let A=null,G=null;function M(V){let $=x.indexOf(V.inputSource);if($===-1)return;let de=E[$];de!==void 0&&(de.update(V.inputSource,V.frame,a||o),de.dispatchEvent({type:V.type,data:V.inputSource}))}function P(){i.removeEventListener("select",M),i.removeEventListener("selectstart",M),i.removeEventListener("selectend",M),i.removeEventListener("squeeze",M),i.removeEventListener("squeezestart",M),i.removeEventListener("squeezeend",M),i.removeEventListener("end",P),i.removeEventListener("inputsourceschange",H);for(let V=0;V<E.length;V++){let $=x[V];$!==null&&(x[V]=null,E[V].disconnect($))}A=null,G=null,e.setRenderTarget(f),p=null,u=null,d=null,i=null,_=null,k.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}function H(V){for(let $=0;$<V.removed.length;$++){let de=V.removed[$],L=x.indexOf(de);L>=0&&(x[L]=null,E[L].disconnect(de))}for(let $=0;$<V.added.length;$++){let de=V.added[$],L=x.indexOf(de);if(L===-1){for(let j=0;j<E.length;j++){if(j>=x.length){x.push(de),L=j;break}if(x[j]===null){x[j]=de,L=j;break}}if(L===-1)break}let U=E[L];U&&U.connect(de)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let $=E[V];return $===void 0&&($=new ar,E[V]=$),$.getTargetRaySpace()},this.getControllerGrip=function(V){let $=E[V];return $===void 0&&($=new ar,E[V]=$),$.getGripSpace()},this.getHand=function(V){let $=E[V];return $===void 0&&($=new ar,E[V]=$),$.getHandSpace()},this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){c=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||o},this.setReferenceSpace=function(V){a=V},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(f=e.getRenderTarget(),i.addEventListener("select",M),i.addEventListener("selectstart",M),i.addEventListener("selectend",M),i.addEventListener("squeeze",M),i.addEventListener("squeezestart",M),i.addEventListener("squeezeend",M),i.addEventListener("end",P),i.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(w),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let $={antialias:i.renderState.layers!==void 0||y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,$),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Qn(p.framebufferWidth,p.framebufferHeight,{format:Gn,type:Bi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let $=null,de=null,L=null;y.depth&&(L=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=y.stencil?Ss:Oi,de=y.stencil?ki:hi);let U={colorFormat:t.RGBA8,depthFormat:L,scaleFactor:r};d=new XRWebGLBinding(i,t),u=d.createProjectionLayer(U),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Qn(u.textureWidth,u.textureHeight,{format:Gn,type:Bi,depthTexture:new Po(u.textureWidth,u.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0}),e.properties.get(_).__ignoreDepthValues=u.ignoreDepthValues}_.isXRRenderTarget=!0,this.setFoveation(h),a=null,o=await i.requestReferenceSpace(c),k.setContext(i),k.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};let N=new D,W=new D;function X(V,$){$===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices($.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;C.near=T.near=g.near=V.near,C.far=T.far=g.far=V.far,A===C.near&&G===C.far||(i.updateRenderState({depthNear:C.near,depthFar:C.far}),A=C.near,G=C.far);let $=V.parent,de=C.cameras;X(C,$);for(let L=0;L<de.length;L++)X(de[L],$);de.length===2?(function(L,U,j){N.setFromMatrixPosition(U.matrixWorld),W.setFromMatrixPosition(j.matrixWorld);let ae=N.distanceTo(W),z=U.projectionMatrix.elements,ce=j.projectionMatrix.elements,Y=z[14]/(z[10]-1),Z=z[14]/(z[10]+1),ie=(z[9]+1)/z[5],me=(z[9]-1)/z[5],re=(z[8]-1)/z[0],I=(ce[8]+1)/ce[0],ue=Y*re,te=Y*I,se=ae/(-re+I),ge=se*-re;U.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(ge),L.translateZ(se),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert();let Se=Y+se,Ae=Z+se,Ie=ue-ge,je=te+(ae-ge),Ue=ie*Z/Ae*Se,K=me*Z/Ae*Se;L.projectionMatrix.makePerspective(Ie,je,Ue,K,Se,Ae),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()})(C,g,T):C.projectionMatrix.copy(g.projectionMatrix),(function(L,U,j){j===null?L.matrix.copy(U.matrixWorld):(L.matrix.copy(j.matrixWorld),L.matrix.invert(),L.matrix.multiply(U.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(U.projectionMatrix),L.projectionMatrixInverse.copy(U.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=2*ur*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)})(V,C,$)},this.getCamera=function(){return C},this.getFoveation=function(){if(u!==null||p!==null)return h},this.setFoveation=function(V){h=V,u!==null&&(u.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)};let F=null,k=new cd;k.setAnimationLoop((function(V,$){if(l=$.getViewerPose(a||o),m=$,l!==null){let de=l.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let L=!1;de.length!==C.cameras.length&&(C.cameras.length=0,L=!0);for(let U=0;U<de.length;U++){let j=de[U],ae=null;if(p!==null)ae=p.getViewport(j);else{let ce=d.getViewSubImage(u,j);ae=ce.viewport,U===0&&(e.setRenderTargetTextures(_,ce.colorTexture,u.ignoreDepthValues?void 0:ce.depthStencilTexture),e.setRenderTarget(_))}let z=R[U];z===void 0&&(z=new Vt,z.layers.enable(U),z.viewport=new gt,R[U]=z),z.matrix.fromArray(j.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(j.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(ae.x,ae.y,ae.width,ae.height),U===0&&(C.matrix.copy(z.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),L===!0&&C.cameras.push(z)}}for(let de=0;de<E.length;de++){let L=x[de],U=E[de];L!==null&&U!==void 0&&U.update(L,$,a||o)}F&&F(V,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),m=null})),this.setAnimationLoop=function(V){F=V},this.dispose=function(){}}};function Np(s,e){function t(i,r){i.matrixAutoUpdate===!0&&i.updateMatrix(),r.value.copy(i.matrix)}function n(i,r){i.opacity.value=r.opacity,r.color&&i.diffuse.value.copy(r.color),r.emissive&&i.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(i.map.value=r.map,t(r.map,i.mapTransform)),r.alphaMap&&(i.alphaMap.value=r.alphaMap,t(r.alphaMap,i.alphaMapTransform)),r.bumpMap&&(i.bumpMap.value=r.bumpMap,t(r.bumpMap,i.bumpMapTransform),i.bumpScale.value=r.bumpScale,r.side===nn&&(i.bumpScale.value*=-1)),r.normalMap&&(i.normalMap.value=r.normalMap,t(r.normalMap,i.normalMapTransform),i.normalScale.value.copy(r.normalScale),r.side===nn&&i.normalScale.value.negate()),r.displacementMap&&(i.displacementMap.value=r.displacementMap,t(r.displacementMap,i.displacementMapTransform),i.displacementScale.value=r.displacementScale,i.displacementBias.value=r.displacementBias),r.emissiveMap&&(i.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,i.emissiveMapTransform)),r.specularMap&&(i.specularMap.value=r.specularMap,t(r.specularMap,i.specularMapTransform)),r.alphaTest>0&&(i.alphaTest.value=r.alphaTest);let o=e.get(r).envMap;if(o&&(i.envMap.value=o,i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=r.reflectivity,i.ior.value=r.ior,i.refractionRatio.value=r.refractionRatio),r.lightMap){i.lightMap.value=r.lightMap;let c=s._useLegacyLights===!0?Math.PI:1;i.lightMapIntensity.value=r.lightMapIntensity*c,t(r.lightMap,i.lightMapTransform)}r.aoMap&&(i.aoMap.value=r.aoMap,i.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,r){r.color.getRGB(i.fogColor.value,ad(s)),r.isFog?(i.fogNear.value=r.near,i.fogFar.value=r.far):r.isFogExp2&&(i.fogDensity.value=r.density)},refreshMaterialUniforms:function(i,r,o,c,h){r.isMeshBasicMaterial||r.isMeshLambertMaterial?n(i,r):r.isMeshToonMaterial?(n(i,r),(function(a,l){l.gradientMap&&(a.gradientMap.value=l.gradientMap)})(i,r)):r.isMeshPhongMaterial?(n(i,r),(function(a,l){a.specular.value.copy(l.specular),a.shininess.value=Math.max(l.shininess,1e-4)})(i,r)):r.isMeshStandardMaterial?(n(i,r),(function(a,l){a.metalness.value=l.metalness,l.metalnessMap&&(a.metalnessMap.value=l.metalnessMap,t(l.metalnessMap,a.metalnessMapTransform)),a.roughness.value=l.roughness,l.roughnessMap&&(a.roughnessMap.value=l.roughnessMap,t(l.roughnessMap,a.roughnessMapTransform)),e.get(l).envMap&&(a.envMapIntensity.value=l.envMapIntensity)})(i,r),r.isMeshPhysicalMaterial&&(function(a,l,d){a.ior.value=l.ior,l.sheen>0&&(a.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),a.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(a.sheenColorMap.value=l.sheenColorMap,t(l.sheenColorMap,a.sheenColorMapTransform)),l.sheenRoughnessMap&&(a.sheenRoughnessMap.value=l.sheenRoughnessMap,t(l.sheenRoughnessMap,a.sheenRoughnessMapTransform))),l.clearcoat>0&&(a.clearcoat.value=l.clearcoat,a.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(a.clearcoatMap.value=l.clearcoatMap,t(l.clearcoatMap,a.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(a.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,t(l.clearcoatRoughnessMap,a.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(a.clearcoatNormalMap.value=l.clearcoatNormalMap,t(l.clearcoatNormalMap,a.clearcoatNormalMapTransform),a.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===nn&&a.clearcoatNormalScale.value.negate())),l.iridescence>0&&(a.iridescence.value=l.iridescence,a.iridescenceIOR.value=l.iridescenceIOR,a.iridescenceThicknessMinimum.value=l.iridescenceThicknessRange[0],a.iridescenceThicknessMaximum.value=l.iridescenceThicknessRange[1],l.iridescenceMap&&(a.iridescenceMap.value=l.iridescenceMap,t(l.iridescenceMap,a.iridescenceMapTransform)),l.iridescenceThicknessMap&&(a.iridescenceThicknessMap.value=l.iridescenceThicknessMap,t(l.iridescenceThicknessMap,a.iridescenceThicknessMapTransform))),l.transmission>0&&(a.transmission.value=l.transmission,a.transmissionSamplerMap.value=d.texture,a.transmissionSamplerSize.value.set(d.width,d.height),l.transmissionMap&&(a.transmissionMap.value=l.transmissionMap,t(l.transmissionMap,a.transmissionMapTransform)),a.thickness.value=l.thickness,l.thicknessMap&&(a.thicknessMap.value=l.thicknessMap,t(l.thicknessMap,a.thicknessMapTransform)),a.attenuationDistance.value=l.attenuationDistance,a.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(a.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(a.anisotropyMap.value=l.anisotropyMap,t(l.anisotropyMap,a.anisotropyMapTransform))),a.specularIntensity.value=l.specularIntensity,a.specularColor.value.copy(l.specularColor),l.specularColorMap&&(a.specularColorMap.value=l.specularColorMap,t(l.specularColorMap,a.specularColorMapTransform)),l.specularIntensityMap&&(a.specularIntensityMap.value=l.specularIntensityMap,t(l.specularIntensityMap,a.specularIntensityMapTransform))})(i,r,h)):r.isMeshMatcapMaterial?(n(i,r),(function(a,l){l.matcap&&(a.matcap.value=l.matcap)})(i,r)):r.isMeshDepthMaterial?n(i,r):r.isMeshDistanceMaterial?(n(i,r),(function(a,l){let d=e.get(l).light;a.referencePosition.value.setFromMatrixPosition(d.matrixWorld),a.nearDistance.value=d.shadow.camera.near,a.farDistance.value=d.shadow.camera.far})(i,r)):r.isMeshNormalMaterial?n(i,r):r.isLineBasicMaterial?((function(a,l){a.diffuse.value.copy(l.color),a.opacity.value=l.opacity,l.map&&(a.map.value=l.map,t(l.map,a.mapTransform))})(i,r),r.isLineDashedMaterial&&(function(a,l){a.dashSize.value=l.dashSize,a.totalSize.value=l.dashSize+l.gapSize,a.scale.value=l.scale})(i,r)):r.isPointsMaterial?(function(a,l,d,u){a.diffuse.value.copy(l.color),a.opacity.value=l.opacity,a.size.value=l.size*d,a.scale.value=.5*u,l.map&&(a.map.value=l.map,t(l.map,a.uvTransform)),l.alphaMap&&(a.alphaMap.value=l.alphaMap,t(l.alphaMap,a.alphaMapTransform)),l.alphaTest>0&&(a.alphaTest.value=l.alphaTest)})(i,r,o,c):r.isSpriteMaterial?(function(a,l){a.diffuse.value.copy(l.color),a.opacity.value=l.opacity,a.rotation.value=l.rotation,l.map&&(a.map.value=l.map,t(l.map,a.mapTransform)),l.alphaMap&&(a.alphaMap.value=l.alphaMap,t(l.alphaMap,a.alphaMapTransform)),l.alphaTest>0&&(a.alphaTest.value=l.alphaTest)})(i,r):r.isShadowMaterial?(i.color.value.copy(r.color),i.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function Bp(s,e,t,n){let i={},r={},o=[],c=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function h(d,u,p,m){let y=d.value,f=u+"_"+p;if(m[f]===void 0)return m[f]=typeof y=="number"||typeof y=="boolean"?y:y.clone(),!0;{let _=m[f];if(typeof y=="number"||typeof y=="boolean"){if(_!==y)return m[f]=y,!0}else if(_.equals(y)===!1)return _.copy(y),!0}return!1}function a(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function l(d){let u=d.target;u.removeEventListener("dispose",l);let p=o.indexOf(u.__bindingPointIndex);o.splice(p,1),s.deleteBuffer(i[u.id]),delete i[u.id],delete r[u.id]}return{bind:function(d,u){let p=u.program;n.uniformBlockBinding(d,p)},update:function(d,u){let p=i[d.id];p===void 0&&((function(f){let _=f.uniforms,E=0,x=16;for(let v=0,g=_.length;v<g;v++){let T=Array.isArray(_[v])?_[v]:[_[v]];for(let R=0,C=T.length;R<C;R++){let A=T[R],G=Array.isArray(A.value)?A.value:[A.value];for(let M=0,P=G.length;M<P;M++){let H=a(G[M]),N=E%x;N!==0&&x-N<H.boundary&&(E+=x-N),A.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=E,E+=H.storage}}}let w=E%x;w>0&&(E+=x-w),f.__size=E,f.__cache={}})(d),p=(function(f){let _=(function(){for(let v=0;v<c;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=_;let E=s.createBuffer(),x=f.__size,w=f.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,x,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,E),E})(d),i[d.id]=p,d.addEventListener("dispose",l));let m=u.program;n.updateUBOMapping(d,m);let y=e.render.frame;r[d.id]!==y&&((function(f){let _=i[f.id],E=f.uniforms,x=f.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let w=0,v=E.length;w<v;w++){let g=Array.isArray(E[w])?E[w]:[E[w]];for(let T=0,R=g.length;T<R;T++){let C=g[T];if(h(C,w,T,x)===!0){let A=C.__offset,G=Array.isArray(C.value)?C.value:[C.value],M=0;for(let P=0;P<G.length;P++){let H=G[P],N=a(H);typeof H=="number"||typeof H=="boolean"?(C.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,A+M,C.__data)):H.isMatrix3?(C.__data[0]=H.elements[0],C.__data[1]=H.elements[1],C.__data[2]=H.elements[2],C.__data[3]=0,C.__data[4]=H.elements[3],C.__data[5]=H.elements[4],C.__data[6]=H.elements[5],C.__data[7]=0,C.__data[8]=H.elements[6],C.__data[9]=H.elements[7],C.__data[10]=H.elements[8],C.__data[11]=0):(H.toArray(C.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,A,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)})(d),r[d.id]=y)},dispose:function(){for(let d in i)s.deleteBuffer(i[d]);o=[],i={},r={}}}}var zi=class{constructor(e={}){let{canvas:t=$d(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:a=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:d=!1}=e,u;this.isWebGLRenderer=!0,u=n!==null?n.getContextAttributes().alpha:o;let p=new Uint32Array(4),m=new Int32Array(4),y=null,f=null,_=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wt,this._useLegacyLights=!1,this.toneMapping=pi,this.toneMappingExposure=1;let x=this,w=!1,v=0,g=0,T=null,R=-1,C=null,A=new gt,G=new gt,M=null,P=new Te(0),H=0,N=t.width,W=t.height,X=1,F=null,k=null,V=new gt(0,0,N,W),$=new gt(0,0,N,W),de=!1,L=new Cs,U=!1,j=!1,ae=null,z=new Qe,ce=new Ee,Y=new D,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ie(){return T===null?X:1}let me,re,I,ue,te,se,ge,Se,Ae,Ie,je,Ue,K,ve,De,ye,Me,be,xt,dt,q,Ce,Oe,We,oe=n;function st(S,B){for(let J=0;J<S.length;J++){let pe=S[J],fe=t.getContext(pe,B);if(fe!==null)return fe}return null}try{let S={alpha:!0,depth:i,stencil:r,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:a,powerPreference:l,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",ln,!1),t.addEventListener("webglcontextrestored",on,!1),t.addEventListener("webglcontextcreationerror",Ht,!1),oe===null){let B=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&B.shift(),oe=st(B,S),oe===null)throw st(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&oe instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),oe.getShaderPrecisionFormat===void 0&&(oe.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}function ot(){me=new vu(oe),re=new mu(oe,me,e),me.init(re),Ce=new Up(oe,me,re),I=new Ip(oe,me,re),ue=new Mu(oe),te=new bp,se=new Dp(oe,me,I,te,re,Ce,ue),ge=new yu(x),Se=new Eu(x),Ae=new du(oe,re),Oe=new pu(oe,me,Ae,re),Ie=new xu(oe,Ae,ue,Oe),je=new Su(oe,Ie,Ae,ue),xt=new Tu(oe,re,se),ye=new gu(te),Ue=new wp(x,ge,Se,me,re,Oe,ye),K=new Np(x,te),ve=new Sp,De=new Hp(me,re),be=new uu(x,ge,Se,I,je,u,h),Me=new Lp(x,je,re),We=new Bp(oe,ue,re,I),dt=new fu(oe,me,ue,re),q=new _u(oe,me,ue,re),ue.programs=Ue.programs,x.capabilities=re,x.extensions=me,x.properties=te,x.renderLists=ve,x.shadowMap=Me,x.state=I,x.info=ue}ot();let mt=new Ec(x,oe);function ln(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function on(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let S=ue.autoReset,B=Me.enabled,J=Me.autoUpdate,pe=Me.needsUpdate,fe=Me.type;ot(),ue.autoReset=S,Me.enabled=B,Me.autoUpdate=J,Me.needsUpdate=pe,Me.type=fe}function Ht(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Lt(S){let B=S.target;B.removeEventListener("dispose",Lt),(function(J){(function(pe){let fe=te.get(pe).programs;fe!==void 0&&(fe.forEach((function(xe){Ue.releaseProgram(xe)})),pe.isShaderMaterial&&Ue.releaseShaderCache(pe))})(J),te.remove(J)})(B)}function Wn(S,B,J){S.transparent===!0&&S.side===2&&S.forceSinglePass===!1?(S.side=nn,S.needsUpdate=!0,Ri(S,B,J),S.side=mi,S.needsUpdate=!0,Ri(S,B,J),S.side=2):Ri(S,B,J)}this.xr=mt,this.getContext=function(){return oe},this.getContextAttributes=function(){return oe.getContextAttributes()},this.forceContextLoss=function(){let S=me.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=me.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(S){S!==void 0&&(X=S,this.setSize(N,W,!1))},this.getSize=function(S){return S.set(N,W)},this.setSize=function(S,B,J=!0){mt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(N=S,W=B,t.width=Math.floor(S*X),t.height=Math.floor(B*X),J===!0&&(t.style.width=S+"px",t.style.height=B+"px"),this.setViewport(0,0,S,B))},this.getDrawingBufferSize=function(S){return S.set(N*X,W*X).floor()},this.setDrawingBufferSize=function(S,B,J){N=S,W=B,X=J,t.width=Math.floor(S*J),t.height=Math.floor(B*J),this.setViewport(0,0,S,B)},this.getCurrentViewport=function(S){return S.copy(A)},this.getViewport=function(S){return S.copy(V)},this.setViewport=function(S,B,J,pe){S.isVector4?V.set(S.x,S.y,S.z,S.w):V.set(S,B,J,pe),I.viewport(A.copy(V).multiplyScalar(X).floor())},this.getScissor=function(S){return S.copy($)},this.setScissor=function(S,B,J,pe){S.isVector4?$.set(S.x,S.y,S.z,S.w):$.set(S,B,J,pe),I.scissor(G.copy($).multiplyScalar(X).floor())},this.getScissorTest=function(){return de},this.setScissorTest=function(S){I.setScissorTest(de=S)},this.setOpaqueSort=function(S){F=S},this.setTransparentSort=function(S){k=S},this.getClearColor=function(S){return S.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor.apply(be,arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha.apply(be,arguments)},this.clear=function(S=!0,B=!0,J=!0){let pe=0;if(S){let fe=!1;if(T!==null){let xe=T.texture.format;fe=xe===nd||xe===td||xe===ed}if(fe){let xe=T.texture.type,He=xe===Bi||xe===hi||xe===Qc||xe===ki||xe===Jh||xe===Kh,Le=be.getClearColor(),ke=be.getClearAlpha(),Ne=Le.r,Fe=Le.g,Ge=Le.b;He?(p[0]=Ne,p[1]=Fe,p[2]=Ge,p[3]=ke,oe.clearBufferuiv(oe.COLOR,0,p)):(m[0]=Ne,m[1]=Fe,m[2]=Ge,m[3]=ke,oe.clearBufferiv(oe.COLOR,0,m))}else pe|=oe.COLOR_BUFFER_BIT}B&&(pe|=oe.DEPTH_BUFFER_BIT),J&&(pe|=oe.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),oe.clear(pe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ln,!1),t.removeEventListener("webglcontextrestored",on,!1),t.removeEventListener("webglcontextcreationerror",Ht,!1),ve.dispose(),De.dispose(),te.dispose(),ge.dispose(),Se.dispose(),je.dispose(),Oe.dispose(),We.dispose(),Ue.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",xn),mt.removeEventListener("sessionend",Hn),ae&&(ae.dispose(),ae=null),Ln.stop()},this.renderBufferDirect=function(S,B,J,pe,fe,xe){B===null&&(B=Z);let He=fe.isMesh&&fe.matrixWorld.determinant()<0,Le=(function(ut,jt,Ft,tt,ze){jt.isScene!==!0&&(jt=Z),se.resetTextureUnits();let Ke=jt.fog,In=tt.isMeshStandardMaterial?jt.environment:null,Pd=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Kn,Ar=(tt.isMeshStandardMaterial?Se:ge).get(tt.envMap||In),Hd=tt.vertexColors===!0&&!!Ft.attributes.color&&Ft.attributes.color.itemSize===4,Ld=!!Ft.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Id=!!Ft.morphAttributes.position,Dd=!!Ft.morphAttributes.normal,Ud=!!Ft.morphAttributes.color,cl=pi;tt.toneMapped&&(T!==null&&T.isXRRenderTarget!==!0||(cl=x.toneMapping));let ll=Ft.morphAttributes.position||Ft.morphAttributes.normal||Ft.morphAttributes.color,Gd=ll!==void 0?ll.length:0,rt=te.get(tt),Nd=f.state.lights;if(U===!0&&(j===!0||ut!==C)){let gn=ut===C&&tt.id===R;ye.setState(tt,ut,gn)}let _n=!1;tt.version===rt.__version?rt.needsLights&&rt.lightsStateVersion!==Nd.state.version||rt.outputColorSpace!==Pd||ze.isBatchedMesh&&rt.batching===!1?_n=!0:ze.isBatchedMesh||rt.batching!==!0?ze.isInstancedMesh&&rt.instancing===!1?_n=!0:ze.isInstancedMesh||rt.instancing!==!0?ze.isSkinnedMesh&&rt.skinning===!1?_n=!0:ze.isSkinnedMesh||rt.skinning!==!0?ze.isInstancedMesh&&rt.instancingColor===!0&&ze.instanceColor===null||ze.isInstancedMesh&&rt.instancingColor===!1&&ze.instanceColor!==null||rt.envMap!==Ar||tt.fog===!0&&rt.fog!==Ke?_n=!0:rt.numClippingPlanes===void 0||rt.numClippingPlanes===ye.numPlanes&&rt.numIntersection===ye.numIntersection?(rt.vertexAlphas!==Hd||rt.vertexTangents!==Ld||rt.morphTargets!==Id||rt.morphNormals!==Dd||rt.morphColors!==Ud||rt.toneMapping!==cl||re.isWebGL2===!0&&rt.morphTargetsCount!==Gd)&&(_n=!0):_n=!0:_n=!0:_n=!0:_n=!0:(_n=!0,rt.__version=tt.version);let Ai=rt.currentProgram;_n===!0&&(Ai=Ri(tt,jt,ze));let hl=!1,$s=!1,la=!1,$t=Ai.getUniforms(),Ci=rt.uniforms;if(I.useProgram(Ai.program)&&(hl=!0,$s=!0,la=!0),tt.id!==R&&(R=tt.id,$s=!0),hl||C!==ut){$t.setValue(oe,"projectionMatrix",ut.projectionMatrix),$t.setValue(oe,"viewMatrix",ut.matrixWorldInverse);let gn=$t.map.cameraPosition;gn!==void 0&&gn.setValue(oe,Y.setFromMatrixPosition(ut.matrixWorld)),re.logarithmicDepthBuffer&&$t.setValue(oe,"logDepthBufFC",2/(Math.log(ut.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&$t.setValue(oe,"isOrthographic",ut.isOrthographicCamera===!0),C!==ut&&(C=ut,$s=!0,la=!0)}if(ze.isSkinnedMesh){$t.setOptional(oe,ze,"bindMatrix"),$t.setOptional(oe,ze,"bindMatrixInverse");let gn=ze.skeleton;gn&&(re.floatVertexTextures?(gn.boneTexture===null&&gn.computeBoneTexture(),$t.setValue(oe,"boneTexture",gn.boneTexture,se)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ze.isBatchedMesh&&($t.setOptional(oe,ze,"batchingTexture"),$t.setValue(oe,"batchingTexture",ze._matricesTexture,se));let ha=Ft.morphAttributes;(ha.position!==void 0||ha.normal!==void 0||ha.color!==void 0&&re.isWebGL2===!0)&&xt.update(ze,Ft,Ai),($s||rt.receiveShadow!==ze.receiveShadow)&&(rt.receiveShadow=ze.receiveShadow,$t.setValue(oe,"receiveShadow",ze.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Ci.envMap.value=Ar,Ci.flipEnvMap.value=Ar.isCubeTexture&&Ar.isRenderTargetTexture===!1?-1:1),$s&&($t.setValue(oe,"toneMappingExposure",x.toneMappingExposure),rt.needsLights&&(Mn=la,(Dn=Ci).ambientLightColor.needsUpdate=Mn,Dn.lightProbe.needsUpdate=Mn,Dn.directionalLights.needsUpdate=Mn,Dn.directionalLightShadows.needsUpdate=Mn,Dn.pointLights.needsUpdate=Mn,Dn.pointLightShadows.needsUpdate=Mn,Dn.spotLights.needsUpdate=Mn,Dn.spotLightShadows.needsUpdate=Mn,Dn.rectAreaLights.needsUpdate=Mn,Dn.hemisphereLights.needsUpdate=Mn),Ke&&tt.fog===!0&&K.refreshFogUniforms(Ci,Ke),K.refreshMaterialUniforms(Ci,tt,X,W,ae),ws.upload(oe,Q(rt),Ci,se));var Dn,Mn;if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(ws.upload(oe,Q(rt),Ci,se),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&$t.setValue(oe,"center",ze.center),$t.setValue(oe,"modelViewMatrix",ze.modelViewMatrix),$t.setValue(oe,"normalMatrix",ze.normalMatrix),$t.setValue(oe,"modelMatrix",ze.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let gn=tt.uniformsGroups;for(let da=0,Bd=gn.length;da<Bd;da++)if(re.isWebGL2){let dl=gn[da];We.update(dl,Ai),We.bind(dl,Ai)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ai})(S,B,J,pe,fe);I.setMaterial(pe,He);let ke=J.index,Ne=1;if(pe.wireframe===!0){if(ke=Ie.getWireframeAttribute(J),ke===void 0)return;Ne=2}let Fe=J.drawRange,Ge=J.attributes.position,Ye=Fe.start*Ne,Ze=(Fe.start+Fe.count)*Ne;xe!==null&&(Ye=Math.max(Ye,xe.start*Ne),Ze=Math.min(Ze,(xe.start+xe.count)*Ne)),ke!==null?(Ye=Math.max(Ye,0),Ze=Math.min(Ze,ke.count)):Ge!=null&&(Ye=Math.max(Ye,0),Ze=Math.min(Ze,Ge.count));let lt=Ze-Ye;if(lt<0||lt===1/0)return;let It;Oe.setup(fe,pe,Le,J,ke);let it=dt;if(ke!==null&&(It=Ae.get(ke),it=q,it.setIndex(It)),fe.isMesh)pe.wireframe===!0?(I.setLineWidth(pe.wireframeLinewidth*ie()),it.setMode(oe.LINES)):it.setMode(oe.TRIANGLES);else if(fe.isLine){let ut=pe.linewidth;ut===void 0&&(ut=1),I.setLineWidth(ut*ie()),fe.isLineSegments?it.setMode(oe.LINES):fe.isLineLoop?it.setMode(oe.LINE_LOOP):it.setMode(oe.LINE_STRIP)}else fe.isPoints?it.setMode(oe.POINTS):fe.isSprite&&it.setMode(oe.TRIANGLES);if(fe.isBatchedMesh)it.renderMultiDraw(fe._multiDrawStarts,fe._multiDrawCounts,fe._multiDrawCount);else if(fe.isInstancedMesh)it.renderInstances(Ye,lt,fe.count);else if(J.isInstancedBufferGeometry){let ut=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,jt=Math.min(J.instanceCount,ut);it.renderInstances(Ye,lt,jt)}else it.render(Ye,lt)},this.compile=function(S,B,J=null){J===null&&(J=S),f=De.get(J),f.init(),E.push(f),J.traverseVisible((function(fe){fe.isLight&&fe.layers.test(B.layers)&&(f.pushLight(fe),fe.castShadow&&f.pushShadow(fe))})),S!==J&&S.traverseVisible((function(fe){fe.isLight&&fe.layers.test(B.layers)&&(f.pushLight(fe),fe.castShadow&&f.pushShadow(fe))})),f.setupLights(x._useLegacyLights);let pe=new Set;return S.traverse((function(fe){let xe=fe.material;if(xe)if(Array.isArray(xe))for(let He=0;He<xe.length;He++){let Le=xe[He];Wn(Le,J,fe),pe.add(Le)}else Wn(xe,J,fe),pe.add(xe)})),E.pop(),f=null,pe},this.compileAsync=function(S,B,J=null){let pe=this.compile(S,B,J);return new Promise((fe=>{function xe(){pe.forEach((function(He){te.get(He).currentProgram.isReady()&&pe.delete(He)})),pe.size!==0?setTimeout(xe,10):fe(S)}me.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)}))};let mn=null;function xn(){Ln.stop()}function Hn(){Ln.start()}let Ln=new cd;function Xs(S,B,J,pe){if(S.visible===!1)return;if(S.layers.test(B.layers)){if(S.isGroup)J=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(B);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||L.intersectsSprite(S)){pe&&Y.setFromMatrixPosition(S.matrixWorld).applyMatrix4(z);let xe=je.update(S),He=S.material;He.visible&&y.push(S,xe,He,J,Y.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||L.intersectsObject(S))){let xe=je.update(S),He=S.material;if(pe&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Y.copy(S.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Y.copy(xe.boundingSphere.center)),Y.applyMatrix4(S.matrixWorld).applyMatrix4(z)),Array.isArray(He)){let Le=xe.groups;for(let ke=0,Ne=Le.length;ke<Ne;ke++){let Fe=Le[ke],Ge=He[Fe.materialIndex];Ge&&Ge.visible&&y.push(S,xe,Ge,J,Y.z,Fe)}}else He.visible&&y.push(S,xe,He,J,Y.z,null)}}let fe=S.children;for(let xe=0,He=fe.length;xe<He;xe++)Xs(fe[xe],B,J,pe)}function Ki(S,B,J,pe){let fe=S.opaque,xe=S.transmissive,He=S.transparent;f.setupLightsView(J),U===!0&&ye.setGlobalState(x.clippingPlanes,J),xe.length>0&&(function(Le,ke,Ne,Fe){if((Ne.isScene===!0?Ne.overrideMaterial:null)!==null)return;let Ye=re.isWebGL2;ae===null&&(ae=new Qn(1,1,{generateMipmaps:!0,type:me.has("EXT_color_buffer_half_float")?dr:Bi,minFilter:uo,samples:Ye?4:0})),x.getDrawingBufferSize(ce),Ye?ae.setSize(ce.x,ce.y):ae.setSize(vo(ce.x),vo(ce.y));let Ze=x.getRenderTarget();x.setRenderTarget(ae),x.getClearColor(P),H=x.getClearAlpha(),H<1&&x.setClearColor(16777215,.5),x.clear();let lt=x.toneMapping;x.toneMapping=pi,Si(Le,Ne,Fe),se.updateMultisampleRenderTarget(ae),se.updateRenderTargetMipmap(ae);let It=!1;for(let it=0,ut=ke.length;it<ut;it++){let jt=ke[it],Ft=jt.object,tt=jt.geometry,ze=jt.material,Ke=jt.group;if(ze.side===2&&Ft.layers.test(Fe.layers)){let In=ze.side;ze.side=nn,ze.needsUpdate=!0,js(Ft,Ne,Fe,tt,ze,Ke),ze.side=In,ze.needsUpdate=!0,It=!0}}It===!0&&(se.updateMultisampleRenderTarget(ae),se.updateRenderTargetMipmap(ae)),x.setRenderTarget(Ze),x.setClearColor(P,H),x.toneMapping=lt})(fe,xe,B,J),pe&&I.viewport(A.copy(pe)),fe.length>0&&Si(fe,B,J),xe.length>0&&Si(xe,B,J),He.length>0&&Si(He,B,J),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Si(S,B,J){let pe=B.isScene===!0?B.overrideMaterial:null;for(let fe=0,xe=S.length;fe<xe;fe++){let He=S[fe],Le=He.object,ke=He.geometry,Ne=pe===null?He.material:pe,Fe=He.group;Le.layers.test(J.layers)&&js(Le,B,J,ke,Ne,Fe)}}function js(S,B,J,pe,fe,xe){S.onBeforeRender(x,B,J,pe,fe,xe),S.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),fe.onBeforeRender(x,B,J,pe,S,xe),fe.transparent===!0&&fe.side===2&&fe.forceSinglePass===!1?(fe.side=nn,fe.needsUpdate=!0,x.renderBufferDirect(J,B,pe,fe,S,xe),fe.side=mi,fe.needsUpdate=!0,x.renderBufferDirect(J,B,pe,fe,S,xe),fe.side=2):x.renderBufferDirect(J,B,pe,fe,S,xe),S.onAfterRender(x,B,J,pe,fe,xe)}function Ri(S,B,J){B.isScene!==!0&&(B=Z);let pe=te.get(S),fe=f.state.lights,xe=f.state.shadowsArray,He=fe.state.version,Le=Ue.getParameters(S,fe.state,xe,B,J),ke=Ue.getProgramCacheKey(Le),Ne=pe.programs;pe.environment=S.isMeshStandardMaterial?B.environment:null,pe.fog=B.fog,pe.envMap=(S.isMeshStandardMaterial?Se:ge).get(S.envMap||pe.environment),Ne===void 0&&(S.addEventListener("dispose",Lt),Ne=new Map,pe.programs=Ne);let Fe=Ne.get(ke);if(Fe!==void 0){if(pe.currentProgram===Fe&&pe.lightsStateVersion===He)return le(S,Le),Fe}else Le.uniforms=Ue.getUniforms(S),S.onBuild(J,Le,x),S.onBeforeCompile(Le,x),Fe=Ue.acquireProgram(Le,ke),Ne.set(ke,Fe),pe.uniforms=Le.uniforms;let Ge=pe.uniforms;return(S.isShaderMaterial||S.isRawShaderMaterial)&&S.clipping!==!0||(Ge.clippingPlanes=ye.uniform),le(S,Le),pe.needsLights=(function(Ye){return Ye.isMeshLambertMaterial||Ye.isMeshToonMaterial||Ye.isMeshPhongMaterial||Ye.isMeshStandardMaterial||Ye.isShadowMaterial||Ye.isShaderMaterial&&Ye.lights===!0})(S),pe.lightsStateVersion=He,pe.needsLights&&(Ge.ambientLightColor.value=fe.state.ambient,Ge.lightProbe.value=fe.state.probe,Ge.directionalLights.value=fe.state.directional,Ge.directionalLightShadows.value=fe.state.directionalShadow,Ge.spotLights.value=fe.state.spot,Ge.spotLightShadows.value=fe.state.spotShadow,Ge.rectAreaLights.value=fe.state.rectArea,Ge.ltc_1.value=fe.state.rectAreaLTC1,Ge.ltc_2.value=fe.state.rectAreaLTC2,Ge.pointLights.value=fe.state.point,Ge.pointLightShadows.value=fe.state.pointShadow,Ge.hemisphereLights.value=fe.state.hemi,Ge.directionalShadowMap.value=fe.state.directionalShadowMap,Ge.directionalShadowMatrix.value=fe.state.directionalShadowMatrix,Ge.spotShadowMap.value=fe.state.spotShadowMap,Ge.spotLightMatrix.value=fe.state.spotLightMatrix,Ge.spotLightMap.value=fe.state.spotLightMap,Ge.pointShadowMap.value=fe.state.pointShadowMap,Ge.pointShadowMatrix.value=fe.state.pointShadowMatrix),pe.currentProgram=Fe,pe.uniformsList=null,Fe}function Q(S){if(S.uniformsList===null){let B=S.currentProgram.getUniforms();S.uniformsList=ws.seqWithValue(B.seq,S.uniforms)}return S.uniformsList}function le(S,B){let J=te.get(S);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}Ln.setAnimationLoop((function(S){mn&&mn(S)})),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(S){mn=S,mt.setAnimationLoop(S),S===null?Ln.stop():Ln.start()},mt.addEventListener("sessionstart",xn),mt.addEventListener("sessionend",Hn),this.render=function(S,B){if(B!==void 0&&B.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(w===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(B),B=mt.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,B,T),f=De.get(S,E.length),f.init(),E.push(f),z.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),L.setFromProjectionMatrix(z),j=this.localClippingEnabled,U=ye.init(this.clippingPlanes,j),y=ve.get(S,_.length),y.init(),_.push(y),Xs(S,B,0,x.sortObjects),y.finish(),x.sortObjects===!0&&y.sort(F,k),this.info.render.frame++,U===!0&&ye.beginShadows();let J=f.state.shadowsArray;if(Me.render(J,S,B),U===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset(),be.render(y,S),f.setupLights(x._useLegacyLights),B.isArrayCamera){let pe=B.cameras;for(let fe=0,xe=pe.length;fe<xe;fe++){let He=pe[fe];Ki(y,S,He,He.viewport)}}else Ki(y,S,B);T!==null&&(se.updateMultisampleRenderTarget(T),se.updateRenderTargetMipmap(T)),S.isScene===!0&&S.onAfterRender(x,S,B),Oe.resetDefaultState(),R=-1,C=null,E.pop(),f=E.length>0?E[E.length-1]:null,_.pop(),y=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return g},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(S,B,J){te.get(S.texture).__webglTexture=B,te.get(S.depthTexture).__webglTexture=J;let pe=te.get(S);pe.__hasExternalTextures=!0,pe.__hasExternalTextures&&(pe.__autoAllocateDepthBuffer=J===void 0,pe.__autoAllocateDepthBuffer||me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),pe.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,B){let J=te.get(S);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(S,B=0,J=0){T=S,v=B,g=J;let pe=!0,fe=null,xe=!1,He=!1;if(S){let Le=te.get(S);Le.__useDefaultFramebuffer!==void 0?(I.bindFramebuffer(oe.FRAMEBUFFER,null),pe=!1):Le.__webglFramebuffer===void 0?se.setupRenderTarget(S):Le.__hasExternalTextures&&se.rebindTextures(S,te.get(S.texture).__webglTexture,te.get(S.depthTexture).__webglTexture);let ke=S.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(He=!0);let Ne=te.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(fe=Array.isArray(Ne[B])?Ne[B][J]:Ne[B],xe=!0):fe=re.isWebGL2&&S.samples>0&&se.useMultisampledRTT(S)===!1?te.get(S).__webglMultisampledFramebuffer:Array.isArray(Ne)?Ne[J]:Ne,A.copy(S.viewport),G.copy(S.scissor),M=S.scissorTest}else A.copy(V).multiplyScalar(X).floor(),G.copy($).multiplyScalar(X).floor(),M=de;if(I.bindFramebuffer(oe.FRAMEBUFFER,fe)&&re.drawBuffers&&pe&&I.drawBuffers(S,fe),I.viewport(A),I.scissor(G),I.setScissorTest(M),xe){let Le=te.get(S.texture);oe.framebufferTexture2D(oe.FRAMEBUFFER,oe.COLOR_ATTACHMENT0,oe.TEXTURE_CUBE_MAP_POSITIVE_X+B,Le.__webglTexture,J)}else if(He){let Le=te.get(S.texture),ke=B||0;oe.framebufferTextureLayer(oe.FRAMEBUFFER,oe.COLOR_ATTACHMENT0,Le.__webglTexture,J||0,ke)}R=-1},this.readRenderTargetPixels=function(S,B,J,pe,fe,xe,He){if(!S||!S.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=te.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&He!==void 0&&(Le=Le[He]),Le){I.bindFramebuffer(oe.FRAMEBUFFER,Le);try{let ke=S.texture,Ne=ke.format,Fe=ke.type;if(Ne!==Gn&&Ce.convert(Ne)!==oe.getParameter(oe.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Ge=Fe===dr&&(me.has("EXT_color_buffer_half_float")||re.isWebGL2&&me.has("EXT_color_buffer_float"));if(!(Fe===Bi||Ce.convert(Fe)===oe.getParameter(oe.IMPLEMENTATION_COLOR_READ_TYPE)||Fe===di&&(re.isWebGL2||me.has("OES_texture_float")||me.has("WEBGL_color_buffer_float"))||Ge))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");B>=0&&B<=S.width-pe&&J>=0&&J<=S.height-fe&&oe.readPixels(B,J,pe,fe,Ce.convert(Ne),Ce.convert(Fe),xe)}finally{let ke=T!==null?te.get(T).__webglFramebuffer:null;I.bindFramebuffer(oe.FRAMEBUFFER,ke)}}},this.copyFramebufferToTexture=function(S,B,J=0){let pe=Math.pow(2,-J),fe=Math.floor(B.image.width*pe),xe=Math.floor(B.image.height*pe);se.setTexture2D(B,0),oe.copyTexSubImage2D(oe.TEXTURE_2D,J,0,0,S.x,S.y,fe,xe),I.unbindTexture()},this.copyTextureToTexture=function(S,B,J,pe=0){let fe=B.image.width,xe=B.image.height,He=Ce.convert(J.format),Le=Ce.convert(J.type);se.setTexture2D(J,0),oe.pixelStorei(oe.UNPACK_FLIP_Y_WEBGL,J.flipY),oe.pixelStorei(oe.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),oe.pixelStorei(oe.UNPACK_ALIGNMENT,J.unpackAlignment),B.isDataTexture?oe.texSubImage2D(oe.TEXTURE_2D,pe,S.x,S.y,fe,xe,He,Le,B.image.data):B.isCompressedTexture?oe.compressedTexSubImage2D(oe.TEXTURE_2D,pe,S.x,S.y,B.mipmaps[0].width,B.mipmaps[0].height,He,B.mipmaps[0].data):oe.texSubImage2D(oe.TEXTURE_2D,pe,S.x,S.y,He,Le,B.image),pe===0&&J.generateMipmaps&&oe.generateMipmap(oe.TEXTURE_2D),I.unbindTexture()},this.copyTextureToTexture3D=function(S,B,J,pe,fe=0){if(x.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let xe=S.max.x-S.min.x+1,He=S.max.y-S.min.y+1,Le=S.max.z-S.min.z+1,ke=Ce.convert(pe.format),Ne=Ce.convert(pe.type),Fe;if(pe.isData3DTexture)se.setTexture3D(pe,0),Fe=oe.TEXTURE_3D;else{if(!pe.isDataArrayTexture&&!pe.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");se.setTexture2DArray(pe,0),Fe=oe.TEXTURE_2D_ARRAY}oe.pixelStorei(oe.UNPACK_FLIP_Y_WEBGL,pe.flipY),oe.pixelStorei(oe.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pe.premultiplyAlpha),oe.pixelStorei(oe.UNPACK_ALIGNMENT,pe.unpackAlignment);let Ge=oe.getParameter(oe.UNPACK_ROW_LENGTH),Ye=oe.getParameter(oe.UNPACK_IMAGE_HEIGHT),Ze=oe.getParameter(oe.UNPACK_SKIP_PIXELS),lt=oe.getParameter(oe.UNPACK_SKIP_ROWS),It=oe.getParameter(oe.UNPACK_SKIP_IMAGES),it=J.isCompressedTexture?J.mipmaps[fe]:J.image;oe.pixelStorei(oe.UNPACK_ROW_LENGTH,it.width),oe.pixelStorei(oe.UNPACK_IMAGE_HEIGHT,it.height),oe.pixelStorei(oe.UNPACK_SKIP_PIXELS,S.min.x),oe.pixelStorei(oe.UNPACK_SKIP_ROWS,S.min.y),oe.pixelStorei(oe.UNPACK_SKIP_IMAGES,S.min.z),J.isDataTexture||J.isData3DTexture?oe.texSubImage3D(Fe,fe,B.x,B.y,B.z,xe,He,Le,ke,Ne,it.data):J.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),oe.compressedTexSubImage3D(Fe,fe,B.x,B.y,B.z,xe,He,Le,ke,it.data)):oe.texSubImage3D(Fe,fe,B.x,B.y,B.z,xe,He,Le,ke,Ne,it),oe.pixelStorei(oe.UNPACK_ROW_LENGTH,Ge),oe.pixelStorei(oe.UNPACK_IMAGE_HEIGHT,Ye),oe.pixelStorei(oe.UNPACK_SKIP_PIXELS,Ze),oe.pixelStorei(oe.UNPACK_SKIP_ROWS,lt),oe.pixelStorei(oe.UNPACK_SKIP_IMAGES,It),fe===0&&pe.generateMipmaps&&oe.generateMipmap(Fe),I.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?se.setTextureCube(S,0):S.isData3DTexture?se.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?se.setTexture2DArray(S,0):se.setTexture2D(S,0),I.unbindTexture()},this.resetState=function(){v=0,g=0,T=null,I.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===el?"display-p3":"srgb",t.unpackColorSpace=ft.workingColorSpace===Jo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===wt?Fi:sd}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Fi?wt:Kn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},vc=class extends zi{};vc.prototype.isWebGL1Renderer=!0;var Ho=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Te(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ps=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},xc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=tc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Kt=new D,Lo=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Bn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Bn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Bn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Bn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},mr=class extends An{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ms,Qs=new D,gs=new D,ys=new D,Es=new Ee,er=new Ee,fd=new Qe,Jr=new D,tr=new D,Kr=new D,Sh=new Ee,Fa=new Ee,Rh=new Ee,Io=class extends vt{constructor(e=new mr){if(super(),this.isSprite=!0,this.type="Sprite",ms===void 0){ms=new at;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xc(t,5);ms.setIndex([0,1,2,0,2,3]),ms.setAttribute("position",new Lo(n,3,0,!1)),ms.setAttribute("uv",new Lo(n,2,3,!1))}this.geometry=ms,this.material=e,this.center=new Ee(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gs.setFromMatrixScale(this.matrixWorld),fd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ys.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gs.multiplyScalar(-ys.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Qr(Jr.set(-.5,-.5,0),ys,o,gs,i,r),Qr(tr.set(.5,-.5,0),ys,o,gs,i,r),Qr(Kr.set(.5,.5,0),ys,o,gs,i,r),Sh.set(0,0),Fa.set(1,0),Rh.set(1,1);let c=e.ray.intersectTriangle(Jr,tr,Kr,!1,Qs);if(c===null&&(Qr(tr.set(-.5,.5,0),ys,o,gs,i,r),Fa.set(0,1),c=e.ray.intersectTriangle(Jr,Kr,tr,!1,Qs),c===null))return;let h=e.ray.origin.distanceTo(Qs);h<e.near||h>e.far||t.push({distance:h,point:Qs.clone(),uv:ui.getInterpolation(Qs,Jr,tr,Kr,Sh,Fa,Rh,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Qr(s,e,t,n,i,r){Es.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(er.x=r*Es.x-i*Es.y,er.y=i*Es.x+r*Es.y):er.copy(Es),s.copy(e),s.x+=er.x,s.y+=er.y,s.applyMatrix4(fd)}var T0=new D,S0=new D;var R0=new D,A0=new gt,C0=new gt,P0=new D,H0=new Qe,L0=new D,I0=new Rn,D0=new Qe,U0=new ei;var Do=class extends un{constructor(e=null,t=1,n=1,i,r,o,c,h,a=1003,l=1003,d,u){super(null,o,c,h,a,l,i,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},G0=new Qe,N0=new Qe;var Uo=class extends Ut{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vs=new Qe,Ah=new Qe,eo=[],Ch=new fn,kp=new Qe,nr=new b,ir=new Rn,En=class extends b{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Uo(new Float32Array(16*n),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,kp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),Ch.copy(e.boundingBox).applyMatrix4(vs),this.boundingBox.union(Ch)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),ir.copy(e.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(n),e.ray.intersectsSphere(ir)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,vs),Ah.multiplyMatrices(n,vs),nr.matrixWorld=Ah,nr.raycast(e,eo);for(let o=0,c=eo.length;o<c;o++){let h=eo[o];h.instanceId=r,h.object=this,t.push(h)}eo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Uo(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var _c=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let r=n[this.index];i.push(r),this.index++,r.start=e.start,r.count=e.count,r.z=t}reset(){this.list.length=0,this.index=0}};var B0=new Qe,k0=new Qe,O0=new Qe,F0=new Qe,z0=new Cs,V0=new fn,W0=new Rn,X0=new D,j0=new _c,$0=new b;var Go=class extends An{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ph=new D,Hh=new D,Lh=new Qe,za=new ei,to=new Rn,Mc=class extends vt{constructor(e=new at,t=new Go){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ph.fromBufferAttribute(t,i-1),Hh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ph.distanceTo(Hh);e.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(i),to.radius+=r,e.ray.intersectsSphere(to)===!1)return;Lh.copy(i).invert(),za.copy(e.ray).applyMatrix4(Lh);let c=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,a=new D,l=new D,d=new D,u=new D,p=this.isLineSegments?2:1,m=n.index,y=n.attributes.position;if(m!==null)for(let f=Math.max(0,o.start),_=Math.min(m.count,o.start+o.count)-1;f<_;f+=p){let E=m.getX(f),x=m.getX(f+1);if(a.fromBufferAttribute(y,E),l.fromBufferAttribute(y,x),za.distanceSqToSegment(a,l,u,d)>h)continue;u.applyMatrix4(this.matrixWorld);let w=e.ray.origin.distanceTo(u);w<e.near||w>e.far||t.push({distance:w,point:d.clone().applyMatrix4(this.matrixWorld),index:f,face:null,faceIndex:null,object:this})}else for(let f=Math.max(0,o.start),_=Math.min(y.count,o.start+o.count)-1;f<_;f+=p){if(a.fromBufferAttribute(y,f),l.fromBufferAttribute(y,f+1),za.distanceSqToSegment(a,l,u,d)>h)continue;u.applyMatrix4(this.matrixWorld);let E=e.ray.origin.distanceTo(u);E<e.near||E>e.far||t.push({distance:E,point:d.clone().applyMatrix4(this.matrixWorld),index:f,face:null,faceIndex:null,object:this})}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let o=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}},Ih=new D,Dh=new D,wc=class extends Mc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Ih.fromBufferAttribute(t,i),Dh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ih.distanceTo(Dh);e.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var yi=class extends An{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Uh=new Qe,bc=new ei,no=new Rn,io=new D,Vi=class extends vt{constructor(e=new at,t=new yi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(i),no.radius+=r,e.ray.intersectsSphere(no)===!1)return;Uh.copy(i).invert(),bc.copy(e.ray).applyMatrix4(Uh);let c=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,a=n.index,l=n.attributes.position;if(a!==null)for(let d=Math.max(0,o.start),u=Math.min(a.count,o.start+o.count);d<u;d++){let p=a.getX(d);io.fromBufferAttribute(l,p),Gh(io,p,h,i,e,t,this)}else for(let d=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);d<u;d++)io.fromBufferAttribute(l,d),Gh(io,d,h,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let o=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}};function Gh(s,e,t,n,i,r,o){let c=bc.distanceSqToPoint(s);if(c<t){let h=new D;bc.closestPointToPoint(s,h),h.applyMatrix4(n);let a=i.ray.origin.distanceTo(h);if(a<i.near||a>i.far)return;r.push({distance:a,distanceToRay:Math.sqrt(c),point:h,index:e,face:null,object:o})}}var Wi=class extends un{constructor(e,t,n,i,r,o,c,h,a){super(e,t,n,i,r,o,c,h,a),this.isCanvasTexture=!0,this.needsUpdate=!0}},vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;o=t||e*n[r-1];let c,h=0,a=r-1;for(;h<=a;)if(i=Math.floor(h+(a-h)/2),c=n[i]-o,c<0)h=i+1;else{if(!(c>0)){a=i;break}a=i-1}if(i=a,n[i]===o)return i/(r-1);let l=n[i];return(i+(o-l)/(n[i+1]-l))/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),c=this.getPoint(r),h=t||(o.isVector2?new Ee:new D);return h.copy(c).sub(o).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new D,i=[],r=[],o=[],c=new D,h=new Qe;for(let p=0;p<=e;p++){let m=p/e;i[p]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let a=Number.MAX_VALUE,l=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);l<=a&&(a=l,n.set(1,0,0)),d<=a&&(a=d,n.set(0,1,0)),u<=a&&n.set(0,0,1),c.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],c),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),c.crossVectors(i[p-1],i[p]),c.length()>Number.EPSILON){c.normalize();let m=Math.acos(Nt(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(h.makeRotationAxis(c,m))}o[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(Nt(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(c.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(h.makeRotationAxis(i[m],p*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},gr=class extends vn{constructor(e=0,t=0,n=1,i=1,r=0,o=2*Math.PI,c=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=c,this.aRotation=h}getPoint(e,t){let n=t||new Ee,i=2*Math.PI,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(r=o?0:i),this.aClockwise!==!0||o||(r===i?r=-i:r-=i);let c=this.aStartAngle+e*r,h=this.aX+this.xRadius*Math.cos(c),a=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let l=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=h-this.aX,p=a-this.aY;h=u*l-p*d+this.aX,a=u*d+p*l+this.aY}return n.set(h,a)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Tc=class extends gr{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function nl(){let s=0,e=0,t=0,n=0;function i(r,o,c,h){s=r,e=c,t=-3*r+3*o-2*c-h,n=2*r-2*o+c+h}return{initCatmullRom:function(r,o,c,h,a){i(o,c,a*(c-r),a*(h-o))},initNonuniformCatmullRom:function(r,o,c,h,a,l,d){let u=(o-r)/a-(c-r)/(a+l)+(c-o)/l,p=(c-o)/l-(h-o)/(l+d)+(h-c)/d;u*=l,p*=l,i(o,c,u,p)},calc:function(r){let o=r*r;return s+e*r+t*o+n*(o*r)}}}var so=new D,Va=new nl,Wa=new nl,Xa=new nl,Sc=class extends vn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new D){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,c,h,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1),this.closed||a>0?c=i[(a-1)%r]:(so.subVectors(i[0],i[1]).add(i[0]),c=so);let d=i[a%r],u=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(so.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=so),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(h),p);y<1e-4&&(y=1),m<1e-4&&(m=y),f<1e-4&&(f=y),Va.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,y,f),Wa.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,y,f),Xa.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,y,f)}else this.curveType==="catmullrom"&&(Va.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Wa.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Xa.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Va.calc(l),Wa.calc(l),Xa.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new D().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nh(s,e,t,n,i){let r=.5*(n-e),o=.5*(i-t),c=s*s;return(2*t-2*n+r+o)*(s*c)+(-3*t+3*n-2*r-o)*c+r*s+t}function cr(s,e,t,n){return(function(i,r){let o=1-i;return o*o*r})(s,e)+(function(i,r){return 2*(1-i)*i*r})(s,t)+(function(i,r){return i*i*r})(s,n)}function lr(s,e,t,n,i){return(function(r,o){let c=1-r;return c*c*c*o})(s,e)+(function(r,o){let c=1-r;return 3*c*c*r*o})(s,t)+(function(r,o){return 3*(1-r)*r*r*o})(s,n)+(function(r,o){return r*r*r*o})(s,i)}var No=class extends vn{constructor(e=new Ee,t=new Ee,n=new Ee,i=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ee){let n=t,i=this.v0,r=this.v1,o=this.v2,c=this.v3;return n.set(lr(e,i.x,r.x,o.x,c.x),lr(e,i.y,r.y,o.y,c.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rc=class extends vn{constructor(e=new D,t=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new D){let n=t,i=this.v0,r=this.v1,o=this.v2,c=this.v3;return n.set(lr(e,i.x,r.x,o.x,c.x),lr(e,i.y,r.y,o.y,c.y),lr(e,i.z,r.z,o.z,c.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bo=class extends vn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ac=class extends vn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends vn{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(cr(e,i.x,r.x,o.x),cr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends vn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(cr(e,i.x,r.x,o.x),cr(e,i.y,r.y,o.y),cr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fo=class extends vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),c=r-o,h=i[o===0?o:o-1],a=i[o],l=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Nh(c,h.x,a.x,l.x,d.x),Nh(c,h.y,a.y,l.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ee().fromArray(i))}return this}},zo=Object.freeze({__proto__:null,ArcCurve:Tc,CatmullRomCurve3:Sc,CubicBezierCurve:No,CubicBezierCurve3:Rc,EllipseCurve:gr,LineCurve:Bo,LineCurve3:Ac,QuadraticBezierCurve:ko,QuadraticBezierCurve3:Oo,SplineCurve:Fo}),Cc=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,c=this.curves[r],h=c.getLength(),a=h===0?0:1-o/h;return c.getPointAt(a,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],c=o.isEllipseCurve?2*e:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,h=o.getPoints(c);for(let a=0;a<h.length;a++){let l=h[a];n&&n.equals(l)||(t.push(l),n=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new zo[i.type]().fromJSON(i))}return this}},yr=class extends Cc{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Bo(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new ko(this.currentPoint.clone(),new Ee(e,t),new Ee(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let c=new No(this.currentPoint.clone(),new Ee(e,t),new Ee(n,i),new Ee(r,o));return this.curves.push(c),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Fo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+c,t+h,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,c,h){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+a,t+l,n,i,r,o,c,h),this}absellipse(e,t,n,i,r,o,c,h){let a=new gr(e,t,n,i,r,o,c,h);if(this.curves.length>0){let d=a.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(a);let l=a.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vo=class s extends at{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Nt(i,0,2*Math.PI);let r=[],o=[],c=[],h=[],a=[],l=1/t,d=new D,u=new Ee,p=new D,m=new D,y=new D,f=0,_=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:f=e[E+1].x-e[E].x,_=e[E+1].y-e[E].y,p.x=1*_,p.y=-f,p.z=0*_,y.copy(p),p.normalize(),h.push(p.x,p.y,p.z);break;case e.length-1:h.push(y.x,y.y,y.z);break;default:f=e[E+1].x-e[E].x,_=e[E+1].y-e[E].y,p.x=1*_,p.y=-f,p.z=0*_,m.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),h.push(p.x,p.y,p.z),y.copy(m)}for(let E=0;E<=t;E++){let x=n+E*l*i,w=Math.sin(x),v=Math.cos(x);for(let g=0;g<=e.length-1;g++){d.x=e[g].x*w,d.y=e[g].y,d.z=e[g].x*v,o.push(d.x,d.y,d.z),u.x=E/t,u.y=g/(e.length-1),c.push(u.x,u.y);let T=h[3*g+0]*w,R=h[3*g+1],C=h[3*g+0]*v;a.push(T,R,C)}}for(let E=0;E<t;E++)for(let x=0;x<e.length-1;x++){let w=x+E*e.length,v=w,g=w+e.length,T=w+e.length+1,R=w+1;r.push(v,g,R),r.push(T,R,g)}this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("uv",new Xe(c,2)),this.setAttribute("normal",new Xe(a,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Pc=class s extends Vo{constructor(e=1,t=1,n=4,i=8){let r=new yr;r.absarc(0,-t/2,e,1.5*Math.PI,0),r.absarc(0,t/2,e,0,.5*Math.PI),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},Hs=class s extends at{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],c=[],h=[],a=new D,l=new Ee;o.push(0,0,0),c.push(0,0,1),h.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=n+d/t*i;a.x=e*Math.cos(p),a.y=e*Math.sin(p),o.push(a.x,a.y,a.z),c.push(0,0,1),l.x=(o[u]/e+1)/2,l.y=(o[u+1]/e+1)/2,h.push(l.x,l.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ee=class s extends at{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,c=0,h=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:c,thetaLength:h};let a=this;i=Math.floor(i),r=Math.floor(r);let l=[],d=[],u=[],p=[],m=0,y=[],f=n/2,_=0;function E(x){let w=m,v=new Ee,g=new D,T=0,R=x===!0?e:t,C=x===!0?1:-1;for(let G=1;G<=i;G++)d.push(0,f*C,0),u.push(0,C,0),p.push(.5,.5),m++;let A=m;for(let G=0;G<=i;G++){let M=G/i*h+c,P=Math.cos(M),H=Math.sin(M);g.x=R*H,g.y=f*C,g.z=R*P,d.push(g.x,g.y,g.z),u.push(0,C,0),v.x=.5*P+.5,v.y=.5*H*C+.5,p.push(v.x,v.y),m++}for(let G=0;G<i;G++){let M=w+G,P=A+G;x===!0?l.push(P,P+1,M):l.push(P+1,P,M),T+=3}a.addGroup(_,T,x===!0?1:2),_+=T}(function(){let x=new D,w=new D,v=0,g=(t-e)/n;for(let T=0;T<=r;T++){let R=[],C=T/r,A=C*(t-e)+e;for(let G=0;G<=i;G++){let M=G/i,P=M*h+c,H=Math.sin(P),N=Math.cos(P);w.x=A*H,w.y=-C*n+f,w.z=A*N,d.push(w.x,w.y,w.z),x.set(H,g,N).normalize(),u.push(x.x,x.y,x.z),p.push(M,1-C),R.push(m++)}y.push(R)}for(let T=0;T<i;T++)for(let R=0;R<r;R++){let C=y[R][T],A=y[R+1][T],G=y[R+1][T+1],M=y[R][T+1];l.push(C,A,M),l.push(A,G,M),v+=6}a.addGroup(_,v,0),_+=v})(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(l),this.setAttribute("position",new Xe(d,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},et=class s extends ee{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,c=2*Math.PI){super(0,e,t,n,i,r,o,c),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:c}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xi=class s extends at{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];function c(u,p,m,y){let f=y+1,_=[];for(let E=0;E<=f;E++){_[E]=[];let x=u.clone().lerp(m,E/f),w=p.clone().lerp(m,E/f),v=f-E;for(let g=0;g<=v;g++)_[E][g]=g===0&&E===f?x:x.clone().lerp(w,g/v)}for(let E=0;E<f;E++)for(let x=0;x<2*(f-E)-1;x++){let w=Math.floor(x/2);x%2==0?(h(_[E][w+1]),h(_[E+1][w]),h(_[E][w])):(h(_[E][w+1]),h(_[E+1][w+1]),h(_[E+1][w]))}}function h(u){r.push(u.x,u.y,u.z)}function a(u,p){let m=3*u;p.x=e[m+0],p.y=e[m+1],p.z=e[m+2]}function l(u,p,m,y){y<0&&u.x===1&&(o[p]=u.x-1),m.x===0&&m.z===0&&(o[p]=y/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let p=new D,m=new D,y=new D;for(let f=0;f<t.length;f+=3)a(t[f+0],p),a(t[f+1],m),a(t[f+2],y),c(p,m,y,u)})(i),(function(u){let p=new D;for(let m=0;m<r.length;m+=3)p.x=r[m+0],p.y=r[m+1],p.z=r[m+2],p.normalize().multiplyScalar(u),r[m+0]=p.x,r[m+1]=p.y,r[m+2]=p.z})(n),(function(){let u=new D;for(let m=0;m<r.length;m+=3){u.x=r[m+0],u.y=r[m+1],u.z=r[m+2];let y=d(u)/2/Math.PI+.5,f=(p=u,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);o.push(y,1-f)}var p;(function(){let m=new D,y=new D,f=new D,_=new D,E=new Ee,x=new Ee,w=new Ee;for(let v=0,g=0;v<r.length;v+=9,g+=6){m.set(r[v+0],r[v+1],r[v+2]),y.set(r[v+3],r[v+4],r[v+5]),f.set(r[v+6],r[v+7],r[v+8]),E.set(o[g+0],o[g+1]),x.set(o[g+2],o[g+3]),w.set(o[g+4],o[g+5]),_.copy(m).add(y).add(f).divideScalar(3);let T=d(_);l(E,g+0,m,T),l(x,g+2,y,T),l(w,g+4,f,T)}})(),(function(){for(let m=0;m<o.length;m+=6){let y=o[m+0],f=o[m+2],_=o[m+4],E=Math.max(y,f,_),x=Math.min(y,f,_);E>.9&&x<.1&&(y<.2&&(o[m+0]+=1),f<.2&&(o[m+2]+=1),_<.2&&(o[m+4]+=1))}})()})(),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(r.slice(),3)),this.setAttribute("uv",new Xe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},bt=class s extends Xi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ro=new D,oo=new D,ja=new D,ao=new ui,Hc=class extends at{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(_s*t),o=e.getIndex(),c=e.getAttribute("position"),h=o?o.count:c.count,a=[0,0,0],l=["a","b","c"],d=new Array(3),u={},p=[];for(let m=0;m<h;m+=3){o?(a[0]=o.getX(m),a[1]=o.getX(m+1),a[2]=o.getX(m+2)):(a[0]=m,a[1]=m+1,a[2]=m+2);let{a:y,b:f,c:_}=ao;if(y.fromBufferAttribute(c,a[0]),f.fromBufferAttribute(c,a[1]),_.fromBufferAttribute(c,a[2]),ao.getNormal(ja),d[0]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,d[1]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,d[2]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let E=0;E<3;E++){let x=(E+1)%3,w=d[E],v=d[x],g=ao[l[E]],T=ao[l[x]],R=`${w}_${v}`,C=`${v}_${w}`;C in u&&u[C]?(ja.dot(u[C].normal)<=r&&(p.push(g.x,g.y,g.z),p.push(T.x,T.y,T.z)),u[C]=null):R in u||(u[R]={index0:a[E],index1:a[x],normal:ja.clone()})}}for(let m in u)if(u[m]){let{index0:y,index1:f}=u[m];ro.fromBufferAttribute(c,y),oo.fromBufferAttribute(c,f),p.push(ro.x,ro.y,ro.z),p.push(oo.x,oo.y,oo.z)}this.setAttribute("position",new Xe(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ni=class extends yr{constructor(e){super(e),this.uuid=kn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new yr().fromJSON(i))}return this}},Op=function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Bh(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let c,h,a,l,d,u,p;if(n&&(r=(function(m,y,f,_){let E=[],x,w,v,g,T;for(x=0,w=y.length;x<w;x++)v=y[x]*_,g=x<w-1?y[x+1]*_:m.length,T=Bh(m,v,g,_,!1),T===T.next&&(T.steiner=!0),E.push(qp(T));for(E.sort(Xp),x=0;x<E.length;x++)f=jp(E[x],f);return f})(s,e,r,t)),s.length>80*t){c=a=s[0],h=l=s[1];for(let m=t;m<i;m+=t)d=s[m],u=s[m+1],d<c&&(c=d),u<h&&(h=u),d>a&&(a=d),u>l&&(l=u);p=Math.max(a-c,l-h),p=p!==0?32767/p:0}return Er(r,o,t,c,h,p,0),o};function Bh(s,e,t,n,i){let r,o;if(i===(function(c,h,a,l){let d=0;for(let u=h,p=a-l;u<a;u+=l)d+=(c[p]-c[u])*(c[u+1]+c[p+1]),p=u;return d})(s,e,t,n)>0)for(r=e;r<t;r+=n)o=kh(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=kh(r,s[r],s[r+1],o);return o&&Qo(o,o.next)&&(xr(o),o=o.next),o}function ji(s,e){if(!s)return s;e||(e=s);let t,n=s;do if(t=!1,n.steiner||!Qo(n,n.next)&&Mt(n.prev,n,n.next)!==0)n=n.next;else{if(xr(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Er(s,e,t,n,i,r,o){if(!s)return;!o&&r&&(function(l,d,u,p){let m=l;do m.z===0&&(m.z=Lc(m.x,m.y,d,u,p)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==l);m.prevZ.nextZ=null,m.prevZ=null,(function(y){let f,_,E,x,w,v,g,T,R=1;do{for(_=y,y=null,w=null,v=0;_;){for(v++,E=_,g=0,f=0;f<R&&(g++,E=E.nextZ,E);f++);for(T=R;g>0||T>0&&E;)g!==0&&(T===0||!E||_.z<=E.z)?(x=_,_=_.nextZ,g--):(x=E,E=E.nextZ,T--),w?w.nextZ=x:y=x,x.prevZ=w,w=x;_=E}w.nextZ=null,R*=2}while(v>1)})(m)})(s,n,i,r);let c,h,a=s;for(;s.prev!==s.next;)if(c=s.prev,h=s.next,r?zp(s,n,i,r):Fp(s))e.push(c.i/t|0),e.push(s.i/t|0),e.push(h.i/t|0),xr(s),s=h.next,a=h.next;else if((s=h)===a){o?o===1?Er(s=Vp(ji(s),e,t),e,t,n,i,r,2):o===2&&Wp(s,e,t,n,i,r):Er(ji(s),e,t,n,i,r,1);break}}function Fp(s){let e=s.prev,t=s,n=s.next;if(Mt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,c=e.y,h=t.y,a=n.y,l=i<r?i<o?i:o:r<o?r:o,d=c<h?c<a?c:a:h<a?h:a,u=i>r?i>o?i:o:r>o?r:o,p=c>h?c>a?c:a:h>a?h:a,m=n.next;for(;m!==e;){if(m.x>=l&&m.x<=u&&m.y>=d&&m.y<=p&&xs(i,c,r,h,o,a,m.x,m.y)&&Mt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function zp(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Mt(i,r,o)>=0)return!1;let c=i.x,h=r.x,a=o.x,l=i.y,d=r.y,u=o.y,p=c<h?c<a?c:a:h<a?h:a,m=l<d?l<u?l:u:d<u?d:u,y=c>h?c>a?c:a:h>a?h:a,f=l>d?l>u?l:u:d>u?d:u,_=Lc(p,m,e,t,n),E=Lc(y,f,e,t,n),x=s.prevZ,w=s.nextZ;for(;x&&x.z>=_&&w&&w.z<=E;){if(x.x>=p&&x.x<=y&&x.y>=m&&x.y<=f&&x!==i&&x!==o&&xs(c,l,h,d,a,u,x.x,x.y)&&Mt(x.prev,x,x.next)>=0||(x=x.prevZ,w.x>=p&&w.x<=y&&w.y>=m&&w.y<=f&&w!==i&&w!==o&&xs(c,l,h,d,a,u,w.x,w.y)&&Mt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;x&&x.z>=_;){if(x.x>=p&&x.x<=y&&x.y>=m&&x.y<=f&&x!==i&&x!==o&&xs(c,l,h,d,a,u,x.x,x.y)&&Mt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;w&&w.z<=E;){if(w.x>=p&&w.x<=y&&w.y>=m&&w.y<=f&&w!==i&&w!==o&&xs(c,l,h,d,a,u,w.x,w.y)&&Mt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Vp(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!Qo(i,r)&&md(i,n,n.next,r)&&vr(i,r)&&vr(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),xr(n),xr(n.next),n=s=r),n=n.next}while(n!==s);return ji(n)}function Wp(s,e,t,n,i,r){let o=s;do{let c=o.next.next;for(;c!==o.prev;){if(o.i!==c.i&&Yp(o,c)){let h=gd(o,c);return o=ji(o,o.next),h=ji(h,h.next),Er(o,e,t,n,i,r,0),void Er(h,e,t,n,i,r,0)}c=c.next}o=o.next}while(o!==s)}function Xp(s,e){return s.x-e.x}function jp(s,e){let t=(function(i,r){let o,c=r,h=-1/0,a=i.x,l=i.y;do{if(l<=c.y&&l>=c.next.y&&c.next.y!==c.y){let f=c.x+(l-c.y)*(c.next.x-c.x)/(c.next.y-c.y);if(f<=a&&f>h&&(h=f,o=c.x<c.next.x?c:c.next,f===a))return o}c=c.next}while(c!==r);if(!o)return null;let d=o,u=o.x,p=o.y,m,y=1/0;c=o;do a>=c.x&&c.x>=u&&a!==c.x&&xs(l<p?a:h,l,u,p,l<p?h:a,l,c.x,c.y)&&(m=Math.abs(l-c.y)/(a-c.x),vr(c,i)&&(m<y||m===y&&(c.x>o.x||c.x===o.x&&$p(o,c)))&&(o=c,y=m)),c=c.next;while(c!==d);return o})(s,e);if(!t)return e;let n=gd(t,s);return ji(n,n.next),ji(t,t.next)}function $p(s,e){return Mt(s.prev,s,e.prev)<0&&Mt(e.next,s,s.next)<0}function Lc(s,e,t,n,i){return(s=1431655765&((s=858993459&((s=252645135&((s=16711935&((s=(s-t)*i|0)|s<<8))|s<<4))|s<<2))|s<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function qp(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function xs(s,e,t,n,i,r,o,c){return(i-o)*(e-c)>=(s-o)*(r-c)&&(s-o)*(n-c)>=(t-o)*(e-c)&&(t-o)*(r-c)>=(i-o)*(n-c)}function Yp(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&md(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(s,e)&&(vr(s,e)&&vr(e,s)&&(function(t,n){let i=t,r=!1,o=(t.x+n.x)/2,c=(t.y+n.y)/2;do i.y>c!=i.next.y>c&&i.next.y!==i.y&&o<(i.next.x-i.x)*(c-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==t);return r})(s,e)&&(Mt(s.prev,s,e.prev)||Mt(s,e.prev,e))||Qo(s,e)&&Mt(s.prev,s,s.next)>0&&Mt(e.prev,e,e.next)>0)}function Mt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Qo(s,e){return s.x===e.x&&s.y===e.y}function md(s,e,t,n){let i=lo(Mt(s,e,t)),r=lo(Mt(s,e,n)),o=lo(Mt(t,n,s)),c=lo(Mt(t,n,e));return i!==r&&o!==c||!(i!==0||!co(s,t,e))||!(r!==0||!co(s,n,e))||!(o!==0||!co(t,s,n))||!(c!==0||!co(t,e,n))}function co(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function lo(s){return s>0?1:s<0?-1:0}function vr(s,e){return Mt(s.prev,s,s.next)<0?Mt(s,e,s.next)>=0&&Mt(s,s.prev,e)>=0:Mt(s,e,s.prev)<0||Mt(s,s.next,e)<0}function gd(s,e){let t=new Ic(s.i,s.x,s.y),n=new Ic(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function kh(s,e,t,n){let i=new Ic(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function xr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ic(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var fi=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return .5*n}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Oh(e),Fh(n,e);let o=e.length;t.forEach(Oh);for(let h=0;h<t.length;h++)i.push(o),o+=t[h].length,Fh(n,t[h]);let c=Op(n,i);for(let h=0;h<c.length;h+=3)r.push(c.slice(h,h+3));return r}};function Oh(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Fh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Ei=class s extends at{constructor(e=new ni([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let c=0,h=e.length;c<h;c++)o(e[c]);function o(c){let h=[],a=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:Zp,x,w,v,g,T,R=!1;_&&(x=_.getSpacedPoints(l),R=!0,u=!1,w=_.computeFrenetFrames(l,!1),v=new D,g=new D,T=new D),u||(f=0,p=0,m=0,y=0);let C=c.extractPoints(a),A=C.shape,G=C.holes;if(!fi.isClockWise(A)){A=A.reverse();for(let Y=0,Z=G.length;Y<Z;Y++){let ie=G[Y];fi.isClockWise(ie)&&(G[Y]=ie.reverse())}}let M=fi.triangulateShape(A,G),P=A;for(let Y=0,Z=G.length;Y<Z;Y++){let ie=G[Y];A=A.concat(ie)}function H(Y,Z,ie){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(Z,ie)}let N=A.length,W=M.length;function X(Y,Z,ie){let me,re,I,ue=Y.x-Z.x,te=Y.y-Z.y,se=ie.x-Y.x,ge=ie.y-Y.y,Se=ue*ue+te*te,Ae=ue*ge-te*se;if(Math.abs(Ae)>Number.EPSILON){let Ie=Math.sqrt(Se),je=Math.sqrt(se*se+ge*ge),Ue=Z.x-te/Ie,K=Z.y+ue/Ie,ve=((ie.x-ge/je-Ue)*ge-(ie.y+se/je-K)*se)/(ue*ge-te*se);me=Ue+ue*ve-Y.x,re=K+te*ve-Y.y;let De=me*me+re*re;if(De<=2)return new Ee(me,re);I=Math.sqrt(De/2)}else{let Ie=!1;ue>Number.EPSILON?se>Number.EPSILON&&(Ie=!0):ue<-Number.EPSILON?se<-Number.EPSILON&&(Ie=!0):Math.sign(te)===Math.sign(ge)&&(Ie=!0),Ie?(me=-te,re=ue,I=Math.sqrt(Se)):(me=ue,re=te,I=Math.sqrt(Se/2))}return new Ee(me/I,re/I)}let F=[];for(let Y=0,Z=P.length,ie=Z-1,me=Y+1;Y<Z;Y++,ie++,me++)ie===Z&&(ie=0),me===Z&&(me=0),F[Y]=X(P[Y],P[ie],P[me]);let k=[],V,$=F.concat();for(let Y=0,Z=G.length;Y<Z;Y++){let ie=G[Y];V=[];for(let me=0,re=ie.length,I=re-1,ue=me+1;me<re;me++,I++,ue++)I===re&&(I=0),ue===re&&(ue=0),V[me]=X(ie[me],ie[I],ie[ue]);k.push(V),$=$.concat(V)}for(let Y=0;Y<f;Y++){let Z=Y/f,ie=p*Math.cos(Z*Math.PI/2),me=m*Math.sin(Z*Math.PI/2)+y;for(let re=0,I=P.length;re<I;re++){let ue=H(P[re],F[re],me);U(ue.x,ue.y,-ie)}for(let re=0,I=G.length;re<I;re++){let ue=G[re];V=k[re];for(let te=0,se=ue.length;te<se;te++){let ge=H(ue[te],V[te],me);U(ge.x,ge.y,-ie)}}}let de=m+y;for(let Y=0;Y<N;Y++){let Z=u?H(A[Y],$[Y],de):A[Y];R?(g.copy(w.normals[0]).multiplyScalar(Z.x),v.copy(w.binormals[0]).multiplyScalar(Z.y),T.copy(x[0]).add(g).add(v),U(T.x,T.y,T.z)):U(Z.x,Z.y,0)}for(let Y=1;Y<=l;Y++)for(let Z=0;Z<N;Z++){let ie=u?H(A[Z],$[Z],de):A[Z];R?(g.copy(w.normals[Y]).multiplyScalar(ie.x),v.copy(w.binormals[Y]).multiplyScalar(ie.y),T.copy(x[Y]).add(g).add(v),U(T.x,T.y,T.z)):U(ie.x,ie.y,d/l*Y)}for(let Y=f-1;Y>=0;Y--){let Z=Y/f,ie=p*Math.cos(Z*Math.PI/2),me=m*Math.sin(Z*Math.PI/2)+y;for(let re=0,I=P.length;re<I;re++){let ue=H(P[re],F[re],me);U(ue.x,ue.y,d+ie)}for(let re=0,I=G.length;re<I;re++){let ue=G[re];V=k[re];for(let te=0,se=ue.length;te<se;te++){let ge=H(ue[te],V[te],me);R?U(ge.x,ge.y+x[l-1].y,x[l-1].x+ie):U(ge.x,ge.y,d+ie)}}}function L(Y,Z){let ie=Y.length;for(;--ie>=0;){let me=ie,re=ie-1;re<0&&(re=Y.length-1);for(let I=0,ue=l+2*f;I<ue;I++){let te=N*I,se=N*(I+1);ae(Z+me+te,Z+re+te,Z+re+se,Z+me+se)}}}function U(Y,Z,ie){h.push(Y),h.push(Z),h.push(ie)}function j(Y,Z,ie){z(Y),z(Z),z(ie);let me=i.length/3,re=E.generateTopUV(n,i,me-3,me-2,me-1);ce(re[0]),ce(re[1]),ce(re[2])}function ae(Y,Z,ie,me){z(Y),z(Z),z(me),z(Z),z(ie),z(me);let re=i.length/3,I=E.generateSideWallUV(n,i,re-6,re-3,re-2,re-1);ce(I[0]),ce(I[1]),ce(I[3]),ce(I[1]),ce(I[2]),ce(I[3])}function z(Y){i.push(h[3*Y+0]),i.push(h[3*Y+1]),i.push(h[3*Y+2])}function ce(Y){r.push(Y.x),r.push(Y.y)}(function(){let Y=i.length/3;if(u){let Z=0,ie=N*Z;for(let me=0;me<W;me++){let re=M[me];j(re[2]+ie,re[1]+ie,re[0]+ie)}Z=l+2*f,ie=N*Z;for(let me=0;me<W;me++){let re=M[me];j(re[0]+ie,re[1]+ie,re[2]+ie)}}else{for(let Z=0;Z<W;Z++){let ie=M[Z];j(ie[2],ie[1],ie[0])}for(let Z=0;Z<W;Z++){let ie=M[Z];j(ie[0]+N*l,ie[1]+N*l,ie[2]+N*l)}}n.addGroup(Y,i.length/3-Y,0)})(),(function(){let Y=i.length/3,Z=0;L(P,Z),Z+=P.length;for(let ie=0,me=G.length;ie<me;ie++){let re=G[ie];L(re,Z),Z+=re.length}n.addGroup(Y,i.length/3-Y,1)})()}this.setAttribute("position",new Xe(i,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let r=0,o=t.length;r<o;r++){let c=t[r];i.shapes.push(c.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let c=t[e.shapes[r]];n.push(c)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new zo[i.type]().fromJSON(i)),new s(n,e.options)}},Zp={generateTopUV:function(s,e,t,n,i){let r=e[3*t],o=e[3*t+1],c=e[3*n],h=e[3*n+1],a=e[3*i],l=e[3*i+1];return[new Ee(r,o),new Ee(c,h),new Ee(a,l)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[3*t],c=e[3*t+1],h=e[3*t+2],a=e[3*n],l=e[3*n+1],d=e[3*n+2],u=e[3*i],p=e[3*i+1],m=e[3*i+2],y=e[3*r],f=e[3*r+1],_=e[3*r+2];return Math.abs(c-l)<Math.abs(o-a)?[new Ee(o,1-h),new Ee(a,1-d),new Ee(u,1-m),new Ee(y,1-_)]:[new Ee(c,1-h),new Ee(l,1-d),new Ee(p,1-m),new Ee(f,1-_)]}},_r=class s extends Xi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Pt=class s extends Xi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Mr=class s extends at{constructor(e=.5,t=1,n=32,i=1,r=0,o=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n);let c=[],h=[],a=[],l=[],d=e,u=(t-e)/(i=Math.max(1,i)),p=new D,m=new Ee;for(let y=0;y<=i;y++){for(let f=0;f<=n;f++){let _=r+f/n*o;p.x=d*Math.cos(_),p.y=d*Math.sin(_),h.push(p.x,p.y,p.z),a.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,l.push(m.x,m.y)}d+=u}for(let y=0;y<i;y++){let f=y*(n+1);for(let _=0;_<n;_++){let E=_+f,x=E,w=E+n+1,v=E+n+2,g=E+1;c.push(x,w,g),c.push(w,v,g)}}this.setIndex(c),this.setAttribute("position",new Xe(h,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Dc=class s extends at{constructor(e=new ni([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],c=0,h=0;if(Array.isArray(e)===!1)a(e);else for(let l=0;l<e.length;l++)a(e[l]),this.addGroup(c,h,l),c+=h,h=0;function a(l){let d=i.length/3,u=l.extractPoints(t),p=u.shape,m=u.holes;fi.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,_=m.length;f<_;f++){let E=m[f];fi.isClockWise(E)===!0&&(m[f]=E.reverse())}let y=fi.triangulateShape(p,m);for(let f=0,_=m.length;f<_;f++){let E=m[f];p=p.concat(E)}for(let f=0,_=p.length;f<_;f++){let E=p[f];i.push(E.x,E.y,0),r.push(0,0,1),o.push(E.x,E.y)}for(let f=0,_=y.length;f<_;f++){let E=y[f],x=E[0]+d,w=E[1]+d,v=E[2]+d;n.push(x,w,v),h+=3}}this.setIndex(n),this.setAttribute("position",new Xe(i,3)),this.setAttribute("normal",new Xe(r,3)),this.setAttribute("uv",new Xe(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){let o=t[i];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}},Re=class s extends at{constructor(e=1,t=32,n=16,i=0,r=2*Math.PI,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(o+c,Math.PI),a=0,l=[],d=new D,u=new D,p=[],m=[],y=[],f=[];for(let _=0;_<=n;_++){let E=[],x=_/n,w=0;_===0&&o===0?w=.5/t:_===n&&h===Math.PI&&(w=-.5/t);for(let v=0;v<=t;v++){let g=v/t;d.x=-e*Math.cos(i+g*r)*Math.sin(o+x*c),d.y=e*Math.cos(o+x*c),d.z=e*Math.sin(i+g*r)*Math.sin(o+x*c),m.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),f.push(g+w,1-x),E.push(a++)}l.push(E)}for(let _=0;_<n;_++)for(let E=0;E<t;E++){let x=l[_][E+1],w=l[_][E],v=l[_+1][E],g=l[_+1][E+1];(_!==0||o>0)&&p.push(x,w,g),(_!==n-1||h<Math.PI)&&p.push(w,v,g)}this.setIndex(p),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Uc=class s extends Xi{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Gt=class s extends at{constructor(e=1,t=.4,n=12,i=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],c=[],h=[],a=[],l=new D,d=new D,u=new D;for(let p=0;p<=n;p++)for(let m=0;m<=i;m++){let y=m/i*r,f=p/n*Math.PI*2;d.x=(e+t*Math.cos(f))*Math.cos(y),d.y=(e+t*Math.cos(f))*Math.sin(y),d.z=t*Math.sin(f),c.push(d.x,d.y,d.z),l.x=e*Math.cos(y),l.y=e*Math.sin(y),u.subVectors(d,l).normalize(),h.push(u.x,u.y,u.z),a.push(m/i),a.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=i;m++){let y=(i+1)*p+m-1,f=(i+1)*(p-1)+m-1,_=(i+1)*(p-1)+m,E=(i+1)*p+m;o.push(y,f,E),o.push(f,_,E)}this.setIndex(o),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Gc=class s extends at{constructor(e=1,t=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);let c=[],h=[],a=[],l=[],d=new D,u=new D,p=new D,m=new D,y=new D,f=new D,_=new D;for(let x=0;x<=n;++x){let w=x/n*r*Math.PI*2;E(w,r,o,e,p),E(w+.01,r,o,e,m),f.subVectors(m,p),_.addVectors(m,p),y.crossVectors(f,_),_.crossVectors(y,f),y.normalize(),_.normalize();for(let v=0;v<=i;++v){let g=v/i*Math.PI*2,T=-t*Math.cos(g),R=t*Math.sin(g);d.x=p.x+(T*_.x+R*y.x),d.y=p.y+(T*_.y+R*y.y),d.z=p.z+(T*_.z+R*y.z),h.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),a.push(u.x,u.y,u.z),l.push(x/n),l.push(v/i)}}for(let x=1;x<=n;x++)for(let w=1;w<=i;w++){let v=(i+1)*(x-1)+(w-1),g=(i+1)*x+(w-1),T=(i+1)*x+w,R=(i+1)*(x-1)+w;c.push(v,g,R),c.push(g,T,R)}function E(x,w,v,g,T){let R=Math.cos(x),C=Math.sin(x),A=v/w*x,G=Math.cos(A);T.x=g*(2+G)*.5*R,T.y=g*(2+G)*C*.5,T.z=g*Math.sin(A)*.5}this.setIndex(c),this.setAttribute("position",new Xe(h,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Nc=class s extends at{constructor(e=new Oo(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let c=new D,h=new D,a=new Ee,l=new D,d=[],u=[],p=[],m=[];function y(f){l=e.getPointAt(f/t,l);let _=o.normals[f],E=o.binormals[f];for(let x=0;x<=i;x++){let w=x/i*Math.PI*2,v=Math.sin(w),g=-Math.cos(w);h.x=g*_.x+v*E.x,h.y=g*_.y+v*E.y,h.z=g*_.z+v*E.z,h.normalize(),u.push(h.x,h.y,h.z),c.x=l.x+n*h.x,c.y=l.y+n*h.y,c.z=l.z+n*h.z,d.push(c.x,c.y,c.z)}}(function(){for(let f=0;f<t;f++)y(f);y(r===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let _=0;_<=i;_++)a.x=f/t,a.y=_/i,p.push(a.x,a.y)})(),(function(){for(let f=1;f<=t;f++)for(let _=1;_<=i;_++){let E=(i+1)*(f-1)+(_-1),x=(i+1)*f+(_-1),w=(i+1)*f+_,v=(i+1)*(f-1)+_;m.push(E,x,v),m.push(x,w,v)}})()})(),this.setIndex(m),this.setAttribute("position",new Xe(d,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new zo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Bc=class extends at{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new D,r=new D;if(e.index!==null){let o=e.attributes.position,c=e.index,h=e.groups;h.length===0&&(h=[{start:0,count:c.count,materialIndex:0}]);for(let a=0,l=h.length;a<l;++a){let d=h[a],u=d.start;for(let p=u,m=u+d.count;p<m;p+=3)for(let y=0;y<3;y++){let f=c.getX(p+y),_=c.getX(p+(y+1)%3);i.fromBufferAttribute(o,f),r.fromBufferAttribute(o,_),zh(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let c=0,h=o.count/3;c<h;c++)for(let a=0;a<3;a++){let l=3*c+a,d=3*c+(a+1)%3;i.fromBufferAttribute(o,l),r.fromBufferAttribute(o,d),zh(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Xe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function zh(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var q0=Object.freeze({__proto__:null,BoxGeometry:O,CapsuleGeometry:Pc,CircleGeometry:Hs,ConeGeometry:et,CylinderGeometry:ee,DodecahedronGeometry:bt,EdgesGeometry:Hc,ExtrudeGeometry:Ei,IcosahedronGeometry:_r,LatheGeometry:Vo,OctahedronGeometry:Pt,PlaneGeometry:sn,PolyhedronGeometry:Xi,RingGeometry:Mr,ShapeGeometry:Dc,SphereGeometry:Re,TetrahedronGeometry:Uc,TorusGeometry:Gt,TorusKnotGeometry:Gc,TubeGeometry:Nc,WireframeGeometry:Bc});var Tt=class extends An{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Wo=class extends An{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Te(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function ho(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Jp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Ls=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let c=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(e>=r)break e;{let c=t[1];e<c&&(n=2,r=c);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0}}for(;n<o;){let c=n+o>>>1;e<t[c]?o=c:n=c+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},kc=class extends Ls{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bl,endingEnd:Bl}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,c=i[r],h=i[o];if(c===void 0)switch(this.getSettings_().endingStart){case kl:r=e,c=2*t-n;break;case Ol:r=i.length-2,c=t+i[r]-i[r+1];break;default:r=e,c=n}if(h===void 0)switch(this.getSettings_().endingEnd){case kl:o=e,h=2*n-t;break;case Ol:o=1,h=n+i[1]-i[0];break;default:o=e-1,h=t}let a=.5*(n-t),l=this.valueSize;this._weightPrev=a/(t-c),this._weightNext=a/(h-n),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=e*c,a=h-c,l=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-t)/(i-t),y=m*m,f=y*m,_=-u*f+2*u*y-u*m,E=(1+u)*f+(-1.5-2*u)*y+(-.5+u)*m+1,x=(-1-p)*f+(1.5+p)*y+.5*m,w=p*f-p*y;for(let v=0;v!==c;++v)r[v]=_*o[l+v]+E*o[a+v]+x*o[h+v]+w*o[d+v];return r}},Oc=class extends Ls{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=e*c,a=h-c,l=(n-t)/(i-t),d=1-l;for(let u=0;u!==c;++u)r[u]=o[a+u]*d+o[h+u]*l;return r}},Fc=class extends Ls{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Sn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ho(t,this.TimeBufferType),this.values=ho(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ho(e.times,Array),values:ho(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case po:t=this.InterpolantFactoryMethodDiscrete;break;case fo:t=this.InterpolantFactoryMethodLinear;break;case Ea:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return po;case this.InterpolantFactoryMethodLinear:return fo;case this.InterpolantFactoryMethodSmooth:return Ea}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let c=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*c,o*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==r;c++){let h=n[c];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,h),e=!1;break}if(o!==null&&o>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,h,o),e=!1;break}o=h}if(i!==void 0&&Jp(i))for(let c=0,h=i.length;c!==h;++c){let a=i[c];if(isNaN(a)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,a),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ea,r=e.length-1,o=1;for(let c=1;c<r;++c){let h=!1,a=e[c];if(a!==e[c+1]&&(c!==1||a!==e[0]))if(i)h=!0;else{let l=c*n,d=l-n,u=l+n;for(let p=0;p!==n;++p){let m=t[l+p];if(m!==t[d+p]||m!==t[u+p]){h=!0;break}}}if(h){if(c!==o){e[o]=e[c];let l=c*n,d=o*n;for(let u=0;u!==n;++u)t[d+u]=t[l+u]}++o}}if(r>0){e[o]=e[r];for(let c=r*n,h=o*n,a=0;a!==n;++a)t[h+a]=t[c+a];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Sn.prototype.TimeBufferType=Float32Array,Sn.prototype.ValueBufferType=Float32Array,Sn.prototype.DefaultInterpolation=fo;var Gi=class extends Sn{};Gi.prototype.ValueTypeName="bool",Gi.prototype.ValueBufferType=Array,Gi.prototype.DefaultInterpolation=po,Gi.prototype.InterpolantFactoryMethodLinear=void 0,Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends Sn{};zc.prototype.ValueTypeName="color";var Vc=class extends Sn{};Vc.prototype.ValueTypeName="number";var Wc=class extends Ls{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=(n-t)/(i-t),a=e*c;for(let l=a+c;a!==l;a+=4)pn.slerpFlat(r,0,o,a-c,o,a,h);return r}},hr=class extends Sn{InterpolantFactoryMethodLinear(e){return new Wc(this.times,this.values,this.getValueSize(),e)}};hr.prototype.ValueTypeName="quaternion",hr.prototype.DefaultInterpolation=fo,hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends Sn{};Ni.prototype.ValueTypeName="string",Ni.prototype.ValueBufferType=Array,Ni.prototype.DefaultInterpolation=po,Ni.prototype.InterpolantFactoryMethodLinear=void 0,Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Xc=class extends Sn{};Xc.prototype.ValueTypeName="vector";var jc=class{constructor(e,t,n){let i=this,r,o=!1,c=0,h=0,a=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(l){h++,o===!1&&i.onStart!==void 0&&i.onStart(l,c,h),o=!0},this.itemEnd=function(l){c++,i.onProgress!==void 0&&i.onProgress(l,c,h),c===h&&(o=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return r?r(l):l},this.setURLModifier=function(l){return r=l,this},this.addHandler=function(l,d){return a.push(l,d),this},this.removeHandler=function(l){let d=a.indexOf(l);return d!==-1&&a.splice(d,2),this},this.getHandler=function(l){for(let d=0,u=a.length;d<u;d+=2){let p=a[d],m=a[d+1];if(p.global&&(p.lastIndex=0),p.test(l))return m}return null}}},Kp=new jc,$c=class{constructor(e){this.manager=e!==void 0?e:Kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,r){n.load(e,i,t,r)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};$c.DEFAULT_MATERIAL_NAME="__DEFAULT";var Is=class extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Xo=class extends Is{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},$a=new Qe,Vh=new D,Wh=new D,jo=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Vh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vh),Wh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wh),t.updateMatrixWorld(),$a.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($a),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($a)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Xh=new Qe,sr=new D,qa=new D,qc=class extends jo{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ee(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),sr.setFromMatrixPosition(e.matrixWorld),n.position.copy(sr),qa.copy(n.position),qa.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(qa),n.updateMatrixWorld(),i.makeTranslation(-sr.x,-sr.y,-sr.z),Xh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xh)}},Ds=class extends Is{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new qc}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Yc=class extends jo{constructor(){super(new Ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$i=class extends Is{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new Yc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},$o=class extends Is{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Y0=new Qe,Z0=new Qe,J0=new Qe;var qo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=jh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=jh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function jh(){return(typeof performance>"u"?Date:performance).now()}var K0=new D,Q0=new pn,ef=new D,tf=new D;var nf=new D,sf=new pn,rf=new D,of=new D;var il="\\[\\]\\.:\\/",Qp=new RegExp("["+il+"]","g"),Ya="[^"+il+"]",e0="[^"+il.replace("\\.","")+"]",t0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Ya)+/(WCOD+)?/.source.replace("WCOD",e0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ya)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ya)+"$"),n0=["material","materials","bones","map"],_t=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qp,"")}static parseTrackName(e){let t=t0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);n0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let c=r[o];if(c.name===t||c.uuid===t)return c;let h=n(c.children);if(h)return h}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let a=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===a){a=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(a!==void 0){if(e[a]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[a]}}let o=e[i];if(o===void 0){let a=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+a+"."+i+" but it wasn't found.",e)}let c=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?c=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=class{constructor(s,e,t){let n=t||_t.parseTrackName(e);this._targetGroup=s,this._bindings=s.subscribe_(e,n)}getValue(s,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(s,e)}setValue(s,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(s,e)}bind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].bind()}unbind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].unbind()}},_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray],_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var af=new Float32Array(1);var Us=class{constructor(e,t,n=0,i=1/0){this.ray=new ei(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Zc(e,this,n,t),n.sort($h),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Zc(e[i],this,n,t);return n.sort($h),n}};function $h(s,e){return s.distance-e.distance}function Zc(s,e,t,n){if(s.layers.test(e.layers)&&s.raycast(e,t),n===!0){let i=s.children;for(let r=0,o=i.length;r<o;r++)Zc(i[r],e,t,!0)}}var wr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Nt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var cf=new Ee;var lf=new D,hf=new D;var df=new D;var uf=new D,pf=new Qe,ff=new Qe;var mf=new D,gf=new Te,yf=new Te;var br=class extends wc{constructor(e=10,t=10,n=4473924,i=8947848){n=new Te(n),i=new Te(i);let r=t/2,o=e/t,c=e/2,h=[],a=[];for(let d=0,u=0,p=-c;d<=t;d++,p+=o){h.push(-c,0,p,c,0,p),h.push(p,0,-c,p,0,c);let m=d===r?n:i;m.toArray(a,u),u+=3,m.toArray(a,u),u+=3,m.toArray(a,u),u+=3,m.toArray(a,u),u+=3}let l=new at;l.setAttribute("position",new Xe(h,3)),l.setAttribute("color",new Xe(a,3)),super(l,new Go({vertexColors:!0,toneMapped:!1})),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var Ef=new D,vf=new D,xf=new D;var _f=new D,Mf=new fr;var wf=new fn;var bf=new D;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var ta=[{id:"furn_bed",name:"\u6696\u85CD\u7761\u888B\u5E8A",icon:"\u{1F6CF}\uFE0F",price:0,desc:"\u521D\u671F\u8D08\u9001\u7684\u8212\u9069\u6C42\u751F\u7761\u888B\u3002"},{id:"furn_rug",name:"\u6696\u6A58\u7DE8\u7E54\u5730\u6BEF",icon:"\u{1F9F6}",price:0,desc:"\u92EA\u5728\u5E33\u7BF7\u4E2D\u592E\u7684\u6EAB\u6696\u5730\u6BEF\u3002"},{id:"furn_lantern",name:"\u9B54\u6676\u71DF\u71C8\u67B6",icon:"\u{1F3EE}",price:60,desc:"\u6563\u767C\u9752\u91D1\u5FAE\u5149\u7684\u9B54\u6676\u7ACB\u71C8\u3002"},{id:"furn_table",name:"\u539F\u6728\u5C0F\u8336\u51E0",icon:"\u{1FA91}",price:80,desc:"\u64FA\u653E\u8336\u676F\u8207\u7B46\u8A18\u7684\u5BE6\u6728\u5C0F\u684C\u3002"},{id:"furn_plant",name:"\u7FE0\u7DA0\u76C6\u683D",icon:"\u{1FAB4}",price:50,desc:"\u70BA\u5E33\u7BF7\u589E\u6DFB\u751F\u6C23\u7684\u6D6E\u5CF6\u690D\u683D\u3002"},{id:"furn_trophy",name:"\u9EC3\u91D1\u9B54\u6676\u64FA\u98FE",icon:"\u{1F48E}",price:160,desc:"\u9583\u8000\u5962\u83EF\u5149\u8292\u7684\u5CF6\u5DBC\u7D00\u5FF5\u6C34\u6676\u3002"}],Ot={sweet_potato:{id:"sweet_potato",name:"\u5730\u74DC",seedName:"\u5730\u74DC\u82D7",icon:"\u{1F360}",seedPrice:0,growSec:600,sellPrice:12,feedBoost:.2,color:"#a84a7a",leafColor:"#579c68"},corn:{id:"corn",name:"\u7389\u7C73",seedName:"\u7389\u7C73\u7A2E\u5B50",icon:"\u{1F33D}",seedPrice:10,growSec:1500,sellPrice:24,feedBoost:.35,color:"#fbbf24",leafColor:"#579c68"},tomato:{id:"tomato",name:"\u756A\u8304",seedName:"\u756A\u8304\u7A2E\u5B50",icon:"\u{1F345}",seedPrice:20,growSec:3600,sellPrice:45,feedBoost:.5,color:"#ef4444",leafColor:"#3d7c54"},strawberry:{id:"strawberry",name:"\u6D77\u5CF6\u8349\u8393",seedName:"\u8349\u8393\u7A2E\u5B50",icon:"\u{1F353}",seedPrice:35,growSec:7200,sellPrice:75,feedBoost:.65,color:"#f43f5e",leafColor:"#4da365"},pumpkin:{id:"pumpkin",name:"\u9EC3\u91D1\u5357\u74DC",seedName:"\u5357\u74DC\u7A2E\u5B50",icon:"\u{1F383}",seedPrice:60,growSec:14400,sellPrice:130,feedBoost:.8,color:"#f97316",leafColor:"#3d7c54"}},St={chicken:{id:"chicken",name:"\u5C0F\u96DE",eggName:"\u5C0F\u96DE\u86CB",icon:"\u{1F423}",animalIcon:"\u{1F414}",eggPrice:25,hatchSec:900,growSec:2700,meatId:"meat_chicken",meatName:"\u751F\u96DE\u8089",meatIcon:"\u{1F357}",meatSellPrice:60,bodyColor:"#fff8e7",accentColor:"#e65239",scale:.72,favCrop:"corn",byproduct:{id:"prod_egg_chicken",name:"\u65B0\u9BAE\u96DE\u86CB",icon:"\u{1F95A}",sellPrice:22,intervalSec:720}},duck:{id:"duck",name:"\u5C0F\u9D28",eggName:"\u5C0F\u9D28\u86CB",icon:"\u{1F95A}",animalIcon:"\u{1F986}",eggPrice:45,hatchSec:1800,growSec:5400,meatId:"meat_duck",meatName:"\u751F\u9D28\u8089",meatIcon:"\u{1F356}",meatSellPrice:105,bodyColor:"#f7e07e",accentColor:"#eb8a2f",scale:.8,favCrop:"tomato",byproduct:{id:"prod_egg_duck",name:"\u65B0\u9BAE\u9D28\u86CB",icon:"\u{1F95A}\u2728",sellPrice:38,intervalSec:1080}},pig:{id:"pig",name:"\u5C0F\u8C6C",eggName:"\u5C0F\u8C6C\u86CB",icon:"\u{1FA77}",animalIcon:"\u{1F437}",eggPrice:75,hatchSec:2700,growSec:9e3,meatId:"meat_pig",meatName:"\u751F\u8C6C\u8089",meatIcon:"\u{1F953}",meatSellPrice:175,bodyColor:"#f7b2be",accentColor:"#de7c90",scale:.96,favCrop:"sweet_potato",byproduct:null},sheep:{id:"sheep",name:"\u5C0F\u7DBF\u7F8A",eggName:"\u7DBF\u7F8A\u86CB",icon:"\u{1F411}",animalIcon:"\u{1F411}",eggPrice:90,hatchSec:3e3,growSec:10800,meatId:"meat_sheep",meatName:"\u9BAE\u5AE9\u7F8A\u8089",meatIcon:"\u{1F356}",meatSellPrice:210,bodyColor:"#f8fafc",accentColor:"#cbd5e1",scale:.94,favCrop:"strawberry",byproduct:{id:"prod_wool",name:"\u84EC\u9B06\u7F8A\u6BDB",icon:"\u{1F9F6}",sellPrice:95,intervalSec:1680}},cow:{id:"cow",name:"\u5C0F\u725B",eggName:"\u5C0F\u725B\u86CB",icon:"\u{1F90D}",animalIcon:"\u{1F42E}",eggPrice:120,hatchSec:3600,growSec:14400,meatId:"meat_cow",meatName:"\u9802\u7D1A\u725B\u8089",meatIcon:"\u{1F969}",meatSellPrice:280,bodyColor:"#f5f5f5",accentColor:"#333333",scale:1.12,favCrop:"pumpkin",byproduct:{id:"prod_milk",name:"\u9999\u9187\u9BAE\u5976",icon:"\u{1F95B}",sellPrice:65,intervalSec:1440}}},Bs=[{id:"dish_roasted_sweet_potato",name:"\u70AD\u70E4\u5730\u74DC",icon:"\u{1F360}\u{1F525}",station:"campfire",ingredients:{crop_sweet_potato:1},sellPrice:20,desc:"\u71DF\u706B\u6162\u70E4\u51FA\u7684\u871C\u9999\u5730\u74DC\uFF0C\u7834\u7522\u7FFB\u8EAB\u795E\u7269\u3002"},{id:"dish_butter_corn",name:"\u5976\u6CB9\u70E4\u7389\u7C73",icon:"\u{1F33D}\u{1F525}",station:"campfire",ingredients:{crop_corn:1},sellPrice:40,desc:"\u7126\u9999\u751C\u8106\u7684\u71DF\u706B\u70E4\u7389\u7C73\u3002"},{id:"dish_grilled_chicken",name:"\u70AD\u70E4\u96DE\u817F\u6392",icon:"\u{1F357}\u{1F525}",station:"campfire",ingredients:{meat_chicken:1},sellPrice:95,desc:"\u5916\u76AE\u9165\u8106\u3001\u8089\u6C41\u98FD\u6EFF\u7684\u76F4\u706B\u70E4\u96DE\u817F\u3002"},{id:"dish_omelet",name:"\u6D77\u5CF6\u5AE9\u714E\u86CB\u6372",icon:"\u{1F373}\u{1F345}",station:"campfire",ingredients:{prod_egg_chicken:1,crop_tomato:1},sellPrice:85,desc:"\u65B0\u9BAE\u96DE\u86CB\u642D\u914D\u591A\u6C41\u756A\u8304\u714E\u51FA\u7684\u91D1\u9EC3\u86CB\u6372\u3002"},{id:"dish_tomato_soup",name:"\u7FA9\u5F0F\u756A\u8304\u6FC3\u6E6F",icon:"\u{1F345}\u{1F372}",station:"kitchen",ingredients:{crop_tomato:1},sellPrice:75,desc:"\u9178\u751C\u6FC3\u90C1\u7684\u9444\u9435\u934B\u71C9\u6E6F\u3002"},{id:"dish_salted_duck_egg",name:"\u9EC3\u91D1\u9E79\u9D28\u86CB",icon:"\u{1F95A}\u{1F525}",station:"kitchen",ingredients:{prod_egg_duck:1},sellPrice:65,desc:"\u6CB9\u9999\u8D77\u6C99\u7684\u79D8\u88FD\u6D77\u5CF6\u9E79\u9D28\u86CB\u3002"},{id:"dish_strawberry_jam",name:"\u6D77\u5CF6\u8349\u8393\u679C\u91AC",icon:"\u{1F353}\u{1FAD9}",station:"kitchen",ingredients:{crop_strawberry:1},sellPrice:125,desc:"\u624B\u5DE5\u6162\u71AC\u7684\u9999\u751C\u679C\u91AC\uFF0C\u78BC\u982D\u5546\u5E97\u71B1\u92B7\u4E2D\u3002"},{id:"dish_strawberry_milk",name:"\u6D77\u5CF6\u8349\u8393\u725B\u5976",icon:"\u{1F353}\u{1F95B}",station:"kitchen",ingredients:{prod_milk:1,crop_strawberry:1},sellPrice:185,desc:"\u9999\u9187\u9BAE\u5976\u8ABF\u548C\u9BAE\u751C\u8349\u8393\uFF0C\u71DF\u5730\u4EBA\u6C23\u98F2\u54C1\u3002"},{id:"dish_pumpkin_soup",name:"\u9EC3\u91D1\u5357\u74DC\u6FC3\u6E6F",icon:"\u{1F383}\u{1F372}",station:"kitchen",ingredients:{crop_pumpkin:1},sellPrice:220,desc:"\u7DBF\u5BC6\u9999\u6FC3\u7684\u9AD8\u7D1A\u91D1\u9EC3\u6E6F\u54C1\u3002"},{id:"dish_creamy_pumpkin_soup",name:"\u5976\u6CB9\u6FC3\u90C1\u5357\u74DC\u6E6F",icon:"\u{1F95B}\u{1F383}",station:"kitchen",ingredients:{prod_milk:1,crop_pumpkin:1},sellPrice:280,desc:"\u52A0\u5165\u9BAE\u5976\u71AC\u716E\u7684\u6975\u81F4\u6FC3\u90C1\u5357\u74DC\u6E6F\u3002"},{id:"dish_roast_duck",name:"\u8106\u76AE\u70E4\u9D28",icon:"\u{1F986}\u{1F525}",station:"kitchen",ingredients:{meat_duck:1},sellPrice:165,desc:"\u6CB9\u4EAE\u9165\u8106\u7684\u79D8\u88FD\u6D77\u5CF6\u70E4\u9D28\u3002"},{id:"dish_smoked_bacon",name:"\u7159\u71FB\u57F9\u6839\u6392",icon:"\u{1F953}\u2728",station:"kitchen",ingredients:{meat_pig:1},sellPrice:280,desc:"\u679C\u6728\u7159\u71FB\u539A\u5207\u8C5A\u8089\uFF0C\u9999\u6C23\u56DB\u6EA2\u3002"},{id:"dish_roast_lamb",name:"\u8FF7\u8FED\u9999\u70E4\u7F8A\u6392",icon:"\u{1F356}\u{1F33F}",station:"kitchen",ingredients:{meat_sheep:1},sellPrice:340,desc:"\u5916\u7126\u88E1\u5AE9\u7684\u6D77\u5CF6\u9999\u8349\u70E4\u7F8A\u6392\u3002"},{id:"dish_charcoal_steak",name:"\u539A\u5207\u70AD\u70E4\u725B\u6392",icon:"\u{1F969}\u{1F525}",station:"kitchen",ingredients:{meat_cow:1},sellPrice:450,desc:"\u4E94\u661F\u7D1A\u4E3B\u5EDA\u706B\u5019\u714E\u70E4\u7684\u9802\u7D1A\u725B\u6392\u3002"},{id:"dish_chicken_corn_soup",name:"\u9109\u6751\u96DE\u8089\u6FC3\u6E6F",icon:"\u{1F372}\u{1F357}",station:"kitchen",ingredients:{crop_corn:1,meat_chicken:1},sellPrice:150,desc:"\u7389\u7C73\u8207\u96DE\u8089\u4EA4\u7E54\u7684\u6696\u80C3\u62DB\u724C\u6E6F\u3002"},{id:"dish_pumpkin_pork",name:"\u9EC3\u91D1\u5357\u74DC\u7099\u71D2\u8C5A\u6392",icon:"\u{1F383}\u{1F953}",station:"kitchen",ingredients:{crop_pumpkin:1,meat_pig:1},sellPrice:560,desc:"\u5357\u74DC\u6CE5\u642D\u914D\u7126\u9999\u8C5A\u6392\uFF0C\u9AD8\u50F9\u5BB4\u5BA2\u4F73\u991A\u3002"},{id:"dish_beef_tomato_stew",name:"\u7D05\u9152\u756A\u8304\u71C9\u725B\u8089",icon:"\u{1F345}\u{1F969}",station:"kitchen",ingredients:{crop_tomato:1,meat_cow:1},sellPrice:580,desc:"\u71DF\u5730\u6700\u9AD8\u968E\u6599\u7406\uFF01\u5165\u53E3\u5373\u5316\u7684\u6975\u54C1\u71C9\u8089\u3002"}],Rt={pine:{id:"pine",name:"\u677E\u6A39",seedlingName:"\u677E\u6A39\u82D7",icon:"\u{1F332}",seedPrice:12,growSec:720,woodId:"wood_pine",woodName:"\u677E\u6728\u539F\u6728",woodIcon:"\u{1FAB5}",woodQty:2,decorId:"decor_pine",decorName:"\u88DD\u98FE\u677E\u6A39",sellPrice:12},oak:{id:"oak",name:"\u6A61\u6A39",seedlingName:"\u6A61\u6A39\u82D7",icon:"\u{1F333}",seedPrice:35,growSec:2100,woodId:"wood_oak",woodName:"\u6A61\u6728\u539A\u677F",woodIcon:"\u{1FAB5}",woodQty:2,decorId:"decor_oak",decorName:"\u88DD\u98FE\u6A61\u6A39",sellPrice:35},sakura:{id:"sakura",name:"\u6AFB\u82B1\u6A39",seedlingName:"\u6AFB\u82B1\u6A39\u82D7",icon:"\u{1F338}",seedPrice:80,growSec:5400,woodId:"wood_sakura",woodName:"\u73CD\u7A00\u6AFB\u6728",woodIcon:"\u{1FAB5}",woodQty:2,decorId:"decor_sakura",decorName:"\u88DD\u98FE\u6AFB\u82B1\u6A39",sellPrice:75}},ks=[{id:"craft_chair",name:"\u539F\u6728\u4F11\u9592\u6905",icon:"\u{1FA91}",ingredients:{wood_pine:2},sellPrice:36,desc:"\u677E\u6728\u88FD\u6210\u7684\u8F15\u5DE7\u4F11\u9592\u6728\u6905\uFF0C\u5BA4\u5167\u5916\u7686\u53EF\u64FA\u653E\u3002"},{id:"craft_bench",name:"\u7F8A\u6BDB\u9577\u6905",icon:"\u{1F6CB}\uFE0F",ingredients:{wood_pine:2,prod_wool:1},sellPrice:120,desc:"\u92EA\u4E0A\u84EC\u9B06\u7F8A\u6BDB\u5750\u588A\u7684\u96D9\u4EBA\u9577\u6905\uFF0C\u67D4\u8EDF\u8212\u9069\u3002"},{id:"craft_fence",name:"\u6A61\u6728\u82B1\u67B6\u6B04",icon:"\u{1FAB4}",ingredients:{wood_oak:2},sellPrice:85,desc:"\u8CEA\u611F\u539A\u5BE6\u7684\u6A61\u6728\u82B1\u69FD\u570D\u6B04\uFF0C\u70BA\u71DF\u5730\u589E\u6DFB\u751F\u6C23\u3002"},{id:"craft_carpet",name:"\u6696\u5FC3\u7F8A\u6BDB\u6BEF",icon:"\u{1F9F6}",ingredients:{prod_wool:2},sellPrice:190,desc:"\u7D14\u624B\u5DE5\u7DE8\u7E54\u7684\u539A\u5BE6\u7F8A\u6BDB\u5730\u6BEF\uFF0C\u6EAB\u6696\u53C8\u6C23\u6D3E\u3002"},{id:"craft_table",name:"\u6A61\u6728\u5713\u9910\u684C",icon:"\u{1FAB5}",ingredients:{wood_oak:3,wood_pine:1},sellPrice:140,desc:"\u539A\u5BE6\u6A61\u6728\u62FC\u63A5\u7684\u5713\u5F62\u9910\u684C\uFF0C\u805A\u6703\u91CE\u9910\u5FC5\u5099\u3002"},{id:"craft_swing",name:"\u6AFB\u82B1\u96D9\u4EBA\u97A6\u97C6",icon:"\u{1F338}",ingredients:{wood_sakura:2,prod_wool:1},sellPrice:260,desc:"\u5922\u5E7B\u6AFB\u6728\u6253\u9020\u7684\u96D9\u4EBA\u5EAD\u5712\u97A6\u97C6\uFF0C\u5CF6\u5DBC\u4EBA\u6C23\u9020\u666F\u3002"},{id:"craft_gazebo",name:"\u6AFB\u6728\u548C\u98A8\u6DBC\u4EAD",icon:"\u{1F3EE}",ingredients:{wood_sakura:3,wood_oak:2,prod_wool:2},sellPrice:520,desc:"\u73CD\u7A00\u6AFB\u6728\u8207\u7F8A\u6BDB\u7E54\u5E33\u6253\u9020\u7684\u5962\u83EF\u6D77\u5CF6\u6DBC\u4EAD\uFF01"}],na=[{id:"shop_tv",name:"\u5FA9\u53E4\u6620\u50CF\u7BA1\u96FB\u8996",icon:"\u{1F4FA}",price:4800,desc:"\u5546\u8239\u5E36\u4F86\u7684\u5F69\u8272\u96FB\u8996\uFF0C\u5929\u7DDA\u9084\u6536\u5F97\u5230\u6D77\u5CF6\u983B\u9053\uFF01"},{id:"shop_fridge",name:"\u96D9\u9580\u5C0F\u51B0\u7BB1",icon:"\u{1F9CA}",price:6800,desc:"\u5FA9\u53E4\u8584\u8377\u7DA0\u96FB\u51B0\u7BB1\uFF0C\u51B0\u93AE\u679C\u6C41\u8207\u98DF\u6750\u5FC5\u5099\u3002"},{id:"shop_gramophone",name:"\u9ED1\u81A0\u7559\u8072\u6A5F",icon:"\u{1F4FB}",price:3500,desc:"\u9EC3\u9285\u5587\u53ED\u7559\u8072\u6A5F\uFF0C\u70BA\u71DF\u5730\u8207\u5C0F\u5C4B\u64AD\u653E\u7235\u58EB\u6A02\u3002"},{id:"shop_coffee",name:"\u7FA9\u5F0F\u5496\u5561\u6A5F",icon:"\u2615",price:5600,desc:"\u4E0D\u93FD\u92FC\u6FC3\u7E2E\u5496\u5561\u6A5F\uFF0C\u65E9\u6668\u4F86\u676F\u9999\u9187\u6D77\u5CF6\u62FF\u9435\u3002"},{id:"shop_arcade",name:"\u8FF7\u4F60\u8857\u6A5F\u53F0",icon:"\u{1F579}\uFE0F",price:9500,desc:"\u61F7\u820A\u50CF\u7D20\u98A8\u904A\u6232\u6A5F\u53F0\uFF0C\u87A2\u5E55\u9583\u720D\u9713\u8679\u5149\u5F69\uFF01"},{id:"shop_aquarium",name:"\u73CA\u745A\u71B1\u5E36\u9B5A\u7F38",icon:"\u{1F420}",price:12e3,desc:"\u767C\u5149\u85CD\u6D77\u73BB\u7483\u6C34\u65CF\u7BB1\uFF0C\u88E1\u9762\u6709\u71B1\u5E36\u9B5A\u60A0\u6E38\u3002"}],Pn=[...ks,...na],qe={};Object.values(Ot).forEach(s=>{qe[`seed_${s.id}`]={id:`seed_${s.id}`,name:s.seedName,icon:`${s.icon}\u{1F331}`,category:"seed",cropId:s.id,buyPrice:s.seedPrice,sellPrice:0},qe[`crop_${s.id}`]={id:`crop_${s.id}`,name:s.name,icon:s.icon,category:"crop",cropId:s.id,sellPrice:s.sellPrice,feedBoost:s.feedBoost}});Object.values(Rt).forEach(s=>{qe[`seedling_${s.id}`]={id:`seedling_${s.id}`,name:s.seedlingName,icon:`${s.icon}\u{1F331}`,category:"seedling",treeId:s.id,buyPrice:s.seedPrice,sellPrice:0},qe[s.woodId]={id:s.woodId,name:s.woodName,icon:s.woodIcon,category:"wood",treeId:s.id,sellPrice:s.sellPrice},qe[s.decorId]={id:s.decorId,name:s.decorName,icon:s.icon,category:"decor_tree",treeId:s.id,sellPrice:s.sellPrice*2}});ks.forEach(s=>{qe[s.id]={id:s.id,name:s.name,icon:s.icon,category:"craft_furn",furnId:s.id,sellPrice:s.sellPrice}});na.forEach(s=>{qe[s.id]={id:s.id,name:s.name,icon:s.icon,category:"shop_furn",furnId:s.id,buyPrice:s.price,sellPrice:Math.floor(s.price*.5)}});Object.values(St).forEach(s=>{qe[`egg_${s.id}`]={id:`egg_${s.id}`,name:s.eggName,icon:s.icon,category:"egg",animalId:s.id,buyPrice:s.eggPrice,sellPrice:Math.floor(s.eggPrice*.5)},qe[s.meatId]={id:s.meatId,name:s.meatName,icon:s.meatIcon,category:"meat",animalId:s.id,sellPrice:s.meatSellPrice},s.byproduct&&(qe[s.byproduct.id]={id:s.byproduct.id,name:s.byproduct.name,icon:s.byproduct.icon,category:"byproduct",animalId:s.id,sellPrice:s.byproduct.sellPrice})});Bs.forEach(s=>{qe[s.id]={id:s.id,name:s.name,icon:s.icon,category:"dish",sellPrice:s.sellPrice}});var vi=[{id:"kitchen",name:"\u89E3\u9396\u6599\u7406\u53F0\u8207\u9444\u9435\u934B",icon:"\u{1F372}",price:450,desc:"\u5728\u71DF\u706B\u65C1\u67B6\u8A2D\u6599\u7406\u53F0\uFF0C\u89E3\u9396\u9AD8\u50F9\u6E6F\u54C1\u3001\u70E4\u9D28\u3001\u725B\u6392\u8207\u8907\u5408\u8C6A\u83EF\u6599\u7406\uFF01"},{id:"farm_9",name:"\u64F4\u5145\u8FB2\u5730\uFF086 \u2192 9 \u683C\uFF09",icon:"\u{1F33E}",price:500,desc:"\u958B\u58BE\u66F4\u591A\u80A5\u6C83\u571F\u5730\uFF0C\u4E00\u6B21\u7A2E\u690D 9 \u683C\u4F5C\u7269\u3002"},{id:"farm_12",name:"\u64F4\u5145\u8FB2\u5730\uFF089 \u2192 12 \u683C\uFF09",icon:"\u{1F33B}",price:1200,requires:"farm_9",desc:"\u89E3\u9396\u5168\u90E8 12 \u683C\u9EC3\u91D1\u8FB2\u5730\uFF0C\u6253\u9020\u9AD8\u6548\u8FB2\u5834\u3002"},{id:"farm_greenhouse",name:"\u6649\u7D1A\u6EAB\u5BA4\u8FB2\u7530\uFF08\u7B2C\u4E00\u8FB2\u7530\u52A0\u901F 35%\uFF09",icon:"\u{1F33F}",price:2800,requires:"farm_12",desc:"\u70BA\u7B2C\u4E00\u8FB2\u7530\u642D\u8A2D\u6046\u6EAB\u73BB\u7483\u6EAB\u5BA4\uFF0C\u7B2C\u4E00\u8FB2\u7530\u4F5C\u7269\u6210\u9577\u52A0\u901F 35%\uFF08\u53EF\u8207\u6F86\u6C34\u758A\u52A0\uFF09\uFF01"},{id:"farm2_unlock",name:"\u958B\u95E2\u7B2C\u4E8C\u8FB2\u7530\uFF08\u89E3\u9396 6 \u683C\uFF09",icon:"\u{1F33E}\u2728",price:1500,desc:"\u5728\u7A7A\u5CF6\u5317\u5074\u7368\u7ACB\u958B\u95E2\u7B2C\u4E8C\u5EA7\u8FB2\u7530\uFF0C\u984D\u5916\u7372\u5F97 6 \u683C\u53EF\u8015\u4F5C\u571F\u5730\uFF08\u8207\u7B2C\u4E00\u8FB2\u7530\u4E92\u4E0D\u5F71\u97FF\uFF09\uFF01"},{id:"farm2_9",name:"\u64F4\u5145\u7B2C\u4E8C\u8FB2\u7530\uFF086 \u2192 9 \u683C\uFF09",icon:"\u{1F33E}",price:2200,requires:"farm2_unlock",desc:"\u958B\u58BE\u7B2C\u4E8C\u8FB2\u7530\u66F4\u591A\u80A5\u6C83\u571F\u5730\uFF0C\u64F4\u5145\u81F3 9 \u683C\u4F5C\u7269\u3002"},{id:"farm2_12",name:"\u64F4\u5145\u7B2C\u4E8C\u8FB2\u7530\uFF089 \u2192 12 \u683C\uFF09",icon:"\u{1F33B}",price:3200,requires:"farm2_9",desc:"\u89E3\u9396\u7B2C\u4E8C\u8FB2\u7530\u5168\u90E8 12 \u683C\u9EC3\u91D1\u8FB2\u5730\u3002"},{id:"farm2_greenhouse",name:"\u6649\u7D1A\u7B2C\u4E8C\u6EAB\u5BA4\u8FB2\u7530\uFF08\u7B2C\u4E8C\u8FB2\u7530\u52A0\u901F 35%\uFF09",icon:"\u{1F33F}\u2728",price:4500,requires:"farm2_12",desc:"\u70BA\u7B2C\u4E8C\u8FB2\u7530\u642D\u8A2D\u6046\u6EAB\u73BB\u7483\u6EAB\u5BA4\uFF0C\u7B2C\u4E8C\u8FB2\u7530\u4F5C\u7269\u6210\u9577\u52A0\u901F 35%\uFF08\u53EF\u8207\u6F86\u6C34\u758A\u52A0\uFF09\uFF01"},{id:"forest_6",name:"\u64F4\u5EFA\u6797\u5834\uFF084 \u2192 6 \u683C\uFF09",icon:"\u{1F332}",price:600,desc:"\u64F4\u5927\u5CF6\u5DBC\u6797\u5834\u9762\u7A4D\uFF0C\u540C\u6642\u683D\u7A2E\u6700\u591A 6 \u68F5\u6A39\u6728\u3002"},{id:"forest_9",name:"\u6649\u7D1A\u5927\u578B\u6797\u5834\uFF086 \u2192 9 \u683C\uFF09",icon:"\u{1F333}",price:1500,requires:"forest_6",desc:"\u5C07\u6797\u5834\u64F4\u5EFA\u81F3 9 \u683C\u6EFF\u7DE8\uFF0C\u7A69\u5B9A\u7522\u51FA\u5927\u91CF\u9AD8\u7D1A\u6728\u6750\u8207\u88DD\u98FE\u6A39\uFF01"},{id:"pen_6",name:"\u64F4\u5145\u52D5\u7269\u570D\u6B04\uFF083 \u2192 6 \u96BB\uFF09",icon:"\u{1F3E1}",price:750,desc:"\u64F4\u5927\u7B2C\u4E00\u7267\u5834\u570D\u6B04\u8207\u8A2D\u65BD\uFF0C\u540C\u6642\u5B75\u5316\u8207\u98FC\u990A\u6700\u591A 6 \u96BB\u52D5\u7269\u3002"},{id:"pen_9",name:"\u6649\u7D1A\u5927\u578B\u7267\u5834\uFF086 \u2192 9 \u96BB\uFF09",icon:"\u{1F33E}\u{1F3E1}",price:1800,requires:"pen_6",desc:"\u5927\u5E45\u64F4\u5EFA\u7B2C\u4E00\u7267\u5834\u8349\u5730\u8207\u570D\u6B04\u7A7A\u9593\uFF0C\u6700\u591A\u540C\u6642\u98FC\u990A 9 \u96BB\u52D5\u7269\uFF01"},{id:"pen_nursery",name:"\u6649\u7D1A\u6046\u6EAB\u751F\u614B\u7267\u5834\uFF08\u7B2C\u4E00\u7267\u5834\u52A0\u901F 35%\uFF09",icon:"\u{1F31F}",price:3500,requires:"pen_9",desc:"\u70BA\u7B2C\u4E00\u7267\u5834\u642D\u8A2D\u6046\u6EAB\u80B2\u5E7C\u68DA\uFF0C\u7B2C\u4E00\u7267\u5834\u52D5\u7269\u5B75\u5316\u8207\u6210\u9577\u901F\u5EA6\u63D0\u5347 35%\uFF01"},{id:"pen2_unlock",name:"\u64F4\u5EFA\u7B2C\u4E8C\u7267\u5834\uFF08\u89E3\u9396 3 \u96BB\uFF09",icon:"\u{1F3E1}\u2728",price:2e3,desc:"\u5728\u7A7A\u5CF6\u5357\u5074\u8349\u5730\u7368\u7ACB\u64F4\u5EFA\u7B2C\u4E8C\u5EA7\u7267\u5834\uFF0C\u984D\u5916\u7372\u5F97 3 \u96BB\u52D5\u7269\u98FC\u990A\u7A7A\u9593\uFF08\u8207\u7B2C\u4E00\u7267\u5834\u4E92\u4E0D\u5F71\u97FF\uFF09\uFF01"},{id:"pen2_6",name:"\u64F4\u5145\u7B2C\u4E8C\u7267\u5834\u570D\u6B04\uFF083 \u2192 6 \u96BB\uFF09",icon:"\u{1F3E1}",price:2800,requires:"pen2_unlock",desc:"\u64F4\u5927\u7B2C\u4E8C\u7267\u5834\u570D\u6B04\u8207\u8A2D\u65BD\uFF0C\u7B2C\u4E8C\u7267\u5834\u53EF\u98FC\u990A\u6700\u591A 6 \u96BB\u52D5\u7269\u3002"},{id:"pen2_9",name:"\u6649\u7D1A\u7B2C\u4E8C\u5927\u578B\u7267\u5834\uFF086 \u2192 9 \u96BB\uFF09",icon:"\u{1F33E}\u{1F3E1}",price:4e3,requires:"pen2_6",desc:"\u64F4\u5EFA\u7B2C\u4E8C\u7267\u5834\u8349\u5730\u7A7A\u9593\uFF0C\u7B2C\u4E8C\u7267\u5834\u6700\u591A\u540C\u6642\u98FC\u990A 9 \u96BB\u52D5\u7269\uFF01"},{id:"pen2_nursery",name:"\u6649\u7D1A\u7B2C\u4E8C\u6046\u6EAB\u7267\u5834\uFF08\u7B2C\u4E8C\u7267\u5834\u52A0\u901F 35%\uFF09",icon:"\u{1F31F}\u2728",price:5500,requires:"pen2_9",desc:"\u70BA\u7B2C\u4E8C\u7267\u5834\u642D\u8A2D\u6046\u6EAB\u80B2\u5E7C\u8A2D\u65BD\uFF0C\u7B2C\u4E8C\u7267\u5834\u52D5\u7269\u5B75\u5316\u8207\u6210\u9577\u901F\u5EA6\u63D0\u5347 35%\uFF01"},{id:"chest_40",name:"\u5347\u7D1A\u5E33\u7BF7\u5132\u7269\u7BB1\uFF0820 \u2192 40 \u683C\uFF09",icon:"\u{1F4E6}",price:350,desc:"\u64F4\u5145\u5E33\u7BF7\u5167\u7684\u5132\u7269\u7BB1\u5BB9\u91CF\uFF0C\u56E4\u7A4D\u66F4\u591A\u73CD\u8CB4\u98DF\u6750\u8207\u6599\u7406\u3002"},{id:"chest_60",name:"\u64F4\u5EFA\u5927\u578B\u5132\u7269\u7BB1\uFF0840 \u2192 60 \u683C\uFF09",icon:"\u{1F4E6}",price:800,requires:"chest_40",desc:"\u52A0\u88DD\u96D9\u5C64\u5BE6\u6728\u5132\u7269\u6AC3\uFF0C\u5BB9\u91CF\u63D0\u5347\u81F3 60 \u683C\u3002"},{id:"chest_80",name:"\u5347\u7D1A\u8C6A\u83EF\u5132\u7269\u5EAB\uFF0860 \u2192 80 \u683C\uFF09",icon:"\u{1F5C4}\uFE0F",price:1500,requires:"chest_60",desc:"\u6253\u9020\u5206\u985E\u4FDD\u9BAE\u5132\u7269\u5EAB\uFF0C\u8F15\u9B06\u5B58\u653E 80 \u4EF6\u7269\u8CC7\u3002"},{id:"chest_100",name:"\u6649\u7D1A\u7D42\u6975\u9B54\u6676\u5009\u5EAB\uFF0880 \u2192 100 \u683C\uFF09",icon:"\u{1F48E}\u{1F4E6}",price:2500,requires:"chest_80",desc:"\u6CE8\u5165\u9B54\u6676\u4FDD\u9BAE\u6280\u8853\u7684\u9802\u7D1A\u5009\u5EAB\uFF0C\u6700\u5927\u5BB9\u91CF\u64F4\u5145\u81F3 100 \u683C\uFF01"},{id:"tent_lv2",name:"\u5347\u7D1A\u96D9\u5C64\u5E06\u5E03\u5927\u5E33\u7BF7\uFF08Lv.1 \u2192 Lv.2\uFF09",icon:"\u26FA",price:2500,requires:["farm_9","pen_6"],desc:"\u689D\u4EF6\uFF1A\u7B2C\u4E00\u8FB2\u7530 9 \u683C + \u7B2C\u4E00\u7267\u5834 6 \u96BB\u3002\u5347\u7D1A\u5F8C\u4EAB\u3010\u6BCF\u5C0F\u6642\u56FA\u5B9A\u6536\u76CA +30 \u5E63\u3011\u8207\u3010\u5168\u7522\u7269\u552E\u50F9 +5%\u3011\uFF01"},{id:"tent_lv3",name:"\u6539\u5EFA\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B\uFF08Lv.2 \u2192 Lv.3\uFF09",icon:"\u{1FAB5}",price:6500,requires:["tent_lv2","farm2_unlock","pen2_unlock"],desc:"\u689D\u4EF6\uFF1ALv.2 \u5927\u5E33\u7BF7 + \u7B2C\u4E8C\u8FB2\u7530 + \u7B2C\u4E8C\u7267\u5834\u3002\u6539\u5EFA\u5F8C\u4EAB\u3010\u6BCF\u5C0F\u6642\u56FA\u5B9A\u6536\u76CA +80 \u5E63\u3011\u8207\u3010\u5168\u7522\u7269\u552E\u50F9 +12%\u3011\uFF01"},{id:"tent_lv4",name:"\u6649\u7D1A\u77F3\u780C\u838A\u5712\u5B85\u90B8\uFF08Lv.3 \u2192 Lv.4\uFF09",icon:"\u{1F3F0}",price:15e3,requires:["tent_lv3","farm_greenhouse","pen_nursery"],desc:"\u689D\u4EF6\uFF1ALv.3 \u5C0F\u5C4B + \u7B2C\u4E00\u6EAB\u5BA4 + \u7B2C\u4E00\u6046\u6EAB\u7267\u5834\u3002\u6649\u7D1A\u5F8C\u4EAB\u3010\u6BCF\u5C0F\u6642\u56FA\u5B9A\u6536\u76CA +200 \u5E63\u3011\u8207\u3010\u5168\u7522\u7269\u552E\u50F9 +25%\u3011\uFF01"}],yd=[{id:"tent_group",name:"\u5E33\u7BF7\u8207\u5C0F\u5C4B\u5347\u7D1A",icon:"\u26FA",steps:["tent_lv2","tent_lv3","tent_lv4"]},{id:"kitchen_group",name:"\u6599\u7406\u53F0\u8207\u9444\u9435\u934B",icon:"\u{1F372}",steps:["kitchen"]},{id:"farm_group",name:"\u7B2C\u4E00\u8FB2\u7530\u64F4\u5145\u8207\u6EAB\u5BA4",icon:"\u{1F33E}",steps:["farm_9","farm_12","farm_greenhouse"]},{id:"farm2_group",name:"\u7B2C\u4E8C\u8FB2\u7530\u958B\u767C\u8207\u6EAB\u5BA4",icon:"\u{1F33E}\u2728",steps:["farm2_unlock","farm2_9","farm2_12","farm2_greenhouse"]},{id:"forest_group",name:"\u5CF6\u5DBC\u6797\u5834\u64F4\u5EFA",icon:"\u{1F332}",steps:["forest_6","forest_9"]},{id:"pen_group",name:"\u7B2C\u4E00\u7267\u5834\u64F4\u5EFA\u8207\u6046\u6EAB",icon:"\u{1F3E1}",steps:["pen_6","pen_9","pen_nursery"]},{id:"pen2_group",name:"\u7B2C\u4E8C\u7267\u5834\u958B\u767C\u8207\u6046\u6EAB",icon:"\u{1F3E1}\u2728",steps:["pen2_unlock","pen2_6","pen2_9","pen2_nursery"]},{id:"chest_group",name:"\u5E33\u7BF7\u5132\u7269\u7BB1\u64F4\u5BB9",icon:"\u{1F4E6}",steps:["chest_40","chest_60","chest_80","chest_100"]}];function Wt(s){let e=Math.max(0,Math.ceil(s));if(e<=0)return"\u5DF2\u5B8C\u6210";let t=Math.floor(e/3600),n=Math.floor(e%3600/60),i=e%60;return t>0?`${t}\u6642${n>0?n+"\u5206":""}`:n>0?`${n}\u5206${i>0&&n<5?i+"\u79D2":""}`:`${i}\u79D2`}var i0="tower_camp_v3_";function vd(){return{version:3,ownedFurniture:["furn_bed","furn_rug"],placedFurniture:["furn_bed","furn_rug"],upgrades:[],plots:Array.from({length:24},(s,e)=>({index:e,cropId:null,plantedAt:0,watered:!1})),forestPlots:Array.from({length:9},(s,e)=>({index:e,treeId:null,plantedAt:0,watered:!1})),placedDecors:[],incubators:[],animals:[],bag:{seed_sweet_potato:3,egg_chicken:1},chest:{},stats:{totalEarned:0,harvestedCrops:0,cookedDishes:0,raisedAnimals:0},updatedAt:0}}function Ed(s){let e=vd();if(!s||typeof s!="object")return e;let t=Array.from({length:24},(c,h)=>{let a=Array.isArray(s.plots)&&s.plots[h]?s.plots[h]:null;return{index:h,cropId:a&&Ot[a.cropId]?a.cropId:null,plantedAt:a&&Number(a.plantedAt)||0,watered:!!(a&&a.watered)}}),n=Array.from({length:9},(c,h)=>{let a=Array.isArray(s.forestPlots)&&s.forestPlots[h]?s.forestPlots[h]:null;return{index:h,treeId:a&&Rt[a.treeId]?a.treeId:null,plantedAt:a&&Number(a.plantedAt)||0,watered:!!(a&&a.watered)}}),i=Array.isArray(s.placedDecors)?s.placedDecors.filter(c=>c&&typeof c=="object"&&c.uid&&(Rt[c.treeId]||Pn.some(h=>h.id===c.furnId))).map(c=>{let h=!!Rt[c.treeId];return{uid:String(c.uid),itemId:String(c.itemId||(h?Rt[c.treeId].decorId:c.furnId)),...h?{treeId:String(c.treeId)}:{furnId:String(c.furnId)},x:Number(c.x)||0,z:Number(c.z)||0,rot:Number(c.rot)||0}}):[],r=new Set([...e.ownedFurniture,...Array.isArray(s.ownedFurniture)?s.ownedFurniture:[]]),o=Array.isArray(s.placedFurniture)?[...new Set(s.placedFurniture)].filter(c=>ta.some(h=>h.id===c)):[...e.placedFurniture];return{version:3,ownedFurniture:[...r],placedFurniture:o,upgrades:Array.isArray(s.upgrades)?[...new Set(s.upgrades)]:[],plots:t,forestPlots:n,placedDecors:i,incubators:Array.isArray(s.incubators)?s.incubators.filter(c=>c&&St[c.animalId]):[],animals:Array.isArray(s.animals)?s.animals.filter(c=>c&&St[c.animalId]):[],bag:s.bag&&typeof s.bag=="object"?{...s.bag}:{...e.bag},chest:s.chest&&typeof s.chest=="object"?{...s.chest}:{},stats:{...e.stats,...s.stats||{}},lastTentClaimAt:Number(s.lastTentClaimAt)||0,tentLayout:s.tentLayout&&typeof s.tentLayout=="object"?{placed:s.tentLayout.placed&&typeof s.tentLayout.placed=="object"?{...s.tentLayout.placed}:{},customPlaced:Array.isArray(s.tentLayout.customPlaced)?s.tentLayout.customPlaced.map(c=>({...c})):[],themeIdx:typeof s.tentLayout.themeIdx=="number"?s.tentLayout.themeIdx:null}:null,campLayout:s.campLayout&&typeof s.campLayout=="object"?s.campLayout:null,updatedAt:Number(s.updatedAt)||0}}var ia=class{constructor(){this.isEmbedded=window.parent&&window.parent!==window,this.isAuthenticated=!1,this.playerId="",this.guestId="guest",this.nickname="\u6C42\u751F\u5192\u96AA\u8005",this.coins=100,this.logs=[],this.skyMode="day",this.camp=vd(),this.listeners=new Set,this.toastListeners=new Set,this._syncTimer=null,this._lastCampMutationAt=0,this._lastSyncReason="",this._sessionInitialized=!1,this._loadLocalFallback(),this._setupBridge()}_storageKey(){return`${i0}${this.playerId||this.guestId||"local"}`}_loadLocalFallback(){try{let e=localStorage.getItem(this._storageKey());if(e){let t=JSON.parse(e);t.camp&&(this.camp=Ed(t.camp)),Number.isFinite(Number(t.coins))&&(this.coins=Math.max(0,Math.round(Number(t.coins)))),t.nickname&&(this.nickname=String(t.nickname))}}catch{}}_saveLocal(){try{localStorage.setItem(this._storageKey(),JSON.stringify({coins:this.coins,nickname:this.nickname,camp:this.camp,updatedAt:Date.now()}))}catch{}}_setupBridge(){try{window.parent&&window.parent.document&&window.parent.document.body.classList.contains("day-mode")&&(this.skyMode="day")}catch{}if(window.addEventListener("message",e=>{let t=e&&e.data;if(!(!t||typeof t!="object"))if(t.type==="TOWER_SESSION_SNAPSHOT"){let n=`${this.isAuthenticated?"auth":"guest"}:${this.playerId||this.guestId||"local"}`;this.isAuthenticated=!!t.isAuthenticated,this.playerId=t.playerId||"",this._hasAuthSnapshot=!!(t.isAuthenticated&&t.playerId),this.guestId=t.guestId||"guest";let i=`${this.isAuthenticated?"auth":"guest"}:${this.playerId||this.guestId||"local"}`,r=!this._sessionInitialized||n!==i;(t.skyMode==="day"||t.skyMode==="night")&&(this.skyMode=t.skyMode);let o=t.playerData||{};if(Number.isFinite(Number(o.coins))&&(this.coins=Math.max(0,Math.round(Number(o.coins)))),o.nickname&&(this.nickname=String(o.nickname)),typeof o.lastClaimDate=="string"&&(this.lastClaimDate=o.lastClaimDate),Array.isArray(o.logs)&&(this.logs=o.logs.slice(0,30)),!(!r&&(!!this._syncTimer||Date.now()-(this._lastCampMutationAt||0)<2500))&&(r&&this._loadLocalFallback(),o.camp)){let h=Ed(o.camp),a=Number(this.camp&&this.camp.updatedAt)||0,l=Number(h.updatedAt)||0;a===0||l>=a?this.camp=h:this._hasAuthSnapshot&&this._flushSync()}this._sessionInitialized=!0,this._saveLocal(),this.emit()}else t.type==="TOWER_HUB_BADGES"&&(Number.isFinite(Number(t.unreadSocial))&&(this.unreadSocial=Math.max(0,Number(t.unreadSocial))),Number.isFinite(Number(t.onlineCount))&&(this.onlineCount=Math.max(0,Number(t.onlineCount))),this.emit())}),this.isEmbedded){let e=()=>{this._syncTimer&&this._flushSync()};window.addEventListener("pagehide",e),window.addEventListener("beforeunload",e),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&e()});try{window.parent.postMessage({type:"TOWER_REQUEST_SESSION"},"*")}catch{}}}openHubModal(e){if(this.isEmbedded)try{window.parent.postMessage({type:"TOWER_OPEN_MODAL",modal:e},"*");return}catch{}window.location.href="../index.html"}claimDaily(){if(this.isEmbedded)try{window.parent.postMessage({type:"TOWER_CLAIM_DAILY"},"*");return}catch{}this.toast("\u8ACB\u5F9E\u4E3B\u9801\u958B\u555F\u4EE5\u9818\u53D6\u6BCF\u65E5\u7C3D\u5230\uFF01")}claimRelief(){if(this.isEmbedded)try{window.parent.postMessage({type:"TOWER_CLAIM_RELIEF"},"*");return}catch{}this.toast("\u8ACB\u5F9E\u4E3B\u9801\u958B\u555F\u4EE5\u9818\u53D6\u7834\u7522\u6551\u6FDF\u91D1\uFF01")}onChange(e){return this.listeners.add(e),()=>this.listeners.delete(e)}onToast(e){return this.toastListeners.add(e),()=>this.toastListeners.delete(e)}toast(e){this.toastListeners.forEach(t=>t(e))}emit(){this.listeners.forEach(e=>e(this))}_flushSync(){if(this._syncTimer&&(clearTimeout(this._syncTimer),this._syncTimer=null),!!this.isEmbedded)try{window.parent.postMessage({type:"TOWER_CHILD_PROFILE_SYNC",coins:this.coins,nickname:this.nickname,logs:this.logs.slice(0,30),camp:this.camp,fromAuth:!!this._hasAuthSnapshot,expectedPlayerId:this.playerId||"",persistCloud:!!this._hasAuthSnapshot,reason:this._lastSyncReason||""},"*")}catch{}}persist(e=""){let t=Date.now();this._lastCampMutationAt=t,this._lastSyncReason=e,this.camp&&typeof this.camp=="object"&&(this.camp.updatedAt=Math.max(t,(Number(this.camp.updatedAt)||0)+1)),this._saveLocal(),this.emit(),this.isEmbedded&&(this._syncTimer&&clearTimeout(this._syncTimer),this._syncTimer=setTimeout(()=>this._flushSync(),120))}exitToLobby(){(this._hasAuthSnapshot||!this.isEmbedded)&&(this.persist("\u524D\u5F80\u7A7A\u5CF6\u5927\u5EF3\u7E3D\u89BD"),this._flushSync()),this.isEmbedded?window.parent.postMessage({type:"TOWER_EXIT_GAME",targetFloor:"OVERVIEW"},"*"):window.location.href="../index.html"}flyToFloor(e){(this._hasAuthSnapshot||!this.isEmbedded)&&(this.persist(`\u642D\u4E58\u98DB\u8247\u524D\u5F80 ${e}`),this._flushSync()),this.isEmbedded?window.parent.postMessage({type:"TOWER_SWITCH_FLOOR",targetFloor:e},"*"):window.location.href=`../index.html?floor=${encodeURIComponent(e)}`}addLog(e,t){let n={time:new Date().toLocaleTimeString("zh-TW",{hour12:!1,hour:"2-digit",minute:"2-digit"}),floor:"1F",delta:e,label:t};this.logs=[n,...this.logs||[]].slice(0,30)}mutateCoins(e,t=""){let n=Math.round(this.coins+e);return n<0?!1:(this.coins=n,e>0&&(this.camp.stats.totalEarned+=e),t&&this.addLog(e,t),this.persist(t),!0)}hasUpgrade(e){return this.camp.upgrades.includes(e)}hasSecondFarm(){return this.hasUpgrade("farm2_unlock")}hasSecondPen(){return this.hasUpgrade("pen2_unlock")}getFarm1UnlockedCount(){return this.hasUpgrade("farm_12")?12:this.hasUpgrade("farm_9")?9:6}getFarm2UnlockedCount(){return this.hasSecondFarm()?this.hasUpgrade("farm2_12")?12:this.hasUpgrade("farm2_9")?9:6:0}isPlotUnlocked(e){return e>=0&&e<12?e<this.getFarm1UnlockedCount():e>=12&&e<24?e-12<this.getFarm2UnlockedCount():!1}getUnlockedPlotCount(){return this.getFarm1UnlockedCount()+this.getFarm2UnlockedCount()}getPen1Capacity(){return this.hasUpgrade("pen_9")?9:this.hasUpgrade("pen_6")?6:3}getPen2Capacity(){return this.hasSecondPen()?this.hasUpgrade("pen2_9")?9:this.hasUpgrade("pen2_6")?6:3:0}getPenCapacity(){return this.getPen1Capacity()+this.getPen2Capacity()}getChestCapacity(){return this.hasUpgrade("chest_100")?100:this.hasUpgrade("chest_80")?80:this.hasUpgrade("chest_60")?60:this.hasUpgrade("chest_40")?40:20}getTentLevel(){return this.hasUpgrade("tent_lv4")?4:this.hasUpgrade("tent_lv3")?3:this.hasUpgrade("tent_lv2")?2:1}getTentBuffs(){let e=this.getTentLevel();return e===4?{level:4,name:"\u77F3\u780C\u838A\u5712\u5B85\u90B8",incomePerHour:200,maxHours:24,sellBonusPct:25}:e===3?{level:3,name:"\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B",incomePerHour:80,maxHours:12,sellBonusPct:12}:e===2?{level:2,name:"\u96D9\u5C64\u5E06\u5E03\u5927\u5E33\u7BF7",incomePerHour:30,maxHours:12,sellBonusPct:5}:{level:1,name:"\u5192\u96AA\u5E06\u5E03\u5E33\u7BF7",incomePerHour:0,maxHours:0,sellBonusPct:0}}getTentAccumulatedIncome(e=Date.now()){let t=this.getTentBuffs();if(t.incomePerHour<=0)return{coins:0,hours:0,maxCoins:0,...t};let n=Number(this.camp.lastTentClaimAt)||e,i=Math.min(t.maxHours,Math.max(0,(e-n)/36e5));return{coins:Math.floor(i*t.incomePerHour),hours:i,maxCoins:t.incomePerHour*t.maxHours,...t}}claimTentIncome(){let e=this.getTentAccumulatedIncome();return e.incomePerHour<=0?(this.toast("\u26FA \u5347\u7D1A\u81F3 Lv.2 \u5927\u5E33\u7BF7\u5373\u53EF\u958B\u555F\u56FA\u5B9A\u6536\u76CA\uFF01"),0):e.coins<=0?(this.toast(`\u23F3 \u76EE\u524D\u7D2F\u7A4D\u4E2D\uFF0C\u6BCF\u5C0F\u6642\u7522\u51FA +${e.incomePerHour} \u5E63\uFF01`),0):(this.camp.lastTentClaimAt=Date.now(),this.mutateCoins(e.coins,`\u5E33\u7BF7\u56FA\u5B9A\u6536\u76CA\uFF08Lv.${e.level}\uFF09`),this.toast(`\u{1F3E0} \u9818\u53D6\u71DF\u5730\u56FA\u5B9A\u6536\u76CA +${e.coins} \u5E63\uFF01`),e.coins)}getSellPriceWithBuff(e){let t=this.getTentBuffs().sellBonusPct;return Math.round(e*(1+t/100))}saveTentLayout(e){this.camp.tentLayout=e,this.persist("\u8ABF\u6574\u5E33\u7BF7\u5167\u88DD")}getTotalChestCount(){return Object.values(this.camp.chest).reduce((e,t)=>e+(Number(t)||0),0)}getTotalItemCount(e){return(this.camp.bag[e]||0)+(this.camp.chest[e]||0)}consumeItem(e,t=1){if(t<=0||this.getTotalItemCount(e)<t)return!1;let n=this.camp.bag[e]||0,i=Math.min(n,t),r=t-i;return i>0&&this.addItem("bag",e,-i),r>0&&this.addItem("chest",e,-r),!0}addItem(e,t,n=1){let i=e==="chest"?this.camp.chest:this.camp.bag;i[t]=(i[t]||0)+n,i[t]<=0&&delete i[t]}saveAvatar(e,t=!0){this.camp.avatar={...this.camp.avatar,...e},t&&(this.camp.created=!0),this.persist("\u66F4\u65B0\u89D2\u8272\u5916\u89C0"),this.toast("\u2728 \u89D2\u8272\u9020\u578B\u5DF2\u5132\u5B58\uFF01")}buyOrEquipOutfit(e,t){let i=(OUTFIT_SLOTS[e]||[]).find(o=>o.id===t);if(!i)return!1;let r=this.camp.ownedOutfits.includes(t);if(!r){if(this.coins<i.price)return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${i.price} \u5E63`),!1;this.mutateCoins(-i.price,`\u8CFC\u8CB7\u670D\u88DD\uFF1A${i.name}`),this.camp.ownedOutfits.push(t)}return this.camp.avatar[e]=t,this.persist("\u66F4\u63DB\u670D\u88DD"),this.toast(r?`\u{1F455} \u5DF2\u63DB\u4E0A\u300C${i.name}\u300D`:`\u{1F6CD}\uFE0F \u5DF2\u8CFC\u8CB7\u4E26\u7A7F\u4E0A\u300C${i.name}\u300D\uFF01`),!0}buyOrToggleFurniture(e){let t=ta.find(r=>r.id===e);if(!t)return!1;if(!this.camp.ownedFurniture.includes(e))return this.coins<t.price?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${t.price} \u5E63`),!1):(this.mutateCoins(-t.price,`\u8CFC\u8CB7\u5E33\u7BF7\u5BB6\u5177\uFF1A${t.name}`),this.camp.ownedFurniture.push(e),this.camp.placedFurniture.includes(e)||this.camp.placedFurniture.push(e),this.persist(`\u8CFC\u8CB7\u4E26\u64FA\u653E ${t.name}`),this.toast(`\u{1F6CB}\uFE0F \u5DF2\u8CFC\u8CB7\u4E26\u64FA\u51FA\u300C${t.name}\u300D\uFF01`),!0);let i=this.camp.placedFurniture.indexOf(e);return i>=0?(this.camp.placedFurniture.splice(i,1),this.toast(`\u{1F4E6} \u5DF2\u6536\u8D77\u300C${t.name}\u300D`)):(this.camp.placedFurniture.push(e),this.toast(`\u2728 \u5DF2\u64FA\u51FA\u300C${t.name}\u300D`)),this.persist("\u8ABF\u6574\u5E33\u7BF7\u5E03\u7F6E"),!0}hasGreenhouse(){return this.hasUpgrade("farm_greenhouse")}hasGreenhouse2(){return this.hasUpgrade("farm2_greenhouse")}hasNursery(){return this.hasUpgrade("pen_nursery")}hasNursery2(){return this.hasUpgrade("pen2_nursery")}getPlotProgress(e,t=Date.now()){if(!e||!e.cropId)return{state:"empty",pct:0,remSec:0};let n=Ot[e.cropId],i=e.index>=12?this.hasGreenhouse2():this.hasGreenhouse(),r=1;i&&(r*=.65),e.watered&&(r*=.8);let o=n.growSec*r,c=Math.max(0,(t-e.plantedAt)/1e3),h=Math.min(1,c/o);return{state:h>=1?"ready":"growing",pct:h,remSec:Math.max(0,o-c)}}plantPlot(e,t){if(!this.isPlotUnlocked(e))return!1;let n=this.camp.plots[e],i=Ot[t];if(!n||!i||n.cropId)return!1;let r=`seed_${t}`;if(this.getTotalItemCount(r)>0)this.consumeItem(r,1);else if(i.seedPrice!==0)if(this.coins>=i.seedPrice)this.mutateCoins(-i.seedPrice,`\u8CFC\u8CB7\u4E26\u7A2E\u690D ${i.seedName}`);else return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF08\u9700 ${i.seedPrice} \u5E63\uFF09\uFF0C\u53EF\u5148\u7A2E\u514D\u8CBB\u7684\u{1F360}\u5730\u74DC\u56DE\u8840\uFF01`),!1;return n.cropId=t,n.plantedAt=Date.now(),n.watered=!1,this.persist(`\u7A2E\u690D ${i.name}`),this.toast(`\u{1F331} \u5DF2\u7A2E\u4E0B ${i.icon} ${i.name}\uFF01`),!0}waterPlot(e){let t=this.camp.plots[e];return!t||!t.cropId||t.watered?!1:(t.watered=!0,this.persist("\u8FB2\u5730\u6F86\u6C34"),this.toast("\u{1F4A7} \u6F86\u6C34\u5B8C\u6210\uFF01\u6210\u9577\u901F\u5EA6\u52A0\u5FEB 20%"),!0)}waterAllPlots(){let e=0,t=Date.now();for(let n=0;n<24;n++){if(!this.isPlotUnlocked(n))continue;let i=this.camp.plots[n];i&&i.cropId&&!i.watered&&this.getPlotProgress(i,t).state!=="ready"&&(i.watered=!0,e++)}return e>0?(this.persist("\u4E00\u9375\u6F86\u6C34"),this.toast(`\u{1F4A7} \u5DF2\u70BA ${e} \u683C\u4F5C\u7269\u4E00\u9375\u6F86\u6C34\uFF01\u6210\u9577\u901F\u5EA6\u52A0\u5FEB 20%`)):this.toast("\u{1F4A7} \u76EE\u524D\u6C92\u6709\u9700\u8981\u6F86\u6C34\u7684\u6210\u9577\u4E2D\u4F5C\u7269\u5594\uFF01"),e}harvestPlot(e){let t=this.camp.plots[e];if(!t||!t.cropId||this.getPlotProgress(t).state!=="ready")return!1;let n=Ot[t.cropId];return this.addItem("bag",`crop_${n.id}`,1),t.cropId=null,t.plantedAt=0,t.watered=!1,this.camp.stats.harvestedCrops+=1,this.persist(`\u6536\u6210 ${n.name}`),this.toast(`\u{1F389} \u6536\u6210 ${n.icon} ${n.name} x1\uFF01`),!0}harvestAllReady(){let e=0,t=Date.now();for(let n=0;n<24;n++){if(!this.isPlotUnlocked(n))continue;let i=this.camp.plots[n];i.cropId&&this.getPlotProgress(i,t).state==="ready"&&(this.addItem("bag",`crop_${Ot[i.cropId].id}`,1),i.cropId=null,i.plantedAt=0,i.watered=!1,this.camp.stats.harvestedCrops+=1,e++)}return e>0?(this.persist("\u4E00\u9375\u6536\u6210\u8FB2\u4F5C\u7269"),this.toast(`\u{1F33E} \u4E00\u9375\u6536\u6210\u4E86 ${e} \u683C\u6210\u719F\u4F5C\u7269\uFF01`)):this.toast("\u{1F331} \u76EE\u524D\u9084\u6C92\u6709\u6210\u719F\u7684\u4F5C\u7269\u5594\uFF01"),e}canCook(e){return e.station==="kitchen"&&!this.hasUpgrade("kitchen")?!1:Object.entries(e.ingredients).every(([t,n])=>this.getTotalItemCount(t)>=n)}cookRecipe(e,t=!1){let n=Bs.find(i=>i.id===e);if(!n)return!1;if(n.station==="kitchen"&&!this.hasUpgrade("kitchen")){let i=vi.find(r=>r.id==="kitchen")?.price??450;return this.toast(`\u{1F512} \u9700\u8981\u5148\u5728\u78BC\u982D\u5546\u5E97\u89E3\u9396\u300C\u6599\u7406\u53F0\u300D\uFF08${i} \u5E63\uFF09\uFF01`),!1}if(!this.canCook(n))return this.toast("\u{1F9FA} \u98DF\u6750\u4E0D\u8DB3\uFF0C\u5FEB\u53BB\u8FB2\u5730\u6216\u7267\u5834\u63A1\u6536\u5427\uFF01"),!1;if(Object.entries(n.ingredients).forEach(([i,r])=>this.consumeItem(i,r)),this.addItem("bag",n.id,1),this.camp.stats.cookedDishes+=1,t){let i=Math.max(5,Math.round(n.sellPrice*.25));this.mutateCoins(i,`\u5B8C\u7F8E\u706B\u5019\u52A0\u6210\uFF1A${n.name}`),this.toast(`\u2728 \u5B8C\u7F8E\u706B\u5019\uFF01\u505A\u51FA ${n.icon} ${n.name}\uFF0C\u984D\u5916\u7372\u5F97 +${i} \u5E63\u5C0F\u8CBB\uFF01`)}else this.persist(`\u6599\u7406 ${n.name}`),this.toast(`\u{1F373} \u6599\u7406\u5B8C\u6210\uFF1A${n.icon} ${n.name} x1\uFF01`);return!0}getCurrentAnimalSlotsUsed(){return this.camp.incubators.length+this.camp.animals.length}getPenSlotsUsed(e=1){let t=n=>(n.pen===2?2:1)===e;return this.camp.incubators.filter(t).length+this.camp.animals.filter(t).length}startIncubate(e,t=null){let n=St[e];if(!n)return!1;let i=t===2?2:t===1?1:null;if(i||(this.getPenSlotsUsed(1)<this.getPen1Capacity()?i=1:this.hasSecondPen()&&this.getPenSlotsUsed(2)<this.getPen2Capacity()?i=2:i=1),i===2&&!this.hasSecondPen())return!1;let r=i===2?this.getPen2Capacity():this.getPen1Capacity();if(this.getPenSlotsUsed(i)>=r)return this.toast(`\u{1F3E1} \u7B2C${i===2?"\u4E8C":"\u4E00"}\u7267\u5834\u5DF2\u6EFF\uFF08\u4E0A\u9650 ${r} \u96BB\uFF09\uFF0C\u8ACB\u5148\u6536\u6210\u6216\u64F4\u5145\u570D\u6B04\uFF01`),!1;let o=`egg_${e}`;return this.getTotalItemCount(o)<=0?!1:(this.consumeItem(o,1),this.camp.incubators.push({uid:`egg_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,animalId:e,pen:i,startAt:Date.now()}),this.persist(`\u653E\u5165\u5B75\u5316\uFF1A${n.eggName}`),this.toast(`\u{1FABA} \u5DF2\u5C07 ${n.eggName} \u653E\u9032\u7B2C${i===2?"\u4E8C":"\u4E00"}\u7267\u5834\u5B75\u86CB\u5DE2\uFF01`),!0)}getEggProgress(e,t=Date.now()){let n=St[e.animalId],r=(e.pen===2?this.hasNursery2():this.hasNursery())?.65:1,o=n.hatchSec*r,c=Math.max(0,(t-e.startAt)/1e3),h=Math.min(1,c/o);return{ready:h>=1,pct:h,remSec:Math.max(0,o-c)}}hatchEgg(e){let t=this.camp.incubators.findIndex(o=>o.uid===e);if(t<0)return!1;let n=this.camp.incubators[t];if(!this.getEggProgress(n).ready)return!1;let i=St[n.animalId],r=n.pen===2?2:1;return this.camp.incubators.splice(t,1),this.camp.animals.push({uid:`ani_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,animalId:n.animalId,pen:r,bornAt:Date.now(),fedCount:0}),this.persist(`\u5B75\u5316 ${i.name}`),this.toast(`\u{1F423} \u7834\u6BBC\u5566\uFF01\u53EF\u611B\u7684 ${i.animalIcon} ${i.name} \u9032\u5165\u7B2C${r===2?"\u4E8C":"\u4E00"}\u7267\u5834\u570D\u6B04\u4E86\uFF01`),!0}getAnimalProgress(e,t=Date.now()){let n=St[e.animalId],i=typeof e.fedBoost=="number"?e.fedBoost:e.fedCount>0?.5:0,o=(e.pen===2?this.hasNursery2():this.hasNursery())?.65:1,c=i>0?Math.max(.1,1-i):1,h=n.growSec*o*c,a=Math.max(0,(t-e.bornAt)/1e3),l=Math.min(1,a/h);return{ready:l>=1,pct:l,remSec:Math.max(0,h-a),boost:i,effectiveGrowSec:h}}feedAnimal(e,t=null){let n=this.camp.animals.find(d=>d.uid===e);if(!n||n.fedCount>0||this.getAnimalProgress(n).ready)return!1;let i=null;if(t){let d=t.startsWith("crop_")?t:`crop_${t}`;this.getTotalItemCount(d)>0&&qe[d]?.category==="crop"&&(i=d)}else i=Object.keys(qe).find(d=>d.startsWith("crop_")&&qe[d]?.category==="crop"&&this.getTotalItemCount(d)>0);if(!i)return this.toast("\u{1F331} \u80CC\u5305\u8207\u5132\u7269\u7BB1\u90FD\u6C92\u6709\u8FB2\u4F5C\u7269\u53EF\u4EE5\u9935\u98DF\uFF0C\u5148\u6536\u6210\u4E00\u4E9B\u4F5C\u7269\u5427\uFF01"),!1;let r=St[n.animalId],o=Ot[qe[i].cropId],c=o?.feedBoost??.5,h=!!(o&&r?.favCrop===o.id),a=h?Math.min(.9,c*1.5):c,l=Math.round(a*100);return this.consumeItem(i,1),n.fedCount=1,n.fedCropId=o?.id||null,n.fedBoost=a,n.fedFav=h,this.persist(`\u9935\u98DF\u52D5\u7269\uFF1A${o?o.name:qe[i].name}`),this.toast(h?`\u{1F496} \u6700\u611B\u98FC\u6599\uFF01\u9935\u98DF ${o.icon}${o.name} \u6210\u9577\u52A0\u901F ${l}%\uFF01`:`${o?o.icon:"\u{1F955}"} \u9935\u98DF ${qe[i].name}\uFF08\u50F9\u503C ${o?.sellPrice??0} \u5E63\uFF09\u6210\u529F\uFF01\u52D5\u7269\u6210\u9577\u52A0\u901F ${l}%\uFF01`),!0}getByproductProgress(e,t=Date.now()){let n=St[e.animalId];if(!n?.byproduct)return null;let i=this.getAnimalProgress(e,t);if(!i.ready)return null;let r=typeof e.lastProdAt=="number"?e.lastProdAt:e.bornAt+i.effectiveGrowSec*1e3,o=Math.max(0,(t-r)/1e3),c=Math.min(1,o/n.byproduct.intervalSec);return{ready:c>=1,pct:c,remSec:Math.max(0,n.byproduct.intervalSec-o),byproduct:n.byproduct}}collectByproduct(e){let t=this.camp.animals.find(i=>i.uid===e);if(!t)return!1;let n=this.getByproductProgress(t);return!n||!n.ready?!1:(t.lastProdAt=Date.now(),this.addItem("bag",n.byproduct.id,1),this.persist(`\u63A1\u6536\u526F\u7522\u7269\uFF1A${n.byproduct.name}`),this.toast(`\u{1F9FA} \u63A1\u6536\u6210\u529F\uFF01\u7372\u5F97 ${n.byproduct.icon} ${n.byproduct.name} x1\uFF01`),!0)}processAnimalToMeat(e){let t=this.camp.animals.findIndex(r=>r.uid===e);if(t<0)return!1;let n=this.camp.animals[t];if(!this.getAnimalProgress(n).ready)return!1;let i=St[n.animalId];return this.camp.animals.splice(t,1),this.addItem("bag",i.meatId,1),this.camp.stats.raisedAnimals+=1,this.persist(`\u52D5\u7269\u52A0\u5DE5\uFF1A${i.meatName}`),this.toast(`\u{1F4E6} \u6536\u6210\u5B8C\u6210\uFF01\u7372\u5F97 ${i.meatIcon} ${i.meatName} x1\uFF01`),!0}buyItem(e,t=1){let n=qe[e];if(!n||typeof n.buyPrice!="number")return!1;let i=n.buyPrice*t;return i>0&&this.coins<i?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${i} \u5E63`),!1):(i>0&&this.mutateCoins(-i,`\u8CFC\u8CB7 ${n.name} x${t}`),this.addItem("bag",e,t),this.persist(`\u8CFC\u8CB7 ${n.name}`),this.toast(`\u{1F6D2} \u5DF2\u8CFC\u8CB7 ${n.icon} ${n.name} x${t}`),!0)}sellItem(e,t=1){let n=qe[e],i=this.camp.bag[e]||0;if(!n||!n.sellPrice||i<t)return!1;this.addItem("bag",e,-t);let r=this.getSellPriceWithBuff(n.sellPrice)*t;return this.mutateCoins(r,`\u8CA9\u8CE3 ${n.name} x${t}`),this.toast(`\u{1F4B0} \u8CE3\u51FA ${n.name} x${t}\uFF0C\u7372\u5F97 +${r} \u5E63\uFF01`),!0}sellAllProduce(){let e=0,t=0;return Object.entries({...this.camp.bag}).forEach(([n,i])=>{let r=qe[n];!r||!r.sellPrice||i<=0||(r.category==="crop"||r.category==="meat"||r.category==="dish"||r.category==="byproduct")&&(this.addItem("bag",n,-i),e+=this.getSellPriceWithBuff(r.sellPrice)*i,t+=i)}),t===0?(this.toast("\u{1F9FA} \u80CC\u5305\u6C92\u6709\u53EF\u8CA9\u8CE3\u7684\u4F5C\u7269\u3001\u8089\u54C1\u6216\u6599\u7406\u5594\uFF01"),0):(this.mutateCoins(e,`\u78BC\u982D\u4E00\u9375\u6536\u8CFC\uFF08${t} \u4EF6\uFF09`),this.toast(`\u{1F4B0} \u78BC\u982D\u5546\u5E97\u6536\u8CFC\u4E86 ${t} \u4EF6\u5546\u54C1\uFF0C\u9032\u5E33 +${e} \u5E63\uFF01`),e)}buyUpgrade(e){let t=vi.find(r=>r.id===e);if(!t||this.hasUpgrade(e))return!1;let i=(t.requires?Array.isArray(t.requires)?t.requires:[t.requires]:[]).filter(r=>!this.hasUpgrade(r));if(i.length>0){let r=i.map(o=>vi.find(c=>c.id===o)?.name||o).join("\u3001");return this.toast(`\u{1F512} \u9700\u5148\u5B8C\u6210\u524D\u7F6E\u5347\u7D1A\uFF1A${r}`),!1}return this.coins<t.price?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${t.price} \u5E63`),!1):(this.camp.upgrades.push(e),e.startsWith("tent_lv")&&!this.camp.lastTentClaimAt&&(this.camp.lastTentClaimAt=Date.now()),this.mutateCoins(-t.price,`\u5347\u7D1A\uFF1A${t.name}`),this.toast(`\u{1F389} \u5347\u7D1A\u5B8C\u6210\uFF1A${t.name}\uFF01`),!0)}moveToChest(e,t=1){return(this.camp.bag[e]||0)<t?!1:this.getTotalChestCount()+t>this.getChestCapacity()?(this.toast(`\u{1F4E6} \u5132\u7269\u7BB1\u5DF2\u6EFF\uFF08\u4E0A\u9650 ${this.getChestCapacity()} \u4EF6\uFF09\uFF0C\u53EF\u5347\u7D1A\u64F4\u5BB9\uFF01`),!1):(this.addItem("bag",e,-t),this.addItem("chest",e,t),this.persist("\u5B58\u5165\u5132\u7269\u7BB1"),!0)}takeFromChest(e,t=1){return(this.camp.chest[e]||0)<t?!1:(this.addItem("chest",e,-t),this.addItem("bag",e,t),this.persist("\u53D6\u51FA\u5132\u7269\u7BB1"),!0)}saveCampLayout(e){this.camp.campLayout=e&&typeof e=="object"?JSON.parse(JSON.stringify(e)):null,this.persist("\u8ABF\u6574\u71DF\u5730\u914D\u7F6E")}resetCampLayout(){this.camp.campLayout=null,this.persist("\u6062\u5FA9\u9810\u8A2D\u71DF\u5730\u914D\u7F6E")}getUnlockedForestCount(){return this.hasUpgrade("forest_9")?9:this.hasUpgrade("forest_6")?6:4}isForestPlotUnlocked(e){return e>=0&&e<this.getUnlockedForestCount()}getForestProgress(e,t=Date.now()){if(!e||!e.treeId||!Rt[e.treeId])return{state:"empty",pct:0,remSec:0};let i=Rt[e.treeId].growSec*(e.watered?.8:1),r=Math.max(0,(t-e.plantedAt)/1e3),o=Math.min(1,r/i);return{state:o>=1?"ready":"growing",pct:o,remSec:Math.max(0,i-r),effectiveGrowSec:i}}plantTree(e,t){if(!this.isForestPlotUnlocked(e))return!1;let n=this.camp.forestPlots[e],i=Rt[t];if(!n||n.treeId||!i)return!1;let r=`seedling_${i.id}`;if(this.getTotalItemCount(r)>0)this.consumeItem(r,1);else if(i.seedPrice>0){if(this.coins<i.seedPrice)return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${i.seedPrice.toLocaleString()} \u5E63\u8CFC\u8CB7${i.seedlingName}`),!1;this.mutateCoins(-i.seedPrice,`\u8CFC\u8CB7${i.seedlingName}`)}return n.treeId=t,n.plantedAt=Date.now(),n.watered=!1,this.persist(`\u6797\u5834\u683D\u7A2E\uFF1A${i.name}`),!0}waterForestPlot(e){let t=this.camp.forestPlots[e];return!t||!t.treeId||t.watered?!1:(t.watered=!0,this.persist("\u6797\u5834\u6F86\u6C34"),!0)}waterAllForestPlots(){let e=0,t=Date.now();for(let n=0;n<9;n++){if(!this.isForestPlotUnlocked(n))continue;let i=this.camp.forestPlots[n];i&&i.treeId&&!i.watered&&this.getForestProgress(i,t).state!=="ready"&&(i.watered=!0,e++)}return e>0?(this.persist("\u6797\u5834\u4E00\u9375\u6F86\u6C34"),this.toast(`\u{1F4A7} \u5DF2\u70BA ${e} \u683C\u6A39\u82D7\u4E00\u9375\u6F86\u6C34\uFF01\u6210\u9577\u901F\u5EA6\u52A0\u5FEB 20%`)):this.toast("\u{1F4A7} \u76EE\u524D\u6C92\u6709\u9700\u8981\u6F86\u6C34\u7684\u6210\u9577\u4E2D\u6A39\u82D7\u5594\uFF01"),e}chopForestPlot(e,t=!1){let n=this.camp.forestPlots[e];if(!n||!n.treeId||this.getForestProgress(n).state!=="ready")return!1;let r=Rt[n.treeId];return this.addItem("bag",r.woodId,r.woodQty),n.treeId=null,n.plantedAt=0,n.watered=!1,t||(this.persist(`\u780D\u4F10${r.name}`),this.toast(`\u{1FA93} \u780D\u4F10\u5B8C\u6210\uFF01\u7372\u5F97 ${r.woodIcon} ${r.woodName} \xD7${r.woodQty}`)),!0}transplantForestPlot(e){let t=this.camp.forestPlots[e];if(!t||!t.treeId||this.getForestProgress(t).state!=="ready")return!1;let i=Rt[t.treeId];return this.addItem("bag",i.decorId,1),t.treeId=null,t.plantedAt=0,t.watered=!1,this.persist(`\u79FB\u690D\u88DD\u98FE\u6A39\uFF1A${i.decorName}`),this.toast(`\u{1F332} \u5DF2\u79FB\u690D\u300C${i.decorName}\u300D\u9032\u80CC\u5305\uFF0C\u53EF\u65BC\u5EFA\u9020\u6A21\u5F0F\u64FA\u653E\uFF01`),!0}chopAllForestReady(){let e=0,t=Date.now();for(let n=0;n<9;n++){if(!this.isForestPlotUnlocked(n))continue;let i=this.camp.forestPlots[n];i&&i.treeId&&this.getForestProgress(i,t).state==="ready"&&this.chopForestPlot(n,!0)&&e++}return e>0?(this.persist(`\u4E00\u9375\u780D\u4F10 ${e} \u68F5\u6A39\u6728`),this.toast(`\u{1FA93} \u4E00\u9375\u780D\u4F10 ${e} \u68F5\u6A39\u6728\uFF0C\u6728\u6750\u5DF2\u5B58\u5165\u80CC\u5305\uFF01`)):this.toast("\u{1F332} \u76EE\u524D\u6C92\u6709\u6210\u719F\u7684\u6A39\u6728\u53EF\u780D\u4F10"),e}chopNativePine(){this.addItem("bag","wood_pine",2),this.toast("\u{1FA93} \u5DF2\u780D\u9664\u677E\u6A39\uFF01\u7372\u5F97 \u{1FAB5} \u677E\u6728\u539F\u6728 \xD72")}canCraftFurniture(e){return!e||!e.ingredients?!1:Object.entries(e.ingredients).every(([t,n])=>this.getTotalItemCount(t)>=n)}craftFurniture(e){let t=ks.find(n=>n.id===e);return t?this.canCraftFurniture(t)?(Object.entries(t.ingredients).forEach(([n,i])=>{this.consumeItem(n,i)}),this.addItem("bag",t.id,1),this.persist(`\u88FD\u4F5C\u5BB6\u5177\uFF1A${t.name}`),this.toast(`\u{1F528} \u6210\u529F\u88FD\u4F5C\u300C${t.icon} ${t.name}\u300D\uFF01\u53EF\u65BC\u5EFA\u9020\u6A21\u5F0F\u6216\u5E33\u7BF7\u5167\u64FA\u653E`),!0):(this.toast("\u{1FAB5} \u6750\u6599\u4E0D\u8DB3\uFF01\u8ACB\u5148\u53BB\u6797\u5834\u780D\u4F10\u6728\u6750\u6216\u7267\u5834\u63A1\u96C6\u7F8A\u6BDB"),!1):!1}placeDecorTree(e,t,n,i=0){let r=qe[e],o=!!(r&&r.category==="decor_tree"&&Rt[r.treeId]),c=!!(r&&(r.category==="craft_furn"||r.category==="shop_furn")&&r.furnId);if(!o&&!c)return null;if((this.camp.placedDecors||[]).length>=50)return this.toast("\u26A0\uFE0F \u5CF6\u4E0A\u88DD\u98FE\u7269\u8207\u5BB6\u5177\u5DF2\u9054\u4E0A\u9650\uFF0850 \u4EF6\uFF09\uFF0C\u8ACB\u5148\u6536\u8D77\u90E8\u5206\u64FA\u8A2D"),null;if(this.getTotalItemCount(e)<=0)return this.toast(`\u80CC\u5305\u6C92\u6709\u300C${r.name}\u300D`),null;this.consumeItem(e,1);let a={uid:`${o?"decor":"cfurn"}_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,itemId:e,...o?{treeId:r.treeId}:{furnId:r.furnId},x:Math.round(t*100)/100,z:Math.round(n*100)/100,rot:Math.round(i*1e3)/1e3};return Array.isArray(this.camp.placedDecors)||(this.camp.placedDecors=[]),this.camp.placedDecors.push(a),this.persist(`\u64FA\u653E\u88DD\u98FE\uFF1A${r.name}`),a}updateDecorTreeTransform(e,t,n,i){let r=(this.camp.placedDecors||[]).find(o=>o.uid===e);return r?(r.x=Math.round(t*100)/100,r.z=Math.round(n*100)/100,r.rot=Math.round(i*1e3)/1e3,this.persist("\u8ABF\u6574\u88DD\u98FE\u7269\u4F4D\u7F6E"),!0):!1}storeDecorTree(e){let t=(this.camp.placedDecors||[]).findIndex(i=>i.uid===e);if(t<0)return!1;let n=this.camp.placedDecors[t];return this.camp.placedDecors.splice(t,1),this.addItem("bag",n.itemId,1),this.persist(`\u6536\u56DE\u64FA\u8A2D\uFF1A${qe[n.itemId]?.name||"\u88DD\u98FE\u7269"}`),this.toast(`\u{1F4E6} \u5DF2\u5C07\u300C${qe[n.itemId]?.name||"\u88DD\u98FE\u7269"}\u300D\u6536\u56DE\u80CC\u5305`),!0}chopDecorTree(e){let t=(this.camp.placedDecors||[]).findIndex(r=>r.uid===e);if(t<0)return!1;let n=this.camp.placedDecors[t],i=Rt[n.treeId];return this.camp.placedDecors.splice(t,1),i&&(this.addItem("bag",i.woodId,i.woodQty),this.persist(`\u780D\u4F10\u88DD\u98FE\u6A39\uFF1A${i.name}`),this.toast(`\u{1FA93} \u5DF2\u780D\u9664\uFF01\u7372\u5F97 ${i.woodIcon} ${i.woodName} \xD7${i.woodQty}`)),!0}};var xd={type:"change"},sl={type:"start"},_d={type:"end"},sa=new ei,Md=new tn,s0=Math.cos(70*ht.DEG2RAD),ra=class extends On{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zt.ROTATE,MIDDLE:Zt.DOLLY,RIGHT:Zt.PAN},this.touches={ONE:cn.ROTATE,TWO:cn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return c.phi},this.getAzimuthalAngle=function(){return c.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(q){q.addEventListener("keydown",K),this._domElementKeyEvents=q},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",K),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(xd),n.update(),r=i.NONE},this.update=(function(){let q=new D,Ce=new pn().setFromUnitVectors(e.up,new D(0,1,0)),Oe=Ce.clone().invert(),We=new D,oe=new pn,st=new D,ot=2*Math.PI;return function(ln=null){let on=n.object.position;q.copy(on).sub(n.target),q.applyQuaternion(Ce),c.setFromVector3(q),n.autoRotate&&r===i.NONE&&G(C(ln)),n.enableDamping?(c.theta+=h.theta*n.dampingFactor,c.phi+=h.phi*n.dampingFactor):(c.theta+=h.theta,c.phi+=h.phi);let Ht=n.minAzimuthAngle,Lt=n.maxAzimuthAngle;isFinite(Ht)&&isFinite(Lt)&&(Ht<-Math.PI?Ht+=ot:Ht>Math.PI&&(Ht-=ot),Lt<-Math.PI?Lt+=ot:Lt>Math.PI&&(Lt-=ot),Ht<=Lt?c.theta=Math.max(Ht,Math.min(Lt,c.theta)):c.theta=c.theta>(Ht+Lt)/2?Math.max(Ht,c.theta):Math.min(Lt,c.theta)),c.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,c.phi)),c.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(l,n.dampingFactor):n.target.add(l),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&g||n.object.isOrthographicCamera?c.radius=k(c.radius):c.radius=k(c.radius*a),q.setFromSpherical(c),q.applyQuaternion(Oe),on.copy(n.target).add(q),n.object.lookAt(n.target),n.enableDamping===!0?(h.theta*=1-n.dampingFactor,h.phi*=1-n.dampingFactor,l.multiplyScalar(1-n.dampingFactor)):(h.set(0,0,0),l.set(0,0,0));let Wn=!1;if(n.zoomToCursor&&g){let mn=null;if(n.object.isPerspectiveCamera){let xn=q.length();mn=k(xn*a);let Hn=xn-mn;n.object.position.addScaledVector(w,Hn),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let xn=new D(v.x,v.y,0);xn.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/a)),n.object.updateProjectionMatrix(),Wn=!0;let Hn=new D(v.x,v.y,0);Hn.unproject(n.object),n.object.position.sub(Hn).add(xn),n.object.updateMatrixWorld(),mn=q.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;mn!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(mn).add(n.object.position):(sa.origin.copy(n.object.position),sa.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(sa.direction))<s0?e.lookAt(n.target):(Md.setFromNormalAndCoplanarPoint(n.object.up,n.target),sa.intersectPlane(Md,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/a)),n.object.updateProjectionMatrix(),Wn=!0);return a=1,g=!1,Wn||We.distanceToSquared(n.object.position)>o||8*(1-oe.dot(n.object.quaternion))>o||st.distanceToSquared(n.target)>0?(n.dispatchEvent(xd),We.copy(n.object.position),oe.copy(n.object.quaternion),st.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",ye),n.domElement.removeEventListener("pointerdown",ge),n.domElement.removeEventListener("pointercancel",Ae),n.domElement.removeEventListener("wheel",Ue),n.domElement.removeEventListener("pointermove",Se),n.domElement.removeEventListener("pointerup",Ae),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",K),n._domElementKeyEvents=null)};let n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=i.NONE,o=1e-6,c=new wr,h=new wr,a=1,l=new D,d=new Ee,u=new Ee,p=new Ee,m=new Ee,y=new Ee,f=new Ee,_=new Ee,E=new Ee,x=new Ee,w=new D,v=new Ee,g=!1,T=[],R={};function C(q){return q!==null?2*Math.PI/60*n.autoRotateSpeed*q:2*Math.PI/60/60*n.autoRotateSpeed}function A(q){let Ce=Math.abs(q)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*Ce)}function G(q){h.theta-=q}function M(q){h.phi-=q}let P=(function(){let q=new D;return function(Oe,We){q.setFromMatrixColumn(We,0),q.multiplyScalar(-Oe),l.add(q)}})(),H=(function(){let q=new D;return function(Oe,We){n.screenSpacePanning===!0?q.setFromMatrixColumn(We,1):(q.setFromMatrixColumn(We,0),q.crossVectors(n.object.up,q)),q.multiplyScalar(Oe),l.add(q)}})(),N=(function(){let q=new D;return function(Oe,We){let oe=n.domElement;if(n.object.isPerspectiveCamera){let st=n.object.position;q.copy(st).sub(n.target);let ot=q.length();ot*=Math.tan(n.object.fov/2*Math.PI/180),P(2*Oe*ot/oe.clientHeight,n.object.matrix),H(2*We*ot/oe.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(P(Oe*(n.object.right-n.object.left)/n.object.zoom/oe.clientWidth,n.object.matrix),H(We*(n.object.top-n.object.bottom)/n.object.zoom/oe.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function W(q){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?a/=q:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function X(q){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?a*=q:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function F(q,Ce){if(!n.zoomToCursor)return;g=!0;let Oe=n.domElement.getBoundingClientRect(),We=q-Oe.left,oe=Ce-Oe.top,st=Oe.width,ot=Oe.height;v.x=We/st*2-1,v.y=-(oe/ot)*2+1,w.set(v.x,v.y,1).unproject(n.object).sub(n.object.position).normalize()}function k(q){return Math.max(n.minDistance,Math.min(n.maxDistance,q))}function V(q){d.set(q.clientX,q.clientY)}function $(q){F(q.clientX,q.clientX),_.set(q.clientX,q.clientY)}function de(q){m.set(q.clientX,q.clientY)}function L(q){u.set(q.clientX,q.clientY),p.subVectors(u,d).multiplyScalar(n.rotateSpeed);let Ce=n.domElement;G(2*Math.PI*p.x/Ce.clientHeight),M(2*Math.PI*p.y/Ce.clientHeight),d.copy(u),n.update()}function U(q){E.set(q.clientX,q.clientY),x.subVectors(E,_),x.y>0?W(A(x.y)):x.y<0&&X(A(x.y)),_.copy(E),n.update()}function j(q){y.set(q.clientX,q.clientY),f.subVectors(y,m).multiplyScalar(n.panSpeed),N(f.x,f.y),m.copy(y),n.update()}function ae(q){F(q.clientX,q.clientY),q.deltaY<0?X(A(q.deltaY)):q.deltaY>0&&W(A(q.deltaY)),n.update()}function z(q){let Ce=!1;switch(q.code){case n.keys.UP:q.ctrlKey||q.metaKey||q.shiftKey?M(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):N(0,n.keyPanSpeed),Ce=!0;break;case n.keys.BOTTOM:q.ctrlKey||q.metaKey||q.shiftKey?M(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):N(0,-n.keyPanSpeed),Ce=!0;break;case n.keys.LEFT:q.ctrlKey||q.metaKey||q.shiftKey?G(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):N(n.keyPanSpeed,0),Ce=!0;break;case n.keys.RIGHT:q.ctrlKey||q.metaKey||q.shiftKey?G(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):N(-n.keyPanSpeed,0),Ce=!0;break}Ce&&(q.preventDefault(),n.update())}function ce(q){if(T.length===1)d.set(q.pageX,q.pageY);else{let Ce=dt(q),Oe=.5*(q.pageX+Ce.x),We=.5*(q.pageY+Ce.y);d.set(Oe,We)}}function Y(q){if(T.length===1)m.set(q.pageX,q.pageY);else{let Ce=dt(q),Oe=.5*(q.pageX+Ce.x),We=.5*(q.pageY+Ce.y);m.set(Oe,We)}}function Z(q){let Ce=dt(q),Oe=q.pageX-Ce.x,We=q.pageY-Ce.y,oe=Math.sqrt(Oe*Oe+We*We);_.set(0,oe)}function ie(q){n.enableZoom&&Z(q),n.enablePan&&Y(q)}function me(q){n.enableZoom&&Z(q),n.enableRotate&&ce(q)}function re(q){if(T.length==1)u.set(q.pageX,q.pageY);else{let Oe=dt(q),We=.5*(q.pageX+Oe.x),oe=.5*(q.pageY+Oe.y);u.set(We,oe)}p.subVectors(u,d).multiplyScalar(n.rotateSpeed);let Ce=n.domElement;G(2*Math.PI*p.x/Ce.clientHeight),M(2*Math.PI*p.y/Ce.clientHeight),d.copy(u)}function I(q){if(T.length===1)y.set(q.pageX,q.pageY);else{let Ce=dt(q),Oe=.5*(q.pageX+Ce.x),We=.5*(q.pageY+Ce.y);y.set(Oe,We)}f.subVectors(y,m).multiplyScalar(n.panSpeed),N(f.x,f.y),m.copy(y)}function ue(q){let Ce=dt(q),Oe=q.pageX-Ce.x,We=q.pageY-Ce.y,oe=Math.sqrt(Oe*Oe+We*We);E.set(0,oe),x.set(0,Math.pow(E.y/_.y,n.zoomSpeed)),W(x.y),_.copy(E);let st=(q.pageX+Ce.x)*.5,ot=(q.pageY+Ce.y)*.5;F(st,ot)}function te(q){n.enableZoom&&ue(q),n.enablePan&&I(q)}function se(q){n.enableZoom&&ue(q),n.enableRotate&&re(q)}function ge(q){n.enabled!==!1&&(T.length===0&&(n.domElement.setPointerCapture(q.pointerId),n.domElement.addEventListener("pointermove",Se),n.domElement.addEventListener("pointerup",Ae)),Me(q),q.pointerType==="touch"?ve(q):Ie(q))}function Se(q){n.enabled!==!1&&(q.pointerType==="touch"?De(q):je(q))}function Ae(q){be(q),T.length===0&&(n.domElement.releasePointerCapture(q.pointerId),n.domElement.removeEventListener("pointermove",Se),n.domElement.removeEventListener("pointerup",Ae)),n.dispatchEvent(_d),r=i.NONE}function Ie(q){let Ce;switch(q.button){case 0:Ce=n.mouseButtons.LEFT;break;case 1:Ce=n.mouseButtons.MIDDLE;break;case 2:Ce=n.mouseButtons.RIGHT;break;default:Ce=-1}switch(Ce){case Zt.DOLLY:if(n.enableZoom===!1)return;$(q),r=i.DOLLY;break;case Zt.ROTATE:if(q.ctrlKey||q.metaKey||q.shiftKey){if(n.enablePan===!1)return;de(q),r=i.PAN}else{if(n.enableRotate===!1)return;V(q),r=i.ROTATE}break;case Zt.PAN:if(q.ctrlKey||q.metaKey||q.shiftKey){if(n.enableRotate===!1)return;V(q),r=i.ROTATE}else{if(n.enablePan===!1)return;de(q),r=i.PAN}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(sl)}function je(q){switch(r){case i.ROTATE:if(n.enableRotate===!1)return;L(q);break;case i.DOLLY:if(n.enableZoom===!1)return;U(q);break;case i.PAN:if(n.enablePan===!1)return;j(q);break}}function Ue(q){n.enabled===!1||n.enableZoom===!1||r!==i.NONE||(q.preventDefault(),n.dispatchEvent(sl),ae(q),n.dispatchEvent(_d))}function K(q){n.enabled===!1||n.enablePan===!1||z(q)}function ve(q){switch(xt(q),T.length){case 1:switch(n.touches.ONE){case cn.ROTATE:if(n.enableRotate===!1)return;ce(q),r=i.TOUCH_ROTATE;break;case cn.PAN:if(n.enablePan===!1)return;Y(q),r=i.TOUCH_PAN;break;default:r=i.NONE}break;case 2:switch(n.touches.TWO){case cn.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;ie(q),r=i.TOUCH_DOLLY_PAN;break;case cn.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;me(q),r=i.TOUCH_DOLLY_ROTATE;break;default:r=i.NONE}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(sl)}function De(q){switch(xt(q),r){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;re(q),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;I(q),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;te(q),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;se(q),n.update();break;default:r=i.NONE}}function ye(q){n.enabled!==!1&&q.preventDefault()}function Me(q){T.push(q.pointerId)}function be(q){delete R[q.pointerId];for(let Ce=0;Ce<T.length;Ce++)if(T[Ce]==q.pointerId){T.splice(Ce,1);return}}function xt(q){let Ce=R[q.pointerId];Ce===void 0&&(Ce=new Ee,R[q.pointerId]=Ce),Ce.set(q.pageX,q.pageY)}function dt(q){let Ce=q.pointerId===T[0]?T[1]:T[0];return R[Ce]}n.domElement.addEventListener("contextmenu",ye),n.domElement.addEventListener("pointerdown",ge),n.domElement.addEventListener("pointercancel",Ae),n.domElement.addEventListener("wheel",Ue,{passive:!1}),this.update()}};var r0={2025:[1,29],2026:[2,17],2027:[2,6],2028:[1,26],2029:[2,13],2030:[2,3],2031:[1,23],2032:[2,11],2033:[1,31],2034:[2,19],2035:[2,8]},o0={2025:[10,6],2026:[9,25],2027:[9,15],2028:[10,3],2029:[9,22],2030:[9,12],2031:[10,1],2032:[9,19],2033:[9,8],2034:[9,27],2035:[9,16]},Os={christmas:{id:"christmas",label:"\u{1F384} \u8056\u8A95\u51AC\u96EA\u5B63"},lunar_new_year:{id:"lunar_new_year",label:"\u{1F3EE} \u8FB2\u66C6\u6625\u7BC0"},halloween:{id:"halloween",label:"\u{1F383} \u842C\u8056\u591C"},mid_autumn:{id:"mid_autumn",label:"\u{1F315} \u4E2D\u79CB\u4F73\u7BC0"}};function Fs(s,e,t,n,i=10){let r=Date.UTC(s.getFullYear(),s.getMonth(),s.getDate()),o=Date.UTC(e,t-1,n);return Math.abs(r-o)/864e5<=i}function wd(s=new Date){try{if(typeof window<"u"){let n=[];try{window.location&&window.location.search&&n.push(window.location.search)}catch{}try{window.parent&&window.parent!==window&&window.parent.location&&window.parent.location.search&&n.push(window.parent.location.search)}catch{}try{window.top&&window.top!==window&&window.top.location&&window.top.location.search&&n.push(window.top.location.search)}catch{}for(let i of n){let r=new URLSearchParams(i).get("festival");if(r==="none")return null;if(r&&Os[r])return Os[r]}}}catch{}let e=s.getFullYear();if(Fs(s,e,12,25,10)||Fs(s,e-1,12,25,10)||Fs(s,e+1,12,25,10))return Os.christmas;for(let n of[e-1,e,e+1]){let i=r0[n];if(i&&Fs(s,n,i[0],i[1],10))return Os.lunar_new_year}let t=o0[e];return t&&Fs(s,e,t[0],t[1],10)?Os.mid_autumn:Fs(s,e,10,31,10)?Os.halloween:null}var Be=(s,e={})=>new Tt({color:s,roughness:e.roughness??.82,metalness:e.metalness??.06,...e}),zs={craft_chair:{halfW:.42,halfD:.42,radius:.72},craft_bench:{halfW:.78,halfD:.42,radius:.95},craft_fence:{halfW:.65,halfD:.34,radius:.85},craft_carpet:{halfW:1.05,halfD:.82,radius:1.15},craft_table:{halfW:.68,halfD:.68,radius:.92},craft_swing:{halfW:.95,halfD:.62,radius:1.15},craft_gazebo:{halfW:1.25,halfD:1.25,radius:1.55},shop_tv:{halfW:.48,halfD:.36,radius:.72},shop_fridge:{halfW:.42,halfD:.4,radius:.72},shop_gramophone:{halfW:.36,halfD:.36,radius:.62},shop_coffee:{halfW:.38,halfD:.34,radius:.62},shop_arcade:{halfW:.44,halfD:.44,radius:.75},shop_aquarium:{halfW:.68,halfD:.38,radius:.88}};function qi(s){let e=new we,t=Be(13935475,{roughness:.82}),n=Be(9263922,{roughness:.8}),i=Be(15902648,{roughness:.78}),r=Be(10312803,{roughness:.82}),o=Be(16710127,{roughness:.94}),c=Be(16020150,{roughness:.9}),h=Be(5086040,{roughness:.85});if(s==="craft_chair"){let a=new ee(.032,.024,.42,8);[[-.22,-.22],[.22,-.22],[-.22,.22],[.22,.22]].forEach(([y,f])=>{let _=new b(a,t);_.position.set(y,.21,f),_.castShadow=!0,e.add(_)});let l=new b(new O(.44,.03,.03),t);l.position.set(0,.14,0);let d=new b(new O(.56,.06,.54),t);d.position.y=.43,d.castShadow=!0;let u=new b(new O(.48,.04,.46),o);u.position.set(0,.475,.01);let p=new ee(.028,.028,.5,8);[-.22,.22].forEach(y=>{let f=new b(p,t);f.position.set(y,.7,-.23),f.castShadow=!0;let _=new b(new ee(.024,.024,.22,8),t);_.position.set(y,.56,.18);let E=new b(new O(.06,.04,.46),t);E.position.set(y,.67,-.02),E.castShadow=!0,e.add(f,_,E)}),[-.1,0,.1].forEach(y=>{let f=new b(new O(.045,.42,.025),t);f.position.set(y,.68,-.23),e.add(f)});let m=new b(new O(.54,.08,.05),t);m.position.set(0,.94,-.23),m.castShadow=!0,e.add(l,d,u,m)}else if(s==="craft_bench"){[-.56,.56].forEach(m=>{let y=new b(new O(.08,.38,.08),t);y.position.set(m,.19,.24),y.castShadow=!0;let f=new b(new O(.08,.78,.08),t);f.position.set(m,.39,-.26),f.castShadow=!0;let _=new b(new O(.09,.05,.58),t);_.position.set(m,.58,-.01),_.castShadow=!0;let E=new b(new O(.06,.2,.06),t);E.position.set(m,.48,.22),e.add(y,f,_,E)});let a=new b(new O(1.26,.07,.56),t);a.position.set(0,.38,0),a.castShadow=!0;let l=new b(new O(1.12,.1,.48),o);l.position.set(0,.46,.02),l.castShadow=!0;let d=new b(new O(.26,.24,.1),c);d.position.set(-.38,.61,-.15),d.rotation.x=-.2,d.rotation.z=.12;let u=new b(new O(.26,.24,.1),Be(16498468,{roughness:.9}));u.position.set(.38,.61,-.15),u.rotation.x=-.2,u.rotation.z=-.12;for(let m=-.45;m<=.46;m+=.15){let y=new b(new O(.06,.36,.03),t);y.position.set(m,.58,-.26),e.add(y)}let p=new b(new O(1.26,.08,.06),t);p.position.set(0,.78,-.26),p.castShadow=!0,e.add(a,l,d,u,p)}else if(s==="craft_fence"){[-.54,.54].forEach(u=>{let p=new b(new O(.1,.56,.48),Be(7029286,{roughness:.85}));p.position.set(u,.28,0),p.castShadow=!0;let m=new b(new O(.13,.05,.52),n);m.position.set(u,.57,0),e.add(p,m)});let a=new b(new O(1.04,.44,.42),n);a.position.y=.24,a.castShadow=!0;let l=new b(new O(1.1,.05,.48),Be(10776904,{roughness:.8}));l.position.y=.47;let d=new b(new O(.96,.06,.34),Be(4927003,{roughness:.95}));d.position.y=.48,e.add(a,l,d),[-.3,0,.3].forEach((u,p)=>{let m=new b(new bt(.19,1),h);m.position.set(u,.62,0),m.castShadow=!0;let y=p===1?Be(16498468):p===0?c:Be(16007006),f=new b(new Re(.05,8,8),y);f.position.set(u,.78,.05);let _=f.clone();_.position.set(u+.08,.72,-.06),e.add(m,f,_)})}else if(s==="craft_carpet"){let a=new b(new O(1.86,.035,1.4),o);a.position.y=.018,a.receiveShadow=!0;let l=new b(new O(1.66,.04,1.2),Be(14251782,{roughness:.92}));l.position.y=.02;let d=new b(new O(1.42,.044,.96),Be(16096779,{roughness:.92}));d.position.y=.022;let u=new b(new O(.62,.048,.62),o);u.position.y=.025,u.rotation.y=Math.PI/4;let p=new b(new O(.32,.052,.32),c);p.position.y=.027,p.rotation.y=Math.PI/4;for(let m=-.58;m<=.6;m+=.16)[-.97,.97].forEach(y=>{let f=new b(new ee(.014,.014,.1,6),o);f.rotation.z=Math.PI/2,f.position.set(y,.015,m),e.add(f)});e.add(a,l,d,u,p)}else if(s==="craft_table"){let a=new b(new ee(.64,.61,.08,24),n);a.position.y=.66,a.castShadow=!0,a.receiveShadow=!0;let l=new b(new ee(.52,.52,.06,20),Be(7029286));l.position.y=.6;let d=new b(new ee(.11,.15,.5,12),n);d.position.y=.34,d.castShadow=!0;let u=new b(new ee(.18,.18,.06,12),Be(7029286));u.position.y=.12;for(let _=0;_<4;_++){let E=_/4*Math.PI*2+Math.PI/4,x=new b(new O(.1,.08,.36),n);x.position.set(Math.cos(E)*.22,.04,Math.sin(E)*.22),x.rotation.y=-E+Math.PI/2,e.add(x)}let p=new b(new Re(.1,10,10),Be(3718648,{roughness:.25}));p.scale.set(1,.85,1),p.position.set(-.08,.77,-.04);let m=new b(new Re(.035,8,8),o);m.position.set(-.08,.86,-.04);let y=new b(new ee(.045,.035,.07,10),o);y.position.set(.18,.735,.12);let f=y.clone();f.position.set(.06,.735,.22),e.add(a,l,d,u,p,m,y,f)}else if(s==="craft_swing"){let a=new ee(.055,.068,1.82,8);[[-.86,-.38],[-.86,.38],[.86,-.38],[.86,.38]].forEach(([f,_])=>{let E=new b(a,r);E.position.set(f,.88,_),E.rotation.z=f<0?-.12:.12,E.rotation.x=_<0?.18:-.18,E.castShadow=!0,e.add(E)}),[-.78,.78].forEach(f=>{let _=new b(new O(.06,.06,.65),r);_.position.set(f,.42,0),e.add(_)});let l=new b(new ee(.06,.06,1.92,8),r);l.rotation.z=Math.PI/2,l.position.y=1.72,l.castShadow=!0;let d=new b(new O(1.78,.06,.88),i);d.position.set(0,1.84,0),d.rotation.x=.08,d.castShadow=!0;let u=new b(new O(1.08,.07,.48),i);u.position.y=.5,u.castShadow=!0;let p=new b(new O(1.08,.36,.06),i);p.position.set(0,.68,-.22),p.rotation.x=-.12;let m=new b(new O(.98,.08,.4),o);m.position.set(0,.56,.02);let y=new ee(.018,.018,1.18,6);[[-.46,-.16],[-.46,.16],[.46,-.16],[.46,.16]].forEach(([f,_])=>{let E=new b(y,Be(15197668));E.position.set(f,1.12,_*.5),e.add(E)}),e.add(l,d,u,p,m)}else if(s==="craft_gazebo"){let a=new b(new ee(1.22,1.28,.14,8),n);a.position.y=.07,a.receiveShadow=!0,a.castShadow=!0;let l=new b(new O(.7,.08,.24),Be(10776904));l.position.set(0,.04,1.24),e.add(a,l);let d=new ee(.065,.075,1.68,8);for(let _=0;_<4;_++){let E=_/4*Math.PI*2+Math.PI/4,x=new b(d,r);x.position.set(Math.cos(E)*.9,.92,Math.sin(E)*.9),x.castShadow=!0,e.add(x)}[[0,-.92,0],[-.92,0,Math.PI/2],[.92,0,Math.PI/2]].forEach(([_,E,x])=>{let w=new b(new O(1.18,.06,.06),r);w.position.set(_,.56,E),w.rotation.y=x;let v=new b(new O(1.18,.04,.04),n);v.position.set(_,.28,E),v.rotation.y=x,e.add(w,v)});let u=new b(new et(1.48,.56,8),i);u.position.y=1.98,u.castShadow=!0;let p=new b(new et(.95,.48,8),Be(16020150,{roughness:.72}));p.position.y=2.34,p.castShadow=!0;let m=new b(new Re(.1,10,10),Be(16498468,{metalness:.65}));m.position.y=2.62;let y=new b(new ee(.11,.11,.22,8),Be(16707722,{emissive:16096779,emissiveIntensity:.95}));y.position.y=1.56;let f=new b(new ee(.92,.95,.2,8,1,!0),o);f.position.y=1.66,e.add(u,p,m,y,f)}else if(s==="shop_tv"){[[-.36,-.2],[.36,-.2],[-.36,.2],[.36,.2]].forEach(([x,w])=>{let v=new b(new ee(.025,.018,.14,8),n);v.position.set(x,.07,w),e.add(v)});let a=new b(new O(.86,.22,.48),n);a.position.y=.25,a.castShadow=!0;let l=new b(new O(.76,.1,.44),Be(4137748));l.position.set(0,.24,.03);let d=new b(new O(.78,.56,.44),Be(8138002,{roughness:.65}));d.position.y=.64,d.castShadow=!0;let u=new b(new O(.54,.44,.04),Be(1976635,{roughness:.4}));u.position.set(-.08,.64,.21);let p=new b(new O(.46,.36,.05),Be(165063,{emissive:3718648,emissiveIntensity:.8,roughness:.15}));p.position.set(-.08,.64,.215);for(let x=.48;x<=.56;x+=.04){let w=new b(new O(.12,.015,.02),Be(4528643));w.position.set(.28,x,.22),e.add(w)}let m=new b(new ee(.042,.042,.04,10),Be(16498468,{metalness:.7}));m.rotation.x=Math.PI/2,m.position.set(.28,.76,.22);let y=m.clone();y.position.y=.65;let f=new b(new ee(.05,.06,.04,8),Be(3359061));f.position.set(0,.94,0);let _=new b(new ee(.01,.012,.46,6),Be(14870768,{metalness:.85}));_.position.set(-.12,1.12,0),_.rotation.z=.5;let E=_.clone();E.position.x=.12,E.rotation.z=-.5,e.add(a,l,d,u,p,m,y,f,_,E)}else if(s==="shop_fridge"){let a=Be(7268279,{roughness:.32,metalness:.18}),l=Be(14870768,{metalness:.8,roughness:.2});[[-.26,-.22],[.26,-.22],[-.26,.22],[.26,.22]].forEach(([x,w])=>{let v=new b(new ee(.035,.03,.08,8),l);v.position.set(x,.04,w),e.add(v)});let d=new b(new O(.7,1.24,.6),a);d.position.y=.7,d.castShadow=!0;let u=new b(new O(.66,.36,.05),a);u.position.set(0,1.11,.31);let p=new b(new O(.66,.78,.05),a);p.position.set(0,.5,.31);let m=new b(new O(.16,.03,.02),l);m.position.set(0,1.21,.34);let y=new b(new O(.04,.2,.06),l);y.position.set(-.22,1.1,.36);let f=new b(new O(.04,.32,.06),l);f.position.set(-.22,.68,.36);let _=new b(new O(.11,.11,.01),Be(16707722));_.position.set(.14,.72,.34),_.rotation.z=.08;let E=new b(new Re(.022,8,8),Be(15680580));E.position.set(.14,.76,.345),e.add(d,u,p,m,y,f,_,E)}else if(s==="shop_gramophone"){let a=Be(7153687,{roughness:.55}),l=Be(16498468,{metalness:.82,roughness:.22}),d=new b(new O(.58,.28,.58),a);d.position.y=.14,d.castShadow=!0;let u=new b(new O(.62,.04,.62),n);u.position.y=.29;let p=new b(new ee(.22,.22,.02,20),l);p.position.y=.32;let m=new b(new ee(.2,.2,.018,20),Be(988970,{roughness:.25}));m.position.y=.335;let y=new b(new ee(.065,.065,.02,14),Be(14427686));y.position.y=.338;let f=new b(new O(.12,.02,.02),l);f.position.set(.32,.16,0);let _=new b(new O(.18,.018,.02),l);_.position.set(.12,.37,-.1),_.rotation.y=.5;let E=new b(new ee(.032,.045,.34,10),l);E.position.set(-.16,.48,-.16);let x=new b(new et(.28,.42,8,1,!0),Be(16096779,{metalness:.8,roughness:.22,side:Cn}));x.position.set(-.01,.74,-.01),x.rotation.x=Math.PI*.62,x.rotation.z=-.35,e.add(d,u,p,m,y,f,_,E,x)}else if(s==="shop_coffee"){let a=Be(14870768,{metalness:.82,roughness:.2}),l=Be(1976635,{metalness:.55,roughness:.35}),d=Be(12131356,{metalness:.25,roughness:.32}),u=Be(4137748,{roughness:.45}),p=new b(new O(.76,.46,.58),n);p.position.y=.23,p.castShadow=!0,p.receiveShadow=!0;let m=new b(new O(.8,.05,.62),Be(6044193,{roughness:.72}));m.position.y=.47,m.castShadow=!0;let y=new b(new O(.58,.44,.22),d);y.position.set(0,.71,-.09),y.castShadow=!0;let f=new b(new O(.58,.06,.24),a);f.position.set(0,.52,.12),f.castShadow=!0;let _=new b(new O(.52,.015,.18),l);_.position.set(0,.555,.12);let E=new b(new O(.6,.14,.4),a);E.position.set(0,.9,0),E.castShadow=!0;let x=new b(new O(.56,.05,.36),d);x.position.set(0,.98,0);let w=new b(new O(.54,.025,.02),a);w.position.set(0,1.03,.16),[-.14,.14].forEach(A=>{let G=new b(new ee(.06,.06,.05,12),a);G.position.set(A,.81,.1);let M=new b(new ee(.055,.045,.04,12),l);M.position.set(A,.77,.1);let P=new b(new ee(.016,.022,.14,8),l);P.rotation.x=Math.PI/2,P.position.set(A,.77,.19);let H=new b(new ee(.048,.036,.08,10),o);H.position.set(A,.6,.11);let N=new b(new ee(.04,.04,.01,10),u);N.position.set(A,.64,.11),e.add(G,M,P,H,N)});let v=new b(new ee(.05,.05,.02,14),Be(16498468,{metalness:.75}));v.rotation.x=Math.PI/2,v.position.set(0,.9,.205);let g=new b(new ee(.038,.038,.024,14),o);g.rotation.x=Math.PI/2,g.position.set(0,.9,.207);let T=new b(new ee(.01,.01,.2,8),a);T.position.set(.25,.73,.14),T.rotation.z=-.35,T.rotation.x=.2;let R=new b(new ee(.085,.045,.16,12),Be(7877903,{transparent:!0,opacity:.85,roughness:.25}));R.position.set(-.18,1.08,-.06);let C=new b(new ee(.09,.09,.02,12),l);C.position.set(-.18,1.17,-.06),e.add(p,m,y,f,_,E,x,w,v,g,T,R,C)}else if(s==="shop_arcade"){let a=Be(1973067,{roughness:.45}),l=Be(16007006,{roughness:.4}),d=new b(new O(.7,.78,.64),a);d.position.set(0,.39,-.02),d.castShadow=!0;let u=new b(new O(.38,.36,.04),Be(3359061,{metalness:.6}));u.position.set(0,.36,.31),[-.08,.08].forEach(_=>{let E=new b(new O(.06,.08,.02),Be(16347926,{emissive:15357964,emissiveIntensity:.7}));E.position.set(_,.4,.33),e.add(E)});let p=new b(new O(.74,.1,.34),Be(3223169,{roughness:.4}));p.position.set(0,.8,.18),p.rotation.x=.14,p.castShadow=!0,[-.2,.12].forEach(_=>{let E=new b(new ee(.016,.016,.09,6),Be(14870768,{metalness:.8}));E.position.set(_,.89,.2);let x=new b(new Re(.036,8,8),Be(_<0?15680580:3900150));x.position.set(_,.94,.2),e.add(E,x)}),[2278750,16436245,15680580].forEach((_,E)=>{let x=new b(new ee(.022,.022,.025,8),Be(_,{emissive:_,emissiveIntensity:.3}));x.position.set(-.04+E*.055,.86,.24),e.add(x)});let m=new b(new O(.7,.68,.46),a);m.position.set(0,1.12,-.1),m.castShadow=!0,[-.36,.36].forEach(_=>{let E=new b(new O(.03,1.44,.04),l);E.position.set(_,.74,.29),e.add(E)});let y=new b(new O(.54,.42,.04),Be(132631,{emissive:15485081,emissiveIntensity:.85,roughness:.18}));y.position.set(0,1.12,.13),y.rotation.x=-.16;let f=new b(new O(.68,.16,.14),Be(16436245,{emissive:16096779,emissiveIntensity:.75}));f.position.set(0,1.44,.18),f.rotation.x=.2,e.add(d,u,p,m,y,f)}else if(s==="shop_aquarium"){let a=Be(14870768,{metalness:.75}),l=new b(new O(1.2,.5,.6),n);l.position.y=.25,l.castShadow=!0,l.receiveShadow=!0,[-.28,.28].forEach(w=>{let v=new b(new O(.5,.4,.04),Be(7029286));v.position.set(w,.25,.3);let g=new b(new Re(.025,8,8),a);g.position.set(w+(w<0?.18:-.18),.26,.33),e.add(v,g)});let d=new b(new O(1.08,.08,.48),Be(16639626,{roughness:.95}));d.position.y=.54;let u=new b(new bt(.14,0),Be(6583435));u.position.set(.24,.62,-.04);let p=new b(new bt(.12,0),c);p.position.set(-.32,.64,.04);let m=new b(new et(.08,.22,6),Be(11032055));m.position.set(-.14,.66,-.08);let y=new b(new ee(.02,.03,.36,6),h);y.position.set(.38,.72,.06),y.rotation.z=.15;let f=new b(new O(1.14,.72,.54),Be(165063,{emissive:959977,emissiveIntensity:.38,transparent:!0,opacity:.55,roughness:.12}));f.position.y=.88;let _=(w,v,g,T)=>{let R=new we,C=new b(new Re(.065,8,8),Be(T,{emissive:T,emissiveIntensity:.3}));C.scale.set(1.45,.85,.6);let A=new b(new et(.045,.07,4),Be(T));return A.rotation.z=-Math.PI/2,A.position.x=-.1,R.add(C,A),R.position.set(w,v,g),R},E=new b(new O(1.18,.07,.58),Be(988970));E.position.y=1.26;let x=new b(new O(.9,.02,.18),Be(12248829,{emissive:8246268,emissiveIntensity:.9}));x.position.y=1.22,e.add(l,d,u,p,m,y,f,_(-.08,.94,.06,16347926),_(.22,.84,-.04,16436245),_(-.28,1.02,-.06,3718648),E,x)}return e}function xi(s,e=1,t=1){let n=document.createElement("canvas");n.width=256,n.height=256,s(n.getContext("2d"),256);let i=new Wi(n);return i.wrapS=i.wrapT=gi,i.repeat.set(e,t),i.colorSpace=wt,i}var Ve=(s,e={})=>new Tt({color:s,roughness:e.roughness??.84,metalness:e.metalness??.05,...e});function bd(s){let e=new we;e.position.set(1.2,0,-11);let t=(a=.72,l=.68,d=5387035)=>{let u=new we,p=Ve(d,{roughness:.85}),m=new b(new O(a,l,.1),p),y=new b(new O(a-.14,l-.14,.12),Ve(1981023,{emissive:16498468,emissiveIntensity:.85,roughness:.25})),f=new b(new O(a-.1,.05,.13),p),_=new b(new O(.05,l-.1,.13),p);return u.add(m,y,f,_),u},n=(a=16498468,l=16096779)=>{let d=new we,u=new b(new ee(.06,.11,.06,6),Ve(3359061,{metalness:.6}));u.position.y=.11;let p=new b(new ee(.08,.07,.16,6),Ve(a,{emissive:l,emissiveIntensity:1.5,roughness:.2}));return d.add(u,p),d},i=new we;{let a=Ve(15786436,{roughness:.9,side:Cn}),l=Ve(14205851,{roughness:.9}),d=Ve(8146219,{roughness:.85}),u=new b(new O(3.2,.14,3.2),Ve(9263922,{roughness:.88}));u.position.y=.07,u.receiveShadow=!0;let p=new ni;p.moveTo(-1.25,0),p.lineTo(1.25,0),p.lineTo(0,1.85),p.closePath();let m=new Ei(p,{depth:2.5,bevelEnabled:!1});m.translate(0,.12,-1.25);let y=new b(m,a);y.castShadow=!0,y.receiveShadow=!0;let f=new b(new ee(.045,.045,2.85,8),d);f.rotation.x=Math.PI/2,f.position.set(0,1.98,0);let _=new b(new ee(.04,.05,1.95,8),d);_.position.set(0,1.04,1.32);let E=new b(new et(.55,1.28,3),Ve(1976635,{roughness:.95}));E.scale.set(.95,1,.15),E.position.set(0,.76,1.24);let x=new b(new ee(.11,.13,1.15,8),l);x.position.set(-.46,.7,1.28),x.rotation.z=-.35;let w=x.clone();w.position.x=.46,w.rotation.z=.35;let v=n(6220500,1357990);v.position.set(0,1.7,1.38);let g=new b(new O(.46,.38,.46),d);g.position.set(1.38,.31,.55),g.castShadow=!0,i.add(u,y,f,_,E,x,w,v,g)}let r=new we;{let a=Ve(15918799,{roughness:.9}),l=Ve(5401919,{roughness:.85,side:Cn}),d=Ve(14337699,{roughness:.9}),u=Ve(7029286,{roughness:.85}),p=new b(new O(3.2,.14,3.4),Ve(9263922,{roughness:.85}));p.position.set(0,.07,.16),p.receiveShadow=!0,p.castShadow=!0;let m=new ni;m.moveTo(-1.38,0),m.lineTo(1.38,0),m.lineTo(1.18,.82),m.lineTo(0,2.02),m.lineTo(-1.18,.82),m.closePath();let y=new Ei(m,{depth:2.35,bevelEnabled:!1});y.translate(0,.14,-1.35);let f=new b(y,a);f.castShadow=!0,f.receiveShadow=!0;let _=new b(new O(1.75,.06,3.25),l);_.position.set(-.72,1.6,.12),_.rotation.z=.78,_.castShadow=!0;let E=new b(new O(1.75,.06,3.25),l);E.position.set(.72,1.6,.12),E.rotation.z=-.78,E.castShadow=!0;let x=new b(new ee(.045,.045,3.35,8),u);x.rotation.x=Math.PI/2,x.position.set(0,2.22,.12);let w=new b(new ee(.04,.045,2.15,8),u);w.position.set(0,1.16,1.68);let v=new b(new O(.76,1.25,.08),Ve(1976635,{roughness:.95}));v.position.set(0,.78,1);let g=new b(new ee(.11,.13,1.25,8),d);g.position.set(-.46,.78,1.05),g.rotation.z=-.18;let T=g.clone();T.position.x=.46,T.rotation.z=.18;let R=n();R.position.set(0,1.93,1.56),r.add(p,f,_,E,x,w,v,g,T,R),[-1.12,1.12].forEach(C=>{let A=new b(new ee(.035,.04,1.15,8),u);A.position.set(C,.66,1.62),A.castShadow=!0,r.add(A)})}let o=new we;{let a=xi((H,N)=>{H.fillStyle="#b68456",H.fillRect(0,0,N,N);for(let W=0;W<8;W++)H.fillStyle=W%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)",H.fillRect(0,W*32,N,29),H.fillStyle="#6b4226",H.fillRect(0,W*32+29,N,3)}),l=xi((H,N)=>{H.fillStyle="#6d3a24",H.fillRect(0,0,N,N);for(let W=0;W<10;W++)H.fillStyle="#432214",H.fillRect(0,W*25.6+22,N,3)}),d=Ve(16777215,{map:a,roughness:.84}),u=Ve(5123865,{roughness:.86}),p=Ve(16777215,{map:l,roughness:.82}),m=Ve(7898779,{roughness:.9,flatShading:!0}),y=new b(new O(3.4,.24,3.4),m);y.position.set(0,.12,0),y.receiveShadow=!0,y.castShadow=!0;let f=new b(new O(2.9,1.65,2.8),d);f.position.set(0,1.06,0),f.castShadow=!0,f.receiveShadow=!0,o.add(y,f),[[-1.45,-1.4],[1.45,-1.4],[-1.45,1.4],[1.45,1.4]].forEach(([H,N])=>{let W=new b(new O(.18,1.7,.18),u);W.position.set(H,1.06,N),W.castShadow=!0,o.add(W)});let _=new b(new O(3.08,.12,.14),u);_.position.set(0,1.88,1.4);let E=new b(new O(2.05,.16,3.3),p);E.position.set(-.85,2.34,0),E.rotation.z=.56,E.castShadow=!0;let x=new b(new O(2.05,.16,3.3),p);x.position.set(.85,2.34,0),x.rotation.z=-.56,x.castShadow=!0;let w=new ni;w.moveTo(-1.45,0),w.lineTo(1.45,0),w.lineTo(0,.96),w.closePath();let v=new Ei(w,{depth:2.78,bevelEnabled:!1});v.translate(0,1.88,-1.39);let g=new b(v,Ve(14202249,{roughness:.85})),T=new b(new O(.58,2.75,.58),m);T.position.set(1.22,1.61,-.55),T.castShadow=!0;let R=new b(new O(.7,.14,.7),m);R.position.set(1.22,3.01,-.55);let C=new b(new O(.78,1.24,.12),u);C.position.set(-.45,.86,1.42);let A=new b(new O(1.1,.14,.5),u);A.position.set(-.45,.14,1.65);let G=t(.76,.68,5387035);G.position.set(.65,1.11,1.41);let M=t(.84,.72,5387035);M.rotation.y=Math.PI/2,M.position.set(-1.46,1.11,0);let P=n();P.position.set(-.98,1.31,1.48),o.add(_,E,x,g,T,R,C,A,G,M,P)}let c=new we;{let a=Ve(6583435,{roughness:.9,flatShading:!0}),l=Ve(9741240,{roughness:.85}),d=Ve(15195336,{roughness:.88}),u=Ve(4138516,{roughness:.86}),p=Ve(3359061,{roughness:.75}),m=new b(new O(4,.3,4),a);m.position.set(0,.15,0),m.receiveShadow=!0,m.castShadow=!0;let y=new b(new O(1.4,.14,.55),l);y.position.set(0,.08,2.2);let f=new b(new O(3.5,1.45,3.2),a);f.position.set(0,1.02,-.1),f.castShadow=!0,f.receiveShadow=!0;let _=new b(new O(3.4,.85,3.1),d);_.position.set(0,2.16,-.1),_.castShadow=!0,c.add(m,y,f,_),[[-1.72,-1.68],[1.72,-1.68],[-1.72,1.48],[1.72,1.48]].forEach(([W,X])=>{let F=new b(new O(.22,2.35,.22),u);F.position.set(W,1.46,X),F.castShadow=!0,c.add(F)});let E=new b(new O(3.62,.14,3.32),u);E.position.set(0,1.76,-.1);let x=new ni;x.moveTo(-1.82,0),x.lineTo(1.82,0),x.lineTo(0,1.35),x.closePath();let w=new Ei(x,{depth:3.14,bevelEnabled:!1});w.translate(0,2.58,-1.67);let v=new b(w,d),g=new b(new O(2.55,.18,3.65),p);g.position.set(-1.05,3.2,-.1),g.rotation.z=.65,g.castShadow=!0;let T=new b(new O(2.55,.18,3.65),p);T.position.set(1.05,3.2,-.1),T.rotation.z=-.65,T.castShadow=!0;let R=new b(new O(.76,2.4,.76),a);R.position.set(1.52,1.34,-.65),R.castShadow=!0;let C=new b(new O(.58,1.85,.58),a);C.position.set(1.52,3.14,-.65),C.castShadow=!0;let A=new b(new O(.74,.14,.74),l);A.position.set(1.52,4.09,-.65);let G=new b(new O(.92,1.36,.14),u);G.position.set(0,.99,1.51);let M=new b(new O(1.45,.12,.65),p);M.position.set(0,1.8,1.76),M.rotation.x=.22;let P=t(.68,.74,4138516);P.position.set(-1.05,1.09,1.52);let H=t(.68,.74,4138516);H.position.set(1.05,1.09,1.52);let N=t(.64,.64,4138516);N.position.set(0,2.19,1.46),c.add(E,v,g,T,R,C,A,G,M,P,H,N),[-.78,.78].forEach(W=>{let X=n(16707722,16096779);X.position.set(W,1.39,1.62);let F=new b(new ee(.18,.14,.26,8),l);F.position.set(W*1.15,.44,1.75);let k=new b(new bt(.24,0),Ve(1483594));k.position.set(W*1.15,.66,1.75),c.add(X,F,k)})}let h={1:i,2:r,3:o,4:c};return Object.values(h).forEach(a=>{a.visible=!1,a.traverse(l=>{l.isMesh&&s(l,"tent")}),e.add(a)}),i.visible=!0,{group:e,levels:h}}var Yi=[{lv:1,name:"\u5192\u96AA\u5E06\u5E03\u5E33\u7BF7",size:6,wallH:3.8,camD:17.8,targetY:1.45,floorTex:"woodFloor",floorBaseColor:4929057,wallTex:"wallCanvas",trimColor:8740412,showBackWin:!1,showSideWin:!1,showBaseboard:!1},{lv:2,name:"\u96D9\u5C64\u5E06\u5E03\u5927\u5E33\u7BF7",size:7,wallH:4.2,camD:18.6,targetY:1.5,floorTex:"woodFloor",floorBaseColor:6044193,wallTex:"wallCanvas",trimColor:7029286,showBackWin:!0,showSideWin:!1,showBaseboard:!0},{lv:3,name:"\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B",size:8,wallH:4.6,camD:19.5,targetY:1.6,floorTex:"woodFloor",floorBaseColor:6044193,wallTex:"wallWood",trimColor:7029286,showBackWin:!0,showSideWin:!1,showBaseboard:!0},{lv:4,name:"\u77F3\u780C\u838A\u5712\u5B85\u90B8",size:9.5,wallH:5.2,camD:21.2,targetY:1.75,floorTex:"stoneFloor",floorBaseColor:4674921,wallTex:"wallWood",trimColor:4860950,showBackWin:!0,showSideWin:!0,showBaseboard:!0}],Vs=[{id:"bed",name:"\u6696\u85CD\u7761\u888B\u5E8A",icon:"\u{1F6CF}\uFE0F",defaultX:-2.2,defaultZ:-2.2,halfW:.8,halfD:1.1},{id:"rug",name:"\u6696\u6A58\u7DE8\u7E54\u5730\u6BEF",icon:"\u{1F9F6}",defaultX:.5,defaultZ:.5,halfW:1.35,halfD:1.05},{id:"lantern",name:"\u9B54\u6676\u71DF\u71C8\u67B6",icon:"\u{1F3EE}",defaultX:-3,defaultZ:1.8,halfW:.52,halfD:.38},{id:"table",name:"\u539F\u6728\u5C0F\u8336\u51E0",icon:"\u{1FA91}",defaultX:.5,defaultZ:.5,halfW:.72,halfD:.72},{id:"plant",name:"\u7FE0\u7DA0\u76C6\u683D",icon:"\u{1FAB4}",defaultX:2.8,defaultZ:-2.6,halfW:.42,halfD:.42},{id:"trophy",name:"\u9EC3\u91D1\u9B54\u6676",icon:"\u{1F48E}",defaultX:2.8,defaultZ:2.4,halfW:.4,halfD:.4},{id:"hearth",name:"\u77F3\u780C\u6696\u58C1\u7210",icon:"\u{1F525}",defaultX:1,defaultZ:-3.2,halfW:.8,halfD:.45},{id:"chest",name:"\u9435\u7B8D\u5132\u7269\u7BB1",icon:"\u{1F4E6}",defaultX:-3,defaultZ:.2,halfW:.52,halfD:.36}];function Td({scene:s,camera:e,controls:t,canvas:n,store:i,onOpenChest:r,onExit:o}){let c={woodFloor:xi((Q,le)=>{Q.fillStyle="#b78352",Q.fillRect(0,0,le,le);for(let S=0;S<le;S+=32)Q.fillStyle=S/32%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)",Q.fillRect(0,S,le,30),Q.fillStyle="rgba(65,34,12,0.35)",Q.fillRect(0,S+30,le,2),Q.fillRect(S*7%180+36,S,2,30)},3,3),stoneFloor:xi((Q,le)=>{Q.fillStyle="#64748b",Q.fillRect(0,0,le,le);for(let S=0;S<le;S+=64)for(let B=0;B<le;B+=64)Q.fillStyle=(B+S)/64%2===0?"#7c8ea3":"#6c7e93",Q.fillRect(B+2,S+2,60,60)},3,3),wallWood:xi((Q,le)=>{Q.fillStyle="#d9b991",Q.fillRect(0,0,le,le);for(let S=0;S<le;S+=32)Q.fillStyle=S/32%2===0?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.05)",Q.fillRect(S,0,30,le),Q.fillStyle="rgba(92,55,25,0.22)",Q.fillRect(S+30,0,2,le)},3,1.5),wallCanvas:xi((Q,le)=>{Q.fillStyle="#efe2cc",Q.fillRect(0,0,le,le),Q.strokeStyle="rgba(140,105,65,0.12)";for(let S=0;S<le;S+=16)Q.beginPath(),Q.moveTo(S,0),Q.lineTo(S,le),Q.stroke(),Q.beginPath(),Q.moveTo(0,S),Q.lineTo(le,S),Q.stroke()},3,2.5),rug:xi((Q,le)=>{Q.fillStyle="#ea580c",Q.fillRect(0,0,le,le),Q.strokeStyle="#fde68a",Q.lineWidth=10,Q.strokeRect(18,18,le-36,le-36),Q.fillStyle="#fed7aa",Q.beginPath(),Q.moveTo(le/2,48),Q.lineTo(le-48,le/2),Q.lineTo(le/2,le-48),Q.lineTo(48,le/2),Q.closePath(),Q.fill()},1,1)},h=new we;h.visible=!1,s.add(h);let a=Ve(6044193,{roughness:.9}),l=new b(new O(1,.4,1),a);l.position.y=-.2,l.receiveShadow=!0,h.add(l);let d=Ve(16777215,{map:c.woodFloor,roughness:.78}),u=new b(new O(1,.04,1),d);u.position.y=.02,u.receiveShadow=!0,h.add(u);let p=new br(8,8,6220500,9741240);p.position.y=.045,p.material.transparent=!0,p.material.opacity=.35,p.visible=!1,h.add(p);let m=Ve(16777215,{map:c.wallWood,roughness:.85}),y=new b(new O(1,1,.2),m);y.receiveShadow=!0,y.castShadow=!0;let f=new b(new O(.2,1,1),m);f.receiveShadow=!0,f.castShadow=!0,h.add(y,f);let _=Ve(7029286,{roughness:.85}),E=new b(new O(.26,1,.26),_),x=new b(new O(1,.16,.26),_),w=new b(new O(.26,.16,1),_),v=new b(new O(1,.36,.08),_),g=new b(new O(.08,.36,1),_);h.add(E,x,w,v,g);let T=()=>{let Q=new we,le=new b(new O(1.8,1.55,.24),_),S=new b(new O(1.48,1.26,.26),Ve(1981023,{emissive:3718648,emissiveIntensity:.45,roughness:.2})),B=new b(new O(1.52,.07,.28),_),J=new b(new O(.07,1.28,.28),_);return Q.add(le,S,B,J),Q},R=T(),C=T();C.rotation.y=Math.PI/2,h.add(R,C);let A=new we,G=new Ct({color:16498468,side:Cn}),M=new b(new sn(1,.08),G);M.rotation.x=-Math.PI/2;let P=new b(new sn(1,.08),G);P.rotation.x=-Math.PI/2;let H=new b(new sn(.08,1),G);H.rotation.x=-Math.PI/2;let N=new b(new sn(.08,1),G);N.rotation.x=-Math.PI/2,A.add(M,P,H,N),A.position.y=.065,A.visible=!1,h.add(A);let W=[];function X(Q){let le=new we,S=Ve(9263922,{roughness:.85}),B=Ve(5387035,{roughness:.88}),J=Ve(4674921,{roughness:.35,metalness:.8}),pe=Ve(16498468,{roughness:.25,metalness:.78}),fe=Ve(16710127,{roughness:.92});if(Q==="bed"){[[-.7,-.98],[.7,-.98],[-.7,.98],[.7,.98]].forEach(([Ze,lt])=>{let It=lt<0,it=new b(new ee(.055,.065,It?.96:.56,8),B);it.position.set(Ze,It?.48:.28,lt),it.castShadow=!0;let ut=new b(new Re(.07,8,8),S);ut.position.set(Ze,It?.98:.58,lt),le.add(it,ut)});let xe=new b(new O(1.44,.18,1.98),B);xe.position.y=.22,xe.castShadow=!0;let He=new b(new O(1.44,.1,.08),B);He.position.set(0,.84,-.98);for(let Ze=-.45;Ze<=.46;Ze+=.225){let lt=new b(new O(.07,.46,.04),S);lt.position.set(Ze,.58,-.98),le.add(lt)}let Le=new b(new O(1.44,.22,.07),B);Le.position.set(0,.4,.98);let ke=new b(new O(1.34,.18,1.88),Ve(16317180,{roughness:.9}));ke.position.y=.38;let Ne=new b(new O(1.4,.2,1.24),Ve(165063,{roughness:.85}));Ne.position.set(0,.4,.34),Ne.castShadow=!0;let Fe=new b(new O(1.42,.06,.22),Ve(12248829,{roughness:.88}));Fe.position.set(0,.49,-.2);let Ge=new b(new O(.56,.13,.36),fe);Ge.position.set(-.34,.52,-.7),Ge.rotation.x=.16;let Ye=Ge.clone();Ye.position.x=.34,le.add(xe,He,Le,ke,Ne,Fe,Ge,Ye)}else if(Q==="rug"){let xe=new b(new O(2.56,.03,1.96),Ve(16777215,{map:c.rug,roughness:.95}));xe.position.y=.045,xe.receiveShadow=!0,le.add(xe);for(let He=-.84;He<=.86;He+=.18)[-1.33,1.33].forEach(Le=>{let ke=new b(new ee(.015,.015,.11,6),fe);ke.rotation.z=Math.PI/2,ke.position.set(Le,.04,He),le.add(ke)})}else if(Q==="lantern"){let xe=new b(new ee(.24,.3,.1,8),B);xe.position.y=.05;let He=new b(new ee(.14,.2,.1,8),J);He.position.y=.14;let Le=new b(new ee(.04,.055,1.72,10),J);Le.position.y=1,Le.castShadow=!0;let ke=new b(new O(.46,.05,.05),J);ke.position.set(.2,1.82,0);let Ne=new b(new O(.26,.035,.035),J);Ne.position.set(.12,1.7,0),Ne.rotation.z=.72;let Fe=new b(new ee(.015,.015,.14,6),J);Fe.position.set(.38,1.74,0);let Ge=new b(new et(.18,.12,6),J);Ge.position.set(.38,1.66,0);let Ye=new b(new ee(.14,.12,.05,6),J);Ye.position.set(.38,1.34,0);let Ze=new b(new Pt(.12,0),Ve(6220500,{emissive:1357990,emissiveIntensity:1.8,roughness:.15}));Ze.position.set(.38,1.5,0),le.add(xe,He,Le,ke,Ne,Fe,Ge,Ye,Ze),W.push({type:"spin",mesh:Ze})}else if(Q==="table"){let xe=new b(new ee(.68,.65,.08,24),S);xe.position.y=.62,xe.castShadow=!0,xe.receiveShadow=!0;let He=new b(new ee(.55,.55,.06,20),B);He.position.y=.56;let Le=new b(new ee(.09,.13,.48,12),B);Le.position.y=.32,Le.castShadow=!0;for(let lt=0;lt<4;lt++){let It=lt/4*Math.PI*2+Math.PI/4,it=new b(new O(.09,.07,.34),B);it.position.set(Math.cos(It)*.2,.04,Math.sin(It)*.2),it.rotation.y=-It+Math.PI/2,le.add(it)}let ke=new b(new ee(.11,.08,.02,12),fe);ke.position.set(.22,.67,.14);let Ne=new b(new ee(.07,.06,.12,10),Ve(3718648));Ne.position.set(.22,.73,.14);let Fe=new b(new O(.32,.05,.22),Ve(11817737));Fe.position.set(-.2,.685,-.08),Fe.rotation.y=.35;let Ge=new b(new O(.28,.04,.2),Ve(1920728));Ge.position.set(-.18,.73,-.06),Ge.rotation.y=.18;let Ye=new b(new ee(.035,.04,.12,8),fe);Ye.position.set(.05,.72,-.22);let Ze=new b(new et(.022,.06,6),new Ct({color:16498468}));Ze.position.set(.05,.8,-.22),le.add(xe,He,Le,ke,Ne,Fe,Ge,Ye,Ze)}else if(Q==="plant"){let xe=new b(new ee(.27,.19,.34,14),Ve(11817737,{roughness:.78}));xe.position.y=.17,xe.castShadow=!0;let He=new b(new ee(.3,.28,.07,14),Ve(12730636,{roughness:.75}));He.position.y=.35;let Le=new b(new ee(.25,.25,.04,12),Ve(4137748,{roughness:.95}));Le.position.y=.36;let ke=new b(new ee(.035,.045,.28,8),Ve(5078031));ke.position.y=.48,le.add(xe,He,Le,ke);for(let Ne=0;Ne<8;Ne++){let Fe=Ne/8*Math.PI*2,Ge=new b(new Re(.16,8,6),Ve(Ne%2===0?2278750:1483594,{roughness:.75}));Ge.scale.set(.75,.22,1.75),Ge.position.set(Math.cos(Fe)*.2,.56+Ne%2*.12,Math.sin(Fe)*.2),Ge.rotation.y=-Fe+Math.PI/2,Ge.rotation.x=Ne%2===0?.45:.25,Ge.castShadow=!0,le.add(Ge)}}else if(Q==="trophy"){let xe=new b(new ee(.32,.36,.12,8),Ve(3359061));xe.position.y=.06;let He=new b(new ee(.24,.28,.5,8),Ve(4674921));He.position.y=.36,He.castShadow=!0;let Le=new b(new ee(.3,.26,.08,8),pe);Le.position.y=.64;let ke=new b(new O(.22,.12,.03),pe);ke.position.set(0,.36,.26);let Ne=new b(new Pt(.24,0),Ve(16436245,{emissive:16096779,emissiveIntensity:1.25,metalness:.4,roughness:.15}));Ne.position.y=.96,le.add(xe,He,Le,ke,Ne),W.push({type:"spin",mesh:Ne})}else if(Q==="hearth"){let xe=Ve(6583435,{roughness:.92,flatShading:!0}),He=Ve(4674921,{roughness:.94,flatShading:!0}),Le=new b(new O(1.66,.12,.92),He);Le.position.set(0,.06,.06),Le.receiveShadow=!0;let ke=new b(new O(1.48,1.18,.7),xe);ke.position.y=.68,ke.castShadow=!0;let Ne=new b(new O(1.64,.12,.8),B);Ne.position.set(0,1.32,.02),Ne.castShadow=!0;let Fe=new b(new ee(.34,.52,2,4),xe);Fe.rotation.y=Math.PI/4,Fe.position.y=2.34,Fe.castShadow=!0;let Ge=new b(new O(.84,.62,.28),Ve(988970));Ge.position.set(0,.44,.25);let Ye=new b(new ee(.24,.28,.06,10),new Tt({color:8330525,emissive:15680580,emissiveIntensity:1.2,roughness:.85}));Ye.position.set(0,.14,.31);let Ze=new b(new ee(.052,.06,.56,8),B);Ze.rotation.z=Math.PI/2-.14,Ze.rotation.y=.22,Ze.position.set(0,.18,.31);let lt=new b(new ee(.048,.055,.52,8),B);lt.rotation.z=Math.PI/2+.16,lt.rotation.y=-.26,lt.position.set(0,.2,.32);let It=xi((ze,Ke)=>{ze.clearRect(0,0,Ke,Ke);let In=ze.createRadialGradient(Ke*.5,Ke*.76,Ke*.04,Ke*.5,Ke*.58,Ke*.44);In.addColorStop(0,"rgba(255, 252, 210, 1.0)"),In.addColorStop(.28,"rgba(253, 210, 72, 0.95)"),In.addColorStop(.58,"rgba(249, 115, 22, 0.72)"),In.addColorStop(.84,"rgba(220, 38, 38, 0.24)"),In.addColorStop(1,"rgba(220, 38, 38, 0.0)"),ze.fillStyle=In,ze.beginPath(),ze.moveTo(Ke*.5,Ke*.06),ze.bezierCurveTo(Ke*.82,Ke*.42,Ke*.86,Ke*.82,Ke*.5,Ke*.94),ze.bezierCurveTo(Ke*.14,Ke*.82,Ke*.18,Ke*.42,Ke*.5,Ke*.06),ze.fill()},128),it=new Ct({map:It,transparent:!0,opacity:.94,blending:Gs,depthWrite:!1,side:Cn}),ut=new we;ut.position.set(0,.39,.32);for(let ze=0;ze<3;ze++){let Ke=new b(new sn(.42,.52),it);Ke.rotation.y=ze/3*Math.PI,ut.add(Ke)}let jt=new b(new Re(.11,10,8),new Ct({color:16707722,transparent:!0,opacity:.75,blending:Gs,depthWrite:!1}));jt.scale.set(.85,1.45,.75),jt.position.set(0,-.06,0),ut.add(jt);for(let ze=0;ze<3;ze++){let Ke=new b(new Pt(.018,0),new Ct({color:16638023}));Ke.position.set((ze-1)*.11,.25+ze*.12,.31+ze%2*.03),le.add(Ke),W.push({type:"hearthSpark",mesh:Ke,baseX:Ke.position.x,phase:ze*1.9})}let Ft=new Ds(16747556,1.15,4.2);Ft.position.set(0,.48,.52),[-.52,.52].forEach(ze=>{let Ke=new b(new ee(.03,.05,.14,8),pe);Ke.position.set(ze,1.45,.1),le.add(Ke)});let tt=new b(new O(.36,.28,.04),B);tt.position.set(0,1.54,.12),le.add(Le,ke,Ne,Fe,Ge,Ye,Ze,lt,ut,Ft,tt),W.push({type:"hearthFlame",mesh:ut,light:Ft})}else if(Q==="chest"){[[-.42,-.24],[.42,-.24],[-.42,.24],[.42,.24]].forEach(([Ge,Ye])=>{let Ze=new b(new O(.11,.08,.11),J);Ze.position.set(Ge,.04,Ye),le.add(Ze)});let xe=new b(new O(.92,.42,.58),B);xe.position.y=.27,xe.castShadow=!0,xe.receiveShadow=!0;let He=new b(new O(.94,.04,.6),S);He.position.y=.27;let Le=new b(new ee(.29,.29,.92,16,1,!1,0,Math.PI),S);Le.rotation.z=Math.PI/2,Le.position.y=.48,Le.castShadow=!0,[-.27,.27].forEach(Ge=>{let Ye=new b(new O(.075,.44,.61),J);Ye.position.set(Ge,.28,0);let Ze=new b(new ee(.302,.302,.075,16,1,!1,0,Math.PI),J);Ze.rotation.z=Math.PI/2,Ze.position.set(Ge,.48,0);let lt=new b(new Re(.018,6,6),pe);lt.position.set(Ge,.32,.31);let It=lt.clone();It.position.z=-.31,le.add(Ye,Ze,lt,It)}),[-.47,.47].forEach(Ge=>{let Ye=new b(new O(.03,.14,.14),J);Ye.position.set(Ge,.3,0);let Ze=new b(new Gt(.065,.014,6,12),pe);Ze.rotation.y=Math.PI/2,Ze.position.set(Ge+(Ge<0?-.02:.02),.26,0),le.add(Ye,Ze)});let ke=new b(new O(.95,.055,.61),J);ke.position.y=.48;let Ne=new b(new O(.14,.18,.04),pe);Ne.position.set(0,.45,.31);let Fe=new b(new O(.03,.06,.02),Ve(988970));Fe.position.set(0,.43,.33),le.add(xe,He,Le,ke,Ne,Fe)}return le}let F=0,k=Yi[0].size,V=Yi[0].wallH,$=k/2,de=!1,L=null,U=null,j=new Map;function ae(Q){let le=j.get(Q);if(le&&le.customFurnId){let S=Pn.find(J=>J.id===le.customFurnId),B=zs[le.customFurnId]||{halfW:.6,halfD:.6};return S?{id:S.id,name:S.name,icon:S.icon,halfW:B.halfW,halfD:B.halfD}:null}return Vs.find(S=>S.id===Q)||null}function z(Q,le=0){let S=ae(Q);if(!S)return{hw:.6,hd:.6};let B=Math.abs(Math.cos(le)),J=Math.abs(Math.sin(le));return{hw:S.halfW*B+S.halfD*J,hd:S.halfW*J+S.halfD*B}}function ce(Q,le,S,B,J=!1){let{hw:pe,hd:fe}=z(Q,le),He=Yi[F].showBaseboard?.08:.04,Le=-$+He+pe,ke=$-.04-pe,Ne=-$+He+fe,Fe=$-.04-fe,Ge=J?Math.round(S*2)/2:S,Ye=J?Math.round(B*2)/2:B;return{x:ht.clamp(Ge,Le,ke),z:ht.clamp(Ye,Ne,Fe)}}let Y="";function Z(){let Q={},le=[];j.forEach((B,J)=>{let pe={x:Math.round(B.group.position.x*1e3)/1e3,z:Math.round(B.group.position.z*1e3)/1e3,rotRad:Math.round((Number(B.rotRad)||0)*1e4)/1e4};B.customFurnId?le.push({uid:J,furnId:B.customFurnId,...pe}):Q[J]=pe});let S={placed:Q,customPlaced:le,themeIdx:U};Y=JSON.stringify(S),i.saveTentLayout(S)}function ie(){if(!L||!j.has(L)){A.visible=!1;return}let Q=j.get(L),{hw:le,hd:S}=z(L,Q.rotRad),B=le*2,J=S*2;M.scale.set(B+.08,1,1),M.position.set(0,0,-S),P.scale.set(B+.08,1,1),P.position.set(0,0,S),H.scale.set(1,J+.08,1),H.position.set(-le,0,0),N.scale.set(1,J+.08,1),N.position.set(le,0,0),A.position.set(Q.group.position.x,.065,Q.group.position.z),A.visible=!0}let me=document.getElementById("tentFurnCatalog"),re=document.getElementById("tentSelBar"),I=document.getElementById("tentSelTitle"),ue=document.getElementById("tentLevelBadge"),te=document.getElementById("btnRotateFloat"),se=document.getElementById("tentRotSlider"),ge=document.getElementById("tentRotDeg");function Se(){if(!L||!j.has(L))return;let Q=j.get(L),le=(Math.round((Number(Q.rotRad)||0)*180/Math.PI)%360+360)%360;se&&document.activeElement!==se&&(se.value=String(le)),ge&&(ge.textContent=`${le}\xB0`)}function Ae(){if(me){let Q=Vs.map(B=>{let J=j.has(B.id),pe=L===B.id;return`<button type="button" class="tent-furn-chip ${J?"placed":""} ${pe?"selected":""}" data-fid="${B.id}"><span>${B.icon}</span><small>${B.name}</small></button>`}).join(""),le=i.camp?.bag||{},S=Pn.filter(B=>(le[B.id]||0)>0).map(B=>`<button type="button" class="tent-furn-chip" data-cfurn="${B.id}"><span>${B.icon}</span><small>${B.name} \xD7${le[B.id]}</small></button>`).join("");me.innerHTML=Q+S,me.querySelectorAll("[data-fid]").forEach(B=>{B.onclick=()=>Ue(B.dataset.fid)}),me.querySelectorAll("[data-cfurn]").forEach(B=>{B.onclick=()=>je(B.dataset.cfurn)})}if(re)if(L&&j.has(L)){let Q=ae(L);re.classList.add("show"),I&&(I.textContent=Q?`${Q.icon} ${Q.name}`:"\u5BB6\u5177"),Se()}else re.classList.remove("show")}function Ie(Q){L=Q,p.visible=!!Q,ie(),Ae()}function je(Q){let le=Pn.find(pe=>pe.id===Q);if(!le)return;if(i.getTotalItemCount(Q)<=0){i.toast(`\u80CC\u5305\u6C92\u6709\u300C${le.name}\u300D`);return}i.consumeItem(Q,1);let S=`cfurn_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,B=qi(Q);B.traverse(pe=>{pe.isMesh&&(pe.userData.furnId=S)}),h.add(B),j.set(S,{group:B,rotRad:0,customFurnId:Q});let J=ce(S,0,0,0,!1);B.position.set(J.x,0,J.z),Ie(S),Z(),i.toast(`\u5DF2\u64FA\u653E\u300C${le.name}\u300D`)}function Ue(Q){let le=Vs.find(S=>S.id===Q);if(le)if(j.has(Q))Ie(Q),i.toast(`\u5DF2\u9078\u53D6\u300C${le.name}\u300D\uFF0C\u518D\u6309\u4F4F\u50A2\u4FF1\u5373\u53EF\u62D6\u79FB`);else{let S=X(Q),B=ce(Q,0,le.defaultX,le.defaultZ,!1);S.position.set(B.x,0,B.z),S.traverse(J=>{J.isMesh&&(J.userData.furnId=Q)}),h.add(S),j.set(Q,{group:S,rotRad:0}),Ie(Q),Z(),i.toast(`\u5DF2\u64FA\u653E\u300C${le.name}\u300D`)}}function K(){j.forEach(le=>h.remove(le.group)),j.clear();let Q=i.camp.tentLayout||null;Y=JSON.stringify(Q),Q&&Q.placed&&typeof Q.placed=="object"?(U=typeof Q.themeIdx=="number"?Q.themeIdx:null,Object.entries(Q.placed).forEach(([le,S])=>{if(!Vs.some(fe=>fe.id===le))return;let B=X(le),J=Number.isFinite(Number(S.rotRad))?Number(S.rotRad):(Number(S.rotIdx)||0)*(Math.PI/2),pe=ce(le,J,Number(S.x)||0,Number(S.z)||0,!1);B.position.set(pe.x,0,pe.z),B.rotation.y=J,B.traverse(fe=>{fe.isMesh&&(fe.userData.furnId=le)}),h.add(B),j.set(le,{group:B,rotRad:J})}),Array.isArray(Q.customPlaced)&&Q.customPlaced.forEach(le=>{if(!(!le||!le.uid||!Pn.some(S=>S.id===le.furnId)))try{let S=qi(le.furnId),B=Number(le.rotRad)||0;S.traverse(pe=>{pe.isMesh&&(pe.userData.furnId=le.uid)}),h.add(S),j.set(le.uid,{group:S,rotRad:B,customFurnId:le.furnId});let J=ce(le.uid,B,Number(le.x)||0,Number(le.z)||0,!1);S.position.set(J.x,0,J.z),S.rotation.y=B}catch(S){console.warn("Failed to restore custom tent furniture:",le,S)}})):(U=null,["rug","bed","table","lantern","plant","chest"].forEach(le=>{let S=Vs.find(pe=>pe.id===le),B=X(le),J=ce(le,0,S.defaultX,S.defaultZ,!1);B.position.set(J.x,0,J.z),B.traverse(pe=>{pe.isMesh&&(pe.userData.furnId=le)}),h.add(B),j.set(le,{group:B,rotRad:0})})),Ae()}function ve(){let Q=Yi[F],S=window.innerWidth/Math.max(1,window.innerHeight)<1?Q.camD:Q.camD*.76;t.target.set(0,Q.targetY,0),e.position.set(S*.58,Q.targetY+S*.58,S*.58),t.minDistance=8,t.maxDistance=30,t.minPolarAngle=Math.PI*.16,t.maxPolarAngle=Math.PI*.44,t.minAzimuthAngle=Math.PI*.06,t.maxAzimuthAngle=Math.PI*.44,t.enablePan=!1,t.update()}function De(Q){Q===0?(d.map=c.woodFloor,m.map=c.wallWood):Q===1?(d.map=c.woodFloor,m.map=c.wallCanvas):(d.map=c.stoneFloor,m.map=c.wallWood),d.map.repeat.set(k/2.6,k/2.6),m.map.repeat.set(k/2.6,V/3),d.needsUpdate=!0,m.needsUpdate=!0}let ye=-1;function Me(Q){let le=Math.max(0,Math.min(Yi.length-1,(Q||1)-1));if(le===ye)return;ye=le,F=le;let S=Yi[le];k=S.size,V=S.wallH,$=k/2,l.scale.set(k+.4,1,k+.4),a.color.setHex(S.floorBaseColor),u.scale.set(k,1,k),d.map=c[S.floorTex],d.map.repeat.set(k/2.6,k/2.6),d.needsUpdate=!0,y.scale.set(k+.2,V,1),y.position.set(0,V/2,-$-.1),f.scale.set(1,V,k+.2),f.position.set(-$-.1,V/2,0),m.map=c[S.wallTex],m.map.repeat.set(k/2.6,V/3),m.needsUpdate=!0,U!==null&&De(U),_.color.setHex(S.trimColor),E.scale.set(1,V+.12,1),E.position.set(-$-.09,V/2+.04,-$-.09),x.scale.set(k+.28,1,1),x.position.set(0,V+.04,-$-.1),w.scale.set(1,1,k+.28),w.position.set(-$-.1,V+.04,0),v.visible=S.showBaseboard,g.visible=S.showBaseboard,v.scale.set(k,1,1),v.position.set(0,.2,-$+.02),g.scale.set(1,1,k),g.position.set(-$+.02,.2,0),R.visible=S.showBackWin,S.showBackWin&&R.position.set(-1,2.6,-$-.09),C.visible=S.showSideWin,S.showSideWin&&C.position.set(-$-.09,2.6,.8);let B=p.visible;h.remove(p),p=new br(k,Math.round(k),6220500,9741240),p.position.y=.045,p.material.transparent=!0,p.material.opacity=.35,p.visible=B,h.add(p),j.forEach((J,pe)=>{let fe=ce(pe,J.rotRad,J.group.position.x,J.group.position.z,!1);J.group.position.set(fe.x,0,fe.z)}),ie(),ue&&(ue.textContent=`\u26FA Lv.${S.lv} ${S.name} (${S.size}\xD7${S.size})`)}let be=new Us,xt=new Ee,dt=new tn(new D(0,1,0),-.04),q=new D,Ce=new D,Oe=null,We=null,oe=!1,st=Q=>{xt.x=Q.clientX/window.innerWidth*2-1,xt.y=-(Q.clientY/window.innerHeight)*2+1,be.setFromCamera(xt,e)},ot=()=>{let Q=[];return j.forEach(le=>le.group.traverse(S=>{S.isMesh&&Q.push(S)})),Q};n.addEventListener("pointerdown",Q=>{if(de&&(Oe={x:Q.clientX,y:Q.clientY},oe=!1,L&&j.has(L))){st(Q);let le=be.intersectObjects(ot(),!1);if(le.length>0&&le[0].object.userData.furnId===L){We=L,t.enabled=!1;let S=j.get(We);be.ray.intersectPlane(dt,q)?Ce.set(S.group.position.x-q.x,0,S.group.position.z-q.z):Ce.set(0,0,0);try{n.setPointerCapture(Q.pointerId)}catch{}Q.stopPropagation()}}},{capture:!0}),n.addEventListener("pointermove",Q=>{if(!(!de||!We||!j.has(We))&&(st(Q),be.ray.intersectPlane(dt,q))){let le=j.get(We),S=ce(We,le.rotRad,q.x+Ce.x,q.z+Ce.z,!0);(le.group.position.x!==S.x||le.group.position.z!==S.z)&&(le.group.position.set(S.x,0,S.z),A.position.set(S.x,.065,S.z),oe=!0)}});let mt=Q=>{if(!de)return;if(We){We=null,t.enabled=!0;try{n.releasePointerCapture(Q.pointerId)}catch{}oe&&(Z(),i.toast("\u5DF2\u79FB\u52D5\u4F4D\u7F6E")),Oe=null;return}if(!Oe||Math.hypot(Q.clientX-Oe.x,Q.clientY-Oe.y)>8){Oe=null;return}Oe=null,st(Q);let le=be.intersectObjects(ot(),!1);if(le.length>0&&le[0].object.userData.furnId){let S=le[0].object.userData.furnId;if(S!==L){let B=ae(S);Ie(S),B&&i.toast(`\u5DF2\u9078\u53D6\u300C${B.name}\u300D\uFF0C\u518D\u6309\u4F4F\u50A2\u4FF1\u5373\u53EF\u62D6\u79FB`)}}else L&&Ie(null)};n.addEventListener("pointerup",mt),n.addEventListener("pointercancel",()=>{We&&(We=null,t.enabled=!0),Oe=null});let ln=(Q,le=!0)=>{if(!L||!j.has(L))return;let S=j.get(L),B=(Math.round(Number(Q)||0)%360+360)%360;S.rotRad=B*(Math.PI/180),S.group.rotation.y=S.rotRad;let J=ce(L,S.rotRad,S.group.position.x,S.group.position.z,!1);S.group.position.set(J.x,0,J.z),ie(),se&&document.activeElement!==se&&(se.value=String(B)),ge&&(ge.textContent=`${B}\xB0`),le&&Z()},on=0,Ht=Q=>{Q&&(Q.stopPropagation(),Q.preventDefault());let le=Date.now();if(le-on<140||(on=le,!L||!j.has(L)))return;let S=j.get(L),B=Math.round((Number(S.rotRad)||0)*180/Math.PI);ln(B+15,!0)};se&&(se.addEventListener("pointerdown",Q=>Q.stopPropagation()),se.addEventListener("input",()=>ln(se.value,!1)),se.addEventListener("change",()=>ln(se.value,!0))),te&&(te.addEventListener("pointerdown",Q=>Q.stopPropagation()),te.addEventListener("pointerup",Ht),te.onclick=Ht);let Lt=document.getElementById("btnTentRotateBar");Lt&&(Lt.addEventListener("pointerdown",Q=>Q.stopPropagation()),Lt.onclick=Ht);let Wn=document.getElementById("btnTentStore");Wn&&(Wn.onclick=()=>{if(!L||!j.has(L))return;let Q=j.get(L);h.remove(Q.group),j.delete(L),Q.customFurnId&&i.addItem("bag",Q.customFurnId,1),i.toast("\u{1F4E6} \u5DF2\u5C07\u50A2\u4FF1\u6536\u56DE\u5132\u85CF\u5BA4"),Ie(null),Z()});let mn=document.getElementById("btnTentDone");mn&&(mn.onclick=()=>Ie(null));let xn=document.getElementById("btnTentResetCam");xn&&(xn.onclick=()=>ve());let Hn=document.getElementById("btnTentTheme");Hn&&(Hn.onclick=()=>{U=((U??0)+1)%3,De(U),Z(),i.toast(["\u4E3B\u984C\uFF1A\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B","\u4E3B\u984C\uFF1A\u7D93\u5178\u7C73\u767D\u5E06\u5E03\u5E33\u7BF7","\u4E3B\u984C\uFF1A\u5192\u96AA\u77F3\u78DA\u5730\u677F"][U])});let Ln=document.getElementById("btnExitTent");Ln&&(Ln.onclick=()=>{Ie(null),o&&o()});let Xs=document.getElementById("btnTentChest");Xs&&(Xs.onclick=()=>r&&r()),Me(i.getTentLevel()),K();let Ki=new D,Si=-9999,js=-9999;function Ri(){if(We)return;Me(i.getTentLevel()),JSON.stringify(i.camp.tentLayout||null)!==Y&&(K(),De(U!==null?U:Yi[F].theme))}return{tentGroup:h,applyLevel:Me,resetCamera:ve,syncFromState:Ri,getBuiltInCatalogStatus(){return Vs.map(Q=>({id:Q.id,name:Q.name,icon:Q.icon,placed:j.has(Q.id)}))},togglePlaceFurniture:Ue,placeCraftFurnitureInTent:je,setActive(Q){de=Q,h.visible=Q,document.body.classList.toggle("in-tent",Q);let le=document.getElementById("tentDecorOverlay");le&&le.classList.toggle("show",Q);let S=document.querySelector(".top-hud");S&&(S.style.display=Q?"none":"");let B=document.querySelector(".control-hint");if(B&&(B.style.display=Q?"none":""),Q){let J=document.getElementById("campBuildOverlay");J&&J.classList.remove("show"),document.body.classList.remove("in-build"),Me(i.getTentLevel()),Ri(),ve()}else Ie(null),t.enablePan=!0,te&&te.classList.remove("show")},update(Q,le){if(de&&(W.forEach(S=>{if(S.type==="spin"&&(S.mesh.rotation.y+=Q*1.4),S.type==="flame"&&S.mesh.scale.set(1,.85+Math.sin(le*10)*.2,1),S.type==="hearthFlame"){let B=.9+Math.sin(le*9.5)*.14+Math.cos(le*15.2)*.06,J=.95+Math.cos(le*7.8)*.07;S.mesh.scale.set(J,B,J),S.mesh.rotation.z=Math.sin(le*6.4)*.06,S.light&&(S.light.intensity=1.05+Math.sin(le*11.3)*.2)}if(S.type==="hearthSpark"){let B=(le*.85+S.phase)%1;S.mesh.position.y=.24+B*.42,S.mesh.position.x=S.baseX+Math.sin(le*4.5+S.phase)*.05,S.mesh.scale.setScalar(1-B*.65)}}),te))if(L&&j.has(L)&&!We){let S=j.get(L);Ki.set(S.group.position.x,.06,S.group.position.z).project(e);let B=Math.round((Ki.x*.5+.5)*window.innerWidth),J=Math.round((-Ki.y*.5+.5)*window.innerHeight+42);(Math.abs(B-Si)>=1||Math.abs(J-js)>=1)&&(Si=B,js=J,te.style.left=`${B}px`,te.style.top=`${J}px`),te.classList.add("show")}else te.classList.remove("show")}}}var _i=[{id:"tent",label:"\u26FA \u5192\u96AA\u5E33\u7BF7",pos:new D(1.2,0,-11),labelY:2.8},{id:"farm",label:"\u{1F331} \u6236\u5916\u8FB2\u5730",pos:new D(-2.4,0,-1.8),labelY:3.3},{id:"forest",label:"\u{1F332} \u5CF6\u5DBC\u6797\u5834",pos:new D(6.6,0,5.2),labelY:2.8},{id:"campfire",label:"\u{1F525} \u71DF\u706B\uFF06\u6599\u7406",pos:new D(3.4,0,-7.2),labelY:2.2},{id:"animals",label:"\u{1F95A} \u5B75\u86CB\u8207\u7267\u5834",pos:new D(-2.4,0,5.2),labelY:.7},{id:"merchant",label:"\u2693 \u78BC\u982D\u5546\u5E97",pos:new D(-2.8,0,-12.8),labelY:2.3},{id:"airship",label:"\u{1F388} \u98DB\u8247\u78BC\u982D",pos:new D(7.5,.2,-1.6),labelY:2.9}];function a0(s){s&&s.traverse(e=>{e.geometry&&typeof e.geometry.dispose=="function"&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(n=>{n&&(e.isSprite&&n.map&&typeof n.map.dispose=="function"&&n.map.dispose(),typeof n.dispose=="function"&&n.dispose())})})}function Fn(s){if(s)for(;s.children.length;){let e=s.children[0];s.remove(e),a0(e)}}function Xt(s,e,t=1,n=1){let i=document.createElement("canvas");i.width=s,i.height=s;let r=i.getContext("2d");e(r,s);let o=new Wi(i);return o.wrapS=gi,o.wrapT=gi,o.repeat.set(t,n),o.colorSpace=wt,o.needsUpdate=!0,o}var $e=(()=>{let s=(w,v,g,T,R,C)=>{let A=w.createRadialGradient(v,g,0,v,g,T);A.addColorStop(0,R),A.addColorStop(1,C),w.fillStyle=A,w.beginPath(),w.arc(v,g,T,0,Math.PI*2),w.fill()},e=(w,v,g,T,R,C,A)=>{let G=[0],M=[0];g-R<0&&G.push(v),g+R>v&&G.push(-v),T-R<0&&M.push(v),T+R>v&&M.push(-v);for(let P of G)for(let H of M)s(w,g+P,T+H,R,C,A)},t=Xt(1024,(w,v)=>{w.fillStyle="#3f8258",w.fillRect(0,0,v,v);for(let g=0;g<140;g++){let T=(Math.sin(g*12.9898)*43758.5453%1+1)%1*v,R=(Math.sin(g*78.233)*19283.13%1+1)%1*v,C=48+g%64;e(w,v,T,R,C,g%2===0?"rgba(92,168,112,0.18)":"rgba(38,88,56,0.16)","rgba(63,130,88,0)")}for(let g=0;g<520;g++){let T=(Math.sin(g*45.1)*9182.3%1+1)%1*v,R=(Math.sin(g*91.7)*3719.7%1+1)%1*v,C=6+g%10;e(w,v,T,R,C,g%3===0?"rgba(167,243,208,0.14)":"rgba(74,158,104,0.16)","rgba(63,130,88,0)")}w.lineCap="round";for(let g=0;g<900;g++){let T=(Math.sin(g*27.3+.7)*51823.7%1+1)%1*v,R=(Math.sin(g*63.9+1.9)*29173.3%1+1)%1*v,C=7+g%9,A=((Math.sin(g*11.1)+1)*.5-.5)*6,G=g%3===0?"rgba(134,239,172,0.22)":g%2===0?"rgba(52,120,76,0.25)":"rgba(92,175,118,0.22)",M=[0],P=[0];T-C<0&&M.push(v),T+C>v&&M.push(-v),R-C<0&&P.push(v),R+C>v&&P.push(-v),w.strokeStyle=G,w.lineWidth=1.6+g%2*.8;for(let H of M)for(let N of P)w.beginPath(),w.moveTo(T+H,R+N),w.lineTo(T+H+A,R+N-C),w.stroke()}},4,4);t.anisotropy=4;let n=Xt(256,(w,v)=>{w.fillStyle="#cfd8e3",w.fillRect(0,0,v,v);for(let g=0;g<80;g++){let T=(Math.sin(g*19.7)*24182.3%1+1)%1*v,R=(Math.sin(g*53.3)*17192.7%1+1)%1*v,C=16+g%28;s(w,T,R,C,g%2===0?"rgba(100,116,139,0.22)":"rgba(248,250,252,0.24)","rgba(207,216,227,0)")}for(let g=0;g<140;g++){let T=(Math.sin(g*31.3)*11923.1%1+1)%1*v,R=(Math.sin(g*67.1)*28192.7%1+1)%1*v;s(w,T,R,4+g%5,"rgba(255,255,255,0.16)","rgba(255,255,255,0)")}},2,2),i=Xt(256,(w,v)=>{w.fillStyle="#9b6d43",w.fillRect(0,0,v,v);let g=32;for(let T=0;T<v/g;T++){let R=T*g,C=w.createLinearGradient(0,R,0,R+g);C.addColorStop(0,"rgba(69,26,3,0.16)"),C.addColorStop(.15,T%2===0?"rgba(255,235,205,0.07)":"rgba(69,26,3,0.04)"),C.addColorStop(.85,"rgba(0,0,0,0)"),C.addColorStop(1,"rgba(45,20,6,0.26)"),w.fillStyle=C,w.fillRect(0,R,v,g);for(let A=0;A<10;A++)s(w,(A*37+T*23)%v,R+8+A*7%16,14,"rgba(69,26,3,0.08)","rgba(69,26,3,0)")}},1,1),r=Xt(256,(w,v)=>{let T=v/8;for(let R=0;R<8;R++){let C=w.createLinearGradient(R*T,0,(R+1)*T,0),A=R%2===0?"#dc2626":"#fef3c7",G=R%2===0?"#b91c1c":"#fde68a";C.addColorStop(0,G),C.addColorStop(.5,A),C.addColorStop(1,G),w.fillStyle=C,w.fillRect(R*T,0,T+1,v)}},1,1),o=Xt(128,(w,v)=>{w.fillStyle="#ffffff",w.fillRect(0,0,v,v);for(let g=0;g<v;g+=20){let T=w.createLinearGradient(0,g,0,g+20);T.addColorStop(0,"rgba(0,0,0,0.14)"),T.addColorStop(.5,"rgba(0,0,0,0)"),T.addColorStop(1,"rgba(0,0,0,0.14)"),w.fillStyle=T,w.fillRect(0,g,v,20)}for(let g=0;g<40;g++)s(w,g*37%v,g*53%v,6,"rgba(0,0,0,0.08)","rgba(0,0,0,0)")},1,1),c=Xt(256,(w,v)=>{let g=w.createLinearGradient(0,0,0,v);g.addColorStop(0,"#d6c5b8"),g.addColorStop(.6,"#c2ac9b"),g.addColorStop(1,"#a68e7c"),w.fillStyle=g,w.fillRect(0,0,v,v);for(let T=0;T<v;T+=64)w.fillStyle="rgba(80,60,45,0.12)",w.fillRect(T,0,2,v);for(let T=0;T<40;T++)s(w,T*41%v,T*67%v,18,"rgba(255,248,242,0.1)","rgba(255,248,242,0)")},1,1),h=Xt(128,(w,v)=>{w.fillStyle="#ffffff",w.fillRect(0,0,v,v);for(let g=0;g<55;g++){let T=(Math.sin(g*19.1)*19283.7%1+1)%1*v,R=(Math.sin(g*47.7)*43758.5%1+1)%1*v;s(w,T,R,14,g%2===0?"rgba(0,0,0,0.06)":"rgba(255,255,255,0.18)","rgba(255,255,255,0)")}},1,1),a=Xt(128,(w,v)=>{w.fillStyle="#ffffff",w.fillRect(0,0,v,v);for(let g=0;g<65;g++){let T=(Math.sin(g*23.1)*19283.7%1+1)%1*v,R=(Math.sin(g*61.7)*43758.5%1+1)%1*v;s(w,T,R,12,g%2===0?"rgba(0,0,0,0.07)":"rgba(255,255,255,0.14)","rgba(255,255,255,0)")}},1,1),l=Xt(128,(w,v)=>{w.fillStyle="#f8fafc",w.fillRect(0,0,v,v),[[26,30,22],[90,38,24],[54,88,25],[108,98,17]].forEach(([T,R,C])=>{s(w,T,R,C,"rgba(30,41,59,0.94)","rgba(30,41,59,0)")})},1,1),d=Xt(128,(w,v)=>{w.clearRect(0,0,v,v);let g=w.createRadialGradient(v*.5,v*.72,4,v*.5,v*.52,v*.48);g.addColorStop(0,"rgba(255,255,235,1)"),g.addColorStop(.32,"rgba(253,224,71,0.92)"),g.addColorStop(.62,"rgba(249,115,22,0.58)"),g.addColorStop(.88,"rgba(239,68,68,0.14)"),g.addColorStop(1,"rgba(239,68,68,0)"),w.fillStyle=g,w.fillRect(0,0,v,v)},1,1),u=Xt(128,(w,v)=>{w.fillStyle="#6d3b1a",w.fillRect(0,0,v,v);for(let g=0;g<v;g+=12){let T=w.createLinearGradient(g,0,g+12,0);T.addColorStop(0,"rgba(30,15,5,0.22)"),T.addColorStop(.5,"rgba(180,110,60,0.12)"),T.addColorStop(1,"rgba(30,15,5,0.22)"),w.fillStyle=T,w.fillRect(g,0,12,v)}},1,1),p=Xt(128,(w,v)=>{w.fillStyle="#ffffff",w.fillRect(0,0,v,v);for(let g=0;g<70;g++){let T=(Math.sin(g*15.7)*29182.3%1+1)%1*v,R=(Math.sin(g*49.3)*18293.7%1+1)%1*v;s(w,T,R,16,g%2===0?"rgba(20,83,45,0.2)":"rgba(134,239,172,0.18)","rgba(255,255,255,0)")}},1,1),m=Xt(128,(w,v)=>{let g=w.createLinearGradient(0,0,v,v);g.addColorStop(0,"#d4dce6"),g.addColorStop(.5,"#eef2f6"),g.addColorStop(1,"#bfc9d6"),w.fillStyle=g,w.fillRect(0,0,v,v);for(let T=0;T<v;T+=2)w.fillStyle=T%4===0?"rgba(255,255,255,0.12)":"rgba(30,41,59,0.07)",w.fillRect(0,T,v,1)},1,1),y=Xt(128,(w,v)=>{let g=w.createLinearGradient(0,0,0,v);g.addColorStop(0,"#ffffff"),g.addColorStop(1,"#e2e8f0"),w.fillStyle=g,w.fillRect(0,0,v,v);for(let T=0;T<160;T++){let R=(Math.sin(T*31.7)*19283.7%1+1)%1*v,C=(Math.sin(T*73.1)*43758.5%1+1)%1*v;w.fillStyle=T%2===0?"rgba(255,255,255,0.12)":"rgba(15,23,42,0.09)",w.fillRect(R,C,2,2)}},1,1),f=Xt(256,(w,v)=>{w.fillStyle="#e3b57c",w.fillRect(0,0,v,v);let g=8,T=v/g;for(let R=0;R<g;R++){let C=R*T,A=w.createLinearGradient(0,C,0,C+T);A.addColorStop(0,"rgba(120,53,15,0.18)"),A.addColorStop(.14,R%2===0?"rgba(254,243,199,0.16)":"rgba(217,119,6,0.08)"),A.addColorStop(.88,"rgba(0,0,0,0)"),A.addColorStop(1,"rgba(92,45,14,0.24)"),w.fillStyle=A,w.fillRect(0,C,v,T);for(let G=0;G<6;G++)w.fillStyle="rgba(120,53,15,0.12)",w.fillRect((G*43+R*29)%(v-18),C+T*.45,16,1.5)}},1,1),_=Xt(128,(w,v)=>{w.fillStyle="#262c36",w.fillRect(0,0,v,v);for(let g=0;g<220;g++){let T=(Math.sin(g*17.3)*29182.3%1+1)%1*v,R=(Math.sin(g*53.9)*18293.7%1+1)%1*v;w.fillStyle=g%2===0?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.18)",w.fillRect(T,R,2,2)}},1,1),E=Xt(128,(w,v)=>{w.fillStyle="#54ccf6",w.fillRect(0,0,v,v);for(let g=0;g<16;g++)w.fillStyle=g%2===0?"rgba(255,255,255,0.34)":"rgba(224,242,254,0.22)",w.fillRect(g*19%(v-8),g*23%v,5,24)},1,2),x=Xt(128,(w,v)=>{w.fillStyle="#54ccf6",w.fillRect(0,0,v,v);for(let g=0;g<24;g++){let T=(Math.sin(g*17.1)*19283.7%1+1)%1*v,R=(Math.sin(g*43.3)*43758.5%1+1)%1*v;s(w,T,R,12+g%8,"rgba(255,255,255,0.16)","rgba(255,255,255,0)")}},1,1);return{grass:t,rock:n,wood:i,awning:r,soil:o,tent:c,feather:h,fur:a,cowSpots:l,flame:d,bark:u,foliage:p,metalBrushed:m,enamelCoat:y,bambooTop:f,castIron:_,water:E,poolWater:x}})(),c0=(()=>{let s=new Uint8Array([122,168,216,255]),e=new Do(s,4,1,Qh);return e.minFilter=an,e.magFilter=an,e.needsUpdate=!0,e})();function ne(s,e=.82,t=.06,n={}){if(t>=.38||n.transparent)return new Tt({color:s,roughness:e,metalness:t,flatShading:!1,...n});let i={...n};return delete i.roughness,delete i.metalness,new Wo({color:s,gradientMap:c0,...i})}var rl=new Map;function l0(s){if(!rl.has(s)){let n=document.createElement("canvas");n.width=128,n.height=128;let i=n.getContext("2d");i.fillStyle="rgba(15, 23, 42, 0.78)",i.beginPath(),i.arc(64,58,44,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(255, 255, 255, 0.75)",i.lineWidth=4,i.stroke(),i.beginPath(),i.moveTo(52,98),i.lineTo(64,118),i.lineTo(76,98),i.closePath(),i.fill(),i.font="54px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(s,64,60);let r=new Wi(n);r.colorSpace=wt,rl.set(s,r)}let e=new mr({map:rl.get(s),transparent:!0,depthTest:!1}),t=new Io(e);return t.scale.set(.46,.46,1),t}function h0(s,e){let t=St[s]||St.chicken,n=new we,i=s==="chicken"||s==="duck",r=i?$e.feather:s==="cow"?$e.cowSpots:$e.fur,o=ne(s==="cow"?16777215:t.bodyColor,.72,.04,{map:r}),c=ne(t.accentColor,.58,.05),h=ne(1579035,.15,.05),a=ne(16777215,.1,0,{emissive:16777215,emissiveIntensity:.35}),l=ne(16622767,.85,0),d=null,u=null,p={},m=[],y=(f,_,E,x,w=.026)=>{let v=new b(new Re(w,8,8),h);v.position.set(_,E,x),f.add(v);let g=new b(new Re(w*.38,6,6),a);g.position.set(_+(_>=0?w*.25:-w*.25),E+w*.32,x+w*.78),f.add(g)};if(i){let f=s==="duck",_=new b(new Re(.255,14,10),o);_.scale.set(f?.92:.96,f?.8:.88,f?1.28:1.15),_.position.set(0,.27,0),_.castShadow=!0,n.add(_);let E=new b(new Re(.175,10,8),ne(f?16710083:16776171,.78,.02));E.scale.set(.92,.95,.85),E.position.set(0,.26,.14),n.add(E);for(let v of[-1,1]){let g=new b(new Re(.145,10,8),o);g.scale.set(.42,.72,1.35),g.position.set(v*.22,.29,-.02),g.rotation.z=v*-.22,g.rotation.x=.14,g.castShadow=!0,n.add(g),m.push({mesh:g,side:v,baseZ:v*-.22});let T=new b(new Re(.085,8,6),o);T.scale.set(.35,.55,1.15),T.position.set(v*.22,.25,-.14),T.rotation.z=v*-.15,n.add(T);let R=new we;R.position.set(v*.085,.14,.02),n.add(R),p[v<0?"l":"r"]=R;let C=new b(new ee(.022,.018,.14,6),c);if(C.position.set(0,-.07,0),R.add(C),f){let A=new b(new ee(.055,.068,.016,3),c);A.scale.set(1,1,1.35),A.position.set(0,-.13,.04),A.rotation.y=Math.PI,R.add(A)}else for(let A of[-.42,0,.42]){let G=new b(new ee(.009,.007,.065,5),c);G.rotation.x=Math.PI/2,G.rotation.z=A,G.position.set(Math.sin(A)*.025,-.128,.025+Math.cos(A)*.015),R.add(G)}}let x=new we;x.position.set(0,.34,-.26);for(let v=-1;v<=1;v++){let g=new b(new et(.055,f?.18:.24,6),o);g.position.set(v*.045,.06-Math.abs(v)*.02,-.05),g.rotation.x=f?-.78:-.58,g.rotation.z=v*-.25,x.add(g)}n.add(x),u=x,d=new we,d.position.set(0,.42,.15),n.add(d);let w=new b(new Re(.155,12,10),o);if(w.scale.set(.96,.96,1.04),w.position.set(0,.08,.03),w.castShadow=!0,d.add(w),f){let v=new b(new Re(.082,10,8),c);v.scale.set(1.08,.34,1.32),v.position.set(0,.058,.19),d.add(v);let g=new b(new Re(.07,8,6),c);g.scale.set(.95,.24,1.15),g.position.set(0,.036,.18),d.add(g)}else{let v=ne(14427686,.55);for(let[R,C,A,G]of[[0,.23,.06,.044],[0,.245,.01,.05],[0,.22,-.04,.04]]){let M=new b(new Re(G,8,6),v);M.scale.set(.65,1.15,1),M.position.set(R,C,A),d.add(M)}let g=new b(new Re(.034,8,6),v);g.scale.set(.7,1.25,.85),g.position.set(0,-.005,.155),d.add(g);let T=new b(new et(.046,.115,7),c);T.position.set(0,.058,.2),T.rotation.x=Math.PI/2,d.add(T)}for(let v of[-1,1]){y(d,v*.095,.11,.135,.024);let g=new b(new Re(.032,6,6),l);g.scale.set(.6,.7,.5),g.position.set(v*.115,.065,.11),d.add(g)}}else{let f=s==="sheep",_=s==="cow",E=s==="pig";if(_){let v=new b(new ee(.24,.25,.52,12),o);v.rotation.x=Math.PI/2,v.scale.set(.95,1,1.12),v.position.set(0,.41,0),v.castShadow=!0,n.add(v);let g=new b(new Re(.245,12,10),o);g.scale.set(.92,1.08,.9),g.position.set(0,.41,.22),g.castShadow=!0,n.add(g);let T=new b(new Re(.25,12,10),o);T.scale.set(.96,1.06,.92),T.position.set(0,.42,-.22),T.castShadow=!0,n.add(T);let R=new b(new ee(.135,.18,.24,10),o);R.position.set(0,.47,.34),R.rotation.x=.62,R.castShadow=!0,n.add(R);let C=ne(16502760,.68,.02),A=new b(new Re(.105,10,8),C);A.scale.set(1,.72,1.08),A.position.set(0,.185,-.15),n.add(A)}else{let v=new b(new Re(.31,14,12),o);v.scale.set(.92,.86,1.18),v.position.set(0,.35,0),v.castShadow=!0,n.add(v)}if(f){let v=ne(16711422,.92,.02),g=[[0,.43,.06,.25],[0,.41,-.14,.24],[-.18,.37,.08,.2],[.18,.37,.08,.2],[-.19,.36,-.12,.2],[.19,.36,-.12,.2],[-.12,.48,-.02,.19],[.12,.48,-.02,.19],[0,.37,-.27,.2],[0,.36,.22,.21],[-.12,.28,0,.17],[.12,.28,0,.17]];for(let[T,R,C,A]of g){let G=new b(new Re(A,10,8),v);G.position.set(T,R,C),G.castShadow=!0,n.add(G)}}d=new we,d.position.set(0,_?.51:.44,_?.38:.26),n.add(d);let x=f?ne(3359061,.76):o,w=new b(new Re(f?.17:_?.175:.205,12,10),x);if(w.scale.set(_?.86:.95,_?.9:.92,_?1.24:1.02),w.position.set(0,.04,.12),w.castShadow=!0,d.add(w),f){let v=new b(new Re(.135,10,8),ne(16711422,.92,.02));v.scale.set(1.08,.75,.95),v.position.set(0,.185,.1),d.add(v);let g=new b(new Re(.095,10,8),ne(4674921,.75));g.scale.set(1.05,.78,.9),g.position.set(0,-.015,.24),d.add(g)}else if(E){let v=new b(new ee(.082,.09,.07,12),c);v.rotation.x=Math.PI/2,v.scale.set(1.15,1,.85),v.position.set(0,0,.305),d.add(v);for(let g of[-1,1]){let T=new b(new Re(.017,6,6),h);T.position.set(g*.032,.006,.34),d.add(T)}}else if(_){let v=new b(new Re(.115,10,8),ne(16502760,.65,.02));v.scale.set(1.12,.72,.84),v.position.set(0,-.03,.28),d.add(v);for(let g of[-1,1]){let T=new b(new Re(.016,6,6),h);T.position.set(g*.048,-.01,.365),d.add(T)}}for(let v of[-1,1]){let g=new b(new Re(.082,8,6),x);if(g.scale.set(1.15,.55,.68),g.position.set(v*(f?.175:_?.18:.205),E?.14:.11,.09),g.rotation.z=v*(f?-.62:E?-.35:-.45),g.rotation.y=v*.22,d.add(g),_){let W=new b(new et(.032,.135,8),ne(16708551,.45));W.position.set(v*.11,.2,.1),W.rotation.z=v*-.45,W.rotation.x=.2,d.add(W)}if(y(d,v*(f?.092:_?.095:.105),.085,_?.255:.245,.024),E){let W=new b(new Re(.042,6,6),l);W.scale.set(.65,.75,.6),W.position.set(v*.145,.02,.22),d.add(W)}let T=f?ne(3359061,.8):o,R=ne(E?10424889:1976635,.55),C=_?.26:.21,A=_?.135:.11,G=A+C*.5-.01,M=v*(_?.14:.145),P=_?.042:.048,H=_?.035:.042,N=_?[-.24,.23]:[-.19,.19];for(let W=0;W<N.length;W++){let X=N[W],F=(W===1?"f":"b")+(v<0?"l":"r"),k=new we;k.position.set(M,G,X),n.add(k),p[F]=k;let V=new b(new ee(P,H,C,8),T);V.position.set(0,A-G,0),V.castShadow=!0,k.add(V);let $=new b(new ee(H+.003,H+.006,.045,8),R);$.position.set(0,.023-G,0),k.add($)}}if(E){let v=new b(new Gt(.048,.016,6,12,Math.PI*1.45),c);v.position.set(0,.39,-.35),v.rotation.y=Math.PI/2,n.add(v),u=v}else if(f){let v=new b(new Re(.08,8,6),ne(16711422,.92));v.position.set(0,.34,-.36),n.add(v),u=v}else{let v=new we;v.position.set(0,.48,-.44);let g=new b(new ee(.018,.014,.24,6),o);g.position.set(0,-.09,-.05),g.rotation.x=.45,v.add(g);let T=new b(new et(.038,.08,6),ne(1976635,.7));T.position.set(0,-.2,-.1),T.rotation.x=Math.PI+.45,v.add(T),n.add(v),u=v}}return n.userData={animalId:s,headGroup:d,tail:u,legs:p,wings:m,headBaseY:d?d.position.y:0,headBaseZ:d?d.position.z:0},n.scale.setScalar(t.scale*(e?.92:.56)),n}function d0(s,e){let t=Ot[s]||Ot.sweet_potato,n=new we,i=ne(t.leafColor,.76,.03,{map:$e.foliage}),r=ne(6660877,.72,.03,{map:$e.foliage}),o=ne(1409085,.82,.02,{map:$e.foliage}),c=ne(t.color,.46,.06),h=(a,l,d,u,p,m,y=.14,f=.22,_=i)=>{let E=new b(new Re(.5,8,6),_);E.scale.set(y*2,.04,f*2),E.position.set(a,l,d),E.rotation.set(u,p,m),n.add(E)};if(s==="sweet_potato"){for(let a=0;a<10;a++){let l=a/10*Math.PI*2+a%2*.25,d=.12+a%3*.07;h(Math.cos(l)*d,.09+a%2*.04,Math.sin(l)*d,.38,-l+Math.PI/2,0,.1,.14,a%2===0?i:r)}for(let a=0;a<5;a++){let l=a/5*Math.PI*2+.3;h(Math.cos(l)*.07,.18,Math.sin(l)*.07,.25,-l+Math.PI/2,0,.085,.11,r)}if(e.pct>.4){let a=[[-.12,.055,.09,.4],[.13,.06,.05,-.5],[.02,.05,-.13,1.1]];for(let[l,d,u,p]of a){let m=new b(new Re(.085,10,8),c);m.scale.set(1.42,.76,.78),m.position.set(l,d,u),m.rotation.set(.18,p,.12),m.castShadow=!0,n.add(m)}}}else if(s==="corn"){let a=new b(new ee(.032,.048,.68,8),o);a.position.y=.34,a.castShadow=!0,n.add(a);for(let d=0;d<7;d++){let u=d/7*Math.PI*2+d*.4,p=.16+d*.068,m=new b(new et(.065,.36,5),d%2===0?i:r);m.scale.set(1.1,1,.25),m.position.set(Math.cos(u)*.14,p,Math.sin(u)*.14),m.rotation.y=-u+Math.PI/2,m.rotation.x=1.05,m.castShadow=!0,n.add(m)}let l=ne(16639626,.78);for(let d=0;d<4;d++){let u=d/4*Math.PI*2,p=new b(new et(.018,.16,5),l);p.position.set(Math.cos(u)*.025,.73,Math.sin(u)*.025),p.rotation.z=Math.cos(u)*-.3,p.rotation.x=Math.sin(u)*.3,n.add(p)}if(e.pct>.42){let d=[[.075,.38,.02,.38,.25],[-.07,.46,-.02,-.35,-.22]];for(let[u,p,m,y,f]of d){let _=new we;_.position.set(u,p,m),_.rotation.set(0,f,y);let E=new b(new ee(.044,.05,.18,10),c);E.position.y=.06,E.castShadow=!0,_.add(E);let x=new b(new Re(.044,8,6),c);x.position.y=.15,_.add(x);for(let w of[-1,1]){let v=new b(new et(.042,.16,5),r);v.scale.set(1,1,.35),v.position.set(w*.04,.04,0),v.rotation.z=w*-.32,_.add(v)}n.add(_)}}}else if(s==="tomato"){let a=ne(9584654,.85),l=new b(new ee(.024,.028,.74,6),a);l.position.set(-.04,.37,-.03),l.castShadow=!0,n.add(l);let d=new b(new ee(.022,.034,.62,6),o);d.position.set(.01,.31,.01),n.add(d);for(let u=0;u<10;u++){let p=u/10*Math.PI*2+u*.5,m=.14+u/10*.44;h(Math.cos(p)*.11,m,Math.sin(p)*.11,.45,-p+Math.PI/2,0,.075,.105,u%2===0?i:o)}if(e.pct>.25&&e.pct<=.75){let u=ne(16707722,.5);for(let[p,m,y]of[[.14,.46,.08],[-.12,.35,.1]]){let f=new b(new Re(.03,6,6),u);f.position.set(p,m,y),n.add(f)}}if(e.pct>.42){let u=[[.14,.28,.09],[-.12,.38,.11],[.1,.47,-.09],[-.08,.23,-.12]];for(let[p,m,y]of u){let f=new b(new Re(.072,10,8),c);f.scale.set(1.05,.88,1.05),f.position.set(p,m,y),f.castShadow=!0,n.add(f);let _=new b(new et(.032,.03,5),o);_.position.set(p,m+.068,y),_.rotation.x=Math.PI,n.add(_)}}}else if(s==="strawberry"){for(let d=0;d<10;d++){let u=d/10*Math.PI*2,p=.11+d%2*.05;h(Math.cos(u)*p,.09+d%2*.03,Math.sin(u)*p,.42,-u+Math.PI/2,0,.085,.105,d%2===0?i:r)}let a=ne(16777215,.55),l=ne(16436245,.5);for(let[d,u,p]of[[.11,.18,.06],[-.1,.19,-.05]]){let m=new b(new Re(.036,7,6),a);m.scale.set(1.2,.35,1.2),m.position.set(d,u,p),n.add(m);let y=new b(new Re(.016,6,6),l);y.position.set(d,u+.012,p),n.add(y)}if(e.pct>.42){let d=[[.14,.085,.1],[-.14,.09,.08],[.04,.085,-.15],[-.07,.095,-.11]];for(let[u,p,m]of d){let y=new b(new et(.055,.11,8),c);y.rotation.x=Math.PI,y.position.set(u,p,m),y.castShadow=!0,n.add(y);let f=new b(new et(.048,.03,5),o);f.position.set(u,p+.052,m),n.add(f)}}}else{for(let l=0;l<7;l++){let d=l/7*Math.PI*2+.3,u=.2+l%2*.06;h(Math.cos(d)*u,.09+l%2*.04,Math.sin(d)*u,.32,-d+Math.PI/2,0,.12,.14,l%2===0?i:o)}let a=new b(new Gt(.07,.014,5,10,Math.PI*1.4),r);if(a.position.set(-.18,.06,.14),a.rotation.x=Math.PI/2,n.add(a),e.pct>.42){let l=new we;l.position.set(0,.13,0);for(let u=0;u<8;u++){let p=u/8*Math.PI*2,m=new b(new Re(.105,10,8),c);m.scale.set(.76,.88,1.15),m.position.set(Math.cos(p)*.048,0,Math.sin(p)*.048),m.rotation.y=-p,m.castShadow=!0,l.add(m)}let d=new b(new ee(.02,.034,.11,6),o);d.position.set(.01,.11,0),d.rotation.z=-.28,l.add(d),n.add(l)}}if(e.state==="ready"){let a=s==="corn"||s==="tomato"?.92:.64,l=new b(new Pt(.11),ne(16498468,.2,.2,{emissive:16498468,emissiveIntensity:1.2}));l.position.y=a,n.add(l)}return n.scale.setScalar(.38+e.pct*.62),n}var oa=class{constructor(e,t,n,i={}){this.canvas=e,this.labelsContainer=t,this.store=n,this.callbacks=i,this.mode="island",this.clock=new qo,this.elapsed=0,this.raycaster=new Us,this.pointer=new Ee,this.plotMeshes=[],this.forestMeshes=[],this.placedDecorGroups=new Map,this.animalActors=[],this.flameParts=[],this.crystals=[],this.clouds=[],this.zoneLabels={},this.tentFurnMeshes={},this.activeFestival=wd(),this.festivalSkyLanterns=[],this.festivalPoints=null,this.festivalGroup=null,this.buildSelectedId=null,this.buildDragging=!1,this.buildDragLastValid=null,this.buildGroundPlane=new tn(new D(0,1,0),0),this.buildHighlightMesh=null,this._initRenderer(),this._initLighting(),this._buildIslandScene(),this._buildTentInteriorScene(),this._buildLabels(),this._bindEvents(),this.applySkyMode(this.store.skyMode),this._updateCameraPose(),this.syncFromState(),this._animate()}_initRenderer(){this.scene=new Ps,this.scene.background=new Te(727340),this.scene.fog=new Ho(13101307,36,98),this.camera=new Vt(40,window.innerWidth/window.innerHeight,.2,220),this.renderer=new zi({canvas:this.canvas,antialias:!("ontouchstart"in window||navigator.maxTouchPoints>0),powerPreference:"high-performance"});let e="ontouchstart"in window||navigator.maxTouchPoints>0;this._isTouch=e,this._viewportW=window.innerWidth||1280,this._viewportH=window.innerHeight||800,this._lastRenderAt=0,this._lastCamInteractAt=0,this._accumDt=0,this._shadowFrameCounter=0,this._labelTmpVec=new D,this._labelCache=new Map,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,e?1.25:2)),this.renderer.setSize(this._viewportW,this._viewportH),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=e?Yo:Jc,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,this.renderer.toneMapping=Kc,this.renderer.toneMappingExposure=1.08,this._contextLost=!1,this.canvas.addEventListener("webglcontextlost",t=>{t.preventDefault(),this._contextLost=!0},!1),this.canvas.addEventListener("webglcontextrestored",()=>{this._contextLost=!1,this.applySkyMode(this.store.skyMode),this.syncFromState(),this._updateCameraPose(),this.renderer.shadowMap.needsUpdate=!0,this.renderer.render(this.scene,this.camera)},!1),this._fixedAzimuth=Math.PI/4,this._fixedPolar=Math.acos(.68/Math.hypot(.56,.68,.56)),this.camGestureMode="pan",this.controls=new ra(this.camera,this.canvas),this.controls.enableDamping=!0,this.controls.dampingFactor=.09,this.controls.enablePan=!0,this.controls.zoomSpeed=.9,this.controls.addEventListener("change",()=>{this._lastCamInteractAt=performance.now(),this.mode!=="tent"&&this.controls&&(this.controls.target.x=ht.clamp(this.controls.target.x,-14,14),this.controls.target.z=ht.clamp(this.controls.target.z,-14,14))}),this._applyControlsMode(!1)}setCamGestureMode(e){return this.camGestureMode=e==="rotate"?"rotate":"pan",this.mode!=="tent"&&this._applyControlsMode(!1),this.camGestureMode}resetCampCamera(){this.mode!=="tent"&&this._updateCameraPose()}_applyControlsMode(e){if(this.controls)if(e)this.controls.enableRotate=!0,this.controls.minAzimuthAngle=-1/0,this.controls.maxAzimuthAngle=1/0,this.controls.minPolarAngle=Math.PI*.14,this.controls.maxPolarAngle=Math.PI*.65,this.controls.screenSpacePanning=!0,this.controls.panSpeed=.7,this.controls.rotateSpeed=.75,this.controls.mouseButtons={LEFT:Zt.ROTATE,MIDDLE:Zt.DOLLY,RIGHT:Zt.PAN},this.controls.touches={ONE:cn.ROTATE,TWO:cn.DOLLY_PAN};else{let t=this.camGestureMode==="rotate";this.controls.enableRotate=!0,this.controls.enablePan=!0,this.controls.minAzimuthAngle=-1/0,this.controls.maxAzimuthAngle=1/0,this.controls.minPolarAngle=0,this.controls.maxPolarAngle=Math.PI/2,this.controls.screenSpacePanning=!1,this.controls.panSpeed=1.05,this.controls.rotateSpeed=.78,this.controls.mouseButtons={LEFT:t?Zt.ROTATE:Zt.PAN,MIDDLE:Zt.DOLLY,RIGHT:t?Zt.PAN:Zt.ROTATE},this.controls.touches={ONE:t?cn.ROTATE:cn.PAN,TWO:t?cn.DOLLY_PAN:cn.DOLLY_ROTATE}}}_initLighting(){this.hemiLight=new Xo(6591981,727340,.94),this.scene.add(this.hemiLight),this.sunLight=new $i(12244991,1.38),this.sunLight.position.set(12,22,12),this.sunLight.castShadow=!0;let e=this._isTouch?512:1024;this.sunLight.shadow.mapSize.set(e,e),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=65;let t=21;this.sunLight.shadow.camera.left=-t,this.sunLight.shadow.camera.right=t,this.sunLight.shadow.camera.top=t,this.sunLight.shadow.camera.bottom=-t,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight),this.fireLight=new Ds(16747556,2.4,9),this.fireLight.position.set(3.4,1.2,-7.2),this.scene.add(this.fireLight);let n=new at,i=[];for(let r=0;r<180;r++)i.push((Math.random()-.5)*90,8+Math.random()*35,(Math.random()-.5)*90);n.setAttribute("position",new Xe(i,3)),this.stars=new Vi(n,new yi({color:14870768,size:.22,transparent:!0,opacity:.75})),this.scene.add(this.stars)}_updateFogRange(){if(!this.scene.fog||!this.camera)return;let e=this.camera.position.length();this.scene.fog.near=e+11,this.scene.fog.far=e+68}applySkyMode(e){let t=e==="day";this.scene.background.setHex(t?8702965:1714762),this.scene.fog.color.setHex(t?13101307:2373724),this._updateFogRange(),this.hemiLight.color.setHex(t?16776171:8038133),this.hemiLight.groundColor.setHex(t?8040602:1516864),this.hemiLight.intensity=t?1.12:.85,this.sunLight.color.setHex(t?16773316:12901631),this.sunLight.intensity=t?1.75:1.3,this.stars&&(this.stars.visible=!t&&this.mode!=="tent")}_updateCameraPose(){let e=window.innerWidth||1280,t=window.innerHeight||800;this._viewportW=e,this._viewportH=t;let n=e/t;if(this.camera.aspect=n,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.mode==="tent"){this.tentCtrl&&this.tentCtrl.resetCamera();return}let i=0,r=0,o=-.5,c=n<1?46:34;this.camera.position.set(i+c*.56,r+c*.68,o+c*.56),this.controls?(this.controls.target.set(i,r,o),this.controls.minDistance=16,this.controls.maxDistance=68,this.controls.update()):this.camera.lookAt(i,r,o),this._updateFogRange()}_buildIslandScene(){this.islandGroup=new we,this.scene.add(this.islandGroup);let e=K=>1+.11*Math.sin(K*2+.4)+.08*Math.cos(K*3-.9)+.05*Math.sin(K*5+1.2),t=16.5;this._islandScaleFn=e;let n=-2.1,i=t*e(n),r=Math.cos(n)*i,o=Math.sin(n)*i;this.airshipDockMeta={x:r,z:o,ang:n};let c=_i.find(K=>K.id==="airship");c&&(c.pos.set(r+Math.cos(n)*3.5,.2,o+Math.sin(n)*3.5),c.labelY=8.8);let h=r-Math.cos(n)*2.2+Math.sin(n)*3.1,a=o-Math.sin(n)*2.2-Math.cos(n)*3.1;this.merchantMeta={x:h,z:a};let l=_i.find(K=>K.id==="merchant");l&&l.pos.set(h,0,a);let d=[{x:1.2,z:-11,rx:2.3,rz:2.3},{x:4.1,z:-7.2,rx:2.4,rz:1.6},{x:-2.4,z:-1.8,rx:2.9,rz:2.4},{x:2.4,z:-1.8,rx:2.9,rz:2.4},{x:0,z:5.2,rx:8.4,rz:3.8},{x:6.6,z:5.2,rx:2.4,rz:2.4},{x:h,z:a,rx:2.2,rz:2},{x:r,z:o,rx:2.6,rz:2.2},{x:-10.5,z:-4.5,rx:1.1,rz:1.1},{x:-10.5,z:1.5,rx:1.1,rz:1.1},{x:10.5,z:-3.2,rx:1.1,rz:1.1},{x:10.5,z:1.5,rx:1,rz:1},{x:7.8,z:11.4,rx:1.1,rz:1.1}],u=(K,ve,De)=>{let ye=De>.86?ht.clamp((1-De)/.14,0,1):1;for(let Me of d){let be=Math.hypot((K-Me.x)/Me.rx,(ve-Me.z)/Me.rz);be<1.35&&(ye*=ht.clamp((be-.85)/.5,0,1))}return ye},p=48,m=14,y=4,f=[],_=[],E=[],x=[],w=new Te(16777215),v=new Te(16187368),g=new Te(13823446),T=new Te(7049054),R=new Te(2972236),C=new Te,A=(K,ve,De,ye)=>(f.push(K,ve,De),_.push(K/32+.5,De/32+.5),E.push(ye.r,ye.g,ye.b),f.length/3-1),G=(K,ve,De=Math.hypot(K,ve)/t)=>{let ye=u(K,ve,De);return(.24*Math.sin(K*.48+.5)*Math.cos(ve*.45-.3)+.14*Math.sin((K+ve)*.65)+.08*Math.cos((K-ve)*.9))*ye},M=A(0,0,0,w),P=[];for(let K=1;K<=m;K++){P.push(f.length/3);let ve=K/m;for(let De=0;De<p;De++){let ye=De/p*Math.PI*2,Me=t*ve*e(ye),be=Math.cos(ye)*Me,xt=Math.sin(ye)*Me,dt=G(be,xt,ve);C.copy(w),dt>.02?C.lerp(v,Math.min(1,dt*2.5)):dt<-.02&&C.lerp(g,Math.min(1,-dt*3)),A(be,dt,xt,C)}}for(let K=0;K<p;K++){let ve=(K+1)%p;x.push(M,P[0]+ve,P[0]+K)}for(let K=0;K<m-1;K++){let ve=P[K],De=P[K+1];for(let ye=0;ye<p;ye++){let Me=(ye+1)%p;x.push(ve+ye,ve+Me,De+Me),x.push(ve+ye,De+Me,De+ye)}}let H=[];for(let K=0;K<=y;K++){H.push(f.length/3);let ve=K/y,De=ht.lerp(1,.92,ve);for(let ye=0;ye<p;ye++){let Me=ye/p*Math.PI*2,be=t*e(Me)*De,xt=Math.cos(Me)*be,dt=Math.sin(Me)*be,q=.16*Math.sin(Me*5+.7)+.1*Math.cos(Me*9-.4)+.06*Math.sin(Me*13+1.1),Ce=-.82*ve+q*ve;C.copy(w).lerp(T,ve),A(xt,Ce,dt,C)}}for(let K=0;K<y;K++){let ve=H[K],De=H[K+1];for(let ye=0;ye<p;ye++){let Me=(ye+1)%p;x.push(ve+ye,De+Me,ve+Me),x.push(ve+ye,De+ye,De+Me)}}let N=new at;N.setAttribute("position",new Xe(f,3)),N.setAttribute("uv",new Xe(_,2)),N.setAttribute("color",new Xe(E,3)),N.setIndex(x),N.computeVertexNormals();let W=new b(N,ne(16777215,.88,.04,{map:$e.grass,vertexColors:!0}));W.receiveShadow=!0,this.islandGroup.add(W);let X=[11187910,10135738,12635096],F=14,k=new et(t+.1,F,48,12),V=k.attributes.position,$=new Float32Array(V.count*3),de=new D,L=new Te(6589538),U=new Te(10137764),j=new Te(12109524),ae=new Te(8294307),z=new Te;for(let K=0;K<V.count;K++){de.fromBufferAttribute(V,K);let ve=Math.hypot(de.x,de.z),De=1-ht.clamp((de.y+F*.5)/F,0,1);if(ve>.15){let ye=Math.atan2(-de.z,de.x),Me=1+(e(ye)-1)*(.25+.75*De),be=Math.atan2(de.z,de.x),xt=1-Math.pow(De,3)*.72,dt=(Math.sin(be*4+de.y*.45)*.58+Math.cos(be*7-de.y*.6)*.28)*xt,q=Math.sin(de.y*1.15+be*2)*.32*Math.sin(De*Math.PI),Ce=Math.max(.42,Me*((ve+dt+q)/ve));de.x*=Ce,de.z*=Ce,V.setXYZ(K,de.x,de.y,de.z)}De>.88?z.copy(U).lerp(L,(De-.88)/.12):De>.5?z.copy(j).lerp(U,(De-.5)/.38):z.copy(ae).lerp(j,De/.5),$[K*3]=z.r,$[K*3+1]=z.g,$[K*3+2]=z.b}k.setAttribute("color",new Ut($,3)),k.computeVertexNormals();let ce=new b(k,ne(16777215,.92,.04,{map:$e.rock,vertexColors:!0,emissive:3885662,emissiveIntensity:.28}));ce.rotation.x=Math.PI,ce.position.y=-7.18,ce.castShadow=!0,ce.receiveShadow=!1,this.islandGroup.add(ce);for(let K=0;K<3;K++){let ve=K/3*Math.PI*2+.5,De=new et(1.25,3.6,12,4),ye=new b(De,ne(X[(K+1)%3],.92,.04,{map:$e.rock}));ye.rotation.x=Math.PI+(K%2===0?.08:-.08),ye.rotation.z=K%2===0?-.08:.08,ye.position.set(Math.cos(ve)*1.95,-12.6-K%2*.35,Math.sin(ve)*1.95),this.islandGroup.add(ye);let Me=new b(new _r(.46+K%2*.16,1),ne(X[K%3],.9,.04,{map:$e.rock}));Me.scale.set(1.15,.85,1),Me.position.set(Math.cos(ve+.6)*(4.8+K%2*1.4),-12.8-K%3*.5,Math.sin(ve+.6)*(4.8+K%2*1.4)),this.islandGroup.add(Me)}let Y=ne(3003583,.22,.3,{emissive:3003583,emissiveIntensity:.85});for(let K=0;K<8;K++){let ve=K/8*Math.PI*2+.35,De=new b(new Pt(.9,0),Y);De.scale.set(.62,1.7,.62);let ye=K%2===0?10.6:7.4,Me=K%2===0?-4.4:-7.6;De.position.set(Math.cos(ve)*ye,Me,Math.sin(ve)*ye),De.rotation.set(Math.sin(ve)*.45,ve,Math.cos(ve)*.45),this.islandGroup.add(De),this.crystals.push(De)}this.getGrassHeight=G,this.pasturePathStones=[],this.secondPasturePathStones=[],this.secondPasturePathGroup=null,this.swayingFlora=[];let Z=ne(5021279,.86,.02),ie=ne(6601332,.86,.02),me=ne(4164178,.9,.02),I=[16707722,16622767,16317180,14202110].map(K=>ne(K,.68,.02)),ue=[],te=[],se=(K,ve)=>{let De=Math.atan2(ve,K),ye=Math.hypot(K,ve);if(ye<.8||ye>15*e(De))return!1;for(let Me of d)if(Math.hypot((K-Me.x)/(Me.rx+.42),(ve-Me.z)/(Me.rz+.42))<1)return!1;for(let[Me,be]of te)if(Math.hypot(K-Me,ve-be)<.98)return!1;for(let[Me,be]of ue)if(Math.hypot(K-Me,ve-be)<.68)return!1;return!0},ge=new et(.068,.34,4);ge.translate(0,.16,0);let Se=new bt(.15,0),Ae=new bt(.062,0);for(let K=0;K<750&&ue.length<96;K++){let ve=Math.sin(K*12.9898+1.7)*43758.5453%1,De=Math.sin(K*78.233+3.1)*19283.13%1,ye=((ve+1)%1-.5)*32,Me=((De+1)%1-.5)*32;if(!se(ye,Me))continue;ue.push([ye,Me]);let be=new we,xt=G(ye,Me);be.position.set(ye,xt-.025,Me);let dt=.88+K%4*.16;be.scale.setScalar(dt);let q=new b(Se,me);q.scale.set(1.45,.34,1.35),q.position.y=.02,be.add(q);let Ce=10+K%4;for(let Oe=0;Oe<Ce;Oe++){let We=Oe/Ce*Math.PI*2+K*.37+Oe%2*.2,oe=Oe%2===0,st=new b(ge,Oe%3===0?ie:Z),ot=oe?.09:.035,mt=oe?.52+Oe%3*.08:.18+Oe%3*.06;st.position.set(Math.cos(We)*ot,0,Math.sin(We)*ot),st.rotation.order="YXZ",st.rotation.y=-We,st.rotation.x=mt;let ln=oe?.68+Oe%3*.14:.92+Oe%3*.18;st.scale.set(1+Oe%2*.25,ln,.72),be.add(st)}if(K%3===0){let Oe=I[K%I.length],We=I[(K+2)%I.length],oe=4+K%3;for(let st=0;st<oe;st++){let ot=st/oe*Math.PI*2+K*.7,mt=.06+st%2*.08,ln=.17+st%3*.065,on=new b(ge,Z);on.scale.set(.42,ln/.32,.42),on.position.set(Math.cos(ot)*mt,0,Math.sin(ot)*mt),on.rotation.z=Math.cos(ot)*.12,on.rotation.x=Math.sin(ot)*.12;let Ht=new b(Ae,st%3===0?We:Oe),Lt=.75+st%3*.22;Ht.scale.set(Lt*1.15,Lt*.62,Lt*1.15),Ht.position.set(Math.cos(ot)*(mt+.015),ln,Math.sin(ot)*(mt+.015)),be.add(on,Ht)}}this.islandGroup.add(be),this.swayingFlora.push({group:be,phase:ye*.45+Me*.35+K*.2,amp:.075+K%3*.02})}this.pineTrees=[],[[-10.5,-4.5,.95],[-10.5,1.5,.88],[10.5,-3.2,.88],[10.5,1.5,.72],[7.8,11.4,.84]].forEach(([K,ve,De],ye)=>{let Me=this._makePineTree();Me.position.set(K,0,ve),Me.scale.setScalar(De);let be=new b(new ee(1,1,2.8,8),new Ct({visible:!1}));be.position.y=1.4,Me.add(be),this.islandGroup.add(Me),this.pineTrees.push({id:`tree_${ye}`,label:`\u{1F332} \u677E\u6A39 #${ye+1}`,group:Me,hitMesh:be,defaultPos:{x:K,z:ve,rot:0}})}),[[-4.8,-1.9,8.7,-.35],[3,-2.05,8.6,.3],[4.5,-2.35,7.6,.55]].forEach(([K,ve,De,ye],Me)=>{let be=new b(new Pt(.52,0),Y);be.scale.set(.62,1.7,.62),be.position.set(K,ve,De),be.rotation.set(.35,ye,(Me%2===0?1:-1)*.25),this.islandGroup.add(be),this.crystals.push(be)});let je=ne(16775920,.95),Ue=ne(14675196,.95);for(let K=0;K<22;K++){let ve=new we,De=4+K%2;for(let be=0;be<De;be++){let xt=new b(new bt(1.35+be%3*.42,1),be===0?Ue:je);xt.position.set((be-De*.5)*1.15,be%2*.32-(be===0?.35:0),(be*37%3-1)*.55),xt.scale.set(1.45,.62,1.15),ve.add(xt)}let ye=K/22*Math.PI*2,Me=15.2+K%4*5.2;ve.position.set(Math.cos(ye)*Me,-3.2-K%3*1.35,Math.sin(ye)*Me),ve.userData={angle:ye,dist:Me,speed:.015+K%3*.008},this.scene.add(ve),this.clouds.push(ve)}this.zoneHitMeshes=[],(this.pineTrees||[]).forEach(K=>{this._registerHit(K.hitMesh,null,{buildId:K.id})}),this._buildTentZone(),this._buildFarmZone(),this._buildForestZone(),this._buildCampfireZone(),this._buildAnimalZone(),this._buildMerchantZone(),this._buildAirshipDockZone(),this._buildDistantIslands(),this.applyCampLayout(),this._buildFestivalScenery()}_buildDistantIslands(){this.distantIslands=[],this.distantSpinners=[];let e=(G,M,P,H=3.2,N=3.8,W=.5)=>{let X=new we,F=re=>1+.13*Math.sin(re*2+W)+.09*Math.cos(re*3-W*1.4)+.05*Math.sin(re*5+W*.7),k=new ee(H,H*1.05,.42,24,2),V=k.attributes.position,$=new D;for(let re=0;re<V.count;re++){if($.fromBufferAttribute(V,re),Math.hypot($.x,$.z)>.2){let I=F(Math.atan2($.z,$.x));$.x*=I,$.z*=I}V.setXYZ(re,$.x,$.y,$.z)}k.computeVertexNormals();let de=new b(k,ne(G,.88,.04,{map:$e.grass}));de.position.y=-.2,X.add(de);let L=new et(H*.98,N,24,6),U=L.attributes.position,j=new Float32Array(U.count*3),ae=new D,z=new Te(M).lerp(new Te(11583183),.35),ce=new Te(M).lerp(new Te(8096670),.35),Y=new Te;for(let re=0;re<U.count;re++){ae.fromBufferAttribute(U,re);let I=Math.atan2(ae.z,ae.x),ue=ht.clamp((ae.y+N*.5)/N,0,1),te=1+Math.sin(I*4+ue*3.5+W)*.09*(1-ue*.4),se=F(I);ae.x*=se*te,ae.z*=se*te,U.setXYZ(re,ae.x,ae.y,ae.z),Y.copy(ce).lerp(z,ue),j[re*3]=Y.r,j[re*3+1]=Y.g,j[re*3+2]=Y.b}L.setAttribute("color",new Ut(j,3)),L.computeVertexNormals();let Z=new b(L,ne(16777215,.92,.04,{map:$e.rock,vertexColors:!0,emissive:3885662,emissiveIntensity:.28}));Z.rotation.x=Math.PI,Z.position.y=-.38-N*.5,X.add(Z);let ie=ne(P,.22,.25,{emissive:P,emissiveIntensity:1.05});for(let re=0;re<3;re++){let I=re/3*Math.PI*2+W,ue=new b(new Pt(.32,0),ie);ue.scale.set(.58,1.55,.58),ue.rotation.z=re%2===0?.25:-.25,ue.position.set(Math.cos(I)*H*.65,-1.35-re%2*.35,Math.sin(I)*H*.65),X.add(ue)}let me=ne(M,.92,.04,{map:$e.rock});for(let re=0;re<3;re++){let I=re/3*Math.PI*2+W+.9,ue=new b(new bt(.28+re%2*.12,0),me);ue.scale.set(1.1,.75,.95),ue.position.set(Math.cos(I)*(H+.85),-.9-re*.45,Math.sin(I)*(H+.85)),X.add(ue)}return X},t=e(3436620,4674921,3003583,3.2,3.8,.4),n=new b(new O(1.75,.12,1.45),ne(9263922,.88,.04,{map:$e.wood}));n.position.set(-.55,.06,-.25);let i=new b(new O(1.35,.88,1.05),ne(10186051,.85,.04,{map:$e.wood}));i.position.set(-.55,.52,-.25);let r=new b(new et(1.12,.78,4),ne(3359061,.82));r.rotation.y=Math.PI/4,r.position.set(-.55,1.32,-.25);let o=ne(16707722,.2,.1,{emissive:16498468,emissiveIntensity:1.3}),c=new b(new O(.32,.3,.06),o);c.position.set(-.55,.56,.28),t.add(n,i,r,c);let h=this._makePineTree();h.scale.setScalar(.46),h.position.set(-1.65,0,.85);let a=this._makePineTree();a.scale.setScalar(.36),a.position.set(.35,0,-1.35),t.add(h,a);let l=new we;l.position.set(1.05,0,.55);let d=new b(new Pt(.34,0),ne(3718648,.2,.25,{emissive:3003583,emissiveIntensity:1.35}));d.position.y=.82;let u=new b(new Gt(.56,.035,6,18),ne(3003583,.2,.3,{emissive:3003583,emissiveIntensity:.9}));u.rotation.x=Math.PI/2,u.position.y=.82,l.add(d,u),this.distantSpinners.push({mesh:d,speed:.9});for(let G=0;G<5;G++){let M=G/5*Math.PI*2,P=new b(new O(.16,.48+G%2*.16,.16),ne(6583435,.9));P.position.set(Math.cos(M)*.85,.24,Math.sin(M)*.85),P.rotation.y=-M,l.add(P)}t.add(l),t.position.set(6.2,2.2,-34),t.userData={baseY:2.2,phase:.3},this.islandGroup.add(t),this.distantIslands.push(t);let p=e(5781052,3879738,16347926,3.4,4.1,1.8),m=ne(4674921,.88,.05),y=new b(new O(3.2,.18,1.9),m);y.position.set(0,.09,0);let f=new b(new O(2.6,.16,1.35),m);f.position.set(0,.26,0),p.add(y,f);let _=ne(12131356,.6,.18),E=ne(16498468,.28,.65,{emissive:14251782,emissiveIntensity:.65});for(let G of[-.95,.95]){let M=new b(new ee(.34,.38,.26,8),m);M.position.set(G,.45,0);let P=new b(new ee(.21,.26,2.25,10),_);P.position.set(G,1.55,0);let H=new b(new Pt(.28,0),E);H.position.set(G,2.82,0);let N=new b(new Re(.14,8,8),ne(16707722,.2,.1,{emissive:16347926,emissiveIntensity:1.4}));N.position.set(G*.65,1.82,.22),p.add(M,P,H,N)}let x=new b(new O(2.55,.2,.38),_);x.position.set(0,2.15,0);let w=new b(new O(2.95,.22,.48),E);w.position.set(0,2.52,0);let v=new b(new Pt(.28,1),E);v.position.set(0,1.48,0),this.distantSpinners.push({mesh:v,speed:1.1}),p.add(x,w,v),p.position.set(11.8,0,-24),p.rotation.y=-.35,p.userData={baseY:0,phase:1.9},this.islandGroup.add(p),this.distantIslands.push(p);let g=e(3029838,2568255,11032055,3.6,4.5,3.1),T=ne(4148320,.88,.08),R=ne(12616956,.2,.2,{emissive:11032055,emissiveIntensity:1.3});for(let G=0;G<4;G++){let M=G/4*Math.PI*2+.35,P=Math.cos(M)*1.45,H=Math.sin(M)*1.45,N=1.7+G%2*.45,W=new b(new ee(.12,.28,N,4),T);W.position.set(P,N*.5,H),W.rotation.y=M+Math.PI/4,W.rotation.z=G%2===0?.06:-.06;let X=new b(new O(.32,.1,.32),R);X.position.set(P,N*.58,H),X.rotation.y=M,g.add(W,X)}let C=new b(new Gt(.75,.06,8,22),ne(11032055,.2,.25,{emissive:12616956,emissiveIntensity:1.3}));C.position.set(0,1.15,0),this.distantSpinners.push({mesh:C,speed:.7}),g.add(C);let A=ne(13358561,.95,0,{transparent:!0,opacity:.24,depthWrite:!1});for(let G=0;G<6;G++){let M=G/6*Math.PI*2,P=new b(new bt(1.1,1),A);P.scale.set(1.85,.32,1.45),P.position.set(Math.cos(M)*2.25,.1+G%2*.22,Math.sin(M)*2.25),g.add(P)}g.position.set(13.5,2.6,-46),g.userData={baseY:2.6,phase:3.4},this.islandGroup.add(g),this.distantIslands.push(g)}_makePineTree(){let e=this.activeFestival?this.activeFestival.id:null,t=new we,n=ne(8144936,.92,.04,{map:$e.bark});for(let w=0;w<4;w++){let v=w/4*Math.PI*2+.25,g=new b(new ee(.05,.11,.34,7),n);g.position.set(Math.cos(v)*.15,.09,Math.sin(v)*.15),g.rotation.z=-Math.cos(v)*.65,g.rotation.x=Math.sin(v)*.65,t.add(g)}let i=new b(new ee(.035,.22,2.48,10),n);i.position.y=1.24,i.castShadow=!0,i.receiveShadow=!0,t.add(i);let r=[],o=new D(0,1,0);[{y:.84,count:6,len:.92,droop:-.14,r:.042},{y:1.2,count:6,len:.76,droop:-.06,r:.036},{y:1.54,count:5,len:.58,droop:.06,r:.03},{y:1.86,count:5,len:.42,droop:.16,r:.025},{y:2.16,count:4,len:.26,droop:.28,r:.02}].forEach((w,v)=>{for(let g=0;g<w.count;g++){let T=g/w.count*Math.PI*2+v*.52,R=new D(Math.cos(T),w.droop,Math.sin(T)).normalize(),C=new D(0,w.y,0),A=C.clone().addScaledVector(R,w.len),G=new b(new ee(w.r*.45,w.r,w.len,6),n);G.position.copy(C).lerp(A,.5),G.quaternion.setFromUnitVectors(o,R),G.castShadow=!0,t.add(G),r.push({pos:C.clone().lerp(A,.55),tier:v}),r.push({pos:A,tier:v})}}),r.push({pos:new D(0,2.44,0),tier:4});let h=[],a=211,l=()=>(a=a*16807%2147483647,(a-1)/2147483646);r.forEach(({pos:w,tier:v})=>{let g=v>=4?10:7;for(let T=0;T<g;T++){let R=l()*Math.PI*2,C=.04+l()*(.24-v*.025),A=(l()-.45)*.14,G=.085+l()*.065;h.push({x:w.x+Math.cos(R)*C,y:w.y+A,z:w.z+Math.sin(R)*C,sc:G,rx:(l()-.5)*.8,ry:l()*Math.PI*2,rz:(l()-.5)*.8})}});let d=new et(.85,1.9,5),u=ne(16777215,.84,.03),p=new En(d,u,h.length);p.castShadow=!0,p.receiveShadow=!0;let m=new vt,y=new Te(e==="halloween"?3874130:e==="christmas"?1458734:1786674),f=new Te(e==="halloween"?10105874:e==="christmas"?2254918:2976335),_=new Te(e==="halloween"?15357964:e==="christmas"?3837795:5420936),E=new Te(15857145),x=new Te;if(h.forEach((w,v)=>{m.position.set(w.x,w.y,w.z),m.rotation.set(w.rx,w.ry,w.rz),m.scale.set(w.sc*1.2,w.sc*.9,w.sc*1.2),m.updateMatrix(),p.setMatrixAt(v,m.matrix);let g=ht.clamp((w.y-.72)/1.8,0,1);g<.5?x.lerpColors(y,f,g*2):x.lerpColors(f,_,(g-.5)*2),e==="christmas"&&g>.68&&x.lerp(E,(g-.68)/.32*.72),p.setColorAt(v,x)}),p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),t.add(p),e==="christmas"){let w=h.filter((R,C)=>{let A=ht.clamp((h[C].y-.72)/1.8,0,1);return A>.36&&(C%3===0||A>.75)});if(w.length){let R=new Re(1,7,5),C=ne(16317180,.88,.02),A=new En(R,C,w.length);A.receiveShadow=!0,w.forEach((G,M)=>{m.position.set(G.x,G.y+G.sc*.28,G.z),m.rotation.set(G.rx*.35,G.ry,G.rz*.35),m.scale.set(G.sc*1.18,G.sc*.28,G.sc*1.18),m.updateMatrix(),A.setMatrixAt(M,m.matrix)}),A.instanceMatrix.needsUpdate=!0,t.add(A)}let v=new Tt({color:16638023,emissive:16096779,emissiveIntensity:.9,roughness:.25,metalness:.5}),g=new b(new Pt(.22,0),v);g.position.y=2.66,g.scale.set(1,1.2,.5),t.add(g);let T=[15680580,16498468,3718648,16020150];for(let R=0;R<8;R++){let C=.22+R/7*.56,A=R*2.35,G=1.05-C*.75,M=.88+C*1.35,P=T[R%T.length],H=new b(new Re(.09,8,8),new Tt({color:P,emissive:P,emissiveIntensity:.55,roughness:.22,metalness:.35}));H.position.set(Math.cos(A)*G,M,Math.sin(A)*G),t.add(H)}}else if(e==="lunar_new_year"){let w=new Tt({color:14427686,emissive:15680580,emissiveIntensity:.7,roughness:.35});for(let v=0;v<4;v++){let g=.28+v%2*.22,T=v*(Math.PI*.5)+.4,R=1-g*.65,C=.92+g*1.2,A=new b(new Re(.11,8,8),w);A.scale.set(1,1.25,1),A.position.set(Math.cos(T)*R,C,Math.sin(T)*R),t.add(A)}}return t}_makeOakTree(){let e=new we,t=ne(7028257,.92,.04,{map:$e.bark});for(let g=0;g<4;g++){let T=g/4*Math.PI*2+.3,R=new b(new ee(.1,.17,.44,7),t);R.position.set(Math.cos(T)*.2,.13,Math.sin(T)*.2),R.rotation.z=-Math.cos(T)*.58,R.rotation.x=Math.sin(T)*.58,R.castShadow=!0,e.add(R)}let n=new b(new ee(.2,.32,1.15,10),t);n.position.y=.58,n.castShadow=!0,n.receiveShadow=!0,e.add(n);let i=[],r=new D(0,1.08,0),o=new D(0,1,0);[{dir:new D(-.98,.62,.3),len:.96,r:.095},{dir:new D(.96,.66,-.26),len:.98,r:.095},{dir:new D(.22,.68,.95),len:.92,r:.09},{dir:new D(-.26,.7,-.94),len:.92,r:.09},{dir:new D(.04,1,.04),len:.78,r:.085}].forEach((g,T)=>{let R=g.dir.clone().normalize(),C=r.clone().addScaledVector(R,g.len),A=new b(new ee(g.r*.55,g.r,g.len,7),t);A.position.copy(r).lerp(C,.5),A.quaternion.setFromUnitVectors(o,R),A.castShadow=!0,e.add(A),i.push(C);for(let G=0;G<3;G++){let M=r.clone().lerp(C,.52+G*.22),P=T*2.1+G*2.09,H=new D(R.x*.72+Math.cos(P)*.55,.24+(G===1?.34:.1),R.z*.72+Math.sin(P)*.55).normalize(),N=.4+G%2*.12,W=M.clone().addScaledVector(H,N),X=new b(new ee(.02,.042,N,6),t);X.position.copy(M).lerp(W,.5),X.quaternion.setFromUnitVectors(o,H),X.castShadow=!0,e.add(X),i.push(W),i.push(M.clone().lerp(W,.55))}});let h=[],a=313,l=()=>(a=a*16807%2147483647,(a-1)/2147483646);i.forEach(g=>{for(let T=0;T<14;T++){let R=l()*Math.PI*2,C=.05+Math.pow(l(),.75)*.34,A=(l()-.38)*.24,G=.08+l()*.07;h.push({x:g.x+Math.cos(R)*C,y:g.y+A,z:g.z+Math.sin(R)*C,sc:G,rx:l()*Math.PI,ry:l()*Math.PI})}});let d=new bt(1,0),u=ne(16777215,.84,.03),p=new En(d,u,h.length);p.castShadow=!0,p.receiveShadow=!0;let m=new vt,y=new Te(2381874),f=new Te(4165454),_=new Te(7652968),E=new Te,x=this.activeFestival?this.activeFestival.id:null,w=new Te(15857145),v=[];if(h.forEach((g,T)=>{m.position.set(g.x,g.y,g.z),m.rotation.set(g.rx,g.ry,0),m.scale.set(g.sc*1.2,g.sc*.85,g.sc*1.2),m.updateMatrix(),p.setMatrixAt(T,m.matrix);let R=ht.clamp((g.y-1.15)/1.1,0,1),C=ht.clamp(Math.hypot(g.x,g.z)/1.4,0,1),A=ht.clamp(R*.65+C*.35,0,1);A<.5?E.lerpColors(y,f,A*2):E.lerpColors(f,_,(A-.5)*2),x==="christmas"&&R>.52&&(E.lerp(w,(R-.52)/.48*.58),(T%3===0||R>.82)&&v.push(g)),p.setColorAt(T,E)}),p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),e.add(p),x==="christmas"&&v.length){let g=new Re(1,7,5),T=ne(16317180,.88,.02),R=new En(g,T,v.length);R.receiveShadow=!0,v.forEach((C,A)=>{m.position.set(C.x,C.y+C.sc*.32,C.z),m.rotation.set(C.rx*.25,C.ry,0),m.scale.set(C.sc*1.16,C.sc*.24,C.sc*1.16),m.updateMatrix(),R.setMatrixAt(A,m.matrix)}),R.instanceMatrix.needsUpdate=!0,e.add(R)}return e}_makeSakuraTree(){let e=new we,t=ne(4138018,.9,.05,{map:$e.bark});for(let A=0;A<4;A++){let G=A/4*Math.PI*2+.4,M=new b(new ee(.06,.12,.36,7),t);M.position.set(Math.cos(G)*.16,.1,Math.sin(G)*.16),M.rotation.z=-Math.cos(G)*.65,M.rotation.x=Math.sin(G)*.65,e.add(M)}let n=new b(new ee(.14,.23,.78,10),t);n.position.set(-.04,.38,0),n.rotation.z=-.14,n.castShadow=!0;let i=new b(new ee(.1,.14,.72,10),t);i.position.set(.06,.98,.03),i.rotation.z=.2,i.rotation.x=.06,i.castShadow=!0,e.add(n,i);let r=[],o=[{dir:new D(-.95,.58,.36),len:1.08,r:.075},{dir:new D(1.02,.65,-.26),len:1.12,r:.075},{dir:new D(.24,.68,.96),len:1.02,r:.07},{dir:new D(-.3,.72,-.92),len:1.02,r:.07},{dir:new D(.08,.98,.08),len:.78,r:.065}],c=new D(.12,1.24,.05),h=new D(0,1,0);o.forEach((A,G)=>{let M=A.dir.clone().normalize(),P=c.clone().addScaledVector(M,A.len),H=c.clone().lerp(P,.5),N=new b(new ee(A.r*.55,A.r,A.len,7),t);N.position.copy(H),N.quaternion.setFromUnitVectors(h,M),N.castShadow=!0,e.add(N),r.push(P);for(let W=0;W<3;W++){let X=c.clone().lerp(P,.55+W*.2),F=G*2.1+W*2.09,k=new D(M.x*.7+Math.cos(F)*.55,.25+(W===1?.32:.08),M.z*.7+Math.sin(F)*.55).normalize(),V=.42+W%2*.14,$=X.clone().addScaledVector(k,V),de=new b(new ee(.014,.032,V,6),t);de.position.copy(X).lerp($,.5),de.quaternion.setFromUnitVectors(h,k),de.castShadow=!0,e.add(de),r.push($),r.push(X.clone().lerp($,.55))}});let a=[],l=137,d=()=>(l=l*16807%2147483647,(l-1)/2147483646);r.forEach(A=>{for(let M=0;M<14;M++){let P=d()*Math.PI*2,H=.06+Math.pow(d(),.75)*.34,N=(d()-.38)*.24,W=A.x+Math.cos(P)*H,X=A.y+N,F=A.z+Math.sin(P)*H,k=.075+d()*.075;a.push({x:W,y:X,z:F,sc:k,rx:d()*Math.PI,ry:d()*Math.PI})}});for(let A=0;A<6;A++){let G=r[A*3]||r[0];for(let M=1;M<=4;M++)a.push({x:G.x*1.06+(d()-.5)*.08,y:G.y-M*.11,z:G.z*1.06+(d()-.5)*.08,sc:.085-M*.01,rx:d()*Math.PI,ry:d()*Math.PI})}let u=new bt(1,0),p=ne(16777215,.72,.02),m=new En(u,p,a.length);m.castShadow=!0,m.receiveShadow=!0;let y=new vt,f=new Te(16020150),_=new Te(16361684),E=new Te(16773623),x=new Te,w=this.activeFestival?this.activeFestival.id:null,v=new Te(16775930),g=[];if(a.forEach((A,G)=>{y.position.set(A.x,A.y,A.z),y.rotation.set(A.rx,A.ry,0),y.scale.set(A.sc*1.25,A.sc*.78,A.sc*1.25),y.updateMatrix(),m.setMatrixAt(G,y.matrix);let M=ht.clamp((A.y-1.25)/1.05,0,1),P=ht.clamp(Math.hypot(A.x,A.z)/1.45,0,1),H=ht.clamp(M*.65+P*.35,0,1);H<.5?x.lerpColors(f,_,H*2):x.lerpColors(_,E,(H-.5)*2),w==="christmas"&&M>.58&&(x.lerp(v,(M-.58)/.42*.55),(G%3===0||M>.84)&&g.push(A)),m.setColorAt(G,x)}),m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0),e.add(m),w==="christmas"&&g.length){let A=new Re(1,7,5),G=ne(16317180,.88,.02),M=new En(A,G,g.length);M.receiveShadow=!0,g.forEach((P,H)=>{y.position.set(P.x,P.y+P.sc*.26,P.z),y.rotation.set(P.rx*.25,P.ry,0),y.scale.set(P.sc*1.12,P.sc*.22,P.sc*1.12),y.updateMatrix(),M.setMatrixAt(H,y.matrix)}),M.instanceMatrix.needsUpdate=!0,e.add(M)}let T=new Hs(.065,6);T.rotateX(-Math.PI/2);let R=ne(16502760,.72,.02),C=ne(16773623,.72,.02);return[[-.55,.03,.45],[.62,.03,.38],[-.38,.03,-.58],[.44,.03,-.52],[.12,.03,.74],[-.78,.03,-.14],[.82,.03,-.08],[-.18,.03,.52]].forEach(([A,G,M],P)=>{let H=new b(T,P%2===0?R:C);H.position.set(A,G,M),e.add(H)}),e}_makeTreeById(e){return e==="oak"?this._makeOakTree():e==="sakura"?this._makeSakuraTree():this._makePineTree()}_buildFestivalScenery(){if(!this.activeFestival)return;this.festivalPoints&&(this.scene.remove(this.festivalPoints),this.festivalPoints.geometry&&this.festivalPoints.geometry.dispose(),this.festivalPoints.material&&this.festivalPoints.material.dispose(),this.festivalPoints=null);let e=this.activeFestival.id,t=new we;this.festivalGroup=t,this.islandGroup.add(t);let n=this.getBuildSpecs(),i=this.airshipDockMeta||{x:-7.1,z:-12.1},r=[...this.getBuildLayoutOccupiedPads(),{x:i.x,z:i.z,rx:2.9,rz:2.5}],o=(a,l)=>{if(Math.hypot(a,l)>13)return!1;for(let d of r)if(Math.hypot((a-d.x)/d.rx,(l-d.z)/d.rz)<.92)return!1;return!0},c=(a,l,d,u,p=0)=>{if(!a||!a.group||!a.visible())return!1;let m=a.group.rotation.y||0,y=a.group.position.x+l*Math.cos(m)+d*Math.sin(m),f=a.group.position.z-l*Math.sin(m)+d*Math.cos(m),_=Math.atan2(f,y),E=this._islandScaleFn?this._islandScaleFn(_):1;if(Math.hypot(y,f)>13.6*E)return!1;let x=this.getGrassHeight?this.getGrassHeight(y,f):0;return u.position.set(y,x,f),u.rotation.y=m+p,t.add(u),!0},h=(a,l,d,u=0)=>{if(!o(a,l))return!1;let p=this.getGrassHeight?this.getGrassHeight(a,l):0;return d.position.set(a,p,l),d.rotation.y=u,t.add(d),!0};if(e==="christmas"){let l=new Float32Array(720),d=new Float32Array(240);for(let M=0;M<240;M++)l[M*3]=(Math.random()-.5)*32,l[M*3+1]=-2+Math.random()*18,l[M*3+2]=-18+Math.random()*30,d[M]=1.1+Math.random()*1.4;let u=new at;u.setAttribute("position",new Ut(l,3));let p=new yi({color:16777215,size:.28,transparent:!0,opacity:.9,depthWrite:!1});this.festivalPoints=new Vi(u,p),this.festivalPoints.userData={mode:"fall",speeds:d,count:240},this.scene.add(this.festivalPoints);let m=(M=1)=>{let P=new we,H=ne(16317180,.85,.02),N=ne(988970,.6),W=ne(14427686,.65),X=ne(6044193,.9),F=new b(new Re(.42,14,12),H);F.position.y=.34,F.castShadow=!0;let k=new b(new Re(.32,14,12),H);k.position.y=.8,k.castShadow=!0;let V=new b(new Re(.24,14,12),H);V.position.y=1.22,V.castShadow=!0,[-.08,.08].forEach(Y=>{let Z=new b(new Re(.028,6,6),N);Z.position.set(Y,1.26,.21),P.add(Z)}),[.9,.78,.66].forEach(Y=>{let Z=new b(new Re(.03,6,6),N);Z.position.set(0,Y,.3),P.add(Z)});let $=new b(new et(.042,.2,8),ne(16347926,.55));$.rotation.x=Math.PI*.5,$.position.set(0,1.21,.28);let de=new b(new Gt(.21,.055,8,16),W);de.rotation.x=Math.PI*.5,de.position.y=1.03;let L=new b(new O(.08,.26,.04),W);L.position.set(.11,.9,.22),L.rotation.z=-.18;let U=new b(new O(.07,.2,.04),W);U.position.set(.17,.92,.19),U.rotation.z=-.32,[-1,1].forEach(Y=>{let Z=new b(new ee(.02,.028,.44,6),X);Z.position.set(Y*.4,.88,.04),Z.rotation.z=Y*.95;let ie=new b(new ee(.01,.014,.14,5),X);ie.position.set(Y*.56,.98,.04),ie.rotation.z=Y*.35,P.add(Z,ie)});let j=new b(new ee(.26,.26,.035,14),N);j.position.y=1.42;let ae=new b(new ee(.17,.19,.26,14),N);ae.position.y=1.56;let z=new b(new ee(.192,.196,.055,14),W);z.position.y=1.46;let ce=new b(new Re(.035,6,6),W);return ce.position.set(.17,1.47,.12),P.add(F,k,V,$,de,L,U,j,ae,z,ce),P.scale.setScalar(M),P},y=()=>{let M=new we,P=ne(7028257,.88),H=new b(new ee(.04,.055,1.05,8),P);H.position.y=.52,H.castShadow=!0,M.add(H);let N=.96,W=72,X=new et(.06,.17,5),F=ne(16777215,.78,.03),k=new En(X,F,W),V=new vt,$=new Te(1332013),de=new Te(2278750),L=new Te;for(let j=0;j<W;j++){let ae=j/W*Math.PI*2,z=.28+j%3*.035;V.position.set(Math.cos(ae)*z,N+Math.sin(ae)*z,j%2===0?.04:.07),V.rotation.set((j%3-1)*.25,0,ae-Math.PI*.35),V.scale.set(1,1,.55),V.updateMatrix(),k.setMatrixAt(j,V.matrix),L.lerpColors($,de,j%5/4),k.setColorAt(j,L)}k.instanceMatrix.needsUpdate=!0,k.instanceColor&&(k.instanceColor.needsUpdate=!0),M.add(k);let U=ne(15680580,.35,.15);for(let j=0;j<10;j++){let ae=j/10*Math.PI*2,z=new b(new Re(.032,8,8),U);z.position.set(Math.cos(ae)*.3,N+Math.sin(ae)*.3,.09),M.add(z)}return[-.09,.09].forEach(j=>{let ae=new b(new Gt(.075,.024,6,12),U);ae.position.set(j,N+.32,.09),ae.rotation.z=j<0?.35:-.35,M.add(ae)}),M},f=(M,P,H)=>{let N=new we,W=new b(new O(M,M*.84,M),ne(P,.45,.12));W.position.y=M*.42,W.castShadow=!0;let X=new b(new O(M*1.06,M*.16,M*1.06),ne(P,.42,.12));X.position.y=M*.82;let F=ne(H,.32,.3),k=new b(new O(M*1.08,M*.92,M*.16),F);k.position.y=M*.46;let V=new b(new O(M*.16,M*.92,M*1.08),F);return V.position.y=M*.46,[-.08,.08].forEach($=>{let de=new b(new Gt(M*.16,M*.045,6,10),F);de.position.set($*M*2.2,M*.98,0),de.rotation.y=Math.PI*.25,N.add(de)}),N.add(W,X,k,V),N},_=()=>{let M=new we,P=ne(16777215,.45),H=ne(15680580,.45),N=new b(new ee(.055,.08,1.48,10),P);N.position.y=.74,N.castShadow=!0,[.35,.75,1.15].forEach(F=>{let k=new b(new ee(.062,.064,.18,10),H);k.position.y=F,M.add(k)});let W=new b(new Gt(.18,.045,8,14,Math.PI),H);W.position.set(.18,1.48,0);let X=new b(new ee(.11,.09,.22,6),new Tt({color:16707722,emissive:16498468,emissiveIntensity:1.1,roughness:.22}));return X.position.set(.36,1.36,0),M.add(N,W,X),M};c(n.tent,-1.9,1.6,m(.95),.25),c(n.tent,1.9,1.6,y(),-.2),c(n.tent,1.4,1.9,f(.42,15680580,16638023),.35),c(n.tent,1.95,2.05,f(.3,2450411,16317180),-.4),c(n.merchant,-1.8,1.5,_(),.3),c(n.merchant,1.7,1.4,f(.38,1096065,16707722),.2),c(n.campfire,-1.7,1.3,m(.85),.4),c(n.farm1,-2.5,-2,_(),0),c(n.pasture1,2.7,2.1,_(),Math.PI),c(n.forest,-2.4,2.1,y(),.2),h(-1.3,-1.4,m(.95),.35),h(5.4,2.3,_(),-.5);let E=ne(16317180,.86,.02),x=(M,P,H,N,W,X,F,k=0,V=0,$=0)=>{let de=new b(new O(P,H,N),E);return de.position.set(W,X,F),de.rotation.set(k,V,$),de.castShadow=!0,de.receiveShadow=!0,M.add(de),de},w=(M,P,H,N,W,X,F=Math.PI/2,k=0,V=0)=>{let $=new b(new ee(P,P,H,10),E);return $.position.set(N,W,X),$.rotation.set(F,k,V),$.castShadow=!0,$.receiveShadow=!0,M.add($),$},v=(M,P,H,N,W)=>{let X=new b(new Re(P,8,6,0,Math.PI*2,0,Math.PI*.58),E);X.scale.set(1.06,.72,1.06),X.position.set(H,N,W),X.receiveShadow=!0,M.add(X)};this._attachedSnowHolders=this._attachedSnowHolders||[];let g=(M,P)=>{!M||!M.group||!M.visible()||(M.group.add(P),this._attachedSnowHolders.push(P))};if(n.tent&&n.tent.group&&n.tent.visible()){let M=new we,P=this.store?.getTentLevel?.()||1;if(P===1)x(M,1.48,.13,2.88,-.5,1.54,0,0,0,.72),x(M,1.48,.13,2.88,.5,1.54,0,0,0,-.72),w(M,.11,2.9,0,2.02,0),w(M,.065,2.88,-1.03,1.04,0),w(M,.065,2.88,1.03,1.04,0);else if(P===2)x(M,1.72,.14,3.36,-.62,1.76,.12,0,0,.66),x(M,1.72,.14,3.36,.62,1.76,.12,0,0,-.66),w(M,.12,3.38,0,2.26,.12),w(M,.07,3.36,-1.28,1.24,.12),w(M,.07,3.36,1.28,1.24,.12);else if(P===3){x(M,2.08,.17,3.36,-.85,2.48,0,0,0,.56),x(M,2.08,.17,3.36,.85,2.48,0,0,0,-.56),w(M,.145,3.38,0,2.98,0),w(M,.085,3.36,-1.72,1.94,0),w(M,.085,3.36,1.72,1.94,0);let H=new b(new Gt(.16,.06,7,12),E);H.rotation.x=Math.PI/2,H.position.set(.7,3.12,-.8),M.add(H)}else{x(M,2.58,.19,3.72,-1.05,3.36,-.1,0,0,.65),x(M,2.58,.19,3.72,1.05,3.36,-.1,0,0,-.65),w(M,.165,3.74,0,4.08,-.1),w(M,.095,3.72,-2.06,2.6,-.1),w(M,.095,3.72,2.06,2.6,-.1),x(M,1.56,.11,.88,0,1.96,1.76,.25,0,0),w(M,.06,1.56,0,1.85,2.18,0,0,Math.PI/2);let H=new b(new Gt(.2,.065,7,12),E);H.rotation.x=Math.PI/2,H.position.set(.9,4.3,-1),M.add(H)}g(n.tent,M)}if(n.merchant&&n.merchant.group&&n.merchant.visible()){let M=new we;x(M,2.3,.075,1.26,0,1.98,-.25,.2,0,0),w(M,.042,2.3,0,1.87,.36,0,0,Math.PI/2);for(let[P,H]of[[-1.2,-1],[1.2,-1],[-1.2,1.4],[1.2,1.4]])v(M,.105,P,.555,H);g(n.merchant,M)}let T=(M,P)=>{if(!P||!M||!M.group||!M.visible())return;let H=new we,N=1.62,W=2.28,X=2.36,F=1.86,k=Math.hypot(F,W-N),V=Math.atan2(W-N,F);for(let $ of[-1,1])x(H,X*1.98,.06,k*.96,0,(N+W)*.5+.04,$*F*.5,-$*V,0,0);w(H,.06,X*2.02,0,W+.05,0,0,0,Math.PI/2),g(M,H)};T(n.farm1,!!this.store?.hasGreenhouse?.()),T(n.farm2,!!this.store?.hasGreenhouse2?.());let R=(M,P,H,N)=>{if(!M||!M.group||!M.visible())return;let W=new we,X=!1;if(H&&P){let F=P.position.x||0,k=P.position.z||0;x(W,1.72,.075,1.52,F,1.5,k,0,0,-.14),X=!0}if(N){let F=new b(new et(1.06,.22,4),E);F.position.set(-1.05,1.78,-.85),F.rotation.y=Math.PI/4,W.add(F),X=!0}X&&g(M,W)},C=this.store?.hasUpgrade?.("pen_9")?2:this.store?.hasUpgrade?.("pen_6")?1:0;if(R(n.pasture1,this.pastureShelterGroup,C>=1,!!this.store?.hasNursery?.()),R(n.pasture2,this.secondPastureShelterGroup,C>=1,!!this.store?.hasNursery2?.()),n.forest&&n.forest.group&&n.forest.visible()){let M=new we;for(let[P,H]of[[-1.95,-1.95],[1.95,-1.95],[-1.95,1.95],[1.95,1.95]])x(M,.16,.045,.16,P,.665,H);x(M,3.96,.035,.1,0,.425,-1.95),x(M,3.96,.035,.1,0,.425,1.95),x(M,.1,.035,3.96,-1.95,.425,0),x(M,.1,.035,3.96,1.95,.425,0),x(M,.74,.035,.09,-1.6,.975,-2.12),g(n.forest,M)}let A=new we;for(let[M,P]of[[-1.3,-1],[1.1,-1],[3.1,-1],[-1.3,1],[1.1,1],[3.1,1]])v(A,.11,M,.895,P);for(let M of[-1.1,1.1])x(A,4.56,.038,.095,.9,.92,M);for(let M of[-.95,.95])v(A,.138,3.05,.91,M);let G=this.getGrassHeight?this.getGrassHeight(i.x,i.z):0;A.position.set(i.x,G,i.z),A.rotation.y=-(i.ang||0),t.add(A),this.placedDecorGroups.forEach((M,P)=>{if(!M.furnId)return;let H=n[P];if(!(!H||!H.group||!H.visible())){if(M.furnId==="craft_swing"){let N=new we;x(N,1.74,.055,.84,0,1.885,0,.08,0,0),g(H,N)}else if(M.furnId==="craft_gazebo"){let N=new we,W=new b(new et(1.44,.24,8),E);W.position.y=2.09;let X=new b(new et(.92,.2,8),E);X.position.y=2.44,N.add(W,X),g(H,N)}}})}else if(e==="lunar_new_year"){let l=new Float32Array(450),d=new Float32Array(150);for(let f=0;f<150;f++)l[f*3]=(Math.random()-.5)*30,l[f*3+1]=-1+Math.random()*16,l[f*3+2]=-17+Math.random()*28,d[f]=.7+Math.random()*.9;let u=new at;u.setAttribute("position",new Ut(l,3));let p=new yi({color:16498468,size:.25,transparent:!0,opacity:.85,depthWrite:!1});this.festivalPoints=new Vi(u,p),this.festivalPoints.userData={mode:"fall",speeds:d,count:150},this.scene.add(this.festivalPoints);let m=()=>{let f=new we,_=ne(8330525,.75),E=new Tt({color:14427686,emissive:15680580,emissiveIntensity:.9,roughness:.32}),x=ne(16498468,.32,.55),w=new b(new ee(.16,.2,.16,8),ne(6583435,.85));w.position.y=.08;let v=new b(new ee(.055,.07,1.75,8),_);v.position.y=.95,v.castShadow=!0;let g=new b(new O(.42,.06,.06),_);g.position.set(.18,1.78,0);let T=new b(new Re(.22,14,10),E);T.scale.set(1.05,1.28,1.05),T.position.set(.34,1.48,0);let R=new b(new ee(.12,.14,.05,10),x);R.position.set(.34,1.75,0);let C=new b(new ee(.14,.1,.05,10),x);C.position.set(.34,1.2,0);let A=new b(new ee(.015,.055,.24,8),x);return A.position.set(.34,1.05,0),f.add(w,v,g,T,R,C,A),f},y=()=>{let f=new we,_=new b(new ee(.28,.2,.34,12),ne(12131356,.55));_.position.y=.17,_.castShadow=!0;let E=new b(new ee(.3,.29,.05,12),ne(16498468,.35,.5));E.position.y=.34;let x=new b(new ee(.04,.06,.45,7),ne(6044193,.9));x.position.y=.54,f.add(_,E,x);let w=42,v=new bt(.085,0),g=ne(16777215,.78),T=new En(v,g,w),R=new vt,C=new Te(1409085),A=new Te(4906624),G=new Te;for(let P=0;P<w;P++){let H=P*2.39996,N=.08+P%7/6*.24,W=.64+P/w*.36;R.position.set(Math.cos(H)*N,W,Math.sin(H)*N),R.rotation.set(P*.4,H,0),R.scale.set(1.2,.75,1.2),R.updateMatrix(),T.setMatrixAt(P,R.matrix),G.lerpColors(C,A,P/w),T.setColorAt(P,G)}T.instanceMatrix.needsUpdate=!0,T.instanceColor&&(T.instanceColor.needsUpdate=!0),f.add(T);let M=ne(16347926,.45);for(let P=0;P<9;P++){let H=P*2.1,N=new b(new Re(.055,8,8),M);N.position.set(Math.cos(H)*.24,.68+P%3*.11,Math.sin(H)*.24),f.add(N)}return f};c(n.tent,-1.9,1.6,m(),.2),c(n.tent,1.9,1.6,m(),Math.PI-.2),c(n.tent,1.35,1.75,y(),0),c(n.merchant,-1.8,1.5,m(),.4),c(n.merchant,1.7,1.4,y(),0),c(n.farm1,-2.5,-2,m(),0),c(n.pasture1,2.7,2.1,m(),Math.PI),c(n.forest,-2.4,2.1,y(),0),h(-1.3,-1.6,m(),0)}else if(e==="halloween"){let l=new Float32Array(360),d=new Float32Array(120);for(let f=0;f<120;f++)l[f*3]=(Math.random()-.5)*28,l[f*3+1]=-1+Math.random()*14,l[f*3+2]=-16+Math.random()*26,d[f]=.6+Math.random()*.8;let u=new at;u.setAttribute("position",new Ut(l,3));let p=new yi({color:12616956,size:.26,transparent:!0,opacity:.85,depthWrite:!1});this.festivalPoints=new Vi(u,p),this.festivalPoints.userData={mode:"rise",speeds:d,count:120},this.scene.add(this.festivalPoints);let m=(f=1)=>{let _=new we,E=ne(15357964,.55,.05),x=new Tt({color:16707722,emissive:16498468,emissiveIntensity:1.5,roughness:.2}),w=ne(1467700,.85);for(let R=0;R<10;R++){let C=R/10*Math.PI*2,A=new b(new Re(.22,10,8),E);A.scale.set(.62,.88,.95),A.position.set(Math.cos(C)*.13,.21,Math.sin(C)*.13),A.rotation.y=-C,A.castShadow=!0,_.add(A)}[-.09,.09].forEach(R=>{let C=new b(new et(.045,.06,3),x);C.position.set(R,.25,.28),C.rotation.x=Math.PI*.45,_.add(C)});let v=new b(new O(.18,.045,.04),x);v.position.set(0,.14,.29);let g=new b(new ee(.03,.055,.16,6),w);g.position.set(0,.42,-.02),g.rotation.z=.25;let T=ne(14251782,.85);for(let R=0;R<6;R++){let C=R/6*Math.PI*2,A=new b(new Hs(.08,5),T);A.rotation.x=-Math.PI/2,A.position.set(Math.cos(C)*.36,.02,Math.sin(C)*.36),_.add(A)}return _.add(v,g),_.scale.setScalar(f),_},y=()=>{let f=new we,_=ne(4140577,.92),E=new b(new ee(.05,.08,1.6,7),_);E.position.y=.8,E.rotation.z=.06,E.castShadow=!0;let x=new b(new O(.42,.055,.055),_);x.position.set(.16,1.56,0),x.rotation.z=-.1;let w=new b(new Pt(.14,0),new Tt({color:15324671,emissive:11032055,emissiveIntensity:1.5,roughness:.2}));return w.position.set(.32,1.32,0),f.add(E,x,w),f};c(n.tent,-1.75,1.65,m(1.05),.2),c(n.tent,1.75,1.65,m(.9),-.25),c(n.merchant,-1.8,1.5,y(),.3),c(n.campfire,-1.65,1.3,m(.95),.4),c(n.farm1,-2.5,-2,y(),0),c(n.pasture1,2.7,2.1,y(),Math.PI),c(n.forest,-2.3,2,m(1),.1),h(-1.3,-1.6,m(1),.3)}else if(e==="mid_autumn"){let a=new Tt({color:16498468,emissive:16347926,emissiveIntensity:.95,roughness:.38});for(let u=0;u<14;u++){let p=new we,m=new b(new ee(.22,.14,.36,6),a),y=new b(new Re(.06,6,6),new Ct({color:16707722}));y.position.y=-.14,p.add(m,y),p.position.set((Math.random()-.5)*24,1+Math.random()*14,-14+Math.random()*22),p.userData={speed:.55+Math.random()*.5,phase:Math.random()*Math.PI*2,baseX:p.position.x},this.scene.add(p),this.festivalSkyLanterns.push(p)}let l=()=>{let u=new we,p=ne(16317180,.85),m=ne(16361684,.8),y=ne(14427686,.4),f=new Tt({color:16707722,emissive:16638023,emissiveIntensity:.9,roughness:.25}),_=new b(new Re(.23,12,10),p);_.scale.set(.95,1.1,1.15),_.position.y=.21,_.castShadow=!0;let E=new b(new Re(.08,8,8),p);E.position.set(0,.14,-.24);let x=new b(new Re(.16,12,10),p);x.position.set(0,.44,.1),x.castShadow=!0,[-.06,.06].forEach(g=>{let T=new b(new ee(.03,.04,.24,8),p);T.position.set(g,.64,.06),T.rotation.z=g<0?.15:-.15;let R=new b(new ee(.015,.02,.18,6),m);R.position.set(g,.64,.08),R.rotation.z=T.rotation.z;let C=new b(new Re(.02,6,6),y);C.position.set(g*1.1,.47,.24),u.add(T,R,C)});let w=new b(new ee(.11,.08,.16,10),ne(9741240,.85));w.position.set(-.26,.08,.2);let v=new b(new Re(.2,14,12),f);return v.position.set(.36,.2,.1),u.add(_,E,x,w,v),u},d=()=>{let u=new we,p=new b(new ee(.26,.19,.3,12),ne(5387035,.85));p.position.y=.15,p.castShadow=!0;let m=new b(new ee(.035,.055,.5,8),ne(6044193,.9));m.position.y=.5,u.add(p,m);let y=54,f=new En(new bt(.08,0),ne(16777215,.8),y),_=new vt,E=new Te(1467700),x=new Te(4906624),w=new Te;for(let g=0;g<y;g++){let T=g*2.39996,R=.06+g%7/6*.28,C=.65+g/y*.38;_.position.set(Math.cos(T)*R,C,Math.sin(T)*R),_.rotation.set(g*.35,T,0),_.scale.set(1.2,.72,1.2),_.updateMatrix(),f.setMatrixAt(g,_.matrix),w.lerpColors(E,x,g/y),f.setColorAt(g,w)}f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0),u.add(f);let v=ne(16638023,.45);for(let g=0;g<16;g++){let T=g*1.95,R=new b(new Re(.034,6,6),v);R.position.set(Math.cos(T)*.28,.7+g%4*.08,Math.sin(T)*.28),u.add(R)}return u};c(n.tent,-1.85,1.6,l(),.25),c(n.tent,1.85,1.6,d(),0),c(n.merchant,-1.75,1.5,d(),0),c(n.campfire,-1.65,1.3,l(),.4),c(n.forest,-2.3,2,d(),0),h(-1.3,-1.6,l(),.2)}this.festivalPoints&&(this.festivalPoints.visible=this.mode!=="tent")}_registerHit(e,t,n={}){e.userData={zoneId:t,...n},this.zoneHitMeshes.push(e)}_buildTentZone(){let e=bd((t,n)=>this._registerHit(t,n,{buildId:"tent"}));this.tentExtRoot=e.group,this.tentExteriors=e.levels,this.islandGroup.add(e.group)}_buildFarmZone(){let e=new we;e.position.set(-2.4,0,-1.8),e.rotation.y=0,this.farmGroup=e;let t=new b(new O(4.8,.14,3.8),ne(10120002,.9,.04,{map:$e.wood}));t.position.y=.04,t.receiveShadow=!0,e.add(t),this.plotMeshes=[];for(let f=0;f<12;f++){let _=f%4,E=Math.floor(f/4),x=(_-1.5)*1.1,w=(E-1)*1.1,v=new we;v.position.set(x,.12,w);let g=new b(new O(.95,.12,.95),ne(7029800,.95,.02,{map:$e.soil}));g.receiveShadow=!0,v.add(g);let T=new we;T.position.y=.08,v.add(T),this._registerHit(g,"farm",{plotIndex:f,buildId:"farm1"}),e.add(v),this.plotMeshes.push({slotGroup:v,soil:g,cropHolder:T,index:f})}this.greenhouseGroup=new we;let n=ne(14870768,.36,.62,{map:$e.metalBrushed}),i=new Tt({color:11006928,transparent:!0,opacity:.18,roughness:.1,metalness:.15,depthWrite:!1,side:Cn}),r=ne(16710083,.2,.1,{emissive:16638023,emissiveIntensity:.9}),o=1.62,c=2.28,h=2.36,a=1.86;[-h,0,h].forEach(f=>{[-a,a].forEach(x=>{let w=new b(new O(.08,o-.1,.08),n);w.position.set(f,(o+.1)*.5,x),w.castShadow=!0,this.greenhouseGroup.add(w)});let _=Math.hypot(a,c-o),E=Math.atan2(c-o,a);[-1,1].forEach(x=>{let w=new b(new O(.06,.06,_),n);w.position.set(f,(o+c)*.5,x*a*.5),w.rotation.x=-x*E,this.greenhouseGroup.add(w)})});let l=new b(new O(h*2+.1,.08,.08),n);l.position.set(0,c,0),this.greenhouseGroup.add(l);let d=new b(new O(h*1.75,.04,.09),r);d.position.set(0,c-.06,0),this.greenhouseGroup.add(d),[-a,a].forEach(f=>{let _=new b(new O(h*2+.08,.07,.07),n);_.position.set(0,o,f),this.greenhouseGroup.add(_)}),[-h,h].forEach(f=>{let _=new b(new O(.07,.07,a*2),n);_.position.set(f,o,0),this.greenhouseGroup.add(_)});let u=Math.hypot(a,c-o),p=Math.atan2(c-o,a);[-1,1].forEach(f=>{let _=new b(new sn(h*2,u),i);_.position.set(0,(o+c)*.5,f*a*.5),_.rotation.x=Math.PI/2-f*p,this.greenhouseGroup.add(_)}),[-h,h].forEach(f=>{let _=new b(new sn(a*2,o-.12),i);_.position.set(f,(o+.12)*.5,0),_.rotation.y=Math.PI/2,this.greenhouseGroup.add(_)});let m=new b(new sn(h*2,o-.12),i);m.position.set(0,(o+.12)*.5,-a),this.greenhouseGroup.add(m),this.greenhouseGroup.visible=!1,e.add(this.greenhouseGroup),this.islandGroup.add(e),this.secondFarmGroup=new we,this.secondFarmGroup.position.set(2.4,0,-1.8),this.secondFarmGroup.rotation.y=0;let y=new b(new O(4.8,.14,3.8),ne(10120002,.9,.04,{map:$e.wood}));y.position.y=.04,y.receiveShadow=!0,this.secondFarmGroup.add(y);for(let f=0;f<12;f++){let _=f%4,E=Math.floor(f/4),x=(_-1.5)*1.1,w=(E-1)*1.1,v=new we;v.position.set(x,.12,w);let g=new b(new O(.95,.12,.95),ne(7029800,.95,.02,{map:$e.soil}));g.receiveShadow=!0,v.add(g);let T=new we;T.position.y=.08,v.add(T),this._registerHit(g,"farm",{plotIndex:12+f,buildId:"farm2"}),this.secondFarmGroup.add(v),this.plotMeshes.push({slotGroup:v,soil:g,cropHolder:T,index:12+f})}this.secondGreenhouseGroup=this.greenhouseGroup.clone(),this.secondGreenhouseGroup.visible=!1,this.secondFarmGroup.add(this.secondGreenhouseGroup),this.secondFarmGroup.visible=!1,this.islandGroup.add(this.secondFarmGroup)}_buildForestZone(){let e=new we;e.position.set(6.6,0,5.2),e.rotation.y=0,this.forestGroup=e;let t=ne(8147763,.9,.04,{map:$e.wood}),n=new b(new O(4,.12,4),ne(6061128,.92,.02,{map:$e.grass}));n.position.y=.04,n.receiveShadow=!0,e.add(n),[[4,.1,.1,0,.36,-1.95],[4,.1,.1,0,.36,1.95],[.1,.1,4,-1.95,.36,0],[.1,.1,4,1.95,.36,0]].forEach(([h,a,l,d,u,p])=>{let m=new b(new O(h,a,l),t);m.position.set(d,u,p),m.castShadow=!0,e.add(m)}),[[-1.95,-1.95],[1.95,-1.95],[-1.95,1.95],[1.95,1.95]].forEach(([h,a])=>{let l=new b(new O(.16,.65,.16),t);l.position.set(h,.32,a),l.castShadow=!0,e.add(l)});let r=new b(new ee(.05,.06,.85,6),t);r.position.set(-1.6,.42,-2.12);let o=new b(new O(.75,.36,.08),ne(14066802,.86,.04,{map:$e.wood}));o.position.set(-1.6,.78,-2.12),e.add(r,o),this.forestMeshes=[];for(let h=0;h<9;h++){let a=h%3,l=Math.floor(h/3),d=(a-1)*1.15,u=(l-1)*1.15,p=new we;p.position.set(d,.11,u);let m=new b(new ee(.42,.48,.1,10),ne(5978916,.95,.02,{map:$e.soil}));m.receiveShadow=!0,p.add(m);let y=new we;y.position.y=.05,p.add(y),this._registerHit(m,"forest",{forestIndex:h,buildId:"forest"}),e.add(p),this.forestMeshes.push({slotGroup:p,soil:m,treeHolder:y,index:h})}let c=new b(new O(4,1.2,4),new Ct({visible:!1}));c.position.y=.6,e.add(c),this._registerHit(c,"forest",{buildId:"forest"}),this.islandGroup.add(e)}_buildCampfireZone(){let e=new we;e.position.set(3.4,0,-7.2),this.campfireGroup=e;for(let F=0;F<7;F++){let k=F/7*Math.PI*2,V=new b(new bt(.2,0),ne(9741240,.92,.05,{map:$e.rock}));V.position.set(Math.cos(k)*.72,.13,Math.sin(k)*.72),V.castShadow=!0,e.add(V)}let t=ne(7028257,.92,.04,{map:$e.bark});for(let F=0;F<3;F++){let k=new b(new ee(.085,.1,1.1,6),t),V=F/3*Math.PI;k.position.set(Math.cos(V)*.05,.13+F*.02,Math.sin(V)*.05),k.rotation.z=Math.PI/2-.14,k.rotation.y=V,k.castShadow=!0,e.add(k)}let n=new b(new ee(.38,.44,.09,8),ne(10033947,.8,0,{emissive:15680580,emissiveIntensity:1.15}));n.position.y=.07,e.add(n),this.flameParts=[];let i=new Ct({map:$e.flame,transparent:!0,opacity:.92,blending:Gs,depthWrite:!1,side:Cn});for(let F=0;F<3;F++){let k=new b(new sn(.95,1.18),i);k.position.set(0,.58,0),k.rotation.y=F/3*Math.PI,e.add(k),this.flameParts.push(k)}let r=new b(new Re(.18,12,10),new Ct({color:16707722,transparent:!0,opacity:.72,blending:Gs,depthWrite:!1}));r.scale.set(.85,1.45,.85),r.position.y=.38,e.add(r),this.flameParts.push(r),this.flameSparks=[];for(let F=0;F<4;F++){let k=new b(new Pt(.045,0),ne(16707722,.2,0,{emissive:16498468,emissiveIntensity:1.8}));k.position.set((F-1.5)*.1,.6+F*.25,(F%2-.5)*.14),k.userData={baseX:k.position.x,baseZ:k.position.z,phase:F*1.6},e.add(k),this.flameSparks.push(k)}this.kitchenGroup=new we,this.kitchenGroup.position.set(1.48,0,-.18);let o=ne(14410990,.34,.72,{map:$e.metalBrushed}),c=ne(4674921,.42,.65,{map:$e.metalBrushed}),h=ne(5205842,.72,.12,{map:$e.enamelCoat}),a=ne(14074789,.74,.08,{map:$e.enamelCoat}),l=ne(16777215,.68,.04,{map:$e.bambooTop}),d=ne(16777215,.62,.45,{map:$e.castIron}),u=ne(1976635,.92,.02);[[-.62,-.34],[.62,-.34],[-.62,.34],[.62,.34]].forEach(([F,k])=>{let V=new b(new ee(.028,.028,.72,8),o);V.position.set(F,.36,k),V.castShadow=!0,this.kitchenGroup.add(V);let $=new b(new ee(.04,.044,.05,8),u);$.position.set(F,.025,k),this.kitchenGroup.add($)}),[-.62,.62].forEach(F=>{let k=new b(new O(.026,.026,.76),c);k.position.set(F,.36,0),k.rotation.x=.62,this.kitchenGroup.add(k);let V=new b(new O(.026,.026,.76),c);V.position.set(F,.36,0),V.rotation.x=-.62,this.kitchenGroup.add(V)});let m=new b(new O(.64,.44,.62),h);m.position.set(-.28,.42,0),m.castShadow=!0,this.kitchenGroup.add(m);let y=new b(new O(.54,.34,.03),a);y.position.set(-.28,.42,.315),this.kitchenGroup.add(y);let f=new b(new O(.16,.03,.03),u);f.position.set(-.28,.5,.335),this.kitchenGroup.add(f);let _=new b(new O(.52,.035,.58),c);_.position.set(.34,.24,0),this.kitchenGroup.add(_);let E=new b(new O(.76,.06,.76),l);E.position.set(-.31,.73,0),E.castShadow=!0,E.receiveShadow=!0,this.kitchenGroup.add(E);let x=new b(new O(.66,.08,.74),o);x.position.set(.36,.74,0),x.castShadow=!0,this.kitchenGroup.add(x);let w=new b(new O(.42,.025,.34),ne(16109737,.72,.03,{map:$e.bambooTop}));w.position.set(-.32,.77,.06),this.kitchenGroup.add(w),[.2,.52].forEach(F=>{let k=new b(new Gt(.085,.016,6,14),ne(3718648,.2,.1,{emissive:16347926,emissiveIntensity:.9}));k.rotation.x=Math.PI/2,k.position.set(F,.785,.02),this.kitchenGroup.add(k);let V=new b(new Gt(.125,.014,6,8),d);V.rotation.x=Math.PI/2,V.position.set(F,.805,.02),this.kitchenGroup.add(V);let $=new b(new ee(.028,.028,.03,10),ne(14251782,.35,.5));$.rotation.x=Math.PI/2,$.position.set(F,.74,.38),this.kitchenGroup.add($)});let v=new b(new O(.66,.24,.025),h);v.position.set(.36,.89,-.35),this.kitchenGroup.add(v),[-.32,.32].forEach(F=>{let k=new b(new O(.025,.24,.52),h);k.position.set(.36+F,.89,-.09),this.kitchenGroup.add(k)});let g=new b(new ee(.145,.13,.16,12),d);g.position.set(.2,.89,.02),g.castShadow=!0,this.kitchenGroup.add(g);let T=new b(new ee(.15,.15,.025,12),d);T.position.set(.2,.98,.02),this.kitchenGroup.add(T);let R=new b(new Re(.026,8,8),ne(16498468,.28,.7));R.position.set(.2,1.01,.02),this.kitchenGroup.add(R);let C=new b(new ee(.13,.11,.05,12),d);C.position.set(.52,.835,.02),this.kitchenGroup.add(C);let A=new b(new O(.03,.025,.22),l);A.position.set(.52,.845,.22),this.kitchenGroup.add(A);let G=new b(new ee(.02,.02,.82,8),o);G.position.set(-.62,1.14,-.32),this.kitchenGroup.add(G);let M=new b(new ee(.02,.02,.82,8),o);M.position.set(.02,1.14,-.32),this.kitchenGroup.add(M);let P=new b(new ee(.016,.016,.72,8),o);P.rotation.z=Math.PI/2,P.position.set(-.3,1.52,-.32),this.kitchenGroup.add(P),[-.44,-.28].forEach((F,k)=>{let V=new b(new ee(.008,.008,.2,6),o);V.position.set(F,1.4,-.32),this.kitchenGroup.add(V);let $=k===0?new b(new Re(.032,8,6),o):new b(new O(.055,.07,.012),o);$.position.set(F,1.29,-.32),this.kitchenGroup.add($)});let H=new b(new et(.08,.06,8),h);H.position.set(-.08,1.43,-.32),this.kitchenGroup.add(H);let N=new b(new ee(.048,.042,.1,8),ne(16707722,.2,.1,{emissive:16498468,emissiveIntensity:1.4}));N.position.set(-.08,1.36,-.32),this.kitchenGroup.add(N);let W=new b(new O(1.5,1.5,.9),new Ct({visible:!1}));W.position.set(0,.75,0),this.kitchenGroup.add(W),this.kitchenGroup.visible=!1,e.add(this.kitchenGroup);let X=new b(new ee(1.4,1.4,1.2,10),new Ct({visible:!1}));X.position.y=.6,e.add(X),this._registerHit(X,"campfire",{buildId:"campfire"}),this._registerHit(W,"campfire",{buildId:"campfire"}),this.islandGroup.add(e)}_buildAnimalZone(){let e=new we;e.position.set(-4.4,0,6.2),e.rotation.y=0,this.firstPastureGroup=e;let t=new b(new O(4,.08,3.5),ne(12121030,.9,.03,{map:$e.grass}));t.position.y=.04,t.receiveShadow=!0,e.add(t),this.pastureMesh=t,this.pastureFenceGroup=new we,e.add(this.pastureFenceGroup);let n=new b(new Gt(.6,.16,6,12),ne(14464092,.92));n.rotation.x=Math.PI/2,n.position.set(-1.05,.18,-.85),e.add(n);let i=ne(15381256,.92,.02);this.hayStarter=new b(new ee(.24,.28,.24,8),i),this.hayStarter.position.set(1.48,.2,-1.25),this.hayStarter.castShadow=!0,e.add(this.hayStarter),this.pastureUpgradeGroup=new we;let r=ne(9263922,.88,.04,{map:$e.wood}),o=ne(12745544,.85,.04,{map:$e.wood});this.pastureShelterGroup=new we,[[-.72,-.62],[.72,-.62],[-.72,.62],[.72,.62]].forEach(([N,W])=>{let X=new b(new O(.1,1.35,.1),r);X.position.set(N,.72,W),X.castShadow=!0,this.pastureShelterGroup.add(X)});let c=new b(new O(1.75,.1,1.55),o);c.position.set(0,1.42,0),c.rotation.z=-.14,c.castShadow=!0,this.pastureShelterGroup.add(c),[[-.22,.26,-.05,0],[.2,.26,-.07,.3],[-.01,.56,-.06,-.2]].forEach(([N,W,X,F])=>{let k=new b(new ee(.22,.22,.38,10),i);k.rotation.z=Math.PI/2,k.rotation.y=F,k.position.set(N,W,X),k.castShadow=!0,this.pastureShelterGroup.add(k)}),this.pastureUpgradeGroup.add(this.pastureShelterGroup),this.pastureTroughGroup=new we;let h=new b(new O(.85,.22,.38),r);h.position.set(0,.19,0),h.castShadow=!0;let a=new b(new O(.74,.06,.28),new Ct({color:5557494}));a.position.set(0,.28,0),this.pastureTroughGroup.add(h,a),this.pastureUpgradeGroup.add(this.pastureTroughGroup);let l=new b(new ee(.035,.04,1.15,6),r);l.position.set(-1.68,.65,-1.35);let d=new b(new O(.75,.05,.05),r);d.position.set(-1.35,1.2,-1.1),d.rotation.y=-.4;let u=new b(new et(.18,.18,8),ne(14251782,.4,.4));u.position.set(-1.05,1.1,-.85);let p=new b(new Re(.08,8,8),ne(16638023,.2,.1,{emissive:16498468,emissiveIntensity:1.6}));p.position.set(-1.05,1,-.85),this.pastureUpgradeGroup.add(l,d,u,p),this.pastureUpgradeGroup.visible=!1,e.add(this.pastureUpgradeGroup),this.pastureNurseryGroup=new we;let m=ne(14251782,.65,.2),y=new Tt({color:16708551,transparent:!0,opacity:.34,roughness:.18,metalness:.05}),f=[-1.05,-.85];[[-.68,-.68],[.68,-.68],[-.68,.68],[.68,.68]].forEach(([N,W])=>{let X=new b(new O(.07,1.38,.07),m);X.position.set(f[0]+N,.72,f[1]+W),X.castShadow=!0,this.pastureNurseryGroup.add(X)});let _=new b(new et(1.08,.48,4),y);_.position.set(f[0],1.62,f[1]),_.rotation.y=Math.PI/4,this.pastureNurseryGroup.add(_);let E=new b(new Pt(.14,0),ne(16096779,.2,.3,{emissive:16498468,emissiveIntensity:1.4}));E.position.set(f[0],1.88,f[1]),this.pastureNurseryGroup.add(E),this.pastureFeederGroup=new we;let x=new b(new O(.76,.24,.42),r);x.position.set(0,.16,0),x.castShadow=!0;let w=new b(new O(.64,.08,.3),ne(16436245,.85));w.position.set(0,.28,0);let v=new b(new ee(.16,.22,.46,8),ne(14251782,.7,.15));v.position.set(-.22,.48,0),v.castShadow=!0,this.pastureFeederGroup.add(x,w,v),this.pastureNurseryGroup.add(this.pastureFeederGroup),this.pastureNurseryGroup.visible=!1,e.add(this.pastureNurseryGroup),this.eggsGroup=new we,this.eggsGroup.position.set(-1.05,.2,-.85),e.add(this.eggsGroup),this.animalsGroup=new we,e.add(this.animalsGroup),this._pastureTier=-1,this._applyPastureTier(0),this._registerHit(t,"animals",{buildId:"pasture1"}),this.islandGroup.add(e),this.secondPastureGroup=new we,this.secondPastureGroup.position.set(.4,0,6.2),this.secondPastureGroup.rotation.y=0;let g=new b(new O(4.8,.08,4.2),ne(12121030,.9,.03,{map:$e.grass}));g.position.y=.04,g.receiveShadow=!0,this.secondPastureGroup.add(g),this.secondPastureMesh=g,this.secondPastureFenceGroup=new we,this.secondPastureGroup.add(this.secondPastureFenceGroup);let T=n.clone();T.position.set(-1.05,.18,-.85),this.secondPastureGroup.add(T),this.spHayStarter=this.hayStarter.clone(),this.secondPastureGroup.add(this.spHayStarter);let R=ne(12093013,.88,.04,{map:$e.wood});this.secondPastureUpgradeGroup=new we,this.spShelter=this.pastureShelterGroup.clone(),this.spTrough=this.pastureTroughGroup.clone();let C=l.clone(),A=d.clone(),G=u.clone(),M=p.clone();this.secondPastureUpgradeGroup.add(this.spShelter,this.spTrough,C,A,G,M),this.secondPastureUpgradeGroup.visible=!1,this.secondPastureGroup.add(this.secondPastureUpgradeGroup),this.secondPastureNurseryGroup=new we,[[-.68,-.68],[.68,-.68],[-.68,.68],[.68,.68]].forEach(([N,W])=>{let X=new b(new O(.07,1.38,.07),m);X.position.set(f[0]+N,.72,f[1]+W),X.castShadow=!0,this.secondPastureNurseryGroup.add(X)});let P=_.clone(),H=E.clone();this.spFeederGroup=this.pastureFeederGroup.clone(),this.secondPastureNurseryGroup.add(P,H,this.spFeederGroup),this.secondPastureNurseryGroup.visible=!1,this.secondPastureGroup.add(this.secondPastureNurseryGroup),this.secondPastureEggsGroup=new we,this.secondPastureEggsGroup.position.set(-1.05,.2,-.85),this.secondPastureGroup.add(this.secondPastureEggsGroup),this.secondPastureAnimalsGroup=new we,this.secondPastureGroup.add(this.secondPastureAnimalsGroup),this._secondPastureTier=-1,this._applySecondPastureTier(0),this._registerHit(g,"animals",{buildId:"pasture2"}),this.secondPastureGroup.visible=!1,this.islandGroup.add(this.secondPastureGroup)}_applySecondPastureTier(e){if(this._secondPastureTier===e)return;this._secondPastureTier=e;let t=[{w:4.8,d:4.2},{w:6.4,d:5.4},{w:8,d:6.6}][e]||{w:4.8,d:4.2},n=t.w*.5,i=t.d*.5;for(this.secondPastureMesh.scale.set(t.w/4.8,1,t.d/4.2),this.secondPastureBounds={minX:-(n-.38),maxX:n-.38,minZ:-(i-.38),maxZ:i-.38};this.secondPastureFenceGroup.children.length;)this.secondPastureFenceGroup.remove(this.secondPastureFenceGroup.children[0]);let r=ne(12093013,.88,.04,{map:$e.wood}),o=(a,l,d,u,p,m)=>{let y=new b(new O(a,l,d),r);y.position.set(u,p,m),y.castShadow=!0,this.secondPastureFenceGroup.add(y)},c=Math.max(.8,(t.w-1.2)*.5);o(c,.11,.1,-(n-c*.5),.48,-i),o(c,.11,.1,n-c*.5,.48,-i),o(t.w,.11,.1,0,.48,i),o(.1,.11,t.d,-n,.48,0),o(.1,.11,t.d,n,.48,0);let h=e===2?8:e===1?7:5;for(let a=0;a<h;a++){let l=-n+a/(h-1)*t.w;o(.14,.72,.14,l,.36,-i),o(.14,.72,.14,l,.36,i)}if(this.spHayStarter.position.set(n-.52,.2,-(i-.5)),this.spShelter.position.set(n-.95,0,-(i-.92)),this.spTrough.position.set(n-.55,0,i-.5),this.spFeederGroup.position.set(-(n-.78),0,i-.54),this.secondPastureDefaultPos={x:0+n,z:5.2},this.store?.camp?.campLayout?.pasture2||this.secondPastureGroup.position.set(0+n,0,5.2),this.secondPasturePathStones&&this.secondPasturePathStones.length>=2){let a=this.secondPastureGroup.position.x,l=this.secondPastureGroup.position.z;[[a,l-(i+1.35)],[a,l-(i+.56)]].forEach(([u,p],m)=>{let y=this.secondPasturePathStones[m],f=this.getGrassHeight?this.getGrassHeight(u,p):0;y.position.set(u,f+.03,p)})}}_applyPastureTier(e){if(this._pastureTier===e)return;this._pastureTier=e;let t=[{w:4.8,d:4.2},{w:6.4,d:5.4},{w:8,d:6.6}][e]||{w:4.8,d:4.2},n=t.w*.5,i=t.d*.5;if(this.firstPastureDefaultPos={x:0-n,z:5.2},this.firstPastureGroup&&!this.store?.camp?.campLayout?.pasture1){this.firstPastureGroup.position.set(0-n,0,5.2);let a=_i.find(l=>l.id==="animals");a&&a.pos.set(0-n,0,5.2)}for(this.pastureMesh.scale.set(t.w/4,1,t.d/3.5),this.pastureBounds={minX:-(n-.38),maxX:n-.38,minZ:-(i-.38),maxZ:i-.38};this.pastureFenceGroup.children.length;)this.pastureFenceGroup.remove(this.pastureFenceGroup.children[0]);let r=ne(12093013,.88,.04,{map:$e.wood}),o=(a,l,d,u,p,m)=>{let y=new b(new O(a,l,d),r);y.position.set(u,p,m),y.castShadow=!0,this.pastureFenceGroup.add(y)},c=Math.max(.8,(t.w-1.2)*.5);o(c,.11,.1,-(n-c*.5),.48,-i),o(c,.11,.1,n-c*.5,.48,-i),o(t.w,.11,.1,0,.48,i),o(.1,.11,t.d,-n,.48,0),o(.1,.11,t.d,n,.48,0);let h=e===2?8:e===1?7:5;for(let a=0;a<h;a++){let l=-n+a/(h-1)*t.w;o(.14,.72,.14,l,.36,-i),o(.14,.72,.14,l,.36,i)}if(this.hayStarter.position.set(n-.52,.2,-(i-.5)),this.pastureShelterGroup.position.set(n-.95,0,-(i-.92)),this.pastureTroughGroup.position.set(n-.55,0,i-.5),this.pastureFeederGroup&&this.pastureFeederGroup.position.set(-(n-.78),0,i-.54),this.pasturePathStones&&this.pasturePathStones.length>=2){let a=0-n,l=5.2;[[a,l-(i+1.35)],[a,l-(i+.56)]].forEach(([u,p],m)=>{let y=this.pasturePathStones[m],f=this.getGrassHeight?this.getGrassHeight(u,p):0;y.position.set(u,f+.03,p)})}}_buildMerchantZone(){let e=this.merchantMeta||{x:-9.8,z:-10.5},t=new we;t.position.set(e.x,0,e.z),t.rotation.y=.45,this.merchantGroup=t;let n=ne(14066802,.86,.05,{map:$e.wood}),i=ne(9263922,.88,.05,{map:$e.wood}),r=new b(new O(2.7,.22,2.8),n);r.position.set(0,.1,.2),r.receiveShadow=!0,t.add(r);for(let[p,m]of[[-1.2,-1],[1.2,-1],[-1.2,1.4],[1.2,1.4]]){let y=new b(new ee(.1,.12,.55,7),i);y.position.set(p,.28,m),y.castShadow=!0,t.add(y)}let o=new b(new O(2.05,.78,.85),i);o.position.set(0,.52,-.35),o.castShadow=!0,t.add(o);let c=new b(new O(2.15,.1,.96),n);c.position.set(0,.92,-.35),c.castShadow=!0,t.add(c);let h=new b(new O(2.35,.14,1.3),ne(16777215,.74,.04,{map:$e.awning}));h.position.set(0,1.88,-.25),h.rotation.x=.2,h.castShadow=!0,t.add(h);for(let p of[-.95,.95]){let m=new b(new ee(.055,.06,1.78,6),i);m.position.set(p,1,-.7),m.castShadow=!0,t.add(m)}let a=new b(new Pt(.16,0),ne(16638023,.2,.1,{emissive:16096779,emissiveIntensity:1.4}));a.position.set(-.75,1.56,.22),t.add(a);let l=new b(new O(.54,.44,.54),n);l.position.set(-.62,1.18,-.35),l.castShadow=!0,t.add(l),[15680580,16498468,2278750].forEach((p,m)=>{let y=new b(new bt(.13,0),ne(p,.55));y.position.set(.25+m*.28,1.08,-.32+m%2*.14),t.add(y)});let u=new b(new O(.76,.36,.06),n);u.position.set(.95,1.45,-.15),u.rotation.y=.25,t.add(u),this._registerHit(o,"merchant",{buildId:"merchant"}),this._registerHit(c,"merchant",{buildId:"merchant"}),this._registerHit(h,"merchant",{buildId:"merchant"}),this._registerHit(r,"merchant",{buildId:"merchant"}),this.islandGroup.add(t)}_buildAirshipDockZone(){let e=this.airshipDockMeta||{x:-9.24,z:-15.81,ang:-2.1},t=new we;t.position.set(e.x,0,e.z),t.rotation.y=-e.ang;let n=ne(14066802,.86,.05,{map:$e.wood}),i=ne(9263922,.88,.05,{map:$e.wood}),r=new b(new O(5.2,.26,2.5),n);r.position.set(.8,.14,0),r.receiveShadow=!0,r.castShadow=!0,t.add(r);for(let[P,H]of[[-1.3,-1],[1.1,-1],[3.1,-1],[-1.3,1],[1.1,1],[3.1,1]]){let N=new b(new ee(.11,.13,.95,7),i);N.position.set(P,.42,H),N.castShadow=!0,t.add(N)}for(let P of[-1.1,1.1]){let H=new b(new O(4.6,.09,.09),i);H.position.set(.9,.86,P),t.add(H)}for(let P of[-.95,.95]){let H=new b(new ee(.14,.16,.7,8),i);H.position.set(3.05,.56,P),t.add(H)}let o=new b(new ee(.06,.07,2,6),i);o.position.set(-1.1,1.12,-1),t.add(o);let c=new b(new Pt(.24,0),ne(3718648,.2,.1,{emissive:959977,emissiveIntensity:1.6}));c.position.set(-1.1,2.18,-1),t.add(c);let h=new b(new O(2.8,.16,1.35),n);h.position.set(4.55,.34,0),h.rotation.z=.08,h.castShadow=!0,t.add(h);let a=ne(14870768,.8,.05);for(let P of[-.95,.95]){let H=new b(new ee(.035,.035,3.2,5),a);H.rotation.z=Math.PI/2-.14,H.position.set(4.65,.82,P*.86),t.add(H)}let l=new we;l.position.set(7.6,5.1,0),l.rotation.y=Math.PI/2-.18,l.scale.setScalar(4.7);let d=new Re(.92,24,16);d.scale(1.65,.78,.92);let u=new b(d,ne(16708551,.6,.06));u.castShadow=!0,l.add(u);let p=ne(14251782,.42,.42),m=new b(new Re(.14,12,10),p);m.scale.set(.7,1,1),m.position.set(1.48,0,0),l.add(m),[-.52,.52].forEach(P=>{let H=new b(new Gt(.7,.06,10,24),p);H.rotation.y=Math.PI/2,H.scale.set(.92,.78,1),H.position.set(P,0,0),l.add(H)});let y=ne(889992,.56,.12);[-1,1].forEach(P=>{let H=new b(new O(.68,.08,.64),y);H.position.set(-.7,0,P*.88),H.rotation.x=P*.18,l.add(H);let N=new b(new O(.08,.09,.65),p);N.position.set(-.38,0,P*.88),N.rotation.x=P*.18,l.add(N)});let f=ne(7877903,.8,.06),_=ne(9584654,.72,.1),E=new b(new O(1.45,.44,.7),f);E.position.set(0,-1,0),E.castShadow=!0,l.add(E);let x=new b(new O(1.5,.07,.76),_);x.position.set(0,-.77,0),l.add(x);let w=new b(new O(1.36,.07,.58),_);w.position.set(0,-1.23,0),l.add(w);let v=ne(16707722,.2,.2,{emissive:16498468,emissiveIntensity:.9}),g=new b(new O(.04,.16,.44),v);g.position.set(.73,-.95,0),l.add(g),[-.42,0,.42].forEach(P=>{[-1,1].forEach(H=>{let N=new b(new O(.2,.14,.03),v);N.position.set(P,-.96,H*.355),l.add(N)})});let T=ne(13358561,.45,.2);[[-.44,-.28],[.44,-.28],[-.44,.28],[.44,.28]].forEach(([P,H])=>{let N=new b(new ee(.028,.028,.84,8),T);N.position.set(P,-.54,H),l.add(N)});let R=new b(new ee(.11,.14,.12,10),p);R.rotation.z=Math.PI/2,R.position.set(.76,-.92,0),l.add(R);let C=new b(new Re(.12,10,10),ne(16710083,.2,.1,{emissive:16498468,emissiveIntensity:2}));C.position.set(.84,-.92,0),l.add(C);let A=new we;A.position.set(-.82,-.96,0);let G=ne(16498468,.3,.6),M=new b(new Re(.08,8,8),p);A.add(M,new b(new O(.04,.74,.11),G),new b(new O(.04,.11,.74),G)),l.add(A),t.add(l),this.airshipMesh=l,this.airshipBaseY=5.1,this.airshipProp=A,this.airshipProps=null,t.traverse(P=>{P.isMesh&&this._registerHit(P,"airship")}),this.islandGroup.add(t)}_buildTentInteriorScene(){this.tentCtrl=Td({scene:this.scene,camera:this.camera,controls:this.controls,canvas:this.canvas,store:this.store,onOpenChest:()=>this.callbacks.onTentObjectClick&&this.callbacks.onTentObjectClick("chest"),onExit:()=>this.setMode("island")}),this.tentGroup=this.tentCtrl.tentGroup,this.tentFurnMeshes={},this.tentHitMeshes=[]}_buildLabels(){this.labelsContainer.innerHTML="",this.zoneLabels={},_i.forEach(e=>{let t=document.createElement("button");t.type="button",t.className="world-label",t.textContent=e.label,t.addEventListener("click",n=>{n.stopPropagation(),this.callbacks.onZoneInteract&&this.callbacks.onZoneInteract(e.id)}),this.labelsContainer.appendChild(t),this.zoneLabels[e.id]=t})}setMode(e){this.mode=e;let t=e==="tent";this.islandGroup.visible=!t,this.clouds.forEach(n=>n.visible=!t),this.festivalPoints&&(this.festivalPoints.visible=!t),this.stars&&(this.stars.visible=!t&&this.store.skyMode==="night"),this.labelsContainer.style.display=t?"none":"block",this.tentCtrl&&this.tentCtrl.setActive(t),t||(this._applyControlsMode(!1),this._updateCameraPose())}getTentFurnitureStatus(){return this.tentCtrl?this.tentCtrl.getBuiltInCatalogStatus():[]}placeTentFurniture(e,t=!1){this.tentCtrl&&(t?this.tentCtrl.placeCraftFurnitureInTent(e):this.tentCtrl.togglePlaceFurniture(e))}syncFromState(){let e=this.store.camp,t=Date.now(),n=this.store.getTentLevel?this.store.getTentLevel():1;if(this.tentExteriors&&[1,2,3,4].forEach(M=>{this.tentExteriors[M]&&(this.tentExteriors[M].visible=M===n)}),this.tentCtrl&&(this.tentCtrl.syncFromState(),this.tentCtrl.applyLevel(n)),this.zoneLabels&&this.zoneLabels.tent){let M={1:"\u26FA \u5E33\u7BF7\u5132\u7269\u7BB1",2:"\u26FA Lv.2 \u96D9\u5C64\u5927\u5E33\u7BF7",3:"\u{1FAB5} Lv.3 \u539F\u6728\u5C0F\u5C4B",4:"\u{1F3F0} Lv.4 \u77F3\u780C\u5B85\u90B8"},P=this.store.getTentAccumulatedIncome?this.store.getTentAccumulatedIncome(t):{coins:0},H=M[n]||"\u26FA \u5E33\u7BF7\u5132\u7269\u7BB1";this.zoneLabels.tent.textContent=P.coins>0?`${H} (\u{1F4B0}+${P.coins})`:H}this.kitchenGroup&&(this.kitchenGroup.visible=this.store.hasUpgrade("kitchen")),this.greenhouseGroup&&(this.greenhouseGroup.visible=this.store.hasGreenhouse()),this.secondFarmGroup&&(this.secondFarmGroup.visible=this.store.hasSecondFarm()),this.secondGreenhouseGroup&&(this.secondGreenhouseGroup.visible=this.store.hasGreenhouse2()),Object.entries(this.tentFurnMeshes).forEach(([M,P])=>{P&&(P.visible=e.placedFurniture.includes(M))}),this.plotMeshes.forEach(M=>{if(M.index>=12&&!this.store.hasSecondFarm())return;let P=this.store.isPlotUnlocked(M.index),H=e.plots[M.index];if(M.soil.material.color.setHex(P?H.watered?4927260:7029800:4937059),Fn(M.cropHolder),!P){let X=new b(new O(.1,.34,.1),ne(6583435));X.position.y=.17,M.cropHolder.add(X);return}if(!H||!H.cropId)return;let N=this.store.getPlotProgress(H,t),W=d0(H.cropId,N);M.cropHolder.add(W)});let i=this.store.hasUpgrade("pen_9")?2:this.store.hasUpgrade("pen_6")?1:0;this._applyPastureTier(i),this.pastureUpgradeGroup&&(this.pastureUpgradeGroup.visible=i>=1),this.pastureNurseryGroup&&(this.pastureNurseryGroup.visible=this.store.hasNursery());let r=this.store.hasSecondPen(),o=this.store.hasUpgrade("pen2_9")?2:this.store.hasUpgrade("pen2_6")?1:0;this._applySecondPastureTier(o),this.secondPastureGroup&&(this.secondPastureGroup.visible=r),this.secondPasturePathGroup&&(this.secondPasturePathGroup.visible=r),this.secondPastureUpgradeGroup&&(this.secondPastureUpgradeGroup.visible=o>=1),this.secondPastureNurseryGroup&&(this.secondPastureNurseryGroup.visible=this.store.hasNursery2()),Fn(this.eggsGroup),this.secondPastureEggsGroup&&Fn(this.secondPastureEggsGroup);let c=[],h=[];e.incubators.forEach(M=>{r&&this.secondPastureEggsGroup&&M.pen===2?h.push(M):c.push(M)});let a=(M,P)=>{let H=M.length;M.forEach((N,W)=>{let X=St[N.animalId],F=this.store.getEggProgress(N,t),k=new b(new bt(.16,0),ne(F.ready?16498468:X.bodyColor,.5));k.scale.set(.85,1.2,.85);let V=0,$=0;if(H===1)V=0,$=0;else if(H<=5){let de=W/H*Math.PI*2;V=Math.cos(de)*.25,$=Math.sin(de)*.25}else if(W===0)V=0,$=0;else if(W<=4){let de=(W-1)/Math.min(4,H-1)*Math.PI*2;V=Math.cos(de)*.24,$=Math.sin(de)*.24}else{let de=H-5,L=(W-5)/Math.max(1,de)*Math.PI*2+.4;V=Math.cos(L)*.44,$=Math.sin(L)*.44}k.position.set(V,.18,$),k.userData.wobble=F.ready?6:1.5,P.add(k)})};a(c,this.eggsGroup),this.secondPastureEggsGroup&&a(h,this.secondPastureEggsGroup);let l=new Map;(this.animalActors||[]).forEach(M=>{M&&M.uid&&l.set(M.uid,M)}),Fn(this.animalsGroup),this.secondPastureAnimalsGroup&&Fn(this.secondPastureAnimalsGroup),this.animalActors=[];let d=this.pastureBounds,u=this.secondPastureBounds||d,p=M=>[[M.maxX*.45,M.minZ*.45],[M.minX*.25,M.maxZ*.45],[M.maxX*.65,M.maxZ*.4],[M.minX*.6,M.maxZ*.35],[.2,-.15],[M.maxX*.72,-.1],[M.minX*.65,M.maxZ*.68],[.1,M.maxZ*.72],[M.maxX*.68,M.maxZ*.66]],m=p(d),y=p(u),f=0,_=0;e.animals.forEach((M,P)=>{let H=St[M.animalId],N=this.store.getAnimalProgress(M,t),W=this.store.getByproductProgress(M,t),X=h0(M.animalId,N.ready),F=r&&this.secondPastureAnimalsGroup&&M.pen===2,k=F?2:1,V=F?this.secondPastureAnimalsGroup:this.animalsGroup,$=F?u:d,de=F?y:m,L=F?_++:f++,[U,j]=de[L%de.length],ae=M.uid||`idx_${P}`,z=l.get(ae),ce=Math.max(.32,Math.min(.62,(H?.scale||.85)*(N.ready?.52:.36))),Y=U,Z=j,ie,me;if(z&&z.group===k)Y=ht.clamp(z.mesh.position.x,$.minX,$.maxX),Z=ht.clamp(z.mesh.position.z,$.minZ,$.maxZ),X.position.set(Y,z.mesh.position.y||.08,Z),X.rotation.y=z.mesh.rotation.y||0,ie=z.target?z.target.clone():new D(Y,.08,Z),me=typeof z.wait=="number"?z.wait:1.5;else{X.position.set(Y,.08,Z);let I=Y,ue=Z,te=$.maxX-$.minX,se=$.maxZ-$.minZ;for(let ge=0;ge<12;ge++){let Se=$.minX+Math.random()*te,Ae=$.minZ+Math.random()*se;if(!(Math.hypot(Se- -1.05,Ae- -.85)<.85+ce)&&Math.hypot(Se-Y,Ae-Z)>=.7){I=Se,ue=Ae;break}}X.rotation.y=Math.atan2(I-Y,ue-Z),ie=new D(I,.08,ue),me=2+Math.random()*2.5}let re=null;if(W?.ready?re=W.byproduct.icon:N.ready?re="\u2728":M.fedFav?re="\u{1F496}":M.fedCount===0&&(re="\u{1F955}"),re){let I=l0(re);I.position.set(0,1.15,0),X.add(I),X.userData.statusSprite=I}V.add(X),this.animalActors.push({uid:ae,mesh:X,animalId:M.animalId,radius:ce,bounds:$,group:k,nestCenter:[-1.05,-.85],target:ie,wait:me,gaitPhase:z?.gaitPhase??Math.random()*Math.PI*2,idleMode:z?.idleMode??(Math.random()<.6?"graze":"look"),idleTimer:z?.idleTimer??1.8+Math.random()*2.5})});let E=e.plots.filter(M=>this.store.isPlotUnlocked(M.index)&&M.cropId&&this.store.getPlotProgress(M,t).state==="ready").length,x=e.incubators.filter(M=>this.store.getEggProgress(M,t).ready).length,w=e.animals.filter(M=>this.store.getAnimalProgress(M,t).ready).length,v=e.animals.filter(M=>this.store.getByproductProgress(M,t)?.ready).length,g=this.store.hasSecondFarm()?this.store.hasGreenhouse()&&this.store.hasGreenhouse2()?"\u{1F33F} \u96D9\u5340\u6EAB\u5BA4\u8FB2\u7530":"\u{1F33E} \u96D9\u5340\u8FB2\u7530":this.store.hasGreenhouse()?"\u{1F33F} \u6EAB\u5BA4\u8FB2\u7530":"\u{1F331} \u6236\u5916\u8FB2\u5730";this.zoneLabels.farm&&(this.zoneLabels.farm.textContent=E>0?`${g} (\u2728${E}\u53EF\u6536)`:g);let T=this.store.hasSecondPen()?this.store.hasNursery()&&this.store.hasNursery2()?"\u{1F31F} \u96D9\u5340\u6046\u6EAB\u7267\u5834":"\u{1F3E1} \u96D9\u5340\u7267\u5834":this.store.hasNursery()?"\u{1F31F} \u6046\u6EAB\u7267\u5834":"\u{1F95A} \u5B75\u86CB\u8207\u7267\u5834";if(this.zoneLabels.animals){let M=x+w+v;this.zoneLabels.animals.textContent=M>0?`${T} (\u2728${M}\u5C31\u7DD2)`:T}let R=e.forestPlots||[],C=0;for(let M of this.forestMeshes){let P=R[M.index],H=this.store.isForestPlotUnlocked(M.index);if(M.soil.material.color.setHex(H?5978916:3879725),Fn(M.treeHolder),H&&P&&P.treeId){let N=this.store.getForestProgress(P,t);N.state==="ready"&&C++;let W=this._makeTreeById(P.treeId),X=N.state==="ready"?.62:.24+(N.pct||0)*.36;W.scale.setScalar(X),M.treeHolder.add(W)}}this.zoneLabels.forest&&(this.zoneLabels.forest.textContent=C>0?`\u{1F332} \u5CF6\u5DBC\u6797\u5834 (\u2728${C}\u53EF\u63A1)`:"\u{1F332} \u5CF6\u5DBC\u6797\u5834");let A=Array.isArray(e.placedDecors)?e.placedDecors:[],G=new Set(A.map(M=>M.uid));for(let[M,P]of this.placedDecorGroups.entries())G.has(M)||(Fn(P.group),this.islandGroup.remove(P.group),this.zoneHitMeshes=this.zoneHitMeshes.filter(H=>H.userData?.buildId!==M),this.placedDecorGroups.delete(M));for(let M of A){let P=this.placedDecorGroups.get(M.uid);if(!P||P.treeId!==M.treeId||P.furnId!==M.furnId){P&&(Fn(P.group),this.islandGroup.remove(P.group),this.zoneHitMeshes=this.zoneHitMeshes.filter(V=>V.userData?.buildId!==M.uid));let N=new we,W=M.furnId?qi(M.furnId):this._makeTreeById(M.treeId);W.position.set(0,0,0),N.add(W);let X=M.furnId?zs[M.furnId]?.radius||.95:1.05,F=M.furnId?1.8:2.8,k=new b(new ee(X*.92,X,F,10),new Ct({visible:!1}));k.position.y=F*.5,N.add(k),this._registerHit(k,null,{buildId:M.uid}),this.islandGroup.add(N),P={group:N,treeId:M.treeId||null,furnId:M.furnId||null,hitMesh:k,data:M},this.placedDecorGroups.set(M.uid,P)}else P.data=M}this.applyCampLayout()}_getPastureHw(e){let t=e===2?this._secondPastureTier>=0?this._secondPastureTier:0:this._pastureTier>=0?this._pastureTier:0;return([{w:4.8,d:4.2},{w:6.4,d:5.4},{w:8,d:6.6}][t]||{w:4.8,d:4.2}).w*.5}getBuildSpecs(){let e=this.merchantMeta||{x:-9.8,z:-10.5},t=this.firstPastureDefaultPos?this.firstPastureDefaultPos.x:-this._getPastureHw(1),n=this.secondPastureDefaultPos?this.secondPastureDefaultPos.x:this._getPastureHw(2),i={tent:{id:"tent",label:"\u26FA \u5E33\u7BF7",group:this.tentExtRoot,radius:2.15,defaultPos:{x:1.2,z:-11,rot:0},zoneId:"tent",visible:()=>!0},campfire:{id:"campfire",label:"\u{1F525} \u71DF\u706B\uFF06\u6599\u7406",group:this.campfireGroup,radius:1.85,defaultPos:{x:3.4,z:-7.2,rot:0},zoneId:"campfire",visible:()=>!0},merchant:{id:"merchant",label:"\u2693 \u78BC\u982D\u5546\u5E97",group:this.merchantGroup,radius:1.85,defaultPos:{x:e.x,z:e.z,rot:.45},zoneId:"merchant",visible:()=>!0},farm1:{id:"farm1",label:"\u{1F331} \u7B2C\u4E00\u8FB2\u7530",group:this.farmGroup,radius:2.35,pairGroup:"farm",snapStepX:4.8,snapStepZ:3.85,defaultPos:{x:-2.4,z:-1.8,rot:0},zoneId:"farm",visible:()=>!0},farm2:{id:"farm2",label:"\u{1F33E} \u7B2C\u4E8C\u8FB2\u7530",group:this.secondFarmGroup,radius:2.35,pairGroup:"farm",snapStepX:4.8,snapStepZ:3.85,defaultPos:{x:2.4,z:-1.8,rot:0},zoneId:null,visible:()=>!!this.store?.hasSecondFarm?.()},pasture1:{id:"pasture1",label:"\u{1F95A} \u7B2C\u4E00\u7267\u5834",group:this.firstPastureGroup,radius:2.55,pairGroup:"pasture",snapStepX:this._getPastureHw(1)+this._getPastureHw(2),snapStepZ:4.5,defaultPos:{x:t,z:5.2,rot:0},zoneId:"animals",visible:()=>!0},pasture2:{id:"pasture2",label:"\u{1F3E1} \u7B2C\u4E8C\u7267\u5834",group:this.secondPastureGroup,radius:2.55,pairGroup:"pasture",snapStepX:this._getPastureHw(1)+this._getPastureHw(2),snapStepZ:4.5,defaultPos:{x:n,z:5.2,rot:0},zoneId:null,visible:()=>!!this.store?.hasSecondPen?.()},forest:{id:"forest",label:"\u{1F332} \u5CF6\u5DBC\u6797\u5834",group:this.forestGroup,radius:2.35,defaultPos:{x:6.6,z:5.2,rot:0},zoneId:"forest",visible:()=>!0}};return(this.pineTrees||[]).forEach(r=>{i[r.id]={id:r.id,label:r.label,group:r.group,radius:1.05,pairGroup:"tree",snapStepX:2.25,snapStepZ:2.25,defaultPos:r.defaultPos,zoneId:null,isTree:!0,visible:()=>!this.store?.camp?.campLayout?.[r.id]?.removed}}),this.placedDecorGroups.forEach((r,o)=>{if(r.furnId){let c=Pn.find(a=>a.id===r.furnId),h=zs[r.furnId]?.radius||.95;i[o]={id:o,label:`${c?.icon||"\u{1FA91}"} ${c?.name||"\u81EA\u88FD\u5BB6\u5177"}`,group:r.group,radius:h,defaultPos:{x:r.data.x,z:r.data.z,rot:r.data.rot||0},zoneId:null,isPlacedDecor:!0,isPlacedFurn:!0,visible:()=>!0}}else{let c=Rt[r.treeId]?.name||"\u88DD\u98FE\u6A39",h=Rt[r.treeId]?.icon||"\u{1F332}";i[o]={id:o,label:`${h} ${c}`,group:r.group,radius:1.05,pairGroup:"tree",snapStepX:2.25,snapStepZ:2.25,defaultPos:{x:r.data.x,z:r.data.z,rot:r.data.rot||0},zoneId:null,isPlacedDecor:!0,visible:()=>!0}}}),i}getBuildLayoutOccupiedPads(){let e=this.getBuildSpecs(),t=this.store?.camp?.campLayout||{},n=[];return Object.values(e).forEach(i=>{if(!i.visible())return;let r=i.isPlacedDecor?null:t[i.id],o=r&&Number.isFinite(Number(r.x))?Number(r.x):i.group?i.group.position.x:i.defaultPos.x,c=r&&Number.isFinite(Number(r.z))?Number(r.z):i.group?i.group.position.z:i.defaultPos.z,h=i.radius+.45;n.push({x:o,z:c,rx:h,rz:h})}),n}applyCampLayout(){let e=this.getBuildSpecs(),t=this.store?.camp?.campLayout||{};if(Object.values(e).forEach(n=>{if(!n.group)return;let i=n.isPlacedDecor?null:t[n.id];if(n.isTree&&(n.group.visible=!(i&&i.removed),!n.group.visible))return;let r=i&&Number.isFinite(Number(i.x))?Number(i.x):n.defaultPos.x,o=i&&Number.isFinite(Number(i.z))?Number(i.z):n.defaultPos.z,c=i&&Number.isFinite(Number(i.rot))?Number(i.rot):n.defaultPos.rot,h=this.getGrassHeight?this.getGrassHeight(r,o):0;if(n.group.position.set(r,h,o),n.group.rotation.y=c,n.zoneId){let a=_i.find(l=>l.id===n.zoneId);a&&a.pos.set(r,h,o)}n.id==="campfire"&&this.fireLight&&this.fireLight.position.set(r,h+1.2,o)}),this.buildSelectedId&&this._updateBuildHighlight(),this.activeFestival&&this.mode!=="build"){let n=JSON.stringify(t);this._lastFestLayoutSig!==n&&(this._lastFestLayoutSig=n,this._rebuildFestivalScenery())}}setBuildMode(e){this.mode==="tent"&&e||(this.mode=e?"build":"island",this.buildDragging=!1,this.buildDragLastValid=null,this.controls&&(this.controls.enabled=!0),this.labelsContainer&&(this.labelsContainer.style.display=e?"none":"block"),this.selectBuildItem(null),e||this._rebuildFestivalScenery())}selectBuildItem(e){let t=this.getBuildSpecs(),n=e&&t[e]&&t[e].visible()?t[e]:null;if(this.buildSelectedId=n?n.id:null,this._updateBuildHighlight(),this.callbacks.onBuildSelect){let i=n&&n.group?(Math.round((Number(n.group.rotation.y)||0)*180/Math.PI)%360+360)%360:0;this.callbacks.onBuildSelect(n?{id:n.id,label:n.label,isTree:!!n.isTree,isPlacedDecor:!!n.isPlacedDecor,isPlacedFurn:!!n.isPlacedFurn,rotDeg:i}:null)}}setSelectedBuildRotationDeg(e,t=!0){if(!this.buildSelectedId)return 0;let i=this.getBuildSpecs()[this.buildSelectedId];if(!i||!i.group)return 0;let r=(Math.round(Number(e)||0)%360+360)%360;return i.group.rotation.y=r*(Math.PI/180),t&&this.saveCurrentCampLayout(),r}rotateSelectedBuildItem(){if(!this.buildSelectedId)return 0;let t=this.getBuildSpecs()[this.buildSelectedId];if(!t||!t.group)return 0;let n=Math.round((Number(t.group.rotation.y)||0)*180/Math.PI);return this.setSelectedBuildRotationDeg(n+15,!0)}removeSelectedBuildItem(){if(!this.buildSelectedId)return;let t=this.getBuildSpecs()[this.buildSelectedId];!t||!t.isTree&&!t.isPlacedDecor||!t.group||(t.isTree?(t.group.visible=!1,this.saveCurrentCampLayout(t.id),this.store.chopNativePine()):t.isPlacedDecor&&(this.store.chopDecorTree(t.id),this.syncFromState()),this.selectBuildItem(null))}storeSelectedBuildItem(){if(!this.buildSelectedId)return;let t=this.getBuildSpecs()[this.buildSelectedId];!t||!t.isPlacedDecor||(this.store.storeDecorTree(t.id),this.syncFromState(),this.selectBuildItem(null))}placeDecorItemFromCatalog(e){let t=this.getBuildSpecs(),n=this.airshipDockMeta||{x:-7.1,z:-12.1},i=zs[e]?.radius||1.05,r=(l,d)=>{let u=Math.atan2(d,l),p=this._islandScaleFn?this._islandScaleFn(u):1,m=Math.max(4,14.2*p-i*.45);if(Math.hypot(l,d)>m||Math.hypot(l-n.x,d-n.z)<i+2.4)return!1;for(let y of Object.values(t)){if(!y.visible()||!y.group)continue;let f=(i+y.radius)*.88;if(Math.hypot(l-y.group.position.x,d-y.group.position.z)<f)return!1}return!0},o=0,c=0,h=r(0,0);if(!h)e:for(let l=1.6;l<=12;l+=1.2){let d=Math.max(8,Math.round(2*Math.PI*l/1.4));for(let u=0;u<d;u++){let p=u/d*Math.PI*2,m=Math.round(Math.cos(p)*l*100)/100,y=Math.round(Math.sin(p)*l*100)/100;if(r(m,y)){o=m,c=y,h=!0;break e}}}if(!h)return this.store.toast("\u26A0\uFE0F \u5CF6\u4E0A\u66AB\u7121\u7A7A\u4F4D\u53EF\u653E\u7F6E\u64FA\u8A2D"),null;let a=this.store.placeDecorTree(e,o,c,0);return!a||!a.uid?null:(this.syncFromState(),this.selectBuildItem(a.uid),a.uid)}resetCampLayout(){this.store.resetCampLayout(),this.applyCampLayout(),this.selectBuildItem(null),this._rebuildFestivalScenery(),this.store.toast("\u21BA \u5DF2\u6062\u5FA9\u9810\u8A2D\u71DF\u5730\u914D\u7F6E")}_applyBuildSnap(e,t,n){let i=this.getBuildSpecs(),r=t,o=n,c=null;if(e.pairGroup){let h=1.05;for(let a of Object.values(i)){if(a.id===e.id||!a.visible()||!a.group||a.pairGroup!==e.pairGroup)continue;let l=a.group.position.x,d=a.group.position.z,u=e.snapStepX||e.radius+a.radius,p=e.snapStepZ||e.radius+a.radius;if(Math.hypot(t-l,n-d)>Math.max(u,p)+1.6)continue;let m=a.group.rotation.y,y=Math.cos(m),f=Math.sin(m),_=[[l+u*y,d-u*f],[l-u*y,d+u*f],[l+p*f,d+p*y],[l-p*f,d-p*y]];for(let[E,x]of _){let w=Math.hypot(t-E,n-x);w<h&&(h=w,r=E,o=x,c=m)}}}if(c===null)for(let h of Object.values(i))h.id===e.id||!h.visible()||!h.group||e.pairGroup&&h.pairGroup!==e.pairGroup||!e.pairGroup&&Math.hypot(t-h.group.position.x,n-h.group.position.z)>6.5||(Math.abs(r-h.group.position.x)<.32&&(r=h.group.position.x),Math.abs(o-h.group.position.z)<.32&&(o=h.group.position.z));return{x:r,z:o,snappedRot:c}}isBuildSpotValid(e,t,n){let i=this.getBuildSpecs(),r=i[e];if(!r)return!1;let o=Math.atan2(n,t),c=this._islandScaleFn?this._islandScaleFn(o):1,h=Math.max(4,14.2*c-r.radius*.45);if(Math.hypot(t,n)>h)return!1;for(let l of Object.values(i)){if(l.id===e||!l.visible()||!l.group)continue;let d=r.pairGroup&&l.pairGroup===r.pairGroup?.78:.88,u=(r.radius+l.radius)*d;if(Math.hypot(t-l.group.position.x,n-l.group.position.z)<u)return!1}let a=this.airshipDockMeta||{x:-7.1,z:-12.1};return!(Math.hypot(t-a.x,n-a.z)<r.radius+2.4)}saveCurrentCampLayout(e=null){let t=this.getBuildSpecs(),n=this.store?.camp?.campLayout||{},i={};Object.values(t).forEach(r=>{if(!r.group)return;let o=Math.round(r.group.position.x*100)/100,c=Math.round(r.group.position.z*100)/100,h=Math.round(r.group.rotation.y*1e3)/1e3;if(r.isPlacedDecor){this.store.updateDecorTreeTransform(r.id,o,c,h);return}let a=r.isTree&&(r.id===e||!r.group.visible||!!(n[r.id]?.removed&&!r.group.visible));i[r.id]={x:o,z:c,rot:h,...a?{removed:!0}:{}}}),this.store.saveCampLayout(i)}_updateBuildHighlight(e=!0){if(!this.buildHighlightMesh){let n=new Mr(.88,1,36);n.rotateX(-Math.PI/2);let i=new Ct({color:3003583,side:Cn,transparent:!0,opacity:.9});this.buildHighlightMesh=new b(n,i),this.buildHighlightMesh.visible=!1,this.islandGroup.add(this.buildHighlightMesh)}if(this.mode!=="build"||!this.buildSelectedId){this.buildHighlightMesh.visible=!1;return}let t=this.getBuildSpecs()[this.buildSelectedId];if(!t||!t.group){this.buildHighlightMesh.visible=!1;return}this.buildHighlightMesh.visible=!0,this.buildHighlightMesh.position.set(t.group.position.x,t.group.position.y+.14,t.group.position.z),this.buildHighlightMesh.scale.setScalar(t.radius),this.buildHighlightMesh.material.color.setHex(e?3003583:15680580)}_rebuildFestivalScenery(){this.activeFestival&&(this._attachedSnowHolders&&this._attachedSnowHolders.length&&(this._attachedSnowHolders.forEach(e=>{Fn(e),e.parent&&e.parent.remove(e)}),this._attachedSnowHolders=[]),this.festivalGroup&&(Fn(this.festivalGroup),this.islandGroup.remove(this.festivalGroup),this.festivalGroup=null),this.festivalPoints&&(this.scene.remove(this.festivalPoints),this.festivalPoints.geometry&&this.festivalPoints.geometry.dispose(),this.festivalPoints.material&&this.festivalPoints.material.dispose(),this.festivalPoints=null),this.festivalSkyLanterns&&this.festivalSkyLanterns.length&&this.festivalSkyLanterns.forEach(e=>{e.parent&&e.parent.remove(e)}),this.festivalSkyLanterns=[],this._buildFestivalScenery())}_bindEvents(){window.addEventListener("resize",()=>this._updateCameraPose());let e=0,t=0,n=null,i=new D;this.canvas.addEventListener("pointercancel",r=>{n===r.pointerId&&(n=null)}),this.canvas.addEventListener("pointerdown",r=>{if(n=r.pointerId,e=r.clientX,t=r.clientY,this.mode!=="build")return;let o=this.canvas.getBoundingClientRect();this.pointer.x=(r.clientX-o.left)/o.width*2-1,this.pointer.y=-((r.clientY-o.top)/o.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);let h=this.raycaster.intersectObjects(this.zoneHitMeshes,!1).find(a=>a.object.userData.buildId)?.object.userData.buildId||null;if(h){this.buildSelectedId!==h&&this.selectBuildItem(h);let a=this.getBuildSpecs()[h];a&&a.group&&(this.buildDragging=!0,this.buildDragLastValid={x:a.group.position.x,z:a.group.position.z},this.controls&&(this.controls.enabled=!1))}}),this.canvas.addEventListener("pointermove",r=>{if(this.mode!=="build"||!this.buildDragging||!this.buildSelectedId)return;let o=this.canvas.getBoundingClientRect();if(this.pointer.x=(r.clientX-o.left)/o.width*2-1,this.pointer.y=-((r.clientY-o.top)/o.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),!this.raycaster.ray.intersectPlane(this.buildGroundPlane,i))return;let c=this.getBuildSpecs()[this.buildSelectedId];if(!c||!c.group)return;let h=Math.atan2(i.z,i.x),a=this._islandScaleFn?this._islandScaleFn(h):1,l=Math.max(4,14.2*a-c.radius*.45),d=Math.hypot(i.x,i.z),u=d>l?i.x/d*l:i.x,p=d>l?i.z/d*l:i.z,m=this._applyBuildSnap(c,u,p),y=m.x,f=m.z,_=this.getGrassHeight?this.getGrassHeight(y,f):0;if(c.group.position.set(y,_,f),m.snappedRot!==null&&Math.abs(c.group.rotation.y-m.snappedRot)>.001&&(c.group.rotation.y=m.snappedRot,this.callbacks.onBuildSelect)){let x=(Math.round((m.snappedRot||0)*180/Math.PI)%360+360)%360;this.callbacks.onBuildSelect({id:c.id,label:c.label,isTree:!!c.isTree,rotDeg:x})}if(c.zoneId){let x=_i.find(w=>w.id===c.zoneId);x&&x.pos.set(y,_,f)}c.id==="campfire"&&this.fireLight&&this.fireLight.position.set(y,_+1.2,f);let E=this.isBuildSpotValid(c.id,y,f);this._updateBuildHighlight(E)}),this.canvas.addEventListener("pointerup",r=>{if(n!==r.pointerId)return;if(n=null,this.mode==="build"){if(this.buildDragging&&this.buildSelectedId){let h=this.getBuildSpecs()[this.buildSelectedId];if(this.buildDragging=!1,this.controls&&(this.controls.enabled=!0),h&&h.group){if(!this.isBuildSpotValid(h.id,h.group.position.x,h.group.position.z)&&this.buildDragLastValid){let l=this.buildDragLastValid.x,d=this.buildDragLastValid.z,u=this.getGrassHeight?this.getGrassHeight(l,d):0;if(h.group.position.set(l,u,d),h.zoneId){let p=_i.find(m=>m.id===h.zoneId);p&&p.pos.set(l,u,d)}h.id==="campfire"&&this.fireLight&&this.fireLight.position.set(l,u+1.2,d),this.store.toast("\u26A0\uFE0F \u6B64\u8655\u8207\u5176\u4ED6\u8A2D\u65BD\u6216\u908A\u754C\u91CD\u758A")}else this.saveCurrentCampLayout();this._updateBuildHighlight(!0)}this.buildDragLastValid=null;return}if(Math.hypot(r.clientX-e,r.clientY-t)<=8){let h=this.canvas.getBoundingClientRect();this.pointer.x=(r.clientX-h.left)/h.width*2-1,this.pointer.y=-((r.clientY-h.top)/h.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);let l=this.raycaster.intersectObjects(this.zoneHitMeshes,!1).find(d=>d.object.userData.buildId)?.object.userData.buildId||null;this.selectBuildItem(l)}return}if(Math.hypot(r.clientX-e,r.clientY-t)>8)return;let o=this.canvas.getBoundingClientRect();if(this.pointer.x=(r.clientX-o.left)/o.width*2-1,this.pointer.y=-((r.clientY-o.top)/o.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),this.mode==="tent"){let h=this.raycaster.intersectObjects(this.tentHitMeshes,!0);h.length>0&&h[0].object.userData.tentObj&&this.callbacks.onTentObjectClick&&this.callbacks.onTentObjectClick(h[0].object.userData.tentObj);return}let c=this.raycaster.intersectObjects(this.zoneHitMeshes,!1);c.length>0&&c[0].object.userData.zoneId&&this.callbacks.onZoneInteract&&this.callbacks.onZoneInteract(c[0].object.userData.zoneId)})}_updateAnimations(e){if(this.mode==="tent")return;if(this.flameParts.forEach((n,i)=>{let r=.86+Math.sin(this.elapsed*(8.5+i*2.4)+i*1.3)*.18,o=.94+Math.cos(this.elapsed*(6+i*1.9)+i)*.08;n.scale.set(o,r,o),n.rotation.x=Math.sin(this.elapsed*(4.5+i)+i)*.09}),this.flameSparks&&this.flameSparks.forEach(n=>{let i=(this.elapsed*.9+n.userData.phase)%1.4;n.position.y=.45+i*.95,n.position.x=n.userData.baseX+Math.sin(this.elapsed*5+n.userData.phase)*.08,n.position.z=n.userData.baseZ+Math.cos(this.elapsed*4.5+n.userData.phase)*.08;let r=Math.max(.05,1-i/1.4);n.scale.setScalar(r)}),$e.water&&($e.water.offset.y+=e*.85),this.swayingFlora&&this.swayingFlora.forEach(n=>{n.group.rotation.z=Math.sin(this.elapsed*2.1+n.phase)*n.amp,n.group.rotation.x=Math.cos(this.elapsed*1.6+n.phase*.7)*(n.amp*.65)}),this.distantIslands&&this.distantIslands.forEach(n=>{n.position.y=n.userData.baseY+Math.sin(this.elapsed*.75+n.userData.phase)*.35}),this.distantSpinners&&this.distantSpinners.forEach(n=>{n.mesh.rotation.y+=e*n.speed}),this.festivalPoints&&this.festivalPoints.geometry){let n=this.festivalPoints.geometry.getAttribute("position"),{mode:i,speeds:r,count:o}=this.festivalPoints.userData;for(let c=0;c<o;c++){let h=n.getX(c),a=n.getY(c),l=r[c]||1;i==="rise"?(a+=e*l,a>14&&(a=-1)):(a-=e*l,a<-2&&(a=16)),h+=Math.sin(this.elapsed*.9+c*.7)*e*.25,n.setXY(c,h,a)}n.needsUpdate=!0}if(this.festivalSkyLanterns&&this.festivalSkyLanterns.length&&this.festivalSkyLanterns.forEach(n=>{n.position.y+=e*n.userData.speed,n.position.x=n.userData.baseX+Math.sin(this.elapsed*.7+n.userData.phase)*.45,n.position.y>16&&(n.position.y=.5)}),this.airshipMesh){let n=this.airshipBaseY||2.6;this.airshipMesh.position.y=n+Math.sin(this.elapsed*1.35)*.14,this.airshipMesh.rotation.z=Math.sin(this.elapsed*.85)*.025,this.airshipMesh.rotation.x=Math.cos(this.elapsed*1.05)*.018}this.airshipProps&&this.airshipProps.length?this.airshipProps.forEach(n=>{n.rotation.x+=e*12}):this.airshipProp&&(this.airshipProp.rotation.x+=e*11),this.fireLight.intensity=2.3+Math.sin(this.elapsed*11)*.45,this.crystals.forEach((n,i)=>{n.rotation.y+=e*(.4+i%2*.2)}),this.clouds.forEach(n=>{n.userData.angle+=n.userData.speed*e,n.position.x=Math.cos(n.userData.angle)*n.userData.dist,n.position.z=Math.sin(n.userData.angle)*n.userData.dist}),this.eggsGroup.children.forEach((n,i)=>{n.rotation.z=Math.sin(this.elapsed*(n.userData.wobble||1.5)+i)*.16}),this.secondPastureEggsGroup&&this.secondPastureEggsGroup.children.forEach((n,i)=>{n.rotation.z=Math.sin(this.elapsed*(n.userData.wobble||1.5)+i)*.16});let t=this.pastureBounds||{minX:-1.62,maxX:1.62,minZ:-1.36,maxZ:1.36};this.animalActors.forEach((n,i)=>{let r=n.bounds||t,o=r.maxX-r.minX,c=r.maxZ-r.minZ;if(n.wait-=e,n.wait<=0){let v=n.mesh.position.x,g=n.mesh.position.z;for(let T=0;T<14;T++){let R=r.minX+Math.random()*o,C=r.minZ+Math.random()*c;if(n.nestCenter&&Math.hypot(R-n.nestCenter[0],C-n.nestCenter[1])<.85+n.radius)continue;let A=!0;for(let G=0;G<this.animalActors.length;G++){if(G===i)continue;let M=this.animalActors[G];if(M.group!==n.group)continue;let P=n.radius+M.radius+.22;if(Math.hypot(R-M.mesh.position.x,C-M.mesh.position.z)<P||Math.hypot(R-M.target.x,C-M.target.z)<P){A=!1;break}}if(A){v=R,g=C;break}}n.target.set(v,.08,g),n.wait=2.4+Math.random()*3.2}let h=n.target.x-n.mesh.position.x,a=n.target.z-n.mesh.position.z,l=Math.hypot(h,a),{headGroup:d,tail:u,statusSprite:p,legs:m,wings:y,headBaseY:f,headBaseZ:_}=n.mesh.userData,E=n.animalId,x=E==="chicken"||E==="duck",w=Math.min(1,e*8);if(l>.12){let v=E==="cow"?.5:E==="duck"?.56:E==="sheep"?.6:E==="chicken"?.64:.7,g=E==="cow"?5.2:E==="duck"?7.2:E==="sheep"?6.6:E==="chicken"?8.8:7.8,T=Math.min(l,e*v);n.mesh.position.x+=h/l*T,n.mesh.position.z+=a/l*T;let C=Math.atan2(h,a)-n.mesh.rotation.y;for(;C>Math.PI;)C-=Math.PI*2;for(;C<-Math.PI;)C+=Math.PI*2;n.mesh.rotation.y+=C*w,n.gaitPhase=(n.gaitPhase||0)+e*g;let A=n.gaitPhase,G=Math.abs(Math.sin(A))*(E==="cow"?.012:E==="duck"?.016:.014);if(n.mesh.position.y=.08+G,x){let M=E==="duck"?.42:.48;m?.l&&(m.l.rotation.x=Math.sin(A)*M),m?.r&&(m.r.rotation.x=Math.sin(A+Math.PI)*M);let P=Math.sin(A)*(E==="duck"?.12:.045);if(n.mesh.rotation.z+=(P-n.mesh.rotation.z)*w,y?.length)for(let H of y)H.mesh.rotation.z=H.baseZ+H.side*Math.sin(A)*(E==="duck"?.08:.04);if(d){if(E==="chicken"){let H=Math.sin(A*2);d.position.z=(_||.15)+H*.032,d.position.y=(f||.42)+Math.abs(Math.cos(A))*.012,d.rotation.x+=(H*.12-d.rotation.x)*w}else d.position.z=_||.15,d.position.y=f||.42,d.rotation.x+=(Math.sin(A*2)*.06-d.rotation.x)*w;d.rotation.y+=(0-d.rotation.y)*w}}else{let M=E==="cow"?.34:E==="sheep"?.4:.44,P=A,H=E==="cow"?A+Math.PI*.5:A,N=A+Math.PI,W=E==="cow"?A+Math.PI*1.5:A+Math.PI;m?.fl&&(m.fl.rotation.x=Math.sin(P)*M),m?.br&&(m.br.rotation.x=Math.sin(H)*M),m?.fr&&(m.fr.rotation.x=Math.sin(N)*M),m?.bl&&(m.bl.rotation.x=Math.sin(W)*M);let X=Math.sin(A)*(E==="cow"?.035:.045);if(n.mesh.rotation.z+=(X-n.mesh.rotation.z)*w,d){d.position.z=_||.26,d.position.y=f||.44;let F=.06+Math.sin(A*2)*(E==="cow"?.055:.075);d.rotation.x+=(F-d.rotation.x)*w,d.rotation.y+=(Math.sin(A)*.04-d.rotation.y)*w}}}else{if(n.mesh.position.y+=(.08-n.mesh.position.y)*w,n.mesh.rotation.z+=(0-n.mesh.rotation.z)*w,m)for(let g of Object.values(m))g.rotation.x+=(0-g.rotation.x)*w;if(y?.length)for(let g of y)g.mesh.rotation.z+=(g.baseZ-g.mesh.rotation.z)*w;n.idleTimer=(n.idleTimer??2.2)-e,n.idleTimer<=0&&(n.idleMode=n.idleMode==="graze"?"look":"graze",n.idleTimer=n.idleMode==="graze"?2.6+Math.random()*2.8:1.6+Math.random()*2);let v=this.elapsed*2.4+i*1.7;if(d){d.position.z+=((_??d.position.z)-d.position.z)*w,d.position.y+=((f??d.position.y)-d.position.y)*w;let g=0,T=0;n.idleMode==="graze"?x?(g=Math.sin(v*2.8)>-.2?.62+Math.max(0,Math.sin(v*7.5))*.34:.18,T=Math.sin(v*.9)*.24):E==="pig"?(g=.56+Math.sin(v*3.8)*.14,T=Math.sin(v*2.7)*.22):(g=.68+Math.sin(v*3.6)*.08,T=Math.sin(v*.75)*.22):(g=.04+Math.sin(v*.9)*.06,T=Math.sin(v*.65)*.36),d.rotation.x+=(g-d.rotation.x)*Math.min(1,e*5.5),d.rotation.y+=(T-d.rotation.y)*Math.min(1,e*4.5)}}u&&(E==="cow"||E==="sheep"||E==="pig"?u.rotation.z=Math.sin(this.elapsed*(l>.12?6.5:4.2)+i*2.1)*.32:x&&(u.rotation.x=Math.sin(this.elapsed*4+i)*(l>.12?.12:.05))),p&&(p.position.y=1.15+Math.sin(this.elapsed*3.4+i)*.06)});for(let n=0;n<this.animalActors.length;n++)for(let i=n+1;i<this.animalActors.length;i++){let r=this.animalActors[n],o=this.animalActors[i];if(r.group!==o.group)continue;let c=o.mesh.position.x-r.mesh.position.x,h=o.mesh.position.z-r.mesh.position.z,a=Math.hypot(c,h),l=r.radius+o.radius+.16;if(a<l){a<.001&&(c=1,h=0,a=1);let d=(l-a)*.5,u=c/a,p=h/a;r.mesh.position.x-=u*d,r.mesh.position.z-=p*d,o.mesh.position.x+=u*d,o.mesh.position.z+=p*d,(Math.hypot(r.target.x-o.mesh.position.x,r.target.z-o.mesh.position.z)<l||Math.hypot(r.target.x-r.mesh.position.x,r.target.z-r.mesh.position.z)<.35)&&(r.target.set(r.mesh.position.x,.08,r.mesh.position.z),r.wait=Math.max(r.wait,1.2+Math.random()*1.5)),(Math.hypot(o.target.x-r.mesh.position.x,o.target.z-r.mesh.position.z)<l||Math.hypot(o.target.x-o.mesh.position.x,o.target.z-o.mesh.position.z)<.35)&&(o.target.set(o.mesh.position.x,.08,o.mesh.position.z),o.wait=Math.max(o.wait,1.2+Math.random()*1.5))}}this.animalActors.forEach(n=>{let i=n.bounds||t;if(n.mesh.position.x=ht.clamp(n.mesh.position.x,i.minX,i.maxX),n.mesh.position.z=ht.clamp(n.mesh.position.z,i.minZ,i.maxZ),n.nestCenter){let r=n.mesh.position.x-n.nestCenter[0],o=n.mesh.position.z-n.nestCenter[1],c=Math.hypot(r,o),h=.8+n.radius;c<h&&c>.001&&(n.mesh.position.x=n.nestCenter[0]+r/c*h,n.mesh.position.z=n.nestCenter[1]+o/c*h)}n.target.x=ht.clamp(n.target.x,i.minX,i.maxX),n.target.z=ht.clamp(n.target.z,i.minZ,i.maxZ)})}_updateLabelPositions(){if(this.mode!=="island")return;let e=this._viewportW||window.innerWidth,t=this._viewportH||window.innerHeight,n=this._labelTmpVec||(this._labelTmpVec=new D),i=this._labelCache||(this._labelCache=new Map);_i.forEach(r=>{let o=this.zoneLabels[r.id];if(!o)return;n.set(r.pos.x,r.labelY??2.2,r.pos.z).project(this.camera);let c=n.z>1,h=i.get(r.id);if(c)(!h||!h.hidden)&&(o.style.opacity="0",o.style.pointerEvents="none",i.set(r.id,{hidden:!0,x:-9999,y:-9999}));else{let a=Math.round((n.x*.5+.5)*e*2)*.5,l=Math.round((-n.y*.5+.5)*t*2)*.5;(!h||h.hidden)&&(o.style.opacity="1",o.style.pointerEvents="auto"),(!h||h.hidden||Math.abs(a-h.x)>=.5||Math.abs(l-h.y)>=.5)&&(o.style.transform=`translate(-50%, -50%) translate(${a}px, ${l}px)`,i.set(r.id,{hidden:!1,x:a,y:l}))}})}_animate(){requestAnimationFrame(()=>this._animate());let e=this.clock.getDelta();if(this._contextLost||document.visibilityState==="hidden")return;let t=performance.now();this._accumDt=Math.min(.1,(this._accumDt||0)+e);let n=!!document.querySelector(".modal-backdrop.active"),i=0;if(n?i=100:this._isTouch&&(i=t-(this._lastCamInteractAt||0)<400||this.buildDragging?22:33),i>0&&t-(this._lastRenderAt||0)<i)return;this._lastRenderAt=t;let r=Math.min(.06,this._accumDt);if(this._accumDt=0,this.elapsed+=r,this._updateAnimations(r),this.tentCtrl&&this.tentCtrl.update(r,this.elapsed),this.controls){if(this.mode!=="tent"){let c=this.controls.target.x,h=this.controls.target.z,a=ht.clamp(c,-11,11),l=ht.clamp(h,-11,11);(a!==c||l!==h)&&(this.camera.position.x+=a-c,this.camera.position.z+=l-h,this.controls.target.x=a,this.controls.target.z=l),this.controls.target.y!==0&&(this.camera.position.y-=this.controls.target.y,this.controls.target.y=0)}this.controls.update()}n||(this._shadowFrameCounter=(this._shadowFrameCounter||0)+1,this._shadowFrameCounter%3===0&&(this.renderer.shadowMap.needsUpdate=!0));let o=this.mode==="tent";for(let c=0;c<this.scene.children.length;c++){let h=this.scene.children[c];h.isPoints&&(h.visible=!o&&(h!==this.stars||this.store?.skyMode==="night"))}if(this.festivalSkyLanterns&&this.festivalSkyLanterns.length)for(let c of this.festivalSkyLanterns)c.visible=!o;this.renderer.render(this.scene,this.camera),this._updateLabelPositions()}};var aa={egg_chicken:`<svg viewBox="0 0 48 48" fill="none">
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
  </svg>`};function u0(s){return`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="43" rx="12" ry="2.5" fill="#000" opacity="0.22"/>
    <rect x="9" y="8" width="30" height="34" rx="5" fill="#e7cfa8" stroke="#78350f" stroke-width="2"/>
    <path d="M9 14 H39" stroke="#92400e" stroke-width="1.6"/>
    <rect x="12" y="17" width="24" height="21" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
    <g transform="translate(12 16) scale(0.5)">${s.replace(/<svg[^>]*>|<\/svg>/g,"").replace(/id="ic_/g,'id="seed_ic_').replace(/url\(#ic_/g,"url(#seed_ic_")}</g>
    <circle cx="36" cy="37" r="6.5" fill="#22c55e" stroke="#14532d" stroke-width="1.6"/>
    <path d="M36 40 V34 M36 36 Q39 33 40 35" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`}function yt(s,e="\u{1F4E6}",t=""){let n=t?`rpg-svg-icon sz-${t}`:"rpg-svg-icon";if(aa[s])return`<span class="${n}">${aa[s]}</span>`;if(s.startsWith("seed_")){let i="crop_"+s.slice(5);if(aa[i])return`<span class="${n}">${u0(aa[i])}</span>`}return`<span class="rpg-emoji-fallback">${e}</span>`}var _e=s=>document.getElementById(s),he=new ia,ct=null,Jt=null,Mi="buy";var Ws="campfire",Ji=null;function ii(s){let e=_e("toast");e&&(e.textContent=s,e.classList.add("show"),clearTimeout(ii._t),ii._t=setTimeout(()=>e.classList.remove("show"),2600))}he.onToast(ii);function Sd(){_e("hudCoins").textContent=he.coins.toLocaleString(),_e("hudName").textContent=he.nickname||"\u6C42\u751F\u5192\u96AA\u8005";let s=Object.values(he.camp.bag).reduce((c,h)=>c+(Number(h)||0),0);_e("hudBagCount").textContent=String(s);let e=_e("hudFriendBadge");if(e){let c=Number(he.unreadSocial||0);e.textContent=c>9?"9+":String(c),e.style.display=c>0?"inline-block":"none"}let t=_e("hudRadarCount");if(t){let c=Number(he.onlineCount||0);t.textContent=c>0?`${c}\u4EBA`:"\u5728\u7DDA"}let n=new Date,i=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,r=_e("btnDailyClaim");if(r){let c=he.lastClaimDate===i;r.textContent=c?"\u2705 \u5DF2\u7C3D\u5230":"\u{1FA82} \u7C3D\u5230 +100",r.className=`hud-mini-btn ${c?"done":"ready"}`}let o=_e("btnReliefClaim");if(o){let c=he.coins<50;o.textContent=c?"\u{1F6DF} \u9818\u6551\u6FDF +100":"\u{1F6DF} \u6551\u6FDF\u91D1",o.className=`hud-mini-btn ${c?"relief-ready":"done"}`}}function bi(){let s=!!Ji;ca();let e=_e("feedPromptBackdrop"),t=_e("feedPromptBody");e&&e.classList.contains("active")&&typeof window.__lockCampNewPage=="function"&&window.__lockCampNewPage(320),e&&e.classList.remove("active"),t&&(t.innerHTML=""),s&&si()}function Ti(){let s=_e("modalBackdrop")?.classList.contains("active");bi(),Jt=null,_e("modalBackdrop").classList.remove("active"),_e("modalBody").innerHTML="",ca(),s&&typeof window.__lockCampNewPage=="function"&&window.__lockCampNewPage(320)}var Ad=0;function Vn(s,e,t){let n=_e("modalBackdrop")?.classList.contains("active"),i=Jt?.type;Ad=Date.now(),Jt={type:s,title:e,renderFn:t},_e("modalTitle").textContent=typeof e=="function"?e():e,_e("modalBackdrop").classList.add("active"),(!n||i!==s)&&typeof window.__lockCampNewPage=="function"&&window.__lockCampNewPage(420),t()}function si(){Jt&&typeof Jt.renderFn=="function"&&(typeof Jt.title=="function"&&(_e("modalTitle").textContent=Jt.title()),Jt.renderFn())}var Tr="sweet_potato";function p0(){Vn("farm",()=>he.hasSecondFarm()?`${he.hasGreenhouse()&&he.hasGreenhouse2()?"\u{1F33F} \u96D9\u5340\u6EAB\u5BA4\u8FB2\u7530":"\u{1F33E} \u96D9\u5340\u8FB2\u7530"}\uFF08\u5171 ${he.getUnlockedPlotCount()} \u683C\uFF09`:he.hasGreenhouse()?"\u{1F33F} \u6EAB\u5BA4\u8FB2\u7530\uFF08\u52A0\u901F 35% \xB7 \u96E2\u7DDA\u7167\u5E38\u6210\u9577\uFF09":"\u{1F331} \u6236\u5916\u8FB2\u5730\uFF08\u96E2\u7DDA\u7167\u5E38\u6210\u9577\uFF09",()=>{let e=he.getUnlockedPlotCount(),t=he.hasGreenhouse(),n=he.hasSecondFarm(),i=Date.now(),r=_e("modalBody"),o=Object.values(Ot).map(l=>{let d=he.getTotalItemCount(`seed_${l.id}`),u=l.seedPrice===0?"\u514D\u8CBB\u7121\u9650":d>0?`\u5EAB\u5B58 ${d}`:`\u{1F4B0}${l.seedPrice.toLocaleString()}`,p=t?l.growSec*.65:l.growSec;return`
          <button type="button" class="seed-pill ${Tr===l.id?"active":""}" data-crop="${l.id}">
            <div class="seed-pill-icon">${yt(`seed_${l.id}`,l.icon,"plot")}</div>
            <span class="seed-pill-name">${l.name}</span>
            <small class="seed-pill-meta">${Wt(p)} \xB7 ${u}</small>
          </button>
        `}).join(""),c=(l,d)=>{if(!he.isPlotUnlocked(d))return'<div class="plot-card locked"><div>\u{1F512}</div><small>\u672A\u958B\u58BE</small></div>';if(!l.cropId)return`
          <button type="button" class="plot-card empty" data-plant="${d}">
            <div class="plot-icon">\u{1F7EB}</div>
            <div class="plot-title">\u7A7A\u5730 #${d+1}</div>
            <small>\u9EDE\u6B64\u7A2E\u690D</small>
          </button>
        `;let u=Ot[l.cropId],p=he.getPlotProgress(l,i);return p.state==="ready"?`
          <button type="button" class="plot-card ready" data-harvest="${d}">
            <div class="plot-icon">${yt(`crop_${u.id}`,u.icon,"plot")}</div>
            <div class="plot-title">${u.name}</div>
            <small class="ready-tag">\u2728 \u9EDE\u64CA\u6536\u6210</small>
          </button>
        `:`
        <div class="plot-card growing" data-plot-state="growing" data-plot-idx="${d}">
          <div class="plot-icon">${yt(`crop_${u.id}`,u.icon,"plot")}</div>
          <div class="plot-title">${u.name}</div>
          <div class="mini-bar"><span data-plot-bar="${d}" style="width:${Math.round(p.pct*100)}%"></span></div>
          <small data-plot-rem="${d}">${Wt(p.remSec)}</small>
          ${l.watered?'<span class="watered-badge">\u{1F4A7}\u5DF2\u52A0\u901F</span>':`<button type="button" class="btn-tiny" data-water="${d}">\u{1F4A7}\u6F86\u6C34 -20%</button>`}
        </div>
      `},h=he.camp.plots.slice(0,12).map((l,d)=>c(l,d)).join(""),a=n?he.camp.plots.slice(12,24).map((l,d)=>c(l,d+12)).join(""):"";r.innerHTML=`
      <div class="panel-tip">\u9078\u64C7\u4E0A\u65B9\u7A2E\u5B50\uFF0C\u9EDE\u64CA\u4E0B\u65B9\u7A7A\u5730\u7ACB\u5373\u7A2E\u690D\uFF01<b>\u5730\u74DC\u82D7\u6C38\u4E45\u514D\u8CBB</b>\uFF0C\u7834\u7522\u4E5F\u80FD\u96A8\u6642\u6771\u5C71\u518D\u8D77\u3002</div>
      <div class="seed-picker">${o}</div>
      <div class="action-bar action-bar-3">
        <button type="button" class="btn-water" id="btnWaterAll">\u{1F4A7} \u4E00\u9375\u6F86\u6C34</button>
        <button type="button" class="btn-gold" id="btnHarvestAll">\u{1F33E} \u4E00\u9375\u6536\u6210</button>
        <button type="button" class="btn-secondary" id="btnPlantAll">\u{1F331} \u5168\u7A2E${Ot[Tr].name}</button>
      </div>
      ${n?`<div class="section-head">\u{1F33F} \u7B2C\u4E00\u8FB2\u7530\uFF08#1\uFF5E#12${he.hasGreenhouse()?" \xB7 \u6EAB\u5BA4\u52A0\u901F 35%":""}\uFF09</div>`:""}
      <div class="plots-grid">${h}</div>
      ${n?`<div class="section-head">\u{1F33E} \u7B2C\u4E8C\u8FB2\u7530\uFF08#13\uFF5E#24${he.hasGreenhouse2()?" \xB7 \u6EAB\u5BA4\u52A0\u901F 35%":""}\uFF09</div><div class="plots-grid">${a}</div>`:""}
    `,r.querySelectorAll("[data-crop]").forEach(l=>{l.onclick=()=>{Tr=l.dataset.crop,si()}}),r.querySelectorAll("[data-plant]").forEach(l=>{l.onclick=()=>he.plantPlot(Number(l.dataset.plant),Tr)}),r.querySelectorAll("[data-water]").forEach(l=>{l.onclick=()=>he.waterPlot(Number(l.dataset.water))}),r.querySelectorAll("[data-harvest]").forEach(l=>{l.onclick=()=>he.harvestPlot(Number(l.dataset.harvest))}),_e("btnWaterAll").onclick=()=>he.waterAllPlots(),_e("btnHarvestAll").onclick=()=>he.harvestAllReady(),_e("btnPlantAll").onclick=()=>{let l=0;for(let d=0;d<24;d++)if(he.isPlotUnlocked(d)&&!he.camp.plots[d].cropId)if(he.plantPlot(d,Tr))l++;else break;l===0&&ii("\u{1F331} \u76EE\u524D\u6C92\u6709\u7A7A\u5730\u6216\u91D1\u5E63\u4E0D\u8DB3")}})}var Sr="pine";function f0(){Vn("forest",()=>`\u{1F332} \u5CF6\u5DBC\u6797\u5834\uFF08${he.getUnlockedForestCount()}/9 \u683C\uFF09`,()=>{let s=_e("modalBody"),e=Date.now(),t=he.camp.bag||{},n=Object.values(Rt).map(o=>{let c=Sr===o.id?"active":"",h=t[`seedling_${o.id}`]||0,a=h>0?`\u{1F392}\xD7${h}`:`\u{1F4B0}${rn(o.seedPrice)}`;return`
          <button type="button" class="seed-pill ${c}" data-ftree="${o.id}">
            <div class="seed-pill-icon">${yt(`seedling_${o.id}`,o.icon,"lg")}</div>
            <div class="seed-pill-name">${o.name}</div>
            <div class="seed-pill-meta">${Wt(o.growSec)} \xB7 ${a}</div>
          </button>
        `}).join(""),i=(o,c)=>{if(!he.isForestPlotUnlocked(c))return'<div class="plot-card locked"><div>\u{1F512}</div><small>\u6797\u5834\u64F4\u5EFA\u89E3\u9396</small></div>';if(!o||!o.treeId)return`
          <button type="button" class="plot-card empty" data-fplant="${c}">
            <div style="font-size:22px;">\u{1F331}</div>
            <div class="plot-title">\u7A7A\u6797\u5730</div>
            <small>\u9EDE\u6B64\u7A2E\u690D</small>
          </button>
        `;let h=Rt[o.treeId]||Rt.pine,a=he.getForestProgress(o,e);return a.state==="ready"?`
          <div class="plot-card ready">
            <div style="font-size:24px;">${yt(`decor_${h.id}`,h.icon,"md")}</div>
            <div class="plot-title">${h.name}</div>
            <div class="ranch-cell-actions" style="width:100%;margin-top:4px;">
              <button type="button" class="btn-xs btn-gold" data-fchop="${c}">\u{1FA93} \u780D\u4F10</button>
              <button type="button" class="btn-xs btn-primary" data-ftrans="${c}">\u{1F332} \u79FB\u690D</button>
            </div>
          </div>
        `:`
        <div class="plot-card growing">
          <div style="font-size:22px;">${yt(`seedling_${h.id}`,h.icon,"md")}</div>
          <div class="plot-title">${h.name}</div>
          <div class="mini-bar"><span data-forest-bar="${c}" style="width:${Math.round(a.pct*100)}%"></span></div>
          <small data-forest-rem="${c}">${Wt(a.remSec)}</small>
          ${o.watered?'<span class="watered-badge">\u{1F4A7}\u5DF2\u52A0\u901F</span>':`<button type="button" class="btn-tiny" data-fwater="${c}">\u{1F4A7}\u6F86\u6C34 -20%</button>`}
        </div>
      `},r=(he.camp.forestPlots||[]).map((o,c)=>i(o,c)).join("");s.innerHTML=`
      <div class="panel-tip">\u7A2E\u690D\u6A39\u82D7\u4E26\u7B49\u5F85\u719F\u6210\uFF0C\u53EF\u9078\u64C7 <b>\u{1FA93} \u780D\u4F10\u6210\u6728\u6750</b> \u6216 <b>\u{1F332} \u79FB\u690D\u6210\u5CF6\u5DBC\u88DD\u98FE\u6A39</b>\uFF01</div>
      <div class="seed-picker">${n}</div>
      <div class="action-bar action-bar-3">
        <button type="button" class="btn-water" id="btnWaterAllForest">\u{1F4A7} \u4E00\u9375\u6F86\u6C34</button>
        <button type="button" class="btn-gold" id="btnChopAllForest">\u{1FA93} \u4E00\u9375\u780D\u4F10</button>
        <button type="button" class="btn-secondary" id="btnPlantAllForest">\u{1F332} \u5168\u7A2E${Rt[Sr].name}</button>
      </div>
      <div class="action-bar">
        <button type="button" class="btn-primary" id="btnOpenCraftFromForest" style="width:100%;">\u{1F528} \u88FD\u4F5C\u5BB6\u5177</button>
      </div>
      <div class="plots-grid">${r}</div>
    `,s.querySelectorAll("[data-ftree]").forEach(o=>{o.onclick=()=>{Sr=o.dataset.ftree,si()}}),s.querySelectorAll("[data-fplant]").forEach(o=>{o.onclick=()=>he.plantTree(Number(o.dataset.fplant),Sr)}),s.querySelectorAll("[data-fwater]").forEach(o=>{o.onclick=()=>he.waterForestPlot(Number(o.dataset.fwater))}),s.querySelectorAll("[data-fchop]").forEach(o=>{o.onclick=()=>he.chopForestPlot(Number(o.dataset.fchop))}),s.querySelectorAll("[data-ftrans]").forEach(o=>{o.onclick=()=>he.transplantForestPlot(Number(o.dataset.ftrans))}),_e("btnWaterAllForest").onclick=()=>he.waterAllForestPlots(),_e("btnChopAllForest").onclick=()=>he.chopAllForestReady(),_e("btnPlantAllForest").onclick=()=>{let o=0;for(let c=0;c<9;c++)if(he.isForestPlotUnlocked(c)&&!he.camp.forestPlots[c]?.treeId)if(he.plantTree(c,Sr))o++;else break;o===0&&ii("\u{1F332} \u76EE\u524D\u6C92\u6709\u7A7A\u6797\u5730\u6216\u91D1\u5E63\u4E0D\u8DB3")},_e("btnOpenCraftFromForest").onclick=()=>al()})}var At=null;function ol(){let s=_e("furnPreviewBackdrop");s&&s.classList.remove("active"),At&&(At.active=!1,At.raf&&(cancelAnimationFrame(At.raf),At.raf=0))}function Cd(s){let e=Pn.find(x=>x.id===s);if(!e)return;let t=_e("furnPreviewBackdrop"),n=_e("furnPreviewCanvas"),i=_e("furnPreviewTitle"),r=_e("furnPreviewDesc");if(!t||!n)return;if(i&&(i.textContent=`${e.icon} ${e.name}`),r&&(r.textContent=e.desc||""),t.classList.add("active"),!At){let x=new zi({canvas:n,antialias:!0,alpha:!0});x.setPixelRatio(Math.min(window.devicePixelRatio||1,2));let w=new Ps,v=new Vt(36,1.5,.1,40),g=new $o(16777215,.9),T=new $i(16775149,1.25);T.position.set(4,7,5);let R=new $i(8246268,.55);R.position.set(-4,3,-4),w.add(g,T,R);let C=new b(new ee(1.45,1.55,.12,28),new Tt({color:3359061,roughness:.75,metalness:.15}));C.position.y=-.06,w.add(C);let A=new we;w.add(A),At={renderer:x,scene:w,camera:v,pivot:A,active:!1,raf:0,dragging:!1,lastX:0},n.addEventListener("pointerdown",N=>{At.dragging=!0,At.lastX=N.clientX;try{n.setPointerCapture(N.pointerId)}catch{}}),n.addEventListener("pointermove",N=>{if(!At.dragging)return;let W=N.clientX-At.lastX;At.lastX=N.clientX,At.pivot.rotation.y+=W*.015});let G=N=>{At.dragging=!1;try{n.releasePointerCapture(N.pointerId)}catch{}};n.addEventListener("pointerup",G),n.addEventListener("pointercancel",G);let M=_e("furnPreviewClose"),P=_e("furnPreviewOk");M&&(M.onclick=ol),P&&(P.onclick=ol);let H=!1;t.addEventListener("pointerdown",N=>{H=N.target===t}),t.addEventListener("click",N=>{H&&N.target===t&&ol(),H=!1})}let{renderer:o,scene:c,camera:h,pivot:a}=At;for(;a.children.length>0;){let x=a.children[0];a.remove(x)}let l=qi(s);a.add(l),a.rotation.y=.55;let d=new fn().setFromObject(l),u=new D,p=new D;d.getSize(u),d.getCenter(p);let m=Math.max(u.x,u.y,u.z,.8),y=m*2.15+.5;h.position.set(0,p.y+m*.65,y),h.lookAt(0,p.y,0);let f=Math.max(260,n.clientWidth||320),_=Math.max(180,n.clientHeight||220);o.setSize(f,_,!1),h.aspect=f/_,h.updateProjectionMatrix(),At.active=!0,At.raf&&cancelAnimationFrame(At.raf);let E=()=>{At.active&&(At.dragging||(a.rotation.y+=.01),o.render(c,h),At.raf=requestAnimationFrame(E))};At.raf=requestAnimationFrame(E)}function al(){Vn("craft","\u{1F528} \u6728\u5DE5\u8207\u7E54\u5E03\u574A",()=>{let s=_e("modalBody"),e=ks.map(t=>{let n=he.canCraftFurniture(t),i=he.getTotalItemCount(t.id),r=Object.entries(t.ingredients).map(([o,c])=>{let h=qe[o]||{name:o,icon:"\u{1F4E6}"},a=he.getTotalItemCount(o);return`<span class="${a>=c?"ing-ok":"ing-miss"}">${h.icon}${h.name} ${a}/${c}</span>`}).join(" \xB7 ");return`
        <div class="shop-card">
          <div class="card-top-badges">
            <span class="badge-own">\u6301\u6709 x${i}</span>
            <span class="badge-price">\u53EF\u8CE3 \u{1F4B0}${rn(t.sellPrice)}</span>
          </div>
          <div class="card-mid">
            <div class="card-icon is-previewable" data-preview-furn="${t.id}" title="\u9EDE\u64CA\u6AA2\u8996 3D \u5BE6\u666F\u5916\u89C0">${yt(t.id,t.icon)}</div>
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
    `,s.querySelectorAll("[data-preview-furn]").forEach(t=>{t.onclick=()=>Cd(t.dataset.previewFurn)}),s.querySelectorAll("[data-craft]").forEach(t=>{t.onclick=()=>he.craftFurniture(t.dataset.craft)})})}function ca(){Ji&&Ji.raf&&cancelAnimationFrame(Ji.raf),Ji=null}function m0(s){ca();let e=Bs.find(y=>y.id===s);if(!e||!he.canCook(e)){bi();return}let t=_e("feedPromptBackdrop"),n=_e("feedPromptBody");if(!t||!n){he.cookRecipe(s,!1);return}let i=()=>Math.min(...Object.entries(e.ingredients).map(([y,f])=>Math.floor(he.getTotalItemCount(y)/f))),r=y=>{_e("feedPromptTitle").textContent=`\u{1F525} \u6293\u6E96\u706B\u5019\u30FB${e.icon} ${e.name}${y>1?`\uFF08\u5269 ${y} \u4EFD\uFF09`:""}`;let f=_e("fireRemCount");f&&(f.textContent=y>1?`\u9023\u7E8C\u70F9\u98EA\u4E2D \xB7 \u9084\u53EF\u88FD\u4F5C ${y} \u4EFD`:"")},o=i();n.innerHTML=`
    <div class="fire-game-box" style="margin-bottom:0;">
      <div class="fire-game-title">\u7784\u6E96\u7DA0\u8272\u5340\u57DF\u8D77\u934B\uFF0C\u53EF\u5F97 +25% \u5B8C\u7F8E\u5C0F\u8CBB\uFF01<div id="fireRemCount" style="color:#fde047;margin-top:2px;"></div></div>
      <div class="fire-track" id="fireTrack"><div class="fire-sweet"></div><div class="fire-cursor" id="fireCursor" style="left:0;will-change:transform;"></div></div>
      <div style="display:flex;gap:8px;margin-top:4px;">
        <button type="button" class="btn-secondary btn-sm" id="btnCancelFire">\u53D6\u6D88</button>
        <button type="button" class="btn-gold full" id="btnHitFire" data-hold="1" style="flex:1;">\u{1F525} \u5C31\u662F\u73FE\u5728\u30FB\u8D77\u934B\uFF01</button>
      </div>
    </div>
  `,r(o),t.classList.add("active"),typeof window.__lockCampNewPage=="function"&&window.__lockCampNewPage(320);let c=_e("fireTrack"),h=_e("fireCursor"),a={pos:0,start:performance.now(),raf:0};Ji=a;let l=y=>{if(a.pos=(Math.sin((y-a.start)/1e3*1.45*Math.PI-Math.PI/2)+1)/2,h&&c){let f=Math.max(1,c.clientWidth-h.offsetWidth);h.style.transform=`translate3d(${(a.pos*f).toFixed(1)}px, 0, 0)`}a.raf=requestAnimationFrame(l)};a.raf=requestAnimationFrame(l);let d=0,u=()=>{let y=performance.now();if(y-d<65)return;d=y;let f=a.pos>=.38&&a.pos<=.62;he.cookRecipe(s,f)&&he.canCook(e)?r(i()):bi()},p=_e("btnCancelFire");p&&(p.onclick=bi);let m=_e("btnHitFire");m&&(m.addEventListener("pointerdown",y=>{y.pointerType==="mouse"&&y.button!==0||(y.preventDefault(),y.stopPropagation(),typeof window.__suppressGhostClickAt=="function"&&window.__suppressGhostClickAt(y.clientX,y.clientY,450),u())}),m.onclick=y=>{y.preventDefault(),y.detail===0&&u()})}function g0(){he.hasUpgrade("kitchen")||(Ws="campfire"),Vn("campfire","\u{1F525} \u71DF\u706B\u8207\u6599\u7406\u52A0\u5DE5\u53F0",()=>{let s=_e("modalBody"),e=he.hasUpgrade("kitchen"),t=Bs.filter(i=>i.station===Ws);s.innerHTML=`
      <div class="subtabs">
        <button type="button" class="subtab ${Ws==="campfire"?"active":""}" data-st="campfire">\u{1F525} \u71DF\u706B\u76F4\u70E4\uFF08\u514D\u8CBB\uFF09</button>
        <button type="button" class="subtab ${Ws==="kitchen"?"active":""}" data-st="kitchen">\u{1F372} \u9032\u968E\u6599\u7406\u53F0 ${e?"":"\u{1F512}"}</button>
      </div>
      ${Ws==="kitchen"&&!e?`<div class="lock-banner"><div>\u{1F512} \u5C1A\u672A\u89E3\u9396\u6599\u7406\u53F0\uFF01\u89E3\u9396\u5F8C\u53EF\u88FD\u4F5C\u9AD8\u50F9\u6FC3\u6E6F\u3001\u70E4\u9D28\u3001\u7159\u71FB\u57F9\u6839\u3001\u725B\u6392\u8207 580 \u5E63\u8907\u5408\u6599\u7406\u3002</div><button type="button" class="btn-gold" id="btnQuickUnlockKitchen">\u89E3\u9396\u6599\u7406\u53F0\uFF08\u{1F4B0} ${vi.find(i=>i.id==="kitchen")?.price??450} \u5E63\uFF09</button></div>`:""}
      <div class="recipe-list">
        ${t.map(i=>{let r=Object.entries(i.ingredients).map(([c,h])=>`<span class="${he.getTotalItemCount(c)>=h?"ok":"lack"}">${yt(c,qe[c].icon,"xs")} ${qe[c].name} ${he.getTotalItemCount(c)}/${h}</span>`).join(" \uFF0B "),o=he.canCook(i);return`
              <div class="recipe-card">
                <div class="recipe-main">
                  <div class="recipe-title">${yt(i.id,i.icon,"sm")} ${i.name} <span class="price-tag">\u8CE3 \u{1F4B0}${i.sellPrice}</span></div>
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
    `,s.querySelectorAll("[data-st]").forEach(i=>{i.onclick=()=>{Ws=i.dataset.st,ca(),si()}});let n=_e("btnQuickUnlockKitchen");n&&(n.onclick=()=>he.buyUpgrade("kitchen")),s.querySelectorAll("[data-cook]").forEach(i=>{i.onclick=()=>he.cookRecipe(i.dataset.cook,!1)}),s.querySelectorAll("[data-fire]").forEach(i=>{i.onclick=()=>m0(i.dataset.fire)})})}var Rr=1;function y0(){Vn("animals",()=>he.hasSecondPen()?`\u{1F31F} \u96D9\u5340\u52D5\u7269\u7267\u5834\uFF08\u5171 ${he.getPenCapacity()} \u96BB\uFF09`:he.hasNursery()?"\u{1F31F} \u6046\u6EAB\u751F\u614B\u7267\u5834\uFF08\u5B75\u5316\u30FB\u6210\u9577\u52A0\u901F 35%\uFF09":"\u{1F95A} \u5B75\u86CB\u5DE2\u8207\u52D5\u7269\u7267\u5834",()=>{let e=_e("modalBody"),t=Date.now(),n=he.hasSecondPen();n||(Rr=1);let i=he.hasNursery(),r=he.hasNursery2(),o=he.getPenSlotsUsed(1),c=he.getPen1Capacity(),h=he.getPenSlotsUsed(2),a=he.getPen2Capacity(),l=Object.values(St).map(u=>({a:u,count:he.getTotalItemCount(`egg_${u.id}`)})).filter(u=>u.count>0),d=(u,p)=>{let m=he.camp.animals.filter(E=>(E.pen||1)===u),y=he.camp.incubators.filter(E=>(E.pen||1)===u),f=[...m.map(E=>({kind:"animal",item:E})),...y.map(E=>({kind:"egg",item:E}))],_=[];for(let E=0;E<9;E++)if(E<f.length){let x=f[E];if(x.kind==="egg"){let w=x.item,v=St[w.animalId],g=he.getEggProgress(w,t);_.push(`
              <div class="ranch-cell occupied ${g.ready?"ready":""}">
                <div class="ranch-cell-top">
                  <span class="ranch-cell-name">${v.eggName}</span>
                  <span class="ranch-cell-fav">${g.ready?"\u2728":"\u{1F95A}"}</span>
                </div>
                <div class="ranch-cell-icon">${yt(`egg_${v.id}`,v.icon,"plot")}</div>
                <div class="mini-bar"><span data-egg-bar="${w.uid}" style="width:${Math.round(g.pct*100)}%"></span></div>
                <small class="ranch-cell-rem" data-egg-rem="${w.uid}">${g.ready?"\u2728\u53EF\u7834\u6BBC":Wt(g.remSec)}</small>
                <div class="ranch-cell-actions">
                  <button type="button" class="btn-gold btn-xs" data-hatch="${w.uid}" ${g.ready?"":"disabled"}>\u{1F423} \u7834\u6BBC</button>
                </div>
              </div>
            `)}else{let w=x.item,v=St[w.animalId],g=he.getAnimalProgress(w,t),T=he.getByproductProgress(w,t),R=Math.round((g.boost||0)*100),C=v.favCrop?Ot[v.favCrop]:null;_.push(`
              <div class="ranch-cell occupied ${g.ready?"ready":""}">
                <div class="ranch-cell-top">
                  <span class="ranch-cell-name">${v.name}</span>
                  ${w.fedCount>0?`<span class="ranch-cell-boost">\u26A1${R}%</span>`:C&&!g.ready?`<span class="ranch-cell-fav" title="\u6700\u611B ${C.name}">\u{1F496}${yt(`crop_${C.id}`,C.icon,"xs")}</span>`:""}
                </div>
                <div class="ranch-cell-icon">${yt(`egg_${v.id}`,v.animalIcon,"plot")}</div>
                <div class="mini-bar"><span data-ani-bar="${w.uid}" style="width:${Math.round(g.pct*100)}%"></span></div>
                <small class="ranch-cell-rem" data-ani-rem="${w.uid}">${g.ready?"\u2728\u53EF\u52A0\u5DE5":Wt(g.remSec)}</small>
                ${T?`<div class="mini-bar"><span data-prod-bar="${w.uid}" style="width:${Math.round(T.pct*100)}%;background:#f59e0b;"></span></div>
                       <small class="ranch-cell-rem" data-prod-rem="${w.uid}">${T.ready?`\u2728${yt(T.byproduct.id,T.byproduct.icon,"xs")}\u53EF\u6536`:`${yt(T.byproduct.id,T.byproduct.icon,"xs")} ${Wt(T.remSec)}`}</small>`:""}
                <div class="ranch-cell-actions">
                  ${!g.ready&&w.fedCount===0?`<button type="button" class="btn-secondary btn-xs" data-feed="${w.uid}">\u{1F955}\u9935</button>`:""}
                  ${T?`<button type="button" class="btn-gold btn-xs" data-prod="${w.uid}" ${T.ready?"":"disabled"}>\u{1F9FA}\u6536</button>`:""}
                  ${g.ready?`<button type="button" class="btn-primary btn-xs" data-meat="${w.uid}">\u{1F4E6}\u52A0\u5DE5</button>`:""}
                </div>
              </div>
            `)}}else E<p?_.push('<div class="ranch-cell empty"><span>\u{1F43E}</span><small>\u7A7A\u6B04\u4F4D</small></div>'):_.push('<div class="ranch-cell locked"><span>\u{1F512}</span><small>\u672A\u64F4\u5EFA</small></div>');return`<div class="ranch-grid-3x3">${_.join("")}</div>`};e.innerHTML=`
      <div class="section-head">\u{1FABA} \u653E\u5165\u52D5\u7269\u86CB\u5B75\u5316</div>
      ${n?`<div class="subtabs" style="margin-bottom:8px;">
              <button type="button" class="subtab ${Rr===1?"active":""}" data-pen="1">\u{1F3E1} \u653E\u5165\u7B2C\u4E00\u7267\u5834 (${o}/${c})</button>
              <button type="button" class="subtab ${Rr===2?"active":""}" data-pen="2">\u{1F3E1}\u2728 \u653E\u5165\u7B2C\u4E8C\u7267\u5834 (${h}/${a})</button>
            </div>`:""}
      <div class="chip-row wrap">
        ${l.length>0?l.map(({a:u,count:p})=>`<button type="button" class="btn-secondary" data-incubate="${u.id}">${yt(`egg_${u.id}`,u.icon,"inline")} \u5B75\u5316 ${u.eggName}\uFF08\u6301\u6709 ${p}\uFF09</button>`).join(""):'<span class="muted">\u80CC\u5305\u76EE\u524D\u6C92\u6709\u52D5\u7269\u86CB\uFF0C\u8ACB\u5230\u300C\u2693 \u78BC\u982D\u5546\u5E97\u300D\u8CFC\u8CB7\uFF01</span>'}
      </div>
      <div class="section-head">\u{1F3E1} \u7B2C\u4E00\u7267\u5834\uFF08${o}/${c}\uFF09${i?" \xB7 \u{1F31F}\u52A0\u901F35%":""}</div>
      ${d(1,c)}
      ${n?`<div class="section-head">\u{1F3E1}\u2728 \u7B2C\u4E8C\u7267\u5834\uFF08${h}/${a}\uFF09${r?" \xB7 \u{1F31F}\u52A0\u901F35%":""}</div>
             ${d(2,a)}`:""}
    `,e.querySelectorAll("[data-pen]").forEach(u=>{u.onclick=()=>{Rr=Number(u.dataset.pen),si()}}),e.querySelectorAll("[data-incubate]").forEach(u=>{u.onclick=()=>he.startIncubate(u.dataset.incubate,n?Rr:1)}),e.querySelectorAll("[data-hatch]").forEach(u=>{u.onclick=()=>he.hatchEgg(u.dataset.hatch)}),e.querySelectorAll("[data-feed]").forEach(u=>{u.onclick=()=>E0(u.dataset.feed)}),e.querySelectorAll("[data-prod]").forEach(u=>{u.onclick=()=>he.collectByproduct(u.dataset.prod)}),e.querySelectorAll("[data-meat]").forEach(u=>{u.onclick=()=>he.processAnimalToMeat(u.dataset.meat)})})}function E0(s){let e=he.camp.animals.find(l=>l.uid===s);if(!e||e.fedCount>0)return;let t=Date.now(),n=he.getAnimalProgress(e,t);if(n.ready)return;let i=Object.values(Ot).filter(l=>he.getTotalItemCount(`crop_${l.id}`)>0);if(i.length===0){he.toast("\u{1F331} \u80CC\u5305\u8207\u5132\u7269\u7BB1\u90FD\u6C92\u6709\u8FB2\u4F5C\u7269\u53EF\u4EE5\u9935\u98DF\uFF0C\u5148\u6536\u6210\u4E00\u4E9B\u4F5C\u7269\u5427\uFF01");return}let r=St[e.animalId],o=Math.max(0,(t-e.bornAt)/1e3);_e("feedPromptTitle").textContent=`\u{1F955} \u9935\u98DF ${r.animalIcon} ${r.name}`;let c=_e("feedPromptBody"),h=r.favCrop?Ot[r.favCrop]:null;c.innerHTML=`
    <div class="panel-tip">
      \u8ACB\u9078\u64C7\u8981\u9935\u98DF\u7684\u8FB2\u4F5C\u7269\uFF01${h?`<b>${yt(`egg_${r.id}`,r.animalIcon,"xs")} ${r.name} \u6700\u611B ${yt(`crop_${h.id}`,h.icon,"xs")} ${h.name}</b>\uFF08\u52A0\u901F\u6548\u679C <b>1.5 \u500D</b>\uFF09`:"\u4F5C\u7269\u50F9\u503C\u8D8A\u9AD8\uFF0C\u52D5\u7269\u6210\u9577\u901F\u5EA6\u63D0\u5347\u8D8A\u591A"}\uFF08\u76EE\u524D\u5269\u9918 <b>${Wt(n.remSec)}</b>\uFF09\u3002
    </div>
    <div class="card-list">
      ${i.map(l=>{let d=he.getTotalItemCount(`crop_${l.id}`),u=r.favCrop===l.id,p=u?Math.min(.9,(l.feedBoost||0)*1.5):l.feedBoost||0,m=Math.round(p*100),y=(e.pen===2?he.hasNursery2():he.hasNursery())?.65:1,f=r.growSec*y*Math.max(.1,1-p),_=Math.max(0,f-o),E=_<=0?"\u2728 \u7ACB\u5373\u9577\u5927\uFF01":`\u5269\u9918 ${Wt(_)}`;return`
            <div class="item-row">
              <div>
                <b>${yt(`crop_${l.id}`,l.icon,"inline")} ${l.name}</b> ${u?'<span class="tag-boost">\u{1F496} \u6700\u611B x1.5</span>':""} <span class="muted">\u5EAB\u5B58 x${d} \xB7 \u50F9\u503C \u{1F4B0}${l.sellPrice}</span>
                <div class="recipe-desc"><span class="tag-boost">\u26A1 \u6210\u9577\u52A0\u901F ${m}%</span> \xB7 \u9935\u98DF\u5F8C ${E}</div>
              </div>
              <button type="button" class="btn-gold btn-sm" data-feed-crop="${l.id}">\u9935\u98DF ${yt(`crop_${l.id}`,l.icon,"xs")}</button>
            </div>
          `}).join("")}
    </div>
    <div class="feed-prompt-actions">
      <button type="button" id="feedPromptCancel" class="btn-secondary btn-sm">\u53D6\u6D88</button>
    </div>
  `,c.querySelectorAll("[data-feed-crop]").forEach(l=>{l.onclick=()=>{he.feedAnimal(s,l.dataset.feedCrop),bi()}});let a=_e("feedPromptCancel");a&&(a.onclick=bi),_e("feedPromptBackdrop").classList.add("active")}var Zi={},zn=(s,e=99)=>Math.max(1,Math.min(e,Zi[s]||1)),rn=s=>Number(s||0).toLocaleString("en-US"),wi="seeds";function v0(){Vn("merchant",()=>`\u2693 \u78BC\u982D\u5546\u5E97 \xB7 \u{1F4B0} ${rn(he.coins)}`,()=>{let s=_e("modalBody"),e="",t=[...Object.values(Ot).map(a=>({id:`seed_${a.id}`,icon:a.icon,name:a.seedName,price:a.seedPrice,desc:`\u719F\u6210 ${Wt(a.growSec)} \xB7 \u8CE3 \u{1F4B0}${rn(he.getSellPriceWithBuff(a.sellPrice))}`})),...Object.values(Rt).map(a=>({id:`seedling_${a.id}`,icon:a.icon,name:a.seedlingName,price:a.seedPrice,desc:`\u719F\u6210 ${Wt(a.growSec)} \xB7 \u7522 ${a.woodName}`}))],n=Object.values(St).map(a=>({id:`egg_${a.id}`,icon:a.icon,name:a.eggName,price:a.eggPrice,desc:`\u5B75 ${Wt(a.hatchSec*(he.hasNursery()?.65:1))} \xB7 \u7522 ${a.meatName}`})),i=na.map(a=>({id:a.id,icon:a.icon,name:a.name,price:a.price,desc:a.desc})),r=wi==="animals"?n:wi==="furniture"?i:t,o=Object.entries(he.camp.bag).filter(([a,l])=>l>0&&qe[a]&&qe[a].sellPrice>0).map(([a,l])=>({id:a,icon:qe[a].icon,name:qe[a].name,price:he.getSellPriceWithBuff(qe[a].sellPrice),maxQty:l}));if(Mi==="buy")e=`
        <div class="subtabs" style="margin-bottom:10px;">
          <button type="button" class="subtab ${wi==="seeds"?"active":""}" data-bcat="seeds">\u{1F331} \u7A2E\u5B50</button>
          <button type="button" class="subtab ${wi==="animals"?"active":""}" data-bcat="animals">\u{1F95A} \u52D5\u7269</button>
          <button type="button" class="subtab ${wi==="furniture"?"active":""}" data-bcat="furniture">\u{1F6CB}\uFE0F \u50A2\u4FF1</button>
        </div>
        <div class="shop-card-grid">
          ${r.map(a=>{let l=zn(a.id,99),d=a.price*l,u=he.coins>=d;return`
                <div class="shop-card">
                  <div class="card-top-badges">
                    <span class="badge-price">${a.price===0?"\u514D\u8CBB":`\u{1F4B0} ${rn(a.price)}`}</span>
                  </div>
                  <div class="card-mid">
                    <div class="card-icon ${wi==="furniture"?"is-previewable":""}" ${wi==="furniture"?`data-preview-furn="${a.id}" title="\u9EDE\u64CA\u6AA2\u8996 3D \u5BE6\u666F\u5916\u89C0"`:""}>${yt(a.id,a.icon)}</div>
                    <div class="card-name">${a.name}</div>
                    <div class="card-sub">${a.desc}</div>
                  </div>
                  <div class="card-qty-row">
                    <button type="button" class="qty-btn" data-cminus="${a.id}" data-hold="1" aria-label="\u6E1B\u5C11\u6578\u91CF">\uFF0D</button>
                    <span class="qty-val" data-cqval="${a.id}">${l}</span>
                    <button type="button" class="qty-btn" data-cplus="${a.id}" data-hold="1" aria-label="\u589E\u52A0\u6578\u91CF">\uFF0B</button>
                  </div>
                  <div class="card-actions">
                    <button type="button" class="btn-act btn-buy" data-cbuy="${a.id}" ${u?"":"disabled"}>\u8CFC\u8CB7 ${d===0?"\u514D\u8CBB":`\u{1F4B0}${rn(d)}`}</button>
                  </div>
                </div>
              `}).join("")}
        </div>
      `;else if(Mi==="sell"){let a=o.reduce((l,d)=>l+d.price*d.maxQty,0);e=`
        <div class="action-bar">
          <button type="button" class="btn-gold full" id="btnSellAll" ${a>0?"":"disabled"}>\u{1F4B0} \u4E00\u9375\u8CE3\u51FA\u5168\u90E8\uFF08\u5171 +${rn(a)} \u5E63\uFF09</button>
        </div>
        ${o.length===0?'<div class="muted" style="padding:18px 8px;text-align:center;">\u80CC\u5305\u76EE\u524D\u6C92\u6709\u53EF\u8CA9\u552E\u7684\u6210\u54C1\uFF0C\u5148\u53BB\u7A2E\u83DC\u3001\u990A\u52D5\u7269\u6216\u71DF\u706B\u6599\u7406\u5427\uFF01</div>':`
              <div class="shop-card-grid">
                ${o.map(l=>{let d=zn(l.id,l.maxQty),u=l.price*d,p=l.price*l.maxQty,m=qe[l.id]?.category==="craft_furn"||qe[l.id]?.category==="shop_furn";return`
                      <div class="shop-card">
                        <div class="card-top-badges">
                          <span class="badge-own">\u6301\u6709 x${l.maxQty}</span>
                          <span class="badge-price">\u{1F4B0} ${rn(l.price)}</span>
                        </div>
                        <div class="card-mid">
                          <div class="card-icon ${m?"is-previewable":""}" ${m?`data-preview-furn="${l.id}" title="\u9EDE\u64CA\u6AA2\u8996 3D \u5BE6\u666F\u5916\u89C0"`:""}>${yt(l.id,l.icon)}</div>
                          <div class="card-name">${l.name}</div>
                        </div>
                        <div class="card-qty-row">
                          <button type="button" class="qty-btn" data-cminus="${l.id}" data-hold="1" aria-label="\u6E1B\u5C11\u6578\u91CF">\uFF0D</button>
                          <span class="qty-val" data-cqval="${l.id}">${d}</span>
                          <button type="button" class="qty-btn" data-cplus="${l.id}" data-hold="1" aria-label="\u589E\u52A0\u6578\u91CF">\uFF0B</button>
                        </div>
                        <div class="card-actions">
                          <button type="button" class="btn-act btn-sell" data-csell="${l.id}">\u8CA9\u552E +${rn(u)}</button>
                          <button type="button" class="btn-act btn-sell-all" data-csellall="${l.id}">\u5168\u8CE3 +${rn(p)}</button>
                        </div>
                      </div>
                    `}).join("")}
              </div>
            `}
      `}else e=`
        <div class="card-list">
          ${yd.map(a=>{let l=a.steps.map(g=>vi.find(T=>T.id===g)).filter(Boolean),d=l.filter(g=>he.hasUpgrade(g.id)).length,u=l.length,p=l.find(g=>!he.hasUpgrade(g.id))||null,m=d>0?l[d-1]:null,y=u>1,f=p||m,E=(p&&p.requires?Array.isArray(p.requires)?p.requires:[p.requires]:[]).filter(g=>!he.hasUpgrade(g)),x=E.length>0,w=E.map(g=>vi.find(T=>T.id===g)?.name||g).join("\u3001"),v=Math.round(d/Math.max(1,u)*100);return`
              <div class="item-row">
                <div style="flex:1;min-width:0;">
                  <b>${f?f.icon:a.icon} ${y?a.name:f.name}</b>
                  ${y?`<span class="tag-boost">Lv.${d}/${u}</span>`:""}
                  ${y&&p?`<div class="recipe-desc">\u4E0B\u4E00\u968E\uFF1A<b>${p.name}</b></div>`:""}
                  ${y&&!p&&m?`<div class="recipe-desc">\u5DF2\u9054\u6210\u6700\u9AD8\u968E\uFF1A<b>${m.name}</b></div>`:""}
                  ${x?`<div class="recipe-desc" style="color:#fca5a5;">\u{1F512} \u9700\u524D\u7F6E\uFF1A${w}</div>`:""}
                  <small>${f?f.desc:""}</small>
                  ${y?`<div class="mini-bar" style="margin-top:5px;"><span style="width:${v}%"></span></div>`:""}
                </div>
                <button type="button" class="${p?"btn-gold":"btn-secondary"} btn-sm" ${p?`data-up="${p.id}"`:""} ${!p||x?"disabled":""}>
                  ${p?x?"\u{1F512} \u672A\u89E3\u9396":`\u{1F4B0} ${rn(p.price)}`:y?"\u2705 \u5DF2\u6EFF\u7D1A":"\u2705 \u5DF2\u5B8C\u6210"}
                </button>
              </div>
            `}).join("")}
        </div>
      `;s.innerHTML=`
      <div class="subtabs">
        <button type="button" class="subtab ${Mi==="buy"?"active":""}" data-mtab="buy">\u8CFC\u8CB7</button>
        <button type="button" class="subtab ${Mi==="sell"?"active":""}" data-mtab="sell">\u8CA9\u552E</button>
        <button type="button" class="subtab ${Mi==="upgrades"?"active":""}" data-mtab="upgrades">\u5347\u7D1A</button>
      </div>
      ${e}
    `,s.querySelectorAll("[data-mtab]").forEach(a=>{a.onclick=()=>{Mi=a.dataset.mtab,si()}}),s.querySelectorAll("[data-bcat]").forEach(a=>{a.onclick=()=>{wi=a.dataset.bcat,si()}}),s.querySelectorAll("[data-preview-furn]").forEach(a=>{a.onclick=()=>Cd(a.dataset.previewFurn)});let c=(a,l)=>{if(!a)return;let d=null,u=null,p=()=>{clearTimeout(d),clearInterval(u),d=null,u=null,window._activeShopHoldStop===p&&(window._activeShopHoldStop=null)};a.addEventListener("pointerdown",m=>{m.pointerType==="mouse"&&m.button!==0||(m.preventDefault(),window._activeShopHoldStop&&window._activeShopHoldStop(),window._activeShopHoldStop=p,l(),d=setTimeout(()=>{u=setInterval(()=>{if(!a.isConnected){p();return}l()},80)},420))}),["pointerup","pointercancel","pointerleave"].forEach(m=>a.addEventListener(m,p))};if(!window._shopHoldListenersBound){window._shopHoldListenersBound=!0;let a=()=>{window._activeShopHoldStop&&window._activeShopHoldStop()};window.addEventListener("pointerup",a,!0),window.addEventListener("pointercancel",a,!0),window.addEventListener("blur",a),document.addEventListener("visibilitychange",a)}Mi==="buy"?r.forEach(a=>{let l=s.querySelector(`[data-cminus="${a.id}"]`),d=s.querySelector(`[data-cplus="${a.id}"]`),u=s.querySelector(`[data-cbuy="${a.id}"]`),p=s.querySelector(`[data-cqval="${a.id}"]`),m=()=>{let y=zn(a.id,99),f=a.price*y;p&&(p.textContent=String(y)),u&&(u.textContent=`\u8CFC\u8CB7 ${f===0?"\u514D\u8CBB":`\u{1F4B0}${rn(f)}`}`,u.disabled=he.coins<f)};c(l,()=>{Zi[a.id]=Math.max(1,zn(a.id,99)-1),m()}),c(d,()=>{Zi[a.id]=Math.min(99,zn(a.id,99)+1),m()}),u&&(u.onclick=()=>he.buyItem(a.id,zn(a.id,99)))}):Mi==="sell"&&o.forEach(a=>{let l=s.querySelector(`[data-cminus="${a.id}"]`),d=s.querySelector(`[data-cplus="${a.id}"]`),u=s.querySelector(`[data-csell="${a.id}"]`),p=s.querySelector(`[data-csellall="${a.id}"]`),m=s.querySelector(`[data-cqval="${a.id}"]`),y=()=>{let f=zn(a.id,a.maxQty);m&&(m.textContent=String(f)),u&&(u.textContent=`\u8CA9\u552E +${rn(a.price*f)}`)};c(l,()=>{Zi[a.id]=Math.max(1,zn(a.id,a.maxQty)-1),y()}),c(d,()=>{Zi[a.id]=Math.min(a.maxQty,zn(a.id,a.maxQty)+1),y()}),u&&(u.onclick=()=>{let f=zn(a.id,a.maxQty);Zi[a.id]=1,he.sellItem(a.id,f)}),p&&(p.onclick=()=>{Zi[a.id]=1,he.sellItem(a.id,a.maxQty)})});let h=_e("btnSellAll");h&&(h.onclick=()=>he.sellAllProduce()),s.querySelectorAll("[data-up]").forEach(a=>{a.onclick=()=>he.buyUpgrade(a.dataset.up)})})}function x0(){Vn("tentInfo","\u26FA \u5E33\u7BF7\u8CC7\u8A0A",()=>{let s=_e("modalBody"),e=he.getTentAccumulatedIncome(),t=e.incomePerHour>0&&e.coins>0;s.innerHTML=`
      <div class="item-row" style="margin-bottom:14px;background:rgba(245,158,11,0.12);border-color:rgba(251,191,36,0.35);">
        <div style="flex:1;min-width:0;">
          <b style="font-size:15px;">\u26FA Lv.${e.level} ${e.name}</b>
          <small style="display:block;margin-top:4px;line-height:1.5;">
            ${e.incomePerHour>0?`\u56FA\u5B9A\u6536\u76CA\uFF1A<b>+${e.incomePerHour} \u5E63/\u6642</b>\uFF08\u4E0A\u9650 ${e.maxCoins} \u5E63\uFF09<br>\u5168\u7522\u7269\u552E\u50F9\u52A0\u6210\uFF1A<b>+${e.sellBonusPct}%</b>\uFF5C\u76EE\u524D\u53EF\u9818\uFF1A<b>\u{1F4B0} ${rn(e.coins)} \u5E63</b>`:"\u76EE\u524D\u70BA\u57FA\u790E\u5E33\u7BF7\uFF1B\u524D\u5F80\u78BC\u982D\u5546\u5E97\u5347\u7D1A\u81F3 Lv.2 \u5373\u53EF\u958B\u555F\u56FA\u5B9A\u6536\u76CA\u8207\u552E\u50F9\u52A0\u6210\uFF01"}
          </small>
        </div>
      </div>
      <div class="action-bar" style="gap:10px;">
        <button type="button" id="btnEnterTentDecor" class="btn-primary" style="flex:1;">\u{1F6AA} \u9032\u5165\u5BA4\u5167</button>
        <button type="button" id="btnClaimTentIncome" class="btn-gold" style="flex:1;" ${t?"":"disabled"}>\u{1F4B0} \u9818\u53D6\u91D1\u5E63${e.coins>0?` (${rn(e.coins)})`:""}</button>
      </div>
    `;let n=_e("btnEnterTentDecor");n&&(n.onclick=()=>{Ti(),ct&&ct.setMode("tent")});let i=_e("btnClaimTentIncome");i&&(i.onclick=()=>he.claimTentIncome())})}function Rd(s="tent"){let e=s==="tent";Vn("storage",e?"\u{1F4E6} \u5E33\u7BF7\u5132\u85CF\u5BA4":"\u{1F4E6} \u71DF\u5730\u5132\u85CF\u5BA4",()=>{let t=_e("modalBody"),n=he.camp.bag||{};if(e){let r=ct?ct.getTentFurnitureStatus():[],o=Object.entries(n).filter(([a,l])=>l>0&&(qe[a]?.category==="craft_furn"||qe[a]?.category==="shop_furn")).map(([a,l])=>({id:a,qty:l,item:qe[a]})),c=r.map(a=>`
        <button type="button" class="storage-cell ${a.placed?"is-placed":""}" data-st-builtin="${a.id}">
          <div class="storage-cell-icon">${a.icon}</div>
          <div class="storage-cell-name">${a.name}</div>
          <span class="storage-cell-badge">${a.placed?"\u2705 \u5DF2\u64FA\u653E":"\u9EDE\u64CA\u64FA\u653E"}</span>
        </button>
      `).join(""),h=o.map(({id:a,qty:l,item:d})=>`
        <button type="button" class="storage-cell" data-st-tentcustom="${a}">
          <div class="storage-cell-icon">${yt(a,d.icon,"md")}</div>
          <div class="storage-cell-name">${d.name}</div>
          <span class="storage-cell-badge">\u6301\u6709 \xD7${l}</span>
        </button>
      `).join("");t.innerHTML=`
        <div class="panel-tip">\u9EDE\u64CA\u50A2\u4FF1\u5373\u53EF\u64FA\u653E\u9032\u5E33\u7BF7\u6216\u9078\u53D6\u8ABF\u6574\u4F4D\u7F6E\uFF08\u65BC\u300C\u6728\u5DE5\u574A\u300D\u6216\u300C\u78BC\u982D\u5546\u5E97\u300D\u53EF\u7372\u5F97\u66F4\u591A\u50A2\u4FF1\uFF09\u3002</div>
        <div class="storage-grid">${c}${h}</div>
      `,t.querySelectorAll("[data-st-builtin]").forEach(a=>{a.onclick=()=>{Ti(),ct&&ct.placeTentFurniture(a.dataset.stBuiltin,!1)}}),t.querySelectorAll("[data-st-tentcustom]").forEach(a=>{a.onclick=()=>{Ti(),ct&&ct.placeTentFurniture(a.dataset.stTentcustom,!0)}});return}let i=Object.entries(n).filter(([r,o])=>o>0&&(qe[r]?.category==="decor_tree"||qe[r]?.category==="craft_furn"||qe[r]?.category==="shop_furn")).map(([r,o])=>({id:r,qty:o,item:qe[r]}));if(i.length===0){t.innerHTML=`
        <div class="panel-tip">\u5132\u85CF\u5BA4\u76EE\u524D\u6C92\u6709\u53EF\u64FA\u653E\u7684\u50A2\u4FF1\u6216\u88DD\u98FE\u6A39\uFF01</div>
        <div class="muted" style="text-align:center;padding:12px 6px;">\u53EF\u524D\u5F80\u300C\u{1F528} \u88FD\u4F5C\u5BB6\u5177\u300D\u3001\u300C\u2693 \u78BC\u982D\u5546\u5E97\u300D\u6216\u300C\u{1F332} \u5CF6\u5DBC\u6797\u5834\uFF08\u79FB\u690D\u6A39\u6728\uFF09\u300D\u7372\u5F97\u64FA\u8A2D\u3002</div>
        <div class="action-bar" style="margin-top:8px;">
          <button type="button" class="btn-primary full" id="btnStorageOpenCraft">\u{1F528} \u524D\u5F80\u88FD\u4F5C\u5BB6\u5177</button>
        </div>
      `;let r=_e("btnStorageOpenCraft");r&&(r.onclick=()=>al());return}t.innerHTML=`
      <div class="panel-tip">\u9EDE\u64CA\u4E0B\u65B9\u50A2\u4FF1\u6216\u88DD\u98FE\u6A39\uFF0C\u5373\u53EF\u76F4\u63A5\u64FA\u653E\u5230\u71DF\u5730\u5CF6\u4E0A\u4E26\u62D6\u79FB\uFF0F\u65CB\u8F49\uFF01</div>
      <div class="storage-grid">
        ${i.map(({id:r,qty:o,item:c})=>`
          <button type="button" class="storage-cell" data-st-island="${r}">
            <div class="storage-cell-icon">${yt(r,c.icon,"md")}</div>
            <div class="storage-cell-name">${c.name}</div>
            <span class="storage-cell-badge">\u6301\u6709 \xD7${o}</span>
          </button>
        `).join("")}
      </div>
    `,t.querySelectorAll("[data-st-island]").forEach(r=>{r.onclick=()=>{Ti(),ct&&ct.placeDecorItemFromCatalog(r.dataset.stIsland)}})})}function _0(){Vn("bag","\u{1F392} \u96A8\u8EAB\u80CC\u5305\u8207\u7D71\u8A08",()=>{let s=_e("modalBody"),e=Object.entries(he.camp.bag).filter(([n,i])=>i>0&&qe[n]),t=he.camp.stats;s.innerHTML=`
      <div class="stats-strip">
        <span>\u{1F4B0} \u7D2F\u8A08\u8CFA\u53D6 <b>${t.totalEarned}</b> \u5E63</span>
        <span>\u{1F33E} \u6536\u6210 <b>${t.harvestedCrops}</b></span>
        <span>\u{1F373} \u6599\u7406 <b>${t.cookedDishes}</b></span>
        <span>\u{1F43E} \u990A\u6B96 <b>${t.raisedAnimals}</b></span>
      </div>
      <div class="card-list">
        ${e.length===0?'<div class="muted">\u80CC\u5305\u76EE\u524D\u7A7A\u7A7A\u7684\uFF0C\u53BB\u8FB2\u5730\u7A2E\u514D\u8CBB\u5730\u74DC\u5427\uFF01</div>':e.map(([n,i])=>`<div class="item-row"><span>${yt(n,qe[n].icon,"sm")} <b>${qe[n].name}</b> x${i}</span><span class="muted">${qe[n].sellPrice>0?`\u53EF\u8CE3 \u{1F4B0}${qe[n].sellPrice}/\u500B`:"\u6750\u6599\uFF0F\u6D88\u8017\u54C1"}</span></div>`).join("")}
      </div>
    `})}function M0(){Vn("airship","\u{1F388} \u98DB\u8247\u78BC\u982D\u30FB\u9EDE\u64CA\u6982\u5FF5\u5716\u642D\u4E58\u98DB\u8247",()=>{let s=_e("modalBody"),e=[{floor:"1F",name:"\u6C42\u751F\u71DF\u5730",img:"assets/camp_1f.jpg",current:!0},{floor:"2F",name:"\u6D6E\u7A7A\u62C9\u5BC6\u5CF6",img:"assets/rummikub_2f.jpg",current:!1},{floor:"3F",name:"\u9F8D\u9580\u7AF6\u6280\u5CF6",img:"assets/dragongate_3f.jpg",current:!1},{floor:"4F",name:"\u8FF7\u9727\u6578\u7368\u53E4\u5CF6",img:"assets/sudoku_4f.jpg",current:!1}];s.innerHTML=`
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
    `,s.querySelectorAll("[data-fly]").forEach(t=>{t.onclick=()=>{let n=t.getAttribute("data-fly");if(Ti(),n==="1F"){ii("\u4F60\u76EE\u524D\u5C31\u5728\u6C42\u751F\u71DF\u5730\u56C9\uFF01");return}he.flyToFloor(n)}})})}function w0(s){s==="tent"?x0():s==="farm"?p0():s==="forest"?f0():s==="campfire"?g0():s==="animals"?y0():s==="merchant"?v0():s==="airship"&&M0()}window.addEventListener("DOMContentLoaded",()=>{ct=new oa(_e("campCanvas"),_e("worldLabels"),he,{onZoneInteract:w0,onTentObjectClick:v=>{v==="chest"&&Rd("tent")},onBuildSelect:v=>{let g=_e("campBuildSelBar"),T=_e("campBuildSelTitle"),R=_e("btnBuildRotate"),C=_e("btnBuildStore"),A=_e("btnBuildChop"),G=_e("campBuildRotSlider"),M=_e("campBuildRotDeg");g&&g.classList.toggle("show",!!v),R&&R.classList.toggle("show",!!v),C&&(C.style.display=v&&v.isPlacedDecor?"":"none"),A&&(A.style.display=v&&(v.isTree||v.isPlacedDecor&&!v.isPlacedFurn)?"":"none"),T&&(T.textContent=v?v.label:""),v&&(G&&(G.value=String(v.rotDeg||0)),M&&(M.textContent=`${v.rotDeg||0}\xB0`))}}),Sd(),setTimeout(()=>{["assets/camp_1f.jpg","assets/rummikub_2f.jpg","assets/dragongate_3f.jpg","assets/sudoku_4f.jpg"].forEach(v=>{let g=new Image;g.decoding="async",g.src=v,typeof g.decode=="function"&&g.decode().catch(()=>{})})},500);let s=v=>{let g=_e("campBuildRotSlider"),T=_e("campBuildRotDeg");g&&document.activeElement!==g&&(g.value=String(v)),T&&(T.textContent=`${v}\xB0`)};_e("btnBuildMode").onclick=()=>{Ti(),document.body.classList.add("in-build"),_e("campBuildOverlay").classList.add("show"),ct.setBuildMode(!0),ii("\u{1F6E0}\uFE0F \u9032\u5165\u5EFA\u9020\u6A21\u5F0F\uFF1A\u9EDE\u9078\u8A2D\u65BD\u6216\u6A39\u6728\u5373\u53EF\u79FB\u52D5\u3001\u65CB\u8F49\u6216\u780D\u9664")},_e("btnBuildDone").onclick=()=>{ct.setBuildMode(!1),document.body.classList.remove("in-build"),_e("campBuildOverlay").classList.remove("show"),ii("\u2705 \u5DF2\u5B8C\u6210\u71DF\u5730\u64FA\u8A2D")};let e=_e("btnBuildCraft");e&&(e.onclick=()=>al());let t=_e("btnBuildStorage");t&&(t.onclick=()=>Rd("island")),_e("btnBuildReset").onclick=()=>{ct.resetCampLayout()},_e("btnBuildRotate").onclick=()=>s(ct.rotateSelectedBuildItem()),_e("btnBuildRotateBar").onclick=()=>s(ct.rotateSelectedBuildItem());let n=_e("campBuildRotSlider");n&&(n.addEventListener("pointerdown",v=>v.stopPropagation()),n.addEventListener("input",()=>s(ct.setSelectedBuildRotationDeg(n.value,!1))),n.addEventListener("change",()=>s(ct.setSelectedBuildRotationDeg(n.value,!0))));let i=_e("btnBuildStore");i&&(i.onclick=()=>{ct.storeSelectedBuildItem()}),_e("btnBuildChop").onclick=()=>{ct.removeSelectedBuildItem()},_e("btnBuildDeselect").onclick=()=>ct.selectBuildItem(null);let r=_e("btnToggleCamMode"),o=_e("controlHint");r&&(r.onclick=()=>{let v=ct.camGestureMode==="rotate"?"pan":"rotate";ct.setCamGestureMode(v);let g=v==="rotate";r.textContent=g?"\u{1F3A5} \u65CB\u8F49\u4E2D":"\u{1F590}\uFE0F \u5E73\u79FB\u4E2D",r.classList.toggle("active",g),o&&(o.textContent=g?"\u55AE\u6307\u65CB\u8F49\u8996\u89D2 (0\xB0~90\xB0) \xB7 \u96D9\u6307\u7E2E\u653E\u8207\u5E73\u79FB \xB7 \u9EDE\u64CA\u8A2D\u5099\u4E92\u52D5":"\u55AE\u6307\u5E73\u79FB\u5730\u5716 \xB7 \u96D9\u6307\u7E2E\u653E\u8207\u65CB\u8F49 \xB7 \u9EDE\u64CA\u8A2D\u5099\u4E92\u52D5")});let c=_e("btnResetCam");c&&(c.onclick=()=>{ct.resetCampCamera(),ii("\u{1F9ED} \u8996\u89D2\u5DF2\u56DE\u6B63")}),_e("btnOpenAccount").onclick=()=>he.openHubModal("player"),_e("btnDailyClaim").onclick=()=>he.claimDaily(),_e("btnReliefClaim").onclick=()=>he.claimRelief(),_e("btnOpenFriends").onclick=()=>he.openHubModal("friends"),_e("btnOpenRadar").onclick=()=>he.openHubModal("radar"),_e("btnOpenBag").onclick=()=>_0(),_e("modalClose").onclick=Ti;let h=!1;_e("modalBackdrop").addEventListener("pointerdown",v=>{h=v.target===_e("modalBackdrop")}),_e("modalBackdrop").addEventListener("click",v=>{h&&v.target===_e("modalBackdrop")&&Date.now()-Ad>250&&Ti(),h=!1}),_e("feedPromptClose").onclick=bi;let a=!1;_e("feedPromptBackdrop").addEventListener("pointerdown",v=>{a=v.target===_e("feedPromptBackdrop")}),_e("feedPromptBackdrop").addEventListener("click",v=>{a&&v.target===_e("feedPromptBackdrop")&&bi(),a=!1});let l=0,d=0,u=0,p=0,m={el:null,layer:"",x:-9999,y:-9999,at:0};window.__suppressGhostClickAt=(v,g,T=450)=>{l=performance.now()+T,d=v,u=g},window.__lockCampNewPage=(v=420)=>{let g=performance.now()+v;g>p&&(p=g)};let y=new MutationObserver(v=>{for(let g of v)if(g.type==="childList"&&g.addedNodes.length){for(let T of g.addedNodes)if(T.nodeType===1&&!T.classList?.contains("toast")&&T.id!=="toast"&&(T.matches?.(".modal-backdrop, .hub-backdrop, [role='dialog'], .confirm-backdrop")||T.querySelector?.("button"))){window.__lockCampNewPage(420);break}}else if(g.type==="attributes"&&g.target?.classList){let T=g.target;(T.id==="feedPromptBackdrop"||T.id==="furnPreviewBackdrop"||T.id==="tentDecorOverlay"||T.id==="campBuildOverlay")&&(T.classList.contains("active")||T.classList.contains("show")||T.style.display==="flex"||T.style.display==="block")&&window.__lockCampNewPage(420)}});y.observe(document.body,{childList:!0}),["feedPromptBackdrop","furnPreviewBackdrop","tentDecorOverlay","campBuildOverlay"].forEach(v=>{let g=_e(v);g&&y.observe(g,{attributes:!0,attributeFilter:["class","style"]})});let f=v=>v.isTrusted&&performance.now()<p?(v.preventDefault(),v.stopImmediatePropagation(),!0):!1;["pointerdown","pointerup","touchstart"].forEach(v=>{document.addEventListener(v,g=>{performance.now()<p&&g.isTrusted&&g.target&&g.target.closest&&g.target.closest("button, [role='button'], input, select, textarea, a, .world-label, .seed-pill, .plot-card, .shop-card, .modal-backdrop")&&f(g)},!0)});let _=v=>{if(!v||!v.closest)return"island";let g=v.closest("#furnPreviewBackdrop, #feedPromptBackdrop, #modalBackdrop, #hubModalBackdrop, .modal-backdrop, .tent-decor-overlay, .top-hud, .camp-bottom-dock, #worldLabels");return g?g.id||g.className||"overlay":"island"};document.addEventListener("click",v=>{if(f(v))return;let g=performance.now();if(v.isTrusted&&g<l&&Math.hypot(v.clientX-d,v.clientY-u)<48){v.preventDefault(),v.stopImmediatePropagation(),l=0;return}let T=v.target&&v.target.closest?v.target.closest("button, [role='button'], .world-label, a[href]"):null;if(!T)return;let R=_(T);if(m.el&&T!==m.el&&g-m.at<340&&Math.hypot(v.clientX-m.x,v.clientY-m.y)<48&&(R!==m.layer||m.el.isConnected&&T.isConnected)){v.preventDefault(),v.stopImmediatePropagation();return}m={el:T,layer:R,x:v.clientX,y:v.clientY,at:g}},!0);let E=v=>{if(!v)return;let g=null;v.addEventListener("pointerdown",T=>{if(T.pointerType==="mouse"&&T.button!==0)return;let R=T.target&&T.target.closest?T.target.closest("button:not(:disabled)"):null;if(!R||R.dataset.hold||!v.contains(R)){g=null;return}g={id:T.pointerId,x:T.clientX,y:T.clientY,at:Date.now()}}),v.addEventListener("pointercancel",()=>{g=null}),v.addEventListener("pointerup",T=>{if(!g||g.id!==T.pointerId)return;let R=T.clientX-g.x,C=T.clientY-g.y,A=Date.now()-g.at;if(g=null,Math.hypot(R,C)>14||A>600)return;let G=document.elementFromPoint(T.clientX,T.clientY)||T.target,M=G&&G.closest?G.closest("button:not(:disabled)"):null;!M||!v.contains(M)||(l=performance.now()+450,d=T.clientX,u=T.clientY,M.click())})};E(_e("modalBody")),E(_e("feedPromptBody"));let x=0;he.onChange(()=>{Sd(),!Ji&&(ct&&(ct.applySkyMode(he.skyMode),x||(x=requestAnimationFrame(()=>{x=0,ct&&ct.syncFromState()}))),si())});let w="";setInterval(()=>{let v=Date.now(),g=he.camp.plots.filter(M=>he.isPlotUnlocked(M.index)&&M.cropId&&he.getPlotProgress(M,v).state==="ready").map(M=>M.index),T=(he.camp.forestPlots||[]).filter(M=>he.isForestPlotUnlocked(M.index)&&M.treeId&&he.getForestProgress(M,v).state==="ready").map(M=>M.index),R=he.camp.incubators.filter(M=>he.getEggProgress(M,v).ready).map(M=>M.uid),C=he.camp.animals.filter(M=>he.getAnimalProgress(M,v).ready).map(M=>M.uid),A=he.camp.animals.filter(M=>he.getByproductProgress(M,v)?.ready).map(M=>M.uid),G=`${g.join(",")}|${T.join(",")}|${R.join(",")}|${C.join(",")}|${A.join(",")}`;if(G!==w&&(w=G,ct&&ct.syncFromState(),Jt&&["farm","forest","animals"].includes(Jt.type))){si();return}if(Jt&&Jt.type==="farm")for(let M=0;M<24;M++){if(!he.isPlotUnlocked(M))continue;let P=he.camp.plots[M];if(!P||!P.cropId)continue;let H=he.getPlotProgress(P,v),N=document.querySelector(`[data-plot-bar="${M}"]`),W=document.querySelector(`[data-plot-rem="${M}"]`);N&&(N.style.width=`${Math.round(H.pct*100)}%`),W&&(W.textContent=Wt(H.remSec))}else if(Jt&&Jt.type==="forest")for(let M=0;M<9;M++){if(!he.isForestPlotUnlocked(M))continue;let P=(he.camp.forestPlots||[])[M];if(!P||!P.treeId)continue;let H=he.getForestProgress(P,v),N=document.querySelector(`[data-forest-bar="${M}"]`),W=document.querySelector(`[data-forest-rem="${M}"]`);N&&(N.style.width=`${Math.round(H.pct*100)}%`),W&&(W.textContent=Wt(H.remSec))}else Jt&&Jt.type==="animals"&&(he.camp.incubators.forEach(M=>{let P=he.getEggProgress(M,v),H=document.querySelector(`[data-egg-bar="${M.uid}"]`),N=document.querySelector(`[data-egg-rem="${M.uid}"]`);H&&(H.style.width=`${Math.round(P.pct*100)}%`),N&&!P.ready&&(N.textContent=Wt(P.remSec))}),he.camp.animals.forEach(M=>{let P=he.getAnimalProgress(M,v),H=document.querySelector(`[data-ani-bar="${M.uid}"]`),N=document.querySelector(`[data-ani-rem="${M.uid}"]`);H&&(H.style.width=`${Math.round(P.pct*100)}%`),N&&!P.ready&&(N.textContent=Wt(P.remSec));let W=he.getByproductProgress(M,v);if(W){let X=document.querySelector(`[data-prod-bar="${M.uid}"]`),F=document.querySelector(`[data-prod-rem="${M.uid}"]`);X&&(X.style.width=`${Math.round(W.pct*100)}%`),F&&!W.ready&&(F.innerHTML=`${yt(W.byproduct.id,W.byproduct.icon,"xs")} ${Wt(W.remSec)}`)}}))},1e3)});})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
