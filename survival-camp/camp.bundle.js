(()=>{var $t={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},on={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3};var qh=1,Zc=2,$n=3,ui=0,Kt=1,Bn=2;var Jc=2;var Hi=100;var Ya=204,Za=205;var Yh=0,Od=1,Fd=2,hi=0,zd=1,Vd=2,Wd=3,Kc=4,Xd=5,jd=6;var Zh=300,_s=301,Ms=302,Ja=303,Ka=304,qo=306,pi=1e3,qn=1001,Qa=1002,Zt=1003,ul=1004;var da=1005;var sn=1006,$d=1007;var co=1008;var Di=1009;var Qc=1012,Jh=1013,ai=1014,ci=1015,ar=1016,Kh=1017,Qh=1018,Ui=1020;var In=1023;var Gi=1026,ws=1027,ed=1028,td=1029;var nd=1031,id=1033,ua=33776,pa=33777,fa=33778,ma=33779,pl=35840,fl=35841,ml=35842,gl=35843,sd=36196,yl=37492,El=37496,vl=37808,xl=37809,_l=37810,Ml=37811,wl=37812,bl=37813,Tl=37814,Sl=37815,Rl=37816,Al=37817,Cl=37818,Pl=37819,Hl=37820,Ll=37821,ga=36492,Il=36494,Dl=36495;var Ul=36284,Gl=36285,Nl=36286;var lo=2300,ho=2301,ya=2302,Bl=2400,kl=2401,Ol=2402;var rd=3e3,Ni=3001;var Dn="",Mt="srgb",Yn="srgb-linear",el="display-p3",Yo="display-p3-linear",uo="linear",gt="srgb",po="rec709",fo="p3";var Zi=7680;var ec=35044;var Fl="300 es",tc=1035,bs=2e3,mo=2001,Nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,r=n.length;i<r;i++)n[i].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zl=1234567,Es=Math.PI/180,cr=180/Math.PI;function Gn(){let s=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Xt[255&s]+Xt[s>>8&255]+Xt[s>>16&255]+Xt[s>>24&255]+"-"+Xt[255&e]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[63&t|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[255&n]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function Lt(s,e,t){return Math.max(e,Math.min(t,s))}function nc(s,e){return(s%e+e)%e}function tr(s,e,t){return(1-t)*s+t*e}function ic(s){return(s&s-1)==0&&s!==0}function go(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Un(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ht(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(4294967295*s);case Uint16Array:return Math.round(65535*s);case Uint8Array:return Math.round(255*s);case Int32Array:return Math.round(2147483647*s);case Int16Array:return Math.round(32767*s);case Int8Array:return Math.round(127*s);default:throw new Error("Invalid component type.")}}var ct={DEG2RAD:Es,RAD2DEG:cr,generateUUID:Gn,clamp:Lt,euclideanModulo:nc,mapLinear:function(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)},inverseLerp:function(s,e,t){return s!==e?(t-s)/(e-s):0},lerp:tr,damp:function(s,e,t,n){return tr(s,e,1-Math.exp(-t*n))},pingpong:function(s,e=1){return e-Math.abs(nc(s,2*e)-e)},smoothstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*(3-2*s)},smootherstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*s*(s*(6*s-15)+10)},randInt:function(s,e){return s+Math.floor(Math.random()*(e-s+1))},randFloat:function(s,e){return s+Math.random()*(e-s)},randFloatSpread:function(s){return s*(.5-Math.random())},seededRandom:function(s){s!==void 0&&(zl=s);let e=zl+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(s){return s*Es},radToDeg:function(s){return s*cr},isPowerOfTwo:ic,ceilPowerOfTwo:function(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))},floorPowerOfTwo:go,setQuaternionFromProperEuler:function(s,e,t,n,i){let r=Math.cos,o=Math.sin,c=r(t/2),h=o(t/2),a=r((e+n)/2),l=o((e+n)/2),d=r((e-n)/2),p=o((e-n)/2),u=r((n-e)/2),f=o((n-e)/2);switch(i){case"XYX":s.set(c*l,h*d,h*p,c*a);break;case"YZY":s.set(h*p,c*l,h*d,c*a);break;case"ZXZ":s.set(h*d,h*p,c*l,c*a);break;case"XZX":s.set(c*l,h*f,h*u,c*a);break;case"YXY":s.set(h*u,c*l,h*f,c*a);break;case"ZYZ":s.set(h*f,h*u,c*l,c*a);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:ht,denormalize:Un},Ee=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class s{constructor(e,t,n,i,r,o,c,h,a){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,c,h,a)}set(e,t,n,i,r,o,c,h,a){let l=this.elements;return l[0]=e,l[1]=i,l[2]=c,l[3]=t,l[4]=r,l[5]=h,l[6]=n,l[7]=o,l[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],c=n[3],h=n[6],a=n[1],l=n[4],d=n[7],p=n[2],u=n[5],f=n[8],y=i[0],m=i[3],_=i[6],g=i[1],x=i[4],v=i[7],M=i[2],E=i[5],b=i[8];return r[0]=o*y+c*g+h*M,r[3]=o*m+c*x+h*E,r[6]=o*_+c*v+h*b,r[1]=a*y+l*g+d*M,r[4]=a*m+l*x+d*E,r[7]=a*_+l*v+d*b,r[2]=p*y+u*g+f*M,r[5]=p*m+u*x+f*E,r[8]=p*_+u*v+f*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],c=e[5],h=e[6],a=e[7],l=e[8];return t*o*l-t*c*a-n*r*l+n*c*h+i*r*a-i*o*h}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],c=e[5],h=e[6],a=e[7],l=e[8],d=l*o-c*a,p=c*h-l*r,u=a*r-o*h,f=t*d+n*p+i*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/f;return e[0]=d*y,e[1]=(i*a-l*n)*y,e[2]=(c*n-i*o)*y,e[3]=p*y,e[4]=(l*t-i*h)*y,e[5]=(i*r-c*t)*y,e[6]=u*y,e[7]=(n*h-a*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,c){let h=Math.cos(r),a=Math.sin(r);return this.set(n*h,n*a,-n*(h*o+a*c)+o+e,-i*a,i*h,-i*(-a*o+h*c)+c+t,0,0,1),this}scale(e,t){return this.premultiply(Ea.makeScale(e,t)),this}rotate(e){return this.premultiply(Ea.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ea.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ea=new Ke;function od(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function yo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function qd(){let s=yo("canvas");return s.style.display="block",s}var Vl={};function nr(s){s in Vl||(Vl[s]=!0,console.warn(s))}var Wl=new Ke().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Xl=new Ke().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Sr={[Yn]:{transfer:uo,primaries:po,toReference:s=>s,fromReference:s=>s},[Mt]:{transfer:gt,primaries:po,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Yo]:{transfer:uo,primaries:fo,toReference:s=>s.applyMatrix3(Xl),fromReference:s=>s.applyMatrix3(Wl)},[el]:{transfer:gt,primaries:fo,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Xl),fromReference:s=>s.applyMatrix3(Wl).convertLinearToSRGB()}},Yd=new Set([Yn,Yo]),dt={enabled:!0,_workingColorSpace:Yn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Yd.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let n=Sr[e].toReference;return(0,Sr[t].fromReference)(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return Sr[s].primaries},getTransfer:function(s){return s===Dn?uo:Sr[s].transfer}};function vs(s){return s<.04045?.0773993808*s:Math.pow(.9478672986*s+.0521327014,2.4)}function va(s){return s<.0031308?12.92*s:1.055*Math.pow(s,.41666)-.055}var Ji,Eo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ji===void 0&&(Ji=yo("canvas")),Ji.width=e.width,Ji.height=e.height;let n=Ji.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ji}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=255*vs(r[o]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*vs(t[n]/255)):t[n]=vs(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zd=0,vo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Gn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,c=i.length;o<c;o++)i[o].isDataTexture?r.push(xa(i[o].image)):r.push(xa(i[o]))}else r=xa(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function xa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Eo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jd=0,hn=class s extends Nn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=1001,i=1001,r=1006,o=1008,c=1023,h=1009,a=s.DEFAULT_ANISOTROPY,l=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Gn(),this.name="",this.source=new vo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=a,this.format=c,this.internalFormat=null,this.type=h,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof l=="string"?this.colorSpace=l:(nr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=l===Ni?Mt:Dn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pi:e.x=e.x-Math.floor(e.x);break;case qn:e.x=e.x<0?0:1;break;case Qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case pi:e.y=e.y-Math.floor(e.y);break;case qn:e.y=e.y<0?0:1;break;case Qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return nr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Mt?Ni:rd}set encoding(e){nr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ni?Mt:Dn}};hn.DEFAULT_IMAGE=null,hn.DEFAULT_MAPPING=Zh,hn.DEFAULT_ANISOTROPY=1;var ft=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,h=e.elements,a=h[0],l=h[4],d=h[8],p=h[1],u=h[5],f=h[9],y=h[2],m=h[6],_=h[10];if(Math.abs(l-p)<.01&&Math.abs(d-y)<.01&&Math.abs(f-m)<.01){if(Math.abs(l+p)<.1&&Math.abs(d+y)<.1&&Math.abs(f+m)<.1&&Math.abs(a+u+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(a+1)/2,v=(u+1)/2,M=(_+1)/2,E=(l+p)/4,b=(d+y)/4,C=(f+m)/4;return x>v&&x>M?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=E/n,r=b/n):v>M?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=E/i,r=C/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=b/r,i=C/r),this.set(n,i,r,t),this}let g=Math.sqrt((m-f)*(m-f)+(d-y)*(d-y)+(p-l)*(p-l));return Math.abs(g)<.001&&(g=1),this.x=(m-f)/g,this.y=(d-y)/g,this.z=(p-l)/g,this.w=Math.acos((a+u+_-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sc=class extends Nn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(nr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ni?Mt:Dn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new hn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){this.width===e&&this.height===t&&this.depth===n||(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new vo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends sc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xo=class extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rc=class extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,c){let h=n[i+0],a=n[i+1],l=n[i+2],d=n[i+3],p=r[o+0],u=r[o+1],f=r[o+2],y=r[o+3];if(c===0)return e[t+0]=h,e[t+1]=a,e[t+2]=l,void(e[t+3]=d);if(c===1)return e[t+0]=p,e[t+1]=u,e[t+2]=f,void(e[t+3]=y);if(d!==y||h!==p||a!==u||l!==f){let m=1-c,_=h*p+a*u+l*f+d*y,g=_>=0?1:-1,x=1-_*_;if(x>Number.EPSILON){let M=Math.sqrt(x),E=Math.atan2(M,_*g);m=Math.sin(m*E)/M,c=Math.sin(c*E)/M}let v=c*g;if(h=h*m+p*v,a=a*m+u*v,l=l*m+f*v,d=d*m+y*v,m===1-c){let M=1/Math.sqrt(h*h+a*a+l*l+d*d);h*=M,a*=M,l*=M,d*=M}}e[t]=h,e[t+1]=a,e[t+2]=l,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){let c=n[i],h=n[i+1],a=n[i+2],l=n[i+3],d=r[o],p=r[o+1],u=r[o+2],f=r[o+3];return e[t]=c*f+l*d+h*u-a*p,e[t+1]=h*f+l*p+a*d-c*u,e[t+2]=a*f+l*u+c*p-h*d,e[t+3]=l*f-c*d-h*p-a*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,c=Math.cos,h=Math.sin,a=c(n/2),l=c(i/2),d=c(r/2),p=h(n/2),u=h(i/2),f=h(r/2);switch(o){case"XYZ":this._x=p*l*d+a*u*f,this._y=a*u*d-p*l*f,this._z=a*l*f+p*u*d,this._w=a*l*d-p*u*f;break;case"YXZ":this._x=p*l*d+a*u*f,this._y=a*u*d-p*l*f,this._z=a*l*f-p*u*d,this._w=a*l*d+p*u*f;break;case"ZXY":this._x=p*l*d-a*u*f,this._y=a*u*d+p*l*f,this._z=a*l*f+p*u*d,this._w=a*l*d-p*u*f;break;case"ZYX":this._x=p*l*d-a*u*f,this._y=a*u*d+p*l*f,this._z=a*l*f-p*u*d,this._w=a*l*d+p*u*f;break;case"YZX":this._x=p*l*d+a*u*f,this._y=a*u*d+p*l*f,this._z=a*l*f-p*u*d,this._w=a*l*d-p*u*f;break;case"XZY":this._x=p*l*d-a*u*f,this._y=a*u*d-p*l*f,this._z=a*l*f+p*u*d,this._w=a*l*d+p*u*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],c=t[5],h=t[9],a=t[2],l=t[6],d=t[10],p=n+c+d;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(l-h)*u,this._y=(r-a)*u,this._z=(o-i)*u}else if(n>c&&n>d){let u=2*Math.sqrt(1+n-c-d);this._w=(l-h)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+a)/u}else if(c>d){let u=2*Math.sqrt(1+c-n-d);this._w=(r-a)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(h+l)/u}else{let u=2*Math.sqrt(1+d-n-c);this._w=(o-i)/u,this._x=(r+a)/u,this._y=(h+l)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,c=t._x,h=t._y,a=t._z,l=t._w;return this._x=n*l+o*c+i*a-r*h,this._y=i*l+o*h+r*c-n*a,this._z=r*l+o*a+n*h-i*c,this._w=o*l-n*c-i*h-r*a,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,c=o*e._w+n*e._x+i*e._y+r*e._z;if(c<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,c=-c):this.copy(e),c>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let h=1-c*c;if(h<=Number.EPSILON){let u=1-t;return this._w=u*o+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let a=Math.sqrt(h),l=Math.atan2(a,c),d=Math.sin((1-t)*l)/a,p=Math.sin(t*l)/a;return this._w=o*d+this._w*p,this._x=n*d+this._x*p,this._y=i*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,c=e.z,h=e.w,a=2*(o*i-c*n),l=2*(c*t-r*i),d=2*(r*n-o*t);return this.x=t+h*a+o*d-c*l,this.y=n+h*l+c*a-r*d,this.z=i+h*d+r*l-o*a,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,c=t.y,h=t.z;return this.x=i*h-r*c,this.y=r*o-n*h,this.z=n*c-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _a.copy(this).projectOnVector(e),this.sub(_a)}reflect(e){return this.sub(_a.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_a=new I,jl=new dn,un=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,c=r.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,Mn):Mn.fromBufferAttribute(r,o),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rr.copy(n.boundingBox)),Rr.applyMatrix4(e.matrixWorld),this.union(Rr)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ws),Ar.subVectors(this.max,Ws),Ki.subVectors(e.a,Ws),Qi.subVectors(e.b,Ws),es.subVectors(e.c,Ws),ni.subVectors(Qi,Ki),ii.subVectors(es,Qi),Si.subVectors(Ki,es);let t=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-Si.z,Si.y,ni.z,0,-ni.x,ii.z,0,-ii.x,Si.z,0,-Si.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-Si.y,Si.x,0];return!!Ma(t,Ki,Qi,es,Ar)&&(t=[1,0,0,0,1,0,0,0,1],!!Ma(t,Ki,Qi,es,Ar)&&(Cr.crossVectors(ni,ii),t=[Cr.x,Cr.y,Cr.z],Ma(t,Ki,Qi,es,Ar)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Mn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},zn=[new I,new I,new I,new I,new I,new I,new I,new I],Mn=new I,Rr=new un,Ki=new I,Qi=new I,es=new I,ni=new I,ii=new I,Si=new I,Ws=new I,Ar=new I,Cr=new I,Ri=new I;function Ma(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ri.fromArray(s,r);let c=i.x*Math.abs(Ri.x)+i.y*Math.abs(Ri.y)+i.z*Math.abs(Ri.z),h=e.dot(Ri),a=t.dot(Ri),l=n.dot(Ri);if(Math.max(-Math.max(h,a,l),Math.min(h,a,l))>c)return!1}return!0}var Kd=new un,Xs=new I,wa=new I,Sn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Kd.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xs.subVectors(e,this.center);let t=Xs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Xs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xs.copy(e.center).add(wa)),this.expandByPoint(Xs.copy(e.center).sub(wa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Vn=new I,ba=new I,Pr=new I,si=new I,Ta=new I,Hr=new I,Sa=new I,Jn=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vn.copy(this.origin).addScaledVector(this.direction,t),Vn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ba.copy(e).add(t).multiplyScalar(.5),Pr.copy(t).sub(e).normalize(),si.copy(this.origin).sub(ba);let r=.5*e.distanceTo(t),o=-this.direction.dot(Pr),c=si.dot(this.direction),h=-si.dot(Pr),a=si.lengthSq(),l=Math.abs(1-o*o),d,p,u,f;if(l>0)if(d=o*h-c,p=o*c-h,f=r*l,d>=0)if(p>=-f)if(p<=f){let y=1/l;d*=y,p*=y,u=d*(d+o*p+2*c)+p*(o*d+p+2*h)+a}else p=r,d=Math.max(0,-(o*p+c)),u=-d*d+p*(p+2*h)+a;else p=-r,d=Math.max(0,-(o*p+c)),u=-d*d+p*(p+2*h)+a;else p<=-f?(d=Math.max(0,-(-o*r+c)),p=d>0?-r:Math.min(Math.max(-r,-h),r),u=-d*d+p*(p+2*h)+a):p<=f?(d=0,p=Math.min(Math.max(-r,-h),r),u=p*(p+2*h)+a):(d=Math.max(0,-(o*r+c)),p=d>0?r:Math.min(Math.max(-r,-h),r),u=-d*d+p*(p+2*h)+a);else p=o>0?-r:r,d=Math.max(0,-(o*p+c)),u=-d*d+p*(p+2*h)+a;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ba).addScaledVector(Pr,p),u}intersectSphere(e,t){Vn.subVectors(e.center,this.origin);let n=Vn.dot(this.direction),i=Vn.dot(Vn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),c=n-o,h=n+o;return h<0?null:c<0?this.at(h,t):this.at(c,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,c,h,a=1/this.direction.x,l=1/this.direction.y,d=1/this.direction.z,p=this.origin;return a>=0?(n=(e.min.x-p.x)*a,i=(e.max.x-p.x)*a):(n=(e.max.x-p.x)*a,i=(e.min.x-p.x)*a),l>=0?(r=(e.min.y-p.y)*l,o=(e.max.y-p.y)*l):(r=(e.max.y-p.y)*l,o=(e.min.y-p.y)*l),n>o||r>i?null:((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(c=(e.min.z-p.z)*d,h=(e.max.z-p.z)*d):(c=(e.max.z-p.z)*d,h=(e.min.z-p.z)*d),n>h||c>i?null:((c>n||n!=n)&&(n=c),(h<i||i!=i)&&(i=h),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,Vn)!==null}intersectTriangle(e,t,n,i,r){Ta.subVectors(t,e),Hr.subVectors(n,e),Sa.crossVectors(Ta,Hr);let o,c=this.direction.dot(Sa);if(c>0){if(i)return null;o=1}else{if(!(c<0))return null;o=-1,c=-c}si.subVectors(this.origin,e);let h=o*this.direction.dot(Hr.crossVectors(si,Hr));if(h<0)return null;let a=o*this.direction.dot(Ta.cross(si));if(a<0||h+a>c)return null;let l=-o*si.dot(Sa);return l<0?null:this.at(l/c,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class s{constructor(e,t,n,i,r,o,c,h,a,l,d,p,u,f,y,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,c,h,a,l,d,p,u,f,y,m)}set(e,t,n,i,r,o,c,h,a,l,d,p,u,f,y,m){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=r,_[5]=o,_[9]=c,_[13]=h,_[2]=a,_[6]=l,_[10]=d,_[14]=p,_[3]=u,_[7]=f,_[11]=y,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ts.setFromMatrixColumn(e,0).length(),r=1/ts.setFromMatrixColumn(e,1).length(),o=1/ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),c=Math.sin(n),h=Math.cos(i),a=Math.sin(i),l=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let p=o*l,u=o*d,f=c*l,y=c*d;t[0]=h*l,t[4]=-h*d,t[8]=a,t[1]=u+f*a,t[5]=p-y*a,t[9]=-c*h,t[2]=y-p*a,t[6]=f+u*a,t[10]=o*h}else if(e.order==="YXZ"){let p=h*l,u=h*d,f=a*l,y=a*d;t[0]=p+y*c,t[4]=f*c-u,t[8]=o*a,t[1]=o*d,t[5]=o*l,t[9]=-c,t[2]=u*c-f,t[6]=y+p*c,t[10]=o*h}else if(e.order==="ZXY"){let p=h*l,u=h*d,f=a*l,y=a*d;t[0]=p-y*c,t[4]=-o*d,t[8]=f+u*c,t[1]=u+f*c,t[5]=o*l,t[9]=y-p*c,t[2]=-o*a,t[6]=c,t[10]=o*h}else if(e.order==="ZYX"){let p=o*l,u=o*d,f=c*l,y=c*d;t[0]=h*l,t[4]=f*a-u,t[8]=p*a+y,t[1]=h*d,t[5]=y*a+p,t[9]=u*a-f,t[2]=-a,t[6]=c*h,t[10]=o*h}else if(e.order==="YZX"){let p=o*h,u=o*a,f=c*h,y=c*a;t[0]=h*l,t[4]=y-p*d,t[8]=f*d+u,t[1]=d,t[5]=o*l,t[9]=-c*l,t[2]=-a*l,t[6]=u*d+f,t[10]=p-y*d}else if(e.order==="XZY"){let p=o*h,u=o*a,f=c*h,y=c*a;t[0]=h*l,t[4]=-d,t[8]=a*l,t[1]=p*d+y,t[5]=o*l,t[9]=u*d-f,t[2]=f*d-u,t[6]=c*l,t[10]=y*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qd,e,eu)}lookAt(e,t,n){let i=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),ri.crossVectors(n,cn),ri.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),ri.crossVectors(n,cn)),ri.normalize(),Lr.crossVectors(cn,ri),i[0]=ri.x,i[4]=Lr.x,i[8]=cn.x,i[1]=ri.y,i[5]=Lr.y,i[9]=cn.y,i[2]=ri.z,i[6]=Lr.z,i[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],c=n[4],h=n[8],a=n[12],l=n[1],d=n[5],p=n[9],u=n[13],f=n[2],y=n[6],m=n[10],_=n[14],g=n[3],x=n[7],v=n[11],M=n[15],E=i[0],b=i[4],C=i[8],S=i[12],A=i[1],G=i[5],T=i[9],H=i[13],D=i[2],N=i[6],q=i[10],X=i[14],z=i[3],O=i[7],V=i[11],$=i[15];return r[0]=o*E+c*A+h*D+a*z,r[4]=o*b+c*G+h*N+a*O,r[8]=o*C+c*T+h*q+a*V,r[12]=o*S+c*H+h*X+a*$,r[1]=l*E+d*A+p*D+u*z,r[5]=l*b+d*G+p*N+u*O,r[9]=l*C+d*T+p*q+u*V,r[13]=l*S+d*H+p*X+u*$,r[2]=f*E+y*A+m*D+_*z,r[6]=f*b+y*G+m*N+_*O,r[10]=f*C+y*T+m*q+_*V,r[14]=f*S+y*H+m*X+_*$,r[3]=g*E+x*A+v*D+M*z,r[7]=g*b+x*G+v*N+M*O,r[11]=g*C+x*T+v*q+M*V,r[15]=g*S+x*H+v*X+M*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],c=e[5],h=e[9],a=e[13],l=e[2],d=e[6],p=e[10],u=e[14];return e[3]*(+r*h*d-i*a*d-r*c*p+n*a*p+i*c*u-n*h*u)+e[7]*(+t*h*u-t*a*p+r*o*p-i*o*u+i*a*l-r*h*l)+e[11]*(+t*a*d-t*c*u-r*o*d+n*o*u+r*c*l-n*a*l)+e[15]*(-i*c*l-t*h*d+t*c*p+i*o*d-n*o*p+n*h*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],c=e[5],h=e[6],a=e[7],l=e[8],d=e[9],p=e[10],u=e[11],f=e[12],y=e[13],m=e[14],_=e[15],g=d*m*a-y*p*a+y*h*u-c*m*u-d*h*_+c*p*_,x=f*p*a-l*m*a-f*h*u+o*m*u+l*h*_-o*p*_,v=l*y*a-f*d*a+f*c*u-o*y*u-l*c*_+o*d*_,M=f*d*h-l*y*h-f*c*p+o*y*p+l*c*m-o*d*m,E=t*g+n*x+i*v+r*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/E;return e[0]=g*b,e[1]=(y*p*r-d*m*r-y*i*u+n*m*u+d*i*_-n*p*_)*b,e[2]=(c*m*r-y*h*r+y*i*a-n*m*a-c*i*_+n*h*_)*b,e[3]=(d*h*r-c*p*r-d*i*a+n*p*a+c*i*u-n*h*u)*b,e[4]=x*b,e[5]=(l*m*r-f*p*r+f*i*u-t*m*u-l*i*_+t*p*_)*b,e[6]=(f*h*r-o*m*r-f*i*a+t*m*a+o*i*_-t*h*_)*b,e[7]=(o*p*r-l*h*r+l*i*a-t*p*a-o*i*u+t*h*u)*b,e[8]=v*b,e[9]=(f*d*r-l*y*r-f*n*u+t*y*u+l*n*_-t*d*_)*b,e[10]=(o*y*r-f*c*r+f*n*a-t*y*a-o*n*_+t*c*_)*b,e[11]=(l*c*r-o*d*r-l*n*a+t*d*a+o*n*u-t*c*u)*b,e[12]=M*b,e[13]=(l*y*i-f*d*i+f*n*p-t*y*p-l*n*m+t*d*m)*b,e[14]=(f*c*i-o*y*i-f*n*h+t*y*h+o*n*m-t*c*m)*b,e[15]=(o*d*i-l*c*i+l*n*h-t*d*h-o*n*p+t*c*p)*b,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,c=e.y,h=e.z,a=r*o,l=r*c;return this.set(a*o+n,a*c-i*h,a*h+i*c,0,a*c+i*h,l*c+n,l*h-i*o,0,a*h-i*c,l*h+i*o,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,c=t._z,h=t._w,a=r+r,l=o+o,d=c+c,p=r*a,u=r*l,f=r*d,y=o*l,m=o*d,_=c*d,g=h*a,x=h*l,v=h*d,M=n.x,E=n.y,b=n.z;return i[0]=(1-(y+_))*M,i[1]=(u+v)*M,i[2]=(f-x)*M,i[3]=0,i[4]=(u-v)*E,i[5]=(1-(p+_))*E,i[6]=(m+g)*E,i[7]=0,i[8]=(f+x)*b,i[9]=(m-g)*b,i[10]=(1-(p+y))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=ts.set(i[0],i[1],i[2]).length(),o=ts.set(i[4],i[5],i[6]).length(),c=ts.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],wn.copy(this);let h=1/r,a=1/o,l=1/c;return wn.elements[0]*=h,wn.elements[1]*=h,wn.elements[2]*=h,wn.elements[4]*=a,wn.elements[5]*=a,wn.elements[6]*=a,wn.elements[8]*=l,wn.elements[9]*=l,wn.elements[10]*=l,t.setFromRotationMatrix(wn),n.x=r,n.y=o,n.z=c,this}makePerspective(e,t,n,i,r,o,c=2e3){let h=this.elements,a=2*r/(t-e),l=2*r/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),u,f;if(c===bs)u=-(o+r)/(o-r),f=-2*o*r/(o-r);else{if(c!==mo)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);u=-o/(o-r),f=-o*r/(o-r)}return h[0]=a,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=l,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=u,h[14]=f,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,i,r,o,c=2e3){let h=this.elements,a=1/(t-e),l=1/(n-i),d=1/(o-r),p=(t+e)*a,u=(n+i)*l,f,y;if(c===bs)f=(o+r)*d,y=-2*d;else{if(c!==mo)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);f=r*d,y=-1*d}return h[0]=2*a,h[4]=0,h[8]=0,h[12]=-p,h[1]=0,h[5]=2*l,h[9]=0,h[13]=-u,h[2]=0,h[6]=0,h[10]=y,h[14]=-f,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ts=new I,wn=new Je,Qd=new I(0,0,0),eu=new I(1,1,1),ri=new I,Lr=new I,cn=new I,$l=new Je,ql=new dn,_o=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],c=i[8],h=i[1],a=i[5],l=i[9],d=i[2],p=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(Lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,a),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(c,u),this._z=Math.atan2(h,a)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,a)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,a));break;case"YZX":this._z=Math.asin(Lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,a),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(c,u));break;case"XZY":this._z=Math.asin(-Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,a),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-l,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $l.makeRotationFromQuaternion(e),this.setFromRotationMatrix($l,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ql.setFromEuler(this),this.setFromQuaternion(ql,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_o.DEFAULT_ORDER="XYZ";var lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},tu=0,Yl=new I,ns=new dn,Wn=new Je,Ir=new I,js=new I,nu=new I,iu=new dn,Zl=new I(1,0,0),Jl=new I(0,1,0),Kl=new I(0,0,1),su={type:"added"},ru={type:"removed"},yt=class s extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new I,t=new _o,n=new dn,i=new I(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Je},normalMatrix:{value:new Ke}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.multiply(ns),this}rotateOnWorldAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.premultiply(ns),this}rotateX(e){return this.rotateOnAxis(Zl,e)}rotateY(e){return this.rotateOnAxis(Jl,e)}rotateZ(e){return this.rotateOnAxis(Kl,e)}translateOnAxis(e,t){return Yl.copy(e).applyQuaternion(this.quaternion),this.position.add(Yl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zl,e)}translateY(e){return this.translateOnAxis(Jl,e)}translateZ(e){return this.translateOnAxis(Kl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ir.copy(e):Ir.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(js,Ir,this.up):Wn.lookAt(Ir,js,this.up),this.quaternion.setFromRotationMatrix(Wn),i&&(Wn.extractRotation(i.matrixWorld),ns.setFromRotationMatrix(Wn),this.quaternion.premultiply(ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(su)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ru)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,nu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,iu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let r=t[n];r.matrixWorldAutoUpdate!==!0&&e!==!0||r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let c=i[r];c.matrixWorldAutoUpdate===!0&&c.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function r(c,h){return c[h.uuid]===void 0&&(c[h.uuid]=h.toJSON(e)),h.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((c=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()}))),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let h=c.shapes;if(Array.isArray(h))for(let a=0,l=h.length;a<l;a++){let d=h[a];r(e.shapes,d)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let h=0,a=this.material.length;h<a;h++)c.push(r(e.materials,this.material[h]));i.material=c}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let c=0;c<this.children.length;c++)i.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let c=0;c<this.animations.length;c++){let h=this.animations[c];i.animations.push(r(e.animations,h))}}if(t){let c=o(e.geometries),h=o(e.materials),a=o(e.textures),l=o(e.images),d=o(e.shapes),p=o(e.skeletons),u=o(e.animations),f=o(e.nodes);c.length>0&&(n.geometries=c),h.length>0&&(n.materials=h),a.length>0&&(n.textures=a),l.length>0&&(n.images=l),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),f.length>0&&(n.nodes=f)}return n.object=i,n;function o(c){let h=[];for(let a in c){let l=c[a];delete l.metadata,h.push(l)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};yt.DEFAULT_UP=new I(0,1,0),yt.DEFAULT_MATRIX_AUTO_UPDATE=!0,yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new I,Xn=new I,Ra=new I,jn=new I,is=new I,ss=new I,Ql=new I,Aa=new I,Ca=new I,Pa=new I,Dr=!1,li=class s{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),bn.subVectors(e,t),i.cross(bn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){bn.subVectors(i,t),Xn.subVectors(n,t),Ra.subVectors(e,t);let o=bn.dot(bn),c=bn.dot(Xn),h=bn.dot(Ra),a=Xn.dot(Xn),l=Xn.dot(Ra),d=o*a-c*c;if(d===0)return r.set(0,0,0),null;let p=1/d,u=(a*h-c*l)*p,f=(o*l-c*h)*p;return r.set(1-u-f,f,u)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,jn)!==null&&jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getUV(e,t,n,i,r,o,c,h){return Dr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Dr=!0),this.getInterpolation(e,t,n,i,r,o,c,h)}static getInterpolation(e,t,n,i,r,o,c,h){return this.getBarycoord(e,t,n,i,jn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,jn.x),h.addScaledVector(o,jn.y),h.addScaledVector(c,jn.z),h)}static isFrontFacing(e,t,n,i){return bn.subVectors(n,t),Xn.subVectors(e,t),bn.cross(Xn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),.5*bn.cross(Xn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return Dr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Dr=!0),s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,c;is.subVectors(i,n),ss.subVectors(r,n),Aa.subVectors(e,n);let h=is.dot(Aa),a=ss.dot(Aa);if(h<=0&&a<=0)return t.copy(n);Ca.subVectors(e,i);let l=is.dot(Ca),d=ss.dot(Ca);if(l>=0&&d<=l)return t.copy(i);let p=h*d-l*a;if(p<=0&&h>=0&&l<=0)return o=h/(h-l),t.copy(n).addScaledVector(is,o);Pa.subVectors(e,r);let u=is.dot(Pa),f=ss.dot(Pa);if(f>=0&&u<=f)return t.copy(r);let y=u*a-h*f;if(y<=0&&a>=0&&f<=0)return c=a/(a-f),t.copy(n).addScaledVector(ss,c);let m=l*f-u*d;if(m<=0&&d-l>=0&&u-f>=0)return Ql.subVectors(r,i),c=(d-l)/(d-l+(u-f)),t.copy(i).addScaledVector(Ql,c);let _=1/(m+y+p);return o=y*_,c=p*_,t.copy(n).addScaledVector(is,o).addScaledVector(ss,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Ur={h:0,s:0,l:0};function Ha(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+6*(e-s)*t:t<.5?e:t<2/3?s+6*(e-s)*(2/3-t):s}var be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=dt.workingColorSpace){if(e=nc(e,1),t=Lt(t,0,1),n=Lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ha(o,r,e+1/3),this.g=Ha(o,r,e),this.b=Ha(o,r,e-1/3)}return dt.toWorkingColorSpace(this,i),this}setStyle(e,t=Mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],c=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let n=ad[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}copyLinearToSRGB(e){return this.r=va(e.r),this.g=va(e.g),this.b=va(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return dt.fromWorkingColorSpace(jt.copy(this),e),65536*Math.round(Lt(255*jt.r,0,255))+256*Math.round(Lt(255*jt.g,0,255))+Math.round(Lt(255*jt.b,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace(jt.copy(this),t);let n=jt.r,i=jt.g,r=jt.b,o=Math.max(n,i,r),c=Math.min(n,i,r),h,a,l=(c+o)/2;if(c===o)h=0,a=0;else{let d=o-c;switch(a=l<=.5?d/(o+c):d/(2-o-c),o){case n:h=(i-r)/d+(i<r?6:0);break;case i:h=(r-n)/d+2;break;case r:h=(n-i)/d+4}h/=6}return e.h=h,e.s=a,e.l=l,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=Mt){dt.fromWorkingColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,i=jt.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(Ur);let n=tr(oi.h,Ur.h,t),i=tr(oi.s,Ur.s,t),r=tr(oi.l,Ur.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new be;be.NAMES=ad;var ou=0,Rn=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=Gn(),this.name="",this.type="Material",this.blending=1,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ya,this.blendDst=Za,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(r){let o=[];for(let c in r){let h=r[c];delete h.metadata,o.push(h)}return o}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ya&&(n.blendSrc=this.blendSrc),this.blendDst!==Za&&(n.blendDst=this.blendDst),this.blendEquation!==Hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Gt=class extends Rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},T0=au();function au(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let h=0;h<256;++h){let a=h-127;a<-27?(n[h]=0,n[256|h]=32768,i[h]=24,i[256|h]=24):a<-14?(n[h]=1024>>-a-14,n[256|h]=1024>>-a-14|32768,i[h]=-a-1,i[256|h]=-a-1):a<=15?(n[h]=a+15<<10,n[256|h]=a+15<<10|32768,i[h]=13,i[256|h]=13):a<128?(n[h]=31744,n[256|h]=64512,i[h]=24,i[256|h]=24):(n[h]=31744,n[256|h]=64512,i[h]=13,i[256|h]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),c=new Uint32Array(64);for(let h=1;h<1024;++h){let a=h<<13,l=0;for(;(8388608&a)==0;)a<<=1,l-=8388608;a&=-8388609,l+=947912704,r[h]=a|l}for(let h=1024;h<2048;++h)r[h]=939524096+(h-1024<<13);for(let h=1;h<31;++h)o[h]=h<<23;o[31]=1199570944,o[32]=2147483648;for(let h=33;h<63;++h)o[h]=2147483648+(h-32<<23);o[63]=3347054592;for(let h=1;h<64;++h)h!==32&&(c[h]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:c}}var Ht=new I,Gr=new Ee,It=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ec,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Gr.fromBufferAttribute(this,t),Gr.applyMatrix3(e),this.setXY(t,Gr.x,Gr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Un(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Un(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Un(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Un(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ec&&(e.usage=this.usage),e}};var Mo=class extends It{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wo=class extends It{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var We=class extends It{constructor(e,t,n){super(new Float32Array(e),t,n)}};var cu=0,gn=new Je,La=new yt,rs=new I,ln=new un,$s=new un,Ot=new I,ot=class s extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(od(e)?wo:Mo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,n){return gn.makeTranslation(e,t,n),this.applyMatrix4(gn),this}scale(e,t,n){return gn.makeScale(e,t,n),this.applyMatrix4(gn),this}lookAt(e){return La.lookAt(e),La.updateMatrix(),this.applyMatrix4(La.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new We(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new I,1/0);if(e){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let c=t[r];$s.setFromBufferAttribute(c),this.morphTargetsRelative?(Ot.addVectors(ln.min,$s.min),ln.expandByPoint(Ot),Ot.addVectors(ln.max,$s.max),ln.expandByPoint(Ot)):(ln.expandByPoint($s.min),ln.expandByPoint($s.max))}ln.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Ot.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ot));if(t)for(let r=0,o=t.length;r<o;r++){let c=t[r],h=this.morphTargetsRelative;for(let a=0,l=c.count;a<l;a++)Ot.fromBufferAttribute(c,a),h&&(rs.fromBufferAttribute(e,a),Ot.add(rs)),i=Math.max(i,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.array,i=t.position.array,r=t.normal.array,o=t.uv.array,c=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new It(new Float32Array(4*c),4));let h=this.getAttribute("tangent").array,a=[],l=[];for(let A=0;A<c;A++)a[A]=new I,l[A]=new I;let d=new I,p=new I,u=new I,f=new Ee,y=new Ee,m=new Ee,_=new I,g=new I;function x(A,G,T){d.fromArray(i,3*A),p.fromArray(i,3*G),u.fromArray(i,3*T),f.fromArray(o,2*A),y.fromArray(o,2*G),m.fromArray(o,2*T),p.sub(d),u.sub(d),y.sub(f),m.sub(f);let H=1/(y.x*m.y-m.x*y.y);isFinite(H)&&(_.copy(p).multiplyScalar(m.y).addScaledVector(u,-y.y).multiplyScalar(H),g.copy(u).multiplyScalar(y.x).addScaledVector(p,-m.x).multiplyScalar(H),a[A].add(_),a[G].add(_),a[T].add(_),l[A].add(g),l[G].add(g),l[T].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:n.length}]);for(let A=0,G=v.length;A<G;++A){let T=v[A],H=T.start;for(let D=H,N=H+T.count;D<N;D+=3)x(n[D+0],n[D+1],n[D+2])}let M=new I,E=new I,b=new I,C=new I;function S(A){b.fromArray(r,3*A),C.copy(b);let G=a[A];M.copy(G),M.sub(b.multiplyScalar(b.dot(G))).normalize(),E.crossVectors(C,G);let T=E.dot(l[A])<0?-1:1;h[4*A]=M.x,h[4*A+1]=M.y,h[4*A+2]=M.z,h[4*A+3]=T}for(let A=0,G=v.length;A<G;++A){let T=v[A],H=T.start;for(let D=H,N=H+T.count;D<N;D+=3)S(n[D+0]),S(n[D+1]),S(n[D+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new It(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let i=new I,r=new I,o=new I,c=new I,h=new I,a=new I,l=new I,d=new I;if(e)for(let p=0,u=e.count;p<u;p+=3){let f=e.getX(p+0),y=e.getX(p+1),m=e.getX(p+2);i.fromBufferAttribute(t,f),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),l.subVectors(o,r),d.subVectors(i,r),l.cross(d),c.fromBufferAttribute(n,f),h.fromBufferAttribute(n,y),a.fromBufferAttribute(n,m),c.add(l),h.add(l),a.add(l),n.setXYZ(f,c.x,c.y,c.z),n.setXYZ(y,h.x,h.y,h.z),n.setXYZ(m,a.x,a.y,a.z)}else for(let p=0,u=t.count;p<u;p+=3)i.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),l.subVectors(o,r),d.subVectors(i,r),l.cross(d),n.setXYZ(p+0,l.x,l.y,l.z),n.setXYZ(p+1,l.x,l.y,l.z),n.setXYZ(p+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(c,h){let a=c.array,l=c.itemSize,d=c.normalized,p=new a.constructor(h.length*l),u=0,f=0;for(let y=0,m=h.length;y<m;y++){u=c.isInterleavedBufferAttribute?h[y]*c.data.stride+c.offset:h[y]*l;for(let _=0;_<l;_++)p[f++]=a[u++]}return new It(p,l,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let c in i){let h=e(i[c],n);t.setAttribute(c,h)}let r=this.morphAttributes;for(let c in r){let h=[],a=r[c];for(let l=0,d=a.length;l<d;l++){let p=e(a[l],n);h.push(p)}t.morphAttributes[c]=h}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,h=o.length;c<h;c++){let a=o[c];t.addGroup(a.start,a.count,a.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let a in h)h[a]!==void 0&&(e[a]=h[a]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let a=n[h];e.data.attributes[h]=a.toJSON(e.data)}let i={},r=!1;for(let h in this.morphAttributes){let a=this.morphAttributes[h],l=[];for(let d=0,p=a.length;d<p;d++){let u=a[d];l.push(u.toJSON(e.data))}l.length>0&&(i[h]=l,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let a in i){let l=i[a];this.setAttribute(a,l.clone(t))}let r=e.morphAttributes;for(let a in r){let l=[],d=r[a];for(let p=0,u=d.length;p<u;p++)l.push(d[p].clone(t));this.morphAttributes[a]=l}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let a=0,l=o.length;a<l;a++){let d=o[a];this.addGroup(d.start,d.count,d.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},eh=new Je,Ai=new Jn,Nr=new Sn,th=new I,os=new I,as=new I,cs=new I,Ia=new I,Br=new I,kr=new Ee,Or=new Ee,Fr=new Ee,nh=new I,ih=new I,sh=new I,zr=new I,Vr=new I,w=class extends yt{constructor(e=new ot,t=new Gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let o=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let c=this.morphTargetInfluences;if(r&&c){Br.set(0,0,0);for(let h=0,a=r.length;h<a;h++){let l=c[h],d=r[h];l!==0&&(Ia.fromBufferAttribute(d,e),o?Br.addScaledVector(Ia,l):Br.addScaledVector(Ia.sub(t),l))}t.add(Br)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(r),Ai.copy(e.ray).recast(e.near),Nr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Nr,th)===null||Ai.origin.distanceToSquared(th)>(e.far-e.near)**2))return;eh.copy(r).invert(),Ai.copy(e.ray).applyMatrix4(eh),n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Ai)}}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,c=r.index,h=r.attributes.position,a=r.attributes.uv,l=r.attributes.uv1,d=r.attributes.normal,p=r.groups,u=r.drawRange;if(c!==null)if(Array.isArray(o))for(let f=0,y=p.length;f<y;f++){let m=p[f],_=o[m.materialIndex];for(let g=Math.max(m.start,u.start),x=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));g<x;g+=3)i=Wr(this,_,e,n,a,l,d,c.getX(g),c.getX(g+1),c.getX(g+2)),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,u.start),y=Math.min(c.count,u.start+u.count);f<y;f+=3)i=Wr(this,o,e,n,a,l,d,c.getX(f),c.getX(f+1),c.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),t.push(i));else if(h!==void 0)if(Array.isArray(o))for(let f=0,y=p.length;f<y;f++){let m=p[f],_=o[m.materialIndex];for(let g=Math.max(m.start,u.start),x=Math.min(h.count,Math.min(m.start+m.count,u.start+u.count));g<x;g+=3)i=Wr(this,_,e,n,a,l,d,g,g+1,g+2),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,u.start),y=Math.min(h.count,u.start+u.count);f<y;f+=3)i=Wr(this,o,e,n,a,l,d,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}};function Wr(s,e,t,n,i,r,o,c,h,a){s.getVertexPosition(c,os),s.getVertexPosition(h,as),s.getVertexPosition(a,cs);let l=(function(d,p,u,f,y,m,_,g){let x;if(x=p.side===Kt?f.intersectTriangle(_,m,y,!0,g):f.intersectTriangle(y,m,_,p.side===ui,g),x===null)return null;Vr.copy(g),Vr.applyMatrix4(d.matrixWorld);let v=u.ray.origin.distanceTo(Vr);return v<u.near||v>u.far?null:{distance:v,point:Vr.clone(),object:d}})(s,e,t,n,os,as,cs,zr);if(l){i&&(kr.fromBufferAttribute(i,c),Or.fromBufferAttribute(i,h),Fr.fromBufferAttribute(i,a),l.uv=li.getInterpolation(zr,os,as,cs,kr,Or,Fr,new Ee)),r&&(kr.fromBufferAttribute(r,c),Or.fromBufferAttribute(r,h),Fr.fromBufferAttribute(r,a),l.uv1=li.getInterpolation(zr,os,as,cs,kr,Or,Fr,new Ee),l.uv2=l.uv1),o&&(nh.fromBufferAttribute(o,c),ih.fromBufferAttribute(o,h),sh.fromBufferAttribute(o,a),l.normal=li.getInterpolation(zr,os,as,cs,nh,ih,sh,new I),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let d={a:c,b:h,c:a,normal:new I,materialIndex:0};li.getNormal(os,as,cs,d.normal),l.face=d}return l}var k=class s extends ot{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let c=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let h=[],a=[],l=[],d=[],p=0,u=0;function f(y,m,_,g,x,v,M,E,b,C,S){let A=v/b,G=M/C,T=v/2,H=M/2,D=E/2,N=b+1,q=C+1,X=0,z=0,O=new I;for(let V=0;V<q;V++){let $=V*G-H;for(let de=0;de<N;de++){let P=de*A-T;O[y]=P*g,O[m]=$*x,O[_]=D,a.push(O.x,O.y,O.z),O[y]=0,O[m]=0,O[_]=E>0?1:-1,l.push(O.x,O.y,O.z),d.push(de/b),d.push(1-V/C),X+=1}}for(let V=0;V<C;V++)for(let $=0;$<b;$++){let de=p+$+N*V,P=p+$+N*(V+1),U=p+($+1)+N*(V+1),j=p+($+1)+N*V;h.push(de,P,j),h.push(P,U,j),z+=6}c.addGroup(u,z,S),u+=z,p+=X}f("z","y","x",-1,-1,n,t,e,o,r,0),f("z","y","x",1,-1,n,t,-e,o,r,1),f("x","z","y",1,1,e,n,t,i,o,2),f("x","z","y",1,-1,e,n,-t,i,o,3),f("x","y","z",1,-1,e,t,n,i,r,4),f("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(h),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ts(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Yt(s){let e={};for(let t=0;t<s.length;t++){let n=Ts(s[t]);for(let i in n)e[i]=n[i]}return e}function cd(s){return s.getRenderTarget()===null?s.outputColorSpace:dt.workingColorSpace}var lu={clone:Ts,merge:Yt},Kn=class extends Rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ts(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},hr=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=bs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ft=class extends hr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*cr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Es*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*cr*Math.atan(Math.tan(.5*Es*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Es*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,a=o.fullHeight;r+=o.offsetX*i/h,t-=o.offsetY*n/a,i*=o.width/h,n*=o.height/a}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ls=-90,oc=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ft(ls,1,e,t);i.layers=this.layers,this.add(i);let r=new Ft(ls,1,e,t);r.layers=this.layers,this.add(r);let o=new Ft(ls,1,e,t);o.layers=this.layers,this.add(o);let c=new Ft(ls,1,e,t);c.layers=this.layers,this.add(c);let h=new Ft(ls,1,e,t);h.layers=this.layers,this.add(h);let a=new Ft(ls,1,e,t);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,c,h]=t;for(let a of t)this.remove(a);if(e===bs)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else{if(e!==mo)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1)}for(let a of t)this.add(a),a.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,c,h,a,l]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,c),e.setRenderTarget(n,3,i),e.render(t,h),e.setRenderTarget(n,4,i),e.render(t,a),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,l),e.setRenderTarget(d,p,u),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},bo=class extends hn{constructor(e,t,n,i,r,o,c,h,a,l){super(e=e!==void 0?e:[],t=t!==void 0?t:_s,n,i,r,o,c,h,a,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ac=class extends Zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(nr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ni?Mt:Dn),this.texture=new bo(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:sn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new k(5,5,5),r=new Kn({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:0});r.uniforms.tEquirect.value=t;let o=new w(i,r),c=t.minFilter;return t.minFilter===co&&(t.minFilter=sn),new oc(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Da=new I,hu=new I,du=new Ke,Jt=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Da.subVectors(n,t).cross(hu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Da),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||du.getNormalMatrix(e),i=this.coplanarPoint(Da).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ci=new Sn,Xr=new I,Ss=class{constructor(e=new Jt,t=new Jt,n=new Jt,i=new Jt,r=new Jt,o=new Jt){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(i),c[4].copy(r),c[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,r=i[0],o=i[1],c=i[2],h=i[3],a=i[4],l=i[5],d=i[6],p=i[7],u=i[8],f=i[9],y=i[10],m=i[11],_=i[12],g=i[13],x=i[14],v=i[15];if(n[0].setComponents(h-r,p-a,m-u,v-_).normalize(),n[1].setComponents(h+r,p+a,m+u,v+_).normalize(),n[2].setComponents(h+o,p+l,m+f,v+g).normalize(),n[3].setComponents(h-o,p-l,m-f,v-g).normalize(),n[4].setComponents(h-c,p-d,m-y,v-x).normalize(),t===bs)n[5].setComponents(h+c,p+d,m+y,v+x).normalize();else{if(t!==mo)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(c,d,y,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(e){return Ci.center.set(0,0,0),Ci.radius=.7071067811865476,Ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Xr.x=i.normal.x>0?e.max.x:e.min.x,Xr.y=i.normal.y>0?e.max.y:e.min.y,Xr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ld(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function uu(s,e){let t=e.isWebGL2,n=new WeakMap;return{get:function(i){return i.isInterleavedBufferAttribute&&(i=i.data),n.get(i)},remove:function(i){i.isInterleavedBufferAttribute&&(i=i.data);let r=n.get(i);r&&(s.deleteBuffer(r.buffer),n.delete(i))},update:function(i,r){if(i.isGLBufferAttribute){let c=n.get(i);return void((!c||c.version<i.version)&&n.set(i,{buffer:i.buffer,type:i.type,bytesPerElement:i.elementSize,version:i.version}))}i.isInterleavedBufferAttribute&&(i=i.data);let o=n.get(i);if(o===void 0)n.set(i,(function(c,h){let a=c.array,l=c.usage,d=a.byteLength,p=s.createBuffer(),u;if(s.bindBuffer(h,p),s.bufferData(h,a,l),c.onUploadCallback(),a instanceof Float32Array)u=s.FLOAT;else if(a instanceof Uint16Array)if(c.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");u=s.HALF_FLOAT}else u=s.UNSIGNED_SHORT;else if(a instanceof Int16Array)u=s.SHORT;else if(a instanceof Uint32Array)u=s.UNSIGNED_INT;else if(a instanceof Int32Array)u=s.INT;else if(a instanceof Int8Array)u=s.BYTE;else if(a instanceof Uint8Array)u=s.UNSIGNED_BYTE;else{if(!(a instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);u=s.UNSIGNED_BYTE}return{buffer:p,type:u,bytesPerElement:a.BYTES_PER_ELEMENT,version:c.version,size:d}})(i,r));else if(o.version<i.version){if(o.size!==i.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(c,h,a){let l=h.array,d=h._updateRange,p=h.updateRanges;if(s.bindBuffer(a,c),d.count===-1&&p.length===0&&s.bufferSubData(a,0,l),p.length!==0){for(let u=0,f=p.length;u<f;u++){let y=p[u];t?s.bufferSubData(a,y.start*l.BYTES_PER_ELEMENT,l,y.start,y.count):s.bufferSubData(a,y.start*l.BYTES_PER_ELEMENT,l.subarray(y.start,y.start+y.count))}h.clearUpdateRanges()}d.count!==-1&&(t?s.bufferSubData(a,d.offset*l.BYTES_PER_ELEMENT,l,d.offset,d.count):s.bufferSubData(a,d.offset*l.BYTES_PER_ELEMENT,l.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()})(o.buffer,i,r),o.version=i.version}}}}var rn=class s extends ot{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,c=Math.floor(n),h=Math.floor(i),a=c+1,l=h+1,d=e/c,p=t/h,u=[],f=[],y=[],m=[];for(let _=0;_<l;_++){let g=_*p-o;for(let x=0;x<a;x++){let v=x*d-r;f.push(v,-g,0),y.push(0,0,1),m.push(x/c),m.push(1-_/h)}}for(let _=0;_<h;_++)for(let g=0;g<c;g++){let x=g+a*_,v=g+a*(_+1),M=g+1+a*(_+1),E=g+1+a*_;u.push(x,v,E),u.push(v,M,E)}this.setIndex(u),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(y,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Ze={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Pe={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Ln={basic:{uniforms:Yt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Yt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new be(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Yt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Yt([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Yt([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new be(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Yt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Yt([Pe.points,Pe.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Yt([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Yt([Pe.common,Pe.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Yt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Yt([Pe.sprite,Pe.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Yt([Pe.common,Pe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Yt([Pe.lights,Pe.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Ln.physical={uniforms:Yt([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var jr={r:0,b:0,g:0};function pu(s,e,t,n,i,r,o){let c=new be(0),h,a,l=r===!0?0:1,d=null,p=0,u=null;function f(y,m){y.getRGB(jr,cd(s)),n.buffers.color.setClear(jr.r,jr.g,jr.b,m,o)}return{getClearColor:function(){return c},setClearColor:function(y,m=1){c.set(y),l=m,f(c,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(c,l)},render:function(y,m){let _=!1,g=m.isScene===!0?m.background:null;g&&g.isTexture&&(g=(m.backgroundBlurriness>0?t:e).get(g)),g===null?f(c,l):g&&g.isColor&&(f(g,1),_=!0);let x=s.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,o):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),g&&(g.isCubeTexture||g.mapping===qo)?(a===void 0&&(a=new w(new k(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:Ts(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(v,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(a)),a.material.uniforms.envMap.value=g,a.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,a.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,a.material.toneMapped=dt.getTransfer(g.colorSpace)!==gt,d===g&&p===g.version&&u===s.toneMapping||(a.material.needsUpdate=!0,d=g,p=g.version,u=s.toneMapping),a.layers.enableAll(),y.unshift(a,a.geometry,a.material,0,0,null)):g&&g.isTexture&&(h===void 0&&(h=new w(new rn(2,2),new Kn({name:"BackgroundMaterial",uniforms:Ts(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=g,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=dt.getTransfer(g.colorSpace)!==gt,g.matrixAutoUpdate===!0&&g.updateMatrix(),h.material.uniforms.uvTransform.value.copy(g.matrix),d===g&&p===g.version&&u===s.toneMapping||(h.material.needsUpdate=!0,d=g,p=g.version,u=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}}}function fu(s,e,t,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,c={},h=u(null),a=h,l=!1;function d(M){return n.isWebGL2?s.bindVertexArray(M):r.bindVertexArrayOES(M)}function p(M){return n.isWebGL2?s.deleteVertexArray(M):r.deleteVertexArrayOES(M)}function u(M){let E=[],b=[],C=[];for(let S=0;S<i;S++)E[S]=0,b[S]=0,C[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:b,attributeDivisors:C,object:M,attributes:{},index:null}}function f(){let M=a.newAttributes;for(let E=0,b=M.length;E<b;E++)M[E]=0}function y(M){m(M,0)}function m(M,E){let b=a.newAttributes,C=a.enabledAttributes,S=a.attributeDivisors;b[M]=1,C[M]===0&&(s.enableVertexAttribArray(M),C[M]=1),S[M]!==E&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](M,E),S[M]=E)}function _(){let M=a.newAttributes,E=a.enabledAttributes;for(let b=0,C=E.length;b<C;b++)E[b]!==M[b]&&(s.disableVertexAttribArray(b),E[b]=0)}function g(M,E,b,C,S,A,G){G===!0?s.vertexAttribIPointer(M,E,b,S,A):s.vertexAttribPointer(M,E,b,C,S,A)}function x(){v(),l=!0,a!==h&&(a=h,d(a.object))}function v(){h.geometry=null,h.program=null,h.wireframe=!1}return{setup:function(M,E,b,C,S){let A=!1;if(o){let G=(function(T,H,D){let N=D.wireframe===!0,q=c[T.id];q===void 0&&(q={},c[T.id]=q);let X=q[H.id];X===void 0&&(X={},q[H.id]=X);let z=X[N];return z===void 0&&(z=u(n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()),X[N]=z),z})(C,b,E);a!==G&&(a=G,d(a.object)),A=(function(T,H,D,N){let q=a.attributes,X=H.attributes,z=0,O=D.getAttributes();for(let V in O)if(O[V].location>=0){let $=q[V],de=X[V];if(de===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(de=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(de=T.instanceColor)),$===void 0||$.attribute!==de||de&&$.data!==de.data)return!0;z++}return a.attributesNum!==z||a.index!==N})(M,C,b,S),A&&(function(T,H,D,N){let q={},X=H.attributes,z=0,O=D.getAttributes();for(let V in O)if(O[V].location>=0){let $=X[V];$===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&($=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&($=T.instanceColor));let de={};de.attribute=$,$&&$.data&&(de.data=$.data),q[V]=de,z++}a.attributes=q,a.attributesNum=z,a.index=N})(M,C,b,S)}else{let G=E.wireframe===!0;a.geometry===C.id&&a.program===b.id&&a.wireframe===G||(a.geometry=C.id,a.program=b.id,a.wireframe=G,A=!0)}S!==null&&t.update(S,s.ELEMENT_ARRAY_BUFFER),(A||l)&&(l=!1,(function(G,T,H,D){if(n.isWebGL2===!1&&(G.isInstancedMesh||D.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;f();let N=D.attributes,q=H.getAttributes(),X=T.defaultAttributeValues;for(let z in q){let O=q[z];if(O.location>=0){let V=N[z];if(V===void 0&&(z==="instanceMatrix"&&G.instanceMatrix&&(V=G.instanceMatrix),z==="instanceColor"&&G.instanceColor&&(V=G.instanceColor)),V!==void 0){let $=V.normalized,de=V.itemSize,P=t.get(V);if(P===void 0)continue;let U=P.buffer,j=P.type,ce=P.bytesPerElement,F=n.isWebGL2===!0&&(j===s.INT||j===s.UNSIGNED_INT||V.gpuType===Jh);if(V.isInterleavedBufferAttribute){let ae=V.data,Y=ae.stride,Z=V.offset;if(ae.isInstancedInterleavedBuffer){for(let re=0;re<O.locationSize;re++)m(O.location+re,ae.meshPerAttribute);G.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let re=0;re<O.locationSize;re++)y(O.location+re);s.bindBuffer(s.ARRAY_BUFFER,U);for(let re=0;re<O.locationSize;re++)g(O.location+re,de/O.locationSize,j,$,Y*ce,(Z+de/O.locationSize*re)*ce,F)}else{if(V.isInstancedBufferAttribute){for(let ae=0;ae<O.locationSize;ae++)m(O.location+ae,V.meshPerAttribute);G.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ae=0;ae<O.locationSize;ae++)y(O.location+ae);s.bindBuffer(s.ARRAY_BUFFER,U);for(let ae=0;ae<O.locationSize;ae++)g(O.location+ae,de/O.locationSize,j,$,de*ce,de/O.locationSize*ae*ce,F)}}else if(X!==void 0){let $=X[z];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(O.location,$);break;case 3:s.vertexAttrib3fv(O.location,$);break;case 4:s.vertexAttrib4fv(O.location,$);break;default:s.vertexAttrib1fv(O.location,$)}}}}_()})(M,E,b,C),S!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(S).buffer))},reset:x,resetDefaultState:v,dispose:function(){x();for(let M in c){let E=c[M];for(let b in E){let C=E[b];for(let S in C)p(C[S].object),delete C[S];delete E[b]}delete c[M]}},releaseStatesOfGeometry:function(M){if(c[M.id]===void 0)return;let E=c[M.id];for(let b in E){let C=E[b];for(let S in C)p(C[S].object),delete C[S];delete E[b]}delete c[M.id]},releaseStatesOfProgram:function(M){for(let E in c){let b=c[E];if(b[M.id]===void 0)continue;let C=b[M.id];for(let S in C)p(C[S].object),delete C[S];delete b[M.id]}},initAttributes:f,enableAttribute:y,disableUnusedAttributes:_}}function mu(s,e,t,n){let i=n.isWebGL2,r;this.setMode=function(o){r=o},this.render=function(o,c){s.drawArrays(r,o,c),t.update(c,r,1)},this.renderInstances=function(o,c,h){if(h===0)return;let a,l;if(i)a=s,l="drawArraysInstanced";else if(a=e.get("ANGLE_instanced_arrays"),l="drawArraysInstancedANGLE",a===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");a[l](r,o,c,h),t.update(c,r,h)},this.renderMultiDraw=function(o,c,h){if(h===0)return;let a=e.get("WEBGL_multi_draw");if(a===null)for(let l=0;l<h;l++)this.render(o[l],c[l]);else{a.multiDrawArraysWEBGL(r,o,0,c,0,h);let l=0;for(let d=0;d<h;d++)l+=c[d];t.update(l,r,1)}}}function gu(s,e,t){let n;function i(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let r=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",c=i(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let h=r||e.has("WEBGL_draw_buffers"),a=t.logarithmicDepthBuffer===!0,l=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_TEXTURE_SIZE),u=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),m=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),g=d>0,x=r||e.has("OES_texture_float");return{isWebGL2:r,drawBuffers:h,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:i,precision:o,logarithmicDepthBuffer:a,maxTextures:l,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:u,maxAttributes:f,maxVertexUniforms:y,maxVaryings:m,maxFragmentUniforms:_,vertexTextures:g,floatFragmentTextures:x,floatVertexTextures:g&&x,maxSamples:r?s.getParameter(s.MAX_SAMPLES):0}}function yu(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Jt,c=new Ke,h={value:null,needsUpdate:!1};function a(l,d,p,u){let f=l!==null?l.length:0,y=null;if(f!==0){if(y=h.value,u!==!0||y===null){let m=p+4*f,_=d.matrixWorldInverse;c.getNormalMatrix(_),(y===null||y.length<m)&&(y=new Float32Array(m));for(let g=0,x=p;g!==f;++g,x+=4)o.copy(l[g]).applyMatrix4(_,c),o.normal.toArray(y,x),y[x+3]=o.constant}h.value=y,h.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,y}this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(l,d){let p=l.length!==0||d||n!==0||i;return i=d,n=l.length,p},this.beginShadows=function(){r=!0,a(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,d){t=a(l,d,0)},this.setState=function(l,d,p){let u=l.clippingPlanes,f=l.clipIntersection,y=l.clipShadows,m=s.get(l);if(!i||u===null||u.length===0||r&&!y)r?a(null):(function(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let _=r?0:n,g=4*_,x=m.clippingState||null;h.value=x,x=a(u,d,g,p);for(let v=0;v!==g;++v)x[v]=t[v];m.clippingState=x,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=_}}}function Eu(s){let e=new WeakMap;function t(i,r){return r===Ja?i.mapping=_s:r===Ka&&(i.mapping=Ms),i}function n(i){let r=i.target;r.removeEventListener("dispose",n);let o=e.get(r);o!==void 0&&(e.delete(r),o.dispose())}return{get:function(i){if(i&&i.isTexture){let r=i.mapping;if(r===Ja||r===Ka){if(e.has(i))return t(e.get(i).texture,i.mapping);{let o=i.image;if(o&&o.height>0){let c=new ac(o.height/2);return c.fromEquirectangularTexture(s,i),e.set(i,c),i.addEventListener("dispose",n),t(c.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var To=class extends hr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,c=i+t,h=i-t;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=a*this.view.offsetX,o=r+a*this.view.width,c-=l*this.view.offsetY,h=c-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,c,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rh=[.125,.215,.35,.446,.526,.582],qs=20,Ua=new To,oh=new be,Ga=null,Na=0,Ba=0,Pi=(1+Math.sqrt(5))/2,hs=1/Pi,ah=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,Pi,hs),new I(0,Pi,-hs),new I(hs,0,Pi),new I(-hs,0,Pi),new I(Pi,hs,0),new I(-Pi,hs,0)],So=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Ga=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Ba=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ga,Na,Ba),e.scissorTest=!1,$r(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_s||e.mapping===Ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ga=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Ba=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:ar,format:In,colorSpace:Yn,depthBuffer:!1},i=ch(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ch(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(o){let c=[],h=[],a=[],l=o,d=o-4+1+rh.length;for(let p=0;p<d;p++){let u=Math.pow(2,l);h.push(u);let f=1/u;p>o-4?f=rh[p-o+4-1]:p===0&&(f=0),a.push(f);let y=1/(u-2),m=-y,_=1+y,g=[m,m,_,m,_,_,m,m,_,_,m,_],x=6,v=6,M=3,E=2,b=1,C=new Float32Array(M*v*x),S=new Float32Array(E*v*x),A=new Float32Array(b*v*x);for(let T=0;T<x;T++){let H=T%3*2/3-1,D=T>2?0:-1,N=[H,D,0,H+2/3,D,0,H+2/3,D+1,0,H,D,0,H+2/3,D+1,0,H,D+1,0];C.set(N,M*v*T),S.set(g,E*v*T);let q=[T,T,T,T,T,T];A.set(q,b*v*T)}let G=new ot;G.setAttribute("position",new It(C,M)),G.setAttribute("uv",new It(S,E)),G.setAttribute("faceIndex",new It(A,b)),c.push(G),l>4&&l--}return{lodPlanes:c,sizeLods:h,sigmas:a}})(r)),this._blurMaterial=(function(o,c,h){let a=new Float32Array(qs),l=new I(0,1,0);return new Kn({name:"SphericalGaussianBlur",defines:{n:qs,CUBEUV_TEXEL_WIDTH:1/c,CUBEUV_TEXEL_HEIGHT:1/h,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:tl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(r,e,t)}return i}_compileMaterial(e){let t=new w(this._lodPlanes[0],e);this._renderer.compile(t,Ua)}_sceneToCubeUV(e,t,n,i){let r=new Ft(90,1,t,n),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,a=h.autoClear,l=h.toneMapping;h.getClearColor(oh),h.toneMapping=hi,h.autoClear=!1;let d=new Gt({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),p=new w(new k,d),u=!1,f=e.background;f?f.isColor&&(d.color.copy(f),e.background=null,u=!0):(d.color.copy(oh),u=!0);for(let y=0;y<6;y++){let m=y%3;m===0?(r.up.set(0,o[y],0),r.lookAt(c[y],0,0)):m===1?(r.up.set(0,0,o[y]),r.lookAt(0,c[y],0)):(r.up.set(0,o[y],0),r.lookAt(0,0,c[y]));let _=this._cubeSize;$r(i,m*_,y>2?_:0,_,_),h.setRenderTarget(i),u&&h.render(p,r),h.render(e,r)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=l,h.autoClear=a,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===_s||e.mapping===Ms;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=hh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lh());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new w(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let c=this._cubeSize;$r(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ua)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=ah[(i-1)%ah.length];this._blur(e,i-1,i,r,o)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,c){let h=this._renderer,a=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=new w(this._lodPlanes[i],a),d=a.uniforms,p=this._sizeLods[n]-1,u=isFinite(r)?Math.PI/(2*p):2*Math.PI/39,f=r/u,y=isFinite(r)?1+Math.floor(3*f):qs;y>qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${y} samples when the maximum is set to 20`);let m=[],_=0;for(let v=0;v<qs;++v){let M=v/f,E=Math.exp(-M*M/2);m.push(E),v===0?_+=E:v<y&&(_+=2*E)}for(let v=0;v<m.length;v++)m[v]=m[v]/_;d.envMap.value=e.texture,d.samples.value=y,d.weights.value=m,d.latitudinal.value=o==="latitudinal",c&&(d.poleAxis.value=c);let{_lodMax:g}=this;d.dTheta.value=u,d.mipInt.value=g-n;let x=this._sizeLods[i];$r(t,3*x*(i>g-4?i-g+4:0),4*(this._cubeSize-x),3*x,2*x),h.setRenderTarget(t),h.render(l,Ua)}};function ch(s,e,t){let n=new Zn(s,e,t);return n.texture.mapping=qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $r(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function lh(){return new Kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function hh(){return new Kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tl(),fragmentShader:`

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
	`}function vu(s){let e=new WeakMap,t=null;function n(i){let r=i.target;r.removeEventListener("dispose",n);let o=e.get(r);o!==void 0&&(e.delete(r),o.dispose())}return{get:function(i){if(i&&i.isTexture){let r=i.mapping,o=r===Ja||r===Ka,c=r===_s||r===Ms;if(o||c){if(i.isRenderTargetTexture&&i.needsPMREMUpdate===!0){i.needsPMREMUpdate=!1;let h=e.get(i);return t===null&&(t=new So(s)),h=o?t.fromEquirectangular(i,h):t.fromCubemap(i,h),e.set(i,h),h.texture}if(e.has(i))return e.get(i).texture;{let h=i.image;if(o&&h&&h.height>0||c&&h&&(function(a){let l=0,d=6;for(let p=0;p<d;p++)a[p]!==void 0&&l++;return l===d})(h)){t===null&&(t=new So(s));let a=o?t.fromEquirectangular(i):t.fromCubemap(i);return e.set(i,a),i.addEventListener("dispose",n),a.texture}return null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function xu(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function _u(s,e,t,n){let i={},r=new WeakMap;function o(h){let a=h.target;a.index!==null&&e.remove(a.index);for(let d in a.attributes)e.remove(a.attributes[d]);for(let d in a.morphAttributes){let p=a.morphAttributes[d];for(let u=0,f=p.length;u<f;u++)e.remove(p[u])}a.removeEventListener("dispose",o),delete i[a.id];let l=r.get(a);l&&(e.remove(l),r.delete(a)),n.releaseStatesOfGeometry(a),a.isInstancedBufferGeometry===!0&&delete a._maxInstanceCount,t.memory.geometries--}function c(h){let a=[],l=h.index,d=h.attributes.position,p=0;if(l!==null){let y=l.array;p=l.version;for(let m=0,_=y.length;m<_;m+=3){let g=y[m+0],x=y[m+1],v=y[m+2];a.push(g,x,x,v,v,g)}}else{if(d===void 0)return;{let y=d.array;p=d.version;for(let m=0,_=y.length/3-1;m<_;m+=3){let g=m+0,x=m+1,v=m+2;a.push(g,x,x,v,v,g)}}}let u=new(od(a)?wo:Mo)(a,1);u.version=p;let f=r.get(h);f&&e.remove(f),r.set(h,u)}return{get:function(h,a){return i[a.id]===!0||(a.addEventListener("dispose",o),i[a.id]=!0,t.memory.geometries++),a},update:function(h){let a=h.attributes;for(let d in a)e.update(a[d],s.ARRAY_BUFFER);let l=h.morphAttributes;for(let d in l){let p=l[d];for(let u=0,f=p.length;u<f;u++)e.update(p[u],s.ARRAY_BUFFER)}},getWireframeAttribute:function(h){let a=r.get(h);if(a){let l=h.index;l!==null&&a.version<l.version&&c(h)}else c(h);return r.get(h)}}}function Mu(s,e,t,n){let i=n.isWebGL2,r,o,c;this.setMode=function(h){r=h},this.setIndex=function(h){o=h.type,c=h.bytesPerElement},this.render=function(h,a){s.drawElements(r,a,o,h*c),t.update(a,r,1)},this.renderInstances=function(h,a,l){if(l===0)return;let d,p;if(i)d=s,p="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",d===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");d[p](r,a,o,h*c,l),t.update(a,r,l)},this.renderMultiDraw=function(h,a,l){if(l===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l;p++)this.render(h[p]/c,a[p]);else{d.multiDrawElementsWEBGL(r,a,0,o,h,0,l);let p=0;for(let u=0;u<l;u++)p+=a[u];t.update(p,r,1)}}}function wu(s){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case s.TRIANGLES:e.triangles+=i*(t/3);break;case s.LINES:e.lines+=i*(t/2);break;case s.LINE_STRIP:e.lines+=i*(t-1);break;case s.LINE_LOOP:e.lines+=i*t;break;case s.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function bu(s,e){return s[0]-e[0]}function Tu(s,e){return Math.abs(e[1])-Math.abs(s[1])}function Su(s,e,t){let n={},i=new Float32Array(8),r=new WeakMap,o=new ft,c=[];for(let h=0;h<8;h++)c[h]=[h,0];return{update:function(h,a,l){let d=h.morphTargetInfluences;if(e.isWebGL2===!0){let p=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=p!==void 0?p.length:0,f=r.get(a);if(f===void 0||f.count!==u){let H=function(){G.dispose(),r.delete(a),a.removeEventListener("dispose",H)};f!==void 0&&f.texture.dispose();let _=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],b=0;_===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let C=a.attributes.position.count*b,S=1;C>e.maxTextureSize&&(S=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let A=new Float32Array(C*S*4*u),G=new xo(A,C,S,u);G.type=ci,G.needsUpdate=!0;let T=4*b;for(let D=0;D<u;D++){let N=v[D],q=M[D],X=E[D],z=C*S*4*D;for(let O=0;O<N.count;O++){let V=O*T;_===!0&&(o.fromBufferAttribute(N,O),A[z+V+0]=o.x,A[z+V+1]=o.y,A[z+V+2]=o.z,A[z+V+3]=0),g===!0&&(o.fromBufferAttribute(q,O),A[z+V+4]=o.x,A[z+V+5]=o.y,A[z+V+6]=o.z,A[z+V+7]=0),x===!0&&(o.fromBufferAttribute(X,O),A[z+V+8]=o.x,A[z+V+9]=o.y,A[z+V+10]=o.z,A[z+V+11]=X.itemSize===4?o.w:1)}}f={count:u,texture:G,size:new Ee(C,S)},r.set(a,f),a.addEventListener("dispose",H)}let y=0;for(let _=0;_<d.length;_++)y+=d[_];let m=a.morphTargetsRelative?1:1-y;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",d),l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}else{let p=d===void 0?0:d.length,u=n[a.id];if(u===void 0||u.length!==p){u=[];for(let g=0;g<p;g++)u[g]=[g,0];n[a.id]=u}for(let g=0;g<p;g++){let x=u[g];x[0]=g,x[1]=d[g]}u.sort(Tu);for(let g=0;g<8;g++)g<p&&u[g][1]?(c[g][0]=u[g][0],c[g][1]=u[g][1]):(c[g][0]=Number.MAX_SAFE_INTEGER,c[g][1]=0);c.sort(bu);let f=a.morphAttributes.position,y=a.morphAttributes.normal,m=0;for(let g=0;g<8;g++){let x=c[g],v=x[0],M=x[1];v!==Number.MAX_SAFE_INTEGER&&M?(f&&a.getAttribute("morphTarget"+g)!==f[v]&&a.setAttribute("morphTarget"+g,f[v]),y&&a.getAttribute("morphNormal"+g)!==y[v]&&a.setAttribute("morphNormal"+g,y[v]),i[g]=M,m+=M):(f&&a.hasAttribute("morphTarget"+g)===!0&&a.deleteAttribute("morphTarget"+g),y&&a.hasAttribute("morphNormal"+g)===!0&&a.deleteAttribute("morphNormal"+g),i[g]=0)}let _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",i)}}}}function Ru(s,e,t,n){let i=new WeakMap;function r(o){let c=o.target;c.removeEventListener("dispose",r),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:function(o){let c=n.render.frame,h=o.geometry,a=e.get(o,h);if(i.get(a)!==c&&(e.update(a),i.set(a,c)),o.isInstancedMesh&&(o.hasEventListener("dispose",r)===!1&&o.addEventListener("dispose",r),i.get(o)!==c&&(t.update(o.instanceMatrix,s.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,s.ARRAY_BUFFER),i.set(o,c))),o.isSkinnedMesh){let l=o.skeleton;i.get(l)!==c&&(l.update(),i.set(l,c))}return a},dispose:function(){i=new WeakMap}}}var Ro=class extends hn{constructor(e,t,n,i,r,o,c,h,a,l){if((l=l!==void 0?l:Gi)!==Gi&&l!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&l===Gi&&(n=ai),n===void 0&&l===ws&&(n=Ui),super(null,i,r,o,c,h,l,n,a),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=c!==void 0?c:Zt,this.minFilter=h!==void 0?h:Zt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},hd=new hn,dd=new Ro(1,1);dd.compareFunction=515;var ud=new xo,pd=new rc,fd=new bo,dh=[],uh=[],ph=new Float32Array(16),fh=new Float32Array(9),mh=new Float32Array(4);function Ls(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=dh[i];if(r===void 0&&(r=new Float32Array(i),dh[i]=r),e!==0){n.toArray(r,0);for(let o=1,c=0;o!==e;++o)c+=t,s[o].toArray(r,c)}return r}function Nt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Bt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Zo(s,e){let t=uh[e];t===void 0&&(t=new Int32Array(e),uh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Au(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Cu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2fv(this.addr,e),Bt(t,e)}}function Pu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;s.uniform3fv(this.addr,e),Bt(t,e)}}function Hu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4fv(this.addr,e),Bt(t,e)}}function Lu(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Nt(t,n))return;mh.set(n),s.uniformMatrix2fv(this.addr,!1,mh),Bt(t,n)}}function Iu(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Nt(t,n))return;fh.set(n),s.uniformMatrix3fv(this.addr,!1,fh),Bt(t,n)}}function Du(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Nt(t,n))return;ph.set(n),s.uniformMatrix4fv(this.addr,!1,ph),Bt(t,n)}}function Uu(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Gu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2iv(this.addr,e),Bt(t,e)}}function Nu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;s.uniform3iv(this.addr,e),Bt(t,e)}}function Bu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4iv(this.addr,e),Bt(t,e)}}function ku(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Ou(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2uiv(this.addr,e),Bt(t,e)}}function Fu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;s.uniform3uiv(this.addr,e),Bt(t,e)}}function zu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4uiv(this.addr,e),Bt(t,e)}}function Vu(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?dd:hd;t.setTexture2D(e||r,i)}function Wu(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||pd,i)}function Xu(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||fd,i)}function ju(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ud,i)}function $u(s,e){s.uniform1fv(this.addr,e)}function qu(s,e){let t=Ls(e,this.size,2);s.uniform2fv(this.addr,t)}function Yu(s,e){let t=Ls(e,this.size,3);s.uniform3fv(this.addr,t)}function Zu(s,e){let t=Ls(e,this.size,4);s.uniform4fv(this.addr,t)}function Ju(s,e){let t=Ls(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Ku(s,e){let t=Ls(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Qu(s,e){let t=Ls(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function ep(s,e){s.uniform1iv(this.addr,e)}function tp(s,e){s.uniform2iv(this.addr,e)}function np(s,e){s.uniform3iv(this.addr,e)}function ip(s,e){s.uniform4iv(this.addr,e)}function sp(s,e){s.uniform1uiv(this.addr,e)}function rp(s,e){s.uniform2uiv(this.addr,e)}function op(s,e){s.uniform3uiv(this.addr,e)}function ap(s,e){s.uniform4uiv(this.addr,e)}function cp(s,e,t){let n=this.cache,i=e.length,r=Zo(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||hd,r[o])}function lp(s,e,t){let n=this.cache,i=e.length,r=Zo(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||pd,r[o])}function hp(s,e,t){let n=this.cache,i=e.length,r=Zo(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||fd,r[o])}function dp(s,e,t){let n=this.cache,i=e.length,r=Zo(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||ud,r[o])}var cc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return Au;case 35664:return Cu;case 35665:return Pu;case 35666:return Hu;case 35674:return Lu;case 35675:return Iu;case 35676:return Du;case 5124:case 35670:return Uu;case 35667:case 35671:return Gu;case 35668:case 35672:return Nu;case 35669:case 35673:return Bu;case 5125:return ku;case 36294:return Ou;case 36295:return Fu;case 36296:return zu;case 35678:case 36198:case 36298:case 36306:case 35682:return Vu;case 35679:case 36299:case 36307:return Wu;case 35680:case 36300:case 36308:case 36293:return Xu;case 36289:case 36303:case 36311:case 36292:return ju}})(t.type)}},lc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return $u;case 35664:return qu;case 35665:return Yu;case 35666:return Zu;case 35674:return Ju;case 35675:return Ku;case 35676:return Qu;case 5124:case 35670:return ep;case 35667:case 35671:return tp;case 35668:case 35672:return np;case 35669:case 35673:return ip;case 5125:return sp;case 36294:return rp;case 36295:return op;case 36296:return ap;case 35678:case 36198:case 36298:case 36306:case 35682:return cp;case 35679:case 36299:case 36307:return lp;case 35680:case 36300:case 36308:case 36293:return hp;case 36289:case 36303:case 36311:case 36292:return dp}})(t.type)}},hc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let c=i[r];c.setValue(e,t[c.id],n)}}},ka=/(\w+)(\])?(\[|\.)?/g;function gh(s,e){s.seq.push(e),s.map[e.id]=e}function up(s,e,t){let n=s.name,i=n.length;for(ka.lastIndex=0;;){let r=ka.exec(n),o=ka.lastIndex,c=r[1],h=r[2]==="]",a=r[3];if(h&&(c|=0),a===void 0||a==="["&&o+2===i){gh(t,a===void 0?new cc(c,s,e):new lc(c,s,e));break}{let l=t.map[c];l===void 0&&(l=new hc(c),gh(t,l)),t=l}}}var xs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i);up(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let c=t[r],h=n[c.id];h.needsUpdate!==!1&&c.setValue(e,h.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function yh(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var pp=37297,fp=0;function Eh(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+(function(c,h){let a=c.split(`
`),l=[],d=Math.max(h-6,0),p=Math.min(h+6,a.length);for(let u=d;u<p;u++){let f=u+1;l.push(`${f===h?">":" "} ${f}: ${a[u]}`)}return l.join(`
`)})(s.getShaderSource(e),o)}return i}function mp(s,e){let t=(function(n){let i=dt.getPrimaries(dt.workingColorSpace),r=dt.getPrimaries(n),o;switch(i===r?o="":i===fo&&r===po?o="LinearDisplayP3ToLinearSRGB":i===po&&r===fo&&(o="LinearSRGBToLinearDisplayP3"),n){case Yn:case Yo:return[o,"LinearTransferOETF"];case Mt:case el:return[o,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[o,"LinearTransferOETF"]}})(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function gp(s,e){let t;switch(e){case zd:t="Linear";break;case Vd:t="Reinhard";break;case Wd:t="OptimizedCineon";break;case Kc:t="ACESFilmic";break;case jd:t="AgX";break;case Xd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function ds(s){return s!==""}function vh(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yp=/^[ \t]*#include +<([\w\d./]+)>/gm;function dc(s){return s.replace(yp,vp)}var Ep=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function vp(s,e){let t=Ze[e];if(t===void 0){let n=Ep.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return dc(t)}var xp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _h(s){return s.replace(xp,_p)}function _p(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Mh(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Mp(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,c=t.fragmentShader,h=(function(T){let H="SHADOWMAP_TYPE_BASIC";return T.shadowMapType===qh?H="SHADOWMAP_TYPE_PCF":T.shadowMapType===Zc?H="SHADOWMAP_TYPE_PCF_SOFT":T.shadowMapType===$n&&(H="SHADOWMAP_TYPE_VSM"),H})(t),a=(function(T){let H="ENVMAP_TYPE_CUBE";if(T.envMap)switch(T.envMapMode){case _s:case Ms:H="ENVMAP_TYPE_CUBE";break;case qo:H="ENVMAP_TYPE_CUBE_UV"}return H})(t),l=(function(T){let H="ENVMAP_MODE_REFLECTION";return T.envMap&&T.envMapMode===Ms&&(H="ENVMAP_MODE_REFRACTION"),H})(t),d=(function(T){let H="ENVMAP_BLENDING_NONE";if(T.envMap)switch(T.combine){case Yh:H="ENVMAP_BLENDING_MULTIPLY";break;case Od:H="ENVMAP_BLENDING_MIX";break;case Fd:H="ENVMAP_BLENDING_ADD"}return H})(t),p=(function(T){let H=T.envMapCubeUVHeight;if(H===null)return null;let D=Math.log2(H)-2,N=1/H;return{texelWidth:1/(3*Math.max(Math.pow(2,D),112)),texelHeight:N,maxMip:D}})(t),u=t.isWebGL2?"":(function(T){return[T.extensionDerivatives||T.envMapCubeUVHeight||T.bumpMap||T.normalMapTangentSpace||T.clearcoatNormalMap||T.flatShading||T.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(T.extensionFragDepth||T.logarithmicDepthBuffer)&&T.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",T.extensionDrawBuffers&&T.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(T.extensionShaderTextureLOD||T.envMap||T.transmission)&&T.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ds).join(`
`)})(t),f=(function(T){return[T.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ds).join(`
`)})(t),y=(function(T){let H=[];for(let D in T){let N=T[D];N!==!1&&H.push("#define "+D+" "+N)}return H.join(`
`)})(r),m=i.createProgram(),_,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(ds).join(`
`),_.length>0&&(_+=`
`),g=[u,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(ds).join(`
`),g.length>0&&(g+=`
`)):(_=[Mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ds).join(`
`),g=[u,Mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+a:"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==hi?gp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,mp("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ds).join(`
`)),o=dc(o),o=vh(o,t),o=xh(o,t),c=dc(c),c=vh(c,t),c=xh(c,t),o=_h(o),c=_h(c),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[f,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=x+_+o,M=x+g+c,E=yh(i,i.VERTEX_SHADER,v),b=yh(i,i.FRAGMENT_SHADER,M);function C(T){if(s.debug.checkShaderErrors){let H=i.getProgramInfoLog(m).trim(),D=i.getShaderInfoLog(E).trim(),N=i.getShaderInfoLog(b).trim(),q=!0,X=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,E,b);else{let z=Eh(i,E,"vertex"),O=Eh(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+H+`
`+z+`
`+O)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):D!==""&&N!==""||(X=!1);X&&(T.diagnostics={runnable:q,programLog:H,vertexShader:{log:D,prefix:_},fragmentShader:{log:N,prefix:g}})}i.deleteShader(E),i.deleteShader(b),S=new xs(i,m),A=(function(H,D){let N={},q=H.getProgramParameter(D,H.ACTIVE_ATTRIBUTES);for(let X=0;X<q;X++){let z=H.getActiveAttrib(D,X),O=z.name,V=1;z.type===H.FLOAT_MAT2&&(V=2),z.type===H.FLOAT_MAT3&&(V=3),z.type===H.FLOAT_MAT4&&(V=4),N[O]={type:z.type,location:H.getAttribLocation(D,O),locationSize:V}}return N})(i,m)}let S,A;i.attachShader(m,E),i.attachShader(m,b),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m),this.getUniforms=function(){return S===void 0&&C(this),S},this.getAttributes=function(){return A===void 0&&C(this),A};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=i.getProgramParameter(m,pp)),G},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fp++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=b,this}var wp=0,uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new pc(e),t.set(e,n)),n}},pc=class{constructor(e){this.id=wp++,this.code=e,this.usedTimes=0}};function bp(s,e,t,n,i,r,o){let c=new lr,h=new uc,a=[],l=i.isWebGL2,d=i.logarithmicDepthBuffer,p=i.vertexTextures,u=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(m){return m===0?"uv":`uv${m}`}return{getParameters:function(m,_,g,x,v){let M=x.fog,E=v.geometry,b=m.isMeshStandardMaterial?x.environment:null,C=(m.isMeshStandardMaterial?t:e).get(m.envMap||b),S=C&&C.mapping===qo?C.image.height:null,A=f[m.type];m.precision!==null&&(u=i.getMaxPrecision(m.precision),u!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",u,"instead."));let G=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,T=G!==void 0?G.length:0,H,D,N,q,X=0;if(E.morphAttributes.position!==void 0&&(X=1),E.morphAttributes.normal!==void 0&&(X=2),E.morphAttributes.color!==void 0&&(X=3),A){let pt=Ln[A];H=pt.vertexShader,D=pt.fragmentShader}else H=m.vertexShader,D=m.fragmentShader,h.update(m),N=h.getVertexShaderID(m),q=h.getFragmentShaderID(m);let z=s.getRenderTarget(),O=v.isInstancedMesh===!0,V=v.isBatchedMesh===!0,$=!!m.map,de=!!m.matcap,P=!!C,U=!!m.aoMap,j=!!m.lightMap,ce=!!m.bumpMap,F=!!m.normalMap,ae=!!m.displacementMap,Y=!!m.emissiveMap,Z=!!m.metalnessMap,re=!!m.roughnessMap,me=m.anisotropy>0,se=m.clearcoat>0,L=m.iridescence>0,ue=m.sheen>0,te=m.transmission>0,ie=me&&!!m.anisotropyMap,ge=se&&!!m.clearcoatMap,Se=se&&!!m.clearcoatNormalMap,Ae=se&&!!m.clearcoatRoughnessMap,Ie=L&&!!m.iridescenceMap,Xe=L&&!!m.iridescenceThicknessMap,Ue=ue&&!!m.sheenColorMap,K=ue&&!!m.sheenRoughnessMap,ve=!!m.specularMap,De=!!m.specularColorMap,ye=!!m.specularIntensityMap,_e=te&&!!m.transmissionMap,Te=te&&!!m.thicknessMap,Et=!!m.gradientMap,lt=!!m.alphaMap,W=m.alphaTest>0,Ce=!!m.alphaHash,Oe=!!m.extensions,Ve=!!E.attributes.uv1,oe=!!E.attributes.uv2,it=!!E.attributes.uv3,rt=hi;return m.toneMapped&&(z!==null&&z.isXRRenderTarget!==!0||(rt=s.toneMapping)),{isWebGL2:l,shaderID:A,shaderType:m.type,shaderName:m.name,vertexShader:H,fragmentShader:D,defines:m.defines,customVertexShaderID:N,customFragmentShaderID:q,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:u,batching:V,instancing:O,instancingColor:O&&v.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:z===null?s.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Yn,map:$,matcap:de,envMap:P,envMapMode:P&&C.mapping,envMapCubeUVHeight:S,aoMap:U,lightMap:j,bumpMap:ce,normalMap:F,displacementMap:p&&ae,emissiveMap:Y,normalMapObjectSpace:F&&m.normalMapType===1,normalMapTangentSpace:F&&m.normalMapType===0,metalnessMap:Z,roughnessMap:re,anisotropy:me,anisotropyMap:ie,clearcoat:se,clearcoatMap:ge,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ae,iridescence:L,iridescenceMap:Ie,iridescenceThicknessMap:Xe,sheen:ue,sheenColorMap:Ue,sheenRoughnessMap:K,specularMap:ve,specularColorMap:De,specularIntensityMap:ye,transmission:te,transmissionMap:_e,thicknessMap:Te,gradientMap:Et,opaque:m.transparent===!1&&m.blending===1,alphaMap:lt,alphaTest:W,alphaHash:Ce,combine:m.combine,mapUv:$&&y(m.map.channel),aoMapUv:U&&y(m.aoMap.channel),lightMapUv:j&&y(m.lightMap.channel),bumpMapUv:ce&&y(m.bumpMap.channel),normalMapUv:F&&y(m.normalMap.channel),displacementMapUv:ae&&y(m.displacementMap.channel),emissiveMapUv:Y&&y(m.emissiveMap.channel),metalnessMapUv:Z&&y(m.metalnessMap.channel),roughnessMapUv:re&&y(m.roughnessMap.channel),anisotropyMapUv:ie&&y(m.anisotropyMap.channel),clearcoatMapUv:ge&&y(m.clearcoatMap.channel),clearcoatNormalMapUv:Se&&y(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&y(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&y(m.iridescenceMap.channel),iridescenceThicknessMapUv:Xe&&y(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&y(m.sheenColorMap.channel),sheenRoughnessMapUv:K&&y(m.sheenRoughnessMap.channel),specularMapUv:ve&&y(m.specularMap.channel),specularColorMapUv:De&&y(m.specularColorMap.channel),specularIntensityMapUv:ye&&y(m.specularIntensityMap.channel),transmissionMapUv:_e&&y(m.transmissionMap.channel),thicknessMapUv:Te&&y(m.thicknessMap.channel),alphaMapUv:lt&&y(m.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(F||me),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,vertexUv1s:Ve,vertexUv2s:oe,vertexUv3s:it,pointsUvs:v.isPoints===!0&&!!E.attributes.uv&&($||lt),fog:!!M,useFog:m.fog===!0,fogExp2:M&&M.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:v.isSkinnedMesh===!0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:X,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:m.dithering,shadowMapEnabled:s.shadowMap.enabled&&g.length>0,shadowMapType:s.shadowMap.type,toneMapping:rt,useLegacyLights:s._useLegacyLights,decodeVideoTexture:$&&m.map.isVideoTexture===!0&&dt.getTransfer(m.map.colorSpace)===gt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===Kt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionDerivatives:Oe&&m.extensions.derivatives===!0,extensionFragDepth:Oe&&m.extensions.fragDepth===!0,extensionDrawBuffers:Oe&&m.extensions.drawBuffers===!0,extensionShaderTextureLOD:Oe&&m.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Oe&&m.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:l||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:l||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:l||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()}},getProgramCacheKey:function(m){let _=[];if(m.shaderID?_.push(m.shaderID):(_.push(m.customVertexShaderID),_.push(m.customFragmentShaderID)),m.defines!==void 0)for(let g in m.defines)_.push(g),_.push(m.defines[g]);return m.isRawShaderMaterial===!1&&((function(g,x){g.push(x.precision),g.push(x.outputColorSpace),g.push(x.envMapMode),g.push(x.envMapCubeUVHeight),g.push(x.mapUv),g.push(x.alphaMapUv),g.push(x.lightMapUv),g.push(x.aoMapUv),g.push(x.bumpMapUv),g.push(x.normalMapUv),g.push(x.displacementMapUv),g.push(x.emissiveMapUv),g.push(x.metalnessMapUv),g.push(x.roughnessMapUv),g.push(x.anisotropyMapUv),g.push(x.clearcoatMapUv),g.push(x.clearcoatNormalMapUv),g.push(x.clearcoatRoughnessMapUv),g.push(x.iridescenceMapUv),g.push(x.iridescenceThicknessMapUv),g.push(x.sheenColorMapUv),g.push(x.sheenRoughnessMapUv),g.push(x.specularMapUv),g.push(x.specularColorMapUv),g.push(x.specularIntensityMapUv),g.push(x.transmissionMapUv),g.push(x.thicknessMapUv),g.push(x.combine),g.push(x.fogExp2),g.push(x.sizeAttenuation),g.push(x.morphTargetsCount),g.push(x.morphAttributeCount),g.push(x.numDirLights),g.push(x.numPointLights),g.push(x.numSpotLights),g.push(x.numSpotLightMaps),g.push(x.numHemiLights),g.push(x.numRectAreaLights),g.push(x.numDirLightShadows),g.push(x.numPointLightShadows),g.push(x.numSpotLightShadows),g.push(x.numSpotLightShadowsWithMaps),g.push(x.numLightProbes),g.push(x.shadowMapType),g.push(x.toneMapping),g.push(x.numClippingPlanes),g.push(x.numClipIntersection),g.push(x.depthPacking)})(_,m),(function(g,x){c.disableAll(),x.isWebGL2&&c.enable(0),x.supportsVertexTextures&&c.enable(1),x.instancing&&c.enable(2),x.instancingColor&&c.enable(3),x.matcap&&c.enable(4),x.envMap&&c.enable(5),x.normalMapObjectSpace&&c.enable(6),x.normalMapTangentSpace&&c.enable(7),x.clearcoat&&c.enable(8),x.iridescence&&c.enable(9),x.alphaTest&&c.enable(10),x.vertexColors&&c.enable(11),x.vertexAlphas&&c.enable(12),x.vertexUv1s&&c.enable(13),x.vertexUv2s&&c.enable(14),x.vertexUv3s&&c.enable(15),x.vertexTangents&&c.enable(16),x.anisotropy&&c.enable(17),x.alphaHash&&c.enable(18),x.batching&&c.enable(19),g.push(c.mask),c.disableAll(),x.fog&&c.enable(0),x.useFog&&c.enable(1),x.flatShading&&c.enable(2),x.logarithmicDepthBuffer&&c.enable(3),x.skinning&&c.enable(4),x.morphTargets&&c.enable(5),x.morphNormals&&c.enable(6),x.morphColors&&c.enable(7),x.premultipliedAlpha&&c.enable(8),x.shadowMapEnabled&&c.enable(9),x.useLegacyLights&&c.enable(10),x.doubleSided&&c.enable(11),x.flipSided&&c.enable(12),x.useDepthPacking&&c.enable(13),x.dithering&&c.enable(14),x.transmission&&c.enable(15),x.sheen&&c.enable(16),x.opaque&&c.enable(17),x.pointsUvs&&c.enable(18),x.decodeVideoTexture&&c.enable(19),g.push(c.mask)})(_,m),_.push(s.outputColorSpace)),_.push(m.customProgramCacheKey),_.join()},getUniforms:function(m){let _=f[m.type],g;if(_){let x=Ln[_];g=lu.clone(x.uniforms)}else g=m.uniforms;return g},acquireProgram:function(m,_){let g;for(let x=0,v=a.length;x<v;x++){let M=a[x];if(M.cacheKey===_){g=M,++g.usedTimes;break}}return g===void 0&&(g=new Mp(s,_,m,r),a.push(g)),g},releaseProgram:function(m){if(--m.usedTimes==0){let _=a.indexOf(m);a[_]=a[a.length-1],a.pop(),m.destroy()}},releaseShaderCache:function(m){h.remove(m)},programs:a,dispose:function(){h.dispose()}}}function Tp(){let s=new WeakMap;return{get:function(e){let t=s.get(e);return t===void 0&&(t={},s.set(e,t)),t},remove:function(e){s.delete(e)},update:function(e,t,n){s.get(e)[t]=n},dispose:function(){s=new WeakMap}}}function Sp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function wh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function bh(){let s=[],e=0,t=[],n=[],i=[];function r(o,c,h,a,l,d){let p=s[e];return p===void 0?(p={id:o.id,object:o,geometry:c,material:h,groupOrder:a,renderOrder:o.renderOrder,z:l,group:d},s[e]=p):(p.id=o.id,p.object=o,p.geometry=c,p.material=h,p.groupOrder=a,p.renderOrder=o.renderOrder,p.z=l,p.group=d),e++,p}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(o,c,h,a,l,d){let p=r(o,c,h,a,l,d);h.transmission>0?n.push(p):h.transparent===!0?i.push(p):t.push(p)},unshift:function(o,c,h,a,l,d){let p=r(o,c,h,a,l,d);h.transmission>0?n.unshift(p):h.transparent===!0?i.unshift(p):t.unshift(p)},finish:function(){for(let o=e,c=s.length;o<c;o++){let h=s[o];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}},sort:function(o,c){t.length>1&&t.sort(o||Sp),n.length>1&&n.sort(c||wh),i.length>1&&i.sort(c||wh)}}}function Rp(){let s=new WeakMap;return{get:function(e,t){let n=s.get(e),i;return n===void 0?(i=new bh,s.set(e,[i])):t>=n.length?(i=new bh,n.push(i)):i=n[t],i},dispose:function(){s=new WeakMap}}}function Ap(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new be};break;case"SpotLight":t={position:new I,direction:new I,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new I,halfWidth:new I,halfHeight:new I}}return s[e.id]=t,t}}}var Cp=0;function Pp(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Hp(s,e){let t=new Ap,n=(function(){let h={};return{get:function(a){if(h[a.id]!==void 0)return h[a.id];let l;switch(a.type){case"DirectionalLight":case"SpotLight":l={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":l={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3}}return h[a.id]=l,l}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new I);let r=new I,o=new Je,c=new Je;return{setup:function(h,a){let l=0,d=0,p=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let u=0,f=0,y=0,m=0,_=0,g=0,x=0,v=0,M=0,E=0,b=0;h.sort(Pp);let C=a===!0?Math.PI:1;for(let A=0,G=h.length;A<G;A++){let T=h[A],H=T.color,D=T.intensity,N=T.distance,q=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)l+=H.r*D*C,d+=H.g*D*C,p+=H.b*D*C;else if(T.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(T.sh.coefficients[X],D);b++}else if(T.isDirectionalLight){let X=t.get(T);if(X.color.copy(T.color).multiplyScalar(T.intensity*C),T.castShadow){let z=T.shadow,O=n.get(T);O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.directionalShadow[u]=O,i.directionalShadowMap[u]=q,i.directionalShadowMatrix[u]=T.shadow.matrix,g++}i.directional[u]=X,u++}else if(T.isSpotLight){let X=t.get(T);X.position.setFromMatrixPosition(T.matrixWorld),X.color.copy(H).multiplyScalar(D*C),X.distance=N,X.coneCos=Math.cos(T.angle),X.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),X.decay=T.decay,i.spot[y]=X;let z=T.shadow;if(T.map&&(i.spotLightMap[M]=T.map,M++,z.updateMatrices(T),T.castShadow&&E++),i.spotLightMatrix[y]=z.matrix,T.castShadow){let O=n.get(T);O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.spotShadow[y]=O,i.spotShadowMap[y]=q,v++}y++}else if(T.isRectAreaLight){let X=t.get(T);X.color.copy(H).multiplyScalar(D),X.halfWidth.set(.5*T.width,0,0),X.halfHeight.set(0,.5*T.height,0),i.rectArea[m]=X,m++}else if(T.isPointLight){let X=t.get(T);if(X.color.copy(T.color).multiplyScalar(T.intensity*C),X.distance=T.distance,X.decay=T.decay,T.castShadow){let z=T.shadow,O=n.get(T);O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,O.shadowCameraNear=z.camera.near,O.shadowCameraFar=z.camera.far,i.pointShadow[f]=O,i.pointShadowMap[f]=q,i.pointShadowMatrix[f]=T.shadow.matrix,x++}i.point[f]=X,f++}else if(T.isHemisphereLight){let X=t.get(T);X.skyColor.copy(T.color).multiplyScalar(D*C),X.groundColor.copy(T.groundColor).multiplyScalar(D*C),i.hemi[_]=X,_++}}m>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=l,i.ambient[1]=d,i.ambient[2]=p;let S=i.hash;S.directionalLength===u&&S.pointLength===f&&S.spotLength===y&&S.rectAreaLength===m&&S.hemiLength===_&&S.numDirectionalShadows===g&&S.numPointShadows===x&&S.numSpotShadows===v&&S.numSpotMaps===M&&S.numLightProbes===b||(i.directional.length=u,i.spot.length=y,i.rectArea.length=m,i.point.length=f,i.hemi.length=_,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=g,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=v+M-E,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=b,S.directionalLength=u,S.pointLength=f,S.spotLength=y,S.rectAreaLength=m,S.hemiLength=_,S.numDirectionalShadows=g,S.numPointShadows=x,S.numSpotShadows=v,S.numSpotMaps=M,S.numLightProbes=b,i.version=Cp++)},setupView:function(h,a){let l=0,d=0,p=0,u=0,f=0,y=a.matrixWorldInverse;for(let m=0,_=h.length;m<_;m++){let g=h[m];if(g.isDirectionalLight){let x=i.directional[l];x.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(y),l++}else if(g.isSpotLight){let x=i.spot[p];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(y),x.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(y),p++}else if(g.isRectAreaLight){let x=i.rectArea[u];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(y),c.identity(),o.copy(g.matrixWorld),o.premultiply(y),c.extractRotation(o),x.halfWidth.set(.5*g.width,0,0),x.halfHeight.set(0,.5*g.height,0),x.halfWidth.applyMatrix4(c),x.halfHeight.applyMatrix4(c),u++}else if(g.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(y),d++}else if(g.isHemisphereLight){let x=i.hemi[f];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(y),f++}}},state:i}}function Th(s,e){let t=new Hp(s,e),n=[],i=[];return{init:function(){n.length=0,i.length=0},state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:function(r){t.setup(n,r)},setupLightsView:function(r){t.setupView(n,r)},pushLight:function(r){n.push(r)},pushShadow:function(r){i.push(r)}}}function Lp(s,e){let t=new WeakMap;return{get:function(n,i=0){let r=t.get(n),o;return r===void 0?(o=new Th(s,e),t.set(n,[o])):i>=r.length?(o=new Th(s,e),r.push(o)):o=r[i],o},dispose:function(){t=new WeakMap}}}var fc=class extends Rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mc=class extends Rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ip(s,e,t){let n=new Ss,i=new Ee,r=new Ee,o=new ft,c=new fc({depthPacking:3201}),h=new mc,a={},l=t.maxTextureSize,d={[ui]:Kt,[Kt]:ui,2:2},p=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:`void main() {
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
}`}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let f=new ot;f.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new w(f,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qh;let _=this.type;function g(E,b){let C=e.update(y);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Zn(i.x,i.y)),p.uniforms.shadow_pass.value=E.map.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(b,null,C,p,y,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(b,null,C,u,y,null)}function x(E,b,C,S){let A=null,G=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(G!==void 0)A=G;else if(A=C.isPointLight===!0?h:c,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let T=A.uuid,H=b.uuid,D=a[T];D===void 0&&(D={},a[T]=D);let N=D[H];N===void 0&&(N=A.clone(),D[H]=N,b.addEventListener("dispose",M)),A=N}return A.visible=b.visible,A.wireframe=b.wireframe,A.side=S===$n?b.shadowSide!==null?b.shadowSide:b.side:b.shadowSide!==null?b.shadowSide:d[b.side],A.alphaMap=b.alphaMap,A.alphaTest=b.alphaTest,A.map=b.map,A.clipShadows=b.clipShadows,A.clippingPlanes=b.clippingPlanes,A.clipIntersection=b.clipIntersection,A.displacementMap=b.displacementMap,A.displacementScale=b.displacementScale,A.displacementBias=b.displacementBias,A.wireframeLinewidth=b.wireframeLinewidth,A.linewidth=b.linewidth,C.isPointLight===!0&&A.isMeshDistanceMaterial===!0&&(s.properties.get(A).light=C),A}function v(E,b,C,S,A){if(E.visible===!1)return;if(E.layers.test(b.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&A===$n)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let T=e.update(E),H=E.material;if(Array.isArray(H)){let D=T.groups;for(let N=0,q=D.length;N<q;N++){let X=D[N],z=H[X.materialIndex];if(z&&z.visible){let O=x(E,z,S,A);E.onBeforeShadow(s,E,b,C,T,O,X),s.renderBufferDirect(C,null,T,O,E,X),E.onAfterShadow(s,E,b,C,T,O,X)}}}else if(H.visible){let D=x(E,H,S,A);E.onBeforeShadow(s,E,b,C,T,D,null),s.renderBufferDirect(C,null,T,D,E,null),E.onAfterShadow(s,E,b,C,T,D,null)}}let G=E.children;for(let T=0,H=G.length;T<H;T++)v(G[T],b,C,S,A)}function M(E){E.target.removeEventListener("dispose",M);for(let b in a){let C=a[b],S=E.target.uuid;S in C&&(C[S].dispose(),delete C[S])}}this.render=function(E,b,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let S=s.getRenderTarget(),A=s.getActiveCubeFace(),G=s.getActiveMipmapLevel(),T=s.state;T.setBlending(0),T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let H=_!==$n&&this.type===$n,D=_===$n&&this.type!==$n;for(let N=0,q=E.length;N<q;N++){let X=E[N],z=X.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let O=z.getFrameExtents();if(i.multiply(O),r.copy(z.mapSize),(i.x>l||i.y>l)&&(i.x>l&&(r.x=Math.floor(l/O.x),i.x=r.x*O.x,z.mapSize.x=r.x),i.y>l&&(r.y=Math.floor(l/O.y),i.y=r.y*O.y,z.mapSize.y=r.y)),z.map===null||H===!0||D===!0){let $=this.type!==$n?{minFilter:Zt,magFilter:Zt}:{};z.map!==null&&z.map.dispose(),z.map=new Zn(i.x,i.y,$),z.map.texture.name=X.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();let V=z.getViewportCount();for(let $=0;$<V;$++){let de=z.getViewport($);o.set(r.x*de.x,r.y*de.y,r.x*de.z,r.y*de.w),T.viewport(o),z.updateMatrices(X,$),n=z.getFrustum(),v(b,C,z.camera,X,this.type)}z.isPointLightShadow!==!0&&this.type===$n&&g(z,C),z.needsUpdate=!1}_=this.type,m.needsUpdate=!1,s.setRenderTarget(S,A,G)}}function Dp(s,e,t){let n=t.isWebGL2,i=new function(){let L=!1,ue=new ft,te=null,ie=new ft(0,0,0,0);return{setMask:function(ge){te===ge||L||(s.colorMask(ge,ge,ge,ge),te=ge)},setLocked:function(ge){L=ge},setClear:function(ge,Se,Ae,Ie,Xe){Xe===!0&&(ge*=Ie,Se*=Ie,Ae*=Ie),ue.set(ge,Se,Ae,Ie),ie.equals(ue)===!1&&(s.clearColor(ge,Se,Ae,Ie),ie.copy(ue))},reset:function(){L=!1,te=null,ie.set(-1,0,0,0)}}},r=new function(){let L=!1,ue=null,te=null,ie=null;return{setTest:function(ge){ge?ce(s.DEPTH_TEST):F(s.DEPTH_TEST)},setMask:function(ge){ue===ge||L||(s.depthMask(ge),ue=ge)},setFunc:function(ge){if(te!==ge){switch(ge){case 0:s.depthFunc(s.NEVER);break;case 1:s.depthFunc(s.ALWAYS);break;case 2:s.depthFunc(s.LESS);break;case 3:default:s.depthFunc(s.LEQUAL);break;case 4:s.depthFunc(s.EQUAL);break;case 5:s.depthFunc(s.GEQUAL);break;case 6:s.depthFunc(s.GREATER);break;case 7:s.depthFunc(s.NOTEQUAL)}te=ge}},setLocked:function(ge){L=ge},setClear:function(ge){ie!==ge&&(s.clearDepth(ge),ie=ge)},reset:function(){L=!1,ue=null,te=null,ie=null}}},o=new function(){let L=!1,ue=null,te=null,ie=null,ge=null,Se=null,Ae=null,Ie=null,Xe=null;return{setTest:function(Ue){L||(Ue?ce(s.STENCIL_TEST):F(s.STENCIL_TEST))},setMask:function(Ue){ue===Ue||L||(s.stencilMask(Ue),ue=Ue)},setFunc:function(Ue,K,ve){te===Ue&&ie===K&&ge===ve||(s.stencilFunc(Ue,K,ve),te=Ue,ie=K,ge=ve)},setOp:function(Ue,K,ve){Se===Ue&&Ae===K&&Ie===ve||(s.stencilOp(Ue,K,ve),Se=Ue,Ae=K,Ie=ve)},setLocked:function(Ue){L=Ue},setClear:function(Ue){Xe!==Ue&&(s.clearStencil(Ue),Xe=Ue)},reset:function(){L=!1,ue=null,te=null,ie=null,ge=null,Se=null,Ae=null,Ie=null,Xe=null}}},c=new WeakMap,h=new WeakMap,a={},l={},d=new WeakMap,p=[],u=null,f=!1,y=null,m=null,_=null,g=null,x=null,v=null,M=null,E=new be(0,0,0),b=0,C=!1,S=null,A=null,G=null,T=null,H=null,D=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,q=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(X)[1]),N=q>=1):X.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),N=q>=2);let z=null,O={},V=s.getParameter(s.SCISSOR_BOX),$=s.getParameter(s.VIEWPORT),de=new ft().fromArray(V),P=new ft().fromArray($);function U(L,ue,te,ie){let ge=new Uint8Array(4),Se=s.createTexture();s.bindTexture(L,Se),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ae=0;Ae<te;Ae++)!n||L!==s.TEXTURE_3D&&L!==s.TEXTURE_2D_ARRAY?s.texImage2D(ue+Ae,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ge):s.texImage3D(ue,0,s.RGBA,1,1,ie,0,s.RGBA,s.UNSIGNED_BYTE,ge);return Se}let j={};function ce(L){a[L]!==!0&&(s.enable(L),a[L]=!0)}function F(L){a[L]!==!1&&(s.disable(L),a[L]=!1)}j[s.TEXTURE_2D]=U(s.TEXTURE_2D,s.TEXTURE_2D,1),j[s.TEXTURE_CUBE_MAP]=U(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(j[s.TEXTURE_2D_ARRAY]=U(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),j[s.TEXTURE_3D]=U(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),i.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ce(s.DEPTH_TEST),r.setFunc(3),re(!1),me(1),ce(s.CULL_FACE),Z(0);let ae={[Hi]:s.FUNC_ADD,101:s.FUNC_SUBTRACT,102:s.FUNC_REVERSE_SUBTRACT};if(n)ae[103]=s.MIN,ae[104]=s.MAX;else{let L=e.get("EXT_blend_minmax");L!==null&&(ae[103]=L.MIN_EXT,ae[104]=L.MAX_EXT)}let Y={200:s.ZERO,201:s.ONE,202:s.SRC_COLOR,[Ya]:s.SRC_ALPHA,210:s.SRC_ALPHA_SATURATE,208:s.DST_COLOR,206:s.DST_ALPHA,203:s.ONE_MINUS_SRC_COLOR,[Za]:s.ONE_MINUS_SRC_ALPHA,209:s.ONE_MINUS_DST_COLOR,207:s.ONE_MINUS_DST_ALPHA,211:s.CONSTANT_COLOR,212:s.ONE_MINUS_CONSTANT_COLOR,213:s.CONSTANT_ALPHA,214:s.ONE_MINUS_CONSTANT_ALPHA};function Z(L,ue,te,ie,ge,Se,Ae,Ie,Xe,Ue){if(L!==0){if(f===!1&&(ce(s.BLEND),f=!0),L===5)ge=ge||ue,Se=Se||te,Ae=Ae||ie,ue===m&&ge===x||(s.blendEquationSeparate(ae[ue],ae[ge]),m=ue,x=ge),te===_&&ie===g&&Se===v&&Ae===M||(s.blendFuncSeparate(Y[te],Y[ie],Y[Se],Y[Ae]),_=te,g=ie,v=Se,M=Ae),Ie.equals(E)!==!1&&Xe===b||(s.blendColor(Ie.r,Ie.g,Ie.b,Xe),E.copy(Ie),b=Xe),y=L,C=!1;else if(L!==y||Ue!==C){if(m===Hi&&x===Hi||(s.blendEquation(s.FUNC_ADD),m=Hi,x=Hi),Ue)switch(L){case 1:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.ONE,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L)}else switch(L){case 1:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L)}_=null,g=null,v=null,M=null,E.set(0,0,0),b=0,y=L,C=Ue}}else f===!0&&(F(s.BLEND),f=!1)}function re(L){S!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),S=L)}function me(L){L!==0?(ce(s.CULL_FACE),L!==A&&(L===1?s.cullFace(s.BACK):L===2?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):F(s.CULL_FACE),A=L}function se(L,ue,te){L?(ce(s.POLYGON_OFFSET_FILL),T===ue&&H===te||(s.polygonOffset(ue,te),T=ue,H=te)):F(s.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:r,stencil:o},enable:ce,disable:F,bindFramebuffer:function(L,ue){return l[L]!==ue&&(s.bindFramebuffer(L,ue),l[L]=ue,n&&(L===s.DRAW_FRAMEBUFFER&&(l[s.FRAMEBUFFER]=ue),L===s.FRAMEBUFFER&&(l[s.DRAW_FRAMEBUFFER]=ue)),!0)},drawBuffers:function(L,ue){let te=p,ie=!1;if(L)if(te=d.get(ue),te===void 0&&(te=[],d.set(ue,te)),L.isWebGLMultipleRenderTargets){let ge=L.texture;if(te.length!==ge.length||te[0]!==s.COLOR_ATTACHMENT0){for(let Se=0,Ae=ge.length;Se<Ae;Se++)te[Se]=s.COLOR_ATTACHMENT0+Se;te.length=ge.length,ie=!0}}else te[0]!==s.COLOR_ATTACHMENT0&&(te[0]=s.COLOR_ATTACHMENT0,ie=!0);else te[0]!==s.BACK&&(te[0]=s.BACK,ie=!0);ie&&(t.isWebGL2?s.drawBuffers(te):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(te))},useProgram:function(L){return u!==L&&(s.useProgram(L),u=L,!0)},setBlending:Z,setMaterial:function(L,ue){L.side===2?F(s.CULL_FACE):ce(s.CULL_FACE);let te=L.side===Kt;ue&&(te=!te),re(te),L.blending===1&&L.transparent===!1?Z(0):Z(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),i.setMask(L.colorWrite);let ie=L.stencilWrite;o.setTest(ie),ie&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),se(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ce(s.SAMPLE_ALPHA_TO_COVERAGE):F(s.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:re,setCullFace:me,setLineWidth:function(L){L!==G&&(N&&s.lineWidth(L),G=L)},setPolygonOffset:se,setScissorTest:function(L){L?ce(s.SCISSOR_TEST):F(s.SCISSOR_TEST)},activeTexture:function(L){L===void 0&&(L=s.TEXTURE0+D-1),z!==L&&(s.activeTexture(L),z=L)},bindTexture:function(L,ue,te){te===void 0&&(te=z===null?s.TEXTURE0+D-1:z);let ie=O[te];ie===void 0&&(ie={type:void 0,texture:void 0},O[te]=ie),ie.type===L&&ie.texture===ue||(z!==te&&(s.activeTexture(te),z=te),s.bindTexture(L,ue||j[L]),ie.type=L,ie.texture=ue)},unbindTexture:function(){let L=O[z];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)},compressedTexImage2D:function(){try{s.compressedTexImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}},compressedTexImage3D:function(){try{s.compressedTexImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}},texImage2D:function(){try{s.texImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}},texImage3D:function(){try{s.texImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}},updateUBOMapping:function(L,ue){let te=h.get(ue);te===void 0&&(te=new WeakMap,h.set(ue,te));let ie=te.get(L);ie===void 0&&(ie=s.getUniformBlockIndex(ue,L.name),te.set(L,ie))},uniformBlockBinding:function(L,ue){let te=h.get(ue).get(L);c.get(ue)!==te&&(s.uniformBlockBinding(ue,te,L.__bindingPointIndex),c.set(ue,te))},texStorage2D:function(){try{s.texStorage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}},texStorage3D:function(){try{s.texStorage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}},texSubImage2D:function(){try{s.texSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}},texSubImage3D:function(){try{s.texSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}},compressedTexSubImage2D:function(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}},compressedTexSubImage3D:function(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}},scissor:function(L){de.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),de.copy(L))},viewport:function(L){P.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),P.copy(L))},reset:function(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),a={},z=null,O={},l={},d=new WeakMap,p=[],u=null,f=!1,y=null,m=null,_=null,g=null,x=null,v=null,M=null,E=new be(0,0,0),b=0,C=!1,S=null,A=null,G=null,T=null,H=null,de.set(0,0,s.canvas.width,s.canvas.height),P.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),o.reset()}}}function Up(s,e,t,n,i,r,o){let c=i.isWebGL2,h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new WeakMap,d,p=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,U){return u?new OffscreenCanvas(P,U):yo("canvas")}function y(P,U,j,ce){let F=1;if((P.width>ce||P.height>ce)&&(F=ce/Math.max(P.width,P.height)),F<1||U===!0){if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap){let ae=U?go:Math.floor,Y=ae(F*P.width),Z=ae(F*P.height);d===void 0&&(d=f(Y,Z));let re=j?f(Y,Z):d;return re.width=Y,re.height=Z,re.getContext("2d").drawImage(P,0,0,Y,Z),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+Y+"x"+Z+")."),re}return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),P}return P}function m(P){return ic(P.width)&&ic(P.height)}function _(P,U){return P.generateMipmaps&&U&&P.minFilter!==Zt&&P.minFilter!==sn}function g(P){s.generateMipmap(P)}function x(P,U,j,ce,F=!1){if(c===!1)return U;if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ae=U;if(U===s.RED&&(j===s.FLOAT&&(ae=s.R32F),j===s.HALF_FLOAT&&(ae=s.R16F),j===s.UNSIGNED_BYTE&&(ae=s.R8)),U===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(ae=s.R8UI),j===s.UNSIGNED_SHORT&&(ae=s.R16UI),j===s.UNSIGNED_INT&&(ae=s.R32UI),j===s.BYTE&&(ae=s.R8I),j===s.SHORT&&(ae=s.R16I),j===s.INT&&(ae=s.R32I)),U===s.RG&&(j===s.FLOAT&&(ae=s.RG32F),j===s.HALF_FLOAT&&(ae=s.RG16F),j===s.UNSIGNED_BYTE&&(ae=s.RG8)),U===s.RGBA){let Y=F?uo:dt.getTransfer(ce);j===s.FLOAT&&(ae=s.RGBA32F),j===s.HALF_FLOAT&&(ae=s.RGBA16F),j===s.UNSIGNED_BYTE&&(ae=Y===gt?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT_4_4_4_4&&(ae=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(ae=s.RGB5_A1)}return ae!==s.R16F&&ae!==s.R32F&&ae!==s.RG16F&&ae!==s.RG32F&&ae!==s.RGBA16F&&ae!==s.RGBA32F||e.get("EXT_color_buffer_float"),ae}function v(P,U,j){return _(P,j)===!0||P.isFramebufferTexture&&P.minFilter!==Zt&&P.minFilter!==sn?Math.log2(Math.max(U.width,U.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?U.mipmaps.length:1}function M(P){return P===Zt||P===ul||P===da?s.NEAREST:s.LINEAR}function E(P){let U=P.target;U.removeEventListener("dispose",E),(function(j){let ce=n.get(j);if(ce.__webglInit===void 0)return;let F=j.source,ae=p.get(F);if(ae){let Y=ae[ce.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&C(j),Object.keys(ae).length===0&&p.delete(F)}n.remove(j)})(U),U.isVideoTexture&&l.delete(U)}function b(P){let U=P.target;U.removeEventListener("dispose",b),(function(j){let ce=j.texture,F=n.get(j),ae=n.get(ce);if(ae.__webglTexture!==void 0&&(s.deleteTexture(ae.__webglTexture),o.memory.textures--),j.depthTexture&&j.depthTexture.dispose(),j.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(F.__webglFramebuffer[Y]))for(let Z=0;Z<F.__webglFramebuffer[Y].length;Z++)s.deleteFramebuffer(F.__webglFramebuffer[Y][Z]);else s.deleteFramebuffer(F.__webglFramebuffer[Y]);F.__webglDepthbuffer&&s.deleteRenderbuffer(F.__webglDepthbuffer[Y])}else{if(Array.isArray(F.__webglFramebuffer))for(let Y=0;Y<F.__webglFramebuffer.length;Y++)s.deleteFramebuffer(F.__webglFramebuffer[Y]);else s.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&s.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&s.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let Y=0;Y<F.__webglColorRenderbuffer.length;Y++)F.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(F.__webglColorRenderbuffer[Y]);F.__webglDepthRenderbuffer&&s.deleteRenderbuffer(F.__webglDepthRenderbuffer)}if(j.isWebGLMultipleRenderTargets)for(let Y=0,Z=ce.length;Y<Z;Y++){let re=n.get(ce[Y]);re.__webglTexture&&(s.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove(ce[Y])}n.remove(ce),n.remove(j)})(U)}function C(P){let U=n.get(P);s.deleteTexture(U.__webglTexture);let j=P.source;delete p.get(j)[U.__cacheKey],o.memory.textures--}let S=0;function A(P,U){let j=n.get(P);if(P.isVideoTexture&&(function(ce){let F=o.render.frame;l.get(ce)!==F&&(l.set(ce,F),ce.update())})(P),P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){let ce=P.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(ce.complete!==!1)return void q(j,P,U);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+U)}let G={[pi]:s.REPEAT,[qn]:s.CLAMP_TO_EDGE,[Qa]:s.MIRRORED_REPEAT},T={[Zt]:s.NEAREST,[ul]:s.NEAREST_MIPMAP_NEAREST,[da]:s.NEAREST_MIPMAP_LINEAR,[sn]:s.LINEAR,[$d]:s.LINEAR_MIPMAP_NEAREST,[co]:s.LINEAR_MIPMAP_LINEAR},H={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function D(P,U,j){if(j?(s.texParameteri(P,s.TEXTURE_WRAP_S,G[U.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,G[U.wrapT]),P!==s.TEXTURE_3D&&P!==s.TEXTURE_2D_ARRAY||s.texParameteri(P,s.TEXTURE_WRAP_R,G[U.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,T[U.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,T[U.minFilter])):(s.texParameteri(P,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(P,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),P!==s.TEXTURE_3D&&P!==s.TEXTURE_2D_ARRAY||s.texParameteri(P,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),U.wrapS===qn&&U.wrapT===qn||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(P,s.TEXTURE_MAG_FILTER,M(U.magFilter)),s.texParameteri(P,s.TEXTURE_MIN_FILTER,M(U.minFilter)),U.minFilter!==Zt&&U.minFilter!==sn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),U.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,H[U.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ce=e.get("EXT_texture_filter_anisotropic");if(U.magFilter===Zt||U.minFilter!==da&&U.minFilter!==co||U.type===ci&&e.has("OES_texture_float_linear")===!1||c===!1&&U.type===ar&&e.has("OES_texture_half_float_linear")===!1)return;(U.anisotropy>1||n.get(U).__currentAnisotropy)&&(s.texParameterf(P,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,i.getMaxAnisotropy())),n.get(U).__currentAnisotropy=U.anisotropy)}}function N(P,U){let j=!1;P.__webglInit===void 0&&(P.__webglInit=!0,U.addEventListener("dispose",E));let ce=U.source,F=p.get(ce);F===void 0&&(F={},p.set(ce,F));let ae=(function(Y){let Z=[];return Z.push(Y.wrapS),Z.push(Y.wrapT),Z.push(Y.wrapR||0),Z.push(Y.magFilter),Z.push(Y.minFilter),Z.push(Y.anisotropy),Z.push(Y.internalFormat),Z.push(Y.format),Z.push(Y.type),Z.push(Y.generateMipmaps),Z.push(Y.premultiplyAlpha),Z.push(Y.flipY),Z.push(Y.unpackAlignment),Z.push(Y.colorSpace),Z.join()})(U);if(ae!==P.__cacheKey){F[ae]===void 0&&(F[ae]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,j=!0),F[ae].usedTimes++;let Y=F[P.__cacheKey];Y!==void 0&&(F[P.__cacheKey].usedTimes--,Y.usedTimes===0&&C(U)),P.__cacheKey=ae,P.__webglTexture=F[ae].texture}return j}function q(P,U,j){let ce=s.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(ce=s.TEXTURE_2D_ARRAY),U.isData3DTexture&&(ce=s.TEXTURE_3D);let F=N(P,U),ae=U.source;t.bindTexture(ce,P.__webglTexture,s.TEXTURE0+j);let Y=n.get(ae);if(ae.version!==Y.__version||F===!0){t.activeTexture(s.TEXTURE0+j);let Z=dt.getPrimaries(dt.workingColorSpace),re=U.colorSpace===Dn?null:dt.getPrimaries(U.colorSpace),me=U.colorSpace===Dn||Z===re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,U.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,U.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let se=(function(K){return!c&&(K.wrapS!==qn||K.wrapT!==qn||K.minFilter!==Zt&&K.minFilter!==sn)})(U)&&m(U.image)===!1,L=y(U.image,se,!1,i.maxTextureSize);L=de(U,L);let ue=m(L)||c,te=r.convert(U.format,U.colorSpace),ie,ge=r.convert(U.type),Se=x(U.internalFormat,te,ge,U.colorSpace,U.isVideoTexture);D(ce,U,ue);let Ae=U.mipmaps,Ie=c&&U.isVideoTexture!==!0&&Se!==sd,Xe=Y.__version===void 0||F===!0,Ue=v(U,L,ue);if(U.isDepthTexture)Se=s.DEPTH_COMPONENT,c?Se=U.type===ci?s.DEPTH_COMPONENT32F:U.type===ai?s.DEPTH_COMPONENT24:U.type===Ui?s.DEPTH24_STENCIL8:s.DEPTH_COMPONENT16:U.type===ci&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),U.format===Gi&&Se===s.DEPTH_COMPONENT&&U.type!==Qc&&U.type!==ai&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),U.type=ai,ge=r.convert(U.type)),U.format===ws&&Se===s.DEPTH_COMPONENT&&(Se=s.DEPTH_STENCIL,U.type!==Ui&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),U.type=Ui,ge=r.convert(U.type))),Xe&&(Ie?t.texStorage2D(s.TEXTURE_2D,1,Se,L.width,L.height):t.texImage2D(s.TEXTURE_2D,0,Se,L.width,L.height,0,te,ge,null));else if(U.isDataTexture)if(Ae.length>0&&ue){Ie&&Xe&&t.texStorage2D(s.TEXTURE_2D,Ue,Se,Ae[0].width,Ae[0].height);for(let K=0,ve=Ae.length;K<ve;K++)ie=Ae[K],Ie?t.texSubImage2D(s.TEXTURE_2D,K,0,0,ie.width,ie.height,te,ge,ie.data):t.texImage2D(s.TEXTURE_2D,K,Se,ie.width,ie.height,0,te,ge,ie.data);U.generateMipmaps=!1}else Ie?(Xe&&t.texStorage2D(s.TEXTURE_2D,Ue,Se,L.width,L.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,L.width,L.height,te,ge,L.data)):t.texImage2D(s.TEXTURE_2D,0,Se,L.width,L.height,0,te,ge,L.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){Ie&&Xe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ue,Se,Ae[0].width,Ae[0].height,L.depth);for(let K=0,ve=Ae.length;K<ve;K++)ie=Ae[K],U.format!==In?te!==null?Ie?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,ie.width,ie.height,L.depth,te,ie.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,Se,ie.width,ie.height,L.depth,0,ie.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?t.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,ie.width,ie.height,L.depth,te,ge,ie.data):t.texImage3D(s.TEXTURE_2D_ARRAY,K,Se,ie.width,ie.height,L.depth,0,te,ge,ie.data)}else{Ie&&Xe&&t.texStorage2D(s.TEXTURE_2D,Ue,Se,Ae[0].width,Ae[0].height);for(let K=0,ve=Ae.length;K<ve;K++)ie=Ae[K],U.format!==In?te!==null?Ie?t.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,ie.width,ie.height,te,ie.data):t.compressedTexImage2D(s.TEXTURE_2D,K,Se,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?t.texSubImage2D(s.TEXTURE_2D,K,0,0,ie.width,ie.height,te,ge,ie.data):t.texImage2D(s.TEXTURE_2D,K,Se,ie.width,ie.height,0,te,ge,ie.data)}else if(U.isDataArrayTexture)Ie?(Xe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ue,Se,L.width,L.height,L.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,L.width,L.height,L.depth,te,ge,L.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,Se,L.width,L.height,L.depth,0,te,ge,L.data);else if(U.isData3DTexture)Ie?(Xe&&t.texStorage3D(s.TEXTURE_3D,Ue,Se,L.width,L.height,L.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,L.width,L.height,L.depth,te,ge,L.data)):t.texImage3D(s.TEXTURE_3D,0,Se,L.width,L.height,L.depth,0,te,ge,L.data);else if(U.isFramebufferTexture){if(Xe)if(Ie)t.texStorage2D(s.TEXTURE_2D,Ue,Se,L.width,L.height);else{let K=L.width,ve=L.height;for(let De=0;De<Ue;De++)t.texImage2D(s.TEXTURE_2D,De,Se,K,ve,0,te,ge,null),K>>=1,ve>>=1}}else if(Ae.length>0&&ue){Ie&&Xe&&t.texStorage2D(s.TEXTURE_2D,Ue,Se,Ae[0].width,Ae[0].height);for(let K=0,ve=Ae.length;K<ve;K++)ie=Ae[K],Ie?t.texSubImage2D(s.TEXTURE_2D,K,0,0,te,ge,ie):t.texImage2D(s.TEXTURE_2D,K,Se,te,ge,ie);U.generateMipmaps=!1}else Ie?(Xe&&t.texStorage2D(s.TEXTURE_2D,Ue,Se,L.width,L.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,te,ge,L)):t.texImage2D(s.TEXTURE_2D,0,Se,te,ge,L);_(U,ue)&&g(ce),Y.__version=ae.version,U.onUpdate&&U.onUpdate(U)}P.__version=U.version}function X(P,U,j,ce,F,ae){let Y=r.convert(j.format,j.colorSpace),Z=r.convert(j.type),re=x(j.internalFormat,Y,Z,j.colorSpace);if(!n.get(U).__hasExternalTextures){let me=Math.max(1,U.width>>ae),se=Math.max(1,U.height>>ae);F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?t.texImage3D(F,ae,re,me,se,U.depth,0,Y,Z,null):t.texImage2D(F,ae,re,me,se,0,Y,Z,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),$(U)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ce,F,n.get(j).__webglTexture,0,V(U)):(F===s.TEXTURE_2D||F>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&F<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ce,F,n.get(j).__webglTexture,ae),t.bindFramebuffer(s.FRAMEBUFFER,null)}function z(P,U,j){if(s.bindRenderbuffer(s.RENDERBUFFER,P),U.depthBuffer&&!U.stencilBuffer){let ce=c===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(j||$(U)){let F=U.depthTexture;F&&F.isDepthTexture&&(F.type===ci?ce=s.DEPTH_COMPONENT32F:F.type===ai&&(ce=s.DEPTH_COMPONENT24));let ae=V(U);$(U)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ae,ce,U.width,U.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,ae,ce,U.width,U.height)}else s.renderbufferStorage(s.RENDERBUFFER,ce,U.width,U.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,P)}else if(U.depthBuffer&&U.stencilBuffer){let ce=V(U);j&&$(U)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,s.DEPTH24_STENCIL8,U.width,U.height):$(U)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce,s.DEPTH24_STENCIL8,U.width,U.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,P)}else{let ce=U.isWebGLMultipleRenderTargets===!0?U.texture:[U.texture];for(let F=0;F<ce.length;F++){let ae=ce[F],Y=r.convert(ae.format,ae.colorSpace),Z=r.convert(ae.type),re=x(ae.internalFormat,Y,Z,ae.colorSpace),me=V(U);j&&$(U)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,me,re,U.width,U.height):$(U)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me,re,U.width,U.height):s.renderbufferStorage(s.RENDERBUFFER,re,U.width,U.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function O(P){let U=n.get(P),j=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!U.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");(function(ce,F){if(F&&F.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,ce),!F.depthTexture||!F.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(F.depthTexture).__webglTexture&&F.depthTexture.image.width===F.width&&F.depthTexture.image.height===F.height||(F.depthTexture.image.width=F.width,F.depthTexture.image.height=F.height,F.depthTexture.needsUpdate=!0),A(F.depthTexture,0);let ae=n.get(F.depthTexture).__webglTexture,Y=V(F);if(F.depthTexture.format===Gi)$(F)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ae,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ae,0);else{if(F.depthTexture.format!==ws)throw new Error("Unknown depthTexture format");$(F)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ae,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ae,0)}})(U.__webglFramebuffer,P)}else if(j){U.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)t.bindFramebuffer(s.FRAMEBUFFER,U.__webglFramebuffer[ce]),U.__webglDepthbuffer[ce]=s.createRenderbuffer(),z(U.__webglDepthbuffer[ce],P,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer=s.createRenderbuffer(),z(U.__webglDepthbuffer,P,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function V(P){return Math.min(i.maxSamples,P.samples)}function $(P){let U=n.get(P);return c&&P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function de(P,U){let j=P.colorSpace,ce=P.format,F=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||P.format===tc||j!==Yn&&j!==Dn&&(dt.getTransfer(j)===gt?c===!1?e.has("EXT_sRGB")===!0&&ce===In?(P.format=tc,P.minFilter=sn,P.generateMipmaps=!1):U=Eo.sRGBToLinear(U):ce===In&&F===Di||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),U}this.allocateTextureUnit=function(){let P=S;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),S+=1,P},this.resetTextureUnits=function(){S=0},this.setTexture2D=A,this.setTexture2DArray=function(P,U){let j=n.get(P);P.version>0&&j.__version!==P.version?q(j,P,U):t.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+U)},this.setTexture3D=function(P,U){let j=n.get(P);P.version>0&&j.__version!==P.version?q(j,P,U):t.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+U)},this.setTextureCube=function(P,U){let j=n.get(P);P.version>0&&j.__version!==P.version?(function(ce,F,ae){if(F.image.length!==6)return;let Y=N(ce,F),Z=F.source;t.bindTexture(s.TEXTURE_CUBE_MAP,ce.__webglTexture,s.TEXTURE0+ae);let re=n.get(Z);if(Z.version!==re.__version||Y===!0){t.activeTexture(s.TEXTURE0+ae);let me=dt.getPrimaries(dt.workingColorSpace),se=F.colorSpace===Dn?null:dt.getPrimaries(F.colorSpace),L=F.colorSpace===Dn||me===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,F.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,F.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,L);let ue=F.isCompressedTexture||F.image[0].isCompressedTexture,te=F.image[0]&&F.image[0].isDataTexture,ie=[];for(let ye=0;ye<6;ye++)ie[ye]=ue||te?te?F.image[ye].image:F.image[ye]:y(F.image[ye],!1,!0,i.maxCubemapSize),ie[ye]=de(F,ie[ye]);let ge=ie[0],Se=m(ge)||c,Ae=r.convert(F.format,F.colorSpace),Ie=r.convert(F.type),Xe=x(F.internalFormat,Ae,Ie,F.colorSpace),Ue=c&&F.isVideoTexture!==!0,K=re.__version===void 0||Y===!0,ve,De=v(F,ge,Se);if(D(s.TEXTURE_CUBE_MAP,F,Se),ue){Ue&&K&&t.texStorage2D(s.TEXTURE_CUBE_MAP,De,Xe,ge.width,ge.height);for(let ye=0;ye<6;ye++){ve=ie[ye].mipmaps;for(let _e=0;_e<ve.length;_e++){let Te=ve[_e];F.format!==In?Ae!==null?Ue?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,_e,0,0,Te.width,Te.height,Ae,Te.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,_e,Xe,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,_e,0,0,Te.width,Te.height,Ae,Ie,Te.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,_e,Xe,Te.width,Te.height,0,Ae,Ie,Te.data)}}}else{ve=F.mipmaps,Ue&&K&&(ve.length>0&&De++,t.texStorage2D(s.TEXTURE_CUBE_MAP,De,Xe,ie[0].width,ie[0].height));for(let ye=0;ye<6;ye++)if(te){Ue?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ie[ye].width,ie[ye].height,Ae,Ie,ie[ye].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Xe,ie[ye].width,ie[ye].height,0,Ae,Ie,ie[ye].data);for(let _e=0;_e<ve.length;_e++){let Te=ve[_e].image[ye].image;Ue?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,_e+1,0,0,Te.width,Te.height,Ae,Ie,Te.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,_e+1,Xe,Te.width,Te.height,0,Ae,Ie,Te.data)}}else{Ue?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Ae,Ie,ie[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Xe,Ae,Ie,ie[ye]);for(let _e=0;_e<ve.length;_e++){let Te=ve[_e];Ue?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,_e+1,0,0,Ae,Ie,Te.image[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,_e+1,Xe,Ae,Ie,Te.image[ye])}}}_(F,Se)&&g(s.TEXTURE_CUBE_MAP),re.__version=Z.version,F.onUpdate&&F.onUpdate(F)}ce.__version=F.version})(j,P,U):t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+U)},this.rebindTextures=function(P,U,j){let ce=n.get(P);U!==void 0&&X(ce.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&O(P)},this.setupRenderTarget=function(P){let U=P.texture,j=n.get(P),ce=n.get(U);P.addEventListener("dispose",b),P.isWebGLMultipleRenderTargets!==!0&&(ce.__webglTexture===void 0&&(ce.__webglTexture=s.createTexture()),ce.__version=U.version,o.memory.textures++);let F=P.isWebGLCubeRenderTarget===!0,ae=P.isWebGLMultipleRenderTargets===!0,Y=m(P)||c;if(F){j.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(c&&U.mipmaps&&U.mipmaps.length>0){j.__webglFramebuffer[Z]=[];for(let re=0;re<U.mipmaps.length;re++)j.__webglFramebuffer[Z][re]=s.createFramebuffer()}else j.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(c&&U.mipmaps&&U.mipmaps.length>0){j.__webglFramebuffer=[];for(let Z=0;Z<U.mipmaps.length;Z++)j.__webglFramebuffer[Z]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(ae)if(i.drawBuffers){let Z=P.texture;for(let re=0,me=Z.length;re<me;re++){let se=n.get(Z[re]);se.__webglTexture===void 0&&(se.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(c&&P.samples>0&&$(P)===!1){let Z=ae?U:[U];j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let re=0;re<Z.length;re++){let me=Z[re];j.__webglColorRenderbuffer[re]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[re]);let se=r.convert(me.format,me.colorSpace),L=r.convert(me.type),ue=x(me.internalFormat,se,L,me.colorSpace,P.isXRRenderTarget===!0),te=V(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,te,ue,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.RENDERBUFFER,j.__webglColorRenderbuffer[re])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),z(j.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(F){t.bindTexture(s.TEXTURE_CUBE_MAP,ce.__webglTexture),D(s.TEXTURE_CUBE_MAP,U,Y);for(let Z=0;Z<6;Z++)if(c&&U.mipmaps&&U.mipmaps.length>0)for(let re=0;re<U.mipmaps.length;re++)X(j.__webglFramebuffer[Z][re],P,U,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,re);else X(j.__webglFramebuffer[Z],P,U,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);_(U,Y)&&g(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ae){let Z=P.texture;for(let re=0,me=Z.length;re<me;re++){let se=Z[re],L=n.get(se);t.bindTexture(s.TEXTURE_2D,L.__webglTexture),D(s.TEXTURE_2D,se,Y),X(j.__webglFramebuffer,P,se,s.COLOR_ATTACHMENT0+re,s.TEXTURE_2D,0),_(se,Y)&&g(s.TEXTURE_2D)}t.unbindTexture()}else{let Z=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(c?Z=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Z,ce.__webglTexture),D(Z,U,Y),c&&U.mipmaps&&U.mipmaps.length>0)for(let re=0;re<U.mipmaps.length;re++)X(j.__webglFramebuffer[re],P,U,s.COLOR_ATTACHMENT0,Z,re);else X(j.__webglFramebuffer,P,U,s.COLOR_ATTACHMENT0,Z,0);_(U,Y)&&g(Z),t.unbindTexture()}P.depthBuffer&&O(P)},this.updateRenderTargetMipmap=function(P){let U=m(P)||c,j=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let ce=0,F=j.length;ce<F;ce++){let ae=j[ce];if(_(ae,U)){let Y=P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Z=n.get(ae).__webglTexture;t.bindTexture(Y,Z),g(Y),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(P){if(c&&P.samples>0&&$(P)===!1){let U=P.isWebGLMultipleRenderTargets?P.texture:[P.texture],j=P.width,ce=P.height,F=s.COLOR_BUFFER_BIT,ae=[],Y=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=n.get(P),re=P.isWebGLMultipleRenderTargets===!0;if(re)for(let me=0;me<U.length;me++)t.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Z.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Z.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Z.__webglFramebuffer);for(let me=0;me<U.length;me++){ae.push(s.COLOR_ATTACHMENT0+me),P.depthBuffer&&ae.push(Y);let se=Z.__ignoreDepthValues!==void 0&&Z.__ignoreDepthValues;if(se===!1&&(P.depthBuffer&&(F|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&(F|=s.STENCIL_BUFFER_BIT)),re&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Z.__webglColorRenderbuffer[me]),se===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Y]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Y])),re){let L=n.get(U[me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,L,0)}s.blitFramebuffer(0,0,j,ce,0,0,j,ce,F,s.NEAREST),a&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ae)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),re)for(let me=0;me<U.length;me++){t.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,Z.__webglColorRenderbuffer[me]);let se=n.get(U[me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Z.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,se,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Z.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=O,this.setupFrameBufferTexture=X,this.useMultisampledRTT=$}function Gp(s,e,t){let n=t.isWebGL2;return{convert:function(i,r=""){let o,c=dt.getTransfer(r);if(i===Di)return s.UNSIGNED_BYTE;if(i===Kh)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Qh)return s.UNSIGNED_SHORT_5_5_5_1;if(i===1010)return s.BYTE;if(i===1011)return s.SHORT;if(i===Qc)return s.UNSIGNED_SHORT;if(i===Jh)return s.INT;if(i===ai)return s.UNSIGNED_INT;if(i===ci)return s.FLOAT;if(i===ar)return n?s.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(i===1021)return s.ALPHA;if(i===In)return s.RGBA;if(i===1024)return s.LUMINANCE;if(i===1025)return s.LUMINANCE_ALPHA;if(i===Gi)return s.DEPTH_COMPONENT;if(i===ws)return s.DEPTH_STENCIL;if(i===tc)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(i===1028)return s.RED;if(i===td)return s.RED_INTEGER;if(i===1030)return s.RG;if(i===nd)return s.RG_INTEGER;if(i===id)return s.RGBA_INTEGER;if(i===ua||i===pa||i===fa||i===ma)if(c===gt){if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o===null)return null;if(i===ua)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ma)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(o=e.get("WEBGL_compressed_texture_s3tc"),o===null)return null;if(i===ua)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pa)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ma)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(i===pl||i===fl||i===ml||i===gl){if(o=e.get("WEBGL_compressed_texture_pvrtc"),o===null)return null;if(i===pl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ml)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(i===sd)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(i===yl||i===El){if(o=e.get("WEBGL_compressed_texture_etc"),o===null)return null;if(i===yl)return c===gt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===El)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}if(i===vl||i===xl||i===_l||i===Ml||i===wl||i===bl||i===Tl||i===Sl||i===Rl||i===Al||i===Cl||i===Pl||i===Hl||i===Ll){if(o=e.get("WEBGL_compressed_texture_astc"),o===null)return null;if(i===vl)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xl)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_l)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ml)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wl)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bl)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Tl)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sl)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rl)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Al)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Cl)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pl)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hl)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ll)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}if(i===ga||i===Il||i===Dl){if(o=e.get("EXT_texture_compression_bptc"),o===null)return null;if(i===ga)return c===gt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Il)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(i===36283||i===Ul||i===Gl||i===Nl){if(o=e.get("EXT_texture_compression_rgtc"),o===null)return null;if(i===ga)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Ul)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return i===Ui?n?s.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[i]!==void 0?s[i]:null}}}var gc=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},we=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Np={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,c=this._targetRay,h=this._grip,a=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(a&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),_=this._getHandJoint(a,y);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let l=a.joints["index-finger-tip"],d=a.joints["thumb-tip"],p=l.position.distanceTo(d.position),u=.02,f=.005;a.inputState.pinching&&p>u+f?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!a.inputState.pinching&&p<=u-f&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));c!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(c.matrix.fromArray(i.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,i.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(i.linearVelocity)):c.hasLinearVelocity=!1,i.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(i.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Np)))}return c!==null&&(c.visible=i!==null),h!==null&&(h.visible=r!==null),a!==null&&(a.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new we;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yc=class extends Nn{constructor(e,t){super();let n=this,i=null,r=1,o=null,c="local-floor",h=1,a=null,l=null,d=null,p=null,u=null,f=null,y=t.getContextAttributes(),m=null,_=null,g=[],x=[],v=new Ee,M=null,E=new Ft;E.layers.enable(1),E.viewport=new ft;let b=new Ft;b.layers.enable(2),b.viewport=new ft;let C=[E,b],S=new gc;S.layers.enable(1),S.layers.enable(2);let A=null,G=null;function T(V){let $=x.indexOf(V.inputSource);if($===-1)return;let de=g[$];de!==void 0&&(de.update(V.inputSource,V.frame,a||o),de.dispatchEvent({type:V.type,data:V.inputSource}))}function H(){i.removeEventListener("select",T),i.removeEventListener("selectstart",T),i.removeEventListener("selectend",T),i.removeEventListener("squeeze",T),i.removeEventListener("squeezestart",T),i.removeEventListener("squeezeend",T),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",D);for(let V=0;V<g.length;V++){let $=x[V];$!==null&&(x[V]=null,g[V].disconnect($))}A=null,G=null,e.setRenderTarget(m),u=null,p=null,d=null,i=null,_=null,O.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),n.dispatchEvent({type:"sessionend"})}function D(V){for(let $=0;$<V.removed.length;$++){let de=V.removed[$],P=x.indexOf(de);P>=0&&(x[P]=null,g[P].disconnect(de))}for(let $=0;$<V.added.length;$++){let de=V.added[$],P=x.indexOf(de);if(P===-1){for(let j=0;j<g.length;j++){if(j>=x.length){x.push(de),P=j;break}if(x[j]===null){x[j]=de,P=j;break}}if(P===-1)break}let U=g[P];U&&U.connect(de)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let $=g[V];return $===void 0&&($=new ir,g[V]=$),$.getTargetRaySpace()},this.getControllerGrip=function(V){let $=g[V];return $===void 0&&($=new ir,g[V]=$),$.getGripSpace()},this.getHand=function(V){let $=g[V];return $===void 0&&($=new ir,g[V]=$),$.getHandSpace()},this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){c=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||o},this.setReferenceSpace=function(V){a=V},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return d},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",T),i.addEventListener("selectstart",T),i.addEventListener("selectend",T),i.addEventListener("squeeze",T),i.addEventListener("squeezestart",T),i.addEventListener("squeezeend",T),i.addEventListener("end",H),i.addEventListener("inputsourceschange",D),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let $={antialias:i.renderState.layers!==void 0||y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,t,$),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new Zn(u.framebufferWidth,u.framebufferHeight,{format:In,type:Di,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let $=null,de=null,P=null;y.depth&&(P=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=y.stencil?ws:Gi,de=y.stencil?Ui:ai);let U={colorFormat:t.RGBA8,depthFormat:P,scaleFactor:r};d=new XRWebGLBinding(i,t),p=d.createProjectionLayer(U),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),_=new Zn(p.textureWidth,p.textureHeight,{format:In,type:Di,depthTexture:new Ro(p.textureWidth,p.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0}),e.properties.get(_).__ignoreDepthValues=p.ignoreDepthValues}_.isXRRenderTarget=!0,this.setFoveation(h),a=null,o=await i.requestReferenceSpace(c),O.setContext(i),O.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};let N=new I,q=new I;function X(V,$){$===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices($.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;S.near=b.near=E.near=V.near,S.far=b.far=E.far=V.far,A===S.near&&G===S.far||(i.updateRenderState({depthNear:S.near,depthFar:S.far}),A=S.near,G=S.far);let $=V.parent,de=S.cameras;X(S,$);for(let P=0;P<de.length;P++)X(de[P],$);de.length===2?(function(P,U,j){N.setFromMatrixPosition(U.matrixWorld),q.setFromMatrixPosition(j.matrixWorld);let ce=N.distanceTo(q),F=U.projectionMatrix.elements,ae=j.projectionMatrix.elements,Y=F[14]/(F[10]-1),Z=F[14]/(F[10]+1),re=(F[9]+1)/F[5],me=(F[9]-1)/F[5],se=(F[8]-1)/F[0],L=(ae[8]+1)/ae[0],ue=Y*se,te=Y*L,ie=ce/(-se+L),ge=ie*-se;U.matrixWorld.decompose(P.position,P.quaternion,P.scale),P.translateX(ge),P.translateZ(ie),P.matrixWorld.compose(P.position,P.quaternion,P.scale),P.matrixWorldInverse.copy(P.matrixWorld).invert();let Se=Y+ie,Ae=Z+ie,Ie=ue-ge,Xe=te+(ce-ge),Ue=re*Z/Ae*Se,K=me*Z/Ae*Se;P.projectionMatrix.makePerspective(Ie,Xe,Ue,K,Se,Ae),P.projectionMatrixInverse.copy(P.projectionMatrix).invert()})(S,E,b):S.projectionMatrix.copy(E.projectionMatrix),(function(P,U,j){j===null?P.matrix.copy(U.matrixWorld):(P.matrix.copy(j.matrixWorld),P.matrix.invert(),P.matrix.multiply(U.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(U.projectionMatrix),P.projectionMatrixInverse.copy(U.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=2*cr*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)})(V,S,$)},this.getCamera=function(){return S},this.getFoveation=function(){if(p!==null||u!==null)return h},this.setFoveation=function(V){h=V,p!==null&&(p.fixedFoveation=V),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=V)};let z=null,O=new ld;O.setAnimationLoop((function(V,$){if(l=$.getViewerPose(a||o),f=$,l!==null){let de=l.views;u!==null&&(e.setRenderTargetFramebuffer(_,u.framebuffer),e.setRenderTarget(_));let P=!1;de.length!==S.cameras.length&&(S.cameras.length=0,P=!0);for(let U=0;U<de.length;U++){let j=de[U],ce=null;if(u!==null)ce=u.getViewport(j);else{let ae=d.getViewSubImage(p,j);ce=ae.viewport,U===0&&(e.setRenderTargetTextures(_,ae.colorTexture,p.ignoreDepthValues?void 0:ae.depthStencilTexture),e.setRenderTarget(_))}let F=C[U];F===void 0&&(F=new Ft,F.layers.enable(U),F.viewport=new ft,C[U]=F),F.matrix.fromArray(j.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(j.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(ce.x,ce.y,ce.width,ce.height),U===0&&(S.matrix.copy(F.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),P===!0&&S.cameras.push(F)}}for(let de=0;de<g.length;de++){let P=x[de],U=g[de];P!==null&&U!==void 0&&U.update(P,$,a||o)}z&&z(V,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),f=null})),this.setAnimationLoop=function(V){z=V},this.dispose=function(){}}};function Bp(s,e){function t(i,r){i.matrixAutoUpdate===!0&&i.updateMatrix(),r.value.copy(i.matrix)}function n(i,r){i.opacity.value=r.opacity,r.color&&i.diffuse.value.copy(r.color),r.emissive&&i.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(i.map.value=r.map,t(r.map,i.mapTransform)),r.alphaMap&&(i.alphaMap.value=r.alphaMap,t(r.alphaMap,i.alphaMapTransform)),r.bumpMap&&(i.bumpMap.value=r.bumpMap,t(r.bumpMap,i.bumpMapTransform),i.bumpScale.value=r.bumpScale,r.side===Kt&&(i.bumpScale.value*=-1)),r.normalMap&&(i.normalMap.value=r.normalMap,t(r.normalMap,i.normalMapTransform),i.normalScale.value.copy(r.normalScale),r.side===Kt&&i.normalScale.value.negate()),r.displacementMap&&(i.displacementMap.value=r.displacementMap,t(r.displacementMap,i.displacementMapTransform),i.displacementScale.value=r.displacementScale,i.displacementBias.value=r.displacementBias),r.emissiveMap&&(i.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,i.emissiveMapTransform)),r.specularMap&&(i.specularMap.value=r.specularMap,t(r.specularMap,i.specularMapTransform)),r.alphaTest>0&&(i.alphaTest.value=r.alphaTest);let o=e.get(r).envMap;if(o&&(i.envMap.value=o,i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=r.reflectivity,i.ior.value=r.ior,i.refractionRatio.value=r.refractionRatio),r.lightMap){i.lightMap.value=r.lightMap;let c=s._useLegacyLights===!0?Math.PI:1;i.lightMapIntensity.value=r.lightMapIntensity*c,t(r.lightMap,i.lightMapTransform)}r.aoMap&&(i.aoMap.value=r.aoMap,i.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,r){r.color.getRGB(i.fogColor.value,cd(s)),r.isFog?(i.fogNear.value=r.near,i.fogFar.value=r.far):r.isFogExp2&&(i.fogDensity.value=r.density)},refreshMaterialUniforms:function(i,r,o,c,h){r.isMeshBasicMaterial||r.isMeshLambertMaterial?n(i,r):r.isMeshToonMaterial?(n(i,r),(function(a,l){l.gradientMap&&(a.gradientMap.value=l.gradientMap)})(i,r)):r.isMeshPhongMaterial?(n(i,r),(function(a,l){a.specular.value.copy(l.specular),a.shininess.value=Math.max(l.shininess,1e-4)})(i,r)):r.isMeshStandardMaterial?(n(i,r),(function(a,l){a.metalness.value=l.metalness,l.metalnessMap&&(a.metalnessMap.value=l.metalnessMap,t(l.metalnessMap,a.metalnessMapTransform)),a.roughness.value=l.roughness,l.roughnessMap&&(a.roughnessMap.value=l.roughnessMap,t(l.roughnessMap,a.roughnessMapTransform)),e.get(l).envMap&&(a.envMapIntensity.value=l.envMapIntensity)})(i,r),r.isMeshPhysicalMaterial&&(function(a,l,d){a.ior.value=l.ior,l.sheen>0&&(a.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),a.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(a.sheenColorMap.value=l.sheenColorMap,t(l.sheenColorMap,a.sheenColorMapTransform)),l.sheenRoughnessMap&&(a.sheenRoughnessMap.value=l.sheenRoughnessMap,t(l.sheenRoughnessMap,a.sheenRoughnessMapTransform))),l.clearcoat>0&&(a.clearcoat.value=l.clearcoat,a.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(a.clearcoatMap.value=l.clearcoatMap,t(l.clearcoatMap,a.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(a.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,t(l.clearcoatRoughnessMap,a.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(a.clearcoatNormalMap.value=l.clearcoatNormalMap,t(l.clearcoatNormalMap,a.clearcoatNormalMapTransform),a.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===Kt&&a.clearcoatNormalScale.value.negate())),l.iridescence>0&&(a.iridescence.value=l.iridescence,a.iridescenceIOR.value=l.iridescenceIOR,a.iridescenceThicknessMinimum.value=l.iridescenceThicknessRange[0],a.iridescenceThicknessMaximum.value=l.iridescenceThicknessRange[1],l.iridescenceMap&&(a.iridescenceMap.value=l.iridescenceMap,t(l.iridescenceMap,a.iridescenceMapTransform)),l.iridescenceThicknessMap&&(a.iridescenceThicknessMap.value=l.iridescenceThicknessMap,t(l.iridescenceThicknessMap,a.iridescenceThicknessMapTransform))),l.transmission>0&&(a.transmission.value=l.transmission,a.transmissionSamplerMap.value=d.texture,a.transmissionSamplerSize.value.set(d.width,d.height),l.transmissionMap&&(a.transmissionMap.value=l.transmissionMap,t(l.transmissionMap,a.transmissionMapTransform)),a.thickness.value=l.thickness,l.thicknessMap&&(a.thicknessMap.value=l.thicknessMap,t(l.thicknessMap,a.thicknessMapTransform)),a.attenuationDistance.value=l.attenuationDistance,a.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(a.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(a.anisotropyMap.value=l.anisotropyMap,t(l.anisotropyMap,a.anisotropyMapTransform))),a.specularIntensity.value=l.specularIntensity,a.specularColor.value.copy(l.specularColor),l.specularColorMap&&(a.specularColorMap.value=l.specularColorMap,t(l.specularColorMap,a.specularColorMapTransform)),l.specularIntensityMap&&(a.specularIntensityMap.value=l.specularIntensityMap,t(l.specularIntensityMap,a.specularIntensityMapTransform))})(i,r,h)):r.isMeshMatcapMaterial?(n(i,r),(function(a,l){l.matcap&&(a.matcap.value=l.matcap)})(i,r)):r.isMeshDepthMaterial?n(i,r):r.isMeshDistanceMaterial?(n(i,r),(function(a,l){let d=e.get(l).light;a.referencePosition.value.setFromMatrixPosition(d.matrixWorld),a.nearDistance.value=d.shadow.camera.near,a.farDistance.value=d.shadow.camera.far})(i,r)):r.isMeshNormalMaterial?n(i,r):r.isLineBasicMaterial?((function(a,l){a.diffuse.value.copy(l.color),a.opacity.value=l.opacity,l.map&&(a.map.value=l.map,t(l.map,a.mapTransform))})(i,r),r.isLineDashedMaterial&&(function(a,l){a.dashSize.value=l.dashSize,a.totalSize.value=l.dashSize+l.gapSize,a.scale.value=l.scale})(i,r)):r.isPointsMaterial?(function(a,l,d,p){a.diffuse.value.copy(l.color),a.opacity.value=l.opacity,a.size.value=l.size*d,a.scale.value=.5*p,l.map&&(a.map.value=l.map,t(l.map,a.uvTransform)),l.alphaMap&&(a.alphaMap.value=l.alphaMap,t(l.alphaMap,a.alphaMapTransform)),l.alphaTest>0&&(a.alphaTest.value=l.alphaTest)})(i,r,o,c):r.isSpriteMaterial?(function(a,l){a.diffuse.value.copy(l.color),a.opacity.value=l.opacity,a.rotation.value=l.rotation,l.map&&(a.map.value=l.map,t(l.map,a.mapTransform)),l.alphaMap&&(a.alphaMap.value=l.alphaMap,t(l.alphaMap,a.alphaMapTransform)),l.alphaTest>0&&(a.alphaTest.value=l.alphaTest)})(i,r):r.isShadowMaterial?(i.color.value.copy(r.color),i.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function kp(s,e,t,n){let i={},r={},o=[],c=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function h(d,p,u,f){let y=d.value,m=p+"_"+u;if(f[m]===void 0)return f[m]=typeof y=="number"||typeof y=="boolean"?y:y.clone(),!0;{let _=f[m];if(typeof y=="number"||typeof y=="boolean"){if(_!==y)return f[m]=y,!0}else if(_.equals(y)===!1)return _.copy(y),!0}return!1}function a(d){let p={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(p.boundary=4,p.storage=4):d.isVector2?(p.boundary=8,p.storage=8):d.isVector3||d.isColor?(p.boundary=16,p.storage=12):d.isVector4?(p.boundary=16,p.storage=16):d.isMatrix3?(p.boundary=48,p.storage=48):d.isMatrix4?(p.boundary=64,p.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),p}function l(d){let p=d.target;p.removeEventListener("dispose",l);let u=o.indexOf(p.__bindingPointIndex);o.splice(u,1),s.deleteBuffer(i[p.id]),delete i[p.id],delete r[p.id]}return{bind:function(d,p){let u=p.program;n.uniformBlockBinding(d,u)},update:function(d,p){let u=i[d.id];u===void 0&&((function(m){let _=m.uniforms,g=0,x=16;for(let M=0,E=_.length;M<E;M++){let b=Array.isArray(_[M])?_[M]:[_[M]];for(let C=0,S=b.length;C<S;C++){let A=b[C],G=Array.isArray(A.value)?A.value:[A.value];for(let T=0,H=G.length;T<H;T++){let D=a(G[T]),N=g%x;N!==0&&x-N<D.boundary&&(g+=x-N),A.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=g,g+=D.storage}}}let v=g%x;v>0&&(g+=x-v),m.__size=g,m.__cache={}})(d),u=(function(m){let _=(function(){for(let M=0;M<c;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=_;let g=s.createBuffer(),x=m.__size,v=m.usage;return s.bindBuffer(s.UNIFORM_BUFFER,g),s.bufferData(s.UNIFORM_BUFFER,x,v),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,g),g})(d),i[d.id]=u,d.addEventListener("dispose",l));let f=p.program;n.updateUBOMapping(d,f);let y=e.render.frame;r[d.id]!==y&&((function(m){let _=i[m.id],g=m.uniforms,x=m.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let v=0,M=g.length;v<M;v++){let E=Array.isArray(g[v])?g[v]:[g[v]];for(let b=0,C=E.length;b<C;b++){let S=E[b];if(h(S,v,b,x)===!0){let A=S.__offset,G=Array.isArray(S.value)?S.value:[S.value],T=0;for(let H=0;H<G.length;H++){let D=G[H],N=a(D);typeof D=="number"||typeof D=="boolean"?(S.__data[0]=D,s.bufferSubData(s.UNIFORM_BUFFER,A+T,S.__data)):D.isMatrix3?(S.__data[0]=D.elements[0],S.__data[1]=D.elements[1],S.__data[2]=D.elements[2],S.__data[3]=0,S.__data[4]=D.elements[3],S.__data[5]=D.elements[4],S.__data[6]=D.elements[5],S.__data[7]=0,S.__data[8]=D.elements[6],S.__data[9]=D.elements[7],S.__data[10]=D.elements[8],S.__data[11]=0):(D.toArray(S.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,A,S.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)})(d),r[d.id]=y)},dispose:function(){for(let d in i)s.deleteBuffer(i[d]);o=[],i={},r={}}}}var Bi=class{constructor(e={}){let{canvas:t=qd(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:a=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:d=!1}=e,p;this.isWebGLRenderer=!0,p=n!==null?n.getContextAttributes().alpha:o;let u=new Uint32Array(4),f=new Int32Array(4),y=null,m=null,_=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mt,this._useLegacyLights=!1,this.toneMapping=hi,this.toneMappingExposure=1;let x=this,v=!1,M=0,E=0,b=null,C=-1,S=null,A=new ft,G=new ft,T=null,H=new be(0),D=0,N=t.width,q=t.height,X=1,z=null,O=null,V=new ft(0,0,N,q),$=new ft(0,0,N,q),de=!1,P=new Ss,U=!1,j=!1,ce=null,F=new Je,ae=new Ee,Y=new I,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function re(){return b===null?X:1}let me,se,L,ue,te,ie,ge,Se,Ae,Ie,Xe,Ue,K,ve,De,ye,_e,Te,Et,lt,W,Ce,Oe,Ve,oe=n;function it(R,B){for(let J=0;J<R.length;J++){let pe=R[J],fe=t.getContext(pe,B);if(fe!==null)return fe}return null}try{let R={alpha:!0,depth:i,stencil:r,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:a,powerPreference:l,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",an,!1),t.addEventListener("webglcontextrestored",tn,!1),t.addEventListener("webglcontextcreationerror",At,!1),oe===null){let B=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&B.shift(),oe=it(B,R),oe===null)throw it(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&oe instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),oe.getShaderPrecisionFormat===void 0&&(oe.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}function rt(){me=new xu(oe),se=new gu(oe,me,e),me.init(se),Ce=new Gp(oe,me,se),L=new Dp(oe,me,se),ue=new wu(oe),te=new Tp,ie=new Up(oe,me,L,te,se,Ce,ue),ge=new Eu(x),Se=new vu(x),Ae=new uu(oe,se),Oe=new fu(oe,me,Ae,se),Ie=new _u(oe,Ae,ue,Oe),Xe=new Ru(oe,Ie,Ae,ue),Et=new Su(oe,se,ie),ye=new yu(te),Ue=new bp(x,ge,Se,me,se,Oe,ye),K=new Bp(x,te),ve=new Rp,De=new Lp(me,se),Te=new pu(x,ge,Se,L,Xe,p,h),_e=new Ip(x,Xe,se),Ve=new kp(oe,ue,se,L),lt=new mu(oe,me,ue,se),W=new Mu(oe,me,ue,se),ue.programs=Ue.programs,x.capabilities=se,x.extensions=me,x.properties=te,x.renderLists=ve,x.shadowMap=_e,x.state=L,x.info=ue}rt();let pt=new yc(x,oe);function an(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function tn(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let R=ue.autoReset,B=_e.enabled,J=_e.autoUpdate,pe=_e.needsUpdate,fe=_e.type;rt(),ue.autoReset=R,_e.enabled=B,_e.autoUpdate=J,_e.needsUpdate=pe,_e.type=fe}function At(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ct(R){let B=R.target;B.removeEventListener("dispose",Ct),(function(J){(function(pe){let fe=te.get(pe).programs;fe!==void 0&&(fe.forEach((function(xe){Ue.releaseProgram(xe)})),pe.isShaderMaterial&&Ue.releaseShaderCache(pe))})(J),te.remove(J)})(B)}function Fn(R,B,J){R.transparent===!0&&R.side===2&&R.forceSinglePass===!1?(R.side=Kt,R.needsUpdate=!0,wi(R,B,J),R.side=ui,R.needsUpdate=!0,wi(R,B,J),R.side=2):wi(R,B,J)}this.xr=pt,this.getContext=function(){return oe},this.getContextAttributes=function(){return oe.getContextAttributes()},this.forceContextLoss=function(){let R=me.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=me.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(R){R!==void 0&&(X=R,this.setSize(N,q,!1))},this.getSize=function(R){return R.set(N,q)},this.setSize=function(R,B,J=!0){pt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(N=R,q=B,t.width=Math.floor(R*X),t.height=Math.floor(B*X),J===!0&&(t.style.width=R+"px",t.style.height=B+"px"),this.setViewport(0,0,R,B))},this.getDrawingBufferSize=function(R){return R.set(N*X,q*X).floor()},this.setDrawingBufferSize=function(R,B,J){N=R,q=B,X=J,t.width=Math.floor(R*J),t.height=Math.floor(B*J),this.setViewport(0,0,R,B)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(V)},this.setViewport=function(R,B,J,pe){R.isVector4?V.set(R.x,R.y,R.z,R.w):V.set(R,B,J,pe),L.viewport(A.copy(V).multiplyScalar(X).floor())},this.getScissor=function(R){return R.copy($)},this.setScissor=function(R,B,J,pe){R.isVector4?$.set(R.x,R.y,R.z,R.w):$.set(R,B,J,pe),L.scissor(G.copy($).multiplyScalar(X).floor())},this.getScissorTest=function(){return de},this.setScissorTest=function(R){L.setScissorTest(de=R)},this.setOpaqueSort=function(R){z=R},this.setTransparentSort=function(R){O=R},this.getClearColor=function(R){return R.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor.apply(Te,arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha.apply(Te,arguments)},this.clear=function(R=!0,B=!0,J=!0){let pe=0;if(R){let fe=!1;if(b!==null){let xe=b.texture.format;fe=xe===id||xe===nd||xe===td}if(fe){let xe=b.texture.type,He=xe===Di||xe===ai||xe===Qc||xe===Ui||xe===Kh||xe===Qh,Le=Te.getClearColor(),ke=Te.getClearAlpha(),Ne=Le.r,Fe=Le.g,Ge=Le.b;He?(u[0]=Ne,u[1]=Fe,u[2]=Ge,u[3]=ke,oe.clearBufferuiv(oe.COLOR,0,u)):(f[0]=Ne,f[1]=Fe,f[2]=Ge,f[3]=ke,oe.clearBufferiv(oe.COLOR,0,f))}else pe|=oe.COLOR_BUFFER_BIT}B&&(pe|=oe.DEPTH_BUFFER_BIT),J&&(pe|=oe.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),oe.clear(pe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",an,!1),t.removeEventListener("webglcontextrestored",tn,!1),t.removeEventListener("webglcontextcreationerror",At,!1),ve.dispose(),De.dispose(),te.dispose(),ge.dispose(),Se.dispose(),Xe.dispose(),Oe.dispose(),Ve.dispose(),Ue.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",vn),pt.removeEventListener("sessionend",Cn),ce&&(ce.dispose(),ce=null),Pn.stop()},this.renderBufferDirect=function(R,B,J,pe,fe,xe){B===null&&(B=Z);let He=fe.isMesh&&fe.matrixWorld.determinant()<0,Le=(function(_t,fn,nn,et,nt){fn.isScene!==!0&&(fn=Z),ie.resetTextureUnits();let zs=fn.fog,aa=et.isMeshStandardMaterial?fn.environment:null,Hd=b===null?x.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Yn,Tr=(et.isMeshStandardMaterial?Se:ge).get(et.envMap||aa),Ld=et.vertexColors===!0&&!!nn.attributes.color&&nn.attributes.color.itemSize===4,Id=!!nn.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Dd=!!nn.morphAttributes.position,Ud=!!nn.morphAttributes.normal,Gd=!!nn.morphAttributes.color,cl=hi;et.toneMapped&&(b!==null&&b.isXRRenderTarget!==!0||(cl=x.toneMapping));let ll=nn.morphAttributes.position||nn.morphAttributes.normal||nn.morphAttributes.color,Nd=ll!==void 0?ll.length:0,st=te.get(et),Bd=m.state.lights;if(U===!0&&(j===!0||_t!==S)){let mn=_t===S&&et.id===C;ye.setState(et,_t,mn)}let xn=!1;et.version===st.__version?st.needsLights&&st.lightsStateVersion!==Bd.state.version||st.outputColorSpace!==Hd||nt.isBatchedMesh&&st.batching===!1?xn=!0:nt.isBatchedMesh||st.batching!==!0?nt.isInstancedMesh&&st.instancing===!1?xn=!0:nt.isInstancedMesh||st.instancing!==!0?nt.isSkinnedMesh&&st.skinning===!1?xn=!0:nt.isSkinnedMesh||st.skinning!==!0?nt.isInstancedMesh&&st.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&st.instancingColor===!1&&nt.instanceColor!==null||st.envMap!==Tr||et.fog===!0&&st.fog!==zs?xn=!0:st.numClippingPlanes===void 0||st.numClippingPlanes===ye.numPlanes&&st.numIntersection===ye.numIntersection?(st.vertexAlphas!==Ld||st.vertexTangents!==Id||st.morphTargets!==Dd||st.morphNormals!==Ud||st.morphColors!==Gd||st.toneMapping!==cl||se.isWebGL2===!0&&st.morphTargetsCount!==Nd)&&(xn=!0):xn=!0:xn=!0:xn=!0:xn=!0:(xn=!0,st.__version=et.version);let bi=st.currentProgram;xn===!0&&(bi=wi(et,fn,nt));let hl=!1,Vs=!1,ca=!1,Wt=bi.getUniforms(),Ti=st.uniforms;if(L.useProgram(bi.program)&&(hl=!0,Vs=!0,ca=!0),et.id!==C&&(C=et.id,Vs=!0),hl||S!==_t){Wt.setValue(oe,"projectionMatrix",_t.projectionMatrix),Wt.setValue(oe,"viewMatrix",_t.matrixWorldInverse);let mn=Wt.map.cameraPosition;mn!==void 0&&mn.setValue(oe,Y.setFromMatrixPosition(_t.matrixWorld)),se.logarithmicDepthBuffer&&Wt.setValue(oe,"logDepthBufFC",2/(Math.log(_t.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Wt.setValue(oe,"isOrthographic",_t.isOrthographicCamera===!0),S!==_t&&(S=_t,Vs=!0,ca=!0)}if(nt.isSkinnedMesh){Wt.setOptional(oe,nt,"bindMatrix"),Wt.setOptional(oe,nt,"bindMatrixInverse");let mn=nt.skeleton;mn&&(se.floatVertexTextures?(mn.boneTexture===null&&mn.computeBoneTexture(),Wt.setValue(oe,"boneTexture",mn.boneTexture,ie)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}nt.isBatchedMesh&&(Wt.setOptional(oe,nt,"batchingTexture"),Wt.setValue(oe,"batchingTexture",nt._matricesTexture,ie));let la=nn.morphAttributes;(la.position!==void 0||la.normal!==void 0||la.color!==void 0&&se.isWebGL2===!0)&&Et.update(nt,nn,bi),(Vs||st.receiveShadow!==nt.receiveShadow)&&(st.receiveShadow=nt.receiveShadow,Wt.setValue(oe,"receiveShadow",nt.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Ti.envMap.value=Tr,Ti.flipEnvMap.value=Tr.isCubeTexture&&Tr.isRenderTargetTexture===!1?-1:1),Vs&&(Wt.setValue(oe,"toneMappingExposure",x.toneMappingExposure),st.needsLights&&(_n=ca,(Hn=Ti).ambientLightColor.needsUpdate=_n,Hn.lightProbe.needsUpdate=_n,Hn.directionalLights.needsUpdate=_n,Hn.directionalLightShadows.needsUpdate=_n,Hn.pointLights.needsUpdate=_n,Hn.pointLightShadows.needsUpdate=_n,Hn.spotLights.needsUpdate=_n,Hn.spotLightShadows.needsUpdate=_n,Hn.rectAreaLights.needsUpdate=_n,Hn.hemisphereLights.needsUpdate=_n),zs&&et.fog===!0&&K.refreshFogUniforms(Ti,zs),K.refreshMaterialUniforms(Ti,et,X,q,ce),xs.upload(oe,Q(st),Ti,ie));var Hn,_n;if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(xs.upload(oe,Q(st),Ti,ie),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Wt.setValue(oe,"center",nt.center),Wt.setValue(oe,"modelViewMatrix",nt.modelViewMatrix),Wt.setValue(oe,"normalMatrix",nt.normalMatrix),Wt.setValue(oe,"modelMatrix",nt.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let mn=et.uniformsGroups;for(let ha=0,kd=mn.length;ha<kd;ha++)if(se.isWebGL2){let dl=mn[ha];Ve.update(dl,bi),Ve.bind(dl,bi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return bi})(R,B,J,pe,fe);L.setMaterial(pe,He);let ke=J.index,Ne=1;if(pe.wireframe===!0){if(ke=Ie.getWireframeAttribute(J),ke===void 0)return;Ne=2}let Fe=J.drawRange,Ge=J.attributes.position,qe=Fe.start*Ne,Ye=(Fe.start+Fe.count)*Ne;xe!==null&&(qe=Math.max(qe,xe.start*Ne),Ye=Math.min(Ye,(xe.start+xe.count)*Ne)),ke!==null?(qe=Math.max(qe,0),Ye=Math.min(Ye,ke.count)):Ge!=null&&(qe=Math.max(qe,0),Ye=Math.min(Ye,Ge.count));let ut=Ye-qe;if(ut<0||ut===1/0)return;let Pt;Oe.setup(fe,pe,Le,J,ke);let tt=lt;if(ke!==null&&(Pt=Ae.get(ke),tt=W,tt.setIndex(Pt)),fe.isMesh)pe.wireframe===!0?(L.setLineWidth(pe.wireframeLinewidth*re()),tt.setMode(oe.LINES)):tt.setMode(oe.TRIANGLES);else if(fe.isLine){let _t=pe.linewidth;_t===void 0&&(_t=1),L.setLineWidth(_t*re()),fe.isLineSegments?tt.setMode(oe.LINES):fe.isLineLoop?tt.setMode(oe.LINE_LOOP):tt.setMode(oe.LINE_STRIP)}else fe.isPoints?tt.setMode(oe.POINTS):fe.isSprite&&tt.setMode(oe.TRIANGLES);if(fe.isBatchedMesh)tt.renderMultiDraw(fe._multiDrawStarts,fe._multiDrawCounts,fe._multiDrawCount);else if(fe.isInstancedMesh)tt.renderInstances(qe,ut,fe.count);else if(J.isInstancedBufferGeometry){let _t=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,fn=Math.min(J.instanceCount,_t);tt.renderInstances(qe,ut,fn)}else tt.render(qe,ut)},this.compile=function(R,B,J=null){J===null&&(J=R),m=De.get(J),m.init(),g.push(m),J.traverseVisible((function(fe){fe.isLight&&fe.layers.test(B.layers)&&(m.pushLight(fe),fe.castShadow&&m.pushShadow(fe))})),R!==J&&R.traverseVisible((function(fe){fe.isLight&&fe.layers.test(B.layers)&&(m.pushLight(fe),fe.castShadow&&m.pushShadow(fe))})),m.setupLights(x._useLegacyLights);let pe=new Set;return R.traverse((function(fe){let xe=fe.material;if(xe)if(Array.isArray(xe))for(let He=0;He<xe.length;He++){let Le=xe[He];Fn(Le,J,fe),pe.add(Le)}else Fn(xe,J,fe),pe.add(xe)})),g.pop(),m=null,pe},this.compileAsync=function(R,B,J=null){let pe=this.compile(R,B,J);return new Promise((fe=>{function xe(){pe.forEach((function(He){te.get(He).currentProgram.isReady()&&pe.delete(He)})),pe.size!==0?setTimeout(xe,10):fe(R)}me.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)}))};let pn=null;function vn(){Pn.stop()}function Cn(){Pn.start()}let Pn=new ld;function Os(R,B,J,pe){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||P.intersectsSprite(R)){pe&&Y.setFromMatrixPosition(R.matrixWorld).applyMatrix4(F);let xe=Xe.update(R),He=R.material;He.visible&&y.push(R,xe,He,J,Y.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||P.intersectsObject(R))){let xe=Xe.update(R),He=R.material;if(pe&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Y.copy(R.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Y.copy(xe.boundingSphere.center)),Y.applyMatrix4(R.matrixWorld).applyMatrix4(F)),Array.isArray(He)){let Le=xe.groups;for(let ke=0,Ne=Le.length;ke<Ne;ke++){let Fe=Le[ke],Ge=He[Fe.materialIndex];Ge&&Ge.visible&&y.push(R,xe,Ge,J,Y.z,Fe)}}else He.visible&&y.push(R,xe,He,J,Y.z,null)}}let fe=R.children;for(let xe=0,He=fe.length;xe<He;xe++)Os(fe[xe],B,J,pe)}function Yi(R,B,J,pe){let fe=R.opaque,xe=R.transmissive,He=R.transparent;m.setupLightsView(J),U===!0&&ye.setGlobalState(x.clippingPlanes,J),xe.length>0&&(function(Le,ke,Ne,Fe){if((Ne.isScene===!0?Ne.overrideMaterial:null)!==null)return;let qe=se.isWebGL2;ce===null&&(ce=new Zn(1,1,{generateMipmaps:!0,type:me.has("EXT_color_buffer_half_float")?ar:Di,minFilter:co,samples:qe?4:0})),x.getDrawingBufferSize(ae),qe?ce.setSize(ae.x,ae.y):ce.setSize(go(ae.x),go(ae.y));let Ye=x.getRenderTarget();x.setRenderTarget(ce),x.getClearColor(H),D=x.getClearAlpha(),D<1&&x.setClearColor(16777215,.5),x.clear();let ut=x.toneMapping;x.toneMapping=hi,Mi(Le,Ne,Fe),ie.updateMultisampleRenderTarget(ce),ie.updateRenderTargetMipmap(ce);let Pt=!1;for(let tt=0,_t=ke.length;tt<_t;tt++){let fn=ke[tt],nn=fn.object,et=fn.geometry,nt=fn.material,zs=fn.group;if(nt.side===2&&nn.layers.test(Fe.layers)){let aa=nt.side;nt.side=Kt,nt.needsUpdate=!0,Fs(nn,Ne,Fe,et,nt,zs),nt.side=aa,nt.needsUpdate=!0,Pt=!0}}Pt===!0&&(ie.updateMultisampleRenderTarget(ce),ie.updateRenderTargetMipmap(ce)),x.setRenderTarget(Ye),x.setClearColor(H,D),x.toneMapping=ut})(fe,xe,B,J),pe&&L.viewport(A.copy(pe)),fe.length>0&&Mi(fe,B,J),xe.length>0&&Mi(xe,B,J),He.length>0&&Mi(He,B,J),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function Mi(R,B,J){let pe=B.isScene===!0?B.overrideMaterial:null;for(let fe=0,xe=R.length;fe<xe;fe++){let He=R[fe],Le=He.object,ke=He.geometry,Ne=pe===null?He.material:pe,Fe=He.group;Le.layers.test(J.layers)&&Fs(Le,B,J,ke,Ne,Fe)}}function Fs(R,B,J,pe,fe,xe){R.onBeforeRender(x,B,J,pe,fe,xe),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),fe.onBeforeRender(x,B,J,pe,R,xe),fe.transparent===!0&&fe.side===2&&fe.forceSinglePass===!1?(fe.side=Kt,fe.needsUpdate=!0,x.renderBufferDirect(J,B,pe,fe,R,xe),fe.side=ui,fe.needsUpdate=!0,x.renderBufferDirect(J,B,pe,fe,R,xe),fe.side=2):x.renderBufferDirect(J,B,pe,fe,R,xe),R.onAfterRender(x,B,J,pe,fe,xe)}function wi(R,B,J){B.isScene!==!0&&(B=Z);let pe=te.get(R),fe=m.state.lights,xe=m.state.shadowsArray,He=fe.state.version,Le=Ue.getParameters(R,fe.state,xe,B,J),ke=Ue.getProgramCacheKey(Le),Ne=pe.programs;pe.environment=R.isMeshStandardMaterial?B.environment:null,pe.fog=B.fog,pe.envMap=(R.isMeshStandardMaterial?Se:ge).get(R.envMap||pe.environment),Ne===void 0&&(R.addEventListener("dispose",Ct),Ne=new Map,pe.programs=Ne);let Fe=Ne.get(ke);if(Fe!==void 0){if(pe.currentProgram===Fe&&pe.lightsStateVersion===He)return le(R,Le),Fe}else Le.uniforms=Ue.getUniforms(R),R.onBuild(J,Le,x),R.onBeforeCompile(Le,x),Fe=Ue.acquireProgram(Le,ke),Ne.set(ke,Fe),pe.uniforms=Le.uniforms;let Ge=pe.uniforms;return(R.isShaderMaterial||R.isRawShaderMaterial)&&R.clipping!==!0||(Ge.clippingPlanes=ye.uniform),le(R,Le),pe.needsLights=(function(qe){return qe.isMeshLambertMaterial||qe.isMeshToonMaterial||qe.isMeshPhongMaterial||qe.isMeshStandardMaterial||qe.isShadowMaterial||qe.isShaderMaterial&&qe.lights===!0})(R),pe.lightsStateVersion=He,pe.needsLights&&(Ge.ambientLightColor.value=fe.state.ambient,Ge.lightProbe.value=fe.state.probe,Ge.directionalLights.value=fe.state.directional,Ge.directionalLightShadows.value=fe.state.directionalShadow,Ge.spotLights.value=fe.state.spot,Ge.spotLightShadows.value=fe.state.spotShadow,Ge.rectAreaLights.value=fe.state.rectArea,Ge.ltc_1.value=fe.state.rectAreaLTC1,Ge.ltc_2.value=fe.state.rectAreaLTC2,Ge.pointLights.value=fe.state.point,Ge.pointLightShadows.value=fe.state.pointShadow,Ge.hemisphereLights.value=fe.state.hemi,Ge.directionalShadowMap.value=fe.state.directionalShadowMap,Ge.directionalShadowMatrix.value=fe.state.directionalShadowMatrix,Ge.spotShadowMap.value=fe.state.spotShadowMap,Ge.spotLightMatrix.value=fe.state.spotLightMatrix,Ge.spotLightMap.value=fe.state.spotLightMap,Ge.pointShadowMap.value=fe.state.pointShadowMap,Ge.pointShadowMatrix.value=fe.state.pointShadowMatrix),pe.currentProgram=Fe,pe.uniformsList=null,Fe}function Q(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=xs.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function le(R,B){let J=te.get(R);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}Pn.setAnimationLoop((function(R){pn&&pn(R)})),typeof self<"u"&&Pn.setContext(self),this.setAnimationLoop=function(R){pn=R,pt.setAnimationLoop(R),R===null?Pn.stop():Pn.start()},pt.addEventListener("sessionstart",vn),pt.addEventListener("sessionend",Cn),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(v===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(B),B=pt.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,B,b),m=De.get(R,g.length),m.init(),g.push(m),F.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),P.setFromProjectionMatrix(F),j=this.localClippingEnabled,U=ye.init(this.clippingPlanes,j),y=ve.get(R,_.length),y.init(),_.push(y),Os(R,B,0,x.sortObjects),y.finish(),x.sortObjects===!0&&y.sort(z,O),this.info.render.frame++,U===!0&&ye.beginShadows();let J=m.state.shadowsArray;if(_e.render(J,R,B),U===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset(),Te.render(y,R),m.setupLights(x._useLegacyLights),B.isArrayCamera){let pe=B.cameras;for(let fe=0,xe=pe.length;fe<xe;fe++){let He=pe[fe];Yi(y,R,He,He.viewport)}}else Yi(y,R,B);b!==null&&(ie.updateMultisampleRenderTarget(b),ie.updateRenderTargetMipmap(b)),R.isScene===!0&&R.onAfterRender(x,R,B),Oe.resetDefaultState(),C=-1,S=null,g.pop(),m=g.length>0?g[g.length-1]:null,_.pop(),y=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(R,B,J){te.get(R.texture).__webglTexture=B,te.get(R.depthTexture).__webglTexture=J;let pe=te.get(R);pe.__hasExternalTextures=!0,pe.__hasExternalTextures&&(pe.__autoAllocateDepthBuffer=J===void 0,pe.__autoAllocateDepthBuffer||me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),pe.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,B){let J=te.get(R);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,J=0){b=R,M=B,E=J;let pe=!0,fe=null,xe=!1,He=!1;if(R){let Le=te.get(R);Le.__useDefaultFramebuffer!==void 0?(L.bindFramebuffer(oe.FRAMEBUFFER,null),pe=!1):Le.__webglFramebuffer===void 0?ie.setupRenderTarget(R):Le.__hasExternalTextures&&ie.rebindTextures(R,te.get(R.texture).__webglTexture,te.get(R.depthTexture).__webglTexture);let ke=R.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(He=!0);let Ne=te.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(fe=Array.isArray(Ne[B])?Ne[B][J]:Ne[B],xe=!0):fe=se.isWebGL2&&R.samples>0&&ie.useMultisampledRTT(R)===!1?te.get(R).__webglMultisampledFramebuffer:Array.isArray(Ne)?Ne[J]:Ne,A.copy(R.viewport),G.copy(R.scissor),T=R.scissorTest}else A.copy(V).multiplyScalar(X).floor(),G.copy($).multiplyScalar(X).floor(),T=de;if(L.bindFramebuffer(oe.FRAMEBUFFER,fe)&&se.drawBuffers&&pe&&L.drawBuffers(R,fe),L.viewport(A),L.scissor(G),L.setScissorTest(T),xe){let Le=te.get(R.texture);oe.framebufferTexture2D(oe.FRAMEBUFFER,oe.COLOR_ATTACHMENT0,oe.TEXTURE_CUBE_MAP_POSITIVE_X+B,Le.__webglTexture,J)}else if(He){let Le=te.get(R.texture),ke=B||0;oe.framebufferTextureLayer(oe.FRAMEBUFFER,oe.COLOR_ATTACHMENT0,Le.__webglTexture,J||0,ke)}C=-1},this.readRenderTargetPixels=function(R,B,J,pe,fe,xe,He){if(!R||!R.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&He!==void 0&&(Le=Le[He]),Le){L.bindFramebuffer(oe.FRAMEBUFFER,Le);try{let ke=R.texture,Ne=ke.format,Fe=ke.type;if(Ne!==In&&Ce.convert(Ne)!==oe.getParameter(oe.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Ge=Fe===ar&&(me.has("EXT_color_buffer_half_float")||se.isWebGL2&&me.has("EXT_color_buffer_float"));if(!(Fe===Di||Ce.convert(Fe)===oe.getParameter(oe.IMPLEMENTATION_COLOR_READ_TYPE)||Fe===ci&&(se.isWebGL2||me.has("OES_texture_float")||me.has("WEBGL_color_buffer_float"))||Ge))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");B>=0&&B<=R.width-pe&&J>=0&&J<=R.height-fe&&oe.readPixels(B,J,pe,fe,Ce.convert(Ne),Ce.convert(Fe),xe)}finally{let ke=b!==null?te.get(b).__webglFramebuffer:null;L.bindFramebuffer(oe.FRAMEBUFFER,ke)}}},this.copyFramebufferToTexture=function(R,B,J=0){let pe=Math.pow(2,-J),fe=Math.floor(B.image.width*pe),xe=Math.floor(B.image.height*pe);ie.setTexture2D(B,0),oe.copyTexSubImage2D(oe.TEXTURE_2D,J,0,0,R.x,R.y,fe,xe),L.unbindTexture()},this.copyTextureToTexture=function(R,B,J,pe=0){let fe=B.image.width,xe=B.image.height,He=Ce.convert(J.format),Le=Ce.convert(J.type);ie.setTexture2D(J,0),oe.pixelStorei(oe.UNPACK_FLIP_Y_WEBGL,J.flipY),oe.pixelStorei(oe.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),oe.pixelStorei(oe.UNPACK_ALIGNMENT,J.unpackAlignment),B.isDataTexture?oe.texSubImage2D(oe.TEXTURE_2D,pe,R.x,R.y,fe,xe,He,Le,B.image.data):B.isCompressedTexture?oe.compressedTexSubImage2D(oe.TEXTURE_2D,pe,R.x,R.y,B.mipmaps[0].width,B.mipmaps[0].height,He,B.mipmaps[0].data):oe.texSubImage2D(oe.TEXTURE_2D,pe,R.x,R.y,He,Le,B.image),pe===0&&J.generateMipmaps&&oe.generateMipmap(oe.TEXTURE_2D),L.unbindTexture()},this.copyTextureToTexture3D=function(R,B,J,pe,fe=0){if(x.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let xe=R.max.x-R.min.x+1,He=R.max.y-R.min.y+1,Le=R.max.z-R.min.z+1,ke=Ce.convert(pe.format),Ne=Ce.convert(pe.type),Fe;if(pe.isData3DTexture)ie.setTexture3D(pe,0),Fe=oe.TEXTURE_3D;else{if(!pe.isDataArrayTexture&&!pe.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");ie.setTexture2DArray(pe,0),Fe=oe.TEXTURE_2D_ARRAY}oe.pixelStorei(oe.UNPACK_FLIP_Y_WEBGL,pe.flipY),oe.pixelStorei(oe.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pe.premultiplyAlpha),oe.pixelStorei(oe.UNPACK_ALIGNMENT,pe.unpackAlignment);let Ge=oe.getParameter(oe.UNPACK_ROW_LENGTH),qe=oe.getParameter(oe.UNPACK_IMAGE_HEIGHT),Ye=oe.getParameter(oe.UNPACK_SKIP_PIXELS),ut=oe.getParameter(oe.UNPACK_SKIP_ROWS),Pt=oe.getParameter(oe.UNPACK_SKIP_IMAGES),tt=J.isCompressedTexture?J.mipmaps[fe]:J.image;oe.pixelStorei(oe.UNPACK_ROW_LENGTH,tt.width),oe.pixelStorei(oe.UNPACK_IMAGE_HEIGHT,tt.height),oe.pixelStorei(oe.UNPACK_SKIP_PIXELS,R.min.x),oe.pixelStorei(oe.UNPACK_SKIP_ROWS,R.min.y),oe.pixelStorei(oe.UNPACK_SKIP_IMAGES,R.min.z),J.isDataTexture||J.isData3DTexture?oe.texSubImage3D(Fe,fe,B.x,B.y,B.z,xe,He,Le,ke,Ne,tt.data):J.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),oe.compressedTexSubImage3D(Fe,fe,B.x,B.y,B.z,xe,He,Le,ke,tt.data)):oe.texSubImage3D(Fe,fe,B.x,B.y,B.z,xe,He,Le,ke,Ne,tt),oe.pixelStorei(oe.UNPACK_ROW_LENGTH,Ge),oe.pixelStorei(oe.UNPACK_IMAGE_HEIGHT,qe),oe.pixelStorei(oe.UNPACK_SKIP_PIXELS,Ye),oe.pixelStorei(oe.UNPACK_SKIP_ROWS,ut),oe.pixelStorei(oe.UNPACK_SKIP_IMAGES,Pt),fe===0&&pe.generateMipmaps&&oe.generateMipmap(Fe),L.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?ie.setTextureCube(R,0):R.isData3DTexture?ie.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ie.setTexture2DArray(R,0):ie.setTexture2D(R,0),L.unbindTexture()},this.resetState=function(){M=0,E=0,b=null,L.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===el?"display-p3":"srgb",t.unpackColorSpace=dt.workingColorSpace===Yo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Mt?Ni:rd}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ni?Mt:Yn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Ec=class extends Bi{};Ec.prototype.isWebGL1Renderer=!0;var Ao=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new be(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Rs=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},vc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ec,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},qt=new I,Co=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Un(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Un(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Un(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Un(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new It(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},dr=class extends Rn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},us,Ys=new I,ps=new I,fs=new I,ms=new Ee,Zs=new Ee,md=new Je,qr=new I,Js=new I,Yr=new I,Sh=new Ee,Oa=new Ee,Rh=new Ee,Po=class extends yt{constructor(e=new dr){if(super(),this.isSprite=!0,this.type="Sprite",us===void 0){us=new ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vc(t,5);us.setIndex([0,1,2,0,2,3]),us.setAttribute("position",new Co(n,3,0,!1)),us.setAttribute("uv",new Co(n,2,3,!1))}this.geometry=us,this.material=e,this.center=new Ee(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ps.setFromMatrixScale(this.matrixWorld),md.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ps.multiplyScalar(-fs.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Zr(qr.set(-.5,-.5,0),fs,o,ps,i,r),Zr(Js.set(.5,-.5,0),fs,o,ps,i,r),Zr(Yr.set(.5,.5,0),fs,o,ps,i,r),Sh.set(0,0),Oa.set(1,0),Rh.set(1,1);let c=e.ray.intersectTriangle(qr,Js,Yr,!1,Ys);if(c===null&&(Zr(Js.set(-.5,.5,0),fs,o,ps,i,r),Oa.set(0,1),c=e.ray.intersectTriangle(qr,Yr,Js,!1,Ys),c===null))return;let h=e.ray.origin.distanceTo(Ys);h<e.near||h>e.far||t.push({distance:h,point:Ys.clone(),uv:li.getInterpolation(Ys,qr,Js,Yr,Sh,Oa,Rh,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Zr(s,e,t,n,i,r){ms.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Zs.x=r*ms.x-i*ms.y,Zs.y=i*ms.x+r*ms.y):Zs.copy(ms),s.copy(e),s.x+=Zs.x,s.y+=Zs.y,s.applyMatrix4(md)}var S0=new I,R0=new I;var A0=new I,C0=new ft,P0=new ft,H0=new I,L0=new Je,I0=new I,D0=new Sn,U0=new Je,G0=new Jn;var Ho=class extends hn{constructor(e=null,t=1,n=1,i,r,o,c,h,a=1003,l=1003,d,p){super(null,o,c,h,a,l,i,r,d,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},N0=new Je,B0=new Je;var Lo=class extends It{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gs=new Je,Ah=new Je,Jr=[],Ch=new un,Op=new Je,Ks=new w,Qs=new Sn,yn=class extends w{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Lo(new Float32Array(16*n),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Op)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gs),Ch.copy(e.boundingBox).applyMatrix4(gs),this.boundingBox.union(Ch)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gs),Qs.copy(e.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(Qs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(n),e.ray.intersectsSphere(Qs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,gs),Ah.multiplyMatrices(n,gs),Ks.matrixWorld=Ah,Ks.raycast(e,Jr);for(let o=0,c=Jr.length;o<c;o++){let h=Jr[o];h.instanceId=r,h.object=this,t.push(h)}Jr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Lo(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var xc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let r=n[this.index];i.push(r),this.index++,r.start=e.start,r.count=e.count,r.z=t}reset(){this.list.length=0,this.index=0}};var k0=new Je,O0=new Je,F0=new Je,z0=new Je,V0=new Ss,W0=new un,X0=new Sn,j0=new I,$0=new xc,q0=new w;var Io=class extends Rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ph=new I,Hh=new I,Lh=new Je,Fa=new Jn,Kr=new Sn,_c=class extends yt{constructor(e=new ot,t=new Io){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ph.fromBufferAttribute(t,i-1),Hh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ph.distanceTo(Hh);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(i),Kr.radius+=r,e.ray.intersectsSphere(Kr)===!1)return;Lh.copy(i).invert(),Fa.copy(e.ray).applyMatrix4(Lh);let c=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,a=new I,l=new I,d=new I,p=new I,u=this.isLineSegments?2:1,f=n.index,y=n.attributes.position;if(f!==null)for(let m=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count)-1;m<_;m+=u){let g=f.getX(m),x=f.getX(m+1);if(a.fromBufferAttribute(y,g),l.fromBufferAttribute(y,x),Fa.distanceSqToSegment(a,l,p,d)>h)continue;p.applyMatrix4(this.matrixWorld);let v=e.ray.origin.distanceTo(p);v<e.near||v>e.far||t.push({distance:v,point:d.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}else for(let m=Math.max(0,o.start),_=Math.min(y.count,o.start+o.count)-1;m<_;m+=u){if(a.fromBufferAttribute(y,m),l.fromBufferAttribute(y,m+1),Fa.distanceSqToSegment(a,l,p,d)>h)continue;p.applyMatrix4(this.matrixWorld);let g=e.ray.origin.distanceTo(p);g<e.near||g>e.far||t.push({distance:g,point:d.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let o=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}},Ih=new I,Dh=new I,Mc=class extends _c{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Ih.fromBufferAttribute(t,i),Dh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ih.distanceTo(Dh);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fi=class extends Rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Uh=new Je,wc=new Jn,Qr=new Sn,eo=new I,ki=class extends yt{constructor(e=new ot,t=new fi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(i),Qr.radius+=r,e.ray.intersectsSphere(Qr)===!1)return;Uh.copy(i).invert(),wc.copy(e.ray).applyMatrix4(Uh);let c=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,a=n.index,l=n.attributes.position;if(a!==null)for(let d=Math.max(0,o.start),p=Math.min(a.count,o.start+o.count);d<p;d++){let u=a.getX(d);eo.fromBufferAttribute(l,u),Gh(eo,u,h,i,e,t,this)}else for(let d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);d<p;d++)eo.fromBufferAttribute(l,d),Gh(eo,d,h,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let o=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}};function Gh(s,e,t,n,i,r,o){let c=wc.distanceSqToPoint(s);if(c<t){let h=new I;wc.closestPointToPoint(s,h),h.applyMatrix4(n);let a=i.ray.origin.distanceTo(h);if(a<i.near||a>i.far)return;r.push({distance:a,distanceToRay:Math.sqrt(c),point:h,index:e,face:null,object:o})}}var Oi=class extends hn{constructor(e,t,n,i,r,o,c,h,a){super(e,t,n,i,r,o,c,h,a),this.isCanvasTexture=!0,this.needsUpdate=!0}},En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;o=t||e*n[r-1];let c,h=0,a=r-1;for(;h<=a;)if(i=Math.floor(h+(a-h)/2),c=n[i]-o,c<0)h=i+1;else{if(!(c>0)){a=i;break}a=i-1}if(i=a,n[i]===o)return i/(r-1);let l=n[i];return(i+(o-l)/(n[i+1]-l))/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),c=this.getPoint(r),h=t||(o.isVector2?new Ee:new I);return h.copy(c).sub(o).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new I,i=[],r=[],o=[],c=new I,h=new Je;for(let u=0;u<=e;u++){let f=u/e;i[u]=this.getTangentAt(f,new I)}r[0]=new I,o[0]=new I;let a=Number.MAX_VALUE,l=Math.abs(i[0].x),d=Math.abs(i[0].y),p=Math.abs(i[0].z);l<=a&&(a=l,n.set(1,0,0)),d<=a&&(a=d,n.set(0,1,0)),p<=a&&n.set(0,0,1),c.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],c),o[0].crossVectors(i[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),c.crossVectors(i[u-1],i[u]),c.length()>Number.EPSILON){c.normalize();let f=Math.acos(Lt(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(h.makeRotationAxis(c,f))}o[u].crossVectors(i[u],r[u])}if(t===!0){let u=Math.acos(Lt(r[0].dot(r[e]),-1,1));u/=e,i[0].dot(c.crossVectors(r[0],r[e]))>0&&(u=-u);for(let f=1;f<=e;f++)r[f].applyMatrix4(h.makeRotationAxis(i[f],u*f)),o[f].crossVectors(i[f],r[f])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ur=class extends En{constructor(e=0,t=0,n=1,i=1,r=0,o=2*Math.PI,c=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=c,this.aRotation=h}getPoint(e,t){let n=t||new Ee,i=2*Math.PI,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(r=o?0:i),this.aClockwise!==!0||o||(r===i?r=-i:r-=i);let c=this.aStartAngle+e*r,h=this.aX+this.xRadius*Math.cos(c),a=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let l=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=h-this.aX,u=a-this.aY;h=p*l-u*d+this.aX,a=p*d+u*l+this.aY}return n.set(h,a)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bc=class extends ur{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function nl(){let s=0,e=0,t=0,n=0;function i(r,o,c,h){s=r,e=c,t=-3*r+3*o-2*c-h,n=2*r-2*o+c+h}return{initCatmullRom:function(r,o,c,h,a){i(o,c,a*(c-r),a*(h-o))},initNonuniformCatmullRom:function(r,o,c,h,a,l,d){let p=(o-r)/a-(c-r)/(a+l)+(c-o)/l,u=(c-o)/l-(h-o)/(l+d)+(h-c)/d;p*=l,u*=l,i(o,c,p,u)},calc:function(r){let o=r*r;return s+e*r+t*o+n*(o*r)}}}var to=new I,za=new nl,Va=new nl,Wa=new nl,Tc=class extends En{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,c,h,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1),this.closed||a>0?c=i[(a-1)%r]:(to.subVectors(i[0],i[1]).add(i[0]),c=to);let d=i[a%r],p=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(to.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=to),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(d),u),y=Math.pow(d.distanceToSquared(p),u),m=Math.pow(p.distanceToSquared(h),u);y<1e-4&&(y=1),f<1e-4&&(f=y),m<1e-4&&(m=y),za.initNonuniformCatmullRom(c.x,d.x,p.x,h.x,f,y,m),Va.initNonuniformCatmullRom(c.y,d.y,p.y,h.y,f,y,m),Wa.initNonuniformCatmullRom(c.z,d.z,p.z,h.z,f,y,m)}else this.curveType==="catmullrom"&&(za.initCatmullRom(c.x,d.x,p.x,h.x,this.tension),Va.initCatmullRom(c.y,d.y,p.y,h.y,this.tension),Wa.initCatmullRom(c.z,d.z,p.z,h.z,this.tension));return n.set(za.calc(l),Va.calc(l),Wa.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nh(s,e,t,n,i){let r=.5*(n-e),o=.5*(i-t),c=s*s;return(2*t-2*n+r+o)*(s*c)+(-3*t+3*n-2*r-o)*c+r*s+t}function sr(s,e,t,n){return(function(i,r){let o=1-i;return o*o*r})(s,e)+(function(i,r){return 2*(1-i)*i*r})(s,t)+(function(i,r){return i*i*r})(s,n)}function rr(s,e,t,n,i){return(function(r,o){let c=1-r;return c*c*c*o})(s,e)+(function(r,o){let c=1-r;return 3*c*c*r*o})(s,t)+(function(r,o){return 3*(1-r)*r*r*o})(s,n)+(function(r,o){return r*r*r*o})(s,i)}var Do=class extends En{constructor(e=new Ee,t=new Ee,n=new Ee,i=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ee){let n=t,i=this.v0,r=this.v1,o=this.v2,c=this.v3;return n.set(rr(e,i.x,r.x,o.x,c.x),rr(e,i.y,r.y,o.y,c.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sc=class extends En{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){let n=t,i=this.v0,r=this.v1,o=this.v2,c=this.v3;return n.set(rr(e,i.x,r.x,o.x,c.x),rr(e,i.y,r.y,o.y,c.y),rr(e,i.z,r.z,o.z,c.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uo=class extends En{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rc=class extends En{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Go=class extends En{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(sr(e,i.x,r.x,o.x),sr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends En{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(sr(e,i.x,r.x,o.x),sr(e,i.y,r.y,o.y),sr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bo=class extends En{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),c=r-o,h=i[o===0?o:o-1],a=i[o],l=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Nh(c,h.x,a.x,l.x,d.x),Nh(c,h.y,a.y,l.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ee().fromArray(i))}return this}},ko=Object.freeze({__proto__:null,ArcCurve:bc,CatmullRomCurve3:Tc,CubicBezierCurve:Do,CubicBezierCurve3:Sc,EllipseCurve:ur,LineCurve:Uo,LineCurve3:Rc,QuadraticBezierCurve:Go,QuadraticBezierCurve3:No,SplineCurve:Bo}),Ac=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ko[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,c=this.curves[r],h=c.getLength(),a=h===0?0:1-o/h;return c.getPointAt(a,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],c=o.isEllipseCurve?2*e:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,h=o.getPoints(c);for(let a=0;a<h.length;a++){let l=h[a];n&&n.equals(l)||(t.push(l),n=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new ko[i.type]().fromJSON(i))}return this}},pr=class extends Ac{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Uo(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Go(this.currentPoint.clone(),new Ee(e,t),new Ee(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let c=new Do(this.currentPoint.clone(),new Ee(e,t),new Ee(n,i),new Ee(r,o));return this.curves.push(c),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Bo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+c,t+h,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,c,h){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+a,t+l,n,i,r,o,c,h),this}absellipse(e,t,n,i,r,o,c,h){let a=new ur(e,t,n,i,r,o,c,h);if(this.curves.length>0){let d=a.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(a);let l=a.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Oo=class s extends ot{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Lt(i,0,2*Math.PI);let r=[],o=[],c=[],h=[],a=[],l=1/t,d=new I,p=new Ee,u=new I,f=new I,y=new I,m=0,_=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:m=e[g+1].x-e[g].x,_=e[g+1].y-e[g].y,u.x=1*_,u.y=-m,u.z=0*_,y.copy(u),u.normalize(),h.push(u.x,u.y,u.z);break;case e.length-1:h.push(y.x,y.y,y.z);break;default:m=e[g+1].x-e[g].x,_=e[g+1].y-e[g].y,u.x=1*_,u.y=-m,u.z=0*_,f.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),h.push(u.x,u.y,u.z),y.copy(f)}for(let g=0;g<=t;g++){let x=n+g*l*i,v=Math.sin(x),M=Math.cos(x);for(let E=0;E<=e.length-1;E++){d.x=e[E].x*v,d.y=e[E].y,d.z=e[E].x*M,o.push(d.x,d.y,d.z),p.x=g/t,p.y=E/(e.length-1),c.push(p.x,p.y);let b=h[3*E+0]*v,C=h[3*E+1],S=h[3*E+0]*M;a.push(b,C,S)}}for(let g=0;g<t;g++)for(let x=0;x<e.length-1;x++){let v=x+g*e.length,M=v,E=v+e.length,b=v+e.length+1,C=v+1;r.push(M,E,C),r.push(b,C,E)}this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("uv",new We(c,2)),this.setAttribute("normal",new We(a,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Cc=class s extends Oo{constructor(e=1,t=1,n=4,i=8){let r=new pr;r.absarc(0,-t/2,e,1.5*Math.PI,0),r.absarc(0,t/2,e,0,.5*Math.PI),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},As=class s extends ot{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],c=[],h=[],a=new I,l=new Ee;o.push(0,0,0),c.push(0,0,1),h.push(.5,.5);for(let d=0,p=3;d<=t;d++,p+=3){let u=n+d/t*i;a.x=e*Math.cos(u),a.y=e*Math.sin(u),o.push(a.x,a.y,a.z),c.push(0,0,1),l.x=(o[p]/e+1)/2,l.y=(o[p+1]/e+1)/2,h.push(l.x,l.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ee=class s extends ot{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,c=0,h=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:c,thetaLength:h};let a=this;i=Math.floor(i),r=Math.floor(r);let l=[],d=[],p=[],u=[],f=0,y=[],m=n/2,_=0;function g(x){let v=f,M=new Ee,E=new I,b=0,C=x===!0?e:t,S=x===!0?1:-1;for(let G=1;G<=i;G++)d.push(0,m*S,0),p.push(0,S,0),u.push(.5,.5),f++;let A=f;for(let G=0;G<=i;G++){let T=G/i*h+c,H=Math.cos(T),D=Math.sin(T);E.x=C*D,E.y=m*S,E.z=C*H,d.push(E.x,E.y,E.z),p.push(0,S,0),M.x=.5*H+.5,M.y=.5*D*S+.5,u.push(M.x,M.y),f++}for(let G=0;G<i;G++){let T=v+G,H=A+G;x===!0?l.push(H,H+1,T):l.push(H+1,H,T),b+=3}a.addGroup(_,b,x===!0?1:2),_+=b}(function(){let x=new I,v=new I,M=0,E=(t-e)/n;for(let b=0;b<=r;b++){let C=[],S=b/r,A=S*(t-e)+e;for(let G=0;G<=i;G++){let T=G/i,H=T*h+c,D=Math.sin(H),N=Math.cos(H);v.x=A*D,v.y=-S*n+m,v.z=A*N,d.push(v.x,v.y,v.z),x.set(D,E,N).normalize(),p.push(x.x,x.y,x.z),u.push(T,1-S),C.push(f++)}y.push(C)}for(let b=0;b<i;b++)for(let C=0;C<r;C++){let S=y[C][b],A=y[C+1][b],G=y[C+1][b+1],T=y[C][b+1];l.push(S,A,T),l.push(A,G,T),M+=6}a.addGroup(_,M,0),_+=M})(),o===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(l),this.setAttribute("position",new We(d,3)),this.setAttribute("normal",new We(p,3)),this.setAttribute("uv",new We(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qe=class s extends ee{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,c=2*Math.PI){super(0,e,t,n,i,r,o,c),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:c}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fi=class s extends ot{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];function c(p,u,f,y){let m=y+1,_=[];for(let g=0;g<=m;g++){_[g]=[];let x=p.clone().lerp(f,g/m),v=u.clone().lerp(f,g/m),M=m-g;for(let E=0;E<=M;E++)_[g][E]=E===0&&g===m?x:x.clone().lerp(v,E/M)}for(let g=0;g<m;g++)for(let x=0;x<2*(m-g)-1;x++){let v=Math.floor(x/2);x%2==0?(h(_[g][v+1]),h(_[g+1][v]),h(_[g][v])):(h(_[g][v+1]),h(_[g+1][v+1]),h(_[g+1][v]))}}function h(p){r.push(p.x,p.y,p.z)}function a(p,u){let f=3*p;u.x=e[f+0],u.y=e[f+1],u.z=e[f+2]}function l(p,u,f,y){y<0&&p.x===1&&(o[u]=p.x-1),f.x===0&&f.z===0&&(o[u]=y/2/Math.PI+.5)}function d(p){return Math.atan2(p.z,-p.x)}(function(p){let u=new I,f=new I,y=new I;for(let m=0;m<t.length;m+=3)a(t[m+0],u),a(t[m+1],f),a(t[m+2],y),c(u,f,y,p)})(i),(function(p){let u=new I;for(let f=0;f<r.length;f+=3)u.x=r[f+0],u.y=r[f+1],u.z=r[f+2],u.normalize().multiplyScalar(p),r[f+0]=u.x,r[f+1]=u.y,r[f+2]=u.z})(n),(function(){let p=new I;for(let f=0;f<r.length;f+=3){p.x=r[f+0],p.y=r[f+1],p.z=r[f+2];let y=d(p)/2/Math.PI+.5,m=(u=p,Math.atan2(-u.y,Math.sqrt(u.x*u.x+u.z*u.z))/Math.PI+.5);o.push(y,1-m)}var u;(function(){let f=new I,y=new I,m=new I,_=new I,g=new Ee,x=new Ee,v=new Ee;for(let M=0,E=0;M<r.length;M+=9,E+=6){f.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),m.set(r[M+6],r[M+7],r[M+8]),g.set(o[E+0],o[E+1]),x.set(o[E+2],o[E+3]),v.set(o[E+4],o[E+5]),_.copy(f).add(y).add(m).divideScalar(3);let b=d(_);l(g,E+0,f,b),l(x,E+2,y,b),l(v,E+4,m,b)}})(),(function(){for(let f=0;f<o.length;f+=6){let y=o[f+0],m=o[f+2],_=o[f+4],g=Math.max(y,m,_),x=Math.min(y,m,_);g>.9&&x<.1&&(y<.2&&(o[f+0]+=1),m<.2&&(o[f+2]+=1),_<.2&&(o[f+4]+=1))}})()})(),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(r.slice(),3)),this.setAttribute("uv",new We(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},wt=class s extends Fi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},no=new I,io=new I,Xa=new I,so=new li,Pc=class extends ot{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Es*t),o=e.getIndex(),c=e.getAttribute("position"),h=o?o.count:c.count,a=[0,0,0],l=["a","b","c"],d=new Array(3),p={},u=[];for(let f=0;f<h;f+=3){o?(a[0]=o.getX(f),a[1]=o.getX(f+1),a[2]=o.getX(f+2)):(a[0]=f,a[1]=f+1,a[2]=f+2);let{a:y,b:m,c:_}=so;if(y.fromBufferAttribute(c,a[0]),m.fromBufferAttribute(c,a[1]),_.fromBufferAttribute(c,a[2]),so.getNormal(Xa),d[0]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,d[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,d[2]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let g=0;g<3;g++){let x=(g+1)%3,v=d[g],M=d[x],E=so[l[g]],b=so[l[x]],C=`${v}_${M}`,S=`${M}_${v}`;S in p&&p[S]?(Xa.dot(p[S].normal)<=r&&(u.push(E.x,E.y,E.z),u.push(b.x,b.y,b.z)),p[S]=null):C in p||(p[C]={index0:a[g],index1:a[x],normal:Xa.clone()})}}for(let f in p)if(p[f]){let{index0:y,index1:m}=p[f];no.fromBufferAttribute(c,y),io.fromBufferAttribute(c,m),u.push(no.x,no.y,no.z),u.push(io.x,io.y,io.z)}this.setAttribute("position",new We(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Qn=class extends pr{constructor(e){super(e),this.uuid=Gn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new pr().fromJSON(i))}return this}},Fp=function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Bh(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let c,h,a,l,d,p,u;if(n&&(r=(function(f,y,m,_){let g=[],x,v,M,E,b;for(x=0,v=y.length;x<v;x++)M=y[x]*_,E=x<v-1?y[x+1]*_:f.length,b=Bh(f,M,E,_,!1),b===b.next&&(b.steiner=!0),g.push(Yp(b));for(g.sort(jp),x=0;x<g.length;x++)m=$p(g[x],m);return m})(s,e,r,t)),s.length>80*t){c=a=s[0],h=l=s[1];for(let f=t;f<i;f+=t)d=s[f],p=s[f+1],d<c&&(c=d),p<h&&(h=p),d>a&&(a=d),p>l&&(l=p);u=Math.max(a-c,l-h),u=u!==0?32767/u:0}return fr(r,o,t,c,h,u,0),o};function Bh(s,e,t,n,i){let r,o;if(i===(function(c,h,a,l){let d=0;for(let p=h,u=a-l;p<a;p+=l)d+=(c[u]-c[p])*(c[p+1]+c[u+1]),u=p;return d})(s,e,t,n)>0)for(r=e;r<t;r+=n)o=kh(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=kh(r,s[r],s[r+1],o);return o&&Jo(o,o.next)&&(gr(o),o=o.next),o}function zi(s,e){if(!s)return s;e||(e=s);let t,n=s;do if(t=!1,n.steiner||!Jo(n,n.next)&&xt(n.prev,n,n.next)!==0)n=n.next;else{if(gr(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function fr(s,e,t,n,i,r,o){if(!s)return;!o&&r&&(function(l,d,p,u){let f=l;do f.z===0&&(f.z=Hc(f.x,f.y,d,p,u)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==l);f.prevZ.nextZ=null,f.prevZ=null,(function(y){let m,_,g,x,v,M,E,b,C=1;do{for(_=y,y=null,v=null,M=0;_;){for(M++,g=_,E=0,m=0;m<C&&(E++,g=g.nextZ,g);m++);for(b=C;E>0||b>0&&g;)E!==0&&(b===0||!g||_.z<=g.z)?(x=_,_=_.nextZ,E--):(x=g,g=g.nextZ,b--),v?v.nextZ=x:y=x,x.prevZ=v,v=x;_=g}v.nextZ=null,C*=2}while(M>1)})(f)})(s,n,i,r);let c,h,a=s;for(;s.prev!==s.next;)if(c=s.prev,h=s.next,r?Vp(s,n,i,r):zp(s))e.push(c.i/t|0),e.push(s.i/t|0),e.push(h.i/t|0),gr(s),s=h.next,a=h.next;else if((s=h)===a){o?o===1?fr(s=Wp(zi(s),e,t),e,t,n,i,r,2):o===2&&Xp(s,e,t,n,i,r):fr(zi(s),e,t,n,i,r,1);break}}function zp(s){let e=s.prev,t=s,n=s.next;if(xt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,c=e.y,h=t.y,a=n.y,l=i<r?i<o?i:o:r<o?r:o,d=c<h?c<a?c:a:h<a?h:a,p=i>r?i>o?i:o:r>o?r:o,u=c>h?c>a?c:a:h>a?h:a,f=n.next;for(;f!==e;){if(f.x>=l&&f.x<=p&&f.y>=d&&f.y<=u&&ys(i,c,r,h,o,a,f.x,f.y)&&xt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Vp(s,e,t,n){let i=s.prev,r=s,o=s.next;if(xt(i,r,o)>=0)return!1;let c=i.x,h=r.x,a=o.x,l=i.y,d=r.y,p=o.y,u=c<h?c<a?c:a:h<a?h:a,f=l<d?l<p?l:p:d<p?d:p,y=c>h?c>a?c:a:h>a?h:a,m=l>d?l>p?l:p:d>p?d:p,_=Hc(u,f,e,t,n),g=Hc(y,m,e,t,n),x=s.prevZ,v=s.nextZ;for(;x&&x.z>=_&&v&&v.z<=g;){if(x.x>=u&&x.x<=y&&x.y>=f&&x.y<=m&&x!==i&&x!==o&&ys(c,l,h,d,a,p,x.x,x.y)&&xt(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=u&&v.x<=y&&v.y>=f&&v.y<=m&&v!==i&&v!==o&&ys(c,l,h,d,a,p,v.x,v.y)&&xt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=_;){if(x.x>=u&&x.x<=y&&x.y>=f&&x.y<=m&&x!==i&&x!==o&&ys(c,l,h,d,a,p,x.x,x.y)&&xt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=g;){if(v.x>=u&&v.x<=y&&v.y>=f&&v.y<=m&&v!==i&&v!==o&&ys(c,l,h,d,a,p,v.x,v.y)&&xt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Wp(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!Jo(i,r)&&gd(i,n,n.next,r)&&mr(i,r)&&mr(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),gr(n),gr(n.next),n=s=r),n=n.next}while(n!==s);return zi(n)}function Xp(s,e,t,n,i,r){let o=s;do{let c=o.next.next;for(;c!==o.prev;){if(o.i!==c.i&&Zp(o,c)){let h=yd(o,c);return o=zi(o,o.next),h=zi(h,h.next),fr(o,e,t,n,i,r,0),void fr(h,e,t,n,i,r,0)}c=c.next}o=o.next}while(o!==s)}function jp(s,e){return s.x-e.x}function $p(s,e){let t=(function(i,r){let o,c=r,h=-1/0,a=i.x,l=i.y;do{if(l<=c.y&&l>=c.next.y&&c.next.y!==c.y){let m=c.x+(l-c.y)*(c.next.x-c.x)/(c.next.y-c.y);if(m<=a&&m>h&&(h=m,o=c.x<c.next.x?c:c.next,m===a))return o}c=c.next}while(c!==r);if(!o)return null;let d=o,p=o.x,u=o.y,f,y=1/0;c=o;do a>=c.x&&c.x>=p&&a!==c.x&&ys(l<u?a:h,l,p,u,l<u?h:a,l,c.x,c.y)&&(f=Math.abs(l-c.y)/(a-c.x),mr(c,i)&&(f<y||f===y&&(c.x>o.x||c.x===o.x&&qp(o,c)))&&(o=c,y=f)),c=c.next;while(c!==d);return o})(s,e);if(!t)return e;let n=yd(t,s);return zi(n,n.next),zi(t,t.next)}function qp(s,e){return xt(s.prev,s,e.prev)<0&&xt(e.next,s,s.next)<0}function Hc(s,e,t,n,i){return(s=1431655765&((s=858993459&((s=252645135&((s=16711935&((s=(s-t)*i|0)|s<<8))|s<<4))|s<<2))|s<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Yp(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function ys(s,e,t,n,i,r,o,c){return(i-o)*(e-c)>=(s-o)*(r-c)&&(s-o)*(n-c)>=(t-o)*(e-c)&&(t-o)*(r-c)>=(i-o)*(n-c)}function Zp(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&gd(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(s,e)&&(mr(s,e)&&mr(e,s)&&(function(t,n){let i=t,r=!1,o=(t.x+n.x)/2,c=(t.y+n.y)/2;do i.y>c!=i.next.y>c&&i.next.y!==i.y&&o<(i.next.x-i.x)*(c-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==t);return r})(s,e)&&(xt(s.prev,s,e.prev)||xt(s,e.prev,e))||Jo(s,e)&&xt(s.prev,s,s.next)>0&&xt(e.prev,e,e.next)>0)}function xt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Jo(s,e){return s.x===e.x&&s.y===e.y}function gd(s,e,t,n){let i=oo(xt(s,e,t)),r=oo(xt(s,e,n)),o=oo(xt(t,n,s)),c=oo(xt(t,n,e));return i!==r&&o!==c||!(i!==0||!ro(s,t,e))||!(r!==0||!ro(s,n,e))||!(o!==0||!ro(t,s,n))||!(c!==0||!ro(t,e,n))}function ro(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function oo(s){return s>0?1:s<0?-1:0}function mr(s,e){return xt(s.prev,s,s.next)<0?xt(s,e,s.next)>=0&&xt(s,s.prev,e)>=0:xt(s,e,s.prev)<0||xt(s,s.next,e)<0}function yd(s,e){let t=new Lc(s.i,s.x,s.y),n=new Lc(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function kh(s,e,t,n){let i=new Lc(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function gr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Lc(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var di=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return .5*n}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Oh(e),Fh(n,e);let o=e.length;t.forEach(Oh);for(let h=0;h<t.length;h++)i.push(o),o+=t[h].length,Fh(n,t[h]);let c=Fp(n,i);for(let h=0;h<c.length;h+=3)r.push(c.slice(h,h+3));return r}};function Oh(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Fh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var mi=class s extends ot{constructor(e=new Qn([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let c=0,h=e.length;c<h;c++)o(e[c]);function o(c){let h=[],a=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,p=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:u-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Jp,x,v,M,E,b,C=!1;_&&(x=_.getSpacedPoints(l),C=!0,p=!1,v=_.computeFrenetFrames(l,!1),M=new I,E=new I,b=new I),p||(m=0,u=0,f=0,y=0);let S=c.extractPoints(a),A=S.shape,G=S.holes;if(!di.isClockWise(A)){A=A.reverse();for(let Y=0,Z=G.length;Y<Z;Y++){let re=G[Y];di.isClockWise(re)&&(G[Y]=re.reverse())}}let T=di.triangulateShape(A,G),H=A;for(let Y=0,Z=G.length;Y<Z;Y++){let re=G[Y];A=A.concat(re)}function D(Y,Z,re){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(Z,re)}let N=A.length,q=T.length;function X(Y,Z,re){let me,se,L,ue=Y.x-Z.x,te=Y.y-Z.y,ie=re.x-Y.x,ge=re.y-Y.y,Se=ue*ue+te*te,Ae=ue*ge-te*ie;if(Math.abs(Ae)>Number.EPSILON){let Ie=Math.sqrt(Se),Xe=Math.sqrt(ie*ie+ge*ge),Ue=Z.x-te/Ie,K=Z.y+ue/Ie,ve=((re.x-ge/Xe-Ue)*ge-(re.y+ie/Xe-K)*ie)/(ue*ge-te*ie);me=Ue+ue*ve-Y.x,se=K+te*ve-Y.y;let De=me*me+se*se;if(De<=2)return new Ee(me,se);L=Math.sqrt(De/2)}else{let Ie=!1;ue>Number.EPSILON?ie>Number.EPSILON&&(Ie=!0):ue<-Number.EPSILON?ie<-Number.EPSILON&&(Ie=!0):Math.sign(te)===Math.sign(ge)&&(Ie=!0),Ie?(me=-te,se=ue,L=Math.sqrt(Se)):(me=ue,se=te,L=Math.sqrt(Se/2))}return new Ee(me/L,se/L)}let z=[];for(let Y=0,Z=H.length,re=Z-1,me=Y+1;Y<Z;Y++,re++,me++)re===Z&&(re=0),me===Z&&(me=0),z[Y]=X(H[Y],H[re],H[me]);let O=[],V,$=z.concat();for(let Y=0,Z=G.length;Y<Z;Y++){let re=G[Y];V=[];for(let me=0,se=re.length,L=se-1,ue=me+1;me<se;me++,L++,ue++)L===se&&(L=0),ue===se&&(ue=0),V[me]=X(re[me],re[L],re[ue]);O.push(V),$=$.concat(V)}for(let Y=0;Y<m;Y++){let Z=Y/m,re=u*Math.cos(Z*Math.PI/2),me=f*Math.sin(Z*Math.PI/2)+y;for(let se=0,L=H.length;se<L;se++){let ue=D(H[se],z[se],me);U(ue.x,ue.y,-re)}for(let se=0,L=G.length;se<L;se++){let ue=G[se];V=O[se];for(let te=0,ie=ue.length;te<ie;te++){let ge=D(ue[te],V[te],me);U(ge.x,ge.y,-re)}}}let de=f+y;for(let Y=0;Y<N;Y++){let Z=p?D(A[Y],$[Y],de):A[Y];C?(E.copy(v.normals[0]).multiplyScalar(Z.x),M.copy(v.binormals[0]).multiplyScalar(Z.y),b.copy(x[0]).add(E).add(M),U(b.x,b.y,b.z)):U(Z.x,Z.y,0)}for(let Y=1;Y<=l;Y++)for(let Z=0;Z<N;Z++){let re=p?D(A[Z],$[Z],de):A[Z];C?(E.copy(v.normals[Y]).multiplyScalar(re.x),M.copy(v.binormals[Y]).multiplyScalar(re.y),b.copy(x[Y]).add(E).add(M),U(b.x,b.y,b.z)):U(re.x,re.y,d/l*Y)}for(let Y=m-1;Y>=0;Y--){let Z=Y/m,re=u*Math.cos(Z*Math.PI/2),me=f*Math.sin(Z*Math.PI/2)+y;for(let se=0,L=H.length;se<L;se++){let ue=D(H[se],z[se],me);U(ue.x,ue.y,d+re)}for(let se=0,L=G.length;se<L;se++){let ue=G[se];V=O[se];for(let te=0,ie=ue.length;te<ie;te++){let ge=D(ue[te],V[te],me);C?U(ge.x,ge.y+x[l-1].y,x[l-1].x+re):U(ge.x,ge.y,d+re)}}}function P(Y,Z){let re=Y.length;for(;--re>=0;){let me=re,se=re-1;se<0&&(se=Y.length-1);for(let L=0,ue=l+2*m;L<ue;L++){let te=N*L,ie=N*(L+1);ce(Z+me+te,Z+se+te,Z+se+ie,Z+me+ie)}}}function U(Y,Z,re){h.push(Y),h.push(Z),h.push(re)}function j(Y,Z,re){F(Y),F(Z),F(re);let me=i.length/3,se=g.generateTopUV(n,i,me-3,me-2,me-1);ae(se[0]),ae(se[1]),ae(se[2])}function ce(Y,Z,re,me){F(Y),F(Z),F(me),F(Z),F(re),F(me);let se=i.length/3,L=g.generateSideWallUV(n,i,se-6,se-3,se-2,se-1);ae(L[0]),ae(L[1]),ae(L[3]),ae(L[1]),ae(L[2]),ae(L[3])}function F(Y){i.push(h[3*Y+0]),i.push(h[3*Y+1]),i.push(h[3*Y+2])}function ae(Y){r.push(Y.x),r.push(Y.y)}(function(){let Y=i.length/3;if(p){let Z=0,re=N*Z;for(let me=0;me<q;me++){let se=T[me];j(se[2]+re,se[1]+re,se[0]+re)}Z=l+2*m,re=N*Z;for(let me=0;me<q;me++){let se=T[me];j(se[0]+re,se[1]+re,se[2]+re)}}else{for(let Z=0;Z<q;Z++){let re=T[Z];j(re[2],re[1],re[0])}for(let Z=0;Z<q;Z++){let re=T[Z];j(re[0]+N*l,re[1]+N*l,re[2]+N*l)}}n.addGroup(Y,i.length/3-Y,0)})(),(function(){let Y=i.length/3,Z=0;P(H,Z),Z+=H.length;for(let re=0,me=G.length;re<me;re++){let se=G[re];P(se,Z),Z+=se.length}n.addGroup(Y,i.length/3-Y,1)})()}this.setAttribute("position",new We(i,3)),this.setAttribute("uv",new We(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let r=0,o=t.length;r<o;r++){let c=t[r];i.shapes.push(c.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let c=t[e.shapes[r]];n.push(c)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ko[i.type]().fromJSON(i)),new s(n,e.options)}},Jp={generateTopUV:function(s,e,t,n,i){let r=e[3*t],o=e[3*t+1],c=e[3*n],h=e[3*n+1],a=e[3*i],l=e[3*i+1];return[new Ee(r,o),new Ee(c,h),new Ee(a,l)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[3*t],c=e[3*t+1],h=e[3*t+2],a=e[3*n],l=e[3*n+1],d=e[3*n+2],p=e[3*i],u=e[3*i+1],f=e[3*i+2],y=e[3*r],m=e[3*r+1],_=e[3*r+2];return Math.abs(c-l)<Math.abs(o-a)?[new Ee(o,1-h),new Ee(a,1-d),new Ee(p,1-f),new Ee(y,1-_)]:[new Ee(c,1-h),new Ee(l,1-d),new Ee(u,1-f),new Ee(m,1-_)]}},yr=class s extends Fi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Dt=class s extends Fi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Er=class s extends ot{constructor(e=.5,t=1,n=32,i=1,r=0,o=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n);let c=[],h=[],a=[],l=[],d=e,p=(t-e)/(i=Math.max(1,i)),u=new I,f=new Ee;for(let y=0;y<=i;y++){for(let m=0;m<=n;m++){let _=r+m/n*o;u.x=d*Math.cos(_),u.y=d*Math.sin(_),h.push(u.x,u.y,u.z),a.push(0,0,1),f.x=(u.x/t+1)/2,f.y=(u.y/t+1)/2,l.push(f.x,f.y)}d+=p}for(let y=0;y<i;y++){let m=y*(n+1);for(let _=0;_<n;_++){let g=_+m,x=g,v=g+n+1,M=g+n+2,E=g+1;c.push(x,v,E),c.push(v,M,E)}}this.setIndex(c),this.setAttribute("position",new We(h,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ic=class s extends ot{constructor(e=new Qn([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],c=0,h=0;if(Array.isArray(e)===!1)a(e);else for(let l=0;l<e.length;l++)a(e[l]),this.addGroup(c,h,l),c+=h,h=0;function a(l){let d=i.length/3,p=l.extractPoints(t),u=p.shape,f=p.holes;di.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,_=f.length;m<_;m++){let g=f[m];di.isClockWise(g)===!0&&(f[m]=g.reverse())}let y=di.triangulateShape(u,f);for(let m=0,_=f.length;m<_;m++){let g=f[m];u=u.concat(g)}for(let m=0,_=u.length;m<_;m++){let g=u[m];i.push(g.x,g.y,0),r.push(0,0,1),o.push(g.x,g.y)}for(let m=0,_=y.length;m<_;m++){let g=y[m],x=g[0]+d,v=g[1]+d,M=g[2]+d;n.push(x,v,M),h+=3}}this.setIndex(n),this.setAttribute("position",new We(i,3)),this.setAttribute("normal",new We(r,3)),this.setAttribute("uv",new We(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){let o=t[i];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}},Re=class s extends ot{constructor(e=1,t=32,n=16,i=0,r=2*Math.PI,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(o+c,Math.PI),a=0,l=[],d=new I,p=new I,u=[],f=[],y=[],m=[];for(let _=0;_<=n;_++){let g=[],x=_/n,v=0;_===0&&o===0?v=.5/t:_===n&&h===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){let E=M/t;d.x=-e*Math.cos(i+E*r)*Math.sin(o+x*c),d.y=e*Math.cos(o+x*c),d.z=e*Math.sin(i+E*r)*Math.sin(o+x*c),f.push(d.x,d.y,d.z),p.copy(d).normalize(),y.push(p.x,p.y,p.z),m.push(E+v,1-x),g.push(a++)}l.push(g)}for(let _=0;_<n;_++)for(let g=0;g<t;g++){let x=l[_][g+1],v=l[_][g],M=l[_+1][g],E=l[_+1][g+1];(_!==0||o>0)&&u.push(x,v,E),(_!==n-1||h<Math.PI)&&u.push(v,M,E)}this.setIndex(u),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(y,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Dc=class s extends Fi{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Ut=class s extends ot{constructor(e=1,t=.4,n=12,i=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],c=[],h=[],a=[],l=new I,d=new I,p=new I;for(let u=0;u<=n;u++)for(let f=0;f<=i;f++){let y=f/i*r,m=u/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),l.x=e*Math.cos(y),l.y=e*Math.sin(y),p.subVectors(d,l).normalize(),h.push(p.x,p.y,p.z),a.push(f/i),a.push(u/n)}for(let u=1;u<=n;u++)for(let f=1;f<=i;f++){let y=(i+1)*u+f-1,m=(i+1)*(u-1)+f-1,_=(i+1)*(u-1)+f,g=(i+1)*u+f;o.push(y,m,g),o.push(m,_,g)}this.setIndex(o),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Uc=class s extends ot{constructor(e=1,t=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);let c=[],h=[],a=[],l=[],d=new I,p=new I,u=new I,f=new I,y=new I,m=new I,_=new I;for(let x=0;x<=n;++x){let v=x/n*r*Math.PI*2;g(v,r,o,e,u),g(v+.01,r,o,e,f),m.subVectors(f,u),_.addVectors(f,u),y.crossVectors(m,_),_.crossVectors(y,m),y.normalize(),_.normalize();for(let M=0;M<=i;++M){let E=M/i*Math.PI*2,b=-t*Math.cos(E),C=t*Math.sin(E);d.x=u.x+(b*_.x+C*y.x),d.y=u.y+(b*_.y+C*y.y),d.z=u.z+(b*_.z+C*y.z),h.push(d.x,d.y,d.z),p.subVectors(d,u).normalize(),a.push(p.x,p.y,p.z),l.push(x/n),l.push(M/i)}}for(let x=1;x<=n;x++)for(let v=1;v<=i;v++){let M=(i+1)*(x-1)+(v-1),E=(i+1)*x+(v-1),b=(i+1)*x+v,C=(i+1)*(x-1)+v;c.push(M,E,C),c.push(E,b,C)}function g(x,v,M,E,b){let C=Math.cos(x),S=Math.sin(x),A=M/v*x,G=Math.cos(A);b.x=E*(2+G)*.5*C,b.y=E*(2+G)*S*.5,b.z=E*Math.sin(A)*.5}this.setIndex(c),this.setAttribute("position",new We(h,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Gc=class s extends ot{constructor(e=new No(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let c=new I,h=new I,a=new Ee,l=new I,d=[],p=[],u=[],f=[];function y(m){l=e.getPointAt(m/t,l);let _=o.normals[m],g=o.binormals[m];for(let x=0;x<=i;x++){let v=x/i*Math.PI*2,M=Math.sin(v),E=-Math.cos(v);h.x=E*_.x+M*g.x,h.y=E*_.y+M*g.y,h.z=E*_.z+M*g.z,h.normalize(),p.push(h.x,h.y,h.z),c.x=l.x+n*h.x,c.y=l.y+n*h.y,c.z=l.z+n*h.z,d.push(c.x,c.y,c.z)}}(function(){for(let m=0;m<t;m++)y(m);y(r===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let _=0;_<=i;_++)a.x=m/t,a.y=_/i,u.push(a.x,a.y)})(),(function(){for(let m=1;m<=t;m++)for(let _=1;_<=i;_++){let g=(i+1)*(m-1)+(_-1),x=(i+1)*m+(_-1),v=(i+1)*m+_,M=(i+1)*(m-1)+_;f.push(g,x,M),f.push(x,v,M)}})()})(),this.setIndex(f),this.setAttribute("position",new We(d,3)),this.setAttribute("normal",new We(p,3)),this.setAttribute("uv",new We(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new ko[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Nc=class extends ot{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new I,r=new I;if(e.index!==null){let o=e.attributes.position,c=e.index,h=e.groups;h.length===0&&(h=[{start:0,count:c.count,materialIndex:0}]);for(let a=0,l=h.length;a<l;++a){let d=h[a],p=d.start;for(let u=p,f=p+d.count;u<f;u+=3)for(let y=0;y<3;y++){let m=c.getX(u+y),_=c.getX(u+(y+1)%3);i.fromBufferAttribute(o,m),r.fromBufferAttribute(o,_),zh(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let c=0,h=o.count/3;c<h;c++)for(let a=0;a<3;a++){let l=3*c+a,d=3*c+(a+1)%3;i.fromBufferAttribute(o,l),r.fromBufferAttribute(o,d),zh(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new We(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function zh(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var Y0=Object.freeze({__proto__:null,BoxGeometry:k,CapsuleGeometry:Cc,CircleGeometry:As,ConeGeometry:Qe,CylinderGeometry:ee,DodecahedronGeometry:wt,EdgesGeometry:Pc,ExtrudeGeometry:mi,IcosahedronGeometry:yr,LatheGeometry:Oo,OctahedronGeometry:Dt,PlaneGeometry:rn,PolyhedronGeometry:Fi,RingGeometry:Er,ShapeGeometry:Ic,SphereGeometry:Re,TetrahedronGeometry:Dc,TorusGeometry:Ut,TorusKnotGeometry:Uc,TubeGeometry:Gc,WireframeGeometry:Nc});var Rt=class extends Rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fo=class extends Rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var zo=class extends Rn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new be(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function ao(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Kp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Cs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let c=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(e>=r)break e;{let c=t[1];e<c&&(n=2,r=c);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0}}for(;n<o;){let c=n+o>>>1;e<t[c]?o=c:n=c+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bc=class extends Cs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bl,endingEnd:Bl}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,c=i[r],h=i[o];if(c===void 0)switch(this.getSettings_().endingStart){case kl:r=e,c=2*t-n;break;case Ol:r=i.length-2,c=t+i[r]-i[r+1];break;default:r=e,c=n}if(h===void 0)switch(this.getSettings_().endingEnd){case kl:o=e,h=2*n-t;break;case Ol:o=1,h=n+i[1]-i[0];break;default:o=e-1,h=t}let a=.5*(n-t),l=this.valueSize;this._weightPrev=a/(t-c),this._weightNext=a/(h-n),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=e*c,a=h-c,l=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,u=this._weightNext,f=(n-t)/(i-t),y=f*f,m=y*f,_=-p*m+2*p*y-p*f,g=(1+p)*m+(-1.5-2*p)*y+(-.5+p)*f+1,x=(-1-u)*m+(1.5+u)*y+.5*f,v=u*m-u*y;for(let M=0;M!==c;++M)r[M]=_*o[l+M]+g*o[a+M]+x*o[h+M]+v*o[d+M];return r}},kc=class extends Cs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=e*c,a=h-c,l=(n-t)/(i-t),d=1-l;for(let p=0;p!==c;++p)r[p]=o[a+p]*d+o[h+p]*l;return r}},Oc=class extends Cs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Tn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ao(t,this.TimeBufferType),this.values=ao(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ao(e.times,Array),values:ao(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case lo:t=this.InterpolantFactoryMethodDiscrete;break;case ho:t=this.InterpolantFactoryMethodLinear;break;case ya:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lo;case this.InterpolantFactoryMethodLinear:return ho;case this.InterpolantFactoryMethodSmooth:return ya}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let c=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*c,o*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==r;c++){let h=n[c];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,h),e=!1;break}if(o!==null&&o>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,h,o),e=!1;break}o=h}if(i!==void 0&&Kp(i))for(let c=0,h=i.length;c!==h;++c){let a=i[c];if(isNaN(a)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,a),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ya,r=e.length-1,o=1;for(let c=1;c<r;++c){let h=!1,a=e[c];if(a!==e[c+1]&&(c!==1||a!==e[0]))if(i)h=!0;else{let l=c*n,d=l-n,p=l+n;for(let u=0;u!==n;++u){let f=t[l+u];if(f!==t[d+u]||f!==t[p+u]){h=!0;break}}}if(h){if(c!==o){e[o]=e[c];let l=c*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[l+p]}++o}}if(r>0){e[o]=e[r];for(let c=r*n,h=o*n,a=0;a!==n;++a)t[h+a]=t[c+a];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Tn.prototype.TimeBufferType=Float32Array,Tn.prototype.ValueBufferType=Float32Array,Tn.prototype.DefaultInterpolation=ho;var Li=class extends Tn{};Li.prototype.ValueTypeName="bool",Li.prototype.ValueBufferType=Array,Li.prototype.DefaultInterpolation=lo,Li.prototype.InterpolantFactoryMethodLinear=void 0,Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Fc=class extends Tn{};Fc.prototype.ValueTypeName="color";var zc=class extends Tn{};zc.prototype.ValueTypeName="number";var Vc=class extends Cs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=(n-t)/(i-t),a=e*c;for(let l=a+c;a!==l;a+=4)dn.slerpFlat(r,0,o,a-c,o,a,h);return r}},or=class extends Tn{InterpolantFactoryMethodLinear(e){return new Vc(this.times,this.values,this.getValueSize(),e)}};or.prototype.ValueTypeName="quaternion",or.prototype.DefaultInterpolation=ho,or.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends Tn{};Ii.prototype.ValueTypeName="string",Ii.prototype.ValueBufferType=Array,Ii.prototype.DefaultInterpolation=lo,Ii.prototype.InterpolantFactoryMethodLinear=void 0,Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Wc=class extends Tn{};Wc.prototype.ValueTypeName="vector";var Xc=class{constructor(e,t,n){let i=this,r,o=!1,c=0,h=0,a=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(l){h++,o===!1&&i.onStart!==void 0&&i.onStart(l,c,h),o=!0},this.itemEnd=function(l){c++,i.onProgress!==void 0&&i.onProgress(l,c,h),c===h&&(o=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return r?r(l):l},this.setURLModifier=function(l){return r=l,this},this.addHandler=function(l,d){return a.push(l,d),this},this.removeHandler=function(l){let d=a.indexOf(l);return d!==-1&&a.splice(d,2),this},this.getHandler=function(l){for(let d=0,p=a.length;d<p;d+=2){let u=a[d],f=a[d+1];if(u.global&&(u.lastIndex=0),u.test(l))return f}return null}}},Qp=new Xc,jc=class{constructor(e){this.manager=e!==void 0?e:Qp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,r){n.load(e,i,t,r)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};jc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ps=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Vo=class extends Ps{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ja=new Je,Vh=new I,Wh=new I,Wo=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ss,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Vh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vh),Wh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wh),t.updateMatrixWorld(),ja.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ja),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ja)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Xh=new Je,er=new I,$a=new I,$c=class extends Wo{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ee(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),er.setFromMatrixPosition(e.matrixWorld),n.position.copy(er),$a.copy(n.position),$a.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt($a),n.updateMatrixWorld(),i.makeTranslation(-er.x,-er.y,-er.z),Xh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xh)}},Xo=class extends Ps{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new $c}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},qc=class extends Wo{constructor(){super(new To(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vi=class extends Ps{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new qc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},jo=class extends Ps{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Z0=new Je,J0=new Je,K0=new Je;var $o=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=jh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=jh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function jh(){return(typeof performance>"u"?Date:performance).now()}var Q0=new I,ef=new dn,tf=new I,nf=new I;var sf=new I,rf=new dn,of=new I,af=new I;var il="\\[\\]\\.:\\/",e0=new RegExp("["+il+"]","g"),qa="[^"+il+"]",t0="[^"+il.replace("\\.","")+"]",n0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",qa)+/(WCOD+)?/.source.replace("WCOD",t0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qa)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qa)+"$"),i0=["material","materials","bones","map"],vt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(e0,"")}static parseTrackName(e){let t=n0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);i0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let c=r[o];if(c.name===t||c.uuid===t)return c;let h=n(c.children);if(h)return h}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let a=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===a){a=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(a!==void 0){if(e[a]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[a]}}let o=e[i];if(o===void 0){let a=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+a+"."+i+" but it wasn't found.",e)}let c=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?c=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=class{constructor(s,e,t){let n=t||vt.parseTrackName(e);this._targetGroup=s,this._bindings=s.subscribe_(e,n)}getValue(s,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(s,e)}setValue(s,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(s,e)}bind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].bind()}unbind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].unbind()}},vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray],vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cf=new Float32Array(1);var Hs=class{constructor(e,t,n=0,i=1/0){this.ray=new Jn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Yc(e,this,n,t),n.sort($h),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Yc(e[i],this,n,t);return n.sort($h),n}};function $h(s,e){return s.distance-e.distance}function Yc(s,e,t,n){if(s.layers.test(e.layers)&&s.raycast(e,t),n===!0){let i=s.children;for(let r=0,o=i.length;r<o;r++)Yc(i[r],e,t,!0)}}var vr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Lt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var lf=new Ee;var hf=new I,df=new I;var uf=new I;var pf=new I,ff=new Je,mf=new Je;var gf=new I,yf=new be,Ef=new be;var xr=class extends Mc{constructor(e=10,t=10,n=4473924,i=8947848){n=new be(n),i=new be(i);let r=t/2,o=e/t,c=e/2,h=[],a=[];for(let d=0,p=0,u=-c;d<=t;d++,u+=o){h.push(-c,0,u,c,0,u),h.push(u,0,-c,u,0,c);let f=d===r?n:i;f.toArray(a,p),p+=3,f.toArray(a,p),p+=3,f.toArray(a,p),p+=3,f.toArray(a,p),p+=3}let l=new ot;l.setAttribute("position",new We(h,3)),l.setAttribute("color",new We(a,3)),super(l,new Io({vertexColors:!0,toneMapped:!1})),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var vf=new I,xf=new I,_f=new I;var Mf=new I,wf=new hr;var bf=new un;var Tf=new I;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Qo=[{id:"furn_bed",name:"\u6696\u85CD\u7761\u888B\u5E8A",icon:"\u{1F6CF}\uFE0F",price:0,desc:"\u521D\u671F\u8D08\u9001\u7684\u8212\u9069\u6C42\u751F\u7761\u888B\u3002"},{id:"furn_rug",name:"\u6696\u6A58\u7DE8\u7E54\u5730\u6BEF",icon:"\u{1F9F6}",price:0,desc:"\u92EA\u5728\u5E33\u7BF7\u4E2D\u592E\u7684\u6EAB\u6696\u5730\u6BEF\u3002"},{id:"furn_lantern",name:"\u9B54\u6676\u71DF\u71C8\u67B6",icon:"\u{1F3EE}",price:60,desc:"\u6563\u767C\u9752\u91D1\u5FAE\u5149\u7684\u9B54\u6676\u7ACB\u71C8\u3002"},{id:"furn_table",name:"\u539F\u6728\u5C0F\u8336\u51E0",icon:"\u{1FA91}",price:80,desc:"\u64FA\u653E\u8336\u676F\u8207\u7B46\u8A18\u7684\u5BE6\u6728\u5C0F\u684C\u3002"},{id:"furn_plant",name:"\u7FE0\u7DA0\u76C6\u683D",icon:"\u{1FAB4}",price:50,desc:"\u70BA\u5E33\u7BF7\u589E\u6DFB\u751F\u6C23\u7684\u6D6E\u5CF6\u690D\u683D\u3002"},{id:"furn_trophy",name:"\u9EC3\u91D1\u9B54\u6676\u64FA\u98FE",icon:"\u{1F48E}",price:160,desc:"\u9583\u8000\u5962\u83EF\u5149\u8292\u7684\u5CF6\u5DBC\u7D00\u5FF5\u6C34\u6676\u3002"}],kt={sweet_potato:{id:"sweet_potato",name:"\u5730\u74DC",seedName:"\u5730\u74DC\u82D7",icon:"\u{1F360}",seedPrice:0,growSec:600,sellPrice:12,feedBoost:.2,color:"#a84a7a",leafColor:"#579c68"},corn:{id:"corn",name:"\u7389\u7C73",seedName:"\u7389\u7C73\u7A2E\u5B50",icon:"\u{1F33D}",seedPrice:10,growSec:1500,sellPrice:24,feedBoost:.35,color:"#fbbf24",leafColor:"#579c68"},tomato:{id:"tomato",name:"\u756A\u8304",seedName:"\u756A\u8304\u7A2E\u5B50",icon:"\u{1F345}",seedPrice:20,growSec:3600,sellPrice:45,feedBoost:.5,color:"#ef4444",leafColor:"#3d7c54"},strawberry:{id:"strawberry",name:"\u6D77\u5CF6\u8349\u8393",seedName:"\u8349\u8393\u7A2E\u5B50",icon:"\u{1F353}",seedPrice:35,growSec:7200,sellPrice:75,feedBoost:.65,color:"#f43f5e",leafColor:"#4da365"},pumpkin:{id:"pumpkin",name:"\u9EC3\u91D1\u5357\u74DC",seedName:"\u5357\u74DC\u7A2E\u5B50",icon:"\u{1F383}",seedPrice:60,growSec:14400,sellPrice:130,feedBoost:.8,color:"#f97316",leafColor:"#3d7c54"}},bt={chicken:{id:"chicken",name:"\u5C0F\u96DE",eggName:"\u5C0F\u96DE\u86CB",icon:"\u{1F423}",animalIcon:"\u{1F414}",eggPrice:25,hatchSec:900,growSec:2700,meatId:"meat_chicken",meatName:"\u751F\u96DE\u8089",meatIcon:"\u{1F357}",meatSellPrice:60,bodyColor:"#fff8e7",accentColor:"#e65239",scale:.72,favCrop:"corn",byproduct:{id:"prod_egg_chicken",name:"\u65B0\u9BAE\u96DE\u86CB",icon:"\u{1F95A}",sellPrice:22,intervalSec:720}},duck:{id:"duck",name:"\u5C0F\u9D28",eggName:"\u5C0F\u9D28\u86CB",icon:"\u{1F95A}",animalIcon:"\u{1F986}",eggPrice:45,hatchSec:1800,growSec:5400,meatId:"meat_duck",meatName:"\u751F\u9D28\u8089",meatIcon:"\u{1F356}",meatSellPrice:105,bodyColor:"#f7e07e",accentColor:"#eb8a2f",scale:.8,favCrop:"tomato",byproduct:{id:"prod_egg_duck",name:"\u65B0\u9BAE\u9D28\u86CB",icon:"\u{1F95A}\u2728",sellPrice:38,intervalSec:1080}},pig:{id:"pig",name:"\u5C0F\u8C6C",eggName:"\u5C0F\u8C6C\u86CB",icon:"\u{1FA77}",animalIcon:"\u{1F437}",eggPrice:75,hatchSec:2700,growSec:9e3,meatId:"meat_pig",meatName:"\u751F\u8C6C\u8089",meatIcon:"\u{1F953}",meatSellPrice:175,bodyColor:"#f7b2be",accentColor:"#de7c90",scale:.96,favCrop:"sweet_potato",byproduct:null},sheep:{id:"sheep",name:"\u5C0F\u7DBF\u7F8A",eggName:"\u7DBF\u7F8A\u86CB",icon:"\u{1F411}",animalIcon:"\u{1F411}",eggPrice:90,hatchSec:3e3,growSec:10800,meatId:"meat_sheep",meatName:"\u9BAE\u5AE9\u7F8A\u8089",meatIcon:"\u{1F356}",meatSellPrice:210,bodyColor:"#f8fafc",accentColor:"#cbd5e1",scale:.94,favCrop:"strawberry",byproduct:{id:"prod_wool",name:"\u84EC\u9B06\u7F8A\u6BDB",icon:"\u{1F9F6}",sellPrice:95,intervalSec:1680}},cow:{id:"cow",name:"\u5C0F\u725B",eggName:"\u5C0F\u725B\u86CB",icon:"\u{1F90D}",animalIcon:"\u{1F42E}",eggPrice:120,hatchSec:3600,growSec:14400,meatId:"meat_cow",meatName:"\u9802\u7D1A\u725B\u8089",meatIcon:"\u{1F969}",meatSellPrice:280,bodyColor:"#f5f5f5",accentColor:"#333333",scale:1.12,favCrop:"pumpkin",byproduct:{id:"prod_milk",name:"\u9999\u9187\u9BAE\u5976",icon:"\u{1F95B}",sellPrice:65,intervalSec:1440}}},Is=[{id:"dish_roasted_sweet_potato",name:"\u70AD\u70E4\u5730\u74DC",icon:"\u{1F360}\u{1F525}",station:"campfire",ingredients:{crop_sweet_potato:1},sellPrice:20,desc:"\u71DF\u706B\u6162\u70E4\u51FA\u7684\u871C\u9999\u5730\u74DC\uFF0C\u7834\u7522\u7FFB\u8EAB\u795E\u7269\u3002"},{id:"dish_butter_corn",name:"\u5976\u6CB9\u70E4\u7389\u7C73",icon:"\u{1F33D}\u{1F525}",station:"campfire",ingredients:{crop_corn:1},sellPrice:40,desc:"\u7126\u9999\u751C\u8106\u7684\u71DF\u706B\u70E4\u7389\u7C73\u3002"},{id:"dish_grilled_chicken",name:"\u70AD\u70E4\u96DE\u817F\u6392",icon:"\u{1F357}\u{1F525}",station:"campfire",ingredients:{meat_chicken:1},sellPrice:95,desc:"\u5916\u76AE\u9165\u8106\u3001\u8089\u6C41\u98FD\u6EFF\u7684\u76F4\u706B\u70E4\u96DE\u817F\u3002"},{id:"dish_omelet",name:"\u6D77\u5CF6\u5AE9\u714E\u86CB\u6372",icon:"\u{1F373}\u{1F345}",station:"campfire",ingredients:{prod_egg_chicken:1,crop_tomato:1},sellPrice:85,desc:"\u65B0\u9BAE\u96DE\u86CB\u642D\u914D\u591A\u6C41\u756A\u8304\u714E\u51FA\u7684\u91D1\u9EC3\u86CB\u6372\u3002"},{id:"dish_tomato_soup",name:"\u7FA9\u5F0F\u756A\u8304\u6FC3\u6E6F",icon:"\u{1F345}\u{1F372}",station:"kitchen",ingredients:{crop_tomato:1},sellPrice:75,desc:"\u9178\u751C\u6FC3\u90C1\u7684\u9444\u9435\u934B\u71C9\u6E6F\u3002"},{id:"dish_salted_duck_egg",name:"\u9EC3\u91D1\u9E79\u9D28\u86CB",icon:"\u{1F95A}\u{1F525}",station:"kitchen",ingredients:{prod_egg_duck:1},sellPrice:65,desc:"\u6CB9\u9999\u8D77\u6C99\u7684\u79D8\u88FD\u6D77\u5CF6\u9E79\u9D28\u86CB\u3002"},{id:"dish_strawberry_jam",name:"\u6D77\u5CF6\u8349\u8393\u679C\u91AC",icon:"\u{1F353}\u{1FAD9}",station:"kitchen",ingredients:{crop_strawberry:1},sellPrice:125,desc:"\u624B\u5DE5\u6162\u71AC\u7684\u9999\u751C\u679C\u91AC\uFF0C\u78BC\u982D\u5546\u5E97\u71B1\u92B7\u4E2D\u3002"},{id:"dish_strawberry_milk",name:"\u6D77\u5CF6\u8349\u8393\u725B\u5976",icon:"\u{1F353}\u{1F95B}",station:"kitchen",ingredients:{prod_milk:1,crop_strawberry:1},sellPrice:185,desc:"\u9999\u9187\u9BAE\u5976\u8ABF\u548C\u9BAE\u751C\u8349\u8393\uFF0C\u71DF\u5730\u4EBA\u6C23\u98F2\u54C1\u3002"},{id:"dish_pumpkin_soup",name:"\u9EC3\u91D1\u5357\u74DC\u6FC3\u6E6F",icon:"\u{1F383}\u{1F372}",station:"kitchen",ingredients:{crop_pumpkin:1},sellPrice:220,desc:"\u7DBF\u5BC6\u9999\u6FC3\u7684\u9AD8\u7D1A\u91D1\u9EC3\u6E6F\u54C1\u3002"},{id:"dish_creamy_pumpkin_soup",name:"\u5976\u6CB9\u6FC3\u90C1\u5357\u74DC\u6E6F",icon:"\u{1F95B}\u{1F383}",station:"kitchen",ingredients:{prod_milk:1,crop_pumpkin:1},sellPrice:280,desc:"\u52A0\u5165\u9BAE\u5976\u71AC\u716E\u7684\u6975\u81F4\u6FC3\u90C1\u5357\u74DC\u6E6F\u3002"},{id:"dish_roast_duck",name:"\u8106\u76AE\u70E4\u9D28",icon:"\u{1F986}\u{1F525}",station:"kitchen",ingredients:{meat_duck:1},sellPrice:165,desc:"\u6CB9\u4EAE\u9165\u8106\u7684\u79D8\u88FD\u6D77\u5CF6\u70E4\u9D28\u3002"},{id:"dish_smoked_bacon",name:"\u7159\u71FB\u57F9\u6839\u6392",icon:"\u{1F953}\u2728",station:"kitchen",ingredients:{meat_pig:1},sellPrice:280,desc:"\u679C\u6728\u7159\u71FB\u539A\u5207\u8C5A\u8089\uFF0C\u9999\u6C23\u56DB\u6EA2\u3002"},{id:"dish_roast_lamb",name:"\u8FF7\u8FED\u9999\u70E4\u7F8A\u6392",icon:"\u{1F356}\u{1F33F}",station:"kitchen",ingredients:{meat_sheep:1},sellPrice:340,desc:"\u5916\u7126\u88E1\u5AE9\u7684\u6D77\u5CF6\u9999\u8349\u70E4\u7F8A\u6392\u3002"},{id:"dish_charcoal_steak",name:"\u539A\u5207\u70AD\u70E4\u725B\u6392",icon:"\u{1F969}\u{1F525}",station:"kitchen",ingredients:{meat_cow:1},sellPrice:450,desc:"\u4E94\u661F\u7D1A\u4E3B\u5EDA\u706B\u5019\u714E\u70E4\u7684\u9802\u7D1A\u725B\u6392\u3002"},{id:"dish_chicken_corn_soup",name:"\u9109\u6751\u96DE\u8089\u6FC3\u6E6F",icon:"\u{1F372}\u{1F357}",station:"kitchen",ingredients:{crop_corn:1,meat_chicken:1},sellPrice:150,desc:"\u7389\u7C73\u8207\u96DE\u8089\u4EA4\u7E54\u7684\u6696\u80C3\u62DB\u724C\u6E6F\u3002"},{id:"dish_pumpkin_pork",name:"\u9EC3\u91D1\u5357\u74DC\u7099\u71D2\u8C5A\u6392",icon:"\u{1F383}\u{1F953}",station:"kitchen",ingredients:{crop_pumpkin:1,meat_pig:1},sellPrice:560,desc:"\u5357\u74DC\u6CE5\u642D\u914D\u7126\u9999\u8C5A\u6392\uFF0C\u9AD8\u50F9\u5BB4\u5BA2\u4F73\u991A\u3002"},{id:"dish_beef_tomato_stew",name:"\u7D05\u9152\u756A\u8304\u71C9\u725B\u8089",icon:"\u{1F345}\u{1F969}",station:"kitchen",ingredients:{crop_tomato:1,meat_cow:1},sellPrice:580,desc:"\u71DF\u5730\u6700\u9AD8\u968E\u6599\u7406\uFF01\u5165\u53E3\u5373\u5316\u7684\u6975\u54C1\u71C9\u8089\u3002"}],Tt={pine:{id:"pine",name:"\u677E\u6A39",seedlingName:"\u677E\u6A39\u82D7",icon:"\u{1F332}",seedPrice:12,growSec:720,woodId:"wood_pine",woodName:"\u677E\u6728\u539F\u6728",woodIcon:"\u{1FAB5}",woodQty:2,decorId:"decor_pine",decorName:"\u88DD\u98FE\u677E\u6A39",sellPrice:12},oak:{id:"oak",name:"\u6A61\u6A39",seedlingName:"\u6A61\u6A39\u82D7",icon:"\u{1F333}",seedPrice:35,growSec:2100,woodId:"wood_oak",woodName:"\u6A61\u6728\u539A\u677F",woodIcon:"\u{1FAB5}",woodQty:2,decorId:"decor_oak",decorName:"\u88DD\u98FE\u6A61\u6A39",sellPrice:35},sakura:{id:"sakura",name:"\u6AFB\u82B1\u6A39",seedlingName:"\u6AFB\u82B1\u6A39\u82D7",icon:"\u{1F338}",seedPrice:80,growSec:5400,woodId:"wood_sakura",woodName:"\u73CD\u7A00\u6AFB\u6728",woodIcon:"\u{1FAB5}",woodQty:2,decorId:"decor_sakura",decorName:"\u88DD\u98FE\u6AFB\u82B1\u6A39",sellPrice:75}},Ds=[{id:"craft_chair",name:"\u539F\u6728\u4F11\u9592\u6905",icon:"\u{1FA91}",ingredients:{wood_pine:2},sellPrice:36,desc:"\u677E\u6728\u88FD\u6210\u7684\u8F15\u5DE7\u4F11\u9592\u6728\u6905\uFF0C\u5BA4\u5167\u5916\u7686\u53EF\u64FA\u653E\u3002"},{id:"craft_bench",name:"\u7F8A\u6BDB\u9577\u6905",icon:"\u{1F6CB}\uFE0F",ingredients:{wood_pine:2,prod_wool:1},sellPrice:120,desc:"\u92EA\u4E0A\u84EC\u9B06\u7F8A\u6BDB\u5750\u588A\u7684\u96D9\u4EBA\u9577\u6905\uFF0C\u67D4\u8EDF\u8212\u9069\u3002"},{id:"craft_fence",name:"\u6A61\u6728\u82B1\u67B6\u6B04",icon:"\u{1FAB4}",ingredients:{wood_oak:2},sellPrice:85,desc:"\u8CEA\u611F\u539A\u5BE6\u7684\u6A61\u6728\u82B1\u69FD\u570D\u6B04\uFF0C\u70BA\u71DF\u5730\u589E\u6DFB\u751F\u6C23\u3002"},{id:"craft_carpet",name:"\u6696\u5FC3\u7F8A\u6BDB\u6BEF",icon:"\u{1F9F6}",ingredients:{prod_wool:2},sellPrice:190,desc:"\u7D14\u624B\u5DE5\u7DE8\u7E54\u7684\u539A\u5BE6\u7F8A\u6BDB\u5730\u6BEF\uFF0C\u6EAB\u6696\u53C8\u6C23\u6D3E\u3002"},{id:"craft_table",name:"\u6A61\u6728\u5713\u9910\u684C",icon:"\u{1FAB5}",ingredients:{wood_oak:3,wood_pine:1},sellPrice:140,desc:"\u539A\u5BE6\u6A61\u6728\u62FC\u63A5\u7684\u5713\u5F62\u9910\u684C\uFF0C\u805A\u6703\u91CE\u9910\u5FC5\u5099\u3002"},{id:"craft_swing",name:"\u6AFB\u82B1\u96D9\u4EBA\u97A6\u97C6",icon:"\u{1F338}",ingredients:{wood_sakura:2,prod_wool:1},sellPrice:260,desc:"\u5922\u5E7B\u6AFB\u6728\u6253\u9020\u7684\u96D9\u4EBA\u5EAD\u5712\u97A6\u97C6\uFF0C\u5CF6\u5DBC\u4EBA\u6C23\u9020\u666F\u3002"},{id:"craft_gazebo",name:"\u6AFB\u6728\u548C\u98A8\u6DBC\u4EAD",icon:"\u{1F3EE}",ingredients:{wood_sakura:3,wood_oak:2,prod_wool:2},sellPrice:520,desc:"\u73CD\u7A00\u6AFB\u6728\u8207\u7F8A\u6BDB\u7E54\u5E33\u6253\u9020\u7684\u5962\u83EF\u6D77\u5CF6\u6DBC\u4EAD\uFF01"}],ea=[{id:"shop_tv",name:"\u5FA9\u53E4\u6620\u50CF\u7BA1\u96FB\u8996",icon:"\u{1F4FA}",price:4800,desc:"\u5546\u8239\u5E36\u4F86\u7684\u5F69\u8272\u96FB\u8996\uFF0C\u5929\u7DDA\u9084\u6536\u5F97\u5230\u6D77\u5CF6\u983B\u9053\uFF01"},{id:"shop_fridge",name:"\u96D9\u9580\u5C0F\u51B0\u7BB1",icon:"\u{1F9CA}",price:6800,desc:"\u5FA9\u53E4\u8584\u8377\u7DA0\u96FB\u51B0\u7BB1\uFF0C\u51B0\u93AE\u679C\u6C41\u8207\u98DF\u6750\u5FC5\u5099\u3002"},{id:"shop_gramophone",name:"\u9ED1\u81A0\u7559\u8072\u6A5F",icon:"\u{1F4FB}",price:3500,desc:"\u9EC3\u9285\u5587\u53ED\u7559\u8072\u6A5F\uFF0C\u70BA\u71DF\u5730\u8207\u5C0F\u5C4B\u64AD\u653E\u7235\u58EB\u6A02\u3002"},{id:"shop_coffee",name:"\u7FA9\u5F0F\u5496\u5561\u6A5F",icon:"\u2615",price:5600,desc:"\u4E0D\u93FD\u92FC\u6FC3\u7E2E\u5496\u5561\u6A5F\uFF0C\u65E9\u6668\u4F86\u676F\u9999\u9187\u6D77\u5CF6\u62FF\u9435\u3002"},{id:"shop_arcade",name:"\u8FF7\u4F60\u8857\u6A5F\u53F0",icon:"\u{1F579}\uFE0F",price:9500,desc:"\u61F7\u820A\u50CF\u7D20\u98A8\u904A\u6232\u6A5F\u53F0\uFF0C\u87A2\u5E55\u9583\u720D\u9713\u8679\u5149\u5F69\uFF01"},{id:"shop_aquarium",name:"\u73CA\u745A\u71B1\u5E36\u9B5A\u7F38",icon:"\u{1F420}",price:12e3,desc:"\u767C\u5149\u85CD\u6D77\u73BB\u7483\u6C34\u65CF\u7BB1\uFF0C\u88E1\u9762\u6709\u71B1\u5E36\u9B5A\u60A0\u6E38\u3002"}],An=[...Ds,...ea],$e={};Object.values(kt).forEach(s=>{$e[`seed_${s.id}`]={id:`seed_${s.id}`,name:s.seedName,icon:`${s.icon}\u{1F331}`,category:"seed",cropId:s.id,buyPrice:s.seedPrice,sellPrice:0},$e[`crop_${s.id}`]={id:`crop_${s.id}`,name:s.name,icon:s.icon,category:"crop",cropId:s.id,sellPrice:s.sellPrice,feedBoost:s.feedBoost}});Object.values(Tt).forEach(s=>{$e[`seedling_${s.id}`]={id:`seedling_${s.id}`,name:s.seedlingName,icon:`${s.icon}\u{1F331}`,category:"seedling",treeId:s.id,buyPrice:s.seedPrice,sellPrice:0},$e[s.woodId]={id:s.woodId,name:s.woodName,icon:s.woodIcon,category:"wood",treeId:s.id,sellPrice:s.sellPrice},$e[s.decorId]={id:s.decorId,name:s.decorName,icon:s.icon,category:"decor_tree",treeId:s.id,sellPrice:s.sellPrice*2}});Ds.forEach(s=>{$e[s.id]={id:s.id,name:s.name,icon:s.icon,category:"craft_furn",furnId:s.id,sellPrice:s.sellPrice}});ea.forEach(s=>{$e[s.id]={id:s.id,name:s.name,icon:s.icon,category:"shop_furn",furnId:s.id,buyPrice:s.price,sellPrice:Math.floor(s.price*.5)}});Object.values(bt).forEach(s=>{$e[`egg_${s.id}`]={id:`egg_${s.id}`,name:s.eggName,icon:s.icon,category:"egg",animalId:s.id,buyPrice:s.eggPrice,sellPrice:Math.floor(s.eggPrice*.5)},$e[s.meatId]={id:s.meatId,name:s.meatName,icon:s.meatIcon,category:"meat",animalId:s.id,sellPrice:s.meatSellPrice},s.byproduct&&($e[s.byproduct.id]={id:s.byproduct.id,name:s.byproduct.name,icon:s.byproduct.icon,category:"byproduct",animalId:s.id,sellPrice:s.byproduct.sellPrice})});Is.forEach(s=>{$e[s.id]={id:s.id,name:s.name,icon:s.icon,category:"dish",sellPrice:s.sellPrice}});var gi=[{id:"kitchen",name:"\u89E3\u9396\u6599\u7406\u53F0\u8207\u9444\u9435\u934B",icon:"\u{1F372}",price:450,desc:"\u5728\u71DF\u706B\u65C1\u67B6\u8A2D\u6599\u7406\u53F0\uFF0C\u89E3\u9396\u9AD8\u50F9\u6E6F\u54C1\u3001\u70E4\u9D28\u3001\u725B\u6392\u8207\u8907\u5408\u8C6A\u83EF\u6599\u7406\uFF01"},{id:"farm_9",name:"\u64F4\u5145\u8FB2\u5730\uFF086 \u2192 9 \u683C\uFF09",icon:"\u{1F33E}",price:500,desc:"\u958B\u58BE\u66F4\u591A\u80A5\u6C83\u571F\u5730\uFF0C\u4E00\u6B21\u7A2E\u690D 9 \u683C\u4F5C\u7269\u3002"},{id:"farm_12",name:"\u64F4\u5145\u8FB2\u5730\uFF089 \u2192 12 \u683C\uFF09",icon:"\u{1F33B}",price:1200,requires:"farm_9",desc:"\u89E3\u9396\u5168\u90E8 12 \u683C\u9EC3\u91D1\u8FB2\u5730\uFF0C\u6253\u9020\u9AD8\u6548\u8FB2\u5834\u3002"},{id:"farm_greenhouse",name:"\u6649\u7D1A\u6EAB\u5BA4\u8FB2\u7530\uFF08\u7B2C\u4E00\u8FB2\u7530\u52A0\u901F 35%\uFF09",icon:"\u{1F33F}",price:2800,requires:"farm_12",desc:"\u70BA\u7B2C\u4E00\u8FB2\u7530\u642D\u8A2D\u6046\u6EAB\u73BB\u7483\u6EAB\u5BA4\uFF0C\u7B2C\u4E00\u8FB2\u7530\u4F5C\u7269\u6210\u9577\u52A0\u901F 35%\uFF08\u53EF\u8207\u6F86\u6C34\u758A\u52A0\uFF09\uFF01"},{id:"farm2_unlock",name:"\u958B\u95E2\u7B2C\u4E8C\u8FB2\u7530\uFF08\u89E3\u9396 6 \u683C\uFF09",icon:"\u{1F33E}\u2728",price:1500,desc:"\u5728\u7A7A\u5CF6\u5317\u5074\u7368\u7ACB\u958B\u95E2\u7B2C\u4E8C\u5EA7\u8FB2\u7530\uFF0C\u984D\u5916\u7372\u5F97 6 \u683C\u53EF\u8015\u4F5C\u571F\u5730\uFF08\u8207\u7B2C\u4E00\u8FB2\u7530\u4E92\u4E0D\u5F71\u97FF\uFF09\uFF01"},{id:"farm2_9",name:"\u64F4\u5145\u7B2C\u4E8C\u8FB2\u7530\uFF086 \u2192 9 \u683C\uFF09",icon:"\u{1F33E}",price:2200,requires:"farm2_unlock",desc:"\u958B\u58BE\u7B2C\u4E8C\u8FB2\u7530\u66F4\u591A\u80A5\u6C83\u571F\u5730\uFF0C\u64F4\u5145\u81F3 9 \u683C\u4F5C\u7269\u3002"},{id:"farm2_12",name:"\u64F4\u5145\u7B2C\u4E8C\u8FB2\u7530\uFF089 \u2192 12 \u683C\uFF09",icon:"\u{1F33B}",price:3200,requires:"farm2_9",desc:"\u89E3\u9396\u7B2C\u4E8C\u8FB2\u7530\u5168\u90E8 12 \u683C\u9EC3\u91D1\u8FB2\u5730\u3002"},{id:"farm2_greenhouse",name:"\u6649\u7D1A\u7B2C\u4E8C\u6EAB\u5BA4\u8FB2\u7530\uFF08\u7B2C\u4E8C\u8FB2\u7530\u52A0\u901F 35%\uFF09",icon:"\u{1F33F}\u2728",price:4500,requires:"farm2_12",desc:"\u70BA\u7B2C\u4E8C\u8FB2\u7530\u642D\u8A2D\u6046\u6EAB\u73BB\u7483\u6EAB\u5BA4\uFF0C\u7B2C\u4E8C\u8FB2\u7530\u4F5C\u7269\u6210\u9577\u52A0\u901F 35%\uFF08\u53EF\u8207\u6F86\u6C34\u758A\u52A0\uFF09\uFF01"},{id:"forest_6",name:"\u64F4\u5EFA\u6797\u5834\uFF084 \u2192 6 \u683C\uFF09",icon:"\u{1F332}",price:600,desc:"\u64F4\u5927\u5CF6\u5DBC\u6797\u5834\u9762\u7A4D\uFF0C\u540C\u6642\u683D\u7A2E\u6700\u591A 6 \u68F5\u6A39\u6728\u3002"},{id:"forest_9",name:"\u6649\u7D1A\u5927\u578B\u6797\u5834\uFF086 \u2192 9 \u683C\uFF09",icon:"\u{1F333}",price:1500,requires:"forest_6",desc:"\u5C07\u6797\u5834\u64F4\u5EFA\u81F3 9 \u683C\u6EFF\u7DE8\uFF0C\u7A69\u5B9A\u7522\u51FA\u5927\u91CF\u9AD8\u7D1A\u6728\u6750\u8207\u88DD\u98FE\u6A39\uFF01"},{id:"pen_6",name:"\u64F4\u5145\u52D5\u7269\u570D\u6B04\uFF083 \u2192 6 \u96BB\uFF09",icon:"\u{1F3E1}",price:750,desc:"\u64F4\u5927\u7B2C\u4E00\u7267\u5834\u570D\u6B04\u8207\u8A2D\u65BD\uFF0C\u540C\u6642\u5B75\u5316\u8207\u98FC\u990A\u6700\u591A 6 \u96BB\u52D5\u7269\u3002"},{id:"pen_9",name:"\u6649\u7D1A\u5927\u578B\u7267\u5834\uFF086 \u2192 9 \u96BB\uFF09",icon:"\u{1F33E}\u{1F3E1}",price:1800,requires:"pen_6",desc:"\u5927\u5E45\u64F4\u5EFA\u7B2C\u4E00\u7267\u5834\u8349\u5730\u8207\u570D\u6B04\u7A7A\u9593\uFF0C\u6700\u591A\u540C\u6642\u98FC\u990A 9 \u96BB\u52D5\u7269\uFF01"},{id:"pen_nursery",name:"\u6649\u7D1A\u6046\u6EAB\u751F\u614B\u7267\u5834\uFF08\u7B2C\u4E00\u7267\u5834\u52A0\u901F 35%\uFF09",icon:"\u{1F31F}",price:3500,requires:"pen_9",desc:"\u70BA\u7B2C\u4E00\u7267\u5834\u642D\u8A2D\u6046\u6EAB\u80B2\u5E7C\u68DA\uFF0C\u7B2C\u4E00\u7267\u5834\u52D5\u7269\u5B75\u5316\u8207\u6210\u9577\u901F\u5EA6\u63D0\u5347 35%\uFF01"},{id:"pen2_unlock",name:"\u64F4\u5EFA\u7B2C\u4E8C\u7267\u5834\uFF08\u89E3\u9396 3 \u96BB\uFF09",icon:"\u{1F3E1}\u2728",price:2e3,desc:"\u5728\u7A7A\u5CF6\u5357\u5074\u8349\u5730\u7368\u7ACB\u64F4\u5EFA\u7B2C\u4E8C\u5EA7\u7267\u5834\uFF0C\u984D\u5916\u7372\u5F97 3 \u96BB\u52D5\u7269\u98FC\u990A\u7A7A\u9593\uFF08\u8207\u7B2C\u4E00\u7267\u5834\u4E92\u4E0D\u5F71\u97FF\uFF09\uFF01"},{id:"pen2_6",name:"\u64F4\u5145\u7B2C\u4E8C\u7267\u5834\u570D\u6B04\uFF083 \u2192 6 \u96BB\uFF09",icon:"\u{1F3E1}",price:2800,requires:"pen2_unlock",desc:"\u64F4\u5927\u7B2C\u4E8C\u7267\u5834\u570D\u6B04\u8207\u8A2D\u65BD\uFF0C\u7B2C\u4E8C\u7267\u5834\u53EF\u98FC\u990A\u6700\u591A 6 \u96BB\u52D5\u7269\u3002"},{id:"pen2_9",name:"\u6649\u7D1A\u7B2C\u4E8C\u5927\u578B\u7267\u5834\uFF086 \u2192 9 \u96BB\uFF09",icon:"\u{1F33E}\u{1F3E1}",price:4e3,requires:"pen2_6",desc:"\u64F4\u5EFA\u7B2C\u4E8C\u7267\u5834\u8349\u5730\u7A7A\u9593\uFF0C\u7B2C\u4E8C\u7267\u5834\u6700\u591A\u540C\u6642\u98FC\u990A 9 \u96BB\u52D5\u7269\uFF01"},{id:"pen2_nursery",name:"\u6649\u7D1A\u7B2C\u4E8C\u6046\u6EAB\u7267\u5834\uFF08\u7B2C\u4E8C\u7267\u5834\u52A0\u901F 35%\uFF09",icon:"\u{1F31F}\u2728",price:5500,requires:"pen2_9",desc:"\u70BA\u7B2C\u4E8C\u7267\u5834\u642D\u8A2D\u6046\u6EAB\u80B2\u5E7C\u8A2D\u65BD\uFF0C\u7B2C\u4E8C\u7267\u5834\u52D5\u7269\u5B75\u5316\u8207\u6210\u9577\u901F\u5EA6\u63D0\u5347 35%\uFF01"},{id:"chest_40",name:"\u5347\u7D1A\u5E33\u7BF7\u5132\u7269\u7BB1\uFF0820 \u2192 40 \u683C\uFF09",icon:"\u{1F4E6}",price:350,desc:"\u64F4\u5145\u5E33\u7BF7\u5167\u7684\u5132\u7269\u7BB1\u5BB9\u91CF\uFF0C\u56E4\u7A4D\u66F4\u591A\u73CD\u8CB4\u98DF\u6750\u8207\u6599\u7406\u3002"},{id:"chest_60",name:"\u64F4\u5EFA\u5927\u578B\u5132\u7269\u7BB1\uFF0840 \u2192 60 \u683C\uFF09",icon:"\u{1F4E6}",price:800,requires:"chest_40",desc:"\u52A0\u88DD\u96D9\u5C64\u5BE6\u6728\u5132\u7269\u6AC3\uFF0C\u5BB9\u91CF\u63D0\u5347\u81F3 60 \u683C\u3002"},{id:"chest_80",name:"\u5347\u7D1A\u8C6A\u83EF\u5132\u7269\u5EAB\uFF0860 \u2192 80 \u683C\uFF09",icon:"\u{1F5C4}\uFE0F",price:1500,requires:"chest_60",desc:"\u6253\u9020\u5206\u985E\u4FDD\u9BAE\u5132\u7269\u5EAB\uFF0C\u8F15\u9B06\u5B58\u653E 80 \u4EF6\u7269\u8CC7\u3002"},{id:"chest_100",name:"\u6649\u7D1A\u7D42\u6975\u9B54\u6676\u5009\u5EAB\uFF0880 \u2192 100 \u683C\uFF09",icon:"\u{1F48E}\u{1F4E6}",price:2500,requires:"chest_80",desc:"\u6CE8\u5165\u9B54\u6676\u4FDD\u9BAE\u6280\u8853\u7684\u9802\u7D1A\u5009\u5EAB\uFF0C\u6700\u5927\u5BB9\u91CF\u64F4\u5145\u81F3 100 \u683C\uFF01"},{id:"tent_lv2",name:"\u5347\u7D1A\u96D9\u5C64\u5E06\u5E03\u5927\u5E33\u7BF7\uFF08Lv.1 \u2192 Lv.2\uFF09",icon:"\u26FA",price:2500,requires:["farm_9","pen_6"],desc:"\u689D\u4EF6\uFF1A\u7B2C\u4E00\u8FB2\u7530 9 \u683C + \u7B2C\u4E00\u7267\u5834 6 \u96BB\u3002\u5347\u7D1A\u5F8C\u4EAB\u3010\u6BCF\u5C0F\u6642\u56FA\u5B9A\u6536\u76CA +30 \u5E63\u3011\u8207\u3010\u5168\u7522\u7269\u552E\u50F9 +5%\u3011\uFF01"},{id:"tent_lv3",name:"\u6539\u5EFA\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B\uFF08Lv.2 \u2192 Lv.3\uFF09",icon:"\u{1FAB5}",price:6500,requires:["tent_lv2","farm2_unlock","pen2_unlock"],desc:"\u689D\u4EF6\uFF1ALv.2 \u5927\u5E33\u7BF7 + \u7B2C\u4E8C\u8FB2\u7530 + \u7B2C\u4E8C\u7267\u5834\u3002\u6539\u5EFA\u5F8C\u4EAB\u3010\u6BCF\u5C0F\u6642\u56FA\u5B9A\u6536\u76CA +80 \u5E63\u3011\u8207\u3010\u5168\u7522\u7269\u552E\u50F9 +12%\u3011\uFF01"},{id:"tent_lv4",name:"\u6649\u7D1A\u77F3\u780C\u838A\u5712\u5B85\u90B8\uFF08Lv.3 \u2192 Lv.4\uFF09",icon:"\u{1F3F0}",price:15e3,requires:["tent_lv3","farm_greenhouse","pen_nursery"],desc:"\u689D\u4EF6\uFF1ALv.3 \u5C0F\u5C4B + \u7B2C\u4E00\u6EAB\u5BA4 + \u7B2C\u4E00\u6046\u6EAB\u7267\u5834\u3002\u6649\u7D1A\u5F8C\u4EAB\u3010\u6BCF\u5C0F\u6642\u56FA\u5B9A\u6536\u76CA +200 \u5E63\u3011\u8207\u3010\u5168\u7522\u7269\u552E\u50F9 +25%\u3011\uFF01"}],Ed=[{id:"tent_group",name:"\u5E33\u7BF7\u8207\u5C0F\u5C4B\u5347\u7D1A",icon:"\u26FA",steps:["tent_lv2","tent_lv3","tent_lv4"]},{id:"kitchen_group",name:"\u6599\u7406\u53F0\u8207\u9444\u9435\u934B",icon:"\u{1F372}",steps:["kitchen"]},{id:"farm_group",name:"\u7B2C\u4E00\u8FB2\u7530\u64F4\u5145\u8207\u6EAB\u5BA4",icon:"\u{1F33E}",steps:["farm_9","farm_12","farm_greenhouse"]},{id:"farm2_group",name:"\u7B2C\u4E8C\u8FB2\u7530\u958B\u767C\u8207\u6EAB\u5BA4",icon:"\u{1F33E}\u2728",steps:["farm2_unlock","farm2_9","farm2_12","farm2_greenhouse"]},{id:"forest_group",name:"\u5CF6\u5DBC\u6797\u5834\u64F4\u5EFA",icon:"\u{1F332}",steps:["forest_6","forest_9"]},{id:"pen_group",name:"\u7B2C\u4E00\u7267\u5834\u64F4\u5EFA\u8207\u6046\u6EAB",icon:"\u{1F3E1}",steps:["pen_6","pen_9","pen_nursery"]},{id:"pen2_group",name:"\u7B2C\u4E8C\u7267\u5834\u958B\u767C\u8207\u6046\u6EAB",icon:"\u{1F3E1}\u2728",steps:["pen2_unlock","pen2_6","pen2_9","pen2_nursery"]},{id:"chest_group",name:"\u5E33\u7BF7\u5132\u7269\u7BB1\u64F4\u5BB9",icon:"\u{1F4E6}",steps:["chest_40","chest_60","chest_80","chest_100"]}];function zt(s){let e=Math.max(0,Math.ceil(s));if(e<=0)return"\u5DF2\u5B8C\u6210";let t=Math.floor(e/3600),n=Math.floor(e%3600/60),i=e%60;return t>0?`${t}\u6642${n>0?n+"\u5206":""}`:n>0?`${n}\u5206${i>0&&n<5?i+"\u79D2":""}`:`${i}\u79D2`}var s0="tower_camp_v3_";function xd(){return{version:3,ownedFurniture:["furn_bed","furn_rug"],placedFurniture:["furn_bed","furn_rug"],upgrades:[],plots:Array.from({length:24},(s,e)=>({index:e,cropId:null,plantedAt:0,watered:!1})),forestPlots:Array.from({length:9},(s,e)=>({index:e,treeId:null,plantedAt:0,watered:!1})),placedDecors:[],incubators:[],animals:[],bag:{seed_sweet_potato:3,egg_chicken:1},chest:{},stats:{totalEarned:0,harvestedCrops:0,cookedDishes:0,raisedAnimals:0},updatedAt:0}}function vd(s){let e=xd();if(!s||typeof s!="object")return e;let t=Array.from({length:24},(c,h)=>{let a=Array.isArray(s.plots)&&s.plots[h]?s.plots[h]:null;return{index:h,cropId:a&&kt[a.cropId]?a.cropId:null,plantedAt:a&&Number(a.plantedAt)||0,watered:!!(a&&a.watered)}}),n=Array.from({length:9},(c,h)=>{let a=Array.isArray(s.forestPlots)&&s.forestPlots[h]?s.forestPlots[h]:null;return{index:h,treeId:a&&Tt[a.treeId]?a.treeId:null,plantedAt:a&&Number(a.plantedAt)||0,watered:!!(a&&a.watered)}}),i=Array.isArray(s.placedDecors)?s.placedDecors.filter(c=>c&&typeof c=="object"&&c.uid&&(Tt[c.treeId]||An.some(h=>h.id===c.furnId))).map(c=>{let h=!!Tt[c.treeId];return{uid:String(c.uid),itemId:String(c.itemId||(h?Tt[c.treeId].decorId:c.furnId)),...h?{treeId:String(c.treeId)}:{furnId:String(c.furnId)},x:Number(c.x)||0,z:Number(c.z)||0,rot:Number(c.rot)||0}}):[],r=new Set([...e.ownedFurniture,...Array.isArray(s.ownedFurniture)?s.ownedFurniture:[]]),o=Array.isArray(s.placedFurniture)?[...new Set(s.placedFurniture)].filter(c=>Qo.some(h=>h.id===c)):[...e.placedFurniture];return{version:3,ownedFurniture:[...r],placedFurniture:o,upgrades:Array.isArray(s.upgrades)?[...new Set(s.upgrades)]:[],plots:t,forestPlots:n,placedDecors:i,incubators:Array.isArray(s.incubators)?s.incubators.filter(c=>c&&bt[c.animalId]):[],animals:Array.isArray(s.animals)?s.animals.filter(c=>c&&bt[c.animalId]):[],bag:s.bag&&typeof s.bag=="object"?{...s.bag}:{...e.bag},chest:s.chest&&typeof s.chest=="object"?{...s.chest}:{},stats:{...e.stats,...s.stats||{}},lastTentClaimAt:Number(s.lastTentClaimAt)||0,tentLayout:s.tentLayout&&typeof s.tentLayout=="object"?{placed:s.tentLayout.placed&&typeof s.tentLayout.placed=="object"?{...s.tentLayout.placed}:{},customPlaced:Array.isArray(s.tentLayout.customPlaced)?s.tentLayout.customPlaced.map(c=>({...c})):[],themeIdx:typeof s.tentLayout.themeIdx=="number"?s.tentLayout.themeIdx:null}:null,campLayout:s.campLayout&&typeof s.campLayout=="object"?s.campLayout:null,updatedAt:Number(s.updatedAt)||0}}var ta=class{constructor(){this.isEmbedded=window.parent&&window.parent!==window,this.isAuthenticated=!1,this.playerId="",this.guestId="guest",this.nickname="\u6C42\u751F\u5192\u96AA\u8005",this.coins=100,this.logs=[],this.skyMode="day",this.camp=xd(),this.listeners=new Set,this.toastListeners=new Set,this._syncTimer=null,this._lastCampMutationAt=0,this._lastSyncReason="",this._sessionInitialized=!1,this._loadLocalFallback(),this._setupBridge()}_storageKey(){return`${s0}${this.playerId||this.guestId||"local"}`}_loadLocalFallback(){try{let e=localStorage.getItem(this._storageKey());if(e){let t=JSON.parse(e);t.camp&&(this.camp=vd(t.camp)),Number.isFinite(Number(t.coins))&&(this.coins=Math.max(0,Math.round(Number(t.coins)))),t.nickname&&(this.nickname=String(t.nickname))}}catch{}}_saveLocal(){try{localStorage.setItem(this._storageKey(),JSON.stringify({coins:this.coins,nickname:this.nickname,camp:this.camp,updatedAt:Date.now()}))}catch{}}_setupBridge(){try{window.parent&&window.parent.document&&window.parent.document.body.classList.contains("day-mode")&&(this.skyMode="day")}catch{}if(window.addEventListener("message",e=>{let t=e&&e.data;if(!(!t||typeof t!="object"))if(t.type==="TOWER_SESSION_SNAPSHOT"){let n=`${this.isAuthenticated?"auth":"guest"}:${this.playerId||this.guestId||"local"}`;this.isAuthenticated=!!t.isAuthenticated,this.playerId=t.playerId||"",this._hasAuthSnapshot=!!(t.isAuthenticated&&t.playerId),this.guestId=t.guestId||"guest";let i=`${this.isAuthenticated?"auth":"guest"}:${this.playerId||this.guestId||"local"}`,r=!this._sessionInitialized||n!==i;(t.skyMode==="day"||t.skyMode==="night")&&(this.skyMode=t.skyMode);let o=t.playerData||{};if(Number.isFinite(Number(o.coins))&&(this.coins=Math.max(0,Math.round(Number(o.coins)))),o.nickname&&(this.nickname=String(o.nickname)),typeof o.lastClaimDate=="string"&&(this.lastClaimDate=o.lastClaimDate),Array.isArray(o.logs)&&(this.logs=o.logs.slice(0,30)),!(!r&&(!!this._syncTimer||Date.now()-(this._lastCampMutationAt||0)<2500))&&(r&&this._loadLocalFallback(),o.camp)){let h=vd(o.camp),a=Number(this.camp&&this.camp.updatedAt)||0,l=Number(h.updatedAt)||0;a===0||l>=a?this.camp=h:this._hasAuthSnapshot&&this._flushSync()}this._sessionInitialized=!0,this._saveLocal(),this.emit()}else t.type==="TOWER_HUB_BADGES"&&(Number.isFinite(Number(t.unreadSocial))&&(this.unreadSocial=Math.max(0,Number(t.unreadSocial))),Number.isFinite(Number(t.onlineCount))&&(this.onlineCount=Math.max(0,Number(t.onlineCount))),this.emit())}),this.isEmbedded){let e=()=>{this._syncTimer&&this._flushSync()};window.addEventListener("pagehide",e),window.addEventListener("beforeunload",e),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&e()});try{window.parent.postMessage({type:"TOWER_REQUEST_SESSION"},"*")}catch{}}}openHubModal(e){if(this.isEmbedded)try{window.parent.postMessage({type:"TOWER_OPEN_MODAL",modal:e},"*");return}catch{}window.location.href="../index.html"}claimDaily(){if(this.isEmbedded)try{window.parent.postMessage({type:"TOWER_CLAIM_DAILY"},"*");return}catch{}this.toast("\u8ACB\u5F9E\u4E3B\u9801\u958B\u555F\u4EE5\u9818\u53D6\u6BCF\u65E5\u7C3D\u5230\uFF01")}claimRelief(){if(this.isEmbedded)try{window.parent.postMessage({type:"TOWER_CLAIM_RELIEF"},"*");return}catch{}this.toast("\u8ACB\u5F9E\u4E3B\u9801\u958B\u555F\u4EE5\u9818\u53D6\u7834\u7522\u6551\u6FDF\u91D1\uFF01")}onChange(e){return this.listeners.add(e),()=>this.listeners.delete(e)}onToast(e){return this.toastListeners.add(e),()=>this.toastListeners.delete(e)}toast(e){this.toastListeners.forEach(t=>t(e))}emit(){this.listeners.forEach(e=>e(this))}_flushSync(){if(this._syncTimer&&(clearTimeout(this._syncTimer),this._syncTimer=null),!!this.isEmbedded)try{window.parent.postMessage({type:"TOWER_CHILD_PROFILE_SYNC",coins:this.coins,nickname:this.nickname,logs:this.logs.slice(0,30),camp:this.camp,fromAuth:!!this._hasAuthSnapshot,expectedPlayerId:this.playerId||"",persistCloud:!!this._hasAuthSnapshot,reason:this._lastSyncReason||""},"*")}catch{}}persist(e=""){let t=Date.now();this._lastCampMutationAt=t,this._lastSyncReason=e,this.camp&&typeof this.camp=="object"&&(this.camp.updatedAt=Math.max(t,(Number(this.camp.updatedAt)||0)+1)),this._saveLocal(),this.emit(),this.isEmbedded&&(this._syncTimer&&clearTimeout(this._syncTimer),this._syncTimer=setTimeout(()=>this._flushSync(),120))}exitToLobby(){(this._hasAuthSnapshot||!this.isEmbedded)&&(this.persist("\u524D\u5F80\u7A7A\u5CF6\u5927\u5EF3\u7E3D\u89BD"),this._flushSync()),this.isEmbedded?window.parent.postMessage({type:"TOWER_EXIT_GAME",targetFloor:"OVERVIEW"},"*"):window.location.href="../index.html"}flyToFloor(e){(this._hasAuthSnapshot||!this.isEmbedded)&&(this.persist(`\u642D\u4E58\u98DB\u8247\u524D\u5F80 ${e}`),this._flushSync()),this.isEmbedded?window.parent.postMessage({type:"TOWER_SWITCH_FLOOR",targetFloor:e},"*"):window.location.href=`../index.html?floor=${encodeURIComponent(e)}`}addLog(e,t){let n={time:new Date().toLocaleTimeString("zh-TW",{hour12:!1,hour:"2-digit",minute:"2-digit"}),floor:"1F",delta:e,label:t};this.logs=[n,...this.logs||[]].slice(0,30)}mutateCoins(e,t=""){let n=Math.round(this.coins+e);return n<0?!1:(this.coins=n,e>0&&(this.camp.stats.totalEarned+=e),t&&this.addLog(e,t),this.persist(t),!0)}hasUpgrade(e){return this.camp.upgrades.includes(e)}hasSecondFarm(){return this.hasUpgrade("farm2_unlock")}hasSecondPen(){return this.hasUpgrade("pen2_unlock")}getFarm1UnlockedCount(){return this.hasUpgrade("farm_12")?12:this.hasUpgrade("farm_9")?9:6}getFarm2UnlockedCount(){return this.hasSecondFarm()?this.hasUpgrade("farm2_12")?12:this.hasUpgrade("farm2_9")?9:6:0}isPlotUnlocked(e){return e>=0&&e<12?e<this.getFarm1UnlockedCount():e>=12&&e<24?e-12<this.getFarm2UnlockedCount():!1}getUnlockedPlotCount(){return this.getFarm1UnlockedCount()+this.getFarm2UnlockedCount()}getPen1Capacity(){return this.hasUpgrade("pen_9")?9:this.hasUpgrade("pen_6")?6:3}getPen2Capacity(){return this.hasSecondPen()?this.hasUpgrade("pen2_9")?9:this.hasUpgrade("pen2_6")?6:3:0}getPenCapacity(){return this.getPen1Capacity()+this.getPen2Capacity()}getChestCapacity(){return this.hasUpgrade("chest_100")?100:this.hasUpgrade("chest_80")?80:this.hasUpgrade("chest_60")?60:this.hasUpgrade("chest_40")?40:20}getTentLevel(){return this.hasUpgrade("tent_lv4")?4:this.hasUpgrade("tent_lv3")?3:this.hasUpgrade("tent_lv2")?2:1}getTentBuffs(){let e=this.getTentLevel();return e===4?{level:4,name:"\u77F3\u780C\u838A\u5712\u5B85\u90B8",incomePerHour:200,maxHours:24,sellBonusPct:25}:e===3?{level:3,name:"\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B",incomePerHour:80,maxHours:12,sellBonusPct:12}:e===2?{level:2,name:"\u96D9\u5C64\u5E06\u5E03\u5927\u5E33\u7BF7",incomePerHour:30,maxHours:12,sellBonusPct:5}:{level:1,name:"\u5192\u96AA\u5E06\u5E03\u5E33\u7BF7",incomePerHour:0,maxHours:0,sellBonusPct:0}}getTentAccumulatedIncome(e=Date.now()){let t=this.getTentBuffs();if(t.incomePerHour<=0)return{coins:0,hours:0,maxCoins:0,...t};let n=Number(this.camp.lastTentClaimAt)||e,i=Math.min(t.maxHours,Math.max(0,(e-n)/36e5));return{coins:Math.floor(i*t.incomePerHour),hours:i,maxCoins:t.incomePerHour*t.maxHours,...t}}claimTentIncome(){let e=this.getTentAccumulatedIncome();return e.incomePerHour<=0?(this.toast("\u26FA \u5347\u7D1A\u81F3 Lv.2 \u5927\u5E33\u7BF7\u5373\u53EF\u958B\u555F\u56FA\u5B9A\u6536\u76CA\uFF01"),0):e.coins<=0?(this.toast(`\u23F3 \u76EE\u524D\u7D2F\u7A4D\u4E2D\uFF0C\u6BCF\u5C0F\u6642\u7522\u51FA +${e.incomePerHour} \u5E63\uFF01`),0):(this.camp.lastTentClaimAt=Date.now(),this.mutateCoins(e.coins,`\u5E33\u7BF7\u56FA\u5B9A\u6536\u76CA\uFF08Lv.${e.level}\uFF09`),this.toast(`\u{1F3E0} \u9818\u53D6\u71DF\u5730\u56FA\u5B9A\u6536\u76CA +${e.coins} \u5E63\uFF01`),e.coins)}getSellPriceWithBuff(e){let t=this.getTentBuffs().sellBonusPct;return Math.round(e*(1+t/100))}saveTentLayout(e){this.camp.tentLayout=e,this.persist("\u8ABF\u6574\u5E33\u7BF7\u5167\u88DD")}getTotalChestCount(){return Object.values(this.camp.chest).reduce((e,t)=>e+(Number(t)||0),0)}getTotalItemCount(e){return(this.camp.bag[e]||0)+(this.camp.chest[e]||0)}consumeItem(e,t=1){if(t<=0||this.getTotalItemCount(e)<t)return!1;let n=this.camp.bag[e]||0,i=Math.min(n,t),r=t-i;return i>0&&this.addItem("bag",e,-i),r>0&&this.addItem("chest",e,-r),!0}addItem(e,t,n=1){let i=e==="chest"?this.camp.chest:this.camp.bag;i[t]=(i[t]||0)+n,i[t]<=0&&delete i[t]}saveAvatar(e,t=!0){this.camp.avatar={...this.camp.avatar,...e},t&&(this.camp.created=!0),this.persist("\u66F4\u65B0\u89D2\u8272\u5916\u89C0"),this.toast("\u2728 \u89D2\u8272\u9020\u578B\u5DF2\u5132\u5B58\uFF01")}buyOrEquipOutfit(e,t){let i=(OUTFIT_SLOTS[e]||[]).find(o=>o.id===t);if(!i)return!1;let r=this.camp.ownedOutfits.includes(t);if(!r){if(this.coins<i.price)return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${i.price} \u5E63`),!1;this.mutateCoins(-i.price,`\u8CFC\u8CB7\u670D\u88DD\uFF1A${i.name}`),this.camp.ownedOutfits.push(t)}return this.camp.avatar[e]=t,this.persist("\u66F4\u63DB\u670D\u88DD"),this.toast(r?`\u{1F455} \u5DF2\u63DB\u4E0A\u300C${i.name}\u300D`:`\u{1F6CD}\uFE0F \u5DF2\u8CFC\u8CB7\u4E26\u7A7F\u4E0A\u300C${i.name}\u300D\uFF01`),!0}buyOrToggleFurniture(e){let t=Qo.find(r=>r.id===e);if(!t)return!1;if(!this.camp.ownedFurniture.includes(e))return this.coins<t.price?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${t.price} \u5E63`),!1):(this.mutateCoins(-t.price,`\u8CFC\u8CB7\u5E33\u7BF7\u5BB6\u5177\uFF1A${t.name}`),this.camp.ownedFurniture.push(e),this.camp.placedFurniture.includes(e)||this.camp.placedFurniture.push(e),this.persist(`\u8CFC\u8CB7\u4E26\u64FA\u653E ${t.name}`),this.toast(`\u{1F6CB}\uFE0F \u5DF2\u8CFC\u8CB7\u4E26\u64FA\u51FA\u300C${t.name}\u300D\uFF01`),!0);let i=this.camp.placedFurniture.indexOf(e);return i>=0?(this.camp.placedFurniture.splice(i,1),this.toast(`\u{1F4E6} \u5DF2\u6536\u8D77\u300C${t.name}\u300D`)):(this.camp.placedFurniture.push(e),this.toast(`\u2728 \u5DF2\u64FA\u51FA\u300C${t.name}\u300D`)),this.persist("\u8ABF\u6574\u5E33\u7BF7\u5E03\u7F6E"),!0}hasGreenhouse(){return this.hasUpgrade("farm_greenhouse")}hasGreenhouse2(){return this.hasUpgrade("farm2_greenhouse")}hasNursery(){return this.hasUpgrade("pen_nursery")}hasNursery2(){return this.hasUpgrade("pen2_nursery")}getPlotProgress(e,t=Date.now()){if(!e||!e.cropId)return{state:"empty",pct:0,remSec:0};let n=kt[e.cropId],i=e.index>=12?this.hasGreenhouse2():this.hasGreenhouse(),r=1;i&&(r*=.65),e.watered&&(r*=.8);let o=n.growSec*r,c=Math.max(0,(t-e.plantedAt)/1e3),h=Math.min(1,c/o);return{state:h>=1?"ready":"growing",pct:h,remSec:Math.max(0,o-c)}}plantPlot(e,t){if(!this.isPlotUnlocked(e))return!1;let n=this.camp.plots[e],i=kt[t];if(!n||!i||n.cropId)return!1;let r=`seed_${t}`;if(this.getTotalItemCount(r)>0)this.consumeItem(r,1);else if(i.seedPrice!==0)if(this.coins>=i.seedPrice)this.mutateCoins(-i.seedPrice,`\u8CFC\u8CB7\u4E26\u7A2E\u690D ${i.seedName}`);else return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF08\u9700 ${i.seedPrice} \u5E63\uFF09\uFF0C\u53EF\u5148\u7A2E\u514D\u8CBB\u7684\u{1F360}\u5730\u74DC\u56DE\u8840\uFF01`),!1;return n.cropId=t,n.plantedAt=Date.now(),n.watered=!1,this.persist(`\u7A2E\u690D ${i.name}`),this.toast(`\u{1F331} \u5DF2\u7A2E\u4E0B ${i.icon} ${i.name}\uFF01`),!0}waterPlot(e){let t=this.camp.plots[e];return!t||!t.cropId||t.watered?!1:(t.watered=!0,this.persist("\u8FB2\u5730\u6F86\u6C34"),this.toast("\u{1F4A7} \u6F86\u6C34\u5B8C\u6210\uFF01\u6210\u9577\u901F\u5EA6\u52A0\u5FEB 20%"),!0)}harvestPlot(e){let t=this.camp.plots[e];if(!t||!t.cropId||this.getPlotProgress(t).state!=="ready")return!1;let n=kt[t.cropId];return this.addItem("bag",`crop_${n.id}`,1),t.cropId=null,t.plantedAt=0,t.watered=!1,this.camp.stats.harvestedCrops+=1,this.persist(`\u6536\u6210 ${n.name}`),this.toast(`\u{1F389} \u6536\u6210 ${n.icon} ${n.name} x1\uFF01`),!0}harvestAllReady(){let e=0,t=Date.now();for(let n=0;n<24;n++){if(!this.isPlotUnlocked(n))continue;let i=this.camp.plots[n];i.cropId&&this.getPlotProgress(i,t).state==="ready"&&(this.addItem("bag",`crop_${kt[i.cropId].id}`,1),i.cropId=null,i.plantedAt=0,i.watered=!1,this.camp.stats.harvestedCrops+=1,e++)}return e>0?(this.persist("\u4E00\u9375\u6536\u6210\u8FB2\u4F5C\u7269"),this.toast(`\u{1F33E} \u4E00\u9375\u6536\u6210\u4E86 ${e} \u683C\u6210\u719F\u4F5C\u7269\uFF01`)):this.toast("\u{1F331} \u76EE\u524D\u9084\u6C92\u6709\u6210\u719F\u7684\u4F5C\u7269\u5594\uFF01"),e}canCook(e){return e.station==="kitchen"&&!this.hasUpgrade("kitchen")?!1:Object.entries(e.ingredients).every(([t,n])=>this.getTotalItemCount(t)>=n)}cookRecipe(e,t=!1){let n=Is.find(i=>i.id===e);if(!n)return!1;if(n.station==="kitchen"&&!this.hasUpgrade("kitchen")){let i=gi.find(r=>r.id==="kitchen")?.price??450;return this.toast(`\u{1F512} \u9700\u8981\u5148\u5728\u78BC\u982D\u5546\u5E97\u89E3\u9396\u300C\u6599\u7406\u53F0\u300D\uFF08${i} \u5E63\uFF09\uFF01`),!1}if(!this.canCook(n))return this.toast("\u{1F9FA} \u98DF\u6750\u4E0D\u8DB3\uFF0C\u5FEB\u53BB\u8FB2\u5730\u6216\u7267\u5834\u63A1\u6536\u5427\uFF01"),!1;if(Object.entries(n.ingredients).forEach(([i,r])=>this.consumeItem(i,r)),this.addItem("bag",n.id,1),this.camp.stats.cookedDishes+=1,t){let i=Math.max(5,Math.round(n.sellPrice*.25));this.mutateCoins(i,`\u5B8C\u7F8E\u706B\u5019\u52A0\u6210\uFF1A${n.name}`),this.toast(`\u2728 \u5B8C\u7F8E\u706B\u5019\uFF01\u505A\u51FA ${n.icon} ${n.name}\uFF0C\u984D\u5916\u7372\u5F97 +${i} \u5E63\u5C0F\u8CBB\uFF01`)}else this.persist(`\u6599\u7406 ${n.name}`),this.toast(`\u{1F373} \u6599\u7406\u5B8C\u6210\uFF1A${n.icon} ${n.name} x1\uFF01`);return!0}getCurrentAnimalSlotsUsed(){return this.camp.incubators.length+this.camp.animals.length}getPenSlotsUsed(e=1){let t=n=>(n.pen===2?2:1)===e;return this.camp.incubators.filter(t).length+this.camp.animals.filter(t).length}startIncubate(e,t=null){let n=bt[e];if(!n)return!1;let i=t===2?2:t===1?1:null;if(i||(this.getPenSlotsUsed(1)<this.getPen1Capacity()?i=1:this.hasSecondPen()&&this.getPenSlotsUsed(2)<this.getPen2Capacity()?i=2:i=1),i===2&&!this.hasSecondPen())return!1;let r=i===2?this.getPen2Capacity():this.getPen1Capacity();if(this.getPenSlotsUsed(i)>=r)return this.toast(`\u{1F3E1} \u7B2C${i===2?"\u4E8C":"\u4E00"}\u7267\u5834\u5DF2\u6EFF\uFF08\u4E0A\u9650 ${r} \u96BB\uFF09\uFF0C\u8ACB\u5148\u6536\u6210\u6216\u64F4\u5145\u570D\u6B04\uFF01`),!1;let o=`egg_${e}`;return this.getTotalItemCount(o)<=0?!1:(this.consumeItem(o,1),this.camp.incubators.push({uid:`egg_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,animalId:e,pen:i,startAt:Date.now()}),this.persist(`\u653E\u5165\u5B75\u5316\uFF1A${n.eggName}`),this.toast(`\u{1FABA} \u5DF2\u5C07 ${n.eggName} \u653E\u9032\u7B2C${i===2?"\u4E8C":"\u4E00"}\u7267\u5834\u5B75\u86CB\u5DE2\uFF01`),!0)}getEggProgress(e,t=Date.now()){let n=bt[e.animalId],r=(e.pen===2?this.hasNursery2():this.hasNursery())?.65:1,o=n.hatchSec*r,c=Math.max(0,(t-e.startAt)/1e3),h=Math.min(1,c/o);return{ready:h>=1,pct:h,remSec:Math.max(0,o-c)}}hatchEgg(e){let t=this.camp.incubators.findIndex(o=>o.uid===e);if(t<0)return!1;let n=this.camp.incubators[t];if(!this.getEggProgress(n).ready)return!1;let i=bt[n.animalId],r=n.pen===2?2:1;return this.camp.incubators.splice(t,1),this.camp.animals.push({uid:`ani_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,animalId:n.animalId,pen:r,bornAt:Date.now(),fedCount:0}),this.persist(`\u5B75\u5316 ${i.name}`),this.toast(`\u{1F423} \u7834\u6BBC\u5566\uFF01\u53EF\u611B\u7684 ${i.animalIcon} ${i.name} \u9032\u5165\u7B2C${r===2?"\u4E8C":"\u4E00"}\u7267\u5834\u570D\u6B04\u4E86\uFF01`),!0}getAnimalProgress(e,t=Date.now()){let n=bt[e.animalId],i=typeof e.fedBoost=="number"?e.fedBoost:e.fedCount>0?.5:0,o=(e.pen===2?this.hasNursery2():this.hasNursery())?.65:1,c=i>0?Math.max(.1,1-i):1,h=n.growSec*o*c,a=Math.max(0,(t-e.bornAt)/1e3),l=Math.min(1,a/h);return{ready:l>=1,pct:l,remSec:Math.max(0,h-a),boost:i,effectiveGrowSec:h}}feedAnimal(e,t=null){let n=this.camp.animals.find(d=>d.uid===e);if(!n||n.fedCount>0||this.getAnimalProgress(n).ready)return!1;let i=null;if(t){let d=t.startsWith("crop_")?t:`crop_${t}`;this.getTotalItemCount(d)>0&&$e[d]?.category==="crop"&&(i=d)}else i=Object.keys($e).find(d=>d.startsWith("crop_")&&$e[d]?.category==="crop"&&this.getTotalItemCount(d)>0);if(!i)return this.toast("\u{1F331} \u80CC\u5305\u8207\u5132\u7269\u7BB1\u90FD\u6C92\u6709\u8FB2\u4F5C\u7269\u53EF\u4EE5\u9935\u98DF\uFF0C\u5148\u6536\u6210\u4E00\u4E9B\u4F5C\u7269\u5427\uFF01"),!1;let r=bt[n.animalId],o=kt[$e[i].cropId],c=o?.feedBoost??.5,h=!!(o&&r?.favCrop===o.id),a=h?Math.min(.9,c*1.5):c,l=Math.round(a*100);return this.consumeItem(i,1),n.fedCount=1,n.fedCropId=o?.id||null,n.fedBoost=a,n.fedFav=h,this.persist(`\u9935\u98DF\u52D5\u7269\uFF1A${o?o.name:$e[i].name}`),this.toast(h?`\u{1F496} \u6700\u611B\u98FC\u6599\uFF01\u9935\u98DF ${o.icon}${o.name} \u6210\u9577\u52A0\u901F ${l}%\uFF01`:`${o?o.icon:"\u{1F955}"} \u9935\u98DF ${$e[i].name}\uFF08\u50F9\u503C ${o?.sellPrice??0} \u5E63\uFF09\u6210\u529F\uFF01\u52D5\u7269\u6210\u9577\u52A0\u901F ${l}%\uFF01`),!0}getByproductProgress(e,t=Date.now()){let n=bt[e.animalId];if(!n?.byproduct)return null;let i=this.getAnimalProgress(e,t);if(!i.ready)return null;let r=typeof e.lastProdAt=="number"?e.lastProdAt:e.bornAt+i.effectiveGrowSec*1e3,o=Math.max(0,(t-r)/1e3),c=Math.min(1,o/n.byproduct.intervalSec);return{ready:c>=1,pct:c,remSec:Math.max(0,n.byproduct.intervalSec-o),byproduct:n.byproduct}}collectByproduct(e){let t=this.camp.animals.find(i=>i.uid===e);if(!t)return!1;let n=this.getByproductProgress(t);return!n||!n.ready?!1:(t.lastProdAt=Date.now(),this.addItem("bag",n.byproduct.id,1),this.persist(`\u63A1\u6536\u526F\u7522\u7269\uFF1A${n.byproduct.name}`),this.toast(`\u{1F9FA} \u63A1\u6536\u6210\u529F\uFF01\u7372\u5F97 ${n.byproduct.icon} ${n.byproduct.name} x1\uFF01`),!0)}processAnimalToMeat(e){let t=this.camp.animals.findIndex(r=>r.uid===e);if(t<0)return!1;let n=this.camp.animals[t];if(!this.getAnimalProgress(n).ready)return!1;let i=bt[n.animalId];return this.camp.animals.splice(t,1),this.addItem("bag",i.meatId,1),this.camp.stats.raisedAnimals+=1,this.persist(`\u52D5\u7269\u52A0\u5DE5\uFF1A${i.meatName}`),this.toast(`\u{1F4E6} \u6536\u6210\u5B8C\u6210\uFF01\u7372\u5F97 ${i.meatIcon} ${i.meatName} x1\uFF01`),!0}buyItem(e,t=1){let n=$e[e];if(!n||typeof n.buyPrice!="number")return!1;let i=n.buyPrice*t;return i>0&&this.coins<i?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${i} \u5E63`),!1):(i>0&&this.mutateCoins(-i,`\u8CFC\u8CB7 ${n.name} x${t}`),this.addItem("bag",e,t),this.persist(`\u8CFC\u8CB7 ${n.name}`),this.toast(`\u{1F6D2} \u5DF2\u8CFC\u8CB7 ${n.icon} ${n.name} x${t}`),!0)}sellItem(e,t=1){let n=$e[e],i=this.camp.bag[e]||0;if(!n||!n.sellPrice||i<t)return!1;this.addItem("bag",e,-t);let r=this.getSellPriceWithBuff(n.sellPrice)*t;return this.mutateCoins(r,`\u8CA9\u8CE3 ${n.name} x${t}`),this.toast(`\u{1F4B0} \u8CE3\u51FA ${n.name} x${t}\uFF0C\u7372\u5F97 +${r} \u5E63\uFF01`),!0}sellAllProduce(){let e=0,t=0;return Object.entries({...this.camp.bag}).forEach(([n,i])=>{let r=$e[n];!r||!r.sellPrice||i<=0||(r.category==="crop"||r.category==="meat"||r.category==="dish"||r.category==="byproduct")&&(this.addItem("bag",n,-i),e+=this.getSellPriceWithBuff(r.sellPrice)*i,t+=i)}),t===0?(this.toast("\u{1F9FA} \u80CC\u5305\u6C92\u6709\u53EF\u8CA9\u8CE3\u7684\u4F5C\u7269\u3001\u8089\u54C1\u6216\u6599\u7406\u5594\uFF01"),0):(this.mutateCoins(e,`\u78BC\u982D\u4E00\u9375\u6536\u8CFC\uFF08${t} \u4EF6\uFF09`),this.toast(`\u{1F4B0} \u78BC\u982D\u5546\u5E97\u6536\u8CFC\u4E86 ${t} \u4EF6\u5546\u54C1\uFF0C\u9032\u5E33 +${e} \u5E63\uFF01`),e)}buyUpgrade(e){let t=gi.find(r=>r.id===e);if(!t||this.hasUpgrade(e))return!1;let i=(t.requires?Array.isArray(t.requires)?t.requires:[t.requires]:[]).filter(r=>!this.hasUpgrade(r));if(i.length>0){let r=i.map(o=>gi.find(c=>c.id===o)?.name||o).join("\u3001");return this.toast(`\u{1F512} \u9700\u5148\u5B8C\u6210\u524D\u7F6E\u5347\u7D1A\uFF1A${r}`),!1}return this.coins<t.price?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${t.price} \u5E63`),!1):(this.camp.upgrades.push(e),e.startsWith("tent_lv")&&!this.camp.lastTentClaimAt&&(this.camp.lastTentClaimAt=Date.now()),this.mutateCoins(-t.price,`\u5347\u7D1A\uFF1A${t.name}`),this.toast(`\u{1F389} \u5347\u7D1A\u5B8C\u6210\uFF1A${t.name}\uFF01`),!0)}moveToChest(e,t=1){return(this.camp.bag[e]||0)<t?!1:this.getTotalChestCount()+t>this.getChestCapacity()?(this.toast(`\u{1F4E6} \u5132\u7269\u7BB1\u5DF2\u6EFF\uFF08\u4E0A\u9650 ${this.getChestCapacity()} \u4EF6\uFF09\uFF0C\u53EF\u5347\u7D1A\u64F4\u5BB9\uFF01`),!1):(this.addItem("bag",e,-t),this.addItem("chest",e,t),this.persist("\u5B58\u5165\u5132\u7269\u7BB1"),!0)}takeFromChest(e,t=1){return(this.camp.chest[e]||0)<t?!1:(this.addItem("chest",e,-t),this.addItem("bag",e,t),this.persist("\u53D6\u51FA\u5132\u7269\u7BB1"),!0)}saveCampLayout(e){this.camp.campLayout=e&&typeof e=="object"?JSON.parse(JSON.stringify(e)):null,this.persist("\u8ABF\u6574\u71DF\u5730\u914D\u7F6E")}resetCampLayout(){this.camp.campLayout=null,this.persist("\u6062\u5FA9\u9810\u8A2D\u71DF\u5730\u914D\u7F6E")}getUnlockedForestCount(){return this.hasUpgrade("forest_9")?9:this.hasUpgrade("forest_6")?6:4}isForestPlotUnlocked(e){return e>=0&&e<this.getUnlockedForestCount()}getForestProgress(e,t=Date.now()){if(!e||!e.treeId||!Tt[e.treeId])return{state:"empty",pct:0,remSec:0};let i=Tt[e.treeId].growSec*(e.watered?.8:1),r=Math.max(0,(t-e.plantedAt)/1e3),o=Math.min(1,r/i);return{state:o>=1?"ready":"growing",pct:o,remSec:Math.max(0,i-r),effectiveGrowSec:i}}plantTree(e,t){if(!this.isForestPlotUnlocked(e))return!1;let n=this.camp.forestPlots[e],i=Tt[t];if(!n||n.treeId||!i)return!1;let r=`seedling_${i.id}`;if(this.getTotalItemCount(r)>0)this.consumeItem(r,1);else if(i.seedPrice>0){if(this.coins<i.seedPrice)return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${i.seedPrice.toLocaleString()} \u5E63\u8CFC\u8CB7${i.seedlingName}`),!1;this.mutateCoins(-i.seedPrice,`\u8CFC\u8CB7${i.seedlingName}`)}return n.treeId=t,n.plantedAt=Date.now(),n.watered=!1,this.persist(`\u6797\u5834\u683D\u7A2E\uFF1A${i.name}`),!0}waterForestPlot(e){let t=this.camp.forestPlots[e];return!t||!t.treeId||t.watered?!1:(t.watered=!0,this.persist("\u6797\u5834\u6F86\u6C34"),!0)}chopForestPlot(e,t=!1){let n=this.camp.forestPlots[e];if(!n||!n.treeId||this.getForestProgress(n).state!=="ready")return!1;let r=Tt[n.treeId];return this.addItem("bag",r.woodId,r.woodQty),n.treeId=null,n.plantedAt=0,n.watered=!1,t||(this.persist(`\u780D\u4F10${r.name}`),this.toast(`\u{1FA93} \u780D\u4F10\u5B8C\u6210\uFF01\u7372\u5F97 ${r.woodIcon} ${r.woodName} \xD7${r.woodQty}`)),!0}transplantForestPlot(e){let t=this.camp.forestPlots[e];if(!t||!t.treeId||this.getForestProgress(t).state!=="ready")return!1;let i=Tt[t.treeId];return this.addItem("bag",i.decorId,1),t.treeId=null,t.plantedAt=0,t.watered=!1,this.persist(`\u79FB\u690D\u88DD\u98FE\u6A39\uFF1A${i.decorName}`),this.toast(`\u{1F332} \u5DF2\u79FB\u690D\u300C${i.decorName}\u300D\u9032\u80CC\u5305\uFF0C\u53EF\u65BC\u5EFA\u9020\u6A21\u5F0F\u64FA\u653E\uFF01`),!0}chopAllForestReady(){let e=0,t=Date.now();for(let n=0;n<9;n++){if(!this.isForestPlotUnlocked(n))continue;let i=this.camp.forestPlots[n];i&&i.treeId&&this.getForestProgress(i,t).state==="ready"&&this.chopForestPlot(n,!0)&&e++}return e>0?(this.persist(`\u4E00\u9375\u780D\u4F10 ${e} \u68F5\u6A39\u6728`),this.toast(`\u{1FA93} \u4E00\u9375\u780D\u4F10 ${e} \u68F5\u6A39\u6728\uFF0C\u6728\u6750\u5DF2\u5B58\u5165\u80CC\u5305\uFF01`)):this.toast("\u{1F332} \u76EE\u524D\u6C92\u6709\u6210\u719F\u7684\u6A39\u6728\u53EF\u780D\u4F10"),e}chopNativePine(){this.addItem("bag","wood_pine",2),this.toast("\u{1FA93} \u5DF2\u780D\u9664\u677E\u6A39\uFF01\u7372\u5F97 \u{1FAB5} \u677E\u6728\u539F\u6728 \xD72")}canCraftFurniture(e){return!e||!e.ingredients?!1:Object.entries(e.ingredients).every(([t,n])=>this.getTotalItemCount(t)>=n)}craftFurniture(e){let t=Ds.find(n=>n.id===e);return t?this.canCraftFurniture(t)?(Object.entries(t.ingredients).forEach(([n,i])=>{this.consumeItem(n,i)}),this.addItem("bag",t.id,1),this.persist(`\u88FD\u4F5C\u5BB6\u5177\uFF1A${t.name}`),this.toast(`\u{1F528} \u6210\u529F\u88FD\u4F5C\u300C${t.icon} ${t.name}\u300D\uFF01\u53EF\u65BC\u5EFA\u9020\u6A21\u5F0F\u6216\u5E33\u7BF7\u5167\u64FA\u653E`),!0):(this.toast("\u{1FAB5} \u6750\u6599\u4E0D\u8DB3\uFF01\u8ACB\u5148\u53BB\u6797\u5834\u780D\u4F10\u6728\u6750\u6216\u7267\u5834\u63A1\u96C6\u7F8A\u6BDB"),!1):!1}placeDecorTree(e,t,n,i=0){let r=$e[e],o=!!(r&&r.category==="decor_tree"&&Tt[r.treeId]),c=!!(r&&(r.category==="craft_furn"||r.category==="shop_furn")&&r.furnId);if(!o&&!c)return null;if((this.camp.placedDecors||[]).length>=50)return this.toast("\u26A0\uFE0F \u5CF6\u4E0A\u88DD\u98FE\u7269\u8207\u5BB6\u5177\u5DF2\u9054\u4E0A\u9650\uFF0850 \u4EF6\uFF09\uFF0C\u8ACB\u5148\u6536\u8D77\u90E8\u5206\u64FA\u8A2D"),null;if(this.getTotalItemCount(e)<=0)return this.toast(`\u80CC\u5305\u6C92\u6709\u300C${r.name}\u300D`),null;this.consumeItem(e,1);let a={uid:`${o?"decor":"cfurn"}_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,itemId:e,...o?{treeId:r.treeId}:{furnId:r.furnId},x:Math.round(t*100)/100,z:Math.round(n*100)/100,rot:Math.round(i*1e3)/1e3};return Array.isArray(this.camp.placedDecors)||(this.camp.placedDecors=[]),this.camp.placedDecors.push(a),this.persist(`\u64FA\u653E\u88DD\u98FE\uFF1A${r.name}`),a}updateDecorTreeTransform(e,t,n,i){let r=(this.camp.placedDecors||[]).find(o=>o.uid===e);return r?(r.x=Math.round(t*100)/100,r.z=Math.round(n*100)/100,r.rot=Math.round(i*1e3)/1e3,this.persist("\u8ABF\u6574\u88DD\u98FE\u7269\u4F4D\u7F6E"),!0):!1}storeDecorTree(e){let t=(this.camp.placedDecors||[]).findIndex(i=>i.uid===e);if(t<0)return!1;let n=this.camp.placedDecors[t];return this.camp.placedDecors.splice(t,1),this.addItem("bag",n.itemId,1),this.persist(`\u6536\u56DE\u64FA\u8A2D\uFF1A${$e[n.itemId]?.name||"\u88DD\u98FE\u7269"}`),this.toast(`\u{1F4E6} \u5DF2\u5C07\u300C${$e[n.itemId]?.name||"\u88DD\u98FE\u7269"}\u300D\u6536\u56DE\u80CC\u5305`),!0}chopDecorTree(e){let t=(this.camp.placedDecors||[]).findIndex(r=>r.uid===e);if(t<0)return!1;let n=this.camp.placedDecors[t],i=Tt[n.treeId];return this.camp.placedDecors.splice(t,1),i&&(this.addItem("bag",i.woodId,i.woodQty),this.persist(`\u780D\u4F10\u88DD\u98FE\u6A39\uFF1A${i.name}`),this.toast(`\u{1FA93} \u5DF2\u780D\u9664\uFF01\u7372\u5F97 ${i.woodIcon} ${i.woodName} \xD7${i.woodQty}`)),!0}};var _d={type:"change"},sl={type:"start"},Md={type:"end"},na=new Jn,wd=new Jt,r0=Math.cos(70*ct.DEG2RAD),ia=class extends Nn{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$t.ROTATE,MIDDLE:$t.DOLLY,RIGHT:$t.PAN},this.touches={ONE:on.ROTATE,TWO:on.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return c.phi},this.getAzimuthalAngle=function(){return c.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(W){W.addEventListener("keydown",K),this._domElementKeyEvents=W},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",K),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(_d),n.update(),r=i.NONE},this.update=(function(){let W=new I,Ce=new dn().setFromUnitVectors(e.up,new I(0,1,0)),Oe=Ce.clone().invert(),Ve=new I,oe=new dn,it=new I,rt=2*Math.PI;return function(an=null){let tn=n.object.position;W.copy(tn).sub(n.target),W.applyQuaternion(Ce),c.setFromVector3(W),n.autoRotate&&r===i.NONE&&G(S(an)),n.enableDamping?(c.theta+=h.theta*n.dampingFactor,c.phi+=h.phi*n.dampingFactor):(c.theta+=h.theta,c.phi+=h.phi);let At=n.minAzimuthAngle,Ct=n.maxAzimuthAngle;isFinite(At)&&isFinite(Ct)&&(At<-Math.PI?At+=rt:At>Math.PI&&(At-=rt),Ct<-Math.PI?Ct+=rt:Ct>Math.PI&&(Ct-=rt),At<=Ct?c.theta=Math.max(At,Math.min(Ct,c.theta)):c.theta=c.theta>(At+Ct)/2?Math.max(At,c.theta):Math.min(Ct,c.theta)),c.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,c.phi)),c.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(l,n.dampingFactor):n.target.add(l),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&E||n.object.isOrthographicCamera?c.radius=O(c.radius):c.radius=O(c.radius*a),W.setFromSpherical(c),W.applyQuaternion(Oe),tn.copy(n.target).add(W),n.object.lookAt(n.target),n.enableDamping===!0?(h.theta*=1-n.dampingFactor,h.phi*=1-n.dampingFactor,l.multiplyScalar(1-n.dampingFactor)):(h.set(0,0,0),l.set(0,0,0));let Fn=!1;if(n.zoomToCursor&&E){let pn=null;if(n.object.isPerspectiveCamera){let vn=W.length();pn=O(vn*a);let Cn=vn-pn;n.object.position.addScaledVector(v,Cn),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let vn=new I(M.x,M.y,0);vn.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/a)),n.object.updateProjectionMatrix(),Fn=!0;let Cn=new I(M.x,M.y,0);Cn.unproject(n.object),n.object.position.sub(Cn).add(vn),n.object.updateMatrixWorld(),pn=W.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;pn!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(pn).add(n.object.position):(na.origin.copy(n.object.position),na.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(na.direction))<r0?e.lookAt(n.target):(wd.setFromNormalAndCoplanarPoint(n.object.up,n.target),na.intersectPlane(wd,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/a)),n.object.updateProjectionMatrix(),Fn=!0);return a=1,E=!1,Fn||Ve.distanceToSquared(n.object.position)>o||8*(1-oe.dot(n.object.quaternion))>o||it.distanceToSquared(n.target)>0?(n.dispatchEvent(_d),Ve.copy(n.object.position),oe.copy(n.object.quaternion),it.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",ye),n.domElement.removeEventListener("pointerdown",ge),n.domElement.removeEventListener("pointercancel",Ae),n.domElement.removeEventListener("wheel",Ue),n.domElement.removeEventListener("pointermove",Se),n.domElement.removeEventListener("pointerup",Ae),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",K),n._domElementKeyEvents=null)};let n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=i.NONE,o=1e-6,c=new vr,h=new vr,a=1,l=new I,d=new Ee,p=new Ee,u=new Ee,f=new Ee,y=new Ee,m=new Ee,_=new Ee,g=new Ee,x=new Ee,v=new I,M=new Ee,E=!1,b=[],C={};function S(W){return W!==null?2*Math.PI/60*n.autoRotateSpeed*W:2*Math.PI/60/60*n.autoRotateSpeed}function A(W){let Ce=Math.abs(W)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*Ce)}function G(W){h.theta-=W}function T(W){h.phi-=W}let H=(function(){let W=new I;return function(Oe,Ve){W.setFromMatrixColumn(Ve,0),W.multiplyScalar(-Oe),l.add(W)}})(),D=(function(){let W=new I;return function(Oe,Ve){n.screenSpacePanning===!0?W.setFromMatrixColumn(Ve,1):(W.setFromMatrixColumn(Ve,0),W.crossVectors(n.object.up,W)),W.multiplyScalar(Oe),l.add(W)}})(),N=(function(){let W=new I;return function(Oe,Ve){let oe=n.domElement;if(n.object.isPerspectiveCamera){let it=n.object.position;W.copy(it).sub(n.target);let rt=W.length();rt*=Math.tan(n.object.fov/2*Math.PI/180),H(2*Oe*rt/oe.clientHeight,n.object.matrix),D(2*Ve*rt/oe.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(H(Oe*(n.object.right-n.object.left)/n.object.zoom/oe.clientWidth,n.object.matrix),D(Ve*(n.object.top-n.object.bottom)/n.object.zoom/oe.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function q(W){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?a/=W:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function X(W){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?a*=W:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function z(W,Ce){if(!n.zoomToCursor)return;E=!0;let Oe=n.domElement.getBoundingClientRect(),Ve=W-Oe.left,oe=Ce-Oe.top,it=Oe.width,rt=Oe.height;M.x=Ve/it*2-1,M.y=-(oe/rt)*2+1,v.set(M.x,M.y,1).unproject(n.object).sub(n.object.position).normalize()}function O(W){return Math.max(n.minDistance,Math.min(n.maxDistance,W))}function V(W){d.set(W.clientX,W.clientY)}function $(W){z(W.clientX,W.clientX),_.set(W.clientX,W.clientY)}function de(W){f.set(W.clientX,W.clientY)}function P(W){p.set(W.clientX,W.clientY),u.subVectors(p,d).multiplyScalar(n.rotateSpeed);let Ce=n.domElement;G(2*Math.PI*u.x/Ce.clientHeight),T(2*Math.PI*u.y/Ce.clientHeight),d.copy(p),n.update()}function U(W){g.set(W.clientX,W.clientY),x.subVectors(g,_),x.y>0?q(A(x.y)):x.y<0&&X(A(x.y)),_.copy(g),n.update()}function j(W){y.set(W.clientX,W.clientY),m.subVectors(y,f).multiplyScalar(n.panSpeed),N(m.x,m.y),f.copy(y),n.update()}function ce(W){z(W.clientX,W.clientY),W.deltaY<0?X(A(W.deltaY)):W.deltaY>0&&q(A(W.deltaY)),n.update()}function F(W){let Ce=!1;switch(W.code){case n.keys.UP:W.ctrlKey||W.metaKey||W.shiftKey?T(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):N(0,n.keyPanSpeed),Ce=!0;break;case n.keys.BOTTOM:W.ctrlKey||W.metaKey||W.shiftKey?T(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):N(0,-n.keyPanSpeed),Ce=!0;break;case n.keys.LEFT:W.ctrlKey||W.metaKey||W.shiftKey?G(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):N(n.keyPanSpeed,0),Ce=!0;break;case n.keys.RIGHT:W.ctrlKey||W.metaKey||W.shiftKey?G(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):N(-n.keyPanSpeed,0),Ce=!0;break}Ce&&(W.preventDefault(),n.update())}function ae(W){if(b.length===1)d.set(W.pageX,W.pageY);else{let Ce=lt(W),Oe=.5*(W.pageX+Ce.x),Ve=.5*(W.pageY+Ce.y);d.set(Oe,Ve)}}function Y(W){if(b.length===1)f.set(W.pageX,W.pageY);else{let Ce=lt(W),Oe=.5*(W.pageX+Ce.x),Ve=.5*(W.pageY+Ce.y);f.set(Oe,Ve)}}function Z(W){let Ce=lt(W),Oe=W.pageX-Ce.x,Ve=W.pageY-Ce.y,oe=Math.sqrt(Oe*Oe+Ve*Ve);_.set(0,oe)}function re(W){n.enableZoom&&Z(W),n.enablePan&&Y(W)}function me(W){n.enableZoom&&Z(W),n.enableRotate&&ae(W)}function se(W){if(b.length==1)p.set(W.pageX,W.pageY);else{let Oe=lt(W),Ve=.5*(W.pageX+Oe.x),oe=.5*(W.pageY+Oe.y);p.set(Ve,oe)}u.subVectors(p,d).multiplyScalar(n.rotateSpeed);let Ce=n.domElement;G(2*Math.PI*u.x/Ce.clientHeight),T(2*Math.PI*u.y/Ce.clientHeight),d.copy(p)}function L(W){if(b.length===1)y.set(W.pageX,W.pageY);else{let Ce=lt(W),Oe=.5*(W.pageX+Ce.x),Ve=.5*(W.pageY+Ce.y);y.set(Oe,Ve)}m.subVectors(y,f).multiplyScalar(n.panSpeed),N(m.x,m.y),f.copy(y)}function ue(W){let Ce=lt(W),Oe=W.pageX-Ce.x,Ve=W.pageY-Ce.y,oe=Math.sqrt(Oe*Oe+Ve*Ve);g.set(0,oe),x.set(0,Math.pow(g.y/_.y,n.zoomSpeed)),q(x.y),_.copy(g);let it=(W.pageX+Ce.x)*.5,rt=(W.pageY+Ce.y)*.5;z(it,rt)}function te(W){n.enableZoom&&ue(W),n.enablePan&&L(W)}function ie(W){n.enableZoom&&ue(W),n.enableRotate&&se(W)}function ge(W){n.enabled!==!1&&(b.length===0&&(n.domElement.setPointerCapture(W.pointerId),n.domElement.addEventListener("pointermove",Se),n.domElement.addEventListener("pointerup",Ae)),_e(W),W.pointerType==="touch"?ve(W):Ie(W))}function Se(W){n.enabled!==!1&&(W.pointerType==="touch"?De(W):Xe(W))}function Ae(W){Te(W),b.length===0&&(n.domElement.releasePointerCapture(W.pointerId),n.domElement.removeEventListener("pointermove",Se),n.domElement.removeEventListener("pointerup",Ae)),n.dispatchEvent(Md),r=i.NONE}function Ie(W){let Ce;switch(W.button){case 0:Ce=n.mouseButtons.LEFT;break;case 1:Ce=n.mouseButtons.MIDDLE;break;case 2:Ce=n.mouseButtons.RIGHT;break;default:Ce=-1}switch(Ce){case $t.DOLLY:if(n.enableZoom===!1)return;$(W),r=i.DOLLY;break;case $t.ROTATE:if(W.ctrlKey||W.metaKey||W.shiftKey){if(n.enablePan===!1)return;de(W),r=i.PAN}else{if(n.enableRotate===!1)return;V(W),r=i.ROTATE}break;case $t.PAN:if(W.ctrlKey||W.metaKey||W.shiftKey){if(n.enableRotate===!1)return;V(W),r=i.ROTATE}else{if(n.enablePan===!1)return;de(W),r=i.PAN}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(sl)}function Xe(W){switch(r){case i.ROTATE:if(n.enableRotate===!1)return;P(W);break;case i.DOLLY:if(n.enableZoom===!1)return;U(W);break;case i.PAN:if(n.enablePan===!1)return;j(W);break}}function Ue(W){n.enabled===!1||n.enableZoom===!1||r!==i.NONE||(W.preventDefault(),n.dispatchEvent(sl),ce(W),n.dispatchEvent(Md))}function K(W){n.enabled===!1||n.enablePan===!1||F(W)}function ve(W){switch(Et(W),b.length){case 1:switch(n.touches.ONE){case on.ROTATE:if(n.enableRotate===!1)return;ae(W),r=i.TOUCH_ROTATE;break;case on.PAN:if(n.enablePan===!1)return;Y(W),r=i.TOUCH_PAN;break;default:r=i.NONE}break;case 2:switch(n.touches.TWO){case on.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;re(W),r=i.TOUCH_DOLLY_PAN;break;case on.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;me(W),r=i.TOUCH_DOLLY_ROTATE;break;default:r=i.NONE}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(sl)}function De(W){switch(Et(W),r){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;se(W),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;L(W),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;te(W),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;ie(W),n.update();break;default:r=i.NONE}}function ye(W){n.enabled!==!1&&W.preventDefault()}function _e(W){b.push(W.pointerId)}function Te(W){delete C[W.pointerId];for(let Ce=0;Ce<b.length;Ce++)if(b[Ce]==W.pointerId){b.splice(Ce,1);return}}function Et(W){let Ce=C[W.pointerId];Ce===void 0&&(Ce=new Ee,C[W.pointerId]=Ce),Ce.set(W.pageX,W.pageY)}function lt(W){let Ce=W.pointerId===b[0]?b[1]:b[0];return C[Ce]}n.domElement.addEventListener("contextmenu",ye),n.domElement.addEventListener("pointerdown",ge),n.domElement.addEventListener("pointercancel",Ae),n.domElement.addEventListener("wheel",Ue,{passive:!1}),this.update()}};var o0={2025:[1,29],2026:[2,17],2027:[2,6],2028:[1,26],2029:[2,13],2030:[2,3],2031:[1,23],2032:[2,11],2033:[1,31],2034:[2,19],2035:[2,8]},a0={2025:[10,6],2026:[9,25],2027:[9,15],2028:[10,3],2029:[9,22],2030:[9,12],2031:[10,1],2032:[9,19],2033:[9,8],2034:[9,27],2035:[9,16]},Us={christmas:{id:"christmas",label:"\u{1F384} \u8056\u8A95\u51AC\u96EA\u5B63"},lunar_new_year:{id:"lunar_new_year",label:"\u{1F3EE} \u8FB2\u66C6\u6625\u7BC0"},halloween:{id:"halloween",label:"\u{1F383} \u842C\u8056\u591C"},mid_autumn:{id:"mid_autumn",label:"\u{1F315} \u4E2D\u79CB\u4F73\u7BC0"}};function Gs(s,e,t,n,i=10){let r=Date.UTC(s.getFullYear(),s.getMonth(),s.getDate()),o=Date.UTC(e,t-1,n);return Math.abs(r-o)/864e5<=i}function bd(s=new Date){try{if(typeof window<"u"){let n=[];try{window.location&&window.location.search&&n.push(window.location.search)}catch{}try{window.parent&&window.parent!==window&&window.parent.location&&window.parent.location.search&&n.push(window.parent.location.search)}catch{}try{window.top&&window.top!==window&&window.top.location&&window.top.location.search&&n.push(window.top.location.search)}catch{}for(let i of n){let r=new URLSearchParams(i).get("festival");if(r==="none")return null;if(r&&Us[r])return Us[r]}}}catch{}let e=s.getFullYear();if(Gs(s,e,12,25,10)||Gs(s,e-1,12,25,10)||Gs(s,e+1,12,25,10))return Us.christmas;for(let n of[e-1,e,e+1]){let i=o0[n];if(i&&Gs(s,n,i[0],i[1],10))return Us.lunar_new_year}let t=a0[e];return t&&Gs(s,e,t[0],t[1],10)?Us.mid_autumn:Gs(s,e,10,31,10)?Us.halloween:null}var Be=(s,e={})=>new Rt({color:s,roughness:e.roughness??.82,metalness:e.metalness??.06,...e}),Ns={craft_chair:{halfW:.42,halfD:.42,radius:.72},craft_bench:{halfW:.78,halfD:.42,radius:.95},craft_fence:{halfW:.65,halfD:.34,radius:.85},craft_carpet:{halfW:1.05,halfD:.82,radius:1.15},craft_table:{halfW:.68,halfD:.68,radius:.92},craft_swing:{halfW:.95,halfD:.62,radius:1.15},craft_gazebo:{halfW:1.25,halfD:1.25,radius:1.55},shop_tv:{halfW:.48,halfD:.36,radius:.72},shop_fridge:{halfW:.42,halfD:.4,radius:.72},shop_gramophone:{halfW:.36,halfD:.36,radius:.62},shop_coffee:{halfW:.38,halfD:.34,radius:.62},shop_arcade:{halfW:.44,halfD:.44,radius:.75},shop_aquarium:{halfW:.68,halfD:.38,radius:.88}};function Wi(s){let e=new we,t=Be(13935475,{roughness:.82}),n=Be(9263922,{roughness:.8}),i=Be(15902648,{roughness:.78}),r=Be(10312803,{roughness:.82}),o=Be(16710127,{roughness:.94}),c=Be(16020150,{roughness:.9}),h=Be(5086040,{roughness:.85});if(s==="craft_chair"){let a=new ee(.032,.024,.42,8);[[-.22,-.22],[.22,-.22],[-.22,.22],[.22,.22]].forEach(([y,m])=>{let _=new w(a,t);_.position.set(y,.21,m),_.castShadow=!0,e.add(_)});let l=new w(new k(.44,.03,.03),t);l.position.set(0,.14,0);let d=new w(new k(.56,.06,.54),t);d.position.y=.43,d.castShadow=!0;let p=new w(new k(.48,.04,.46),o);p.position.set(0,.475,.01);let u=new ee(.028,.028,.5,8);[-.22,.22].forEach(y=>{let m=new w(u,t);m.position.set(y,.7,-.23),m.castShadow=!0;let _=new w(new ee(.024,.024,.22,8),t);_.position.set(y,.56,.18);let g=new w(new k(.06,.04,.46),t);g.position.set(y,.67,-.02),g.castShadow=!0,e.add(m,_,g)}),[-.1,0,.1].forEach(y=>{let m=new w(new k(.045,.42,.025),t);m.position.set(y,.68,-.23),e.add(m)});let f=new w(new k(.54,.08,.05),t);f.position.set(0,.94,-.23),f.castShadow=!0,e.add(l,d,p,f)}else if(s==="craft_bench"){[-.56,.56].forEach(f=>{let y=new w(new k(.08,.38,.08),t);y.position.set(f,.19,.24),y.castShadow=!0;let m=new w(new k(.08,.78,.08),t);m.position.set(f,.39,-.26),m.castShadow=!0;let _=new w(new k(.09,.05,.58),t);_.position.set(f,.58,-.01),_.castShadow=!0;let g=new w(new k(.06,.2,.06),t);g.position.set(f,.48,.22),e.add(y,m,_,g)});let a=new w(new k(1.26,.07,.56),t);a.position.set(0,.38,0),a.castShadow=!0;let l=new w(new k(1.12,.1,.48),o);l.position.set(0,.46,.02),l.castShadow=!0;let d=new w(new k(.26,.24,.1),c);d.position.set(-.38,.61,-.15),d.rotation.x=-.2,d.rotation.z=.12;let p=new w(new k(.26,.24,.1),Be(16498468,{roughness:.9}));p.position.set(.38,.61,-.15),p.rotation.x=-.2,p.rotation.z=-.12;for(let f=-.45;f<=.46;f+=.15){let y=new w(new k(.06,.36,.03),t);y.position.set(f,.58,-.26),e.add(y)}let u=new w(new k(1.26,.08,.06),t);u.position.set(0,.78,-.26),u.castShadow=!0,e.add(a,l,d,p,u)}else if(s==="craft_fence"){[-.54,.54].forEach(p=>{let u=new w(new k(.1,.56,.48),Be(7029286,{roughness:.85}));u.position.set(p,.28,0),u.castShadow=!0;let f=new w(new k(.13,.05,.52),n);f.position.set(p,.57,0),e.add(u,f)});let a=new w(new k(1.04,.44,.42),n);a.position.y=.24,a.castShadow=!0;let l=new w(new k(1.1,.05,.48),Be(10776904,{roughness:.8}));l.position.y=.47;let d=new w(new k(.96,.06,.34),Be(4927003,{roughness:.95}));d.position.y=.48,e.add(a,l,d),[-.3,0,.3].forEach((p,u)=>{let f=new w(new wt(.19,1),h);f.position.set(p,.62,0),f.castShadow=!0;let y=u===1?Be(16498468):u===0?c:Be(16007006),m=new w(new Re(.05,8,8),y);m.position.set(p,.78,.05);let _=m.clone();_.position.set(p+.08,.72,-.06),e.add(f,m,_)})}else if(s==="craft_carpet"){let a=new w(new k(1.86,.035,1.4),o);a.position.y=.018,a.receiveShadow=!0;let l=new w(new k(1.66,.04,1.2),Be(14251782,{roughness:.92}));l.position.y=.02;let d=new w(new k(1.42,.044,.96),Be(16096779,{roughness:.92}));d.position.y=.022;let p=new w(new k(.62,.048,.62),o);p.position.y=.025,p.rotation.y=Math.PI/4;let u=new w(new k(.32,.052,.32),c);u.position.y=.027,u.rotation.y=Math.PI/4;for(let f=-.58;f<=.6;f+=.16)[-.97,.97].forEach(y=>{let m=new w(new ee(.014,.014,.1,6),o);m.rotation.z=Math.PI/2,m.position.set(y,.015,f),e.add(m)});e.add(a,l,d,p,u)}else if(s==="craft_table"){let a=new w(new ee(.64,.61,.08,24),n);a.position.y=.66,a.castShadow=!0,a.receiveShadow=!0;let l=new w(new ee(.52,.52,.06,20),Be(7029286));l.position.y=.6;let d=new w(new ee(.11,.15,.5,12),n);d.position.y=.34,d.castShadow=!0;let p=new w(new ee(.18,.18,.06,12),Be(7029286));p.position.y=.12;for(let _=0;_<4;_++){let g=_/4*Math.PI*2+Math.PI/4,x=new w(new k(.1,.08,.36),n);x.position.set(Math.cos(g)*.22,.04,Math.sin(g)*.22),x.rotation.y=-g+Math.PI/2,e.add(x)}let u=new w(new Re(.1,10,10),Be(3718648,{roughness:.25}));u.scale.set(1,.85,1),u.position.set(-.08,.77,-.04);let f=new w(new Re(.035,8,8),o);f.position.set(-.08,.86,-.04);let y=new w(new ee(.045,.035,.07,10),o);y.position.set(.18,.735,.12);let m=y.clone();m.position.set(.06,.735,.22),e.add(a,l,d,p,u,f,y,m)}else if(s==="craft_swing"){let a=new ee(.055,.068,1.82,8);[[-.86,-.38],[-.86,.38],[.86,-.38],[.86,.38]].forEach(([m,_])=>{let g=new w(a,r);g.position.set(m,.88,_),g.rotation.z=m<0?-.12:.12,g.rotation.x=_<0?.18:-.18,g.castShadow=!0,e.add(g)}),[-.78,.78].forEach(m=>{let _=new w(new k(.06,.06,.65),r);_.position.set(m,.42,0),e.add(_)});let l=new w(new ee(.06,.06,1.92,8),r);l.rotation.z=Math.PI/2,l.position.y=1.72,l.castShadow=!0;let d=new w(new k(1.78,.06,.88),i);d.position.set(0,1.84,0),d.rotation.x=.08,d.castShadow=!0;let p=new w(new k(1.08,.07,.48),i);p.position.y=.5,p.castShadow=!0;let u=new w(new k(1.08,.36,.06),i);u.position.set(0,.68,-.22),u.rotation.x=-.12;let f=new w(new k(.98,.08,.4),o);f.position.set(0,.56,.02);let y=new ee(.018,.018,1.18,6);[[-.46,-.16],[-.46,.16],[.46,-.16],[.46,.16]].forEach(([m,_])=>{let g=new w(y,Be(15197668));g.position.set(m,1.12,_*.5),e.add(g)}),e.add(l,d,p,u,f)}else if(s==="craft_gazebo"){let a=new w(new ee(1.22,1.28,.14,8),n);a.position.y=.07,a.receiveShadow=!0,a.castShadow=!0;let l=new w(new k(.7,.08,.24),Be(10776904));l.position.set(0,.04,1.24),e.add(a,l);let d=new ee(.065,.075,1.68,8);for(let _=0;_<4;_++){let g=_/4*Math.PI*2+Math.PI/4,x=new w(d,r);x.position.set(Math.cos(g)*.9,.92,Math.sin(g)*.9),x.castShadow=!0,e.add(x)}[[0,-.92,0],[-.92,0,Math.PI/2],[.92,0,Math.PI/2]].forEach(([_,g,x])=>{let v=new w(new k(1.18,.06,.06),r);v.position.set(_,.56,g),v.rotation.y=x;let M=new w(new k(1.18,.04,.04),n);M.position.set(_,.28,g),M.rotation.y=x,e.add(v,M)});let p=new w(new Qe(1.48,.56,8),i);p.position.y=1.98,p.castShadow=!0;let u=new w(new Qe(.95,.48,8),Be(16020150,{roughness:.72}));u.position.y=2.34,u.castShadow=!0;let f=new w(new Re(.1,10,10),Be(16498468,{metalness:.65}));f.position.y=2.62;let y=new w(new ee(.11,.11,.22,8),Be(16707722,{emissive:16096779,emissiveIntensity:.95}));y.position.y=1.56;let m=new w(new ee(.92,.95,.2,8,1,!0),o);m.position.y=1.66,e.add(p,u,f,y,m)}else if(s==="shop_tv"){[[-.36,-.2],[.36,-.2],[-.36,.2],[.36,.2]].forEach(([x,v])=>{let M=new w(new ee(.025,.018,.14,8),n);M.position.set(x,.07,v),e.add(M)});let a=new w(new k(.86,.22,.48),n);a.position.y=.25,a.castShadow=!0;let l=new w(new k(.76,.1,.44),Be(4137748));l.position.set(0,.24,.03);let d=new w(new k(.78,.56,.44),Be(8138002,{roughness:.65}));d.position.y=.64,d.castShadow=!0;let p=new w(new k(.54,.44,.04),Be(1976635,{roughness:.4}));p.position.set(-.08,.64,.21);let u=new w(new k(.46,.36,.05),Be(165063,{emissive:3718648,emissiveIntensity:.8,roughness:.15}));u.position.set(-.08,.64,.215);for(let x=.48;x<=.56;x+=.04){let v=new w(new k(.12,.015,.02),Be(4528643));v.position.set(.28,x,.22),e.add(v)}let f=new w(new ee(.042,.042,.04,10),Be(16498468,{metalness:.7}));f.rotation.x=Math.PI/2,f.position.set(.28,.76,.22);let y=f.clone();y.position.y=.65;let m=new w(new ee(.05,.06,.04,8),Be(3359061));m.position.set(0,.94,0);let _=new w(new ee(.01,.012,.46,6),Be(14870768,{metalness:.85}));_.position.set(-.12,1.12,0),_.rotation.z=.5;let g=_.clone();g.position.x=.12,g.rotation.z=-.5,e.add(a,l,d,p,u,f,y,m,_,g)}else if(s==="shop_fridge"){let a=Be(7268279,{roughness:.32,metalness:.18}),l=Be(14870768,{metalness:.8,roughness:.2});[[-.26,-.22],[.26,-.22],[-.26,.22],[.26,.22]].forEach(([x,v])=>{let M=new w(new ee(.035,.03,.08,8),l);M.position.set(x,.04,v),e.add(M)});let d=new w(new k(.7,1.24,.6),a);d.position.y=.7,d.castShadow=!0;let p=new w(new k(.66,.36,.05),a);p.position.set(0,1.11,.31);let u=new w(new k(.66,.78,.05),a);u.position.set(0,.5,.31);let f=new w(new k(.16,.03,.02),l);f.position.set(0,1.21,.34);let y=new w(new k(.04,.2,.06),l);y.position.set(-.22,1.1,.36);let m=new w(new k(.04,.32,.06),l);m.position.set(-.22,.68,.36);let _=new w(new k(.11,.11,.01),Be(16707722));_.position.set(.14,.72,.34),_.rotation.z=.08;let g=new w(new Re(.022,8,8),Be(15680580));g.position.set(.14,.76,.345),e.add(d,p,u,f,y,m,_,g)}else if(s==="shop_gramophone"){let a=Be(7153687,{roughness:.55}),l=Be(16498468,{metalness:.82,roughness:.22}),d=new w(new k(.58,.28,.58),a);d.position.y=.14,d.castShadow=!0;let p=new w(new k(.62,.04,.62),n);p.position.y=.29;let u=new w(new ee(.22,.22,.02,20),l);u.position.y=.32;let f=new w(new ee(.2,.2,.018,20),Be(988970,{roughness:.25}));f.position.y=.335;let y=new w(new ee(.065,.065,.02,14),Be(14427686));y.position.y=.338;let m=new w(new k(.12,.02,.02),l);m.position.set(.32,.16,0);let _=new w(new k(.18,.018,.02),l);_.position.set(.12,.37,-.1),_.rotation.y=.5;let g=new w(new ee(.032,.045,.34,10),l);g.position.set(-.16,.48,-.16);let x=new w(new Qe(.28,.42,8,1,!0),Be(16096779,{metalness:.8,roughness:.22,side:Bn}));x.position.set(-.01,.74,-.01),x.rotation.x=Math.PI*.62,x.rotation.z=-.35,e.add(d,p,u,f,y,m,_,g,x)}else if(s==="shop_coffee"){let a=Be(14870768,{metalness:.82,roughness:.2}),l=Be(1976635,{metalness:.55,roughness:.35}),d=Be(12131356,{metalness:.25,roughness:.32}),p=Be(4137748,{roughness:.45}),u=new w(new k(.76,.46,.58),n);u.position.y=.23,u.castShadow=!0,u.receiveShadow=!0;let f=new w(new k(.8,.05,.62),Be(6044193,{roughness:.72}));f.position.y=.47,f.castShadow=!0;let y=new w(new k(.58,.44,.22),d);y.position.set(0,.71,-.09),y.castShadow=!0;let m=new w(new k(.58,.06,.24),a);m.position.set(0,.52,.12),m.castShadow=!0;let _=new w(new k(.52,.015,.18),l);_.position.set(0,.555,.12);let g=new w(new k(.6,.14,.4),a);g.position.set(0,.9,0),g.castShadow=!0;let x=new w(new k(.56,.05,.36),d);x.position.set(0,.98,0);let v=new w(new k(.54,.025,.02),a);v.position.set(0,1.03,.16),[-.14,.14].forEach(A=>{let G=new w(new ee(.06,.06,.05,12),a);G.position.set(A,.81,.1);let T=new w(new ee(.055,.045,.04,12),l);T.position.set(A,.77,.1);let H=new w(new ee(.016,.022,.14,8),l);H.rotation.x=Math.PI/2,H.position.set(A,.77,.19);let D=new w(new ee(.048,.036,.08,10),o);D.position.set(A,.6,.11);let N=new w(new ee(.04,.04,.01,10),p);N.position.set(A,.64,.11),e.add(G,T,H,D,N)});let M=new w(new ee(.05,.05,.02,14),Be(16498468,{metalness:.75}));M.rotation.x=Math.PI/2,M.position.set(0,.9,.205);let E=new w(new ee(.038,.038,.024,14),o);E.rotation.x=Math.PI/2,E.position.set(0,.9,.207);let b=new w(new ee(.01,.01,.2,8),a);b.position.set(.25,.73,.14),b.rotation.z=-.35,b.rotation.x=.2;let C=new w(new ee(.085,.045,.16,12),Be(7877903,{transparent:!0,opacity:.85,roughness:.25}));C.position.set(-.18,1.08,-.06);let S=new w(new ee(.09,.09,.02,12),l);S.position.set(-.18,1.17,-.06),e.add(u,f,y,m,_,g,x,v,M,E,b,C,S)}else if(s==="shop_arcade"){let a=Be(1973067,{roughness:.45}),l=Be(16007006,{roughness:.4}),d=new w(new k(.7,.78,.64),a);d.position.set(0,.39,-.02),d.castShadow=!0;let p=new w(new k(.38,.36,.04),Be(3359061,{metalness:.6}));p.position.set(0,.36,.31),[-.08,.08].forEach(_=>{let g=new w(new k(.06,.08,.02),Be(16347926,{emissive:15357964,emissiveIntensity:.7}));g.position.set(_,.4,.33),e.add(g)});let u=new w(new k(.74,.1,.34),Be(3223169,{roughness:.4}));u.position.set(0,.8,.18),u.rotation.x=.14,u.castShadow=!0,[-.2,.12].forEach(_=>{let g=new w(new ee(.016,.016,.09,6),Be(14870768,{metalness:.8}));g.position.set(_,.89,.2);let x=new w(new Re(.036,8,8),Be(_<0?15680580:3900150));x.position.set(_,.94,.2),e.add(g,x)}),[2278750,16436245,15680580].forEach((_,g)=>{let x=new w(new ee(.022,.022,.025,8),Be(_,{emissive:_,emissiveIntensity:.3}));x.position.set(-.04+g*.055,.86,.24),e.add(x)});let f=new w(new k(.7,.68,.46),a);f.position.set(0,1.12,-.1),f.castShadow=!0,[-.36,.36].forEach(_=>{let g=new w(new k(.03,1.44,.04),l);g.position.set(_,.74,.29),e.add(g)});let y=new w(new k(.54,.42,.04),Be(132631,{emissive:15485081,emissiveIntensity:.85,roughness:.18}));y.position.set(0,1.12,.13),y.rotation.x=-.16;let m=new w(new k(.68,.16,.14),Be(16436245,{emissive:16096779,emissiveIntensity:.75}));m.position.set(0,1.44,.18),m.rotation.x=.2,e.add(d,p,u,f,y,m)}else if(s==="shop_aquarium"){let a=Be(14870768,{metalness:.75}),l=new w(new k(1.2,.5,.6),n);l.position.y=.25,l.castShadow=!0,l.receiveShadow=!0,[-.28,.28].forEach(v=>{let M=new w(new k(.5,.4,.04),Be(7029286));M.position.set(v,.25,.3);let E=new w(new Re(.025,8,8),a);E.position.set(v+(v<0?.18:-.18),.26,.33),e.add(M,E)});let d=new w(new k(1.08,.08,.48),Be(16639626,{roughness:.95}));d.position.y=.54;let p=new w(new wt(.14,0),Be(6583435));p.position.set(.24,.62,-.04);let u=new w(new wt(.12,0),c);u.position.set(-.32,.64,.04);let f=new w(new Qe(.08,.22,6),Be(11032055));f.position.set(-.14,.66,-.08);let y=new w(new ee(.02,.03,.36,6),h);y.position.set(.38,.72,.06),y.rotation.z=.15;let m=new w(new k(1.14,.72,.54),Be(165063,{emissive:959977,emissiveIntensity:.38,transparent:!0,opacity:.55,roughness:.12}));m.position.y=.88;let _=(v,M,E,b)=>{let C=new we,S=new w(new Re(.065,8,8),Be(b,{emissive:b,emissiveIntensity:.3}));S.scale.set(1.45,.85,.6);let A=new w(new Qe(.045,.07,4),Be(b));return A.rotation.z=-Math.PI/2,A.position.x=-.1,C.add(S,A),C.position.set(v,M,E),C},g=new w(new k(1.18,.07,.58),Be(988970));g.position.y=1.26;let x=new w(new k(.9,.02,.18),Be(12248829,{emissive:8246268,emissiveIntensity:.9}));x.position.y=1.22,e.add(l,d,p,u,f,y,m,_(-.08,.94,.06,16347926),_(.22,.84,-.04,16436245),_(-.28,1.02,-.06,3718648),g,x)}return e}function ji(s,e=1,t=1){let n=document.createElement("canvas");n.width=256,n.height=256,s(n.getContext("2d"),256);let i=new Oi(n);return i.wrapS=i.wrapT=pi,i.repeat.set(e,t),i.colorSpace=Mt,i}var ze=(s,e={})=>new Rt({color:s,roughness:e.roughness??.84,metalness:e.metalness??.05,...e});function Td(s){let e=new we;e.position.set(1.2,0,-11);let t=(a=.72,l=.68,d=5387035)=>{let p=new we,u=ze(d,{roughness:.85}),f=new w(new k(a,l,.1),u),y=new w(new k(a-.14,l-.14,.12),ze(1981023,{emissive:16498468,emissiveIntensity:.85,roughness:.25})),m=new w(new k(a-.1,.05,.13),u),_=new w(new k(.05,l-.1,.13),u);return p.add(f,y,m,_),p},n=(a=16498468,l=16096779)=>{let d=new we,p=new w(new ee(.06,.11,.06,6),ze(3359061,{metalness:.6}));p.position.y=.11;let u=new w(new ee(.08,.07,.16,6),ze(a,{emissive:l,emissiveIntensity:1.5,roughness:.2}));return d.add(p,u),d},i=new we;{let a=ze(15786436,{roughness:.9,side:Bn}),l=ze(14205851,{roughness:.9}),d=ze(8146219,{roughness:.85}),p=new w(new k(3.2,.14,3.2),ze(9263922,{roughness:.88}));p.position.y=.07,p.receiveShadow=!0;let u=new Qn;u.moveTo(-1.25,0),u.lineTo(1.25,0),u.lineTo(0,1.85),u.closePath();let f=new mi(u,{depth:2.5,bevelEnabled:!1});f.translate(0,.12,-1.25);let y=new w(f,a);y.castShadow=!0,y.receiveShadow=!0;let m=new w(new ee(.045,.045,2.85,8),d);m.rotation.x=Math.PI/2,m.position.set(0,1.98,0);let _=new w(new ee(.04,.05,1.95,8),d);_.position.set(0,1.04,1.32);let g=new w(new Qe(.55,1.28,3),ze(1976635,{roughness:.95}));g.scale.set(.95,1,.15),g.position.set(0,.76,1.24);let x=new w(new ee(.11,.13,1.15,8),l);x.position.set(-.46,.7,1.28),x.rotation.z=-.35;let v=x.clone();v.position.x=.46,v.rotation.z=.35;let M=n(6220500,1357990);M.position.set(0,1.7,1.38);let E=new w(new k(.46,.38,.46),d);E.position.set(1.38,.31,.55),E.castShadow=!0,i.add(p,y,m,_,g,x,v,M,E)}let r=new we;{let a=ze(15918799,{roughness:.9}),l=ze(5401919,{roughness:.85,side:Bn}),d=ze(14337699,{roughness:.9}),p=ze(7029286,{roughness:.85}),u=new w(new k(3.2,.14,3.4),ze(9263922,{roughness:.85}));u.position.set(0,.07,.16),u.receiveShadow=!0,u.castShadow=!0;let f=new Qn;f.moveTo(-1.38,0),f.lineTo(1.38,0),f.lineTo(1.18,.82),f.lineTo(0,2.02),f.lineTo(-1.18,.82),f.closePath();let y=new mi(f,{depth:2.35,bevelEnabled:!1});y.translate(0,.14,-1.35);let m=new w(y,a);m.castShadow=!0,m.receiveShadow=!0;let _=new w(new k(1.75,.06,3.25),l);_.position.set(-.72,1.6,.12),_.rotation.z=.78,_.castShadow=!0;let g=new w(new k(1.75,.06,3.25),l);g.position.set(.72,1.6,.12),g.rotation.z=-.78,g.castShadow=!0;let x=new w(new ee(.045,.045,3.35,8),p);x.rotation.x=Math.PI/2,x.position.set(0,2.22,.12);let v=new w(new ee(.04,.045,2.15,8),p);v.position.set(0,1.16,1.68);let M=new w(new k(.76,1.25,.08),ze(1976635,{roughness:.95}));M.position.set(0,.78,1);let E=new w(new ee(.11,.13,1.25,8),d);E.position.set(-.46,.78,1.05),E.rotation.z=-.18;let b=E.clone();b.position.x=.46,b.rotation.z=.18;let C=n();C.position.set(0,1.93,1.56),r.add(u,m,_,g,x,v,M,E,b,C),[-1.12,1.12].forEach(S=>{let A=new w(new ee(.035,.04,1.15,8),p);A.position.set(S,.66,1.62),A.castShadow=!0,r.add(A)})}let o=new we;{let a=ji((D,N)=>{D.fillStyle="#b68456",D.fillRect(0,0,N,N);for(let q=0;q<8;q++)D.fillStyle=q%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)",D.fillRect(0,q*32,N,29),D.fillStyle="#6b4226",D.fillRect(0,q*32+29,N,3)}),l=ji((D,N)=>{D.fillStyle="#6d3a24",D.fillRect(0,0,N,N);for(let q=0;q<10;q++)D.fillStyle="#432214",D.fillRect(0,q*25.6+22,N,3)}),d=ze(16777215,{map:a,roughness:.84}),p=ze(5123865,{roughness:.86}),u=ze(16777215,{map:l,roughness:.82}),f=ze(7898779,{roughness:.9,flatShading:!0}),y=new w(new k(3.4,.24,3.4),f);y.position.set(0,.12,0),y.receiveShadow=!0,y.castShadow=!0;let m=new w(new k(2.9,1.65,2.8),d);m.position.set(0,1.06,0),m.castShadow=!0,m.receiveShadow=!0,o.add(y,m),[[-1.45,-1.4],[1.45,-1.4],[-1.45,1.4],[1.45,1.4]].forEach(([D,N])=>{let q=new w(new k(.18,1.7,.18),p);q.position.set(D,1.06,N),q.castShadow=!0,o.add(q)});let _=new w(new k(3.08,.12,.14),p);_.position.set(0,1.88,1.4);let g=new w(new k(2.05,.16,3.3),u);g.position.set(-.85,2.34,0),g.rotation.z=.56,g.castShadow=!0;let x=new w(new k(2.05,.16,3.3),u);x.position.set(.85,2.34,0),x.rotation.z=-.56,x.castShadow=!0;let v=new Qn;v.moveTo(-1.45,0),v.lineTo(1.45,0),v.lineTo(0,.96),v.closePath();let M=new mi(v,{depth:2.78,bevelEnabled:!1});M.translate(0,1.88,-1.39);let E=new w(M,ze(14202249,{roughness:.85})),b=new w(new k(.58,2.75,.58),f);b.position.set(1.22,1.61,-.55),b.castShadow=!0;let C=new w(new k(.7,.14,.7),f);C.position.set(1.22,3.01,-.55);let S=new w(new k(.78,1.24,.12),p);S.position.set(-.45,.86,1.42);let A=new w(new k(1.1,.14,.5),p);A.position.set(-.45,.14,1.65);let G=t(.76,.68,5387035);G.position.set(.65,1.11,1.41);let T=t(.84,.72,5387035);T.rotation.y=Math.PI/2,T.position.set(-1.46,1.11,0);let H=n();H.position.set(-.98,1.31,1.48),o.add(_,g,x,E,b,C,S,A,G,T,H)}let c=new we;{let a=ze(6583435,{roughness:.9,flatShading:!0}),l=ze(9741240,{roughness:.85}),d=ze(15195336,{roughness:.88}),p=ze(4138516,{roughness:.86}),u=ze(3359061,{roughness:.75}),f=new w(new k(4,.3,4),a);f.position.set(0,.15,0),f.receiveShadow=!0,f.castShadow=!0;let y=new w(new k(1.4,.14,.55),l);y.position.set(0,.08,2.2);let m=new w(new k(3.5,1.45,3.2),a);m.position.set(0,1.02,-.1),m.castShadow=!0,m.receiveShadow=!0;let _=new w(new k(3.4,.85,3.1),d);_.position.set(0,2.16,-.1),_.castShadow=!0,c.add(f,y,m,_),[[-1.72,-1.68],[1.72,-1.68],[-1.72,1.48],[1.72,1.48]].forEach(([q,X])=>{let z=new w(new k(.22,2.35,.22),p);z.position.set(q,1.46,X),z.castShadow=!0,c.add(z)});let g=new w(new k(3.62,.14,3.32),p);g.position.set(0,1.76,-.1);let x=new Qn;x.moveTo(-1.82,0),x.lineTo(1.82,0),x.lineTo(0,1.35),x.closePath();let v=new mi(x,{depth:3.14,bevelEnabled:!1});v.translate(0,2.58,-1.67);let M=new w(v,d),E=new w(new k(2.55,.18,3.65),u);E.position.set(-1.05,3.2,-.1),E.rotation.z=.65,E.castShadow=!0;let b=new w(new k(2.55,.18,3.65),u);b.position.set(1.05,3.2,-.1),b.rotation.z=-.65,b.castShadow=!0;let C=new w(new k(.76,2.4,.76),a);C.position.set(1.52,1.34,-.65),C.castShadow=!0;let S=new w(new k(.58,1.85,.58),a);S.position.set(1.52,3.14,-.65),S.castShadow=!0;let A=new w(new k(.74,.14,.74),l);A.position.set(1.52,4.09,-.65);let G=new w(new k(.92,1.36,.14),p);G.position.set(0,.99,1.51);let T=new w(new k(1.45,.12,.65),u);T.position.set(0,1.8,1.76),T.rotation.x=.22;let H=t(.68,.74,4138516);H.position.set(-1.05,1.09,1.52);let D=t(.68,.74,4138516);D.position.set(1.05,1.09,1.52);let N=t(.64,.64,4138516);N.position.set(0,2.19,1.46),c.add(g,M,E,b,C,S,A,G,T,H,D,N),[-.78,.78].forEach(q=>{let X=n(16707722,16096779);X.position.set(q,1.39,1.62);let z=new w(new ee(.18,.14,.26,8),l);z.position.set(q*1.15,.44,1.75);let O=new w(new wt(.24,0),ze(1483594));O.position.set(q*1.15,.66,1.75),c.add(X,z,O)})}let h={1:i,2:r,3:o,4:c};return Object.values(h).forEach(a=>{a.visible=!1,a.traverse(l=>{l.isMesh&&s(l,"tent")}),e.add(a)}),i.visible=!0,{group:e,levels:h}}var Xi=[{lv:1,name:"\u5192\u96AA\u5E06\u5E03\u5E33\u7BF7",size:6,wallH:3.8,camD:17.8,targetY:1.45,floorTex:"woodFloor",floorBaseColor:4929057,wallTex:"wallCanvas",trimColor:8740412,showBackWin:!1,showSideWin:!1,showBaseboard:!1},{lv:2,name:"\u96D9\u5C64\u5E06\u5E03\u5927\u5E33\u7BF7",size:7,wallH:4.2,camD:18.6,targetY:1.5,floorTex:"woodFloor",floorBaseColor:6044193,wallTex:"wallCanvas",trimColor:7029286,showBackWin:!0,showSideWin:!1,showBaseboard:!0},{lv:3,name:"\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B",size:8,wallH:4.6,camD:19.5,targetY:1.6,floorTex:"woodFloor",floorBaseColor:6044193,wallTex:"wallWood",trimColor:7029286,showBackWin:!0,showSideWin:!1,showBaseboard:!0},{lv:4,name:"\u77F3\u780C\u838A\u5712\u5B85\u90B8",size:9.5,wallH:5.2,camD:21.2,targetY:1.75,floorTex:"stoneFloor",floorBaseColor:4674921,wallTex:"wallWood",trimColor:4860950,showBackWin:!0,showSideWin:!0,showBaseboard:!0}],Bs=[{id:"bed",name:"\u6696\u85CD\u7761\u888B\u5E8A",icon:"\u{1F6CF}\uFE0F",defaultX:-2.2,defaultZ:-2.2,halfW:.8,halfD:1.1},{id:"rug",name:"\u6696\u6A58\u7DE8\u7E54\u5730\u6BEF",icon:"\u{1F9F6}",defaultX:.5,defaultZ:.5,halfW:1.35,halfD:1.05},{id:"lantern",name:"\u9B54\u6676\u71DF\u71C8\u67B6",icon:"\u{1F3EE}",defaultX:-3,defaultZ:1.8,halfW:.52,halfD:.38},{id:"table",name:"\u539F\u6728\u5C0F\u8336\u51E0",icon:"\u{1FA91}",defaultX:.5,defaultZ:.5,halfW:.72,halfD:.72},{id:"plant",name:"\u7FE0\u7DA0\u76C6\u683D",icon:"\u{1FAB4}",defaultX:2.8,defaultZ:-2.6,halfW:.42,halfD:.42},{id:"trophy",name:"\u9EC3\u91D1\u9B54\u6676",icon:"\u{1F48E}",defaultX:2.8,defaultZ:2.4,halfW:.4,halfD:.4},{id:"hearth",name:"\u77F3\u780C\u6696\u58C1\u7210",icon:"\u{1F525}",defaultX:1,defaultZ:-3.2,halfW:.8,halfD:.45},{id:"chest",name:"\u9435\u7B8D\u5132\u7269\u7BB1",icon:"\u{1F4E6}",defaultX:-3,defaultZ:.2,halfW:.52,halfD:.36}];function Sd({scene:s,camera:e,controls:t,canvas:n,store:i,onOpenChest:r,onExit:o}){let c={woodFloor:ji((Q,le)=>{Q.fillStyle="#b78352",Q.fillRect(0,0,le,le);for(let R=0;R<le;R+=32)Q.fillStyle=R/32%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)",Q.fillRect(0,R,le,30),Q.fillStyle="rgba(65,34,12,0.35)",Q.fillRect(0,R+30,le,2),Q.fillRect(R*7%180+36,R,2,30)},3,3),stoneFloor:ji((Q,le)=>{Q.fillStyle="#64748b",Q.fillRect(0,0,le,le);for(let R=0;R<le;R+=64)for(let B=0;B<le;B+=64)Q.fillStyle=(B+R)/64%2===0?"#7c8ea3":"#6c7e93",Q.fillRect(B+2,R+2,60,60)},3,3),wallWood:ji((Q,le)=>{Q.fillStyle="#d9b991",Q.fillRect(0,0,le,le);for(let R=0;R<le;R+=32)Q.fillStyle=R/32%2===0?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.05)",Q.fillRect(R,0,30,le),Q.fillStyle="rgba(92,55,25,0.22)",Q.fillRect(R+30,0,2,le)},3,1.5),wallCanvas:ji((Q,le)=>{Q.fillStyle="#efe2cc",Q.fillRect(0,0,le,le),Q.strokeStyle="rgba(140,105,65,0.12)";for(let R=0;R<le;R+=16)Q.beginPath(),Q.moveTo(R,0),Q.lineTo(R,le),Q.stroke(),Q.beginPath(),Q.moveTo(0,R),Q.lineTo(le,R),Q.stroke()},3,2.5),rug:ji((Q,le)=>{Q.fillStyle="#ea580c",Q.fillRect(0,0,le,le),Q.strokeStyle="#fde68a",Q.lineWidth=10,Q.strokeRect(18,18,le-36,le-36),Q.fillStyle="#fed7aa",Q.beginPath(),Q.moveTo(le/2,48),Q.lineTo(le-48,le/2),Q.lineTo(le/2,le-48),Q.lineTo(48,le/2),Q.closePath(),Q.fill()},1,1)},h=new we;h.visible=!1,s.add(h);let a=ze(6044193,{roughness:.9}),l=new w(new k(1,.4,1),a);l.position.y=-.2,l.receiveShadow=!0,h.add(l);let d=ze(16777215,{map:c.woodFloor,roughness:.78}),p=new w(new k(1,.04,1),d);p.position.y=.02,p.receiveShadow=!0,h.add(p);let u=new xr(8,8,6220500,9741240);u.position.y=.045,u.material.transparent=!0,u.material.opacity=.35,u.visible=!1,h.add(u);let f=ze(16777215,{map:c.wallWood,roughness:.85}),y=new w(new k(1,1,.2),f);y.receiveShadow=!0,y.castShadow=!0;let m=new w(new k(.2,1,1),f);m.receiveShadow=!0,m.castShadow=!0,h.add(y,m);let _=ze(7029286,{roughness:.85}),g=new w(new k(.26,1,.26),_),x=new w(new k(1,.16,.26),_),v=new w(new k(.26,.16,1),_),M=new w(new k(1,.36,.08),_),E=new w(new k(.08,.36,1),_);h.add(g,x,v,M,E);let b=()=>{let Q=new we,le=new w(new k(1.8,1.55,.24),_),R=new w(new k(1.48,1.26,.26),ze(1981023,{emissive:3718648,emissiveIntensity:.45,roughness:.2})),B=new w(new k(1.52,.07,.28),_),J=new w(new k(.07,1.28,.28),_);return Q.add(le,R,B,J),Q},C=b(),S=b();S.rotation.y=Math.PI/2,h.add(C,S);let A=new we,G=new Gt({color:16498468,side:Bn}),T=new w(new rn(1,.08),G);T.rotation.x=-Math.PI/2;let H=new w(new rn(1,.08),G);H.rotation.x=-Math.PI/2;let D=new w(new rn(.08,1),G);D.rotation.x=-Math.PI/2;let N=new w(new rn(.08,1),G);N.rotation.x=-Math.PI/2,A.add(T,H,D,N),A.position.y=.065,A.visible=!1,h.add(A);let q=[];function X(Q){let le=new we,R=ze(9263922,{roughness:.85}),B=ze(5387035,{roughness:.88}),J=ze(4674921,{roughness:.35,metalness:.8}),pe=ze(16498468,{roughness:.25,metalness:.78}),fe=ze(16710127,{roughness:.92});if(Q==="bed"){[[-.7,-.98],[.7,-.98],[-.7,.98],[.7,.98]].forEach(([Ye,ut])=>{let Pt=ut<0,tt=new w(new ee(.055,.065,Pt?.96:.56,8),B);tt.position.set(Ye,Pt?.48:.28,ut),tt.castShadow=!0;let _t=new w(new Re(.07,8,8),R);_t.position.set(Ye,Pt?.98:.58,ut),le.add(tt,_t)});let xe=new w(new k(1.44,.18,1.98),B);xe.position.y=.22,xe.castShadow=!0;let He=new w(new k(1.44,.1,.08),B);He.position.set(0,.84,-.98);for(let Ye=-.45;Ye<=.46;Ye+=.225){let ut=new w(new k(.07,.46,.04),R);ut.position.set(Ye,.58,-.98),le.add(ut)}let Le=new w(new k(1.44,.22,.07),B);Le.position.set(0,.4,.98);let ke=new w(new k(1.34,.18,1.88),ze(16317180,{roughness:.9}));ke.position.y=.38;let Ne=new w(new k(1.4,.2,1.24),ze(165063,{roughness:.85}));Ne.position.set(0,.4,.34),Ne.castShadow=!0;let Fe=new w(new k(1.42,.06,.22),ze(12248829,{roughness:.88}));Fe.position.set(0,.49,-.2);let Ge=new w(new k(.56,.13,.36),fe);Ge.position.set(-.34,.52,-.7),Ge.rotation.x=.16;let qe=Ge.clone();qe.position.x=.34,le.add(xe,He,Le,ke,Ne,Fe,Ge,qe)}else if(Q==="rug"){let xe=new w(new k(2.56,.03,1.96),ze(16777215,{map:c.rug,roughness:.95}));xe.position.y=.045,xe.receiveShadow=!0,le.add(xe);for(let He=-.84;He<=.86;He+=.18)[-1.33,1.33].forEach(Le=>{let ke=new w(new ee(.015,.015,.11,6),fe);ke.rotation.z=Math.PI/2,ke.position.set(Le,.04,He),le.add(ke)})}else if(Q==="lantern"){let xe=new w(new ee(.24,.3,.1,8),B);xe.position.y=.05;let He=new w(new ee(.14,.2,.1,8),J);He.position.y=.14;let Le=new w(new ee(.04,.055,1.72,10),J);Le.position.y=1,Le.castShadow=!0;let ke=new w(new k(.46,.05,.05),J);ke.position.set(.2,1.82,0);let Ne=new w(new k(.26,.035,.035),J);Ne.position.set(.12,1.7,0),Ne.rotation.z=.72;let Fe=new w(new ee(.015,.015,.14,6),J);Fe.position.set(.38,1.74,0);let Ge=new w(new Qe(.18,.12,6),J);Ge.position.set(.38,1.66,0);let qe=new w(new ee(.14,.12,.05,6),J);qe.position.set(.38,1.34,0);let Ye=new w(new Dt(.12,0),ze(6220500,{emissive:1357990,emissiveIntensity:1.8,roughness:.15}));Ye.position.set(.38,1.5,0),le.add(xe,He,Le,ke,Ne,Fe,Ge,qe,Ye),q.push({type:"spin",mesh:Ye})}else if(Q==="table"){let xe=new w(new ee(.68,.65,.08,24),R);xe.position.y=.62,xe.castShadow=!0,xe.receiveShadow=!0;let He=new w(new ee(.55,.55,.06,20),B);He.position.y=.56;let Le=new w(new ee(.09,.13,.48,12),B);Le.position.y=.32,Le.castShadow=!0;for(let ut=0;ut<4;ut++){let Pt=ut/4*Math.PI*2+Math.PI/4,tt=new w(new k(.09,.07,.34),B);tt.position.set(Math.cos(Pt)*.2,.04,Math.sin(Pt)*.2),tt.rotation.y=-Pt+Math.PI/2,le.add(tt)}let ke=new w(new ee(.11,.08,.02,12),fe);ke.position.set(.22,.67,.14);let Ne=new w(new ee(.07,.06,.12,10),ze(3718648));Ne.position.set(.22,.73,.14);let Fe=new w(new k(.32,.05,.22),ze(11817737));Fe.position.set(-.2,.685,-.08),Fe.rotation.y=.35;let Ge=new w(new k(.28,.04,.2),ze(1920728));Ge.position.set(-.18,.73,-.06),Ge.rotation.y=.18;let qe=new w(new ee(.035,.04,.12,8),fe);qe.position.set(.05,.72,-.22);let Ye=new w(new Qe(.022,.06,6),new Gt({color:16498468}));Ye.position.set(.05,.8,-.22),le.add(xe,He,Le,ke,Ne,Fe,Ge,qe,Ye)}else if(Q==="plant"){let xe=new w(new ee(.27,.19,.34,14),ze(11817737,{roughness:.78}));xe.position.y=.17,xe.castShadow=!0;let He=new w(new ee(.3,.28,.07,14),ze(12730636,{roughness:.75}));He.position.y=.35;let Le=new w(new ee(.25,.25,.04,12),ze(4137748,{roughness:.95}));Le.position.y=.36;let ke=new w(new ee(.035,.045,.28,8),ze(5078031));ke.position.y=.48,le.add(xe,He,Le,ke);for(let Ne=0;Ne<8;Ne++){let Fe=Ne/8*Math.PI*2,Ge=new w(new Re(.16,8,6),ze(Ne%2===0?2278750:1483594,{roughness:.75}));Ge.scale.set(.75,.22,1.75),Ge.position.set(Math.cos(Fe)*.2,.56+Ne%2*.12,Math.sin(Fe)*.2),Ge.rotation.y=-Fe+Math.PI/2,Ge.rotation.x=Ne%2===0?.45:.25,Ge.castShadow=!0,le.add(Ge)}}else if(Q==="trophy"){let xe=new w(new ee(.32,.36,.12,8),ze(3359061));xe.position.y=.06;let He=new w(new ee(.24,.28,.5,8),ze(4674921));He.position.y=.36,He.castShadow=!0;let Le=new w(new ee(.3,.26,.08,8),pe);Le.position.y=.64;let ke=new w(new k(.22,.12,.03),pe);ke.position.set(0,.36,.26);let Ne=new w(new Dt(.24,0),ze(16436245,{emissive:16096779,emissiveIntensity:1.25,metalness:.4,roughness:.15}));Ne.position.y=.96,le.add(xe,He,Le,ke,Ne),q.push({type:"spin",mesh:Ne})}else if(Q==="hearth"){let xe=ze(6583435,{roughness:.92,flatShading:!0}),He=ze(4674921,{roughness:.94,flatShading:!0}),Le=new w(new k(1.66,.12,.92),He);Le.position.set(0,.06,.06),Le.receiveShadow=!0;let ke=new w(new k(1.48,1.18,.7),xe);ke.position.y=.68,ke.castShadow=!0;let Ne=new w(new k(1.64,.12,.8),B);Ne.position.set(0,1.32,.02),Ne.castShadow=!0;let Fe=new w(new ee(.34,.52,2,4),xe);Fe.rotation.y=Math.PI/4,Fe.position.y=2.34,Fe.castShadow=!0;let Ge=new w(new k(.84,.62,.26),ze(988970));Ge.position.set(0,.44,.26);let qe=new w(new ee(.06,.06,.56,8),B);qe.rotation.z=Math.PI/2,qe.position.set(0,.18,.3);let Ye=new w(new Qe(.22,.44,7),new Gt({color:16747039}));Ye.position.set(0,.4,.32),[-.52,.52].forEach(Pt=>{let tt=new w(new ee(.03,.05,.14,8),pe);tt.position.set(Pt,1.45,.1),le.add(tt)});let ut=new w(new k(.36,.28,.04),B);ut.position.set(0,1.54,.12),le.add(Le,ke,Ne,Fe,Ge,qe,Ye,ut),q.push({type:"flame",mesh:Ye})}else if(Q==="chest"){[[-.42,-.24],[.42,-.24],[-.42,.24],[.42,.24]].forEach(([Ge,qe])=>{let Ye=new w(new k(.11,.08,.11),J);Ye.position.set(Ge,.04,qe),le.add(Ye)});let xe=new w(new k(.92,.42,.58),B);xe.position.y=.27,xe.castShadow=!0,xe.receiveShadow=!0;let He=new w(new k(.94,.04,.6),R);He.position.y=.27;let Le=new w(new ee(.29,.29,.92,16,1,!1,0,Math.PI),R);Le.rotation.z=Math.PI/2,Le.position.y=.48,Le.castShadow=!0,[-.27,.27].forEach(Ge=>{let qe=new w(new k(.075,.44,.61),J);qe.position.set(Ge,.28,0);let Ye=new w(new ee(.302,.302,.075,16,1,!1,0,Math.PI),J);Ye.rotation.z=Math.PI/2,Ye.position.set(Ge,.48,0);let ut=new w(new Re(.018,6,6),pe);ut.position.set(Ge,.32,.31);let Pt=ut.clone();Pt.position.z=-.31,le.add(qe,Ye,ut,Pt)}),[-.47,.47].forEach(Ge=>{let qe=new w(new k(.03,.14,.14),J);qe.position.set(Ge,.3,0);let Ye=new w(new Ut(.065,.014,6,12),pe);Ye.rotation.y=Math.PI/2,Ye.position.set(Ge+(Ge<0?-.02:.02),.26,0),le.add(qe,Ye)});let ke=new w(new k(.95,.055,.61),J);ke.position.y=.48;let Ne=new w(new k(.14,.18,.04),pe);Ne.position.set(0,.45,.31);let Fe=new w(new k(.03,.06,.02),ze(988970));Fe.position.set(0,.43,.33),le.add(xe,He,Le,ke,Ne,Fe)}return le}let z=0,O=Xi[0].size,V=Xi[0].wallH,$=O/2,de=!1,P=null,U=null,j=new Map;function ce(Q){let le=j.get(Q);if(le&&le.customFurnId){let R=An.find(J=>J.id===le.customFurnId),B=Ns[le.customFurnId]||{halfW:.6,halfD:.6};return R?{id:R.id,name:R.name,icon:R.icon,halfW:B.halfW,halfD:B.halfD}:null}return Bs.find(R=>R.id===Q)||null}function F(Q,le=0){let R=ce(Q);if(!R)return{hw:.6,hd:.6};let B=Math.abs(Math.cos(le)),J=Math.abs(Math.sin(le));return{hw:R.halfW*B+R.halfD*J,hd:R.halfW*J+R.halfD*B}}function ae(Q,le,R,B,J=!1){let{hw:pe,hd:fe}=F(Q,le),He=Xi[z].showBaseboard?.08:.04,Le=-$+He+pe,ke=$-.04-pe,Ne=-$+He+fe,Fe=$-.04-fe,Ge=J?Math.round(R*2)/2:R,qe=J?Math.round(B*2)/2:B;return{x:ct.clamp(Ge,Le,ke),z:ct.clamp(qe,Ne,Fe)}}let Y="";function Z(){let Q={},le=[];j.forEach((B,J)=>{let pe={x:Math.round(B.group.position.x*1e3)/1e3,z:Math.round(B.group.position.z*1e3)/1e3,rotRad:Math.round((Number(B.rotRad)||0)*1e4)/1e4};B.customFurnId?le.push({uid:J,furnId:B.customFurnId,...pe}):Q[J]=pe});let R={placed:Q,customPlaced:le,themeIdx:U};Y=JSON.stringify(R),i.saveTentLayout(R)}function re(){if(!P||!j.has(P)){A.visible=!1;return}let Q=j.get(P),{hw:le,hd:R}=F(P,Q.rotRad),B=le*2,J=R*2;T.scale.set(B+.08,1,1),T.position.set(0,0,-R),H.scale.set(B+.08,1,1),H.position.set(0,0,R),D.scale.set(1,J+.08,1),D.position.set(-le,0,0),N.scale.set(1,J+.08,1),N.position.set(le,0,0),A.position.set(Q.group.position.x,.065,Q.group.position.z),A.visible=!0}let me=document.getElementById("tentFurnCatalog"),se=document.getElementById("tentSelBar"),L=document.getElementById("tentSelTitle"),ue=document.getElementById("tentLevelBadge"),te=document.getElementById("btnRotateFloat"),ie=document.getElementById("tentRotSlider"),ge=document.getElementById("tentRotDeg");function Se(){if(!P||!j.has(P))return;let Q=j.get(P),le=(Math.round((Number(Q.rotRad)||0)*180/Math.PI)%360+360)%360;ie&&document.activeElement!==ie&&(ie.value=String(le)),ge&&(ge.textContent=`${le}\xB0`)}function Ae(){if(me){let Q=Bs.map(B=>{let J=j.has(B.id),pe=P===B.id;return`<button type="button" class="tent-furn-chip ${J?"placed":""} ${pe?"selected":""}" data-fid="${B.id}"><span>${B.icon}</span><small>${B.name}</small></button>`}).join(""),le=i.camp?.bag||{},R=An.filter(B=>(le[B.id]||0)>0).map(B=>`<button type="button" class="tent-furn-chip" data-cfurn="${B.id}"><span>${B.icon}</span><small>${B.name} \xD7${le[B.id]}</small></button>`).join("");me.innerHTML=Q+R,me.querySelectorAll("[data-fid]").forEach(B=>{B.onclick=()=>Ue(B.dataset.fid)}),me.querySelectorAll("[data-cfurn]").forEach(B=>{B.onclick=()=>Xe(B.dataset.cfurn)})}if(se)if(P&&j.has(P)){let Q=ce(P);se.classList.add("show"),L&&(L.textContent=Q?`${Q.icon} ${Q.name}`:"\u5BB6\u5177"),Se()}else se.classList.remove("show")}function Ie(Q){P=Q,u.visible=!!Q,re(),Ae()}function Xe(Q){let le=An.find(pe=>pe.id===Q);if(!le)return;if(i.getTotalItemCount(Q)<=0){i.toast(`\u80CC\u5305\u6C92\u6709\u300C${le.name}\u300D`);return}i.consumeItem(Q,1);let R=`cfurn_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,B=Wi(Q);B.traverse(pe=>{pe.isMesh&&(pe.userData.furnId=R)}),h.add(B),j.set(R,{group:B,rotRad:0,customFurnId:Q});let J=ae(R,0,0,0,!1);B.position.set(J.x,0,J.z),Ie(R),Z(),i.toast(`\u5DF2\u64FA\u653E\u300C${le.name}\u300D`)}function Ue(Q){let le=Bs.find(R=>R.id===Q);if(le)if(j.has(Q))Ie(Q),i.toast(`\u5DF2\u9078\u53D6\u300C${le.name}\u300D\uFF0C\u518D\u6309\u4F4F\u50A2\u4FF1\u5373\u53EF\u62D6\u79FB`);else{let R=X(Q),B=ae(Q,0,le.defaultX,le.defaultZ,!1);R.position.set(B.x,0,B.z),R.traverse(J=>{J.isMesh&&(J.userData.furnId=Q)}),h.add(R),j.set(Q,{group:R,rotRad:0}),Ie(Q),Z(),i.toast(`\u5DF2\u64FA\u653E\u300C${le.name}\u300D`)}}function K(){j.forEach(le=>h.remove(le.group)),j.clear();let Q=i.camp.tentLayout||null;Y=JSON.stringify(Q),Q&&Q.placed&&typeof Q.placed=="object"?(U=typeof Q.themeIdx=="number"?Q.themeIdx:null,Object.entries(Q.placed).forEach(([le,R])=>{if(!Bs.some(fe=>fe.id===le))return;let B=X(le),J=Number.isFinite(Number(R.rotRad))?Number(R.rotRad):(Number(R.rotIdx)||0)*(Math.PI/2),pe=ae(le,J,Number(R.x)||0,Number(R.z)||0,!1);B.position.set(pe.x,0,pe.z),B.rotation.y=J,B.traverse(fe=>{fe.isMesh&&(fe.userData.furnId=le)}),h.add(B),j.set(le,{group:B,rotRad:J})}),Array.isArray(Q.customPlaced)&&Q.customPlaced.forEach(le=>{if(!(!le||!le.uid||!An.some(R=>R.id===le.furnId)))try{let R=Wi(le.furnId),B=Number(le.rotRad)||0;R.traverse(pe=>{pe.isMesh&&(pe.userData.furnId=le.uid)}),h.add(R),j.set(le.uid,{group:R,rotRad:B,customFurnId:le.furnId});let J=ae(le.uid,B,Number(le.x)||0,Number(le.z)||0,!1);R.position.set(J.x,0,J.z),R.rotation.y=B}catch(R){console.warn("Failed to restore custom tent furniture:",le,R)}})):(U=null,["rug","bed","table","lantern","plant","chest"].forEach(le=>{let R=Bs.find(pe=>pe.id===le),B=X(le),J=ae(le,0,R.defaultX,R.defaultZ,!1);B.position.set(J.x,0,J.z),B.traverse(pe=>{pe.isMesh&&(pe.userData.furnId=le)}),h.add(B),j.set(le,{group:B,rotRad:0})})),Ae()}function ve(){let Q=Xi[z],R=window.innerWidth/Math.max(1,window.innerHeight)<1?Q.camD:Q.camD*.76;t.target.set(0,Q.targetY,0),e.position.set(R*.58,Q.targetY+R*.58,R*.58),t.minDistance=8,t.maxDistance=30,t.minPolarAngle=Math.PI*.16,t.maxPolarAngle=Math.PI*.44,t.minAzimuthAngle=Math.PI*.06,t.maxAzimuthAngle=Math.PI*.44,t.enablePan=!1,t.update()}function De(Q){Q===0?(d.map=c.woodFloor,f.map=c.wallWood):Q===1?(d.map=c.woodFloor,f.map=c.wallCanvas):(d.map=c.stoneFloor,f.map=c.wallWood),d.map.repeat.set(O/2.6,O/2.6),f.map.repeat.set(O/2.6,V/3),d.needsUpdate=!0,f.needsUpdate=!0}let ye=-1;function _e(Q){let le=Math.max(0,Math.min(Xi.length-1,(Q||1)-1));if(le===ye)return;ye=le,z=le;let R=Xi[le];O=R.size,V=R.wallH,$=O/2,l.scale.set(O+.4,1,O+.4),a.color.setHex(R.floorBaseColor),p.scale.set(O,1,O),d.map=c[R.floorTex],d.map.repeat.set(O/2.6,O/2.6),d.needsUpdate=!0,y.scale.set(O+.2,V,1),y.position.set(0,V/2,-$-.1),m.scale.set(1,V,O+.2),m.position.set(-$-.1,V/2,0),f.map=c[R.wallTex],f.map.repeat.set(O/2.6,V/3),f.needsUpdate=!0,U!==null&&De(U),_.color.setHex(R.trimColor),g.scale.set(1,V+.12,1),g.position.set(-$-.09,V/2+.04,-$-.09),x.scale.set(O+.28,1,1),x.position.set(0,V+.04,-$-.1),v.scale.set(1,1,O+.28),v.position.set(-$-.1,V+.04,0),M.visible=R.showBaseboard,E.visible=R.showBaseboard,M.scale.set(O,1,1),M.position.set(0,.2,-$+.02),E.scale.set(1,1,O),E.position.set(-$+.02,.2,0),C.visible=R.showBackWin,R.showBackWin&&C.position.set(-1,2.6,-$-.09),S.visible=R.showSideWin,R.showSideWin&&S.position.set(-$-.09,2.6,.8);let B=u.visible;h.remove(u),u=new xr(O,Math.round(O),6220500,9741240),u.position.y=.045,u.material.transparent=!0,u.material.opacity=.35,u.visible=B,h.add(u),j.forEach((J,pe)=>{let fe=ae(pe,J.rotRad,J.group.position.x,J.group.position.z,!1);J.group.position.set(fe.x,0,fe.z)}),re(),ue&&(ue.textContent=`\u26FA Lv.${R.lv} ${R.name} (${R.size}\xD7${R.size})`)}let Te=new Hs,Et=new Ee,lt=new Jt(new I(0,1,0),-.04),W=new I,Ce=new I,Oe=null,Ve=null,oe=!1,it=Q=>{Et.x=Q.clientX/window.innerWidth*2-1,Et.y=-(Q.clientY/window.innerHeight)*2+1,Te.setFromCamera(Et,e)},rt=()=>{let Q=[];return j.forEach(le=>le.group.traverse(R=>{R.isMesh&&Q.push(R)})),Q};n.addEventListener("pointerdown",Q=>{if(de&&(Oe={x:Q.clientX,y:Q.clientY},oe=!1,P&&j.has(P))){it(Q);let le=Te.intersectObjects(rt(),!1);if(le.length>0&&le[0].object.userData.furnId===P){Ve=P,t.enabled=!1;let R=j.get(Ve);Te.ray.intersectPlane(lt,W)?Ce.set(R.group.position.x-W.x,0,R.group.position.z-W.z):Ce.set(0,0,0);try{n.setPointerCapture(Q.pointerId)}catch{}Q.stopPropagation()}}},{capture:!0}),n.addEventListener("pointermove",Q=>{if(!(!de||!Ve||!j.has(Ve))&&(it(Q),Te.ray.intersectPlane(lt,W))){let le=j.get(Ve),R=ae(Ve,le.rotRad,W.x+Ce.x,W.z+Ce.z,!0);(le.group.position.x!==R.x||le.group.position.z!==R.z)&&(le.group.position.set(R.x,0,R.z),A.position.set(R.x,.065,R.z),oe=!0)}});let pt=Q=>{if(!de)return;if(Ve){Ve=null,t.enabled=!0;try{n.releasePointerCapture(Q.pointerId)}catch{}oe&&(Z(),i.toast("\u5DF2\u79FB\u52D5\u4F4D\u7F6E")),Oe=null;return}if(!Oe||Math.hypot(Q.clientX-Oe.x,Q.clientY-Oe.y)>8){Oe=null;return}Oe=null,it(Q);let le=Te.intersectObjects(rt(),!1);if(le.length>0&&le[0].object.userData.furnId){let R=le[0].object.userData.furnId;if(R!==P){let B=ce(R);Ie(R),B&&i.toast(`\u5DF2\u9078\u53D6\u300C${B.name}\u300D\uFF0C\u518D\u6309\u4F4F\u50A2\u4FF1\u5373\u53EF\u62D6\u79FB`)}}else P&&Ie(null)};n.addEventListener("pointerup",pt),n.addEventListener("pointercancel",()=>{Ve&&(Ve=null,t.enabled=!0),Oe=null});let an=(Q,le=!0)=>{if(!P||!j.has(P))return;let R=j.get(P),B=(Math.round(Number(Q)||0)%360+360)%360;R.rotRad=B*(Math.PI/180),R.group.rotation.y=R.rotRad;let J=ae(P,R.rotRad,R.group.position.x,R.group.position.z,!1);R.group.position.set(J.x,0,J.z),re(),ie&&document.activeElement!==ie&&(ie.value=String(B)),ge&&(ge.textContent=`${B}\xB0`),le&&Z()},tn=0,At=Q=>{Q&&(Q.stopPropagation(),Q.preventDefault());let le=Date.now();if(le-tn<140||(tn=le,!P||!j.has(P)))return;let R=j.get(P),B=Math.round((Number(R.rotRad)||0)*180/Math.PI);an(B+15,!0)};ie&&(ie.addEventListener("pointerdown",Q=>Q.stopPropagation()),ie.addEventListener("input",()=>an(ie.value,!1)),ie.addEventListener("change",()=>an(ie.value,!0))),te&&(te.addEventListener("pointerdown",Q=>Q.stopPropagation()),te.addEventListener("pointerup",At),te.onclick=At);let Ct=document.getElementById("btnTentRotateBar");Ct&&(Ct.addEventListener("pointerdown",Q=>Q.stopPropagation()),Ct.onclick=At);let Fn=document.getElementById("btnTentStore");Fn&&(Fn.onclick=()=>{if(!P||!j.has(P))return;let Q=j.get(P);h.remove(Q.group),j.delete(P),Q.customFurnId&&i.addItem("bag",Q.customFurnId,1),i.toast("\u{1F4E6} \u5DF2\u5C07\u50A2\u4FF1\u6536\u56DE\u5132\u85CF\u5BA4"),Ie(null),Z()});let pn=document.getElementById("btnTentDone");pn&&(pn.onclick=()=>Ie(null));let vn=document.getElementById("btnTentResetCam");vn&&(vn.onclick=()=>ve());let Cn=document.getElementById("btnTentTheme");Cn&&(Cn.onclick=()=>{U=((U??0)+1)%3,De(U),Z(),i.toast(["\u4E3B\u984C\uFF1A\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B","\u4E3B\u984C\uFF1A\u7D93\u5178\u7C73\u767D\u5E06\u5E03\u5E33\u7BF7","\u4E3B\u984C\uFF1A\u5192\u96AA\u77F3\u78DA\u5730\u677F"][U])});let Pn=document.getElementById("btnExitTent");Pn&&(Pn.onclick=()=>{Ie(null),o&&o()});let Os=document.getElementById("btnTentChest");Os&&(Os.onclick=()=>r&&r()),_e(i.getTentLevel()),K();let Yi=new I,Mi=-9999,Fs=-9999;function wi(){if(Ve)return;_e(i.getTentLevel()),JSON.stringify(i.camp.tentLayout||null)!==Y&&(K(),De(U!==null?U:Xi[z].theme))}return{tentGroup:h,applyLevel:_e,resetCamera:ve,syncFromState:wi,getBuiltInCatalogStatus(){return Bs.map(Q=>({id:Q.id,name:Q.name,icon:Q.icon,placed:j.has(Q.id)}))},togglePlaceFurniture:Ue,placeCraftFurnitureInTent:Xe,setActive(Q){de=Q,h.visible=Q,document.body.classList.toggle("in-tent",Q);let le=document.getElementById("tentDecorOverlay");le&&le.classList.toggle("show",Q);let R=document.querySelector(".top-hud");R&&(R.style.display=Q?"none":"");let B=document.querySelector(".control-hint");if(B&&(B.style.display=Q?"none":""),Q){let J=document.getElementById("campBuildOverlay");J&&J.classList.remove("show"),document.body.classList.remove("in-build"),_e(i.getTentLevel()),wi(),ve()}else Ie(null),t.enablePan=!0,te&&te.classList.remove("show")},update(Q,le){if(de&&(q.forEach(R=>{R.type==="spin"&&(R.mesh.rotation.y+=Q*1.4),R.type==="flame"&&R.mesh.scale.set(1,.85+Math.sin(le*10)*.2,1)}),te))if(P&&j.has(P)&&!Ve){let R=j.get(P);Yi.set(R.group.position.x,.06,R.group.position.z).project(e);let B=Math.round((Yi.x*.5+.5)*window.innerWidth),J=Math.round((-Yi.y*.5+.5)*window.innerHeight+42);(Math.abs(B-Mi)>=1||Math.abs(J-Fs)>=1)&&(Mi=B,Fs=J,te.style.left=`${B}px`,te.style.top=`${J}px`),te.classList.add("show")}else te.classList.remove("show")}}}var yi=[{id:"tent",label:"\u26FA \u5192\u96AA\u5E33\u7BF7",pos:new I(1.2,0,-11),labelY:2.8},{id:"farm",label:"\u{1F331} \u6236\u5916\u8FB2\u5730",pos:new I(-2.4,0,-1.8),labelY:3.3},{id:"forest",label:"\u{1F332} \u5CF6\u5DBC\u6797\u5834",pos:new I(6.6,0,5.2),labelY:2.8},{id:"campfire",label:"\u{1F525} \u71DF\u706B\uFF06\u6599\u7406",pos:new I(3.4,0,-7.2),labelY:2.2},{id:"animals",label:"\u{1F95A} \u5B75\u86CB\u8207\u7267\u5834",pos:new I(-2.4,0,5.2),labelY:.7},{id:"merchant",label:"\u2693 \u78BC\u982D\u5546\u5E97",pos:new I(-2.8,0,-12.8),labelY:2.3},{id:"airship",label:"\u{1F388} \u98DB\u8247\u78BC\u982D",pos:new I(7.5,.2,-1.6),labelY:2.9}];function c0(s){s&&s.traverse(e=>{e.geometry&&typeof e.geometry.dispose=="function"&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(n=>{n&&(e.isSprite&&n.map&&typeof n.map.dispose=="function"&&n.map.dispose(),typeof n.dispose=="function"&&n.dispose())})})}function ei(s){if(s)for(;s.children.length;){let e=s.children[0];s.remove(e),c0(e)}}function Vt(s,e,t=1,n=1){let i=document.createElement("canvas");i.width=s,i.height=s;let r=i.getContext("2d");e(r,s);let o=new Oi(i);return o.wrapS=pi,o.wrapT=pi,o.repeat.set(t,n),o.colorSpace=Mt,o.needsUpdate=!0,o}var je=(()=>{let s=(v,M,E,b,C,S)=>{let A=v.createRadialGradient(M,E,0,M,E,b);A.addColorStop(0,C),A.addColorStop(1,S),v.fillStyle=A,v.beginPath(),v.arc(M,E,b,0,Math.PI*2),v.fill()},e=(v,M,E,b,C,S,A)=>{let G=[0],T=[0];E-C<0&&G.push(M),E+C>M&&G.push(-M),b-C<0&&T.push(M),b+C>M&&T.push(-M);for(let H of G)for(let D of T)s(v,E+H,b+D,C,S,A)},t=Vt(1024,(v,M)=>{v.fillStyle="#3f8258",v.fillRect(0,0,M,M);for(let E=0;E<140;E++){let b=(Math.sin(E*12.9898)*43758.5453%1+1)%1*M,C=(Math.sin(E*78.233)*19283.13%1+1)%1*M,S=48+E%64;e(v,M,b,C,S,E%2===0?"rgba(92,168,112,0.18)":"rgba(38,88,56,0.16)","rgba(63,130,88,0)")}for(let E=0;E<520;E++){let b=(Math.sin(E*45.1)*9182.3%1+1)%1*M,C=(Math.sin(E*91.7)*3719.7%1+1)%1*M,S=6+E%10;e(v,M,b,C,S,E%3===0?"rgba(167,243,208,0.14)":"rgba(74,158,104,0.16)","rgba(63,130,88,0)")}v.lineCap="round";for(let E=0;E<900;E++){let b=(Math.sin(E*27.3+.7)*51823.7%1+1)%1*M,C=(Math.sin(E*63.9+1.9)*29173.3%1+1)%1*M,S=7+E%9,A=((Math.sin(E*11.1)+1)*.5-.5)*6,G=E%3===0?"rgba(134,239,172,0.22)":E%2===0?"rgba(52,120,76,0.25)":"rgba(92,175,118,0.22)",T=[0],H=[0];b-S<0&&T.push(M),b+S>M&&T.push(-M),C-S<0&&H.push(M),C+S>M&&H.push(-M),v.strokeStyle=G,v.lineWidth=1.6+E%2*.8;for(let D of T)for(let N of H)v.beginPath(),v.moveTo(b+D,C+N),v.lineTo(b+D+A,C+N-S),v.stroke()}},4,4);t.anisotropy=4;let n=Vt(256,(v,M)=>{v.fillStyle="#cfd8e3",v.fillRect(0,0,M,M);for(let E=0;E<80;E++){let b=(Math.sin(E*19.7)*24182.3%1+1)%1*M,C=(Math.sin(E*53.3)*17192.7%1+1)%1*M,S=16+E%28;s(v,b,C,S,E%2===0?"rgba(100,116,139,0.22)":"rgba(248,250,252,0.24)","rgba(207,216,227,0)")}for(let E=0;E<140;E++){let b=(Math.sin(E*31.3)*11923.1%1+1)%1*M,C=(Math.sin(E*67.1)*28192.7%1+1)%1*M;s(v,b,C,4+E%5,"rgba(255,255,255,0.16)","rgba(255,255,255,0)")}},2,2),i=Vt(256,(v,M)=>{v.fillStyle="#9b6d43",v.fillRect(0,0,M,M);let E=32;for(let b=0;b<M/E;b++){let C=b*E,S=v.createLinearGradient(0,C,0,C+E);S.addColorStop(0,"rgba(69,26,3,0.16)"),S.addColorStop(.15,b%2===0?"rgba(255,235,205,0.07)":"rgba(69,26,3,0.04)"),S.addColorStop(.85,"rgba(0,0,0,0)"),S.addColorStop(1,"rgba(45,20,6,0.26)"),v.fillStyle=S,v.fillRect(0,C,M,E);for(let A=0;A<10;A++)s(v,(A*37+b*23)%M,C+8+A*7%16,14,"rgba(69,26,3,0.08)","rgba(69,26,3,0)")}},1,1),r=Vt(256,(v,M)=>{let b=M/8;for(let C=0;C<8;C++){let S=v.createLinearGradient(C*b,0,(C+1)*b,0),A=C%2===0?"#dc2626":"#fef3c7",G=C%2===0?"#b91c1c":"#fde68a";S.addColorStop(0,G),S.addColorStop(.5,A),S.addColorStop(1,G),v.fillStyle=S,v.fillRect(C*b,0,b+1,M)}},1,1),o=Vt(128,(v,M)=>{v.fillStyle="#ffffff",v.fillRect(0,0,M,M);for(let E=0;E<M;E+=20){let b=v.createLinearGradient(0,E,0,E+20);b.addColorStop(0,"rgba(0,0,0,0.14)"),b.addColorStop(.5,"rgba(0,0,0,0)"),b.addColorStop(1,"rgba(0,0,0,0.14)"),v.fillStyle=b,v.fillRect(0,E,M,20)}for(let E=0;E<40;E++)s(v,E*37%M,E*53%M,6,"rgba(0,0,0,0.08)","rgba(0,0,0,0)")},1,1),c=Vt(256,(v,M)=>{let E=v.createLinearGradient(0,0,0,M);E.addColorStop(0,"#d6c5b8"),E.addColorStop(.6,"#c2ac9b"),E.addColorStop(1,"#a68e7c"),v.fillStyle=E,v.fillRect(0,0,M,M);for(let b=0;b<M;b+=64)v.fillStyle="rgba(80,60,45,0.12)",v.fillRect(b,0,2,M);for(let b=0;b<40;b++)s(v,b*41%M,b*67%M,18,"rgba(255,248,242,0.1)","rgba(255,248,242,0)")},1,1),h=Vt(128,(v,M)=>{v.fillStyle="#ffffff",v.fillRect(0,0,M,M);for(let E=0;E<55;E++){let b=(Math.sin(E*19.1)*19283.7%1+1)%1*M,C=(Math.sin(E*47.7)*43758.5%1+1)%1*M;s(v,b,C,14,E%2===0?"rgba(0,0,0,0.06)":"rgba(255,255,255,0.18)","rgba(255,255,255,0)")}},1,1),a=Vt(128,(v,M)=>{v.fillStyle="#ffffff",v.fillRect(0,0,M,M);for(let E=0;E<65;E++){let b=(Math.sin(E*23.1)*19283.7%1+1)%1*M,C=(Math.sin(E*61.7)*43758.5%1+1)%1*M;s(v,b,C,12,E%2===0?"rgba(0,0,0,0.07)":"rgba(255,255,255,0.14)","rgba(255,255,255,0)")}},1,1),l=Vt(128,(v,M)=>{v.fillStyle="#f8fafc",v.fillRect(0,0,M,M),[[26,30,22],[90,38,24],[54,88,25],[108,98,17]].forEach(([b,C,S])=>{s(v,b,C,S,"rgba(30,41,59,0.94)","rgba(30,41,59,0)")})},1,1),d=Vt(128,(v,M)=>{v.clearRect(0,0,M,M);let E=v.createRadialGradient(M*.5,M*.72,4,M*.5,M*.52,M*.48);E.addColorStop(0,"rgba(255,255,235,1)"),E.addColorStop(.32,"rgba(253,224,71,0.92)"),E.addColorStop(.62,"rgba(249,115,22,0.58)"),E.addColorStop(.88,"rgba(239,68,68,0.14)"),E.addColorStop(1,"rgba(239,68,68,0)"),v.fillStyle=E,v.fillRect(0,0,M,M)},1,1),p=Vt(128,(v,M)=>{v.fillStyle="#6d3b1a",v.fillRect(0,0,M,M);for(let E=0;E<M;E+=12){let b=v.createLinearGradient(E,0,E+12,0);b.addColorStop(0,"rgba(30,15,5,0.22)"),b.addColorStop(.5,"rgba(180,110,60,0.12)"),b.addColorStop(1,"rgba(30,15,5,0.22)"),v.fillStyle=b,v.fillRect(E,0,12,M)}},1,1),u=Vt(128,(v,M)=>{v.fillStyle="#ffffff",v.fillRect(0,0,M,M);for(let E=0;E<70;E++){let b=(Math.sin(E*15.7)*29182.3%1+1)%1*M,C=(Math.sin(E*49.3)*18293.7%1+1)%1*M;s(v,b,C,16,E%2===0?"rgba(20,83,45,0.2)":"rgba(134,239,172,0.18)","rgba(255,255,255,0)")}},1,1),f=Vt(128,(v,M)=>{let E=v.createLinearGradient(0,0,M,M);E.addColorStop(0,"#d4dce6"),E.addColorStop(.5,"#eef2f6"),E.addColorStop(1,"#bfc9d6"),v.fillStyle=E,v.fillRect(0,0,M,M);for(let b=0;b<M;b+=2)v.fillStyle=b%4===0?"rgba(255,255,255,0.12)":"rgba(30,41,59,0.07)",v.fillRect(0,b,M,1)},1,1),y=Vt(128,(v,M)=>{let E=v.createLinearGradient(0,0,0,M);E.addColorStop(0,"#ffffff"),E.addColorStop(1,"#e2e8f0"),v.fillStyle=E,v.fillRect(0,0,M,M);for(let b=0;b<160;b++){let C=(Math.sin(b*31.7)*19283.7%1+1)%1*M,S=(Math.sin(b*73.1)*43758.5%1+1)%1*M;v.fillStyle=b%2===0?"rgba(255,255,255,0.12)":"rgba(15,23,42,0.09)",v.fillRect(C,S,2,2)}},1,1),m=Vt(256,(v,M)=>{v.fillStyle="#e3b57c",v.fillRect(0,0,M,M);let E=8,b=M/E;for(let C=0;C<E;C++){let S=C*b,A=v.createLinearGradient(0,S,0,S+b);A.addColorStop(0,"rgba(120,53,15,0.18)"),A.addColorStop(.14,C%2===0?"rgba(254,243,199,0.16)":"rgba(217,119,6,0.08)"),A.addColorStop(.88,"rgba(0,0,0,0)"),A.addColorStop(1,"rgba(92,45,14,0.24)"),v.fillStyle=A,v.fillRect(0,S,M,b);for(let G=0;G<6;G++)v.fillStyle="rgba(120,53,15,0.12)",v.fillRect((G*43+C*29)%(M-18),S+b*.45,16,1.5)}},1,1),_=Vt(128,(v,M)=>{v.fillStyle="#262c36",v.fillRect(0,0,M,M);for(let E=0;E<220;E++){let b=(Math.sin(E*17.3)*29182.3%1+1)%1*M,C=(Math.sin(E*53.9)*18293.7%1+1)%1*M;v.fillStyle=E%2===0?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.18)",v.fillRect(b,C,2,2)}},1,1),g=Vt(128,(v,M)=>{v.fillStyle="#54ccf6",v.fillRect(0,0,M,M);for(let E=0;E<16;E++)v.fillStyle=E%2===0?"rgba(255,255,255,0.34)":"rgba(224,242,254,0.22)",v.fillRect(E*19%(M-8),E*23%M,5,24)},1,2),x=Vt(128,(v,M)=>{v.fillStyle="#54ccf6",v.fillRect(0,0,M,M);for(let E=0;E<24;E++){let b=(Math.sin(E*17.1)*19283.7%1+1)%1*M,C=(Math.sin(E*43.3)*43758.5%1+1)%1*M;s(v,b,C,12+E%8,"rgba(255,255,255,0.16)","rgba(255,255,255,0)")}},1,1);return{grass:t,rock:n,wood:i,awning:r,soil:o,tent:c,feather:h,fur:a,cowSpots:l,flame:d,bark:p,foliage:u,metalBrushed:f,enamelCoat:y,bambooTop:m,castIron:_,water:g,poolWater:x}})(),l0=(()=>{let s=new Uint8Array([122,168,216,255]),e=new Ho(s,4,1,ed);return e.minFilter=sn,e.magFilter=sn,e.needsUpdate=!0,e})();function ne(s,e=.82,t=.06,n={}){if(t>=.38||n.transparent)return new Rt({color:s,roughness:e,metalness:t,flatShading:!1,...n});let i={...n};return delete i.roughness,delete i.metalness,new zo({color:s,gradientMap:l0,...i})}var rl=new Map;function h0(s){if(!rl.has(s)){let n=document.createElement("canvas");n.width=128,n.height=128;let i=n.getContext("2d");i.fillStyle="rgba(15, 23, 42, 0.78)",i.beginPath(),i.arc(64,58,44,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(255, 255, 255, 0.75)",i.lineWidth=4,i.stroke(),i.beginPath(),i.moveTo(52,98),i.lineTo(64,118),i.lineTo(76,98),i.closePath(),i.fill(),i.font="54px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(s,64,60);let r=new Oi(n);r.colorSpace=Mt,rl.set(s,r)}let e=new dr({map:rl.get(s),transparent:!0,depthTest:!1}),t=new Po(e);return t.scale.set(.46,.46,1),t}function d0(s,e){let t=bt[s]||bt.chicken,n=new we,i=s==="chicken"||s==="duck",r=i?je.feather:s==="cow"?je.cowSpots:je.fur,o=ne(s==="cow"?16777215:t.bodyColor,.72,.04,{map:r}),c=ne(t.accentColor,.58,.05),h=ne(1579035,.15,.05),a=ne(16777215,.1,0,{emissive:16777215,emissiveIntensity:.35}),l=ne(16622767,.85,0),d=null,p=null,u={},f=[],y=(m,_,g,x,v=.026)=>{let M=new w(new Re(v,8,8),h);M.position.set(_,g,x),m.add(M);let E=new w(new Re(v*.38,6,6),a);E.position.set(_+(_>=0?v*.25:-v*.25),g+v*.32,x+v*.78),m.add(E)};if(i){let m=s==="duck",_=new w(new Re(.255,14,10),o);_.scale.set(m?.92:.96,m?.8:.88,m?1.28:1.15),_.position.set(0,.27,0),_.castShadow=!0,n.add(_);let g=new w(new Re(.175,10,8),ne(m?16710083:16776171,.78,.02));g.scale.set(.92,.95,.85),g.position.set(0,.26,.14),n.add(g);for(let M of[-1,1]){let E=new w(new Re(.145,10,8),o);E.scale.set(.42,.72,1.35),E.position.set(M*.22,.29,-.02),E.rotation.z=M*-.22,E.rotation.x=.14,E.castShadow=!0,n.add(E),f.push({mesh:E,side:M,baseZ:M*-.22});let b=new w(new Re(.085,8,6),o);b.scale.set(.35,.55,1.15),b.position.set(M*.22,.25,-.14),b.rotation.z=M*-.15,n.add(b);let C=new we;C.position.set(M*.085,.14,.02),n.add(C),u[M<0?"l":"r"]=C;let S=new w(new ee(.022,.018,.14,6),c);if(S.position.set(0,-.07,0),C.add(S),m){let A=new w(new ee(.055,.068,.016,3),c);A.scale.set(1,1,1.35),A.position.set(0,-.13,.04),A.rotation.y=Math.PI,C.add(A)}else for(let A of[-.42,0,.42]){let G=new w(new ee(.009,.007,.065,5),c);G.rotation.x=Math.PI/2,G.rotation.z=A,G.position.set(Math.sin(A)*.025,-.128,.025+Math.cos(A)*.015),C.add(G)}}let x=new we;x.position.set(0,.34,-.26);for(let M=-1;M<=1;M++){let E=new w(new Qe(.055,m?.18:.24,6),o);E.position.set(M*.045,.06-Math.abs(M)*.02,-.05),E.rotation.x=m?-.78:-.58,E.rotation.z=M*-.25,x.add(E)}n.add(x),p=x,d=new we,d.position.set(0,.42,.15),n.add(d);let v=new w(new Re(.155,12,10),o);if(v.scale.set(.96,.96,1.04),v.position.set(0,.08,.03),v.castShadow=!0,d.add(v),m){let M=new w(new Re(.082,10,8),c);M.scale.set(1.08,.34,1.32),M.position.set(0,.058,.19),d.add(M);let E=new w(new Re(.07,8,6),c);E.scale.set(.95,.24,1.15),E.position.set(0,.036,.18),d.add(E)}else{let M=ne(14427686,.55);for(let[C,S,A,G]of[[0,.23,.06,.044],[0,.245,.01,.05],[0,.22,-.04,.04]]){let T=new w(new Re(G,8,6),M);T.scale.set(.65,1.15,1),T.position.set(C,S,A),d.add(T)}let E=new w(new Re(.034,8,6),M);E.scale.set(.7,1.25,.85),E.position.set(0,-.005,.155),d.add(E);let b=new w(new Qe(.046,.115,7),c);b.position.set(0,.058,.2),b.rotation.x=Math.PI/2,d.add(b)}for(let M of[-1,1]){y(d,M*.095,.11,.135,.024);let E=new w(new Re(.032,6,6),l);E.scale.set(.6,.7,.5),E.position.set(M*.115,.065,.11),d.add(E)}}else{let m=s==="sheep",_=s==="cow",g=s==="pig";if(_){let M=new w(new ee(.24,.25,.52,12),o);M.rotation.x=Math.PI/2,M.scale.set(.95,1,1.12),M.position.set(0,.41,0),M.castShadow=!0,n.add(M);let E=new w(new Re(.245,12,10),o);E.scale.set(.92,1.08,.9),E.position.set(0,.41,.22),E.castShadow=!0,n.add(E);let b=new w(new Re(.25,12,10),o);b.scale.set(.96,1.06,.92),b.position.set(0,.42,-.22),b.castShadow=!0,n.add(b);let C=new w(new ee(.135,.18,.24,10),o);C.position.set(0,.47,.34),C.rotation.x=.62,C.castShadow=!0,n.add(C);let S=ne(16502760,.68,.02),A=new w(new Re(.105,10,8),S);A.scale.set(1,.72,1.08),A.position.set(0,.185,-.15),n.add(A)}else{let M=new w(new Re(.31,14,12),o);M.scale.set(.92,.86,1.18),M.position.set(0,.35,0),M.castShadow=!0,n.add(M)}if(m){let M=ne(16711422,.92,.02),E=[[0,.43,.06,.25],[0,.41,-.14,.24],[-.18,.37,.08,.2],[.18,.37,.08,.2],[-.19,.36,-.12,.2],[.19,.36,-.12,.2],[-.12,.48,-.02,.19],[.12,.48,-.02,.19],[0,.37,-.27,.2],[0,.36,.22,.21],[-.12,.28,0,.17],[.12,.28,0,.17]];for(let[b,C,S,A]of E){let G=new w(new Re(A,10,8),M);G.position.set(b,C,S),G.castShadow=!0,n.add(G)}}d=new we,d.position.set(0,_?.51:.44,_?.38:.26),n.add(d);let x=m?ne(3359061,.76):o,v=new w(new Re(m?.17:_?.175:.205,12,10),x);if(v.scale.set(_?.86:.95,_?.9:.92,_?1.24:1.02),v.position.set(0,.04,.12),v.castShadow=!0,d.add(v),m){let M=new w(new Re(.135,10,8),ne(16711422,.92,.02));M.scale.set(1.08,.75,.95),M.position.set(0,.185,.1),d.add(M);let E=new w(new Re(.095,10,8),ne(4674921,.75));E.scale.set(1.05,.78,.9),E.position.set(0,-.015,.24),d.add(E)}else if(g){let M=new w(new ee(.082,.09,.07,12),c);M.rotation.x=Math.PI/2,M.scale.set(1.15,1,.85),M.position.set(0,0,.305),d.add(M);for(let E of[-1,1]){let b=new w(new Re(.017,6,6),h);b.position.set(E*.032,.006,.34),d.add(b)}}else if(_){let M=new w(new Re(.115,10,8),ne(16502760,.65,.02));M.scale.set(1.12,.72,.84),M.position.set(0,-.03,.28),d.add(M);for(let E of[-1,1]){let b=new w(new Re(.016,6,6),h);b.position.set(E*.048,-.01,.365),d.add(b)}}for(let M of[-1,1]){let E=new w(new Re(.082,8,6),x);if(E.scale.set(1.15,.55,.68),E.position.set(M*(m?.175:_?.18:.205),g?.14:.11,.09),E.rotation.z=M*(m?-.62:g?-.35:-.45),E.rotation.y=M*.22,d.add(E),_){let q=new w(new Qe(.032,.135,8),ne(16708551,.45));q.position.set(M*.11,.2,.1),q.rotation.z=M*-.45,q.rotation.x=.2,d.add(q)}if(y(d,M*(m?.092:_?.095:.105),.085,_?.255:.245,.024),g){let q=new w(new Re(.042,6,6),l);q.scale.set(.65,.75,.6),q.position.set(M*.145,.02,.22),d.add(q)}let b=m?ne(3359061,.8):o,C=ne(g?10424889:1976635,.55),S=_?.26:.21,A=_?.135:.11,G=A+S*.5-.01,T=M*(_?.14:.145),H=_?.042:.048,D=_?.035:.042,N=_?[-.24,.23]:[-.19,.19];for(let q=0;q<N.length;q++){let X=N[q],z=(q===1?"f":"b")+(M<0?"l":"r"),O=new we;O.position.set(T,G,X),n.add(O),u[z]=O;let V=new w(new ee(H,D,S,8),b);V.position.set(0,A-G,0),V.castShadow=!0,O.add(V);let $=new w(new ee(D+.003,D+.006,.045,8),C);$.position.set(0,.023-G,0),O.add($)}}if(g){let M=new w(new Ut(.048,.016,6,12,Math.PI*1.45),c);M.position.set(0,.39,-.35),M.rotation.y=Math.PI/2,n.add(M),p=M}else if(m){let M=new w(new Re(.08,8,6),ne(16711422,.92));M.position.set(0,.34,-.36),n.add(M),p=M}else{let M=new we;M.position.set(0,.48,-.44);let E=new w(new ee(.018,.014,.24,6),o);E.position.set(0,-.09,-.05),E.rotation.x=.45,M.add(E);let b=new w(new Qe(.038,.08,6),ne(1976635,.7));b.position.set(0,-.2,-.1),b.rotation.x=Math.PI+.45,M.add(b),n.add(M),p=M}}return n.userData={animalId:s,headGroup:d,tail:p,legs:u,wings:f,headBaseY:d?d.position.y:0,headBaseZ:d?d.position.z:0},n.scale.setScalar(t.scale*(e?.92:.56)),n}function u0(s,e){let t=kt[s]||kt.sweet_potato,n=new we,i=ne(t.leafColor,.76,.03,{map:je.foliage}),r=ne(6660877,.72,.03,{map:je.foliage}),o=ne(1409085,.82,.02,{map:je.foliage}),c=ne(t.color,.46,.06),h=(a,l,d,p,u,f,y=.14,m=.22,_=i)=>{let g=new w(new Re(.5,8,6),_);g.scale.set(y*2,.04,m*2),g.position.set(a,l,d),g.rotation.set(p,u,f),g.castShadow=!0,n.add(g)};if(s==="sweet_potato"){for(let a=0;a<10;a++){let l=a/10*Math.PI*2+a%2*.25,d=.12+a%3*.07;h(Math.cos(l)*d,.09+a%2*.04,Math.sin(l)*d,.38,-l+Math.PI/2,0,.1,.14,a%2===0?i:r)}for(let a=0;a<5;a++){let l=a/5*Math.PI*2+.3;h(Math.cos(l)*.07,.18,Math.sin(l)*.07,.25,-l+Math.PI/2,0,.085,.11,r)}if(e.pct>.4){let a=[[-.12,.055,.09,.4],[.13,.06,.05,-.5],[.02,.05,-.13,1.1]];for(let[l,d,p,u]of a){let f=new w(new Re(.085,10,8),c);f.scale.set(1.42,.76,.78),f.position.set(l,d,p),f.rotation.set(.18,u,.12),f.castShadow=!0,n.add(f)}}}else if(s==="corn"){let a=new w(new ee(.032,.048,.68,8),o);a.position.y=.34,a.castShadow=!0,n.add(a);for(let d=0;d<7;d++){let p=d/7*Math.PI*2+d*.4,u=.16+d*.068,f=new w(new Qe(.065,.36,5),d%2===0?i:r);f.scale.set(1.1,1,.25),f.position.set(Math.cos(p)*.14,u,Math.sin(p)*.14),f.rotation.y=-p+Math.PI/2,f.rotation.x=1.05,f.castShadow=!0,n.add(f)}let l=ne(16639626,.78);for(let d=0;d<4;d++){let p=d/4*Math.PI*2,u=new w(new Qe(.018,.16,5),l);u.position.set(Math.cos(p)*.025,.73,Math.sin(p)*.025),u.rotation.z=Math.cos(p)*-.3,u.rotation.x=Math.sin(p)*.3,n.add(u)}if(e.pct>.42){let d=[[.075,.38,.02,.38,.25],[-.07,.46,-.02,-.35,-.22]];for(let[p,u,f,y,m]of d){let _=new we;_.position.set(p,u,f),_.rotation.set(0,m,y);let g=new w(new ee(.044,.05,.18,10),c);g.position.y=.06,g.castShadow=!0,_.add(g);let x=new w(new Re(.044,8,6),c);x.position.y=.15,_.add(x);for(let v of[-1,1]){let M=new w(new Qe(.042,.16,5),r);M.scale.set(1,1,.35),M.position.set(v*.04,.04,0),M.rotation.z=v*-.32,_.add(M)}n.add(_)}}}else if(s==="tomato"){let a=ne(9584654,.85),l=new w(new ee(.024,.028,.74,6),a);l.position.set(-.04,.37,-.03),l.castShadow=!0,n.add(l);let d=new w(new ee(.022,.034,.62,6),o);d.position.set(.01,.31,.01),n.add(d);for(let p=0;p<10;p++){let u=p/10*Math.PI*2+p*.5,f=.14+p/10*.44;h(Math.cos(u)*.11,f,Math.sin(u)*.11,.45,-u+Math.PI/2,0,.075,.105,p%2===0?i:o)}if(e.pct>.25&&e.pct<=.75){let p=ne(16707722,.5);for(let[u,f,y]of[[.14,.46,.08],[-.12,.35,.1]]){let m=new w(new Re(.03,6,6),p);m.position.set(u,f,y),n.add(m)}}if(e.pct>.42){let p=[[.14,.28,.09],[-.12,.38,.11],[.1,.47,-.09],[-.08,.23,-.12]];for(let[u,f,y]of p){let m=new w(new Re(.072,10,8),c);m.scale.set(1.05,.88,1.05),m.position.set(u,f,y),m.castShadow=!0,n.add(m);let _=new w(new Qe(.032,.03,5),o);_.position.set(u,f+.068,y),_.rotation.x=Math.PI,n.add(_)}}}else if(s==="strawberry"){for(let d=0;d<10;d++){let p=d/10*Math.PI*2,u=.11+d%2*.05;h(Math.cos(p)*u,.09+d%2*.03,Math.sin(p)*u,.42,-p+Math.PI/2,0,.085,.105,d%2===0?i:r)}let a=ne(16777215,.55),l=ne(16436245,.5);for(let[d,p,u]of[[.11,.18,.06],[-.1,.19,-.05]]){let f=new w(new Re(.036,7,6),a);f.scale.set(1.2,.35,1.2),f.position.set(d,p,u),n.add(f);let y=new w(new Re(.016,6,6),l);y.position.set(d,p+.012,u),n.add(y)}if(e.pct>.42){let d=[[.14,.085,.1],[-.14,.09,.08],[.04,.085,-.15],[-.07,.095,-.11]];for(let[p,u,f]of d){let y=new w(new Qe(.055,.11,8),c);y.rotation.x=Math.PI,y.position.set(p,u,f),y.castShadow=!0,n.add(y);let m=new w(new Qe(.048,.03,5),o);m.position.set(p,u+.052,f),n.add(m)}}}else{for(let l=0;l<7;l++){let d=l/7*Math.PI*2+.3,p=.2+l%2*.06;h(Math.cos(d)*p,.09+l%2*.04,Math.sin(d)*p,.32,-d+Math.PI/2,0,.12,.14,l%2===0?i:o)}let a=new w(new Ut(.07,.014,5,10,Math.PI*1.4),r);if(a.position.set(-.18,.06,.14),a.rotation.x=Math.PI/2,n.add(a),e.pct>.42){let l=new we;l.position.set(0,.13,0);for(let p=0;p<8;p++){let u=p/8*Math.PI*2,f=new w(new Re(.105,10,8),c);f.scale.set(.76,.88,1.15),f.position.set(Math.cos(u)*.048,0,Math.sin(u)*.048),f.rotation.y=-u,f.castShadow=!0,l.add(f)}let d=new w(new ee(.02,.034,.11,6),o);d.position.set(.01,.11,0),d.rotation.z=-.28,l.add(d),n.add(l)}}if(e.state==="ready"){let a=s==="corn"||s==="tomato"?.92:.64,l=new w(new Dt(.11),ne(16498468,.2,.2,{emissive:16498468,emissiveIntensity:1.2}));l.position.y=a,n.add(l)}return n.scale.setScalar(.38+e.pct*.62),n}var sa=class{constructor(e,t,n,i={}){this.canvas=e,this.labelsContainer=t,this.store=n,this.callbacks=i,this.mode="island",this.clock=new $o,this.elapsed=0,this.raycaster=new Hs,this.pointer=new Ee,this.plotMeshes=[],this.forestMeshes=[],this.placedDecorGroups=new Map,this.animalActors=[],this.flameParts=[],this.crystals=[],this.clouds=[],this.zoneLabels={},this.tentFurnMeshes={},this.activeFestival=bd(),this.festivalSkyLanterns=[],this.festivalPoints=null,this.festivalGroup=null,this.buildSelectedId=null,this.buildDragging=!1,this.buildDragLastValid=null,this.buildGroundPlane=new Jt(new I(0,1,0),0),this.buildHighlightMesh=null,this._initRenderer(),this._initLighting(),this._buildIslandScene(),this._buildTentInteriorScene(),this._buildLabels(),this._bindEvents(),this.applySkyMode(this.store.skyMode),this._updateCameraPose(),this.syncFromState(),this._animate()}_initRenderer(){this.scene=new Rs,this.scene.background=new be(727340),this.scene.fog=new Ao(13101307,36,98),this.camera=new Ft(40,window.innerWidth/window.innerHeight,.2,220),this.renderer=new Bi({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"});let e="ontouchstart"in window||navigator.maxTouchPoints>0;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,e?1.5:2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Zc,this.renderer.toneMapping=Kc,this.renderer.toneMappingExposure=1.08,this._contextLost=!1,this.canvas.addEventListener("webglcontextlost",t=>{t.preventDefault(),this._contextLost=!0},!1),this.canvas.addEventListener("webglcontextrestored",()=>{this._contextLost=!1,this.applySkyMode(this.store.skyMode),this.syncFromState(),this._updateCameraPose(),this.renderer.render(this.scene,this.camera)},!1),this._fixedAzimuth=Math.PI/4,this._fixedPolar=Math.acos(.68/Math.hypot(.56,.68,.56)),this.camGestureMode="pan",this.controls=new ia(this.camera,this.canvas),this.controls.enableDamping=!0,this.controls.dampingFactor=.09,this.controls.enablePan=!0,this.controls.zoomSpeed=.9,this.controls.addEventListener("change",()=>{this.mode!=="tent"&&this.controls&&(this.controls.target.x=ct.clamp(this.controls.target.x,-14,14),this.controls.target.z=ct.clamp(this.controls.target.z,-14,14))}),this._applyControlsMode(!1)}setCamGestureMode(e){return this.camGestureMode=e==="rotate"?"rotate":"pan",this.mode!=="tent"&&this._applyControlsMode(!1),this.camGestureMode}resetCampCamera(){this.mode!=="tent"&&this._updateCameraPose()}_applyControlsMode(e){if(this.controls)if(e)this.controls.enableRotate=!0,this.controls.minAzimuthAngle=-1/0,this.controls.maxAzimuthAngle=1/0,this.controls.minPolarAngle=Math.PI*.14,this.controls.maxPolarAngle=Math.PI*.65,this.controls.screenSpacePanning=!0,this.controls.panSpeed=.7,this.controls.rotateSpeed=.75,this.controls.mouseButtons={LEFT:$t.ROTATE,MIDDLE:$t.DOLLY,RIGHT:$t.PAN},this.controls.touches={ONE:on.ROTATE,TWO:on.DOLLY_PAN};else{let t=this.camGestureMode==="rotate";this.controls.enableRotate=!0,this.controls.enablePan=!0,this.controls.minAzimuthAngle=-1/0,this.controls.maxAzimuthAngle=1/0,this.controls.minPolarAngle=0,this.controls.maxPolarAngle=Math.PI/2,this.controls.screenSpacePanning=!1,this.controls.panSpeed=1.05,this.controls.rotateSpeed=.78,this.controls.mouseButtons={LEFT:t?$t.ROTATE:$t.PAN,MIDDLE:$t.DOLLY,RIGHT:t?$t.PAN:$t.ROTATE},this.controls.touches={ONE:t?on.ROTATE:on.PAN,TWO:t?on.DOLLY_PAN:on.DOLLY_ROTATE}}}_initLighting(){this.hemiLight=new Vo(6591981,727340,.94),this.scene.add(this.hemiLight),this.sunLight=new Vi(12244991,1.38),this.sunLight.position.set(12,22,12),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=65;let e=21;this.sunLight.shadow.camera.left=-e,this.sunLight.shadow.camera.right=e,this.sunLight.shadow.camera.top=e,this.sunLight.shadow.camera.bottom=-e,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight),this.fireLight=new Xo(16747556,2.4,9),this.fireLight.position.set(3.4,1.2,-7.2),this.scene.add(this.fireLight);let t=new ot,n=[];for(let i=0;i<180;i++)n.push((Math.random()-.5)*90,8+Math.random()*35,(Math.random()-.5)*90);t.setAttribute("position",new We(n,3)),this.stars=new ki(t,new fi({color:14870768,size:.22,transparent:!0,opacity:.75})),this.scene.add(this.stars)}_updateFogRange(){if(!this.scene.fog||!this.camera)return;let e=this.camera.position.length();this.scene.fog.near=e+11,this.scene.fog.far=e+68}applySkyMode(e){let t=e==="day";this.scene.background.setHex(t?8702965:1714762),this.scene.fog.color.setHex(t?13101307:2373724),this._updateFogRange(),this.hemiLight.color.setHex(t?16776171:8038133),this.hemiLight.groundColor.setHex(t?8040602:1516864),this.hemiLight.intensity=t?1.12:.85,this.sunLight.color.setHex(t?16773316:12901631),this.sunLight.intensity=t?1.75:1.3,this.stars&&(this.stars.visible=!t)}_updateCameraPose(){let e=window.innerWidth||1280,t=window.innerHeight||800,n=e/t;if(this.camera.aspect=n,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.mode==="tent"){this.tentCtrl&&this.tentCtrl.resetCamera();return}let i=0,r=0,o=-.5,c=n<1?46:34;this.camera.position.set(i+c*.56,r+c*.68,o+c*.56),this.controls?(this.controls.target.set(i,r,o),this.controls.minDistance=16,this.controls.maxDistance=68,this.controls.update()):this.camera.lookAt(i,r,o),this._updateFogRange()}_buildIslandScene(){this.islandGroup=new we,this.scene.add(this.islandGroup);let e=K=>1+.11*Math.sin(K*2+.4)+.08*Math.cos(K*3-.9)+.05*Math.sin(K*5+1.2),t=16.5;this._islandScaleFn=e;let n=-2.1,i=t*e(n),r=Math.cos(n)*i,o=Math.sin(n)*i;this.airshipDockMeta={x:r,z:o,ang:n};let c=yi.find(K=>K.id==="airship");c&&(c.pos.set(r+Math.cos(n)*3.5,.2,o+Math.sin(n)*3.5),c.labelY=8.8);let h=r-Math.cos(n)*2.2+Math.sin(n)*3.1,a=o-Math.sin(n)*2.2-Math.cos(n)*3.1;this.merchantMeta={x:h,z:a};let l=yi.find(K=>K.id==="merchant");l&&l.pos.set(h,0,a);let d=[{x:1.2,z:-11,rx:2.3,rz:2.3},{x:4.1,z:-7.2,rx:2.4,rz:1.6},{x:-2.4,z:-1.8,rx:2.9,rz:2.4},{x:2.4,z:-1.8,rx:2.9,rz:2.4},{x:0,z:5.2,rx:8.4,rz:3.8},{x:6.6,z:5.2,rx:2.4,rz:2.4},{x:h,z:a,rx:2.2,rz:2},{x:r,z:o,rx:2.6,rz:2.2},{x:-10.5,z:-4.5,rx:1.1,rz:1.1},{x:-10.5,z:1.5,rx:1.1,rz:1.1},{x:10.5,z:-3.2,rx:1.1,rz:1.1},{x:10.5,z:1.5,rx:1,rz:1},{x:7.8,z:11.4,rx:1.1,rz:1.1}],p=(K,ve,De)=>{let ye=De>.86?ct.clamp((1-De)/.14,0,1):1;for(let _e of d){let Te=Math.hypot((K-_e.x)/_e.rx,(ve-_e.z)/_e.rz);Te<1.35&&(ye*=ct.clamp((Te-.85)/.5,0,1))}return ye},u=48,f=14,y=4,m=[],_=[],g=[],x=[],v=new be(16777215),M=new be(16187368),E=new be(13823446),b=new be(7049054),C=new be(2972236),S=new be,A=(K,ve,De,ye)=>(m.push(K,ve,De),_.push(K/32+.5,De/32+.5),g.push(ye.r,ye.g,ye.b),m.length/3-1),G=(K,ve,De=Math.hypot(K,ve)/t)=>{let ye=p(K,ve,De);return(.24*Math.sin(K*.48+.5)*Math.cos(ve*.45-.3)+.14*Math.sin((K+ve)*.65)+.08*Math.cos((K-ve)*.9))*ye},T=A(0,0,0,v),H=[];for(let K=1;K<=f;K++){H.push(m.length/3);let ve=K/f;for(let De=0;De<u;De++){let ye=De/u*Math.PI*2,_e=t*ve*e(ye),Te=Math.cos(ye)*_e,Et=Math.sin(ye)*_e,lt=G(Te,Et,ve);S.copy(v),lt>.02?S.lerp(M,Math.min(1,lt*2.5)):lt<-.02&&S.lerp(E,Math.min(1,-lt*3)),A(Te,lt,Et,S)}}for(let K=0;K<u;K++){let ve=(K+1)%u;x.push(T,H[0]+ve,H[0]+K)}for(let K=0;K<f-1;K++){let ve=H[K],De=H[K+1];for(let ye=0;ye<u;ye++){let _e=(ye+1)%u;x.push(ve+ye,ve+_e,De+_e),x.push(ve+ye,De+_e,De+ye)}}let D=[];for(let K=0;K<=y;K++){D.push(m.length/3);let ve=K/y,De=ct.lerp(1,.92,ve);for(let ye=0;ye<u;ye++){let _e=ye/u*Math.PI*2,Te=t*e(_e)*De,Et=Math.cos(_e)*Te,lt=Math.sin(_e)*Te,W=.16*Math.sin(_e*5+.7)+.1*Math.cos(_e*9-.4)+.06*Math.sin(_e*13+1.1),Ce=-.82*ve+W*ve;S.copy(v).lerp(b,ve),A(Et,Ce,lt,S)}}for(let K=0;K<y;K++){let ve=D[K],De=D[K+1];for(let ye=0;ye<u;ye++){let _e=(ye+1)%u;x.push(ve+ye,De+_e,ve+_e),x.push(ve+ye,De+ye,De+_e)}}let N=new ot;N.setAttribute("position",new We(m,3)),N.setAttribute("uv",new We(_,2)),N.setAttribute("color",new We(g,3)),N.setIndex(x),N.computeVertexNormals();let q=new w(N,ne(16777215,.88,.04,{map:je.grass,vertexColors:!0}));q.receiveShadow=!0,this.islandGroup.add(q);let X=[11187910,10135738,12635096],z=14,O=new Qe(t+.1,z,48,12),V=O.attributes.position,$=new Float32Array(V.count*3),de=new I,P=new be(6589538),U=new be(10137764),j=new be(12109524),ce=new be(8294307),F=new be;for(let K=0;K<V.count;K++){de.fromBufferAttribute(V,K);let ve=Math.hypot(de.x,de.z),De=1-ct.clamp((de.y+z*.5)/z,0,1);if(ve>.15){let ye=Math.atan2(-de.z,de.x),_e=1+(e(ye)-1)*(.25+.75*De),Te=Math.atan2(de.z,de.x),Et=1-Math.pow(De,3)*.72,lt=(Math.sin(Te*4+de.y*.45)*.58+Math.cos(Te*7-de.y*.6)*.28)*Et,W=Math.sin(de.y*1.15+Te*2)*.32*Math.sin(De*Math.PI),Ce=Math.max(.42,_e*((ve+lt+W)/ve));de.x*=Ce,de.z*=Ce,V.setXYZ(K,de.x,de.y,de.z)}De>.88?F.copy(U).lerp(P,(De-.88)/.12):De>.5?F.copy(j).lerp(U,(De-.5)/.38):F.copy(ce).lerp(j,De/.5),$[K*3]=F.r,$[K*3+1]=F.g,$[K*3+2]=F.b}O.setAttribute("color",new It($,3)),O.computeVertexNormals();let ae=new w(O,ne(16777215,.92,.04,{map:je.rock,vertexColors:!0,emissive:3885662,emissiveIntensity:.28}));ae.rotation.x=Math.PI,ae.position.y=-7.18,ae.castShadow=!0,ae.receiveShadow=!1,this.islandGroup.add(ae);for(let K=0;K<3;K++){let ve=K/3*Math.PI*2+.5,De=new Qe(1.25,3.6,12,4),ye=new w(De,ne(X[(K+1)%3],.92,.04,{map:je.rock}));ye.rotation.x=Math.PI+(K%2===0?.08:-.08),ye.rotation.z=K%2===0?-.08:.08,ye.position.set(Math.cos(ve)*1.95,-12.6-K%2*.35,Math.sin(ve)*1.95),this.islandGroup.add(ye);let _e=new w(new yr(.46+K%2*.16,1),ne(X[K%3],.9,.04,{map:je.rock}));_e.scale.set(1.15,.85,1),_e.position.set(Math.cos(ve+.6)*(4.8+K%2*1.4),-12.8-K%3*.5,Math.sin(ve+.6)*(4.8+K%2*1.4)),this.islandGroup.add(_e)}let Y=ne(3003583,.22,.3,{emissive:3003583,emissiveIntensity:.85});for(let K=0;K<8;K++){let ve=K/8*Math.PI*2+.35,De=new w(new Dt(.9,0),Y);De.scale.set(.62,1.7,.62);let ye=K%2===0?10.6:7.4,_e=K%2===0?-4.4:-7.6;De.position.set(Math.cos(ve)*ye,_e,Math.sin(ve)*ye),De.rotation.set(Math.sin(ve)*.45,ve,Math.cos(ve)*.45),this.islandGroup.add(De),this.crystals.push(De)}this.getGrassHeight=G,this.pasturePathStones=[],this.secondPasturePathStones=[],this.secondPasturePathGroup=null,this.swayingFlora=[];let Z=ne(5021279,.86,.02),re=ne(6601332,.86,.02),me=ne(4164178,.9,.02),L=[16707722,16622767,16317180,14202110].map(K=>ne(K,.68,.02)),ue=[],te=[],ie=(K,ve)=>{let De=Math.atan2(ve,K),ye=Math.hypot(K,ve);if(ye<.8||ye>15*e(De))return!1;for(let _e of d)if(Math.hypot((K-_e.x)/(_e.rx+.42),(ve-_e.z)/(_e.rz+.42))<1)return!1;for(let[_e,Te]of te)if(Math.hypot(K-_e,ve-Te)<.98)return!1;for(let[_e,Te]of ue)if(Math.hypot(K-_e,ve-Te)<.68)return!1;return!0},ge=new Qe(.068,.34,4);ge.translate(0,.16,0);let Se=new wt(.15,0),Ae=new wt(.062,0);for(let K=0;K<750&&ue.length<96;K++){let ve=Math.sin(K*12.9898+1.7)*43758.5453%1,De=Math.sin(K*78.233+3.1)*19283.13%1,ye=((ve+1)%1-.5)*32,_e=((De+1)%1-.5)*32;if(!ie(ye,_e))continue;ue.push([ye,_e]);let Te=new we,Et=G(ye,_e);Te.position.set(ye,Et-.025,_e);let lt=.88+K%4*.16;Te.scale.setScalar(lt);let W=new w(Se,me);W.scale.set(1.45,.34,1.35),W.position.y=.02,Te.add(W);let Ce=10+K%4;for(let Oe=0;Oe<Ce;Oe++){let Ve=Oe/Ce*Math.PI*2+K*.37+Oe%2*.2,oe=Oe%2===0,it=new w(ge,Oe%3===0?re:Z),rt=oe?.09:.035,pt=oe?.52+Oe%3*.08:.18+Oe%3*.06;it.position.set(Math.cos(Ve)*rt,0,Math.sin(Ve)*rt),it.rotation.order="YXZ",it.rotation.y=-Ve,it.rotation.x=pt;let an=oe?.68+Oe%3*.14:.92+Oe%3*.18;it.scale.set(1+Oe%2*.25,an,.72),Te.add(it)}if(K%3===0){let Oe=L[K%L.length],Ve=L[(K+2)%L.length],oe=4+K%3;for(let it=0;it<oe;it++){let rt=it/oe*Math.PI*2+K*.7,pt=.06+it%2*.08,an=.17+it%3*.065,tn=new w(ge,Z);tn.scale.set(.42,an/.32,.42),tn.position.set(Math.cos(rt)*pt,0,Math.sin(rt)*pt),tn.rotation.z=Math.cos(rt)*.12,tn.rotation.x=Math.sin(rt)*.12;let At=new w(Ae,it%3===0?Ve:Oe),Ct=.75+it%3*.22;At.scale.set(Ct*1.15,Ct*.62,Ct*1.15),At.position.set(Math.cos(rt)*(pt+.015),an,Math.sin(rt)*(pt+.015)),Te.add(tn,At)}}this.islandGroup.add(Te),this.swayingFlora.push({group:Te,phase:ye*.45+_e*.35+K*.2,amp:.075+K%3*.02})}this.pineTrees=[],[[-10.5,-4.5,.95],[-10.5,1.5,.88],[10.5,-3.2,.88],[10.5,1.5,.72],[7.8,11.4,.84]].forEach(([K,ve,De],ye)=>{let _e=this._makePineTree();_e.position.set(K,0,ve),_e.scale.setScalar(De);let Te=new w(new ee(1,1,2.8,8),new Gt({visible:!1}));Te.position.y=1.4,_e.add(Te),this.islandGroup.add(_e),this.pineTrees.push({id:`tree_${ye}`,label:`\u{1F332} \u677E\u6A39 #${ye+1}`,group:_e,hitMesh:Te,defaultPos:{x:K,z:ve,rot:0}})}),[[-4.8,-1.9,8.7,-.35],[3,-2.05,8.6,.3],[4.5,-2.35,7.6,.55]].forEach(([K,ve,De,ye],_e)=>{let Te=new w(new Dt(.52,0),Y);Te.scale.set(.62,1.7,.62),Te.position.set(K,ve,De),Te.rotation.set(.35,ye,(_e%2===0?1:-1)*.25),this.islandGroup.add(Te),this.crystals.push(Te)});let Xe=ne(16775920,.95),Ue=ne(14675196,.95);for(let K=0;K<22;K++){let ve=new we,De=4+K%2;for(let Te=0;Te<De;Te++){let Et=new w(new wt(1.35+Te%3*.42,1),Te===0?Ue:Xe);Et.position.set((Te-De*.5)*1.15,Te%2*.32-(Te===0?.35:0),(Te*37%3-1)*.55),Et.scale.set(1.45,.62,1.15),ve.add(Et)}let ye=K/22*Math.PI*2,_e=15.2+K%4*5.2;ve.position.set(Math.cos(ye)*_e,-3.2-K%3*1.35,Math.sin(ye)*_e),ve.userData={angle:ye,dist:_e,speed:.015+K%3*.008},this.scene.add(ve),this.clouds.push(ve)}this.zoneHitMeshes=[],(this.pineTrees||[]).forEach(K=>{this._registerHit(K.hitMesh,null,{buildId:K.id})}),this._buildTentZone(),this._buildFarmZone(),this._buildForestZone(),this._buildCampfireZone(),this._buildAnimalZone(),this._buildMerchantZone(),this._buildAirshipDockZone(),this._buildDistantIslands(),this.applyCampLayout(),this._buildFestivalScenery()}_buildDistantIslands(){this.distantIslands=[],this.distantSpinners=[];let e=(G,T,H,D=3.2,N=3.8,q=.5)=>{let X=new we,z=se=>1+.13*Math.sin(se*2+q)+.09*Math.cos(se*3-q*1.4)+.05*Math.sin(se*5+q*.7),O=new ee(D,D*1.05,.42,24,2),V=O.attributes.position,$=new I;for(let se=0;se<V.count;se++){if($.fromBufferAttribute(V,se),Math.hypot($.x,$.z)>.2){let L=z(Math.atan2($.z,$.x));$.x*=L,$.z*=L}V.setXYZ(se,$.x,$.y,$.z)}O.computeVertexNormals();let de=new w(O,ne(G,.88,.04,{map:je.grass}));de.position.y=-.2,X.add(de);let P=new Qe(D*.98,N,24,6),U=P.attributes.position,j=new Float32Array(U.count*3),ce=new I,F=new be(T).lerp(new be(11583183),.35),ae=new be(T).lerp(new be(8096670),.35),Y=new be;for(let se=0;se<U.count;se++){ce.fromBufferAttribute(U,se);let L=Math.atan2(ce.z,ce.x),ue=ct.clamp((ce.y+N*.5)/N,0,1),te=1+Math.sin(L*4+ue*3.5+q)*.09*(1-ue*.4),ie=z(L);ce.x*=ie*te,ce.z*=ie*te,U.setXYZ(se,ce.x,ce.y,ce.z),Y.copy(ae).lerp(F,ue),j[se*3]=Y.r,j[se*3+1]=Y.g,j[se*3+2]=Y.b}P.setAttribute("color",new It(j,3)),P.computeVertexNormals();let Z=new w(P,ne(16777215,.92,.04,{map:je.rock,vertexColors:!0,emissive:3885662,emissiveIntensity:.28}));Z.rotation.x=Math.PI,Z.position.y=-.38-N*.5,X.add(Z);let re=ne(H,.22,.25,{emissive:H,emissiveIntensity:1.05});for(let se=0;se<3;se++){let L=se/3*Math.PI*2+q,ue=new w(new Dt(.32,0),re);ue.scale.set(.58,1.55,.58),ue.rotation.z=se%2===0?.25:-.25,ue.position.set(Math.cos(L)*D*.65,-1.35-se%2*.35,Math.sin(L)*D*.65),X.add(ue)}let me=ne(T,.92,.04,{map:je.rock});for(let se=0;se<3;se++){let L=se/3*Math.PI*2+q+.9,ue=new w(new wt(.28+se%2*.12,0),me);ue.scale.set(1.1,.75,.95),ue.position.set(Math.cos(L)*(D+.85),-.9-se*.45,Math.sin(L)*(D+.85)),X.add(ue)}return X},t=e(3436620,4674921,3003583,3.2,3.8,.4),n=new w(new k(1.75,.12,1.45),ne(9263922,.88,.04,{map:je.wood}));n.position.set(-.55,.06,-.25);let i=new w(new k(1.35,.88,1.05),ne(10186051,.85,.04,{map:je.wood}));i.position.set(-.55,.52,-.25);let r=new w(new Qe(1.12,.78,4),ne(3359061,.82));r.rotation.y=Math.PI/4,r.position.set(-.55,1.32,-.25);let o=ne(16707722,.2,.1,{emissive:16498468,emissiveIntensity:1.3}),c=new w(new k(.32,.3,.06),o);c.position.set(-.55,.56,.28),t.add(n,i,r,c);let h=this._makePineTree();h.scale.setScalar(.46),h.position.set(-1.65,0,.85);let a=this._makePineTree();a.scale.setScalar(.36),a.position.set(.35,0,-1.35),t.add(h,a);let l=new we;l.position.set(1.05,0,.55);let d=new w(new Dt(.34,0),ne(3718648,.2,.25,{emissive:3003583,emissiveIntensity:1.35}));d.position.y=.82;let p=new w(new Ut(.56,.035,6,18),ne(3003583,.2,.3,{emissive:3003583,emissiveIntensity:.9}));p.rotation.x=Math.PI/2,p.position.y=.82,l.add(d,p),this.distantSpinners.push({mesh:d,speed:.9});for(let G=0;G<5;G++){let T=G/5*Math.PI*2,H=new w(new k(.16,.48+G%2*.16,.16),ne(6583435,.9));H.position.set(Math.cos(T)*.85,.24,Math.sin(T)*.85),H.rotation.y=-T,l.add(H)}t.add(l),t.position.set(6.2,2.2,-34),t.userData={baseY:2.2,phase:.3},this.islandGroup.add(t),this.distantIslands.push(t);let u=e(5781052,3879738,16347926,3.4,4.1,1.8),f=ne(4674921,.88,.05),y=new w(new k(3.2,.18,1.9),f);y.position.set(0,.09,0);let m=new w(new k(2.6,.16,1.35),f);m.position.set(0,.26,0),u.add(y,m);let _=ne(12131356,.6,.18),g=ne(16498468,.28,.65,{emissive:14251782,emissiveIntensity:.65});for(let G of[-.95,.95]){let T=new w(new ee(.34,.38,.26,8),f);T.position.set(G,.45,0);let H=new w(new ee(.21,.26,2.25,10),_);H.position.set(G,1.55,0);let D=new w(new Dt(.28,0),g);D.position.set(G,2.82,0);let N=new w(new Re(.14,8,8),ne(16707722,.2,.1,{emissive:16347926,emissiveIntensity:1.4}));N.position.set(G*.65,1.82,.22),u.add(T,H,D,N)}let x=new w(new k(2.55,.2,.38),_);x.position.set(0,2.15,0);let v=new w(new k(2.95,.22,.48),g);v.position.set(0,2.52,0);let M=new w(new Dt(.28,1),g);M.position.set(0,1.48,0),this.distantSpinners.push({mesh:M,speed:1.1}),u.add(x,v,M),u.position.set(11.8,0,-24),u.rotation.y=-.35,u.userData={baseY:0,phase:1.9},this.islandGroup.add(u),this.distantIslands.push(u);let E=e(3029838,2568255,11032055,3.6,4.5,3.1),b=ne(4148320,.88,.08),C=ne(12616956,.2,.2,{emissive:11032055,emissiveIntensity:1.3});for(let G=0;G<4;G++){let T=G/4*Math.PI*2+.35,H=Math.cos(T)*1.45,D=Math.sin(T)*1.45,N=1.7+G%2*.45,q=new w(new ee(.12,.28,N,4),b);q.position.set(H,N*.5,D),q.rotation.y=T+Math.PI/4,q.rotation.z=G%2===0?.06:-.06;let X=new w(new k(.32,.1,.32),C);X.position.set(H,N*.58,D),X.rotation.y=T,E.add(q,X)}let S=new w(new Ut(.75,.06,8,22),ne(11032055,.2,.25,{emissive:12616956,emissiveIntensity:1.3}));S.position.set(0,1.15,0),this.distantSpinners.push({mesh:S,speed:.7}),E.add(S);let A=ne(13358561,.95,0,{transparent:!0,opacity:.24,depthWrite:!1});for(let G=0;G<6;G++){let T=G/6*Math.PI*2,H=new w(new wt(1.1,1),A);H.scale.set(1.85,.32,1.45),H.position.set(Math.cos(T)*2.25,.1+G%2*.22,Math.sin(T)*2.25),E.add(H)}E.position.set(13.5,2.6,-46),E.userData={baseY:2.6,phase:3.4},this.islandGroup.add(E),this.distantIslands.push(E)}_makePineTree(){let e=this.activeFestival?this.activeFestival.id:null,t=new we,n=ne(8144936,.92,.04,{map:je.bark});for(let v=0;v<4;v++){let M=v/4*Math.PI*2+.25,E=new w(new ee(.05,.11,.34,7),n);E.position.set(Math.cos(M)*.15,.09,Math.sin(M)*.15),E.rotation.z=-Math.cos(M)*.65,E.rotation.x=Math.sin(M)*.65,t.add(E)}let i=new w(new ee(.035,.22,2.48,10),n);i.position.y=1.24,i.castShadow=!0,i.receiveShadow=!0,t.add(i);let r=[],o=new I(0,1,0);[{y:.84,count:6,len:.92,droop:-.14,r:.042},{y:1.2,count:6,len:.76,droop:-.06,r:.036},{y:1.54,count:5,len:.58,droop:.06,r:.03},{y:1.86,count:5,len:.42,droop:.16,r:.025},{y:2.16,count:4,len:.26,droop:.28,r:.02}].forEach((v,M)=>{for(let E=0;E<v.count;E++){let b=E/v.count*Math.PI*2+M*.52,C=new I(Math.cos(b),v.droop,Math.sin(b)).normalize(),S=new I(0,v.y,0),A=S.clone().addScaledVector(C,v.len),G=new w(new ee(v.r*.45,v.r,v.len,6),n);G.position.copy(S).lerp(A,.5),G.quaternion.setFromUnitVectors(o,C),G.castShadow=!0,t.add(G),r.push({pos:S.clone().lerp(A,.55),tier:M}),r.push({pos:A,tier:M})}}),r.push({pos:new I(0,2.44,0),tier:4});let h=[],a=211,l=()=>(a=a*16807%2147483647,(a-1)/2147483646);r.forEach(({pos:v,tier:M})=>{let E=M>=4?10:7;for(let b=0;b<E;b++){let C=l()*Math.PI*2,S=.04+l()*(.24-M*.025),A=(l()-.45)*.14,G=.085+l()*.065;h.push({x:v.x+Math.cos(C)*S,y:v.y+A,z:v.z+Math.sin(C)*S,sc:G,rx:(l()-.5)*.8,ry:l()*Math.PI*2,rz:(l()-.5)*.8})}});let d=new Qe(.85,1.9,5),p=ne(16777215,.84,.03),u=new yn(d,p,h.length);u.castShadow=!0,u.receiveShadow=!0;let f=new yt,y=new be(e==="halloween"?3874130:e==="christmas"?1458734:1786674),m=new be(e==="halloween"?10105874:e==="christmas"?2254918:2976335),_=new be(e==="halloween"?15357964:e==="christmas"?3837795:5420936),g=new be(15857145),x=new be;if(h.forEach((v,M)=>{f.position.set(v.x,v.y,v.z),f.rotation.set(v.rx,v.ry,v.rz),f.scale.set(v.sc*1.2,v.sc*.9,v.sc*1.2),f.updateMatrix(),u.setMatrixAt(M,f.matrix);let E=ct.clamp((v.y-.72)/1.8,0,1);E<.5?x.lerpColors(y,m,E*2):x.lerpColors(m,_,(E-.5)*2),e==="christmas"&&E>.68&&x.lerp(g,(E-.68)/.32*.72),u.setColorAt(M,x)}),u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),t.add(u),e==="christmas"){let v=h.filter((C,S)=>{let A=ct.clamp((h[S].y-.72)/1.8,0,1);return A>.36&&(S%3===0||A>.75)});if(v.length){let C=new Re(1,7,5),S=ne(16317180,.88,.02),A=new yn(C,S,v.length);A.receiveShadow=!0,v.forEach((G,T)=>{f.position.set(G.x,G.y+G.sc*.28,G.z),f.rotation.set(G.rx*.35,G.ry,G.rz*.35),f.scale.set(G.sc*1.18,G.sc*.28,G.sc*1.18),f.updateMatrix(),A.setMatrixAt(T,f.matrix)}),A.instanceMatrix.needsUpdate=!0,t.add(A)}let M=new Rt({color:16638023,emissive:16096779,emissiveIntensity:.9,roughness:.25,metalness:.5}),E=new w(new Dt(.22,0),M);E.position.y=2.66,E.scale.set(1,1.2,.5),t.add(E);let b=[15680580,16498468,3718648,16020150];for(let C=0;C<8;C++){let S=.22+C/7*.56,A=C*2.35,G=1.05-S*.75,T=.88+S*1.35,H=b[C%b.length],D=new w(new Re(.09,8,8),new Rt({color:H,emissive:H,emissiveIntensity:.55,roughness:.22,metalness:.35}));D.position.set(Math.cos(A)*G,T,Math.sin(A)*G),t.add(D)}}else if(e==="lunar_new_year"){let v=new Rt({color:14427686,emissive:15680580,emissiveIntensity:.7,roughness:.35});for(let M=0;M<4;M++){let E=.28+M%2*.22,b=M*(Math.PI*.5)+.4,C=1-E*.65,S=.92+E*1.2,A=new w(new Re(.11,8,8),v);A.scale.set(1,1.25,1),A.position.set(Math.cos(b)*C,S,Math.sin(b)*C),t.add(A)}}return t}_makeOakTree(){let e=new we,t=ne(7028257,.92,.04,{map:je.bark});for(let E=0;E<4;E++){let b=E/4*Math.PI*2+.3,C=new w(new ee(.1,.17,.44,7),t);C.position.set(Math.cos(b)*.2,.13,Math.sin(b)*.2),C.rotation.z=-Math.cos(b)*.58,C.rotation.x=Math.sin(b)*.58,C.castShadow=!0,e.add(C)}let n=new w(new ee(.2,.32,1.15,10),t);n.position.y=.58,n.castShadow=!0,n.receiveShadow=!0,e.add(n);let i=[],r=new I(0,1.08,0),o=new I(0,1,0);[{dir:new I(-.98,.62,.3),len:.96,r:.095},{dir:new I(.96,.66,-.26),len:.98,r:.095},{dir:new I(.22,.68,.95),len:.92,r:.09},{dir:new I(-.26,.7,-.94),len:.92,r:.09},{dir:new I(.04,1,.04),len:.78,r:.085}].forEach((E,b)=>{let C=E.dir.clone().normalize(),S=r.clone().addScaledVector(C,E.len),A=new w(new ee(E.r*.55,E.r,E.len,7),t);A.position.copy(r).lerp(S,.5),A.quaternion.setFromUnitVectors(o,C),A.castShadow=!0,e.add(A),i.push(S);for(let G=0;G<3;G++){let T=r.clone().lerp(S,.52+G*.22),H=b*2.1+G*2.09,D=new I(C.x*.72+Math.cos(H)*.55,.24+(G===1?.34:.1),C.z*.72+Math.sin(H)*.55).normalize(),N=.4+G%2*.12,q=T.clone().addScaledVector(D,N),X=new w(new ee(.02,.042,N,6),t);X.position.copy(T).lerp(q,.5),X.quaternion.setFromUnitVectors(o,D),X.castShadow=!0,e.add(X),i.push(q),i.push(T.clone().lerp(q,.55))}});let h=[],a=313,l=()=>(a=a*16807%2147483647,(a-1)/2147483646);i.forEach(E=>{for(let b=0;b<14;b++){let C=l()*Math.PI*2,S=.05+Math.pow(l(),.75)*.34,A=(l()-.38)*.24,G=.08+l()*.07;h.push({x:E.x+Math.cos(C)*S,y:E.y+A,z:E.z+Math.sin(C)*S,sc:G,rx:l()*Math.PI,ry:l()*Math.PI})}});let d=new wt(1,0),p=ne(16777215,.84,.03),u=new yn(d,p,h.length);u.castShadow=!0,u.receiveShadow=!0;let f=new yt,y=new be(2381874),m=new be(4165454),_=new be(7652968),g=new be,x=this.activeFestival?this.activeFestival.id:null,v=new be(15857145),M=[];if(h.forEach((E,b)=>{f.position.set(E.x,E.y,E.z),f.rotation.set(E.rx,E.ry,0),f.scale.set(E.sc*1.2,E.sc*.85,E.sc*1.2),f.updateMatrix(),u.setMatrixAt(b,f.matrix);let C=ct.clamp((E.y-1.15)/1.1,0,1),S=ct.clamp(Math.hypot(E.x,E.z)/1.4,0,1),A=ct.clamp(C*.65+S*.35,0,1);A<.5?g.lerpColors(y,m,A*2):g.lerpColors(m,_,(A-.5)*2),x==="christmas"&&C>.52&&(g.lerp(v,(C-.52)/.48*.58),(b%3===0||C>.82)&&M.push(E)),u.setColorAt(b,g)}),u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),e.add(u),x==="christmas"&&M.length){let E=new Re(1,7,5),b=ne(16317180,.88,.02),C=new yn(E,b,M.length);C.receiveShadow=!0,M.forEach((S,A)=>{f.position.set(S.x,S.y+S.sc*.32,S.z),f.rotation.set(S.rx*.25,S.ry,0),f.scale.set(S.sc*1.16,S.sc*.24,S.sc*1.16),f.updateMatrix(),C.setMatrixAt(A,f.matrix)}),C.instanceMatrix.needsUpdate=!0,e.add(C)}return e}_makeSakuraTree(){let e=new we,t=ne(4138018,.9,.05,{map:je.bark});for(let A=0;A<4;A++){let G=A/4*Math.PI*2+.4,T=new w(new ee(.06,.12,.36,7),t);T.position.set(Math.cos(G)*.16,.1,Math.sin(G)*.16),T.rotation.z=-Math.cos(G)*.65,T.rotation.x=Math.sin(G)*.65,e.add(T)}let n=new w(new ee(.14,.23,.78,10),t);n.position.set(-.04,.38,0),n.rotation.z=-.14,n.castShadow=!0;let i=new w(new ee(.1,.14,.72,10),t);i.position.set(.06,.98,.03),i.rotation.z=.2,i.rotation.x=.06,i.castShadow=!0,e.add(n,i);let r=[],o=[{dir:new I(-.95,.58,.36),len:1.08,r:.075},{dir:new I(1.02,.65,-.26),len:1.12,r:.075},{dir:new I(.24,.68,.96),len:1.02,r:.07},{dir:new I(-.3,.72,-.92),len:1.02,r:.07},{dir:new I(.08,.98,.08),len:.78,r:.065}],c=new I(.12,1.24,.05),h=new I(0,1,0);o.forEach((A,G)=>{let T=A.dir.clone().normalize(),H=c.clone().addScaledVector(T,A.len),D=c.clone().lerp(H,.5),N=new w(new ee(A.r*.55,A.r,A.len,7),t);N.position.copy(D),N.quaternion.setFromUnitVectors(h,T),N.castShadow=!0,e.add(N),r.push(H);for(let q=0;q<3;q++){let X=c.clone().lerp(H,.55+q*.2),z=G*2.1+q*2.09,O=new I(T.x*.7+Math.cos(z)*.55,.25+(q===1?.32:.08),T.z*.7+Math.sin(z)*.55).normalize(),V=.42+q%2*.14,$=X.clone().addScaledVector(O,V),de=new w(new ee(.014,.032,V,6),t);de.position.copy(X).lerp($,.5),de.quaternion.setFromUnitVectors(h,O),de.castShadow=!0,e.add(de),r.push($),r.push(X.clone().lerp($,.55))}});let a=[],l=137,d=()=>(l=l*16807%2147483647,(l-1)/2147483646);r.forEach(A=>{for(let T=0;T<14;T++){let H=d()*Math.PI*2,D=.06+Math.pow(d(),.75)*.34,N=(d()-.38)*.24,q=A.x+Math.cos(H)*D,X=A.y+N,z=A.z+Math.sin(H)*D,O=.075+d()*.075;a.push({x:q,y:X,z,sc:O,rx:d()*Math.PI,ry:d()*Math.PI})}});for(let A=0;A<6;A++){let G=r[A*3]||r[0];for(let T=1;T<=4;T++)a.push({x:G.x*1.06+(d()-.5)*.08,y:G.y-T*.11,z:G.z*1.06+(d()-.5)*.08,sc:.085-T*.01,rx:d()*Math.PI,ry:d()*Math.PI})}let p=new wt(1,0),u=ne(16777215,.72,.02),f=new yn(p,u,a.length);f.castShadow=!0,f.receiveShadow=!0;let y=new yt,m=new be(16020150),_=new be(16361684),g=new be(16773623),x=new be,v=this.activeFestival?this.activeFestival.id:null,M=new be(16775930),E=[];if(a.forEach((A,G)=>{y.position.set(A.x,A.y,A.z),y.rotation.set(A.rx,A.ry,0),y.scale.set(A.sc*1.25,A.sc*.78,A.sc*1.25),y.updateMatrix(),f.setMatrixAt(G,y.matrix);let T=ct.clamp((A.y-1.25)/1.05,0,1),H=ct.clamp(Math.hypot(A.x,A.z)/1.45,0,1),D=ct.clamp(T*.65+H*.35,0,1);D<.5?x.lerpColors(m,_,D*2):x.lerpColors(_,g,(D-.5)*2),v==="christmas"&&T>.58&&(x.lerp(M,(T-.58)/.42*.55),(G%3===0||T>.84)&&E.push(A)),f.setColorAt(G,x)}),f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0),e.add(f),v==="christmas"&&E.length){let A=new Re(1,7,5),G=ne(16317180,.88,.02),T=new yn(A,G,E.length);T.receiveShadow=!0,E.forEach((H,D)=>{y.position.set(H.x,H.y+H.sc*.26,H.z),y.rotation.set(H.rx*.25,H.ry,0),y.scale.set(H.sc*1.12,H.sc*.22,H.sc*1.12),y.updateMatrix(),T.setMatrixAt(D,y.matrix)}),T.instanceMatrix.needsUpdate=!0,e.add(T)}let b=new As(.065,6);b.rotateX(-Math.PI/2);let C=ne(16502760,.72,.02),S=ne(16773623,.72,.02);return[[-.55,.03,.45],[.62,.03,.38],[-.38,.03,-.58],[.44,.03,-.52],[.12,.03,.74],[-.78,.03,-.14],[.82,.03,-.08],[-.18,.03,.52]].forEach(([A,G,T],H)=>{let D=new w(b,H%2===0?C:S);D.position.set(A,G,T),e.add(D)}),e}_makeTreeById(e){return e==="oak"?this._makeOakTree():e==="sakura"?this._makeSakuraTree():this._makePineTree()}_buildFestivalScenery(){if(!this.activeFestival)return;let e=this.activeFestival.id,t=new we;this.festivalGroup=t,this.islandGroup.add(t);let n=this.getBuildSpecs(),i=this.airshipDockMeta||{x:-7.1,z:-12.1},r=[...this.getBuildLayoutOccupiedPads(),{x:i.x,z:i.z,rx:2.9,rz:2.5}],o=(a,l)=>{if(Math.hypot(a,l)>13)return!1;for(let d of r)if(Math.hypot((a-d.x)/d.rx,(l-d.z)/d.rz)<.92)return!1;return!0},c=(a,l,d,p,u=0)=>{if(!a||!a.group||!a.visible())return!1;let f=a.group.rotation.y||0,y=a.group.position.x+l*Math.cos(f)+d*Math.sin(f),m=a.group.position.z-l*Math.sin(f)+d*Math.cos(f),_=Math.atan2(m,y),g=this._islandScaleFn?this._islandScaleFn(_):1;if(Math.hypot(y,m)>13.6*g)return!1;let x=this.getGrassHeight?this.getGrassHeight(y,m):0;return p.position.set(y,x,m),p.rotation.y=f+u,t.add(p),!0},h=(a,l,d,p=0)=>{if(!o(a,l))return!1;let u=this.getGrassHeight?this.getGrassHeight(a,l):0;return d.position.set(a,u,l),d.rotation.y=p,t.add(d),!0};if(e==="christmas"){let l=new Float32Array(720),d=new Float32Array(240);for(let S=0;S<240;S++)l[S*3]=(Math.random()-.5)*32,l[S*3+1]=-2+Math.random()*18,l[S*3+2]=-18+Math.random()*30,d[S]=1.1+Math.random()*1.4;let p=new ot;p.setAttribute("position",new It(l,3));let u=new fi({color:16777215,size:.28,transparent:!0,opacity:.9,depthWrite:!1});this.festivalPoints=new ki(p,u),this.festivalPoints.userData={mode:"fall",speeds:d,count:240},this.scene.add(this.festivalPoints);let f=(S=1)=>{let A=new we,G=ne(16317180,.85,.02),T=ne(988970,.6),H=ne(14427686,.65),D=ne(6044193,.9),N=new w(new Re(.42,14,12),G);N.position.y=.34,N.castShadow=!0;let q=new w(new Re(.32,14,12),G);q.position.y=.8,q.castShadow=!0;let X=new w(new Re(.24,14,12),G);X.position.y=1.22,X.castShadow=!0,[-.08,.08].forEach(ce=>{let F=new w(new Re(.028,6,6),T);F.position.set(ce,1.26,.21),A.add(F)}),[.9,.78,.66].forEach(ce=>{let F=new w(new Re(.03,6,6),T);F.position.set(0,ce,.3),A.add(F)});let z=new w(new Qe(.042,.2,8),ne(16347926,.55));z.rotation.x=Math.PI*.5,z.position.set(0,1.21,.28);let O=new w(new Ut(.21,.055,8,16),H);O.rotation.x=Math.PI*.5,O.position.y=1.03;let V=new w(new k(.08,.26,.04),H);V.position.set(.11,.9,.22),V.rotation.z=-.18;let $=new w(new k(.07,.2,.04),H);$.position.set(.17,.92,.19),$.rotation.z=-.32,[-1,1].forEach(ce=>{let F=new w(new ee(.02,.028,.44,6),D);F.position.set(ce*.4,.88,.04),F.rotation.z=ce*.95;let ae=new w(new ee(.01,.014,.14,5),D);ae.position.set(ce*.56,.98,.04),ae.rotation.z=ce*.35,A.add(F,ae)});let de=new w(new ee(.26,.26,.035,14),T);de.position.y=1.42;let P=new w(new ee(.17,.19,.26,14),T);P.position.y=1.56;let U=new w(new ee(.192,.196,.055,14),H);U.position.y=1.46;let j=new w(new Re(.035,6,6),H);return j.position.set(.17,1.47,.12),A.add(N,q,X,z,O,V,$,de,P,U,j),A.scale.setScalar(S),A},y=()=>{let S=new we,A=ne(7028257,.88),G=new w(new ee(.04,.055,1.05,8),A);G.position.y=.52,G.castShadow=!0,S.add(G);let T=.96,H=72,D=new Qe(.06,.17,5),N=ne(16777215,.78,.03),q=new yn(D,N,H),X=new yt,z=new be(1332013),O=new be(2278750),V=new be;for(let de=0;de<H;de++){let P=de/H*Math.PI*2,U=.28+de%3*.035;X.position.set(Math.cos(P)*U,T+Math.sin(P)*U,de%2===0?.04:.07),X.rotation.set((de%3-1)*.25,0,P-Math.PI*.35),X.scale.set(1,1,.55),X.updateMatrix(),q.setMatrixAt(de,X.matrix),V.lerpColors(z,O,de%5/4),q.setColorAt(de,V)}q.instanceMatrix.needsUpdate=!0,q.instanceColor&&(q.instanceColor.needsUpdate=!0),S.add(q);let $=ne(15680580,.35,.15);for(let de=0;de<10;de++){let P=de/10*Math.PI*2,U=new w(new Re(.032,8,8),$);U.position.set(Math.cos(P)*.3,T+Math.sin(P)*.3,.09),S.add(U)}return[-.09,.09].forEach(de=>{let P=new w(new Ut(.075,.024,6,12),$);P.position.set(de,T+.32,.09),P.rotation.z=de<0?.35:-.35,S.add(P)}),S},m=(S,A,G)=>{let T=new we,H=new w(new k(S,S*.84,S),ne(A,.45,.12));H.position.y=S*.42,H.castShadow=!0;let D=new w(new k(S*1.06,S*.16,S*1.06),ne(A,.42,.12));D.position.y=S*.82;let N=ne(G,.32,.3),q=new w(new k(S*1.08,S*.92,S*.16),N);q.position.y=S*.46;let X=new w(new k(S*.16,S*.92,S*1.08),N);return X.position.y=S*.46,[-.08,.08].forEach(z=>{let O=new w(new Ut(S*.16,S*.045,6,10),N);O.position.set(z*S*2.2,S*.98,0),O.rotation.y=Math.PI*.25,T.add(O)}),T.add(H,D,q,X),T},_=()=>{let S=new we,A=ne(16777215,.45),G=ne(15680580,.45),T=new w(new ee(.055,.08,1.48,10),A);T.position.y=.74,T.castShadow=!0,[.35,.75,1.15].forEach(N=>{let q=new w(new ee(.062,.064,.18,10),G);q.position.y=N,S.add(q)});let H=new w(new Ut(.18,.045,8,14,Math.PI),G);H.position.set(.18,1.48,0);let D=new w(new ee(.11,.09,.22,6),new Rt({color:16707722,emissive:16498468,emissiveIntensity:1.1,roughness:.22}));return D.position.set(.36,1.36,0),S.add(T,H,D),S};c(n.tent,-1.9,1.6,f(.95),.25),c(n.tent,1.9,1.6,y(),-.2),c(n.tent,1.4,1.9,m(.42,15680580,16638023),.35),c(n.tent,1.95,2.05,m(.3,2450411,16317180),-.4),c(n.merchant,-1.8,1.5,_(),.3),c(n.merchant,1.7,1.4,m(.38,1096065,16707722),.2),c(n.campfire,-1.7,1.3,f(.85),.4),c(n.farm1,-2.5,-2,_(),0),c(n.pasture1,2.7,2.1,_(),Math.PI),c(n.forest,-2.4,2.1,y(),.2),h(-1.3,-1.4,f(.95),.35),h(5.4,2.3,_(),-.5);let g=ne(16317180,.86,.02),x=(S,A,G,T,H,D,N,q=0,X=0,z=0)=>{let O=new w(new k(A,G,T),g);return O.position.set(H,D,N),O.rotation.set(q,X,z),O.castShadow=!0,O.receiveShadow=!0,S.add(O),O},v=(S,A,G,T,H,D,N=Math.PI/2,q=0,X=0)=>{let z=new w(new ee(A,A,G,10),g);return z.position.set(T,H,D),z.rotation.set(N,q,X),z.castShadow=!0,z.receiveShadow=!0,S.add(z),z},M=(S,A,G,T,H)=>{let D=new w(new Re(A,8,6,0,Math.PI*2,0,Math.PI*.58),g);D.scale.set(1.06,.72,1.06),D.position.set(G,T,H),D.receiveShadow=!0,S.add(D)};if(n.tent&&n.tent.group&&n.tent.visible()){let S=new we,A=this.store?.getTentLevel?.()||1;if(A===1)x(S,1.48,.13,2.88,-.5,1.54,0,0,0,.72),x(S,1.48,.13,2.88,.5,1.54,0,0,0,-.72),v(S,.11,2.9,0,2.02,0),v(S,.065,2.88,-1.03,1.04,0),v(S,.065,2.88,1.03,1.04,0);else if(A===2)x(S,1.72,.14,3.36,-.62,1.76,.12,0,0,.66),x(S,1.72,.14,3.36,.62,1.76,.12,0,0,-.66),v(S,.12,3.38,0,2.26,.12),v(S,.07,3.36,-1.28,1.24,.12),v(S,.07,3.36,1.28,1.24,.12);else if(A===3){x(S,2.08,.17,3.36,-.85,2.48,0,0,0,.56),x(S,2.08,.17,3.36,.85,2.48,0,0,0,-.56),v(S,.145,3.38,0,2.98,0),v(S,.085,3.36,-1.72,1.94,0),v(S,.085,3.36,1.72,1.94,0);let G=new w(new Ut(.16,.06,7,12),g);G.rotation.x=Math.PI/2,G.position.set(.7,3.12,-.8),S.add(G)}else{x(S,2.58,.19,3.72,-1.05,3.36,-.1,0,0,.65),x(S,2.58,.19,3.72,1.05,3.36,-.1,0,0,-.65),v(S,.165,3.74,0,4.08,-.1),v(S,.095,3.72,-2.06,2.6,-.1),v(S,.095,3.72,2.06,2.6,-.1),x(S,1.56,.11,.88,0,1.96,1.76,.25,0,0),v(S,.06,1.56,0,1.85,2.18,0,0,Math.PI/2);let G=new w(new Ut(.2,.065,7,12),g);G.rotation.x=Math.PI/2,G.position.set(.9,4.3,-1),S.add(G)}c(n.tent,0,0,S,0)}if(n.merchant&&n.merchant.group&&n.merchant.visible()){let S=new we;x(S,2.26,.075,1.22,0,1.97,-.25,.2,0,0),v(S,.045,2.26,0,1.86,.34,0,0,Math.PI/2);for(let[A,G]of[[-1.2,-1],[1.2,-1],[-1.2,1.4],[1.2,1.4]])M(S,.105,A,.55,G);c(n.merchant,0,0,S,0)}if(n.campfire&&n.campfire.group&&n.campfire.visible()){let S=new we;v(S,.045,.72,-1.16,.32,-.58,0,.5,Math.PI/2),v(S,.04,.65,1.12,.32,.52,0,-.45,Math.PI/2),c(n.campfire,0,0,S,0)}let E=(S,A,G,T,H)=>{if(!S||!S.group||!S.visible())return;let D=new we;for(let N of[-1,1])for(let q of[-1,1])M(D,.095,N*A,T,q*G);v(D,.03,A*1.85,0,H,-G,0,0,Math.PI/2),v(D,.03,G*1.85,-A,H,0,Math.PI/2,0,0),v(D,.03,G*1.85,A,H,0,Math.PI/2,0,0),c(S,0,0,D,0)};E(n.farm1,2.05,1.75,.53,.42),E(n.farm2,2.05,1.75,.53,.42),E(n.pasture1,2.2,1.9,.55,.44),E(n.pasture2,2.2,1.9,.55,.44),E(n.forest,1.65,1.45,.51,.4);let b=new we;M(b,.11,-1.35,.55,1.15),M(b,.11,1.35,.55,1.15),M(b,.11,-1.35,.55,-1.05),M(b,.11,1.35,.55,-1.05),v(b,.04,2.1,-1.32,.22,.05,Math.PI/2,0,0),v(b,.04,2.1,1.32,.22,.05,Math.PI/2,0,0);let C=this.getGrassHeight?this.getGrassHeight(i.x,i.z):0;b.position.set(i.x,C,i.z),b.rotation.y=i.ang||0,t.add(b)}else if(e==="lunar_new_year"){let l=new Float32Array(450),d=new Float32Array(150);for(let m=0;m<150;m++)l[m*3]=(Math.random()-.5)*30,l[m*3+1]=-1+Math.random()*16,l[m*3+2]=-17+Math.random()*28,d[m]=.7+Math.random()*.9;let p=new ot;p.setAttribute("position",new It(l,3));let u=new fi({color:16498468,size:.25,transparent:!0,opacity:.85,depthWrite:!1});this.festivalPoints=new ki(p,u),this.festivalPoints.userData={mode:"fall",speeds:d,count:150},this.scene.add(this.festivalPoints);let f=()=>{let m=new we,_=ne(8330525,.75),g=new Rt({color:14427686,emissive:15680580,emissiveIntensity:.9,roughness:.32}),x=ne(16498468,.32,.55),v=new w(new ee(.16,.2,.16,8),ne(6583435,.85));v.position.y=.08;let M=new w(new ee(.055,.07,1.75,8),_);M.position.y=.95,M.castShadow=!0;let E=new w(new k(.42,.06,.06),_);E.position.set(.18,1.78,0);let b=new w(new Re(.22,14,10),g);b.scale.set(1.05,1.28,1.05),b.position.set(.34,1.48,0);let C=new w(new ee(.12,.14,.05,10),x);C.position.set(.34,1.75,0);let S=new w(new ee(.14,.1,.05,10),x);S.position.set(.34,1.2,0);let A=new w(new ee(.015,.055,.24,8),x);return A.position.set(.34,1.05,0),m.add(v,M,E,b,C,S,A),m},y=()=>{let m=new we,_=new w(new ee(.28,.2,.34,12),ne(12131356,.55));_.position.y=.17,_.castShadow=!0;let g=new w(new ee(.3,.29,.05,12),ne(16498468,.35,.5));g.position.y=.34;let x=new w(new ee(.04,.06,.45,7),ne(6044193,.9));x.position.y=.54,m.add(_,g,x);let v=42,M=new wt(.085,0),E=ne(16777215,.78),b=new yn(M,E,v),C=new yt,S=new be(1409085),A=new be(4906624),G=new be;for(let H=0;H<v;H++){let D=H*2.39996,N=.08+H%7/6*.24,q=.64+H/v*.36;C.position.set(Math.cos(D)*N,q,Math.sin(D)*N),C.rotation.set(H*.4,D,0),C.scale.set(1.2,.75,1.2),C.updateMatrix(),b.setMatrixAt(H,C.matrix),G.lerpColors(S,A,H/v),b.setColorAt(H,G)}b.instanceMatrix.needsUpdate=!0,b.instanceColor&&(b.instanceColor.needsUpdate=!0),m.add(b);let T=ne(16347926,.45);for(let H=0;H<9;H++){let D=H*2.1,N=new w(new Re(.055,8,8),T);N.position.set(Math.cos(D)*.24,.68+H%3*.11,Math.sin(D)*.24),m.add(N)}return m};c(n.tent,-1.9,1.6,f(),.2),c(n.tent,1.9,1.6,f(),Math.PI-.2),c(n.tent,1.35,1.75,y(),0),c(n.merchant,-1.8,1.5,f(),.4),c(n.merchant,1.7,1.4,y(),0),c(n.farm1,-2.5,-2,f(),0),c(n.pasture1,2.7,2.1,f(),Math.PI),c(n.forest,-2.4,2.1,y(),0),h(-1.3,-1.6,f(),0)}else if(e==="halloween"){let l=new Float32Array(360),d=new Float32Array(120);for(let m=0;m<120;m++)l[m*3]=(Math.random()-.5)*28,l[m*3+1]=-1+Math.random()*14,l[m*3+2]=-16+Math.random()*26,d[m]=.6+Math.random()*.8;let p=new ot;p.setAttribute("position",new It(l,3));let u=new fi({color:12616956,size:.26,transparent:!0,opacity:.85,depthWrite:!1});this.festivalPoints=new ki(p,u),this.festivalPoints.userData={mode:"rise",speeds:d,count:120},this.scene.add(this.festivalPoints);let f=(m=1)=>{let _=new we,g=ne(15357964,.55,.05),x=new Rt({color:16707722,emissive:16498468,emissiveIntensity:1.5,roughness:.2}),v=ne(1467700,.85);for(let C=0;C<10;C++){let S=C/10*Math.PI*2,A=new w(new Re(.22,10,8),g);A.scale.set(.62,.88,.95),A.position.set(Math.cos(S)*.13,.21,Math.sin(S)*.13),A.rotation.y=-S,A.castShadow=!0,_.add(A)}[-.09,.09].forEach(C=>{let S=new w(new Qe(.045,.06,3),x);S.position.set(C,.25,.28),S.rotation.x=Math.PI*.45,_.add(S)});let M=new w(new k(.18,.045,.04),x);M.position.set(0,.14,.29);let E=new w(new ee(.03,.055,.16,6),v);E.position.set(0,.42,-.02),E.rotation.z=.25;let b=ne(14251782,.85);for(let C=0;C<6;C++){let S=C/6*Math.PI*2,A=new w(new As(.08,5),b);A.rotation.x=-Math.PI/2,A.position.set(Math.cos(S)*.36,.02,Math.sin(S)*.36),_.add(A)}return _.add(M,E),_.scale.setScalar(m),_},y=()=>{let m=new we,_=ne(4140577,.92),g=new w(new ee(.05,.08,1.6,7),_);g.position.y=.8,g.rotation.z=.06,g.castShadow=!0;let x=new w(new k(.42,.055,.055),_);x.position.set(.16,1.56,0),x.rotation.z=-.1;let v=new w(new Dt(.14,0),new Rt({color:15324671,emissive:11032055,emissiveIntensity:1.5,roughness:.2}));return v.position.set(.32,1.32,0),m.add(g,x,v),m};c(n.tent,-1.75,1.65,f(1.05),.2),c(n.tent,1.75,1.65,f(.9),-.25),c(n.merchant,-1.8,1.5,y(),.3),c(n.campfire,-1.65,1.3,f(.95),.4),c(n.farm1,-2.5,-2,y(),0),c(n.pasture1,2.7,2.1,y(),Math.PI),c(n.forest,-2.3,2,f(1),.1),h(-1.3,-1.6,f(1),.3)}else if(e==="mid_autumn"){let a=new Rt({color:16498468,emissive:16347926,emissiveIntensity:.95,roughness:.38});for(let p=0;p<14;p++){let u=new we,f=new w(new ee(.22,.14,.36,6),a),y=new w(new Re(.06,6,6),new Gt({color:16707722}));y.position.y=-.14,u.add(f,y),u.position.set((Math.random()-.5)*24,1+Math.random()*14,-14+Math.random()*22),u.userData={speed:.55+Math.random()*.5,phase:Math.random()*Math.PI*2,baseX:u.position.x},this.scene.add(u),this.festivalSkyLanterns.push(u)}let l=()=>{let p=new we,u=ne(16317180,.85),f=ne(16361684,.8),y=ne(14427686,.4),m=new Rt({color:16707722,emissive:16638023,emissiveIntensity:.9,roughness:.25}),_=new w(new Re(.23,12,10),u);_.scale.set(.95,1.1,1.15),_.position.y=.21,_.castShadow=!0;let g=new w(new Re(.08,8,8),u);g.position.set(0,.14,-.24);let x=new w(new Re(.16,12,10),u);x.position.set(0,.44,.1),x.castShadow=!0,[-.06,.06].forEach(E=>{let b=new w(new ee(.03,.04,.24,8),u);b.position.set(E,.64,.06),b.rotation.z=E<0?.15:-.15;let C=new w(new ee(.015,.02,.18,6),f);C.position.set(E,.64,.08),C.rotation.z=b.rotation.z;let S=new w(new Re(.02,6,6),y);S.position.set(E*1.1,.47,.24),p.add(b,C,S)});let v=new w(new ee(.11,.08,.16,10),ne(9741240,.85));v.position.set(-.26,.08,.2);let M=new w(new Re(.2,14,12),m);return M.position.set(.36,.2,.1),p.add(_,g,x,v,M),p},d=()=>{let p=new we,u=new w(new ee(.26,.19,.3,12),ne(5387035,.85));u.position.y=.15,u.castShadow=!0;let f=new w(new ee(.035,.055,.5,8),ne(6044193,.9));f.position.y=.5,p.add(u,f);let y=54,m=new yn(new wt(.08,0),ne(16777215,.8),y),_=new yt,g=new be(1467700),x=new be(4906624),v=new be;for(let E=0;E<y;E++){let b=E*2.39996,C=.06+E%7/6*.28,S=.65+E/y*.38;_.position.set(Math.cos(b)*C,S,Math.sin(b)*C),_.rotation.set(E*.35,b,0),_.scale.set(1.2,.72,1.2),_.updateMatrix(),m.setMatrixAt(E,_.matrix),v.lerpColors(g,x,E/y),m.setColorAt(E,v)}m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0),p.add(m);let M=ne(16638023,.45);for(let E=0;E<16;E++){let b=E*1.95,C=new w(new Re(.034,6,6),M);C.position.set(Math.cos(b)*.28,.7+E%4*.08,Math.sin(b)*.28),p.add(C)}return p};c(n.tent,-1.85,1.6,l(),.25),c(n.tent,1.85,1.6,d(),0),c(n.merchant,-1.75,1.5,d(),0),c(n.campfire,-1.65,1.3,l(),.4),c(n.forest,-2.3,2,d(),0),h(-1.3,-1.6,l(),.2)}}_registerHit(e,t,n={}){e.userData={zoneId:t,...n},this.zoneHitMeshes.push(e)}_buildTentZone(){let e=Td((t,n)=>this._registerHit(t,n,{buildId:"tent"}));this.tentExtRoot=e.group,this.tentExteriors=e.levels,this.islandGroup.add(e.group)}_buildFarmZone(){let e=new we;e.position.set(-2.4,0,-1.8),e.rotation.y=0,this.farmGroup=e;let t=new w(new k(4.8,.14,3.8),ne(10120002,.9,.04,{map:je.wood}));t.position.y=.04,t.receiveShadow=!0,e.add(t),this.plotMeshes=[];for(let m=0;m<12;m++){let _=m%4,g=Math.floor(m/4),x=(_-1.5)*1.1,v=(g-1)*1.1,M=new we;M.position.set(x,.12,v);let E=new w(new k(.95,.12,.95),ne(7029800,.95,.02,{map:je.soil}));E.receiveShadow=!0,M.add(E);let b=new we;b.position.y=.08,M.add(b),this._registerHit(E,"farm",{plotIndex:m,buildId:"farm1"}),e.add(M),this.plotMeshes.push({slotGroup:M,soil:E,cropHolder:b,index:m})}this.greenhouseGroup=new we;let n=ne(14870768,.36,.62,{map:je.metalBrushed}),i=new Rt({color:11006928,transparent:!0,opacity:.18,roughness:.1,metalness:.15,depthWrite:!1,side:Bn}),r=ne(16710083,.2,.1,{emissive:16638023,emissiveIntensity:.9}),o=1.62,c=2.28,h=2.36,a=1.86;[-h,0,h].forEach(m=>{[-a,a].forEach(x=>{let v=new w(new k(.08,o-.1,.08),n);v.position.set(m,(o+.1)*.5,x),v.castShadow=!0,this.greenhouseGroup.add(v)});let _=Math.hypot(a,c-o),g=Math.atan2(c-o,a);[-1,1].forEach(x=>{let v=new w(new k(.06,.06,_),n);v.position.set(m,(o+c)*.5,x*a*.5),v.rotation.x=-x*g,this.greenhouseGroup.add(v)})});let l=new w(new k(h*2+.1,.08,.08),n);l.position.set(0,c,0),this.greenhouseGroup.add(l);let d=new w(new k(h*1.75,.04,.09),r);d.position.set(0,c-.06,0),this.greenhouseGroup.add(d),[-a,a].forEach(m=>{let _=new w(new k(h*2+.08,.07,.07),n);_.position.set(0,o,m),this.greenhouseGroup.add(_)}),[-h,h].forEach(m=>{let _=new w(new k(.07,.07,a*2),n);_.position.set(m,o,0),this.greenhouseGroup.add(_)});let p=Math.hypot(a,c-o),u=Math.atan2(c-o,a);[-1,1].forEach(m=>{let _=new w(new rn(h*2,p),i);_.position.set(0,(o+c)*.5,m*a*.5),_.rotation.x=Math.PI/2-m*u,this.greenhouseGroup.add(_)}),[-h,h].forEach(m=>{let _=new w(new rn(a*2,o-.12),i);_.position.set(m,(o+.12)*.5,0),_.rotation.y=Math.PI/2,this.greenhouseGroup.add(_)});let f=new w(new rn(h*2,o-.12),i);f.position.set(0,(o+.12)*.5,-a),this.greenhouseGroup.add(f),this.greenhouseGroup.visible=!1,e.add(this.greenhouseGroup),this.islandGroup.add(e),this.secondFarmGroup=new we,this.secondFarmGroup.position.set(2.4,0,-1.8),this.secondFarmGroup.rotation.y=0;let y=new w(new k(4.8,.14,3.8),ne(10120002,.9,.04,{map:je.wood}));y.position.y=.04,y.receiveShadow=!0,this.secondFarmGroup.add(y);for(let m=0;m<12;m++){let _=m%4,g=Math.floor(m/4),x=(_-1.5)*1.1,v=(g-1)*1.1,M=new we;M.position.set(x,.12,v);let E=new w(new k(.95,.12,.95),ne(7029800,.95,.02,{map:je.soil}));E.receiveShadow=!0,M.add(E);let b=new we;b.position.y=.08,M.add(b),this._registerHit(E,"farm",{plotIndex:12+m,buildId:"farm2"}),this.secondFarmGroup.add(M),this.plotMeshes.push({slotGroup:M,soil:E,cropHolder:b,index:12+m})}this.secondGreenhouseGroup=this.greenhouseGroup.clone(),this.secondGreenhouseGroup.visible=!1,this.secondFarmGroup.add(this.secondGreenhouseGroup),this.secondFarmGroup.visible=!1,this.islandGroup.add(this.secondFarmGroup)}_buildForestZone(){let e=new we;e.position.set(6.6,0,5.2),e.rotation.y=0,this.forestGroup=e;let t=ne(8147763,.9,.04,{map:je.wood}),n=new w(new k(4,.12,4),ne(6061128,.92,.02,{map:je.grass}));n.position.y=.04,n.receiveShadow=!0,e.add(n),[[4,.1,.1,0,.36,-1.95],[4,.1,.1,0,.36,1.95],[.1,.1,4,-1.95,.36,0],[.1,.1,4,1.95,.36,0]].forEach(([h,a,l,d,p,u])=>{let f=new w(new k(h,a,l),t);f.position.set(d,p,u),f.castShadow=!0,e.add(f)}),[[-1.95,-1.95],[1.95,-1.95],[-1.95,1.95],[1.95,1.95]].forEach(([h,a])=>{let l=new w(new k(.16,.65,.16),t);l.position.set(h,.32,a),l.castShadow=!0,e.add(l)});let r=new w(new ee(.05,.06,.85,6),t);r.position.set(-1.6,.42,-2.12);let o=new w(new k(.75,.36,.08),ne(14066802,.86,.04,{map:je.wood}));o.position.set(-1.6,.78,-2.12),e.add(r,o),this.forestMeshes=[];for(let h=0;h<9;h++){let a=h%3,l=Math.floor(h/3),d=(a-1)*1.15,p=(l-1)*1.15,u=new we;u.position.set(d,.11,p);let f=new w(new ee(.42,.48,.1,10),ne(5978916,.95,.02,{map:je.soil}));f.receiveShadow=!0,u.add(f);let y=new we;y.position.y=.05,u.add(y),this._registerHit(f,"forest",{forestIndex:h,buildId:"forest"}),e.add(u),this.forestMeshes.push({slotGroup:u,soil:f,treeHolder:y,index:h})}let c=new w(new k(4,1.2,4),new Gt({visible:!1}));c.position.y=.6,e.add(c),this._registerHit(c,"forest",{buildId:"forest"}),this.islandGroup.add(e)}_buildCampfireZone(){let e=new we;e.position.set(3.4,0,-7.2),this.campfireGroup=e;for(let z=0;z<7;z++){let O=z/7*Math.PI*2,V=new w(new wt(.2,0),ne(9741240,.92,.05,{map:je.rock}));V.position.set(Math.cos(O)*.72,.13,Math.sin(O)*.72),V.castShadow=!0,e.add(V)}let t=ne(7028257,.92,.04,{map:je.bark});for(let z=0;z<3;z++){let O=new w(new ee(.085,.1,1.1,6),t),V=z/3*Math.PI;O.position.set(Math.cos(V)*.05,.13+z*.02,Math.sin(V)*.05),O.rotation.z=Math.PI/2-.14,O.rotation.y=V,O.castShadow=!0,e.add(O)}let n=new w(new ee(.38,.44,.09,8),ne(10033947,.8,0,{emissive:15680580,emissiveIntensity:1.15}));n.position.y=.07,e.add(n),this.flameParts=[];let i=new Gt({map:je.flame,transparent:!0,opacity:.92,blending:Jc,depthWrite:!1,side:Bn});for(let z=0;z<3;z++){let O=new w(new rn(.95,1.18),i);O.position.set(0,.58,0),O.rotation.y=z/3*Math.PI,e.add(O),this.flameParts.push(O)}let r=new w(new Re(.18,12,10),new Gt({color:16707722,transparent:!0,opacity:.72,blending:Jc,depthWrite:!1}));r.scale.set(.85,1.45,.85),r.position.y=.38,e.add(r),this.flameParts.push(r),this.flameSparks=[];for(let z=0;z<4;z++){let O=new w(new Dt(.045,0),ne(16707722,.2,0,{emissive:16498468,emissiveIntensity:1.8}));O.position.set((z-1.5)*.1,.6+z*.25,(z%2-.5)*.14),O.userData={baseX:O.position.x,baseZ:O.position.z,phase:z*1.6},e.add(O),this.flameSparks.push(O)}this.kitchenGroup=new we,this.kitchenGroup.position.set(1.48,0,-.18);let o=ne(14410990,.34,.72,{map:je.metalBrushed}),c=ne(4674921,.42,.65,{map:je.metalBrushed}),h=ne(5205842,.72,.12,{map:je.enamelCoat}),a=ne(14074789,.74,.08,{map:je.enamelCoat}),l=ne(16777215,.68,.04,{map:je.bambooTop}),d=ne(16777215,.62,.45,{map:je.castIron}),p=ne(1976635,.92,.02);[[-.62,-.34],[.62,-.34],[-.62,.34],[.62,.34]].forEach(([z,O])=>{let V=new w(new ee(.028,.028,.72,8),o);V.position.set(z,.36,O),V.castShadow=!0,this.kitchenGroup.add(V);let $=new w(new ee(.04,.044,.05,8),p);$.position.set(z,.025,O),this.kitchenGroup.add($)}),[-.62,.62].forEach(z=>{let O=new w(new k(.026,.026,.76),c);O.position.set(z,.36,0),O.rotation.x=.62,this.kitchenGroup.add(O);let V=new w(new k(.026,.026,.76),c);V.position.set(z,.36,0),V.rotation.x=-.62,this.kitchenGroup.add(V)});let f=new w(new k(.64,.44,.62),h);f.position.set(-.28,.42,0),f.castShadow=!0,this.kitchenGroup.add(f);let y=new w(new k(.54,.34,.03),a);y.position.set(-.28,.42,.315),this.kitchenGroup.add(y);let m=new w(new k(.16,.03,.03),p);m.position.set(-.28,.5,.335),this.kitchenGroup.add(m);let _=new w(new k(.52,.035,.58),c);_.position.set(.34,.24,0),this.kitchenGroup.add(_);let g=new w(new k(.76,.06,.76),l);g.position.set(-.31,.73,0),g.castShadow=!0,g.receiveShadow=!0,this.kitchenGroup.add(g);let x=new w(new k(.66,.08,.74),o);x.position.set(.36,.74,0),x.castShadow=!0,this.kitchenGroup.add(x);let v=new w(new k(.42,.025,.34),ne(16109737,.72,.03,{map:je.bambooTop}));v.position.set(-.32,.77,.06),this.kitchenGroup.add(v),[.2,.52].forEach(z=>{let O=new w(new Ut(.085,.016,6,14),ne(3718648,.2,.1,{emissive:16347926,emissiveIntensity:.9}));O.rotation.x=Math.PI/2,O.position.set(z,.785,.02),this.kitchenGroup.add(O);let V=new w(new Ut(.125,.014,6,8),d);V.rotation.x=Math.PI/2,V.position.set(z,.805,.02),this.kitchenGroup.add(V);let $=new w(new ee(.028,.028,.03,10),ne(14251782,.35,.5));$.rotation.x=Math.PI/2,$.position.set(z,.74,.38),this.kitchenGroup.add($)});let M=new w(new k(.66,.24,.025),h);M.position.set(.36,.89,-.35),this.kitchenGroup.add(M),[-.32,.32].forEach(z=>{let O=new w(new k(.025,.24,.52),h);O.position.set(.36+z,.89,-.09),this.kitchenGroup.add(O)});let E=new w(new ee(.145,.13,.16,12),d);E.position.set(.2,.89,.02),E.castShadow=!0,this.kitchenGroup.add(E);let b=new w(new ee(.15,.15,.025,12),d);b.position.set(.2,.98,.02),this.kitchenGroup.add(b);let C=new w(new Re(.026,8,8),ne(16498468,.28,.7));C.position.set(.2,1.01,.02),this.kitchenGroup.add(C);let S=new w(new ee(.13,.11,.05,12),d);S.position.set(.52,.835,.02),this.kitchenGroup.add(S);let A=new w(new k(.03,.025,.22),l);A.position.set(.52,.845,.22),this.kitchenGroup.add(A);let G=new w(new ee(.02,.02,.82,8),o);G.position.set(-.62,1.14,-.32),this.kitchenGroup.add(G);let T=new w(new ee(.02,.02,.82,8),o);T.position.set(.02,1.14,-.32),this.kitchenGroup.add(T);let H=new w(new ee(.016,.016,.72,8),o);H.rotation.z=Math.PI/2,H.position.set(-.3,1.52,-.32),this.kitchenGroup.add(H),[-.44,-.28].forEach((z,O)=>{let V=new w(new ee(.008,.008,.2,6),o);V.position.set(z,1.4,-.32),this.kitchenGroup.add(V);let $=O===0?new w(new Re(.032,8,6),o):new w(new k(.055,.07,.012),o);$.position.set(z,1.29,-.32),this.kitchenGroup.add($)});let D=new w(new Qe(.08,.06,8),h);D.position.set(-.08,1.43,-.32),this.kitchenGroup.add(D);let N=new w(new ee(.048,.042,.1,8),ne(16707722,.2,.1,{emissive:16498468,emissiveIntensity:1.4}));N.position.set(-.08,1.36,-.32),this.kitchenGroup.add(N);let q=new w(new k(1.5,1.5,.9),new Gt({visible:!1}));q.position.set(0,.75,0),this.kitchenGroup.add(q),this.kitchenGroup.visible=!1,e.add(this.kitchenGroup);let X=new w(new ee(1.4,1.4,1.2,10),new Gt({visible:!1}));X.position.y=.6,e.add(X),this._registerHit(X,"campfire",{buildId:"campfire"}),this._registerHit(q,"campfire",{buildId:"campfire"}),this.islandGroup.add(e)}_buildAnimalZone(){let e=new we;e.position.set(-4.4,0,6.2),e.rotation.y=0,this.firstPastureGroup=e;let t=new w(new k(4,.08,3.5),ne(12121030,.9,.03,{map:je.grass}));t.position.y=.04,t.receiveShadow=!0,e.add(t),this.pastureMesh=t,this.pastureFenceGroup=new we,e.add(this.pastureFenceGroup);let n=new w(new Ut(.6,.16,6,12),ne(14464092,.92));n.rotation.x=Math.PI/2,n.position.set(-1.05,.18,-.85),e.add(n);let i=ne(15381256,.92,.02);this.hayStarter=new w(new ee(.24,.28,.24,8),i),this.hayStarter.position.set(1.48,.2,-1.25),this.hayStarter.castShadow=!0,e.add(this.hayStarter),this.pastureUpgradeGroup=new we;let r=ne(9263922,.88,.04,{map:je.wood}),o=ne(12745544,.85,.04,{map:je.wood});this.pastureShelterGroup=new we,[[-.72,-.62],[.72,-.62],[-.72,.62],[.72,.62]].forEach(([N,q])=>{let X=new w(new k(.1,1.35,.1),r);X.position.set(N,.72,q),X.castShadow=!0,this.pastureShelterGroup.add(X)});let c=new w(new k(1.75,.1,1.55),o);c.position.set(0,1.42,0),c.rotation.z=-.14,c.castShadow=!0,this.pastureShelterGroup.add(c),[[-.22,.26,-.05,0],[.2,.26,-.07,.3],[-.01,.56,-.06,-.2]].forEach(([N,q,X,z])=>{let O=new w(new ee(.22,.22,.38,10),i);O.rotation.z=Math.PI/2,O.rotation.y=z,O.position.set(N,q,X),O.castShadow=!0,this.pastureShelterGroup.add(O)}),this.pastureUpgradeGroup.add(this.pastureShelterGroup),this.pastureTroughGroup=new we;let h=new w(new k(.85,.22,.38),r);h.position.set(0,.19,0),h.castShadow=!0;let a=new w(new k(.74,.06,.28),new Gt({color:5557494}));a.position.set(0,.28,0),this.pastureTroughGroup.add(h,a),this.pastureUpgradeGroup.add(this.pastureTroughGroup);let l=new w(new ee(.035,.04,1.15,6),r);l.position.set(-1.68,.65,-1.35);let d=new w(new k(.75,.05,.05),r);d.position.set(-1.35,1.2,-1.1),d.rotation.y=-.4;let p=new w(new Qe(.18,.18,8),ne(14251782,.4,.4));p.position.set(-1.05,1.1,-.85);let u=new w(new Re(.08,8,8),ne(16638023,.2,.1,{emissive:16498468,emissiveIntensity:1.6}));u.position.set(-1.05,1,-.85),this.pastureUpgradeGroup.add(l,d,p,u),this.pastureUpgradeGroup.visible=!1,e.add(this.pastureUpgradeGroup),this.pastureNurseryGroup=new we;let f=ne(14251782,.65,.2),y=new Fo({color:16708551,transparent:!0,opacity:.34,roughness:.15,metalness:.05}),m=[-1.05,-.85];[[-.68,-.68],[.68,-.68],[-.68,.68],[.68,.68]].forEach(([N,q])=>{let X=new w(new k(.07,1.38,.07),f);X.position.set(m[0]+N,.72,m[1]+q),X.castShadow=!0,this.pastureNurseryGroup.add(X)});let _=new w(new Qe(1.08,.48,4),y);_.position.set(m[0],1.62,m[1]),_.rotation.y=Math.PI/4,this.pastureNurseryGroup.add(_);let g=new w(new Dt(.14,0),ne(16096779,.2,.3,{emissive:16498468,emissiveIntensity:1.4}));g.position.set(m[0],1.88,m[1]),this.pastureNurseryGroup.add(g),this.pastureFeederGroup=new we;let x=new w(new k(.76,.24,.42),r);x.position.set(0,.16,0),x.castShadow=!0;let v=new w(new k(.64,.08,.3),ne(16436245,.85));v.position.set(0,.28,0);let M=new w(new ee(.16,.22,.46,8),ne(14251782,.7,.15));M.position.set(-.22,.48,0),M.castShadow=!0,this.pastureFeederGroup.add(x,v,M),this.pastureNurseryGroup.add(this.pastureFeederGroup),this.pastureNurseryGroup.visible=!1,e.add(this.pastureNurseryGroup),this.eggsGroup=new we,this.eggsGroup.position.set(-1.05,.2,-.85),e.add(this.eggsGroup),this.animalsGroup=new we,e.add(this.animalsGroup),this._pastureTier=-1,this._applyPastureTier(0),this._registerHit(t,"animals",{buildId:"pasture1"}),this.islandGroup.add(e),this.secondPastureGroup=new we,this.secondPastureGroup.position.set(.4,0,6.2),this.secondPastureGroup.rotation.y=0;let E=new w(new k(4.8,.08,4.2),ne(12121030,.9,.03,{map:je.grass}));E.position.y=.04,E.receiveShadow=!0,this.secondPastureGroup.add(E),this.secondPastureMesh=E,this.secondPastureFenceGroup=new we,this.secondPastureGroup.add(this.secondPastureFenceGroup);let b=n.clone();b.position.set(-1.05,.18,-.85),this.secondPastureGroup.add(b),this.spHayStarter=this.hayStarter.clone(),this.secondPastureGroup.add(this.spHayStarter);let C=ne(12093013,.88,.04,{map:je.wood});this.secondPastureUpgradeGroup=new we,this.spShelter=this.pastureShelterGroup.clone(),this.spTrough=this.pastureTroughGroup.clone();let S=l.clone(),A=d.clone(),G=p.clone(),T=u.clone();this.secondPastureUpgradeGroup.add(this.spShelter,this.spTrough,S,A,G,T),this.secondPastureUpgradeGroup.visible=!1,this.secondPastureGroup.add(this.secondPastureUpgradeGroup),this.secondPastureNurseryGroup=new we,[[-.68,-.68],[.68,-.68],[-.68,.68],[.68,.68]].forEach(([N,q])=>{let X=new w(new k(.07,1.38,.07),f);X.position.set(m[0]+N,.72,m[1]+q),X.castShadow=!0,this.secondPastureNurseryGroup.add(X)});let H=_.clone(),D=g.clone();this.spFeederGroup=this.pastureFeederGroup.clone(),this.secondPastureNurseryGroup.add(H,D,this.spFeederGroup),this.secondPastureNurseryGroup.visible=!1,this.secondPastureGroup.add(this.secondPastureNurseryGroup),this.secondPastureEggsGroup=new we,this.secondPastureEggsGroup.position.set(-1.05,.2,-.85),this.secondPastureGroup.add(this.secondPastureEggsGroup),this.secondPastureAnimalsGroup=new we,this.secondPastureGroup.add(this.secondPastureAnimalsGroup),this._secondPastureTier=-1,this._applySecondPastureTier(0),this._registerHit(E,"animals",{buildId:"pasture2"}),this.secondPastureGroup.visible=!1,this.islandGroup.add(this.secondPastureGroup)}_applySecondPastureTier(e){if(this._secondPastureTier===e)return;this._secondPastureTier=e;let t=[{w:4.8,d:4.2},{w:6.4,d:5.4},{w:8,d:6.6}][e]||{w:4.8,d:4.2},n=t.w*.5,i=t.d*.5;for(this.secondPastureMesh.scale.set(t.w/4.8,1,t.d/4.2),this.secondPastureBounds={minX:-(n-.38),maxX:n-.38,minZ:-(i-.38),maxZ:i-.38};this.secondPastureFenceGroup.children.length;)this.secondPastureFenceGroup.remove(this.secondPastureFenceGroup.children[0]);let r=ne(12093013,.88,.04,{map:je.wood}),o=(a,l,d,p,u,f)=>{let y=new w(new k(a,l,d),r);y.position.set(p,u,f),y.castShadow=!0,this.secondPastureFenceGroup.add(y)},c=Math.max(.8,(t.w-1.2)*.5);o(c,.11,.1,-(n-c*.5),.48,-i),o(c,.11,.1,n-c*.5,.48,-i),o(t.w,.11,.1,0,.48,i),o(.1,.11,t.d,-n,.48,0),o(.1,.11,t.d,n,.48,0);let h=e===2?8:e===1?7:5;for(let a=0;a<h;a++){let l=-n+a/(h-1)*t.w;o(.14,.72,.14,l,.36,-i),o(.14,.72,.14,l,.36,i)}if(this.spHayStarter.position.set(n-.52,.2,-(i-.5)),this.spShelter.position.set(n-.95,0,-(i-.92)),this.spTrough.position.set(n-.55,0,i-.5),this.spFeederGroup.position.set(-(n-.78),0,i-.54),this.secondPastureDefaultPos={x:0+n,z:5.2},this.store?.camp?.campLayout?.pasture2||this.secondPastureGroup.position.set(0+n,0,5.2),this.secondPasturePathStones&&this.secondPasturePathStones.length>=2){let a=this.secondPastureGroup.position.x,l=this.secondPastureGroup.position.z;[[a,l-(i+1.35)],[a,l-(i+.56)]].forEach(([p,u],f)=>{let y=this.secondPasturePathStones[f],m=this.getGrassHeight?this.getGrassHeight(p,u):0;y.position.set(p,m+.03,u)})}}_applyPastureTier(e){if(this._pastureTier===e)return;this._pastureTier=e;let t=[{w:4.8,d:4.2},{w:6.4,d:5.4},{w:8,d:6.6}][e]||{w:4.8,d:4.2},n=t.w*.5,i=t.d*.5;if(this.firstPastureDefaultPos={x:0-n,z:5.2},this.firstPastureGroup&&!this.store?.camp?.campLayout?.pasture1){this.firstPastureGroup.position.set(0-n,0,5.2);let a=yi.find(l=>l.id==="animals");a&&a.pos.set(0-n,0,5.2)}for(this.pastureMesh.scale.set(t.w/4,1,t.d/3.5),this.pastureBounds={minX:-(n-.38),maxX:n-.38,minZ:-(i-.38),maxZ:i-.38};this.pastureFenceGroup.children.length;)this.pastureFenceGroup.remove(this.pastureFenceGroup.children[0]);let r=ne(12093013,.88,.04,{map:je.wood}),o=(a,l,d,p,u,f)=>{let y=new w(new k(a,l,d),r);y.position.set(p,u,f),y.castShadow=!0,this.pastureFenceGroup.add(y)},c=Math.max(.8,(t.w-1.2)*.5);o(c,.11,.1,-(n-c*.5),.48,-i),o(c,.11,.1,n-c*.5,.48,-i),o(t.w,.11,.1,0,.48,i),o(.1,.11,t.d,-n,.48,0),o(.1,.11,t.d,n,.48,0);let h=e===2?8:e===1?7:5;for(let a=0;a<h;a++){let l=-n+a/(h-1)*t.w;o(.14,.72,.14,l,.36,-i),o(.14,.72,.14,l,.36,i)}if(this.hayStarter.position.set(n-.52,.2,-(i-.5)),this.pastureShelterGroup.position.set(n-.95,0,-(i-.92)),this.pastureTroughGroup.position.set(n-.55,0,i-.5),this.pastureFeederGroup&&this.pastureFeederGroup.position.set(-(n-.78),0,i-.54),this.pasturePathStones&&this.pasturePathStones.length>=2){let a=0-n,l=5.2;[[a,l-(i+1.35)],[a,l-(i+.56)]].forEach(([p,u],f)=>{let y=this.pasturePathStones[f],m=this.getGrassHeight?this.getGrassHeight(p,u):0;y.position.set(p,m+.03,u)})}}_buildMerchantZone(){let e=this.merchantMeta||{x:-9.8,z:-10.5},t=new we;t.position.set(e.x,0,e.z),t.rotation.y=.45,this.merchantGroup=t;let n=ne(14066802,.86,.05,{map:je.wood}),i=ne(9263922,.88,.05,{map:je.wood}),r=new w(new k(2.7,.22,2.8),n);r.position.set(0,.1,.2),r.receiveShadow=!0,t.add(r);for(let[u,f]of[[-1.2,-1],[1.2,-1],[-1.2,1.4],[1.2,1.4]]){let y=new w(new ee(.1,.12,.55,7),i);y.position.set(u,.28,f),y.castShadow=!0,t.add(y)}let o=new w(new k(2.05,.78,.85),i);o.position.set(0,.52,-.35),o.castShadow=!0,t.add(o);let c=new w(new k(2.15,.1,.96),n);c.position.set(0,.92,-.35),c.castShadow=!0,t.add(c);let h=new w(new k(2.35,.14,1.3),ne(16777215,.74,.04,{map:je.awning}));h.position.set(0,1.88,-.25),h.rotation.x=.2,h.castShadow=!0,t.add(h);for(let u of[-.95,.95]){let f=new w(new ee(.055,.06,1.78,6),i);f.position.set(u,1,-.7),f.castShadow=!0,t.add(f)}let a=new w(new Dt(.16,0),ne(16638023,.2,.1,{emissive:16096779,emissiveIntensity:1.4}));a.position.set(-.75,1.56,.22),t.add(a);let l=new w(new k(.54,.44,.54),n);l.position.set(-.62,1.18,-.35),l.castShadow=!0,t.add(l),[15680580,16498468,2278750].forEach((u,f)=>{let y=new w(new wt(.13,0),ne(u,.55));y.position.set(.25+f*.28,1.08,-.32+f%2*.14),t.add(y)});let p=new w(new k(.76,.36,.06),n);p.position.set(.95,1.45,-.15),p.rotation.y=.25,t.add(p),this._registerHit(o,"merchant",{buildId:"merchant"}),this._registerHit(c,"merchant",{buildId:"merchant"}),this._registerHit(h,"merchant",{buildId:"merchant"}),this._registerHit(r,"merchant",{buildId:"merchant"}),this.islandGroup.add(t)}_buildAirshipDockZone(){let e=this.airshipDockMeta||{x:-9.24,z:-15.81,ang:-2.1},t=new we;t.position.set(e.x,0,e.z),t.rotation.y=-e.ang;let n=ne(14066802,.86,.05,{map:je.wood}),i=ne(9263922,.88,.05,{map:je.wood}),r=new w(new k(5.2,.26,2.5),n);r.position.set(.8,.14,0),r.receiveShadow=!0,r.castShadow=!0,t.add(r);for(let[H,D]of[[-1.3,-1],[1.1,-1],[3.1,-1],[-1.3,1],[1.1,1],[3.1,1]]){let N=new w(new ee(.11,.13,.95,7),i);N.position.set(H,.42,D),N.castShadow=!0,t.add(N)}for(let H of[-1.1,1.1]){let D=new w(new k(4.6,.09,.09),i);D.position.set(.9,.86,H),t.add(D)}for(let H of[-.95,.95]){let D=new w(new ee(.14,.16,.7,8),i);D.position.set(3.05,.56,H),t.add(D)}let o=new w(new ee(.06,.07,2,6),i);o.position.set(-1.1,1.12,-1),t.add(o);let c=new w(new Dt(.24,0),ne(3718648,.2,.1,{emissive:959977,emissiveIntensity:1.6}));c.position.set(-1.1,2.18,-1),t.add(c);let h=new w(new k(2.8,.16,1.35),n);h.position.set(4.55,.34,0),h.rotation.z=.08,h.castShadow=!0,t.add(h);let a=ne(14870768,.8,.05);for(let H of[-.95,.95]){let D=new w(new ee(.035,.035,3.2,5),a);D.rotation.z=Math.PI/2-.14,D.position.set(4.65,.82,H*.86),t.add(D)}let l=new we;l.position.set(7.6,5.1,0),l.rotation.y=Math.PI/2-.18,l.scale.setScalar(4.7);let d=new Re(.92,24,16);d.scale(1.65,.78,.92);let p=new w(d,ne(16708551,.6,.06));p.castShadow=!0,l.add(p);let u=ne(14251782,.42,.42),f=new w(new Re(.14,12,10),u);f.scale.set(.7,1,1),f.position.set(1.48,0,0),l.add(f),[-.52,.52].forEach(H=>{let D=new w(new Ut(.7,.06,10,24),u);D.rotation.y=Math.PI/2,D.scale.set(.92,.78,1),D.position.set(H,0,0),l.add(D)});let y=ne(889992,.56,.12);[-1,1].forEach(H=>{let D=new w(new k(.68,.08,.64),y);D.position.set(-.7,0,H*.88),D.rotation.x=H*.18,l.add(D);let N=new w(new k(.08,.09,.65),u);N.position.set(-.38,0,H*.88),N.rotation.x=H*.18,l.add(N)});let m=ne(7877903,.8,.06),_=ne(9584654,.72,.1),g=new w(new k(1.45,.44,.7),m);g.position.set(0,-1,0),g.castShadow=!0,l.add(g);let x=new w(new k(1.5,.07,.76),_);x.position.set(0,-.77,0),l.add(x);let v=new w(new k(1.36,.07,.58),_);v.position.set(0,-1.23,0),l.add(v);let M=ne(16707722,.2,.2,{emissive:16498468,emissiveIntensity:.9}),E=new w(new k(.04,.16,.44),M);E.position.set(.73,-.95,0),l.add(E),[-.42,0,.42].forEach(H=>{[-1,1].forEach(D=>{let N=new w(new k(.2,.14,.03),M);N.position.set(H,-.96,D*.355),l.add(N)})});let b=ne(13358561,.45,.2);[[-.44,-.28],[.44,-.28],[-.44,.28],[.44,.28]].forEach(([H,D])=>{let N=new w(new ee(.028,.028,.84,8),b);N.position.set(H,-.54,D),l.add(N)});let C=new w(new ee(.11,.14,.12,10),u);C.rotation.z=Math.PI/2,C.position.set(.76,-.92,0),l.add(C);let S=new w(new Re(.12,10,10),ne(16710083,.2,.1,{emissive:16498468,emissiveIntensity:2}));S.position.set(.84,-.92,0),l.add(S);let A=new we;A.position.set(-.82,-.96,0);let G=ne(16498468,.3,.6),T=new w(new Re(.08,8,8),u);A.add(T,new w(new k(.04,.74,.11),G),new w(new k(.04,.11,.74),G)),l.add(A),t.add(l),this.airshipMesh=l,this.airshipBaseY=5.1,this.airshipProp=A,this.airshipProps=null,t.traverse(H=>{H.isMesh&&this._registerHit(H,"airship")}),this.islandGroup.add(t)}_buildTentInteriorScene(){this.tentCtrl=Sd({scene:this.scene,camera:this.camera,controls:this.controls,canvas:this.canvas,store:this.store,onOpenChest:()=>this.callbacks.onTentObjectClick&&this.callbacks.onTentObjectClick("chest"),onExit:()=>this.setMode("island")}),this.tentGroup=this.tentCtrl.tentGroup,this.tentFurnMeshes={},this.tentHitMeshes=[]}_buildLabels(){this.labelsContainer.innerHTML="",this.zoneLabels={},yi.forEach(e=>{let t=document.createElement("button");t.type="button",t.className="world-label",t.textContent=e.label,t.addEventListener("click",n=>{n.stopPropagation(),this.callbacks.onZoneInteract&&this.callbacks.onZoneInteract(e.id)}),this.labelsContainer.appendChild(t),this.zoneLabels[e.id]=t})}setMode(e){this.mode=e;let t=e==="tent";this.islandGroup.visible=!t,this.clouds.forEach(n=>n.visible=!t),this.labelsContainer.style.display=t?"none":"block",this.tentCtrl&&this.tentCtrl.setActive(t),t||(this._applyControlsMode(!1),this._updateCameraPose())}getTentFurnitureStatus(){return this.tentCtrl?this.tentCtrl.getBuiltInCatalogStatus():[]}placeTentFurniture(e,t=!1){this.tentCtrl&&(t?this.tentCtrl.placeCraftFurnitureInTent(e):this.tentCtrl.togglePlaceFurniture(e))}syncFromState(){let e=this.store.camp,t=Date.now(),n=this.store.getTentLevel?this.store.getTentLevel():1;if(this.tentExteriors&&[1,2,3,4].forEach(T=>{this.tentExteriors[T]&&(this.tentExteriors[T].visible=T===n)}),this.tentCtrl&&(this.tentCtrl.syncFromState(),this.tentCtrl.applyLevel(n)),this.zoneLabels&&this.zoneLabels.tent){let T={1:"\u26FA \u5E33\u7BF7\u5132\u7269\u7BB1",2:"\u26FA Lv.2 \u96D9\u5C64\u5927\u5E33\u7BF7",3:"\u{1FAB5} Lv.3 \u539F\u6728\u5C0F\u5C4B",4:"\u{1F3F0} Lv.4 \u77F3\u780C\u5B85\u90B8"},H=this.store.getTentAccumulatedIncome?this.store.getTentAccumulatedIncome(t):{coins:0},D=T[n]||"\u26FA \u5E33\u7BF7\u5132\u7269\u7BB1";this.zoneLabels.tent.textContent=H.coins>0?`${D} (\u{1F4B0}+${H.coins})`:D}this.kitchenGroup&&(this.kitchenGroup.visible=this.store.hasUpgrade("kitchen")),this.greenhouseGroup&&(this.greenhouseGroup.visible=this.store.hasGreenhouse()),this.secondFarmGroup&&(this.secondFarmGroup.visible=this.store.hasSecondFarm()),this.secondGreenhouseGroup&&(this.secondGreenhouseGroup.visible=this.store.hasGreenhouse2()),Object.entries(this.tentFurnMeshes).forEach(([T,H])=>{H&&(H.visible=e.placedFurniture.includes(T))}),this.plotMeshes.forEach(T=>{if(T.index>=12&&!this.store.hasSecondFarm())return;let H=this.store.isPlotUnlocked(T.index),D=e.plots[T.index];if(T.soil.material.color.setHex(H?D.watered?4927260:7029800:4937059),ei(T.cropHolder),!H){let X=new w(new k(.1,.34,.1),ne(6583435));X.position.y=.17,T.cropHolder.add(X);return}if(!D||!D.cropId)return;let N=this.store.getPlotProgress(D,t),q=u0(D.cropId,N);T.cropHolder.add(q)});let i=this.store.hasUpgrade("pen_9")?2:this.store.hasUpgrade("pen_6")?1:0;this._applyPastureTier(i),this.pastureUpgradeGroup&&(this.pastureUpgradeGroup.visible=i>=1),this.pastureNurseryGroup&&(this.pastureNurseryGroup.visible=this.store.hasNursery());let r=this.store.hasSecondPen(),o=this.store.hasUpgrade("pen2_9")?2:this.store.hasUpgrade("pen2_6")?1:0;this._applySecondPastureTier(o),this.secondPastureGroup&&(this.secondPastureGroup.visible=r),this.secondPasturePathGroup&&(this.secondPasturePathGroup.visible=r),this.secondPastureUpgradeGroup&&(this.secondPastureUpgradeGroup.visible=o>=1),this.secondPastureNurseryGroup&&(this.secondPastureNurseryGroup.visible=this.store.hasNursery2()),ei(this.eggsGroup),this.secondPastureEggsGroup&&ei(this.secondPastureEggsGroup);let c=[],h=[];e.incubators.forEach(T=>{r&&this.secondPastureEggsGroup&&T.pen===2?h.push(T):c.push(T)});let a=(T,H)=>{let D=T.length;T.forEach((N,q)=>{let X=bt[N.animalId],z=this.store.getEggProgress(N,t),O=new w(new wt(.16,0),ne(z.ready?16498468:X.bodyColor,.5));O.scale.set(.85,1.2,.85);let V=0,$=0;if(D===1)V=0,$=0;else if(D<=5){let de=q/D*Math.PI*2;V=Math.cos(de)*.25,$=Math.sin(de)*.25}else if(q===0)V=0,$=0;else if(q<=4){let de=(q-1)/Math.min(4,D-1)*Math.PI*2;V=Math.cos(de)*.24,$=Math.sin(de)*.24}else{let de=D-5,P=(q-5)/Math.max(1,de)*Math.PI*2+.4;V=Math.cos(P)*.44,$=Math.sin(P)*.44}O.position.set(V,.18,$),O.userData.wobble=z.ready?6:1.5,H.add(O)})};a(c,this.eggsGroup),this.secondPastureEggsGroup&&a(h,this.secondPastureEggsGroup);let l=new Map;(this.animalActors||[]).forEach(T=>{T&&T.uid&&l.set(T.uid,T)}),ei(this.animalsGroup),this.secondPastureAnimalsGroup&&ei(this.secondPastureAnimalsGroup),this.animalActors=[];let d=this.pastureBounds,p=this.secondPastureBounds||d,u=T=>[[T.maxX*.45,T.minZ*.45],[T.minX*.25,T.maxZ*.45],[T.maxX*.65,T.maxZ*.4],[T.minX*.6,T.maxZ*.35],[.2,-.15],[T.maxX*.72,-.1],[T.minX*.65,T.maxZ*.68],[.1,T.maxZ*.72],[T.maxX*.68,T.maxZ*.66]],f=u(d),y=u(p),m=0,_=0;e.animals.forEach((T,H)=>{let D=bt[T.animalId],N=this.store.getAnimalProgress(T,t),q=this.store.getByproductProgress(T,t),X=d0(T.animalId,N.ready),z=r&&this.secondPastureAnimalsGroup&&T.pen===2,O=z?2:1,V=z?this.secondPastureAnimalsGroup:this.animalsGroup,$=z?p:d,de=z?y:f,P=z?_++:m++,[U,j]=de[P%de.length],ce=T.uid||`idx_${H}`,F=l.get(ce),ae=Math.max(.32,Math.min(.62,(D?.scale||.85)*(N.ready?.52:.36))),Y=U,Z=j,re,me;if(F&&F.group===O)Y=ct.clamp(F.mesh.position.x,$.minX,$.maxX),Z=ct.clamp(F.mesh.position.z,$.minZ,$.maxZ),X.position.set(Y,F.mesh.position.y||.08,Z),X.rotation.y=F.mesh.rotation.y||0,re=F.target?F.target.clone():new I(Y,.08,Z),me=typeof F.wait=="number"?F.wait:1.5;else{X.position.set(Y,.08,Z);let L=Y,ue=Z,te=$.maxX-$.minX,ie=$.maxZ-$.minZ;for(let ge=0;ge<12;ge++){let Se=$.minX+Math.random()*te,Ae=$.minZ+Math.random()*ie;if(!(Math.hypot(Se- -1.05,Ae- -.85)<.85+ae)&&Math.hypot(Se-Y,Ae-Z)>=.7){L=Se,ue=Ae;break}}X.rotation.y=Math.atan2(L-Y,ue-Z),re=new I(L,.08,ue),me=2+Math.random()*2.5}let se=null;if(q?.ready?se=q.byproduct.icon:N.ready?se="\u2728":T.fedFav?se="\u{1F496}":T.fedCount===0&&(se="\u{1F955}"),se){let L=h0(se);L.position.set(0,1.15,0),X.add(L),X.userData.statusSprite=L}V.add(X),this.animalActors.push({uid:ce,mesh:X,animalId:T.animalId,radius:ae,bounds:$,group:O,nestCenter:[-1.05,-.85],target:re,wait:me,gaitPhase:F?.gaitPhase??Math.random()*Math.PI*2,idleMode:F?.idleMode??(Math.random()<.6?"graze":"look"),idleTimer:F?.idleTimer??1.8+Math.random()*2.5})});let g=e.plots.filter(T=>this.store.isPlotUnlocked(T.index)&&T.cropId&&this.store.getPlotProgress(T,t).state==="ready").length,x=e.incubators.filter(T=>this.store.getEggProgress(T,t).ready).length,v=e.animals.filter(T=>this.store.getAnimalProgress(T,t).ready).length,M=e.animals.filter(T=>this.store.getByproductProgress(T,t)?.ready).length,E=this.store.hasSecondFarm()?this.store.hasGreenhouse()&&this.store.hasGreenhouse2()?"\u{1F33F} \u96D9\u5340\u6EAB\u5BA4\u8FB2\u7530":"\u{1F33E} \u96D9\u5340\u8FB2\u7530":this.store.hasGreenhouse()?"\u{1F33F} \u6EAB\u5BA4\u8FB2\u7530":"\u{1F331} \u6236\u5916\u8FB2\u5730";this.zoneLabels.farm&&(this.zoneLabels.farm.textContent=g>0?`${E} (\u2728${g}\u53EF\u6536)`:E);let b=this.store.hasSecondPen()?this.store.hasNursery()&&this.store.hasNursery2()?"\u{1F31F} \u96D9\u5340\u6046\u6EAB\u7267\u5834":"\u{1F3E1} \u96D9\u5340\u7267\u5834":this.store.hasNursery()?"\u{1F31F} \u6046\u6EAB\u7267\u5834":"\u{1F95A} \u5B75\u86CB\u8207\u7267\u5834";if(this.zoneLabels.animals){let T=x+v+M;this.zoneLabels.animals.textContent=T>0?`${b} (\u2728${T}\u5C31\u7DD2)`:b}let C=e.forestPlots||[],S=0;for(let T of this.forestMeshes){let H=C[T.index],D=this.store.isForestPlotUnlocked(T.index);if(T.soil.material.color.setHex(D?5978916:3879725),ei(T.treeHolder),D&&H&&H.treeId){let N=this.store.getForestProgress(H,t);N.state==="ready"&&S++;let q=this._makeTreeById(H.treeId),X=N.state==="ready"?.62:.24+(N.pct||0)*.36;q.scale.setScalar(X),T.treeHolder.add(q)}}this.zoneLabels.forest&&(this.zoneLabels.forest.textContent=S>0?`\u{1F332} \u5CF6\u5DBC\u6797\u5834 (\u2728${S}\u53EF\u63A1)`:"\u{1F332} \u5CF6\u5DBC\u6797\u5834");let A=Array.isArray(e.placedDecors)?e.placedDecors:[],G=new Set(A.map(T=>T.uid));for(let[T,H]of this.placedDecorGroups.entries())G.has(T)||(ei(H.group),this.islandGroup.remove(H.group),this.zoneHitMeshes=this.zoneHitMeshes.filter(D=>D.userData?.buildId!==T),this.placedDecorGroups.delete(T));for(let T of A){let H=this.placedDecorGroups.get(T.uid);if(!H||H.treeId!==T.treeId||H.furnId!==T.furnId){H&&(ei(H.group),this.islandGroup.remove(H.group),this.zoneHitMeshes=this.zoneHitMeshes.filter(V=>V.userData?.buildId!==T.uid));let N=new we,q=T.furnId?Wi(T.furnId):this._makeTreeById(T.treeId);q.position.set(0,0,0),N.add(q);let X=T.furnId?Ns[T.furnId]?.radius||.95:1.05,z=T.furnId?1.8:2.8,O=new w(new ee(X*.92,X,z,10),new Gt({visible:!1}));O.position.y=z*.5,N.add(O),this._registerHit(O,null,{buildId:T.uid}),this.islandGroup.add(N),H={group:N,treeId:T.treeId||null,furnId:T.furnId||null,hitMesh:O,data:T},this.placedDecorGroups.set(T.uid,H)}else H.data=T}this.applyCampLayout()}_getPastureHw(e){let t=e===2?this._secondPastureTier>=0?this._secondPastureTier:0:this._pastureTier>=0?this._pastureTier:0;return([{w:4.8,d:4.2},{w:6.4,d:5.4},{w:8,d:6.6}][t]||{w:4.8,d:4.2}).w*.5}getBuildSpecs(){let e=this.merchantMeta||{x:-9.8,z:-10.5},t=this.firstPastureDefaultPos?this.firstPastureDefaultPos.x:-this._getPastureHw(1),n=this.secondPastureDefaultPos?this.secondPastureDefaultPos.x:this._getPastureHw(2),i={tent:{id:"tent",label:"\u26FA \u5E33\u7BF7",group:this.tentExtRoot,radius:2.15,defaultPos:{x:1.2,z:-11,rot:0},zoneId:"tent",visible:()=>!0},campfire:{id:"campfire",label:"\u{1F525} \u71DF\u706B\uFF06\u6599\u7406",group:this.campfireGroup,radius:1.85,defaultPos:{x:3.4,z:-7.2,rot:0},zoneId:"campfire",visible:()=>!0},merchant:{id:"merchant",label:"\u2693 \u78BC\u982D\u5546\u5E97",group:this.merchantGroup,radius:1.85,defaultPos:{x:e.x,z:e.z,rot:.45},zoneId:"merchant",visible:()=>!0},farm1:{id:"farm1",label:"\u{1F331} \u7B2C\u4E00\u8FB2\u7530",group:this.farmGroup,radius:2.35,pairGroup:"farm",snapStepX:4.8,snapStepZ:3.85,defaultPos:{x:-2.4,z:-1.8,rot:0},zoneId:"farm",visible:()=>!0},farm2:{id:"farm2",label:"\u{1F33E} \u7B2C\u4E8C\u8FB2\u7530",group:this.secondFarmGroup,radius:2.35,pairGroup:"farm",snapStepX:4.8,snapStepZ:3.85,defaultPos:{x:2.4,z:-1.8,rot:0},zoneId:null,visible:()=>!!this.store?.hasSecondFarm?.()},pasture1:{id:"pasture1",label:"\u{1F95A} \u7B2C\u4E00\u7267\u5834",group:this.firstPastureGroup,radius:2.55,pairGroup:"pasture",snapStepX:this._getPastureHw(1)+this._getPastureHw(2),snapStepZ:4.5,defaultPos:{x:t,z:5.2,rot:0},zoneId:"animals",visible:()=>!0},pasture2:{id:"pasture2",label:"\u{1F3E1} \u7B2C\u4E8C\u7267\u5834",group:this.secondPastureGroup,radius:2.55,pairGroup:"pasture",snapStepX:this._getPastureHw(1)+this._getPastureHw(2),snapStepZ:4.5,defaultPos:{x:n,z:5.2,rot:0},zoneId:null,visible:()=>!!this.store?.hasSecondPen?.()},forest:{id:"forest",label:"\u{1F332} \u5CF6\u5DBC\u6797\u5834",group:this.forestGroup,radius:2.35,defaultPos:{x:6.6,z:5.2,rot:0},zoneId:"forest",visible:()=>!0}};return(this.pineTrees||[]).forEach(r=>{i[r.id]={id:r.id,label:r.label,group:r.group,radius:1.05,pairGroup:"tree",snapStepX:2.25,snapStepZ:2.25,defaultPos:r.defaultPos,zoneId:null,isTree:!0,visible:()=>!this.store?.camp?.campLayout?.[r.id]?.removed}}),this.placedDecorGroups.forEach((r,o)=>{if(r.furnId){let c=An.find(a=>a.id===r.furnId),h=Ns[r.furnId]?.radius||.95;i[o]={id:o,label:`${c?.icon||"\u{1FA91}"} ${c?.name||"\u81EA\u88FD\u5BB6\u5177"}`,group:r.group,radius:h,defaultPos:{x:r.data.x,z:r.data.z,rot:r.data.rot||0},zoneId:null,isPlacedDecor:!0,isPlacedFurn:!0,visible:()=>!0}}else{let c=Tt[r.treeId]?.name||"\u88DD\u98FE\u6A39",h=Tt[r.treeId]?.icon||"\u{1F332}";i[o]={id:o,label:`${h} ${c}`,group:r.group,radius:1.05,pairGroup:"tree",snapStepX:2.25,snapStepZ:2.25,defaultPos:{x:r.data.x,z:r.data.z,rot:r.data.rot||0},zoneId:null,isPlacedDecor:!0,visible:()=>!0}}}),i}getBuildLayoutOccupiedPads(){let e=this.getBuildSpecs(),t=this.store?.camp?.campLayout||{},n=[];return Object.values(e).forEach(i=>{if(!i.visible())return;let r=i.isPlacedDecor?null:t[i.id],o=r&&Number.isFinite(Number(r.x))?Number(r.x):i.group?i.group.position.x:i.defaultPos.x,c=r&&Number.isFinite(Number(r.z))?Number(r.z):i.group?i.group.position.z:i.defaultPos.z,h=i.radius+.45;n.push({x:o,z:c,rx:h,rz:h})}),n}applyCampLayout(){let e=this.getBuildSpecs(),t=this.store?.camp?.campLayout||{};if(Object.values(e).forEach(n=>{if(!n.group)return;let i=n.isPlacedDecor?null:t[n.id];if(n.isTree&&(n.group.visible=!(i&&i.removed),!n.group.visible))return;let r=i&&Number.isFinite(Number(i.x))?Number(i.x):n.defaultPos.x,o=i&&Number.isFinite(Number(i.z))?Number(i.z):n.defaultPos.z,c=i&&Number.isFinite(Number(i.rot))?Number(i.rot):n.defaultPos.rot,h=this.getGrassHeight?this.getGrassHeight(r,o):0;if(n.group.position.set(r,h,o),n.group.rotation.y=c,n.zoneId){let a=yi.find(l=>l.id===n.zoneId);a&&a.pos.set(r,h,o)}n.id==="campfire"&&this.fireLight&&this.fireLight.position.set(r,h+1.2,o)}),this.buildSelectedId&&this._updateBuildHighlight(),this.activeFestival&&this.mode!=="build"){let n=JSON.stringify(t);this._lastFestLayoutSig!==n&&(this._lastFestLayoutSig=n,this._rebuildFestivalScenery())}}setBuildMode(e){this.mode==="tent"&&e||(this.mode=e?"build":"island",this.buildDragging=!1,this.buildDragLastValid=null,this.controls&&(this.controls.enabled=!0),this.labelsContainer&&(this.labelsContainer.style.display=e?"none":"block"),this.selectBuildItem(null),e||this._rebuildFestivalScenery())}selectBuildItem(e){let t=this.getBuildSpecs(),n=e&&t[e]&&t[e].visible()?t[e]:null;if(this.buildSelectedId=n?n.id:null,this._updateBuildHighlight(),this.callbacks.onBuildSelect){let i=n&&n.group?(Math.round((Number(n.group.rotation.y)||0)*180/Math.PI)%360+360)%360:0;this.callbacks.onBuildSelect(n?{id:n.id,label:n.label,isTree:!!n.isTree,isPlacedDecor:!!n.isPlacedDecor,isPlacedFurn:!!n.isPlacedFurn,rotDeg:i}:null)}}setSelectedBuildRotationDeg(e,t=!0){if(!this.buildSelectedId)return 0;let i=this.getBuildSpecs()[this.buildSelectedId];if(!i||!i.group)return 0;let r=(Math.round(Number(e)||0)%360+360)%360;return i.group.rotation.y=r*(Math.PI/180),t&&this.saveCurrentCampLayout(),r}rotateSelectedBuildItem(){if(!this.buildSelectedId)return 0;let t=this.getBuildSpecs()[this.buildSelectedId];if(!t||!t.group)return 0;let n=Math.round((Number(t.group.rotation.y)||0)*180/Math.PI);return this.setSelectedBuildRotationDeg(n+15,!0)}removeSelectedBuildItem(){if(!this.buildSelectedId)return;let t=this.getBuildSpecs()[this.buildSelectedId];!t||!t.isTree&&!t.isPlacedDecor||!t.group||(t.isTree?(t.group.visible=!1,this.saveCurrentCampLayout(t.id),this.store.chopNativePine()):t.isPlacedDecor&&(this.store.chopDecorTree(t.id),this.syncFromState()),this.selectBuildItem(null))}storeSelectedBuildItem(){if(!this.buildSelectedId)return;let t=this.getBuildSpecs()[this.buildSelectedId];!t||!t.isPlacedDecor||(this.store.storeDecorTree(t.id),this.syncFromState(),this.selectBuildItem(null))}placeDecorItemFromCatalog(e){let t=this.getBuildSpecs(),n=this.airshipDockMeta||{x:-7.1,z:-12.1},i=Ns[e]?.radius||1.05,r=(l,d)=>{let p=Math.atan2(d,l),u=this._islandScaleFn?this._islandScaleFn(p):1,f=Math.max(4,14.2*u-i*.45);if(Math.hypot(l,d)>f||Math.hypot(l-n.x,d-n.z)<i+2.4)return!1;for(let y of Object.values(t)){if(!y.visible()||!y.group)continue;let m=(i+y.radius)*.88;if(Math.hypot(l-y.group.position.x,d-y.group.position.z)<m)return!1}return!0},o=0,c=0,h=r(0,0);if(!h)e:for(let l=1.6;l<=12;l+=1.2){let d=Math.max(8,Math.round(2*Math.PI*l/1.4));for(let p=0;p<d;p++){let u=p/d*Math.PI*2,f=Math.round(Math.cos(u)*l*100)/100,y=Math.round(Math.sin(u)*l*100)/100;if(r(f,y)){o=f,c=y,h=!0;break e}}}if(!h)return this.store.toast("\u26A0\uFE0F \u5CF6\u4E0A\u66AB\u7121\u7A7A\u4F4D\u53EF\u653E\u7F6E\u64FA\u8A2D"),null;let a=this.store.placeDecorTree(e,o,c,0);return!a||!a.uid?null:(this.syncFromState(),this.selectBuildItem(a.uid),a.uid)}resetCampLayout(){this.store.resetCampLayout(),this.applyCampLayout(),this.selectBuildItem(null),this._rebuildFestivalScenery(),this.store.toast("\u21BA \u5DF2\u6062\u5FA9\u9810\u8A2D\u71DF\u5730\u914D\u7F6E")}_applyBuildSnap(e,t,n){let i=this.getBuildSpecs(),r=t,o=n,c=null;if(e.pairGroup){let h=1.05;for(let a of Object.values(i)){if(a.id===e.id||!a.visible()||!a.group||a.pairGroup!==e.pairGroup)continue;let l=a.group.position.x,d=a.group.position.z,p=e.snapStepX||e.radius+a.radius,u=e.snapStepZ||e.radius+a.radius;if(Math.hypot(t-l,n-d)>Math.max(p,u)+1.6)continue;let f=a.group.rotation.y,y=Math.cos(f),m=Math.sin(f),_=[[l+p*y,d-p*m],[l-p*y,d+p*m],[l+u*m,d+u*y],[l-u*m,d-u*y]];for(let[g,x]of _){let v=Math.hypot(t-g,n-x);v<h&&(h=v,r=g,o=x,c=f)}}}if(c===null)for(let h of Object.values(i))h.id===e.id||!h.visible()||!h.group||e.pairGroup&&h.pairGroup!==e.pairGroup||!e.pairGroup&&Math.hypot(t-h.group.position.x,n-h.group.position.z)>6.5||(Math.abs(r-h.group.position.x)<.32&&(r=h.group.position.x),Math.abs(o-h.group.position.z)<.32&&(o=h.group.position.z));return{x:r,z:o,snappedRot:c}}isBuildSpotValid(e,t,n){let i=this.getBuildSpecs(),r=i[e];if(!r)return!1;let o=Math.atan2(n,t),c=this._islandScaleFn?this._islandScaleFn(o):1,h=Math.max(4,14.2*c-r.radius*.45);if(Math.hypot(t,n)>h)return!1;for(let l of Object.values(i)){if(l.id===e||!l.visible()||!l.group)continue;let d=r.pairGroup&&l.pairGroup===r.pairGroup?.78:.88,p=(r.radius+l.radius)*d;if(Math.hypot(t-l.group.position.x,n-l.group.position.z)<p)return!1}let a=this.airshipDockMeta||{x:-7.1,z:-12.1};return!(Math.hypot(t-a.x,n-a.z)<r.radius+2.4)}saveCurrentCampLayout(e=null){let t=this.getBuildSpecs(),n=this.store?.camp?.campLayout||{},i={};Object.values(t).forEach(r=>{if(!r.group)return;let o=Math.round(r.group.position.x*100)/100,c=Math.round(r.group.position.z*100)/100,h=Math.round(r.group.rotation.y*1e3)/1e3;if(r.isPlacedDecor){this.store.updateDecorTreeTransform(r.id,o,c,h);return}let a=r.isTree&&(r.id===e||!r.group.visible||!!(n[r.id]?.removed&&!r.group.visible));i[r.id]={x:o,z:c,rot:h,...a?{removed:!0}:{}}}),this.store.saveCampLayout(i)}_updateBuildHighlight(e=!0){if(!this.buildHighlightMesh){let n=new Er(.88,1,36);n.rotateX(-Math.PI/2);let i=new Gt({color:3003583,side:Bn,transparent:!0,opacity:.9});this.buildHighlightMesh=new w(n,i),this.buildHighlightMesh.visible=!1,this.islandGroup.add(this.buildHighlightMesh)}if(this.mode!=="build"||!this.buildSelectedId){this.buildHighlightMesh.visible=!1;return}let t=this.getBuildSpecs()[this.buildSelectedId];if(!t||!t.group){this.buildHighlightMesh.visible=!1;return}this.buildHighlightMesh.visible=!0,this.buildHighlightMesh.position.set(t.group.position.x,t.group.position.y+.14,t.group.position.z),this.buildHighlightMesh.scale.setScalar(t.radius),this.buildHighlightMesh.material.color.setHex(e?3003583:15680580)}_rebuildFestivalScenery(){this.activeFestival&&(this.festivalGroup&&(ei(this.festivalGroup),this.islandGroup.remove(this.festivalGroup),this.festivalGroup=null),this.festivalPoints&&(this.scene.remove(this.festivalPoints),this.festivalPoints.geometry&&this.festivalPoints.geometry.dispose(),this.festivalPoints.material&&this.festivalPoints.material.dispose(),this.festivalPoints=null),this.festivalSkyLanterns=[],this._buildFestivalScenery())}_bindEvents(){window.addEventListener("resize",()=>this._updateCameraPose());let e=0,t=0,n=new I;this.canvas.addEventListener("pointerdown",i=>{if(e=i.clientX,t=i.clientY,this.mode!=="build")return;let r=this.canvas.getBoundingClientRect();this.pointer.x=(i.clientX-r.left)/r.width*2-1,this.pointer.y=-((i.clientY-r.top)/r.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);let c=this.raycaster.intersectObjects(this.zoneHitMeshes,!1).find(h=>h.object.userData.buildId)?.object.userData.buildId||null;if(c){this.buildSelectedId!==c&&this.selectBuildItem(c);let h=this.getBuildSpecs()[c];h&&h.group&&(this.buildDragging=!0,this.buildDragLastValid={x:h.group.position.x,z:h.group.position.z},this.controls&&(this.controls.enabled=!1))}}),this.canvas.addEventListener("pointermove",i=>{if(this.mode!=="build"||!this.buildDragging||!this.buildSelectedId)return;let r=this.canvas.getBoundingClientRect();if(this.pointer.x=(i.clientX-r.left)/r.width*2-1,this.pointer.y=-((i.clientY-r.top)/r.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),!this.raycaster.ray.intersectPlane(this.buildGroundPlane,n))return;let o=this.getBuildSpecs()[this.buildSelectedId];if(!o||!o.group)return;let c=Math.atan2(n.z,n.x),h=this._islandScaleFn?this._islandScaleFn(c):1,a=Math.max(4,14.2*h-o.radius*.45),l=Math.hypot(n.x,n.z),d=l>a?n.x/l*a:n.x,p=l>a?n.z/l*a:n.z,u=this._applyBuildSnap(o,d,p),f=u.x,y=u.z,m=this.getGrassHeight?this.getGrassHeight(f,y):0;if(o.group.position.set(f,m,y),u.snappedRot!==null&&Math.abs(o.group.rotation.y-u.snappedRot)>.001&&(o.group.rotation.y=u.snappedRot,this.callbacks.onBuildSelect)){let g=(Math.round((u.snappedRot||0)*180/Math.PI)%360+360)%360;this.callbacks.onBuildSelect({id:o.id,label:o.label,isTree:!!o.isTree,rotDeg:g})}if(o.zoneId){let g=yi.find(x=>x.id===o.zoneId);g&&g.pos.set(f,m,y)}o.id==="campfire"&&this.fireLight&&this.fireLight.position.set(f,m+1.2,y);let _=this.isBuildSpotValid(o.id,f,y);this._updateBuildHighlight(_)}),this.canvas.addEventListener("pointerup",i=>{if(this.mode==="build"){if(this.buildDragging&&this.buildSelectedId){let c=this.getBuildSpecs()[this.buildSelectedId];if(this.buildDragging=!1,this.controls&&(this.controls.enabled=!0),c&&c.group){if(!this.isBuildSpotValid(c.id,c.group.position.x,c.group.position.z)&&this.buildDragLastValid){let a=this.buildDragLastValid.x,l=this.buildDragLastValid.z,d=this.getGrassHeight?this.getGrassHeight(a,l):0;if(c.group.position.set(a,d,l),c.zoneId){let p=yi.find(u=>u.id===c.zoneId);p&&p.pos.set(a,d,l)}c.id==="campfire"&&this.fireLight&&this.fireLight.position.set(a,d+1.2,l),this.store.toast("\u26A0\uFE0F \u6B64\u8655\u8207\u5176\u4ED6\u8A2D\u65BD\u6216\u908A\u754C\u91CD\u758A")}else this.saveCurrentCampLayout();this._updateBuildHighlight(!0)}this.buildDragLastValid=null;return}if(Math.hypot(i.clientX-e,i.clientY-t)<=8){let c=this.canvas.getBoundingClientRect();this.pointer.x=(i.clientX-c.left)/c.width*2-1,this.pointer.y=-((i.clientY-c.top)/c.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);let a=this.raycaster.intersectObjects(this.zoneHitMeshes,!1).find(l=>l.object.userData.buildId)?.object.userData.buildId||null;this.selectBuildItem(a)}return}if(Math.hypot(i.clientX-e,i.clientY-t)>8)return;let r=this.canvas.getBoundingClientRect();if(this.pointer.x=(i.clientX-r.left)/r.width*2-1,this.pointer.y=-((i.clientY-r.top)/r.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),this.mode==="tent"){let c=this.raycaster.intersectObjects(this.tentHitMeshes,!0);c.length>0&&c[0].object.userData.tentObj&&this.callbacks.onTentObjectClick&&this.callbacks.onTentObjectClick(c[0].object.userData.tentObj);return}let o=this.raycaster.intersectObjects(this.zoneHitMeshes,!1);o.length>0&&o[0].object.userData.zoneId&&this.callbacks.onZoneInteract&&this.callbacks.onZoneInteract(o[0].object.userData.zoneId)})}_updateAnimations(e){if(this.flameParts.forEach((n,i)=>{let r=.86+Math.sin(this.elapsed*(8.5+i*2.4)+i*1.3)*.18,o=.94+Math.cos(this.elapsed*(6+i*1.9)+i)*.08;n.scale.set(o,r,o),n.rotation.x=Math.sin(this.elapsed*(4.5+i)+i)*.09}),this.flameSparks&&this.flameSparks.forEach(n=>{let i=(this.elapsed*.9+n.userData.phase)%1.4;n.position.y=.45+i*.95,n.position.x=n.userData.baseX+Math.sin(this.elapsed*5+n.userData.phase)*.08,n.position.z=n.userData.baseZ+Math.cos(this.elapsed*4.5+n.userData.phase)*.08;let r=Math.max(.05,1-i/1.4);n.scale.setScalar(r)}),je.water&&(je.water.offset.y+=e*.85),this.swayingFlora&&this.swayingFlora.forEach(n=>{n.group.rotation.z=Math.sin(this.elapsed*2.1+n.phase)*n.amp,n.group.rotation.x=Math.cos(this.elapsed*1.6+n.phase*.7)*(n.amp*.65)}),this.distantIslands&&this.distantIslands.forEach(n=>{n.position.y=n.userData.baseY+Math.sin(this.elapsed*.75+n.userData.phase)*.35}),this.distantSpinners&&this.distantSpinners.forEach(n=>{n.mesh.rotation.y+=e*n.speed}),this.festivalPoints&&this.festivalPoints.geometry){let n=this.festivalPoints.geometry.getAttribute("position"),{mode:i,speeds:r,count:o}=this.festivalPoints.userData;for(let c=0;c<o;c++){let h=n.getX(c),a=n.getY(c),l=r[c]||1;i==="rise"?(a+=e*l,a>14&&(a=-1)):(a-=e*l,a<-2&&(a=16)),h+=Math.sin(this.elapsed*.9+c*.7)*e*.25,n.setXY(c,h,a)}n.needsUpdate=!0}if(this.festivalSkyLanterns&&this.festivalSkyLanterns.length&&this.festivalSkyLanterns.forEach(n=>{n.position.y+=e*n.userData.speed,n.position.x=n.userData.baseX+Math.sin(this.elapsed*.7+n.userData.phase)*.45,n.position.y>16&&(n.position.y=.5)}),this.airshipMesh){let n=this.airshipBaseY||2.6;this.airshipMesh.position.y=n+Math.sin(this.elapsed*1.35)*.14,this.airshipMesh.rotation.z=Math.sin(this.elapsed*.85)*.025,this.airshipMesh.rotation.x=Math.cos(this.elapsed*1.05)*.018}this.airshipProps&&this.airshipProps.length?this.airshipProps.forEach(n=>{n.rotation.x+=e*12}):this.airshipProp&&(this.airshipProp.rotation.x+=e*11),this.fireLight.intensity=2.3+Math.sin(this.elapsed*11)*.45,this.crystals.forEach((n,i)=>{n.rotation.y+=e*(.4+i%2*.2)}),this.clouds.forEach(n=>{n.userData.angle+=n.userData.speed*e,n.position.x=Math.cos(n.userData.angle)*n.userData.dist,n.position.z=Math.sin(n.userData.angle)*n.userData.dist}),this.eggsGroup.children.forEach((n,i)=>{n.rotation.z=Math.sin(this.elapsed*(n.userData.wobble||1.5)+i)*.16}),this.secondPastureEggsGroup&&this.secondPastureEggsGroup.children.forEach((n,i)=>{n.rotation.z=Math.sin(this.elapsed*(n.userData.wobble||1.5)+i)*.16});let t=this.pastureBounds||{minX:-1.62,maxX:1.62,minZ:-1.36,maxZ:1.36};this.animalActors.forEach((n,i)=>{let r=n.bounds||t,o=r.maxX-r.minX,c=r.maxZ-r.minZ;if(n.wait-=e,n.wait<=0){let M=n.mesh.position.x,E=n.mesh.position.z;for(let b=0;b<14;b++){let C=r.minX+Math.random()*o,S=r.minZ+Math.random()*c;if(n.nestCenter&&Math.hypot(C-n.nestCenter[0],S-n.nestCenter[1])<.85+n.radius)continue;let A=!0;for(let G=0;G<this.animalActors.length;G++){if(G===i)continue;let T=this.animalActors[G];if(T.group!==n.group)continue;let H=n.radius+T.radius+.22;if(Math.hypot(C-T.mesh.position.x,S-T.mesh.position.z)<H||Math.hypot(C-T.target.x,S-T.target.z)<H){A=!1;break}}if(A){M=C,E=S;break}}n.target.set(M,.08,E),n.wait=2.4+Math.random()*3.2}let h=n.target.x-n.mesh.position.x,a=n.target.z-n.mesh.position.z,l=Math.hypot(h,a),{headGroup:d,tail:p,statusSprite:u,legs:f,wings:y,headBaseY:m,headBaseZ:_}=n.mesh.userData,g=n.animalId,x=g==="chicken"||g==="duck",v=Math.min(1,e*8);if(l>.12){let M=g==="cow"?.5:g==="duck"?.56:g==="sheep"?.6:g==="chicken"?.64:.7,E=g==="cow"?5.2:g==="duck"?7.2:g==="sheep"?6.6:g==="chicken"?8.8:7.8,b=Math.min(l,e*M);n.mesh.position.x+=h/l*b,n.mesh.position.z+=a/l*b;let S=Math.atan2(h,a)-n.mesh.rotation.y;for(;S>Math.PI;)S-=Math.PI*2;for(;S<-Math.PI;)S+=Math.PI*2;n.mesh.rotation.y+=S*v,n.gaitPhase=(n.gaitPhase||0)+e*E;let A=n.gaitPhase,G=Math.abs(Math.sin(A))*(g==="cow"?.012:g==="duck"?.016:.014);if(n.mesh.position.y=.08+G,x){let T=g==="duck"?.42:.48;f?.l&&(f.l.rotation.x=Math.sin(A)*T),f?.r&&(f.r.rotation.x=Math.sin(A+Math.PI)*T);let H=Math.sin(A)*(g==="duck"?.12:.045);if(n.mesh.rotation.z+=(H-n.mesh.rotation.z)*v,y?.length)for(let D of y)D.mesh.rotation.z=D.baseZ+D.side*Math.sin(A)*(g==="duck"?.08:.04);if(d){if(g==="chicken"){let D=Math.sin(A*2);d.position.z=(_||.15)+D*.032,d.position.y=(m||.42)+Math.abs(Math.cos(A))*.012,d.rotation.x+=(D*.12-d.rotation.x)*v}else d.position.z=_||.15,d.position.y=m||.42,d.rotation.x+=(Math.sin(A*2)*.06-d.rotation.x)*v;d.rotation.y+=(0-d.rotation.y)*v}}else{let T=g==="cow"?.34:g==="sheep"?.4:.44,H=A,D=g==="cow"?A+Math.PI*.5:A,N=A+Math.PI,q=g==="cow"?A+Math.PI*1.5:A+Math.PI;f?.fl&&(f.fl.rotation.x=Math.sin(H)*T),f?.br&&(f.br.rotation.x=Math.sin(D)*T),f?.fr&&(f.fr.rotation.x=Math.sin(N)*T),f?.bl&&(f.bl.rotation.x=Math.sin(q)*T);let X=Math.sin(A)*(g==="cow"?.035:.045);if(n.mesh.rotation.z+=(X-n.mesh.rotation.z)*v,d){d.position.z=_||.26,d.position.y=m||.44;let z=.06+Math.sin(A*2)*(g==="cow"?.055:.075);d.rotation.x+=(z-d.rotation.x)*v,d.rotation.y+=(Math.sin(A)*.04-d.rotation.y)*v}}}else{if(n.mesh.position.y+=(.08-n.mesh.position.y)*v,n.mesh.rotation.z+=(0-n.mesh.rotation.z)*v,f)for(let E of Object.values(f))E.rotation.x+=(0-E.rotation.x)*v;if(y?.length)for(let E of y)E.mesh.rotation.z+=(E.baseZ-E.mesh.rotation.z)*v;n.idleTimer=(n.idleTimer??2.2)-e,n.idleTimer<=0&&(n.idleMode=n.idleMode==="graze"?"look":"graze",n.idleTimer=n.idleMode==="graze"?2.6+Math.random()*2.8:1.6+Math.random()*2);let M=this.elapsed*2.4+i*1.7;if(d){d.position.z+=((_??d.position.z)-d.position.z)*v,d.position.y+=((m??d.position.y)-d.position.y)*v;let E=0,b=0;n.idleMode==="graze"?x?(E=Math.sin(M*2.8)>-.2?.62+Math.max(0,Math.sin(M*7.5))*.34:.18,b=Math.sin(M*.9)*.24):g==="pig"?(E=.56+Math.sin(M*3.8)*.14,b=Math.sin(M*2.7)*.22):(E=.68+Math.sin(M*3.6)*.08,b=Math.sin(M*.75)*.22):(E=.04+Math.sin(M*.9)*.06,b=Math.sin(M*.65)*.36),d.rotation.x+=(E-d.rotation.x)*Math.min(1,e*5.5),d.rotation.y+=(b-d.rotation.y)*Math.min(1,e*4.5)}}p&&(g==="cow"||g==="sheep"||g==="pig"?p.rotation.z=Math.sin(this.elapsed*(l>.12?6.5:4.2)+i*2.1)*.32:x&&(p.rotation.x=Math.sin(this.elapsed*4+i)*(l>.12?.12:.05))),u&&(u.position.y=1.15+Math.sin(this.elapsed*3.4+i)*.06)});for(let n=0;n<this.animalActors.length;n++)for(let i=n+1;i<this.animalActors.length;i++){let r=this.animalActors[n],o=this.animalActors[i];if(r.group!==o.group)continue;let c=o.mesh.position.x-r.mesh.position.x,h=o.mesh.position.z-r.mesh.position.z,a=Math.hypot(c,h),l=r.radius+o.radius+.16;if(a<l){a<.001&&(c=1,h=0,a=1);let d=(l-a)*.5,p=c/a,u=h/a;r.mesh.position.x-=p*d,r.mesh.position.z-=u*d,o.mesh.position.x+=p*d,o.mesh.position.z+=u*d,(Math.hypot(r.target.x-o.mesh.position.x,r.target.z-o.mesh.position.z)<l||Math.hypot(r.target.x-r.mesh.position.x,r.target.z-r.mesh.position.z)<.35)&&(r.target.set(r.mesh.position.x,.08,r.mesh.position.z),r.wait=Math.max(r.wait,1.2+Math.random()*1.5)),(Math.hypot(o.target.x-r.mesh.position.x,o.target.z-r.mesh.position.z)<l||Math.hypot(o.target.x-o.mesh.position.x,o.target.z-o.mesh.position.z)<.35)&&(o.target.set(o.mesh.position.x,.08,o.mesh.position.z),o.wait=Math.max(o.wait,1.2+Math.random()*1.5))}}this.animalActors.forEach(n=>{let i=n.bounds||t;if(n.mesh.position.x=ct.clamp(n.mesh.position.x,i.minX,i.maxX),n.mesh.position.z=ct.clamp(n.mesh.position.z,i.minZ,i.maxZ),n.nestCenter){let r=n.mesh.position.x-n.nestCenter[0],o=n.mesh.position.z-n.nestCenter[1],c=Math.hypot(r,o),h=.8+n.radius;c<h&&c>.001&&(n.mesh.position.x=n.nestCenter[0]+r/c*h,n.mesh.position.z=n.nestCenter[1]+o/c*h)}n.target.x=ct.clamp(n.target.x,i.minX,i.maxX),n.target.z=ct.clamp(n.target.z,i.minZ,i.maxZ)})}_updateLabelPositions(){if(this.mode!=="island")return;let e=window.innerWidth,t=window.innerHeight;yi.forEach(n=>{let i=this.zoneLabels[n.id];if(!i)return;let r=new I(n.pos.x,n.labelY??2.2,n.pos.z).project(this.camera);if(r.z>1)i.style.opacity="0",i.style.pointerEvents="none";else{let o=(r.x*.5+.5)*e,c=(-r.y*.5+.5)*t;i.style.opacity="1",i.style.pointerEvents="auto",i.style.transform=`translate(-50%, -50%) translate(${o}px, ${c}px)`}})}_animate(){requestAnimationFrame(()=>this._animate());let e=Math.min(.05,this.clock.getDelta());if(!(this._contextLost||document.visibilityState==="hidden")){if(this.elapsed+=e,this._updateAnimations(e),this.tentCtrl&&this.tentCtrl.update(e,this.elapsed),this.controls){if(this.mode!=="tent"){let t=this.controls.target.x,n=this.controls.target.z,i=ct.clamp(t,-11,11),r=ct.clamp(n,-11,11);(i!==t||r!==n)&&(this.camera.position.x+=i-t,this.camera.position.z+=r-n,this.controls.target.x=i,this.controls.target.z=r),this.controls.target.y!==0&&(this.camera.position.y-=this.controls.target.y,this.controls.target.y=0)}this.controls.update()}this.renderer.render(this.scene,this.camera),this._updateLabelPositions()}}};var ra={egg_chicken:`<svg viewBox="0 0 48 48" fill="none">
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
  </svg>`};function p0(s){return`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="43" rx="12" ry="2.5" fill="#000" opacity="0.22"/>
    <rect x="9" y="8" width="30" height="34" rx="5" fill="#e7cfa8" stroke="#78350f" stroke-width="2"/>
    <path d="M9 14 H39" stroke="#92400e" stroke-width="1.6"/>
    <rect x="12" y="17" width="24" height="21" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
    <g transform="translate(12 16) scale(0.5)">${s.replace(/<svg[^>]*>|<\/svg>/g,"").replace(/id="ic_/g,'id="seed_ic_').replace(/url\(#ic_/g,"url(#seed_ic_")}</g>
    <circle cx="36" cy="37" r="6.5" fill="#22c55e" stroke="#14532d" stroke-width="1.6"/>
    <path d="M36 40 V34 M36 36 Q39 33 40 35" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`}function mt(s,e="\u{1F4E6}",t=""){let n=t?`rpg-svg-icon sz-${t}`:"rpg-svg-icon";if(ra[s])return`<span class="${n}">${ra[s]}</span>`;if(s.startsWith("seed_")){let i="crop_"+s.slice(5);if(ra[i])return`<span class="${n}">${p0(ra[i])}</span>`}return`<span class="rpg-emoji-fallback">${e}</span>`}var Me=s=>document.getElementById(s),he=new ta,at=null,en=null,Ei="buy";var ks="campfire",br=null;function ti(s){let e=Me("toast");e&&(e.textContent=s,e.classList.add("show"),clearTimeout(ti._t),ti._t=setTimeout(()=>e.classList.remove("show"),2600))}he.onToast(ti);function Rd(){Me("hudCoins").textContent=he.coins.toLocaleString(),Me("hudName").textContent=he.nickname||"\u6C42\u751F\u5192\u96AA\u8005";let s=Object.values(he.camp.bag).reduce((c,h)=>c+(Number(h)||0),0);Me("hudBagCount").textContent=String(s);let e=Me("hudFriendBadge");if(e){let c=Number(he.unreadSocial||0);e.textContent=c>9?"9+":String(c),e.style.display=c>0?"inline-block":"none"}let t=Me("hudRadarCount");if(t){let c=Number(he.onlineCount||0);t.textContent=c>0?`${c}\u4EBA`:"\u5728\u7DDA"}let n=new Date,i=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,r=Me("btnDailyClaim");if(r){let c=he.lastClaimDate===i;r.textContent=c?"\u2705 \u5DF2\u7C3D\u5230":"\u{1FA82} \u7C3D\u5230 +100",r.className=`hud-mini-btn ${c?"done":"ready"}`}let o=Me("btnReliefClaim");if(o){let c=he.coins<50;o.textContent=c?"\u{1F6DF} \u9818\u6551\u6FDF +100":"\u{1F6DF} \u6551\u6FDF\u91D1",o.className=`hud-mini-btn ${c?"relief-ready":"done"}`}}function qi(){oa();let s=Me("feedPromptBackdrop"),e=Me("feedPromptBody");s&&s.classList.remove("active"),e&&(e.innerHTML="")}function xi(){qi(),en=null,Me("modalBackdrop").classList.remove("active"),Me("modalBody").innerHTML="",oa()}var Cd=0;function On(s,e,t){Cd=Date.now(),en={type:s,title:e,renderFn:t},Me("modalTitle").textContent=typeof e=="function"?e():e,Me("modalBackdrop").classList.add("active"),t()}function _i(){en&&typeof en.renderFn=="function"&&(typeof en.title=="function"&&(Me("modalTitle").textContent=en.title()),en.renderFn())}var _r="sweet_potato";function f0(){On("farm",()=>he.hasSecondFarm()?`${he.hasGreenhouse()&&he.hasGreenhouse2()?"\u{1F33F} \u96D9\u5340\u6EAB\u5BA4\u8FB2\u7530":"\u{1F33E} \u96D9\u5340\u8FB2\u7530"}\uFF08\u5171 ${he.getUnlockedPlotCount()} \u683C\uFF09`:he.hasGreenhouse()?"\u{1F33F} \u6EAB\u5BA4\u8FB2\u7530\uFF08\u52A0\u901F 35% \xB7 \u96E2\u7DDA\u7167\u5E38\u6210\u9577\uFF09":"\u{1F331} \u6236\u5916\u8FB2\u5730\uFF08\u96E2\u7DDA\u7167\u5E38\u6210\u9577\uFF09",()=>{let e=he.getUnlockedPlotCount(),t=he.hasGreenhouse(),n=he.hasSecondFarm(),i=Date.now(),r=Me("modalBody"),o=Object.values(kt).map(l=>{let d=he.getTotalItemCount(`seed_${l.id}`),p=l.seedPrice===0?"\u514D\u8CBB\u7121\u9650":d>0?`\u5EAB\u5B58 ${d}`:`\u{1F4B0}${l.seedPrice.toLocaleString()}`,u=t?l.growSec*.65:l.growSec;return`
          <button type="button" class="seed-pill ${_r===l.id?"active":""}" data-crop="${l.id}">
            <div class="seed-pill-icon">${mt(`seed_${l.id}`,l.icon,"plot")}</div>
            <span class="seed-pill-name">${l.name}</span>
            <small class="seed-pill-meta">${zt(u)} \xB7 ${p}</small>
          </button>
        `}).join(""),c=(l,d)=>{if(!he.isPlotUnlocked(d))return'<div class="plot-card locked"><div>\u{1F512}</div><small>\u672A\u958B\u58BE</small></div>';if(!l.cropId)return`
          <button type="button" class="plot-card empty" data-plant="${d}">
            <div class="plot-icon">\u{1F7EB}</div>
            <div class="plot-title">\u7A7A\u5730 #${d+1}</div>
            <small>\u9EDE\u6B64\u7A2E\u690D</small>
          </button>
        `;let p=kt[l.cropId],u=he.getPlotProgress(l,i);return u.state==="ready"?`
          <button type="button" class="plot-card ready" data-harvest="${d}">
            <div class="plot-icon">${mt(`crop_${p.id}`,p.icon,"plot")}</div>
            <div class="plot-title">${p.name}</div>
            <small class="ready-tag">\u2728 \u9EDE\u64CA\u6536\u6210</small>
          </button>
        `:`
        <div class="plot-card growing" data-plot-state="growing" data-plot-idx="${d}">
          <div class="plot-icon">${mt(`crop_${p.id}`,p.icon,"plot")}</div>
          <div class="plot-title">${p.name}</div>
          <div class="mini-bar"><span data-plot-bar="${d}" style="width:${Math.round(u.pct*100)}%"></span></div>
          <small data-plot-rem="${d}">${zt(u.remSec)}</small>
          ${l.watered?'<span class="watered-badge">\u{1F4A7}\u5DF2\u52A0\u901F</span>':`<button type="button" class="btn-tiny" data-water="${d}">\u{1F4A7}\u6F86\u6C34 -20%</button>`}
        </div>
      `},h=he.camp.plots.slice(0,12).map((l,d)=>c(l,d)).join(""),a=n?he.camp.plots.slice(12,24).map((l,d)=>c(l,d+12)).join(""):"";r.innerHTML=`
      <div class="panel-tip">\u9078\u64C7\u4E0A\u65B9\u7A2E\u5B50\uFF0C\u9EDE\u64CA\u4E0B\u65B9\u7A7A\u5730\u7ACB\u5373\u7A2E\u690D\uFF01<b>\u5730\u74DC\u82D7\u6C38\u4E45\u514D\u8CBB</b>\uFF0C\u7834\u7522\u4E5F\u80FD\u96A8\u6642\u6771\u5C71\u518D\u8D77\u3002</div>
      <div class="seed-picker">${o}</div>
      <div class="action-bar">
        <button type="button" class="btn-gold" id="btnHarvestAll">\u{1F33E} \u4E00\u9375\u6536\u6210\u5168\u90E8</button>
        <button type="button" class="btn-secondary" id="btnPlantAll">\u{1F331} \u7A7A\u5730\u5168\u7A2E\u300C${kt[_r].name}\u300D</button>
      </div>
      ${n?`<div class="section-head">\u{1F33F} \u7B2C\u4E00\u8FB2\u7530\uFF08#1\uFF5E#12${he.hasGreenhouse()?" \xB7 \u6EAB\u5BA4\u52A0\u901F 35%":""}\uFF09</div>`:""}
      <div class="plots-grid">${h}</div>
      ${n?`<div class="section-head">\u{1F33E} \u7B2C\u4E8C\u8FB2\u7530\uFF08#13\uFF5E#24${he.hasGreenhouse2()?" \xB7 \u6EAB\u5BA4\u52A0\u901F 35%":""}\uFF09</div><div class="plots-grid">${a}</div>`:""}
    `,r.querySelectorAll("[data-crop]").forEach(l=>{l.onclick=()=>{_r=l.dataset.crop,_i()}}),r.querySelectorAll("[data-plant]").forEach(l=>{l.onclick=()=>he.plantPlot(Number(l.dataset.plant),_r)}),r.querySelectorAll("[data-water]").forEach(l=>{l.onclick=()=>he.waterPlot(Number(l.dataset.water))}),r.querySelectorAll("[data-harvest]").forEach(l=>{l.onclick=()=>he.harvestPlot(Number(l.dataset.harvest))}),Me("btnHarvestAll").onclick=()=>he.harvestAllReady(),Me("btnPlantAll").onclick=()=>{let l=0;for(let d=0;d<24;d++)if(he.isPlotUnlocked(d)&&!he.camp.plots[d].cropId)if(he.plantPlot(d,_r))l++;else break;l===0&&ti("\u{1F331} \u76EE\u524D\u6C92\u6709\u7A7A\u5730\u6216\u91D1\u5E63\u4E0D\u8DB3")}})}var Mr="pine";function m0(){On("forest",()=>`\u{1F332} \u5CF6\u5DBC\u6797\u5834\uFF08${he.getUnlockedForestCount()}/9 \u683C\uFF09`,()=>{let s=Me("modalBody"),e=Date.now(),t=he.camp.bag||{},n=Object.values(Tt).map(o=>{let c=Mr===o.id?"active":"",h=t[`seedling_${o.id}`]||0,a=h>0?`\u{1F392}\xD7${h}`:`\u{1F4B0}${Qt(o.seedPrice)}`;return`
          <button type="button" class="seed-pill ${c}" data-ftree="${o.id}">
            <div class="seed-pill-icon">${mt(`seedling_${o.id}`,o.icon,"lg")}</div>
            <div class="seed-pill-name">${o.name}</div>
            <div class="seed-pill-meta">${zt(o.growSec)} \xB7 ${a}</div>
          </button>
        `}).join(""),i=(o,c)=>{if(!he.isForestPlotUnlocked(c))return'<div class="plot-card locked"><div>\u{1F512}</div><small>\u6797\u5834\u64F4\u5EFA\u89E3\u9396</small></div>';if(!o||!o.treeId)return`
          <button type="button" class="plot-card empty" data-fplant="${c}">
            <div style="font-size:22px;">\u{1F331}</div>
            <div class="plot-title">\u7A7A\u6797\u5730</div>
            <small>\u9EDE\u6B64\u7A2E\u690D</small>
          </button>
        `;let h=Tt[o.treeId]||Tt.pine,a=he.getForestProgress(o,e);return a.state==="ready"?`
          <div class="plot-card ready">
            <div style="font-size:24px;">${mt(`decor_${h.id}`,h.icon,"md")}</div>
            <div class="plot-title">${h.name}</div>
            <div class="ranch-cell-actions" style="width:100%;margin-top:4px;">
              <button type="button" class="btn-xs btn-gold" data-fchop="${c}">\u{1FA93} \u780D\u4F10</button>
              <button type="button" class="btn-xs btn-primary" data-ftrans="${c}">\u{1F332} \u79FB\u690D</button>
            </div>
          </div>
        `:`
        <div class="plot-card growing">
          <div style="font-size:22px;">${mt(`seedling_${h.id}`,h.icon,"md")}</div>
          <div class="plot-title">${h.name}</div>
          <div class="mini-bar"><span data-forest-bar="${c}" style="width:${Math.round(a.pct*100)}%"></span></div>
          <small data-forest-rem="${c}">${zt(a.remSec)}</small>
          ${o.watered?'<span class="watered-badge">\u{1F4A7}\u5DF2\u52A0\u901F</span>':`<button type="button" class="btn-tiny" data-fwater="${c}">\u{1F4A7}\u6F86\u6C34 -20%</button>`}
        </div>
      `},r=(he.camp.forestPlots||[]).map((o,c)=>i(o,c)).join("");s.innerHTML=`
      <div class="panel-tip">\u7A2E\u690D\u6A39\u82D7\u4E26\u7B49\u5F85\u719F\u6210\uFF0C\u53EF\u9078\u64C7 <b>\u{1FA93} \u780D\u4F10\u6210\u6728\u6750</b> \u6216 <b>\u{1F332} \u79FB\u690D\u6210\u5CF6\u5DBC\u88DD\u98FE\u6A39</b>\uFF01</div>
      <div class="seed-picker">${n}</div>
      <div class="action-bar">
        <button type="button" class="btn-gold" id="btnChopAllForest">\u{1FA93} \u4E00\u9375\u780D\u4F10</button>
        <button type="button" class="btn-secondary" id="btnPlantAllForest">\u{1F332} \u5168\u7A2E\u300C${Tt[Mr].name}\u300D</button>
        <button type="button" class="btn-primary" id="btnOpenCraftFromForest">\u{1F528} \u88FD\u4F5C\u5BB6\u5177</button>
      </div>
      <div class="plots-grid">${r}</div>
    `,s.querySelectorAll("[data-ftree]").forEach(o=>{o.onclick=()=>{Mr=o.dataset.ftree,_i()}}),s.querySelectorAll("[data-fplant]").forEach(o=>{o.onclick=()=>he.plantTree(Number(o.dataset.fplant),Mr)}),s.querySelectorAll("[data-fwater]").forEach(o=>{o.onclick=()=>he.waterForestPlot(Number(o.dataset.fwater))}),s.querySelectorAll("[data-fchop]").forEach(o=>{o.onclick=()=>he.chopForestPlot(Number(o.dataset.fchop))}),s.querySelectorAll("[data-ftrans]").forEach(o=>{o.onclick=()=>he.transplantForestPlot(Number(o.dataset.ftrans))}),Me("btnChopAllForest").onclick=()=>he.chopAllForestReady(),Me("btnPlantAllForest").onclick=()=>{let o=0;for(let c=0;c<9;c++)if(he.isForestPlotUnlocked(c)&&!he.camp.forestPlots[c]?.treeId)if(he.plantTree(c,Mr))o++;else break;o===0&&ti("\u{1F332} \u76EE\u524D\u6C92\u6709\u7A7A\u6797\u5730\u6216\u91D1\u5E63\u4E0D\u8DB3")},Me("btnOpenCraftFromForest").onclick=()=>al()})}var St=null;function ol(){let s=Me("furnPreviewBackdrop");s&&s.classList.remove("active"),St&&(St.active=!1,St.raf&&(cancelAnimationFrame(St.raf),St.raf=0))}function Pd(s){let e=An.find(x=>x.id===s);if(!e)return;let t=Me("furnPreviewBackdrop"),n=Me("furnPreviewCanvas"),i=Me("furnPreviewTitle"),r=Me("furnPreviewDesc");if(!t||!n)return;if(i&&(i.textContent=`${e.icon} ${e.name}`),r&&(r.textContent=e.desc||""),t.classList.add("active"),!St){let x=new Bi({canvas:n,antialias:!0,alpha:!0});x.setPixelRatio(Math.min(window.devicePixelRatio||1,2));let v=new Rs,M=new Ft(36,1.5,.1,40),E=new jo(16777215,.9),b=new Vi(16775149,1.25);b.position.set(4,7,5);let C=new Vi(8246268,.55);C.position.set(-4,3,-4),v.add(E,b,C);let S=new w(new ee(1.45,1.55,.12,28),new Rt({color:3359061,roughness:.75,metalness:.15}));S.position.y=-.06,v.add(S);let A=new we;v.add(A),St={renderer:x,scene:v,camera:M,pivot:A,active:!1,raf:0,dragging:!1,lastX:0},n.addEventListener("pointerdown",N=>{St.dragging=!0,St.lastX=N.clientX;try{n.setPointerCapture(N.pointerId)}catch{}}),n.addEventListener("pointermove",N=>{if(!St.dragging)return;let q=N.clientX-St.lastX;St.lastX=N.clientX,St.pivot.rotation.y+=q*.015});let G=N=>{St.dragging=!1;try{n.releasePointerCapture(N.pointerId)}catch{}};n.addEventListener("pointerup",G),n.addEventListener("pointercancel",G);let T=Me("furnPreviewClose"),H=Me("furnPreviewOk");T&&(T.onclick=ol),H&&(H.onclick=ol);let D=!1;t.addEventListener("pointerdown",N=>{D=N.target===t}),t.addEventListener("click",N=>{D&&N.target===t&&ol(),D=!1})}let{renderer:o,scene:c,camera:h,pivot:a}=St;for(;a.children.length>0;){let x=a.children[0];a.remove(x)}let l=Wi(s);a.add(l),a.rotation.y=.55;let d=new un().setFromObject(l),p=new I,u=new I;d.getSize(p),d.getCenter(u);let f=Math.max(p.x,p.y,p.z,.8),y=f*2.15+.5;h.position.set(0,u.y+f*.65,y),h.lookAt(0,u.y,0);let m=Math.max(260,n.clientWidth||320),_=Math.max(180,n.clientHeight||220);o.setSize(m,_,!1),h.aspect=m/_,h.updateProjectionMatrix(),St.active=!0,St.raf&&cancelAnimationFrame(St.raf);let g=()=>{St.active&&(St.dragging||(a.rotation.y+=.01),o.render(c,h),St.raf=requestAnimationFrame(g))};St.raf=requestAnimationFrame(g)}function al(){On("craft","\u{1F528} \u6728\u5DE5\u8207\u7E54\u5E03\u574A",()=>{let s=Me("modalBody"),e=Ds.map(t=>{let n=he.canCraftFurniture(t),i=he.getTotalItemCount(t.id),r=Object.entries(t.ingredients).map(([o,c])=>{let h=$e[o]||{name:o,icon:"\u{1F4E6}"},a=he.getTotalItemCount(o);return`<span class="${a>=c?"ing-ok":"ing-miss"}">${h.icon}${h.name} ${a}/${c}</span>`}).join(" \xB7 ");return`
        <div class="shop-card">
          <div class="card-top-badges">
            <span class="badge-own">\u6301\u6709 x${i}</span>
            <span class="badge-price">\u53EF\u8CE3 \u{1F4B0}${Qt(t.sellPrice)}</span>
          </div>
          <div class="card-mid">
            <div class="card-icon is-previewable" data-preview-furn="${t.id}" title="\u9EDE\u64CA\u6AA2\u8996 3D \u5BE6\u666F\u5916\u89C0">${mt(t.id,t.icon)}</div>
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
    `,s.querySelectorAll("[data-preview-furn]").forEach(t=>{t.onclick=()=>Pd(t.dataset.previewFurn)}),s.querySelectorAll("[data-craft]").forEach(t=>{t.onclick=()=>he.craftFurniture(t.dataset.craft)})})}function oa(){br&&br.raf&&cancelAnimationFrame(br.raf),br=null}function g0(s){oa();let e=Is.find(h=>h.id===s);if(!e||!he.canCook(e)){he.cookRecipe(s,!1);return}let t=Me("feedPromptBackdrop"),n=Me("feedPromptBody");if(!t||!n){he.cookRecipe(s,!1);return}Me("feedPromptTitle").textContent=`\u{1F525} \u6293\u6E96\u706B\u5019\u30FB${e.icon} ${e.name}`,n.innerHTML=`
    <div class="fire-game-box" style="margin-bottom:0;">
      <div class="fire-game-title">\u7784\u6E96\u7DA0\u8272\u5340\u57DF\u8D77\u934B\uFF0C\u53EF\u5F97 +25% \u5B8C\u7F8E\u5C0F\u8CBB\uFF01</div>
      <div class="fire-track"><div class="fire-sweet"></div><div class="fire-cursor" id="fireCursor"></div></div>
      <div style="display:flex;gap:8px;margin-top:4px;">
        <button type="button" class="btn-secondary btn-sm" id="btnCancelFire">\u53D6\u6D88</button>
        <button type="button" class="btn-gold full" id="btnHitFire" style="flex:1;">\u{1F525} \u5C31\u662F\u73FE\u5728\u30FB\u8D77\u934B\uFF01</button>
      </div>
    </div>
  `,t.classList.add("active");let i=performance.now(),r={pos:0,raf:0};br=r;let o=h=>{r.pos=(Math.sin((h-i)/1e3*1.45*Math.PI)+1)/2;let a=Me("fireCursor");a&&(a.style.left=`${r.pos*100}%`),r.raf=requestAnimationFrame(o)};r.raf=requestAnimationFrame(o);let c=Me("btnCancelFire");c&&(c.onclick=qi),Me("btnHitFire").onclick=()=>{let h=r.pos>=.38&&r.pos<=.62;qi(),he.cookRecipe(s,h)}}function y0(){he.hasUpgrade("kitchen")||(ks="campfire"),On("campfire","\u{1F525} \u71DF\u706B\u8207\u6599\u7406\u52A0\u5DE5\u53F0",()=>{let s=Me("modalBody"),e=he.hasUpgrade("kitchen"),t=Is.filter(i=>i.station===ks);s.innerHTML=`
      <div class="subtabs">
        <button type="button" class="subtab ${ks==="campfire"?"active":""}" data-st="campfire">\u{1F525} \u71DF\u706B\u76F4\u70E4\uFF08\u514D\u8CBB\uFF09</button>
        <button type="button" class="subtab ${ks==="kitchen"?"active":""}" data-st="kitchen">\u{1F372} \u9032\u968E\u6599\u7406\u53F0 ${e?"":"\u{1F512}"}</button>
      </div>
      ${ks==="kitchen"&&!e?`<div class="lock-banner"><div>\u{1F512} \u5C1A\u672A\u89E3\u9396\u6599\u7406\u53F0\uFF01\u89E3\u9396\u5F8C\u53EF\u88FD\u4F5C\u9AD8\u50F9\u6FC3\u6E6F\u3001\u70E4\u9D28\u3001\u7159\u71FB\u57F9\u6839\u3001\u725B\u6392\u8207 580 \u5E63\u8907\u5408\u6599\u7406\u3002</div><button type="button" class="btn-gold" id="btnQuickUnlockKitchen">\u89E3\u9396\u6599\u7406\u53F0\uFF08\u{1F4B0} ${gi.find(i=>i.id==="kitchen")?.price??450} \u5E63\uFF09</button></div>`:""}
      <div class="recipe-list">
        ${t.map(i=>{let r=Object.entries(i.ingredients).map(([c,h])=>`<span class="${he.getTotalItemCount(c)>=h?"ok":"lack"}">${mt(c,$e[c].icon,"xs")} ${$e[c].name} ${he.getTotalItemCount(c)}/${h}</span>`).join(" \uFF0B "),o=he.canCook(i);return`
              <div class="recipe-card">
                <div class="recipe-main">
                  <div class="recipe-title">${mt(i.id,i.icon,"sm")} ${i.name} <span class="price-tag">\u8CE3 \u{1F4B0}${i.sellPrice}</span></div>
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
    `,s.querySelectorAll("[data-st]").forEach(i=>{i.onclick=()=>{ks=i.dataset.st,oa(),_i()}});let n=Me("btnQuickUnlockKitchen");n&&(n.onclick=()=>he.buyUpgrade("kitchen")),s.querySelectorAll("[data-cook]").forEach(i=>{i.onclick=()=>he.cookRecipe(i.dataset.cook,!1)}),s.querySelectorAll("[data-fire]").forEach(i=>{i.onclick=()=>g0(i.dataset.fire)})})}var wr=1;function E0(){On("animals",()=>he.hasSecondPen()?`\u{1F31F} \u96D9\u5340\u52D5\u7269\u7267\u5834\uFF08\u5171 ${he.getPenCapacity()} \u96BB\uFF09`:he.hasNursery()?"\u{1F31F} \u6046\u6EAB\u751F\u614B\u7267\u5834\uFF08\u5B75\u5316\u30FB\u6210\u9577\u52A0\u901F 35%\uFF09":"\u{1F95A} \u5B75\u86CB\u5DE2\u8207\u52D5\u7269\u7267\u5834",()=>{let e=Me("modalBody"),t=Date.now(),n=he.hasSecondPen();n||(wr=1);let i=he.hasNursery(),r=he.hasNursery2(),o=he.getPenSlotsUsed(1),c=he.getPen1Capacity(),h=he.getPenSlotsUsed(2),a=he.getPen2Capacity(),l=Object.values(bt).map(p=>({a:p,count:he.getTotalItemCount(`egg_${p.id}`)})).filter(p=>p.count>0),d=(p,u)=>{let f=he.camp.animals.filter(g=>(g.pen||1)===p),y=he.camp.incubators.filter(g=>(g.pen||1)===p),m=[...f.map(g=>({kind:"animal",item:g})),...y.map(g=>({kind:"egg",item:g}))],_=[];for(let g=0;g<9;g++)if(g<m.length){let x=m[g];if(x.kind==="egg"){let v=x.item,M=bt[v.animalId],E=he.getEggProgress(v,t);_.push(`
              <div class="ranch-cell occupied ${E.ready?"ready":""}">
                <div class="ranch-cell-top">
                  <span class="ranch-cell-name">${M.eggName}</span>
                  <span class="ranch-cell-fav">${E.ready?"\u2728":"\u{1F95A}"}</span>
                </div>
                <div class="ranch-cell-icon">${mt(`egg_${M.id}`,M.icon,"plot")}</div>
                <div class="mini-bar"><span data-egg-bar="${v.uid}" style="width:${Math.round(E.pct*100)}%"></span></div>
                <small class="ranch-cell-rem" data-egg-rem="${v.uid}">${E.ready?"\u2728\u53EF\u7834\u6BBC":zt(E.remSec)}</small>
                <div class="ranch-cell-actions">
                  <button type="button" class="btn-gold btn-xs" data-hatch="${v.uid}" ${E.ready?"":"disabled"}>\u{1F423} \u7834\u6BBC</button>
                </div>
              </div>
            `)}else{let v=x.item,M=bt[v.animalId],E=he.getAnimalProgress(v,t),b=he.getByproductProgress(v,t),C=Math.round((E.boost||0)*100),S=M.favCrop?kt[M.favCrop]:null;_.push(`
              <div class="ranch-cell occupied ${E.ready?"ready":""}">
                <div class="ranch-cell-top">
                  <span class="ranch-cell-name">${M.name}</span>
                  ${v.fedCount>0?`<span class="ranch-cell-boost">\u26A1${C}%</span>`:S&&!E.ready?`<span class="ranch-cell-fav" title="\u6700\u611B ${S.name}">\u{1F496}${mt(`crop_${S.id}`,S.icon,"xs")}</span>`:""}
                </div>
                <div class="ranch-cell-icon">${mt(`egg_${M.id}`,M.animalIcon,"plot")}</div>
                <div class="mini-bar"><span data-ani-bar="${v.uid}" style="width:${Math.round(E.pct*100)}%"></span></div>
                <small class="ranch-cell-rem" data-ani-rem="${v.uid}">${E.ready?"\u2728\u53EF\u52A0\u5DE5":zt(E.remSec)}</small>
                ${b?`<div class="mini-bar"><span data-prod-bar="${v.uid}" style="width:${Math.round(b.pct*100)}%;background:#f59e0b;"></span></div>
                       <small class="ranch-cell-rem" data-prod-rem="${v.uid}">${b.ready?`\u2728${mt(b.byproduct.id,b.byproduct.icon,"xs")}\u53EF\u6536`:`${mt(b.byproduct.id,b.byproduct.icon,"xs")} ${zt(b.remSec)}`}</small>`:""}
                <div class="ranch-cell-actions">
                  ${!E.ready&&v.fedCount===0?`<button type="button" class="btn-secondary btn-xs" data-feed="${v.uid}">\u{1F955}\u9935</button>`:""}
                  ${b?`<button type="button" class="btn-gold btn-xs" data-prod="${v.uid}" ${b.ready?"":"disabled"}>\u{1F9FA}\u6536</button>`:""}
                  ${E.ready?`<button type="button" class="btn-primary btn-xs" data-meat="${v.uid}">\u{1F4E6}\u52A0\u5DE5</button>`:""}
                </div>
              </div>
            `)}}else g<u?_.push('<div class="ranch-cell empty"><span>\u{1F43E}</span><small>\u7A7A\u6B04\u4F4D</small></div>'):_.push('<div class="ranch-cell locked"><span>\u{1F512}</span><small>\u672A\u64F4\u5EFA</small></div>');return`<div class="ranch-grid-3x3">${_.join("")}</div>`};e.innerHTML=`
      <div class="section-head">\u{1FABA} \u653E\u5165\u52D5\u7269\u86CB\u5B75\u5316</div>
      ${n?`<div class="subtabs" style="margin-bottom:8px;">
              <button type="button" class="subtab ${wr===1?"active":""}" data-pen="1">\u{1F3E1} \u653E\u5165\u7B2C\u4E00\u7267\u5834 (${o}/${c})</button>
              <button type="button" class="subtab ${wr===2?"active":""}" data-pen="2">\u{1F3E1}\u2728 \u653E\u5165\u7B2C\u4E8C\u7267\u5834 (${h}/${a})</button>
            </div>`:""}
      <div class="chip-row wrap">
        ${l.length>0?l.map(({a:p,count:u})=>`<button type="button" class="btn-secondary" data-incubate="${p.id}">${mt(`egg_${p.id}`,p.icon,"inline")} \u5B75\u5316 ${p.eggName}\uFF08\u6301\u6709 ${u}\uFF09</button>`).join(""):'<span class="muted">\u80CC\u5305\u76EE\u524D\u6C92\u6709\u52D5\u7269\u86CB\uFF0C\u8ACB\u5230\u300C\u2693 \u78BC\u982D\u5546\u5E97\u300D\u8CFC\u8CB7\uFF01</span>'}
      </div>
      <div class="section-head">\u{1F3E1} \u7B2C\u4E00\u7267\u5834\uFF08${o}/${c}\uFF09${i?" \xB7 \u{1F31F}\u52A0\u901F35%":""}</div>
      ${d(1,c)}
      ${n?`<div class="section-head">\u{1F3E1}\u2728 \u7B2C\u4E8C\u7267\u5834\uFF08${h}/${a}\uFF09${r?" \xB7 \u{1F31F}\u52A0\u901F35%":""}</div>
             ${d(2,a)}`:""}
    `,e.querySelectorAll("[data-pen]").forEach(p=>{p.onclick=()=>{wr=Number(p.dataset.pen),_i()}}),e.querySelectorAll("[data-incubate]").forEach(p=>{p.onclick=()=>he.startIncubate(p.dataset.incubate,n?wr:1)}),e.querySelectorAll("[data-hatch]").forEach(p=>{p.onclick=()=>he.hatchEgg(p.dataset.hatch)}),e.querySelectorAll("[data-feed]").forEach(p=>{p.onclick=()=>v0(p.dataset.feed)}),e.querySelectorAll("[data-prod]").forEach(p=>{p.onclick=()=>he.collectByproduct(p.dataset.prod)}),e.querySelectorAll("[data-meat]").forEach(p=>{p.onclick=()=>he.processAnimalToMeat(p.dataset.meat)})})}function v0(s){let e=he.camp.animals.find(l=>l.uid===s);if(!e||e.fedCount>0)return;let t=Date.now(),n=he.getAnimalProgress(e,t);if(n.ready)return;let i=Object.values(kt).filter(l=>he.getTotalItemCount(`crop_${l.id}`)>0);if(i.length===0){he.toast("\u{1F331} \u80CC\u5305\u8207\u5132\u7269\u7BB1\u90FD\u6C92\u6709\u8FB2\u4F5C\u7269\u53EF\u4EE5\u9935\u98DF\uFF0C\u5148\u6536\u6210\u4E00\u4E9B\u4F5C\u7269\u5427\uFF01");return}let r=bt[e.animalId],o=Math.max(0,(t-e.bornAt)/1e3);Me("feedPromptTitle").textContent=`\u{1F955} \u9935\u98DF ${r.animalIcon} ${r.name}`;let c=Me("feedPromptBody"),h=r.favCrop?kt[r.favCrop]:null;c.innerHTML=`
    <div class="panel-tip">
      \u8ACB\u9078\u64C7\u8981\u9935\u98DF\u7684\u8FB2\u4F5C\u7269\uFF01${h?`<b>${mt(`egg_${r.id}`,r.animalIcon,"xs")} ${r.name} \u6700\u611B ${mt(`crop_${h.id}`,h.icon,"xs")} ${h.name}</b>\uFF08\u52A0\u901F\u6548\u679C <b>1.5 \u500D</b>\uFF09`:"\u4F5C\u7269\u50F9\u503C\u8D8A\u9AD8\uFF0C\u52D5\u7269\u6210\u9577\u901F\u5EA6\u63D0\u5347\u8D8A\u591A"}\uFF08\u76EE\u524D\u5269\u9918 <b>${zt(n.remSec)}</b>\uFF09\u3002
    </div>
    <div class="card-list">
      ${i.map(l=>{let d=he.getTotalItemCount(`crop_${l.id}`),p=r.favCrop===l.id,u=p?Math.min(.9,(l.feedBoost||0)*1.5):l.feedBoost||0,f=Math.round(u*100),y=(e.pen===2?he.hasNursery2():he.hasNursery())?.65:1,m=r.growSec*y*Math.max(.1,1-u),_=Math.max(0,m-o),g=_<=0?"\u2728 \u7ACB\u5373\u9577\u5927\uFF01":`\u5269\u9918 ${zt(_)}`;return`
            <div class="item-row">
              <div>
                <b>${mt(`crop_${l.id}`,l.icon,"inline")} ${l.name}</b> ${p?'<span class="tag-boost">\u{1F496} \u6700\u611B x1.5</span>':""} <span class="muted">\u5EAB\u5B58 x${d} \xB7 \u50F9\u503C \u{1F4B0}${l.sellPrice}</span>
                <div class="recipe-desc"><span class="tag-boost">\u26A1 \u6210\u9577\u52A0\u901F ${f}%</span> \xB7 \u9935\u98DF\u5F8C ${g}</div>
              </div>
              <button type="button" class="btn-gold btn-sm" data-feed-crop="${l.id}">\u9935\u98DF ${mt(`crop_${l.id}`,l.icon,"xs")}</button>
            </div>
          `}).join("")}
    </div>
    <div class="feed-prompt-actions">
      <button type="button" id="feedPromptCancel" class="btn-secondary btn-sm">\u53D6\u6D88</button>
    </div>
  `,c.querySelectorAll("[data-feed-crop]").forEach(l=>{l.onclick=()=>{he.feedAnimal(s,l.dataset.feedCrop),qi()}});let a=Me("feedPromptCancel");a&&(a.onclick=qi),Me("feedPromptBackdrop").classList.add("active")}var $i={},kn=(s,e=99)=>Math.max(1,Math.min(e,$i[s]||1)),Qt=s=>Number(s||0).toLocaleString("en-US"),vi="seeds";function x0(){On("merchant",()=>`\u2693 \u78BC\u982D\u5546\u5E97 \xB7 \u{1F4B0} ${Qt(he.coins)}`,()=>{let s=Me("modalBody"),e="",t=[...Object.values(kt).map(a=>({id:`seed_${a.id}`,icon:a.icon,name:a.seedName,price:a.seedPrice,desc:`\u719F\u6210 ${zt(a.growSec)} \xB7 \u8CE3 \u{1F4B0}${Qt(he.getSellPriceWithBuff(a.sellPrice))}`})),...Object.values(Tt).map(a=>({id:`seedling_${a.id}`,icon:a.icon,name:a.seedlingName,price:a.seedPrice,desc:`\u719F\u6210 ${zt(a.growSec)} \xB7 \u7522 ${a.woodName}`}))],n=Object.values(bt).map(a=>({id:`egg_${a.id}`,icon:a.icon,name:a.eggName,price:a.eggPrice,desc:`\u5B75 ${zt(a.hatchSec*(he.hasNursery()?.65:1))} \xB7 \u7522 ${a.meatName}`})),i=ea.map(a=>({id:a.id,icon:a.icon,name:a.name,price:a.price,desc:a.desc})),r=vi==="animals"?n:vi==="furniture"?i:t,o=Object.entries(he.camp.bag).filter(([a,l])=>l>0&&$e[a]&&$e[a].sellPrice>0).map(([a,l])=>({id:a,icon:$e[a].icon,name:$e[a].name,price:he.getSellPriceWithBuff($e[a].sellPrice),maxQty:l}));if(Ei==="buy")e=`
        <div class="subtabs" style="margin-bottom:10px;">
          <button type="button" class="subtab ${vi==="seeds"?"active":""}" data-bcat="seeds">\u{1F331} \u7A2E\u5B50</button>
          <button type="button" class="subtab ${vi==="animals"?"active":""}" data-bcat="animals">\u{1F95A} \u52D5\u7269</button>
          <button type="button" class="subtab ${vi==="furniture"?"active":""}" data-bcat="furniture">\u{1F6CB}\uFE0F \u50A2\u4FF1</button>
        </div>
        <div class="shop-card-grid">
          ${r.map(a=>{let l=kn(a.id,99),d=a.price*l,p=he.coins>=d;return`
                <div class="shop-card">
                  <div class="card-top-badges">
                    <span class="badge-price">${a.price===0?"\u514D\u8CBB":`\u{1F4B0} ${Qt(a.price)}`}</span>
                  </div>
                  <div class="card-mid">
                    <div class="card-icon ${vi==="furniture"?"is-previewable":""}" ${vi==="furniture"?`data-preview-furn="${a.id}" title="\u9EDE\u64CA\u6AA2\u8996 3D \u5BE6\u666F\u5916\u89C0"`:""}>${mt(a.id,a.icon)}</div>
                    <div class="card-name">${a.name}</div>
                    <div class="card-sub">${a.desc}</div>
                  </div>
                  <div class="card-qty-row">
                    <button type="button" class="qty-btn" data-cminus="${a.id}" data-hold="1" aria-label="\u6E1B\u5C11\u6578\u91CF">\uFF0D</button>
                    <span class="qty-val" data-cqval="${a.id}">${l}</span>
                    <button type="button" class="qty-btn" data-cplus="${a.id}" data-hold="1" aria-label="\u589E\u52A0\u6578\u91CF">\uFF0B</button>
                  </div>
                  <div class="card-actions">
                    <button type="button" class="btn-act btn-buy" data-cbuy="${a.id}" ${p?"":"disabled"}>\u8CFC\u8CB7 ${d===0?"\u514D\u8CBB":`\u{1F4B0}${Qt(d)}`}</button>
                  </div>
                </div>
              `}).join("")}
        </div>
      `;else if(Ei==="sell"){let a=o.reduce((l,d)=>l+d.price*d.maxQty,0);e=`
        <div class="action-bar">
          <button type="button" class="btn-gold full" id="btnSellAll" ${a>0?"":"disabled"}>\u{1F4B0} \u4E00\u9375\u8CE3\u51FA\u5168\u90E8\uFF08\u5171 +${Qt(a)} \u5E63\uFF09</button>
        </div>
        ${o.length===0?'<div class="muted" style="padding:18px 8px;text-align:center;">\u80CC\u5305\u76EE\u524D\u6C92\u6709\u53EF\u8CA9\u552E\u7684\u6210\u54C1\uFF0C\u5148\u53BB\u7A2E\u83DC\u3001\u990A\u52D5\u7269\u6216\u71DF\u706B\u6599\u7406\u5427\uFF01</div>':`
              <div class="shop-card-grid">
                ${o.map(l=>{let d=kn(l.id,l.maxQty),p=l.price*d,u=l.price*l.maxQty,f=$e[l.id]?.category==="craft_furn"||$e[l.id]?.category==="shop_furn";return`
                      <div class="shop-card">
                        <div class="card-top-badges">
                          <span class="badge-own">\u6301\u6709 x${l.maxQty}</span>
                          <span class="badge-price">\u{1F4B0} ${Qt(l.price)}</span>
                        </div>
                        <div class="card-mid">
                          <div class="card-icon ${f?"is-previewable":""}" ${f?`data-preview-furn="${l.id}" title="\u9EDE\u64CA\u6AA2\u8996 3D \u5BE6\u666F\u5916\u89C0"`:""}>${mt(l.id,l.icon)}</div>
                          <div class="card-name">${l.name}</div>
                        </div>
                        <div class="card-qty-row">
                          <button type="button" class="qty-btn" data-cminus="${l.id}" data-hold="1" aria-label="\u6E1B\u5C11\u6578\u91CF">\uFF0D</button>
                          <span class="qty-val" data-cqval="${l.id}">${d}</span>
                          <button type="button" class="qty-btn" data-cplus="${l.id}" data-hold="1" aria-label="\u589E\u52A0\u6578\u91CF">\uFF0B</button>
                        </div>
                        <div class="card-actions">
                          <button type="button" class="btn-act btn-sell" data-csell="${l.id}">\u8CA9\u552E +${Qt(p)}</button>
                          <button type="button" class="btn-act btn-sell-all" data-csellall="${l.id}">\u5168\u8CE3 +${Qt(u)}</button>
                        </div>
                      </div>
                    `}).join("")}
              </div>
            `}
      `}else e=`
        <div class="card-list">
          ${Ed.map(a=>{let l=a.steps.map(E=>gi.find(b=>b.id===E)).filter(Boolean),d=l.filter(E=>he.hasUpgrade(E.id)).length,p=l.length,u=l.find(E=>!he.hasUpgrade(E.id))||null,f=d>0?l[d-1]:null,y=p>1,m=u||f,g=(u&&u.requires?Array.isArray(u.requires)?u.requires:[u.requires]:[]).filter(E=>!he.hasUpgrade(E)),x=g.length>0,v=g.map(E=>gi.find(b=>b.id===E)?.name||E).join("\u3001"),M=Math.round(d/Math.max(1,p)*100);return`
              <div class="item-row">
                <div style="flex:1;min-width:0;">
                  <b>${m?m.icon:a.icon} ${y?a.name:m.name}</b>
                  ${y?`<span class="tag-boost">Lv.${d}/${p}</span>`:""}
                  ${y&&u?`<div class="recipe-desc">\u4E0B\u4E00\u968E\uFF1A<b>${u.name}</b></div>`:""}
                  ${y&&!u&&f?`<div class="recipe-desc">\u5DF2\u9054\u6210\u6700\u9AD8\u968E\uFF1A<b>${f.name}</b></div>`:""}
                  ${x?`<div class="recipe-desc" style="color:#fca5a5;">\u{1F512} \u9700\u524D\u7F6E\uFF1A${v}</div>`:""}
                  <small>${m?m.desc:""}</small>
                  ${y?`<div class="mini-bar" style="margin-top:5px;"><span style="width:${M}%"></span></div>`:""}
                </div>
                <button type="button" class="${u?"btn-gold":"btn-secondary"} btn-sm" ${u?`data-up="${u.id}"`:""} ${!u||x?"disabled":""}>
                  ${u?x?"\u{1F512} \u672A\u89E3\u9396":`\u{1F4B0} ${Qt(u.price)}`:y?"\u2705 \u5DF2\u6EFF\u7D1A":"\u2705 \u5DF2\u5B8C\u6210"}
                </button>
              </div>
            `}).join("")}
        </div>
      `;s.innerHTML=`
      <div class="subtabs">
        <button type="button" class="subtab ${Ei==="buy"?"active":""}" data-mtab="buy">\u8CFC\u8CB7</button>
        <button type="button" class="subtab ${Ei==="sell"?"active":""}" data-mtab="sell">\u8CA9\u552E</button>
        <button type="button" class="subtab ${Ei==="upgrades"?"active":""}" data-mtab="upgrades">\u5347\u7D1A</button>
      </div>
      ${e}
    `,s.querySelectorAll("[data-mtab]").forEach(a=>{a.onclick=()=>{Ei=a.dataset.mtab,_i()}}),s.querySelectorAll("[data-bcat]").forEach(a=>{a.onclick=()=>{vi=a.dataset.bcat,_i()}}),s.querySelectorAll("[data-preview-furn]").forEach(a=>{a.onclick=()=>Pd(a.dataset.previewFurn)});let c=(a,l)=>{if(!a)return;let d=null,p=null,u=()=>{clearTimeout(d),clearInterval(p),d=null,p=null,window._activeShopHoldStop===u&&(window._activeShopHoldStop=null)};a.addEventListener("pointerdown",f=>{f.pointerType==="mouse"&&f.button!==0||(f.preventDefault(),window._activeShopHoldStop&&window._activeShopHoldStop(),window._activeShopHoldStop=u,l(),d=setTimeout(()=>{p=setInterval(()=>{if(!a.isConnected){u();return}l()},80)},420))}),["pointerup","pointercancel","pointerleave"].forEach(f=>a.addEventListener(f,u))};if(!window._shopHoldListenersBound){window._shopHoldListenersBound=!0;let a=()=>{window._activeShopHoldStop&&window._activeShopHoldStop()};window.addEventListener("pointerup",a,!0),window.addEventListener("pointercancel",a,!0),window.addEventListener("blur",a),document.addEventListener("visibilitychange",a)}Ei==="buy"?r.forEach(a=>{let l=s.querySelector(`[data-cminus="${a.id}"]`),d=s.querySelector(`[data-cplus="${a.id}"]`),p=s.querySelector(`[data-cbuy="${a.id}"]`),u=s.querySelector(`[data-cqval="${a.id}"]`),f=()=>{let y=kn(a.id,99),m=a.price*y;u&&(u.textContent=String(y)),p&&(p.textContent=`\u8CFC\u8CB7 ${m===0?"\u514D\u8CBB":`\u{1F4B0}${Qt(m)}`}`,p.disabled=he.coins<m)};c(l,()=>{$i[a.id]=Math.max(1,kn(a.id,99)-1),f()}),c(d,()=>{$i[a.id]=Math.min(99,kn(a.id,99)+1),f()}),p&&(p.onclick=()=>he.buyItem(a.id,kn(a.id,99)))}):Ei==="sell"&&o.forEach(a=>{let l=s.querySelector(`[data-cminus="${a.id}"]`),d=s.querySelector(`[data-cplus="${a.id}"]`),p=s.querySelector(`[data-csell="${a.id}"]`),u=s.querySelector(`[data-csellall="${a.id}"]`),f=s.querySelector(`[data-cqval="${a.id}"]`),y=()=>{let m=kn(a.id,a.maxQty);f&&(f.textContent=String(m)),p&&(p.textContent=`\u8CA9\u552E +${Qt(a.price*m)}`)};c(l,()=>{$i[a.id]=Math.max(1,kn(a.id,a.maxQty)-1),y()}),c(d,()=>{$i[a.id]=Math.min(a.maxQty,kn(a.id,a.maxQty)+1),y()}),p&&(p.onclick=()=>{let m=kn(a.id,a.maxQty);$i[a.id]=1,he.sellItem(a.id,m)}),u&&(u.onclick=()=>{$i[a.id]=1,he.sellItem(a.id,a.maxQty)})});let h=Me("btnSellAll");h&&(h.onclick=()=>he.sellAllProduce()),s.querySelectorAll("[data-up]").forEach(a=>{a.onclick=()=>he.buyUpgrade(a.dataset.up)})})}function _0(){On("tentInfo","\u26FA \u5E33\u7BF7\u8CC7\u8A0A",()=>{let s=Me("modalBody"),e=he.getTentAccumulatedIncome(),t=e.incomePerHour>0&&e.coins>0;s.innerHTML=`
      <div class="item-row" style="margin-bottom:14px;background:rgba(245,158,11,0.12);border-color:rgba(251,191,36,0.35);">
        <div style="flex:1;min-width:0;">
          <b style="font-size:15px;">\u26FA Lv.${e.level} ${e.name}</b>
          <small style="display:block;margin-top:4px;line-height:1.5;">
            ${e.incomePerHour>0?`\u56FA\u5B9A\u6536\u76CA\uFF1A<b>+${e.incomePerHour} \u5E63/\u6642</b>\uFF08\u4E0A\u9650 ${e.maxCoins} \u5E63\uFF09<br>\u5168\u7522\u7269\u552E\u50F9\u52A0\u6210\uFF1A<b>+${e.sellBonusPct}%</b>\uFF5C\u76EE\u524D\u53EF\u9818\uFF1A<b>\u{1F4B0} ${Qt(e.coins)} \u5E63</b>`:"\u76EE\u524D\u70BA\u57FA\u790E\u5E33\u7BF7\uFF1B\u524D\u5F80\u78BC\u982D\u5546\u5E97\u5347\u7D1A\u81F3 Lv.2 \u5373\u53EF\u958B\u555F\u56FA\u5B9A\u6536\u76CA\u8207\u552E\u50F9\u52A0\u6210\uFF01"}
          </small>
        </div>
      </div>
      <div class="action-bar" style="gap:10px;">
        <button type="button" id="btnEnterTentDecor" class="btn-primary" style="flex:1;">\u{1F6AA} \u9032\u5165\u5BA4\u5167</button>
        <button type="button" id="btnClaimTentIncome" class="btn-gold" style="flex:1;" ${t?"":"disabled"}>\u{1F4B0} \u9818\u53D6\u91D1\u5E63${e.coins>0?` (${Qt(e.coins)})`:""}</button>
      </div>
    `;let n=Me("btnEnterTentDecor");n&&(n.onclick=()=>{xi(),at&&at.setMode("tent")});let i=Me("btnClaimTentIncome");i&&(i.onclick=()=>he.claimTentIncome())})}function Ad(s="tent"){let e=s==="tent";On("storage",e?"\u{1F4E6} \u5E33\u7BF7\u5132\u85CF\u5BA4":"\u{1F4E6} \u71DF\u5730\u5132\u85CF\u5BA4",()=>{let t=Me("modalBody"),n=he.camp.bag||{};if(e){let r=at?at.getTentFurnitureStatus():[],o=Object.entries(n).filter(([a,l])=>l>0&&($e[a]?.category==="craft_furn"||$e[a]?.category==="shop_furn")).map(([a,l])=>({id:a,qty:l,item:$e[a]})),c=r.map(a=>`
        <button type="button" class="storage-cell ${a.placed?"is-placed":""}" data-st-builtin="${a.id}">
          <div class="storage-cell-icon">${a.icon}</div>
          <div class="storage-cell-name">${a.name}</div>
          <span class="storage-cell-badge">${a.placed?"\u2705 \u5DF2\u64FA\u653E":"\u9EDE\u64CA\u64FA\u653E"}</span>
        </button>
      `).join(""),h=o.map(({id:a,qty:l,item:d})=>`
        <button type="button" class="storage-cell" data-st-tentcustom="${a}">
          <div class="storage-cell-icon">${mt(a,d.icon,"md")}</div>
          <div class="storage-cell-name">${d.name}</div>
          <span class="storage-cell-badge">\u6301\u6709 \xD7${l}</span>
        </button>
      `).join("");t.innerHTML=`
        <div class="panel-tip">\u9EDE\u64CA\u50A2\u4FF1\u5373\u53EF\u64FA\u653E\u9032\u5E33\u7BF7\u6216\u9078\u53D6\u8ABF\u6574\u4F4D\u7F6E\uFF08\u65BC\u300C\u6728\u5DE5\u574A\u300D\u6216\u300C\u78BC\u982D\u5546\u5E97\u300D\u53EF\u7372\u5F97\u66F4\u591A\u50A2\u4FF1\uFF09\u3002</div>
        <div class="storage-grid">${c}${h}</div>
      `,t.querySelectorAll("[data-st-builtin]").forEach(a=>{a.onclick=()=>{xi(),at&&at.placeTentFurniture(a.dataset.stBuiltin,!1)}}),t.querySelectorAll("[data-st-tentcustom]").forEach(a=>{a.onclick=()=>{xi(),at&&at.placeTentFurniture(a.dataset.stTentcustom,!0)}});return}let i=Object.entries(n).filter(([r,o])=>o>0&&($e[r]?.category==="decor_tree"||$e[r]?.category==="craft_furn"||$e[r]?.category==="shop_furn")).map(([r,o])=>({id:r,qty:o,item:$e[r]}));if(i.length===0){t.innerHTML=`
        <div class="panel-tip">\u5132\u85CF\u5BA4\u76EE\u524D\u6C92\u6709\u53EF\u64FA\u653E\u7684\u50A2\u4FF1\u6216\u88DD\u98FE\u6A39\uFF01</div>
        <div class="muted" style="text-align:center;padding:12px 6px;">\u53EF\u524D\u5F80\u300C\u{1F528} \u88FD\u4F5C\u5BB6\u5177\u300D\u3001\u300C\u2693 \u78BC\u982D\u5546\u5E97\u300D\u6216\u300C\u{1F332} \u5CF6\u5DBC\u6797\u5834\uFF08\u79FB\u690D\u6A39\u6728\uFF09\u300D\u7372\u5F97\u64FA\u8A2D\u3002</div>
        <div class="action-bar" style="margin-top:8px;">
          <button type="button" class="btn-primary full" id="btnStorageOpenCraft">\u{1F528} \u524D\u5F80\u88FD\u4F5C\u5BB6\u5177</button>
        </div>
      `;let r=Me("btnStorageOpenCraft");r&&(r.onclick=()=>al());return}t.innerHTML=`
      <div class="panel-tip">\u9EDE\u64CA\u4E0B\u65B9\u50A2\u4FF1\u6216\u88DD\u98FE\u6A39\uFF0C\u5373\u53EF\u76F4\u63A5\u64FA\u653E\u5230\u71DF\u5730\u5CF6\u4E0A\u4E26\u62D6\u79FB\uFF0F\u65CB\u8F49\uFF01</div>
      <div class="storage-grid">
        ${i.map(({id:r,qty:o,item:c})=>`
          <button type="button" class="storage-cell" data-st-island="${r}">
            <div class="storage-cell-icon">${mt(r,c.icon,"md")}</div>
            <div class="storage-cell-name">${c.name}</div>
            <span class="storage-cell-badge">\u6301\u6709 \xD7${o}</span>
          </button>
        `).join("")}
      </div>
    `,t.querySelectorAll("[data-st-island]").forEach(r=>{r.onclick=()=>{xi(),at&&at.placeDecorItemFromCatalog(r.dataset.stIsland)}})})}function M0(){On("bag","\u{1F392} \u96A8\u8EAB\u80CC\u5305\u8207\u7D71\u8A08",()=>{let s=Me("modalBody"),e=Object.entries(he.camp.bag).filter(([n,i])=>i>0&&$e[n]),t=he.camp.stats;s.innerHTML=`
      <div class="stats-strip">
        <span>\u{1F4B0} \u7D2F\u8A08\u8CFA\u53D6 <b>${t.totalEarned}</b> \u5E63</span>
        <span>\u{1F33E} \u6536\u6210 <b>${t.harvestedCrops}</b></span>
        <span>\u{1F373} \u6599\u7406 <b>${t.cookedDishes}</b></span>
        <span>\u{1F43E} \u990A\u6B96 <b>${t.raisedAnimals}</b></span>
      </div>
      <div class="card-list">
        ${e.length===0?'<div class="muted">\u80CC\u5305\u76EE\u524D\u7A7A\u7A7A\u7684\uFF0C\u53BB\u8FB2\u5730\u7A2E\u514D\u8CBB\u5730\u74DC\u5427\uFF01</div>':e.map(([n,i])=>`<div class="item-row"><span>${mt(n,$e[n].icon,"sm")} <b>${$e[n].name}</b> x${i}</span><span class="muted">${$e[n].sellPrice>0?`\u53EF\u8CE3 \u{1F4B0}${$e[n].sellPrice}/\u500B`:"\u6750\u6599\uFF0F\u6D88\u8017\u54C1"}</span></div>`).join("")}
      </div>
    `})}function w0(){On("airship","\u{1F388} \u98DB\u8247\u78BC\u982D\u30FB\u9EDE\u64CA\u6982\u5FF5\u5716\u642D\u4E58\u98DB\u8247",()=>{let s=Me("modalBody"),e=[{floor:"1F",name:"\u6C42\u751F\u71DF\u5730",img:"assets/camp_1f.jpg",current:!0},{floor:"2F",name:"\u6D6E\u7A7A\u62C9\u5BC6\u5CF6",img:"assets/rummikub_2f.jpg",current:!1},{floor:"3F",name:"\u9F8D\u9580\u7AF6\u6280\u5CF6",img:"assets/dragongate_3f.jpg",current:!1},{floor:"4F",name:"\u8FF7\u9727\u6578\u7368\u53E4\u5CF6",img:"assets/sudoku_4f.jpg",current:!1}];s.innerHTML=`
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
    `,s.querySelectorAll("[data-fly]").forEach(t=>{t.onclick=()=>{let n=t.getAttribute("data-fly");if(xi(),n==="1F"){ti("\u4F60\u76EE\u524D\u5C31\u5728\u6C42\u751F\u71DF\u5730\u56C9\uFF01");return}he.flyToFloor(n)}})})}function b0(s){s==="tent"?_0():s==="farm"?f0():s==="forest"?m0():s==="campfire"?y0():s==="animals"?E0():s==="merchant"?x0():s==="airship"&&w0()}window.addEventListener("DOMContentLoaded",()=>{at=new sa(Me("campCanvas"),Me("worldLabels"),he,{onZoneInteract:b0,onTentObjectClick:u=>{u==="chest"&&Ad("tent")},onBuildSelect:u=>{let f=Me("campBuildSelBar"),y=Me("campBuildSelTitle"),m=Me("btnBuildRotate"),_=Me("btnBuildStore"),g=Me("btnBuildChop"),x=Me("campBuildRotSlider"),v=Me("campBuildRotDeg");f&&f.classList.toggle("show",!!u),m&&m.classList.toggle("show",!!u),_&&(_.style.display=u&&u.isPlacedDecor?"":"none"),g&&(g.style.display=u&&(u.isTree||u.isPlacedDecor&&!u.isPlacedFurn)?"":"none"),y&&(y.textContent=u?u.label:""),u&&(x&&(x.value=String(u.rotDeg||0)),v&&(v.textContent=`${u.rotDeg||0}\xB0`))}}),Rd(),setTimeout(()=>{["assets/camp_1f.jpg","assets/rummikub_2f.jpg","assets/dragongate_3f.jpg","assets/sudoku_4f.jpg"].forEach(u=>{let f=new Image;f.decoding="async",f.src=u,typeof f.decode=="function"&&f.decode().catch(()=>{})})},500);let s=u=>{let f=Me("campBuildRotSlider"),y=Me("campBuildRotDeg");f&&document.activeElement!==f&&(f.value=String(u)),y&&(y.textContent=`${u}\xB0`)};Me("btnBuildMode").onclick=()=>{xi(),document.body.classList.add("in-build"),Me("campBuildOverlay").classList.add("show"),at.setBuildMode(!0),ti("\u{1F6E0}\uFE0F \u9032\u5165\u5EFA\u9020\u6A21\u5F0F\uFF1A\u9EDE\u9078\u8A2D\u65BD\u6216\u6A39\u6728\u5373\u53EF\u79FB\u52D5\u3001\u65CB\u8F49\u6216\u780D\u9664")},Me("btnBuildDone").onclick=()=>{at.setBuildMode(!1),document.body.classList.remove("in-build"),Me("campBuildOverlay").classList.remove("show"),ti("\u2705 \u5DF2\u5B8C\u6210\u71DF\u5730\u64FA\u8A2D")};let e=Me("btnBuildCraft");e&&(e.onclick=()=>al());let t=Me("btnBuildStorage");t&&(t.onclick=()=>Ad("island")),Me("btnBuildReset").onclick=()=>{at.resetCampLayout()},Me("btnBuildRotate").onclick=()=>s(at.rotateSelectedBuildItem()),Me("btnBuildRotateBar").onclick=()=>s(at.rotateSelectedBuildItem());let n=Me("campBuildRotSlider");n&&(n.addEventListener("pointerdown",u=>u.stopPropagation()),n.addEventListener("input",()=>s(at.setSelectedBuildRotationDeg(n.value,!1))),n.addEventListener("change",()=>s(at.setSelectedBuildRotationDeg(n.value,!0))));let i=Me("btnBuildStore");i&&(i.onclick=()=>{at.storeSelectedBuildItem()}),Me("btnBuildChop").onclick=()=>{at.removeSelectedBuildItem()},Me("btnBuildDeselect").onclick=()=>at.selectBuildItem(null);let r=Me("btnToggleCamMode"),o=Me("controlHint");r&&(r.onclick=()=>{let u=at.camGestureMode==="rotate"?"pan":"rotate";at.setCamGestureMode(u);let f=u==="rotate";r.textContent=f?"\u{1F3A5} \u65CB\u8F49\u4E2D":"\u{1F590}\uFE0F \u5E73\u79FB\u4E2D",r.classList.toggle("active",f),o&&(o.textContent=f?"\u55AE\u6307\u65CB\u8F49\u8996\u89D2 (0\xB0~90\xB0) \xB7 \u96D9\u6307\u7E2E\u653E\u8207\u5E73\u79FB \xB7 \u9EDE\u64CA\u8A2D\u5099\u4E92\u52D5":"\u55AE\u6307\u5E73\u79FB\u5730\u5716 \xB7 \u96D9\u6307\u7E2E\u653E\u8207\u65CB\u8F49 \xB7 \u9EDE\u64CA\u8A2D\u5099\u4E92\u52D5")});let c=Me("btnResetCam");c&&(c.onclick=()=>{at.resetCampCamera(),ti("\u{1F9ED} \u8996\u89D2\u5DF2\u56DE\u6B63")}),Me("btnOpenAccount").onclick=()=>he.openHubModal("player"),Me("btnDailyClaim").onclick=()=>he.claimDaily(),Me("btnReliefClaim").onclick=()=>he.claimRelief(),Me("btnOpenFriends").onclick=()=>he.openHubModal("friends"),Me("btnOpenRadar").onclick=()=>he.openHubModal("radar"),Me("btnOpenBag").onclick=()=>M0(),Me("modalClose").onclick=xi;let h=!1;Me("modalBackdrop").addEventListener("pointerdown",u=>{h=u.target===Me("modalBackdrop")}),Me("modalBackdrop").addEventListener("click",u=>{h&&u.target===Me("modalBackdrop")&&Date.now()-Cd>250&&xi(),h=!1}),Me("feedPromptClose").onclick=qi;let a=!1;Me("feedPromptBackdrop").addEventListener("pointerdown",u=>{a=u.target===Me("feedPromptBackdrop")}),Me("feedPromptBackdrop").addEventListener("click",u=>{a&&u.target===Me("feedPromptBackdrop")&&qi(),a=!1});let l=u=>{if(!u)return;let f=null;u._suppressNativeClickUntil=0,u.addEventListener("pointerdown",y=>{if(y.pointerType==="mouse"&&y.button!==0)return;let m=y.target&&y.target.closest?y.target.closest("button:not(:disabled)"):null;if(!m||m.dataset.hold||!u.contains(m)){f=null;return}f={id:y.pointerId,x:y.clientX,y:y.clientY,at:Date.now()}}),u.addEventListener("pointercancel",()=>{f=null}),u.addEventListener("pointerup",y=>{if(!f||f.id!==y.pointerId)return;let m=y.clientX-f.x,_=y.clientY-f.y,g=Date.now()-f.at;if(f=null,Math.hypot(m,_)>14||g>600)return;let x=document.elementFromPoint(y.clientX,y.clientY)||y.target,v=x&&x.closest?x.closest("button:not(:disabled)"):null;!v||!u.contains(v)||(u._suppressNativeClickUntil=Date.now()+350,v.click())}),u.addEventListener("click",y=>{y.isTrusted&&Date.now()<(u._suppressNativeClickUntil||0)&&(y.preventDefault(),y.stopImmediatePropagation(),u._suppressNativeClickUntil=0)},!0)};l(Me("modalBody")),l(Me("feedPromptBody"));let d=0;he.onChange(()=>{Rd(),at&&(at.applySkyMode(he.skyMode),d||(d=requestAnimationFrame(()=>{d=0,at&&at.syncFromState()}))),_i()});let p="";setInterval(()=>{let u=Date.now(),f=he.camp.plots.filter(v=>he.isPlotUnlocked(v.index)&&v.cropId&&he.getPlotProgress(v,u).state==="ready").map(v=>v.index),y=(he.camp.forestPlots||[]).filter(v=>he.isForestPlotUnlocked(v.index)&&v.treeId&&he.getForestProgress(v,u).state==="ready").map(v=>v.index),m=he.camp.incubators.filter(v=>he.getEggProgress(v,u).ready).map(v=>v.uid),_=he.camp.animals.filter(v=>he.getAnimalProgress(v,u).ready).map(v=>v.uid),g=he.camp.animals.filter(v=>he.getByproductProgress(v,u)?.ready).map(v=>v.uid),x=`${f.join(",")}|${y.join(",")}|${m.join(",")}|${_.join(",")}|${g.join(",")}`;if(x!==p&&(p=x,at&&at.syncFromState(),en&&["farm","forest","animals"].includes(en.type))){_i();return}if(en&&en.type==="farm")for(let v=0;v<24;v++){if(!he.isPlotUnlocked(v))continue;let M=he.camp.plots[v];if(!M||!M.cropId)continue;let E=he.getPlotProgress(M,u),b=document.querySelector(`[data-plot-bar="${v}"]`),C=document.querySelector(`[data-plot-rem="${v}"]`);b&&(b.style.width=`${Math.round(E.pct*100)}%`),C&&(C.textContent=zt(E.remSec))}else if(en&&en.type==="forest")for(let v=0;v<9;v++){if(!he.isForestPlotUnlocked(v))continue;let M=(he.camp.forestPlots||[])[v];if(!M||!M.treeId)continue;let E=he.getForestProgress(M,u),b=document.querySelector(`[data-forest-bar="${v}"]`),C=document.querySelector(`[data-forest-rem="${v}"]`);b&&(b.style.width=`${Math.round(E.pct*100)}%`),C&&(C.textContent=zt(E.remSec))}else en&&en.type==="animals"&&(he.camp.incubators.forEach(v=>{let M=he.getEggProgress(v,u),E=document.querySelector(`[data-egg-bar="${v.uid}"]`),b=document.querySelector(`[data-egg-rem="${v.uid}"]`);E&&(E.style.width=`${Math.round(M.pct*100)}%`),b&&!M.ready&&(b.textContent=zt(M.remSec))}),he.camp.animals.forEach(v=>{let M=he.getAnimalProgress(v,u),E=document.querySelector(`[data-ani-bar="${v.uid}"]`),b=document.querySelector(`[data-ani-rem="${v.uid}"]`);E&&(E.style.width=`${Math.round(M.pct*100)}%`),b&&!M.ready&&(b.textContent=zt(M.remSec));let C=he.getByproductProgress(v,u);if(C){let S=document.querySelector(`[data-prod-bar="${v.uid}"]`),A=document.querySelector(`[data-prod-rem="${v.uid}"]`);S&&(S.style.width=`${Math.round(C.pct*100)}%`),A&&!C.ready&&(A.innerHTML=`${mt(C.byproduct.id,C.byproduct.icon,"xs")} ${zt(C.remSec)}`)}}))},1e3)});})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
