(()=>{var Jt={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},cn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3};var Zo=1,Kl=2,ei=3,yi=0,sn=1,Ln=2;var Gs=2;var Ui=100;var Ja=204,Ka=205;var Zh=0,zd=1,Vd=2,mi=0,Wd=1,$d=2,Xd=3,Ql=4,jd=5,qd=6;var Jh=300,Ss=301,Rs=302,Qa=303,el=304,Jo=306,Ei=1e3,ti=1001,tl=1002,tn=1003,fc=1004;var pa=1005;var ln=1006,Yd=1007;var po=1008;var ki=1009;var ec=1012,Kh=1013,ui=1014,pi=1015,pr=1016,Qh=1017,ed=1018,Oi=1020;var Gn=1023;var Fi=1026,As=1027,td=1028,nd=1029;var id=1031,sd=1033,fa=33776,ma=33777,ga=33778,ya=33779,mc=35840,gc=35841,yc=35842,Ec=35843,rd=36196,vc=37492,xc=37496,_c=37808,Mc=37809,wc=37810,bc=37811,Tc=37812,Sc=37813,Rc=37814,Ac=37815,Cc=37816,Pc=37817,Hc=37818,Lc=37819,Ic=37820,Dc=37821,Ea=36492,Nc=36494,Uc=36495;var Bc=36284,Gc=36285,kc=36286;var fo=2300,mo=2301,va=2302,Oc=2400,Fc=2401,zc=2402;var od=3e3,zi=3001;var kn="",Tt="srgb",ni="srgb-linear",tc="display-p3",Ko="display-p3-linear",go="linear",Et="srgb",yo="rec709",Eo="p3";var ts=7680;var nl=35044;var Vc="300 es",il=1035,Cs=2e3,vo=2001,zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,r=n.length;i<r;i++)n[i].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wc=1234567,ws=Math.PI/180,fr=180/Math.PI;function Fn(){let s=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Yt[255&s]+Yt[s>>8&255]+Yt[s>>16&255]+Yt[s>>24&255]+"-"+Yt[255&e]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[63&t|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[255&n]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function kt(s,e,t){return Math.max(e,Math.min(t,s))}function sl(s,e){return(s%e+e)%e}function ar(s,e,t){return(1-t)*s+t*e}function rl(s){return(s&s-1)==0&&s!==0}function xo(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function On(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ft(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(4294967295*s);case Uint16Array:return Math.round(65535*s);case Uint8Array:return Math.round(255*s);case Int32Array:return Math.round(2147483647*s);case Int16Array:return Math.round(32767*s);case Int8Array:return Math.round(127*s);default:throw new Error("Invalid component type.")}}var ht={DEG2RAD:ws,RAD2DEG:fr,generateUUID:Fn,clamp:kt,euclideanModulo:sl,mapLinear:function(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)},inverseLerp:function(s,e,t){return s!==e?(t-s)/(e-s):0},lerp:ar,damp:function(s,e,t,n){return ar(s,e,1-Math.exp(-t*n))},pingpong:function(s,e=1){return e-Math.abs(sl(s,2*e)-e)},smoothstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*(3-2*s)},smootherstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*s*(s*(6*s-15)+10)},randInt:function(s,e){return s+Math.floor(Math.random()*(e-s+1))},randFloat:function(s,e){return s+Math.random()*(e-s)},randFloatSpread:function(s){return s*(.5-Math.random())},seededRandom:function(s){s!==void 0&&(Wc=s);let e=Wc+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(s){return s*ws},radToDeg:function(s){return s*fr},isPowerOfTwo:rl,ceilPowerOfTwo:function(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))},floorPowerOfTwo:xo,setQuaternionFromProperEuler:function(s,e,t,n,i){let r=Math.cos,o=Math.sin,l=r(t/2),h=o(t/2),a=r((e+n)/2),c=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),p=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(l*c,h*d,h*u,l*a);break;case"YZY":s.set(h*u,l*c,h*d,l*a);break;case"ZXZ":s.set(h*d,h*u,l*c,l*a);break;case"XZX":s.set(l*c,h*m,h*p,l*a);break;case"YXY":s.set(h*p,l*c,h*m,l*a);break;case"ZYZ":s.set(h*m,h*p,l*c,l*a);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:ft,denormalize:On},ve=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nt=class s{constructor(e,t,n,i,r,o,l,h,a){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,l,h,a)}set(e,t,n,i,r,o,l,h,a){let c=this.elements;return c[0]=e,c[1]=i,c[2]=l,c[3]=t,c[4]=r,c[5]=h,c[6]=n,c[7]=o,c[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],l=n[3],h=n[6],a=n[1],c=n[4],d=n[7],u=n[2],p=n[5],m=n[8],g=i[0],f=i[3],x=i[6],y=i[1],v=i[4],b=i[7],M=i[2],E=i[5],T=i[8];return r[0]=o*g+l*y+h*M,r[3]=o*f+l*v+h*E,r[6]=o*x+l*b+h*T,r[1]=a*g+c*y+d*M,r[4]=a*f+c*v+d*E,r[7]=a*x+c*b+d*T,r[2]=u*g+p*y+m*M,r[5]=u*f+p*v+m*E,r[8]=u*x+p*b+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],l=e[5],h=e[6],a=e[7],c=e[8];return t*o*c-t*l*a-n*r*c+n*l*h+i*r*a-i*o*h}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],l=e[5],h=e[6],a=e[7],c=e[8],d=c*o-l*a,u=l*h-c*r,p=a*r-o*h,m=t*d+n*u+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=d*g,e[1]=(i*a-c*n)*g,e[2]=(l*n-i*o)*g,e[3]=u*g,e[4]=(c*t-i*h)*g,e[5]=(i*r-l*t)*g,e[6]=p*g,e[7]=(n*h-a*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,l){let h=Math.cos(r),a=Math.sin(r);return this.set(n*h,n*a,-n*(h*o+a*l)+o+e,-i*a,i*h,-i*(-a*o+h*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(xa.makeScale(e,t)),this}rotate(e){return this.premultiply(xa.makeRotation(-e)),this}translate(e,t){return this.premultiply(xa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xa=new nt;function ad(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function _o(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Zd(){let s=_o("canvas");return s.style.display="block",s}var $c={};function lr(s){s in $c||($c[s]=!0,console.warn(s))}var Xc=new nt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),jc=new nt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Pr={[ni]:{transfer:go,primaries:yo,toReference:s=>s,fromReference:s=>s},[Tt]:{transfer:Et,primaries:yo,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Ko]:{transfer:go,primaries:Eo,toReference:s=>s.applyMatrix3(jc),fromReference:s=>s.applyMatrix3(Xc)},[tc]:{transfer:Et,primaries:Eo,toReference:s=>s.convertSRGBToLinear().applyMatrix3(jc),fromReference:s=>s.applyMatrix3(Xc).convertLinearToSRGB()}},Jd=new Set([ni,Ko]),mt={enabled:!0,_workingColorSpace:ni,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Jd.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let n=Pr[e].toReference;return(0,Pr[t].fromReference)(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return Pr[s].primaries},getTransfer:function(s){return s===kn?go:Pr[s].transfer}};function bs(s){return s<.04045?.0773993808*s:Math.pow(.9478672986*s+.0521327014,2.4)}function _a(s){return s<.0031308?12.92*s:1.055*Math.pow(s,.41666)-.055}var ns,Mo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ns===void 0&&(ns=_o("canvas")),ns.width=e.width,ns.height=e.height;let n=ns.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ns}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_o("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=255*bs(r[o]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*bs(t[n]/255)):t[n]=bs(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kd=0,wo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Fn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,l=i.length;o<l;o++)i[o].isDataTexture?r.push(Ma(i[o].image)):r.push(Ma(i[o]))}else r=Ma(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ma(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Mo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qd=0,pn=class s extends zn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=1001,i=1001,r=1006,o=1008,l=1023,h=1009,a=s.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Fn(),this.name="",this.source=new wo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=a,this.format=l,this.internalFormat=null,this.type=h,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof c=="string"?this.colorSpace=c:(lr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=c===zi?Tt:kn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ei:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case tl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ei:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case tl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return lr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Tt?zi:od}set encoding(e){lr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===zi?Tt:kn}};pn.DEFAULT_IMAGE=null,pn.DEFAULT_MAPPING=Jh,pn.DEFAULT_ANISOTROPY=1;var yt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,h=e.elements,a=h[0],c=h[4],d=h[8],u=h[1],p=h[5],m=h[9],g=h[2],f=h[6],x=h[10];if(Math.abs(c-u)<.01&&Math.abs(d-g)<.01&&Math.abs(m-f)<.01){if(Math.abs(c+u)<.1&&Math.abs(d+g)<.1&&Math.abs(m+f)<.1&&Math.abs(a+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(a+1)/2,b=(p+1)/2,M=(x+1)/2,E=(c+u)/4,T=(d+g)/4,A=(m+f)/4;return v>b&&v>M?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=E/n,r=T/n):b>M?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=E/i,r=A/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=T/r,i=A/r),this.set(n,i,r,t),this}let y=Math.sqrt((f-m)*(f-m)+(d-g)*(d-g)+(u-c)*(u-c));return Math.abs(y)<.001&&(y=1),this.x=(f-m)/y,this.y=(d-g)/y,this.z=(u-c)/y,this.w=Math.acos((a+p+x-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ol=class extends zn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(lr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===zi?Tt:kn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new pn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){this.width===e&&this.height===t&&this.depth===n||(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new wo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends ol{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},bo=class extends pn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var al=class extends pn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,l){let h=n[i+0],a=n[i+1],c=n[i+2],d=n[i+3],u=r[o+0],p=r[o+1],m=r[o+2],g=r[o+3];if(l===0)return e[t+0]=h,e[t+1]=a,e[t+2]=c,void(e[t+3]=d);if(l===1)return e[t+0]=u,e[t+1]=p,e[t+2]=m,void(e[t+3]=g);if(d!==g||h!==u||a!==p||c!==m){let f=1-l,x=h*u+a*p+c*m+d*g,y=x>=0?1:-1,v=1-x*x;if(v>Number.EPSILON){let M=Math.sqrt(v),E=Math.atan2(M,x*y);f=Math.sin(f*E)/M,l=Math.sin(l*E)/M}let b=l*y;if(h=h*f+u*b,a=a*f+p*b,c=c*f+m*b,d=d*f+g*b,f===1-l){let M=1/Math.sqrt(h*h+a*a+c*c+d*d);h*=M,a*=M,c*=M,d*=M}}e[t]=h,e[t+1]=a,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){let l=n[i],h=n[i+1],a=n[i+2],c=n[i+3],d=r[o],u=r[o+1],p=r[o+2],m=r[o+3];return e[t]=l*m+c*d+h*p-a*u,e[t+1]=h*m+c*u+a*d-l*p,e[t+2]=a*m+c*p+l*u-h*d,e[t+3]=c*m-l*d-h*u-a*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,l=Math.cos,h=Math.sin,a=l(n/2),c=l(i/2),d=l(r/2),u=h(n/2),p=h(i/2),m=h(r/2);switch(o){case"XYZ":this._x=u*c*d+a*p*m,this._y=a*p*d-u*c*m,this._z=a*c*m+u*p*d,this._w=a*c*d-u*p*m;break;case"YXZ":this._x=u*c*d+a*p*m,this._y=a*p*d-u*c*m,this._z=a*c*m-u*p*d,this._w=a*c*d+u*p*m;break;case"ZXY":this._x=u*c*d-a*p*m,this._y=a*p*d+u*c*m,this._z=a*c*m+u*p*d,this._w=a*c*d-u*p*m;break;case"ZYX":this._x=u*c*d-a*p*m,this._y=a*p*d+u*c*m,this._z=a*c*m-u*p*d,this._w=a*c*d+u*p*m;break;case"YZX":this._x=u*c*d+a*p*m,this._y=a*p*d+u*c*m,this._z=a*c*m-u*p*d,this._w=a*c*d-u*p*m;break;case"XZY":this._x=u*c*d-a*p*m,this._y=a*p*d-u*c*m,this._z=a*c*m+u*p*d,this._w=a*c*d+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],l=t[5],h=t[9],a=t[2],c=t[6],d=t[10],u=n+l+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(c-h)*p,this._y=(r-a)*p,this._z=(o-i)*p}else if(n>l&&n>d){let p=2*Math.sqrt(1+n-l-d);this._w=(c-h)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+a)/p}else if(l>d){let p=2*Math.sqrt(1+l-n-d);this._w=(r-a)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(h+c)/p}else{let p=2*Math.sqrt(1+d-n-l);this._w=(o-i)/p,this._x=(r+a)/p,this._y=(h+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,l=t._x,h=t._y,a=t._z,c=t._w;return this._x=n*c+o*l+i*a-r*h,this._y=i*c+o*h+r*l-n*a,this._z=r*c+o*a+n*h-i*l,this._w=o*c-n*l-i*h-r*a,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,l=o*e._w+n*e._x+i*e._y+r*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let h=1-l*l;if(h<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let a=Math.sqrt(h),c=Math.atan2(a,l),d=Math.sin((1-t)*c)/a,u=Math.sin(t*c)/a;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,l=e.z,h=e.w,a=2*(o*i-l*n),c=2*(l*t-r*i),d=2*(r*n-o*t);return this.x=t+h*a+o*d-l*c,this.y=n+h*c+l*a-r*d,this.z=i+h*d+r*c-o*a,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,l=t.y,h=t.z;return this.x=i*h-r*l,this.y=r*o-n*h,this.z=n*l-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wa.copy(this).projectOnVector(e),this.sub(wa)}reflect(e){return this.sub(wa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wa=new N,qc=new fn,mn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Sn):Sn.fromBufferAttribute(r,o),Sn.applyMatrix4(e.matrixWorld),this.expandByPoint(Sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hr.copy(n.boundingBox)),Hr.applyMatrix4(e.matrixWorld),this.union(Hr)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Sn),Sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zs),Lr.subVectors(this.max,Zs),is.subVectors(e.a,Zs),ss.subVectors(e.b,Zs),rs.subVectors(e.c,Zs),ai.subVectors(ss,is),li.subVectors(rs,ss),Hi.subVectors(is,rs);let t=[0,-ai.z,ai.y,0,-li.z,li.y,0,-Hi.z,Hi.y,ai.z,0,-ai.x,li.z,0,-li.x,Hi.z,0,-Hi.x,-ai.y,ai.x,0,-li.y,li.x,0,-Hi.y,Hi.x,0];return!!ba(t,is,ss,rs,Lr)&&(t=[1,0,0,0,1,0,0,0,1],!!ba(t,is,ss,rs,Lr)&&(Ir.crossVectors(ai,li),t=[Ir.x,Ir.y,Ir.z],ba(t,is,ss,rs,Lr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Sn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Yn=[new N,new N,new N,new N,new N,new N,new N,new N],Sn=new N,Hr=new mn,is=new N,ss=new N,rs=new N,ai=new N,li=new N,Hi=new N,Zs=new N,Lr=new N,Ir=new N,Li=new N;function ba(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Li.fromArray(s,r);let l=i.x*Math.abs(Li.x)+i.y*Math.abs(Li.y)+i.z*Math.abs(Li.z),h=e.dot(Li),a=t.dot(Li),c=n.dot(Li);if(Math.max(-Math.max(h,a,c),Math.min(h,a,c))>l)return!1}return!0}var eu=new mn,Js=new N,Ta=new N,Pn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):eu.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Js.subVectors(e,this.center);let t=Js.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Js,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ta.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Js.copy(e.center).add(Ta)),this.expandByPoint(Js.copy(e.center).sub(Ta))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Zn=new N,Sa=new N,Dr=new N,ci=new N,Ra=new N,Nr=new N,Aa=new N,si=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zn.copy(this.origin).addScaledVector(this.direction,t),Zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Sa.copy(e).add(t).multiplyScalar(.5),Dr.copy(t).sub(e).normalize(),ci.copy(this.origin).sub(Sa);let r=.5*e.distanceTo(t),o=-this.direction.dot(Dr),l=ci.dot(this.direction),h=-ci.dot(Dr),a=ci.lengthSq(),c=Math.abs(1-o*o),d,u,p,m;if(c>0)if(d=o*h-l,u=o*l-h,m=r*c,d>=0)if(u>=-m)if(u<=m){let g=1/c;d*=g,u*=g,p=d*(d+o*u+2*l)+u*(o*d+u+2*h)+a}else u=r,d=Math.max(0,-(o*u+l)),p=-d*d+u*(u+2*h)+a;else u=-r,d=Math.max(0,-(o*u+l)),p=-d*d+u*(u+2*h)+a;else u<=-m?(d=Math.max(0,-(-o*r+l)),u=d>0?-r:Math.min(Math.max(-r,-h),r),p=-d*d+u*(u+2*h)+a):u<=m?(d=0,u=Math.min(Math.max(-r,-h),r),p=u*(u+2*h)+a):(d=Math.max(0,-(o*r+l)),u=d>0?r:Math.min(Math.max(-r,-h),r),p=-d*d+u*(u+2*h)+a);else u=o>0?-r:r,d=Math.max(0,-(o*u+l)),p=-d*d+u*(u+2*h)+a;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Sa).addScaledVector(Dr,u),p}intersectSphere(e,t){Zn.subVectors(e.center,this.origin);let n=Zn.dot(this.direction),i=Zn.dot(Zn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),l=n-o,h=n+o;return h<0?null:l<0?this.at(h,t):this.at(l,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,l,h,a=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,u=this.origin;return a>=0?(n=(e.min.x-u.x)*a,i=(e.max.x-u.x)*a):(n=(e.max.x-u.x)*a,i=(e.min.x-u.x)*a),c>=0?(r=(e.min.y-u.y)*c,o=(e.max.y-u.y)*c):(r=(e.max.y-u.y)*c,o=(e.min.y-u.y)*c),n>o||r>i?null:((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(l=(e.min.z-u.z)*d,h=(e.max.z-u.z)*d):(l=(e.max.z-u.z)*d,h=(e.min.z-u.z)*d),n>h||l>i?null:((l>n||n!=n)&&(n=l),(h<i||i!=i)&&(i=h),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,Zn)!==null}intersectTriangle(e,t,n,i,r){Ra.subVectors(t,e),Nr.subVectors(n,e),Aa.crossVectors(Ra,Nr);let o,l=this.direction.dot(Aa);if(l>0){if(i)return null;o=1}else{if(!(l<0))return null;o=-1,l=-l}ci.subVectors(this.origin,e);let h=o*this.direction.dot(Nr.crossVectors(ci,Nr));if(h<0)return null;let a=o*this.direction.dot(Ra.cross(ci));if(a<0||h+a>l)return null;let c=-o*ci.dot(Aa);return c<0?null:this.at(c/l,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class s{constructor(e,t,n,i,r,o,l,h,a,c,d,u,p,m,g,f){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,l,h,a,c,d,u,p,m,g,f)}set(e,t,n,i,r,o,l,h,a,c,d,u,p,m,g,f){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=r,x[5]=o,x[9]=l,x[13]=h,x[2]=a,x[6]=c,x[10]=d,x[14]=u,x[3]=p,x[7]=m,x[11]=g,x[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/os.setFromMatrixColumn(e,0).length(),r=1/os.setFromMatrixColumn(e,1).length(),o=1/os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),l=Math.sin(n),h=Math.cos(i),a=Math.sin(i),c=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*c,p=o*d,m=l*c,g=l*d;t[0]=h*c,t[4]=-h*d,t[8]=a,t[1]=p+m*a,t[5]=u-g*a,t[9]=-l*h,t[2]=g-u*a,t[6]=m+p*a,t[10]=o*h}else if(e.order==="YXZ"){let u=h*c,p=h*d,m=a*c,g=a*d;t[0]=u+g*l,t[4]=m*l-p,t[8]=o*a,t[1]=o*d,t[5]=o*c,t[9]=-l,t[2]=p*l-m,t[6]=g+u*l,t[10]=o*h}else if(e.order==="ZXY"){let u=h*c,p=h*d,m=a*c,g=a*d;t[0]=u-g*l,t[4]=-o*d,t[8]=m+p*l,t[1]=p+m*l,t[5]=o*c,t[9]=g-u*l,t[2]=-o*a,t[6]=l,t[10]=o*h}else if(e.order==="ZYX"){let u=o*c,p=o*d,m=l*c,g=l*d;t[0]=h*c,t[4]=m*a-p,t[8]=u*a+g,t[1]=h*d,t[5]=g*a+u,t[9]=p*a-m,t[2]=-a,t[6]=l*h,t[10]=o*h}else if(e.order==="YZX"){let u=o*h,p=o*a,m=l*h,g=l*a;t[0]=h*c,t[4]=g-u*d,t[8]=m*d+p,t[1]=d,t[5]=o*c,t[9]=-l*c,t[2]=-a*c,t[6]=p*d+m,t[10]=u-g*d}else if(e.order==="XZY"){let u=o*h,p=o*a,m=l*h,g=l*a;t[0]=h*c,t[4]=-d,t[8]=a*c,t[1]=u*d+g,t[5]=o*c,t[9]=p*d-m,t[2]=m*d-p,t[6]=l*c,t[10]=g*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tu,e,nu)}lookAt(e,t,n){let i=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),hi.crossVectors(n,dn),hi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),hi.crossVectors(n,dn)),hi.normalize(),Ur.crossVectors(dn,hi),i[0]=hi.x,i[4]=Ur.x,i[8]=dn.x,i[1]=hi.y,i[5]=Ur.y,i[9]=dn.y,i[2]=hi.z,i[6]=Ur.z,i[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],l=n[4],h=n[8],a=n[12],c=n[1],d=n[5],u=n[9],p=n[13],m=n[2],g=n[6],f=n[10],x=n[14],y=n[3],v=n[7],b=n[11],M=n[15],E=i[0],T=i[4],A=i[8],C=i[12],S=i[1],H=i[5],_=i[9],P=i[13],L=i[2],G=i[6],X=i[10],B=i[14],O=i[3],k=i[7],z=i[11],$=i[15];return r[0]=o*E+l*S+h*L+a*O,r[4]=o*T+l*H+h*G+a*k,r[8]=o*A+l*_+h*X+a*z,r[12]=o*C+l*P+h*B+a*$,r[1]=c*E+d*S+u*L+p*O,r[5]=c*T+d*H+u*G+p*k,r[9]=c*A+d*_+u*X+p*z,r[13]=c*C+d*P+u*B+p*$,r[2]=m*E+g*S+f*L+x*O,r[6]=m*T+g*H+f*G+x*k,r[10]=m*A+g*_+f*X+x*z,r[14]=m*C+g*P+f*B+x*$,r[3]=y*E+v*S+b*L+M*O,r[7]=y*T+v*H+b*G+M*k,r[11]=y*A+v*_+b*X+M*z,r[15]=y*C+v*P+b*B+M*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],l=e[5],h=e[9],a=e[13],c=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+r*h*d-i*a*d-r*l*u+n*a*u+i*l*p-n*h*p)+e[7]*(+t*h*p-t*a*u+r*o*u-i*o*p+i*a*c-r*h*c)+e[11]*(+t*a*d-t*l*p-r*o*d+n*o*p+r*l*c-n*a*c)+e[15]*(-i*l*c-t*h*d+t*l*u+i*o*d-n*o*u+n*h*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],l=e[5],h=e[6],a=e[7],c=e[8],d=e[9],u=e[10],p=e[11],m=e[12],g=e[13],f=e[14],x=e[15],y=d*f*a-g*u*a+g*h*p-l*f*p-d*h*x+l*u*x,v=m*u*a-c*f*a-m*h*p+o*f*p+c*h*x-o*u*x,b=c*g*a-m*d*a+m*l*p-o*g*p-c*l*x+o*d*x,M=m*d*h-c*g*h-m*l*u+o*g*u+c*l*f-o*d*f,E=t*y+n*v+i*b+r*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return e[0]=y*T,e[1]=(g*u*r-d*f*r-g*i*p+n*f*p+d*i*x-n*u*x)*T,e[2]=(l*f*r-g*h*r+g*i*a-n*f*a-l*i*x+n*h*x)*T,e[3]=(d*h*r-l*u*r-d*i*a+n*u*a+l*i*p-n*h*p)*T,e[4]=v*T,e[5]=(c*f*r-m*u*r+m*i*p-t*f*p-c*i*x+t*u*x)*T,e[6]=(m*h*r-o*f*r-m*i*a+t*f*a+o*i*x-t*h*x)*T,e[7]=(o*u*r-c*h*r+c*i*a-t*u*a-o*i*p+t*h*p)*T,e[8]=b*T,e[9]=(m*d*r-c*g*r-m*n*p+t*g*p+c*n*x-t*d*x)*T,e[10]=(o*g*r-m*l*r+m*n*a-t*g*a-o*n*x+t*l*x)*T,e[11]=(c*l*r-o*d*r-c*n*a+t*d*a+o*n*p-t*l*p)*T,e[12]=M*T,e[13]=(c*g*i-m*d*i+m*n*u-t*g*u-c*n*f+t*d*f)*T,e[14]=(m*l*i-o*g*i-m*n*h+t*g*h+o*n*f-t*l*f)*T,e[15]=(o*d*i-c*l*i+c*n*h-t*d*h-o*n*u+t*l*u)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,l=e.y,h=e.z,a=r*o,c=r*l;return this.set(a*o+n,a*l-i*h,a*h+i*l,0,a*l+i*h,c*l+n,c*h-i*o,0,a*h-i*l,c*h+i*o,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,l=t._z,h=t._w,a=r+r,c=o+o,d=l+l,u=r*a,p=r*c,m=r*d,g=o*c,f=o*d,x=l*d,y=h*a,v=h*c,b=h*d,M=n.x,E=n.y,T=n.z;return i[0]=(1-(g+x))*M,i[1]=(p+b)*M,i[2]=(m-v)*M,i[3]=0,i[4]=(p-b)*E,i[5]=(1-(u+x))*E,i[6]=(f+y)*E,i[7]=0,i[8]=(m+v)*T,i[9]=(f-y)*T,i[10]=(1-(u+g))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=os.set(i[0],i[1],i[2]).length(),o=os.set(i[4],i[5],i[6]).length(),l=os.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Rn.copy(this);let h=1/r,a=1/o,c=1/l;return Rn.elements[0]*=h,Rn.elements[1]*=h,Rn.elements[2]*=h,Rn.elements[4]*=a,Rn.elements[5]*=a,Rn.elements[6]*=a,Rn.elements[8]*=c,Rn.elements[9]*=c,Rn.elements[10]*=c,t.setFromRotationMatrix(Rn),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,o,l=2e3){let h=this.elements,a=2*r/(t-e),c=2*r/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),p,m;if(l===Cs)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else{if(l!==vo)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);p=-o/(o-r),m=-o*r/(o-r)}return h[0]=a,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=c,h[9]=u,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=m,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,i,r,o,l=2e3){let h=this.elements,a=1/(t-e),c=1/(n-i),d=1/(o-r),u=(t+e)*a,p=(n+i)*c,m,g;if(l===Cs)m=(o+r)*d,g=-2*d;else{if(l!==vo)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);m=r*d,g=-1*d}return h[0]=2*a,h[4]=0,h[8]=0,h[12]=-u,h[1]=0,h[5]=2*c,h[9]=0,h[13]=-p,h[2]=0,h[6]=0,h[10]=g,h[14]=-m,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},os=new N,Rn=new Qe,tu=new N(0,0,0),nu=new N(1,1,1),hi=new N,Ur=new N,dn=new N,Yc=new Qe,Zc=new fn,To=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],l=i[8],h=i[1],a=i[5],c=i[9],d=i[2],u=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,a),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(h,a)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,a)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-kt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,a));break;case"YZX":this._z=Math.asin(kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,a),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,a),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zc.setFromEuler(this),this.setFromQuaternion(Zc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};To.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},iu=0,Jc=new N,as=new fn,Jn=new Qe,Br=new N,Ks=new N,su=new N,ru=new fn,Kc=new N(1,0,0),Qc=new N(0,1,0),eh=new N(0,0,1),ou={type:"added"},au={type:"removed"},vt=class s extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new N,t=new To,n=new fn,i=new N(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Qe},normalMatrix:{value:new nt}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.multiply(as),this}rotateOnWorldAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.premultiply(as),this}rotateX(e){return this.rotateOnAxis(Kc,e)}rotateY(e){return this.rotateOnAxis(Qc,e)}rotateZ(e){return this.rotateOnAxis(eh,e)}translateOnAxis(e,t){return Jc.copy(e).applyQuaternion(this.quaternion),this.position.add(Jc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kc,e)}translateY(e){return this.translateOnAxis(Qc,e)}translateZ(e){return this.translateOnAxis(eh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Br.copy(e):Br.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(Ks,Br,this.up):Jn.lookAt(Br,Ks,this.up),this.quaternion.setFromRotationMatrix(Jn),i&&(Jn.extractRotation(i.matrixWorld),as.setFromRotationMatrix(Jn),this.quaternion.premultiply(as.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(ou)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(au)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,e,su),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,ru,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let r=t[n];r.matrixWorldAutoUpdate!==!0&&e!==!0||r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let l=i[r];l.matrixWorldAutoUpdate===!0&&l.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function r(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(e)),h.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()}))),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let a=0,c=h.length;a<c;a++){let d=h[a];r(e.shapes,d)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,a=this.material.length;h<a;h++)l.push(r(e.materials,this.material[h]));i.material=l}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];i.animations.push(r(e.animations,h))}}if(t){let l=o(e.geometries),h=o(e.materials),a=o(e.textures),c=o(e.images),d=o(e.shapes),u=o(e.skeletons),p=o(e.animations),m=o(e.nodes);l.length>0&&(n.geometries=l),h.length>0&&(n.materials=h),a.length>0&&(n.textures=a),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(l){let h=[];for(let a in l){let c=l[a];delete c.metadata,h.push(c)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};vt.DEFAULT_UP=new N(0,1,0),vt.DEFAULT_MATRIX_AUTO_UPDATE=!0,vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=new N,Kn=new N,Ca=new N,Qn=new N,ls=new N,cs=new N,th=new N,Pa=new N,Ha=new N,La=new N,Gr=!1,fi=class s{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),An.subVectors(e,t),i.cross(An);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){An.subVectors(i,t),Kn.subVectors(n,t),Ca.subVectors(e,t);let o=An.dot(An),l=An.dot(Kn),h=An.dot(Ca),a=Kn.dot(Kn),c=Kn.dot(Ca),d=o*a-l*l;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(a*h-l*c)*u,m=(o*c-l*h)*u;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Qn)!==null&&Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getUV(e,t,n,i,r,o,l,h){return Gr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Gr=!0),this.getInterpolation(e,t,n,i,r,o,l,h)}static getInterpolation(e,t,n,i,r,o,l,h){return this.getBarycoord(e,t,n,i,Qn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Qn.x),h.addScaledVector(o,Qn.y),h.addScaledVector(l,Qn.z),h)}static isFrontFacing(e,t,n,i){return An.subVectors(n,t),Kn.subVectors(e,t),An.cross(Kn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),.5*An.cross(Kn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return Gr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Gr=!0),s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,l;ls.subVectors(i,n),cs.subVectors(r,n),Pa.subVectors(e,n);let h=ls.dot(Pa),a=cs.dot(Pa);if(h<=0&&a<=0)return t.copy(n);Ha.subVectors(e,i);let c=ls.dot(Ha),d=cs.dot(Ha);if(c>=0&&d<=c)return t.copy(i);let u=h*d-c*a;if(u<=0&&h>=0&&c<=0)return o=h/(h-c),t.copy(n).addScaledVector(ls,o);La.subVectors(e,r);let p=ls.dot(La),m=cs.dot(La);if(m>=0&&p<=m)return t.copy(r);let g=p*a-h*m;if(g<=0&&a>=0&&m<=0)return l=a/(a-m),t.copy(n).addScaledVector(cs,l);let f=c*m-p*d;if(f<=0&&d-c>=0&&p-m>=0)return th.subVectors(r,i),l=(d-c)/(d-c+(p-m)),t.copy(i).addScaledVector(th,l);let x=1/(f+g+u);return o=g*x,l=u*x,t.copy(n).addScaledVector(ls,o).addScaledVector(cs,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},kr={h:0,s:0,l:0};function Ia(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+6*(e-s)*t:t<.5?e:t<2/3?s+6*(e-s)*(2/3-t):s}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,mt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=mt.workingColorSpace){if(e=sl(e,1),t=kt(t,0,1),n=kt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ia(o,r,e+1/3),this.g=Ia(o,r,e),this.b=Ia(o,r,e-1/3)}return mt.toWorkingColorSpace(this,i),this}setStyle(e,t=Tt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],l=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let n=ld[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bs(e.r),this.g=bs(e.g),this.b=bs(e.b),this}copyLinearToSRGB(e){return this.r=_a(e.r),this.g=_a(e.g),this.b=_a(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return mt.fromWorkingColorSpace(Zt.copy(this),e),65536*Math.round(kt(255*Zt.r,0,255))+256*Math.round(kt(255*Zt.g,0,255))+Math.round(kt(255*Zt.b,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(Zt.copy(this),t);let n=Zt.r,i=Zt.g,r=Zt.b,o=Math.max(n,i,r),l=Math.min(n,i,r),h,a,c=(l+o)/2;if(l===o)h=0,a=0;else{let d=o-l;switch(a=c<=.5?d/(o+l):d/(2-o-l),o){case n:h=(i-r)/d+(i<r?6:0);break;case i:h=(r-n)/d+2;break;case r:h=(n-i)/d+4}h/=6}return e.h=h,e.s=a,e.l=c,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=Tt){mt.fromWorkingColorSpace(Zt.copy(this),e);let t=Zt.r,n=Zt.g,i=Zt.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(kr);let n=ar(di.h,kr.h,t),i=ar(di.s,kr.s,t),r=ar(di.l,kr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new Te;Te.NAMES=ld;var lu=0,Hn=class extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=Fn(),this.name="",this.type="Material",this.blending=1,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ja,this.blendDst=Ka,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(r){let o=[];for(let l in r){let h=r[l];delete h.metadata,o.push(h)}return o}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ja&&(n.blendSrc=this.blendSrc),this.blendDst!==Ka&&(n.blendDst=this.blendDst),this.blendEquation!==Ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Pt=class extends Hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},S0=cu();function cu(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let h=0;h<256;++h){let a=h-127;a<-27?(n[h]=0,n[256|h]=32768,i[h]=24,i[256|h]=24):a<-14?(n[h]=1024>>-a-14,n[256|h]=1024>>-a-14|32768,i[h]=-a-1,i[256|h]=-a-1):a<=15?(n[h]=a+15<<10,n[256|h]=a+15<<10|32768,i[h]=13,i[256|h]=13):a<128?(n[h]=31744,n[256|h]=64512,i[h]=24,i[256|h]=24):(n[h]=31744,n[256|h]=64512,i[h]=13,i[256|h]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),l=new Uint32Array(64);for(let h=1;h<1024;++h){let a=h<<13,c=0;for(;(8388608&a)==0;)a<<=1,c-=8388608;a&=-8388609,c+=947912704,r[h]=a|c}for(let h=1024;h<2048;++h)r[h]=939524096+(h-1024<<13);for(let h=1;h<31;++h)o[h]=h<<23;o[31]=1199570944,o[32]=2147483648;for(let h=33;h<63;++h)o[h]=2147483648+(h-32<<23);o[63]=3347054592;for(let h=1;h<64;++h)h!==32&&(l[h]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:l}}var Nt=new N,Or=new ve,Ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Or.fromBufferAttribute(this,t),Or.applyMatrix3(e),this.setXY(t,Or.x,Or.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=On(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=On(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=On(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=On(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=On(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nl&&(e.usage=this.usage),e}};var So=class extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ro=class extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $e=class extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}};var hu=0,En=new Qe,Da=new vt,hs=new N,un=new mn,Qs=new mn,Vt=new N,lt=class s extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ad(e)?Ro:So)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return Da.lookAt(e),Da.updateMatrix(),this.applyMatrix4(Da.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new $e(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new N,1/0);if(e){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];Qs.setFromBufferAttribute(l),this.morphTargetsRelative?(Vt.addVectors(un.min,Qs.min),un.expandByPoint(Vt),Vt.addVectors(un.max,Qs.max),un.expandByPoint(Vt)):(un.expandByPoint(Qs.min),un.expandByPoint(Qs.max))}un.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Vt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Vt));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],h=this.morphTargetsRelative;for(let a=0,c=l.count;a<c;a++)Vt.fromBufferAttribute(l,a),h&&(hs.fromBufferAttribute(e,a),Vt.add(hs)),i=Math.max(i,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.array,i=t.position.array,r=t.normal.array,o=t.uv.array,l=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*l),4));let h=this.getAttribute("tangent").array,a=[],c=[];for(let S=0;S<l;S++)a[S]=new N,c[S]=new N;let d=new N,u=new N,p=new N,m=new ve,g=new ve,f=new ve,x=new N,y=new N;function v(S,H,_){d.fromArray(i,3*S),u.fromArray(i,3*H),p.fromArray(i,3*_),m.fromArray(o,2*S),g.fromArray(o,2*H),f.fromArray(o,2*_),u.sub(d),p.sub(d),g.sub(m),f.sub(m);let P=1/(g.x*f.y-f.x*g.y);isFinite(P)&&(x.copy(u).multiplyScalar(f.y).addScaledVector(p,-g.y).multiplyScalar(P),y.copy(p).multiplyScalar(g.x).addScaledVector(u,-f.x).multiplyScalar(P),a[S].add(x),a[H].add(x),a[_].add(x),c[S].add(y),c[H].add(y),c[_].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let S=0,H=b.length;S<H;++S){let _=b[S],P=_.start;for(let L=P,G=P+_.count;L<G;L+=3)v(n[L+0],n[L+1],n[L+2])}let M=new N,E=new N,T=new N,A=new N;function C(S){T.fromArray(r,3*S),A.copy(T);let H=a[S];M.copy(H),M.sub(T.multiplyScalar(T.dot(H))).normalize(),E.crossVectors(A,H);let _=E.dot(c[S])<0?-1:1;h[4*S]=M.x,h[4*S+1]=M.y,h[4*S+2]=M.z,h[4*S+3]=_}for(let S=0,H=b.length;S<H;++S){let _=b[S],P=_.start;for(let L=P,G=P+_.count;L<G;L+=3)C(n[L+0]),C(n[L+1]),C(n[L+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ut(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let i=new N,r=new N,o=new N,l=new N,h=new N,a=new N,c=new N,d=new N;if(e)for(let u=0,p=e.count;u<p;u+=3){let m=e.getX(u+0),g=e.getX(u+1),f=e.getX(u+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,f),c.subVectors(o,r),d.subVectors(i,r),c.cross(d),l.fromBufferAttribute(n,m),h.fromBufferAttribute(n,g),a.fromBufferAttribute(n,f),l.add(c),h.add(c),a.add(c),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z),n.setXYZ(f,a.x,a.y,a.z)}else for(let u=0,p=t.count;u<p;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),c.subVectors(o,r),d.subVectors(i,r),c.cross(d),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(l,h){let a=l.array,c=l.itemSize,d=l.normalized,u=new a.constructor(h.length*c),p=0,m=0;for(let g=0,f=h.length;g<f;g++){p=l.isInterleavedBufferAttribute?h[g]*l.data.stride+l.offset:h[g]*c;for(let x=0;x<c;x++)u[m++]=a[p++]}return new Ut(u,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let l in i){let h=e(i[l],n);t.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let h=[],a=r[l];for(let c=0,d=a.length;c<d;c++){let u=e(a[c],n);h.push(u)}t.morphAttributes[l]=h}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,h=o.length;l<h;l++){let a=o[l];t.addGroup(a.start,a.count,a.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let a in h)h[a]!==void 0&&(e[a]=h[a]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let a=n[h];e.data.attributes[h]=a.toJSON(e.data)}let i={},r=!1;for(let h in this.morphAttributes){let a=this.morphAttributes[h],c=[];for(let d=0,u=a.length;d<u;d++){let p=a[d];c.push(p.toJSON(e.data))}c.length>0&&(i[h]=c,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let a in i){let c=i[a];this.setAttribute(a,c.clone(t))}let r=e.morphAttributes;for(let a in r){let c=[],d=r[a];for(let u=0,p=d.length;u<p;u++)c.push(d[u].clone(t));this.morphAttributes[a]=c}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let a=0,c=o.length;a<c;a++){let d=o[a];this.addGroup(d.start,d.count,d.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nh=new Qe,Ii=new si,Fr=new Pn,ih=new N,ds=new N,us=new N,ps=new N,Na=new N,zr=new N,Vr=new ve,Wr=new ve,$r=new ve,sh=new N,rh=new N,oh=new N,Xr=new N,jr=new N,w=class extends vt{constructor(e=new lt,t=new Pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let o=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let l=this.morphTargetInfluences;if(r&&l){zr.set(0,0,0);for(let h=0,a=r.length;h<a;h++){let c=l[h],d=r[h];c!==0&&(Na.fromBufferAttribute(d,e),o?zr.addScaledVector(Na,c):zr.addScaledVector(Na.sub(t),c))}t.add(zr)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(r),Ii.copy(e.ray).recast(e.near),Fr.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(Fr,ih)===null||Ii.origin.distanceToSquared(ih)>(e.far-e.near)**2))return;nh.copy(r).invert(),Ii.copy(e.ray).applyMatrix4(nh),n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Ii)}}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,l=r.index,h=r.attributes.position,a=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(o))for(let m=0,g=u.length;m<g;m++){let f=u[m],x=o[f.materialIndex];for(let y=Math.max(f.start,p.start),v=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));y<v;y+=3)i=qr(this,x,e,n,a,c,d,l.getX(y),l.getX(y+1),l.getX(y+2)),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let m=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);m<g;m+=3)i=qr(this,o,e,n,a,c,d,l.getX(m),l.getX(m+1),l.getX(m+2)),i&&(i.faceIndex=Math.floor(m/3),t.push(i));else if(h!==void 0)if(Array.isArray(o))for(let m=0,g=u.length;m<g;m++){let f=u[m],x=o[f.materialIndex];for(let y=Math.max(f.start,p.start),v=Math.min(h.count,Math.min(f.start+f.count,p.start+p.count));y<v;y+=3)i=qr(this,x,e,n,a,c,d,y,y+1,y+2),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let m=Math.max(0,p.start),g=Math.min(h.count,p.start+p.count);m<g;m+=3)i=qr(this,o,e,n,a,c,d,m,m+1,m+2),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}};function qr(s,e,t,n,i,r,o,l,h,a){s.getVertexPosition(l,ds),s.getVertexPosition(h,us),s.getVertexPosition(a,ps);let c=(function(d,u,p,m,g,f,x,y){let v;if(v=u.side===sn?m.intersectTriangle(x,f,g,!0,y):m.intersectTriangle(g,f,x,u.side===yi,y),v===null)return null;jr.copy(y),jr.applyMatrix4(d.matrixWorld);let b=p.ray.origin.distanceTo(jr);return b<p.near||b>p.far?null:{distance:b,point:jr.clone(),object:d}})(s,e,t,n,ds,us,ps,Xr);if(c){i&&(Vr.fromBufferAttribute(i,l),Wr.fromBufferAttribute(i,h),$r.fromBufferAttribute(i,a),c.uv=fi.getInterpolation(Xr,ds,us,ps,Vr,Wr,$r,new ve)),r&&(Vr.fromBufferAttribute(r,l),Wr.fromBufferAttribute(r,h),$r.fromBufferAttribute(r,a),c.uv1=fi.getInterpolation(Xr,ds,us,ps,Vr,Wr,$r,new ve),c.uv2=c.uv1),o&&(sh.fromBufferAttribute(o,l),rh.fromBufferAttribute(o,h),oh.fromBufferAttribute(o,a),c.normal=fi.getInterpolation(Xr,ds,us,ps,sh,rh,oh,new N),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a:l,b:h,c:a,normal:new N,materialIndex:0};fi.getNormal(ds,us,ps,d.normal),c.face=d}return c}var V=class s extends lt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let l=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let h=[],a=[],c=[],d=[],u=0,p=0;function m(g,f,x,y,v,b,M,E,T,A,C){let S=b/T,H=M/A,_=b/2,P=M/2,L=E/2,G=T+1,X=A+1,B=0,O=0,k=new N;for(let z=0;z<X;z++){let $=z*H-P;for(let de=0;de<G;de++){let I=de*S-_;k[g]=I*y,k[f]=$*v,k[x]=L,a.push(k.x,k.y,k.z),k[g]=0,k[f]=0,k[x]=E>0?1:-1,c.push(k.x,k.y,k.z),d.push(de/T),d.push(1-z/A),B+=1}}for(let z=0;z<A;z++)for(let $=0;$<T;$++){let de=u+$+G*z,I=u+$+G*(z+1),U=u+($+1)+G*(z+1),j=u+($+1)+G*z;h.push(de,I,j),h.push(I,U,j),O+=6}l.addGroup(p,O,C),p+=O,u+=B}m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(h),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ps(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function en(s){let e={};for(let t=0;t<s.length;t++){let n=Ps(s[t]);for(let i in n)e[i]=n[i]}return e}function cd(s){return s.getRenderTarget()===null?s.outputColorSpace:mt.workingColorSpace}var du={clone:Ps,merge:en},ri=class extends Hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ps(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},gr=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Cs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wt=class extends gr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*fr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ws*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*fr*Math.atan(Math.tan(.5*ws*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ws*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,a=o.fullHeight;r+=o.offsetX*i/h,t-=o.offsetY*n/a,i*=o.width/h,n*=o.height/a}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fs=-90,ll=class extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Wt(fs,1,e,t);i.layers=this.layers,this.add(i);let r=new Wt(fs,1,e,t);r.layers=this.layers,this.add(r);let o=new Wt(fs,1,e,t);o.layers=this.layers,this.add(o);let l=new Wt(fs,1,e,t);l.layers=this.layers,this.add(l);let h=new Wt(fs,1,e,t);h.layers=this.layers,this.add(h);let a=new Wt(fs,1,e,t);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,l,h]=t;for(let a of t)this.remove(a);if(e===Cs)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else{if(e!==vo)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1)}for(let a of t)this.add(a),a.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,h,a,c]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,l),e.setRenderTarget(n,3,i),e.render(t,h),e.setRenderTarget(n,4,i),e.render(t,a),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,c),e.setRenderTarget(d,u,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ao=class extends pn{constructor(e,t,n,i,r,o,l,h,a,c){super(e=e!==void 0?e:[],t=t!==void 0?t:Ss,n,i,r,o,l,h,a,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cl=class extends ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(lr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===zi?Tt:kn),this.texture=new Ao(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ln}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new V(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:0});r.uniforms.tEquirect.value=t;let o=new w(i,r),l=t.minFilter;return t.minFilter===po&&(t.minFilter=ln),new ll(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Ua=new N,uu=new N,pu=new nt,nn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ua.subVectors(n,t).cross(uu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ua),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pu.getNormalMatrix(e),i=this.coplanarPoint(Ua).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Di=new Pn,Yr=new N,Hs=class{constructor(e=new nn,t=new nn,n=new nn,i=new nn,r=new nn,o=new nn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(i),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,r=i[0],o=i[1],l=i[2],h=i[3],a=i[4],c=i[5],d=i[6],u=i[7],p=i[8],m=i[9],g=i[10],f=i[11],x=i[12],y=i[13],v=i[14],b=i[15];if(n[0].setComponents(h-r,u-a,f-p,b-x).normalize(),n[1].setComponents(h+r,u+a,f+p,b+x).normalize(),n[2].setComponents(h+o,u+c,f+m,b+y).normalize(),n[3].setComponents(h-o,u-c,f-m,b-y).normalize(),n[4].setComponents(h-l,u-d,f-g,b-v).normalize(),t===Cs)n[5].setComponents(h+l,u+d,f+g,b+v).normalize();else{if(t!==vo)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(l,d,g,v).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){return Di.center.set(0,0,0),Di.radius=.7071067811865476,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Yr.x=i.normal.x>0?e.max.x:e.min.x,Yr.y=i.normal.y>0?e.max.y:e.min.y,Yr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Yr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function hd(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function fu(s,e){let t=e.isWebGL2,n=new WeakMap;return{get:function(i){return i.isInterleavedBufferAttribute&&(i=i.data),n.get(i)},remove:function(i){i.isInterleavedBufferAttribute&&(i=i.data);let r=n.get(i);r&&(s.deleteBuffer(r.buffer),n.delete(i))},update:function(i,r){if(i.isGLBufferAttribute){let l=n.get(i);return void((!l||l.version<i.version)&&n.set(i,{buffer:i.buffer,type:i.type,bytesPerElement:i.elementSize,version:i.version}))}i.isInterleavedBufferAttribute&&(i=i.data);let o=n.get(i);if(o===void 0)n.set(i,(function(l,h){let a=l.array,c=l.usage,d=a.byteLength,u=s.createBuffer(),p;if(s.bindBuffer(h,u),s.bufferData(h,a,c),l.onUploadCallback(),a instanceof Float32Array)p=s.FLOAT;else if(a instanceof Uint16Array)if(l.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");p=s.HALF_FLOAT}else p=s.UNSIGNED_SHORT;else if(a instanceof Int16Array)p=s.SHORT;else if(a instanceof Uint32Array)p=s.UNSIGNED_INT;else if(a instanceof Int32Array)p=s.INT;else if(a instanceof Int8Array)p=s.BYTE;else if(a instanceof Uint8Array)p=s.UNSIGNED_BYTE;else{if(!(a instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);p=s.UNSIGNED_BYTE}return{buffer:u,type:p,bytesPerElement:a.BYTES_PER_ELEMENT,version:l.version,size:d}})(i,r));else if(o.version<i.version){if(o.size!==i.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(l,h,a){let c=h.array,d=h._updateRange,u=h.updateRanges;if(s.bindBuffer(a,l),d.count===-1&&u.length===0&&s.bufferSubData(a,0,c),u.length!==0){for(let p=0,m=u.length;p<m;p++){let g=u[p];t?s.bufferSubData(a,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count):s.bufferSubData(a,g.start*c.BYTES_PER_ELEMENT,c.subarray(g.start,g.start+g.count))}h.clearUpdateRanges()}d.count!==-1&&(t?s.bufferSubData(a,d.offset*c.BYTES_PER_ELEMENT,c,d.offset,d.count):s.bufferSubData(a,d.offset*c.BYTES_PER_ELEMENT,c.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()})(o.buffer,i,r),o.version=i.version}}}}var rn=class s extends lt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,l=Math.floor(n),h=Math.floor(i),a=l+1,c=h+1,d=e/l,u=t/h,p=[],m=[],g=[],f=[];for(let x=0;x<c;x++){let y=x*u-o;for(let v=0;v<a;v++){let b=v*d-r;m.push(b,-y,0),g.push(0,0,1),f.push(v/l),f.push(1-x/h)}}for(let x=0;x<h;x++)for(let y=0;y<l;y++){let v=y+a*x,b=y+a*(x+1),M=y+1+a*(x+1),E=y+1+a*x;p.push(v,b,E),p.push(b,M,E)}this.setIndex(p),this.setAttribute("position",new $e(m,3)),this.setAttribute("normal",new $e(g,3)),this.setAttribute("uv",new $e(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Je={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Pe={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Bn={basic:{uniforms:en([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:en([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Te(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:en([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:en([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:en([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Te(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:en([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:en([Pe.points,Pe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:en([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:en([Pe.common,Pe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:en([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:en([Pe.sprite,Pe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:en([Pe.common,Pe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:en([Pe.lights,Pe.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Bn.physical={uniforms:en([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Zr={r:0,b:0,g:0};function mu(s,e,t,n,i,r,o){let l=new Te(0),h,a,c=r===!0?0:1,d=null,u=0,p=null;function m(g,f){g.getRGB(Zr,cd(s)),n.buffers.color.setClear(Zr.r,Zr.g,Zr.b,f,o)}return{getClearColor:function(){return l},setClearColor:function(g,f=1){l.set(g),c=f,m(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(g){c=g,m(l,c)},render:function(g,f){let x=!1,y=f.isScene===!0?f.background:null;y&&y.isTexture&&(y=(f.backgroundBlurriness>0?t:e).get(y)),y===null?m(l,c):y&&y.isColor&&(m(y,1),x=!0);let v=s.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Jo)?(a===void 0&&(a=new w(new V(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:Ps(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(b,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(a)),a.material.uniforms.envMap.value=y,a.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,a.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,a.material.toneMapped=mt.getTransfer(y.colorSpace)!==Et,d===y&&u===y.version&&p===s.toneMapping||(a.material.needsUpdate=!0,d=y,u=y.version,p=s.toneMapping),a.layers.enableAll(),g.unshift(a,a.geometry,a.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new w(new rn(2,2),new ri({name:"BackgroundMaterial",uniforms:Ps(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=mt.getTransfer(y.colorSpace)!==Et,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),d===y&&u===y.version&&p===s.toneMapping||(h.material.needsUpdate=!0,d=y,u=y.version,p=s.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null))}}}function gu(s,e,t,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,l={},h=p(null),a=h,c=!1;function d(M){return n.isWebGL2?s.bindVertexArray(M):r.bindVertexArrayOES(M)}function u(M){return n.isWebGL2?s.deleteVertexArray(M):r.deleteVertexArrayOES(M)}function p(M){let E=[],T=[],A=[];for(let C=0;C<i;C++)E[C]=0,T[C]=0,A[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:T,attributeDivisors:A,object:M,attributes:{},index:null}}function m(){let M=a.newAttributes;for(let E=0,T=M.length;E<T;E++)M[E]=0}function g(M){f(M,0)}function f(M,E){let T=a.newAttributes,A=a.enabledAttributes,C=a.attributeDivisors;T[M]=1,A[M]===0&&(s.enableVertexAttribArray(M),A[M]=1),C[M]!==E&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](M,E),C[M]=E)}function x(){let M=a.newAttributes,E=a.enabledAttributes;for(let T=0,A=E.length;T<A;T++)E[T]!==M[T]&&(s.disableVertexAttribArray(T),E[T]=0)}function y(M,E,T,A,C,S,H){H===!0?s.vertexAttribIPointer(M,E,T,C,S):s.vertexAttribPointer(M,E,T,A,C,S)}function v(){b(),c=!0,a!==h&&(a=h,d(a.object))}function b(){h.geometry=null,h.program=null,h.wireframe=!1}return{setup:function(M,E,T,A,C){let S=!1;if(o){let H=(function(_,P,L){let G=L.wireframe===!0,X=l[_.id];X===void 0&&(X={},l[_.id]=X);let B=X[P.id];B===void 0&&(B={},X[P.id]=B);let O=B[G];return O===void 0&&(O=p(n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()),B[G]=O),O})(A,T,E);a!==H&&(a=H,d(a.object)),S=(function(_,P,L,G){let X=a.attributes,B=P.attributes,O=0,k=L.getAttributes();for(let z in k)if(k[z].location>=0){let $=X[z],de=B[z];if(de===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(de=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(de=_.instanceColor)),$===void 0||$.attribute!==de||de&&$.data!==de.data)return!0;O++}return a.attributesNum!==O||a.index!==G})(M,A,T,C),S&&(function(_,P,L,G){let X={},B=P.attributes,O=0,k=L.getAttributes();for(let z in k)if(k[z].location>=0){let $=B[z];$===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&($=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&($=_.instanceColor));let de={};de.attribute=$,$&&$.data&&(de.data=$.data),X[z]=de,O++}a.attributes=X,a.attributesNum=O,a.index=G})(M,A,T,C)}else{let H=E.wireframe===!0;a.geometry===A.id&&a.program===T.id&&a.wireframe===H||(a.geometry=A.id,a.program=T.id,a.wireframe=H,S=!0)}C!==null&&t.update(C,s.ELEMENT_ARRAY_BUFFER),(S||c)&&(c=!1,(function(H,_,P,L){if(n.isWebGL2===!1&&(H.isInstancedMesh||L.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;m();let G=L.attributes,X=P.getAttributes(),B=_.defaultAttributeValues;for(let O in X){let k=X[O];if(k.location>=0){let z=G[O];if(z===void 0&&(O==="instanceMatrix"&&H.instanceMatrix&&(z=H.instanceMatrix),O==="instanceColor"&&H.instanceColor&&(z=H.instanceColor)),z!==void 0){let $=z.normalized,de=z.itemSize,I=t.get(z);if(I===void 0)continue;let U=I.buffer,j=I.type,le=I.bytesPerElement,W=n.isWebGL2===!0&&(j===s.INT||j===s.UNSIGNED_INT||z.gpuType===Kh);if(z.isInterleavedBufferAttribute){let ce=z.data,Y=ce.stride,Z=z.offset;if(ce.isInstancedInterleavedBuffer){for(let se=0;se<k.locationSize;se++)f(k.location+se,ce.meshPerAttribute);H.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let se=0;se<k.locationSize;se++)g(k.location+se);s.bindBuffer(s.ARRAY_BUFFER,U);for(let se=0;se<k.locationSize;se++)y(k.location+se,de/k.locationSize,j,$,Y*le,(Z+de/k.locationSize*se)*le,W)}else{if(z.isInstancedBufferAttribute){for(let ce=0;ce<k.locationSize;ce++)f(k.location+ce,z.meshPerAttribute);H.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ce=0;ce<k.locationSize;ce++)g(k.location+ce);s.bindBuffer(s.ARRAY_BUFFER,U);for(let ce=0;ce<k.locationSize;ce++)y(k.location+ce,de/k.locationSize,j,$,de*le,de/k.locationSize*ce*le,W)}}else if(B!==void 0){let $=B[O];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(k.location,$);break;case 3:s.vertexAttrib3fv(k.location,$);break;case 4:s.vertexAttrib4fv(k.location,$);break;default:s.vertexAttrib1fv(k.location,$)}}}}x()})(M,E,T,A),C!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))},reset:v,resetDefaultState:b,dispose:function(){v();for(let M in l){let E=l[M];for(let T in E){let A=E[T];for(let C in A)u(A[C].object),delete A[C];delete E[T]}delete l[M]}},releaseStatesOfGeometry:function(M){if(l[M.id]===void 0)return;let E=l[M.id];for(let T in E){let A=E[T];for(let C in A)u(A[C].object),delete A[C];delete E[T]}delete l[M.id]},releaseStatesOfProgram:function(M){for(let E in l){let T=l[E];if(T[M.id]===void 0)continue;let A=T[M.id];for(let C in A)u(A[C].object),delete A[C];delete T[M.id]}},initAttributes:m,enableAttribute:g,disableUnusedAttributes:x}}function yu(s,e,t,n){let i=n.isWebGL2,r;this.setMode=function(o){r=o},this.render=function(o,l){s.drawArrays(r,o,l),t.update(l,r,1)},this.renderInstances=function(o,l,h){if(h===0)return;let a,c;if(i)a=s,c="drawArraysInstanced";else if(a=e.get("ANGLE_instanced_arrays"),c="drawArraysInstancedANGLE",a===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");a[c](r,o,l,h),t.update(l,r,h)},this.renderMultiDraw=function(o,l,h){if(h===0)return;let a=e.get("WEBGL_multi_draw");if(a===null)for(let c=0;c<h;c++)this.render(o[c],l[c]);else{a.multiDrawArraysWEBGL(r,o,0,l,0,h);let c=0;for(let d=0;d<h;d++)c+=l[d];t.update(c,r,1)}}}function Eu(s,e,t){let n;function i(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let r=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=i(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let h=r||e.has("WEBGL_draw_buffers"),a=t.logarithmicDepthBuffer===!0,c=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),g=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),f=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),y=d>0,v=r||e.has("OES_texture_float");return{isWebGL2:r,drawBuffers:h,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:i,precision:o,logarithmicDepthBuffer:a,maxTextures:c,maxVertexTextures:d,maxTextureSize:u,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:g,maxVaryings:f,maxFragmentUniforms:x,vertexTextures:y,floatFragmentTextures:v,floatVertexTextures:y&&v,maxSamples:r?s.getParameter(s.MAX_SAMPLES):0}}function vu(s){let e=this,t=null,n=0,i=!1,r=!1,o=new nn,l=new nt,h={value:null,needsUpdate:!1};function a(c,d,u,p){let m=c!==null?c.length:0,g=null;if(m!==0){if(g=h.value,p!==!0||g===null){let f=u+4*m,x=d.matrixWorldInverse;l.getNormalMatrix(x),(g===null||g.length<f)&&(g=new Float32Array(f));for(let y=0,v=u;y!==m;++y,v+=4)o.copy(c[y]).applyMatrix4(x,l),o.normal.toArray(g,v),g[v+3]=o.constant}h.value=g,h.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,g}this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(c,d){let u=c.length!==0||d||n!==0||i;return i=d,n=c.length,u},this.beginShadows=function(){r=!0,a(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,d){t=a(c,d,0)},this.setState=function(c,d,u){let p=c.clippingPlanes,m=c.clipIntersection,g=c.clipShadows,f=s.get(c);if(!i||p===null||p.length===0||r&&!g)r?a(null):(function(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let x=r?0:n,y=4*x,v=f.clippingState||null;h.value=v,v=a(p,d,y,u);for(let b=0;b!==y;++b)v[b]=t[b];f.clippingState=v,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=x}}}function xu(s){let e=new WeakMap;function t(i,r){return r===Qa?i.mapping=Ss:r===el&&(i.mapping=Rs),i}function n(i){let r=i.target;r.removeEventListener("dispose",n);let o=e.get(r);o!==void 0&&(e.delete(r),o.dispose())}return{get:function(i){if(i&&i.isTexture){let r=i.mapping;if(r===Qa||r===el){if(e.has(i))return t(e.get(i).texture,i.mapping);{let o=i.image;if(o&&o.height>0){let l=new cl(o.height/2);return l.fromEquirectangularTexture(s,i),e.set(i,l),i.addEventListener("dispose",n),t(l.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var Co=class extends gr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,l=i+t,h=i-t;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=a*this.view.offsetX,o=r+a*this.view.width,l-=c*this.view.offsetY,h=l-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ah=[.125,.215,.35,.446,.526,.582],er=20,Ba=new Co,lh=new Te,Ga=null,ka=0,Oa=0,Ni=(1+Math.sqrt(5))/2,ms=1/Ni,ch=[new N(1,1,1),new N(-1,1,1),new N(1,1,-1),new N(-1,1,-1),new N(0,Ni,ms),new N(0,Ni,-ms),new N(ms,0,Ni),new N(-ms,0,Ni),new N(Ni,ms,0),new N(-Ni,ms,0)],Po=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Ga=this._renderer.getRenderTarget(),ka=this._renderer.getActiveCubeFace(),Oa=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ga,ka,Oa),e.scissorTest=!1,Jr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ss||e.mapping===Rs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ga=this._renderer.getRenderTarget(),ka=this._renderer.getActiveCubeFace(),Oa=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:pr,format:Gn,colorSpace:ni,depthBuffer:!1},i=hh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(o){let l=[],h=[],a=[],c=o,d=o-4+1+ah.length;for(let u=0;u<d;u++){let p=Math.pow(2,c);h.push(p);let m=1/p;u>o-4?m=ah[u-o+4-1]:u===0&&(m=0),a.push(m);let g=1/(p-2),f=-g,x=1+g,y=[f,f,x,f,x,x,f,f,x,x,f,x],v=6,b=6,M=3,E=2,T=1,A=new Float32Array(M*b*v),C=new Float32Array(E*b*v),S=new Float32Array(T*b*v);for(let _=0;_<v;_++){let P=_%3*2/3-1,L=_>2?0:-1,G=[P,L,0,P+2/3,L,0,P+2/3,L+1,0,P,L,0,P+2/3,L+1,0,P,L+1,0];A.set(G,M*b*_),C.set(y,E*b*_);let X=[_,_,_,_,_,_];S.set(X,T*b*_)}let H=new lt;H.setAttribute("position",new Ut(A,M)),H.setAttribute("uv",new Ut(C,E)),H.setAttribute("faceIndex",new Ut(S,T)),l.push(H),c>4&&c--}return{lodPlanes:l,sizeLods:h,sigmas:a}})(r)),this._blurMaterial=(function(o,l,h){let a=new Float32Array(er),c=new N(0,1,0);return new ri({name:"SphericalGaussianBlur",defines:{n:er,CUBEUV_TEXEL_WIDTH:1/l,CUBEUV_TEXEL_HEIGHT:1/h,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:nc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(r,e,t)}return i}_compileMaterial(e){let t=new w(this._lodPlanes[0],e);this._renderer.compile(t,Ba)}_sceneToCubeUV(e,t,n,i){let r=new Wt(90,1,t,n),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,a=h.autoClear,c=h.toneMapping;h.getClearColor(lh),h.toneMapping=mi,h.autoClear=!1;let d=new Pt({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),u=new w(new V,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(lh),p=!0);for(let g=0;g<6;g++){let f=g%3;f===0?(r.up.set(0,o[g],0),r.lookAt(l[g],0,0)):f===1?(r.up.set(0,0,o[g]),r.lookAt(0,l[g],0)):(r.up.set(0,o[g],0),r.lookAt(0,0,l[g]));let x=this._cubeSize;Jr(i,f*x,g>2?x:0,x,x),h.setRenderTarget(i),p&&h.render(u,r),h.render(e,r)}u.geometry.dispose(),u.material.dispose(),h.toneMapping=c,h.autoClear=a,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ss||e.mapping===Rs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dh());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new w(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let l=this._cubeSize;Jr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ba)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=ch[(i-1)%ch.length];this._blur(e,i-1,i,r,o)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,l){let h=this._renderer,a=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=new w(this._lodPlanes[i],a),d=a.uniforms,u=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*u):2*Math.PI/39,m=r/p,g=isFinite(r)?1+Math.floor(3*m):er;g>er&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let f=[],x=0;for(let b=0;b<er;++b){let M=b/m,E=Math.exp(-M*M/2);f.push(E),b===0?x+=E:b<g&&(x+=2*E)}for(let b=0;b<f.length;b++)f[b]=f[b]/x;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=o==="latitudinal",l&&(d.poleAxis.value=l);let{_lodMax:y}=this;d.dTheta.value=p,d.mipInt.value=y-n;let v=this._sizeLods[i];Jr(t,3*v*(i>y-4?i-y+4:0),4*(this._cubeSize-v),3*v,2*v),h.setRenderTarget(t),h.render(c,Ba)}};function hh(s,e,t){let n=new ii(s,e,t);return n.texture.mapping=Jo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function dh(){return new ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function uh(){return new ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function nc(){return`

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
	`}function _u(s){let e=new WeakMap,t=null;function n(i){let r=i.target;r.removeEventListener("dispose",n);let o=e.get(r);o!==void 0&&(e.delete(r),o.dispose())}return{get:function(i){if(i&&i.isTexture){let r=i.mapping,o=r===Qa||r===el,l=r===Ss||r===Rs;if(o||l){if(i.isRenderTargetTexture&&i.needsPMREMUpdate===!0){i.needsPMREMUpdate=!1;let h=e.get(i);return t===null&&(t=new Po(s)),h=o?t.fromEquirectangular(i,h):t.fromCubemap(i,h),e.set(i,h),h.texture}if(e.has(i))return e.get(i).texture;{let h=i.image;if(o&&h&&h.height>0||l&&h&&(function(a){let c=0,d=6;for(let u=0;u<d;u++)a[u]!==void 0&&c++;return c===d})(h)){t===null&&(t=new Po(s));let a=o?t.fromEquirectangular(i):t.fromCubemap(i);return e.set(i,a),i.addEventListener("dispose",n),a.texture}return null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Mu(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function wu(s,e,t,n){let i={},r=new WeakMap;function o(h){let a=h.target;a.index!==null&&e.remove(a.index);for(let d in a.attributes)e.remove(a.attributes[d]);for(let d in a.morphAttributes){let u=a.morphAttributes[d];for(let p=0,m=u.length;p<m;p++)e.remove(u[p])}a.removeEventListener("dispose",o),delete i[a.id];let c=r.get(a);c&&(e.remove(c),r.delete(a)),n.releaseStatesOfGeometry(a),a.isInstancedBufferGeometry===!0&&delete a._maxInstanceCount,t.memory.geometries--}function l(h){let a=[],c=h.index,d=h.attributes.position,u=0;if(c!==null){let g=c.array;u=c.version;for(let f=0,x=g.length;f<x;f+=3){let y=g[f+0],v=g[f+1],b=g[f+2];a.push(y,v,v,b,b,y)}}else{if(d===void 0)return;{let g=d.array;u=d.version;for(let f=0,x=g.length/3-1;f<x;f+=3){let y=f+0,v=f+1,b=f+2;a.push(y,v,v,b,b,y)}}}let p=new(ad(a)?Ro:So)(a,1);p.version=u;let m=r.get(h);m&&e.remove(m),r.set(h,p)}return{get:function(h,a){return i[a.id]===!0||(a.addEventListener("dispose",o),i[a.id]=!0,t.memory.geometries++),a},update:function(h){let a=h.attributes;for(let d in a)e.update(a[d],s.ARRAY_BUFFER);let c=h.morphAttributes;for(let d in c){let u=c[d];for(let p=0,m=u.length;p<m;p++)e.update(u[p],s.ARRAY_BUFFER)}},getWireframeAttribute:function(h){let a=r.get(h);if(a){let c=h.index;c!==null&&a.version<c.version&&l(h)}else l(h);return r.get(h)}}}function bu(s,e,t,n){let i=n.isWebGL2,r,o,l;this.setMode=function(h){r=h},this.setIndex=function(h){o=h.type,l=h.bytesPerElement},this.render=function(h,a){s.drawElements(r,a,o,h*l),t.update(a,r,1)},this.renderInstances=function(h,a,c){if(c===0)return;let d,u;if(i)d=s,u="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",d===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");d[u](r,a,o,h*l,c),t.update(a,r,c)},this.renderMultiDraw=function(h,a,c){if(c===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<c;u++)this.render(h[u]/l,a[u]);else{d.multiDrawElementsWEBGL(r,a,0,o,h,0,c);let u=0;for(let p=0;p<c;p++)u+=a[p];t.update(u,r,1)}}}function Tu(s){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case s.TRIANGLES:e.triangles+=i*(t/3);break;case s.LINES:e.lines+=i*(t/2);break;case s.LINE_STRIP:e.lines+=i*(t-1);break;case s.LINE_LOOP:e.lines+=i*t;break;case s.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Su(s,e){return s[0]-e[0]}function Ru(s,e){return Math.abs(e[1])-Math.abs(s[1])}function Au(s,e,t){let n={},i=new Float32Array(8),r=new WeakMap,o=new yt,l=[];for(let h=0;h<8;h++)l[h]=[h,0];return{update:function(h,a,c){let d=h.morphTargetInfluences;if(e.isWebGL2===!0){let u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=u!==void 0?u.length:0,m=r.get(a);if(m===void 0||m.count!==p){let P=function(){H.dispose(),r.delete(a),a.removeEventListener("dispose",P)};m!==void 0&&m.texture.dispose();let x=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,b=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],T=0;x===!0&&(T=1),y===!0&&(T=2),v===!0&&(T=3);let A=a.attributes.position.count*T,C=1;A>e.maxTextureSize&&(C=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let S=new Float32Array(A*C*4*p),H=new bo(S,A,C,p);H.type=pi,H.needsUpdate=!0;let _=4*T;for(let L=0;L<p;L++){let G=b[L],X=M[L],B=E[L],O=A*C*4*L;for(let k=0;k<G.count;k++){let z=k*_;x===!0&&(o.fromBufferAttribute(G,k),S[O+z+0]=o.x,S[O+z+1]=o.y,S[O+z+2]=o.z,S[O+z+3]=0),y===!0&&(o.fromBufferAttribute(X,k),S[O+z+4]=o.x,S[O+z+5]=o.y,S[O+z+6]=o.z,S[O+z+7]=0),v===!0&&(o.fromBufferAttribute(B,k),S[O+z+8]=o.x,S[O+z+9]=o.y,S[O+z+10]=o.z,S[O+z+11]=B.itemSize===4?o.w:1)}}m={count:p,texture:H,size:new ve(A,C)},r.set(a,m),a.addEventListener("dispose",P)}let g=0;for(let x=0;x<d.length;x++)g+=d[x];let f=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",f),c.getUniforms().setValue(s,"morphTargetInfluences",d),c.getUniforms().setValue(s,"morphTargetsTexture",m.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",m.size)}else{let u=d===void 0?0:d.length,p=n[a.id];if(p===void 0||p.length!==u){p=[];for(let y=0;y<u;y++)p[y]=[y,0];n[a.id]=p}for(let y=0;y<u;y++){let v=p[y];v[0]=y,v[1]=d[y]}p.sort(Ru);for(let y=0;y<8;y++)y<u&&p[y][1]?(l[y][0]=p[y][0],l[y][1]=p[y][1]):(l[y][0]=Number.MAX_SAFE_INTEGER,l[y][1]=0);l.sort(Su);let m=a.morphAttributes.position,g=a.morphAttributes.normal,f=0;for(let y=0;y<8;y++){let v=l[y],b=v[0],M=v[1];b!==Number.MAX_SAFE_INTEGER&&M?(m&&a.getAttribute("morphTarget"+y)!==m[b]&&a.setAttribute("morphTarget"+y,m[b]),g&&a.getAttribute("morphNormal"+y)!==g[b]&&a.setAttribute("morphNormal"+y,g[b]),i[y]=M,f+=M):(m&&a.hasAttribute("morphTarget"+y)===!0&&a.deleteAttribute("morphTarget"+y),g&&a.hasAttribute("morphNormal"+y)===!0&&a.deleteAttribute("morphNormal"+y),i[y]=0)}let x=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",x),c.getUniforms().setValue(s,"morphTargetInfluences",i)}}}}function Cu(s,e,t,n){let i=new WeakMap;function r(o){let l=o.target;l.removeEventListener("dispose",r),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(o){let l=n.render.frame,h=o.geometry,a=e.get(o,h);if(i.get(a)!==l&&(e.update(a),i.set(a,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",r)===!1&&o.addEventListener("dispose",r),i.get(o)!==l&&(t.update(o.instanceMatrix,s.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,s.ARRAY_BUFFER),i.set(o,l))),o.isSkinnedMesh){let c=o.skeleton;i.get(c)!==l&&(c.update(),i.set(c,l))}return a},dispose:function(){i=new WeakMap}}}var Ho=class extends pn{constructor(e,t,n,i,r,o,l,h,a,c){if((c=c!==void 0?c:Fi)!==Fi&&c!==As)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===Fi&&(n=ui),n===void 0&&c===As&&(n=Oi),super(null,i,r,o,l,h,c,n,a),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=l!==void 0?l:tn,this.minFilter=h!==void 0?h:tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},dd=new pn,ud=new Ho(1,1);ud.compareFunction=515;var pd=new bo,fd=new al,md=new Ao,ph=[],fh=[],mh=new Float32Array(16),gh=new Float32Array(9),yh=new Float32Array(4);function ks(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=ph[i];if(r===void 0&&(r=new Float32Array(i),ph[i]=r),e!==0){n.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,s[o].toArray(r,l)}return r}function Ot(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ft(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Qo(s,e){let t=fh[e];t===void 0&&(t=new Int32Array(e),fh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Pu(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Hu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;s.uniform2fv(this.addr,e),Ft(t,e)}}function Lu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;s.uniform3fv(this.addr,e),Ft(t,e)}}function Iu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;s.uniform4fv(this.addr,e),Ft(t,e)}}function Du(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Ot(t,n))return;yh.set(n),s.uniformMatrix2fv(this.addr,!1,yh),Ft(t,n)}}function Nu(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Ot(t,n))return;gh.set(n),s.uniformMatrix3fv(this.addr,!1,gh),Ft(t,n)}}function Uu(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Ot(t,n))return;mh.set(n),s.uniformMatrix4fv(this.addr,!1,mh),Ft(t,n)}}function Bu(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Gu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;s.uniform2iv(this.addr,e),Ft(t,e)}}function ku(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;s.uniform3iv(this.addr,e),Ft(t,e)}}function Ou(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;s.uniform4iv(this.addr,e),Ft(t,e)}}function Fu(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function zu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;s.uniform2uiv(this.addr,e),Ft(t,e)}}function Vu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;s.uniform3uiv(this.addr,e),Ft(t,e)}}function Wu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;s.uniform4uiv(this.addr,e),Ft(t,e)}}function $u(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?ud:dd;t.setTexture2D(e||r,i)}function Xu(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||fd,i)}function ju(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||md,i)}function qu(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||pd,i)}function Yu(s,e){s.uniform1fv(this.addr,e)}function Zu(s,e){let t=ks(e,this.size,2);s.uniform2fv(this.addr,t)}function Ju(s,e){let t=ks(e,this.size,3);s.uniform3fv(this.addr,t)}function Ku(s,e){let t=ks(e,this.size,4);s.uniform4fv(this.addr,t)}function Qu(s,e){let t=ks(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function ep(s,e){let t=ks(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function tp(s,e){let t=ks(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function np(s,e){s.uniform1iv(this.addr,e)}function ip(s,e){s.uniform2iv(this.addr,e)}function sp(s,e){s.uniform3iv(this.addr,e)}function rp(s,e){s.uniform4iv(this.addr,e)}function op(s,e){s.uniform1uiv(this.addr,e)}function ap(s,e){s.uniform2uiv(this.addr,e)}function lp(s,e){s.uniform3uiv(this.addr,e)}function cp(s,e){s.uniform4uiv(this.addr,e)}function hp(s,e,t){let n=this.cache,i=e.length,r=Qo(t,i);Ot(n,r)||(s.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||dd,r[o])}function dp(s,e,t){let n=this.cache,i=e.length,r=Qo(t,i);Ot(n,r)||(s.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||fd,r[o])}function up(s,e,t){let n=this.cache,i=e.length,r=Qo(t,i);Ot(n,r)||(s.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||md,r[o])}function pp(s,e,t){let n=this.cache,i=e.length,r=Qo(t,i);Ot(n,r)||(s.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||pd,r[o])}var hl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return Pu;case 35664:return Hu;case 35665:return Lu;case 35666:return Iu;case 35674:return Du;case 35675:return Nu;case 35676:return Uu;case 5124:case 35670:return Bu;case 35667:case 35671:return Gu;case 35668:case 35672:return ku;case 35669:case 35673:return Ou;case 5125:return Fu;case 36294:return zu;case 36295:return Vu;case 36296:return Wu;case 35678:case 36198:case 36298:case 36306:case 35682:return $u;case 35679:case 36299:case 36307:return Xu;case 35680:case 36300:case 36308:case 36293:return ju;case 36289:case 36303:case 36311:case 36292:return qu}})(t.type)}},dl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return Yu;case 35664:return Zu;case 35665:return Ju;case 35666:return Ku;case 35674:return Qu;case 35675:return ep;case 35676:return tp;case 5124:case 35670:return np;case 35667:case 35671:return ip;case 35668:case 35672:return sp;case 35669:case 35673:return rp;case 5125:return op;case 36294:return ap;case 36295:return lp;case 36296:return cp;case 35678:case 36198:case 36298:case 36306:case 35682:return hp;case 35679:case 36299:case 36307:return dp;case 35680:case 36300:case 36308:case 36293:return up;case 36289:case 36303:case 36311:case 36292:return pp}})(t.type)}},ul=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let l=i[r];l.setValue(e,t[l.id],n)}}},Fa=/(\w+)(\])?(\[|\.)?/g;function Eh(s,e){s.seq.push(e),s.map[e.id]=e}function fp(s,e,t){let n=s.name,i=n.length;for(Fa.lastIndex=0;;){let r=Fa.exec(n),o=Fa.lastIndex,l=r[1],h=r[2]==="]",a=r[3];if(h&&(l|=0),a===void 0||a==="["&&o+2===i){Eh(t,a===void 0?new hl(l,s,e):new dl(l,s,e));break}{let c=t.map[l];c===void 0&&(c=new ul(l),Eh(t,c)),t=c}}}var Ts=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i);fp(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let l=t[r],h=n[l.id];h.needsUpdate!==!1&&l.setValue(e,h.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function vh(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var mp=37297,gp=0;function xh(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+(function(l,h){let a=l.split(`
`),c=[],d=Math.max(h-6,0),u=Math.min(h+6,a.length);for(let p=d;p<u;p++){let m=p+1;c.push(`${m===h?">":" "} ${m}: ${a[p]}`)}return c.join(`
`)})(s.getShaderSource(e),o)}return i}function yp(s,e){let t=(function(n){let i=mt.getPrimaries(mt.workingColorSpace),r=mt.getPrimaries(n),o;switch(i===r?o="":i===Eo&&r===yo?o="LinearDisplayP3ToLinearSRGB":i===yo&&r===Eo&&(o="LinearSRGBToLinearDisplayP3"),n){case ni:case Ko:return[o,"LinearTransferOETF"];case Tt:case tc:return[o,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[o,"LinearTransferOETF"]}})(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Ep(s,e){let t;switch(e){case Wd:t="Linear";break;case $d:t="Reinhard";break;case Xd:t="OptimizedCineon";break;case Ql:t="ACESFilmic";break;case qd:t="AgX";break;case jd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function gs(s){return s!==""}function _h(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vp=/^[ \t]*#include +<([\w\d./]+)>/gm;function pl(s){return s.replace(vp,_p)}var xp=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function _p(s,e){let t=Je[e];if(t===void 0){let n=xp.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return pl(t)}var Mp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wh(s){return s.replace(Mp,wp)}function wp(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bh(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function bp(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,h=(function(_){let P="SHADOWMAP_TYPE_BASIC";return _.shadowMapType===Zo?P="SHADOWMAP_TYPE_PCF":_.shadowMapType===Kl?P="SHADOWMAP_TYPE_PCF_SOFT":_.shadowMapType===ei&&(P="SHADOWMAP_TYPE_VSM"),P})(t),a=(function(_){let P="ENVMAP_TYPE_CUBE";if(_.envMap)switch(_.envMapMode){case Ss:case Rs:P="ENVMAP_TYPE_CUBE";break;case Jo:P="ENVMAP_TYPE_CUBE_UV"}return P})(t),c=(function(_){let P="ENVMAP_MODE_REFLECTION";return _.envMap&&_.envMapMode===Rs&&(P="ENVMAP_MODE_REFRACTION"),P})(t),d=(function(_){let P="ENVMAP_BLENDING_NONE";if(_.envMap)switch(_.combine){case Zh:P="ENVMAP_BLENDING_MULTIPLY";break;case zd:P="ENVMAP_BLENDING_MIX";break;case Vd:P="ENVMAP_BLENDING_ADD"}return P})(t),u=(function(_){let P=_.envMapCubeUVHeight;if(P===null)return null;let L=Math.log2(P)-2,G=1/P;return{texelWidth:1/(3*Math.max(Math.pow(2,L),112)),texelHeight:G,maxMip:L}})(t),p=t.isWebGL2?"":(function(_){return[_.extensionDerivatives||_.envMapCubeUVHeight||_.bumpMap||_.normalMapTangentSpace||_.clearcoatNormalMap||_.flatShading||_.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(_.extensionFragDepth||_.logarithmicDepthBuffer)&&_.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",_.extensionDrawBuffers&&_.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(_.extensionShaderTextureLOD||_.envMap||_.transmission)&&_.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(gs).join(`
`)})(t),m=(function(_){return[_.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(gs).join(`
`)})(t),g=(function(_){let P=[];for(let L in _){let G=_[L];G!==!1&&P.push("#define "+L+" "+G)}return P.join(`
`)})(r),f=i.createProgram(),x,y,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(gs).join(`
`),x.length>0&&(x+=`
`),y=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(gs).join(`
`),y.length>0&&(y+=`
`)):(x=[bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gs).join(`
`),y=[p,bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+a:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mi?"#define TONE_MAPPING":"",t.toneMapping!==mi?Je.tonemapping_pars_fragment:"",t.toneMapping!==mi?Ep("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,yp("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gs).join(`
`)),o=pl(o),o=_h(o,t),o=Mh(o,t),l=pl(l),l=_h(l,t),l=Mh(l,t),o=wh(o),l=wh(l),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let b=v+x+o,M=v+y+l,E=vh(i,i.VERTEX_SHADER,b),T=vh(i,i.FRAGMENT_SHADER,M);function A(_){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(f).trim(),L=i.getShaderInfoLog(E).trim(),G=i.getShaderInfoLog(T).trim(),X=!0,B=!0;if(i.getProgramParameter(f,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,f,E,T);else{let O=xh(i,E,"vertex"),k=xh(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(f,i.VALIDATE_STATUS)+`

Program Info Log: `+P+`
`+O+`
`+k)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):L!==""&&G!==""||(B=!1);B&&(_.diagnostics={runnable:X,programLog:P,vertexShader:{log:L,prefix:x},fragmentShader:{log:G,prefix:y}})}i.deleteShader(E),i.deleteShader(T),C=new Ts(i,f),S=(function(P,L){let G={},X=P.getProgramParameter(L,P.ACTIVE_ATTRIBUTES);for(let B=0;B<X;B++){let O=P.getActiveAttrib(L,B),k=O.name,z=1;O.type===P.FLOAT_MAT2&&(z=2),O.type===P.FLOAT_MAT3&&(z=3),O.type===P.FLOAT_MAT4&&(z=4),G[k]={type:O.type,location:P.getAttribLocation(L,k),locationSize:z}}return G})(i,f)}let C,S;i.attachShader(f,E),i.attachShader(f,T),t.index0AttributeName!==void 0?i.bindAttribLocation(f,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(f,0,"position"),i.linkProgram(f),this.getUniforms=function(){return C===void 0&&A(this),C},this.getAttributes=function(){return S===void 0&&A(this),S};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=i.getProgramParameter(f,mp)),H},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gp++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=E,this.fragmentShader=T,this}var Tp=0,fl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ml(e),t.set(e,n)),n}},ml=class{constructor(e){this.id=Tp++,this.code=e,this.usedTimes=0}};function Sp(s,e,t,n,i,r,o){let l=new mr,h=new fl,a=[],c=i.isWebGL2,d=i.logarithmicDepthBuffer,u=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return f===0?"uv":`uv${f}`}return{getParameters:function(f,x,y,v,b){let M=v.fog,E=b.geometry,T=f.isMeshStandardMaterial?v.environment:null,A=(f.isMeshStandardMaterial?t:e).get(f.envMap||T),C=A&&A.mapping===Jo?A.image.height:null,S=m[f.type];f.precision!==null&&(p=i.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let H=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,_=H!==void 0?H.length:0,P,L,G,X,B=0;if(E.morphAttributes.position!==void 0&&(B=1),E.morphAttributes.normal!==void 0&&(B=2),E.morphAttributes.color!==void 0&&(B=3),S){let gt=Bn[S];P=gt.vertexShader,L=gt.fragmentShader}else P=f.vertexShader,L=f.fragmentShader,h.update(f),G=h.getVertexShaderID(f),X=h.getFragmentShaderID(f);let O=s.getRenderTarget(),k=b.isInstancedMesh===!0,z=b.isBatchedMesh===!0,$=!!f.map,de=!!f.matcap,I=!!A,U=!!f.aoMap,j=!!f.lightMap,le=!!f.bumpMap,W=!!f.normalMap,ce=!!f.displacementMap,Y=!!f.emissiveMap,Z=!!f.metalnessMap,se=!!f.roughnessMap,me=f.anisotropy>0,oe=f.clearcoat>0,D=f.iridescence>0,pe=f.sheen>0,ne=f.transmission>0,re=me&&!!f.anisotropyMap,ge=oe&&!!f.clearcoatMap,Se=oe&&!!f.clearcoatNormalMap,Ae=oe&&!!f.clearcoatRoughnessMap,Ie=D&&!!f.iridescenceMap,Xe=D&&!!f.iridescenceThicknessMap,Ne=pe&&!!f.sheenColorMap,Q=pe&&!!f.sheenRoughnessMap,xe=!!f.specularMap,De=!!f.specularColorMap,ye=!!f.specularIntensityMap,Me=ne&&!!f.transmissionMap,be=ne&&!!f.thicknessMap,_t=!!f.gradientMap,ut=!!f.alphaMap,q=f.alphaTest>0,Ce=!!f.alphaHash,Oe=!!f.extensions,We=!!E.attributes.uv1,ae=!!E.attributes.uv2,rt=!!E.attributes.uv3,at=mi;return f.toneMapped&&(O!==null&&O.isXRRenderTarget!==!0||(at=s.toneMapping)),{isWebGL2:c,shaderID:S,shaderType:f.type,shaderName:f.name,vertexShader:P,fragmentShader:L,defines:f.defines,customVertexShaderID:G,customFragmentShaderID:X,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:z,instancing:k,instancingColor:k&&b.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:O===null?s.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ni,map:$,matcap:de,envMap:I,envMapMode:I&&A.mapping,envMapCubeUVHeight:C,aoMap:U,lightMap:j,bumpMap:le,normalMap:W,displacementMap:u&&ce,emissiveMap:Y,normalMapObjectSpace:W&&f.normalMapType===1,normalMapTangentSpace:W&&f.normalMapType===0,metalnessMap:Z,roughnessMap:se,anisotropy:me,anisotropyMap:re,clearcoat:oe,clearcoatMap:ge,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ae,iridescence:D,iridescenceMap:Ie,iridescenceThicknessMap:Xe,sheen:pe,sheenColorMap:Ne,sheenRoughnessMap:Q,specularMap:xe,specularColorMap:De,specularIntensityMap:ye,transmission:ne,transmissionMap:Me,thicknessMap:be,gradientMap:_t,opaque:f.transparent===!1&&f.blending===1,alphaMap:ut,alphaTest:q,alphaHash:Ce,combine:f.combine,mapUv:$&&g(f.map.channel),aoMapUv:U&&g(f.aoMap.channel),lightMapUv:j&&g(f.lightMap.channel),bumpMapUv:le&&g(f.bumpMap.channel),normalMapUv:W&&g(f.normalMap.channel),displacementMapUv:ce&&g(f.displacementMap.channel),emissiveMapUv:Y&&g(f.emissiveMap.channel),metalnessMapUv:Z&&g(f.metalnessMap.channel),roughnessMapUv:se&&g(f.roughnessMap.channel),anisotropyMapUv:re&&g(f.anisotropyMap.channel),clearcoatMapUv:ge&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:Se&&g(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&g(f.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:Xe&&g(f.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:Q&&g(f.sheenRoughnessMap.channel),specularMapUv:xe&&g(f.specularMap.channel),specularColorMapUv:De&&g(f.specularColorMap.channel),specularIntensityMapUv:ye&&g(f.specularIntensityMap.channel),transmissionMapUv:Me&&g(f.transmissionMap.channel),thicknessMapUv:be&&g(f.thicknessMap.channel),alphaMapUv:ut&&g(f.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(W||me),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,vertexUv1s:We,vertexUv2s:ae,vertexUv3s:rt,pointsUvs:b.isPoints===!0&&!!E.attributes.uv&&($||ut),fog:!!M,useFog:f.fog===!0,fogExp2:M&&M.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:b.isSkinnedMesh===!0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:_,morphTextureStride:B,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:f.dithering,shadowMapEnabled:s.shadowMap.enabled&&y.length>0,shadowMapType:s.shadowMap.type,toneMapping:at,useLegacyLights:s._useLegacyLights,decodeVideoTexture:$&&f.map.isVideoTexture===!0&&mt.getTransfer(f.map.colorSpace)===Et,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===2,flipSided:f.side===sn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionDerivatives:Oe&&f.extensions.derivatives===!0,extensionFragDepth:Oe&&f.extensions.fragDepth===!0,extensionDrawBuffers:Oe&&f.extensions.drawBuffers===!0,extensionShaderTextureLOD:Oe&&f.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Oe&&f.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:c||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:c||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:c||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()}},getProgramCacheKey:function(f){let x=[];if(f.shaderID?x.push(f.shaderID):(x.push(f.customVertexShaderID),x.push(f.customFragmentShaderID)),f.defines!==void 0)for(let y in f.defines)x.push(y),x.push(f.defines[y]);return f.isRawShaderMaterial===!1&&((function(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)})(x,f),(function(y,v){l.disableAll(),v.isWebGL2&&l.enable(0),v.supportsVertexTextures&&l.enable(1),v.instancing&&l.enable(2),v.instancingColor&&l.enable(3),v.matcap&&l.enable(4),v.envMap&&l.enable(5),v.normalMapObjectSpace&&l.enable(6),v.normalMapTangentSpace&&l.enable(7),v.clearcoat&&l.enable(8),v.iridescence&&l.enable(9),v.alphaTest&&l.enable(10),v.vertexColors&&l.enable(11),v.vertexAlphas&&l.enable(12),v.vertexUv1s&&l.enable(13),v.vertexUv2s&&l.enable(14),v.vertexUv3s&&l.enable(15),v.vertexTangents&&l.enable(16),v.anisotropy&&l.enable(17),v.alphaHash&&l.enable(18),v.batching&&l.enable(19),y.push(l.mask),l.disableAll(),v.fog&&l.enable(0),v.useFog&&l.enable(1),v.flatShading&&l.enable(2),v.logarithmicDepthBuffer&&l.enable(3),v.skinning&&l.enable(4),v.morphTargets&&l.enable(5),v.morphNormals&&l.enable(6),v.morphColors&&l.enable(7),v.premultipliedAlpha&&l.enable(8),v.shadowMapEnabled&&l.enable(9),v.useLegacyLights&&l.enable(10),v.doubleSided&&l.enable(11),v.flipSided&&l.enable(12),v.useDepthPacking&&l.enable(13),v.dithering&&l.enable(14),v.transmission&&l.enable(15),v.sheen&&l.enable(16),v.opaque&&l.enable(17),v.pointsUvs&&l.enable(18),v.decodeVideoTexture&&l.enable(19),y.push(l.mask)})(x,f),x.push(s.outputColorSpace)),x.push(f.customProgramCacheKey),x.join()},getUniforms:function(f){let x=m[f.type],y;if(x){let v=Bn[x];y=du.clone(v.uniforms)}else y=f.uniforms;return y},acquireProgram:function(f,x){let y;for(let v=0,b=a.length;v<b;v++){let M=a[v];if(M.cacheKey===x){y=M,++y.usedTimes;break}}return y===void 0&&(y=new bp(s,x,f,r),a.push(y)),y},releaseProgram:function(f){if(--f.usedTimes==0){let x=a.indexOf(f);a[x]=a[a.length-1],a.pop(),f.destroy()}},releaseShaderCache:function(f){h.remove(f)},programs:a,dispose:function(){h.dispose()}}}function Rp(){let s=new WeakMap;return{get:function(e){let t=s.get(e);return t===void 0&&(t={},s.set(e,t)),t},remove:function(e){s.delete(e)},update:function(e,t,n){s.get(e)[t]=n},dispose:function(){s=new WeakMap}}}function Ap(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Th(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Sh(){let s=[],e=0,t=[],n=[],i=[];function r(o,l,h,a,c,d){let u=s[e];return u===void 0?(u={id:o.id,object:o,geometry:l,material:h,groupOrder:a,renderOrder:o.renderOrder,z:c,group:d},s[e]=u):(u.id=o.id,u.object=o,u.geometry=l,u.material=h,u.groupOrder=a,u.renderOrder=o.renderOrder,u.z=c,u.group=d),e++,u}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(o,l,h,a,c,d){let u=r(o,l,h,a,c,d);h.transmission>0?n.push(u):h.transparent===!0?i.push(u):t.push(u)},unshift:function(o,l,h,a,c,d){let u=r(o,l,h,a,c,d);h.transmission>0?n.unshift(u):h.transparent===!0?i.unshift(u):t.unshift(u)},finish:function(){for(let o=e,l=s.length;o<l;o++){let h=s[o];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}},sort:function(o,l){t.length>1&&t.sort(o||Ap),n.length>1&&n.sort(l||Th),i.length>1&&i.sort(l||Th)}}}function Cp(){let s=new WeakMap;return{get:function(e,t){let n=s.get(e),i;return n===void 0?(i=new Sh,s.set(e,[i])):t>=n.length?(i=new Sh,n.push(i)):i=n[t],i},dispose:function(){s=new WeakMap}}}function Pp(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Te};break;case"SpotLight":t={position:new N,direction:new N,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new N,halfWidth:new N,halfHeight:new N}}return s[e.id]=t,t}}}var Hp=0;function Lp(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Ip(s,e){let t=new Pp,n=(function(){let h={};return{get:function(a){if(h[a.id]!==void 0)return h[a.id];let c;switch(a.type){case"DirectionalLight":case"SpotLight":c={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":c={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3}}return h[a.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new N);let r=new N,o=new Qe,l=new Qe;return{setup:function(h,a){let c=0,d=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,m=0,g=0,f=0,x=0,y=0,v=0,b=0,M=0,E=0,T=0;h.sort(Lp);let A=a===!0?Math.PI:1;for(let S=0,H=h.length;S<H;S++){let _=h[S],P=_.color,L=_.intensity,G=_.distance,X=_.shadow&&_.shadow.map?_.shadow.map.texture:null;if(_.isAmbientLight)c+=P.r*L*A,d+=P.g*L*A,u+=P.b*L*A;else if(_.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(_.sh.coefficients[B],L);T++}else if(_.isDirectionalLight){let B=t.get(_);if(B.color.copy(_.color).multiplyScalar(_.intensity*A),_.castShadow){let O=_.shadow,k=n.get(_);k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,i.directionalShadow[p]=k,i.directionalShadowMap[p]=X,i.directionalShadowMatrix[p]=_.shadow.matrix,y++}i.directional[p]=B,p++}else if(_.isSpotLight){let B=t.get(_);B.position.setFromMatrixPosition(_.matrixWorld),B.color.copy(P).multiplyScalar(L*A),B.distance=G,B.coneCos=Math.cos(_.angle),B.penumbraCos=Math.cos(_.angle*(1-_.penumbra)),B.decay=_.decay,i.spot[g]=B;let O=_.shadow;if(_.map&&(i.spotLightMap[M]=_.map,M++,O.updateMatrices(_),_.castShadow&&E++),i.spotLightMatrix[g]=O.matrix,_.castShadow){let k=n.get(_);k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,i.spotShadow[g]=k,i.spotShadowMap[g]=X,b++}g++}else if(_.isRectAreaLight){let B=t.get(_);B.color.copy(P).multiplyScalar(L),B.halfWidth.set(.5*_.width,0,0),B.halfHeight.set(0,.5*_.height,0),i.rectArea[f]=B,f++}else if(_.isPointLight){let B=t.get(_);if(B.color.copy(_.color).multiplyScalar(_.intensity*A),B.distance=_.distance,B.decay=_.decay,_.castShadow){let O=_.shadow,k=n.get(_);k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,k.shadowCameraNear=O.camera.near,k.shadowCameraFar=O.camera.far,i.pointShadow[m]=k,i.pointShadowMap[m]=X,i.pointShadowMatrix[m]=_.shadow.matrix,v++}i.point[m]=B,m++}else if(_.isHemisphereLight){let B=t.get(_);B.skyColor.copy(_.color).multiplyScalar(L*A),B.groundColor.copy(_.groundColor).multiplyScalar(L*A),i.hemi[x]=B,x++}}f>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;C.directionalLength===p&&C.pointLength===m&&C.spotLength===g&&C.rectAreaLength===f&&C.hemiLength===x&&C.numDirectionalShadows===y&&C.numPointShadows===v&&C.numSpotShadows===b&&C.numSpotMaps===M&&C.numLightProbes===T||(i.directional.length=p,i.spot.length=g,i.rectArea.length=f,i.point.length=m,i.hemi.length=x,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=b+M-E,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=T,C.directionalLength=p,C.pointLength=m,C.spotLength=g,C.rectAreaLength=f,C.hemiLength=x,C.numDirectionalShadows=y,C.numPointShadows=v,C.numSpotShadows=b,C.numSpotMaps=M,C.numLightProbes=T,i.version=Hp++)},setupView:function(h,a){let c=0,d=0,u=0,p=0,m=0,g=a.matrixWorldInverse;for(let f=0,x=h.length;f<x;f++){let y=h[f];if(y.isDirectionalLight){let v=i.directional[c];v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),c++}else if(y.isSpotLight){let v=i.spot[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),u++}else if(y.isRectAreaLight){let v=i.rectArea[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),l.identity(),o.copy(y.matrixWorld),o.premultiply(g),l.extractRotation(o),v.halfWidth.set(.5*y.width,0,0),v.halfHeight.set(0,.5*y.height,0),v.halfWidth.applyMatrix4(l),v.halfHeight.applyMatrix4(l),p++}else if(y.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let v=i.hemi[m];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),m++}}},state:i}}function Rh(s,e){let t=new Ip(s,e),n=[],i=[];return{init:function(){n.length=0,i.length=0},state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:function(r){t.setup(n,r)},setupLightsView:function(r){t.setupView(n,r)},pushLight:function(r){n.push(r)},pushShadow:function(r){i.push(r)}}}function Dp(s,e){let t=new WeakMap;return{get:function(n,i=0){let r=t.get(n),o;return r===void 0?(o=new Rh(s,e),t.set(n,[o])):i>=r.length?(o=new Rh(s,e),r.push(o)):o=r[i],o},dispose:function(){t=new WeakMap}}}var gl=class extends Hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yl=class extends Hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Np(s,e,t){let n=new Hs,i=new ve,r=new ve,o=new yt,l=new gl({depthPacking:3201}),h=new yl,a={},c=t.maxTextureSize,d={[yi]:sn,[sn]:yi,2:2},u=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new lt;m.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new w(m,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zo;let x=this.type;function y(E,T){let A=e.update(g);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ii(i.x,i.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(T,null,A,u,g,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(T,null,A,p,g,null)}function v(E,T,A,C){let S=null,H=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(H!==void 0)S=H;else if(S=A.isPointLight===!0?h:l,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let _=S.uuid,P=T.uuid,L=a[_];L===void 0&&(L={},a[_]=L);let G=L[P];G===void 0&&(G=S.clone(),L[P]=G,T.addEventListener("dispose",M)),S=G}return S.visible=T.visible,S.wireframe=T.wireframe,S.side=C===ei?T.shadowSide!==null?T.shadowSide:T.side:T.shadowSide!==null?T.shadowSide:d[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0&&(s.properties.get(S).light=A),S}function b(E,T,A,C,S){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===ei)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let _=e.update(E),P=E.material;if(Array.isArray(P)){let L=_.groups;for(let G=0,X=L.length;G<X;G++){let B=L[G],O=P[B.materialIndex];if(O&&O.visible){let k=v(E,O,C,S);E.onBeforeShadow(s,E,T,A,_,k,B),s.renderBufferDirect(A,null,_,k,E,B),E.onAfterShadow(s,E,T,A,_,k,B)}}}else if(P.visible){let L=v(E,P,C,S);E.onBeforeShadow(s,E,T,A,_,L,null),s.renderBufferDirect(A,null,_,L,E,null),E.onAfterShadow(s,E,T,A,_,L,null)}}let H=E.children;for(let _=0,P=H.length;_<P;_++)b(H[_],T,A,C,S)}function M(E){E.target.removeEventListener("dispose",M);for(let T in a){let A=a[T],C=E.target.uuid;C in A&&(A[C].dispose(),delete A[C])}}this.render=function(E,T,A){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;let C=s.getRenderTarget(),S=s.getActiveCubeFace(),H=s.getActiveMipmapLevel(),_=s.state;_.setBlending(0),_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let P=x!==ei&&this.type===ei,L=x===ei&&this.type!==ei;for(let G=0,X=E.length;G<X;G++){let B=E[G],O=B.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let k=O.getFrameExtents();if(i.multiply(k),r.copy(O.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(r.x=Math.floor(c/k.x),i.x=r.x*k.x,O.mapSize.x=r.x),i.y>c&&(r.y=Math.floor(c/k.y),i.y=r.y*k.y,O.mapSize.y=r.y)),O.map===null||P===!0||L===!0){let $=this.type!==ei?{minFilter:tn,magFilter:tn}:{};O.map!==null&&O.map.dispose(),O.map=new ii(i.x,i.y,$),O.map.texture.name=B.name+".shadowMap",O.camera.updateProjectionMatrix()}s.setRenderTarget(O.map),s.clear();let z=O.getViewportCount();for(let $=0;$<z;$++){let de=O.getViewport($);o.set(r.x*de.x,r.y*de.y,r.x*de.z,r.y*de.w),_.viewport(o),O.updateMatrices(B,$),n=O.getFrustum(),b(T,A,O.camera,B,this.type)}O.isPointLightShadow!==!0&&this.type===ei&&y(O,A),O.needsUpdate=!1}x=this.type,f.needsUpdate=!1,s.setRenderTarget(C,S,H)}}function Up(s,e,t){let n=t.isWebGL2,i=new function(){let D=!1,pe=new yt,ne=null,re=new yt(0,0,0,0);return{setMask:function(ge){ne===ge||D||(s.colorMask(ge,ge,ge,ge),ne=ge)},setLocked:function(ge){D=ge},setClear:function(ge,Se,Ae,Ie,Xe){Xe===!0&&(ge*=Ie,Se*=Ie,Ae*=Ie),pe.set(ge,Se,Ae,Ie),re.equals(pe)===!1&&(s.clearColor(ge,Se,Ae,Ie),re.copy(pe))},reset:function(){D=!1,ne=null,re.set(-1,0,0,0)}}},r=new function(){let D=!1,pe=null,ne=null,re=null;return{setTest:function(ge){ge?le(s.DEPTH_TEST):W(s.DEPTH_TEST)},setMask:function(ge){pe===ge||D||(s.depthMask(ge),pe=ge)},setFunc:function(ge){if(ne!==ge){switch(ge){case 0:s.depthFunc(s.NEVER);break;case 1:s.depthFunc(s.ALWAYS);break;case 2:s.depthFunc(s.LESS);break;case 3:default:s.depthFunc(s.LEQUAL);break;case 4:s.depthFunc(s.EQUAL);break;case 5:s.depthFunc(s.GEQUAL);break;case 6:s.depthFunc(s.GREATER);break;case 7:s.depthFunc(s.NOTEQUAL)}ne=ge}},setLocked:function(ge){D=ge},setClear:function(ge){re!==ge&&(s.clearDepth(ge),re=ge)},reset:function(){D=!1,pe=null,ne=null,re=null}}},o=new function(){let D=!1,pe=null,ne=null,re=null,ge=null,Se=null,Ae=null,Ie=null,Xe=null;return{setTest:function(Ne){D||(Ne?le(s.STENCIL_TEST):W(s.STENCIL_TEST))},setMask:function(Ne){pe===Ne||D||(s.stencilMask(Ne),pe=Ne)},setFunc:function(Ne,Q,xe){ne===Ne&&re===Q&&ge===xe||(s.stencilFunc(Ne,Q,xe),ne=Ne,re=Q,ge=xe)},setOp:function(Ne,Q,xe){Se===Ne&&Ae===Q&&Ie===xe||(s.stencilOp(Ne,Q,xe),Se=Ne,Ae=Q,Ie=xe)},setLocked:function(Ne){D=Ne},setClear:function(Ne){Xe!==Ne&&(s.clearStencil(Ne),Xe=Ne)},reset:function(){D=!1,pe=null,ne=null,re=null,ge=null,Se=null,Ae=null,Ie=null,Xe=null}}},l=new WeakMap,h=new WeakMap,a={},c={},d=new WeakMap,u=[],p=null,m=!1,g=null,f=null,x=null,y=null,v=null,b=null,M=null,E=new Te(0,0,0),T=0,A=!1,C=null,S=null,H=null,_=null,P=null,L=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,X=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(B)[1]),G=X>=1):B.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),G=X>=2);let O=null,k={},z=s.getParameter(s.SCISSOR_BOX),$=s.getParameter(s.VIEWPORT),de=new yt().fromArray(z),I=new yt().fromArray($);function U(D,pe,ne,re){let ge=new Uint8Array(4),Se=s.createTexture();s.bindTexture(D,Se),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ae=0;Ae<ne;Ae++)!n||D!==s.TEXTURE_3D&&D!==s.TEXTURE_2D_ARRAY?s.texImage2D(pe+Ae,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ge):s.texImage3D(pe,0,s.RGBA,1,1,re,0,s.RGBA,s.UNSIGNED_BYTE,ge);return Se}let j={};function le(D){a[D]!==!0&&(s.enable(D),a[D]=!0)}function W(D){a[D]!==!1&&(s.disable(D),a[D]=!1)}j[s.TEXTURE_2D]=U(s.TEXTURE_2D,s.TEXTURE_2D,1),j[s.TEXTURE_CUBE_MAP]=U(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(j[s.TEXTURE_2D_ARRAY]=U(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),j[s.TEXTURE_3D]=U(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),i.setClear(0,0,0,1),r.setClear(1),o.setClear(0),le(s.DEPTH_TEST),r.setFunc(3),se(!1),me(1),le(s.CULL_FACE),Z(0);let ce={[Ui]:s.FUNC_ADD,101:s.FUNC_SUBTRACT,102:s.FUNC_REVERSE_SUBTRACT};if(n)ce[103]=s.MIN,ce[104]=s.MAX;else{let D=e.get("EXT_blend_minmax");D!==null&&(ce[103]=D.MIN_EXT,ce[104]=D.MAX_EXT)}let Y={200:s.ZERO,201:s.ONE,202:s.SRC_COLOR,[Ja]:s.SRC_ALPHA,210:s.SRC_ALPHA_SATURATE,208:s.DST_COLOR,206:s.DST_ALPHA,203:s.ONE_MINUS_SRC_COLOR,[Ka]:s.ONE_MINUS_SRC_ALPHA,209:s.ONE_MINUS_DST_COLOR,207:s.ONE_MINUS_DST_ALPHA,211:s.CONSTANT_COLOR,212:s.ONE_MINUS_CONSTANT_COLOR,213:s.CONSTANT_ALPHA,214:s.ONE_MINUS_CONSTANT_ALPHA};function Z(D,pe,ne,re,ge,Se,Ae,Ie,Xe,Ne){if(D!==0){if(m===!1&&(le(s.BLEND),m=!0),D===5)ge=ge||pe,Se=Se||ne,Ae=Ae||re,pe===f&&ge===v||(s.blendEquationSeparate(ce[pe],ce[ge]),f=pe,v=ge),ne===x&&re===y&&Se===b&&Ae===M||(s.blendFuncSeparate(Y[ne],Y[re],Y[Se],Y[Ae]),x=ne,y=re,b=Se,M=Ae),Ie.equals(E)!==!1&&Xe===T||(s.blendColor(Ie.r,Ie.g,Ie.b,Xe),E.copy(Ie),T=Xe),g=D,A=!1;else if(D!==g||Ne!==A){if(f===Ui&&v===Ui||(s.blendEquation(s.FUNC_ADD),f=Ui,v=Ui),Ne)switch(D){case 1:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.ONE,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D)}else switch(D){case 1:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D)}x=null,y=null,b=null,M=null,E.set(0,0,0),T=0,g=D,A=Ne}}else m===!0&&(W(s.BLEND),m=!1)}function se(D){C!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),C=D)}function me(D){D!==0?(le(s.CULL_FACE),D!==S&&(D===1?s.cullFace(s.BACK):D===2?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):W(s.CULL_FACE),S=D}function oe(D,pe,ne){D?(le(s.POLYGON_OFFSET_FILL),_===pe&&P===ne||(s.polygonOffset(pe,ne),_=pe,P=ne)):W(s.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:r,stencil:o},enable:le,disable:W,bindFramebuffer:function(D,pe){return c[D]!==pe&&(s.bindFramebuffer(D,pe),c[D]=pe,n&&(D===s.DRAW_FRAMEBUFFER&&(c[s.FRAMEBUFFER]=pe),D===s.FRAMEBUFFER&&(c[s.DRAW_FRAMEBUFFER]=pe)),!0)},drawBuffers:function(D,pe){let ne=u,re=!1;if(D)if(ne=d.get(pe),ne===void 0&&(ne=[],d.set(pe,ne)),D.isWebGLMultipleRenderTargets){let ge=D.texture;if(ne.length!==ge.length||ne[0]!==s.COLOR_ATTACHMENT0){for(let Se=0,Ae=ge.length;Se<Ae;Se++)ne[Se]=s.COLOR_ATTACHMENT0+Se;ne.length=ge.length,re=!0}}else ne[0]!==s.COLOR_ATTACHMENT0&&(ne[0]=s.COLOR_ATTACHMENT0,re=!0);else ne[0]!==s.BACK&&(ne[0]=s.BACK,re=!0);re&&(t.isWebGL2?s.drawBuffers(ne):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ne))},useProgram:function(D){return p!==D&&(s.useProgram(D),p=D,!0)},setBlending:Z,setMaterial:function(D,pe){D.side===2?W(s.CULL_FACE):le(s.CULL_FACE);let ne=D.side===sn;pe&&(ne=!ne),se(ne),D.blending===1&&D.transparent===!1?Z(0):Z(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),i.setMask(D.colorWrite);let re=D.stencilWrite;o.setTest(re),re&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),oe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?le(s.SAMPLE_ALPHA_TO_COVERAGE):W(s.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:se,setCullFace:me,setLineWidth:function(D){D!==H&&(G&&s.lineWidth(D),H=D)},setPolygonOffset:oe,setScissorTest:function(D){D?le(s.SCISSOR_TEST):W(s.SCISSOR_TEST)},activeTexture:function(D){D===void 0&&(D=s.TEXTURE0+L-1),O!==D&&(s.activeTexture(D),O=D)},bindTexture:function(D,pe,ne){ne===void 0&&(ne=O===null?s.TEXTURE0+L-1:O);let re=k[ne];re===void 0&&(re={type:void 0,texture:void 0},k[ne]=re),re.type===D&&re.texture===pe||(O!==ne&&(s.activeTexture(ne),O=ne),s.bindTexture(D,pe||j[D]),re.type=D,re.texture=pe)},unbindTexture:function(){let D=k[O];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)},compressedTexImage2D:function(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},compressedTexImage3D:function(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},texImage2D:function(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},texImage3D:function(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},updateUBOMapping:function(D,pe){let ne=h.get(pe);ne===void 0&&(ne=new WeakMap,h.set(pe,ne));let re=ne.get(D);re===void 0&&(re=s.getUniformBlockIndex(pe,D.name),ne.set(D,re))},uniformBlockBinding:function(D,pe){let ne=h.get(pe).get(D);l.get(pe)!==ne&&(s.uniformBlockBinding(pe,ne,D.__bindingPointIndex),l.set(pe,ne))},texStorage2D:function(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},texStorage3D:function(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},texSubImage2D:function(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},texSubImage3D:function(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},compressedTexSubImage2D:function(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},compressedTexSubImage3D:function(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},scissor:function(D){de.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),de.copy(D))},viewport:function(D){I.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),I.copy(D))},reset:function(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),a={},O=null,k={},c={},d=new WeakMap,u=[],p=null,m=!1,g=null,f=null,x=null,y=null,v=null,b=null,M=null,E=new Te(0,0,0),T=0,A=!1,C=null,S=null,H=null,_=null,P=null,de.set(0,0,s.canvas.width,s.canvas.height),I.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),o.reset()}}}function Bp(s,e,t,n,i,r,o){let l=i.isWebGL2,h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,U){return p?new OffscreenCanvas(I,U):_o("canvas")}function g(I,U,j,le){let W=1;if((I.width>le||I.height>le)&&(W=le/Math.max(I.width,I.height)),W<1||U===!0){if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap){let ce=U?xo:Math.floor,Y=ce(W*I.width),Z=ce(W*I.height);d===void 0&&(d=m(Y,Z));let se=j?m(Y,Z):d;return se.width=Y,se.height=Z,se.getContext("2d").drawImage(I,0,0,Y,Z),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+Y+"x"+Z+")."),se}return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),I}return I}function f(I){return rl(I.width)&&rl(I.height)}function x(I,U){return I.generateMipmaps&&U&&I.minFilter!==tn&&I.minFilter!==ln}function y(I){s.generateMipmap(I)}function v(I,U,j,le,W=!1){if(l===!1)return U;if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ce=U;if(U===s.RED&&(j===s.FLOAT&&(ce=s.R32F),j===s.HALF_FLOAT&&(ce=s.R16F),j===s.UNSIGNED_BYTE&&(ce=s.R8)),U===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(ce=s.R8UI),j===s.UNSIGNED_SHORT&&(ce=s.R16UI),j===s.UNSIGNED_INT&&(ce=s.R32UI),j===s.BYTE&&(ce=s.R8I),j===s.SHORT&&(ce=s.R16I),j===s.INT&&(ce=s.R32I)),U===s.RG&&(j===s.FLOAT&&(ce=s.RG32F),j===s.HALF_FLOAT&&(ce=s.RG16F),j===s.UNSIGNED_BYTE&&(ce=s.RG8)),U===s.RGBA){let Y=W?go:mt.getTransfer(le);j===s.FLOAT&&(ce=s.RGBA32F),j===s.HALF_FLOAT&&(ce=s.RGBA16F),j===s.UNSIGNED_BYTE&&(ce=Y===Et?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT_4_4_4_4&&(ce=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(ce=s.RGB5_A1)}return ce!==s.R16F&&ce!==s.R32F&&ce!==s.RG16F&&ce!==s.RG32F&&ce!==s.RGBA16F&&ce!==s.RGBA32F||e.get("EXT_color_buffer_float"),ce}function b(I,U,j){return x(I,j)===!0||I.isFramebufferTexture&&I.minFilter!==tn&&I.minFilter!==ln?Math.log2(Math.max(U.width,U.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?U.mipmaps.length:1}function M(I){return I===tn||I===fc||I===pa?s.NEAREST:s.LINEAR}function E(I){let U=I.target;U.removeEventListener("dispose",E),(function(j){let le=n.get(j);if(le.__webglInit===void 0)return;let W=j.source,ce=u.get(W);if(ce){let Y=ce[le.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&A(j),Object.keys(ce).length===0&&u.delete(W)}n.remove(j)})(U),U.isVideoTexture&&c.delete(U)}function T(I){let U=I.target;U.removeEventListener("dispose",T),(function(j){let le=j.texture,W=n.get(j),ce=n.get(le);if(ce.__webglTexture!==void 0&&(s.deleteTexture(ce.__webglTexture),o.memory.textures--),j.depthTexture&&j.depthTexture.dispose(),j.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(W.__webglFramebuffer[Y]))for(let Z=0;Z<W.__webglFramebuffer[Y].length;Z++)s.deleteFramebuffer(W.__webglFramebuffer[Y][Z]);else s.deleteFramebuffer(W.__webglFramebuffer[Y]);W.__webglDepthbuffer&&s.deleteRenderbuffer(W.__webglDepthbuffer[Y])}else{if(Array.isArray(W.__webglFramebuffer))for(let Y=0;Y<W.__webglFramebuffer.length;Y++)s.deleteFramebuffer(W.__webglFramebuffer[Y]);else s.deleteFramebuffer(W.__webglFramebuffer);if(W.__webglDepthbuffer&&s.deleteRenderbuffer(W.__webglDepthbuffer),W.__webglMultisampledFramebuffer&&s.deleteFramebuffer(W.__webglMultisampledFramebuffer),W.__webglColorRenderbuffer)for(let Y=0;Y<W.__webglColorRenderbuffer.length;Y++)W.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(W.__webglColorRenderbuffer[Y]);W.__webglDepthRenderbuffer&&s.deleteRenderbuffer(W.__webglDepthRenderbuffer)}if(j.isWebGLMultipleRenderTargets)for(let Y=0,Z=le.length;Y<Z;Y++){let se=n.get(le[Y]);se.__webglTexture&&(s.deleteTexture(se.__webglTexture),o.memory.textures--),n.remove(le[Y])}n.remove(le),n.remove(j)})(U)}function A(I){let U=n.get(I);s.deleteTexture(U.__webglTexture);let j=I.source;delete u.get(j)[U.__cacheKey],o.memory.textures--}let C=0;function S(I,U){let j=n.get(I);if(I.isVideoTexture&&(function(le){let W=o.render.frame;c.get(le)!==W&&(c.set(le,W),le.update())})(I),I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){let le=I.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(le.complete!==!1)return void X(j,I,U);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+U)}let H={[Ei]:s.REPEAT,[ti]:s.CLAMP_TO_EDGE,[tl]:s.MIRRORED_REPEAT},_={[tn]:s.NEAREST,[fc]:s.NEAREST_MIPMAP_NEAREST,[pa]:s.NEAREST_MIPMAP_LINEAR,[ln]:s.LINEAR,[Yd]:s.LINEAR_MIPMAP_NEAREST,[po]:s.LINEAR_MIPMAP_LINEAR},P={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function L(I,U,j){if(j?(s.texParameteri(I,s.TEXTURE_WRAP_S,H[U.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,H[U.wrapT]),I!==s.TEXTURE_3D&&I!==s.TEXTURE_2D_ARRAY||s.texParameteri(I,s.TEXTURE_WRAP_R,H[U.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,_[U.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,_[U.minFilter])):(s.texParameteri(I,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(I,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),I!==s.TEXTURE_3D&&I!==s.TEXTURE_2D_ARRAY||s.texParameteri(I,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),U.wrapS===ti&&U.wrapT===ti||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(I,s.TEXTURE_MAG_FILTER,M(U.magFilter)),s.texParameteri(I,s.TEXTURE_MIN_FILTER,M(U.minFilter)),U.minFilter!==tn&&U.minFilter!==ln&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),U.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,P[U.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let le=e.get("EXT_texture_filter_anisotropic");if(U.magFilter===tn||U.minFilter!==pa&&U.minFilter!==po||U.type===pi&&e.has("OES_texture_float_linear")===!1||l===!1&&U.type===pr&&e.has("OES_texture_half_float_linear")===!1)return;(U.anisotropy>1||n.get(U).__currentAnisotropy)&&(s.texParameterf(I,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,i.getMaxAnisotropy())),n.get(U).__currentAnisotropy=U.anisotropy)}}function G(I,U){let j=!1;I.__webglInit===void 0&&(I.__webglInit=!0,U.addEventListener("dispose",E));let le=U.source,W=u.get(le);W===void 0&&(W={},u.set(le,W));let ce=(function(Y){let Z=[];return Z.push(Y.wrapS),Z.push(Y.wrapT),Z.push(Y.wrapR||0),Z.push(Y.magFilter),Z.push(Y.minFilter),Z.push(Y.anisotropy),Z.push(Y.internalFormat),Z.push(Y.format),Z.push(Y.type),Z.push(Y.generateMipmaps),Z.push(Y.premultiplyAlpha),Z.push(Y.flipY),Z.push(Y.unpackAlignment),Z.push(Y.colorSpace),Z.join()})(U);if(ce!==I.__cacheKey){W[ce]===void 0&&(W[ce]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,j=!0),W[ce].usedTimes++;let Y=W[I.__cacheKey];Y!==void 0&&(W[I.__cacheKey].usedTimes--,Y.usedTimes===0&&A(U)),I.__cacheKey=ce,I.__webglTexture=W[ce].texture}return j}function X(I,U,j){let le=s.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(le=s.TEXTURE_2D_ARRAY),U.isData3DTexture&&(le=s.TEXTURE_3D);let W=G(I,U),ce=U.source;t.bindTexture(le,I.__webglTexture,s.TEXTURE0+j);let Y=n.get(ce);if(ce.version!==Y.__version||W===!0){t.activeTexture(s.TEXTURE0+j);let Z=mt.getPrimaries(mt.workingColorSpace),se=U.colorSpace===kn?null:mt.getPrimaries(U.colorSpace),me=U.colorSpace===kn||Z===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,U.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,U.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let oe=(function(Q){return!l&&(Q.wrapS!==ti||Q.wrapT!==ti||Q.minFilter!==tn&&Q.minFilter!==ln)})(U)&&f(U.image)===!1,D=g(U.image,oe,!1,i.maxTextureSize);D=de(U,D);let pe=f(D)||l,ne=r.convert(U.format,U.colorSpace),re,ge=r.convert(U.type),Se=v(U.internalFormat,ne,ge,U.colorSpace,U.isVideoTexture);L(le,U,pe);let Ae=U.mipmaps,Ie=l&&U.isVideoTexture!==!0&&Se!==rd,Xe=Y.__version===void 0||W===!0,Ne=b(U,D,pe);if(U.isDepthTexture)Se=s.DEPTH_COMPONENT,l?Se=U.type===pi?s.DEPTH_COMPONENT32F:U.type===ui?s.DEPTH_COMPONENT24:U.type===Oi?s.DEPTH24_STENCIL8:s.DEPTH_COMPONENT16:U.type===pi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),U.format===Fi&&Se===s.DEPTH_COMPONENT&&U.type!==ec&&U.type!==ui&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),U.type=ui,ge=r.convert(U.type)),U.format===As&&Se===s.DEPTH_COMPONENT&&(Se=s.DEPTH_STENCIL,U.type!==Oi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),U.type=Oi,ge=r.convert(U.type))),Xe&&(Ie?t.texStorage2D(s.TEXTURE_2D,1,Se,D.width,D.height):t.texImage2D(s.TEXTURE_2D,0,Se,D.width,D.height,0,ne,ge,null));else if(U.isDataTexture)if(Ae.length>0&&pe){Ie&&Xe&&t.texStorage2D(s.TEXTURE_2D,Ne,Se,Ae[0].width,Ae[0].height);for(let Q=0,xe=Ae.length;Q<xe;Q++)re=Ae[Q],Ie?t.texSubImage2D(s.TEXTURE_2D,Q,0,0,re.width,re.height,ne,ge,re.data):t.texImage2D(s.TEXTURE_2D,Q,Se,re.width,re.height,0,ne,ge,re.data);U.generateMipmaps=!1}else Ie?(Xe&&t.texStorage2D(s.TEXTURE_2D,Ne,Se,D.width,D.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,D.width,D.height,ne,ge,D.data)):t.texImage2D(s.TEXTURE_2D,0,Se,D.width,D.height,0,ne,ge,D.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){Ie&&Xe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,Se,Ae[0].width,Ae[0].height,D.depth);for(let Q=0,xe=Ae.length;Q<xe;Q++)re=Ae[Q],U.format!==Gn?ne!==null?Ie?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,re.width,re.height,D.depth,ne,re.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,Se,re.width,re.height,D.depth,0,re.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?t.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,re.width,re.height,D.depth,ne,ge,re.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Q,Se,re.width,re.height,D.depth,0,ne,ge,re.data)}else{Ie&&Xe&&t.texStorage2D(s.TEXTURE_2D,Ne,Se,Ae[0].width,Ae[0].height);for(let Q=0,xe=Ae.length;Q<xe;Q++)re=Ae[Q],U.format!==Gn?ne!==null?Ie?t.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,re.width,re.height,ne,re.data):t.compressedTexImage2D(s.TEXTURE_2D,Q,Se,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?t.texSubImage2D(s.TEXTURE_2D,Q,0,0,re.width,re.height,ne,ge,re.data):t.texImage2D(s.TEXTURE_2D,Q,Se,re.width,re.height,0,ne,ge,re.data)}else if(U.isDataArrayTexture)Ie?(Xe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,Se,D.width,D.height,D.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,D.width,D.height,D.depth,ne,ge,D.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,Se,D.width,D.height,D.depth,0,ne,ge,D.data);else if(U.isData3DTexture)Ie?(Xe&&t.texStorage3D(s.TEXTURE_3D,Ne,Se,D.width,D.height,D.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,D.width,D.height,D.depth,ne,ge,D.data)):t.texImage3D(s.TEXTURE_3D,0,Se,D.width,D.height,D.depth,0,ne,ge,D.data);else if(U.isFramebufferTexture){if(Xe)if(Ie)t.texStorage2D(s.TEXTURE_2D,Ne,Se,D.width,D.height);else{let Q=D.width,xe=D.height;for(let De=0;De<Ne;De++)t.texImage2D(s.TEXTURE_2D,De,Se,Q,xe,0,ne,ge,null),Q>>=1,xe>>=1}}else if(Ae.length>0&&pe){Ie&&Xe&&t.texStorage2D(s.TEXTURE_2D,Ne,Se,Ae[0].width,Ae[0].height);for(let Q=0,xe=Ae.length;Q<xe;Q++)re=Ae[Q],Ie?t.texSubImage2D(s.TEXTURE_2D,Q,0,0,ne,ge,re):t.texImage2D(s.TEXTURE_2D,Q,Se,ne,ge,re);U.generateMipmaps=!1}else Ie?(Xe&&t.texStorage2D(s.TEXTURE_2D,Ne,Se,D.width,D.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,ne,ge,D)):t.texImage2D(s.TEXTURE_2D,0,Se,ne,ge,D);x(U,pe)&&y(le),Y.__version=ce.version,U.onUpdate&&U.onUpdate(U)}I.__version=U.version}function B(I,U,j,le,W,ce){let Y=r.convert(j.format,j.colorSpace),Z=r.convert(j.type),se=v(j.internalFormat,Y,Z,j.colorSpace);if(!n.get(U).__hasExternalTextures){let me=Math.max(1,U.width>>ce),oe=Math.max(1,U.height>>ce);W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?t.texImage3D(W,ce,se,me,oe,U.depth,0,Y,Z,null):t.texImage2D(W,ce,se,me,oe,0,Y,Z,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),$(U)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,W,n.get(j).__webglTexture,0,z(U)):(W===s.TEXTURE_2D||W>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,le,W,n.get(j).__webglTexture,ce),t.bindFramebuffer(s.FRAMEBUFFER,null)}function O(I,U,j){if(s.bindRenderbuffer(s.RENDERBUFFER,I),U.depthBuffer&&!U.stencilBuffer){let le=l===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(j||$(U)){let W=U.depthTexture;W&&W.isDepthTexture&&(W.type===pi?le=s.DEPTH_COMPONENT32F:W.type===ui&&(le=s.DEPTH_COMPONENT24));let ce=z(U);$(U)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce,le,U.width,U.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,le,U.width,U.height)}else s.renderbufferStorage(s.RENDERBUFFER,le,U.width,U.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,I)}else if(U.depthBuffer&&U.stencilBuffer){let le=z(U);j&&$(U)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,le,s.DEPTH24_STENCIL8,U.width,U.height):$(U)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,le,s.DEPTH24_STENCIL8,U.width,U.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,I)}else{let le=U.isWebGLMultipleRenderTargets===!0?U.texture:[U.texture];for(let W=0;W<le.length;W++){let ce=le[W],Y=r.convert(ce.format,ce.colorSpace),Z=r.convert(ce.type),se=v(ce.internalFormat,Y,Z,ce.colorSpace),me=z(U);j&&$(U)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,me,se,U.width,U.height):$(U)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me,se,U.width,U.height):s.renderbufferStorage(s.RENDERBUFFER,se,U.width,U.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function k(I){let U=n.get(I),j=I.isWebGLCubeRenderTarget===!0;if(I.depthTexture&&!U.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");(function(le,W){if(W&&W.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,le),!W.depthTexture||!W.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(W.depthTexture).__webglTexture&&W.depthTexture.image.width===W.width&&W.depthTexture.image.height===W.height||(W.depthTexture.image.width=W.width,W.depthTexture.image.height=W.height,W.depthTexture.needsUpdate=!0),S(W.depthTexture,0);let ce=n.get(W.depthTexture).__webglTexture,Y=z(W);if(W.depthTexture.format===Fi)$(W)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ce,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ce,0);else{if(W.depthTexture.format!==As)throw new Error("Unknown depthTexture format");$(W)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ce,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ce,0)}})(U.__webglFramebuffer,I)}else if(j){U.__webglDepthbuffer=[];for(let le=0;le<6;le++)t.bindFramebuffer(s.FRAMEBUFFER,U.__webglFramebuffer[le]),U.__webglDepthbuffer[le]=s.createRenderbuffer(),O(U.__webglDepthbuffer[le],I,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer=s.createRenderbuffer(),O(U.__webglDepthbuffer,I,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function z(I){return Math.min(i.maxSamples,I.samples)}function $(I){let U=n.get(I);return l&&I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function de(I,U){let j=I.colorSpace,le=I.format,W=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||I.format===il||j!==ni&&j!==kn&&(mt.getTransfer(j)===Et?l===!1?e.has("EXT_sRGB")===!0&&le===Gn?(I.format=il,I.minFilter=ln,I.generateMipmaps=!1):U=Mo.sRGBToLinear(U):le===Gn&&W===ki||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),U}this.allocateTextureUnit=function(){let I=C;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),C+=1,I},this.resetTextureUnits=function(){C=0},this.setTexture2D=S,this.setTexture2DArray=function(I,U){let j=n.get(I);I.version>0&&j.__version!==I.version?X(j,I,U):t.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+U)},this.setTexture3D=function(I,U){let j=n.get(I);I.version>0&&j.__version!==I.version?X(j,I,U):t.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+U)},this.setTextureCube=function(I,U){let j=n.get(I);I.version>0&&j.__version!==I.version?(function(le,W,ce){if(W.image.length!==6)return;let Y=G(le,W),Z=W.source;t.bindTexture(s.TEXTURE_CUBE_MAP,le.__webglTexture,s.TEXTURE0+ce);let se=n.get(Z);if(Z.version!==se.__version||Y===!0){t.activeTexture(s.TEXTURE0+ce);let me=mt.getPrimaries(mt.workingColorSpace),oe=W.colorSpace===kn?null:mt.getPrimaries(W.colorSpace),D=W.colorSpace===kn||me===oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,W.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,W.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,D);let pe=W.isCompressedTexture||W.image[0].isCompressedTexture,ne=W.image[0]&&W.image[0].isDataTexture,re=[];for(let ye=0;ye<6;ye++)re[ye]=pe||ne?ne?W.image[ye].image:W.image[ye]:g(W.image[ye],!1,!0,i.maxCubemapSize),re[ye]=de(W,re[ye]);let ge=re[0],Se=f(ge)||l,Ae=r.convert(W.format,W.colorSpace),Ie=r.convert(W.type),Xe=v(W.internalFormat,Ae,Ie,W.colorSpace),Ne=l&&W.isVideoTexture!==!0,Q=se.__version===void 0||Y===!0,xe,De=b(W,ge,Se);if(L(s.TEXTURE_CUBE_MAP,W,Se),pe){Ne&&Q&&t.texStorage2D(s.TEXTURE_CUBE_MAP,De,Xe,ge.width,ge.height);for(let ye=0;ye<6;ye++){xe=re[ye].mipmaps;for(let Me=0;Me<xe.length;Me++){let be=xe[Me];W.format!==Gn?Ae!==null?Ne?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Me,0,0,be.width,be.height,Ae,be.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Me,Xe,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Me,0,0,be.width,be.height,Ae,Ie,be.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Me,Xe,be.width,be.height,0,Ae,Ie,be.data)}}}else{xe=W.mipmaps,Ne&&Q&&(xe.length>0&&De++,t.texStorage2D(s.TEXTURE_CUBE_MAP,De,Xe,re[0].width,re[0].height));for(let ye=0;ye<6;ye++)if(ne){Ne?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,re[ye].width,re[ye].height,Ae,Ie,re[ye].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Xe,re[ye].width,re[ye].height,0,Ae,Ie,re[ye].data);for(let Me=0;Me<xe.length;Me++){let be=xe[Me].image[ye].image;Ne?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Me+1,0,0,be.width,be.height,Ae,Ie,be.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Me+1,Xe,be.width,be.height,0,Ae,Ie,be.data)}}else{Ne?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Ae,Ie,re[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Xe,Ae,Ie,re[ye]);for(let Me=0;Me<xe.length;Me++){let be=xe[Me];Ne?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Me+1,0,0,Ae,Ie,be.image[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Me+1,Xe,Ae,Ie,be.image[ye])}}}x(W,Se)&&y(s.TEXTURE_CUBE_MAP),se.__version=Z.version,W.onUpdate&&W.onUpdate(W)}le.__version=W.version})(j,I,U):t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+U)},this.rebindTextures=function(I,U,j){let le=n.get(I);U!==void 0&&B(le.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&k(I)},this.setupRenderTarget=function(I){let U=I.texture,j=n.get(I),le=n.get(U);I.addEventListener("dispose",T),I.isWebGLMultipleRenderTargets!==!0&&(le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture()),le.__version=U.version,o.memory.textures++);let W=I.isWebGLCubeRenderTarget===!0,ce=I.isWebGLMultipleRenderTargets===!0,Y=f(I)||l;if(W){j.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(l&&U.mipmaps&&U.mipmaps.length>0){j.__webglFramebuffer[Z]=[];for(let se=0;se<U.mipmaps.length;se++)j.__webglFramebuffer[Z][se]=s.createFramebuffer()}else j.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(l&&U.mipmaps&&U.mipmaps.length>0){j.__webglFramebuffer=[];for(let Z=0;Z<U.mipmaps.length;Z++)j.__webglFramebuffer[Z]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(ce)if(i.drawBuffers){let Z=I.texture;for(let se=0,me=Z.length;se<me;se++){let oe=n.get(Z[se]);oe.__webglTexture===void 0&&(oe.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(l&&I.samples>0&&$(I)===!1){let Z=ce?U:[U];j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let se=0;se<Z.length;se++){let me=Z[se];j.__webglColorRenderbuffer[se]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[se]);let oe=r.convert(me.format,me.colorSpace),D=r.convert(me.type),pe=v(me.internalFormat,oe,D,me.colorSpace,I.isXRRenderTarget===!0),ne=z(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,pe,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.RENDERBUFFER,j.__webglColorRenderbuffer[se])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),O(j.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(W){t.bindTexture(s.TEXTURE_CUBE_MAP,le.__webglTexture),L(s.TEXTURE_CUBE_MAP,U,Y);for(let Z=0;Z<6;Z++)if(l&&U.mipmaps&&U.mipmaps.length>0)for(let se=0;se<U.mipmaps.length;se++)B(j.__webglFramebuffer[Z][se],I,U,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,se);else B(j.__webglFramebuffer[Z],I,U,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);x(U,Y)&&y(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ce){let Z=I.texture;for(let se=0,me=Z.length;se<me;se++){let oe=Z[se],D=n.get(oe);t.bindTexture(s.TEXTURE_2D,D.__webglTexture),L(s.TEXTURE_2D,oe,Y),B(j.__webglFramebuffer,I,oe,s.COLOR_ATTACHMENT0+se,s.TEXTURE_2D,0),x(oe,Y)&&y(s.TEXTURE_2D)}t.unbindTexture()}else{let Z=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(l?Z=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Z,le.__webglTexture),L(Z,U,Y),l&&U.mipmaps&&U.mipmaps.length>0)for(let se=0;se<U.mipmaps.length;se++)B(j.__webglFramebuffer[se],I,U,s.COLOR_ATTACHMENT0,Z,se);else B(j.__webglFramebuffer,I,U,s.COLOR_ATTACHMENT0,Z,0);x(U,Y)&&y(Z),t.unbindTexture()}I.depthBuffer&&k(I)},this.updateRenderTargetMipmap=function(I){let U=f(I)||l,j=I.isWebGLMultipleRenderTargets===!0?I.texture:[I.texture];for(let le=0,W=j.length;le<W;le++){let ce=j[le];if(x(ce,U)){let Y=I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Z=n.get(ce).__webglTexture;t.bindTexture(Y,Z),y(Y),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(I){if(l&&I.samples>0&&$(I)===!1){let U=I.isWebGLMultipleRenderTargets?I.texture:[I.texture],j=I.width,le=I.height,W=s.COLOR_BUFFER_BIT,ce=[],Y=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=n.get(I),se=I.isWebGLMultipleRenderTargets===!0;if(se)for(let me=0;me<U.length;me++)t.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Z.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Z.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Z.__webglFramebuffer);for(let me=0;me<U.length;me++){ce.push(s.COLOR_ATTACHMENT0+me),I.depthBuffer&&ce.push(Y);let oe=Z.__ignoreDepthValues!==void 0&&Z.__ignoreDepthValues;if(oe===!1&&(I.depthBuffer&&(W|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&(W|=s.STENCIL_BUFFER_BIT)),se&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Z.__webglColorRenderbuffer[me]),oe===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Y]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Y])),se){let D=n.get(U[me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,D,0)}s.blitFramebuffer(0,0,j,le,0,0,j,le,W,s.NEAREST),a&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ce)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),se)for(let me=0;me<U.length;me++){t.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,Z.__webglColorRenderbuffer[me]);let oe=n.get(U[me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Z.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,oe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Z.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=k,this.setupFrameBufferTexture=B,this.useMultisampledRTT=$}function Gp(s,e,t){let n=t.isWebGL2;return{convert:function(i,r=""){let o,l=mt.getTransfer(r);if(i===ki)return s.UNSIGNED_BYTE;if(i===Qh)return s.UNSIGNED_SHORT_4_4_4_4;if(i===ed)return s.UNSIGNED_SHORT_5_5_5_1;if(i===1010)return s.BYTE;if(i===1011)return s.SHORT;if(i===ec)return s.UNSIGNED_SHORT;if(i===Kh)return s.INT;if(i===ui)return s.UNSIGNED_INT;if(i===pi)return s.FLOAT;if(i===pr)return n?s.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(i===1021)return s.ALPHA;if(i===Gn)return s.RGBA;if(i===1024)return s.LUMINANCE;if(i===1025)return s.LUMINANCE_ALPHA;if(i===Fi)return s.DEPTH_COMPONENT;if(i===As)return s.DEPTH_STENCIL;if(i===il)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(i===1028)return s.RED;if(i===nd)return s.RED_INTEGER;if(i===1030)return s.RG;if(i===id)return s.RG_INTEGER;if(i===sd)return s.RGBA_INTEGER;if(i===fa||i===ma||i===ga||i===ya)if(l===Et){if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o===null)return null;if(i===fa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ma)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ga)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ya)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(o=e.get("WEBGL_compressed_texture_s3tc"),o===null)return null;if(i===fa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ma)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ga)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ya)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(i===mc||i===gc||i===yc||i===Ec){if(o=e.get("WEBGL_compressed_texture_pvrtc"),o===null)return null;if(i===mc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ec)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(i===rd)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(i===vc||i===xc){if(o=e.get("WEBGL_compressed_texture_etc"),o===null)return null;if(i===vc)return l===Et?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===xc)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}if(i===_c||i===Mc||i===wc||i===bc||i===Tc||i===Sc||i===Rc||i===Ac||i===Cc||i===Pc||i===Hc||i===Lc||i===Ic||i===Dc){if(o=e.get("WEBGL_compressed_texture_astc"),o===null)return null;if(i===_c)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Mc)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wc)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bc)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Tc)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sc)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rc)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ac)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Cc)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pc)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hc)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Lc)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ic)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dc)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}if(i===Ea||i===Nc||i===Uc){if(o=e.get("EXT_texture_compression_bptc"),o===null)return null;if(i===Ea)return l===Et?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Nc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Uc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(i===36283||i===Bc||i===Gc||i===kc){if(o=e.get("EXT_texture_compression_rgtc"),o===null)return null;if(i===Ea)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Bc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return i===Oi?n?s.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[i]!==void 0?s[i]:null}}}var El=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},we=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},kp={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,l=this._targetRay,h=this._grip,a=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(a&&e.hand){o=!0;for(let g of e.hand.values()){let f=t.getJointPose(g,n),x=this._getHandJoint(a,g);f!==null&&(x.matrix.fromArray(f.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=f.radius),x.visible=f!==null}let c=a.joints["index-finger-tip"],d=a.joints["thumb-tip"],u=c.position.distanceTo(d.position),p=.02,m=.005;a.inputState.pinching&&u>p+m?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!a.inputState.pinching&&u<=p-m&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));l!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(kp)))}return l!==null&&(l.visible=i!==null),h!==null&&(h.visible=r!==null),a!==null&&(a.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new we;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vl=class extends zn{constructor(e,t){super();let n=this,i=null,r=1,o=null,l="local-floor",h=1,a=null,c=null,d=null,u=null,p=null,m=null,g=t.getContextAttributes(),f=null,x=null,y=[],v=[],b=new ve,M=null,E=new Wt;E.layers.enable(1),E.viewport=new yt;let T=new Wt;T.layers.enable(2),T.viewport=new yt;let A=[E,T],C=new El;C.layers.enable(1),C.layers.enable(2);let S=null,H=null;function _(z){let $=v.indexOf(z.inputSource);if($===-1)return;let de=y[$];de!==void 0&&(de.update(z.inputSource,z.frame,a||o),de.dispatchEvent({type:z.type,data:z.inputSource}))}function P(){i.removeEventListener("select",_),i.removeEventListener("selectstart",_),i.removeEventListener("selectend",_),i.removeEventListener("squeeze",_),i.removeEventListener("squeezestart",_),i.removeEventListener("squeezeend",_),i.removeEventListener("end",P),i.removeEventListener("inputsourceschange",L);for(let z=0;z<y.length;z++){let $=v[z];$!==null&&(v[z]=null,y[z].disconnect($))}S=null,H=null,e.setRenderTarget(f),p=null,u=null,d=null,i=null,x=null,k.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}function L(z){for(let $=0;$<z.removed.length;$++){let de=z.removed[$],I=v.indexOf(de);I>=0&&(v[I]=null,y[I].disconnect(de))}for(let $=0;$<z.added.length;$++){let de=z.added[$],I=v.indexOf(de);if(I===-1){for(let j=0;j<y.length;j++){if(j>=v.length){v.push(de),I=j;break}if(v[j]===null){v[j]=de,I=j;break}}if(I===-1)break}let U=y[I];U&&U.connect(de)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let $=y[z];return $===void 0&&($=new cr,y[z]=$),$.getTargetRaySpace()},this.getControllerGrip=function(z){let $=y[z];return $===void 0&&($=new cr,y[z]=$),$.getGripSpace()},this.getHand=function(z){let $=y[z];return $===void 0&&($=new cr,y[z]=$),$.getHandSpace()},this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){l=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||o},this.setReferenceSpace=function(z){a=z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(z){if(i=z,i!==null){if(f=e.getRenderTarget(),i.addEventListener("select",_),i.addEventListener("selectstart",_),i.addEventListener("selectend",_),i.addEventListener("squeeze",_),i.addEventListener("squeezestart",_),i.addEventListener("squeezeend",_),i.addEventListener("end",P),i.addEventListener("inputsourceschange",L),g.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(b),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let $={antialias:i.renderState.layers!==void 0||g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,$),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new ii(p.framebufferWidth,p.framebufferHeight,{format:Gn,type:ki,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let $=null,de=null,I=null;g.depth&&(I=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=g.stencil?As:Fi,de=g.stencil?Oi:ui);let U={colorFormat:t.RGBA8,depthFormat:I,scaleFactor:r};d=new XRWebGLBinding(i,t),u=d.createProjectionLayer(U),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new ii(u.textureWidth,u.textureHeight,{format:Gn,type:ki,depthTexture:new Ho(u.textureWidth,u.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0}),e.properties.get(x).__ignoreDepthValues=u.ignoreDepthValues}x.isXRRenderTarget=!0,this.setFoveation(h),a=null,o=await i.requestReferenceSpace(l),k.setContext(i),k.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};let G=new N,X=new N;function B(z,$){$===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices($.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(i===null)return;C.near=T.near=E.near=z.near,C.far=T.far=E.far=z.far,S===C.near&&H===C.far||(i.updateRenderState({depthNear:C.near,depthFar:C.far}),S=C.near,H=C.far);let $=z.parent,de=C.cameras;B(C,$);for(let I=0;I<de.length;I++)B(de[I],$);de.length===2?(function(I,U,j){G.setFromMatrixPosition(U.matrixWorld),X.setFromMatrixPosition(j.matrixWorld);let le=G.distanceTo(X),W=U.projectionMatrix.elements,ce=j.projectionMatrix.elements,Y=W[14]/(W[10]-1),Z=W[14]/(W[10]+1),se=(W[9]+1)/W[5],me=(W[9]-1)/W[5],oe=(W[8]-1)/W[0],D=(ce[8]+1)/ce[0],pe=Y*oe,ne=Y*D,re=le/(-oe+D),ge=re*-oe;U.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(ge),I.translateZ(re),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert();let Se=Y+re,Ae=Z+re,Ie=pe-ge,Xe=ne+(le-ge),Ne=se*Z/Ae*Se,Q=me*Z/Ae*Se;I.projectionMatrix.makePerspective(Ie,Xe,Ne,Q,Se,Ae),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()})(C,E,T):C.projectionMatrix.copy(E.projectionMatrix),(function(I,U,j){j===null?I.matrix.copy(U.matrixWorld):(I.matrix.copy(j.matrixWorld),I.matrix.invert(),I.matrix.multiply(U.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(U.projectionMatrix),I.projectionMatrixInverse.copy(U.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=2*fr*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)})(z,C,$)},this.getCamera=function(){return C},this.getFoveation=function(){if(u!==null||p!==null)return h},this.setFoveation=function(z){h=z,u!==null&&(u.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)};let O=null,k=new hd;k.setAnimationLoop((function(z,$){if(c=$.getViewerPose(a||o),m=$,c!==null){let de=c.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let I=!1;de.length!==C.cameras.length&&(C.cameras.length=0,I=!0);for(let U=0;U<de.length;U++){let j=de[U],le=null;if(p!==null)le=p.getViewport(j);else{let ce=d.getViewSubImage(u,j);le=ce.viewport,U===0&&(e.setRenderTargetTextures(x,ce.colorTexture,u.ignoreDepthValues?void 0:ce.depthStencilTexture),e.setRenderTarget(x))}let W=A[U];W===void 0&&(W=new Wt,W.layers.enable(U),W.viewport=new yt,A[U]=W),W.matrix.fromArray(j.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(j.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(le.x,le.y,le.width,le.height),U===0&&(C.matrix.copy(W.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),I===!0&&C.cameras.push(W)}}for(let de=0;de<y.length;de++){let I=v[de],U=y[de];I!==null&&U!==void 0&&U.update(I,$,a||o)}O&&O(z,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),m=null})),this.setAnimationLoop=function(z){O=z},this.dispose=function(){}}};function Op(s,e){function t(i,r){i.matrixAutoUpdate===!0&&i.updateMatrix(),r.value.copy(i.matrix)}function n(i,r){i.opacity.value=r.opacity,r.color&&i.diffuse.value.copy(r.color),r.emissive&&i.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(i.map.value=r.map,t(r.map,i.mapTransform)),r.alphaMap&&(i.alphaMap.value=r.alphaMap,t(r.alphaMap,i.alphaMapTransform)),r.bumpMap&&(i.bumpMap.value=r.bumpMap,t(r.bumpMap,i.bumpMapTransform),i.bumpScale.value=r.bumpScale,r.side===sn&&(i.bumpScale.value*=-1)),r.normalMap&&(i.normalMap.value=r.normalMap,t(r.normalMap,i.normalMapTransform),i.normalScale.value.copy(r.normalScale),r.side===sn&&i.normalScale.value.negate()),r.displacementMap&&(i.displacementMap.value=r.displacementMap,t(r.displacementMap,i.displacementMapTransform),i.displacementScale.value=r.displacementScale,i.displacementBias.value=r.displacementBias),r.emissiveMap&&(i.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,i.emissiveMapTransform)),r.specularMap&&(i.specularMap.value=r.specularMap,t(r.specularMap,i.specularMapTransform)),r.alphaTest>0&&(i.alphaTest.value=r.alphaTest);let o=e.get(r).envMap;if(o&&(i.envMap.value=o,i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=r.reflectivity,i.ior.value=r.ior,i.refractionRatio.value=r.refractionRatio),r.lightMap){i.lightMap.value=r.lightMap;let l=s._useLegacyLights===!0?Math.PI:1;i.lightMapIntensity.value=r.lightMapIntensity*l,t(r.lightMap,i.lightMapTransform)}r.aoMap&&(i.aoMap.value=r.aoMap,i.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,r){r.color.getRGB(i.fogColor.value,cd(s)),r.isFog?(i.fogNear.value=r.near,i.fogFar.value=r.far):r.isFogExp2&&(i.fogDensity.value=r.density)},refreshMaterialUniforms:function(i,r,o,l,h){r.isMeshBasicMaterial||r.isMeshLambertMaterial?n(i,r):r.isMeshToonMaterial?(n(i,r),(function(a,c){c.gradientMap&&(a.gradientMap.value=c.gradientMap)})(i,r)):r.isMeshPhongMaterial?(n(i,r),(function(a,c){a.specular.value.copy(c.specular),a.shininess.value=Math.max(c.shininess,1e-4)})(i,r)):r.isMeshStandardMaterial?(n(i,r),(function(a,c){a.metalness.value=c.metalness,c.metalnessMap&&(a.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,a.metalnessMapTransform)),a.roughness.value=c.roughness,c.roughnessMap&&(a.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,a.roughnessMapTransform)),e.get(c).envMap&&(a.envMapIntensity.value=c.envMapIntensity)})(i,r),r.isMeshPhysicalMaterial&&(function(a,c,d){a.ior.value=c.ior,c.sheen>0&&(a.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),a.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(a.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,a.sheenColorMapTransform)),c.sheenRoughnessMap&&(a.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,a.sheenRoughnessMapTransform))),c.clearcoat>0&&(a.clearcoat.value=c.clearcoat,a.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(a.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,a.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(a.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,a.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(a.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,a.clearcoatNormalMapTransform),a.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===sn&&a.clearcoatNormalScale.value.negate())),c.iridescence>0&&(a.iridescence.value=c.iridescence,a.iridescenceIOR.value=c.iridescenceIOR,a.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],a.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(a.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,a.iridescenceMapTransform)),c.iridescenceThicknessMap&&(a.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,a.iridescenceThicknessMapTransform))),c.transmission>0&&(a.transmission.value=c.transmission,a.transmissionSamplerMap.value=d.texture,a.transmissionSamplerSize.value.set(d.width,d.height),c.transmissionMap&&(a.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,a.transmissionMapTransform)),a.thickness.value=c.thickness,c.thicknessMap&&(a.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,a.thicknessMapTransform)),a.attenuationDistance.value=c.attenuationDistance,a.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(a.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(a.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,a.anisotropyMapTransform))),a.specularIntensity.value=c.specularIntensity,a.specularColor.value.copy(c.specularColor),c.specularColorMap&&(a.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,a.specularColorMapTransform)),c.specularIntensityMap&&(a.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,a.specularIntensityMapTransform))})(i,r,h)):r.isMeshMatcapMaterial?(n(i,r),(function(a,c){c.matcap&&(a.matcap.value=c.matcap)})(i,r)):r.isMeshDepthMaterial?n(i,r):r.isMeshDistanceMaterial?(n(i,r),(function(a,c){let d=e.get(c).light;a.referencePosition.value.setFromMatrixPosition(d.matrixWorld),a.nearDistance.value=d.shadow.camera.near,a.farDistance.value=d.shadow.camera.far})(i,r)):r.isMeshNormalMaterial?n(i,r):r.isLineBasicMaterial?((function(a,c){a.diffuse.value.copy(c.color),a.opacity.value=c.opacity,c.map&&(a.map.value=c.map,t(c.map,a.mapTransform))})(i,r),r.isLineDashedMaterial&&(function(a,c){a.dashSize.value=c.dashSize,a.totalSize.value=c.dashSize+c.gapSize,a.scale.value=c.scale})(i,r)):r.isPointsMaterial?(function(a,c,d,u){a.diffuse.value.copy(c.color),a.opacity.value=c.opacity,a.size.value=c.size*d,a.scale.value=.5*u,c.map&&(a.map.value=c.map,t(c.map,a.uvTransform)),c.alphaMap&&(a.alphaMap.value=c.alphaMap,t(c.alphaMap,a.alphaMapTransform)),c.alphaTest>0&&(a.alphaTest.value=c.alphaTest)})(i,r,o,l):r.isSpriteMaterial?(function(a,c){a.diffuse.value.copy(c.color),a.opacity.value=c.opacity,a.rotation.value=c.rotation,c.map&&(a.map.value=c.map,t(c.map,a.mapTransform)),c.alphaMap&&(a.alphaMap.value=c.alphaMap,t(c.alphaMap,a.alphaMapTransform)),c.alphaTest>0&&(a.alphaTest.value=c.alphaTest)})(i,r):r.isShadowMaterial?(i.color.value.copy(r.color),i.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function Fp(s,e,t,n){let i={},r={},o=[],l=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function h(d,u,p,m){let g=d.value,f=u+"_"+p;if(m[f]===void 0)return m[f]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let x=m[f];if(typeof g=="number"||typeof g=="boolean"){if(x!==g)return m[f]=g,!0}else if(x.equals(g)===!1)return x.copy(g),!0}return!1}function a(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function c(d){let u=d.target;u.removeEventListener("dispose",c);let p=o.indexOf(u.__bindingPointIndex);o.splice(p,1),s.deleteBuffer(i[u.id]),delete i[u.id],delete r[u.id]}return{bind:function(d,u){let p=u.program;n.uniformBlockBinding(d,p)},update:function(d,u){let p=i[d.id];p===void 0&&((function(f){let x=f.uniforms,y=0,v=16;for(let M=0,E=x.length;M<E;M++){let T=Array.isArray(x[M])?x[M]:[x[M]];for(let A=0,C=T.length;A<C;A++){let S=T[A],H=Array.isArray(S.value)?S.value:[S.value];for(let _=0,P=H.length;_<P;_++){let L=a(H[_]),G=y%v;G!==0&&v-G<L.boundary&&(y+=v-G),S.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),S.__offset=y,y+=L.storage}}}let b=y%v;b>0&&(y+=v-b),f.__size=y,f.__cache={}})(d),p=(function(f){let x=(function(){for(let M=0;M<l;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=x;let y=s.createBuffer(),v=f.__size,b=f.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,v,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,y),y})(d),i[d.id]=p,d.addEventListener("dispose",c));let m=u.program;n.updateUBOMapping(d,m);let g=e.render.frame;r[d.id]!==g&&((function(f){let x=i[f.id],y=f.uniforms,v=f.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let b=0,M=y.length;b<M;b++){let E=Array.isArray(y[b])?y[b]:[y[b]];for(let T=0,A=E.length;T<A;T++){let C=E[T];if(h(C,b,T,v)===!0){let S=C.__offset,H=Array.isArray(C.value)?C.value:[C.value],_=0;for(let P=0;P<H.length;P++){let L=H[P],G=a(L);typeof L=="number"||typeof L=="boolean"?(C.__data[0]=L,s.bufferSubData(s.UNIFORM_BUFFER,S+_,C.__data)):L.isMatrix3?(C.__data[0]=L.elements[0],C.__data[1]=L.elements[1],C.__data[2]=L.elements[2],C.__data[3]=0,C.__data[4]=L.elements[3],C.__data[5]=L.elements[4],C.__data[6]=L.elements[5],C.__data[7]=0,C.__data[8]=L.elements[6],C.__data[9]=L.elements[7],C.__data[10]=L.elements[8],C.__data[11]=0):(L.toArray(C.__data,_),_+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,S,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)})(d),r[d.id]=g)},dispose:function(){for(let d in i)s.deleteBuffer(i[d]);o=[],i={},r={}}}}var Vi=class{constructor(e={}){let{canvas:t=Zd(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:a=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1}=e,u;this.isWebGLRenderer=!0,u=n!==null?n.getContextAttributes().alpha:o;let p=new Uint32Array(4),m=new Int32Array(4),g=null,f=null,x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tt,this._useLegacyLights=!1,this.toneMapping=mi,this.toneMappingExposure=1;let v=this,b=!1,M=0,E=0,T=null,A=-1,C=null,S=new yt,H=new yt,_=null,P=new Te(0),L=0,G=t.width,X=t.height,B=1,O=null,k=null,z=new yt(0,0,G,X),$=new yt(0,0,G,X),de=!1,I=new Hs,U=!1,j=!1,le=null,W=new Qe,ce=new ve,Y=new N,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function se(){return T===null?B:1}let me,oe,D,pe,ne,re,ge,Se,Ae,Ie,Xe,Ne,Q,xe,De,ye,Me,be,_t,ut,q,Ce,Oe,We,ae=n;function rt(R,F){for(let J=0;J<R.length;J++){let ue=R[J],fe=t.getContext(ue,F);if(fe!==null)return fe}return null}try{let R={alpha:!0,depth:i,stencil:r,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:a,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",hn,!1),t.addEventListener("webglcontextrestored",on,!1),t.addEventListener("webglcontextcreationerror",Lt,!1),ae===null){let F=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&F.shift(),ae=rt(F,R),ae===null)throw rt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ae instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ae.getShaderPrecisionFormat===void 0&&(ae.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}function at(){me=new Mu(ae),oe=new Eu(ae,me,e),me.init(oe),Ce=new Gp(ae,me,oe),D=new Up(ae,me,oe),pe=new Tu(ae),ne=new Rp,re=new Bp(ae,me,D,ne,oe,Ce,pe),ge=new xu(v),Se=new _u(v),Ae=new fu(ae,oe),Oe=new gu(ae,me,Ae,oe),Ie=new wu(ae,Ae,pe,Oe),Xe=new Cu(ae,Ie,Ae,pe),_t=new Au(ae,oe,re),ye=new vu(ne),Ne=new Sp(v,ge,Se,me,oe,Oe,ye),Q=new Op(v,ne),xe=new Cp,De=new Dp(me,oe),be=new mu(v,ge,Se,D,Xe,u,h),Me=new Np(v,Xe,oe),We=new Fp(ae,pe,oe,D),ut=new yu(ae,me,pe,oe),q=new bu(ae,me,pe,oe),pe.programs=Ne.programs,v.capabilities=oe,v.extensions=me,v.properties=ne,v.renderLists=xe,v.shadowMap=Me,v.state=D,v.info=pe}at();let gt=new vl(v,ae);function hn(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function on(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let R=pe.autoReset,F=Me.enabled,J=Me.autoUpdate,ue=Me.needsUpdate,fe=Me.type;at(),pe.autoReset=R,Me.enabled=F,Me.autoUpdate=J,Me.needsUpdate=ue,Me.type=fe}function Lt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function It(R){let F=R.target;F.removeEventListener("dispose",It),(function(J){(function(ue){let fe=ne.get(ue).programs;fe!==void 0&&(fe.forEach((function(_e){Ne.releaseProgram(_e)})),ue.isShaderMaterial&&Ne.releaseShaderCache(ue))})(J),ne.remove(J)})(F)}function jn(R,F,J){R.transparent===!0&&R.side===2&&R.forceSinglePass===!1?(R.side=sn,R.needsUpdate=!0,Ai(R,F,J),R.side=yi,R.needsUpdate=!0,Ai(R,F,J),R.side=2):Ai(R,F,J)}this.xr=gt,this.getContext=function(){return ae},this.getContextAttributes=function(){return ae.getContextAttributes()},this.forceContextLoss=function(){let R=me.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=me.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(R){R!==void 0&&(B=R,this.setSize(G,X,!1))},this.getSize=function(R){return R.set(G,X)},this.setSize=function(R,F,J=!0){gt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(G=R,X=F,t.width=Math.floor(R*B),t.height=Math.floor(F*B),J===!0&&(t.style.width=R+"px",t.style.height=F+"px"),this.setViewport(0,0,R,F))},this.getDrawingBufferSize=function(R){return R.set(G*B,X*B).floor()},this.setDrawingBufferSize=function(R,F,J){G=R,X=F,B=J,t.width=Math.floor(R*J),t.height=Math.floor(F*J),this.setViewport(0,0,R,F)},this.getCurrentViewport=function(R){return R.copy(S)},this.getViewport=function(R){return R.copy(z)},this.setViewport=function(R,F,J,ue){R.isVector4?z.set(R.x,R.y,R.z,R.w):z.set(R,F,J,ue),D.viewport(S.copy(z).multiplyScalar(B).floor())},this.getScissor=function(R){return R.copy($)},this.setScissor=function(R,F,J,ue){R.isVector4?$.set(R.x,R.y,R.z,R.w):$.set(R,F,J,ue),D.scissor(H.copy($).multiplyScalar(B).floor())},this.getScissorTest=function(){return de},this.setScissorTest=function(R){D.setScissorTest(de=R)},this.setOpaqueSort=function(R){O=R},this.setTransparentSort=function(R){k=R},this.getClearColor=function(R){return R.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor.apply(be,arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha.apply(be,arguments)},this.clear=function(R=!0,F=!0,J=!0){let ue=0;if(R){let fe=!1;if(T!==null){let _e=T.texture.format;fe=_e===sd||_e===id||_e===nd}if(fe){let _e=T.texture.type,He=_e===ki||_e===ui||_e===ec||_e===Oi||_e===Qh||_e===ed,Le=be.getClearColor(),ke=be.getClearAlpha(),Be=Le.r,Fe=Le.g,Ue=Le.b;He?(p[0]=Be,p[1]=Fe,p[2]=Ue,p[3]=ke,ae.clearBufferuiv(ae.COLOR,0,p)):(m[0]=Be,m[1]=Fe,m[2]=Ue,m[3]=ke,ae.clearBufferiv(ae.COLOR,0,m))}else ue|=ae.COLOR_BUFFER_BIT}F&&(ue|=ae.DEPTH_BUFFER_BIT),J&&(ue|=ae.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",hn,!1),t.removeEventListener("webglcontextrestored",on,!1),t.removeEventListener("webglcontextcreationerror",Lt,!1),xe.dispose(),De.dispose(),ne.dispose(),ge.dispose(),Se.dispose(),Xe.dispose(),Oe.dispose(),We.dispose(),Ne.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",wn),gt.removeEventListener("sessionend",an),le&&(le.dispose(),le=null),Dn.stop()},this.renderBufferDirect=function(R,F,J,ue,fe,_e){F===null&&(F=Z);let He=fe.isMesh&&fe.matrixWorld.determinant()<0,Le=(function(pt,jt,zt,tt,ze){jt.isScene!==!0&&(jt=Z),re.resetTextureUnits();let Ke=jt.fog,Nn=tt.isMeshStandardMaterial?jt.environment:null,Id=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ni,Cr=(tt.isMeshStandardMaterial?Se:ge).get(tt.envMap||Nn),Dd=tt.vertexColors===!0&&!!zt.attributes.color&&zt.attributes.color.itemSize===4,Nd=!!zt.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Ud=!!zt.morphAttributes.position,Bd=!!zt.morphAttributes.normal,Gd=!!zt.morphAttributes.color,hc=mi;tt.toneMapped&&(T!==null&&T.isXRRenderTarget!==!0||(hc=v.toneMapping));let dc=zt.morphAttributes.position||zt.morphAttributes.normal||zt.morphAttributes.color,kd=dc!==void 0?dc.length:0,ot=ne.get(tt),Od=f.state.lights;if(U===!0&&(j===!0||pt!==C)){let yn=pt===C&&tt.id===A;ye.setState(tt,pt,yn)}let bn=!1;tt.version===ot.__version?ot.needsLights&&ot.lightsStateVersion!==Od.state.version||ot.outputColorSpace!==Id||ze.isBatchedMesh&&ot.batching===!1?bn=!0:ze.isBatchedMesh||ot.batching!==!0?ze.isInstancedMesh&&ot.instancing===!1?bn=!0:ze.isInstancedMesh||ot.instancing!==!0?ze.isSkinnedMesh&&ot.skinning===!1?bn=!0:ze.isSkinnedMesh||ot.skinning!==!0?ze.isInstancedMesh&&ot.instancingColor===!0&&ze.instanceColor===null||ze.isInstancedMesh&&ot.instancingColor===!1&&ze.instanceColor!==null||ot.envMap!==Cr||tt.fog===!0&&ot.fog!==Ke?bn=!0:ot.numClippingPlanes===void 0||ot.numClippingPlanes===ye.numPlanes&&ot.numIntersection===ye.numIntersection?(ot.vertexAlphas!==Dd||ot.vertexTangents!==Nd||ot.morphTargets!==Ud||ot.morphNormals!==Bd||ot.morphColors!==Gd||ot.toneMapping!==hc||oe.isWebGL2===!0&&ot.morphTargetsCount!==kd)&&(bn=!0):bn=!0:bn=!0:bn=!0:bn=!0:(bn=!0,ot.__version=tt.version);let Ci=ot.currentProgram;bn===!0&&(Ci=Ai(tt,jt,ze));let uc=!1,Ys=!1,ha=!1,qt=Ci.getUniforms(),Pi=ot.uniforms;if(D.useProgram(Ci.program)&&(uc=!0,Ys=!0,ha=!0),tt.id!==A&&(A=tt.id,Ys=!0),uc||C!==pt){qt.setValue(ae,"projectionMatrix",pt.projectionMatrix),qt.setValue(ae,"viewMatrix",pt.matrixWorldInverse);let yn=qt.map.cameraPosition;yn!==void 0&&yn.setValue(ae,Y.setFromMatrixPosition(pt.matrixWorld)),oe.logarithmicDepthBuffer&&qt.setValue(ae,"logDepthBufFC",2/(Math.log(pt.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&qt.setValue(ae,"isOrthographic",pt.isOrthographicCamera===!0),C!==pt&&(C=pt,Ys=!0,ha=!0)}if(ze.isSkinnedMesh){qt.setOptional(ae,ze,"bindMatrix"),qt.setOptional(ae,ze,"bindMatrixInverse");let yn=ze.skeleton;yn&&(oe.floatVertexTextures?(yn.boneTexture===null&&yn.computeBoneTexture(),qt.setValue(ae,"boneTexture",yn.boneTexture,re)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ze.isBatchedMesh&&(qt.setOptional(ae,ze,"batchingTexture"),qt.setValue(ae,"batchingTexture",ze._matricesTexture,re));let da=zt.morphAttributes;(da.position!==void 0||da.normal!==void 0||da.color!==void 0&&oe.isWebGL2===!0)&&_t.update(ze,zt,Ci),(Ys||ot.receiveShadow!==ze.receiveShadow)&&(ot.receiveShadow=ze.receiveShadow,qt.setValue(ae,"receiveShadow",ze.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Pi.envMap.value=Cr,Pi.flipEnvMap.value=Cr.isCubeTexture&&Cr.isRenderTargetTexture===!1?-1:1),Ys&&(qt.setValue(ae,"toneMappingExposure",v.toneMappingExposure),ot.needsLights&&(Tn=ha,(Un=Pi).ambientLightColor.needsUpdate=Tn,Un.lightProbe.needsUpdate=Tn,Un.directionalLights.needsUpdate=Tn,Un.directionalLightShadows.needsUpdate=Tn,Un.pointLights.needsUpdate=Tn,Un.pointLightShadows.needsUpdate=Tn,Un.spotLights.needsUpdate=Tn,Un.spotLightShadows.needsUpdate=Tn,Un.rectAreaLights.needsUpdate=Tn,Un.hemisphereLights.needsUpdate=Tn),Ke&&tt.fog===!0&&Q.refreshFogUniforms(Pi,Ke),Q.refreshMaterialUniforms(Pi,tt,B,X,le),Ts.upload(ae,ee(ot),Pi,re));var Un,Tn;if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Ts.upload(ae,ee(ot),Pi,re),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&qt.setValue(ae,"center",ze.center),qt.setValue(ae,"modelViewMatrix",ze.modelViewMatrix),qt.setValue(ae,"normalMatrix",ze.normalMatrix),qt.setValue(ae,"modelMatrix",ze.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let yn=tt.uniformsGroups;for(let ua=0,Fd=yn.length;ua<Fd;ua++)if(oe.isWebGL2){let pc=yn[ua];We.update(pc,Ci),We.bind(pc,Ci)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ci})(R,F,J,ue,fe);D.setMaterial(ue,He);let ke=J.index,Be=1;if(ue.wireframe===!0){if(ke=Ie.getWireframeAttribute(J),ke===void 0)return;Be=2}let Fe=J.drawRange,Ue=J.attributes.position,Ye=Fe.start*Be,Ze=(Fe.start+Fe.count)*Be;_e!==null&&(Ye=Math.max(Ye,_e.start*Be),Ze=Math.min(Ze,(_e.start+_e.count)*Be)),ke!==null?(Ye=Math.max(Ye,0),Ze=Math.min(Ze,ke.count)):Ue!=null&&(Ye=Math.max(Ye,0),Ze=Math.min(Ze,Ue.count));let ct=Ze-Ye;if(ct<0||ct===1/0)return;let Dt;Oe.setup(fe,ue,Le,J,ke);let it=ut;if(ke!==null&&(Dt=Ae.get(ke),it=q,it.setIndex(Dt)),fe.isMesh)ue.wireframe===!0?(D.setLineWidth(ue.wireframeLinewidth*se()),it.setMode(ae.LINES)):it.setMode(ae.TRIANGLES);else if(fe.isLine){let pt=ue.linewidth;pt===void 0&&(pt=1),D.setLineWidth(pt*se()),fe.isLineSegments?it.setMode(ae.LINES):fe.isLineLoop?it.setMode(ae.LINE_LOOP):it.setMode(ae.LINE_STRIP)}else fe.isPoints?it.setMode(ae.POINTS):fe.isSprite&&it.setMode(ae.TRIANGLES);if(fe.isBatchedMesh)it.renderMultiDraw(fe._multiDrawStarts,fe._multiDrawCounts,fe._multiDrawCount);else if(fe.isInstancedMesh)it.renderInstances(Ye,ct,fe.count);else if(J.isInstancedBufferGeometry){let pt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,jt=Math.min(J.instanceCount,pt);it.renderInstances(Ye,ct,jt)}else it.render(Ye,ct)},this.compile=function(R,F,J=null){J===null&&(J=R),f=De.get(J),f.init(),y.push(f),J.traverseVisible((function(fe){fe.isLight&&fe.layers.test(F.layers)&&(f.pushLight(fe),fe.castShadow&&f.pushShadow(fe))})),R!==J&&R.traverseVisible((function(fe){fe.isLight&&fe.layers.test(F.layers)&&(f.pushLight(fe),fe.castShadow&&f.pushShadow(fe))})),f.setupLights(v._useLegacyLights);let ue=new Set;return R.traverse((function(fe){let _e=fe.material;if(_e)if(Array.isArray(_e))for(let He=0;He<_e.length;He++){let Le=_e[He];jn(Le,J,fe),ue.add(Le)}else jn(_e,J,fe),ue.add(_e)})),y.pop(),f=null,ue},this.compileAsync=function(R,F,J=null){let ue=this.compile(R,F,J);return new Promise((fe=>{function _e(){ue.forEach((function(He){ne.get(He).currentProgram.isReady()&&ue.delete(He)})),ue.size!==0?setTimeout(_e,10):fe(R)}me.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)}))};let gn=null;function wn(){Dn.stop()}function an(){Dn.start()}let Dn=new hd;function qn(R,F,J,ue){if(R.visible===!1)return;if(R.layers.test(F.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(F);else if(R.isLight)f.pushLight(R),R.castShadow&&f.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||I.intersectsSprite(R)){ue&&Y.setFromMatrixPosition(R.matrixWorld).applyMatrix4(W);let _e=Xe.update(R),He=R.material;He.visible&&g.push(R,_e,He,J,Y.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||I.intersectsObject(R))){let _e=Xe.update(R),He=R.material;if(ue&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Y.copy(R.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Y.copy(_e.boundingSphere.center)),Y.applyMatrix4(R.matrixWorld).applyMatrix4(W)),Array.isArray(He)){let Le=_e.groups;for(let ke=0,Be=Le.length;ke<Be;ke++){let Fe=Le[ke],Ue=He[Fe.materialIndex];Ue&&Ue.visible&&g.push(R,_e,Ue,J,Y.z,Fe)}}else He.visible&&g.push(R,_e,He,J,Y.z,null)}}let fe=R.children;for(let _e=0,He=fe.length;_e<He;_e++)qn(fe[_e],F,J,ue)}function es(R,F,J,ue){let fe=R.opaque,_e=R.transmissive,He=R.transparent;f.setupLightsView(J),U===!0&&ye.setGlobalState(v.clippingPlanes,J),_e.length>0&&(function(Le,ke,Be,Fe){if((Be.isScene===!0?Be.overrideMaterial:null)!==null)return;let Ye=oe.isWebGL2;le===null&&(le=new ii(1,1,{generateMipmaps:!0,type:me.has("EXT_color_buffer_half_float")?pr:ki,minFilter:po,samples:Ye?4:0})),v.getDrawingBufferSize(ce),Ye?le.setSize(ce.x,ce.y):le.setSize(xo(ce.x),xo(ce.y));let Ze=v.getRenderTarget();v.setRenderTarget(le),v.getClearColor(P),L=v.getClearAlpha(),L<1&&v.setClearColor(16777215,.5),v.clear();let ct=v.toneMapping;v.toneMapping=mi,Ri(Le,Be,Fe),re.updateMultisampleRenderTarget(le),re.updateRenderTargetMipmap(le);let Dt=!1;for(let it=0,pt=ke.length;it<pt;it++){let jt=ke[it],zt=jt.object,tt=jt.geometry,ze=jt.material,Ke=jt.group;if(ze.side===2&&zt.layers.test(Fe.layers)){let Nn=ze.side;ze.side=sn,ze.needsUpdate=!0,qs(zt,Be,Fe,tt,ze,Ke),ze.side=Nn,ze.needsUpdate=!0,Dt=!0}}Dt===!0&&(re.updateMultisampleRenderTarget(le),re.updateRenderTargetMipmap(le)),v.setRenderTarget(Ze),v.setClearColor(P,L),v.toneMapping=ct})(fe,_e,F,J),ue&&D.viewport(S.copy(ue)),fe.length>0&&Ri(fe,F,J),_e.length>0&&Ri(_e,F,J),He.length>0&&Ri(He,F,J),D.buffers.depth.setTest(!0),D.buffers.depth.setMask(!0),D.buffers.color.setMask(!0),D.setPolygonOffset(!1)}function Ri(R,F,J){let ue=F.isScene===!0?F.overrideMaterial:null;for(let fe=0,_e=R.length;fe<_e;fe++){let He=R[fe],Le=He.object,ke=He.geometry,Be=ue===null?He.material:ue,Fe=He.group;Le.layers.test(J.layers)&&qs(Le,F,J,ke,Be,Fe)}}function qs(R,F,J,ue,fe,_e){R.onBeforeRender(v,F,J,ue,fe,_e),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),fe.onBeforeRender(v,F,J,ue,R,_e),fe.transparent===!0&&fe.side===2&&fe.forceSinglePass===!1?(fe.side=sn,fe.needsUpdate=!0,v.renderBufferDirect(J,F,ue,fe,R,_e),fe.side=yi,fe.needsUpdate=!0,v.renderBufferDirect(J,F,ue,fe,R,_e),fe.side=2):v.renderBufferDirect(J,F,ue,fe,R,_e),R.onAfterRender(v,F,J,ue,fe,_e)}function Ai(R,F,J){F.isScene!==!0&&(F=Z);let ue=ne.get(R),fe=f.state.lights,_e=f.state.shadowsArray,He=fe.state.version,Le=Ne.getParameters(R,fe.state,_e,F,J),ke=Ne.getProgramCacheKey(Le),Be=ue.programs;ue.environment=R.isMeshStandardMaterial?F.environment:null,ue.fog=F.fog,ue.envMap=(R.isMeshStandardMaterial?Se:ge).get(R.envMap||ue.environment),Be===void 0&&(R.addEventListener("dispose",It),Be=new Map,ue.programs=Be);let Fe=Be.get(ke);if(Fe!==void 0){if(ue.currentProgram===Fe&&ue.lightsStateVersion===He)return he(R,Le),Fe}else Le.uniforms=Ne.getUniforms(R),R.onBuild(J,Le,v),R.onBeforeCompile(Le,v),Fe=Ne.acquireProgram(Le,ke),Be.set(ke,Fe),ue.uniforms=Le.uniforms;let Ue=ue.uniforms;return(R.isShaderMaterial||R.isRawShaderMaterial)&&R.clipping!==!0||(Ue.clippingPlanes=ye.uniform),he(R,Le),ue.needsLights=(function(Ye){return Ye.isMeshLambertMaterial||Ye.isMeshToonMaterial||Ye.isMeshPhongMaterial||Ye.isMeshStandardMaterial||Ye.isShadowMaterial||Ye.isShaderMaterial&&Ye.lights===!0})(R),ue.lightsStateVersion=He,ue.needsLights&&(Ue.ambientLightColor.value=fe.state.ambient,Ue.lightProbe.value=fe.state.probe,Ue.directionalLights.value=fe.state.directional,Ue.directionalLightShadows.value=fe.state.directionalShadow,Ue.spotLights.value=fe.state.spot,Ue.spotLightShadows.value=fe.state.spotShadow,Ue.rectAreaLights.value=fe.state.rectArea,Ue.ltc_1.value=fe.state.rectAreaLTC1,Ue.ltc_2.value=fe.state.rectAreaLTC2,Ue.pointLights.value=fe.state.point,Ue.pointLightShadows.value=fe.state.pointShadow,Ue.hemisphereLights.value=fe.state.hemi,Ue.directionalShadowMap.value=fe.state.directionalShadowMap,Ue.directionalShadowMatrix.value=fe.state.directionalShadowMatrix,Ue.spotShadowMap.value=fe.state.spotShadowMap,Ue.spotLightMatrix.value=fe.state.spotLightMatrix,Ue.spotLightMap.value=fe.state.spotLightMap,Ue.pointShadowMap.value=fe.state.pointShadowMap,Ue.pointShadowMatrix.value=fe.state.pointShadowMatrix),ue.currentProgram=Fe,ue.uniformsList=null,Fe}function ee(R){if(R.uniformsList===null){let F=R.currentProgram.getUniforms();R.uniformsList=Ts.seqWithValue(F.seq,R.uniforms)}return R.uniformsList}function he(R,F){let J=ne.get(R);J.outputColorSpace=F.outputColorSpace,J.batching=F.batching,J.instancing=F.instancing,J.instancingColor=F.instancingColor,J.skinning=F.skinning,J.morphTargets=F.morphTargets,J.morphNormals=F.morphNormals,J.morphColors=F.morphColors,J.morphTargetsCount=F.morphTargetsCount,J.numClippingPlanes=F.numClippingPlanes,J.numIntersection=F.numClipIntersection,J.vertexAlphas=F.vertexAlphas,J.vertexTangents=F.vertexTangents,J.toneMapping=F.toneMapping}Dn.setAnimationLoop((function(R){gn&&gn(R)})),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(R){gn=R,gt.setAnimationLoop(R),R===null?Dn.stop():Dn.start()},gt.addEventListener("sessionstart",wn),gt.addEventListener("sessionend",an),this.render=function(R,F){if(F!==void 0&&F.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(b===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(F),F=gt.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,F,T),f=De.get(R,y.length),f.init(),y.push(f),W.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),I.setFromProjectionMatrix(W),j=this.localClippingEnabled,U=ye.init(this.clippingPlanes,j),g=xe.get(R,x.length),g.init(),x.push(g),qn(R,F,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(O,k),this.info.render.frame++,U===!0&&ye.beginShadows();let J=f.state.shadowsArray;if(Me.render(J,R,F),U===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset(),be.render(g,R),f.setupLights(v._useLegacyLights),F.isArrayCamera){let ue=F.cameras;for(let fe=0,_e=ue.length;fe<_e;fe++){let He=ue[fe];es(g,R,He,He.viewport)}}else es(g,R,F);T!==null&&(re.updateMultisampleRenderTarget(T),re.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(v,R,F),Oe.resetDefaultState(),A=-1,C=null,y.pop(),f=y.length>0?y[y.length-1]:null,x.pop(),g=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,F,J){ne.get(R.texture).__webglTexture=F,ne.get(R.depthTexture).__webglTexture=J;let ue=ne.get(R);ue.__hasExternalTextures=!0,ue.__hasExternalTextures&&(ue.__autoAllocateDepthBuffer=J===void 0,ue.__autoAllocateDepthBuffer||me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ue.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,F){let J=ne.get(R);J.__webglFramebuffer=F,J.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(R,F=0,J=0){T=R,M=F,E=J;let ue=!0,fe=null,_e=!1,He=!1;if(R){let Le=ne.get(R);Le.__useDefaultFramebuffer!==void 0?(D.bindFramebuffer(ae.FRAMEBUFFER,null),ue=!1):Le.__webglFramebuffer===void 0?re.setupRenderTarget(R):Le.__hasExternalTextures&&re.rebindTextures(R,ne.get(R.texture).__webglTexture,ne.get(R.depthTexture).__webglTexture);let ke=R.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(He=!0);let Be=ne.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(fe=Array.isArray(Be[F])?Be[F][J]:Be[F],_e=!0):fe=oe.isWebGL2&&R.samples>0&&re.useMultisampledRTT(R)===!1?ne.get(R).__webglMultisampledFramebuffer:Array.isArray(Be)?Be[J]:Be,S.copy(R.viewport),H.copy(R.scissor),_=R.scissorTest}else S.copy(z).multiplyScalar(B).floor(),H.copy($).multiplyScalar(B).floor(),_=de;if(D.bindFramebuffer(ae.FRAMEBUFFER,fe)&&oe.drawBuffers&&ue&&D.drawBuffers(R,fe),D.viewport(S),D.scissor(H),D.setScissorTest(_),_e){let Le=ne.get(R.texture);ae.framebufferTexture2D(ae.FRAMEBUFFER,ae.COLOR_ATTACHMENT0,ae.TEXTURE_CUBE_MAP_POSITIVE_X+F,Le.__webglTexture,J)}else if(He){let Le=ne.get(R.texture),ke=F||0;ae.framebufferTextureLayer(ae.FRAMEBUFFER,ae.COLOR_ATTACHMENT0,Le.__webglTexture,J||0,ke)}A=-1},this.readRenderTargetPixels=function(R,F,J,ue,fe,_e,He){if(!R||!R.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=ne.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&He!==void 0&&(Le=Le[He]),Le){D.bindFramebuffer(ae.FRAMEBUFFER,Le);try{let ke=R.texture,Be=ke.format,Fe=ke.type;if(Be!==Gn&&Ce.convert(Be)!==ae.getParameter(ae.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Ue=Fe===pr&&(me.has("EXT_color_buffer_half_float")||oe.isWebGL2&&me.has("EXT_color_buffer_float"));if(!(Fe===ki||Ce.convert(Fe)===ae.getParameter(ae.IMPLEMENTATION_COLOR_READ_TYPE)||Fe===pi&&(oe.isWebGL2||me.has("OES_texture_float")||me.has("WEBGL_color_buffer_float"))||Ue))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");F>=0&&F<=R.width-ue&&J>=0&&J<=R.height-fe&&ae.readPixels(F,J,ue,fe,Ce.convert(Be),Ce.convert(Fe),_e)}finally{let ke=T!==null?ne.get(T).__webglFramebuffer:null;D.bindFramebuffer(ae.FRAMEBUFFER,ke)}}},this.copyFramebufferToTexture=function(R,F,J=0){let ue=Math.pow(2,-J),fe=Math.floor(F.image.width*ue),_e=Math.floor(F.image.height*ue);re.setTexture2D(F,0),ae.copyTexSubImage2D(ae.TEXTURE_2D,J,0,0,R.x,R.y,fe,_e),D.unbindTexture()},this.copyTextureToTexture=function(R,F,J,ue=0){let fe=F.image.width,_e=F.image.height,He=Ce.convert(J.format),Le=Ce.convert(J.type);re.setTexture2D(J,0),ae.pixelStorei(ae.UNPACK_FLIP_Y_WEBGL,J.flipY),ae.pixelStorei(ae.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),ae.pixelStorei(ae.UNPACK_ALIGNMENT,J.unpackAlignment),F.isDataTexture?ae.texSubImage2D(ae.TEXTURE_2D,ue,R.x,R.y,fe,_e,He,Le,F.image.data):F.isCompressedTexture?ae.compressedTexSubImage2D(ae.TEXTURE_2D,ue,R.x,R.y,F.mipmaps[0].width,F.mipmaps[0].height,He,F.mipmaps[0].data):ae.texSubImage2D(ae.TEXTURE_2D,ue,R.x,R.y,He,Le,F.image),ue===0&&J.generateMipmaps&&ae.generateMipmap(ae.TEXTURE_2D),D.unbindTexture()},this.copyTextureToTexture3D=function(R,F,J,ue,fe=0){if(v.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let _e=R.max.x-R.min.x+1,He=R.max.y-R.min.y+1,Le=R.max.z-R.min.z+1,ke=Ce.convert(ue.format),Be=Ce.convert(ue.type),Fe;if(ue.isData3DTexture)re.setTexture3D(ue,0),Fe=ae.TEXTURE_3D;else{if(!ue.isDataArrayTexture&&!ue.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");re.setTexture2DArray(ue,0),Fe=ae.TEXTURE_2D_ARRAY}ae.pixelStorei(ae.UNPACK_FLIP_Y_WEBGL,ue.flipY),ae.pixelStorei(ae.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ue.premultiplyAlpha),ae.pixelStorei(ae.UNPACK_ALIGNMENT,ue.unpackAlignment);let Ue=ae.getParameter(ae.UNPACK_ROW_LENGTH),Ye=ae.getParameter(ae.UNPACK_IMAGE_HEIGHT),Ze=ae.getParameter(ae.UNPACK_SKIP_PIXELS),ct=ae.getParameter(ae.UNPACK_SKIP_ROWS),Dt=ae.getParameter(ae.UNPACK_SKIP_IMAGES),it=J.isCompressedTexture?J.mipmaps[fe]:J.image;ae.pixelStorei(ae.UNPACK_ROW_LENGTH,it.width),ae.pixelStorei(ae.UNPACK_IMAGE_HEIGHT,it.height),ae.pixelStorei(ae.UNPACK_SKIP_PIXELS,R.min.x),ae.pixelStorei(ae.UNPACK_SKIP_ROWS,R.min.y),ae.pixelStorei(ae.UNPACK_SKIP_IMAGES,R.min.z),J.isDataTexture||J.isData3DTexture?ae.texSubImage3D(Fe,fe,F.x,F.y,F.z,_e,He,Le,ke,Be,it.data):J.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ae.compressedTexSubImage3D(Fe,fe,F.x,F.y,F.z,_e,He,Le,ke,it.data)):ae.texSubImage3D(Fe,fe,F.x,F.y,F.z,_e,He,Le,ke,Be,it),ae.pixelStorei(ae.UNPACK_ROW_LENGTH,Ue),ae.pixelStorei(ae.UNPACK_IMAGE_HEIGHT,Ye),ae.pixelStorei(ae.UNPACK_SKIP_PIXELS,Ze),ae.pixelStorei(ae.UNPACK_SKIP_ROWS,ct),ae.pixelStorei(ae.UNPACK_SKIP_IMAGES,Dt),fe===0&&ue.generateMipmaps&&ae.generateMipmap(Fe),D.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?re.setTextureCube(R,0):R.isData3DTexture?re.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?re.setTexture2DArray(R,0):re.setTexture2D(R,0),D.unbindTexture()},this.resetState=function(){M=0,E=0,T=null,D.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===tc?"display-p3":"srgb",t.unpackColorSpace=mt.workingColorSpace===Ko?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Tt?zi:od}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===zi?Tt:ni}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},xl=class extends Vi{};xl.prototype.isWebGL1Renderer=!0;var Lo=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Te(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ls=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},_l=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Qt=new N,Io=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=On(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=On(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=On(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=On(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},yr=class extends Hn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ys,tr=new N,Es=new N,vs=new N,xs=new ve,nr=new ve,gd=new Qe,Kr=new N,ir=new N,Qr=new N,Ah=new ve,za=new ve,Ch=new ve,Do=class extends vt{constructor(e=new yr){if(super(),this.isSprite=!0,this.type="Sprite",ys===void 0){ys=new lt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _l(t,5);ys.setIndex([0,1,2,0,2,3]),ys.setAttribute("position",new Io(n,3,0,!1)),ys.setAttribute("uv",new Io(n,2,3,!1))}this.geometry=ys,this.material=e,this.center=new ve(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Es.setFromMatrixScale(this.matrixWorld),gd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),vs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Es.multiplyScalar(-vs.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;eo(Kr.set(-.5,-.5,0),vs,o,Es,i,r),eo(ir.set(.5,-.5,0),vs,o,Es,i,r),eo(Qr.set(.5,.5,0),vs,o,Es,i,r),Ah.set(0,0),za.set(1,0),Ch.set(1,1);let l=e.ray.intersectTriangle(Kr,ir,Qr,!1,tr);if(l===null&&(eo(ir.set(-.5,.5,0),vs,o,Es,i,r),za.set(0,1),l=e.ray.intersectTriangle(Kr,Qr,ir,!1,tr),l===null))return;let h=e.ray.origin.distanceTo(tr);h<e.near||h>e.far||t.push({distance:h,point:tr.clone(),uv:fi.getInterpolation(tr,Kr,ir,Qr,Ah,za,Ch,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function eo(s,e,t,n,i,r){xs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(nr.x=r*xs.x-i*xs.y,nr.y=i*xs.x+r*xs.y):nr.copy(xs),s.copy(e),s.x+=nr.x,s.y+=nr.y,s.applyMatrix4(gd)}var R0=new N,A0=new N;var C0=new N,P0=new yt,H0=new yt,L0=new N,I0=new Qe,D0=new N,N0=new Pn,U0=new Qe,B0=new si;var No=class extends pn{constructor(e=null,t=1,n=1,i,r,o,l,h,a=1003,c=1003,d,u){super(null,o,l,h,a,c,i,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},G0=new Qe,k0=new Qe;var Uo=class extends Ut{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_s=new Qe,Ph=new Qe,to=[],Hh=new mn,zp=new Qe,sr=new w,rr=new Pn,vn=class extends w{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Uo(new Float32Array(16*n),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,zp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),Hh.copy(e.boundingBox).applyMatrix4(_s),this.boundingBox.union(Hh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),rr.copy(e.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(sr.geometry=this.geometry,sr.material=this.material,sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(n),e.ray.intersectsSphere(rr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,_s),Ph.multiplyMatrices(n,_s),sr.matrixWorld=Ph,sr.raycast(e,to);for(let o=0,l=to.length;o<l;o++){let h=to[o];h.instanceId=r,h.object=this,t.push(h)}to.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Uo(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ml=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let r=n[this.index];i.push(r),this.index++,r.start=e.start,r.count=e.count,r.z=t}reset(){this.list.length=0,this.index=0}};var O0=new Qe,F0=new Qe,z0=new Qe,V0=new Qe,W0=new Hs,$0=new mn,X0=new Pn,j0=new N,q0=new Ml,Y0=new w;var Bo=class extends Hn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Lh=new N,Ih=new N,Dh=new Qe,Va=new si,no=new Pn,wl=class extends vt{constructor(e=new lt,t=new Bo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Lh.fromBufferAttribute(t,i-1),Ih.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Lh.distanceTo(Ih);e.setAttribute("lineDistance",new $e(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(i),no.radius+=r,e.ray.intersectsSphere(no)===!1)return;Dh.copy(i).invert(),Va.copy(e.ray).applyMatrix4(Dh);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=l*l,a=new N,c=new N,d=new N,u=new N,p=this.isLineSegments?2:1,m=n.index,g=n.attributes.position;if(m!==null)for(let f=Math.max(0,o.start),x=Math.min(m.count,o.start+o.count)-1;f<x;f+=p){let y=m.getX(f),v=m.getX(f+1);if(a.fromBufferAttribute(g,y),c.fromBufferAttribute(g,v),Va.distanceSqToSegment(a,c,u,d)>h)continue;u.applyMatrix4(this.matrixWorld);let b=e.ray.origin.distanceTo(u);b<e.near||b>e.far||t.push({distance:b,point:d.clone().applyMatrix4(this.matrixWorld),index:f,face:null,faceIndex:null,object:this})}else for(let f=Math.max(0,o.start),x=Math.min(g.count,o.start+o.count)-1;f<x;f+=p){if(a.fromBufferAttribute(g,f),c.fromBufferAttribute(g,f+1),Va.distanceSqToSegment(a,c,u,d)>h)continue;u.applyMatrix4(this.matrixWorld);let y=e.ray.origin.distanceTo(u);y<e.near||y>e.far||t.push({distance:y,point:d.clone().applyMatrix4(this.matrixWorld),index:f,face:null,faceIndex:null,object:this})}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let o=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}},Nh=new N,Uh=new N,bl=class extends wl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Nh.fromBufferAttribute(t,i),Uh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Nh.distanceTo(Uh);e.setAttribute("lineDistance",new $e(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var vi=class extends Hn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bh=new Qe,Tl=new si,io=new Pn,so=new N,Wi=class extends vt{constructor(e=new lt,t=new vi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(i),io.radius+=r,e.ray.intersectsSphere(io)===!1)return;Bh.copy(i).invert(),Tl.copy(e.ray).applyMatrix4(Bh);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=l*l,a=n.index,c=n.attributes.position;if(a!==null)for(let d=Math.max(0,o.start),u=Math.min(a.count,o.start+o.count);d<u;d++){let p=a.getX(d);so.fromBufferAttribute(c,p),Gh(so,p,h,i,e,t,this)}else for(let d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);d<u;d++)so.fromBufferAttribute(c,d),Gh(so,d,h,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let o=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}};function Gh(s,e,t,n,i,r,o){let l=Tl.distanceSqToPoint(s);if(l<t){let h=new N;Tl.closestPointToPoint(s,h),h.applyMatrix4(n);let a=i.ray.origin.distanceTo(h);if(a<i.near||a>i.far)return;r.push({distance:a,distanceToRay:Math.sqrt(l),point:h,index:e,face:null,object:o})}}var $i=class extends pn{constructor(e,t,n,i,r,o,l,h,a){super(e,t,n,i,r,o,l,h,a),this.isCanvasTexture=!0,this.needsUpdate=!0}},xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;o=t||e*n[r-1];let l,h=0,a=r-1;for(;h<=a;)if(i=Math.floor(h+(a-h)/2),l=n[i]-o,l<0)h=i+1;else{if(!(l>0)){a=i;break}a=i-1}if(i=a,n[i]===o)return i/(r-1);let c=n[i];return(i+(o-c)/(n[i+1]-c))/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),l=this.getPoint(r),h=t||(o.isVector2?new ve:new N);return h.copy(l).sub(o).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new N,i=[],r=[],o=[],l=new N,h=new Qe;for(let p=0;p<=e;p++){let m=p/e;i[p]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let a=Number.MAX_VALUE,c=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);c<=a&&(a=c,n.set(1,0,0)),d<=a&&(a=d,n.set(0,1,0)),u<=a&&n.set(0,0,1),l.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],l),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),l.crossVectors(i[p-1],i[p]),l.length()>Number.EPSILON){l.normalize();let m=Math.acos(kt(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(h.makeRotationAxis(l,m))}o[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(kt(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(l.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(h.makeRotationAxis(i[m],p*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Er=class extends xn{constructor(e=0,t=0,n=1,i=1,r=0,o=2*Math.PI,l=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=h}getPoint(e,t){let n=t||new ve,i=2*Math.PI,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(r=o?0:i),this.aClockwise!==!0||o||(r===i?r=-i:r-=i);let l=this.aStartAngle+e*r,h=this.aX+this.xRadius*Math.cos(l),a=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=h-this.aX,p=a-this.aY;h=u*c-p*d+this.aX,a=u*d+p*c+this.aY}return n.set(h,a)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Sl=class extends Er{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ic(){let s=0,e=0,t=0,n=0;function i(r,o,l,h){s=r,e=l,t=-3*r+3*o-2*l-h,n=2*r-2*o+l+h}return{initCatmullRom:function(r,o,l,h,a){i(o,l,a*(l-r),a*(h-o))},initNonuniformCatmullRom:function(r,o,l,h,a,c,d){let u=(o-r)/a-(l-r)/(a+c)+(l-o)/c,p=(l-o)/c-(h-o)/(c+d)+(h-l)/d;u*=c,p*=c,i(o,l,u,p)},calc:function(r){let o=r*r;return s+e*r+t*o+n*(o*r)}}}var ro=new N,Wa=new ic,$a=new ic,Xa=new ic,Rl=class extends xn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new N){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,l,h,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1),this.closed||a>0?l=i[(a-1)%r]:(ro.subVectors(i[0],i[1]).add(i[0]),l=ro);let d=i[a%r],u=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(ro.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ro),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(h),p);g<1e-4&&(g=1),m<1e-4&&(m=g),f<1e-4&&(f=g),Wa.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,m,g,f),$a.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,m,g,f),Xa.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,m,g,f)}else this.curveType==="catmullrom"&&(Wa.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),$a.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Xa.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(Wa.calc(c),$a.calc(c),Xa.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new N().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function kh(s,e,t,n,i){let r=.5*(n-e),o=.5*(i-t),l=s*s;return(2*t-2*n+r+o)*(s*l)+(-3*t+3*n-2*r-o)*l+r*s+t}function hr(s,e,t,n){return(function(i,r){let o=1-i;return o*o*r})(s,e)+(function(i,r){return 2*(1-i)*i*r})(s,t)+(function(i,r){return i*i*r})(s,n)}function dr(s,e,t,n,i){return(function(r,o){let l=1-r;return l*l*l*o})(s,e)+(function(r,o){let l=1-r;return 3*l*l*r*o})(s,t)+(function(r,o){return 3*(1-r)*r*r*o})(s,n)+(function(r,o){return r*r*r*o})(s,i)}var Go=class extends xn{constructor(e=new ve,t=new ve,n=new ve,i=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ve){let n=t,i=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(dr(e,i.x,r.x,o.x,l.x),dr(e,i.y,r.y,o.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Al=class extends xn{constructor(e=new N,t=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new N){let n=t,i=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(dr(e,i.x,r.x,o.x,l.x),dr(e,i.y,r.y,o.y,l.y),dr(e,i.z,r.z,o.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ko=class extends xn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cl=class extends xn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends xn{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(hr(e,i.x,r.x,o.x),hr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fo=class extends xn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(hr(e,i.x,r.x,o.x),hr(e,i.y,r.y,o.y),hr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),l=r-o,h=i[o===0?o:o-1],a=i[o],c=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(kh(l,h.x,a.x,c.x,d.x),kh(l,h.y,a.y,c.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ve().fromArray(i))}return this}},Vo=Object.freeze({__proto__:null,ArcCurve:Sl,CatmullRomCurve3:Rl,CubicBezierCurve:Go,CubicBezierCurve3:Al,EllipseCurve:Er,LineCurve:ko,LineCurve3:Cl,QuadraticBezierCurve:Oo,QuadraticBezierCurve3:Fo,SplineCurve:zo}),Pl=class extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,l=this.curves[r],h=l.getLength(),a=h===0?0:1-o/h;return l.getPointAt(a,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],l=o.isEllipseCurve?2*e:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,h=o.getPoints(l);for(let a=0;a<h.length;a++){let c=h[a];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Vo[i.type]().fromJSON(i))}return this}},vr=class extends Pl{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ko(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Oo(this.currentPoint.clone(),new ve(e,t),new ve(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let l=new Go(this.currentPoint.clone(),new ve(e,t),new ve(n,i),new ve(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new zo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+l,t+h,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,l,h){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+a,t+c,n,i,r,o,l,h),this}absellipse(e,t,n,i,r,o,l,h){let a=new Er(e,t,n,i,r,o,l,h);if(this.curves.length>0){let d=a.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(a);let c=a.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Wo=class s extends lt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=kt(i,0,2*Math.PI);let r=[],o=[],l=[],h=[],a=[],c=1/t,d=new N,u=new ve,p=new N,m=new N,g=new N,f=0,x=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:f=e[y+1].x-e[y].x,x=e[y+1].y-e[y].y,p.x=1*x,p.y=-f,p.z=0*x,g.copy(p),p.normalize(),h.push(p.x,p.y,p.z);break;case e.length-1:h.push(g.x,g.y,g.z);break;default:f=e[y+1].x-e[y].x,x=e[y+1].y-e[y].y,p.x=1*x,p.y=-f,p.z=0*x,m.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),h.push(p.x,p.y,p.z),g.copy(m)}for(let y=0;y<=t;y++){let v=n+y*c*i,b=Math.sin(v),M=Math.cos(v);for(let E=0;E<=e.length-1;E++){d.x=e[E].x*b,d.y=e[E].y,d.z=e[E].x*M,o.push(d.x,d.y,d.z),u.x=y/t,u.y=E/(e.length-1),l.push(u.x,u.y);let T=h[3*E+0]*b,A=h[3*E+1],C=h[3*E+0]*M;a.push(T,A,C)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let b=v+y*e.length,M=b,E=b+e.length,T=b+e.length+1,A=b+1;r.push(M,E,A),r.push(T,A,E)}this.setIndex(r),this.setAttribute("position",new $e(o,3)),this.setAttribute("uv",new $e(l,2)),this.setAttribute("normal",new $e(a,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Hl=class s extends Wo{constructor(e=1,t=1,n=4,i=8){let r=new vr;r.absarc(0,-t/2,e,1.5*Math.PI,0),r.absarc(0,t/2,e,0,.5*Math.PI),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},Is=class s extends lt{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],l=[],h=[],a=new N,c=new ve;o.push(0,0,0),l.push(0,0,1),h.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=n+d/t*i;a.x=e*Math.cos(p),a.y=e*Math.sin(p),o.push(a.x,a.y,a.z),l.push(0,0,1),c.x=(o[u]/e+1)/2,c.y=(o[u+1]/e+1)/2,h.push(c.x,c.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(l,3)),this.setAttribute("uv",new $e(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},te=class s extends lt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,l=0,h=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:h};let a=this;i=Math.floor(i),r=Math.floor(r);let c=[],d=[],u=[],p=[],m=0,g=[],f=n/2,x=0;function y(v){let b=m,M=new ve,E=new N,T=0,A=v===!0?e:t,C=v===!0?1:-1;for(let H=1;H<=i;H++)d.push(0,f*C,0),u.push(0,C,0),p.push(.5,.5),m++;let S=m;for(let H=0;H<=i;H++){let _=H/i*h+l,P=Math.cos(_),L=Math.sin(_);E.x=A*L,E.y=f*C,E.z=A*P,d.push(E.x,E.y,E.z),u.push(0,C,0),M.x=.5*P+.5,M.y=.5*L*C+.5,p.push(M.x,M.y),m++}for(let H=0;H<i;H++){let _=b+H,P=S+H;v===!0?c.push(P,P+1,_):c.push(P+1,P,_),T+=3}a.addGroup(x,T,v===!0?1:2),x+=T}(function(){let v=new N,b=new N,M=0,E=(t-e)/n;for(let T=0;T<=r;T++){let A=[],C=T/r,S=C*(t-e)+e;for(let H=0;H<=i;H++){let _=H/i,P=_*h+l,L=Math.sin(P),G=Math.cos(P);b.x=S*L,b.y=-C*n+f,b.z=S*G,d.push(b.x,b.y,b.z),v.set(L,E,G).normalize(),u.push(v.x,v.y,v.z),p.push(_,1-C),A.push(m++)}g.push(A)}for(let T=0;T<i;T++)for(let A=0;A<r;A++){let C=g[A][T],S=g[A+1][T],H=g[A+1][T+1],_=g[A][T+1];c.push(C,S,_),c.push(S,H,_),M+=6}a.addGroup(x,M,0),x+=M})(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new $e(d,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},et=class s extends te{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,l=2*Math.PI){super(0,e,t,n,i,r,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xi=class s extends lt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];function l(u,p,m,g){let f=g+1,x=[];for(let y=0;y<=f;y++){x[y]=[];let v=u.clone().lerp(m,y/f),b=p.clone().lerp(m,y/f),M=f-y;for(let E=0;E<=M;E++)x[y][E]=E===0&&y===f?v:v.clone().lerp(b,E/M)}for(let y=0;y<f;y++)for(let v=0;v<2*(f-y)-1;v++){let b=Math.floor(v/2);v%2==0?(h(x[y][b+1]),h(x[y+1][b]),h(x[y][b])):(h(x[y][b+1]),h(x[y+1][b+1]),h(x[y+1][b]))}}function h(u){r.push(u.x,u.y,u.z)}function a(u,p){let m=3*u;p.x=e[m+0],p.y=e[m+1],p.z=e[m+2]}function c(u,p,m,g){g<0&&u.x===1&&(o[p]=u.x-1),m.x===0&&m.z===0&&(o[p]=g/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let p=new N,m=new N,g=new N;for(let f=0;f<t.length;f+=3)a(t[f+0],p),a(t[f+1],m),a(t[f+2],g),l(p,m,g,u)})(i),(function(u){let p=new N;for(let m=0;m<r.length;m+=3)p.x=r[m+0],p.y=r[m+1],p.z=r[m+2],p.normalize().multiplyScalar(u),r[m+0]=p.x,r[m+1]=p.y,r[m+2]=p.z})(n),(function(){let u=new N;for(let m=0;m<r.length;m+=3){u.x=r[m+0],u.y=r[m+1],u.z=r[m+2];let g=d(u)/2/Math.PI+.5,f=(p=u,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);o.push(g,1-f)}var p;(function(){let m=new N,g=new N,f=new N,x=new N,y=new ve,v=new ve,b=new ve;for(let M=0,E=0;M<r.length;M+=9,E+=6){m.set(r[M+0],r[M+1],r[M+2]),g.set(r[M+3],r[M+4],r[M+5]),f.set(r[M+6],r[M+7],r[M+8]),y.set(o[E+0],o[E+1]),v.set(o[E+2],o[E+3]),b.set(o[E+4],o[E+5]),x.copy(m).add(g).add(f).divideScalar(3);let T=d(x);c(y,E+0,m,T),c(v,E+2,g,T),c(b,E+4,f,T)}})(),(function(){for(let m=0;m<o.length;m+=6){let g=o[m+0],f=o[m+2],x=o[m+4],y=Math.max(g,f,x),v=Math.min(g,f,x);y>.9&&v<.1&&(g<.2&&(o[m+0]+=1),f<.2&&(o[m+2]+=1),x<.2&&(o[m+4]+=1))}})()})(),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(r.slice(),3)),this.setAttribute("uv",new $e(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},St=class s extends Xi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},oo=new N,ao=new N,ja=new N,lo=new fi,Ll=class extends lt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(ws*t),o=e.getIndex(),l=e.getAttribute("position"),h=o?o.count:l.count,a=[0,0,0],c=["a","b","c"],d=new Array(3),u={},p=[];for(let m=0;m<h;m+=3){o?(a[0]=o.getX(m),a[1]=o.getX(m+1),a[2]=o.getX(m+2)):(a[0]=m,a[1]=m+1,a[2]=m+2);let{a:g,b:f,c:x}=lo;if(g.fromBufferAttribute(l,a[0]),f.fromBufferAttribute(l,a[1]),x.fromBufferAttribute(l,a[2]),lo.getNormal(ja),d[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,d[1]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,d[2]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let y=0;y<3;y++){let v=(y+1)%3,b=d[y],M=d[v],E=lo[c[y]],T=lo[c[v]],A=`${b}_${M}`,C=`${M}_${b}`;C in u&&u[C]?(ja.dot(u[C].normal)<=r&&(p.push(E.x,E.y,E.z),p.push(T.x,T.y,T.z)),u[C]=null):A in u||(u[A]={index0:a[y],index1:a[v],normal:ja.clone()})}}for(let m in u)if(u[m]){let{index0:g,index1:f}=u[m];oo.fromBufferAttribute(l,g),ao.fromBufferAttribute(l,f),p.push(oo.x,oo.y,oo.z),p.push(ao.x,ao.y,ao.z)}this.setAttribute("position",new $e(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},oi=class extends vr{constructor(e){super(e),this.uuid=Fn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new vr().fromJSON(i))}return this}},Vp=function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Oh(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let l,h,a,c,d,u,p;if(n&&(r=(function(m,g,f,x){let y=[],v,b,M,E,T;for(v=0,b=g.length;v<b;v++)M=g[v]*x,E=v<b-1?g[v+1]*x:m.length,T=Oh(m,M,E,x,!1),T===T.next&&(T.steiner=!0),y.push(Jp(T));for(y.sort(qp),v=0;v<y.length;v++)f=Yp(y[v],f);return f})(s,e,r,t)),s.length>80*t){l=a=s[0],h=c=s[1];for(let m=t;m<i;m+=t)d=s[m],u=s[m+1],d<l&&(l=d),u<h&&(h=u),d>a&&(a=d),u>c&&(c=u);p=Math.max(a-l,c-h),p=p!==0?32767/p:0}return xr(r,o,t,l,h,p,0),o};function Oh(s,e,t,n,i){let r,o;if(i===(function(l,h,a,c){let d=0;for(let u=h,p=a-c;u<a;u+=c)d+=(l[p]-l[u])*(l[u+1]+l[p+1]),p=u;return d})(s,e,t,n)>0)for(r=e;r<t;r+=n)o=Fh(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=Fh(r,s[r],s[r+1],o);return o&&ea(o,o.next)&&(Mr(o),o=o.next),o}function ji(s,e){if(!s)return s;e||(e=s);let t,n=s;do if(t=!1,n.steiner||!ea(n,n.next)&&bt(n.prev,n,n.next)!==0)n=n.next;else{if(Mr(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function xr(s,e,t,n,i,r,o){if(!s)return;!o&&r&&(function(c,d,u,p){let m=c;do m.z===0&&(m.z=Il(m.x,m.y,d,u,p)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==c);m.prevZ.nextZ=null,m.prevZ=null,(function(g){let f,x,y,v,b,M,E,T,A=1;do{for(x=g,g=null,b=null,M=0;x;){for(M++,y=x,E=0,f=0;f<A&&(E++,y=y.nextZ,y);f++);for(T=A;E>0||T>0&&y;)E!==0&&(T===0||!y||x.z<=y.z)?(v=x,x=x.nextZ,E--):(v=y,y=y.nextZ,T--),b?b.nextZ=v:g=v,v.prevZ=b,b=v;x=y}b.nextZ=null,A*=2}while(M>1)})(m)})(s,n,i,r);let l,h,a=s;for(;s.prev!==s.next;)if(l=s.prev,h=s.next,r?$p(s,n,i,r):Wp(s))e.push(l.i/t|0),e.push(s.i/t|0),e.push(h.i/t|0),Mr(s),s=h.next,a=h.next;else if((s=h)===a){o?o===1?xr(s=Xp(ji(s),e,t),e,t,n,i,r,2):o===2&&jp(s,e,t,n,i,r):xr(ji(s),e,t,n,i,r,1);break}}function Wp(s){let e=s.prev,t=s,n=s.next;if(bt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,l=e.y,h=t.y,a=n.y,c=i<r?i<o?i:o:r<o?r:o,d=l<h?l<a?l:a:h<a?h:a,u=i>r?i>o?i:o:r>o?r:o,p=l>h?l>a?l:a:h>a?h:a,m=n.next;for(;m!==e;){if(m.x>=c&&m.x<=u&&m.y>=d&&m.y<=p&&Ms(i,l,r,h,o,a,m.x,m.y)&&bt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function $p(s,e,t,n){let i=s.prev,r=s,o=s.next;if(bt(i,r,o)>=0)return!1;let l=i.x,h=r.x,a=o.x,c=i.y,d=r.y,u=o.y,p=l<h?l<a?l:a:h<a?h:a,m=c<d?c<u?c:u:d<u?d:u,g=l>h?l>a?l:a:h>a?h:a,f=c>d?c>u?c:u:d>u?d:u,x=Il(p,m,e,t,n),y=Il(g,f,e,t,n),v=s.prevZ,b=s.nextZ;for(;v&&v.z>=x&&b&&b.z<=y;){if(v.x>=p&&v.x<=g&&v.y>=m&&v.y<=f&&v!==i&&v!==o&&Ms(l,c,h,d,a,u,v.x,v.y)&&bt(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=p&&b.x<=g&&b.y>=m&&b.y<=f&&b!==i&&b!==o&&Ms(l,c,h,d,a,u,b.x,b.y)&&bt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=x;){if(v.x>=p&&v.x<=g&&v.y>=m&&v.y<=f&&v!==i&&v!==o&&Ms(l,c,h,d,a,u,v.x,v.y)&&bt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=y;){if(b.x>=p&&b.x<=g&&b.y>=m&&b.y<=f&&b!==i&&b!==o&&Ms(l,c,h,d,a,u,b.x,b.y)&&bt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Xp(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!ea(i,r)&&yd(i,n,n.next,r)&&_r(i,r)&&_r(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Mr(n),Mr(n.next),n=s=r),n=n.next}while(n!==s);return ji(n)}function jp(s,e,t,n,i,r){let o=s;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&Kp(o,l)){let h=Ed(o,l);return o=ji(o,o.next),h=ji(h,h.next),xr(o,e,t,n,i,r,0),void xr(h,e,t,n,i,r,0)}l=l.next}o=o.next}while(o!==s)}function qp(s,e){return s.x-e.x}function Yp(s,e){let t=(function(i,r){let o,l=r,h=-1/0,a=i.x,c=i.y;do{if(c<=l.y&&c>=l.next.y&&l.next.y!==l.y){let f=l.x+(c-l.y)*(l.next.x-l.x)/(l.next.y-l.y);if(f<=a&&f>h&&(h=f,o=l.x<l.next.x?l:l.next,f===a))return o}l=l.next}while(l!==r);if(!o)return null;let d=o,u=o.x,p=o.y,m,g=1/0;l=o;do a>=l.x&&l.x>=u&&a!==l.x&&Ms(c<p?a:h,c,u,p,c<p?h:a,c,l.x,l.y)&&(m=Math.abs(c-l.y)/(a-l.x),_r(l,i)&&(m<g||m===g&&(l.x>o.x||l.x===o.x&&Zp(o,l)))&&(o=l,g=m)),l=l.next;while(l!==d);return o})(s,e);if(!t)return e;let n=Ed(t,s);return ji(n,n.next),ji(t,t.next)}function Zp(s,e){return bt(s.prev,s,e.prev)<0&&bt(e.next,s,s.next)<0}function Il(s,e,t,n,i){return(s=1431655765&((s=858993459&((s=252645135&((s=16711935&((s=(s-t)*i|0)|s<<8))|s<<4))|s<<2))|s<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Jp(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Ms(s,e,t,n,i,r,o,l){return(i-o)*(e-l)>=(s-o)*(r-l)&&(s-o)*(n-l)>=(t-o)*(e-l)&&(t-o)*(r-l)>=(i-o)*(n-l)}function Kp(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&yd(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(s,e)&&(_r(s,e)&&_r(e,s)&&(function(t,n){let i=t,r=!1,o=(t.x+n.x)/2,l=(t.y+n.y)/2;do i.y>l!=i.next.y>l&&i.next.y!==i.y&&o<(i.next.x-i.x)*(l-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==t);return r})(s,e)&&(bt(s.prev,s,e.prev)||bt(s,e.prev,e))||ea(s,e)&&bt(s.prev,s,s.next)>0&&bt(e.prev,e,e.next)>0)}function bt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function ea(s,e){return s.x===e.x&&s.y===e.y}function yd(s,e,t,n){let i=ho(bt(s,e,t)),r=ho(bt(s,e,n)),o=ho(bt(t,n,s)),l=ho(bt(t,n,e));return i!==r&&o!==l||!(i!==0||!co(s,t,e))||!(r!==0||!co(s,n,e))||!(o!==0||!co(t,s,n))||!(l!==0||!co(t,e,n))}function co(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function ho(s){return s>0?1:s<0?-1:0}function _r(s,e){return bt(s.prev,s,s.next)<0?bt(s,e,s.next)>=0&&bt(s,s.prev,e)>=0:bt(s,e,s.prev)<0||bt(s,s.next,e)<0}function Ed(s,e){let t=new Dl(s.i,s.x,s.y),n=new Dl(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Fh(s,e,t,n){let i=new Dl(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Mr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Dl(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var gi=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return .5*n}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];zh(e),Vh(n,e);let o=e.length;t.forEach(zh);for(let h=0;h<t.length;h++)i.push(o),o+=t[h].length,Vh(n,t[h]);let l=Vp(n,i);for(let h=0;h<l.length;h+=3)r.push(l.slice(h,h+3));return r}};function zh(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Vh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var xi=class s extends lt{constructor(e=new oi([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let l=0,h=e.length;l<h;l++)o(e[l]);function o(l){let h=[],a=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Qp,v,b,M,E,T,A=!1;x&&(v=x.getSpacedPoints(c),A=!0,u=!1,b=x.computeFrenetFrames(c,!1),M=new N,E=new N,T=new N),u||(f=0,p=0,m=0,g=0);let C=l.extractPoints(a),S=C.shape,H=C.holes;if(!gi.isClockWise(S)){S=S.reverse();for(let Y=0,Z=H.length;Y<Z;Y++){let se=H[Y];gi.isClockWise(se)&&(H[Y]=se.reverse())}}let _=gi.triangulateShape(S,H),P=S;for(let Y=0,Z=H.length;Y<Z;Y++){let se=H[Y];S=S.concat(se)}function L(Y,Z,se){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(Z,se)}let G=S.length,X=_.length;function B(Y,Z,se){let me,oe,D,pe=Y.x-Z.x,ne=Y.y-Z.y,re=se.x-Y.x,ge=se.y-Y.y,Se=pe*pe+ne*ne,Ae=pe*ge-ne*re;if(Math.abs(Ae)>Number.EPSILON){let Ie=Math.sqrt(Se),Xe=Math.sqrt(re*re+ge*ge),Ne=Z.x-ne/Ie,Q=Z.y+pe/Ie,xe=((se.x-ge/Xe-Ne)*ge-(se.y+re/Xe-Q)*re)/(pe*ge-ne*re);me=Ne+pe*xe-Y.x,oe=Q+ne*xe-Y.y;let De=me*me+oe*oe;if(De<=2)return new ve(me,oe);D=Math.sqrt(De/2)}else{let Ie=!1;pe>Number.EPSILON?re>Number.EPSILON&&(Ie=!0):pe<-Number.EPSILON?re<-Number.EPSILON&&(Ie=!0):Math.sign(ne)===Math.sign(ge)&&(Ie=!0),Ie?(me=-ne,oe=pe,D=Math.sqrt(Se)):(me=pe,oe=ne,D=Math.sqrt(Se/2))}return new ve(me/D,oe/D)}let O=[];for(let Y=0,Z=P.length,se=Z-1,me=Y+1;Y<Z;Y++,se++,me++)se===Z&&(se=0),me===Z&&(me=0),O[Y]=B(P[Y],P[se],P[me]);let k=[],z,$=O.concat();for(let Y=0,Z=H.length;Y<Z;Y++){let se=H[Y];z=[];for(let me=0,oe=se.length,D=oe-1,pe=me+1;me<oe;me++,D++,pe++)D===oe&&(D=0),pe===oe&&(pe=0),z[me]=B(se[me],se[D],se[pe]);k.push(z),$=$.concat(z)}for(let Y=0;Y<f;Y++){let Z=Y/f,se=p*Math.cos(Z*Math.PI/2),me=m*Math.sin(Z*Math.PI/2)+g;for(let oe=0,D=P.length;oe<D;oe++){let pe=L(P[oe],O[oe],me);U(pe.x,pe.y,-se)}for(let oe=0,D=H.length;oe<D;oe++){let pe=H[oe];z=k[oe];for(let ne=0,re=pe.length;ne<re;ne++){let ge=L(pe[ne],z[ne],me);U(ge.x,ge.y,-se)}}}let de=m+g;for(let Y=0;Y<G;Y++){let Z=u?L(S[Y],$[Y],de):S[Y];A?(E.copy(b.normals[0]).multiplyScalar(Z.x),M.copy(b.binormals[0]).multiplyScalar(Z.y),T.copy(v[0]).add(E).add(M),U(T.x,T.y,T.z)):U(Z.x,Z.y,0)}for(let Y=1;Y<=c;Y++)for(let Z=0;Z<G;Z++){let se=u?L(S[Z],$[Z],de):S[Z];A?(E.copy(b.normals[Y]).multiplyScalar(se.x),M.copy(b.binormals[Y]).multiplyScalar(se.y),T.copy(v[Y]).add(E).add(M),U(T.x,T.y,T.z)):U(se.x,se.y,d/c*Y)}for(let Y=f-1;Y>=0;Y--){let Z=Y/f,se=p*Math.cos(Z*Math.PI/2),me=m*Math.sin(Z*Math.PI/2)+g;for(let oe=0,D=P.length;oe<D;oe++){let pe=L(P[oe],O[oe],me);U(pe.x,pe.y,d+se)}for(let oe=0,D=H.length;oe<D;oe++){let pe=H[oe];z=k[oe];for(let ne=0,re=pe.length;ne<re;ne++){let ge=L(pe[ne],z[ne],me);A?U(ge.x,ge.y+v[c-1].y,v[c-1].x+se):U(ge.x,ge.y,d+se)}}}function I(Y,Z){let se=Y.length;for(;--se>=0;){let me=se,oe=se-1;oe<0&&(oe=Y.length-1);for(let D=0,pe=c+2*f;D<pe;D++){let ne=G*D,re=G*(D+1);le(Z+me+ne,Z+oe+ne,Z+oe+re,Z+me+re)}}}function U(Y,Z,se){h.push(Y),h.push(Z),h.push(se)}function j(Y,Z,se){W(Y),W(Z),W(se);let me=i.length/3,oe=y.generateTopUV(n,i,me-3,me-2,me-1);ce(oe[0]),ce(oe[1]),ce(oe[2])}function le(Y,Z,se,me){W(Y),W(Z),W(me),W(Z),W(se),W(me);let oe=i.length/3,D=y.generateSideWallUV(n,i,oe-6,oe-3,oe-2,oe-1);ce(D[0]),ce(D[1]),ce(D[3]),ce(D[1]),ce(D[2]),ce(D[3])}function W(Y){i.push(h[3*Y+0]),i.push(h[3*Y+1]),i.push(h[3*Y+2])}function ce(Y){r.push(Y.x),r.push(Y.y)}(function(){let Y=i.length/3;if(u){let Z=0,se=G*Z;for(let me=0;me<X;me++){let oe=_[me];j(oe[2]+se,oe[1]+se,oe[0]+se)}Z=c+2*f,se=G*Z;for(let me=0;me<X;me++){let oe=_[me];j(oe[0]+se,oe[1]+se,oe[2]+se)}}else{for(let Z=0;Z<X;Z++){let se=_[Z];j(se[2],se[1],se[0])}for(let Z=0;Z<X;Z++){let se=_[Z];j(se[0]+G*c,se[1]+G*c,se[2]+G*c)}}n.addGroup(Y,i.length/3-Y,0)})(),(function(){let Y=i.length/3,Z=0;I(P,Z),Z+=P.length;for(let se=0,me=H.length;se<me;se++){let oe=H[se];I(oe,Z),Z+=oe.length}n.addGroup(Y,i.length/3-Y,1)})()}this.setAttribute("position",new $e(i,3)),this.setAttribute("uv",new $e(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let r=0,o=t.length;r<o;r++){let l=t[r];i.shapes.push(l.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let l=t[e.shapes[r]];n.push(l)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Vo[i.type]().fromJSON(i)),new s(n,e.options)}},Qp={generateTopUV:function(s,e,t,n,i){let r=e[3*t],o=e[3*t+1],l=e[3*n],h=e[3*n+1],a=e[3*i],c=e[3*i+1];return[new ve(r,o),new ve(l,h),new ve(a,c)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[3*t],l=e[3*t+1],h=e[3*t+2],a=e[3*n],c=e[3*n+1],d=e[3*n+2],u=e[3*i],p=e[3*i+1],m=e[3*i+2],g=e[3*r],f=e[3*r+1],x=e[3*r+2];return Math.abs(l-c)<Math.abs(o-a)?[new ve(o,1-h),new ve(a,1-d),new ve(u,1-m),new ve(g,1-x)]:[new ve(l,1-h),new ve(c,1-d),new ve(p,1-m),new ve(f,1-x)]}},wr=class s extends Xi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Ht=class s extends Xi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},br=class s extends lt{constructor(e=.5,t=1,n=32,i=1,r=0,o=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n);let l=[],h=[],a=[],c=[],d=e,u=(t-e)/(i=Math.max(1,i)),p=new N,m=new ve;for(let g=0;g<=i;g++){for(let f=0;f<=n;f++){let x=r+f/n*o;p.x=d*Math.cos(x),p.y=d*Math.sin(x),h.push(p.x,p.y,p.z),a.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,c.push(m.x,m.y)}d+=u}for(let g=0;g<i;g++){let f=g*(n+1);for(let x=0;x<n;x++){let y=x+f,v=y,b=y+n+1,M=y+n+2,E=y+1;l.push(v,b,E),l.push(b,M,E)}}this.setIndex(l),this.setAttribute("position",new $e(h,3)),this.setAttribute("normal",new $e(a,3)),this.setAttribute("uv",new $e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Nl=class s extends lt{constructor(e=new oi([new ve(0,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],l=0,h=0;if(Array.isArray(e)===!1)a(e);else for(let c=0;c<e.length;c++)a(e[c]),this.addGroup(l,h,c),l+=h,h=0;function a(c){let d=i.length/3,u=c.extractPoints(t),p=u.shape,m=u.holes;gi.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,x=m.length;f<x;f++){let y=m[f];gi.isClockWise(y)===!0&&(m[f]=y.reverse())}let g=gi.triangulateShape(p,m);for(let f=0,x=m.length;f<x;f++){let y=m[f];p=p.concat(y)}for(let f=0,x=p.length;f<x;f++){let y=p[f];i.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let f=0,x=g.length;f<x;f++){let y=g[f],v=y[0]+d,b=y[1]+d,M=y[2]+d;n.push(v,b,M),h+=3}}this.setIndex(n),this.setAttribute("position",new $e(i,3)),this.setAttribute("normal",new $e(r,3)),this.setAttribute("uv",new $e(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){let o=t[i];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}},Re=class s extends lt{constructor(e=1,t=32,n=16,i=0,r=2*Math.PI,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(o+l,Math.PI),a=0,c=[],d=new N,u=new N,p=[],m=[],g=[],f=[];for(let x=0;x<=n;x++){let y=[],v=x/n,b=0;x===0&&o===0?b=.5/t:x===n&&h===Math.PI&&(b=-.5/t);for(let M=0;M<=t;M++){let E=M/t;d.x=-e*Math.cos(i+E*r)*Math.sin(o+v*l),d.y=e*Math.cos(o+v*l),d.z=e*Math.sin(i+E*r)*Math.sin(o+v*l),m.push(d.x,d.y,d.z),u.copy(d).normalize(),g.push(u.x,u.y,u.z),f.push(E+b,1-v),y.push(a++)}c.push(y)}for(let x=0;x<n;x++)for(let y=0;y<t;y++){let v=c[x][y+1],b=c[x][y],M=c[x+1][y],E=c[x+1][y+1];(x!==0||o>0)&&p.push(v,b,E),(x!==n-1||h<Math.PI)&&p.push(b,M,E)}this.setIndex(p),this.setAttribute("position",new $e(m,3)),this.setAttribute("normal",new $e(g,3)),this.setAttribute("uv",new $e(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ul=class s extends Xi{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Bt=class s extends lt{constructor(e=1,t=.4,n=12,i=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],h=[],a=[],c=new N,d=new N,u=new N;for(let p=0;p<=n;p++)for(let m=0;m<=i;m++){let g=m/i*r,f=p/n*Math.PI*2;d.x=(e+t*Math.cos(f))*Math.cos(g),d.y=(e+t*Math.cos(f))*Math.sin(g),d.z=t*Math.sin(f),l.push(d.x,d.y,d.z),c.x=e*Math.cos(g),c.y=e*Math.sin(g),u.subVectors(d,c).normalize(),h.push(u.x,u.y,u.z),a.push(m/i),a.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=i;m++){let g=(i+1)*p+m-1,f=(i+1)*(p-1)+m-1,x=(i+1)*(p-1)+m,y=(i+1)*p+m;o.push(g,f,y),o.push(f,x,y)}this.setIndex(o),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Bl=class s extends lt{constructor(e=1,t=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);let l=[],h=[],a=[],c=[],d=new N,u=new N,p=new N,m=new N,g=new N,f=new N,x=new N;for(let v=0;v<=n;++v){let b=v/n*r*Math.PI*2;y(b,r,o,e,p),y(b+.01,r,o,e,m),f.subVectors(m,p),x.addVectors(m,p),g.crossVectors(f,x),x.crossVectors(g,f),g.normalize(),x.normalize();for(let M=0;M<=i;++M){let E=M/i*Math.PI*2,T=-t*Math.cos(E),A=t*Math.sin(E);d.x=p.x+(T*x.x+A*g.x),d.y=p.y+(T*x.y+A*g.y),d.z=p.z+(T*x.z+A*g.z),h.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),a.push(u.x,u.y,u.z),c.push(v/n),c.push(M/i)}}for(let v=1;v<=n;v++)for(let b=1;b<=i;b++){let M=(i+1)*(v-1)+(b-1),E=(i+1)*v+(b-1),T=(i+1)*v+b,A=(i+1)*(v-1)+b;l.push(M,E,A),l.push(E,T,A)}function y(v,b,M,E,T){let A=Math.cos(v),C=Math.sin(v),S=M/b*v,H=Math.cos(S);T.x=E*(2+H)*.5*A,T.y=E*(2+H)*C*.5,T.z=E*Math.sin(S)*.5}this.setIndex(l),this.setAttribute("position",new $e(h,3)),this.setAttribute("normal",new $e(a,3)),this.setAttribute("uv",new $e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Gl=class s extends lt{constructor(e=new Fo(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let l=new N,h=new N,a=new ve,c=new N,d=[],u=[],p=[],m=[];function g(f){c=e.getPointAt(f/t,c);let x=o.normals[f],y=o.binormals[f];for(let v=0;v<=i;v++){let b=v/i*Math.PI*2,M=Math.sin(b),E=-Math.cos(b);h.x=E*x.x+M*y.x,h.y=E*x.y+M*y.y,h.z=E*x.z+M*y.z,h.normalize(),u.push(h.x,h.y,h.z),l.x=c.x+n*h.x,l.y=c.y+n*h.y,l.z=c.z+n*h.z,d.push(l.x,l.y,l.z)}}(function(){for(let f=0;f<t;f++)g(f);g(r===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let x=0;x<=i;x++)a.x=f/t,a.y=x/i,p.push(a.x,a.y)})(),(function(){for(let f=1;f<=t;f++)for(let x=1;x<=i;x++){let y=(i+1)*(f-1)+(x-1),v=(i+1)*f+(x-1),b=(i+1)*f+x,M=(i+1)*(f-1)+x;m.push(y,v,M),m.push(v,b,M)}})()})(),this.setIndex(m),this.setAttribute("position",new $e(d,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Vo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},kl=class extends lt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new N,r=new N;if(e.index!==null){let o=e.attributes.position,l=e.index,h=e.groups;h.length===0&&(h=[{start:0,count:l.count,materialIndex:0}]);for(let a=0,c=h.length;a<c;++a){let d=h[a],u=d.start;for(let p=u,m=u+d.count;p<m;p+=3)for(let g=0;g<3;g++){let f=l.getX(p+g),x=l.getX(p+(g+1)%3);i.fromBufferAttribute(o,f),r.fromBufferAttribute(o,x),Wh(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let l=0,h=o.count/3;l<h;l++)for(let a=0;a<3;a++){let c=3*l+a,d=3*l+(a+1)%3;i.fromBufferAttribute(o,c),r.fromBufferAttribute(o,d),Wh(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new $e(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Wh(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var Z0=Object.freeze({__proto__:null,BoxGeometry:V,CapsuleGeometry:Hl,CircleGeometry:Is,ConeGeometry:et,CylinderGeometry:te,DodecahedronGeometry:St,EdgesGeometry:Ll,ExtrudeGeometry:xi,IcosahedronGeometry:wr,LatheGeometry:Wo,OctahedronGeometry:Ht,PlaneGeometry:rn,PolyhedronGeometry:Xi,RingGeometry:br,ShapeGeometry:Nl,SphereGeometry:Re,TetrahedronGeometry:Ul,TorusGeometry:Bt,TorusKnotGeometry:Bl,TubeGeometry:Gl,WireframeGeometry:kl});var Rt=class extends Hn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var $o=class extends Hn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Te(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function uo(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function e0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Ds=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let l=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(e>=r)break e;{let l=t[1];e<l&&(n=2,r=l);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0}}for(;n<o;){let l=n+o>>>1;e<t[l]?o=l:n=l+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ol=class extends Ds{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,l=i[r],h=i[o];if(l===void 0)switch(this.getSettings_().endingStart){case Fc:r=e,l=2*t-n;break;case zc:r=i.length-2,l=t+i[r]-i[r+1];break;default:r=e,l=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Fc:o=e,h=2*n-t;break;case zc:o=1,h=n+i[1]-i[0];break;default:o=e-1,h=t}let a=.5*(n-t),c=this.valueSize;this._weightPrev=a/(t-l),this._weightNext=a/(h-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=e*l,a=h-l,c=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-t)/(i-t),g=m*m,f=g*m,x=-u*f+2*u*g-u*m,y=(1+u)*f+(-1.5-2*u)*g+(-.5+u)*m+1,v=(-1-p)*f+(1.5+p)*g+.5*m,b=p*f-p*g;for(let M=0;M!==l;++M)r[M]=x*o[c+M]+y*o[a+M]+v*o[h+M]+b*o[d+M];return r}},Fl=class extends Ds{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=e*l,a=h-l,c=(n-t)/(i-t),d=1-c;for(let u=0;u!==l;++u)r[u]=o[a+u]*d+o[h+u]*c;return r}},zl=class extends Ds{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Cn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=uo(t,this.TimeBufferType),this.values=uo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:uo(e.times,Array),values:uo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ol(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fo:t=this.InterpolantFactoryMethodDiscrete;break;case mo:t=this.InterpolantFactoryMethodLinear;break;case va:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fo;case this.InterpolantFactoryMethodLinear:return mo;case this.InterpolantFactoryMethodSmooth:return va}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let h=n[l];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,h),e=!1;break}if(o!==null&&o>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,h,o),e=!1;break}o=h}if(i!==void 0&&e0(i))for(let l=0,h=i.length;l!==h;++l){let a=i[l];if(isNaN(a)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,a),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===va,r=e.length-1,o=1;for(let l=1;l<r;++l){let h=!1,a=e[l];if(a!==e[l+1]&&(l!==1||a!==e[0]))if(i)h=!0;else{let c=l*n,d=c-n,u=c+n;for(let p=0;p!==n;++p){let m=t[c+p];if(m!==t[d+p]||m!==t[u+p]){h=!0;break}}}if(h){if(l!==o){e[o]=e[l];let c=l*n,d=o*n;for(let u=0;u!==n;++u)t[d+u]=t[c+u]}++o}}if(r>0){e[o]=e[r];for(let l=r*n,h=o*n,a=0;a!==n;++a)t[h+a]=t[l+a];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Cn.prototype.TimeBufferType=Float32Array,Cn.prototype.ValueBufferType=Float32Array,Cn.prototype.DefaultInterpolation=mo;var Bi=class extends Cn{};Bi.prototype.ValueTypeName="bool",Bi.prototype.ValueBufferType=Array,Bi.prototype.DefaultInterpolation=fo,Bi.prototype.InterpolantFactoryMethodLinear=void 0,Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends Cn{};Vl.prototype.ValueTypeName="color";var Wl=class extends Cn{};Wl.prototype.ValueTypeName="number";var $l=class extends Ds{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=(n-t)/(i-t),a=e*l;for(let c=a+l;a!==c;a+=4)fn.slerpFlat(r,0,o,a-l,o,a,h);return r}},ur=class extends Cn{InterpolantFactoryMethodLinear(e){return new $l(this.times,this.values,this.getValueSize(),e)}};ur.prototype.ValueTypeName="quaternion",ur.prototype.DefaultInterpolation=mo,ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Cn{};Gi.prototype.ValueTypeName="string",Gi.prototype.ValueBufferType=Array,Gi.prototype.DefaultInterpolation=fo,Gi.prototype.InterpolantFactoryMethodLinear=void 0,Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends Cn{};Xl.prototype.ValueTypeName="vector";var jl=class{constructor(e,t,n){let i=this,r,o=!1,l=0,h=0,a=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(c){h++,o===!1&&i.onStart!==void 0&&i.onStart(c,l,h),o=!0},this.itemEnd=function(c){l++,i.onProgress!==void 0&&i.onProgress(c,l,h),l===h&&(o=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return r?r(c):c},this.setURLModifier=function(c){return r=c,this},this.addHandler=function(c,d){return a.push(c,d),this},this.removeHandler=function(c){let d=a.indexOf(c);return d!==-1&&a.splice(d,2),this},this.getHandler=function(c){for(let d=0,u=a.length;d<u;d+=2){let p=a[d],m=a[d+1];if(p.global&&(p.lastIndex=0),p.test(c))return m}return null}}},t0=new jl,ql=class{constructor(e){this.manager=e!==void 0?e:t0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,r){n.load(e,i,t,r)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ns=class extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Xo=class extends Ns{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},qa=new Qe,$h=new N,Xh=new N,jo=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hs,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;$h.setFromMatrixPosition(e.matrixWorld),t.position.copy($h),Xh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xh),t.updateMatrixWorld(),qa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var jh=new Qe,or=new N,Ya=new N,Yl=class extends jo{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new yt(2,1,1,1),new yt(0,1,1,1),new yt(3,1,1,1),new yt(1,1,1,1),new yt(3,0,1,1),new yt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),or.setFromMatrixPosition(e.matrixWorld),n.position.copy(or),Ya.copy(n.position),Ya.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ya),n.updateMatrixWorld(),i.makeTranslation(-or.x,-or.y,-or.z),jh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jh)}},Us=class extends Ns{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Yl}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Zl=class extends jo{constructor(){super(new Co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qi=class extends Ns{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new Zl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},qo=class extends Ns{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var J0=new Qe,K0=new Qe,Q0=new Qe;var Yo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=qh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=qh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function qh(){return(typeof performance>"u"?Date:performance).now()}var ef=new N,tf=new fn,nf=new N,sf=new N;var rf=new N,of=new fn,af=new N,lf=new N;var sc="\\[\\]\\.:\\/",n0=new RegExp("["+sc+"]","g"),Za="[^"+sc+"]",i0="[^"+sc.replace("\\.","")+"]",s0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Za)+/(WCOD+)?/.source.replace("WCOD",i0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Za)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Za)+"$"),r0=["material","materials","bones","map"],Mt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(n0,"")}static parseTrackName(e){let t=s0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);r0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let h=n(l.children);if(h)return h}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let a=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===a){a=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(a!==void 0){if(e[a]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[a]}}let o=e[i];if(o===void 0){let a=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+a+"."+i+" but it wasn't found.",e)}let l=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?l=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=class{constructor(s,e,t){let n=t||Mt.parseTrackName(e);this._targetGroup=s,this._bindings=s.subscribe_(e,n)}getValue(s,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(s,e)}setValue(s,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(s,e)}bind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].bind()}unbind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].unbind()}},Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray],Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cf=new Float32Array(1);var Bs=class{constructor(e,t,n=0,i=1/0){this.ray=new si(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Jl(e,this,n,t),n.sort(Yh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Jl(e[i],this,n,t);return n.sort(Yh),n}};function Yh(s,e){return s.distance-e.distance}function Jl(s,e,t,n){if(s.layers.test(e.layers)&&s.raycast(e,t),n===!0){let i=s.children;for(let r=0,o=i.length;r<o;r++)Jl(i[r],e,t,!0)}}var Tr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(kt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var hf=new ve;var df=new N,uf=new N;var pf=new N;var ff=new N,mf=new Qe,gf=new Qe;var yf=new N,Ef=new Te,vf=new Te;var Sr=class extends bl{constructor(e=10,t=10,n=4473924,i=8947848){n=new Te(n),i=new Te(i);let r=t/2,o=e/t,l=e/2,h=[],a=[];for(let d=0,u=0,p=-l;d<=t;d++,p+=o){h.push(-l,0,p,l,0,p),h.push(p,0,-l,p,0,l);let m=d===r?n:i;m.toArray(a,u),u+=3,m.toArray(a,u),u+=3,m.toArray(a,u),u+=3,m.toArray(a,u),u+=3}let c=new lt;c.setAttribute("position",new $e(h,3)),c.setAttribute("color",new $e(a,3)),super(c,new Bo({vertexColors:!0,toneMapped:!1})),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var xf=new N,_f=new N,Mf=new N;var wf=new N,bf=new gr;var Tf=new mn;var Sf=new N;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var na=[{id:"furn_bed",name:"\u6696\u85CD\u7761\u888B\u5E8A",icon:"\u{1F6CF}\uFE0F",price:0,desc:"\u521D\u671F\u8D08\u9001\u7684\u8212\u9069\u6C42\u751F\u7761\u888B\u3002"},{id:"furn_rug",name:"\u6696\u6A58\u7DE8\u7E54\u5730\u6BEF",icon:"\u{1F9F6}",price:0,desc:"\u92EA\u5728\u5E33\u7BF7\u4E2D\u592E\u7684\u6EAB\u6696\u5730\u6BEF\u3002"},{id:"furn_lantern",name:"\u9B54\u6676\u71DF\u71C8\u67B6",icon:"\u{1F3EE}",price:60,desc:"\u6563\u767C\u9752\u91D1\u5FAE\u5149\u7684\u9B54\u6676\u7ACB\u71C8\u3002"},{id:"furn_table",name:"\u539F\u6728\u5C0F\u8336\u51E0",icon:"\u{1FA91}",price:80,desc:"\u64FA\u653E\u8336\u676F\u8207\u7B46\u8A18\u7684\u5BE6\u6728\u5C0F\u684C\u3002"},{id:"furn_plant",name:"\u7FE0\u7DA0\u76C6\u683D",icon:"\u{1FAB4}",price:50,desc:"\u70BA\u5E33\u7BF7\u589E\u6DFB\u751F\u6C23\u7684\u6D6E\u5CF6\u690D\u683D\u3002"},{id:"furn_trophy",name:"\u9EC3\u91D1\u9B54\u6676\u64FA\u98FE",icon:"\u{1F48E}",price:160,desc:"\u9583\u8000\u5962\u83EF\u5149\u8292\u7684\u5CF6\u5DBC\u7D00\u5FF5\u6C34\u6676\u3002"}],wt={sweet_potato:{id:"sweet_potato",name:"\u5730\u74DC",seedName:"\u5730\u74DC\u82D7",icon:"\u{1F360}",seedPrice:0,growSec:600,sellPrice:12,feedBoost:.2,color:"#a84a7a",leafColor:"#579c68"},corn:{id:"corn",name:"\u7389\u7C73",seedName:"\u7389\u7C73\u7A2E\u5B50",icon:"\u{1F33D}",seedPrice:10,growSec:1500,sellPrice:24,feedBoost:.35,color:"#fbbf24",leafColor:"#579c68"},tomato:{id:"tomato",name:"\u756A\u8304",seedName:"\u756A\u8304\u7A2E\u5B50",icon:"\u{1F345}",seedPrice:20,growSec:3600,sellPrice:45,feedBoost:.5,color:"#ef4444",leafColor:"#3d7c54"},strawberry:{id:"strawberry",name:"\u6D77\u5CF6\u8349\u8393",seedName:"\u8349\u8393\u7A2E\u5B50",icon:"\u{1F353}",seedPrice:35,growSec:7200,sellPrice:75,feedBoost:.65,color:"#f43f5e",leafColor:"#4da365"},pumpkin:{id:"pumpkin",name:"\u9EC3\u91D1\u5357\u74DC",seedName:"\u5357\u74DC\u7A2E\u5B50",icon:"\u{1F383}",seedPrice:60,growSec:14400,sellPrice:130,feedBoost:.8,color:"#f97316",leafColor:"#3d7c54"}},xt={chicken:{id:"chicken",name:"\u5C0F\u96DE",eggName:"\u5C0F\u96DE\u86CB",icon:"\u{1F423}",animalIcon:"\u{1F414}",eggPrice:25,hatchSec:900,growSec:2700,meatId:"meat_chicken",meatName:"\u751F\u96DE\u8089",meatIcon:"\u{1F357}",meatSellPrice:60,bodyColor:"#fff8e7",accentColor:"#e65239",scale:.72,favCrop:"corn",byproduct:{id:"prod_egg_chicken",name:"\u65B0\u9BAE\u96DE\u86CB",icon:"\u{1F95A}",sellPrice:22,intervalSec:720}},duck:{id:"duck",name:"\u5C0F\u9D28",eggName:"\u5C0F\u9D28\u86CB",icon:"\u{1F95A}",animalIcon:"\u{1F986}",eggPrice:45,hatchSec:1800,growSec:5400,meatId:"meat_duck",meatName:"\u751F\u9D28\u8089",meatIcon:"\u{1F356}",meatSellPrice:105,bodyColor:"#f7e07e",accentColor:"#eb8a2f",scale:.8,favCrop:"tomato",byproduct:{id:"prod_egg_duck",name:"\u65B0\u9BAE\u9D28\u86CB",icon:"\u{1F95A}\u2728",sellPrice:38,intervalSec:1080}},pig:{id:"pig",name:"\u5C0F\u8C6C",eggName:"\u5C0F\u8C6C\u86CB",icon:"\u{1FA77}",animalIcon:"\u{1F437}",eggPrice:75,hatchSec:2700,growSec:9e3,meatId:"meat_pig",meatName:"\u751F\u8C6C\u8089",meatIcon:"\u{1F953}",meatSellPrice:175,bodyColor:"#f7b2be",accentColor:"#de7c90",scale:.96,favCrop:"sweet_potato",byproduct:null},sheep:{id:"sheep",name:"\u5C0F\u7DBF\u7F8A",eggName:"\u7DBF\u7F8A\u86CB",icon:"\u{1F411}",animalIcon:"\u{1F411}",eggPrice:90,hatchSec:3e3,growSec:10800,meatId:"meat_sheep",meatName:"\u9BAE\u5AE9\u7F8A\u8089",meatIcon:"\u{1F356}",meatSellPrice:210,bodyColor:"#f8fafc",accentColor:"#cbd5e1",scale:.94,favCrop:"strawberry",byproduct:{id:"prod_wool",name:"\u84EC\u9B06\u7F8A\u6BDB",icon:"\u{1F9F6}",sellPrice:95,intervalSec:1680}},cow:{id:"cow",name:"\u5C0F\u725B",eggName:"\u5C0F\u725B\u86CB",icon:"\u{1F90D}",animalIcon:"\u{1F42E}",eggPrice:120,hatchSec:3600,growSec:14400,meatId:"meat_cow",meatName:"\u9802\u7D1A\u725B\u8089",meatIcon:"\u{1F969}",meatSellPrice:280,bodyColor:"#f5f5f5",accentColor:"#333333",scale:1.12,favCrop:"pumpkin",byproduct:{id:"prod_milk",name:"\u9999\u9187\u9BAE\u5976",icon:"\u{1F95B}",sellPrice:65,intervalSec:1440}}},Os=[{id:"dish_roasted_sweet_potato",name:"\u70AD\u70E4\u5730\u74DC",icon:"\u{1F360}\u{1F525}",station:"campfire",ingredients:{crop_sweet_potato:1},sellPrice:20,desc:"\u71DF\u706B\u6162\u70E4\u51FA\u7684\u871C\u9999\u5730\u74DC\uFF0C\u7834\u7522\u7FFB\u8EAB\u795E\u7269\u3002"},{id:"dish_butter_corn",name:"\u5976\u6CB9\u70E4\u7389\u7C73",icon:"\u{1F33D}\u{1F525}",station:"campfire",ingredients:{crop_corn:1},sellPrice:40,desc:"\u7126\u9999\u751C\u8106\u7684\u71DF\u706B\u70E4\u7389\u7C73\u3002"},{id:"dish_grilled_chicken",name:"\u70AD\u70E4\u96DE\u817F\u6392",icon:"\u{1F357}\u{1F525}",station:"campfire",ingredients:{meat_chicken:1},sellPrice:95,desc:"\u5916\u76AE\u9165\u8106\u3001\u8089\u6C41\u98FD\u6EFF\u7684\u76F4\u706B\u70E4\u96DE\u817F\u3002"},{id:"dish_omelet",name:"\u6D77\u5CF6\u5AE9\u714E\u86CB\u6372",icon:"\u{1F373}\u{1F345}",station:"campfire",ingredients:{prod_egg_chicken:1,crop_tomato:1},sellPrice:85,desc:"\u65B0\u9BAE\u96DE\u86CB\u642D\u914D\u591A\u6C41\u756A\u8304\u714E\u51FA\u7684\u91D1\u9EC3\u86CB\u6372\u3002"},{id:"dish_tomato_soup",name:"\u7FA9\u5F0F\u756A\u8304\u6FC3\u6E6F",icon:"\u{1F345}\u{1F372}",station:"kitchen",ingredients:{crop_tomato:1},sellPrice:75,desc:"\u9178\u751C\u6FC3\u90C1\u7684\u9444\u9435\u934B\u71C9\u6E6F\u3002"},{id:"dish_salted_duck_egg",name:"\u9EC3\u91D1\u9E79\u9D28\u86CB",icon:"\u{1F95A}\u{1F525}",station:"kitchen",ingredients:{prod_egg_duck:1},sellPrice:65,desc:"\u6CB9\u9999\u8D77\u6C99\u7684\u79D8\u88FD\u6D77\u5CF6\u9E79\u9D28\u86CB\u3002"},{id:"dish_strawberry_jam",name:"\u6D77\u5CF6\u8349\u8393\u679C\u91AC",icon:"\u{1F353}\u{1FAD9}",station:"kitchen",ingredients:{crop_strawberry:1},sellPrice:125,desc:"\u624B\u5DE5\u6162\u71AC\u7684\u9999\u751C\u679C\u91AC\uFF0C\u78BC\u982D\u5546\u5E97\u71B1\u92B7\u4E2D\u3002"},{id:"dish_strawberry_milk",name:"\u6D77\u5CF6\u8349\u8393\u725B\u5976",icon:"\u{1F353}\u{1F95B}",station:"kitchen",ingredients:{prod_milk:1,crop_strawberry:1},sellPrice:185,desc:"\u9999\u9187\u9BAE\u5976\u8ABF\u548C\u9BAE\u751C\u8349\u8393\uFF0C\u71DF\u5730\u4EBA\u6C23\u98F2\u54C1\u3002"},{id:"dish_pumpkin_soup",name:"\u9EC3\u91D1\u5357\u74DC\u6FC3\u6E6F",icon:"\u{1F383}\u{1F372}",station:"kitchen",ingredients:{crop_pumpkin:1},sellPrice:220,desc:"\u7DBF\u5BC6\u9999\u6FC3\u7684\u9AD8\u7D1A\u91D1\u9EC3\u6E6F\u54C1\u3002"},{id:"dish_creamy_pumpkin_soup",name:"\u5976\u6CB9\u6FC3\u90C1\u5357\u74DC\u6E6F",icon:"\u{1F95B}\u{1F383}",station:"kitchen",ingredients:{prod_milk:1,crop_pumpkin:1},sellPrice:280,desc:"\u52A0\u5165\u9BAE\u5976\u71AC\u716E\u7684\u6975\u81F4\u6FC3\u90C1\u5357\u74DC\u6E6F\u3002"},{id:"dish_roast_duck",name:"\u8106\u76AE\u70E4\u9D28",icon:"\u{1F986}\u{1F525}",station:"kitchen",ingredients:{meat_duck:1},sellPrice:165,desc:"\u6CB9\u4EAE\u9165\u8106\u7684\u79D8\u88FD\u6D77\u5CF6\u70E4\u9D28\u3002"},{id:"dish_smoked_bacon",name:"\u7159\u71FB\u57F9\u6839\u6392",icon:"\u{1F953}\u2728",station:"kitchen",ingredients:{meat_pig:1},sellPrice:280,desc:"\u679C\u6728\u7159\u71FB\u539A\u5207\u8C5A\u8089\uFF0C\u9999\u6C23\u56DB\u6EA2\u3002"},{id:"dish_roast_lamb",name:"\u8FF7\u8FED\u9999\u70E4\u7F8A\u6392",icon:"\u{1F356}\u{1F33F}",station:"kitchen",ingredients:{meat_sheep:1},sellPrice:340,desc:"\u5916\u7126\u88E1\u5AE9\u7684\u6D77\u5CF6\u9999\u8349\u70E4\u7F8A\u6392\u3002"},{id:"dish_charcoal_steak",name:"\u539A\u5207\u70AD\u70E4\u725B\u6392",icon:"\u{1F969}\u{1F525}",station:"kitchen",ingredients:{meat_cow:1},sellPrice:450,desc:"\u4E94\u661F\u7D1A\u4E3B\u5EDA\u706B\u5019\u714E\u70E4\u7684\u9802\u7D1A\u725B\u6392\u3002"},{id:"dish_chicken_corn_soup",name:"\u9109\u6751\u96DE\u8089\u6FC3\u6E6F",icon:"\u{1F372}\u{1F357}",station:"kitchen",ingredients:{crop_corn:1,meat_chicken:1},sellPrice:150,desc:"\u7389\u7C73\u8207\u96DE\u8089\u4EA4\u7E54\u7684\u6696\u80C3\u62DB\u724C\u6E6F\u3002"},{id:"dish_pumpkin_pork",name:"\u9EC3\u91D1\u5357\u74DC\u7099\u71D2\u8C5A\u6392",icon:"\u{1F383}\u{1F953}",station:"kitchen",ingredients:{crop_pumpkin:1,meat_pig:1},sellPrice:560,desc:"\u5357\u74DC\u6CE5\u642D\u914D\u7126\u9999\u8C5A\u6392\uFF0C\u9AD8\u50F9\u5BB4\u5BA2\u4F73\u991A\u3002"},{id:"dish_beef_tomato_stew",name:"\u7D05\u9152\u756A\u8304\u71C9\u725B\u8089",icon:"\u{1F345}\u{1F969}",station:"kitchen",ingredients:{crop_tomato:1,meat_cow:1},sellPrice:580,desc:"\u71DF\u5730\u6700\u9AD8\u968E\u6599\u7406\uFF01\u5165\u53E3\u5373\u5316\u7684\u6975\u54C1\u71C9\u8089\u3002"}],At={pine:{id:"pine",name:"\u677E\u6A39",seedlingName:"\u677E\u6A39\u82D7",icon:"\u{1F332}",seedPrice:12,growSec:720,woodId:"wood_pine",woodName:"\u677E\u6728\u539F\u6728",woodIcon:"\u{1FAB5}",woodQty:2,decorId:"decor_pine",decorName:"\u88DD\u98FE\u677E\u6A39",sellPrice:12},oak:{id:"oak",name:"\u6A61\u6A39",seedlingName:"\u6A61\u6A39\u82D7",icon:"\u{1F333}",seedPrice:35,growSec:2100,woodId:"wood_oak",woodName:"\u6A61\u6728\u539A\u677F",woodIcon:"\u{1FAB5}",woodQty:2,decorId:"decor_oak",decorName:"\u88DD\u98FE\u6A61\u6A39",sellPrice:35},sakura:{id:"sakura",name:"\u6AFB\u82B1\u6A39",seedlingName:"\u6AFB\u82B1\u6A39\u82D7",icon:"\u{1F338}",seedPrice:80,growSec:5400,woodId:"wood_sakura",woodName:"\u73CD\u7A00\u6AFB\u6728",woodIcon:"\u{1FAB5}",woodQty:2,decorId:"decor_sakura",decorName:"\u88DD\u98FE\u6AFB\u82B1\u6A39",sellPrice:75}},Fs=[{id:"craft_chair",name:"\u539F\u6728\u4F11\u9592\u6905",icon:"\u{1FA91}",ingredients:{wood_pine:2},sellPrice:36,desc:"\u677E\u6728\u88FD\u6210\u7684\u8F15\u5DE7\u4F11\u9592\u6728\u6905\uFF0C\u5BA4\u5167\u5916\u7686\u53EF\u64FA\u653E\u3002"},{id:"craft_bench",name:"\u7F8A\u6BDB\u9577\u6905",icon:"\u{1F6CB}\uFE0F",ingredients:{wood_pine:2,prod_wool:1},sellPrice:120,desc:"\u92EA\u4E0A\u84EC\u9B06\u7F8A\u6BDB\u5750\u588A\u7684\u96D9\u4EBA\u9577\u6905\uFF0C\u67D4\u8EDF\u8212\u9069\u3002"},{id:"craft_fence",name:"\u6A61\u6728\u82B1\u67B6\u6B04",icon:"\u{1FAB4}",ingredients:{wood_oak:2},sellPrice:85,desc:"\u8CEA\u611F\u539A\u5BE6\u7684\u6A61\u6728\u82B1\u69FD\u570D\u6B04\uFF0C\u70BA\u71DF\u5730\u589E\u6DFB\u751F\u6C23\u3002"},{id:"craft_carpet",name:"\u6696\u5FC3\u7F8A\u6BDB\u6BEF",icon:"\u{1F9F6}",ingredients:{prod_wool:2},sellPrice:190,desc:"\u7D14\u624B\u5DE5\u7DE8\u7E54\u7684\u539A\u5BE6\u7F8A\u6BDB\u5730\u6BEF\uFF0C\u6EAB\u6696\u53C8\u6C23\u6D3E\u3002"},{id:"craft_table",name:"\u6A61\u6728\u5713\u9910\u684C",icon:"\u{1FAB5}",ingredients:{wood_oak:3,wood_pine:1},sellPrice:140,desc:"\u539A\u5BE6\u6A61\u6728\u62FC\u63A5\u7684\u5713\u5F62\u9910\u684C\uFF0C\u805A\u6703\u91CE\u9910\u5FC5\u5099\u3002"},{id:"craft_swing",name:"\u6AFB\u82B1\u96D9\u4EBA\u97A6\u97C6",icon:"\u{1F338}",ingredients:{wood_sakura:2,prod_wool:1},sellPrice:260,desc:"\u5922\u5E7B\u6AFB\u6728\u6253\u9020\u7684\u96D9\u4EBA\u5EAD\u5712\u97A6\u97C6\uFF0C\u5CF6\u5DBC\u4EBA\u6C23\u9020\u666F\u3002"},{id:"craft_gazebo",name:"\u6AFB\u6728\u548C\u98A8\u6DBC\u4EAD",icon:"\u{1F3EE}",ingredients:{wood_sakura:3,wood_oak:2,prod_wool:2},sellPrice:520,desc:"\u73CD\u7A00\u6AFB\u6728\u8207\u7F8A\u6BDB\u7E54\u5E33\u6253\u9020\u7684\u5962\u83EF\u6D77\u5CF6\u6DBC\u4EAD\uFF01"}],ia=[{id:"shop_tv",name:"\u5FA9\u53E4\u6620\u50CF\u7BA1\u96FB\u8996",icon:"\u{1F4FA}",price:4800,desc:"\u5546\u8239\u5E36\u4F86\u7684\u5F69\u8272\u96FB\u8996\uFF0C\u5929\u7DDA\u9084\u6536\u5F97\u5230\u6D77\u5CF6\u983B\u9053\uFF01"},{id:"shop_fridge",name:"\u96D9\u9580\u5C0F\u51B0\u7BB1",icon:"\u{1F9CA}",price:6800,desc:"\u5FA9\u53E4\u8584\u8377\u7DA0\u96FB\u51B0\u7BB1\uFF0C\u51B0\u93AE\u679C\u6C41\u8207\u98DF\u6750\u5FC5\u5099\u3002"},{id:"shop_gramophone",name:"\u9ED1\u81A0\u7559\u8072\u6A5F",icon:"\u{1F4FB}",price:3500,desc:"\u9EC3\u9285\u5587\u53ED\u7559\u8072\u6A5F\uFF0C\u70BA\u71DF\u5730\u8207\u5C0F\u5C4B\u64AD\u653E\u7235\u58EB\u6A02\u3002"},{id:"shop_coffee",name:"\u7FA9\u5F0F\u5496\u5561\u6A5F",icon:"\u2615",price:5600,desc:"\u4E0D\u93FD\u92FC\u6FC3\u7E2E\u5496\u5561\u6A5F\uFF0C\u65E9\u6668\u4F86\u676F\u9999\u9187\u6D77\u5CF6\u62FF\u9435\u3002"},{id:"shop_arcade",name:"\u8FF7\u4F60\u8857\u6A5F\u53F0",icon:"\u{1F579}\uFE0F",price:9500,desc:"\u61F7\u820A\u50CF\u7D20\u98A8\u904A\u6232\u6A5F\u53F0\uFF0C\u87A2\u5E55\u9583\u720D\u9713\u8679\u5149\u5F69\uFF01"},{id:"shop_aquarium",name:"\u73CA\u745A\u71B1\u5E36\u9B5A\u7F38",icon:"\u{1F420}",price:12e3,desc:"\u767C\u5149\u85CD\u6D77\u73BB\u7483\u6C34\u65CF\u7BB1\uFF0C\u88E1\u9762\u6709\u71B1\u5E36\u9B5A\u60A0\u6E38\u3002"}],In=[...Fs,...ia],qe={};Object.values(wt).forEach(s=>{qe[`seed_${s.id}`]={id:`seed_${s.id}`,name:s.seedName,icon:`${s.icon}\u{1F331}`,category:"seed",cropId:s.id,buyPrice:s.seedPrice,sellPrice:0},qe[`crop_${s.id}`]={id:`crop_${s.id}`,name:s.name,icon:s.icon,category:"crop",cropId:s.id,sellPrice:s.sellPrice,feedBoost:s.feedBoost}});Object.values(At).forEach(s=>{qe[`seedling_${s.id}`]={id:`seedling_${s.id}`,name:s.seedlingName,icon:`${s.icon}\u{1F331}`,category:"seedling",treeId:s.id,buyPrice:s.seedPrice,sellPrice:0},qe[s.woodId]={id:s.woodId,name:s.woodName,icon:s.woodIcon,category:"wood",treeId:s.id,sellPrice:s.sellPrice},qe[s.decorId]={id:s.decorId,name:s.decorName,icon:s.icon,category:"decor_tree",treeId:s.id,sellPrice:s.sellPrice*2}});Fs.forEach(s=>{qe[s.id]={id:s.id,name:s.name,icon:s.icon,category:"craft_furn",furnId:s.id,sellPrice:s.sellPrice}});ia.forEach(s=>{qe[s.id]={id:s.id,name:s.name,icon:s.icon,category:"shop_furn",furnId:s.id,buyPrice:s.price,sellPrice:Math.floor(s.price*.5)}});Object.values(xt).forEach(s=>{qe[`egg_${s.id}`]={id:`egg_${s.id}`,name:s.eggName,icon:s.icon,category:"egg",animalId:s.id,buyPrice:s.eggPrice,sellPrice:Math.floor(s.eggPrice*.5)},qe[s.meatId]={id:s.meatId,name:s.meatName,icon:s.meatIcon,category:"meat",animalId:s.id,sellPrice:s.meatSellPrice},s.byproduct&&(qe[s.byproduct.id]={id:s.byproduct.id,name:s.byproduct.name,icon:s.byproduct.icon,category:"byproduct",animalId:s.id,sellPrice:s.byproduct.sellPrice})});Os.forEach(s=>{qe[s.id]={id:s.id,name:s.name,icon:s.icon,category:"dish",sellPrice:s.sellPrice}});var _i=[{id:"kitchen",name:"\u89E3\u9396\u6599\u7406\u53F0\u8207\u9444\u9435\u934B",icon:"\u{1F372}",price:450,desc:"\u5728\u71DF\u706B\u65C1\u67B6\u8A2D\u6599\u7406\u53F0\uFF0C\u89E3\u9396\u9AD8\u50F9\u6E6F\u54C1\u3001\u70E4\u9D28\u3001\u725B\u6392\u8207\u8907\u5408\u8C6A\u83EF\u6599\u7406\uFF01"},{id:"farm_9",name:"\u64F4\u5145\u8FB2\u5730\uFF086 \u2192 9 \u683C\uFF09",icon:"\u{1F33E}",price:500,desc:"\u958B\u58BE\u66F4\u591A\u80A5\u6C83\u571F\u5730\uFF0C\u4E00\u6B21\u7A2E\u690D 9 \u683C\u4F5C\u7269\u3002"},{id:"farm_12",name:"\u64F4\u5145\u8FB2\u5730\uFF089 \u2192 12 \u683C\uFF09",icon:"\u{1F33B}",price:1200,requires:"farm_9",desc:"\u89E3\u9396\u5168\u90E8 12 \u683C\u9EC3\u91D1\u8FB2\u5730\uFF0C\u6253\u9020\u9AD8\u6548\u8FB2\u5834\u3002"},{id:"farm_greenhouse",name:"\u6649\u7D1A\u6EAB\u5BA4\u8FB2\u7530\uFF08\u7B2C\u4E00\u8FB2\u7530\u52A0\u901F 35%\uFF09",icon:"\u{1F33F}",price:2800,requires:"farm_12",desc:"\u70BA\u7B2C\u4E00\u8FB2\u7530\u642D\u8A2D\u6046\u6EAB\u73BB\u7483\u6EAB\u5BA4\uFF0C\u7B2C\u4E00\u8FB2\u7530\u4F5C\u7269\u6210\u9577\u52A0\u901F 35%\uFF08\u53EF\u8207\u6F86\u6C34\u758A\u52A0\uFF09\uFF01"},{id:"farm2_unlock",name:"\u958B\u95E2\u7B2C\u4E8C\u8FB2\u7530\uFF08\u89E3\u9396 6 \u683C\uFF09",icon:"\u{1F33E}\u2728",price:1500,desc:"\u5728\u7A7A\u5CF6\u5317\u5074\u7368\u7ACB\u958B\u95E2\u7B2C\u4E8C\u5EA7\u8FB2\u7530\uFF0C\u984D\u5916\u7372\u5F97 6 \u683C\u53EF\u8015\u4F5C\u571F\u5730\uFF08\u8207\u7B2C\u4E00\u8FB2\u7530\u4E92\u4E0D\u5F71\u97FF\uFF09\uFF01"},{id:"farm2_9",name:"\u64F4\u5145\u7B2C\u4E8C\u8FB2\u7530\uFF086 \u2192 9 \u683C\uFF09",icon:"\u{1F33E}",price:2200,requires:"farm2_unlock",desc:"\u958B\u58BE\u7B2C\u4E8C\u8FB2\u7530\u66F4\u591A\u80A5\u6C83\u571F\u5730\uFF0C\u64F4\u5145\u81F3 9 \u683C\u4F5C\u7269\u3002"},{id:"farm2_12",name:"\u64F4\u5145\u7B2C\u4E8C\u8FB2\u7530\uFF089 \u2192 12 \u683C\uFF09",icon:"\u{1F33B}",price:3200,requires:"farm2_9",desc:"\u89E3\u9396\u7B2C\u4E8C\u8FB2\u7530\u5168\u90E8 12 \u683C\u9EC3\u91D1\u8FB2\u5730\u3002"},{id:"farm2_greenhouse",name:"\u6649\u7D1A\u7B2C\u4E8C\u6EAB\u5BA4\u8FB2\u7530\uFF08\u7B2C\u4E8C\u8FB2\u7530\u52A0\u901F 35%\uFF09",icon:"\u{1F33F}\u2728",price:4500,requires:"farm2_12",desc:"\u70BA\u7B2C\u4E8C\u8FB2\u7530\u642D\u8A2D\u6046\u6EAB\u73BB\u7483\u6EAB\u5BA4\uFF0C\u7B2C\u4E8C\u8FB2\u7530\u4F5C\u7269\u6210\u9577\u52A0\u901F 35%\uFF08\u53EF\u8207\u6F86\u6C34\u758A\u52A0\uFF09\uFF01"},{id:"forest_6",name:"\u64F4\u5EFA\u6797\u5834\uFF084 \u2192 6 \u683C\uFF09",icon:"\u{1F332}",price:600,desc:"\u64F4\u5927\u5CF6\u5DBC\u6797\u5834\u9762\u7A4D\uFF0C\u540C\u6642\u683D\u7A2E\u6700\u591A 6 \u68F5\u6A39\u6728\u3002"},{id:"forest_9",name:"\u6649\u7D1A\u5927\u578B\u6797\u5834\uFF086 \u2192 9 \u683C\uFF09",icon:"\u{1F333}",price:1500,requires:"forest_6",desc:"\u5C07\u6797\u5834\u64F4\u5EFA\u81F3 9 \u683C\u6EFF\u7DE8\uFF0C\u7A69\u5B9A\u7522\u51FA\u5927\u91CF\u9AD8\u7D1A\u6728\u6750\u8207\u88DD\u98FE\u6A39\uFF01"},{id:"pen_6",name:"\u64F4\u5145\u52D5\u7269\u570D\u6B04\uFF083 \u2192 6 \u96BB\uFF09",icon:"\u{1F3E1}",price:750,desc:"\u64F4\u5927\u7B2C\u4E00\u7267\u5834\u570D\u6B04\u8207\u8A2D\u65BD\uFF0C\u540C\u6642\u5B75\u5316\u8207\u98FC\u990A\u6700\u591A 6 \u96BB\u52D5\u7269\u3002"},{id:"pen_9",name:"\u6649\u7D1A\u5927\u578B\u7267\u5834\uFF086 \u2192 9 \u96BB\uFF09",icon:"\u{1F33E}\u{1F3E1}",price:1800,requires:"pen_6",desc:"\u5927\u5E45\u64F4\u5EFA\u7B2C\u4E00\u7267\u5834\u8349\u5730\u8207\u570D\u6B04\u7A7A\u9593\uFF0C\u6700\u591A\u540C\u6642\u98FC\u990A 9 \u96BB\u52D5\u7269\uFF01"},{id:"pen_nursery",name:"\u6649\u7D1A\u6046\u6EAB\u751F\u614B\u7267\u5834\uFF08\u7B2C\u4E00\u7267\u5834\u52A0\u901F 35%\uFF09",icon:"\u{1F31F}",price:3500,requires:"pen_9",desc:"\u70BA\u7B2C\u4E00\u7267\u5834\u642D\u8A2D\u6046\u6EAB\u80B2\u5E7C\u68DA\uFF0C\u7B2C\u4E00\u7267\u5834\u52D5\u7269\u5B75\u5316\u8207\u6210\u9577\u901F\u5EA6\u63D0\u5347 35%\uFF01"},{id:"pen2_unlock",name:"\u64F4\u5EFA\u7B2C\u4E8C\u7267\u5834\uFF08\u89E3\u9396 3 \u96BB\uFF09",icon:"\u{1F3E1}\u2728",price:2e3,desc:"\u5728\u7A7A\u5CF6\u5357\u5074\u8349\u5730\u7368\u7ACB\u64F4\u5EFA\u7B2C\u4E8C\u5EA7\u7267\u5834\uFF0C\u984D\u5916\u7372\u5F97 3 \u96BB\u52D5\u7269\u98FC\u990A\u7A7A\u9593\uFF08\u8207\u7B2C\u4E00\u7267\u5834\u4E92\u4E0D\u5F71\u97FF\uFF09\uFF01"},{id:"pen2_6",name:"\u64F4\u5145\u7B2C\u4E8C\u7267\u5834\u570D\u6B04\uFF083 \u2192 6 \u96BB\uFF09",icon:"\u{1F3E1}",price:2800,requires:"pen2_unlock",desc:"\u64F4\u5927\u7B2C\u4E8C\u7267\u5834\u570D\u6B04\u8207\u8A2D\u65BD\uFF0C\u7B2C\u4E8C\u7267\u5834\u53EF\u98FC\u990A\u6700\u591A 6 \u96BB\u52D5\u7269\u3002"},{id:"pen2_9",name:"\u6649\u7D1A\u7B2C\u4E8C\u5927\u578B\u7267\u5834\uFF086 \u2192 9 \u96BB\uFF09",icon:"\u{1F33E}\u{1F3E1}",price:4e3,requires:"pen2_6",desc:"\u64F4\u5EFA\u7B2C\u4E8C\u7267\u5834\u8349\u5730\u7A7A\u9593\uFF0C\u7B2C\u4E8C\u7267\u5834\u6700\u591A\u540C\u6642\u98FC\u990A 9 \u96BB\u52D5\u7269\uFF01"},{id:"pen2_nursery",name:"\u6649\u7D1A\u7B2C\u4E8C\u6046\u6EAB\u7267\u5834\uFF08\u7B2C\u4E8C\u7267\u5834\u52A0\u901F 35%\uFF09",icon:"\u{1F31F}\u2728",price:5500,requires:"pen2_9",desc:"\u70BA\u7B2C\u4E8C\u7267\u5834\u642D\u8A2D\u6046\u6EAB\u80B2\u5E7C\u8A2D\u65BD\uFF0C\u7B2C\u4E8C\u7267\u5834\u52D5\u7269\u5B75\u5316\u8207\u6210\u9577\u901F\u5EA6\u63D0\u5347 35%\uFF01"},{id:"chest_40",name:"\u5347\u7D1A\u5E33\u7BF7\u5132\u7269\u7BB1\uFF0820 \u2192 40 \u683C\uFF09",icon:"\u{1F4E6}",price:350,desc:"\u64F4\u5145\u5E33\u7BF7\u5167\u7684\u5132\u7269\u7BB1\u5BB9\u91CF\uFF0C\u56E4\u7A4D\u66F4\u591A\u73CD\u8CB4\u98DF\u6750\u8207\u6599\u7406\u3002"},{id:"chest_60",name:"\u64F4\u5EFA\u5927\u578B\u5132\u7269\u7BB1\uFF0840 \u2192 60 \u683C\uFF09",icon:"\u{1F4E6}",price:800,requires:"chest_40",desc:"\u52A0\u88DD\u96D9\u5C64\u5BE6\u6728\u5132\u7269\u6AC3\uFF0C\u5BB9\u91CF\u63D0\u5347\u81F3 60 \u683C\u3002"},{id:"chest_80",name:"\u5347\u7D1A\u8C6A\u83EF\u5132\u7269\u5EAB\uFF0860 \u2192 80 \u683C\uFF09",icon:"\u{1F5C4}\uFE0F",price:1500,requires:"chest_60",desc:"\u6253\u9020\u5206\u985E\u4FDD\u9BAE\u5132\u7269\u5EAB\uFF0C\u8F15\u9B06\u5B58\u653E 80 \u4EF6\u7269\u8CC7\u3002"},{id:"chest_100",name:"\u6649\u7D1A\u7D42\u6975\u9B54\u6676\u5009\u5EAB\uFF0880 \u2192 100 \u683C\uFF09",icon:"\u{1F48E}\u{1F4E6}",price:2500,requires:"chest_80",desc:"\u6CE8\u5165\u9B54\u6676\u4FDD\u9BAE\u6280\u8853\u7684\u9802\u7D1A\u5009\u5EAB\uFF0C\u6700\u5927\u5BB9\u91CF\u64F4\u5145\u81F3 100 \u683C\uFF01"},{id:"tent_lv2",name:"\u5347\u7D1A\u96D9\u5C64\u5E06\u5E03\u5927\u5E33\u7BF7\uFF08Lv.1 \u2192 Lv.2\uFF09",icon:"\u26FA",price:2500,requires:["farm_9","pen_6"],desc:"\u689D\u4EF6\uFF1A\u7B2C\u4E00\u8FB2\u7530 9 \u683C + \u7B2C\u4E00\u7267\u5834 6 \u96BB\u3002\u5347\u7D1A\u5F8C\u4EAB\u3010\u6BCF\u5C0F\u6642\u56FA\u5B9A\u6536\u76CA +30 \u5E63\u3011\u8207\u3010\u5168\u7522\u7269\u552E\u50F9 +5%\u3011\uFF01"},{id:"tent_lv3",name:"\u6539\u5EFA\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B\uFF08Lv.2 \u2192 Lv.3\uFF09",icon:"\u{1FAB5}",price:6500,requires:["tent_lv2","farm2_unlock","pen2_unlock"],desc:"\u689D\u4EF6\uFF1ALv.2 \u5927\u5E33\u7BF7 + \u7B2C\u4E8C\u8FB2\u7530 + \u7B2C\u4E8C\u7267\u5834\u3002\u6539\u5EFA\u5F8C\u4EAB\u3010\u6BCF\u5C0F\u6642\u56FA\u5B9A\u6536\u76CA +80 \u5E63\u3011\u8207\u3010\u5168\u7522\u7269\u552E\u50F9 +12%\u3011\uFF01"},{id:"tent_lv4",name:"\u6649\u7D1A\u77F3\u780C\u838A\u5712\u5B85\u90B8\uFF08Lv.3 \u2192 Lv.4\uFF09",icon:"\u{1F3F0}",price:15e3,requires:["tent_lv3","farm_greenhouse","pen_nursery"],desc:"\u689D\u4EF6\uFF1ALv.3 \u5C0F\u5C4B + \u7B2C\u4E00\u6EAB\u5BA4 + \u7B2C\u4E00\u6046\u6EAB\u7267\u5834\u3002\u6649\u7D1A\u5F8C\u4EAB\u3010\u6BCF\u5C0F\u6642\u56FA\u5B9A\u6536\u76CA +200 \u5E63\u3011\u8207\u3010\u5168\u7522\u7269\u552E\u50F9 +25%\u3011\uFF01"}],vd=[{id:"tent_group",name:"\u5E33\u7BF7\u8207\u5C0F\u5C4B\u5347\u7D1A",icon:"\u26FA",steps:["tent_lv2","tent_lv3","tent_lv4"]},{id:"kitchen_group",name:"\u6599\u7406\u53F0\u8207\u9444\u9435\u934B",icon:"\u{1F372}",steps:["kitchen"]},{id:"farm_group",name:"\u7B2C\u4E00\u8FB2\u7530\u64F4\u5145\u8207\u6EAB\u5BA4",icon:"\u{1F33E}",steps:["farm_9","farm_12","farm_greenhouse"]},{id:"farm2_group",name:"\u7B2C\u4E8C\u8FB2\u7530\u958B\u767C\u8207\u6EAB\u5BA4",icon:"\u{1F33E}\u2728",steps:["farm2_unlock","farm2_9","farm2_12","farm2_greenhouse"]},{id:"forest_group",name:"\u5CF6\u5DBC\u6797\u5834\u64F4\u5EFA",icon:"\u{1F332}",steps:["forest_6","forest_9"]},{id:"pen_group",name:"\u7B2C\u4E00\u7267\u5834\u64F4\u5EFA\u8207\u6046\u6EAB",icon:"\u{1F3E1}",steps:["pen_6","pen_9","pen_nursery"]},{id:"pen2_group",name:"\u7B2C\u4E8C\u7267\u5834\u958B\u767C\u8207\u6046\u6EAB",icon:"\u{1F3E1}\u2728",steps:["pen2_unlock","pen2_6","pen2_9","pen2_nursery"]},{id:"chest_group",name:"\u5E33\u7BF7\u5132\u7269\u7BB1\u64F4\u5BB9",icon:"\u{1F4E6}",steps:["chest_40","chest_60","chest_80","chest_100"]}];function Gt(s){let e=Math.max(0,Math.ceil(s));if(e<=0)return"\u5DF2\u5B8C\u6210";let t=Math.floor(e/3600),n=Math.floor(e%3600/60),i=e%60;return t>0?`${t}\u6642${n>0?n+"\u5206":""}`:n>0?`${n}\u5206${i>0&&n<5?i+"\u79D2":""}`:`${i}\u79D2`}var o0="tower_camp_v3_";function xd(){return{version:3,ownedFurniture:["furn_bed","furn_rug"],placedFurniture:["furn_bed","furn_rug"],upgrades:[],plots:Array.from({length:24},(s,e)=>({index:e,cropId:null,plantedAt:0,watered:!1})),forestPlots:Array.from({length:9},(s,e)=>({index:e,treeId:null,plantedAt:0,watered:!1})),placedDecors:[],incubators:[],animals:[],bag:{seed_sweet_potato:3,egg_chicken:1},chest:{},stats:{totalEarned:0,harvestedCrops:0,cookedDishes:0,raisedAnimals:0},updatedAt:0}}function rc(s){let e=xd();if(!s||typeof s!="object")return e;let t=Array.from({length:24},(l,h)=>{let a=Array.isArray(s.plots)&&s.plots[h]?s.plots[h]:null;return{index:h,cropId:a&&wt[a.cropId]?a.cropId:null,plantedAt:a&&Number(a.plantedAt)||0,watered:!!(a&&a.watered),stolenCount:a&&Number(a.stolenCount)||0}}),n=Array.from({length:9},(l,h)=>{let a=Array.isArray(s.forestPlots)&&s.forestPlots[h]?s.forestPlots[h]:null;return{index:h,treeId:a&&At[a.treeId]?a.treeId:null,plantedAt:a&&Number(a.plantedAt)||0,watered:!!(a&&a.watered)}}),i=Array.isArray(s.placedDecors)?s.placedDecors.filter(l=>l&&typeof l=="object"&&l.uid&&(At[l.treeId]||In.some(h=>h.id===l.furnId))).map(l=>{let h=!!At[l.treeId];return{uid:String(l.uid),itemId:String(l.itemId||(h?At[l.treeId].decorId:l.furnId)),...h?{treeId:String(l.treeId)}:{furnId:String(l.furnId)},x:Number(l.x)||0,z:Number(l.z)||0,rot:Number(l.rot)||0}}):[],r=new Set([...e.ownedFurniture,...Array.isArray(s.ownedFurniture)?s.ownedFurniture:[]]),o=Array.isArray(s.placedFurniture)?[...new Set(s.placedFurniture)].filter(l=>na.some(h=>h.id===l)):[...e.placedFurniture];return{version:3,ownedFurniture:[...r],placedFurniture:o,upgrades:Array.isArray(s.upgrades)?[...new Set(s.upgrades)]:[],plots:t,forestPlots:n,placedDecors:i,incubators:Array.isArray(s.incubators)?s.incubators.filter(l=>l&&xt[l.animalId]):[],animals:Array.isArray(s.animals)?s.animals.filter(l=>l&&xt[l.animalId]):[],bag:s.bag&&typeof s.bag=="object"?{...s.bag}:{...e.bag},chest:s.chest&&typeof s.chest=="object"?{...s.chest}:{},stats:{...e.stats,...s.stats||{}},lastTentClaimAt:Number(s.lastTentClaimAt)||0,tentLayout:s.tentLayout&&typeof s.tentLayout=="object"?{placed:s.tentLayout.placed&&typeof s.tentLayout.placed=="object"?{...s.tentLayout.placed}:{},customPlaced:Array.isArray(s.tentLayout.customPlaced)?s.tentLayout.customPlaced.map(l=>({...l})):[],themeIdx:typeof s.tentLayout.themeIdx=="number"?s.tentLayout.themeIdx:null}:null,campLayout:s.campLayout&&typeof s.campLayout=="object"?s.campLayout:null,visitorLogs:Array.isArray(s.visitorLogs)?s.visitorLogs.slice(0,25):[],lastSeenVisitorAt:Number(s.lastSeenVisitorAt)||0,visitStats:s.visitStats&&typeof s.visitStats=="object"?s.visitStats:null,updatedAt:Number(s.updatedAt)||0}}var sa=class{constructor(){this.isEmbedded=window.parent&&window.parent!==window,this.isAuthenticated=!1,this.playerId="",this.guestId="guest",this.nickname="\u6C42\u751F\u5192\u96AA\u8005",this.coins=100,this.logs=[],this.skyMode="day",this.camp=xd(),this.listeners=new Set,this.toastListeners=new Set,this._syncTimer=null,this._lastCampMutationAt=0,this._lastSyncReason="",this._sessionInitialized=!1,this.visitHost=null,this._ownCampBackup=null,this._loadLocalFallback(),this._setupBridge()}_storageKey(){return`${o0}${this.playerId||this.guestId||"local"}`}_loadLocalFallback(){try{let e=localStorage.getItem(this._storageKey());if(e){let t=JSON.parse(e);t.camp&&(this.camp=rc(t.camp)),Number.isFinite(Number(t.coins))&&(this.coins=Math.max(0,Math.round(Number(t.coins)))),t.nickname&&(this.nickname=String(t.nickname))}}catch{}}_saveLocal(){try{localStorage.setItem(this._storageKey(),JSON.stringify({coins:this.coins,nickname:this.nickname,camp:this.camp,updatedAt:Date.now()}))}catch{}}_setupBridge(){try{window.parent&&window.parent.document&&window.parent.document.body.classList.contains("day-mode")&&(this.skyMode="day")}catch{}if(window.addEventListener("message",e=>{let t=e&&e.data;if(!(!t||typeof t!="object"))if(t.type==="TOWER_SESSION_SNAPSHOT"){let n=`${this.isAuthenticated?"auth":"guest"}:${this.playerId||this.guestId||"local"}`;this.isAuthenticated=!!t.isAuthenticated,this.playerId=t.playerId||"",this._hasAuthSnapshot=!!(t.isAuthenticated&&t.playerId),this.guestId=t.guestId||"guest";let i=`${this.isAuthenticated?"auth":"guest"}:${this.playerId||this.guestId||"local"}`,r=!this._sessionInitialized||n!==i;(t.skyMode==="day"||t.skyMode==="night")&&(this.skyMode=t.skyMode);let o=t.playerData||{};if(Number.isFinite(Number(o.coins))&&(this.coins=Math.max(0,Math.round(Number(o.coins)))),o.nickname&&(this.nickname=String(o.nickname)),typeof o.lastClaimDate=="string"&&(this.lastClaimDate=o.lastClaimDate),Array.isArray(o.logs)&&(this.logs=o.logs.slice(0,30)),!(!r&&(!!this._syncTimer||Date.now()-(this._lastCampMutationAt||0)<2500))&&!this.isVisiting()&&(r&&this._loadLocalFallback(),o.camp)){let h=rc(o.camp),a=Number(this.camp&&this.camp.updatedAt)||0,c=Number(h.updatedAt)||0;a===0||c>=a?this.camp=h:this._hasAuthSnapshot&&this._flushSync()}this._sessionInitialized=!0,this._saveLocal(),this.emit()}else t.type==="TOWER_HUB_BADGES"?(Number.isFinite(Number(t.unreadSocial))&&(this.unreadSocial=Math.max(0,Number(t.unreadSocial))),Number.isFinite(Number(t.onlineCount))&&(this.onlineCount=Math.max(0,Number(t.onlineCount))),this.emit()):t.type==="TOWER_VISIT_CAMP"?t.hostId&&t.publicCamp&&this.enterVisitMode(t.hostId,t.hostNick||t.hostId,t.publicCamp):t.type==="TOWER_CAMP_VISITOR_EVENT"?t.event&&this.applyIncomingVisitAction(t.event):t.type==="TOWER_STEAL_CLAIM_RES"&&this._resolvePendingSteal(t)}),this.isEmbedded){let e=()=>{this._syncTimer&&this._flushSync()};window.addEventListener("pagehide",e),window.addEventListener("beforeunload",e),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&e()});try{window.parent.postMessage({type:"TOWER_REQUEST_SESSION"},"*")}catch{}}}openHubModal(e){if(this.isEmbedded)try{window.parent.postMessage({type:"TOWER_OPEN_MODAL",modal:e},"*");return}catch{}window.location.href="../index.html"}claimDaily(){if(this.isEmbedded)try{window.parent.postMessage({type:"TOWER_CLAIM_DAILY"},"*");return}catch{}this.toast("\u8ACB\u5F9E\u4E3B\u9801\u958B\u555F\u4EE5\u9818\u53D6\u6BCF\u65E5\u7C3D\u5230\uFF01")}claimRelief(){if(this.isEmbedded)try{window.parent.postMessage({type:"TOWER_CLAIM_RELIEF"},"*");return}catch{}this.toast("\u8ACB\u5F9E\u4E3B\u9801\u958B\u555F\u4EE5\u9818\u53D6\u7834\u7522\u6551\u6FDF\u91D1\uFF01")}onChange(e){return this.listeners.add(e),()=>this.listeners.delete(e)}onToast(e){return this.toastListeners.add(e),()=>this.toastListeners.delete(e)}toast(e){this.toastListeners.forEach(t=>t(e))}emit(){this.listeners.forEach(e=>e(this))}_flushSync(){if(this._syncTimer&&(clearTimeout(this._syncTimer),this._syncTimer=null),!this.isEmbedded)return;let e=this.isVisiting()&&this._ownCampBackup?this._ownCampBackup:this.camp;try{window.parent.postMessage({type:"TOWER_CHILD_PROFILE_SYNC",coins:this.coins,nickname:this.nickname,logs:this.logs.slice(0,30),camp:e,fromAuth:!!this._hasAuthSnapshot,expectedPlayerId:this.playerId||"",persistCloud:!!this._hasAuthSnapshot,reason:this._lastSyncReason||""},"*")}catch{}}_persistOwnWhileVisiting(e=""){let t=Date.now();this._lastCampMutationAt=t,this._lastSyncReason=e;let n=this._ownCampBackup||this.camp;n&&typeof n=="object"&&(n.updatedAt=Math.max(t,(Number(n.updatedAt)||0)+1));try{localStorage.setItem(this._storageKey(),JSON.stringify({coins:this.coins,nickname:this.nickname,camp:n,updatedAt:t}))}catch{}this.emit(),this.isEmbedded&&(this._syncTimer&&clearTimeout(this._syncTimer),this._syncTimer=setTimeout(()=>this._flushSync(),120))}isVisiting(){return!!(this.visitHost&&this.visitHost.hostId)}enterVisitMode(e,t,n){return!e||!n?!1:(this.isVisiting()||(this._ownCampBackup=this.camp),this.visitHost={hostId:String(e),hostNick:String(t||e)},this.camp=rc(n),this.emit(),this.toast(`\u{1F3E1} \u6B61\u8FCE\u4F86\u5230\u300C${this.visitHost.hostNick}\u300D\u7684\u71DF\u5730\uFF01`),!0)}exitVisitMode(){return this.isVisiting()?(this._ownCampBackup&&(this.camp=this._ownCampBackup,this._ownCampBackup=null),this.visitHost=null,this.emit(),this.toast("\u{1F3D5}\uFE0F \u5DF2\u56DE\u5230\u81EA\u5DF1\u7684\u71DF\u5730\uFF01"),!0):!1}_getOwnVisitStats(){let e=this.isVisiting()&&this._ownCampBackup?this._ownCampBackup:this.camp,t=todayKey();return(!e.visitStats||e.visitStats.date!==t)&&(e.visitStats={date:t,stealTotal:0,waterTotal:0,perHost:{}}),(!e.visitStats.perHost||typeof e.visitStats.perHost!="object")&&(e.visitStats.perHost={}),e.visitStats}getVisitLimits(e=this.visitHost?.hostId){let t=this._getOwnVisitStats(),n=e&&t.perHost[e]||{stolenPlots:[],wateredPlots:[]};return{waterLeft:Math.max(0,15-(Number(t.waterTotal)||0)),stealLeft:Math.max(0,10-(Number(t.stealTotal)||0)),hostStealLeft:Math.max(0,3-(n.stolenPlots&&n.stolenPlots.length||0)),stolenPlots:Array.isArray(n.stolenPlots)?n.stolenPlots:[],wateredPlots:Array.isArray(n.wateredPlots)?n.wateredPlots:[]}}helpWaterFriendPlot(e){if(!this.isVisiting())return!1;let t=this.visitHost.hostId,n=this.camp.plots[e];if(!n||!n.cropId||n.watered||this.getPlotProgress(n).state==="ready")return!1;let i=this.getVisitLimits(t);if(i.waterLeft<=0)return this.toast("\u{1F4A7} \u4ECA\u65E5\u5E6B\u597D\u53CB\u6F86\u6C34\u6B21\u6578\u5DF2\u9054\u4E0A\u9650\uFF0815 \u6B21\uFF09\uFF01"),!1;if(i.wateredPlots.includes(e))return this.toast("\u{1F4A7} \u4ECA\u5929\u5DF2\u7D93\u5E6B\u9019\u683C\u6F86\u904E\u6C34\u4E86\uFF01"),!1;let r=this._getOwnVisitStats();r.perHost[t]||(r.perHost[t]={stolenPlots:[],wateredPlots:[]}),r.perHost[t].wateredPlots.push(e),r.waterTotal=(Number(r.waterTotal)||0)+1,n.watered=!0,this.coins=Math.round(this.coins+10);let o=wt[n.cropId]||{id:n.cropId,name:"\u4F5C\u7269",icon:"\u{1F331}"};if(this.isEmbedded)try{window.parent.postMessage({type:"TOWER_CAMP_SOCIAL_ACTION",targetId:t,action:"water",plotIndex:e,cropId:o.id,cropName:o.name,cropIcon:o.icon},"*")}catch{}return this._persistOwnWhileVisiting(`\u5E6B\u597D\u53CB ${this.visitHost.hostNick} \u6F86\u6C34`),this.toast(`\u{1F4A7} \u5E6B\u300C${this.visitHost.hostNick}\u300D\u6F86\u6C34\u6210\u529F\uFF01\u7372\u5F97\u611B\u5FC3\u5C0F\u8CBB +10 \u{1F4B0}`),!0}stealFriendPlot(e){if(!this.isVisiting())return!1;let t=this.visitHost.hostId,n=this.camp.plots[e];if(!n||!n.cropId||this.getPlotProgress(n).state!=="ready")return!1;if((Number(n.stolenCount)||0)>=1)return this.toast("\u{1F977} \u9019\u683C\u5DF2\u7D93\u88AB\u5176\u4ED6\u8A2A\u5BA2\u5077\u904E\u56C9\uFF0C\u7559\u4E00\u9EDE\u7D66\u4E3B\u4EBA\u5427\uFF01"),!1;let i=this.getVisitLimits(t);if(i.stealLeft<=0)return this.toast("\u{1F977} \u4ECA\u65E5\u5077\u83DC\u6B21\u6578\u5DF2\u9054\u4E0A\u9650\uFF0810 \u6B21\uFF09\uFF0C\u660E\u5929\u518D\u4F86\uFF01"),!1;if(i.hostStealLeft<=0)return this.toast("\u{1F977} \u4ECA\u5929\u5C0D\u9019\u4F4D\u597D\u53CB\u5DF2\u7D93\u5077\u5920\u591A\u5566\uFF08\u6BCF\u65E5\u9650 3 \u683C\uFF09\uFF01"),!1;if(i.stolenPlots.includes(e))return this.toast("\u{1F977} \u9019\u683C\u4F60\u5DF2\u7D93\u5077\u904E\u56C9\uFF01"),!1;let r=wt[n.cropId];if(!r)return!1;if(this.isEmbedded){this._pendingStealMap=this._pendingStealMap||new Map;let o=`${t}_${e}`;if(this._pendingStealMap.has(o))return!1;let l=`req_${Date.now()}_${Math.random().toString(36).slice(2,7)}`;this._pendingStealMap.set(o,{reqId:l,hostId:t,hostNick:this.visitHost.hostNick,plotIndex:e,crop:r});try{window.parent.postMessage({type:"TOWER_STEAL_CLAIM_REQ",reqId:l,targetId:t,plotIndex:e,plantedAt:Number(n.plantedAt)||0,cropId:r.id,cropName:r.name,cropIcon:r.icon},"*")}catch{this._pendingStealMap.delete(o)}return!0}return this._grantStealSuccess(t,this.visitHost.hostNick,e,r),!0}_resolvePendingSteal(e){if(!this._pendingStealMap||!e)return;let t=`${e.targetId}_${Number(e.plotIndex)}`,n=this._pendingStealMap.get(t);!n||e.reqId&&n.reqId!==e.reqId||(this._pendingStealMap.delete(t),e.ok?this._grantStealSuccess(n.hostId,n.hostNick,n.plotIndex,n.crop):(this.isVisiting()&&this.visitHost.hostId===n.hostId&&this.camp.plots[n.plotIndex]&&(this.camp.plots[n.plotIndex].stolenCount=1),this.emit(),this.toast("\u{1F977} \u6162\u4E86\u4E00\u6B65\uFF0C\u9019\u683C\u525B\u525B\u5DF2\u7D93\u88AB\u5176\u4ED6\u597D\u53CB\u5077\u8D70\u56C9\uFF01")))}_grantStealSuccess(e,t,n,i){let r=this._ownCampBackup||this.camp;(!r.bag||typeof r.bag!="object")&&(r.bag={});let o=`crop_${i.id}`;r.bag[o]=(Number(r.bag[o])||0)+1;let l=this._getOwnVisitStats();l.perHost[e]||(l.perHost[e]={stolenPlots:[],wateredPlots:[]}),l.perHost[e].stolenPlots.includes(n)||l.perHost[e].stolenPlots.push(n),l.stealTotal=(Number(l.stealTotal)||0)+1,this.isVisiting()&&this.visitHost.hostId===e&&this.camp.plots[n]&&(this.camp.plots[n].stolenCount=1),this._persistOwnWhileVisiting(`\u5411\u597D\u53CB ${t} \u5077\u83DC ${i.name}`),this.toast(`\u{1F977} \u5077\u83DC\u6210\u529F\uFF01\u7372\u5F97 ${i.icon} ${i.name} \xD71\uFF01`)}applyIncomingVisitAction(e){if(!e)return;let t=this.isVisiting()&&this._ownCampBackup?this._ownCampBackup:this.camp;if(!t)return;let n=Number(e.plotIndex);Array.isArray(t.plots)&&Number.isInteger(n)&&t.plots[n]&&t.plots[n].cropId&&(e.action==="water"&&(t.plots[n].watered=!0),e.action==="steal"&&(t.plots[n].stolenCount=Math.min(1,(Number(t.plots[n].stolenCount)||0)+1)));let i=Array.isArray(t.visitorLogs)?t.visitorLogs:[];i.unshift(e),t.visitorLogs=i.slice(0,25),this.emit()}getUnreadVisitorSummary(){let e=this.isVisiting()&&this._ownCampBackup?this._ownCampBackup:this.camp,t=Array.isArray(e?.visitorLogs)?e.visitorLogs:[],n=Number(e?.lastSeenVisitorAt)||0,i=t.filter(l=>(Number(l.at)||0)>n),r=i.filter(l=>l.action==="steal").length,o=i.filter(l=>l.action==="water").length;return{total:i.length,stealCount:r,waterCount:o}}markVisitorsSeen(){let e=this.isVisiting()&&this._ownCampBackup?this._ownCampBackup:this.camp;if(!e)return;let n=(Array.isArray(e.visitorLogs)?e.visitorLogs:[]).reduce((r,o)=>Math.max(r,Number(o.at)||0),0),i=Math.max(Date.now(),n);(Number(e.lastSeenVisitorAt)||0)<i&&(e.lastSeenVisitorAt=i,this.isVisiting()?this._persistOwnWhileVisiting("\u5DF2\u67E5\u770B\u8A2A\u5BA2\u7D00\u9304"):this.persist("\u5DF2\u67E5\u770B\u8A2A\u5BA2\u7D00\u9304"))}persist(e=""){if(this.isVisiting()){this._persistOwnWhileVisiting(e);return}let t=Date.now();this._lastCampMutationAt=t,this._lastSyncReason=e,this.camp&&typeof this.camp=="object"&&(this.camp.updatedAt=Math.max(t,(Number(this.camp.updatedAt)||0)+1)),this._saveLocal(),this.emit(),this.isEmbedded&&(this._syncTimer&&clearTimeout(this._syncTimer),this._syncTimer=setTimeout(()=>this._flushSync(),120))}exitToLobby(){(this._hasAuthSnapshot||!this.isEmbedded)&&(this.persist("\u524D\u5F80\u7A7A\u5CF6\u5927\u5EF3\u7E3D\u89BD"),this._flushSync()),this.isEmbedded?window.parent.postMessage({type:"TOWER_EXIT_GAME",targetFloor:"OVERVIEW"},"*"):window.location.href="../index.html"}flyToFloor(e){(this._hasAuthSnapshot||!this.isEmbedded)&&(this.persist(`\u642D\u4E58\u98DB\u8247\u524D\u5F80 ${e}`),this._flushSync()),this.isEmbedded?window.parent.postMessage({type:"TOWER_SWITCH_FLOOR",targetFloor:e},"*"):window.location.href=`../index.html?floor=${encodeURIComponent(e)}`}addLog(e,t){let n={time:new Date().toLocaleTimeString("zh-TW",{hour12:!1,hour:"2-digit",minute:"2-digit"}),floor:"1F",delta:e,label:t};this.logs=[n,...this.logs||[]].slice(0,30)}mutateCoins(e,t=""){let n=Math.round(this.coins+e);return n<0?!1:(this.coins=n,e>0&&(this.camp.stats.totalEarned+=e),t&&this.addLog(e,t),this.persist(t),!0)}hasUpgrade(e){return this.camp.upgrades.includes(e)}hasSecondFarm(){return this.hasUpgrade("farm2_unlock")}hasSecondPen(){return this.hasUpgrade("pen2_unlock")}getFarm1UnlockedCount(){return this.hasUpgrade("farm_12")?12:this.hasUpgrade("farm_9")?9:6}getFarm2UnlockedCount(){return this.hasSecondFarm()?this.hasUpgrade("farm2_12")?12:this.hasUpgrade("farm2_9")?9:6:0}isPlotUnlocked(e){return e>=0&&e<12?e<this.getFarm1UnlockedCount():e>=12&&e<24?e-12<this.getFarm2UnlockedCount():!1}getUnlockedPlotCount(){return this.getFarm1UnlockedCount()+this.getFarm2UnlockedCount()}getPen1Capacity(){return this.hasUpgrade("pen_9")?9:this.hasUpgrade("pen_6")?6:3}getPen2Capacity(){return this.hasSecondPen()?this.hasUpgrade("pen2_9")?9:this.hasUpgrade("pen2_6")?6:3:0}getPenCapacity(){return this.getPen1Capacity()+this.getPen2Capacity()}getChestCapacity(){return this.hasUpgrade("chest_100")?100:this.hasUpgrade("chest_80")?80:this.hasUpgrade("chest_60")?60:this.hasUpgrade("chest_40")?40:20}getTentLevel(){return this.hasUpgrade("tent_lv4")?4:this.hasUpgrade("tent_lv3")?3:this.hasUpgrade("tent_lv2")?2:1}getTentBuffs(){let e=this.getTentLevel();return e===4?{level:4,name:"\u77F3\u780C\u838A\u5712\u5B85\u90B8",incomePerHour:200,maxHours:24,sellBonusPct:25}:e===3?{level:3,name:"\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B",incomePerHour:80,maxHours:12,sellBonusPct:12}:e===2?{level:2,name:"\u96D9\u5C64\u5E06\u5E03\u5927\u5E33\u7BF7",incomePerHour:30,maxHours:12,sellBonusPct:5}:{level:1,name:"\u5192\u96AA\u5E06\u5E03\u5E33\u7BF7",incomePerHour:0,maxHours:0,sellBonusPct:0}}getTentAccumulatedIncome(e=Date.now()){let t=this.getTentBuffs();if(t.incomePerHour<=0)return{coins:0,hours:0,maxCoins:0,...t};let n=Number(this.camp.lastTentClaimAt)||e,i=Math.min(t.maxHours,Math.max(0,(e-n)/36e5));return{coins:Math.floor(i*t.incomePerHour),hours:i,maxCoins:t.incomePerHour*t.maxHours,...t}}claimTentIncome(){let e=this.getTentAccumulatedIncome();return e.incomePerHour<=0?(this.toast("\u26FA \u5347\u7D1A\u81F3 Lv.2 \u5927\u5E33\u7BF7\u5373\u53EF\u958B\u555F\u56FA\u5B9A\u6536\u76CA\uFF01"),0):e.coins<=0?(this.toast(`\u23F3 \u76EE\u524D\u7D2F\u7A4D\u4E2D\uFF0C\u6BCF\u5C0F\u6642\u7522\u51FA +${e.incomePerHour} \u5E63\uFF01`),0):(this.camp.lastTentClaimAt=Date.now(),this.mutateCoins(e.coins,`\u5E33\u7BF7\u56FA\u5B9A\u6536\u76CA\uFF08Lv.${e.level}\uFF09`),this.toast(`\u{1F3E0} \u9818\u53D6\u71DF\u5730\u56FA\u5B9A\u6536\u76CA +${e.coins} \u5E63\uFF01`),e.coins)}getSellPriceWithBuff(e){let t=this.getTentBuffs().sellBonusPct;return Math.round(e*(1+t/100))}saveTentLayout(e){this.camp.tentLayout=e,this.persist("\u8ABF\u6574\u5E33\u7BF7\u5167\u88DD")}getTotalChestCount(){return Object.values(this.camp.chest).reduce((e,t)=>e+(Number(t)||0),0)}getTotalItemCount(e){return(this.camp.bag[e]||0)+(this.camp.chest[e]||0)}consumeItem(e,t=1){if(t<=0||this.getTotalItemCount(e)<t)return!1;let n=this.camp.bag[e]||0,i=Math.min(n,t),r=t-i;return i>0&&this.addItem("bag",e,-i),r>0&&this.addItem("chest",e,-r),!0}addItem(e,t,n=1){let i=e==="chest"?this.camp.chest:this.camp.bag;i[t]=(i[t]||0)+n,i[t]<=0&&delete i[t]}saveAvatar(e,t=!0){this.camp.avatar={...this.camp.avatar,...e},t&&(this.camp.created=!0),this.persist("\u66F4\u65B0\u89D2\u8272\u5916\u89C0"),this.toast("\u2728 \u89D2\u8272\u9020\u578B\u5DF2\u5132\u5B58\uFF01")}buyOrEquipOutfit(e,t){let i=(OUTFIT_SLOTS[e]||[]).find(o=>o.id===t);if(!i)return!1;let r=this.camp.ownedOutfits.includes(t);if(!r){if(this.coins<i.price)return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${i.price} \u5E63`),!1;this.mutateCoins(-i.price,`\u8CFC\u8CB7\u670D\u88DD\uFF1A${i.name}`),this.camp.ownedOutfits.push(t)}return this.camp.avatar[e]=t,this.persist("\u66F4\u63DB\u670D\u88DD"),this.toast(r?`\u{1F455} \u5DF2\u63DB\u4E0A\u300C${i.name}\u300D`:`\u{1F6CD}\uFE0F \u5DF2\u8CFC\u8CB7\u4E26\u7A7F\u4E0A\u300C${i.name}\u300D\uFF01`),!0}buyOrToggleFurniture(e){let t=na.find(r=>r.id===e);if(!t)return!1;if(!this.camp.ownedFurniture.includes(e))return this.coins<t.price?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${t.price} \u5E63`),!1):(this.mutateCoins(-t.price,`\u8CFC\u8CB7\u5E33\u7BF7\u5BB6\u5177\uFF1A${t.name}`),this.camp.ownedFurniture.push(e),this.camp.placedFurniture.includes(e)||this.camp.placedFurniture.push(e),this.persist(`\u8CFC\u8CB7\u4E26\u64FA\u653E ${t.name}`),this.toast(`\u{1F6CB}\uFE0F \u5DF2\u8CFC\u8CB7\u4E26\u64FA\u51FA\u300C${t.name}\u300D\uFF01`),!0);let i=this.camp.placedFurniture.indexOf(e);return i>=0?(this.camp.placedFurniture.splice(i,1),this.toast(`\u{1F4E6} \u5DF2\u6536\u8D77\u300C${t.name}\u300D`)):(this.camp.placedFurniture.push(e),this.toast(`\u2728 \u5DF2\u64FA\u51FA\u300C${t.name}\u300D`)),this.persist("\u8ABF\u6574\u5E33\u7BF7\u5E03\u7F6E"),!0}hasGreenhouse(){return this.hasUpgrade("farm_greenhouse")}hasGreenhouse2(){return this.hasUpgrade("farm2_greenhouse")}hasNursery(){return this.hasUpgrade("pen_nursery")}hasNursery2(){return this.hasUpgrade("pen2_nursery")}getPlotProgress(e,t=Date.now()){if(!e||!e.cropId)return{state:"empty",pct:0,remSec:0};let n=wt[e.cropId],i=e.index>=12?this.hasGreenhouse2():this.hasGreenhouse(),r=1;i&&(r*=.65),e.watered&&(r*=.8);let o=n.growSec*r,l=Math.max(0,(t-e.plantedAt)/1e3),h=Math.min(1,l/o);return{state:h>=1?"ready":"growing",pct:h,remSec:Math.max(0,o-l)}}plantPlot(e,t){if(!this.isPlotUnlocked(e))return!1;let n=this.camp.plots[e],i=wt[t];if(!n||!i||n.cropId)return!1;let r=`seed_${t}`;if(this.getTotalItemCount(r)>0)this.consumeItem(r,1);else if(i.seedPrice!==0)if(this.coins>=i.seedPrice)this.mutateCoins(-i.seedPrice,`\u8CFC\u8CB7\u4E26\u7A2E\u690D ${i.seedName}`);else return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF08\u9700 ${i.seedPrice} \u5E63\uFF09\uFF0C\u53EF\u5148\u7A2E\u514D\u8CBB\u7684\u{1F360}\u5730\u74DC\u56DE\u8840\uFF01`),!1;return n.cropId=t,n.plantedAt=Date.now(),n.watered=!1,this.persist(`\u7A2E\u690D ${i.name}`),this.toast(`\u{1F331} \u5DF2\u7A2E\u4E0B ${i.icon} ${i.name}\uFF01`),!0}waterPlot(e){let t=this.camp.plots[e];return!t||!t.cropId||t.watered?!1:(t.watered=!0,this.persist("\u8FB2\u5730\u6F86\u6C34"),this.toast("\u{1F4A7} \u6F86\u6C34\u5B8C\u6210\uFF01\u6210\u9577\u901F\u5EA6\u52A0\u5FEB 20%"),!0)}waterAllPlots(){let e=0,t=Date.now();for(let n=0;n<24;n++){if(!this.isPlotUnlocked(n))continue;let i=this.camp.plots[n];i&&i.cropId&&!i.watered&&this.getPlotProgress(i,t).state!=="ready"&&(i.watered=!0,e++)}return e>0?(this.persist("\u4E00\u9375\u6F86\u6C34"),this.toast(`\u{1F4A7} \u5DF2\u70BA ${e} \u683C\u4F5C\u7269\u4E00\u9375\u6F86\u6C34\uFF01\u6210\u9577\u901F\u5EA6\u52A0\u5FEB 20%`)):this.toast("\u{1F4A7} \u76EE\u524D\u6C92\u6709\u9700\u8981\u6F86\u6C34\u7684\u6210\u9577\u4E2D\u4F5C\u7269\u5594\uFF01"),e}harvestPlot(e){let t=this.camp.plots[e];if(!t||!t.cropId||this.getPlotProgress(t).state!=="ready")return!1;let n=wt[t.cropId];return this.addItem("bag",`crop_${n.id}`,1),t.cropId=null,t.plantedAt=0,t.watered=!1,this.camp.stats.harvestedCrops+=1,this.persist(`\u6536\u6210 ${n.name}`),this.toast(`\u{1F389} \u6536\u6210 ${n.icon} ${n.name} x1\uFF01`),!0}harvestAllReady(){let e=0,t=Date.now();for(let n=0;n<24;n++){if(!this.isPlotUnlocked(n))continue;let i=this.camp.plots[n];i.cropId&&this.getPlotProgress(i,t).state==="ready"&&(this.addItem("bag",`crop_${wt[i.cropId].id}`,1),i.cropId=null,i.plantedAt=0,i.watered=!1,this.camp.stats.harvestedCrops+=1,e++)}return e>0?(this.persist("\u4E00\u9375\u6536\u6210\u8FB2\u4F5C\u7269"),this.toast(`\u{1F33E} \u4E00\u9375\u6536\u6210\u4E86 ${e} \u683C\u6210\u719F\u4F5C\u7269\uFF01`)):this.toast("\u{1F331} \u76EE\u524D\u9084\u6C92\u6709\u6210\u719F\u7684\u4F5C\u7269\u5594\uFF01"),e}canCook(e){return e.station==="kitchen"&&!this.hasUpgrade("kitchen")?!1:Object.entries(e.ingredients).every(([t,n])=>this.getTotalItemCount(t)>=n)}cookRecipe(e,t=!1){let n=Os.find(i=>i.id===e);if(!n)return!1;if(n.station==="kitchen"&&!this.hasUpgrade("kitchen")){let i=_i.find(r=>r.id==="kitchen")?.price??450;return this.toast(`\u{1F512} \u9700\u8981\u5148\u5728\u78BC\u982D\u5546\u5E97\u89E3\u9396\u300C\u6599\u7406\u53F0\u300D\uFF08${i} \u5E63\uFF09\uFF01`),!1}if(!this.canCook(n))return this.toast("\u{1F9FA} \u98DF\u6750\u4E0D\u8DB3\uFF0C\u5FEB\u53BB\u8FB2\u5730\u6216\u7267\u5834\u63A1\u6536\u5427\uFF01"),!1;if(Object.entries(n.ingredients).forEach(([i,r])=>this.consumeItem(i,r)),this.addItem("bag",n.id,1),this.camp.stats.cookedDishes+=1,t){let i=Math.max(5,Math.round(n.sellPrice*.25));this.mutateCoins(i,`\u5B8C\u7F8E\u706B\u5019\u52A0\u6210\uFF1A${n.name}`),this.toast(`\u2728 \u5B8C\u7F8E\u706B\u5019\uFF01\u505A\u51FA ${n.icon} ${n.name}\uFF0C\u984D\u5916\u7372\u5F97 +${i} \u5E63\u5C0F\u8CBB\uFF01`)}else this.persist(`\u6599\u7406 ${n.name}`),this.toast(`\u{1F373} \u6599\u7406\u5B8C\u6210\uFF1A${n.icon} ${n.name} x1\uFF01`);return!0}getCurrentAnimalSlotsUsed(){return this.camp.incubators.length+this.camp.animals.length}getPenSlotsUsed(e=1){let t=n=>(n.pen===2?2:1)===e;return this.camp.incubators.filter(t).length+this.camp.animals.filter(t).length}startIncubate(e,t=null){let n=xt[e];if(!n)return!1;let i=t===2?2:t===1?1:null;if(i||(this.getPenSlotsUsed(1)<this.getPen1Capacity()?i=1:this.hasSecondPen()&&this.getPenSlotsUsed(2)<this.getPen2Capacity()?i=2:i=1),i===2&&!this.hasSecondPen())return!1;let r=i===2?this.getPen2Capacity():this.getPen1Capacity();if(this.getPenSlotsUsed(i)>=r)return this.toast(`\u{1F3E1} \u7B2C${i===2?"\u4E8C":"\u4E00"}\u7267\u5834\u5DF2\u6EFF\uFF08\u4E0A\u9650 ${r} \u96BB\uFF09\uFF0C\u8ACB\u5148\u6536\u6210\u6216\u64F4\u5145\u570D\u6B04\uFF01`),!1;let o=`egg_${e}`;if(this.getTotalItemCount(o)>0)this.consumeItem(o,1);else if(this.coins>=n.eggPrice)this.mutateCoins(-n.eggPrice,`\u8CFC\u8CB7\u4E26\u5B75\u5316 ${n.eggName}`);else return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF08\u9700 ${n.eggPrice.toLocaleString()} \u5E63\uFF09\uFF01`),!1;return this.camp.incubators.push({uid:`egg_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,animalId:e,pen:i,startAt:Date.now()}),this.persist(`\u653E\u5165\u5B75\u5316\uFF1A${n.eggName}`),this.toast(`\u{1FABA} \u5DF2\u5C07 ${n.eggName} \u653E\u9032\u7B2C${i===2?"\u4E8C":"\u4E00"}\u7267\u5834\u5B75\u86CB\u5DE2\uFF01`),!0}getEggProgress(e,t=Date.now()){let n=xt[e.animalId],r=(e.pen===2?this.hasNursery2():this.hasNursery())?.65:1,o=n.hatchSec*r,l=Math.max(0,(t-e.startAt)/1e3),h=Math.min(1,l/o);return{ready:h>=1,pct:h,remSec:Math.max(0,o-l)}}hatchEgg(e){let t=this.camp.incubators.findIndex(o=>o.uid===e);if(t<0)return!1;let n=this.camp.incubators[t];if(!this.getEggProgress(n).ready)return!1;let i=xt[n.animalId],r=n.pen===2?2:1;return this.camp.incubators.splice(t,1),this.camp.animals.push({uid:`ani_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,animalId:n.animalId,pen:r,bornAt:Date.now(),fedCount:0}),this.persist(`\u5B75\u5316 ${i.name}`),this.toast(`\u{1F423} \u7834\u6BBC\u5566\uFF01\u53EF\u611B\u7684 ${i.animalIcon} ${i.name} \u9032\u5165\u7B2C${r===2?"\u4E8C":"\u4E00"}\u7267\u5834\u570D\u6B04\u4E86\uFF01`),!0}getAnimalProgress(e,t=Date.now()){let n=xt[e.animalId],i=typeof e.fedBoost=="number"?e.fedBoost:e.fedCount>0?.5:0,o=(e.pen===2?this.hasNursery2():this.hasNursery())?.65:1,l=i>0?Math.max(.1,1-i):1,h=n.growSec*o*l,a=Math.max(0,(t-e.bornAt)/1e3),c=Math.min(1,a/h);return{ready:c>=1,pct:c,remSec:Math.max(0,h-a),boost:i,effectiveGrowSec:h}}feedAnimal(e,t=null){let n=this.camp.animals.find(d=>d.uid===e);if(!n||n.fedCount>0||this.getAnimalProgress(n).ready)return!1;let i=null;if(t){let d=t.startsWith("crop_")?t:`crop_${t}`;this.getTotalItemCount(d)>0&&qe[d]?.category==="crop"&&(i=d)}else i=Object.keys(qe).find(d=>d.startsWith("crop_")&&qe[d]?.category==="crop"&&this.getTotalItemCount(d)>0);if(!i)return this.toast("\u{1F331} \u80CC\u5305\u8207\u5132\u7269\u7BB1\u90FD\u6C92\u6709\u8FB2\u4F5C\u7269\u53EF\u4EE5\u9935\u98DF\uFF0C\u5148\u6536\u6210\u4E00\u4E9B\u4F5C\u7269\u5427\uFF01"),!1;let r=xt[n.animalId],o=wt[qe[i].cropId],l=o?.feedBoost??.5,h=!!(o&&r?.favCrop===o.id),a=h?Math.min(.9,l*1.5):l,c=Math.round(a*100);return this.consumeItem(i,1),n.fedCount=1,n.fedCropId=o?.id||null,n.fedBoost=a,n.fedFav=h,this.persist(`\u9935\u98DF\u52D5\u7269\uFF1A${o?o.name:qe[i].name}`),this.toast(h?`\u{1F496} \u6700\u611B\u98FC\u6599\uFF01\u9935\u98DF ${o.icon}${o.name} \u6210\u9577\u52A0\u901F ${c}%\uFF01`:`${o?o.icon:"\u{1F955}"} \u9935\u98DF ${qe[i].name}\uFF08\u50F9\u503C ${o?.sellPrice??0} \u5E63\uFF09\u6210\u529F\uFF01\u52D5\u7269\u6210\u9577\u52A0\u901F ${c}%\uFF01`),!0}getByproductProgress(e,t=Date.now()){let n=xt[e.animalId];if(!n?.byproduct)return null;let i=this.getAnimalProgress(e,t);if(!i.ready)return null;let r=typeof e.lastProdAt=="number"?e.lastProdAt:e.bornAt+i.effectiveGrowSec*1e3,o=Math.max(0,(t-r)/1e3),l=Math.min(1,o/n.byproduct.intervalSec);return{ready:l>=1,pct:l,remSec:Math.max(0,n.byproduct.intervalSec-o),byproduct:n.byproduct}}collectByproduct(e){let t=this.camp.animals.find(i=>i.uid===e);if(!t)return!1;let n=this.getByproductProgress(t);return!n||!n.ready?!1:(t.lastProdAt=Date.now(),this.addItem("bag",n.byproduct.id,1),this.persist(`\u63A1\u6536\u526F\u7522\u7269\uFF1A${n.byproduct.name}`),this.toast(`\u{1F9FA} \u63A1\u6536\u6210\u529F\uFF01\u7372\u5F97 ${n.byproduct.icon} ${n.byproduct.name} x1\uFF01`),!0)}processAnimalToMeat(e){let t=this.camp.animals.findIndex(r=>r.uid===e);if(t<0)return!1;let n=this.camp.animals[t];if(!this.getAnimalProgress(n).ready)return!1;let i=xt[n.animalId];return this.camp.animals.splice(t,1),this.addItem("bag",i.meatId,1),this.camp.stats.raisedAnimals+=1,this.persist(`\u52D5\u7269\u52A0\u5DE5\uFF1A${i.meatName}`),this.toast(`\u{1F4E6} \u6536\u6210\u5B8C\u6210\uFF01\u7372\u5F97 ${i.meatIcon} ${i.meatName} x1\uFF01`),!0}buyItem(e,t=1){let n=qe[e];if(!n||typeof n.buyPrice!="number")return!1;let i=n.buyPrice*t;return i>0&&this.coins<i?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${i} \u5E63`),!1):(i>0&&this.mutateCoins(-i,`\u8CFC\u8CB7 ${n.name} x${t}`),this.addItem("bag",e,t),this.persist(`\u8CFC\u8CB7 ${n.name}`),this.toast(`\u{1F6D2} \u5DF2\u8CFC\u8CB7 ${n.icon} ${n.name} x${t}`),!0)}sellItem(e,t=1){let n=qe[e],i=this.camp.bag[e]||0;if(!n||!n.sellPrice||i<t)return!1;this.addItem("bag",e,-t);let r=this.getSellPriceWithBuff(n.sellPrice)*t;return this.mutateCoins(r,`\u8CA9\u8CE3 ${n.name} x${t}`),this.toast(`\u{1F4B0} \u8CE3\u51FA ${n.name} x${t}\uFF0C\u7372\u5F97 +${r} \u5E63\uFF01`),!0}sellAllProduce(){let e=0,t=0;return Object.entries({...this.camp.bag}).forEach(([n,i])=>{let r=qe[n];!r||!r.sellPrice||i<=0||(r.category==="crop"||r.category==="meat"||r.category==="dish"||r.category==="byproduct")&&(this.addItem("bag",n,-i),e+=this.getSellPriceWithBuff(r.sellPrice)*i,t+=i)}),t===0?(this.toast("\u{1F9FA} \u80CC\u5305\u6C92\u6709\u53EF\u8CA9\u8CE3\u7684\u4F5C\u7269\u3001\u8089\u54C1\u6216\u6599\u7406\u5594\uFF01"),0):(this.mutateCoins(e,`\u78BC\u982D\u4E00\u9375\u6536\u8CFC\uFF08${t} \u4EF6\uFF09`),this.toast(`\u{1F4B0} \u78BC\u982D\u5546\u5E97\u6536\u8CFC\u4E86 ${t} \u4EF6\u5546\u54C1\uFF0C\u9032\u5E33 +${e} \u5E63\uFF01`),e)}buyUpgrade(e){let t=_i.find(r=>r.id===e);if(!t||this.hasUpgrade(e))return!1;let i=(t.requires?Array.isArray(t.requires)?t.requires:[t.requires]:[]).filter(r=>!this.hasUpgrade(r));if(i.length>0){let r=i.map(o=>_i.find(l=>l.id===o)?.name||o).join("\u3001");return this.toast(`\u{1F512} \u9700\u5148\u5B8C\u6210\u524D\u7F6E\u5347\u7D1A\uFF1A${r}`),!1}return this.coins<t.price?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${t.price} \u5E63`),!1):(this.camp.upgrades.push(e),e.startsWith("tent_lv")&&!this.camp.lastTentClaimAt&&(this.camp.lastTentClaimAt=Date.now()),this.mutateCoins(-t.price,`\u5347\u7D1A\uFF1A${t.name}`),this.toast(`\u{1F389} \u5347\u7D1A\u5B8C\u6210\uFF1A${t.name}\uFF01`),!0)}moveToChest(e,t=1){return(this.camp.bag[e]||0)<t?!1:this.getTotalChestCount()+t>this.getChestCapacity()?(this.toast(`\u{1F4E6} \u5132\u7269\u7BB1\u5DF2\u6EFF\uFF08\u4E0A\u9650 ${this.getChestCapacity()} \u4EF6\uFF09\uFF0C\u53EF\u5347\u7D1A\u64F4\u5BB9\uFF01`),!1):(this.addItem("bag",e,-t),this.addItem("chest",e,t),this.persist("\u5B58\u5165\u5132\u7269\u7BB1"),!0)}takeFromChest(e,t=1){return(this.camp.chest[e]||0)<t?!1:(this.addItem("chest",e,-t),this.addItem("bag",e,t),this.persist("\u53D6\u51FA\u5132\u7269\u7BB1"),!0)}saveCampLayout(e){this.camp.campLayout=e&&typeof e=="object"?JSON.parse(JSON.stringify(e)):null,this.persist("\u8ABF\u6574\u71DF\u5730\u914D\u7F6E")}resetCampLayout(){this.camp.campLayout=null,this.persist("\u6062\u5FA9\u9810\u8A2D\u71DF\u5730\u914D\u7F6E")}getUnlockedForestCount(){return this.hasUpgrade("forest_9")?9:this.hasUpgrade("forest_6")?6:4}isForestPlotUnlocked(e){return e>=0&&e<this.getUnlockedForestCount()}getForestProgress(e,t=Date.now()){if(!e||!e.treeId||!At[e.treeId])return{state:"empty",pct:0,remSec:0};let i=At[e.treeId].growSec*(e.watered?.8:1),r=Math.max(0,(t-e.plantedAt)/1e3),o=Math.min(1,r/i);return{state:o>=1?"ready":"growing",pct:o,remSec:Math.max(0,i-r),effectiveGrowSec:i}}plantTree(e,t){if(!this.isForestPlotUnlocked(e))return!1;let n=this.camp.forestPlots[e],i=At[t];if(!n||n.treeId||!i)return!1;let r=`seedling_${i.id}`;if(this.getTotalItemCount(r)>0)this.consumeItem(r,1);else if(i.seedPrice>0){if(this.coins<i.seedPrice)return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${i.seedPrice.toLocaleString()} \u5E63\u8CFC\u8CB7${i.seedlingName}`),!1;this.mutateCoins(-i.seedPrice,`\u8CFC\u8CB7${i.seedlingName}`)}return n.treeId=t,n.plantedAt=Date.now(),n.watered=!1,this.persist(`\u6797\u5834\u683D\u7A2E\uFF1A${i.name}`),!0}waterForestPlot(e){let t=this.camp.forestPlots[e];return!t||!t.treeId||t.watered?!1:(t.watered=!0,this.persist("\u6797\u5834\u6F86\u6C34"),!0)}waterAllForestPlots(){let e=0,t=Date.now();for(let n=0;n<9;n++){if(!this.isForestPlotUnlocked(n))continue;let i=this.camp.forestPlots[n];i&&i.treeId&&!i.watered&&this.getForestProgress(i,t).state!=="ready"&&(i.watered=!0,e++)}return e>0?(this.persist("\u6797\u5834\u4E00\u9375\u6F86\u6C34"),this.toast(`\u{1F4A7} \u5DF2\u70BA ${e} \u683C\u6A39\u82D7\u4E00\u9375\u6F86\u6C34\uFF01\u6210\u9577\u901F\u5EA6\u52A0\u5FEB 20%`)):this.toast("\u{1F4A7} \u76EE\u524D\u6C92\u6709\u9700\u8981\u6F86\u6C34\u7684\u6210\u9577\u4E2D\u6A39\u82D7\u5594\uFF01"),e}chopForestPlot(e,t=!1){let n=this.camp.forestPlots[e];if(!n||!n.treeId||this.getForestProgress(n).state!=="ready")return!1;let r=At[n.treeId];return this.addItem("bag",r.woodId,r.woodQty),n.treeId=null,n.plantedAt=0,n.watered=!1,t||(this.persist(`\u780D\u4F10${r.name}`),this.toast(`\u{1FA93} \u780D\u4F10\u5B8C\u6210\uFF01\u7372\u5F97 ${r.woodIcon} ${r.woodName} \xD7${r.woodQty}`)),!0}transplantForestPlot(e){let t=this.camp.forestPlots[e];if(!t||!t.treeId||this.getForestProgress(t).state!=="ready")return!1;let i=At[t.treeId];return this.addItem("bag",i.decorId,1),t.treeId=null,t.plantedAt=0,t.watered=!1,this.persist(`\u79FB\u690D\u88DD\u98FE\u6A39\uFF1A${i.decorName}`),this.toast(`\u{1F332} \u5DF2\u79FB\u690D\u300C${i.decorName}\u300D\u9032\u80CC\u5305\uFF0C\u53EF\u65BC\u5EFA\u9020\u6A21\u5F0F\u64FA\u653E\uFF01`),!0}chopAllForestReady(){let e=0,t=Date.now();for(let n=0;n<9;n++){if(!this.isForestPlotUnlocked(n))continue;let i=this.camp.forestPlots[n];i&&i.treeId&&this.getForestProgress(i,t).state==="ready"&&this.chopForestPlot(n,!0)&&e++}return e>0?(this.persist(`\u4E00\u9375\u780D\u4F10 ${e} \u68F5\u6A39\u6728`),this.toast(`\u{1FA93} \u4E00\u9375\u780D\u4F10 ${e} \u68F5\u6A39\u6728\uFF0C\u6728\u6750\u5DF2\u5B58\u5165\u80CC\u5305\uFF01`)):this.toast("\u{1F332} \u76EE\u524D\u6C92\u6709\u6210\u719F\u7684\u6A39\u6728\u53EF\u780D\u4F10"),e}chopNativePine(){this.addItem("bag","wood_pine",2),this.toast("\u{1FA93} \u5DF2\u780D\u9664\u677E\u6A39\uFF01\u7372\u5F97 \u{1FAB5} \u677E\u6728\u539F\u6728 \xD72")}canCraftFurniture(e){return!e||!e.ingredients?!1:Object.entries(e.ingredients).every(([t,n])=>this.getTotalItemCount(t)>=n)}craftFurniture(e){let t=Fs.find(n=>n.id===e);return t?this.canCraftFurniture(t)?(Object.entries(t.ingredients).forEach(([n,i])=>{this.consumeItem(n,i)}),this.addItem("bag",t.id,1),this.persist(`\u88FD\u4F5C\u5BB6\u5177\uFF1A${t.name}`),this.toast(`\u{1F528} \u6210\u529F\u88FD\u4F5C\u300C${t.icon} ${t.name}\u300D\uFF01\u53EF\u65BC\u5EFA\u9020\u6A21\u5F0F\u6216\u5E33\u7BF7\u5167\u64FA\u653E`),!0):(this.toast("\u{1FAB5} \u6750\u6599\u4E0D\u8DB3\uFF01\u8ACB\u5148\u53BB\u6797\u5834\u780D\u4F10\u6728\u6750\u6216\u7267\u5834\u63A1\u96C6\u7F8A\u6BDB"),!1):!1}placeDecorTree(e,t,n,i=0){let r=qe[e],o=!!(r&&r.category==="decor_tree"&&At[r.treeId]),l=!!(r&&(r.category==="craft_furn"||r.category==="shop_furn")&&r.furnId);if(!o&&!l)return null;if((this.camp.placedDecors||[]).length>=50)return this.toast("\u26A0\uFE0F \u5CF6\u4E0A\u88DD\u98FE\u7269\u8207\u5BB6\u5177\u5DF2\u9054\u4E0A\u9650\uFF0850 \u4EF6\uFF09\uFF0C\u8ACB\u5148\u6536\u8D77\u90E8\u5206\u64FA\u8A2D"),null;if(this.getTotalItemCount(e)<=0)return this.toast(`\u80CC\u5305\u6C92\u6709\u300C${r.name}\u300D`),null;this.consumeItem(e,1);let a={uid:`${o?"decor":"cfurn"}_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,itemId:e,...o?{treeId:r.treeId}:{furnId:r.furnId},x:Math.round(t*100)/100,z:Math.round(n*100)/100,rot:Math.round(i*1e3)/1e3};return Array.isArray(this.camp.placedDecors)||(this.camp.placedDecors=[]),this.camp.placedDecors.push(a),this.persist(`\u64FA\u653E\u88DD\u98FE\uFF1A${r.name}`),a}updateDecorTreeTransform(e,t,n,i){let r=(this.camp.placedDecors||[]).find(o=>o.uid===e);return r?(r.x=Math.round(t*100)/100,r.z=Math.round(n*100)/100,r.rot=Math.round(i*1e3)/1e3,this.persist("\u8ABF\u6574\u88DD\u98FE\u7269\u4F4D\u7F6E"),!0):!1}storeDecorTree(e){let t=(this.camp.placedDecors||[]).findIndex(i=>i.uid===e);if(t<0)return!1;let n=this.camp.placedDecors[t];return this.camp.placedDecors.splice(t,1),this.addItem("bag",n.itemId,1),this.persist(`\u6536\u56DE\u64FA\u8A2D\uFF1A${qe[n.itemId]?.name||"\u88DD\u98FE\u7269"}`),this.toast(`\u{1F4E6} \u5DF2\u5C07\u300C${qe[n.itemId]?.name||"\u88DD\u98FE\u7269"}\u300D\u6536\u56DE\u80CC\u5305`),!0}chopDecorTree(e){let t=(this.camp.placedDecors||[]).findIndex(r=>r.uid===e);if(t<0)return!1;let n=this.camp.placedDecors[t],i=At[n.treeId];return this.camp.placedDecors.splice(t,1),i&&(this.addItem("bag",i.woodId,i.woodQty),this.persist(`\u780D\u4F10\u88DD\u98FE\u6A39\uFF1A${i.name}`),this.toast(`\u{1FA93} \u5DF2\u780D\u9664\uFF01\u7372\u5F97 ${i.woodIcon} ${i.woodName} \xD7${i.woodQty}`)),!0}};var _d={type:"change"},oc={type:"start"},Md={type:"end"},ra=new si,wd=new nn,a0=Math.cos(70*ht.DEG2RAD),oa=class extends zn{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Jt.ROTATE,MIDDLE:Jt.DOLLY,RIGHT:Jt.PAN},this.touches={ONE:cn.ROTATE,TWO:cn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return l.phi},this.getAzimuthalAngle=function(){return l.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(q){q.addEventListener("keydown",Q),this._domElementKeyEvents=q},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Q),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(_d),n.update(),r=i.NONE},this.update=(function(){let q=new N,Ce=new fn().setFromUnitVectors(e.up,new N(0,1,0)),Oe=Ce.clone().invert(),We=new N,ae=new fn,rt=new N,at=2*Math.PI;return function(hn=null){let on=n.object.position;q.copy(on).sub(n.target),q.applyQuaternion(Ce),l.setFromVector3(q),n.autoRotate&&r===i.NONE&&H(C(hn)),n.enableDamping?(l.theta+=h.theta*n.dampingFactor,l.phi+=h.phi*n.dampingFactor):(l.theta+=h.theta,l.phi+=h.phi);let Lt=n.minAzimuthAngle,It=n.maxAzimuthAngle;isFinite(Lt)&&isFinite(It)&&(Lt<-Math.PI?Lt+=at:Lt>Math.PI&&(Lt-=at),It<-Math.PI?It+=at:It>Math.PI&&(It-=at),Lt<=It?l.theta=Math.max(Lt,Math.min(It,l.theta)):l.theta=l.theta>(Lt+It)/2?Math.max(Lt,l.theta):Math.min(It,l.theta)),l.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,l.phi)),l.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(c,n.dampingFactor):n.target.add(c),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&E||n.object.isOrthographicCamera?l.radius=k(l.radius):l.radius=k(l.radius*a),q.setFromSpherical(l),q.applyQuaternion(Oe),on.copy(n.target).add(q),n.object.lookAt(n.target),n.enableDamping===!0?(h.theta*=1-n.dampingFactor,h.phi*=1-n.dampingFactor,c.multiplyScalar(1-n.dampingFactor)):(h.set(0,0,0),c.set(0,0,0));let jn=!1;if(n.zoomToCursor&&E){let gn=null;if(n.object.isPerspectiveCamera){let wn=q.length();gn=k(wn*a);let an=wn-gn;n.object.position.addScaledVector(b,an),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let wn=new N(M.x,M.y,0);wn.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/a)),n.object.updateProjectionMatrix(),jn=!0;let an=new N(M.x,M.y,0);an.unproject(n.object),n.object.position.sub(an).add(wn),n.object.updateMatrixWorld(),gn=q.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;gn!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(gn).add(n.object.position):(ra.origin.copy(n.object.position),ra.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(ra.direction))<a0?e.lookAt(n.target):(wd.setFromNormalAndCoplanarPoint(n.object.up,n.target),ra.intersectPlane(wd,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/a)),n.object.updateProjectionMatrix(),jn=!0);return a=1,E=!1,jn||We.distanceToSquared(n.object.position)>o||8*(1-ae.dot(n.object.quaternion))>o||rt.distanceToSquared(n.target)>0?(n.dispatchEvent(_d),We.copy(n.object.position),ae.copy(n.object.quaternion),rt.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",ye),n.domElement.removeEventListener("pointerdown",ge),n.domElement.removeEventListener("pointercancel",Ae),n.domElement.removeEventListener("wheel",Ne),n.domElement.removeEventListener("pointermove",Se),n.domElement.removeEventListener("pointerup",Ae),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",Q),n._domElementKeyEvents=null)};let n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=i.NONE,o=1e-6,l=new Tr,h=new Tr,a=1,c=new N,d=new ve,u=new ve,p=new ve,m=new ve,g=new ve,f=new ve,x=new ve,y=new ve,v=new ve,b=new N,M=new ve,E=!1,T=[],A={};function C(q){return q!==null?2*Math.PI/60*n.autoRotateSpeed*q:2*Math.PI/60/60*n.autoRotateSpeed}function S(q){let Ce=Math.abs(q)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*Ce)}function H(q){h.theta-=q}function _(q){h.phi-=q}let P=(function(){let q=new N;return function(Oe,We){q.setFromMatrixColumn(We,0),q.multiplyScalar(-Oe),c.add(q)}})(),L=(function(){let q=new N;return function(Oe,We){n.screenSpacePanning===!0?q.setFromMatrixColumn(We,1):(q.setFromMatrixColumn(We,0),q.crossVectors(n.object.up,q)),q.multiplyScalar(Oe),c.add(q)}})(),G=(function(){let q=new N;return function(Oe,We){let ae=n.domElement;if(n.object.isPerspectiveCamera){let rt=n.object.position;q.copy(rt).sub(n.target);let at=q.length();at*=Math.tan(n.object.fov/2*Math.PI/180),P(2*Oe*at/ae.clientHeight,n.object.matrix),L(2*We*at/ae.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(P(Oe*(n.object.right-n.object.left)/n.object.zoom/ae.clientWidth,n.object.matrix),L(We*(n.object.top-n.object.bottom)/n.object.zoom/ae.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function X(q){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?a/=q:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function B(q){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?a*=q:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function O(q,Ce){if(!n.zoomToCursor)return;E=!0;let Oe=n.domElement.getBoundingClientRect(),We=q-Oe.left,ae=Ce-Oe.top,rt=Oe.width,at=Oe.height;M.x=We/rt*2-1,M.y=-(ae/at)*2+1,b.set(M.x,M.y,1).unproject(n.object).sub(n.object.position).normalize()}function k(q){return Math.max(n.minDistance,Math.min(n.maxDistance,q))}function z(q){d.set(q.clientX,q.clientY)}function $(q){O(q.clientX,q.clientX),x.set(q.clientX,q.clientY)}function de(q){m.set(q.clientX,q.clientY)}function I(q){u.set(q.clientX,q.clientY),p.subVectors(u,d).multiplyScalar(n.rotateSpeed);let Ce=n.domElement;H(2*Math.PI*p.x/Ce.clientHeight),_(2*Math.PI*p.y/Ce.clientHeight),d.copy(u),n.update()}function U(q){y.set(q.clientX,q.clientY),v.subVectors(y,x),v.y>0?X(S(v.y)):v.y<0&&B(S(v.y)),x.copy(y),n.update()}function j(q){g.set(q.clientX,q.clientY),f.subVectors(g,m).multiplyScalar(n.panSpeed),G(f.x,f.y),m.copy(g),n.update()}function le(q){O(q.clientX,q.clientY),q.deltaY<0?B(S(q.deltaY)):q.deltaY>0&&X(S(q.deltaY)),n.update()}function W(q){let Ce=!1;switch(q.code){case n.keys.UP:q.ctrlKey||q.metaKey||q.shiftKey?_(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):G(0,n.keyPanSpeed),Ce=!0;break;case n.keys.BOTTOM:q.ctrlKey||q.metaKey||q.shiftKey?_(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):G(0,-n.keyPanSpeed),Ce=!0;break;case n.keys.LEFT:q.ctrlKey||q.metaKey||q.shiftKey?H(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):G(n.keyPanSpeed,0),Ce=!0;break;case n.keys.RIGHT:q.ctrlKey||q.metaKey||q.shiftKey?H(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):G(-n.keyPanSpeed,0),Ce=!0;break}Ce&&(q.preventDefault(),n.update())}function ce(q){if(T.length===1)d.set(q.pageX,q.pageY);else{let Ce=ut(q),Oe=.5*(q.pageX+Ce.x),We=.5*(q.pageY+Ce.y);d.set(Oe,We)}}function Y(q){if(T.length===1)m.set(q.pageX,q.pageY);else{let Ce=ut(q),Oe=.5*(q.pageX+Ce.x),We=.5*(q.pageY+Ce.y);m.set(Oe,We)}}function Z(q){let Ce=ut(q),Oe=q.pageX-Ce.x,We=q.pageY-Ce.y,ae=Math.sqrt(Oe*Oe+We*We);x.set(0,ae)}function se(q){n.enableZoom&&Z(q),n.enablePan&&Y(q)}function me(q){n.enableZoom&&Z(q),n.enableRotate&&ce(q)}function oe(q){if(T.length==1)u.set(q.pageX,q.pageY);else{let Oe=ut(q),We=.5*(q.pageX+Oe.x),ae=.5*(q.pageY+Oe.y);u.set(We,ae)}p.subVectors(u,d).multiplyScalar(n.rotateSpeed);let Ce=n.domElement;H(2*Math.PI*p.x/Ce.clientHeight),_(2*Math.PI*p.y/Ce.clientHeight),d.copy(u)}function D(q){if(T.length===1)g.set(q.pageX,q.pageY);else{let Ce=ut(q),Oe=.5*(q.pageX+Ce.x),We=.5*(q.pageY+Ce.y);g.set(Oe,We)}f.subVectors(g,m).multiplyScalar(n.panSpeed),G(f.x,f.y),m.copy(g)}function pe(q){let Ce=ut(q),Oe=q.pageX-Ce.x,We=q.pageY-Ce.y,ae=Math.sqrt(Oe*Oe+We*We);y.set(0,ae),v.set(0,Math.pow(y.y/x.y,n.zoomSpeed)),X(v.y),x.copy(y);let rt=(q.pageX+Ce.x)*.5,at=(q.pageY+Ce.y)*.5;O(rt,at)}function ne(q){n.enableZoom&&pe(q),n.enablePan&&D(q)}function re(q){n.enableZoom&&pe(q),n.enableRotate&&oe(q)}function ge(q){n.enabled!==!1&&(T.length===0&&(n.domElement.setPointerCapture(q.pointerId),n.domElement.addEventListener("pointermove",Se),n.domElement.addEventListener("pointerup",Ae)),Me(q),q.pointerType==="touch"?xe(q):Ie(q))}function Se(q){n.enabled!==!1&&(q.pointerType==="touch"?De(q):Xe(q))}function Ae(q){be(q),T.length===0&&(n.domElement.releasePointerCapture(q.pointerId),n.domElement.removeEventListener("pointermove",Se),n.domElement.removeEventListener("pointerup",Ae)),n.dispatchEvent(Md),r=i.NONE}function Ie(q){let Ce;switch(q.button){case 0:Ce=n.mouseButtons.LEFT;break;case 1:Ce=n.mouseButtons.MIDDLE;break;case 2:Ce=n.mouseButtons.RIGHT;break;default:Ce=-1}switch(Ce){case Jt.DOLLY:if(n.enableZoom===!1)return;$(q),r=i.DOLLY;break;case Jt.ROTATE:if(q.ctrlKey||q.metaKey||q.shiftKey){if(n.enablePan===!1)return;de(q),r=i.PAN}else{if(n.enableRotate===!1)return;z(q),r=i.ROTATE}break;case Jt.PAN:if(q.ctrlKey||q.metaKey||q.shiftKey){if(n.enableRotate===!1)return;z(q),r=i.ROTATE}else{if(n.enablePan===!1)return;de(q),r=i.PAN}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(oc)}function Xe(q){switch(r){case i.ROTATE:if(n.enableRotate===!1)return;I(q);break;case i.DOLLY:if(n.enableZoom===!1)return;U(q);break;case i.PAN:if(n.enablePan===!1)return;j(q);break}}function Ne(q){n.enabled===!1||n.enableZoom===!1||r!==i.NONE||(q.preventDefault(),n.dispatchEvent(oc),le(q),n.dispatchEvent(Md))}function Q(q){n.enabled===!1||n.enablePan===!1||W(q)}function xe(q){switch(_t(q),T.length){case 1:switch(n.touches.ONE){case cn.ROTATE:if(n.enableRotate===!1)return;ce(q),r=i.TOUCH_ROTATE;break;case cn.PAN:if(n.enablePan===!1)return;Y(q),r=i.TOUCH_PAN;break;default:r=i.NONE}break;case 2:switch(n.touches.TWO){case cn.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;se(q),r=i.TOUCH_DOLLY_PAN;break;case cn.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;me(q),r=i.TOUCH_DOLLY_ROTATE;break;default:r=i.NONE}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(oc)}function De(q){switch(_t(q),r){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;oe(q),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;D(q),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;ne(q),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;re(q),n.update();break;default:r=i.NONE}}function ye(q){n.enabled!==!1&&q.preventDefault()}function Me(q){T.push(q.pointerId)}function be(q){delete A[q.pointerId];for(let Ce=0;Ce<T.length;Ce++)if(T[Ce]==q.pointerId){T.splice(Ce,1);return}}function _t(q){let Ce=A[q.pointerId];Ce===void 0&&(Ce=new ve,A[q.pointerId]=Ce),Ce.set(q.pageX,q.pageY)}function ut(q){let Ce=q.pointerId===T[0]?T[1]:T[0];return A[Ce]}n.domElement.addEventListener("contextmenu",ye),n.domElement.addEventListener("pointerdown",ge),n.domElement.addEventListener("pointercancel",Ae),n.domElement.addEventListener("wheel",Ne,{passive:!1}),this.update()}};var l0={2025:[1,29],2026:[2,17],2027:[2,6],2028:[1,26],2029:[2,13],2030:[2,3],2031:[1,23],2032:[2,11],2033:[1,31],2034:[2,19],2035:[2,8]},c0={2025:[10,6],2026:[9,25],2027:[9,15],2028:[10,3],2029:[9,22],2030:[9,12],2031:[10,1],2032:[9,19],2033:[9,8],2034:[9,27],2035:[9,16]},zs={christmas:{id:"christmas",label:"\u{1F384} \u8056\u8A95\u51AC\u96EA\u5B63"},lunar_new_year:{id:"lunar_new_year",label:"\u{1F3EE} \u8FB2\u66C6\u6625\u7BC0"},halloween:{id:"halloween",label:"\u{1F383} \u842C\u8056\u591C"},mid_autumn:{id:"mid_autumn",label:"\u{1F315} \u4E2D\u79CB\u4F73\u7BC0"}};function Vs(s,e,t,n,i=10){let r=Date.UTC(s.getFullYear(),s.getMonth(),s.getDate()),o=Date.UTC(e,t-1,n);return Math.abs(r-o)/864e5<=i}function bd(s=new Date){try{if(typeof window<"u"){let n=[];try{window.location&&window.location.search&&n.push(window.location.search)}catch{}try{window.parent&&window.parent!==window&&window.parent.location&&window.parent.location.search&&n.push(window.parent.location.search)}catch{}try{window.top&&window.top!==window&&window.top.location&&window.top.location.search&&n.push(window.top.location.search)}catch{}for(let i of n){let r=new URLSearchParams(i).get("festival");if(r==="none")return null;if(r&&zs[r])return zs[r]}}}catch{}let e=s.getFullYear();if(Vs(s,e,12,25,10)||Vs(s,e-1,12,25,10)||Vs(s,e+1,12,25,10))return zs.christmas;for(let n of[e-1,e,e+1]){let i=l0[n];if(i&&Vs(s,n,i[0],i[1],10))return zs.lunar_new_year}let t=c0[e];return t&&Vs(s,e,t[0],t[1],10)?zs.mid_autumn:Vs(s,e,10,31,10)?zs.halloween:null}var Ge=(s,e={})=>new Rt({color:s,roughness:e.roughness??.82,metalness:e.metalness??.06,...e}),Ws={craft_chair:{halfW:.42,halfD:.42,radius:.72},craft_bench:{halfW:.78,halfD:.42,radius:.95},craft_fence:{halfW:.65,halfD:.34,radius:.85},craft_carpet:{halfW:1.05,halfD:.82,radius:1.15},craft_table:{halfW:.68,halfD:.68,radius:.92},craft_swing:{halfW:.95,halfD:.62,radius:1.15},craft_gazebo:{halfW:1.25,halfD:1.25,radius:1.55},shop_tv:{halfW:.48,halfD:.36,radius:.72},shop_fridge:{halfW:.42,halfD:.4,radius:.72},shop_gramophone:{halfW:.36,halfD:.36,radius:.62},shop_coffee:{halfW:.38,halfD:.34,radius:.62},shop_arcade:{halfW:.44,halfD:.44,radius:.75},shop_aquarium:{halfW:.68,halfD:.38,radius:.88}};function Yi(s){let e=new we,t=Ge(13935475,{roughness:.82}),n=Ge(9263922,{roughness:.8}),i=Ge(15902648,{roughness:.78}),r=Ge(10312803,{roughness:.82}),o=Ge(16710127,{roughness:.94}),l=Ge(16020150,{roughness:.9}),h=Ge(5086040,{roughness:.85});if(s==="craft_chair"){let a=new te(.032,.024,.42,8);[[-.22,-.22],[.22,-.22],[-.22,.22],[.22,.22]].forEach(([g,f])=>{let x=new w(a,t);x.position.set(g,.21,f),x.castShadow=!0,e.add(x)});let c=new w(new V(.44,.03,.03),t);c.position.set(0,.14,0);let d=new w(new V(.56,.06,.54),t);d.position.y=.43,d.castShadow=!0;let u=new w(new V(.48,.04,.46),o);u.position.set(0,.475,.01);let p=new te(.028,.028,.5,8);[-.22,.22].forEach(g=>{let f=new w(p,t);f.position.set(g,.7,-.23),f.castShadow=!0;let x=new w(new te(.024,.024,.22,8),t);x.position.set(g,.56,.18);let y=new w(new V(.06,.04,.46),t);y.position.set(g,.67,-.02),y.castShadow=!0,e.add(f,x,y)}),[-.1,0,.1].forEach(g=>{let f=new w(new V(.045,.42,.025),t);f.position.set(g,.68,-.23),e.add(f)});let m=new w(new V(.54,.08,.05),t);m.position.set(0,.94,-.23),m.castShadow=!0,e.add(c,d,u,m)}else if(s==="craft_bench"){[-.56,.56].forEach(m=>{let g=new w(new V(.08,.38,.08),t);g.position.set(m,.19,.24),g.castShadow=!0;let f=new w(new V(.08,.78,.08),t);f.position.set(m,.39,-.26),f.castShadow=!0;let x=new w(new V(.09,.05,.58),t);x.position.set(m,.58,-.01),x.castShadow=!0;let y=new w(new V(.06,.2,.06),t);y.position.set(m,.48,.22),e.add(g,f,x,y)});let a=new w(new V(1.26,.07,.56),t);a.position.set(0,.38,0),a.castShadow=!0;let c=new w(new V(1.12,.1,.48),o);c.position.set(0,.46,.02),c.castShadow=!0;let d=new w(new V(.26,.24,.1),l);d.position.set(-.38,.61,-.15),d.rotation.x=-.2,d.rotation.z=.12;let u=new w(new V(.26,.24,.1),Ge(16498468,{roughness:.9}));u.position.set(.38,.61,-.15),u.rotation.x=-.2,u.rotation.z=-.12;for(let m=-.45;m<=.46;m+=.15){let g=new w(new V(.06,.36,.03),t);g.position.set(m,.58,-.26),e.add(g)}let p=new w(new V(1.26,.08,.06),t);p.position.set(0,.78,-.26),p.castShadow=!0,e.add(a,c,d,u,p)}else if(s==="craft_fence"){[-.54,.54].forEach(u=>{let p=new w(new V(.1,.56,.48),Ge(7029286,{roughness:.85}));p.position.set(u,.28,0),p.castShadow=!0;let m=new w(new V(.13,.05,.52),n);m.position.set(u,.57,0),e.add(p,m)});let a=new w(new V(1.04,.44,.42),n);a.position.y=.24,a.castShadow=!0;let c=new w(new V(1.1,.05,.48),Ge(10776904,{roughness:.8}));c.position.y=.47;let d=new w(new V(.96,.06,.34),Ge(4927003,{roughness:.95}));d.position.y=.48,e.add(a,c,d),[-.3,0,.3].forEach((u,p)=>{let m=new w(new St(.19,1),h);m.position.set(u,.62,0),m.castShadow=!0;let g=p===1?Ge(16498468):p===0?l:Ge(16007006),f=new w(new Re(.05,8,8),g);f.position.set(u,.78,.05);let x=f.clone();x.position.set(u+.08,.72,-.06),e.add(m,f,x)})}else if(s==="craft_carpet"){let a=new w(new V(1.86,.035,1.4),o);a.position.y=.018,a.receiveShadow=!0;let c=new w(new V(1.66,.04,1.2),Ge(14251782,{roughness:.92}));c.position.y=.02;let d=new w(new V(1.42,.044,.96),Ge(16096779,{roughness:.92}));d.position.y=.022;let u=new w(new V(.62,.048,.62),o);u.position.y=.025,u.rotation.y=Math.PI/4;let p=new w(new V(.32,.052,.32),l);p.position.y=.027,p.rotation.y=Math.PI/4;for(let m=-.58;m<=.6;m+=.16)[-.97,.97].forEach(g=>{let f=new w(new te(.014,.014,.1,6),o);f.rotation.z=Math.PI/2,f.position.set(g,.015,m),e.add(f)});e.add(a,c,d,u,p)}else if(s==="craft_table"){let a=new w(new te(.64,.61,.08,24),n);a.position.y=.66,a.castShadow=!0,a.receiveShadow=!0;let c=new w(new te(.52,.52,.06,20),Ge(7029286));c.position.y=.6;let d=new w(new te(.11,.15,.5,12),n);d.position.y=.34,d.castShadow=!0;let u=new w(new te(.18,.18,.06,12),Ge(7029286));u.position.y=.12;for(let x=0;x<4;x++){let y=x/4*Math.PI*2+Math.PI/4,v=new w(new V(.1,.08,.36),n);v.position.set(Math.cos(y)*.22,.04,Math.sin(y)*.22),v.rotation.y=-y+Math.PI/2,e.add(v)}let p=new w(new Re(.1,10,10),Ge(3718648,{roughness:.25}));p.scale.set(1,.85,1),p.position.set(-.08,.77,-.04);let m=new w(new Re(.035,8,8),o);m.position.set(-.08,.86,-.04);let g=new w(new te(.045,.035,.07,10),o);g.position.set(.18,.735,.12);let f=g.clone();f.position.set(.06,.735,.22),e.add(a,c,d,u,p,m,g,f)}else if(s==="craft_swing"){let a=new te(.055,.068,1.82,8);[[-.86,-.38],[-.86,.38],[.86,-.38],[.86,.38]].forEach(([f,x])=>{let y=new w(a,r);y.position.set(f,.88,x),y.rotation.z=f<0?-.12:.12,y.rotation.x=x<0?.18:-.18,y.castShadow=!0,e.add(y)}),[-.78,.78].forEach(f=>{let x=new w(new V(.06,.06,.65),r);x.position.set(f,.42,0),e.add(x)});let c=new w(new te(.06,.06,1.92,8),r);c.rotation.z=Math.PI/2,c.position.y=1.72,c.castShadow=!0;let d=new w(new V(1.78,.06,.88),i);d.position.set(0,1.84,0),d.rotation.x=.08,d.castShadow=!0;let u=new w(new V(1.08,.07,.48),i);u.position.y=.5,u.castShadow=!0;let p=new w(new V(1.08,.36,.06),i);p.position.set(0,.68,-.22),p.rotation.x=-.12;let m=new w(new V(.98,.08,.4),o);m.position.set(0,.56,.02);let g=new te(.018,.018,1.18,6);[[-.46,-.16],[-.46,.16],[.46,-.16],[.46,.16]].forEach(([f,x])=>{let y=new w(g,Ge(15197668));y.position.set(f,1.12,x*.5),e.add(y)}),e.add(c,d,u,p,m)}else if(s==="craft_gazebo"){let a=new w(new te(1.22,1.28,.14,8),n);a.position.y=.07,a.receiveShadow=!0,a.castShadow=!0;let c=new w(new V(.7,.08,.24),Ge(10776904));c.position.set(0,.04,1.24),e.add(a,c);let d=new te(.065,.075,1.68,8);for(let x=0;x<4;x++){let y=x/4*Math.PI*2+Math.PI/4,v=new w(d,r);v.position.set(Math.cos(y)*.9,.92,Math.sin(y)*.9),v.castShadow=!0,e.add(v)}[[0,-.92,0],[-.92,0,Math.PI/2],[.92,0,Math.PI/2]].forEach(([x,y,v])=>{let b=new w(new V(1.18,.06,.06),r);b.position.set(x,.56,y),b.rotation.y=v;let M=new w(new V(1.18,.04,.04),n);M.position.set(x,.28,y),M.rotation.y=v,e.add(b,M)});let u=new w(new et(1.48,.56,8),i);u.position.y=1.98,u.castShadow=!0;let p=new w(new et(.95,.48,8),Ge(16020150,{roughness:.72}));p.position.y=2.34,p.castShadow=!0;let m=new w(new Re(.1,10,10),Ge(16498468,{metalness:.65}));m.position.y=2.62;let g=new w(new te(.11,.11,.22,8),Ge(16707722,{emissive:16096779,emissiveIntensity:.95}));g.position.y=1.56;let f=new w(new te(.92,.95,.2,8,1,!0),o);f.position.y=1.66,e.add(u,p,m,g,f)}else if(s==="shop_tv"){[[-.36,-.2],[.36,-.2],[-.36,.2],[.36,.2]].forEach(([v,b])=>{let M=new w(new te(.025,.018,.14,8),n);M.position.set(v,.07,b),e.add(M)});let a=new w(new V(.86,.22,.48),n);a.position.y=.25,a.castShadow=!0;let c=new w(new V(.76,.1,.44),Ge(4137748));c.position.set(0,.24,.03);let d=new w(new V(.78,.56,.44),Ge(8138002,{roughness:.65}));d.position.y=.64,d.castShadow=!0;let u=new w(new V(.54,.44,.04),Ge(1976635,{roughness:.4}));u.position.set(-.08,.64,.21);let p=new w(new V(.46,.36,.05),Ge(165063,{emissive:3718648,emissiveIntensity:.8,roughness:.15}));p.position.set(-.08,.64,.215);for(let v=.48;v<=.56;v+=.04){let b=new w(new V(.12,.015,.02),Ge(4528643));b.position.set(.28,v,.22),e.add(b)}let m=new w(new te(.042,.042,.04,10),Ge(16498468,{metalness:.7}));m.rotation.x=Math.PI/2,m.position.set(.28,.76,.22);let g=m.clone();g.position.y=.65;let f=new w(new te(.05,.06,.04,8),Ge(3359061));f.position.set(0,.94,0);let x=new w(new te(.01,.012,.46,6),Ge(14870768,{metalness:.85}));x.position.set(-.12,1.12,0),x.rotation.z=.5;let y=x.clone();y.position.x=.12,y.rotation.z=-.5,e.add(a,c,d,u,p,m,g,f,x,y)}else if(s==="shop_fridge"){let a=Ge(7268279,{roughness:.32,metalness:.18}),c=Ge(14870768,{metalness:.8,roughness:.2});[[-.26,-.22],[.26,-.22],[-.26,.22],[.26,.22]].forEach(([v,b])=>{let M=new w(new te(.035,.03,.08,8),c);M.position.set(v,.04,b),e.add(M)});let d=new w(new V(.7,1.24,.6),a);d.position.y=.7,d.castShadow=!0;let u=new w(new V(.66,.36,.05),a);u.position.set(0,1.11,.31);let p=new w(new V(.66,.78,.05),a);p.position.set(0,.5,.31);let m=new w(new V(.16,.03,.02),c);m.position.set(0,1.21,.34);let g=new w(new V(.04,.2,.06),c);g.position.set(-.22,1.1,.36);let f=new w(new V(.04,.32,.06),c);f.position.set(-.22,.68,.36);let x=new w(new V(.11,.11,.01),Ge(16707722));x.position.set(.14,.72,.34),x.rotation.z=.08;let y=new w(new Re(.022,8,8),Ge(15680580));y.position.set(.14,.76,.345),e.add(d,u,p,m,g,f,x,y)}else if(s==="shop_gramophone"){let a=Ge(7153687,{roughness:.55}),c=Ge(16498468,{metalness:.82,roughness:.22}),d=new w(new V(.58,.28,.58),a);d.position.y=.14,d.castShadow=!0;let u=new w(new V(.62,.04,.62),n);u.position.y=.29;let p=new w(new te(.22,.22,.02,20),c);p.position.y=.32;let m=new w(new te(.2,.2,.018,20),Ge(988970,{roughness:.25}));m.position.y=.335;let g=new w(new te(.065,.065,.02,14),Ge(14427686));g.position.y=.338;let f=new w(new V(.12,.02,.02),c);f.position.set(.32,.16,0);let x=new w(new V(.18,.018,.02),c);x.position.set(.12,.37,-.1),x.rotation.y=.5;let y=new w(new te(.032,.045,.34,10),c);y.position.set(-.16,.48,-.16);let v=new w(new et(.28,.42,8,1,!0),Ge(16096779,{metalness:.8,roughness:.22,side:Ln}));v.position.set(-.01,.74,-.01),v.rotation.x=Math.PI*.62,v.rotation.z=-.35,e.add(d,u,p,m,g,f,x,y,v)}else if(s==="shop_coffee"){let a=Ge(14870768,{metalness:.82,roughness:.2}),c=Ge(1976635,{metalness:.55,roughness:.35}),d=Ge(12131356,{metalness:.25,roughness:.32}),u=Ge(4137748,{roughness:.45}),p=new w(new V(.76,.46,.58),n);p.position.y=.23,p.castShadow=!0,p.receiveShadow=!0;let m=new w(new V(.8,.05,.62),Ge(6044193,{roughness:.72}));m.position.y=.47,m.castShadow=!0;let g=new w(new V(.58,.44,.22),d);g.position.set(0,.71,-.09),g.castShadow=!0;let f=new w(new V(.58,.06,.24),a);f.position.set(0,.52,.12),f.castShadow=!0;let x=new w(new V(.52,.015,.18),c);x.position.set(0,.555,.12);let y=new w(new V(.6,.14,.4),a);y.position.set(0,.9,0),y.castShadow=!0;let v=new w(new V(.56,.05,.36),d);v.position.set(0,.98,0);let b=new w(new V(.54,.025,.02),a);b.position.set(0,1.03,.16),[-.14,.14].forEach(S=>{let H=new w(new te(.06,.06,.05,12),a);H.position.set(S,.81,.1);let _=new w(new te(.055,.045,.04,12),c);_.position.set(S,.77,.1);let P=new w(new te(.016,.022,.14,8),c);P.rotation.x=Math.PI/2,P.position.set(S,.77,.19);let L=new w(new te(.048,.036,.08,10),o);L.position.set(S,.6,.11);let G=new w(new te(.04,.04,.01,10),u);G.position.set(S,.64,.11),e.add(H,_,P,L,G)});let M=new w(new te(.05,.05,.02,14),Ge(16498468,{metalness:.75}));M.rotation.x=Math.PI/2,M.position.set(0,.9,.205);let E=new w(new te(.038,.038,.024,14),o);E.rotation.x=Math.PI/2,E.position.set(0,.9,.207);let T=new w(new te(.01,.01,.2,8),a);T.position.set(.25,.73,.14),T.rotation.z=-.35,T.rotation.x=.2;let A=new w(new te(.085,.045,.16,12),Ge(7877903,{transparent:!0,opacity:.85,roughness:.25}));A.position.set(-.18,1.08,-.06);let C=new w(new te(.09,.09,.02,12),c);C.position.set(-.18,1.17,-.06),e.add(p,m,g,f,x,y,v,b,M,E,T,A,C)}else if(s==="shop_arcade"){let a=Ge(1973067,{roughness:.45}),c=Ge(16007006,{roughness:.4}),d=new w(new V(.7,.78,.64),a);d.position.set(0,.39,-.02),d.castShadow=!0;let u=new w(new V(.38,.36,.04),Ge(3359061,{metalness:.6}));u.position.set(0,.36,.31),[-.08,.08].forEach(x=>{let y=new w(new V(.06,.08,.02),Ge(16347926,{emissive:15357964,emissiveIntensity:.7}));y.position.set(x,.4,.33),e.add(y)});let p=new w(new V(.74,.1,.34),Ge(3223169,{roughness:.4}));p.position.set(0,.8,.18),p.rotation.x=.14,p.castShadow=!0,[-.2,.12].forEach(x=>{let y=new w(new te(.016,.016,.09,6),Ge(14870768,{metalness:.8}));y.position.set(x,.89,.2);let v=new w(new Re(.036,8,8),Ge(x<0?15680580:3900150));v.position.set(x,.94,.2),e.add(y,v)}),[2278750,16436245,15680580].forEach((x,y)=>{let v=new w(new te(.022,.022,.025,8),Ge(x,{emissive:x,emissiveIntensity:.3}));v.position.set(-.04+y*.055,.86,.24),e.add(v)});let m=new w(new V(.7,.68,.46),a);m.position.set(0,1.12,-.1),m.castShadow=!0,[-.36,.36].forEach(x=>{let y=new w(new V(.03,1.44,.04),c);y.position.set(x,.74,.29),e.add(y)});let g=new w(new V(.54,.42,.04),Ge(132631,{emissive:15485081,emissiveIntensity:.85,roughness:.18}));g.position.set(0,1.12,.13),g.rotation.x=-.16;let f=new w(new V(.68,.16,.14),Ge(16436245,{emissive:16096779,emissiveIntensity:.75}));f.position.set(0,1.44,.18),f.rotation.x=.2,e.add(d,u,p,m,g,f)}else if(s==="shop_aquarium"){let a=Ge(14870768,{metalness:.75}),c=new w(new V(1.2,.5,.6),n);c.position.y=.25,c.castShadow=!0,c.receiveShadow=!0,[-.28,.28].forEach(b=>{let M=new w(new V(.5,.4,.04),Ge(7029286));M.position.set(b,.25,.3);let E=new w(new Re(.025,8,8),a);E.position.set(b+(b<0?.18:-.18),.26,.33),e.add(M,E)});let d=new w(new V(1.08,.08,.48),Ge(16639626,{roughness:.95}));d.position.y=.54;let u=new w(new St(.14,0),Ge(6583435));u.position.set(.24,.62,-.04);let p=new w(new St(.12,0),l);p.position.set(-.32,.64,.04);let m=new w(new et(.08,.22,6),Ge(11032055));m.position.set(-.14,.66,-.08);let g=new w(new te(.02,.03,.36,6),h);g.position.set(.38,.72,.06),g.rotation.z=.15;let f=new w(new V(1.14,.72,.54),Ge(165063,{emissive:959977,emissiveIntensity:.38,transparent:!0,opacity:.55,roughness:.12}));f.position.y=.88;let x=(b,M,E,T)=>{let A=new we,C=new w(new Re(.065,8,8),Ge(T,{emissive:T,emissiveIntensity:.3}));C.scale.set(1.45,.85,.6);let S=new w(new et(.045,.07,4),Ge(T));return S.rotation.z=-Math.PI/2,S.position.x=-.1,A.add(C,S),A.position.set(b,M,E),A},y=new w(new V(1.18,.07,.58),Ge(988970));y.position.y=1.26;let v=new w(new V(.9,.02,.18),Ge(12248829,{emissive:8246268,emissiveIntensity:.9}));v.position.y=1.22,e.add(c,d,u,p,m,g,f,x(-.08,.94,.06,16347926),x(.22,.84,-.04,16436245),x(-.28,1.02,-.06,3718648),y,v)}return e}function Mi(s,e=1,t=1){let n=document.createElement("canvas");n.width=256,n.height=256,s(n.getContext("2d"),256);let i=new $i(n);return i.wrapS=i.wrapT=Ei,i.repeat.set(e,t),i.colorSpace=Tt,i}var Ve=(s,e={})=>new Rt({color:s,roughness:e.roughness??.84,metalness:e.metalness??.05,...e});function Td(s){let e=new we;e.position.set(1.2,0,-11);let t=(a=.72,c=.68,d=5387035)=>{let u=new we,p=Ve(d,{roughness:.85}),m=new w(new V(a,c,.1),p),g=new w(new V(a-.14,c-.14,.12),Ve(1981023,{emissive:16498468,emissiveIntensity:.85,roughness:.25})),f=new w(new V(a-.1,.05,.13),p),x=new w(new V(.05,c-.1,.13),p);return u.add(m,g,f,x),u},n=(a=16498468,c=16096779)=>{let d=new we,u=new w(new te(.06,.11,.06,6),Ve(3359061,{metalness:.6}));u.position.y=.11;let p=new w(new te(.08,.07,.16,6),Ve(a,{emissive:c,emissiveIntensity:1.5,roughness:.2}));return d.add(u,p),d},i=new we;{let a=Ve(15786436,{roughness:.9,side:Ln}),c=Ve(14205851,{roughness:.9}),d=Ve(8146219,{roughness:.85}),u=new w(new V(3.2,.14,3.2),Ve(9263922,{roughness:.88}));u.position.y=.07,u.receiveShadow=!0;let p=new oi;p.moveTo(-1.25,0),p.lineTo(1.25,0),p.lineTo(0,1.85),p.closePath();let m=new xi(p,{depth:2.5,bevelEnabled:!1});m.translate(0,.12,-1.25);let g=new w(m,a);g.castShadow=!0,g.receiveShadow=!0;let f=new w(new te(.045,.045,2.85,8),d);f.rotation.x=Math.PI/2,f.position.set(0,1.98,0);let x=new w(new te(.04,.05,1.95,8),d);x.position.set(0,1.04,1.32);let y=new w(new et(.55,1.28,3),Ve(1976635,{roughness:.95}));y.scale.set(.95,1,.15),y.position.set(0,.76,1.24);let v=new w(new te(.11,.13,1.15,8),c);v.position.set(-.46,.7,1.28),v.rotation.z=-.35;let b=v.clone();b.position.x=.46,b.rotation.z=.35;let M=n(6220500,1357990);M.position.set(0,1.7,1.38);let E=new w(new V(.46,.38,.46),d);E.position.set(1.38,.31,.55),E.castShadow=!0,i.add(u,g,f,x,y,v,b,M,E)}let r=new we;{let a=Ve(15918799,{roughness:.9}),c=Ve(5401919,{roughness:.85,side:Ln}),d=Ve(14337699,{roughness:.9}),u=Ve(7029286,{roughness:.85}),p=new w(new V(3.2,.14,3.4),Ve(9263922,{roughness:.85}));p.position.set(0,.07,.16),p.receiveShadow=!0,p.castShadow=!0;let m=new oi;m.moveTo(-1.38,0),m.lineTo(1.38,0),m.lineTo(1.18,.82),m.lineTo(0,2.02),m.lineTo(-1.18,.82),m.closePath();let g=new xi(m,{depth:2.35,bevelEnabled:!1});g.translate(0,.14,-1.35);let f=new w(g,a);f.castShadow=!0,f.receiveShadow=!0;let x=new w(new V(1.75,.06,3.25),c);x.position.set(-.72,1.6,.12),x.rotation.z=.78,x.castShadow=!0;let y=new w(new V(1.75,.06,3.25),c);y.position.set(.72,1.6,.12),y.rotation.z=-.78,y.castShadow=!0;let v=new w(new te(.045,.045,3.35,8),u);v.rotation.x=Math.PI/2,v.position.set(0,2.22,.12);let b=new w(new te(.04,.045,2.15,8),u);b.position.set(0,1.16,1.68);let M=new w(new V(.76,1.25,.08),Ve(1976635,{roughness:.95}));M.position.set(0,.78,1);let E=new w(new te(.11,.13,1.25,8),d);E.position.set(-.46,.78,1.05),E.rotation.z=-.18;let T=E.clone();T.position.x=.46,T.rotation.z=.18;let A=n();A.position.set(0,1.93,1.56),r.add(p,f,x,y,v,b,M,E,T,A),[-1.12,1.12].forEach(C=>{let S=new w(new te(.035,.04,1.15,8),u);S.position.set(C,.66,1.62),S.castShadow=!0,r.add(S)})}let o=new we;{let a=Mi((L,G)=>{L.fillStyle="#b68456",L.fillRect(0,0,G,G);for(let X=0;X<8;X++)L.fillStyle=X%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)",L.fillRect(0,X*32,G,29),L.fillStyle="#6b4226",L.fillRect(0,X*32+29,G,3)}),c=Mi((L,G)=>{L.fillStyle="#6d3a24",L.fillRect(0,0,G,G);for(let X=0;X<10;X++)L.fillStyle="#432214",L.fillRect(0,X*25.6+22,G,3)}),d=Ve(16777215,{map:a,roughness:.84}),u=Ve(5123865,{roughness:.86}),p=Ve(16777215,{map:c,roughness:.82}),m=Ve(7898779,{roughness:.9,flatShading:!0}),g=new w(new V(3.4,.24,3.4),m);g.position.set(0,.12,0),g.receiveShadow=!0,g.castShadow=!0;let f=new w(new V(2.9,1.65,2.8),d);f.position.set(0,1.06,0),f.castShadow=!0,f.receiveShadow=!0,o.add(g,f),[[-1.45,-1.4],[1.45,-1.4],[-1.45,1.4],[1.45,1.4]].forEach(([L,G])=>{let X=new w(new V(.18,1.7,.18),u);X.position.set(L,1.06,G),X.castShadow=!0,o.add(X)});let x=new w(new V(3.08,.12,.14),u);x.position.set(0,1.88,1.4);let y=new w(new V(2.05,.16,3.3),p);y.position.set(-.85,2.34,0),y.rotation.z=.56,y.castShadow=!0;let v=new w(new V(2.05,.16,3.3),p);v.position.set(.85,2.34,0),v.rotation.z=-.56,v.castShadow=!0;let b=new oi;b.moveTo(-1.45,0),b.lineTo(1.45,0),b.lineTo(0,.96),b.closePath();let M=new xi(b,{depth:2.78,bevelEnabled:!1});M.translate(0,1.88,-1.39);let E=new w(M,Ve(14202249,{roughness:.85})),T=new w(new V(.58,2.75,.58),m);T.position.set(1.22,1.61,-.55),T.castShadow=!0;let A=new w(new V(.7,.14,.7),m);A.position.set(1.22,3.01,-.55);let C=new w(new V(.78,1.24,.12),u);C.position.set(-.45,.86,1.42);let S=new w(new V(1.1,.14,.5),u);S.position.set(-.45,.14,1.65);let H=t(.76,.68,5387035);H.position.set(.65,1.11,1.41);let _=t(.84,.72,5387035);_.rotation.y=Math.PI/2,_.position.set(-1.46,1.11,0);let P=n();P.position.set(-.98,1.31,1.48),o.add(x,y,v,E,T,A,C,S,H,_,P)}let l=new we;{let a=Ve(6583435,{roughness:.9,flatShading:!0}),c=Ve(9741240,{roughness:.85}),d=Ve(15195336,{roughness:.88}),u=Ve(4138516,{roughness:.86}),p=Ve(3359061,{roughness:.75}),m=new w(new V(4,.3,4),a);m.position.set(0,.15,0),m.receiveShadow=!0,m.castShadow=!0;let g=new w(new V(1.4,.14,.55),c);g.position.set(0,.08,2.2);let f=new w(new V(3.5,1.45,3.2),a);f.position.set(0,1.02,-.1),f.castShadow=!0,f.receiveShadow=!0;let x=new w(new V(3.4,.85,3.1),d);x.position.set(0,2.16,-.1),x.castShadow=!0,l.add(m,g,f,x),[[-1.72,-1.68],[1.72,-1.68],[-1.72,1.48],[1.72,1.48]].forEach(([X,B])=>{let O=new w(new V(.22,2.35,.22),u);O.position.set(X,1.46,B),O.castShadow=!0,l.add(O)});let y=new w(new V(3.62,.14,3.32),u);y.position.set(0,1.76,-.1);let v=new oi;v.moveTo(-1.82,0),v.lineTo(1.82,0),v.lineTo(0,1.35),v.closePath();let b=new xi(v,{depth:3.14,bevelEnabled:!1});b.translate(0,2.58,-1.67);let M=new w(b,d),E=new w(new V(2.55,.18,3.65),p);E.position.set(-1.05,3.2,-.1),E.rotation.z=.65,E.castShadow=!0;let T=new w(new V(2.55,.18,3.65),p);T.position.set(1.05,3.2,-.1),T.rotation.z=-.65,T.castShadow=!0;let A=new w(new V(.76,2.4,.76),a);A.position.set(1.52,1.34,-.65),A.castShadow=!0;let C=new w(new V(.58,1.85,.58),a);C.position.set(1.52,3.14,-.65),C.castShadow=!0;let S=new w(new V(.74,.14,.74),c);S.position.set(1.52,4.09,-.65);let H=new w(new V(.92,1.36,.14),u);H.position.set(0,.99,1.51);let _=new w(new V(1.45,.12,.65),p);_.position.set(0,1.8,1.76),_.rotation.x=.22;let P=t(.68,.74,4138516);P.position.set(-1.05,1.09,1.52);let L=t(.68,.74,4138516);L.position.set(1.05,1.09,1.52);let G=t(.64,.64,4138516);G.position.set(0,2.19,1.46),l.add(y,M,E,T,A,C,S,H,_,P,L,G),[-.78,.78].forEach(X=>{let B=n(16707722,16096779);B.position.set(X,1.39,1.62);let O=new w(new te(.18,.14,.26,8),c);O.position.set(X*1.15,.44,1.75);let k=new w(new St(.24,0),Ve(1483594));k.position.set(X*1.15,.66,1.75),l.add(B,O,k)})}let h={1:i,2:r,3:o,4:l};return Object.values(h).forEach(a=>{a.visible=!1,a.traverse(c=>{c.isMesh&&s(c,"tent")}),e.add(a)}),i.visible=!0,{group:e,levels:h}}var Zi=[{lv:1,name:"\u5192\u96AA\u5E06\u5E03\u5E33\u7BF7",size:6,wallH:3.8,camD:17.8,targetY:1.45,floorTex:"woodFloor",floorBaseColor:4929057,wallTex:"wallCanvas",trimColor:8740412,showBackWin:!1,showSideWin:!1,showBaseboard:!1},{lv:2,name:"\u96D9\u5C64\u5E06\u5E03\u5927\u5E33\u7BF7",size:7,wallH:4.2,camD:18.6,targetY:1.5,floorTex:"woodFloor",floorBaseColor:6044193,wallTex:"wallCanvas",trimColor:7029286,showBackWin:!0,showSideWin:!1,showBaseboard:!0},{lv:3,name:"\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B",size:8,wallH:4.6,camD:19.5,targetY:1.6,floorTex:"woodFloor",floorBaseColor:6044193,wallTex:"wallWood",trimColor:7029286,showBackWin:!0,showSideWin:!1,showBaseboard:!0},{lv:4,name:"\u77F3\u780C\u838A\u5712\u5B85\u90B8",size:9.5,wallH:5.2,camD:21.2,targetY:1.75,floorTex:"stoneFloor",floorBaseColor:4674921,wallTex:"wallWood",trimColor:4860950,showBackWin:!0,showSideWin:!0,showBaseboard:!0}],$s=[{id:"bed",name:"\u6696\u85CD\u7761\u888B\u5E8A",icon:"\u{1F6CF}\uFE0F",defaultX:-2.2,defaultZ:-2.2,halfW:.8,halfD:1.1},{id:"rug",name:"\u6696\u6A58\u7DE8\u7E54\u5730\u6BEF",icon:"\u{1F9F6}",defaultX:.5,defaultZ:.5,halfW:1.35,halfD:1.05},{id:"lantern",name:"\u9B54\u6676\u71DF\u71C8\u67B6",icon:"\u{1F3EE}",defaultX:-3,defaultZ:1.8,halfW:.52,halfD:.38},{id:"table",name:"\u539F\u6728\u5C0F\u8336\u51E0",icon:"\u{1FA91}",defaultX:.5,defaultZ:.5,halfW:.72,halfD:.72},{id:"plant",name:"\u7FE0\u7DA0\u76C6\u683D",icon:"\u{1FAB4}",defaultX:2.8,defaultZ:-2.6,halfW:.42,halfD:.42},{id:"trophy",name:"\u9EC3\u91D1\u9B54\u6676",icon:"\u{1F48E}",defaultX:2.8,defaultZ:2.4,halfW:.4,halfD:.4},{id:"hearth",name:"\u77F3\u780C\u6696\u58C1\u7210",icon:"\u{1F525}",defaultX:1,defaultZ:-3.2,halfW:.8,halfD:.45},{id:"chest",name:"\u9435\u7B8D\u5132\u7269\u7BB1",icon:"\u{1F4E6}",defaultX:-3,defaultZ:.2,halfW:.52,halfD:.36}];function Sd({scene:s,camera:e,controls:t,canvas:n,store:i,onOpenChest:r,onExit:o}){let l={woodFloor:Mi((ee,he)=>{ee.fillStyle="#b78352",ee.fillRect(0,0,he,he);for(let R=0;R<he;R+=32)ee.fillStyle=R/32%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)",ee.fillRect(0,R,he,30),ee.fillStyle="rgba(65,34,12,0.35)",ee.fillRect(0,R+30,he,2),ee.fillRect(R*7%180+36,R,2,30)},3,3),stoneFloor:Mi((ee,he)=>{ee.fillStyle="#64748b",ee.fillRect(0,0,he,he);for(let R=0;R<he;R+=64)for(let F=0;F<he;F+=64)ee.fillStyle=(F+R)/64%2===0?"#7c8ea3":"#6c7e93",ee.fillRect(F+2,R+2,60,60)},3,3),wallWood:Mi((ee,he)=>{ee.fillStyle="#d9b991",ee.fillRect(0,0,he,he);for(let R=0;R<he;R+=32)ee.fillStyle=R/32%2===0?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.05)",ee.fillRect(R,0,30,he),ee.fillStyle="rgba(92,55,25,0.22)",ee.fillRect(R+30,0,2,he)},3,1.5),wallCanvas:Mi((ee,he)=>{ee.fillStyle="#efe2cc",ee.fillRect(0,0,he,he),ee.strokeStyle="rgba(140,105,65,0.12)";for(let R=0;R<he;R+=16)ee.beginPath(),ee.moveTo(R,0),ee.lineTo(R,he),ee.stroke(),ee.beginPath(),ee.moveTo(0,R),ee.lineTo(he,R),ee.stroke()},3,2.5),rug:Mi((ee,he)=>{ee.fillStyle="#ea580c",ee.fillRect(0,0,he,he),ee.strokeStyle="#fde68a",ee.lineWidth=10,ee.strokeRect(18,18,he-36,he-36),ee.fillStyle="#fed7aa",ee.beginPath(),ee.moveTo(he/2,48),ee.lineTo(he-48,he/2),ee.lineTo(he/2,he-48),ee.lineTo(48,he/2),ee.closePath(),ee.fill()},1,1)},h=new we;h.visible=!1,s.add(h);let a=Ve(6044193,{roughness:.9}),c=new w(new V(1,.4,1),a);c.position.y=-.2,c.receiveShadow=!0,h.add(c);let d=Ve(16777215,{map:l.woodFloor,roughness:.78}),u=new w(new V(1,.04,1),d);u.position.y=.02,u.receiveShadow=!0,h.add(u);let p=new Sr(8,8,6220500,9741240);p.position.y=.045,p.material.transparent=!0,p.material.opacity=.35,p.visible=!1,h.add(p);let m=Ve(16777215,{map:l.wallWood,roughness:.85}),g=new w(new V(1,1,.2),m);g.receiveShadow=!0,g.castShadow=!0;let f=new w(new V(.2,1,1),m);f.receiveShadow=!0,f.castShadow=!0,h.add(g,f);let x=Ve(7029286,{roughness:.85}),y=new w(new V(.26,1,.26),x),v=new w(new V(1,.16,.26),x),b=new w(new V(.26,.16,1),x),M=new w(new V(1,.36,.08),x),E=new w(new V(.08,.36,1),x);h.add(y,v,b,M,E);let T=()=>{let ee=new we,he=new w(new V(1.8,1.55,.24),x),R=new w(new V(1.48,1.26,.26),Ve(1981023,{emissive:3718648,emissiveIntensity:.45,roughness:.2})),F=new w(new V(1.52,.07,.28),x),J=new w(new V(.07,1.28,.28),x);return ee.add(he,R,F,J),ee},A=T(),C=T();C.rotation.y=Math.PI/2,h.add(A,C);let S=new we,H=new Pt({color:16498468,side:Ln}),_=new w(new rn(1,.08),H);_.rotation.x=-Math.PI/2;let P=new w(new rn(1,.08),H);P.rotation.x=-Math.PI/2;let L=new w(new rn(.08,1),H);L.rotation.x=-Math.PI/2;let G=new w(new rn(.08,1),H);G.rotation.x=-Math.PI/2,S.add(_,P,L,G),S.position.y=.065,S.visible=!1,h.add(S);let X=[];function B(ee){let he=new we,R=Ve(9263922,{roughness:.85}),F=Ve(5387035,{roughness:.88}),J=Ve(4674921,{roughness:.35,metalness:.8}),ue=Ve(16498468,{roughness:.25,metalness:.78}),fe=Ve(16710127,{roughness:.92});if(ee==="bed"){[[-.7,-.98],[.7,-.98],[-.7,.98],[.7,.98]].forEach(([Ze,ct])=>{let Dt=ct<0,it=new w(new te(.055,.065,Dt?.96:.56,8),F);it.position.set(Ze,Dt?.48:.28,ct),it.castShadow=!0;let pt=new w(new Re(.07,8,8),R);pt.position.set(Ze,Dt?.98:.58,ct),he.add(it,pt)});let _e=new w(new V(1.44,.18,1.98),F);_e.position.y=.22,_e.castShadow=!0;let He=new w(new V(1.44,.1,.08),F);He.position.set(0,.84,-.98);for(let Ze=-.45;Ze<=.46;Ze+=.225){let ct=new w(new V(.07,.46,.04),R);ct.position.set(Ze,.58,-.98),he.add(ct)}let Le=new w(new V(1.44,.22,.07),F);Le.position.set(0,.4,.98);let ke=new w(new V(1.34,.18,1.88),Ve(16317180,{roughness:.9}));ke.position.y=.38;let Be=new w(new V(1.4,.2,1.24),Ve(165063,{roughness:.85}));Be.position.set(0,.4,.34),Be.castShadow=!0;let Fe=new w(new V(1.42,.06,.22),Ve(12248829,{roughness:.88}));Fe.position.set(0,.49,-.2);let Ue=new w(new V(.56,.13,.36),fe);Ue.position.set(-.34,.52,-.7),Ue.rotation.x=.16;let Ye=Ue.clone();Ye.position.x=.34,he.add(_e,He,Le,ke,Be,Fe,Ue,Ye)}else if(ee==="rug"){let _e=new w(new V(2.56,.03,1.96),Ve(16777215,{map:l.rug,roughness:.95}));_e.position.y=.045,_e.receiveShadow=!0,he.add(_e);for(let He=-.84;He<=.86;He+=.18)[-1.33,1.33].forEach(Le=>{let ke=new w(new te(.015,.015,.11,6),fe);ke.rotation.z=Math.PI/2,ke.position.set(Le,.04,He),he.add(ke)})}else if(ee==="lantern"){let _e=new w(new te(.24,.3,.1,8),F);_e.position.y=.05;let He=new w(new te(.14,.2,.1,8),J);He.position.y=.14;let Le=new w(new te(.04,.055,1.72,10),J);Le.position.y=1,Le.castShadow=!0;let ke=new w(new V(.46,.05,.05),J);ke.position.set(.2,1.82,0);let Be=new w(new V(.26,.035,.035),J);Be.position.set(.12,1.7,0),Be.rotation.z=.72;let Fe=new w(new te(.015,.015,.14,6),J);Fe.position.set(.38,1.74,0);let Ue=new w(new et(.18,.12,6),J);Ue.position.set(.38,1.66,0);let Ye=new w(new te(.14,.12,.05,6),J);Ye.position.set(.38,1.34,0);let Ze=new w(new Ht(.12,0),Ve(6220500,{emissive:1357990,emissiveIntensity:1.8,roughness:.15}));Ze.position.set(.38,1.5,0),he.add(_e,He,Le,ke,Be,Fe,Ue,Ye,Ze),X.push({type:"spin",mesh:Ze})}else if(ee==="table"){let _e=new w(new te(.68,.65,.08,24),R);_e.position.y=.62,_e.castShadow=!0,_e.receiveShadow=!0;let He=new w(new te(.55,.55,.06,20),F);He.position.y=.56;let Le=new w(new te(.09,.13,.48,12),F);Le.position.y=.32,Le.castShadow=!0;for(let ct=0;ct<4;ct++){let Dt=ct/4*Math.PI*2+Math.PI/4,it=new w(new V(.09,.07,.34),F);it.position.set(Math.cos(Dt)*.2,.04,Math.sin(Dt)*.2),it.rotation.y=-Dt+Math.PI/2,he.add(it)}let ke=new w(new te(.11,.08,.02,12),fe);ke.position.set(.22,.67,.14);let Be=new w(new te(.07,.06,.12,10),Ve(3718648));Be.position.set(.22,.73,.14);let Fe=new w(new V(.32,.05,.22),Ve(11817737));Fe.position.set(-.2,.685,-.08),Fe.rotation.y=.35;let Ue=new w(new V(.28,.04,.2),Ve(1920728));Ue.position.set(-.18,.73,-.06),Ue.rotation.y=.18;let Ye=new w(new te(.035,.04,.12,8),fe);Ye.position.set(.05,.72,-.22);let Ze=new w(new et(.022,.06,6),new Pt({color:16498468}));Ze.position.set(.05,.8,-.22),he.add(_e,He,Le,ke,Be,Fe,Ue,Ye,Ze)}else if(ee==="plant"){let _e=new w(new te(.27,.19,.34,14),Ve(11817737,{roughness:.78}));_e.position.y=.17,_e.castShadow=!0;let He=new w(new te(.3,.28,.07,14),Ve(12730636,{roughness:.75}));He.position.y=.35;let Le=new w(new te(.25,.25,.04,12),Ve(4137748,{roughness:.95}));Le.position.y=.36;let ke=new w(new te(.035,.045,.28,8),Ve(5078031));ke.position.y=.48,he.add(_e,He,Le,ke);for(let Be=0;Be<8;Be++){let Fe=Be/8*Math.PI*2,Ue=new w(new Re(.16,8,6),Ve(Be%2===0?2278750:1483594,{roughness:.75}));Ue.scale.set(.75,.22,1.75),Ue.position.set(Math.cos(Fe)*.2,.56+Be%2*.12,Math.sin(Fe)*.2),Ue.rotation.y=-Fe+Math.PI/2,Ue.rotation.x=Be%2===0?.45:.25,Ue.castShadow=!0,he.add(Ue)}}else if(ee==="trophy"){let _e=new w(new te(.32,.36,.12,8),Ve(3359061));_e.position.y=.06;let He=new w(new te(.24,.28,.5,8),Ve(4674921));He.position.y=.36,He.castShadow=!0;let Le=new w(new te(.3,.26,.08,8),ue);Le.position.y=.64;let ke=new w(new V(.22,.12,.03),ue);ke.position.set(0,.36,.26);let Be=new w(new Ht(.24,0),Ve(16436245,{emissive:16096779,emissiveIntensity:1.25,metalness:.4,roughness:.15}));Be.position.y=.96,he.add(_e,He,Le,ke,Be),X.push({type:"spin",mesh:Be})}else if(ee==="hearth"){let _e=Ve(6583435,{roughness:.92,flatShading:!0}),He=Ve(4674921,{roughness:.94,flatShading:!0}),Le=new w(new V(1.66,.12,.92),He);Le.position.set(0,.06,.06),Le.receiveShadow=!0;let ke=new w(new V(1.48,1.18,.7),_e);ke.position.y=.68,ke.castShadow=!0;let Be=new w(new V(1.64,.12,.8),F);Be.position.set(0,1.32,.02),Be.castShadow=!0;let Fe=new w(new te(.34,.52,2,4),_e);Fe.rotation.y=Math.PI/4,Fe.position.y=2.34,Fe.castShadow=!0;let Ue=new w(new V(.84,.62,.28),Ve(988970));Ue.position.set(0,.44,.25);let Ye=new w(new te(.24,.28,.06,10),new Rt({color:8330525,emissive:15680580,emissiveIntensity:1.2,roughness:.85}));Ye.position.set(0,.14,.31);let Ze=new w(new te(.052,.06,.56,8),F);Ze.rotation.z=Math.PI/2-.14,Ze.rotation.y=.22,Ze.position.set(0,.18,.31);let ct=new w(new te(.048,.055,.52,8),F);ct.rotation.z=Math.PI/2+.16,ct.rotation.y=-.26,ct.position.set(0,.2,.32);let Dt=Mi((ze,Ke)=>{ze.clearRect(0,0,Ke,Ke);let Nn=ze.createRadialGradient(Ke*.5,Ke*.76,Ke*.04,Ke*.5,Ke*.58,Ke*.44);Nn.addColorStop(0,"rgba(255, 252, 210, 1.0)"),Nn.addColorStop(.28,"rgba(253, 210, 72, 0.95)"),Nn.addColorStop(.58,"rgba(249, 115, 22, 0.72)"),Nn.addColorStop(.84,"rgba(220, 38, 38, 0.24)"),Nn.addColorStop(1,"rgba(220, 38, 38, 0.0)"),ze.fillStyle=Nn,ze.beginPath(),ze.moveTo(Ke*.5,Ke*.06),ze.bezierCurveTo(Ke*.82,Ke*.42,Ke*.86,Ke*.82,Ke*.5,Ke*.94),ze.bezierCurveTo(Ke*.14,Ke*.82,Ke*.18,Ke*.42,Ke*.5,Ke*.06),ze.fill()},128),it=new Pt({map:Dt,transparent:!0,opacity:.94,blending:Gs,depthWrite:!1,side:Ln}),pt=new we;pt.position.set(0,.39,.32);for(let ze=0;ze<3;ze++){let Ke=new w(new rn(.42,.52),it);Ke.rotation.y=ze/3*Math.PI,pt.add(Ke)}let jt=new w(new Re(.11,10,8),new Pt({color:16707722,transparent:!0,opacity:.75,blending:Gs,depthWrite:!1}));jt.scale.set(.85,1.45,.75),jt.position.set(0,-.06,0),pt.add(jt);for(let ze=0;ze<3;ze++){let Ke=new w(new Ht(.018,0),new Pt({color:16638023}));Ke.position.set((ze-1)*.11,.25+ze*.12,.31+ze%2*.03),he.add(Ke),X.push({type:"hearthSpark",mesh:Ke,baseX:Ke.position.x,phase:ze*1.9})}let zt=new Us(16747556,1.15,4.2);zt.position.set(0,.48,.52),[-.52,.52].forEach(ze=>{let Ke=new w(new te(.03,.05,.14,8),ue);Ke.position.set(ze,1.45,.1),he.add(Ke)});let tt=new w(new V(.36,.28,.04),F);tt.position.set(0,1.54,.12),he.add(Le,ke,Be,Fe,Ue,Ye,Ze,ct,pt,zt,tt),X.push({type:"hearthFlame",mesh:pt,light:zt})}else if(ee==="chest"){[[-.42,-.24],[.42,-.24],[-.42,.24],[.42,.24]].forEach(([Ue,Ye])=>{let Ze=new w(new V(.11,.08,.11),J);Ze.position.set(Ue,.04,Ye),he.add(Ze)});let _e=new w(new V(.92,.42,.58),F);_e.position.y=.27,_e.castShadow=!0,_e.receiveShadow=!0;let He=new w(new V(.94,.04,.6),R);He.position.y=.27;let Le=new w(new te(.29,.29,.92,16,1,!1,0,Math.PI),R);Le.rotation.z=Math.PI/2,Le.position.y=.48,Le.castShadow=!0,[-.27,.27].forEach(Ue=>{let Ye=new w(new V(.075,.44,.61),J);Ye.position.set(Ue,.28,0);let Ze=new w(new te(.302,.302,.075,16,1,!1,0,Math.PI),J);Ze.rotation.z=Math.PI/2,Ze.position.set(Ue,.48,0);let ct=new w(new Re(.018,6,6),ue);ct.position.set(Ue,.32,.31);let Dt=ct.clone();Dt.position.z=-.31,he.add(Ye,Ze,ct,Dt)}),[-.47,.47].forEach(Ue=>{let Ye=new w(new V(.03,.14,.14),J);Ye.position.set(Ue,.3,0);let Ze=new w(new Bt(.065,.014,6,12),ue);Ze.rotation.y=Math.PI/2,Ze.position.set(Ue+(Ue<0?-.02:.02),.26,0),he.add(Ye,Ze)});let ke=new w(new V(.95,.055,.61),J);ke.position.y=.48;let Be=new w(new V(.14,.18,.04),ue);Be.position.set(0,.45,.31);let Fe=new w(new V(.03,.06,.02),Ve(988970));Fe.position.set(0,.43,.33),he.add(_e,He,Le,ke,Be,Fe)}return he}let O=0,k=Zi[0].size,z=Zi[0].wallH,$=k/2,de=!1,I=null,U=null,j=new Map;function le(ee){let he=j.get(ee);if(he&&he.customFurnId){let R=In.find(J=>J.id===he.customFurnId),F=Ws[he.customFurnId]||{halfW:.6,halfD:.6};return R?{id:R.id,name:R.name,icon:R.icon,halfW:F.halfW,halfD:F.halfD}:null}return $s.find(R=>R.id===ee)||null}function W(ee,he=0){let R=le(ee);if(!R)return{hw:.6,hd:.6};let F=Math.abs(Math.cos(he)),J=Math.abs(Math.sin(he));return{hw:R.halfW*F+R.halfD*J,hd:R.halfW*J+R.halfD*F}}function ce(ee,he,R,F,J=!1){let{hw:ue,hd:fe}=W(ee,he),He=Zi[O].showBaseboard?.08:.04,Le=-$+He+ue,ke=$-.04-ue,Be=-$+He+fe,Fe=$-.04-fe,Ue=J?Math.round(R*2)/2:R,Ye=J?Math.round(F*2)/2:F;return{x:ht.clamp(Ue,Le,ke),z:ht.clamp(Ye,Be,Fe)}}let Y="";function Z(){let ee={},he=[];j.forEach((F,J)=>{let ue={x:Math.round(F.group.position.x*1e3)/1e3,z:Math.round(F.group.position.z*1e3)/1e3,rotRad:Math.round((Number(F.rotRad)||0)*1e4)/1e4};F.customFurnId?he.push({uid:J,furnId:F.customFurnId,...ue}):ee[J]=ue});let R={placed:ee,customPlaced:he,themeIdx:U};Y=JSON.stringify(R),i.saveTentLayout(R)}function se(){if(!I||!j.has(I)){S.visible=!1;return}let ee=j.get(I),{hw:he,hd:R}=W(I,ee.rotRad),F=he*2,J=R*2;_.scale.set(F+.08,1,1),_.position.set(0,0,-R),P.scale.set(F+.08,1,1),P.position.set(0,0,R),L.scale.set(1,J+.08,1),L.position.set(-he,0,0),G.scale.set(1,J+.08,1),G.position.set(he,0,0),S.position.set(ee.group.position.x,.065,ee.group.position.z),S.visible=!0}let me=document.getElementById("tentFurnCatalog"),oe=document.getElementById("tentSelBar"),D=document.getElementById("tentSelTitle"),pe=document.getElementById("tentLevelBadge"),ne=document.getElementById("btnRotateFloat"),re=document.getElementById("tentRotSlider"),ge=document.getElementById("tentRotDeg");function Se(){if(!I||!j.has(I))return;let ee=j.get(I),he=(Math.round((Number(ee.rotRad)||0)*180/Math.PI)%360+360)%360;re&&document.activeElement!==re&&(re.value=String(he)),ge&&(ge.textContent=`${he}\xB0`)}function Ae(){if(me){let ee=$s.map(F=>{let J=j.has(F.id),ue=I===F.id;return`<button type="button" class="tent-furn-chip ${J?"placed":""} ${ue?"selected":""}" data-fid="${F.id}"><span>${F.icon}</span><small>${F.name}</small></button>`}).join(""),he=i.camp?.bag||{},R=In.filter(F=>(he[F.id]||0)>0).map(F=>`<button type="button" class="tent-furn-chip" data-cfurn="${F.id}"><span>${F.icon}</span><small>${F.name} \xD7${he[F.id]}</small></button>`).join("");me.innerHTML=ee+R,me.querySelectorAll("[data-fid]").forEach(F=>{F.onclick=()=>Ne(F.dataset.fid)}),me.querySelectorAll("[data-cfurn]").forEach(F=>{F.onclick=()=>Xe(F.dataset.cfurn)})}if(oe)if(I&&j.has(I)){let ee=le(I);oe.classList.add("show"),D&&(D.textContent=ee?`${ee.icon} ${ee.name}`:"\u5BB6\u5177"),Se()}else oe.classList.remove("show")}function Ie(ee){I=ee,p.visible=!!ee,se(),Ae()}function Xe(ee){let he=In.find(ue=>ue.id===ee);if(!he)return;if(i.getTotalItemCount(ee)<=0){i.toast(`\u80CC\u5305\u6C92\u6709\u300C${he.name}\u300D`);return}i.consumeItem(ee,1);let R=`cfurn_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,F=Yi(ee);F.traverse(ue=>{ue.isMesh&&(ue.userData.furnId=R)}),h.add(F),j.set(R,{group:F,rotRad:0,customFurnId:ee});let J=ce(R,0,0,0,!1);F.position.set(J.x,0,J.z),Ie(R),Z(),i.toast(`\u5DF2\u64FA\u653E\u300C${he.name}\u300D`)}function Ne(ee){let he=$s.find(R=>R.id===ee);if(he)if(j.has(ee))Ie(ee),i.toast(`\u5DF2\u9078\u53D6\u300C${he.name}\u300D\uFF0C\u518D\u6309\u4F4F\u50A2\u4FF1\u5373\u53EF\u62D6\u79FB`);else{let R=B(ee),F=ce(ee,0,he.defaultX,he.defaultZ,!1);R.position.set(F.x,0,F.z),R.traverse(J=>{J.isMesh&&(J.userData.furnId=ee)}),h.add(R),j.set(ee,{group:R,rotRad:0}),Ie(ee),Z(),i.toast(`\u5DF2\u64FA\u653E\u300C${he.name}\u300D`)}}function Q(){j.forEach(he=>h.remove(he.group)),j.clear();let ee=i.camp.tentLayout||null;Y=JSON.stringify(ee),ee&&ee.placed&&typeof ee.placed=="object"?(U=typeof ee.themeIdx=="number"?ee.themeIdx:null,Object.entries(ee.placed).forEach(([he,R])=>{if(!$s.some(fe=>fe.id===he))return;let F=B(he),J=Number.isFinite(Number(R.rotRad))?Number(R.rotRad):(Number(R.rotIdx)||0)*(Math.PI/2),ue=ce(he,J,Number(R.x)||0,Number(R.z)||0,!1);F.position.set(ue.x,0,ue.z),F.rotation.y=J,F.traverse(fe=>{fe.isMesh&&(fe.userData.furnId=he)}),h.add(F),j.set(he,{group:F,rotRad:J})}),Array.isArray(ee.customPlaced)&&ee.customPlaced.forEach(he=>{if(!(!he||!he.uid||!In.some(R=>R.id===he.furnId)))try{let R=Yi(he.furnId),F=Number(he.rotRad)||0;R.traverse(ue=>{ue.isMesh&&(ue.userData.furnId=he.uid)}),h.add(R),j.set(he.uid,{group:R,rotRad:F,customFurnId:he.furnId});let J=ce(he.uid,F,Number(he.x)||0,Number(he.z)||0,!1);R.position.set(J.x,0,J.z),R.rotation.y=F}catch(R){console.warn("Failed to restore custom tent furniture:",he,R)}})):(U=null,["rug","bed","table","lantern","plant","chest"].forEach(he=>{let R=$s.find(ue=>ue.id===he),F=B(he),J=ce(he,0,R.defaultX,R.defaultZ,!1);F.position.set(J.x,0,J.z),F.traverse(ue=>{ue.isMesh&&(ue.userData.furnId=he)}),h.add(F),j.set(he,{group:F,rotRad:0})})),Ae()}function xe(){let ee=Zi[O],R=window.innerWidth/Math.max(1,window.innerHeight)<1?ee.camD:ee.camD*.76;t.target.set(0,ee.targetY,0),e.position.set(R*.58,ee.targetY+R*.58,R*.58),t.minDistance=8,t.maxDistance=30,t.minPolarAngle=Math.PI*.16,t.maxPolarAngle=Math.PI*.44,t.minAzimuthAngle=Math.PI*.06,t.maxAzimuthAngle=Math.PI*.44,t.enablePan=!1,t.update()}function De(ee){ee===0?(d.map=l.woodFloor,m.map=l.wallWood):ee===1?(d.map=l.woodFloor,m.map=l.wallCanvas):(d.map=l.stoneFloor,m.map=l.wallWood),d.map.repeat.set(k/2.6,k/2.6),m.map.repeat.set(k/2.6,z/3),d.needsUpdate=!0,m.needsUpdate=!0}let ye=-1;function Me(ee){let he=Math.max(0,Math.min(Zi.length-1,(ee||1)-1));if(he===ye)return;ye=he,O=he;let R=Zi[he];k=R.size,z=R.wallH,$=k/2,c.scale.set(k+.4,1,k+.4),a.color.setHex(R.floorBaseColor),u.scale.set(k,1,k),d.map=l[R.floorTex],d.map.repeat.set(k/2.6,k/2.6),d.needsUpdate=!0,g.scale.set(k+.2,z,1),g.position.set(0,z/2,-$-.1),f.scale.set(1,z,k+.2),f.position.set(-$-.1,z/2,0),m.map=l[R.wallTex],m.map.repeat.set(k/2.6,z/3),m.needsUpdate=!0,U!==null&&De(U),x.color.setHex(R.trimColor),y.scale.set(1,z+.12,1),y.position.set(-$-.09,z/2+.04,-$-.09),v.scale.set(k+.28,1,1),v.position.set(0,z+.04,-$-.1),b.scale.set(1,1,k+.28),b.position.set(-$-.1,z+.04,0),M.visible=R.showBaseboard,E.visible=R.showBaseboard,M.scale.set(k,1,1),M.position.set(0,.2,-$+.02),E.scale.set(1,1,k),E.position.set(-$+.02,.2,0),A.visible=R.showBackWin,R.showBackWin&&A.position.set(-1,2.6,-$-.09),C.visible=R.showSideWin,R.showSideWin&&C.position.set(-$-.09,2.6,.8);let F=p.visible;h.remove(p),p=new Sr(k,Math.round(k),6220500,9741240),p.position.y=.045,p.material.transparent=!0,p.material.opacity=.35,p.visible=F,h.add(p),j.forEach((J,ue)=>{let fe=ce(ue,J.rotRad,J.group.position.x,J.group.position.z,!1);J.group.position.set(fe.x,0,fe.z)}),se(),pe&&(pe.textContent=`\u26FA Lv.${R.lv} ${R.name} (${R.size}\xD7${R.size})`)}let be=new Bs,_t=new ve,ut=new nn(new N(0,1,0),-.04),q=new N,Ce=new N,Oe=null,We=null,ae=!1,rt=ee=>{_t.x=ee.clientX/window.innerWidth*2-1,_t.y=-(ee.clientY/window.innerHeight)*2+1,be.setFromCamera(_t,e)},at=()=>{let ee=[];return j.forEach(he=>he.group.traverse(R=>{R.isMesh&&ee.push(R)})),ee};n.addEventListener("pointerdown",ee=>{if(de&&(Oe={x:ee.clientX,y:ee.clientY},ae=!1,I&&j.has(I))){rt(ee);let he=be.intersectObjects(at(),!1);if(he.length>0&&he[0].object.userData.furnId===I){We=I,t.enabled=!1;let R=j.get(We);be.ray.intersectPlane(ut,q)?Ce.set(R.group.position.x-q.x,0,R.group.position.z-q.z):Ce.set(0,0,0);try{n.setPointerCapture(ee.pointerId)}catch{}ee.stopPropagation()}}},{capture:!0}),n.addEventListener("pointermove",ee=>{if(!(!de||!We||!j.has(We))&&(rt(ee),be.ray.intersectPlane(ut,q))){let he=j.get(We),R=ce(We,he.rotRad,q.x+Ce.x,q.z+Ce.z,!0);(he.group.position.x!==R.x||he.group.position.z!==R.z)&&(he.group.position.set(R.x,0,R.z),S.position.set(R.x,.065,R.z),ae=!0)}});let gt=ee=>{if(!de)return;if(We){We=null,t.enabled=!0;try{n.releasePointerCapture(ee.pointerId)}catch{}ae&&(Z(),i.toast("\u5DF2\u79FB\u52D5\u4F4D\u7F6E")),Oe=null;return}if(!Oe||Math.hypot(ee.clientX-Oe.x,ee.clientY-Oe.y)>8){Oe=null;return}Oe=null,rt(ee);let he=be.intersectObjects(at(),!1);if(he.length>0&&he[0].object.userData.furnId){let R=he[0].object.userData.furnId;if(R!==I){let F=le(R);Ie(R),F&&i.toast(`\u5DF2\u9078\u53D6\u300C${F.name}\u300D\uFF0C\u518D\u6309\u4F4F\u50A2\u4FF1\u5373\u53EF\u62D6\u79FB`)}}else I&&Ie(null)};n.addEventListener("pointerup",gt),n.addEventListener("pointercancel",()=>{We&&(We=null,t.enabled=!0),Oe=null});let hn=(ee,he=!0)=>{if(!I||!j.has(I))return;let R=j.get(I),F=(Math.round(Number(ee)||0)%360+360)%360;R.rotRad=F*(Math.PI/180),R.group.rotation.y=R.rotRad;let J=ce(I,R.rotRad,R.group.position.x,R.group.position.z,!1);R.group.position.set(J.x,0,J.z),se(),re&&document.activeElement!==re&&(re.value=String(F)),ge&&(ge.textContent=`${F}\xB0`),he&&Z()},on=0,Lt=ee=>{ee&&(ee.stopPropagation(),ee.preventDefault());let he=Date.now();if(he-on<140||(on=he,!I||!j.has(I)))return;let R=j.get(I),F=Math.round((Number(R.rotRad)||0)*180/Math.PI);hn(F+15,!0)};re&&(re.addEventListener("pointerdown",ee=>ee.stopPropagation()),re.addEventListener("input",()=>hn(re.value,!1)),re.addEventListener("change",()=>hn(re.value,!0))),ne&&(ne.addEventListener("pointerdown",ee=>ee.stopPropagation()),ne.addEventListener("pointerup",Lt),ne.onclick=Lt);let It=document.getElementById("btnTentRotateBar");It&&(It.addEventListener("pointerdown",ee=>ee.stopPropagation()),It.onclick=Lt);let jn=document.getElementById("btnTentStore");jn&&(jn.onclick=()=>{if(!I||!j.has(I))return;let ee=j.get(I);h.remove(ee.group),j.delete(I),ee.customFurnId&&i.addItem("bag",ee.customFurnId,1),i.toast("\u{1F4E6} \u5DF2\u5C07\u50A2\u4FF1\u6536\u56DE\u5132\u85CF\u5BA4"),Ie(null),Z()});let gn=document.getElementById("btnTentDone");gn&&(gn.onclick=()=>Ie(null));let wn=document.getElementById("btnTentResetCam");wn&&(wn.onclick=()=>xe());let an=document.getElementById("btnTentTheme");an&&(an.onclick=()=>{U=((U??0)+1)%3,De(U),Z(),i.toast(["\u4E3B\u984C\uFF1A\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B","\u4E3B\u984C\uFF1A\u7D93\u5178\u7C73\u767D\u5E06\u5E03\u5E33\u7BF7","\u4E3B\u984C\uFF1A\u5192\u96AA\u77F3\u78DA\u5730\u677F"][U])});let Dn=document.getElementById("btnExitTent");Dn&&(Dn.onclick=()=>{Ie(null),o&&o()});let qn=document.getElementById("btnTentChest");qn&&(qn.onclick=()=>r&&r()),Me(i.getTentLevel()),Q();let es=new N,Ri=-9999,qs=-9999;function Ai(){if(We)return;Me(i.getTentLevel()),JSON.stringify(i.camp.tentLayout||null)!==Y&&(Q(),De(U!==null?U:Zi[O].theme))}return{tentGroup:h,applyLevel:Me,resetCamera:xe,syncFromState:Ai,getBuiltInCatalogStatus(){return $s.map(ee=>({id:ee.id,name:ee.name,icon:ee.icon,placed:j.has(ee.id)}))},togglePlaceFurniture:Ne,placeCraftFurnitureInTent:Xe,setActive(ee){de=ee,h.visible=ee,document.body.classList.toggle("in-tent",ee);let he=document.getElementById("tentDecorOverlay");he&&he.classList.toggle("show",ee);let R=document.querySelector(".top-hud");R&&(R.style.display=ee?"none":"");let F=document.querySelector(".control-hint");if(F&&(F.style.display=ee?"none":""),ee){let J=!!(i.isVisiting&&i.isVisiting()),ue=document.getElementById("campBuildOverlay");ue&&ue.classList.remove("show"),document.body.classList.remove("in-build"),qn&&(qn.style.display=J?"none":""),an&&(an.style.display=J?"none":""),Me(i.getTentLevel()),Ai(),xe()}else qn&&(qn.style.display=""),an&&(an.style.display=""),Ie(null),t.enablePan=!0,ne&&ne.classList.remove("show")},update(ee,he){if(de&&(X.forEach(R=>{if(R.type==="spin"&&(R.mesh.rotation.y+=ee*1.4),R.type==="flame"&&R.mesh.scale.set(1,.85+Math.sin(he*10)*.2,1),R.type==="hearthFlame"){let F=.9+Math.sin(he*9.5)*.14+Math.cos(he*15.2)*.06,J=.95+Math.cos(he*7.8)*.07;R.mesh.scale.set(J,F,J),R.mesh.rotation.z=Math.sin(he*6.4)*.06,R.light&&(R.light.intensity=1.05+Math.sin(he*11.3)*.2)}if(R.type==="hearthSpark"){let F=(he*.85+R.phase)%1;R.mesh.position.y=.24+F*.42,R.mesh.position.x=R.baseX+Math.sin(he*4.5+R.phase)*.05,R.mesh.scale.setScalar(1-F*.65)}}),ne))if(I&&j.has(I)&&!We){let R=j.get(I);es.set(R.group.position.x,.06,R.group.position.z).project(e);let F=Math.round((es.x*.5+.5)*window.innerWidth),J=Math.round((-es.y*.5+.5)*window.innerHeight+42);(Math.abs(F-Ri)>=1||Math.abs(J-qs)>=1)&&(Ri=F,qs=J,ne.style.left=`${F}px`,ne.style.top=`${J}px`),ne.classList.add("show")}else ne.classList.remove("show")}}}var wi=[{id:"tent",label:"\u26FA \u5192\u96AA\u5E33\u7BF7",pos:new N(1.2,0,-11),labelY:2.8},{id:"farm",label:"\u{1F331} \u6236\u5916\u8FB2\u5730",pos:new N(-2.4,0,-1.8),labelY:3.3},{id:"forest",label:"\u{1F332} \u5CF6\u5DBC\u6797\u5834",pos:new N(6.6,0,5.2),labelY:2.8},{id:"campfire",label:"\u{1F525} \u71DF\u706B\uFF06\u6599\u7406",pos:new N(3.4,0,-7.2),labelY:2.2},{id:"animals",label:"\u{1F95A} \u5B75\u86CB\u8207\u7267\u5834",pos:new N(-2.4,0,5.2),labelY:.7},{id:"merchant",label:"\u2693 \u78BC\u982D\u5546\u5E97",pos:new N(-2.8,0,-12.8),labelY:2.3},{id:"airship",label:"\u{1F388} \u98DB\u8247\u78BC\u982D",pos:new N(7.5,.2,-1.6),labelY:2.9}];function h0(s){s&&s.traverse(e=>{e.geometry&&typeof e.geometry.dispose=="function"&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(n=>{n&&(e.isSprite&&n.map&&typeof n.map.dispose=="function"&&n.map.dispose(),typeof n.dispose=="function"&&n.dispose())})})}function Vn(s){if(s)for(;s.children.length;){let e=s.children[0];s.remove(e),h0(e)}}function $t(s,e,t=1,n=1){let i=document.createElement("canvas");i.width=s,i.height=s;let r=i.getContext("2d");e(r,s);let o=new $i(i);return o.wrapS=Ei,o.wrapT=Ei,o.repeat.set(t,n),o.colorSpace=Tt,o.needsUpdate=!0,o}var je=(()=>{let s=(b,M,E,T,A,C)=>{let S=b.createRadialGradient(M,E,0,M,E,T);S.addColorStop(0,A),S.addColorStop(1,C),b.fillStyle=S,b.beginPath(),b.arc(M,E,T,0,Math.PI*2),b.fill()},e=(b,M,E,T,A,C,S)=>{let H=[0],_=[0];E-A<0&&H.push(M),E+A>M&&H.push(-M),T-A<0&&_.push(M),T+A>M&&_.push(-M);for(let P of H)for(let L of _)s(b,E+P,T+L,A,C,S)},t=$t(1024,(b,M)=>{b.fillStyle="#3f8258",b.fillRect(0,0,M,M);for(let E=0;E<140;E++){let T=(Math.sin(E*12.9898)*43758.5453%1+1)%1*M,A=(Math.sin(E*78.233)*19283.13%1+1)%1*M,C=48+E%64;e(b,M,T,A,C,E%2===0?"rgba(92,168,112,0.18)":"rgba(38,88,56,0.16)","rgba(63,130,88,0)")}for(let E=0;E<520;E++){let T=(Math.sin(E*45.1)*9182.3%1+1)%1*M,A=(Math.sin(E*91.7)*3719.7%1+1)%1*M,C=6+E%10;e(b,M,T,A,C,E%3===0?"rgba(167,243,208,0.14)":"rgba(74,158,104,0.16)","rgba(63,130,88,0)")}b.lineCap="round";for(let E=0;E<900;E++){let T=(Math.sin(E*27.3+.7)*51823.7%1+1)%1*M,A=(Math.sin(E*63.9+1.9)*29173.3%1+1)%1*M,C=7+E%9,S=((Math.sin(E*11.1)+1)*.5-.5)*6,H=E%3===0?"rgba(134,239,172,0.22)":E%2===0?"rgba(52,120,76,0.25)":"rgba(92,175,118,0.22)",_=[0],P=[0];T-C<0&&_.push(M),T+C>M&&_.push(-M),A-C<0&&P.push(M),A+C>M&&P.push(-M),b.strokeStyle=H,b.lineWidth=1.6+E%2*.8;for(let L of _)for(let G of P)b.beginPath(),b.moveTo(T+L,A+G),b.lineTo(T+L+S,A+G-C),b.stroke()}},4,4);t.anisotropy=4;let n=$t(256,(b,M)=>{b.fillStyle="#cfd8e3",b.fillRect(0,0,M,M);for(let E=0;E<80;E++){let T=(Math.sin(E*19.7)*24182.3%1+1)%1*M,A=(Math.sin(E*53.3)*17192.7%1+1)%1*M,C=16+E%28;s(b,T,A,C,E%2===0?"rgba(100,116,139,0.22)":"rgba(248,250,252,0.24)","rgba(207,216,227,0)")}for(let E=0;E<140;E++){let T=(Math.sin(E*31.3)*11923.1%1+1)%1*M,A=(Math.sin(E*67.1)*28192.7%1+1)%1*M;s(b,T,A,4+E%5,"rgba(255,255,255,0.16)","rgba(255,255,255,0)")}},2,2),i=$t(256,(b,M)=>{b.fillStyle="#9b6d43",b.fillRect(0,0,M,M);let E=32;for(let T=0;T<M/E;T++){let A=T*E,C=b.createLinearGradient(0,A,0,A+E);C.addColorStop(0,"rgba(69,26,3,0.16)"),C.addColorStop(.15,T%2===0?"rgba(255,235,205,0.07)":"rgba(69,26,3,0.04)"),C.addColorStop(.85,"rgba(0,0,0,0)"),C.addColorStop(1,"rgba(45,20,6,0.26)"),b.fillStyle=C,b.fillRect(0,A,M,E);for(let S=0;S<10;S++)s(b,(S*37+T*23)%M,A+8+S*7%16,14,"rgba(69,26,3,0.08)","rgba(69,26,3,0)")}},1,1),r=$t(256,(b,M)=>{let T=M/8;for(let A=0;A<8;A++){let C=b.createLinearGradient(A*T,0,(A+1)*T,0),S=A%2===0?"#dc2626":"#fef3c7",H=A%2===0?"#b91c1c":"#fde68a";C.addColorStop(0,H),C.addColorStop(.5,S),C.addColorStop(1,H),b.fillStyle=C,b.fillRect(A*T,0,T+1,M)}},1,1),o=$t(128,(b,M)=>{b.fillStyle="#ffffff",b.fillRect(0,0,M,M);for(let E=0;E<M;E+=20){let T=b.createLinearGradient(0,E,0,E+20);T.addColorStop(0,"rgba(0,0,0,0.14)"),T.addColorStop(.5,"rgba(0,0,0,0)"),T.addColorStop(1,"rgba(0,0,0,0.14)"),b.fillStyle=T,b.fillRect(0,E,M,20)}for(let E=0;E<40;E++)s(b,E*37%M,E*53%M,6,"rgba(0,0,0,0.08)","rgba(0,0,0,0)")},1,1),l=$t(256,(b,M)=>{let E=b.createLinearGradient(0,0,0,M);E.addColorStop(0,"#d6c5b8"),E.addColorStop(.6,"#c2ac9b"),E.addColorStop(1,"#a68e7c"),b.fillStyle=E,b.fillRect(0,0,M,M);for(let T=0;T<M;T+=64)b.fillStyle="rgba(80,60,45,0.12)",b.fillRect(T,0,2,M);for(let T=0;T<40;T++)s(b,T*41%M,T*67%M,18,"rgba(255,248,242,0.1)","rgba(255,248,242,0)")},1,1),h=$t(128,(b,M)=>{b.fillStyle="#ffffff",b.fillRect(0,0,M,M);for(let E=0;E<55;E++){let T=(Math.sin(E*19.1)*19283.7%1+1)%1*M,A=(Math.sin(E*47.7)*43758.5%1+1)%1*M;s(b,T,A,14,E%2===0?"rgba(0,0,0,0.06)":"rgba(255,255,255,0.18)","rgba(255,255,255,0)")}},1,1),a=$t(128,(b,M)=>{b.fillStyle="#ffffff",b.fillRect(0,0,M,M);for(let E=0;E<65;E++){let T=(Math.sin(E*23.1)*19283.7%1+1)%1*M,A=(Math.sin(E*61.7)*43758.5%1+1)%1*M;s(b,T,A,12,E%2===0?"rgba(0,0,0,0.07)":"rgba(255,255,255,0.14)","rgba(255,255,255,0)")}},1,1),c=$t(128,(b,M)=>{b.fillStyle="#f8fafc",b.fillRect(0,0,M,M),[[26,30,22],[90,38,24],[54,88,25],[108,98,17]].forEach(([T,A,C])=>{s(b,T,A,C,"rgba(30,41,59,0.94)","rgba(30,41,59,0)")})},1,1),d=$t(128,(b,M)=>{b.clearRect(0,0,M,M);let E=b.createRadialGradient(M*.5,M*.72,4,M*.5,M*.52,M*.48);E.addColorStop(0,"rgba(255,255,235,1)"),E.addColorStop(.32,"rgba(253,224,71,0.92)"),E.addColorStop(.62,"rgba(249,115,22,0.58)"),E.addColorStop(.88,"rgba(239,68,68,0.14)"),E.addColorStop(1,"rgba(239,68,68,0)"),b.fillStyle=E,b.fillRect(0,0,M,M)},1,1),u=$t(128,(b,M)=>{b.fillStyle="#6d3b1a",b.fillRect(0,0,M,M);for(let E=0;E<M;E+=12){let T=b.createLinearGradient(E,0,E+12,0);T.addColorStop(0,"rgba(30,15,5,0.22)"),T.addColorStop(.5,"rgba(180,110,60,0.12)"),T.addColorStop(1,"rgba(30,15,5,0.22)"),b.fillStyle=T,b.fillRect(E,0,12,M)}},1,1),p=$t(128,(b,M)=>{b.fillStyle="#ffffff",b.fillRect(0,0,M,M);for(let E=0;E<70;E++){let T=(Math.sin(E*15.7)*29182.3%1+1)%1*M,A=(Math.sin(E*49.3)*18293.7%1+1)%1*M;s(b,T,A,16,E%2===0?"rgba(20,83,45,0.2)":"rgba(134,239,172,0.18)","rgba(255,255,255,0)")}},1,1),m=$t(128,(b,M)=>{let E=b.createLinearGradient(0,0,M,M);E.addColorStop(0,"#d4dce6"),E.addColorStop(.5,"#eef2f6"),E.addColorStop(1,"#bfc9d6"),b.fillStyle=E,b.fillRect(0,0,M,M);for(let T=0;T<M;T+=2)b.fillStyle=T%4===0?"rgba(255,255,255,0.12)":"rgba(30,41,59,0.07)",b.fillRect(0,T,M,1)},1,1),g=$t(128,(b,M)=>{let E=b.createLinearGradient(0,0,0,M);E.addColorStop(0,"#ffffff"),E.addColorStop(1,"#e2e8f0"),b.fillStyle=E,b.fillRect(0,0,M,M);for(let T=0;T<160;T++){let A=(Math.sin(T*31.7)*19283.7%1+1)%1*M,C=(Math.sin(T*73.1)*43758.5%1+1)%1*M;b.fillStyle=T%2===0?"rgba(255,255,255,0.12)":"rgba(15,23,42,0.09)",b.fillRect(A,C,2,2)}},1,1),f=$t(256,(b,M)=>{b.fillStyle="#e3b57c",b.fillRect(0,0,M,M);let E=8,T=M/E;for(let A=0;A<E;A++){let C=A*T,S=b.createLinearGradient(0,C,0,C+T);S.addColorStop(0,"rgba(120,53,15,0.18)"),S.addColorStop(.14,A%2===0?"rgba(254,243,199,0.16)":"rgba(217,119,6,0.08)"),S.addColorStop(.88,"rgba(0,0,0,0)"),S.addColorStop(1,"rgba(92,45,14,0.24)"),b.fillStyle=S,b.fillRect(0,C,M,T);for(let H=0;H<6;H++)b.fillStyle="rgba(120,53,15,0.12)",b.fillRect((H*43+A*29)%(M-18),C+T*.45,16,1.5)}},1,1),x=$t(128,(b,M)=>{b.fillStyle="#262c36",b.fillRect(0,0,M,M);for(let E=0;E<220;E++){let T=(Math.sin(E*17.3)*29182.3%1+1)%1*M,A=(Math.sin(E*53.9)*18293.7%1+1)%1*M;b.fillStyle=E%2===0?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.18)",b.fillRect(T,A,2,2)}},1,1),y=$t(128,(b,M)=>{b.fillStyle="#54ccf6",b.fillRect(0,0,M,M);for(let E=0;E<16;E++)b.fillStyle=E%2===0?"rgba(255,255,255,0.34)":"rgba(224,242,254,0.22)",b.fillRect(E*19%(M-8),E*23%M,5,24)},1,2),v=$t(128,(b,M)=>{b.fillStyle="#54ccf6",b.fillRect(0,0,M,M);for(let E=0;E<24;E++){let T=(Math.sin(E*17.1)*19283.7%1+1)%1*M,A=(Math.sin(E*43.3)*43758.5%1+1)%1*M;s(b,T,A,12+E%8,"rgba(255,255,255,0.16)","rgba(255,255,255,0)")}},1,1);return{grass:t,rock:n,wood:i,awning:r,soil:o,tent:l,feather:h,fur:a,cowSpots:c,flame:d,bark:u,foliage:p,metalBrushed:m,enamelCoat:g,bambooTop:f,castIron:x,water:y,poolWater:v}})(),d0=(()=>{let s=new Uint8Array([122,168,216,255]),e=new No(s,4,1,td);return e.minFilter=ln,e.magFilter=ln,e.needsUpdate=!0,e})();function ie(s,e=.82,t=.06,n={}){if(t>=.38||n.transparent)return new Rt({color:s,roughness:e,metalness:t,flatShading:!1,...n});let i={...n};return delete i.roughness,delete i.metalness,new $o({color:s,gradientMap:d0,...i})}var ac=new Map;function u0(s){if(!ac.has(s)){let n=document.createElement("canvas");n.width=128,n.height=128;let i=n.getContext("2d");i.fillStyle="rgba(15, 23, 42, 0.78)",i.beginPath(),i.arc(64,58,44,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(255, 255, 255, 0.75)",i.lineWidth=4,i.stroke(),i.beginPath(),i.moveTo(52,98),i.lineTo(64,118),i.lineTo(76,98),i.closePath(),i.fill(),i.font="54px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(s,64,60);let r=new $i(n);r.colorSpace=Tt,ac.set(s,r)}let e=new yr({map:ac.get(s),transparent:!0,depthTest:!1}),t=new Do(e);return t.scale.set(.46,.46,1),t}function p0(s,e){let t=xt[s]||xt.chicken,n=new we,i=s==="chicken"||s==="duck",r=i?je.feather:s==="cow"?je.cowSpots:je.fur,o=ie(s==="cow"?16777215:t.bodyColor,.72,.04,{map:r}),l=ie(t.accentColor,.58,.05),h=ie(1579035,.15,.05),a=ie(16777215,.1,0,{emissive:16777215,emissiveIntensity:.35}),c=ie(16622767,.85,0),d=null,u=null,p={},m=[],g=(f,x,y,v,b=.026)=>{let M=new w(new Re(b,8,8),h);M.position.set(x,y,v),f.add(M);let E=new w(new Re(b*.38,6,6),a);E.position.set(x+(x>=0?b*.25:-b*.25),y+b*.32,v+b*.78),f.add(E)};if(i){let f=s==="duck",x=new w(new Re(.255,14,10),o);x.scale.set(f?.92:.96,f?.8:.88,f?1.28:1.15),x.position.set(0,.27,0),x.castShadow=!0,n.add(x);let y=new w(new Re(.175,10,8),ie(f?16710083:16776171,.78,.02));y.scale.set(.92,.95,.85),y.position.set(0,.26,.14),n.add(y);for(let M of[-1,1]){let E=new w(new Re(.145,10,8),o);E.scale.set(.42,.72,1.35),E.position.set(M*.22,.29,-.02),E.rotation.z=M*-.22,E.rotation.x=.14,E.castShadow=!0,n.add(E),m.push({mesh:E,side:M,baseZ:M*-.22});let T=new w(new Re(.085,8,6),o);T.scale.set(.35,.55,1.15),T.position.set(M*.22,.25,-.14),T.rotation.z=M*-.15,n.add(T);let A=new we;A.position.set(M*.085,.14,.02),n.add(A),p[M<0?"l":"r"]=A;let C=new w(new te(.022,.018,.14,6),l);if(C.position.set(0,-.07,0),A.add(C),f){let S=new w(new te(.055,.068,.016,3),l);S.scale.set(1,1,1.35),S.position.set(0,-.13,.04),S.rotation.y=Math.PI,A.add(S)}else for(let S of[-.42,0,.42]){let H=new w(new te(.009,.007,.065,5),l);H.rotation.x=Math.PI/2,H.rotation.z=S,H.position.set(Math.sin(S)*.025,-.128,.025+Math.cos(S)*.015),A.add(H)}}let v=new we;v.position.set(0,.34,-.26);for(let M=-1;M<=1;M++){let E=new w(new et(.055,f?.18:.24,6),o);E.position.set(M*.045,.06-Math.abs(M)*.02,-.05),E.rotation.x=f?-.78:-.58,E.rotation.z=M*-.25,v.add(E)}n.add(v),u=v,d=new we,d.position.set(0,.42,.15),n.add(d);let b=new w(new Re(.155,12,10),o);if(b.scale.set(.96,.96,1.04),b.position.set(0,.08,.03),b.castShadow=!0,d.add(b),f){let M=new w(new Re(.082,10,8),l);M.scale.set(1.08,.34,1.32),M.position.set(0,.058,.19),d.add(M);let E=new w(new Re(.07,8,6),l);E.scale.set(.95,.24,1.15),E.position.set(0,.036,.18),d.add(E)}else{let M=ie(14427686,.55);for(let[A,C,S,H]of[[0,.23,.06,.044],[0,.245,.01,.05],[0,.22,-.04,.04]]){let _=new w(new Re(H,8,6),M);_.scale.set(.65,1.15,1),_.position.set(A,C,S),d.add(_)}let E=new w(new Re(.034,8,6),M);E.scale.set(.7,1.25,.85),E.position.set(0,-.005,.155),d.add(E);let T=new w(new et(.046,.115,7),l);T.position.set(0,.058,.2),T.rotation.x=Math.PI/2,d.add(T)}for(let M of[-1,1]){g(d,M*.095,.11,.135,.024);let E=new w(new Re(.032,6,6),c);E.scale.set(.6,.7,.5),E.position.set(M*.115,.065,.11),d.add(E)}}else{let f=s==="sheep",x=s==="cow",y=s==="pig";if(x){let M=new w(new te(.24,.25,.52,12),o);M.rotation.x=Math.PI/2,M.scale.set(.95,1,1.12),M.position.set(0,.41,0),M.castShadow=!0,n.add(M);let E=new w(new Re(.245,12,10),o);E.scale.set(.92,1.08,.9),E.position.set(0,.41,.22),E.castShadow=!0,n.add(E);let T=new w(new Re(.25,12,10),o);T.scale.set(.96,1.06,.92),T.position.set(0,.42,-.22),T.castShadow=!0,n.add(T);let A=new w(new te(.135,.18,.24,10),o);A.position.set(0,.47,.34),A.rotation.x=.62,A.castShadow=!0,n.add(A);let C=ie(16502760,.68,.02),S=new w(new Re(.105,10,8),C);S.scale.set(1,.72,1.08),S.position.set(0,.185,-.15),n.add(S)}else{let M=new w(new Re(.31,14,12),o);M.scale.set(.92,.86,1.18),M.position.set(0,.35,0),M.castShadow=!0,n.add(M)}if(f){let M=ie(16711422,.92,.02),E=[[0,.43,.06,.25],[0,.41,-.14,.24],[-.18,.37,.08,.2],[.18,.37,.08,.2],[-.19,.36,-.12,.2],[.19,.36,-.12,.2],[-.12,.48,-.02,.19],[.12,.48,-.02,.19],[0,.37,-.27,.2],[0,.36,.22,.21],[-.12,.28,0,.17],[.12,.28,0,.17]];for(let[T,A,C,S]of E){let H=new w(new Re(S,10,8),M);H.position.set(T,A,C),H.castShadow=!0,n.add(H)}}d=new we,d.position.set(0,x?.51:.44,x?.38:.26),n.add(d);let v=f?ie(3359061,.76):o,b=new w(new Re(f?.17:x?.175:.205,12,10),v);if(b.scale.set(x?.86:.95,x?.9:.92,x?1.24:1.02),b.position.set(0,.04,.12),b.castShadow=!0,d.add(b),f){let M=new w(new Re(.135,10,8),ie(16711422,.92,.02));M.scale.set(1.08,.75,.95),M.position.set(0,.185,.1),d.add(M);let E=new w(new Re(.095,10,8),ie(4674921,.75));E.scale.set(1.05,.78,.9),E.position.set(0,-.015,.24),d.add(E)}else if(y){let M=new w(new te(.082,.09,.07,12),l);M.rotation.x=Math.PI/2,M.scale.set(1.15,1,.85),M.position.set(0,0,.305),d.add(M);for(let E of[-1,1]){let T=new w(new Re(.017,6,6),h);T.position.set(E*.032,.006,.34),d.add(T)}}else if(x){let M=new w(new Re(.115,10,8),ie(16502760,.65,.02));M.scale.set(1.12,.72,.84),M.position.set(0,-.03,.28),d.add(M);for(let E of[-1,1]){let T=new w(new Re(.016,6,6),h);T.position.set(E*.048,-.01,.365),d.add(T)}}for(let M of[-1,1]){let E=new w(new Re(.082,8,6),v);if(E.scale.set(1.15,.55,.68),E.position.set(M*(f?.175:x?.18:.205),y?.14:.11,.09),E.rotation.z=M*(f?-.62:y?-.35:-.45),E.rotation.y=M*.22,d.add(E),x){let X=new w(new et(.032,.135,8),ie(16708551,.45));X.position.set(M*.11,.2,.1),X.rotation.z=M*-.45,X.rotation.x=.2,d.add(X)}if(g(d,M*(f?.092:x?.095:.105),.085,x?.255:.245,.024),y){let X=new w(new Re(.042,6,6),c);X.scale.set(.65,.75,.6),X.position.set(M*.145,.02,.22),d.add(X)}let T=f?ie(3359061,.8):o,A=ie(y?10424889:1976635,.55),C=x?.26:.21,S=x?.135:.11,H=S+C*.5-.01,_=M*(x?.14:.145),P=x?.042:.048,L=x?.035:.042,G=x?[-.24,.23]:[-.19,.19];for(let X=0;X<G.length;X++){let B=G[X],O=(X===1?"f":"b")+(M<0?"l":"r"),k=new we;k.position.set(_,H,B),n.add(k),p[O]=k;let z=new w(new te(P,L,C,8),T);z.position.set(0,S-H,0),z.castShadow=!0,k.add(z);let $=new w(new te(L+.003,L+.006,.045,8),A);$.position.set(0,.023-H,0),k.add($)}}if(y){let M=new w(new Bt(.048,.016,6,12,Math.PI*1.45),l);M.position.set(0,.39,-.35),M.rotation.y=Math.PI/2,n.add(M),u=M}else if(f){let M=new w(new Re(.08,8,6),ie(16711422,.92));M.position.set(0,.34,-.36),n.add(M),u=M}else{let M=new we;M.position.set(0,.48,-.44);let E=new w(new te(.018,.014,.24,6),o);E.position.set(0,-.09,-.05),E.rotation.x=.45,M.add(E);let T=new w(new et(.038,.08,6),ie(1976635,.7));T.position.set(0,-.2,-.1),T.rotation.x=Math.PI+.45,M.add(T),n.add(M),u=M}}return n.userData={animalId:s,headGroup:d,tail:u,legs:p,wings:m,headBaseY:d?d.position.y:0,headBaseZ:d?d.position.z:0},n.scale.setScalar(t.scale*(e?.92:.56)),n}function f0(s,e){let t=wt[s]||wt.sweet_potato,n=new we,i=ie(t.leafColor,.76,.03,{map:je.foliage}),r=ie(6660877,.72,.03,{map:je.foliage}),o=ie(1409085,.82,.02,{map:je.foliage}),l=ie(t.color,.46,.06),h=(a,c,d,u,p,m,g=.14,f=.22,x=i)=>{let y=new w(new Re(.5,8,6),x);y.scale.set(g*2,.04,f*2),y.position.set(a,c,d),y.rotation.set(u,p,m),n.add(y)};if(s==="sweet_potato"){for(let a=0;a<10;a++){let c=a/10*Math.PI*2+a%2*.25,d=.12+a%3*.07;h(Math.cos(c)*d,.09+a%2*.04,Math.sin(c)*d,.38,-c+Math.PI/2,0,.1,.14,a%2===0?i:r)}for(let a=0;a<5;a++){let c=a/5*Math.PI*2+.3;h(Math.cos(c)*.07,.18,Math.sin(c)*.07,.25,-c+Math.PI/2,0,.085,.11,r)}if(e.pct>.4){let a=[[-.12,.055,.09,.4],[.13,.06,.05,-.5],[.02,.05,-.13,1.1]];for(let[c,d,u,p]of a){let m=new w(new Re(.085,10,8),l);m.scale.set(1.42,.76,.78),m.position.set(c,d,u),m.rotation.set(.18,p,.12),m.castShadow=!0,n.add(m)}}}else if(s==="corn"){let a=new w(new te(.032,.048,.68,8),o);a.position.y=.34,a.castShadow=!0,n.add(a);for(let d=0;d<7;d++){let u=d/7*Math.PI*2+d*.4,p=.16+d*.068,m=new w(new et(.065,.36,5),d%2===0?i:r);m.scale.set(1.1,1,.25),m.position.set(Math.cos(u)*.14,p,Math.sin(u)*.14),m.rotation.y=-u+Math.PI/2,m.rotation.x=1.05,m.castShadow=!0,n.add(m)}let c=ie(16639626,.78);for(let d=0;d<4;d++){let u=d/4*Math.PI*2,p=new w(new et(.018,.16,5),c);p.position.set(Math.cos(u)*.025,.73,Math.sin(u)*.025),p.rotation.z=Math.cos(u)*-.3,p.rotation.x=Math.sin(u)*.3,n.add(p)}if(e.pct>.42){let d=[[.075,.38,.02,.38,.25],[-.07,.46,-.02,-.35,-.22]];for(let[u,p,m,g,f]of d){let x=new we;x.position.set(u,p,m),x.rotation.set(0,f,g);let y=new w(new te(.044,.05,.18,10),l);y.position.y=.06,y.castShadow=!0,x.add(y);let v=new w(new Re(.044,8,6),l);v.position.y=.15,x.add(v);for(let b of[-1,1]){let M=new w(new et(.042,.16,5),r);M.scale.set(1,1,.35),M.position.set(b*.04,.04,0),M.rotation.z=b*-.32,x.add(M)}n.add(x)}}}else if(s==="tomato"){let a=ie(9584654,.85),c=new w(new te(.024,.028,.74,6),a);c.position.set(-.04,.37,-.03),c.castShadow=!0,n.add(c);let d=new w(new te(.022,.034,.62,6),o);d.position.set(.01,.31,.01),n.add(d);for(let u=0;u<10;u++){let p=u/10*Math.PI*2+u*.5,m=.14+u/10*.44;h(Math.cos(p)*.11,m,Math.sin(p)*.11,.45,-p+Math.PI/2,0,.075,.105,u%2===0?i:o)}if(e.pct>.25&&e.pct<=.75){let u=ie(16707722,.5);for(let[p,m,g]of[[.14,.46,.08],[-.12,.35,.1]]){let f=new w(new Re(.03,6,6),u);f.position.set(p,m,g),n.add(f)}}if(e.pct>.42){let u=[[.14,.28,.09],[-.12,.38,.11],[.1,.47,-.09],[-.08,.23,-.12]];for(let[p,m,g]of u){let f=new w(new Re(.072,10,8),l);f.scale.set(1.05,.88,1.05),f.position.set(p,m,g),f.castShadow=!0,n.add(f);let x=new w(new et(.032,.03,5),o);x.position.set(p,m+.068,g),x.rotation.x=Math.PI,n.add(x)}}}else if(s==="strawberry"){for(let d=0;d<10;d++){let u=d/10*Math.PI*2,p=.11+d%2*.05;h(Math.cos(u)*p,.09+d%2*.03,Math.sin(u)*p,.42,-u+Math.PI/2,0,.085,.105,d%2===0?i:r)}let a=ie(16777215,.55),c=ie(16436245,.5);for(let[d,u,p]of[[.11,.18,.06],[-.1,.19,-.05]]){let m=new w(new Re(.036,7,6),a);m.scale.set(1.2,.35,1.2),m.position.set(d,u,p),n.add(m);let g=new w(new Re(.016,6,6),c);g.position.set(d,u+.012,p),n.add(g)}if(e.pct>.42){let d=[[.14,.085,.1],[-.14,.09,.08],[.04,.085,-.15],[-.07,.095,-.11]];for(let[u,p,m]of d){let g=new w(new et(.055,.11,8),l);g.rotation.x=Math.PI,g.position.set(u,p,m),g.castShadow=!0,n.add(g);let f=new w(new et(.048,.03,5),o);f.position.set(u,p+.052,m),n.add(f)}}}else{for(let c=0;c<7;c++){let d=c/7*Math.PI*2+.3,u=.2+c%2*.06;h(Math.cos(d)*u,.09+c%2*.04,Math.sin(d)*u,.32,-d+Math.PI/2,0,.12,.14,c%2===0?i:o)}let a=new w(new Bt(.07,.014,5,10,Math.PI*1.4),r);if(a.position.set(-.18,.06,.14),a.rotation.x=Math.PI/2,n.add(a),e.pct>.42){let c=new we;c.position.set(0,.13,0);for(let u=0;u<8;u++){let p=u/8*Math.PI*2,m=new w(new Re(.105,10,8),l);m.scale.set(.76,.88,1.15),m.position.set(Math.cos(p)*.048,0,Math.sin(p)*.048),m.rotation.y=-p,m.castShadow=!0,c.add(m)}let d=new w(new te(.02,.034,.11,6),o);d.position.set(.01,.11,0),d.rotation.z=-.28,c.add(d),n.add(c)}}if(e.state==="ready"){let a=s==="corn"||s==="tomato"?.92:.64,c=new w(new Ht(.11),ie(16498468,.2,.2,{emissive:16498468,emissiveIntensity:1.2}));c.position.y=a,n.add(c)}return n.scale.setScalar(.38+e.pct*.62),n}var aa=class{constructor(e,t,n,i={}){this.canvas=e,this.labelsContainer=t,this.store=n,this.callbacks=i,this.mode="island",this.clock=new Yo,this.elapsed=0,this.raycaster=new Bs,this.pointer=new ve,this.plotMeshes=[],this.forestMeshes=[],this.placedDecorGroups=new Map,this.animalActors=[],this.flameParts=[],this.crystals=[],this.clouds=[],this.zoneLabels={},this.tentFurnMeshes={},this.activeFestival=bd(),this.festivalSkyLanterns=[],this.festivalPoints=null,this.festivalGroup=null,this.buildSelectedId=null,this.buildDragging=!1,this.buildDragLastValid=null,this.buildGroundPlane=new nn(new N(0,1,0),0),this.buildHighlightMesh=null,this._initRenderer(),this._initLighting(),this._buildIslandScene(),this._buildTentInteriorScene(),this._buildLabels(),this._bindEvents(),this.applySkyMode(this.store.skyMode),this._updateCameraPose(),this.syncFromState(),this._animate()}_initRenderer(){this.scene=new Ls,this.scene.background=new Te(727340),this.scene.fog=new Lo(13101307,36,98),this.camera=new Wt(40,window.innerWidth/window.innerHeight,.2,220),this.renderer=new Vi({canvas:this.canvas,antialias:!("ontouchstart"in window||navigator.maxTouchPoints>0),powerPreference:"high-performance"});let e="ontouchstart"in window||navigator.maxTouchPoints>0;this._isTouch=e,this._viewportW=window.innerWidth||1280,this._viewportH=window.innerHeight||800,this._lastRenderAt=0,this._lastCamInteractAt=0,this._accumDt=0,this._shadowFrameCounter=0,this._labelTmpVec=new N,this._labelCache=new Map,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,e?1.25:2)),this.renderer.setSize(this._viewportW,this._viewportH),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=e?Zo:Kl,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,this.renderer.toneMapping=Ql,this.renderer.toneMappingExposure=1.08,this._contextLost=!1,this.canvas.addEventListener("webglcontextlost",t=>{t.preventDefault(),this._contextLost=!0},!1),this.canvas.addEventListener("webglcontextrestored",()=>{this._contextLost=!1,this.applySkyMode(this.store.skyMode),this.syncFromState(),this._updateCameraPose(),this.renderer.shadowMap.needsUpdate=!0,this.renderer.render(this.scene,this.camera)},!1),this._fixedAzimuth=Math.PI/4,this._fixedPolar=Math.acos(.68/Math.hypot(.56,.68,.56)),this.camGestureMode="pan",this.controls=new oa(this.camera,this.canvas),this.controls.enableDamping=!0,this.controls.dampingFactor=.09,this.controls.enablePan=!0,this.controls.zoomSpeed=.9,this.controls.addEventListener("change",()=>{this._lastCamInteractAt=performance.now(),this.mode!=="tent"&&this.controls&&(this.controls.target.x=ht.clamp(this.controls.target.x,-14,14),this.controls.target.z=ht.clamp(this.controls.target.z,-14,14))}),this._applyControlsMode(!1)}setCamGestureMode(e){return this.camGestureMode=e==="rotate"?"rotate":"pan",this.mode!=="tent"&&this._applyControlsMode(!1),this.camGestureMode}resetCampCamera(){this.mode!=="tent"&&this._updateCameraPose()}_applyControlsMode(e){if(this.controls)if(e)this.controls.enableRotate=!0,this.controls.minAzimuthAngle=-1/0,this.controls.maxAzimuthAngle=1/0,this.controls.minPolarAngle=Math.PI*.14,this.controls.maxPolarAngle=Math.PI*.65,this.controls.screenSpacePanning=!0,this.controls.panSpeed=.7,this.controls.rotateSpeed=.75,this.controls.mouseButtons={LEFT:Jt.ROTATE,MIDDLE:Jt.DOLLY,RIGHT:Jt.PAN},this.controls.touches={ONE:cn.ROTATE,TWO:cn.DOLLY_PAN};else{let t=this.camGestureMode==="rotate";this.controls.enableRotate=!0,this.controls.enablePan=!0,this.controls.minAzimuthAngle=-1/0,this.controls.maxAzimuthAngle=1/0,this.controls.minPolarAngle=0,this.controls.maxPolarAngle=Math.PI/2,this.controls.screenSpacePanning=!1,this.controls.panSpeed=1.05,this.controls.rotateSpeed=.78,this.controls.mouseButtons={LEFT:t?Jt.ROTATE:Jt.PAN,MIDDLE:Jt.DOLLY,RIGHT:t?Jt.PAN:Jt.ROTATE},this.controls.touches={ONE:t?cn.ROTATE:cn.PAN,TWO:t?cn.DOLLY_PAN:cn.DOLLY_ROTATE}}}_initLighting(){this.hemiLight=new Xo(6591981,727340,.94),this.scene.add(this.hemiLight),this.sunLight=new qi(12244991,1.38),this.sunLight.position.set(12,22,12),this.sunLight.castShadow=!0;let e=this._isTouch?512:1024;this.sunLight.shadow.mapSize.set(e,e),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=65;let t=21;this.sunLight.shadow.camera.left=-t,this.sunLight.shadow.camera.right=t,this.sunLight.shadow.camera.top=t,this.sunLight.shadow.camera.bottom=-t,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight),this.fireLight=new Us(16747556,2.4,9),this.fireLight.position.set(3.4,1.2,-7.2),this.scene.add(this.fireLight);let n=new lt,i=[];for(let r=0;r<180;r++)i.push((Math.random()-.5)*90,8+Math.random()*35,(Math.random()-.5)*90);n.setAttribute("position",new $e(i,3)),this.stars=new Wi(n,new vi({color:14870768,size:.22,transparent:!0,opacity:.75})),this.scene.add(this.stars)}_updateFogRange(){if(!this.scene.fog||!this.camera)return;let e=this.camera.position.length();this.scene.fog.near=e+11,this.scene.fog.far=e+68}applySkyMode(e){let t=e==="day";this.scene.background.setHex(t?8702965:1714762),this.scene.fog.color.setHex(t?13101307:2373724),this._updateFogRange(),this.hemiLight.color.setHex(t?16776171:8038133),this.hemiLight.groundColor.setHex(t?8040602:1516864),this.hemiLight.intensity=t?1.12:.85,this.sunLight.color.setHex(t?16773316:12901631),this.sunLight.intensity=t?1.75:1.3,this.stars&&(this.stars.visible=!t&&this.mode!=="tent")}_updateCameraPose(){let e=window.innerWidth||1280,t=window.innerHeight||800;this._viewportW=e,this._viewportH=t;let n=e/t;if(this.camera.aspect=n,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.mode==="tent"){this.tentCtrl&&this.tentCtrl.resetCamera();return}let i=0,r=0,o=-.5,l=n<1?46:34;this.camera.position.set(i+l*.56,r+l*.68,o+l*.56),this.controls?(this.controls.target.set(i,r,o),this.controls.minDistance=16,this.controls.maxDistance=68,this.controls.update()):this.camera.lookAt(i,r,o),this._updateFogRange()}_buildIslandScene(){this.islandGroup=new we,this.scene.add(this.islandGroup);let e=Q=>1+.11*Math.sin(Q*2+.4)+.08*Math.cos(Q*3-.9)+.05*Math.sin(Q*5+1.2),t=16.5;this._islandScaleFn=e;let n=-2.1,i=t*e(n),r=Math.cos(n)*i,o=Math.sin(n)*i;this.airshipDockMeta={x:r,z:o,ang:n};let l=wi.find(Q=>Q.id==="airship");l&&(l.pos.set(r+Math.cos(n)*3.5,.2,o+Math.sin(n)*3.5),l.labelY=8.8);let h=r-Math.cos(n)*2.2+Math.sin(n)*3.1,a=o-Math.sin(n)*2.2-Math.cos(n)*3.1;this.merchantMeta={x:h,z:a};let c=wi.find(Q=>Q.id==="merchant");c&&c.pos.set(h,0,a);let d=[{x:1.2,z:-11,rx:2.3,rz:2.3},{x:4.1,z:-7.2,rx:2.4,rz:1.6},{x:-2.4,z:-1.8,rx:2.9,rz:2.4},{x:2.4,z:-1.8,rx:2.9,rz:2.4},{x:0,z:5.2,rx:8.4,rz:3.8},{x:6.6,z:5.2,rx:2.4,rz:2.4},{x:h,z:a,rx:2.2,rz:2},{x:r,z:o,rx:2.6,rz:2.2},{x:-10.5,z:-4.5,rx:1.1,rz:1.1},{x:-10.5,z:1.5,rx:1.1,rz:1.1},{x:10.5,z:-3.2,rx:1.1,rz:1.1},{x:10.5,z:1.5,rx:1,rz:1},{x:7.8,z:11.4,rx:1.1,rz:1.1}],u=(Q,xe,De)=>{let ye=De>.86?ht.clamp((1-De)/.14,0,1):1;for(let Me of d){let be=Math.hypot((Q-Me.x)/Me.rx,(xe-Me.z)/Me.rz);be<1.35&&(ye*=ht.clamp((be-.85)/.5,0,1))}return ye},p=48,m=14,g=4,f=[],x=[],y=[],v=[],b=new Te(16777215),M=new Te(16187368),E=new Te(13823446),T=new Te(7049054),A=new Te(2972236),C=new Te,S=(Q,xe,De,ye)=>(f.push(Q,xe,De),x.push(Q/32+.5,De/32+.5),y.push(ye.r,ye.g,ye.b),f.length/3-1),H=(Q,xe,De=Math.hypot(Q,xe)/t)=>{let ye=u(Q,xe,De);return(.24*Math.sin(Q*.48+.5)*Math.cos(xe*.45-.3)+.14*Math.sin((Q+xe)*.65)+.08*Math.cos((Q-xe)*.9))*ye},_=S(0,0,0,b),P=[];for(let Q=1;Q<=m;Q++){P.push(f.length/3);let xe=Q/m;for(let De=0;De<p;De++){let ye=De/p*Math.PI*2,Me=t*xe*e(ye),be=Math.cos(ye)*Me,_t=Math.sin(ye)*Me,ut=H(be,_t,xe);C.copy(b),ut>.02?C.lerp(M,Math.min(1,ut*2.5)):ut<-.02&&C.lerp(E,Math.min(1,-ut*3)),S(be,ut,_t,C)}}for(let Q=0;Q<p;Q++){let xe=(Q+1)%p;v.push(_,P[0]+xe,P[0]+Q)}for(let Q=0;Q<m-1;Q++){let xe=P[Q],De=P[Q+1];for(let ye=0;ye<p;ye++){let Me=(ye+1)%p;v.push(xe+ye,xe+Me,De+Me),v.push(xe+ye,De+Me,De+ye)}}let L=[];for(let Q=0;Q<=g;Q++){L.push(f.length/3);let xe=Q/g,De=ht.lerp(1,.92,xe);for(let ye=0;ye<p;ye++){let Me=ye/p*Math.PI*2,be=t*e(Me)*De,_t=Math.cos(Me)*be,ut=Math.sin(Me)*be,q=.16*Math.sin(Me*5+.7)+.1*Math.cos(Me*9-.4)+.06*Math.sin(Me*13+1.1),Ce=-.82*xe+q*xe;C.copy(b).lerp(T,xe),S(_t,Ce,ut,C)}}for(let Q=0;Q<g;Q++){let xe=L[Q],De=L[Q+1];for(let ye=0;ye<p;ye++){let Me=(ye+1)%p;v.push(xe+ye,De+Me,xe+Me),v.push(xe+ye,De+ye,De+Me)}}let G=new lt;G.setAttribute("position",new $e(f,3)),G.setAttribute("uv",new $e(x,2)),G.setAttribute("color",new $e(y,3)),G.setIndex(v),G.computeVertexNormals();let X=new w(G,ie(16777215,.88,.04,{map:je.grass,vertexColors:!0}));X.receiveShadow=!0,this.islandGroup.add(X);let B=[11187910,10135738,12635096],O=14,k=new et(t+.1,O,48,12),z=k.attributes.position,$=new Float32Array(z.count*3),de=new N,I=new Te(6589538),U=new Te(10137764),j=new Te(12109524),le=new Te(8294307),W=new Te;for(let Q=0;Q<z.count;Q++){de.fromBufferAttribute(z,Q);let xe=Math.hypot(de.x,de.z),De=1-ht.clamp((de.y+O*.5)/O,0,1);if(xe>.15){let ye=Math.atan2(-de.z,de.x),Me=1+(e(ye)-1)*(.25+.75*De),be=Math.atan2(de.z,de.x),_t=1-Math.pow(De,3)*.72,ut=(Math.sin(be*4+de.y*.45)*.58+Math.cos(be*7-de.y*.6)*.28)*_t,q=Math.sin(de.y*1.15+be*2)*.32*Math.sin(De*Math.PI),Ce=Math.max(.42,Me*((xe+ut+q)/xe));de.x*=Ce,de.z*=Ce,z.setXYZ(Q,de.x,de.y,de.z)}De>.88?W.copy(U).lerp(I,(De-.88)/.12):De>.5?W.copy(j).lerp(U,(De-.5)/.38):W.copy(le).lerp(j,De/.5),$[Q*3]=W.r,$[Q*3+1]=W.g,$[Q*3+2]=W.b}k.setAttribute("color",new Ut($,3)),k.computeVertexNormals();let ce=new w(k,ie(16777215,.92,.04,{map:je.rock,vertexColors:!0,emissive:3885662,emissiveIntensity:.28}));ce.rotation.x=Math.PI,ce.position.y=-7.18,ce.castShadow=!0,ce.receiveShadow=!1,this.islandGroup.add(ce);for(let Q=0;Q<3;Q++){let xe=Q/3*Math.PI*2+.5,De=new et(1.25,3.6,12,4),ye=new w(De,ie(B[(Q+1)%3],.92,.04,{map:je.rock}));ye.rotation.x=Math.PI+(Q%2===0?.08:-.08),ye.rotation.z=Q%2===0?-.08:.08,ye.position.set(Math.cos(xe)*1.95,-12.6-Q%2*.35,Math.sin(xe)*1.95),this.islandGroup.add(ye);let Me=new w(new wr(.46+Q%2*.16,1),ie(B[Q%3],.9,.04,{map:je.rock}));Me.scale.set(1.15,.85,1),Me.position.set(Math.cos(xe+.6)*(4.8+Q%2*1.4),-12.8-Q%3*.5,Math.sin(xe+.6)*(4.8+Q%2*1.4)),this.islandGroup.add(Me)}let Y=ie(3003583,.22,.3,{emissive:3003583,emissiveIntensity:.85});for(let Q=0;Q<8;Q++){let xe=Q/8*Math.PI*2+.35,De=new w(new Ht(.9,0),Y);De.scale.set(.62,1.7,.62);let ye=Q%2===0?10.6:7.4,Me=Q%2===0?-4.4:-7.6;De.position.set(Math.cos(xe)*ye,Me,Math.sin(xe)*ye),De.rotation.set(Math.sin(xe)*.45,xe,Math.cos(xe)*.45),this.islandGroup.add(De),this.crystals.push(De)}this.getGrassHeight=H,this.pasturePathStones=[],this.secondPasturePathStones=[],this.secondPasturePathGroup=null,this.swayingFlora=[];let Z=ie(5021279,.86,.02),se=ie(6601332,.86,.02),me=ie(4164178,.9,.02),D=[16707722,16622767,16317180,14202110].map(Q=>ie(Q,.68,.02)),pe=[],ne=[],re=(Q,xe)=>{let De=Math.atan2(xe,Q),ye=Math.hypot(Q,xe);if(ye<.8||ye>15*e(De))return!1;for(let Me of d)if(Math.hypot((Q-Me.x)/(Me.rx+.42),(xe-Me.z)/(Me.rz+.42))<1)return!1;for(let[Me,be]of ne)if(Math.hypot(Q-Me,xe-be)<.98)return!1;for(let[Me,be]of pe)if(Math.hypot(Q-Me,xe-be)<.68)return!1;return!0},ge=new et(.068,.34,4);ge.translate(0,.16,0);let Se=new St(.15,0),Ae=new St(.062,0);for(let Q=0;Q<750&&pe.length<96;Q++){let xe=Math.sin(Q*12.9898+1.7)*43758.5453%1,De=Math.sin(Q*78.233+3.1)*19283.13%1,ye=((xe+1)%1-.5)*32,Me=((De+1)%1-.5)*32;if(!re(ye,Me))continue;pe.push([ye,Me]);let be=new we,_t=H(ye,Me);be.position.set(ye,_t-.025,Me);let ut=.88+Q%4*.16;be.scale.setScalar(ut);let q=new w(Se,me);q.scale.set(1.45,.34,1.35),q.position.y=.02,be.add(q);let Ce=10+Q%4;for(let Oe=0;Oe<Ce;Oe++){let We=Oe/Ce*Math.PI*2+Q*.37+Oe%2*.2,ae=Oe%2===0,rt=new w(ge,Oe%3===0?se:Z),at=ae?.09:.035,gt=ae?.52+Oe%3*.08:.18+Oe%3*.06;rt.position.set(Math.cos(We)*at,0,Math.sin(We)*at),rt.rotation.order="YXZ",rt.rotation.y=-We,rt.rotation.x=gt;let hn=ae?.68+Oe%3*.14:.92+Oe%3*.18;rt.scale.set(1+Oe%2*.25,hn,.72),be.add(rt)}if(Q%3===0){let Oe=D[Q%D.length],We=D[(Q+2)%D.length],ae=4+Q%3;for(let rt=0;rt<ae;rt++){let at=rt/ae*Math.PI*2+Q*.7,gt=.06+rt%2*.08,hn=.17+rt%3*.065,on=new w(ge,Z);on.scale.set(.42,hn/.32,.42),on.position.set(Math.cos(at)*gt,0,Math.sin(at)*gt),on.rotation.z=Math.cos(at)*.12,on.rotation.x=Math.sin(at)*.12;let Lt=new w(Ae,rt%3===0?We:Oe),It=.75+rt%3*.22;Lt.scale.set(It*1.15,It*.62,It*1.15),Lt.position.set(Math.cos(at)*(gt+.015),hn,Math.sin(at)*(gt+.015)),be.add(on,Lt)}}this.islandGroup.add(be),this.swayingFlora.push({group:be,phase:ye*.45+Me*.35+Q*.2,amp:.075+Q%3*.02})}this.pineTrees=[],[[-10.5,-4.5,.95],[-10.5,1.5,.88],[10.5,-3.2,.88],[10.5,1.5,.72],[7.8,11.4,.84]].forEach(([Q,xe,De],ye)=>{let Me=this._makePineTree();Me.position.set(Q,0,xe),Me.scale.setScalar(De);let be=new w(new te(1,1,2.8,8),new Pt({visible:!1}));be.position.y=1.4,Me.add(be),this.islandGroup.add(Me),this.pineTrees.push({id:`tree_${ye}`,label:`\u{1F332} \u677E\u6A39 #${ye+1}`,group:Me,hitMesh:be,defaultPos:{x:Q,z:xe,rot:0}})}),[[-4.8,-1.9,8.7,-.35],[3,-2.05,8.6,.3],[4.5,-2.35,7.6,.55]].forEach(([Q,xe,De,ye],Me)=>{let be=new w(new Ht(.52,0),Y);be.scale.set(.62,1.7,.62),be.position.set(Q,xe,De),be.rotation.set(.35,ye,(Me%2===0?1:-1)*.25),this.islandGroup.add(be),this.crystals.push(be)});let Xe=ie(16775920,.95),Ne=ie(14675196,.95);for(let Q=0;Q<22;Q++){let xe=new we,De=4+Q%2;for(let be=0;be<De;be++){let _t=new w(new St(1.35+be%3*.42,1),be===0?Ne:Xe);_t.position.set((be-De*.5)*1.15,be%2*.32-(be===0?.35:0),(be*37%3-1)*.55),_t.scale.set(1.45,.62,1.15),xe.add(_t)}let ye=Q/22*Math.PI*2,Me=15.2+Q%4*5.2;xe.position.set(Math.cos(ye)*Me,-3.2-Q%3*1.35,Math.sin(ye)*Me),xe.userData={angle:ye,dist:Me,speed:.015+Q%3*.008},this.scene.add(xe),this.clouds.push(xe)}this.zoneHitMeshes=[],(this.pineTrees||[]).forEach(Q=>{this._registerHit(Q.hitMesh,null,{buildId:Q.id})}),this._buildTentZone(),this._buildFarmZone(),this._buildForestZone(),this._buildCampfireZone(),this._buildAnimalZone(),this._buildMerchantZone(),this._buildAirshipDockZone(),this._buildDistantIslands(),this.applyCampLayout(),this._buildFestivalScenery()}_buildDistantIslands(){this.distantIslands=[],this.distantSpinners=[];let e=(H,_,P,L=3.2,G=3.8,X=.5)=>{let B=new we,O=oe=>1+.13*Math.sin(oe*2+X)+.09*Math.cos(oe*3-X*1.4)+.05*Math.sin(oe*5+X*.7),k=new te(L,L*1.05,.42,24,2),z=k.attributes.position,$=new N;for(let oe=0;oe<z.count;oe++){if($.fromBufferAttribute(z,oe),Math.hypot($.x,$.z)>.2){let D=O(Math.atan2($.z,$.x));$.x*=D,$.z*=D}z.setXYZ(oe,$.x,$.y,$.z)}k.computeVertexNormals();let de=new w(k,ie(H,.88,.04,{map:je.grass}));de.position.y=-.2,B.add(de);let I=new et(L*.98,G,24,6),U=I.attributes.position,j=new Float32Array(U.count*3),le=new N,W=new Te(_).lerp(new Te(11583183),.35),ce=new Te(_).lerp(new Te(8096670),.35),Y=new Te;for(let oe=0;oe<U.count;oe++){le.fromBufferAttribute(U,oe);let D=Math.atan2(le.z,le.x),pe=ht.clamp((le.y+G*.5)/G,0,1),ne=1+Math.sin(D*4+pe*3.5+X)*.09*(1-pe*.4),re=O(D);le.x*=re*ne,le.z*=re*ne,U.setXYZ(oe,le.x,le.y,le.z),Y.copy(ce).lerp(W,pe),j[oe*3]=Y.r,j[oe*3+1]=Y.g,j[oe*3+2]=Y.b}I.setAttribute("color",new Ut(j,3)),I.computeVertexNormals();let Z=new w(I,ie(16777215,.92,.04,{map:je.rock,vertexColors:!0,emissive:3885662,emissiveIntensity:.28}));Z.rotation.x=Math.PI,Z.position.y=-.38-G*.5,B.add(Z);let se=ie(P,.22,.25,{emissive:P,emissiveIntensity:1.05});for(let oe=0;oe<3;oe++){let D=oe/3*Math.PI*2+X,pe=new w(new Ht(.32,0),se);pe.scale.set(.58,1.55,.58),pe.rotation.z=oe%2===0?.25:-.25,pe.position.set(Math.cos(D)*L*.65,-1.35-oe%2*.35,Math.sin(D)*L*.65),B.add(pe)}let me=ie(_,.92,.04,{map:je.rock});for(let oe=0;oe<3;oe++){let D=oe/3*Math.PI*2+X+.9,pe=new w(new St(.28+oe%2*.12,0),me);pe.scale.set(1.1,.75,.95),pe.position.set(Math.cos(D)*(L+.85),-.9-oe*.45,Math.sin(D)*(L+.85)),B.add(pe)}return B},t=e(3436620,4674921,3003583,3.2,3.8,.4),n=new w(new V(1.75,.12,1.45),ie(9263922,.88,.04,{map:je.wood}));n.position.set(-.55,.06,-.25);let i=new w(new V(1.35,.88,1.05),ie(10186051,.85,.04,{map:je.wood}));i.position.set(-.55,.52,-.25);let r=new w(new et(1.12,.78,4),ie(3359061,.82));r.rotation.y=Math.PI/4,r.position.set(-.55,1.32,-.25);let o=ie(16707722,.2,.1,{emissive:16498468,emissiveIntensity:1.3}),l=new w(new V(.32,.3,.06),o);l.position.set(-.55,.56,.28),t.add(n,i,r,l);let h=this._makePineTree();h.scale.setScalar(.46),h.position.set(-1.65,0,.85);let a=this._makePineTree();a.scale.setScalar(.36),a.position.set(.35,0,-1.35),t.add(h,a);let c=new we;c.position.set(1.05,0,.55);let d=new w(new Ht(.34,0),ie(3718648,.2,.25,{emissive:3003583,emissiveIntensity:1.35}));d.position.y=.82;let u=new w(new Bt(.56,.035,6,18),ie(3003583,.2,.3,{emissive:3003583,emissiveIntensity:.9}));u.rotation.x=Math.PI/2,u.position.y=.82,c.add(d,u),this.distantSpinners.push({mesh:d,speed:.9});for(let H=0;H<5;H++){let _=H/5*Math.PI*2,P=new w(new V(.16,.48+H%2*.16,.16),ie(6583435,.9));P.position.set(Math.cos(_)*.85,.24,Math.sin(_)*.85),P.rotation.y=-_,c.add(P)}t.add(c),t.position.set(6.2,2.2,-34),t.userData={baseY:2.2,phase:.3},this.islandGroup.add(t),this.distantIslands.push(t);let p=e(5781052,3879738,16347926,3.4,4.1,1.8),m=ie(4674921,.88,.05),g=new w(new V(3.2,.18,1.9),m);g.position.set(0,.09,0);let f=new w(new V(2.6,.16,1.35),m);f.position.set(0,.26,0),p.add(g,f);let x=ie(12131356,.6,.18),y=ie(16498468,.28,.65,{emissive:14251782,emissiveIntensity:.65});for(let H of[-.95,.95]){let _=new w(new te(.34,.38,.26,8),m);_.position.set(H,.45,0);let P=new w(new te(.21,.26,2.25,10),x);P.position.set(H,1.55,0);let L=new w(new Ht(.28,0),y);L.position.set(H,2.82,0);let G=new w(new Re(.14,8,8),ie(16707722,.2,.1,{emissive:16347926,emissiveIntensity:1.4}));G.position.set(H*.65,1.82,.22),p.add(_,P,L,G)}let v=new w(new V(2.55,.2,.38),x);v.position.set(0,2.15,0);let b=new w(new V(2.95,.22,.48),y);b.position.set(0,2.52,0);let M=new w(new Ht(.28,1),y);M.position.set(0,1.48,0),this.distantSpinners.push({mesh:M,speed:1.1}),p.add(v,b,M),p.position.set(11.8,0,-24),p.rotation.y=-.35,p.userData={baseY:0,phase:1.9},this.islandGroup.add(p),this.distantIslands.push(p);let E=e(3029838,2568255,11032055,3.6,4.5,3.1),T=ie(4148320,.88,.08),A=ie(12616956,.2,.2,{emissive:11032055,emissiveIntensity:1.3});for(let H=0;H<4;H++){let _=H/4*Math.PI*2+.35,P=Math.cos(_)*1.45,L=Math.sin(_)*1.45,G=1.7+H%2*.45,X=new w(new te(.12,.28,G,4),T);X.position.set(P,G*.5,L),X.rotation.y=_+Math.PI/4,X.rotation.z=H%2===0?.06:-.06;let B=new w(new V(.32,.1,.32),A);B.position.set(P,G*.58,L),B.rotation.y=_,E.add(X,B)}let C=new w(new Bt(.75,.06,8,22),ie(11032055,.2,.25,{emissive:12616956,emissiveIntensity:1.3}));C.position.set(0,1.15,0),this.distantSpinners.push({mesh:C,speed:.7}),E.add(C);let S=ie(13358561,.95,0,{transparent:!0,opacity:.24,depthWrite:!1});for(let H=0;H<6;H++){let _=H/6*Math.PI*2,P=new w(new St(1.1,1),S);P.scale.set(1.85,.32,1.45),P.position.set(Math.cos(_)*2.25,.1+H%2*.22,Math.sin(_)*2.25),E.add(P)}E.position.set(13.5,2.6,-46),E.userData={baseY:2.6,phase:3.4},this.islandGroup.add(E),this.distantIslands.push(E)}_makePineTree(){let e=this.activeFestival?this.activeFestival.id:null,t=new we,n=ie(8144936,.92,.04,{map:je.bark});for(let b=0;b<4;b++){let M=b/4*Math.PI*2+.25,E=new w(new te(.05,.11,.34,7),n);E.position.set(Math.cos(M)*.15,.09,Math.sin(M)*.15),E.rotation.z=-Math.cos(M)*.65,E.rotation.x=Math.sin(M)*.65,t.add(E)}let i=new w(new te(.035,.22,2.48,10),n);i.position.y=1.24,i.castShadow=!0,i.receiveShadow=!0,t.add(i);let r=[],o=new N(0,1,0);[{y:.84,count:6,len:.92,droop:-.14,r:.042},{y:1.2,count:6,len:.76,droop:-.06,r:.036},{y:1.54,count:5,len:.58,droop:.06,r:.03},{y:1.86,count:5,len:.42,droop:.16,r:.025},{y:2.16,count:4,len:.26,droop:.28,r:.02}].forEach((b,M)=>{for(let E=0;E<b.count;E++){let T=E/b.count*Math.PI*2+M*.52,A=new N(Math.cos(T),b.droop,Math.sin(T)).normalize(),C=new N(0,b.y,0),S=C.clone().addScaledVector(A,b.len),H=new w(new te(b.r*.45,b.r,b.len,6),n);H.position.copy(C).lerp(S,.5),H.quaternion.setFromUnitVectors(o,A),H.castShadow=!0,t.add(H),r.push({pos:C.clone().lerp(S,.55),tier:M}),r.push({pos:S,tier:M})}}),r.push({pos:new N(0,2.44,0),tier:4});let h=[],a=211,c=()=>(a=a*16807%2147483647,(a-1)/2147483646);r.forEach(({pos:b,tier:M})=>{let E=M>=4?10:7;for(let T=0;T<E;T++){let A=c()*Math.PI*2,C=.04+c()*(.24-M*.025),S=(c()-.45)*.14,H=.085+c()*.065;h.push({x:b.x+Math.cos(A)*C,y:b.y+S,z:b.z+Math.sin(A)*C,sc:H,rx:(c()-.5)*.8,ry:c()*Math.PI*2,rz:(c()-.5)*.8})}});let d=new et(.85,1.9,5),u=ie(16777215,.84,.03),p=new vn(d,u,h.length);p.castShadow=!0,p.receiveShadow=!0;let m=new vt,g=new Te(e==="halloween"?3874130:e==="christmas"?1458734:1786674),f=new Te(e==="halloween"?10105874:e==="christmas"?2254918:2976335),x=new Te(e==="halloween"?15357964:e==="christmas"?3837795:5420936),y=new Te(15857145),v=new Te;if(h.forEach((b,M)=>{m.position.set(b.x,b.y,b.z),m.rotation.set(b.rx,b.ry,b.rz),m.scale.set(b.sc*1.2,b.sc*.9,b.sc*1.2),m.updateMatrix(),p.setMatrixAt(M,m.matrix);let E=ht.clamp((b.y-.72)/1.8,0,1);E<.5?v.lerpColors(g,f,E*2):v.lerpColors(f,x,(E-.5)*2),e==="christmas"&&E>.68&&v.lerp(y,(E-.68)/.32*.72),p.setColorAt(M,v)}),p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),t.add(p),e==="christmas"){let b=h.filter((A,C)=>{let S=ht.clamp((h[C].y-.72)/1.8,0,1);return S>.36&&(C%3===0||S>.75)});if(b.length){let A=new Re(1,7,5),C=ie(16317180,.88,.02),S=new vn(A,C,b.length);S.receiveShadow=!0,b.forEach((H,_)=>{m.position.set(H.x,H.y+H.sc*.28,H.z),m.rotation.set(H.rx*.35,H.ry,H.rz*.35),m.scale.set(H.sc*1.18,H.sc*.28,H.sc*1.18),m.updateMatrix(),S.setMatrixAt(_,m.matrix)}),S.instanceMatrix.needsUpdate=!0,t.add(S)}let M=new Rt({color:16638023,emissive:16096779,emissiveIntensity:.9,roughness:.25,metalness:.5}),E=new w(new Ht(.22,0),M);E.position.y=2.66,E.scale.set(1,1.2,.5),t.add(E);let T=[15680580,16498468,3718648,16020150];for(let A=0;A<8;A++){let C=.22+A/7*.56,S=A*2.35,H=1.05-C*.75,_=.88+C*1.35,P=T[A%T.length],L=new w(new Re(.09,8,8),new Rt({color:P,emissive:P,emissiveIntensity:.55,roughness:.22,metalness:.35}));L.position.set(Math.cos(S)*H,_,Math.sin(S)*H),t.add(L)}}else if(e==="lunar_new_year"){let b=new Rt({color:14427686,emissive:15680580,emissiveIntensity:.7,roughness:.35});for(let M=0;M<4;M++){let E=.28+M%2*.22,T=M*(Math.PI*.5)+.4,A=1-E*.65,C=.92+E*1.2,S=new w(new Re(.11,8,8),b);S.scale.set(1,1.25,1),S.position.set(Math.cos(T)*A,C,Math.sin(T)*A),t.add(S)}}return t}_makeOakTree(){let e=new we,t=ie(7028257,.92,.04,{map:je.bark});for(let E=0;E<4;E++){let T=E/4*Math.PI*2+.3,A=new w(new te(.1,.17,.44,7),t);A.position.set(Math.cos(T)*.2,.13,Math.sin(T)*.2),A.rotation.z=-Math.cos(T)*.58,A.rotation.x=Math.sin(T)*.58,A.castShadow=!0,e.add(A)}let n=new w(new te(.2,.32,1.15,10),t);n.position.y=.58,n.castShadow=!0,n.receiveShadow=!0,e.add(n);let i=[],r=new N(0,1.08,0),o=new N(0,1,0);[{dir:new N(-.98,.62,.3),len:.96,r:.095},{dir:new N(.96,.66,-.26),len:.98,r:.095},{dir:new N(.22,.68,.95),len:.92,r:.09},{dir:new N(-.26,.7,-.94),len:.92,r:.09},{dir:new N(.04,1,.04),len:.78,r:.085}].forEach((E,T)=>{let A=E.dir.clone().normalize(),C=r.clone().addScaledVector(A,E.len),S=new w(new te(E.r*.55,E.r,E.len,7),t);S.position.copy(r).lerp(C,.5),S.quaternion.setFromUnitVectors(o,A),S.castShadow=!0,e.add(S),i.push(C);for(let H=0;H<3;H++){let _=r.clone().lerp(C,.52+H*.22),P=T*2.1+H*2.09,L=new N(A.x*.72+Math.cos(P)*.55,.24+(H===1?.34:.1),A.z*.72+Math.sin(P)*.55).normalize(),G=.4+H%2*.12,X=_.clone().addScaledVector(L,G),B=new w(new te(.02,.042,G,6),t);B.position.copy(_).lerp(X,.5),B.quaternion.setFromUnitVectors(o,L),B.castShadow=!0,e.add(B),i.push(X),i.push(_.clone().lerp(X,.55))}});let h=[],a=313,c=()=>(a=a*16807%2147483647,(a-1)/2147483646);i.forEach(E=>{for(let T=0;T<14;T++){let A=c()*Math.PI*2,C=.05+Math.pow(c(),.75)*.34,S=(c()-.38)*.24,H=.08+c()*.07;h.push({x:E.x+Math.cos(A)*C,y:E.y+S,z:E.z+Math.sin(A)*C,sc:H,rx:c()*Math.PI,ry:c()*Math.PI})}});let d=new St(1,0),u=ie(16777215,.84,.03),p=new vn(d,u,h.length);p.castShadow=!0,p.receiveShadow=!0;let m=new vt,g=new Te(2381874),f=new Te(4165454),x=new Te(7652968),y=new Te,v=this.activeFestival?this.activeFestival.id:null,b=new Te(15857145),M=[];if(h.forEach((E,T)=>{m.position.set(E.x,E.y,E.z),m.rotation.set(E.rx,E.ry,0),m.scale.set(E.sc*1.2,E.sc*.85,E.sc*1.2),m.updateMatrix(),p.setMatrixAt(T,m.matrix);let A=ht.clamp((E.y-1.15)/1.1,0,1),C=ht.clamp(Math.hypot(E.x,E.z)/1.4,0,1),S=ht.clamp(A*.65+C*.35,0,1);S<.5?y.lerpColors(g,f,S*2):y.lerpColors(f,x,(S-.5)*2),v==="christmas"&&A>.52&&(y.lerp(b,(A-.52)/.48*.58),(T%3===0||A>.82)&&M.push(E)),p.setColorAt(T,y)}),p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),e.add(p),v==="christmas"&&M.length){let E=new Re(1,7,5),T=ie(16317180,.88,.02),A=new vn(E,T,M.length);A.receiveShadow=!0,M.forEach((C,S)=>{m.position.set(C.x,C.y+C.sc*.32,C.z),m.rotation.set(C.rx*.25,C.ry,0),m.scale.set(C.sc*1.16,C.sc*.24,C.sc*1.16),m.updateMatrix(),A.setMatrixAt(S,m.matrix)}),A.instanceMatrix.needsUpdate=!0,e.add(A)}return e}_makeSakuraTree(){let e=new we,t=ie(4138018,.9,.05,{map:je.bark});for(let S=0;S<4;S++){let H=S/4*Math.PI*2+.4,_=new w(new te(.06,.12,.36,7),t);_.position.set(Math.cos(H)*.16,.1,Math.sin(H)*.16),_.rotation.z=-Math.cos(H)*.65,_.rotation.x=Math.sin(H)*.65,e.add(_)}let n=new w(new te(.14,.23,.78,10),t);n.position.set(-.04,.38,0),n.rotation.z=-.14,n.castShadow=!0;let i=new w(new te(.1,.14,.72,10),t);i.position.set(.06,.98,.03),i.rotation.z=.2,i.rotation.x=.06,i.castShadow=!0,e.add(n,i);let r=[],o=[{dir:new N(-.95,.58,.36),len:1.08,r:.075},{dir:new N(1.02,.65,-.26),len:1.12,r:.075},{dir:new N(.24,.68,.96),len:1.02,r:.07},{dir:new N(-.3,.72,-.92),len:1.02,r:.07},{dir:new N(.08,.98,.08),len:.78,r:.065}],l=new N(.12,1.24,.05),h=new N(0,1,0);o.forEach((S,H)=>{let _=S.dir.clone().normalize(),P=l.clone().addScaledVector(_,S.len),L=l.clone().lerp(P,.5),G=new w(new te(S.r*.55,S.r,S.len,7),t);G.position.copy(L),G.quaternion.setFromUnitVectors(h,_),G.castShadow=!0,e.add(G),r.push(P);for(let X=0;X<3;X++){let B=l.clone().lerp(P,.55+X*.2),O=H*2.1+X*2.09,k=new N(_.x*.7+Math.cos(O)*.55,.25+(X===1?.32:.08),_.z*.7+Math.sin(O)*.55).normalize(),z=.42+X%2*.14,$=B.clone().addScaledVector(k,z),de=new w(new te(.014,.032,z,6),t);de.position.copy(B).lerp($,.5),de.quaternion.setFromUnitVectors(h,k),de.castShadow=!0,e.add(de),r.push($),r.push(B.clone().lerp($,.55))}});let a=[],c=137,d=()=>(c=c*16807%2147483647,(c-1)/2147483646);r.forEach(S=>{for(let _=0;_<14;_++){let P=d()*Math.PI*2,L=.06+Math.pow(d(),.75)*.34,G=(d()-.38)*.24,X=S.x+Math.cos(P)*L,B=S.y+G,O=S.z+Math.sin(P)*L,k=.075+d()*.075;a.push({x:X,y:B,z:O,sc:k,rx:d()*Math.PI,ry:d()*Math.PI})}});for(let S=0;S<6;S++){let H=r[S*3]||r[0];for(let _=1;_<=4;_++)a.push({x:H.x*1.06+(d()-.5)*.08,y:H.y-_*.11,z:H.z*1.06+(d()-.5)*.08,sc:.085-_*.01,rx:d()*Math.PI,ry:d()*Math.PI})}let u=new St(1,0),p=ie(16777215,.72,.02),m=new vn(u,p,a.length);m.castShadow=!0,m.receiveShadow=!0;let g=new vt,f=new Te(16020150),x=new Te(16361684),y=new Te(16773623),v=new Te,b=this.activeFestival?this.activeFestival.id:null,M=new Te(16775930),E=[];if(a.forEach((S,H)=>{g.position.set(S.x,S.y,S.z),g.rotation.set(S.rx,S.ry,0),g.scale.set(S.sc*1.25,S.sc*.78,S.sc*1.25),g.updateMatrix(),m.setMatrixAt(H,g.matrix);let _=ht.clamp((S.y-1.25)/1.05,0,1),P=ht.clamp(Math.hypot(S.x,S.z)/1.45,0,1),L=ht.clamp(_*.65+P*.35,0,1);L<.5?v.lerpColors(f,x,L*2):v.lerpColors(x,y,(L-.5)*2),b==="christmas"&&_>.58&&(v.lerp(M,(_-.58)/.42*.55),(H%3===0||_>.84)&&E.push(S)),m.setColorAt(H,v)}),m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0),e.add(m),b==="christmas"&&E.length){let S=new Re(1,7,5),H=ie(16317180,.88,.02),_=new vn(S,H,E.length);_.receiveShadow=!0,E.forEach((P,L)=>{g.position.set(P.x,P.y+P.sc*.26,P.z),g.rotation.set(P.rx*.25,P.ry,0),g.scale.set(P.sc*1.12,P.sc*.22,P.sc*1.12),g.updateMatrix(),_.setMatrixAt(L,g.matrix)}),_.instanceMatrix.needsUpdate=!0,e.add(_)}let T=new Is(.065,6);T.rotateX(-Math.PI/2);let A=ie(16502760,.72,.02),C=ie(16773623,.72,.02);return[[-.55,.03,.45],[.62,.03,.38],[-.38,.03,-.58],[.44,.03,-.52],[.12,.03,.74],[-.78,.03,-.14],[.82,.03,-.08],[-.18,.03,.52]].forEach(([S,H,_],P)=>{let L=new w(T,P%2===0?A:C);L.position.set(S,H,_),e.add(L)}),e}_makeTreeById(e){return e==="oak"?this._makeOakTree():e==="sakura"?this._makeSakuraTree():this._makePineTree()}_buildFestivalScenery(){if(!this.activeFestival)return;this.festivalPoints&&(this.scene.remove(this.festivalPoints),this.festivalPoints.geometry&&this.festivalPoints.geometry.dispose(),this.festivalPoints.material&&this.festivalPoints.material.dispose(),this.festivalPoints=null);let e=this.activeFestival.id,t=new we;this.festivalGroup=t,this.islandGroup.add(t);let n=this.getBuildSpecs(),i=this.airshipDockMeta||{x:-7.1,z:-12.1},r=[...this.getBuildLayoutOccupiedPads(),{x:i.x,z:i.z,rx:2.9,rz:2.5}],o=(a,c)=>{if(Math.hypot(a,c)>13)return!1;for(let d of r)if(Math.hypot((a-d.x)/d.rx,(c-d.z)/d.rz)<.92)return!1;return!0},l=(a,c,d,u,p=0)=>{if(!a||!a.group||!a.visible())return!1;let m=a.group.rotation.y||0,g=a.group.position.x+c*Math.cos(m)+d*Math.sin(m),f=a.group.position.z-c*Math.sin(m)+d*Math.cos(m),x=Math.atan2(f,g),y=this._islandScaleFn?this._islandScaleFn(x):1;if(Math.hypot(g,f)>13.6*y)return!1;let v=this.getGrassHeight?this.getGrassHeight(g,f):0;return u.position.set(g,v,f),u.rotation.y=m+p,t.add(u),!0},h=(a,c,d,u=0)=>{if(!o(a,c))return!1;let p=this.getGrassHeight?this.getGrassHeight(a,c):0;return d.position.set(a,p,c),d.rotation.y=u,t.add(d),!0};if(e==="christmas"){let c=new Float32Array(720),d=new Float32Array(240);for(let _=0;_<240;_++)c[_*3]=(Math.random()-.5)*32,c[_*3+1]=-2+Math.random()*18,c[_*3+2]=-18+Math.random()*30,d[_]=1.1+Math.random()*1.4;let u=new lt;u.setAttribute("position",new Ut(c,3));let p=new vi({color:16777215,size:.28,transparent:!0,opacity:.9,depthWrite:!1});this.festivalPoints=new Wi(u,p),this.festivalPoints.userData={mode:"fall",speeds:d,count:240},this.scene.add(this.festivalPoints);let m=(_=1)=>{let P=new we,L=ie(16317180,.85,.02),G=ie(988970,.6),X=ie(14427686,.65),B=ie(6044193,.9),O=new w(new Re(.42,14,12),L);O.position.y=.34,O.castShadow=!0;let k=new w(new Re(.32,14,12),L);k.position.y=.8,k.castShadow=!0;let z=new w(new Re(.24,14,12),L);z.position.y=1.22,z.castShadow=!0,[-.08,.08].forEach(Y=>{let Z=new w(new Re(.028,6,6),G);Z.position.set(Y,1.26,.21),P.add(Z)}),[.9,.78,.66].forEach(Y=>{let Z=new w(new Re(.03,6,6),G);Z.position.set(0,Y,.3),P.add(Z)});let $=new w(new et(.042,.2,8),ie(16347926,.55));$.rotation.x=Math.PI*.5,$.position.set(0,1.21,.28);let de=new w(new Bt(.21,.055,8,16),X);de.rotation.x=Math.PI*.5,de.position.y=1.03;let I=new w(new V(.08,.26,.04),X);I.position.set(.11,.9,.22),I.rotation.z=-.18;let U=new w(new V(.07,.2,.04),X);U.position.set(.17,.92,.19),U.rotation.z=-.32,[-1,1].forEach(Y=>{let Z=new w(new te(.02,.028,.44,6),B);Z.position.set(Y*.4,.88,.04),Z.rotation.z=Y*.95;let se=new w(new te(.01,.014,.14,5),B);se.position.set(Y*.56,.98,.04),se.rotation.z=Y*.35,P.add(Z,se)});let j=new w(new te(.26,.26,.035,14),G);j.position.y=1.42;let le=new w(new te(.17,.19,.26,14),G);le.position.y=1.56;let W=new w(new te(.192,.196,.055,14),X);W.position.y=1.46;let ce=new w(new Re(.035,6,6),X);return ce.position.set(.17,1.47,.12),P.add(O,k,z,$,de,I,U,j,le,W,ce),P.scale.setScalar(_),P},g=()=>{let _=new we,P=ie(7028257,.88),L=new w(new te(.04,.055,1.05,8),P);L.position.y=.52,L.castShadow=!0,_.add(L);let G=.96,X=72,B=new et(.06,.17,5),O=ie(16777215,.78,.03),k=new vn(B,O,X),z=new vt,$=new Te(1332013),de=new Te(2278750),I=new Te;for(let j=0;j<X;j++){let le=j/X*Math.PI*2,W=.28+j%3*.035;z.position.set(Math.cos(le)*W,G+Math.sin(le)*W,j%2===0?.04:.07),z.rotation.set((j%3-1)*.25,0,le-Math.PI*.35),z.scale.set(1,1,.55),z.updateMatrix(),k.setMatrixAt(j,z.matrix),I.lerpColors($,de,j%5/4),k.setColorAt(j,I)}k.instanceMatrix.needsUpdate=!0,k.instanceColor&&(k.instanceColor.needsUpdate=!0),_.add(k);let U=ie(15680580,.35,.15);for(let j=0;j<10;j++){let le=j/10*Math.PI*2,W=new w(new Re(.032,8,8),U);W.position.set(Math.cos(le)*.3,G+Math.sin(le)*.3,.09),_.add(W)}return[-.09,.09].forEach(j=>{let le=new w(new Bt(.075,.024,6,12),U);le.position.set(j,G+.32,.09),le.rotation.z=j<0?.35:-.35,_.add(le)}),_},f=(_,P,L)=>{let G=new we,X=new w(new V(_,_*.84,_),ie(P,.45,.12));X.position.y=_*.42,X.castShadow=!0;let B=new w(new V(_*1.06,_*.16,_*1.06),ie(P,.42,.12));B.position.y=_*.82;let O=ie(L,.32,.3),k=new w(new V(_*1.08,_*.92,_*.16),O);k.position.y=_*.46;let z=new w(new V(_*.16,_*.92,_*1.08),O);return z.position.y=_*.46,[-.08,.08].forEach($=>{let de=new w(new Bt(_*.16,_*.045,6,10),O);de.position.set($*_*2.2,_*.98,0),de.rotation.y=Math.PI*.25,G.add(de)}),G.add(X,B,k,z),G},x=()=>{let _=new we,P=ie(16777215,.45),L=ie(15680580,.45),G=new w(new te(.055,.08,1.48,10),P);G.position.y=.74,G.castShadow=!0,[.35,.75,1.15].forEach(O=>{let k=new w(new te(.062,.064,.18,10),L);k.position.y=O,_.add(k)});let X=new w(new Bt(.18,.045,8,14,Math.PI),L);X.position.set(.18,1.48,0);let B=new w(new te(.11,.09,.22,6),new Rt({color:16707722,emissive:16498468,emissiveIntensity:1.1,roughness:.22}));return B.position.set(.36,1.36,0),_.add(G,X,B),_};l(n.tent,-1.9,1.6,m(.95),.25),l(n.tent,1.9,1.6,g(),-.2),l(n.tent,1.4,1.9,f(.42,15680580,16638023),.35),l(n.tent,1.95,2.05,f(.3,2450411,16317180),-.4),l(n.merchant,-1.8,1.5,x(),.3),l(n.merchant,1.7,1.4,f(.38,1096065,16707722),.2),l(n.campfire,-1.7,1.3,m(.85),.4),l(n.farm1,-2.5,-2,x(),0),l(n.pasture1,2.7,2.1,x(),Math.PI),l(n.forest,-2.4,2.1,g(),.2),h(-1.3,-1.4,m(.95),.35),h(5.4,2.3,x(),-.5);let y=ie(16317180,.86,.02),v=(_,P,L,G,X,B,O,k=0,z=0,$=0)=>{let de=new w(new V(P,L,G),y);return de.position.set(X,B,O),de.rotation.set(k,z,$),de.castShadow=!0,de.receiveShadow=!0,_.add(de),de},b=(_,P,L,G,X,B,O=Math.PI/2,k=0,z=0)=>{let $=new w(new te(P,P,L,10),y);return $.position.set(G,X,B),$.rotation.set(O,k,z),$.castShadow=!0,$.receiveShadow=!0,_.add($),$},M=(_,P,L,G,X)=>{let B=new w(new Re(P,8,6,0,Math.PI*2,0,Math.PI*.58),y);B.scale.set(1.06,.72,1.06),B.position.set(L,G,X),B.receiveShadow=!0,_.add(B)};this._attachedSnowHolders=this._attachedSnowHolders||[];let E=(_,P)=>{!_||!_.group||!_.visible()||(_.group.add(P),this._attachedSnowHolders.push(P))};if(n.tent&&n.tent.group&&n.tent.visible()){let _=new we,P=this.store?.getTentLevel?.()||1;if(P===1)v(_,1.48,.13,2.88,-.5,1.54,0,0,0,.72),v(_,1.48,.13,2.88,.5,1.54,0,0,0,-.72),b(_,.11,2.9,0,2.02,0),b(_,.065,2.88,-1.03,1.04,0),b(_,.065,2.88,1.03,1.04,0);else if(P===2)v(_,1.72,.14,3.36,-.62,1.76,.12,0,0,.66),v(_,1.72,.14,3.36,.62,1.76,.12,0,0,-.66),b(_,.12,3.38,0,2.26,.12),b(_,.07,3.36,-1.28,1.24,.12),b(_,.07,3.36,1.28,1.24,.12);else if(P===3){v(_,2.08,.17,3.36,-.85,2.48,0,0,0,.56),v(_,2.08,.17,3.36,.85,2.48,0,0,0,-.56),b(_,.145,3.38,0,2.98,0),b(_,.085,3.36,-1.72,1.94,0),b(_,.085,3.36,1.72,1.94,0);let L=new w(new Bt(.16,.06,7,12),y);L.rotation.x=Math.PI/2,L.position.set(.7,3.12,-.8),_.add(L)}else{v(_,2.58,.19,3.72,-1.05,3.36,-.1,0,0,.65),v(_,2.58,.19,3.72,1.05,3.36,-.1,0,0,-.65),b(_,.165,3.74,0,4.08,-.1),b(_,.095,3.72,-2.06,2.6,-.1),b(_,.095,3.72,2.06,2.6,-.1),v(_,1.56,.11,.88,0,1.96,1.76,.25,0,0),b(_,.06,1.56,0,1.85,2.18,0,0,Math.PI/2);let L=new w(new Bt(.2,.065,7,12),y);L.rotation.x=Math.PI/2,L.position.set(.9,4.3,-1),_.add(L)}E(n.tent,_)}if(n.merchant&&n.merchant.group&&n.merchant.visible()){let _=new we;v(_,2.3,.075,1.26,0,1.98,-.25,.2,0,0),b(_,.042,2.3,0,1.87,.36,0,0,Math.PI/2);for(let[P,L]of[[-1.2,-1],[1.2,-1],[-1.2,1.4],[1.2,1.4]])M(_,.105,P,.555,L);E(n.merchant,_)}let T=(_,P)=>{if(!P||!_||!_.group||!_.visible())return;let L=new we,G=1.62,X=2.28,B=2.36,O=1.86,k=Math.hypot(O,X-G),z=Math.atan2(X-G,O);for(let $ of[-1,1])v(L,B*1.98,.06,k*.96,0,(G+X)*.5+.04,$*O*.5,-$*z,0,0);b(L,.06,B*2.02,0,X+.05,0,0,0,Math.PI/2),E(_,L)};T(n.farm1,!!this.store?.hasGreenhouse?.()),T(n.farm2,!!this.store?.hasGreenhouse2?.());let A=(_,P,L,G)=>{if(!_||!_.group||!_.visible())return;let X=new we,B=!1;if(L&&P){let O=P.position.x||0,k=P.position.z||0;v(X,1.72,.075,1.52,O,1.5,k,0,0,-.14),B=!0}if(G){let O=new w(new et(1.06,.22,4),y);O.position.set(-1.05,1.78,-.85),O.rotation.y=Math.PI/4,X.add(O),B=!0}B&&E(_,X)},C=this.store?.hasUpgrade?.("pen_9")?2:this.store?.hasUpgrade?.("pen_6")?1:0;if(A(n.pasture1,this.pastureShelterGroup,C>=1,!!this.store?.hasNursery?.()),A(n.pasture2,this.secondPastureShelterGroup,C>=1,!!this.store?.hasNursery2?.()),n.forest&&n.forest.group&&n.forest.visible()){let _=new we;for(let[P,L]of[[-1.95,-1.95],[1.95,-1.95],[-1.95,1.95],[1.95,1.95]])v(_,.16,.045,.16,P,.665,L);v(_,3.96,.035,.1,0,.425,-1.95),v(_,3.96,.035,.1,0,.425,1.95),v(_,.1,.035,3.96,-1.95,.425,0),v(_,.1,.035,3.96,1.95,.425,0),v(_,.74,.035,.09,-1.6,.975,-2.12),E(n.forest,_)}let S=new we;for(let[_,P]of[[-1.3,-1],[1.1,-1],[3.1,-1],[-1.3,1],[1.1,1],[3.1,1]])M(S,.11,_,.895,P);for(let _ of[-1.1,1.1])v(S,4.56,.038,.095,.9,.92,_);for(let _ of[-.95,.95])M(S,.138,3.05,.91,_);let H=this.getGrassHeight?this.getGrassHeight(i.x,i.z):0;S.position.set(i.x,H,i.z),S.rotation.y=-(i.ang||0),t.add(S),this.placedDecorGroups.forEach((_,P)=>{if(!_.furnId)return;let L=n[P];if(!(!L||!L.group||!L.visible())){if(_.furnId==="craft_swing"){let G=new we;v(G,1.74,.055,.84,0,1.885,0,.08,0,0),E(L,G)}else if(_.furnId==="craft_gazebo"){let G=new we,X=new w(new et(1.44,.24,8),y);X.position.y=2.09;let B=new w(new et(.92,.2,8),y);B.position.y=2.44,G.add(X,B),E(L,G)}}})}else if(e==="lunar_new_year"){let c=new Float32Array(450),d=new Float32Array(150);for(let f=0;f<150;f++)c[f*3]=(Math.random()-.5)*30,c[f*3+1]=-1+Math.random()*16,c[f*3+2]=-17+Math.random()*28,d[f]=.7+Math.random()*.9;let u=new lt;u.setAttribute("position",new Ut(c,3));let p=new vi({color:16498468,size:.25,transparent:!0,opacity:.85,depthWrite:!1});this.festivalPoints=new Wi(u,p),this.festivalPoints.userData={mode:"fall",speeds:d,count:150},this.scene.add(this.festivalPoints);let m=()=>{let f=new we,x=ie(8330525,.75),y=new Rt({color:14427686,emissive:15680580,emissiveIntensity:.9,roughness:.32}),v=ie(16498468,.32,.55),b=new w(new te(.16,.2,.16,8),ie(6583435,.85));b.position.y=.08;let M=new w(new te(.055,.07,1.75,8),x);M.position.y=.95,M.castShadow=!0;let E=new w(new V(.42,.06,.06),x);E.position.set(.18,1.78,0);let T=new w(new Re(.22,14,10),y);T.scale.set(1.05,1.28,1.05),T.position.set(.34,1.48,0);let A=new w(new te(.12,.14,.05,10),v);A.position.set(.34,1.75,0);let C=new w(new te(.14,.1,.05,10),v);C.position.set(.34,1.2,0);let S=new w(new te(.015,.055,.24,8),v);return S.position.set(.34,1.05,0),f.add(b,M,E,T,A,C,S),f},g=()=>{let f=new we,x=new w(new te(.28,.2,.34,12),ie(12131356,.55));x.position.y=.17,x.castShadow=!0;let y=new w(new te(.3,.29,.05,12),ie(16498468,.35,.5));y.position.y=.34;let v=new w(new te(.04,.06,.45,7),ie(6044193,.9));v.position.y=.54,f.add(x,y,v);let b=42,M=new St(.085,0),E=ie(16777215,.78),T=new vn(M,E,b),A=new vt,C=new Te(1409085),S=new Te(4906624),H=new Te;for(let P=0;P<b;P++){let L=P*2.39996,G=.08+P%7/6*.24,X=.64+P/b*.36;A.position.set(Math.cos(L)*G,X,Math.sin(L)*G),A.rotation.set(P*.4,L,0),A.scale.set(1.2,.75,1.2),A.updateMatrix(),T.setMatrixAt(P,A.matrix),H.lerpColors(C,S,P/b),T.setColorAt(P,H)}T.instanceMatrix.needsUpdate=!0,T.instanceColor&&(T.instanceColor.needsUpdate=!0),f.add(T);let _=ie(16347926,.45);for(let P=0;P<9;P++){let L=P*2.1,G=new w(new Re(.055,8,8),_);G.position.set(Math.cos(L)*.24,.68+P%3*.11,Math.sin(L)*.24),f.add(G)}return f};l(n.tent,-1.9,1.6,m(),.2),l(n.tent,1.9,1.6,m(),Math.PI-.2),l(n.tent,1.35,1.75,g(),0),l(n.merchant,-1.8,1.5,m(),.4),l(n.merchant,1.7,1.4,g(),0),l(n.farm1,-2.5,-2,m(),0),l(n.pasture1,2.7,2.1,m(),Math.PI),l(n.forest,-2.4,2.1,g(),0),h(-1.3,-1.6,m(),0)}else if(e==="halloween"){let c=new Float32Array(360),d=new Float32Array(120);for(let f=0;f<120;f++)c[f*3]=(Math.random()-.5)*28,c[f*3+1]=-1+Math.random()*14,c[f*3+2]=-16+Math.random()*26,d[f]=.6+Math.random()*.8;let u=new lt;u.setAttribute("position",new Ut(c,3));let p=new vi({color:12616956,size:.26,transparent:!0,opacity:.85,depthWrite:!1});this.festivalPoints=new Wi(u,p),this.festivalPoints.userData={mode:"rise",speeds:d,count:120},this.scene.add(this.festivalPoints);let m=(f=1)=>{let x=new we,y=ie(15357964,.55,.05),v=new Rt({color:16707722,emissive:16498468,emissiveIntensity:1.5,roughness:.2}),b=ie(1467700,.85);for(let A=0;A<10;A++){let C=A/10*Math.PI*2,S=new w(new Re(.22,10,8),y);S.scale.set(.62,.88,.95),S.position.set(Math.cos(C)*.13,.21,Math.sin(C)*.13),S.rotation.y=-C,S.castShadow=!0,x.add(S)}[-.09,.09].forEach(A=>{let C=new w(new et(.045,.06,3),v);C.position.set(A,.25,.28),C.rotation.x=Math.PI*.45,x.add(C)});let M=new w(new V(.18,.045,.04),v);M.position.set(0,.14,.29);let E=new w(new te(.03,.055,.16,6),b);E.position.set(0,.42,-.02),E.rotation.z=.25;let T=ie(14251782,.85);for(let A=0;A<6;A++){let C=A/6*Math.PI*2,S=new w(new Is(.08,5),T);S.rotation.x=-Math.PI/2,S.position.set(Math.cos(C)*.36,.02,Math.sin(C)*.36),x.add(S)}return x.add(M,E),x.scale.setScalar(f),x},g=()=>{let f=new we,x=ie(4140577,.92),y=new w(new te(.05,.08,1.6,7),x);y.position.y=.8,y.rotation.z=.06,y.castShadow=!0;let v=new w(new V(.42,.055,.055),x);v.position.set(.16,1.56,0),v.rotation.z=-.1;let b=new w(new Ht(.14,0),new Rt({color:15324671,emissive:11032055,emissiveIntensity:1.5,roughness:.2}));return b.position.set(.32,1.32,0),f.add(y,v,b),f};l(n.tent,-1.75,1.65,m(1.05),.2),l(n.tent,1.75,1.65,m(.9),-.25),l(n.merchant,-1.8,1.5,g(),.3),l(n.campfire,-1.65,1.3,m(.95),.4),l(n.farm1,-2.5,-2,g(),0),l(n.pasture1,2.7,2.1,g(),Math.PI),l(n.forest,-2.3,2,m(1),.1),h(-1.3,-1.6,m(1),.3)}else if(e==="mid_autumn"){let a=new Rt({color:16498468,emissive:16347926,emissiveIntensity:.95,roughness:.38});for(let u=0;u<14;u++){let p=new we,m=new w(new te(.22,.14,.36,6),a),g=new w(new Re(.06,6,6),new Pt({color:16707722}));g.position.y=-.14,p.add(m,g),p.position.set((Math.random()-.5)*24,1+Math.random()*14,-14+Math.random()*22),p.userData={speed:.55+Math.random()*.5,phase:Math.random()*Math.PI*2,baseX:p.position.x},this.scene.add(p),this.festivalSkyLanterns.push(p)}let c=()=>{let u=new we,p=ie(16317180,.85),m=ie(16361684,.8),g=ie(14427686,.4),f=new Rt({color:16707722,emissive:16638023,emissiveIntensity:.9,roughness:.25}),x=new w(new Re(.23,12,10),p);x.scale.set(.95,1.1,1.15),x.position.y=.21,x.castShadow=!0;let y=new w(new Re(.08,8,8),p);y.position.set(0,.14,-.24);let v=new w(new Re(.16,12,10),p);v.position.set(0,.44,.1),v.castShadow=!0,[-.06,.06].forEach(E=>{let T=new w(new te(.03,.04,.24,8),p);T.position.set(E,.64,.06),T.rotation.z=E<0?.15:-.15;let A=new w(new te(.015,.02,.18,6),m);A.position.set(E,.64,.08),A.rotation.z=T.rotation.z;let C=new w(new Re(.02,6,6),g);C.position.set(E*1.1,.47,.24),u.add(T,A,C)});let b=new w(new te(.11,.08,.16,10),ie(9741240,.85));b.position.set(-.26,.08,.2);let M=new w(new Re(.2,14,12),f);return M.position.set(.36,.2,.1),u.add(x,y,v,b,M),u},d=()=>{let u=new we,p=new w(new te(.26,.19,.3,12),ie(5387035,.85));p.position.y=.15,p.castShadow=!0;let m=new w(new te(.035,.055,.5,8),ie(6044193,.9));m.position.y=.5,u.add(p,m);let g=54,f=new vn(new St(.08,0),ie(16777215,.8),g),x=new vt,y=new Te(1467700),v=new Te(4906624),b=new Te;for(let E=0;E<g;E++){let T=E*2.39996,A=.06+E%7/6*.28,C=.65+E/g*.38;x.position.set(Math.cos(T)*A,C,Math.sin(T)*A),x.rotation.set(E*.35,T,0),x.scale.set(1.2,.72,1.2),x.updateMatrix(),f.setMatrixAt(E,x.matrix),b.lerpColors(y,v,E/g),f.setColorAt(E,b)}f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0),u.add(f);let M=ie(16638023,.45);for(let E=0;E<16;E++){let T=E*1.95,A=new w(new Re(.034,6,6),M);A.position.set(Math.cos(T)*.28,.7+E%4*.08,Math.sin(T)*.28),u.add(A)}return u};l(n.tent,-1.85,1.6,c(),.25),l(n.tent,1.85,1.6,d(),0),l(n.merchant,-1.75,1.5,d(),0),l(n.campfire,-1.65,1.3,c(),.4),l(n.forest,-2.3,2,d(),0),h(-1.3,-1.6,c(),.2)}this.festivalPoints&&(this.festivalPoints.visible=this.mode!=="tent")}_registerHit(e,t,n={}){e.userData={zoneId:t,...n},this.zoneHitMeshes.push(e)}_buildTentZone(){let e=Td((t,n)=>this._registerHit(t,n,{buildId:"tent"}));this.tentExtRoot=e.group,this.tentExteriors=e.levels,this.islandGroup.add(e.group)}_buildFarmZone(){let e=new we;e.position.set(-2.4,0,-1.8),e.rotation.y=0,this.farmGroup=e;let t=new w(new V(4.8,.14,3.8),ie(10120002,.9,.04,{map:je.wood}));t.position.y=.04,t.receiveShadow=!0,e.add(t),this.plotMeshes=[];for(let f=0;f<12;f++){let x=f%4,y=Math.floor(f/4),v=(x-1.5)*1.1,b=(y-1)*1.1,M=new we;M.position.set(v,.12,b);let E=new w(new V(.95,.12,.95),ie(7029800,.95,.02,{map:je.soil}));E.receiveShadow=!0,M.add(E);let T=new we;T.position.y=.08,M.add(T),this._registerHit(E,"farm",{plotIndex:f,buildId:"farm1"}),e.add(M),this.plotMeshes.push({slotGroup:M,soil:E,cropHolder:T,index:f})}this.greenhouseGroup=new we;let n=ie(14870768,.36,.62,{map:je.metalBrushed}),i=new Rt({color:11006928,transparent:!0,opacity:.18,roughness:.1,metalness:.15,depthWrite:!1,side:Ln}),r=ie(16710083,.2,.1,{emissive:16638023,emissiveIntensity:.9}),o=1.62,l=2.28,h=2.36,a=1.86;[-h,0,h].forEach(f=>{[-a,a].forEach(v=>{let b=new w(new V(.08,o-.1,.08),n);b.position.set(f,(o+.1)*.5,v),b.castShadow=!0,this.greenhouseGroup.add(b)});let x=Math.hypot(a,l-o),y=Math.atan2(l-o,a);[-1,1].forEach(v=>{let b=new w(new V(.06,.06,x),n);b.position.set(f,(o+l)*.5,v*a*.5),b.rotation.x=-v*y,this.greenhouseGroup.add(b)})});let c=new w(new V(h*2+.1,.08,.08),n);c.position.set(0,l,0),this.greenhouseGroup.add(c);let d=new w(new V(h*1.75,.04,.09),r);d.position.set(0,l-.06,0),this.greenhouseGroup.add(d),[-a,a].forEach(f=>{let x=new w(new V(h*2+.08,.07,.07),n);x.position.set(0,o,f),this.greenhouseGroup.add(x)}),[-h,h].forEach(f=>{let x=new w(new V(.07,.07,a*2),n);x.position.set(f,o,0),this.greenhouseGroup.add(x)});let u=Math.hypot(a,l-o),p=Math.atan2(l-o,a);[-1,1].forEach(f=>{let x=new w(new rn(h*2,u),i);x.position.set(0,(o+l)*.5,f*a*.5),x.rotation.x=Math.PI/2-f*p,this.greenhouseGroup.add(x)}),[-h,h].forEach(f=>{let x=new w(new rn(a*2,o-.12),i);x.position.set(f,(o+.12)*.5,0),x.rotation.y=Math.PI/2,this.greenhouseGroup.add(x)});let m=new w(new rn(h*2,o-.12),i);m.position.set(0,(o+.12)*.5,-a),this.greenhouseGroup.add(m),this.greenhouseGroup.visible=!1,e.add(this.greenhouseGroup),this.islandGroup.add(e),this.secondFarmGroup=new we,this.secondFarmGroup.position.set(2.4,0,-1.8),this.secondFarmGroup.rotation.y=0;let g=new w(new V(4.8,.14,3.8),ie(10120002,.9,.04,{map:je.wood}));g.position.y=.04,g.receiveShadow=!0,this.secondFarmGroup.add(g);for(let f=0;f<12;f++){let x=f%4,y=Math.floor(f/4),v=(x-1.5)*1.1,b=(y-1)*1.1,M=new we;M.position.set(v,.12,b);let E=new w(new V(.95,.12,.95),ie(7029800,.95,.02,{map:je.soil}));E.receiveShadow=!0,M.add(E);let T=new we;T.position.y=.08,M.add(T),this._registerHit(E,"farm",{plotIndex:12+f,buildId:"farm2"}),this.secondFarmGroup.add(M),this.plotMeshes.push({slotGroup:M,soil:E,cropHolder:T,index:12+f})}this.secondGreenhouseGroup=this.greenhouseGroup.clone(),this.secondGreenhouseGroup.visible=!1,this.secondFarmGroup.add(this.secondGreenhouseGroup),this.secondFarmGroup.visible=!1,this.islandGroup.add(this.secondFarmGroup)}_buildForestZone(){let e=new we;e.position.set(6.6,0,5.2),e.rotation.y=0,this.forestGroup=e;let t=ie(8147763,.9,.04,{map:je.wood}),n=new w(new V(4,.12,4),ie(6061128,.92,.02,{map:je.grass}));n.position.y=.04,n.receiveShadow=!0,e.add(n),[[4,.1,.1,0,.36,-1.95],[4,.1,.1,0,.36,1.95],[.1,.1,4,-1.95,.36,0],[.1,.1,4,1.95,.36,0]].forEach(([h,a,c,d,u,p])=>{let m=new w(new V(h,a,c),t);m.position.set(d,u,p),m.castShadow=!0,e.add(m)}),[[-1.95,-1.95],[1.95,-1.95],[-1.95,1.95],[1.95,1.95]].forEach(([h,a])=>{let c=new w(new V(.16,.65,.16),t);c.position.set(h,.32,a),c.castShadow=!0,e.add(c)});let r=new w(new te(.05,.06,.85,6),t);r.position.set(-1.6,.42,-2.12);let o=new w(new V(.75,.36,.08),ie(14066802,.86,.04,{map:je.wood}));o.position.set(-1.6,.78,-2.12),e.add(r,o),this.forestMeshes=[];for(let h=0;h<9;h++){let a=h%3,c=Math.floor(h/3),d=(a-1)*1.15,u=(c-1)*1.15,p=new we;p.position.set(d,.11,u);let m=new w(new te(.42,.48,.1,10),ie(5978916,.95,.02,{map:je.soil}));m.receiveShadow=!0,p.add(m);let g=new we;g.position.y=.05,p.add(g),this._registerHit(m,"forest",{forestIndex:h,buildId:"forest"}),e.add(p),this.forestMeshes.push({slotGroup:p,soil:m,treeHolder:g,index:h})}let l=new w(new V(4,1.2,4),new Pt({visible:!1}));l.position.y=.6,e.add(l),this._registerHit(l,"forest",{buildId:"forest"}),this.islandGroup.add(e)}_buildCampfireZone(){let e=new we;e.position.set(3.4,0,-7.2),this.campfireGroup=e;for(let O=0;O<7;O++){let k=O/7*Math.PI*2,z=new w(new St(.2,0),ie(9741240,.92,.05,{map:je.rock}));z.position.set(Math.cos(k)*.72,.13,Math.sin(k)*.72),z.castShadow=!0,e.add(z)}let t=ie(7028257,.92,.04,{map:je.bark});for(let O=0;O<3;O++){let k=new w(new te(.085,.1,1.1,6),t),z=O/3*Math.PI;k.position.set(Math.cos(z)*.05,.13+O*.02,Math.sin(z)*.05),k.rotation.z=Math.PI/2-.14,k.rotation.y=z,k.castShadow=!0,e.add(k)}let n=new w(new te(.38,.44,.09,8),ie(10033947,.8,0,{emissive:15680580,emissiveIntensity:1.15}));n.position.y=.07,e.add(n),this.flameParts=[];let i=new Pt({map:je.flame,transparent:!0,opacity:.92,blending:Gs,depthWrite:!1,side:Ln});for(let O=0;O<3;O++){let k=new w(new rn(.95,1.18),i);k.position.set(0,.58,0),k.rotation.y=O/3*Math.PI,e.add(k),this.flameParts.push(k)}let r=new w(new Re(.18,12,10),new Pt({color:16707722,transparent:!0,opacity:.72,blending:Gs,depthWrite:!1}));r.scale.set(.85,1.45,.85),r.position.y=.38,e.add(r),this.flameParts.push(r),this.flameSparks=[];for(let O=0;O<4;O++){let k=new w(new Ht(.045,0),ie(16707722,.2,0,{emissive:16498468,emissiveIntensity:1.8}));k.position.set((O-1.5)*.1,.6+O*.25,(O%2-.5)*.14),k.userData={baseX:k.position.x,baseZ:k.position.z,phase:O*1.6},e.add(k),this.flameSparks.push(k)}this.kitchenGroup=new we,this.kitchenGroup.position.set(1.48,0,-.18);let o=ie(14410990,.34,.72,{map:je.metalBrushed}),l=ie(4674921,.42,.65,{map:je.metalBrushed}),h=ie(5205842,.72,.12,{map:je.enamelCoat}),a=ie(14074789,.74,.08,{map:je.enamelCoat}),c=ie(16777215,.68,.04,{map:je.bambooTop}),d=ie(16777215,.62,.45,{map:je.castIron}),u=ie(1976635,.92,.02);[[-.62,-.34],[.62,-.34],[-.62,.34],[.62,.34]].forEach(([O,k])=>{let z=new w(new te(.028,.028,.72,8),o);z.position.set(O,.36,k),z.castShadow=!0,this.kitchenGroup.add(z);let $=new w(new te(.04,.044,.05,8),u);$.position.set(O,.025,k),this.kitchenGroup.add($)}),[-.62,.62].forEach(O=>{let k=new w(new V(.026,.026,.76),l);k.position.set(O,.36,0),k.rotation.x=.62,this.kitchenGroup.add(k);let z=new w(new V(.026,.026,.76),l);z.position.set(O,.36,0),z.rotation.x=-.62,this.kitchenGroup.add(z)});let m=new w(new V(.64,.44,.62),h);m.position.set(-.28,.42,0),m.castShadow=!0,this.kitchenGroup.add(m);let g=new w(new V(.54,.34,.03),a);g.position.set(-.28,.42,.315),this.kitchenGroup.add(g);let f=new w(new V(.16,.03,.03),u);f.position.set(-.28,.5,.335),this.kitchenGroup.add(f);let x=new w(new V(.52,.035,.58),l);x.position.set(.34,.24,0),this.kitchenGroup.add(x);let y=new w(new V(.76,.06,.76),c);y.position.set(-.31,.73,0),y.castShadow=!0,y.receiveShadow=!0,this.kitchenGroup.add(y);let v=new w(new V(.66,.08,.74),o);v.position.set(.36,.74,0),v.castShadow=!0,this.kitchenGroup.add(v);let b=new w(new V(.42,.025,.34),ie(16109737,.72,.03,{map:je.bambooTop}));b.position.set(-.32,.77,.06),this.kitchenGroup.add(b),[.2,.52].forEach(O=>{let k=new w(new Bt(.085,.016,6,14),ie(3718648,.2,.1,{emissive:16347926,emissiveIntensity:.9}));k.rotation.x=Math.PI/2,k.position.set(O,.785,.02),this.kitchenGroup.add(k);let z=new w(new Bt(.125,.014,6,8),d);z.rotation.x=Math.PI/2,z.position.set(O,.805,.02),this.kitchenGroup.add(z);let $=new w(new te(.028,.028,.03,10),ie(14251782,.35,.5));$.rotation.x=Math.PI/2,$.position.set(O,.74,.38),this.kitchenGroup.add($)});let M=new w(new V(.66,.24,.025),h);M.position.set(.36,.89,-.35),this.kitchenGroup.add(M),[-.32,.32].forEach(O=>{let k=new w(new V(.025,.24,.52),h);k.position.set(.36+O,.89,-.09),this.kitchenGroup.add(k)});let E=new w(new te(.145,.13,.16,12),d);E.position.set(.2,.89,.02),E.castShadow=!0,this.kitchenGroup.add(E);let T=new w(new te(.15,.15,.025,12),d);T.position.set(.2,.98,.02),this.kitchenGroup.add(T);let A=new w(new Re(.026,8,8),ie(16498468,.28,.7));A.position.set(.2,1.01,.02),this.kitchenGroup.add(A);let C=new w(new te(.13,.11,.05,12),d);C.position.set(.52,.835,.02),this.kitchenGroup.add(C);let S=new w(new V(.03,.025,.22),c);S.position.set(.52,.845,.22),this.kitchenGroup.add(S);let H=new w(new te(.02,.02,.82,8),o);H.position.set(-.62,1.14,-.32),this.kitchenGroup.add(H);let _=new w(new te(.02,.02,.82,8),o);_.position.set(.02,1.14,-.32),this.kitchenGroup.add(_);let P=new w(new te(.016,.016,.72,8),o);P.rotation.z=Math.PI/2,P.position.set(-.3,1.52,-.32),this.kitchenGroup.add(P),[-.44,-.28].forEach((O,k)=>{let z=new w(new te(.008,.008,.2,6),o);z.position.set(O,1.4,-.32),this.kitchenGroup.add(z);let $=k===0?new w(new Re(.032,8,6),o):new w(new V(.055,.07,.012),o);$.position.set(O,1.29,-.32),this.kitchenGroup.add($)});let L=new w(new et(.08,.06,8),h);L.position.set(-.08,1.43,-.32),this.kitchenGroup.add(L);let G=new w(new te(.048,.042,.1,8),ie(16707722,.2,.1,{emissive:16498468,emissiveIntensity:1.4}));G.position.set(-.08,1.36,-.32),this.kitchenGroup.add(G);let X=new w(new V(1.5,1.5,.9),new Pt({visible:!1}));X.position.set(0,.75,0),this.kitchenGroup.add(X),this.kitchenGroup.visible=!1,e.add(this.kitchenGroup);let B=new w(new te(1.4,1.4,1.2,10),new Pt({visible:!1}));B.position.y=.6,e.add(B),this._registerHit(B,"campfire",{buildId:"campfire"}),this._registerHit(X,"campfire",{buildId:"campfire"}),this.islandGroup.add(e)}_buildAnimalZone(){let e=new we;e.position.set(-4.4,0,6.2),e.rotation.y=0,this.firstPastureGroup=e;let t=new w(new V(4,.08,3.5),ie(12121030,.9,.03,{map:je.grass}));t.position.y=.04,t.receiveShadow=!0,e.add(t),this.pastureMesh=t,this.pastureFenceGroup=new we,e.add(this.pastureFenceGroup);let n=new w(new Bt(.6,.16,6,12),ie(14464092,.92));n.rotation.x=Math.PI/2,n.position.set(-1.05,.18,-.85),e.add(n);let i=ie(15381256,.92,.02);this.hayStarter=new w(new te(.24,.28,.24,8),i),this.hayStarter.position.set(1.48,.2,-1.25),this.hayStarter.castShadow=!0,e.add(this.hayStarter),this.pastureUpgradeGroup=new we;let r=ie(9263922,.88,.04,{map:je.wood}),o=ie(12745544,.85,.04,{map:je.wood});this.pastureShelterGroup=new we,[[-.72,-.62],[.72,-.62],[-.72,.62],[.72,.62]].forEach(([G,X])=>{let B=new w(new V(.1,1.35,.1),r);B.position.set(G,.72,X),B.castShadow=!0,this.pastureShelterGroup.add(B)});let l=new w(new V(1.75,.1,1.55),o);l.position.set(0,1.42,0),l.rotation.z=-.14,l.castShadow=!0,this.pastureShelterGroup.add(l),[[-.22,.26,-.05,0],[.2,.26,-.07,.3],[-.01,.56,-.06,-.2]].forEach(([G,X,B,O])=>{let k=new w(new te(.22,.22,.38,10),i);k.rotation.z=Math.PI/2,k.rotation.y=O,k.position.set(G,X,B),k.castShadow=!0,this.pastureShelterGroup.add(k)}),this.pastureUpgradeGroup.add(this.pastureShelterGroup),this.pastureTroughGroup=new we;let h=new w(new V(.85,.22,.38),r);h.position.set(0,.19,0),h.castShadow=!0;let a=new w(new V(.74,.06,.28),new Pt({color:5557494}));a.position.set(0,.28,0),this.pastureTroughGroup.add(h,a),this.pastureUpgradeGroup.add(this.pastureTroughGroup);let c=new w(new te(.035,.04,1.15,6),r);c.position.set(-1.68,.65,-1.35);let d=new w(new V(.75,.05,.05),r);d.position.set(-1.35,1.2,-1.1),d.rotation.y=-.4;let u=new w(new et(.18,.18,8),ie(14251782,.4,.4));u.position.set(-1.05,1.1,-.85);let p=new w(new Re(.08,8,8),ie(16638023,.2,.1,{emissive:16498468,emissiveIntensity:1.6}));p.position.set(-1.05,1,-.85),this.pastureUpgradeGroup.add(c,d,u,p),this.pastureUpgradeGroup.visible=!1,e.add(this.pastureUpgradeGroup),this.pastureNurseryGroup=new we;let m=ie(14251782,.65,.2),g=new Rt({color:16708551,transparent:!0,opacity:.34,roughness:.18,metalness:.05}),f=[-1.05,-.85];[[-.68,-.68],[.68,-.68],[-.68,.68],[.68,.68]].forEach(([G,X])=>{let B=new w(new V(.07,1.38,.07),m);B.position.set(f[0]+G,.72,f[1]+X),B.castShadow=!0,this.pastureNurseryGroup.add(B)});let x=new w(new et(1.08,.48,4),g);x.position.set(f[0],1.62,f[1]),x.rotation.y=Math.PI/4,this.pastureNurseryGroup.add(x);let y=new w(new Ht(.14,0),ie(16096779,.2,.3,{emissive:16498468,emissiveIntensity:1.4}));y.position.set(f[0],1.88,f[1]),this.pastureNurseryGroup.add(y),this.pastureFeederGroup=new we;let v=new w(new V(.76,.24,.42),r);v.position.set(0,.16,0),v.castShadow=!0;let b=new w(new V(.64,.08,.3),ie(16436245,.85));b.position.set(0,.28,0);let M=new w(new te(.16,.22,.46,8),ie(14251782,.7,.15));M.position.set(-.22,.48,0),M.castShadow=!0,this.pastureFeederGroup.add(v,b,M),this.pastureNurseryGroup.add(this.pastureFeederGroup),this.pastureNurseryGroup.visible=!1,e.add(this.pastureNurseryGroup),this.eggsGroup=new we,this.eggsGroup.position.set(-1.05,.2,-.85),e.add(this.eggsGroup),this.animalsGroup=new we,e.add(this.animalsGroup),this._pastureTier=-1,this._applyPastureTier(0),this._registerHit(t,"animals",{buildId:"pasture1"}),this.islandGroup.add(e),this.secondPastureGroup=new we,this.secondPastureGroup.position.set(.4,0,6.2),this.secondPastureGroup.rotation.y=0;let E=new w(new V(4.8,.08,4.2),ie(12121030,.9,.03,{map:je.grass}));E.position.y=.04,E.receiveShadow=!0,this.secondPastureGroup.add(E),this.secondPastureMesh=E,this.secondPastureFenceGroup=new we,this.secondPastureGroup.add(this.secondPastureFenceGroup);let T=n.clone();T.position.set(-1.05,.18,-.85),this.secondPastureGroup.add(T),this.spHayStarter=this.hayStarter.clone(),this.secondPastureGroup.add(this.spHayStarter);let A=ie(12093013,.88,.04,{map:je.wood});this.secondPastureUpgradeGroup=new we,this.spShelter=this.pastureShelterGroup.clone(),this.spTrough=this.pastureTroughGroup.clone();let C=c.clone(),S=d.clone(),H=u.clone(),_=p.clone();this.secondPastureUpgradeGroup.add(this.spShelter,this.spTrough,C,S,H,_),this.secondPastureUpgradeGroup.visible=!1,this.secondPastureGroup.add(this.secondPastureUpgradeGroup),this.secondPastureNurseryGroup=new we,[[-.68,-.68],[.68,-.68],[-.68,.68],[.68,.68]].forEach(([G,X])=>{let B=new w(new V(.07,1.38,.07),m);B.position.set(f[0]+G,.72,f[1]+X),B.castShadow=!0,this.secondPastureNurseryGroup.add(B)});let P=x.clone(),L=y.clone();this.spFeederGroup=this.pastureFeederGroup.clone(),this.secondPastureNurseryGroup.add(P,L,this.spFeederGroup),this.secondPastureNurseryGroup.visible=!1,this.secondPastureGroup.add(this.secondPastureNurseryGroup),this.secondPastureEggsGroup=new we,this.secondPastureEggsGroup.position.set(-1.05,.2,-.85),this.secondPastureGroup.add(this.secondPastureEggsGroup),this.secondPastureAnimalsGroup=new we,this.secondPastureGroup.add(this.secondPastureAnimalsGroup),this._secondPastureTier=-1,this._applySecondPastureTier(0),this._registerHit(E,"animals",{buildId:"pasture2"}),this.secondPastureGroup.visible=!1,this.islandGroup.add(this.secondPastureGroup)}_applySecondPastureTier(e){if(this._secondPastureTier===e)return;this._secondPastureTier=e;let t=[{w:4.8,d:4.2},{w:6.4,d:5.4},{w:8,d:6.6}][e]||{w:4.8,d:4.2},n=t.w*.5,i=t.d*.5;for(this.secondPastureMesh.scale.set(t.w/4.8,1,t.d/4.2),this.secondPastureBounds={minX:-(n-.38),maxX:n-.38,minZ:-(i-.38),maxZ:i-.38};this.secondPastureFenceGroup.children.length;)this.secondPastureFenceGroup.remove(this.secondPastureFenceGroup.children[0]);let r=ie(12093013,.88,.04,{map:je.wood}),o=(a,c,d,u,p,m)=>{let g=new w(new V(a,c,d),r);g.position.set(u,p,m),g.castShadow=!0,this.secondPastureFenceGroup.add(g)},l=Math.max(.8,(t.w-1.2)*.5);o(l,.11,.1,-(n-l*.5),.48,-i),o(l,.11,.1,n-l*.5,.48,-i),o(t.w,.11,.1,0,.48,i),o(.1,.11,t.d,-n,.48,0),o(.1,.11,t.d,n,.48,0);let h=e===2?8:e===1?7:5;for(let a=0;a<h;a++){let c=-n+a/(h-1)*t.w;o(.14,.72,.14,c,.36,-i),o(.14,.72,.14,c,.36,i)}if(this.spHayStarter.position.set(n-.52,.2,-(i-.5)),this.spShelter.position.set(n-.95,0,-(i-.92)),this.spTrough.position.set(n-.55,0,i-.5),this.spFeederGroup.position.set(-(n-.78),0,i-.54),this.secondPastureDefaultPos={x:0+n,z:5.2},this.store?.camp?.campLayout?.pasture2||this.secondPastureGroup.position.set(0+n,0,5.2),this.secondPasturePathStones&&this.secondPasturePathStones.length>=2){let a=this.secondPastureGroup.position.x,c=this.secondPastureGroup.position.z;[[a,c-(i+1.35)],[a,c-(i+.56)]].forEach(([u,p],m)=>{let g=this.secondPasturePathStones[m],f=this.getGrassHeight?this.getGrassHeight(u,p):0;g.position.set(u,f+.03,p)})}}_applyPastureTier(e){if(this._pastureTier===e)return;this._pastureTier=e;let t=[{w:4.8,d:4.2},{w:6.4,d:5.4},{w:8,d:6.6}][e]||{w:4.8,d:4.2},n=t.w*.5,i=t.d*.5;if(this.firstPastureDefaultPos={x:0-n,z:5.2},this.firstPastureGroup&&!this.store?.camp?.campLayout?.pasture1){this.firstPastureGroup.position.set(0-n,0,5.2);let a=wi.find(c=>c.id==="animals");a&&a.pos.set(0-n,0,5.2)}for(this.pastureMesh.scale.set(t.w/4,1,t.d/3.5),this.pastureBounds={minX:-(n-.38),maxX:n-.38,minZ:-(i-.38),maxZ:i-.38};this.pastureFenceGroup.children.length;)this.pastureFenceGroup.remove(this.pastureFenceGroup.children[0]);let r=ie(12093013,.88,.04,{map:je.wood}),o=(a,c,d,u,p,m)=>{let g=new w(new V(a,c,d),r);g.position.set(u,p,m),g.castShadow=!0,this.pastureFenceGroup.add(g)},l=Math.max(.8,(t.w-1.2)*.5);o(l,.11,.1,-(n-l*.5),.48,-i),o(l,.11,.1,n-l*.5,.48,-i),o(t.w,.11,.1,0,.48,i),o(.1,.11,t.d,-n,.48,0),o(.1,.11,t.d,n,.48,0);let h=e===2?8:e===1?7:5;for(let a=0;a<h;a++){let c=-n+a/(h-1)*t.w;o(.14,.72,.14,c,.36,-i),o(.14,.72,.14,c,.36,i)}if(this.hayStarter.position.set(n-.52,.2,-(i-.5)),this.pastureShelterGroup.position.set(n-.95,0,-(i-.92)),this.pastureTroughGroup.position.set(n-.55,0,i-.5),this.pastureFeederGroup&&this.pastureFeederGroup.position.set(-(n-.78),0,i-.54),this.pasturePathStones&&this.pasturePathStones.length>=2){let a=0-n,c=5.2;[[a,c-(i+1.35)],[a,c-(i+.56)]].forEach(([u,p],m)=>{let g=this.pasturePathStones[m],f=this.getGrassHeight?this.getGrassHeight(u,p):0;g.position.set(u,f+.03,p)})}}_buildMerchantZone(){let e=this.merchantMeta||{x:-9.8,z:-10.5},t=new we;t.position.set(e.x,0,e.z),t.rotation.y=.45,this.merchantGroup=t;let n=ie(14066802,.86,.05,{map:je.wood}),i=ie(9263922,.88,.05,{map:je.wood}),r=new w(new V(2.7,.22,2.8),n);r.position.set(0,.1,.2),r.receiveShadow=!0,t.add(r);for(let[p,m]of[[-1.2,-1],[1.2,-1],[-1.2,1.4],[1.2,1.4]]){let g=new w(new te(.1,.12,.55,7),i);g.position.set(p,.28,m),g.castShadow=!0,t.add(g)}let o=new w(new V(2.05,.78,.85),i);o.position.set(0,.52,-.35),o.castShadow=!0,t.add(o);let l=new w(new V(2.15,.1,.96),n);l.position.set(0,.92,-.35),l.castShadow=!0,t.add(l);let h=new w(new V(2.35,.14,1.3),ie(16777215,.74,.04,{map:je.awning}));h.position.set(0,1.88,-.25),h.rotation.x=.2,h.castShadow=!0,t.add(h);for(let p of[-.95,.95]){let m=new w(new te(.055,.06,1.78,6),i);m.position.set(p,1,-.7),m.castShadow=!0,t.add(m)}let a=new w(new Ht(.16,0),ie(16638023,.2,.1,{emissive:16096779,emissiveIntensity:1.4}));a.position.set(-.75,1.56,.22),t.add(a);let c=new w(new V(.54,.44,.54),n);c.position.set(-.62,1.18,-.35),c.castShadow=!0,t.add(c),[15680580,16498468,2278750].forEach((p,m)=>{let g=new w(new St(.13,0),ie(p,.55));g.position.set(.25+m*.28,1.08,-.32+m%2*.14),t.add(g)});let u=new w(new V(.76,.36,.06),n);u.position.set(.95,1.45,-.15),u.rotation.y=.25,t.add(u),this._registerHit(o,"merchant",{buildId:"merchant"}),this._registerHit(l,"merchant",{buildId:"merchant"}),this._registerHit(h,"merchant",{buildId:"merchant"}),this._registerHit(r,"merchant",{buildId:"merchant"}),this.islandGroup.add(t)}_buildAirshipDockZone(){let e=this.airshipDockMeta||{x:-9.24,z:-15.81,ang:-2.1},t=new we;t.position.set(e.x,0,e.z),t.rotation.y=-e.ang;let n=ie(14066802,.86,.05,{map:je.wood}),i=ie(9263922,.88,.05,{map:je.wood}),r=new w(new V(5.2,.26,2.5),n);r.position.set(.8,.14,0),r.receiveShadow=!0,r.castShadow=!0,t.add(r);for(let[P,L]of[[-1.3,-1],[1.1,-1],[3.1,-1],[-1.3,1],[1.1,1],[3.1,1]]){let G=new w(new te(.11,.13,.95,7),i);G.position.set(P,.42,L),G.castShadow=!0,t.add(G)}for(let P of[-1.1,1.1]){let L=new w(new V(4.6,.09,.09),i);L.position.set(.9,.86,P),t.add(L)}for(let P of[-.95,.95]){let L=new w(new te(.14,.16,.7,8),i);L.position.set(3.05,.56,P),t.add(L)}let o=new w(new te(.06,.07,2,6),i);o.position.set(-1.1,1.12,-1),t.add(o);let l=new w(new Ht(.24,0),ie(3718648,.2,.1,{emissive:959977,emissiveIntensity:1.6}));l.position.set(-1.1,2.18,-1),t.add(l);let h=new w(new V(2.8,.16,1.35),n);h.position.set(4.55,.34,0),h.rotation.z=.08,h.castShadow=!0,t.add(h);let a=ie(14870768,.8,.05);for(let P of[-.95,.95]){let L=new w(new te(.035,.035,3.2,5),a);L.rotation.z=Math.PI/2-.14,L.position.set(4.65,.82,P*.86),t.add(L)}let c=new we;c.position.set(7.6,5.1,0),c.rotation.y=Math.PI/2-.18,c.scale.setScalar(4.7);let d=new Re(.92,24,16);d.scale(1.65,.78,.92);let u=new w(d,ie(16708551,.6,.06));u.castShadow=!0,c.add(u);let p=ie(14251782,.42,.42),m=new w(new Re(.14,12,10),p);m.scale.set(.7,1,1),m.position.set(1.48,0,0),c.add(m),[-.52,.52].forEach(P=>{let L=new w(new Bt(.7,.06,10,24),p);L.rotation.y=Math.PI/2,L.scale.set(.92,.78,1),L.position.set(P,0,0),c.add(L)});let g=ie(889992,.56,.12);[-1,1].forEach(P=>{let L=new w(new V(.68,.08,.64),g);L.position.set(-.7,0,P*.88),L.rotation.x=P*.18,c.add(L);let G=new w(new V(.08,.09,.65),p);G.position.set(-.38,0,P*.88),G.rotation.x=P*.18,c.add(G)});let f=ie(7877903,.8,.06),x=ie(9584654,.72,.1),y=new w(new V(1.45,.44,.7),f);y.position.set(0,-1,0),y.castShadow=!0,c.add(y);let v=new w(new V(1.5,.07,.76),x);v.position.set(0,-.77,0),c.add(v);let b=new w(new V(1.36,.07,.58),x);b.position.set(0,-1.23,0),c.add(b);let M=ie(16707722,.2,.2,{emissive:16498468,emissiveIntensity:.9}),E=new w(new V(.04,.16,.44),M);E.position.set(.73,-.95,0),c.add(E),[-.42,0,.42].forEach(P=>{[-1,1].forEach(L=>{let G=new w(new V(.2,.14,.03),M);G.position.set(P,-.96,L*.355),c.add(G)})});let T=ie(13358561,.45,.2);[[-.44,-.28],[.44,-.28],[-.44,.28],[.44,.28]].forEach(([P,L])=>{let G=new w(new te(.028,.028,.84,8),T);G.position.set(P,-.54,L),c.add(G)});let A=new w(new te(.11,.14,.12,10),p);A.rotation.z=Math.PI/2,A.position.set(.76,-.92,0),c.add(A);let C=new w(new Re(.12,10,10),ie(16710083,.2,.1,{emissive:16498468,emissiveIntensity:2}));C.position.set(.84,-.92,0),c.add(C);let S=new we;S.position.set(-.82,-.96,0);let H=ie(16498468,.3,.6),_=new w(new Re(.08,8,8),p);S.add(_,new w(new V(.04,.74,.11),H),new w(new V(.04,.11,.74),H)),c.add(S),t.add(c),this.airshipMesh=c,this.airshipBaseY=5.1,this.airshipProp=S,this.airshipProps=null,t.traverse(P=>{P.isMesh&&this._registerHit(P,"airship")}),this.islandGroup.add(t)}_buildTentInteriorScene(){this.tentCtrl=Sd({scene:this.scene,camera:this.camera,controls:this.controls,canvas:this.canvas,store:this.store,onOpenChest:()=>this.callbacks.onTentObjectClick&&this.callbacks.onTentObjectClick("chest"),onExit:()=>this.setMode("island")}),this.tentGroup=this.tentCtrl.tentGroup,this.tentFurnMeshes={},this.tentHitMeshes=[]}_buildLabels(){this.labelsContainer.innerHTML="",this.zoneLabels={},wi.forEach(e=>{let t=document.createElement("button");t.type="button",t.className="world-label",t.textContent=e.label,t.addEventListener("click",n=>{n.stopPropagation(),this.callbacks.onZoneInteract&&this.callbacks.onZoneInteract(e.id)}),this.labelsContainer.appendChild(t),this.zoneLabels[e.id]=t})}setMode(e){this.mode=e;let t=e==="tent";this.islandGroup.visible=!t,this.clouds.forEach(n=>n.visible=!t),this.festivalPoints&&(this.festivalPoints.visible=!t),this.stars&&(this.stars.visible=!t&&this.store.skyMode==="night"),this.labelsContainer.style.display=t?"none":"block",this.tentCtrl&&this.tentCtrl.setActive(t),t||(this._applyControlsMode(!1),this._updateCameraPose())}getTentFurnitureStatus(){return this.tentCtrl?this.tentCtrl.getBuiltInCatalogStatus():[]}placeTentFurniture(e,t=!1){this.tentCtrl&&(t?this.tentCtrl.placeCraftFurnitureInTent(e):this.tentCtrl.togglePlaceFurniture(e))}syncFromState(){let e=this.store.camp,t=Date.now(),n=this.store.getTentLevel?this.store.getTentLevel():1;if(this.tentExteriors&&[1,2,3,4].forEach(_=>{this.tentExteriors[_]&&(this.tentExteriors[_].visible=_===n)}),this.tentCtrl&&(this.tentCtrl.syncFromState(),this.tentCtrl.applyLevel(n)),this.zoneLabels&&this.zoneLabels.tent){let _={1:"\u26FA \u5E33\u7BF7\u5132\u7269\u7BB1",2:"\u26FA Lv.2 \u96D9\u5C64\u5927\u5E33\u7BF7",3:"\u{1FAB5} Lv.3 \u539F\u6728\u5C0F\u5C4B",4:"\u{1F3F0} Lv.4 \u77F3\u780C\u5B85\u90B8"},P=this.store.getTentAccumulatedIncome?this.store.getTentAccumulatedIncome(t):{coins:0},L=_[n]||"\u26FA \u5E33\u7BF7\u5132\u7269\u7BB1";this.zoneLabels.tent.textContent=P.coins>0?`${L} (\u{1F4B0}+${P.coins})`:L}this.kitchenGroup&&(this.kitchenGroup.visible=this.store.hasUpgrade("kitchen")),this.greenhouseGroup&&(this.greenhouseGroup.visible=this.store.hasGreenhouse()),this.secondFarmGroup&&(this.secondFarmGroup.visible=this.store.hasSecondFarm()),this.secondGreenhouseGroup&&(this.secondGreenhouseGroup.visible=this.store.hasGreenhouse2()),Object.entries(this.tentFurnMeshes).forEach(([_,P])=>{P&&(P.visible=e.placedFurniture.includes(_))}),this.plotMeshes.forEach(_=>{if(_.index>=12&&!this.store.hasSecondFarm())return;let P=this.store.isPlotUnlocked(_.index),L=e.plots[_.index];if(_.soil.material.color.setHex(P?L.watered?4927260:7029800:4937059),Vn(_.cropHolder),!P){let B=new w(new V(.1,.34,.1),ie(6583435));B.position.y=.17,_.cropHolder.add(B);return}if(!L||!L.cropId)return;let G=this.store.getPlotProgress(L,t),X=f0(L.cropId,G);_.cropHolder.add(X)});let i=this.store.hasUpgrade("pen_9")?2:this.store.hasUpgrade("pen_6")?1:0;this._applyPastureTier(i),this.pastureUpgradeGroup&&(this.pastureUpgradeGroup.visible=i>=1),this.pastureNurseryGroup&&(this.pastureNurseryGroup.visible=this.store.hasNursery());let r=this.store.hasSecondPen(),o=this.store.hasUpgrade("pen2_9")?2:this.store.hasUpgrade("pen2_6")?1:0;this._applySecondPastureTier(o),this.secondPastureGroup&&(this.secondPastureGroup.visible=r),this.secondPasturePathGroup&&(this.secondPasturePathGroup.visible=r),this.secondPastureUpgradeGroup&&(this.secondPastureUpgradeGroup.visible=o>=1),this.secondPastureNurseryGroup&&(this.secondPastureNurseryGroup.visible=this.store.hasNursery2()),Vn(this.eggsGroup),this.secondPastureEggsGroup&&Vn(this.secondPastureEggsGroup);let l=[],h=[];e.incubators.forEach(_=>{r&&this.secondPastureEggsGroup&&_.pen===2?h.push(_):l.push(_)});let a=(_,P)=>{let L=_.length;_.forEach((G,X)=>{let B=xt[G.animalId],O=this.store.getEggProgress(G,t),k=new w(new St(.16,0),ie(O.ready?16498468:B.bodyColor,.5));k.scale.set(.85,1.2,.85);let z=0,$=0;if(L===1)z=0,$=0;else if(L<=5){let de=X/L*Math.PI*2;z=Math.cos(de)*.25,$=Math.sin(de)*.25}else if(X===0)z=0,$=0;else if(X<=4){let de=(X-1)/Math.min(4,L-1)*Math.PI*2;z=Math.cos(de)*.24,$=Math.sin(de)*.24}else{let de=L-5,I=(X-5)/Math.max(1,de)*Math.PI*2+.4;z=Math.cos(I)*.44,$=Math.sin(I)*.44}k.position.set(z,.18,$),k.userData.wobble=O.ready?6:1.5,P.add(k)})};a(l,this.eggsGroup),this.secondPastureEggsGroup&&a(h,this.secondPastureEggsGroup);let c=new Map;(this.animalActors||[]).forEach(_=>{_&&_.uid&&c.set(_.uid,_)}),Vn(this.animalsGroup),this.secondPastureAnimalsGroup&&Vn(this.secondPastureAnimalsGroup),this.animalActors=[];let d=this.pastureBounds,u=this.secondPastureBounds||d,p=_=>[[_.maxX*.45,_.minZ*.45],[_.minX*.25,_.maxZ*.45],[_.maxX*.65,_.maxZ*.4],[_.minX*.6,_.maxZ*.35],[.2,-.15],[_.maxX*.72,-.1],[_.minX*.65,_.maxZ*.68],[.1,_.maxZ*.72],[_.maxX*.68,_.maxZ*.66]],m=p(d),g=p(u),f=0,x=0;e.animals.forEach((_,P)=>{let L=xt[_.animalId],G=this.store.getAnimalProgress(_,t),X=this.store.getByproductProgress(_,t),B=p0(_.animalId,G.ready),O=r&&this.secondPastureAnimalsGroup&&_.pen===2,k=O?2:1,z=O?this.secondPastureAnimalsGroup:this.animalsGroup,$=O?u:d,de=O?g:m,I=O?x++:f++,[U,j]=de[I%de.length],le=_.uid||`idx_${P}`,W=c.get(le),ce=Math.max(.32,Math.min(.62,(L?.scale||.85)*(G.ready?.52:.36))),Y=U,Z=j,se,me;if(W&&W.group===k)Y=ht.clamp(W.mesh.position.x,$.minX,$.maxX),Z=ht.clamp(W.mesh.position.z,$.minZ,$.maxZ),B.position.set(Y,W.mesh.position.y||.08,Z),B.rotation.y=W.mesh.rotation.y||0,se=W.target?W.target.clone():new N(Y,.08,Z),me=typeof W.wait=="number"?W.wait:1.5;else{B.position.set(Y,.08,Z);let D=Y,pe=Z,ne=$.maxX-$.minX,re=$.maxZ-$.minZ;for(let ge=0;ge<12;ge++){let Se=$.minX+Math.random()*ne,Ae=$.minZ+Math.random()*re;if(!(Math.hypot(Se- -1.05,Ae- -.85)<.85+ce)&&Math.hypot(Se-Y,Ae-Z)>=.7){D=Se,pe=Ae;break}}B.rotation.y=Math.atan2(D-Y,pe-Z),se=new N(D,.08,pe),me=2+Math.random()*2.5}let oe=null;if(X?.ready?oe=X.byproduct.icon:G.ready?oe="\u2728":_.fedFav?oe="\u{1F496}":_.fedCount===0&&(oe="\u{1F955}"),oe){let D=u0(oe);D.position.set(0,1.15,0),B.add(D),B.userData.statusSprite=D}z.add(B),this.animalActors.push({uid:le,mesh:B,animalId:_.animalId,radius:ce,bounds:$,group:k,nestCenter:[-1.05,-.85],target:se,wait:me,gaitPhase:W?.gaitPhase??Math.random()*Math.PI*2,idleMode:W?.idleMode??(Math.random()<.6?"graze":"look"),idleTimer:W?.idleTimer??1.8+Math.random()*2.5})});let y=e.plots.filter(_=>this.store.isPlotUnlocked(_.index)&&_.cropId&&this.store.getPlotProgress(_,t).state==="ready").length,v=e.incubators.filter(_=>this.store.getEggProgress(_,t).ready).length,b=e.animals.filter(_=>this.store.getAnimalProgress(_,t).ready).length,M=e.animals.filter(_=>this.store.getByproductProgress(_,t)?.ready).length,E=this.store.hasSecondFarm()?this.store.hasGreenhouse()&&this.store.hasGreenhouse2()?"\u{1F33F} \u96D9\u5340\u6EAB\u5BA4\u8FB2\u7530":"\u{1F33E} \u96D9\u5340\u8FB2\u7530":this.store.hasGreenhouse()?"\u{1F33F} \u6EAB\u5BA4\u8FB2\u7530":"\u{1F331} \u6236\u5916\u8FB2\u5730";this.zoneLabels.farm&&(this.zoneLabels.farm.textContent=y>0?`${E} (\u2728${y}\u53EF\u6536)`:E);let T=this.store.hasSecondPen()?this.store.hasNursery()&&this.store.hasNursery2()?"\u{1F31F} \u96D9\u5340\u6046\u6EAB\u7267\u5834":"\u{1F3E1} \u96D9\u5340\u7267\u5834":this.store.hasNursery()?"\u{1F31F} \u6046\u6EAB\u7267\u5834":"\u{1F95A} \u5B75\u86CB\u8207\u7267\u5834";if(this.zoneLabels.animals){let _=v+b+M;this.zoneLabels.animals.textContent=_>0?`${T} (\u2728${_}\u5C31\u7DD2)`:T}let A=e.forestPlots||[],C=0;for(let _ of this.forestMeshes){let P=A[_.index],L=this.store.isForestPlotUnlocked(_.index);if(_.soil.material.color.setHex(L?5978916:3879725),Vn(_.treeHolder),L&&P&&P.treeId){let G=this.store.getForestProgress(P,t);G.state==="ready"&&C++;let X=this._makeTreeById(P.treeId),B=G.state==="ready"?.62:.24+(G.pct||0)*.36;X.scale.setScalar(B),_.treeHolder.add(X)}}this.zoneLabels.forest&&(this.zoneLabels.forest.textContent=C>0?`\u{1F332} \u5CF6\u5DBC\u6797\u5834 (\u2728${C}\u53EF\u63A1)`:"\u{1F332} \u5CF6\u5DBC\u6797\u5834");let S=Array.isArray(e.placedDecors)?e.placedDecors:[],H=new Set(S.map(_=>_.uid));for(let[_,P]of this.placedDecorGroups.entries())H.has(_)||(Vn(P.group),this.islandGroup.remove(P.group),this.zoneHitMeshes=this.zoneHitMeshes.filter(L=>L.userData?.buildId!==_),this.placedDecorGroups.delete(_));for(let _ of S){let P=this.placedDecorGroups.get(_.uid);if(!P||P.treeId!==_.treeId||P.furnId!==_.furnId){P&&(Vn(P.group),this.islandGroup.remove(P.group),this.zoneHitMeshes=this.zoneHitMeshes.filter(z=>z.userData?.buildId!==_.uid));let G=new we,X=_.furnId?Yi(_.furnId):this._makeTreeById(_.treeId);X.position.set(0,0,0),G.add(X);let B=_.furnId?Ws[_.furnId]?.radius||.95:1.05,O=_.furnId?1.8:2.8,k=new w(new te(B*.92,B,O,10),new Pt({visible:!1}));k.position.y=O*.5,G.add(k),this._registerHit(k,null,{buildId:_.uid}),this.islandGroup.add(G),P={group:G,treeId:_.treeId||null,furnId:_.furnId||null,hitMesh:k,data:_},this.placedDecorGroups.set(_.uid,P)}else P.data=_}this.applyCampLayout()}_getPastureHw(e){let t=e===2?this._secondPastureTier>=0?this._secondPastureTier:0:this._pastureTier>=0?this._pastureTier:0;return([{w:4.8,d:4.2},{w:6.4,d:5.4},{w:8,d:6.6}][t]||{w:4.8,d:4.2}).w*.5}getBuildSpecs(){let e=this.merchantMeta||{x:-9.8,z:-10.5},t=this.firstPastureDefaultPos?this.firstPastureDefaultPos.x:-this._getPastureHw(1),n=this.secondPastureDefaultPos?this.secondPastureDefaultPos.x:this._getPastureHw(2),i={tent:{id:"tent",label:"\u26FA \u5E33\u7BF7",group:this.tentExtRoot,radius:2.15,defaultPos:{x:1.2,z:-11,rot:0},zoneId:"tent",visible:()=>!0},campfire:{id:"campfire",label:"\u{1F525} \u71DF\u706B\uFF06\u6599\u7406",group:this.campfireGroup,radius:1.85,defaultPos:{x:3.4,z:-7.2,rot:0},zoneId:"campfire",visible:()=>!0},merchant:{id:"merchant",label:"\u2693 \u78BC\u982D\u5546\u5E97",group:this.merchantGroup,radius:1.85,defaultPos:{x:e.x,z:e.z,rot:.45},zoneId:"merchant",visible:()=>!0},farm1:{id:"farm1",label:"\u{1F331} \u7B2C\u4E00\u8FB2\u7530",group:this.farmGroup,radius:2.35,pairGroup:"farm",snapStepX:4.8,snapStepZ:3.85,defaultPos:{x:-2.4,z:-1.8,rot:0},zoneId:"farm",visible:()=>!0},farm2:{id:"farm2",label:"\u{1F33E} \u7B2C\u4E8C\u8FB2\u7530",group:this.secondFarmGroup,radius:2.35,pairGroup:"farm",snapStepX:4.8,snapStepZ:3.85,defaultPos:{x:2.4,z:-1.8,rot:0},zoneId:null,visible:()=>!!this.store?.hasSecondFarm?.()},pasture1:{id:"pasture1",label:"\u{1F95A} \u7B2C\u4E00\u7267\u5834",group:this.firstPastureGroup,radius:2.55,pairGroup:"pasture",snapStepX:this._getPastureHw(1)+this._getPastureHw(2),snapStepZ:4.5,defaultPos:{x:t,z:5.2,rot:0},zoneId:"animals",visible:()=>!0},pasture2:{id:"pasture2",label:"\u{1F3E1} \u7B2C\u4E8C\u7267\u5834",group:this.secondPastureGroup,radius:2.55,pairGroup:"pasture",snapStepX:this._getPastureHw(1)+this._getPastureHw(2),snapStepZ:4.5,defaultPos:{x:n,z:5.2,rot:0},zoneId:null,visible:()=>!!this.store?.hasSecondPen?.()},forest:{id:"forest",label:"\u{1F332} \u5CF6\u5DBC\u6797\u5834",group:this.forestGroup,radius:2.35,defaultPos:{x:6.6,z:5.2,rot:0},zoneId:"forest",visible:()=>!0}};return(this.pineTrees||[]).forEach(r=>{i[r.id]={id:r.id,label:r.label,group:r.group,radius:1.05,pairGroup:"tree",snapStepX:2.25,snapStepZ:2.25,defaultPos:r.defaultPos,zoneId:null,isTree:!0,visible:()=>!this.store?.camp?.campLayout?.[r.id]?.removed}}),this.placedDecorGroups.forEach((r,o)=>{if(r.furnId){let l=In.find(a=>a.id===r.furnId),h=Ws[r.furnId]?.radius||.95;i[o]={id:o,label:`${l?.icon||"\u{1FA91}"} ${l?.name||"\u81EA\u88FD\u5BB6\u5177"}`,group:r.group,radius:h,defaultPos:{x:r.data.x,z:r.data.z,rot:r.data.rot||0},zoneId:null,isPlacedDecor:!0,isPlacedFurn:!0,visible:()=>!0}}else{let l=At[r.treeId]?.name||"\u88DD\u98FE\u6A39",h=At[r.treeId]?.icon||"\u{1F332}";i[o]={id:o,label:`${h} ${l}`,group:r.group,radius:1.05,pairGroup:"tree",snapStepX:2.25,snapStepZ:2.25,defaultPos:{x:r.data.x,z:r.data.z,rot:r.data.rot||0},zoneId:null,isPlacedDecor:!0,visible:()=>!0}}}),i}getBuildLayoutOccupiedPads(){let e=this.getBuildSpecs(),t=this.store?.camp?.campLayout||{},n=[];return Object.values(e).forEach(i=>{if(!i.visible())return;let r=i.isPlacedDecor?null:t[i.id],o=r&&Number.isFinite(Number(r.x))?Number(r.x):i.group?i.group.position.x:i.defaultPos.x,l=r&&Number.isFinite(Number(r.z))?Number(r.z):i.group?i.group.position.z:i.defaultPos.z,h=i.radius+.45;n.push({x:o,z:l,rx:h,rz:h})}),n}applyCampLayout(){let e=this.getBuildSpecs(),t=this.store?.camp?.campLayout||{};if(Object.values(e).forEach(n=>{if(!n.group)return;let i=n.isPlacedDecor?null:t[n.id];if(n.isTree&&(n.group.visible=!(i&&i.removed),!n.group.visible))return;let r=i&&Number.isFinite(Number(i.x))?Number(i.x):n.defaultPos.x,o=i&&Number.isFinite(Number(i.z))?Number(i.z):n.defaultPos.z,l=i&&Number.isFinite(Number(i.rot))?Number(i.rot):n.defaultPos.rot,h=this.getGrassHeight?this.getGrassHeight(r,o):0;if(n.group.position.set(r,h,o),n.group.rotation.y=l,n.zoneId){let a=wi.find(c=>c.id===n.zoneId);a&&a.pos.set(r,h,o)}n.id==="campfire"&&this.fireLight&&this.fireLight.position.set(r,h+1.2,o)}),this.buildSelectedId&&this._updateBuildHighlight(),this.activeFestival&&this.mode!=="build"){let n=JSON.stringify(t);this._lastFestLayoutSig!==n&&(this._lastFestLayoutSig=n,this._rebuildFestivalScenery())}}setBuildMode(e){this.mode==="tent"&&e||(this.mode=e?"build":"island",this.buildDragging=!1,this.buildDragLastValid=null,this.controls&&(this.controls.enabled=!0),this.labelsContainer&&(this.labelsContainer.style.display=e?"none":"block"),this.selectBuildItem(null),e||this._rebuildFestivalScenery())}selectBuildItem(e){let t=this.getBuildSpecs(),n=e&&t[e]&&t[e].visible()?t[e]:null;if(this.buildSelectedId=n?n.id:null,this._updateBuildHighlight(),this.callbacks.onBuildSelect){let i=n&&n.group?(Math.round((Number(n.group.rotation.y)||0)*180/Math.PI)%360+360)%360:0;this.callbacks.onBuildSelect(n?{id:n.id,label:n.label,isTree:!!n.isTree,isPlacedDecor:!!n.isPlacedDecor,isPlacedFurn:!!n.isPlacedFurn,rotDeg:i}:null)}}setSelectedBuildRotationDeg(e,t=!0){if(!this.buildSelectedId)return 0;let i=this.getBuildSpecs()[this.buildSelectedId];if(!i||!i.group)return 0;let r=(Math.round(Number(e)||0)%360+360)%360;return i.group.rotation.y=r*(Math.PI/180),t&&this.saveCurrentCampLayout(),r}rotateSelectedBuildItem(){if(!this.buildSelectedId)return 0;let t=this.getBuildSpecs()[this.buildSelectedId];if(!t||!t.group)return 0;let n=Math.round((Number(t.group.rotation.y)||0)*180/Math.PI);return this.setSelectedBuildRotationDeg(n+15,!0)}removeSelectedBuildItem(){if(!this.buildSelectedId)return;let t=this.getBuildSpecs()[this.buildSelectedId];!t||!t.isTree&&!t.isPlacedDecor||!t.group||(t.isTree?(t.group.visible=!1,this.saveCurrentCampLayout(t.id),this.store.chopNativePine()):t.isPlacedDecor&&(this.store.chopDecorTree(t.id),this.syncFromState()),this.selectBuildItem(null))}storeSelectedBuildItem(){if(!this.buildSelectedId)return;let t=this.getBuildSpecs()[this.buildSelectedId];!t||!t.isPlacedDecor||(this.store.storeDecorTree(t.id),this.syncFromState(),this.selectBuildItem(null))}placeDecorItemFromCatalog(e){let t=this.getBuildSpecs(),n=this.airshipDockMeta||{x:-7.1,z:-12.1},i=Ws[e]?.radius||1.05,r=(c,d)=>{let u=Math.atan2(d,c),p=this._islandScaleFn?this._islandScaleFn(u):1,m=Math.max(4,14.2*p-i*.45);if(Math.hypot(c,d)>m||Math.hypot(c-n.x,d-n.z)<i+2.4)return!1;for(let g of Object.values(t)){if(!g.visible()||!g.group)continue;let f=(i+g.radius)*.88;if(Math.hypot(c-g.group.position.x,d-g.group.position.z)<f)return!1}return!0},o=0,l=0,h=r(0,0);if(!h)e:for(let c=1.6;c<=12;c+=1.2){let d=Math.max(8,Math.round(2*Math.PI*c/1.4));for(let u=0;u<d;u++){let p=u/d*Math.PI*2,m=Math.round(Math.cos(p)*c*100)/100,g=Math.round(Math.sin(p)*c*100)/100;if(r(m,g)){o=m,l=g,h=!0;break e}}}if(!h)return this.store.toast("\u26A0\uFE0F \u5CF6\u4E0A\u66AB\u7121\u7A7A\u4F4D\u53EF\u653E\u7F6E\u64FA\u8A2D"),null;let a=this.store.placeDecorTree(e,o,l,0);return!a||!a.uid?null:(this.syncFromState(),this.selectBuildItem(a.uid),a.uid)}resetCampLayout(){this.store.resetCampLayout(),this.applyCampLayout(),this.selectBuildItem(null),this._rebuildFestivalScenery(),this.store.toast("\u21BA \u5DF2\u6062\u5FA9\u9810\u8A2D\u71DF\u5730\u914D\u7F6E")}_applyBuildSnap(e,t,n){let i=this.getBuildSpecs(),r=t,o=n,l=null;if(e.pairGroup){let h=1.05;for(let a of Object.values(i)){if(a.id===e.id||!a.visible()||!a.group||a.pairGroup!==e.pairGroup)continue;let c=a.group.position.x,d=a.group.position.z,u=e.snapStepX||e.radius+a.radius,p=e.snapStepZ||e.radius+a.radius;if(Math.hypot(t-c,n-d)>Math.max(u,p)+1.6)continue;let m=a.group.rotation.y,g=Math.cos(m),f=Math.sin(m),x=[[c+u*g,d-u*f],[c-u*g,d+u*f],[c+p*f,d+p*g],[c-p*f,d-p*g]];for(let[y,v]of x){let b=Math.hypot(t-y,n-v);b<h&&(h=b,r=y,o=v,l=m)}}}if(l===null)for(let h of Object.values(i))h.id===e.id||!h.visible()||!h.group||e.pairGroup&&h.pairGroup!==e.pairGroup||!e.pairGroup&&Math.hypot(t-h.group.position.x,n-h.group.position.z)>6.5||(Math.abs(r-h.group.position.x)<.32&&(r=h.group.position.x),Math.abs(o-h.group.position.z)<.32&&(o=h.group.position.z));return{x:r,z:o,snappedRot:l}}isBuildSpotValid(e,t,n){let i=this.getBuildSpecs(),r=i[e];if(!r)return!1;let o=Math.atan2(n,t),l=this._islandScaleFn?this._islandScaleFn(o):1,h=Math.max(4,14.2*l-r.radius*.45);if(Math.hypot(t,n)>h)return!1;for(let c of Object.values(i)){if(c.id===e||!c.visible()||!c.group)continue;let d=r.pairGroup&&c.pairGroup===r.pairGroup?.78:.88,u=(r.radius+c.radius)*d;if(Math.hypot(t-c.group.position.x,n-c.group.position.z)<u)return!1}let a=this.airshipDockMeta||{x:-7.1,z:-12.1};return!(Math.hypot(t-a.x,n-a.z)<r.radius+2.4)}saveCurrentCampLayout(e=null){let t=this.getBuildSpecs(),n=this.store?.camp?.campLayout||{},i={};Object.values(t).forEach(r=>{if(!r.group)return;let o=Math.round(r.group.position.x*100)/100,l=Math.round(r.group.position.z*100)/100,h=Math.round(r.group.rotation.y*1e3)/1e3;if(r.isPlacedDecor){this.store.updateDecorTreeTransform(r.id,o,l,h);return}let a=r.isTree&&(r.id===e||!r.group.visible||!!(n[r.id]?.removed&&!r.group.visible));i[r.id]={x:o,z:l,rot:h,...a?{removed:!0}:{}}}),this.store.saveCampLayout(i)}_updateBuildHighlight(e=!0){if(!this.buildHighlightMesh){let n=new br(.88,1,36);n.rotateX(-Math.PI/2);let i=new Pt({color:3003583,side:Ln,transparent:!0,opacity:.9});this.buildHighlightMesh=new w(n,i),this.buildHighlightMesh.visible=!1,this.islandGroup.add(this.buildHighlightMesh)}if(this.mode!=="build"||!this.buildSelectedId){this.buildHighlightMesh.visible=!1;return}let t=this.getBuildSpecs()[this.buildSelectedId];if(!t||!t.group){this.buildHighlightMesh.visible=!1;return}this.buildHighlightMesh.visible=!0,this.buildHighlightMesh.position.set(t.group.position.x,t.group.position.y+.14,t.group.position.z),this.buildHighlightMesh.scale.setScalar(t.radius),this.buildHighlightMesh.material.color.setHex(e?3003583:15680580)}_rebuildFestivalScenery(){this.activeFestival&&(this._attachedSnowHolders&&this._attachedSnowHolders.length&&(this._attachedSnowHolders.forEach(e=>{Vn(e),e.parent&&e.parent.remove(e)}),this._attachedSnowHolders=[]),this.festivalGroup&&(Vn(this.festivalGroup),this.islandGroup.remove(this.festivalGroup),this.festivalGroup=null),this.festivalPoints&&(this.scene.remove(this.festivalPoints),this.festivalPoints.geometry&&this.festivalPoints.geometry.dispose(),this.festivalPoints.material&&this.festivalPoints.material.dispose(),this.festivalPoints=null),this.festivalSkyLanterns&&this.festivalSkyLanterns.length&&this.festivalSkyLanterns.forEach(e=>{e.parent&&e.parent.remove(e)}),this.festivalSkyLanterns=[],this._buildFestivalScenery())}_bindEvents(){window.addEventListener("resize",()=>this._updateCameraPose());let e=0,t=0,n=null,i=new N;this.canvas.addEventListener("pointercancel",r=>{n===r.pointerId&&(n=null)}),this.canvas.addEventListener("pointerdown",r=>{if(n=r.pointerId,e=r.clientX,t=r.clientY,this.mode!=="build")return;let o=this.canvas.getBoundingClientRect();this.pointer.x=(r.clientX-o.left)/o.width*2-1,this.pointer.y=-((r.clientY-o.top)/o.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);let h=this.raycaster.intersectObjects(this.zoneHitMeshes,!1).find(a=>a.object.userData.buildId)?.object.userData.buildId||null;if(h){this.buildSelectedId!==h&&this.selectBuildItem(h);let a=this.getBuildSpecs()[h];a&&a.group&&(this.buildDragging=!0,this.buildDragLastValid={x:a.group.position.x,z:a.group.position.z},this.controls&&(this.controls.enabled=!1))}}),this.canvas.addEventListener("pointermove",r=>{if(this.mode!=="build"||!this.buildDragging||!this.buildSelectedId)return;let o=this.canvas.getBoundingClientRect();if(this.pointer.x=(r.clientX-o.left)/o.width*2-1,this.pointer.y=-((r.clientY-o.top)/o.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),!this.raycaster.ray.intersectPlane(this.buildGroundPlane,i))return;let l=this.getBuildSpecs()[this.buildSelectedId];if(!l||!l.group)return;let h=Math.atan2(i.z,i.x),a=this._islandScaleFn?this._islandScaleFn(h):1,c=Math.max(4,14.2*a-l.radius*.45),d=Math.hypot(i.x,i.z),u=d>c?i.x/d*c:i.x,p=d>c?i.z/d*c:i.z,m=this._applyBuildSnap(l,u,p),g=m.x,f=m.z,x=this.getGrassHeight?this.getGrassHeight(g,f):0;if(l.group.position.set(g,x,f),m.snappedRot!==null&&Math.abs(l.group.rotation.y-m.snappedRot)>.001&&(l.group.rotation.y=m.snappedRot,this.callbacks.onBuildSelect)){let v=(Math.round((m.snappedRot||0)*180/Math.PI)%360+360)%360;this.callbacks.onBuildSelect({id:l.id,label:l.label,isTree:!!l.isTree,rotDeg:v})}if(l.zoneId){let v=wi.find(b=>b.id===l.zoneId);v&&v.pos.set(g,x,f)}l.id==="campfire"&&this.fireLight&&this.fireLight.position.set(g,x+1.2,f);let y=this.isBuildSpotValid(l.id,g,f);this._updateBuildHighlight(y)}),this.canvas.addEventListener("pointerup",r=>{if(n!==r.pointerId)return;if(n=null,this.mode==="build"){if(this.buildDragging&&this.buildSelectedId){let h=this.getBuildSpecs()[this.buildSelectedId];if(this.buildDragging=!1,this.controls&&(this.controls.enabled=!0),h&&h.group){if(!this.isBuildSpotValid(h.id,h.group.position.x,h.group.position.z)&&this.buildDragLastValid){let c=this.buildDragLastValid.x,d=this.buildDragLastValid.z,u=this.getGrassHeight?this.getGrassHeight(c,d):0;if(h.group.position.set(c,u,d),h.zoneId){let p=wi.find(m=>m.id===h.zoneId);p&&p.pos.set(c,u,d)}h.id==="campfire"&&this.fireLight&&this.fireLight.position.set(c,u+1.2,d),this.store.toast("\u26A0\uFE0F \u6B64\u8655\u8207\u5176\u4ED6\u8A2D\u65BD\u6216\u908A\u754C\u91CD\u758A")}else this.saveCurrentCampLayout();this._updateBuildHighlight(!0)}this.buildDragLastValid=null;return}if(Math.hypot(r.clientX-e,r.clientY-t)<=8){let h=this.canvas.getBoundingClientRect();this.pointer.x=(r.clientX-h.left)/h.width*2-1,this.pointer.y=-((r.clientY-h.top)/h.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);let c=this.raycaster.intersectObjects(this.zoneHitMeshes,!1).find(d=>d.object.userData.buildId)?.object.userData.buildId||null;this.selectBuildItem(c)}return}if(Math.hypot(r.clientX-e,r.clientY-t)>8)return;let o=this.canvas.getBoundingClientRect();if(this.pointer.x=(r.clientX-o.left)/o.width*2-1,this.pointer.y=-((r.clientY-o.top)/o.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),this.mode==="tent"){let h=this.raycaster.intersectObjects(this.tentHitMeshes,!0);h.length>0&&h[0].object.userData.tentObj&&this.callbacks.onTentObjectClick&&this.callbacks.onTentObjectClick(h[0].object.userData.tentObj);return}let l=this.raycaster.intersectObjects(this.zoneHitMeshes,!1);l.length>0&&l[0].object.userData.zoneId&&this.callbacks.onZoneInteract&&this.callbacks.onZoneInteract(l[0].object.userData.zoneId)})}_updateAnimations(e){if(this.mode==="tent")return;if(this.flameParts.forEach((n,i)=>{let r=.86+Math.sin(this.elapsed*(8.5+i*2.4)+i*1.3)*.18,o=.94+Math.cos(this.elapsed*(6+i*1.9)+i)*.08;n.scale.set(o,r,o),n.rotation.x=Math.sin(this.elapsed*(4.5+i)+i)*.09}),this.flameSparks&&this.flameSparks.forEach(n=>{let i=(this.elapsed*.9+n.userData.phase)%1.4;n.position.y=.45+i*.95,n.position.x=n.userData.baseX+Math.sin(this.elapsed*5+n.userData.phase)*.08,n.position.z=n.userData.baseZ+Math.cos(this.elapsed*4.5+n.userData.phase)*.08;let r=Math.max(.05,1-i/1.4);n.scale.setScalar(r)}),je.water&&(je.water.offset.y+=e*.85),this.swayingFlora&&this.swayingFlora.forEach(n=>{n.group.rotation.z=Math.sin(this.elapsed*2.1+n.phase)*n.amp,n.group.rotation.x=Math.cos(this.elapsed*1.6+n.phase*.7)*(n.amp*.65)}),this.distantIslands&&this.distantIslands.forEach(n=>{n.position.y=n.userData.baseY+Math.sin(this.elapsed*.75+n.userData.phase)*.35}),this.distantSpinners&&this.distantSpinners.forEach(n=>{n.mesh.rotation.y+=e*n.speed}),this.festivalPoints&&this.festivalPoints.geometry){let n=this.festivalPoints.geometry.getAttribute("position"),{mode:i,speeds:r,count:o}=this.festivalPoints.userData;for(let l=0;l<o;l++){let h=n.getX(l),a=n.getY(l),c=r[l]||1;i==="rise"?(a+=e*c,a>14&&(a=-1)):(a-=e*c,a<-2&&(a=16)),h+=Math.sin(this.elapsed*.9+l*.7)*e*.25,n.setXY(l,h,a)}n.needsUpdate=!0}if(this.festivalSkyLanterns&&this.festivalSkyLanterns.length&&this.festivalSkyLanterns.forEach(n=>{n.position.y+=e*n.userData.speed,n.position.x=n.userData.baseX+Math.sin(this.elapsed*.7+n.userData.phase)*.45,n.position.y>16&&(n.position.y=.5)}),this.airshipMesh){let n=this.airshipBaseY||2.6;this.airshipMesh.position.y=n+Math.sin(this.elapsed*1.35)*.14,this.airshipMesh.rotation.z=Math.sin(this.elapsed*.85)*.025,this.airshipMesh.rotation.x=Math.cos(this.elapsed*1.05)*.018}this.airshipProps&&this.airshipProps.length?this.airshipProps.forEach(n=>{n.rotation.x+=e*12}):this.airshipProp&&(this.airshipProp.rotation.x+=e*11),this.fireLight.intensity=2.3+Math.sin(this.elapsed*11)*.45,this.crystals.forEach((n,i)=>{n.rotation.y+=e*(.4+i%2*.2)}),this.clouds.forEach(n=>{n.userData.angle+=n.userData.speed*e,n.position.x=Math.cos(n.userData.angle)*n.userData.dist,n.position.z=Math.sin(n.userData.angle)*n.userData.dist}),this.eggsGroup.children.forEach((n,i)=>{n.rotation.z=Math.sin(this.elapsed*(n.userData.wobble||1.5)+i)*.16}),this.secondPastureEggsGroup&&this.secondPastureEggsGroup.children.forEach((n,i)=>{n.rotation.z=Math.sin(this.elapsed*(n.userData.wobble||1.5)+i)*.16});let t=this.pastureBounds||{minX:-1.62,maxX:1.62,minZ:-1.36,maxZ:1.36};this.animalActors.forEach((n,i)=>{let r=n.bounds||t,o=r.maxX-r.minX,l=r.maxZ-r.minZ;if(n.wait-=e,n.wait<=0){let M=n.mesh.position.x,E=n.mesh.position.z;for(let T=0;T<14;T++){let A=r.minX+Math.random()*o,C=r.minZ+Math.random()*l;if(n.nestCenter&&Math.hypot(A-n.nestCenter[0],C-n.nestCenter[1])<.85+n.radius)continue;let S=!0;for(let H=0;H<this.animalActors.length;H++){if(H===i)continue;let _=this.animalActors[H];if(_.group!==n.group)continue;let P=n.radius+_.radius+.22;if(Math.hypot(A-_.mesh.position.x,C-_.mesh.position.z)<P||Math.hypot(A-_.target.x,C-_.target.z)<P){S=!1;break}}if(S){M=A,E=C;break}}n.target.set(M,.08,E),n.wait=2.4+Math.random()*3.2}let h=n.target.x-n.mesh.position.x,a=n.target.z-n.mesh.position.z,c=Math.hypot(h,a),{headGroup:d,tail:u,statusSprite:p,legs:m,wings:g,headBaseY:f,headBaseZ:x}=n.mesh.userData,y=n.animalId,v=y==="chicken"||y==="duck",b=Math.min(1,e*8);if(c>.12){let M=y==="cow"?.5:y==="duck"?.56:y==="sheep"?.6:y==="chicken"?.64:.7,E=y==="cow"?5.2:y==="duck"?7.2:y==="sheep"?6.6:y==="chicken"?8.8:7.8,T=Math.min(c,e*M);n.mesh.position.x+=h/c*T,n.mesh.position.z+=a/c*T;let C=Math.atan2(h,a)-n.mesh.rotation.y;for(;C>Math.PI;)C-=Math.PI*2;for(;C<-Math.PI;)C+=Math.PI*2;n.mesh.rotation.y+=C*b,n.gaitPhase=(n.gaitPhase||0)+e*E;let S=n.gaitPhase,H=Math.abs(Math.sin(S))*(y==="cow"?.012:y==="duck"?.016:.014);if(n.mesh.position.y=.08+H,v){let _=y==="duck"?.42:.48;m?.l&&(m.l.rotation.x=Math.sin(S)*_),m?.r&&(m.r.rotation.x=Math.sin(S+Math.PI)*_);let P=Math.sin(S)*(y==="duck"?.12:.045);if(n.mesh.rotation.z+=(P-n.mesh.rotation.z)*b,g?.length)for(let L of g)L.mesh.rotation.z=L.baseZ+L.side*Math.sin(S)*(y==="duck"?.08:.04);if(d){if(y==="chicken"){let L=Math.sin(S*2);d.position.z=(x||.15)+L*.032,d.position.y=(f||.42)+Math.abs(Math.cos(S))*.012,d.rotation.x+=(L*.12-d.rotation.x)*b}else d.position.z=x||.15,d.position.y=f||.42,d.rotation.x+=(Math.sin(S*2)*.06-d.rotation.x)*b;d.rotation.y+=(0-d.rotation.y)*b}}else{let _=y==="cow"?.34:y==="sheep"?.4:.44,P=S,L=y==="cow"?S+Math.PI*.5:S,G=S+Math.PI,X=y==="cow"?S+Math.PI*1.5:S+Math.PI;m?.fl&&(m.fl.rotation.x=Math.sin(P)*_),m?.br&&(m.br.rotation.x=Math.sin(L)*_),m?.fr&&(m.fr.rotation.x=Math.sin(G)*_),m?.bl&&(m.bl.rotation.x=Math.sin(X)*_);let B=Math.sin(S)*(y==="cow"?.035:.045);if(n.mesh.rotation.z+=(B-n.mesh.rotation.z)*b,d){d.position.z=x||.26,d.position.y=f||.44;let O=.06+Math.sin(S*2)*(y==="cow"?.055:.075);d.rotation.x+=(O-d.rotation.x)*b,d.rotation.y+=(Math.sin(S)*.04-d.rotation.y)*b}}}else{if(n.mesh.position.y+=(.08-n.mesh.position.y)*b,n.mesh.rotation.z+=(0-n.mesh.rotation.z)*b,m)for(let E of Object.values(m))E.rotation.x+=(0-E.rotation.x)*b;if(g?.length)for(let E of g)E.mesh.rotation.z+=(E.baseZ-E.mesh.rotation.z)*b;n.idleTimer=(n.idleTimer??2.2)-e,n.idleTimer<=0&&(n.idleMode=n.idleMode==="graze"?"look":"graze",n.idleTimer=n.idleMode==="graze"?2.6+Math.random()*2.8:1.6+Math.random()*2);let M=this.elapsed*2.4+i*1.7;if(d){d.position.z+=((x??d.position.z)-d.position.z)*b,d.position.y+=((f??d.position.y)-d.position.y)*b;let E=0,T=0;n.idleMode==="graze"?v?(E=Math.sin(M*2.8)>-.2?.62+Math.max(0,Math.sin(M*7.5))*.34:.18,T=Math.sin(M*.9)*.24):y==="pig"?(E=.56+Math.sin(M*3.8)*.14,T=Math.sin(M*2.7)*.22):(E=.68+Math.sin(M*3.6)*.08,T=Math.sin(M*.75)*.22):(E=.04+Math.sin(M*.9)*.06,T=Math.sin(M*.65)*.36),d.rotation.x+=(E-d.rotation.x)*Math.min(1,e*5.5),d.rotation.y+=(T-d.rotation.y)*Math.min(1,e*4.5)}}u&&(y==="cow"||y==="sheep"||y==="pig"?u.rotation.z=Math.sin(this.elapsed*(c>.12?6.5:4.2)+i*2.1)*.32:v&&(u.rotation.x=Math.sin(this.elapsed*4+i)*(c>.12?.12:.05))),p&&(p.position.y=1.15+Math.sin(this.elapsed*3.4+i)*.06)});for(let n=0;n<this.animalActors.length;n++)for(let i=n+1;i<this.animalActors.length;i++){let r=this.animalActors[n],o=this.animalActors[i];if(r.group!==o.group)continue;let l=o.mesh.position.x-r.mesh.position.x,h=o.mesh.position.z-r.mesh.position.z,a=Math.hypot(l,h),c=r.radius+o.radius+.16;if(a<c){a<.001&&(l=1,h=0,a=1);let d=(c-a)*.5,u=l/a,p=h/a;r.mesh.position.x-=u*d,r.mesh.position.z-=p*d,o.mesh.position.x+=u*d,o.mesh.position.z+=p*d,(Math.hypot(r.target.x-o.mesh.position.x,r.target.z-o.mesh.position.z)<c||Math.hypot(r.target.x-r.mesh.position.x,r.target.z-r.mesh.position.z)<.35)&&(r.target.set(r.mesh.position.x,.08,r.mesh.position.z),r.wait=Math.max(r.wait,1.2+Math.random()*1.5)),(Math.hypot(o.target.x-r.mesh.position.x,o.target.z-r.mesh.position.z)<c||Math.hypot(o.target.x-o.mesh.position.x,o.target.z-o.mesh.position.z)<.35)&&(o.target.set(o.mesh.position.x,.08,o.mesh.position.z),o.wait=Math.max(o.wait,1.2+Math.random()*1.5))}}this.animalActors.forEach(n=>{let i=n.bounds||t;if(n.mesh.position.x=ht.clamp(n.mesh.position.x,i.minX,i.maxX),n.mesh.position.z=ht.clamp(n.mesh.position.z,i.minZ,i.maxZ),n.nestCenter){let r=n.mesh.position.x-n.nestCenter[0],o=n.mesh.position.z-n.nestCenter[1],l=Math.hypot(r,o),h=.8+n.radius;l<h&&l>.001&&(n.mesh.position.x=n.nestCenter[0]+r/l*h,n.mesh.position.z=n.nestCenter[1]+o/l*h)}n.target.x=ht.clamp(n.target.x,i.minX,i.maxX),n.target.z=ht.clamp(n.target.z,i.minZ,i.maxZ)})}_updateLabelPositions(){if(this.mode!=="island")return;let e=this._viewportW||window.innerWidth,t=this._viewportH||window.innerHeight,n=this._labelTmpVec||(this._labelTmpVec=new N),i=this._labelCache||(this._labelCache=new Map);wi.forEach(r=>{let o=this.zoneLabels[r.id];if(!o)return;n.set(r.pos.x,r.labelY??2.2,r.pos.z).project(this.camera);let l=n.z>1,h=i.get(r.id);if(l)(!h||!h.hidden)&&(o.style.opacity="0",o.style.pointerEvents="none",i.set(r.id,{hidden:!0,x:-9999,y:-9999}));else{let a=Math.round((n.x*.5+.5)*e*2)*.5,c=Math.round((-n.y*.5+.5)*t*2)*.5;(!h||h.hidden)&&(o.style.opacity="1",o.style.pointerEvents="auto"),(!h||h.hidden||Math.abs(a-h.x)>=.5||Math.abs(c-h.y)>=.5)&&(o.style.transform=`translate(-50%, -50%) translate(${a}px, ${c}px)`,i.set(r.id,{hidden:!1,x:a,y:c}))}})}_animate(){requestAnimationFrame(()=>this._animate());let e=this.clock.getDelta();if(this._contextLost||document.visibilityState==="hidden")return;let t=performance.now();this._accumDt=Math.min(.1,(this._accumDt||0)+e);let n=!!document.querySelector(".modal-backdrop.active"),i=0;if(n?i=100:this._isTouch&&(i=t-(this._lastCamInteractAt||0)<400||this.buildDragging?22:33),i>0&&t-(this._lastRenderAt||0)<i)return;this._lastRenderAt=t;let r=Math.min(.06,this._accumDt);if(this._accumDt=0,this.elapsed+=r,this._updateAnimations(r),this.tentCtrl&&this.tentCtrl.update(r,this.elapsed),this.controls){if(this.mode!=="tent"){let l=this.controls.target.x,h=this.controls.target.z,a=ht.clamp(l,-11,11),c=ht.clamp(h,-11,11);(a!==l||c!==h)&&(this.camera.position.x+=a-l,this.camera.position.z+=c-h,this.controls.target.x=a,this.controls.target.z=c),this.controls.target.y!==0&&(this.camera.position.y-=this.controls.target.y,this.controls.target.y=0)}this.controls.update()}n||(this._shadowFrameCounter=(this._shadowFrameCounter||0)+1,this._shadowFrameCounter%3===0&&(this.renderer.shadowMap.needsUpdate=!0));let o=this.mode==="tent";for(let l=0;l<this.scene.children.length;l++){let h=this.scene.children[l];h.isPoints&&(h.visible=!o&&(h!==this.stars||this.store?.skyMode==="night"))}if(this.festivalSkyLanterns&&this.festivalSkyLanterns.length)for(let l of this.festivalSkyLanterns)l.visible=!o;this.renderer.render(this.scene,this.camera),this._updateLabelPositions()}};var la={egg_chicken:`<svg viewBox="0 0 48 48" fill="none">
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
  </svg>`};function m0(s){return`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="43" rx="12" ry="2.5" fill="#000" opacity="0.22"/>
    <rect x="9" y="8" width="30" height="34" rx="5" fill="#e7cfa8" stroke="#78350f" stroke-width="2"/>
    <path d="M9 14 H39" stroke="#92400e" stroke-width="1.6"/>
    <rect x="12" y="17" width="24" height="21" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
    <g transform="translate(12 16) scale(0.5)">${s.replace(/<svg[^>]*>|<\/svg>/g,"").replace(/id="ic_/g,'id="seed_ic_').replace(/url\(#ic_/g,"url(#seed_ic_")}</g>
    <circle cx="36" cy="37" r="6.5" fill="#22c55e" stroke="#14532d" stroke-width="1.6"/>
    <path d="M36 40 V34 M36 36 Q39 33 40 35" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`}function dt(s,e="\u{1F4E6}",t=""){let n=t?`rpg-svg-icon sz-${t}`:"rpg-svg-icon";if(la[s])return`<span class="${n}">${la[s]}</span>`;if(s.startsWith("seed_")){let i="crop_"+s.slice(5);if(la[i])return`<span class="${n}">${m0(la[i])}</span>`}return`<span class="rpg-emoji-fallback">${e}</span>`}var Ee=s=>document.getElementById(s),K=new sa,st=null,Kt=null,bi="buy";var Xs="campfire",Qi=null;function _n(s){let e=Ee("toast");e&&(e.textContent=s,e.classList.add("show"),clearTimeout(_n._t),_n._t=setTimeout(()=>e.classList.remove("show"),2600))}K.onToast(_n);function Rd(){Ee("hudCoins").textContent=K.coins.toLocaleString(),Ee("hudName").textContent=K.nickname||"\u6C42\u751F\u5192\u96AA\u8005";let s=Object.values(K.camp.bag).reduce((c,d)=>c+(Number(d)||0),0);Ee("hudBagCount").textContent=String(s);let e=Ee("hudFriendBadge");if(e){let c=Number(K.unreadSocial||0);e.textContent=c>9?"9+":String(c),e.style.display=c>0?"inline-block":"none"}let t=Ee("hudRadarCount");if(t){let c=Number(K.onlineCount||0);t.textContent=c>0?`${c}\u4EBA`:"\u5728\u7DDA"}let n=new Date,i=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,r=Ee("btnDailyClaim");if(r){let c=K.lastClaimDate===i;r.textContent=c?"\u2705 \u5DF2\u7C3D\u5230":"\u{1FA82} \u7C3D\u5230 +100",r.className=`hud-mini-btn ${c?"done":"ready"}`}let o=Ee("btnReliefClaim");if(o){let c=K.coins<50;o.textContent=c?"\u{1F6DF} \u9818\u6551\u6FDF +100":"\u{1F6DF} \u6551\u6FDF\u91D1",o.className=`hud-mini-btn ${c?"relief-ready":"done"}`}let l=!!(K.isVisiting&&K.isVisiting());document.body.classList.toggle("is-visiting",l);let h=Ee("visitModeBanner");if(h)if(l){let c=K.getVisitLimits();h.style.display="flex";let d=Ee("visitBannerTitle"),u=Ee("visitBannerLimits");d&&(d.textContent=`\u{1F3E1} \u6B63\u5728\u62DC\u8A2A\u300C${K.visitHost.hostNick}\u300D\u7684\u71DF\u5730`),u&&(u.textContent=`\u{1F4A7} \u5E6B\u6F86 ${c.waterLeft}/15 \xB7 \u{1F90F} \u5077\u83DC ${c.stealLeft}/10`)}else h.style.display="none";let a=Ee("btnExitVisitBottom");a&&(a.style.display=l?"inline-flex":"none")}function Si(){let s=!!Qi;ca();let e=Ee("feedPromptBackdrop"),t=Ee("feedPromptBody");e&&e.classList.contains("active")&&typeof window.__lockCampNewPage=="function"&&window.__lockCampNewPage(320),e&&e.classList.remove("active"),t&&(t.innerHTML=""),s&&Xn()}function $n(){let s=Ee("modalBackdrop")?.classList.contains("active");Si(),Kt=null,Ee("modalBackdrop").classList.remove("active"),Ee("modalBody").innerHTML="",ca(),s&&typeof window.__lockCampNewPage=="function"&&window.__lockCampNewPage(320)}var Hd=0;function Mn(s,e,t){let n=Ee("modalBackdrop")?.classList.contains("active"),i=Kt?.type;Hd=Date.now(),Kt={type:s,title:e,renderFn:t},Ee("modalTitle").textContent=typeof e=="function"?e():e,Ee("modalBackdrop").classList.add("active"),(!n||i!==s)&&typeof window.__lockCampNewPage=="function"&&window.__lockCampNewPage(420),t()}function Xn(){Kt&&typeof Kt.renderFn=="function"&&(typeof Kt.title=="function"&&(Ee("modalTitle").textContent=Kt.title()),Kt.renderFn())}var Rr="sweet_potato";function g0(){K.markVisitorsSeen(),Mn("visitorLogs","\u{1F4DC} \u71DF\u5730\u8A2A\u5BA2\u7D00\u9304",()=>{let s=Ee("modalBody"),e=Array.isArray(K.camp.visitorLogs)?K.camp.visitorLogs:[];if(e.length===0){s.innerHTML='<div class="panel-tip">\u76EE\u524D\u9084\u6C92\u6709\u597D\u53CB\u4F86\u62DC\u8A2A\u904E\u4F60\u7684\u71DF\u5730\uFF0C\u5FEB\u53BB\u300C\u{1F465} \u597D\u53CB\u300D\u6216\u300C\u{1F4E1} \u5728\u7DDA\u300D\u4E32\u9580\u5B50\u5427\uFF01</div>';return}s.innerHTML=`
      <div class="panel-tip">\u6700\u8FD1 25 \u7B46\u597D\u53CB\u4F86\u8A2A\u52D5\u614B\uFF08\u5E6B\u6F86\u6C34\u53EF\u8B93\u4F5C\u7269\u52A0\u901F 20%\uFF0C\u6210\u719F\u4F5C\u7269\u6700\u591A\u53EA\u6703\u88AB\u5077 1 \u6B21\u5594\uFF01\uFF09</div>
      <div class="visitor-log-list">
        ${e.map(t=>{let n=new Date(Number(t.at)||Date.now()),i=String(n.getHours()).padStart(2,"0"),r=String(n.getMinutes()).padStart(2,"0");return`
            <div class="visitor-log-item">
              <div style="font-size:12.5px;line-height:1.4;">${t.action==="steal"?`\u{1F977} <b>${escapeHtml(t.fromNick||t.fromId)}</b> \u5077\u8D70\u4E86 #${Number(t.plotIndex)+1} \u683C\u7684 ${t.cropIcon||"\u{1F331}"} ${escapeHtml(t.cropName||"\u4F5C\u7269")}`:`\u{1F4A7} <b>${escapeHtml(t.fromNick||t.fromId)}</b> \u5E6B #${Number(t.plotIndex)+1} \u683C\u7684 ${t.cropIcon||"\u{1F331}"} ${escapeHtml(t.cropName||"\u4F5C\u7269")} \u6F86\u6C34`}<div style="font-size:11px;color:#94a3b8;margin-top:2px;">${i}:${r}</div></div>
              ${t.fromId?`<button type="button" class="btn-secondary btn-xs" data-visit-back="${escapeHtml(t.fromId)}" data-visit-nick="${escapeHtml(t.fromNick||t.fromId)}">\u{1F3E1} \u56DE\u8A2A</button>`:""}
            </div>
          `}).join("")}
      </div>
    `,s.querySelectorAll("[data-visit-back]").forEach(t=>{t.onclick=()=>{let n=t.dataset.visitBack,i=t.dataset.visitNick||n;$n();try{window.parent&&window.parent!==window&&typeof window.parent.visitFriendCamp=="function"?window.parent.visitFriendCamp(n,i):_n("\u8ACB\u5F9E\u4E0A\u65B9\u300C\u{1F465} \u597D\u53CB\u300D\u540D\u55AE\u9EDE\u64CA\u62DC\u8A2A\uFF01")}catch{}}})})}function Ad(){if(K.isVisiting()){let e=K.visitHost.hostNick;Mn("farm",()=>`\u{1F3E1} ${e} \u7684\u8FB2\u7530\uFF08\u53EF\u5E6B\u6F86\u6C34\uFF0F\u5077\u83DC\uFF09`,()=>{let t=Ee("modalBody"),n=Date.now(),i=K.hasSecondFarm(),r=K.getVisitLimits(K.visitHost.hostId),o=(d,u)=>{if(!K.isPlotUnlocked(u))return'<div class="plot-card locked"><div>\u{1F512}</div><small>\u672A\u958B\u58BE</small></div>';if(!d.cropId||!wt[d.cropId])return`<div class="plot-card empty"><div>\u{1F7EB}</div><small>\u7A7A\u5730 #${u+1}</small></div>`;let p=wt[d.cropId],m=K.getPlotProgress(d,n);if(m.state==="ready"){let g=(Number(d.stolenCount)||0)>=1||r.stolenPlots.includes(u);return`
            <div class="plot-card ready">
              <div class="plot-icon">${dt(`crop_${p.id}`,p.icon,"plot")}</div>
              <div class="plot-title">${p.name}</div>
              <small class="ready-tag">\u2728 \u5DF2\u6210\u719F</small>
              ${g?'<span class="watered-badge" style="color:#fda4af;">\u{1F977} \u5DF2\u88AB\u5077\u904E</span>':`<button type="button" class="btn-gold btn-tiny" data-steal="${u}">\u{1F90F} \u5077\u83DC \xD71</button>`}
            </div>
          `}return`
          <div class="plot-card growing">
            <div class="plot-icon">${dt(`crop_${p.id}`,p.icon,"plot")}</div>
            <div class="plot-title">${p.name}</div>
            <div class="mini-bar"><span style="width:${Math.round(m.pct*100)}%"></span></div>
            <small>${Gt(m.remSec)}</small>
            ${d.watered?'<span class="watered-badge">\u{1F4A7} \u5DF2\u6F86\u6C34</span>':`<button type="button" class="btn-water btn-tiny" data-help-water="${u}">\u{1F4A7} \u5E6B\u6F86 +10\u{1F4B0}</button>`}
          </div>
        `},l=0,h=0;K.camp.plots.forEach((d,u)=>{!K.isPlotUnlocked(u)||!d.cropId||!wt[d.cropId]||(K.getPlotProgress(d,n).state==="ready"?l++:h++)});let a=K.camp.plots.slice(0,12).map((d,u)=>o(d,u)).join(""),c=i?K.camp.plots.slice(12,24).map((d,u)=>o(d,u+12)).join(""):"";t.innerHTML=`
        <div class="panel-tip">\u2728 \u5DF2\u6210\u719F <b>${l}</b> \u683C \xB7 \u{1F331} \u6210\u9577\u4E2D <b>${h}</b> \u683C\uFF5C\u{1F4A7} \u5E6B\u6F86 +10 \u5E63\uFF08\u5269 ${r.waterLeft}/15\uFF09\uFF5C\u{1F90F} \u5077\u83DC\uFF08\u5269 ${r.stealLeft}/10\uFF0C\u5C0D\u6B64\u597D\u53CB\u5269 ${r.hostStealLeft}/3\uFF09</div>
        ${i?'<div class="section-head">\u{1F33F} \u7B2C\u4E00\u8FB2\u7530\uFF08#1\uFF5E#12\uFF09</div>':""}
        <div class="plots-grid">${a}</div>
        ${i?`<div class="section-head">\u{1F33E} \u7B2C\u4E8C\u8FB2\u7530\uFF08#13\uFF5E#24\uFF09</div><div class="plots-grid">${c}</div>`:""}
      `,t.querySelectorAll("[data-help-water]").forEach(d=>{d.onclick=()=>K.helpWaterFriendPlot(Number(d.dataset.helpWater))}),t.querySelectorAll("[data-steal]").forEach(d=>{d.onclick=()=>K.stealFriendPlot(Number(d.dataset.steal))})});return}Mn("farm",()=>K.hasSecondFarm()?`${K.hasGreenhouse()&&K.hasGreenhouse2()?"\u{1F33F} \u96D9\u5340\u6EAB\u5BA4\u8FB2\u7530":"\u{1F33E} \u96D9\u5340\u8FB2\u7530"}\uFF08\u5171 ${K.getUnlockedPlotCount()} \u683C\uFF09`:K.hasGreenhouse()?"\u{1F33F} \u6EAB\u5BA4\u8FB2\u7530\uFF08\u52A0\u901F 35% \xB7 \u96E2\u7DDA\u7167\u5E38\u6210\u9577\uFF09":"\u{1F331} \u6236\u5916\u8FB2\u5730\uFF08\u96E2\u7DDA\u7167\u5E38\u6210\u9577\uFF09",()=>{let e=K.getUnlockedPlotCount(),t=K.hasGreenhouse(),n=K.hasSecondFarm(),i=Date.now(),r=Ee("modalBody"),o=Array.isArray(K.camp.visitorLogs)?K.camp.visitorLogs.length:0,l=Object.values(wt).map(u=>{let p=K.getTotalItemCount(`seed_${u.id}`),m=u.seedPrice===0?"\u514D\u8CBB\u7121\u9650":p>0?`\u5EAB\u5B58 ${p}`:`\u{1F4B0}${u.seedPrice.toLocaleString()}`,g=t?u.growSec*.65:u.growSec;return`
          <button type="button" class="seed-pill ${Rr===u.id?"active":""}" data-crop="${u.id}">
            <div class="seed-pill-icon">${dt(`seed_${u.id}`,u.icon,"plot")}</div>
            <span class="seed-pill-name">${u.name}</span>
            <small class="seed-pill-meta">${Gt(g)} \xB7 ${m}</small>
          </button>
        `}).join(""),h=(u,p)=>{if(!K.isPlotUnlocked(p))return'<div class="plot-card locked"><div>\u{1F512}</div><small>\u672A\u958B\u58BE</small></div>';if(!u.cropId)return`
          <button type="button" class="plot-card empty" data-plant="${p}">
            <div class="plot-icon">\u{1F7EB}</div>
            <div class="plot-title">\u7A7A\u5730 #${p+1}</div>
            <small>\u9EDE\u6B64\u7A2E\u690D</small>
          </button>
        `;let m=wt[u.cropId],g=K.getPlotProgress(u,i);if(g.state==="ready"){let f=(Number(u.stolenCount)||0)>=1;return`
          <button type="button" class="plot-card ready" data-harvest="${p}">
            <div class="plot-icon">${dt(`crop_${m.id}`,m.icon,"plot")}</div>
            <div class="plot-title">${m.name}</div>
            <small class="ready-tag">\u2728 \u9EDE\u64CA\u6536\u6210</small>
            ${f?'<span class="watered-badge" style="color:#fda4af;">\u{1F977} \u66FE\u88AB\u5077\u904E</span>':""}
          </button>
        `}return`
        <div class="plot-card growing" data-plot-state="growing" data-plot-idx="${p}">
          <div class="plot-icon">${dt(`crop_${m.id}`,m.icon,"plot")}</div>
          <div class="plot-title">${m.name}</div>
          <div class="mini-bar"><span data-plot-bar="${p}" style="width:${Math.round(g.pct*100)}%"></span></div>
          <small data-plot-rem="${p}">${Gt(g.remSec)}</small>
          ${u.watered?'<span class="watered-badge">\u{1F4A7}\u5DF2\u52A0\u901F</span>':`<button type="button" class="btn-tiny" data-water="${p}">\u{1F4A7}\u6F86\u6C34 -20%</button>`}
        </div>
      `},a=K.camp.plots.slice(0,12).map((u,p)=>h(u,p)).join(""),c=n?K.camp.plots.slice(12,24).map((u,p)=>h(u,p+12)).join(""):"";r.innerHTML=`
      <div class="panel-tip" style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
        <span>\u9078\u64C7\u4E0A\u65B9\u7A2E\u5B50\u9EDE\u64CA\u7A7A\u5730\u7A2E\u690D\uFF0C<b>\u5730\u74DC\u82D7\u6C38\u4E45\u514D\u8CBB</b>\u3002</span>
        <button type="button" class="btn-secondary btn-xs" id="btnOpenVisitorLogs" style="flex-shrink:0;">\u{1F4DC} \u8A2A\u5BA2${o>0?` (${o})`:""}</button>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;margin-bottom:8px;border-radius:10px;background:rgba(251,191,36,0.12);border:1px solid rgba(251,191,36,0.28);font-size:12.5px;font-weight:800;color:#fde68a;">
        <span>\u{1F4B0} \u76EE\u524D\u6301\u6709\u91D1\u5E63</span>
        <span style="color:#fbbf24;font-size:13.5px;">${Xt(K.coins)} \u5E63</span>
      </div>
      <div class="seed-picker">${l}</div>
      <div class="action-bar action-bar-3">
        <button type="button" class="btn-water" id="btnWaterAll">\u{1F4A7} \u4E00\u9375\u6F86\u6C34</button>
        <button type="button" class="btn-gold" id="btnHarvestAll">\u{1F33E} \u4E00\u9375\u6536\u6210</button>
        <button type="button" class="btn-secondary" id="btnPlantAll">\u{1F331} \u5168\u7A2E${wt[Rr].name}</button>
      </div>
      ${n?`<div class="section-head">\u{1F33F} \u7B2C\u4E00\u8FB2\u7530\uFF08#1\uFF5E#12${K.hasGreenhouse()?" \xB7 \u6EAB\u5BA4\u52A0\u901F 35%":""}\uFF09</div>`:""}
      <div class="plots-grid">${a}</div>
      ${n?`<div class="section-head">\u{1F33E} \u7B2C\u4E8C\u8FB2\u7530\uFF08#13\uFF5E#24${K.hasGreenhouse2()?" \xB7 \u6EAB\u5BA4\u52A0\u901F 35%":""}\uFF09</div><div class="plots-grid">${c}</div>`:""}
    `;let d=Ee("btnOpenVisitorLogs");d&&(d.onclick=()=>g0()),r.querySelectorAll("[data-crop]").forEach(u=>{u.onclick=()=>{Rr=u.dataset.crop,Xn()}}),r.querySelectorAll("[data-plant]").forEach(u=>{u.onclick=()=>K.plantPlot(Number(u.dataset.plant),Rr)}),r.querySelectorAll("[data-water]").forEach(u=>{u.onclick=()=>K.waterPlot(Number(u.dataset.water))}),r.querySelectorAll("[data-harvest]").forEach(u=>{u.onclick=()=>K.harvestPlot(Number(u.dataset.harvest))}),Ee("btnWaterAll").onclick=()=>K.waterAllPlots(),Ee("btnHarvestAll").onclick=()=>K.harvestAllReady(),Ee("btnPlantAll").onclick=()=>{let u=0;for(let p=0;p<24;p++)if(K.isPlotUnlocked(p)&&!K.camp.plots[p].cropId)if(K.plantPlot(p,Rr))u++;else break;u===0&&_n("\u{1F331} \u76EE\u524D\u6C92\u6709\u7A7A\u5730\u6216\u91D1\u5E63\u4E0D\u8DB3")}})}var Ar="pine";function y0(){Mn("forest",()=>`\u{1F332} \u5CF6\u5DBC\u6797\u5834\uFF08${K.getUnlockedForestCount()}/9 \u683C\uFF09`,()=>{let s=Ee("modalBody"),e=Date.now(),t=K.camp.bag||{},n=Object.values(At).map(o=>{let l=Ar===o.id?"active":"",h=t[`seedling_${o.id}`]||0,a=h>0?`\u{1F392}\xD7${h}`:`\u{1F4B0}${Xt(o.seedPrice)}`;return`
          <button type="button" class="seed-pill ${l}" data-ftree="${o.id}">
            <div class="seed-pill-icon">${dt(`seedling_${o.id}`,o.icon,"lg")}</div>
            <div class="seed-pill-name">${o.name}</div>
            <div class="seed-pill-meta">${Gt(o.growSec)} \xB7 ${a}</div>
          </button>
        `}).join(""),i=(o,l)=>{if(!K.isForestPlotUnlocked(l))return'<div class="plot-card locked"><div>\u{1F512}</div><small>\u6797\u5834\u64F4\u5EFA\u89E3\u9396</small></div>';if(!o||!o.treeId)return`
          <button type="button" class="plot-card empty" data-fplant="${l}">
            <div style="font-size:22px;">\u{1F331}</div>
            <div class="plot-title">\u7A7A\u6797\u5730</div>
            <small>\u9EDE\u6B64\u7A2E\u690D</small>
          </button>
        `;let h=At[o.treeId]||At.pine,a=K.getForestProgress(o,e);return a.state==="ready"?`
          <div class="plot-card ready">
            <div style="font-size:24px;">${dt(`decor_${h.id}`,h.icon,"md")}</div>
            <div class="plot-title">${h.name}</div>
            <div class="ranch-cell-actions" style="width:100%;margin-top:4px;">
              <button type="button" class="btn-xs btn-gold" data-fchop="${l}">\u{1FA93} \u780D\u4F10</button>
              <button type="button" class="btn-xs btn-primary" data-ftrans="${l}">\u{1F332} \u79FB\u690D</button>
            </div>
          </div>
        `:`
        <div class="plot-card growing">
          <div style="font-size:22px;">${dt(`seedling_${h.id}`,h.icon,"md")}</div>
          <div class="plot-title">${h.name}</div>
          <div class="mini-bar"><span data-forest-bar="${l}" style="width:${Math.round(a.pct*100)}%"></span></div>
          <small data-forest-rem="${l}">${Gt(a.remSec)}</small>
          ${o.watered?'<span class="watered-badge">\u{1F4A7}\u5DF2\u52A0\u901F</span>':`<button type="button" class="btn-tiny" data-fwater="${l}">\u{1F4A7}\u6F86\u6C34 -20%</button>`}
        </div>
      `},r=(K.camp.forestPlots||[]).map((o,l)=>i(o,l)).join("");s.innerHTML=`
      <div class="panel-tip">\u7A2E\u690D\u6A39\u82D7\u4E26\u7B49\u5F85\u719F\u6210\uFF0C\u53EF\u9078\u64C7 <b>\u{1FA93} \u780D\u4F10\u6210\u6728\u6750</b> \u6216 <b>\u{1F332} \u79FB\u690D\u6210\u5CF6\u5DBC\u88DD\u98FE\u6A39</b>\uFF01</div>
      <div class="seed-picker">${n}</div>
      <div class="action-bar action-bar-3">
        <button type="button" class="btn-water" id="btnWaterAllForest">\u{1F4A7} \u4E00\u9375\u6F86\u6C34</button>
        <button type="button" class="btn-gold" id="btnChopAllForest">\u{1FA93} \u4E00\u9375\u780D\u4F10</button>
        <button type="button" class="btn-secondary" id="btnPlantAllForest">\u{1F332} \u5168\u7A2E${At[Ar].name}</button>
      </div>
      <div class="action-bar">
        <button type="button" class="btn-primary" id="btnOpenCraftFromForest" style="width:100%;">\u{1F528} \u88FD\u4F5C\u5BB6\u5177</button>
      </div>
      <div class="plots-grid">${r}</div>
    `,s.querySelectorAll("[data-ftree]").forEach(o=>{o.onclick=()=>{Ar=o.dataset.ftree,Xn()}}),s.querySelectorAll("[data-fplant]").forEach(o=>{o.onclick=()=>K.plantTree(Number(o.dataset.fplant),Ar)}),s.querySelectorAll("[data-fwater]").forEach(o=>{o.onclick=()=>K.waterForestPlot(Number(o.dataset.fwater))}),s.querySelectorAll("[data-fchop]").forEach(o=>{o.onclick=()=>K.chopForestPlot(Number(o.dataset.fchop))}),s.querySelectorAll("[data-ftrans]").forEach(o=>{o.onclick=()=>K.transplantForestPlot(Number(o.dataset.ftrans))}),Ee("btnWaterAllForest").onclick=()=>K.waterAllForestPlots(),Ee("btnChopAllForest").onclick=()=>K.chopAllForestReady(),Ee("btnPlantAllForest").onclick=()=>{let o=0;for(let l=0;l<9;l++)if(K.isForestPlotUnlocked(l)&&!K.camp.forestPlots[l]?.treeId)if(K.plantTree(l,Ar))o++;else break;o===0&&_n("\u{1F332} \u76EE\u524D\u6C92\u6709\u7A7A\u6797\u5730\u6216\u91D1\u5E63\u4E0D\u8DB3")},Ee("btnOpenCraftFromForest").onclick=()=>cc()})}var Ct=null;function lc(){let s=Ee("furnPreviewBackdrop");s&&s.classList.remove("active"),Ct&&(Ct.active=!1,Ct.raf&&(cancelAnimationFrame(Ct.raf),Ct.raf=0))}function Ld(s){let e=In.find(v=>v.id===s);if(!e)return;let t=Ee("furnPreviewBackdrop"),n=Ee("furnPreviewCanvas"),i=Ee("furnPreviewTitle"),r=Ee("furnPreviewDesc");if(!t||!n)return;if(i&&(i.textContent=`${e.icon} ${e.name}`),r&&(r.textContent=e.desc||""),t.classList.add("active"),!Ct){let v=new Vi({canvas:n,antialias:!0,alpha:!0});v.setPixelRatio(Math.min(window.devicePixelRatio||1,2));let b=new Ls,M=new Wt(36,1.5,.1,40),E=new qo(16777215,.9),T=new qi(16775149,1.25);T.position.set(4,7,5);let A=new qi(8246268,.55);A.position.set(-4,3,-4),b.add(E,T,A);let C=new w(new te(1.45,1.55,.12,28),new Rt({color:3359061,roughness:.75,metalness:.15}));C.position.y=-.06,b.add(C);let S=new we;b.add(S),Ct={renderer:v,scene:b,camera:M,pivot:S,active:!1,raf:0,dragging:!1,lastX:0},n.addEventListener("pointerdown",G=>{Ct.dragging=!0,Ct.lastX=G.clientX;try{n.setPointerCapture(G.pointerId)}catch{}}),n.addEventListener("pointermove",G=>{if(!Ct.dragging)return;let X=G.clientX-Ct.lastX;Ct.lastX=G.clientX,Ct.pivot.rotation.y+=X*.015});let H=G=>{Ct.dragging=!1;try{n.releasePointerCapture(G.pointerId)}catch{}};n.addEventListener("pointerup",H),n.addEventListener("pointercancel",H);let _=Ee("furnPreviewClose"),P=Ee("furnPreviewOk");_&&(_.onclick=lc),P&&(P.onclick=lc);let L=!1;t.addEventListener("pointerdown",G=>{L=G.target===t}),t.addEventListener("click",G=>{L&&G.target===t&&lc(),L=!1})}let{renderer:o,scene:l,camera:h,pivot:a}=Ct;for(;a.children.length>0;){let v=a.children[0];a.remove(v)}let c=Yi(s);a.add(c),a.rotation.y=.55;let d=new mn().setFromObject(c),u=new N,p=new N;d.getSize(u),d.getCenter(p);let m=Math.max(u.x,u.y,u.z,.8),g=m*2.15+.5;h.position.set(0,p.y+m*.65,g),h.lookAt(0,p.y,0);let f=Math.max(260,n.clientWidth||320),x=Math.max(180,n.clientHeight||220);o.setSize(f,x,!1),h.aspect=f/x,h.updateProjectionMatrix(),Ct.active=!0,Ct.raf&&cancelAnimationFrame(Ct.raf);let y=()=>{Ct.active&&(Ct.dragging||(a.rotation.y+=.01),o.render(l,h),Ct.raf=requestAnimationFrame(y))};Ct.raf=requestAnimationFrame(y)}function cc(){Mn("craft","\u{1F528} \u6728\u5DE5\u8207\u7E54\u5E03\u574A",()=>{let s=Ee("modalBody"),e=Fs.map(t=>{let n=K.canCraftFurniture(t),i=K.getTotalItemCount(t.id),r=Object.entries(t.ingredients).map(([o,l])=>{let h=qe[o]||{name:o,icon:"\u{1F4E6}"},a=K.getTotalItemCount(o);return`<span class="${a>=l?"ing-ok":"ing-miss"}">${h.icon}${h.name} ${a}/${l}</span>`}).join(" \xB7 ");return`
        <div class="shop-card">
          <div class="card-top-badges">
            <span class="badge-own">\u6301\u6709 x${i}</span>
            <span class="badge-price">\u53EF\u8CE3 \u{1F4B0}${Xt(t.sellPrice)}</span>
          </div>
          <div class="card-mid">
            <div class="card-icon is-previewable" data-preview-furn="${t.id}" title="\u9EDE\u64CA\u6AA2\u8996 3D \u5BE6\u666F\u5916\u89C0">${dt(t.id,t.icon)}</div>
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
    `,s.querySelectorAll("[data-preview-furn]").forEach(t=>{t.onclick=()=>Ld(t.dataset.previewFurn)}),s.querySelectorAll("[data-craft]").forEach(t=>{t.onclick=()=>K.craftFurniture(t.dataset.craft)})})}function ca(){Qi&&Qi.raf&&cancelAnimationFrame(Qi.raf),Qi=null}function E0(s){ca();let e=Os.find(g=>g.id===s);if(!e||!K.canCook(e)){Si();return}let t=Ee("feedPromptBackdrop"),n=Ee("feedPromptBody");if(!t||!n){K.cookRecipe(s,!1);return}let i=()=>Math.min(...Object.entries(e.ingredients).map(([g,f])=>Math.floor(K.getTotalItemCount(g)/f))),r=g=>{Ee("feedPromptTitle").textContent=`\u{1F525} \u6293\u6E96\u706B\u5019\u30FB${e.icon} ${e.name}${g>1?`\uFF08\u5269 ${g} \u4EFD\uFF09`:""}`;let f=Ee("fireRemCount");f&&(f.textContent=g>1?`\u9023\u7E8C\u70F9\u98EA\u4E2D \xB7 \u9084\u53EF\u88FD\u4F5C ${g} \u4EFD`:"")},o=i();n.innerHTML=`
    <div class="fire-game-box" style="margin-bottom:0;">
      <div class="fire-game-title">\u7784\u6E96\u7DA0\u8272\u5340\u57DF\u8D77\u934B\uFF0C\u53EF\u5F97 +25% \u5B8C\u7F8E\u5C0F\u8CBB\uFF01<div id="fireRemCount" style="color:#fde047;margin-top:2px;"></div></div>
      <div class="fire-track" id="fireTrack"><div class="fire-sweet"></div><div class="fire-cursor" id="fireCursor" style="left:0;will-change:transform;"></div></div>
      <div style="display:flex;gap:8px;margin-top:4px;">
        <button type="button" class="btn-secondary btn-sm" id="btnCancelFire">\u53D6\u6D88</button>
        <button type="button" class="btn-gold full" id="btnHitFire" data-hold="1" style="flex:1;">\u{1F525} \u5C31\u662F\u73FE\u5728\u30FB\u8D77\u934B\uFF01</button>
      </div>
    </div>
  `,r(o),t.classList.add("active"),typeof window.__lockCampNewPage=="function"&&window.__lockCampNewPage(320);let l=Ee("fireTrack"),h=Ee("fireCursor"),a={pos:0,start:performance.now(),raf:0};Qi=a;let c=g=>{if(a.pos=(Math.sin((g-a.start)/1e3*1.45*Math.PI-Math.PI/2)+1)/2,h&&l){let f=Math.max(1,l.clientWidth-h.offsetWidth);h.style.transform=`translate3d(${(a.pos*f).toFixed(1)}px, 0, 0)`}a.raf=requestAnimationFrame(c)};a.raf=requestAnimationFrame(c);let d=0,u=()=>{let g=performance.now();if(g-d<65)return;d=g;let f=a.pos>=.38&&a.pos<=.62;K.cookRecipe(s,f)&&K.canCook(e)?r(i()):Si()},p=Ee("btnCancelFire");p&&(p.onclick=Si);let m=Ee("btnHitFire");m&&(m.addEventListener("pointerdown",g=>{g.pointerType==="mouse"&&g.button!==0||(g.preventDefault(),g.stopPropagation(),typeof window.__suppressGhostClickAt=="function"&&window.__suppressGhostClickAt(g.clientX,g.clientY,450),u())}),m.onclick=g=>{g.preventDefault(),g.detail===0&&u()})}function v0(){K.hasUpgrade("kitchen")||(Xs="campfire"),Mn("campfire","\u{1F525} \u71DF\u706B\u8207\u6599\u7406\u52A0\u5DE5\u53F0",()=>{let s=Ee("modalBody"),e=K.hasUpgrade("kitchen"),t=Os.filter(i=>i.station===Xs);s.innerHTML=`
      <div class="subtabs">
        <button type="button" class="subtab ${Xs==="campfire"?"active":""}" data-st="campfire">\u{1F525} \u71DF\u706B\u76F4\u70E4\uFF08\u514D\u8CBB\uFF09</button>
        <button type="button" class="subtab ${Xs==="kitchen"?"active":""}" data-st="kitchen">\u{1F372} \u9032\u968E\u6599\u7406\u53F0 ${e?"":"\u{1F512}"}</button>
      </div>
      ${Xs==="kitchen"&&!e?`<div class="lock-banner"><div>\u{1F512} \u5C1A\u672A\u89E3\u9396\u6599\u7406\u53F0\uFF01\u89E3\u9396\u5F8C\u53EF\u88FD\u4F5C\u9AD8\u50F9\u6FC3\u6E6F\u3001\u70E4\u9D28\u3001\u7159\u71FB\u57F9\u6839\u3001\u725B\u6392\u8207 580 \u5E63\u8907\u5408\u6599\u7406\u3002</div><button type="button" class="btn-gold" id="btnQuickUnlockKitchen">\u89E3\u9396\u6599\u7406\u53F0\uFF08\u{1F4B0} ${_i.find(i=>i.id==="kitchen")?.price??450} \u5E63\uFF09</button></div>`:""}
      <div class="recipe-list">
        ${t.map(i=>{let r=Object.entries(i.ingredients).map(([l,h])=>`<span class="${K.getTotalItemCount(l)>=h?"ok":"lack"}">${dt(l,qe[l].icon,"xs")} ${qe[l].name} ${K.getTotalItemCount(l)}/${h}</span>`).join(" \uFF0B "),o=K.canCook(i);return`
              <div class="recipe-card">
                <div class="recipe-main">
                  <div class="recipe-title">${dt(i.id,i.icon,"sm")} ${i.name} <span class="price-tag">\u8CE3 \u{1F4B0}${i.sellPrice}</span></div>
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
    `,s.querySelectorAll("[data-st]").forEach(i=>{i.onclick=()=>{Xs=i.dataset.st,ca(),Xn()}});let n=Ee("btnQuickUnlockKitchen");n&&(n.onclick=()=>K.buyUpgrade("kitchen")),s.querySelectorAll("[data-cook]").forEach(i=>{i.onclick=()=>K.cookRecipe(i.dataset.cook,!1)}),s.querySelectorAll("[data-fire]").forEach(i=>{i.onclick=()=>E0(i.dataset.fire)})})}var js=1,Ji="chicken";function x0(){Mn("animals",()=>K.hasSecondPen()?`\u{1F31F} \u96D9\u5340\u52D5\u7269\u7267\u5834\uFF08\u5171 ${K.getPenCapacity()} \u96BB\uFF09`:K.hasNursery()?"\u{1F31F} \u6046\u6EAB\u751F\u614B\u7267\u5834\uFF08\u5B75\u5316\u30FB\u6210\u9577\u52A0\u901F 35%\uFF09":"\u{1F95A} \u5B75\u86CB\u5DE2\u8207\u52D5\u7269\u7267\u5834",()=>{let e=Ee("modalBody"),t=Date.now(),n=K.hasSecondPen();n||(js=1);let i=K.hasNursery(),r=K.hasNursery2(),o=K.getPenSlotsUsed(1),l=K.getPen1Capacity(),h=K.getPenSlotsUsed(2),a=K.getPen2Capacity();xt[Ji]||(Ji=Object.keys(xt)[0]);let c=i||n&&r,d=Object.values(xt).map(f=>{let x=K.getTotalItemCount(`egg_${f.id}`),y=x>0?`\u5EAB\u5B58 ${x}`:`\u{1F4B0}${f.eggPrice.toLocaleString()}`,M=((n?js:1)===2?r:i)?f.hatchSec*.65:f.hatchSec;return`
          <button type="button" class="seed-pill ${Ji===f.id?"active":""}" data-pick-egg="${f.id}">
            <div class="seed-pill-icon">${dt(`egg_${f.id}`,f.icon,"plot")}</div>
            <span class="seed-pill-name">${f.eggName}</span>
            <small class="seed-pill-meta">${Gt(M)} \xB7 ${y}</small>
          </button>
        `}).join(""),u=xt[Ji],p=K.getTotalItemCount(`egg_${u.id}`),m=(f,x)=>{let y=K.camp.animals.filter(E=>(E.pen||1)===f),v=K.camp.incubators.filter(E=>(E.pen||1)===f),b=[...y.map(E=>({kind:"animal",item:E})),...v.map(E=>({kind:"egg",item:E}))],M=[];for(let E=0;E<9;E++)if(E<b.length){let T=b[E];if(T.kind==="egg"){let A=T.item,C=xt[A.animalId],S=K.getEggProgress(A,t);M.push(`
              <div class="ranch-cell occupied ${S.ready?"ready":""}">
                <div class="ranch-cell-top">
                  <span class="ranch-cell-name">${C.eggName}</span>
                  <span class="ranch-cell-fav">${S.ready?"\u2728":"\u{1F95A}"}</span>
                </div>
                <div class="ranch-cell-icon">${dt(`egg_${C.id}`,C.icon,"plot")}</div>
                <div class="mini-bar"><span data-egg-bar="${A.uid}" style="width:${Math.round(S.pct*100)}%"></span></div>
                <small class="ranch-cell-rem" data-egg-rem="${A.uid}">${S.ready?"\u2728\u53EF\u7834\u6BBC":Gt(S.remSec)}</small>
                <div class="ranch-cell-actions">
                  <button type="button" class="btn-gold btn-xs" data-hatch="${A.uid}" ${S.ready?"":"disabled"}>\u{1F423} \u7834\u6BBC</button>
                </div>
              </div>
            `)}else{let A=T.item,C=xt[A.animalId],S=K.getAnimalProgress(A,t),H=K.getByproductProgress(A,t),_=Math.round((S.boost||0)*100),P=C.favCrop?wt[C.favCrop]:null;M.push(`
              <div class="ranch-cell occupied ${S.ready?"ready":""}">
                <div class="ranch-cell-top">
                  <span class="ranch-cell-name">${C.name}</span>
                  ${A.fedCount>0?`<span class="ranch-cell-boost">\u26A1${_}%</span>`:P&&!S.ready?`<span class="ranch-cell-fav" title="\u6700\u611B ${P.name}">\u{1F496}${dt(`crop_${P.id}`,P.icon,"xs")}</span>`:""}
                </div>
                <div class="ranch-cell-icon">${dt(`egg_${C.id}`,C.animalIcon,"plot")}</div>
                <div class="mini-bar"><span data-ani-bar="${A.uid}" style="width:${Math.round(S.pct*100)}%"></span></div>
                <small class="ranch-cell-rem" data-ani-rem="${A.uid}">${S.ready?"\u2728\u53EF\u52A0\u5DE5":Gt(S.remSec)}</small>
                ${H?`<div class="mini-bar"><span data-prod-bar="${A.uid}" style="width:${Math.round(H.pct*100)}%;background:#f59e0b;"></span></div>
                       <small class="ranch-cell-rem" data-prod-rem="${A.uid}">${H.ready?`\u2728${dt(H.byproduct.id,H.byproduct.icon,"xs")}\u53EF\u6536`:`${dt(H.byproduct.id,H.byproduct.icon,"xs")} ${Gt(H.remSec)}`}</small>`:""}
                <div class="ranch-cell-actions">
                  ${!S.ready&&A.fedCount===0?`<button type="button" class="btn-secondary btn-xs" data-feed="${A.uid}">\u{1F955}\u9935</button>`:""}
                  ${H?`<button type="button" class="btn-gold btn-xs" data-prod="${A.uid}" ${H.ready?"":"disabled"}>\u{1F9FA}\u6536</button>`:""}
                  ${S.ready?`<button type="button" class="btn-primary btn-xs" data-meat="${A.uid}">\u{1F4E6}\u52A0\u5DE5</button>`:""}
                </div>
              </div>
            `)}}else E<x?M.push(`<button type="button" class="ranch-cell empty" data-empty-pen="${f}"><span>\u{1F43E}</span><small>\u9EDE\u6B64\u5B75\u86CB</small></button>`):M.push('<div class="ranch-cell locked"><span>\u{1F512}</span><small>\u672A\u64F4\u5EFA</small></div>');return`<div class="ranch-grid-3x3">${M.join("")}</div>`};e.innerHTML=`
      <div class="panel-tip">\u9078\u64C7\u4E0A\u65B9\u52D5\u7269\u86CB\u5F8C\uFF0C\u9EDE\u64CA\u4E0B\u65B9<b>\u300C\u9EDE\u6B64\u5B75\u86CB\u300D\u7A7A\u6B04\u4F4D</b>\u6216\u6309<b>\u300C\u8CFC\u8CB7\u4E26\u5B75\u5316\u300D</b>\u5373\u53EF\u76F4\u63A5\u5B75\u5316\uFF08\u6709\u5EAB\u5B58\u6642\u512A\u5148\u6D88\u8017\u5EAB\u5B58\uFF09\u3002</div>
      ${n?`<div class="subtabs" style="margin-bottom:6px;">
              <button type="button" class="subtab ${js===1?"active":""}" data-pen="1">\u{1F3E1} \u7B2C\u4E00\u7267\u5834 (${o}/${l})</button>
              <button type="button" class="subtab ${js===2?"active":""}" data-pen="2">\u{1F3E1}\u2728 \u7B2C\u4E8C\u7267\u5834 (${h}/${a})</button>
            </div>`:""}
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;margin-bottom:8px;border-radius:10px;background:rgba(251,191,36,0.12);border:1px solid rgba(251,191,36,0.28);font-size:12.5px;font-weight:800;color:#fde68a;">
        <span>\u{1F4B0} \u76EE\u524D\u6301\u6709\u91D1\u5E63</span>
        <span style="color:#fbbf24;font-size:13.5px;">${Xt(K.coins)} \u5E63</span>
      </div>
      <div class="seed-picker">${d}</div>
      <div class="action-bar">
        <button type="button" class="btn-gold" id="btnBuyAndIncubate" style="width:100%;">
          ${dt(`egg_${u.id}`,u.icon,"inline")} ${p>0?`\u5B75\u5316 ${u.eggName}\uFF08\u6D88\u8017\u5EAB\u5B58 1\uFF09`:`\u8CFC\u8CB7\u4E26\u5B75\u5316 ${u.eggName}\uFF08\u{1F4B0}${u.eggPrice.toLocaleString()}\uFF09`}
        </button>
      </div>
      <div class="section-head">\u{1F3E1} \u7B2C\u4E00\u7267\u5834\uFF08${o}/${l}\uFF09${i?" \xB7 \u{1F31F}\u52A0\u901F35%":""}</div>
      ${m(1,l)}
      ${n?`<div class="section-head">\u{1F3E1}\u2728 \u7B2C\u4E8C\u7267\u5834\uFF08${h}/${a}\uFF09${r?" \xB7 \u{1F31F}\u52A0\u901F35%":""}</div>
             ${m(2,a)}`:""}
    `,e.querySelectorAll("[data-pen]").forEach(f=>{f.onclick=()=>{js=Number(f.dataset.pen),Xn()}}),e.querySelectorAll("[data-pick-egg]").forEach(f=>{f.onclick=()=>{Ji=f.dataset.pickEgg,Xn()}});let g=Ee("btnBuyAndIncubate");g&&(g.onclick=()=>K.startIncubate(Ji,n?js:1)),e.querySelectorAll("[data-empty-pen]").forEach(f=>{f.onclick=()=>K.startIncubate(Ji,Number(f.dataset.emptyPen))}),e.querySelectorAll("[data-hatch]").forEach(f=>{f.onclick=()=>K.hatchEgg(f.dataset.hatch)}),e.querySelectorAll("[data-feed]").forEach(f=>{f.onclick=()=>_0(f.dataset.feed)}),e.querySelectorAll("[data-prod]").forEach(f=>{f.onclick=()=>K.collectByproduct(f.dataset.prod)}),e.querySelectorAll("[data-meat]").forEach(f=>{f.onclick=()=>K.processAnimalToMeat(f.dataset.meat)})})}function _0(s){let e=K.camp.animals.find(c=>c.uid===s);if(!e||e.fedCount>0)return;let t=Date.now(),n=K.getAnimalProgress(e,t);if(n.ready)return;let i=Object.values(wt).filter(c=>K.getTotalItemCount(`crop_${c.id}`)>0);if(i.length===0){K.toast("\u{1F331} \u80CC\u5305\u8207\u5132\u7269\u7BB1\u90FD\u6C92\u6709\u8FB2\u4F5C\u7269\u53EF\u4EE5\u9935\u98DF\uFF0C\u5148\u6536\u6210\u4E00\u4E9B\u4F5C\u7269\u5427\uFF01");return}let r=xt[e.animalId],o=Math.max(0,(t-e.bornAt)/1e3);Ee("feedPromptTitle").textContent=`\u{1F955} \u9935\u98DF ${r.animalIcon} ${r.name}`;let l=Ee("feedPromptBody"),h=r.favCrop?wt[r.favCrop]:null;l.innerHTML=`
    <div class="panel-tip">
      \u8ACB\u9078\u64C7\u8981\u9935\u98DF\u7684\u8FB2\u4F5C\u7269\uFF01${h?`<b>${dt(`egg_${r.id}`,r.animalIcon,"xs")} ${r.name} \u6700\u611B ${dt(`crop_${h.id}`,h.icon,"xs")} ${h.name}</b>\uFF08\u52A0\u901F\u6548\u679C <b>1.5 \u500D</b>\uFF09`:"\u4F5C\u7269\u50F9\u503C\u8D8A\u9AD8\uFF0C\u52D5\u7269\u6210\u9577\u901F\u5EA6\u63D0\u5347\u8D8A\u591A"}\uFF08\u76EE\u524D\u5269\u9918 <b>${Gt(n.remSec)}</b>\uFF09\u3002
    </div>
    <div class="card-list">
      ${i.map(c=>{let d=K.getTotalItemCount(`crop_${c.id}`),u=r.favCrop===c.id,p=u?Math.min(.9,(c.feedBoost||0)*1.5):c.feedBoost||0,m=Math.round(p*100),g=(e.pen===2?K.hasNursery2():K.hasNursery())?.65:1,f=r.growSec*g*Math.max(.1,1-p),x=Math.max(0,f-o),y=x<=0?"\u2728 \u7ACB\u5373\u9577\u5927\uFF01":`\u5269\u9918 ${Gt(x)}`;return`
            <div class="item-row">
              <div>
                <b>${dt(`crop_${c.id}`,c.icon,"inline")} ${c.name}</b> ${u?'<span class="tag-boost">\u{1F496} \u6700\u611B x1.5</span>':""} <span class="muted">\u5EAB\u5B58 x${d} \xB7 \u50F9\u503C \u{1F4B0}${c.sellPrice}</span>
                <div class="recipe-desc"><span class="tag-boost">\u26A1 \u6210\u9577\u52A0\u901F ${m}%</span> \xB7 \u9935\u98DF\u5F8C ${y}</div>
              </div>
              <button type="button" class="btn-gold btn-sm" data-feed-crop="${c.id}">\u9935\u98DF ${dt(`crop_${c.id}`,c.icon,"xs")}</button>
            </div>
          `}).join("")}
    </div>
    <div class="feed-prompt-actions">
      <button type="button" id="feedPromptCancel" class="btn-secondary btn-sm">\u53D6\u6D88</button>
    </div>
  `,l.querySelectorAll("[data-feed-crop]").forEach(c=>{c.onclick=()=>{K.feedAnimal(s,c.dataset.feedCrop),Si()}});let a=Ee("feedPromptCancel");a&&(a.onclick=Si),Ee("feedPromptBackdrop").classList.add("active")}var Ki={},Wn=(s,e=99)=>Math.max(1,Math.min(e,Ki[s]||1)),Xt=s=>Number(s||0).toLocaleString("en-US"),Ti="seeds";function M0(){Mn("merchant",()=>`\u2693 \u78BC\u982D\u5546\u5E97 \xB7 \u{1F4B0} ${Xt(K.coins)}`,()=>{let s=Ee("modalBody"),e="",t=[...Object.values(wt).map(a=>({id:`seed_${a.id}`,icon:a.icon,name:a.seedName,price:a.seedPrice,desc:`\u719F\u6210 ${Gt(a.growSec)} \xB7 \u8CE3 \u{1F4B0}${Xt(K.getSellPriceWithBuff(a.sellPrice))}`})),...Object.values(At).map(a=>({id:`seedling_${a.id}`,icon:a.icon,name:a.seedlingName,price:a.seedPrice,desc:`\u719F\u6210 ${Gt(a.growSec)} \xB7 \u7522 ${a.woodName}`}))],n=Object.values(xt).map(a=>({id:`egg_${a.id}`,icon:a.icon,name:a.eggName,price:a.eggPrice,desc:`\u5B75 ${Gt(a.hatchSec*(K.hasNursery()?.65:1))} \xB7 \u7522 ${a.meatName}`})),i=ia.map(a=>({id:a.id,icon:a.icon,name:a.name,price:a.price,desc:a.desc})),r=Ti==="animals"?n:Ti==="furniture"?i:t,o=Object.entries(K.camp.bag).filter(([a,c])=>c>0&&qe[a]&&qe[a].sellPrice>0).map(([a,c])=>({id:a,icon:qe[a].icon,name:qe[a].name,price:K.getSellPriceWithBuff(qe[a].sellPrice),maxQty:c}));if(bi==="buy")e=`
        <div class="subtabs" style="margin-bottom:10px;">
          <button type="button" class="subtab ${Ti==="seeds"?"active":""}" data-bcat="seeds">\u{1F331} \u7A2E\u5B50</button>
          <button type="button" class="subtab ${Ti==="animals"?"active":""}" data-bcat="animals">\u{1F95A} \u52D5\u7269</button>
          <button type="button" class="subtab ${Ti==="furniture"?"active":""}" data-bcat="furniture">\u{1F6CB}\uFE0F \u50A2\u4FF1</button>
        </div>
        <div class="shop-card-grid">
          ${r.map(a=>{let c=Wn(a.id,99),d=a.price*c,u=K.coins>=d;return`
                <div class="shop-card">
                  <div class="card-top-badges">
                    <span class="badge-price">${a.price===0?"\u514D\u8CBB":`\u{1F4B0} ${Xt(a.price)}`}</span>
                  </div>
                  <div class="card-mid">
                    <div class="card-icon ${Ti==="furniture"?"is-previewable":""}" ${Ti==="furniture"?`data-preview-furn="${a.id}" title="\u9EDE\u64CA\u6AA2\u8996 3D \u5BE6\u666F\u5916\u89C0"`:""}>${dt(a.id,a.icon)}</div>
                    <div class="card-name">${a.name}</div>
                    <div class="card-sub">${a.desc}</div>
                  </div>
                  <div class="card-qty-row">
                    <button type="button" class="qty-btn" data-cminus="${a.id}" data-hold="1" aria-label="\u6E1B\u5C11\u6578\u91CF">\uFF0D</button>
                    <span class="qty-val" data-cqval="${a.id}">${c}</span>
                    <button type="button" class="qty-btn" data-cplus="${a.id}" data-hold="1" aria-label="\u589E\u52A0\u6578\u91CF">\uFF0B</button>
                  </div>
                  <div class="card-actions">
                    <button type="button" class="btn-act btn-buy" data-cbuy="${a.id}" ${u?"":"disabled"}>\u8CFC\u8CB7 ${d===0?"\u514D\u8CBB":`\u{1F4B0}${Xt(d)}`}</button>
                  </div>
                </div>
              `}).join("")}
        </div>
      `;else if(bi==="sell"){let a=o.reduce((c,d)=>c+d.price*d.maxQty,0);e=`
        <div class="action-bar">
          <button type="button" class="btn-gold full" id="btnSellAll" ${a>0?"":"disabled"}>\u{1F4B0} \u4E00\u9375\u8CE3\u51FA\u5168\u90E8\uFF08\u5171 +${Xt(a)} \u5E63\uFF09</button>
        </div>
        ${o.length===0?'<div class="muted" style="padding:18px 8px;text-align:center;">\u80CC\u5305\u76EE\u524D\u6C92\u6709\u53EF\u8CA9\u552E\u7684\u6210\u54C1\uFF0C\u5148\u53BB\u7A2E\u83DC\u3001\u990A\u52D5\u7269\u6216\u71DF\u706B\u6599\u7406\u5427\uFF01</div>':`
              <div class="shop-card-grid">
                ${o.map(c=>{let d=Wn(c.id,c.maxQty),u=c.price*d,p=c.price*c.maxQty,m=qe[c.id]?.category==="craft_furn"||qe[c.id]?.category==="shop_furn";return`
                      <div class="shop-card">
                        <div class="card-top-badges">
                          <span class="badge-own">\u6301\u6709 x${c.maxQty}</span>
                          <span class="badge-price">\u{1F4B0} ${Xt(c.price)}</span>
                        </div>
                        <div class="card-mid">
                          <div class="card-icon ${m?"is-previewable":""}" ${m?`data-preview-furn="${c.id}" title="\u9EDE\u64CA\u6AA2\u8996 3D \u5BE6\u666F\u5916\u89C0"`:""}>${dt(c.id,c.icon)}</div>
                          <div class="card-name">${c.name}</div>
                        </div>
                        <div class="card-qty-row">
                          <button type="button" class="qty-btn" data-cminus="${c.id}" data-hold="1" aria-label="\u6E1B\u5C11\u6578\u91CF">\uFF0D</button>
                          <span class="qty-val" data-cqval="${c.id}">${d}</span>
                          <button type="button" class="qty-btn" data-cplus="${c.id}" data-hold="1" aria-label="\u589E\u52A0\u6578\u91CF">\uFF0B</button>
                        </div>
                        <div class="card-actions">
                          <button type="button" class="btn-act btn-sell" data-csell="${c.id}">\u8CA9\u552E +${Xt(u)}</button>
                          <button type="button" class="btn-act btn-sell-all" data-csellall="${c.id}">\u5168\u8CE3 +${Xt(p)}</button>
                        </div>
                      </div>
                    `}).join("")}
              </div>
            `}
      `}else e=`
        <div class="card-list">
          ${vd.map(a=>{let c=a.steps.map(E=>_i.find(T=>T.id===E)).filter(Boolean),d=c.filter(E=>K.hasUpgrade(E.id)).length,u=c.length,p=c.find(E=>!K.hasUpgrade(E.id))||null,m=d>0?c[d-1]:null,g=u>1,f=p||m,y=(p&&p.requires?Array.isArray(p.requires)?p.requires:[p.requires]:[]).filter(E=>!K.hasUpgrade(E)),v=y.length>0,b=y.map(E=>_i.find(T=>T.id===E)?.name||E).join("\u3001"),M=Math.round(d/Math.max(1,u)*100);return`
              <div class="item-row">
                <div style="flex:1;min-width:0;">
                  <b>${f?f.icon:a.icon} ${g?a.name:f.name}</b>
                  ${g?`<span class="tag-boost">Lv.${d}/${u}</span>`:""}
                  ${g&&p?`<div class="recipe-desc">\u4E0B\u4E00\u968E\uFF1A<b>${p.name}</b></div>`:""}
                  ${g&&!p&&m?`<div class="recipe-desc">\u5DF2\u9054\u6210\u6700\u9AD8\u968E\uFF1A<b>${m.name}</b></div>`:""}
                  ${v?`<div class="recipe-desc" style="color:#fca5a5;">\u{1F512} \u9700\u524D\u7F6E\uFF1A${b}</div>`:""}
                  <small>${f?f.desc:""}</small>
                  ${g?`<div class="mini-bar" style="margin-top:5px;"><span style="width:${M}%"></span></div>`:""}
                </div>
                <button type="button" class="${p?"btn-gold":"btn-secondary"} btn-sm" ${p?`data-up="${p.id}"`:""} ${!p||v?"disabled":""}>
                  ${p?v?"\u{1F512} \u672A\u89E3\u9396":`\u{1F4B0} ${Xt(p.price)}`:g?"\u2705 \u5DF2\u6EFF\u7D1A":"\u2705 \u5DF2\u5B8C\u6210"}
                </button>
              </div>
            `}).join("")}
        </div>
      `;s.innerHTML=`
      <div class="subtabs">
        <button type="button" class="subtab ${bi==="buy"?"active":""}" data-mtab="buy">\u8CFC\u8CB7</button>
        <button type="button" class="subtab ${bi==="sell"?"active":""}" data-mtab="sell">\u8CA9\u552E</button>
        <button type="button" class="subtab ${bi==="upgrades"?"active":""}" data-mtab="upgrades">\u5347\u7D1A</button>
      </div>
      ${e}
    `,s.querySelectorAll("[data-mtab]").forEach(a=>{a.onclick=()=>{bi=a.dataset.mtab,Xn()}}),s.querySelectorAll("[data-bcat]").forEach(a=>{a.onclick=()=>{Ti=a.dataset.bcat,Xn()}}),s.querySelectorAll("[data-preview-furn]").forEach(a=>{a.onclick=()=>Ld(a.dataset.previewFurn)});let l=(a,c)=>{if(!a)return;let d=null,u=null,p=()=>{clearTimeout(d),clearInterval(u),d=null,u=null,window._activeShopHoldStop===p&&(window._activeShopHoldStop=null)};a.addEventListener("pointerdown",m=>{m.pointerType==="mouse"&&m.button!==0||(m.preventDefault(),window._activeShopHoldStop&&window._activeShopHoldStop(),window._activeShopHoldStop=p,c(),d=setTimeout(()=>{u=setInterval(()=>{if(!a.isConnected){p();return}c()},80)},420))}),["pointerup","pointercancel","pointerleave"].forEach(m=>a.addEventListener(m,p))};if(!window._shopHoldListenersBound){window._shopHoldListenersBound=!0;let a=()=>{window._activeShopHoldStop&&window._activeShopHoldStop()};window.addEventListener("pointerup",a,!0),window.addEventListener("pointercancel",a,!0),window.addEventListener("blur",a),document.addEventListener("visibilitychange",a)}bi==="buy"?r.forEach(a=>{let c=s.querySelector(`[data-cminus="${a.id}"]`),d=s.querySelector(`[data-cplus="${a.id}"]`),u=s.querySelector(`[data-cbuy="${a.id}"]`),p=s.querySelector(`[data-cqval="${a.id}"]`),m=()=>{let g=Wn(a.id,99),f=a.price*g;p&&(p.textContent=String(g)),u&&(u.textContent=`\u8CFC\u8CB7 ${f===0?"\u514D\u8CBB":`\u{1F4B0}${Xt(f)}`}`,u.disabled=K.coins<f)};l(c,()=>{Ki[a.id]=Math.max(1,Wn(a.id,99)-1),m()}),l(d,()=>{Ki[a.id]=Math.min(99,Wn(a.id,99)+1),m()}),u&&(u.onclick=()=>K.buyItem(a.id,Wn(a.id,99)))}):bi==="sell"&&o.forEach(a=>{let c=s.querySelector(`[data-cminus="${a.id}"]`),d=s.querySelector(`[data-cplus="${a.id}"]`),u=s.querySelector(`[data-csell="${a.id}"]`),p=s.querySelector(`[data-csellall="${a.id}"]`),m=s.querySelector(`[data-cqval="${a.id}"]`),g=()=>{let f=Wn(a.id,a.maxQty);m&&(m.textContent=String(f)),u&&(u.textContent=`\u8CA9\u552E +${Xt(a.price*f)}`)};l(c,()=>{Ki[a.id]=Math.max(1,Wn(a.id,a.maxQty)-1),g()}),l(d,()=>{Ki[a.id]=Math.min(a.maxQty,Wn(a.id,a.maxQty)+1),g()}),u&&(u.onclick=()=>{let f=Wn(a.id,a.maxQty);Ki[a.id]=1,K.sellItem(a.id,f)}),p&&(p.onclick=()=>{Ki[a.id]=1,K.sellItem(a.id,a.maxQty)})});let h=Ee("btnSellAll");h&&(h.onclick=()=>K.sellAllProduce()),s.querySelectorAll("[data-up]").forEach(a=>{a.onclick=()=>K.buyUpgrade(a.dataset.up)})})}function Cd(){let s=K.isVisiting();Mn("tentInfo",s?`\u{1F3E1} ${K.visitHost.hostNick} \u7684\u5E33\u7BF7`:"\u26FA \u5E33\u7BF7\u8CC7\u8A0A",()=>{let e=Ee("modalBody"),t=K.getTentAccumulatedIncome(),n=!s&&t.incomePerHour>0&&t.coins>0;e.innerHTML=`
      <div class="item-row" style="margin-bottom:14px;background:rgba(245,158,11,0.12);border-color:rgba(251,191,36,0.35);">
        <div style="flex:1;min-width:0;">
          <b style="font-size:15px;">\u26FA Lv.${t.level} ${t.name}</b>
          <small style="display:block;margin-top:4px;line-height:1.5;">
            ${s?`\u76EE\u524D\u6B63\u5728\u53C3\u89C0\u597D\u53CB\u300C${escapeHtml(K.visitHost.hostNick)}\u300D\u7684\u5BA4\u5167\u88DD\u6F62\uFF08\u552F\u8B80\u53C3\u89C0\u6A21\u5F0F\uFF09\u3002`:t.incomePerHour>0?`\u56FA\u5B9A\u6536\u76CA\uFF1A<b>+${t.incomePerHour} \u5E63/\u6642</b>\uFF08\u4E0A\u9650 ${t.maxCoins} \u5E63\uFF09<br>\u5168\u7522\u7269\u552E\u50F9\u52A0\u6210\uFF1A<b>+${t.sellBonusPct}%</b>\uFF5C\u76EE\u524D\u53EF\u9818\uFF1A<b>\u{1F4B0} ${Xt(t.coins)} \u5E63</b>`:"\u76EE\u524D\u70BA\u57FA\u790E\u5E33\u7BF7\uFF1B\u524D\u5F80\u78BC\u982D\u5546\u5E97\u5347\u7D1A\u81F3 Lv.2 \u5373\u53EF\u958B\u555F\u56FA\u5B9A\u6536\u76CA\u8207\u552E\u50F9\u52A0\u6210\uFF01"}
          </small>
        </div>
      </div>
      <div class="action-bar" style="gap:10px;">
        <button type="button" id="btnEnterTentDecor" class="btn-primary" style="flex:1;">\u{1F6AA} ${s?"\u9032\u5165\u53C3\u89C0\u5BA4\u5167":"\u9032\u5165\u5BA4\u5167"}</button>
        ${s?"":`<button type="button" id="btnClaimTentIncome" class="btn-gold" style="flex:1;" ${n?"":"disabled"}>\u{1F4B0} \u9818\u53D6\u91D1\u5E63${t.coins>0?` (${Xt(t.coins)})`:""}</button>`}
      </div>
    `;let i=Ee("btnEnterTentDecor");i&&(i.onclick=()=>{$n(),st&&st.setMode("tent")});let r=Ee("btnClaimTentIncome");r&&(r.onclick=()=>K.claimTentIncome())})}function Pd(s="tent"){let e=s==="tent";Mn("storage",e?"\u{1F4E6} \u5E33\u7BF7\u5132\u85CF\u5BA4":"\u{1F4E6} \u71DF\u5730\u5132\u85CF\u5BA4",()=>{let t=Ee("modalBody"),n=K.camp.bag||{};if(e){let r=st?st.getTentFurnitureStatus():[],o=Object.entries(n).filter(([a,c])=>c>0&&(qe[a]?.category==="craft_furn"||qe[a]?.category==="shop_furn")).map(([a,c])=>({id:a,qty:c,item:qe[a]})),l=r.map(a=>`
        <button type="button" class="storage-cell ${a.placed?"is-placed":""}" data-st-builtin="${a.id}">
          <div class="storage-cell-icon">${a.icon}</div>
          <div class="storage-cell-name">${a.name}</div>
          <span class="storage-cell-badge">${a.placed?"\u2705 \u5DF2\u64FA\u653E":"\u9EDE\u64CA\u64FA\u653E"}</span>
        </button>
      `).join(""),h=o.map(({id:a,qty:c,item:d})=>`
        <button type="button" class="storage-cell" data-st-tentcustom="${a}">
          <div class="storage-cell-icon">${dt(a,d.icon,"md")}</div>
          <div class="storage-cell-name">${d.name}</div>
          <span class="storage-cell-badge">\u6301\u6709 \xD7${c}</span>
        </button>
      `).join("");t.innerHTML=`
        <div class="panel-tip">\u9EDE\u64CA\u50A2\u4FF1\u5373\u53EF\u64FA\u653E\u9032\u5E33\u7BF7\u6216\u9078\u53D6\u8ABF\u6574\u4F4D\u7F6E\uFF08\u65BC\u300C\u6728\u5DE5\u574A\u300D\u6216\u300C\u78BC\u982D\u5546\u5E97\u300D\u53EF\u7372\u5F97\u66F4\u591A\u50A2\u4FF1\uFF09\u3002</div>
        <div class="storage-grid">${l}${h}</div>
      `,t.querySelectorAll("[data-st-builtin]").forEach(a=>{a.onclick=()=>{$n(),st&&st.placeTentFurniture(a.dataset.stBuiltin,!1)}}),t.querySelectorAll("[data-st-tentcustom]").forEach(a=>{a.onclick=()=>{$n(),st&&st.placeTentFurniture(a.dataset.stTentcustom,!0)}});return}let i=Object.entries(n).filter(([r,o])=>o>0&&(qe[r]?.category==="decor_tree"||qe[r]?.category==="craft_furn"||qe[r]?.category==="shop_furn")).map(([r,o])=>({id:r,qty:o,item:qe[r]}));if(i.length===0){t.innerHTML=`
        <div class="panel-tip">\u5132\u85CF\u5BA4\u76EE\u524D\u6C92\u6709\u53EF\u64FA\u653E\u7684\u50A2\u4FF1\u6216\u88DD\u98FE\u6A39\uFF01</div>
        <div class="muted" style="text-align:center;padding:12px 6px;">\u53EF\u524D\u5F80\u300C\u{1F528} \u88FD\u4F5C\u5BB6\u5177\u300D\u3001\u300C\u2693 \u78BC\u982D\u5546\u5E97\u300D\u6216\u300C\u{1F332} \u5CF6\u5DBC\u6797\u5834\uFF08\u79FB\u690D\u6A39\u6728\uFF09\u300D\u7372\u5F97\u64FA\u8A2D\u3002</div>
        <div class="action-bar" style="margin-top:8px;">
          <button type="button" class="btn-primary full" id="btnStorageOpenCraft">\u{1F528} \u524D\u5F80\u88FD\u4F5C\u5BB6\u5177</button>
        </div>
      `;let r=Ee("btnStorageOpenCraft");r&&(r.onclick=()=>cc());return}t.innerHTML=`
      <div class="panel-tip">\u9EDE\u64CA\u4E0B\u65B9\u50A2\u4FF1\u6216\u88DD\u98FE\u6A39\uFF0C\u5373\u53EF\u76F4\u63A5\u64FA\u653E\u5230\u71DF\u5730\u5CF6\u4E0A\u4E26\u62D6\u79FB\uFF0F\u65CB\u8F49\uFF01</div>
      <div class="storage-grid">
        ${i.map(({id:r,qty:o,item:l})=>`
          <button type="button" class="storage-cell" data-st-island="${r}">
            <div class="storage-cell-icon">${dt(r,l.icon,"md")}</div>
            <div class="storage-cell-name">${l.name}</div>
            <span class="storage-cell-badge">\u6301\u6709 \xD7${o}</span>
          </button>
        `).join("")}
      </div>
    `,t.querySelectorAll("[data-st-island]").forEach(r=>{r.onclick=()=>{$n(),st&&st.placeDecorItemFromCatalog(r.dataset.stIsland)}})})}function w0(){Mn("bag","\u{1F392} \u96A8\u8EAB\u80CC\u5305\u8207\u7D71\u8A08",()=>{let s=Ee("modalBody"),e=Object.entries(K.camp.bag).filter(([n,i])=>i>0&&qe[n]),t=K.camp.stats;s.innerHTML=`
      <div class="stats-strip">
        <span>\u{1F4B0} \u7D2F\u8A08\u8CFA\u53D6 <b>${t.totalEarned}</b> \u5E63</span>
        <span>\u{1F33E} \u6536\u6210 <b>${t.harvestedCrops}</b></span>
        <span>\u{1F373} \u6599\u7406 <b>${t.cookedDishes}</b></span>
        <span>\u{1F43E} \u990A\u6B96 <b>${t.raisedAnimals}</b></span>
      </div>
      <div class="card-list">
        ${e.length===0?'<div class="muted">\u80CC\u5305\u76EE\u524D\u7A7A\u7A7A\u7684\uFF0C\u53BB\u8FB2\u5730\u7A2E\u514D\u8CBB\u5730\u74DC\u5427\uFF01</div>':e.map(([n,i])=>`<div class="item-row"><span>${dt(n,qe[n].icon,"sm")} <b>${qe[n].name}</b> x${i}</span><span class="muted">${qe[n].sellPrice>0?`\u53EF\u8CE3 \u{1F4B0}${qe[n].sellPrice}/\u500B`:"\u6750\u6599\uFF0F\u6D88\u8017\u54C1"}</span></div>`).join("")}
      </div>
    `})}function b0(){Mn("airship","\u{1F388} \u98DB\u8247\u78BC\u982D\u30FB\u9EDE\u64CA\u6982\u5FF5\u5716\u642D\u4E58\u98DB\u8247",()=>{let s=Ee("modalBody"),e=[{floor:"1F",name:"\u6C42\u751F\u71DF\u5730",img:"assets/camp_1f.jpg",current:!0},{floor:"2F",name:"\u6D6E\u7A7A\u62C9\u5BC6\u5CF6",img:"assets/rummikub_2f.jpg",current:!1},{floor:"3F",name:"\u9F8D\u9580\u7AF6\u6280\u5CF6",img:"assets/dragongate_3f.jpg",current:!1},{floor:"4F",name:"\u8FF7\u9727\u6578\u7368\u53E4\u5CF6",img:"assets/sudoku_4f.jpg",current:!1}];s.innerHTML=`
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
    `,s.querySelectorAll("[data-fly]").forEach(t=>{t.onclick=()=>{let n=t.getAttribute("data-fly");if($n(),n==="1F"){_n("\u4F60\u76EE\u524D\u5C31\u5728\u6C42\u751F\u71DF\u5730\u56C9\uFF01");return}K.flyToFloor(n)}})})}function T0(s){if(K.isVisiting()){s==="tent"?Cd():s==="farm"?Ad():_n("\u{1F3E1} \u62DC\u8A2A\u6A21\u5F0F\u50C5\u53EF\u53C3\u89C0\u5E33\u7BF7\u5BA4\u5167\uFF0C\u4E26\u81F3\u8FB2\u7530\u5E6B\u6F86\u6C34\u6216\u5077\u83DC\u5594\uFF01");return}s==="tent"?Cd():s==="farm"?Ad():s==="forest"?y0():s==="campfire"?v0():s==="animals"?x0():s==="merchant"?M0():s==="airship"&&b0()}window.addEventListener("DOMContentLoaded",()=>{st=new aa(Ee("campCanvas"),Ee("worldLabels"),K,{onZoneInteract:T0,onTentObjectClick:S=>{S==="chest"&&Pd("tent")},onBuildSelect:S=>{let H=Ee("campBuildSelBar"),_=Ee("campBuildSelTitle"),P=Ee("btnBuildRotate"),L=Ee("btnBuildStore"),G=Ee("btnBuildChop"),X=Ee("campBuildRotSlider"),B=Ee("campBuildRotDeg");H&&H.classList.toggle("show",!!S),P&&P.classList.toggle("show",!!S),L&&(L.style.display=S&&S.isPlacedDecor?"":"none"),G&&(G.style.display=S&&(S.isTree||S.isPlacedDecor&&!S.isPlacedFurn)?"":"none"),_&&(_.textContent=S?S.label:""),S&&(X&&(X.value=String(S.rotDeg||0)),B&&(B.textContent=`${S.rotDeg||0}\xB0`))}}),Rd(),setTimeout(()=>{["assets/camp_1f.jpg","assets/rummikub_2f.jpg","assets/dragongate_3f.jpg","assets/sudoku_4f.jpg"].forEach(S=>{let H=new Image;H.decoding="async",H.src=S,typeof H.decode=="function"&&H.decode().catch(()=>{})})},500);let s=S=>{let H=Ee("campBuildRotSlider"),_=Ee("campBuildRotDeg");H&&document.activeElement!==H&&(H.value=String(S)),_&&(_.textContent=`${S}\xB0`)};Ee("btnBuildMode").onclick=()=>{$n(),document.body.classList.add("in-build"),Ee("campBuildOverlay").classList.add("show"),st.setBuildMode(!0),_n("\u{1F6E0}\uFE0F \u9032\u5165\u5EFA\u9020\u6A21\u5F0F\uFF1A\u9EDE\u9078\u8A2D\u65BD\u6216\u6A39\u6728\u5373\u53EF\u79FB\u52D5\u3001\u65CB\u8F49\u6216\u780D\u9664")},Ee("btnBuildDone").onclick=()=>{st.setBuildMode(!1),document.body.classList.remove("in-build"),Ee("campBuildOverlay").classList.remove("show"),_n("\u2705 \u5DF2\u5B8C\u6210\u71DF\u5730\u64FA\u8A2D")};let e=Ee("btnBuildCraft");e&&(e.onclick=()=>cc());let t=Ee("btnBuildStorage");t&&(t.onclick=()=>Pd("island")),Ee("btnBuildReset").onclick=()=>{st.resetCampLayout()},Ee("btnBuildRotate").onclick=()=>s(st.rotateSelectedBuildItem()),Ee("btnBuildRotateBar").onclick=()=>s(st.rotateSelectedBuildItem());let n=Ee("campBuildRotSlider");n&&(n.addEventListener("pointerdown",S=>S.stopPropagation()),n.addEventListener("input",()=>s(st.setSelectedBuildRotationDeg(n.value,!1))),n.addEventListener("change",()=>s(st.setSelectedBuildRotationDeg(n.value,!0))));let i=Ee("btnBuildStore");i&&(i.onclick=()=>{st.storeSelectedBuildItem()}),Ee("btnBuildChop").onclick=()=>{st.removeSelectedBuildItem()},Ee("btnBuildDeselect").onclick=()=>st.selectBuildItem(null);let r=Ee("btnToggleCamMode"),o=Ee("controlHint");r&&(r.onclick=()=>{let S=st.camGestureMode==="rotate"?"pan":"rotate";st.setCamGestureMode(S);let H=S==="rotate";r.textContent=H?"\u{1F3A5} \u65CB\u8F49\u4E2D":"\u{1F590}\uFE0F \u5E73\u79FB\u4E2D",r.classList.toggle("active",H),o&&(o.textContent=H?"\u55AE\u6307\u65CB\u8F49\u8996\u89D2 (0\xB0~90\xB0) \xB7 \u96D9\u6307\u7E2E\u653E\u8207\u5E73\u79FB \xB7 \u9EDE\u64CA\u8A2D\u5099\u4E92\u52D5":"\u55AE\u6307\u5E73\u79FB\u5730\u5716 \xB7 \u96D9\u6307\u7E2E\u653E\u8207\u65CB\u8F49 \xB7 \u9EDE\u64CA\u8A2D\u5099\u4E92\u52D5")});let l=Ee("btnResetCam");l&&(l.onclick=()=>{st.resetCampCamera(),_n("\u{1F9ED} \u8996\u89D2\u5DF2\u56DE\u6B63")}),Ee("btnOpenAccount").onclick=()=>K.openHubModal("player"),Ee("btnDailyClaim").onclick=()=>K.claimDaily(),Ee("btnReliefClaim").onclick=()=>K.claimRelief();let h=()=>{$n(),st&&st.mode==="tent"&&st.setMode("island"),K.exitVisitMode()},a=Ee("btnExitVisit");a&&(a.onclick=h);let c=Ee("btnExitVisitBottom");c&&(c.onclick=h),Ee("btnOpenFriends").onclick=()=>K.openHubModal("friends"),Ee("btnOpenRadar").onclick=()=>K.openHubModal("radar"),Ee("btnOpenBag").onclick=()=>w0(),Ee("modalClose").onclick=$n;let d=!1;Ee("modalBackdrop").addEventListener("pointerdown",S=>{d=S.target===Ee("modalBackdrop")}),Ee("modalBackdrop").addEventListener("click",S=>{d&&S.target===Ee("modalBackdrop")&&Date.now()-Hd>250&&$n(),d=!1}),Ee("feedPromptClose").onclick=Si;let u=!1;Ee("feedPromptBackdrop").addEventListener("pointerdown",S=>{u=S.target===Ee("feedPromptBackdrop")}),Ee("feedPromptBackdrop").addEventListener("click",S=>{u&&S.target===Ee("feedPromptBackdrop")&&Si(),u=!1});let p=0,m=0,g=0,f=0,x={el:null,layer:"",x:-9999,y:-9999,at:0};window.__suppressGhostClickAt=(S,H,_=450)=>{p=performance.now()+_,m=S,g=H},window.__lockCampNewPage=(S=420)=>{let H=performance.now()+S;H>f&&(f=H)};let y=new MutationObserver(S=>{for(let H of S)if(H.type==="childList"&&H.addedNodes.length){for(let _ of H.addedNodes)if(_.nodeType===1&&!_.classList?.contains("toast")&&_.id!=="toast"&&(_.matches?.(".modal-backdrop, .hub-backdrop, [role='dialog'], .confirm-backdrop")||_.querySelector?.("button"))){window.__lockCampNewPage(420);break}}else if(H.type==="attributes"&&H.target?.classList){let _=H.target;(_.id==="feedPromptBackdrop"||_.id==="furnPreviewBackdrop"||_.id==="tentDecorOverlay"||_.id==="campBuildOverlay")&&(_.classList.contains("active")||_.classList.contains("show")||_.style.display==="flex"||_.style.display==="block")&&window.__lockCampNewPage(420)}});y.observe(document.body,{childList:!0}),["feedPromptBackdrop","furnPreviewBackdrop","tentDecorOverlay","campBuildOverlay"].forEach(S=>{let H=Ee(S);H&&y.observe(H,{attributes:!0,attributeFilter:["class","style"]})});let v=S=>S.isTrusted&&performance.now()<f?(S.preventDefault(),S.stopImmediatePropagation(),!0):!1;["pointerdown","pointerup","touchstart"].forEach(S=>{document.addEventListener(S,H=>{performance.now()<f&&H.isTrusted&&H.target&&H.target.closest&&H.target.closest("button, [role='button'], input, select, textarea, a, .world-label, .seed-pill, .plot-card, .shop-card, .modal-backdrop")&&v(H)},!0)});let b=S=>{if(!S||!S.closest)return"island";let H=S.closest("#furnPreviewBackdrop, #feedPromptBackdrop, #modalBackdrop, #hubModalBackdrop, .modal-backdrop, .tent-decor-overlay, .top-hud, .camp-bottom-dock, #worldLabels");return H?H.id||H.className||"overlay":"island"};document.addEventListener("click",S=>{if(v(S))return;let H=performance.now();if(S.isTrusted&&H<p&&Math.hypot(S.clientX-m,S.clientY-g)<48){S.preventDefault(),S.stopImmediatePropagation(),p=0;return}let _=S.target&&S.target.closest?S.target.closest("button, [role='button'], .world-label, a[href]"):null;if(!_)return;let P=b(_);if(x.el&&_!==x.el&&H-x.at<340&&Math.hypot(S.clientX-x.x,S.clientY-x.y)<48&&(P!==x.layer||x.el.isConnected&&_.isConnected)){S.preventDefault(),S.stopImmediatePropagation();return}x={el:_,layer:P,x:S.clientX,y:S.clientY,at:H}},!0);let M=S=>{if(!S)return;let H=null;S.addEventListener("pointerdown",_=>{if(_.pointerType==="mouse"&&_.button!==0)return;let P=_.target&&_.target.closest?_.target.closest("button:not(:disabled)"):null;if(!P||P.dataset.hold||!S.contains(P)){H=null;return}H={id:_.pointerId,x:_.clientX,y:_.clientY,at:Date.now()}}),S.addEventListener("pointercancel",()=>{H=null}),S.addEventListener("pointerup",_=>{if(!H||H.id!==_.pointerId)return;let P=_.clientX-H.x,L=_.clientY-H.y,G=Date.now()-H.at;if(H=null,Math.hypot(P,L)>14||G>600)return;let X=document.elementFromPoint(_.clientX,_.clientY)||_.target,B=X&&X.closest?X.closest("button:not(:disabled)"):null;!B||!S.contains(B)||(p=performance.now()+450,m=_.clientX,g=_.clientY,B.click())})};M(Ee("modalBody")),M(Ee("feedPromptBody"));let E=!1,T=()=>{if(E||K.isVisiting())return;let S=K.getUnreadVisitorSummary?K.getUnreadVisitorSummary():{total:0};if(S.total>0){E=!0;let H=[];S.stealCount>0&&H.push(`\u{1F977} \u88AB\u5077 ${S.stealCount} \u6B21`),S.waterCount>0&&H.push(`\u{1F4A7} \u5E6B\u6F86 ${S.waterCount} \u6B21`),_n(`\u{1F440} \u96E2\u958B\u671F\u9593\u6709\u597D\u53CB\u4F86\u8A2A\uFF08${H.join("\u30FB")}\uFF09\uFF0C\u5FEB\u5230\u8FB2\u7530\u300C\u{1F4DC} \u8A2A\u5BA2\u300D\u770B\u770B\uFF01`)}},A=0;K.onChange(()=>{Rd(),T(),!Qi&&(st&&(st.applySkyMode(K.skyMode),A||(A=requestAnimationFrame(()=>{A=0,st&&st.syncFromState()}))),Xn())});let C="";setInterval(()=>{let S=Date.now(),H=K.camp.plots.filter(B=>K.isPlotUnlocked(B.index)&&B.cropId&&K.getPlotProgress(B,S).state==="ready").map(B=>B.index),_=(K.camp.forestPlots||[]).filter(B=>K.isForestPlotUnlocked(B.index)&&B.treeId&&K.getForestProgress(B,S).state==="ready").map(B=>B.index),P=K.camp.incubators.filter(B=>K.getEggProgress(B,S).ready).map(B=>B.uid),L=K.camp.animals.filter(B=>K.getAnimalProgress(B,S).ready).map(B=>B.uid),G=K.camp.animals.filter(B=>K.getByproductProgress(B,S)?.ready).map(B=>B.uid),X=`${H.join(",")}|${_.join(",")}|${P.join(",")}|${L.join(",")}|${G.join(",")}`;if(X!==C&&(C=X,st&&st.syncFromState(),Kt&&["farm","forest","animals"].includes(Kt.type))){Xn();return}if(Kt&&Kt.type==="farm")for(let B=0;B<24;B++){if(!K.isPlotUnlocked(B))continue;let O=K.camp.plots[B];if(!O||!O.cropId)continue;let k=K.getPlotProgress(O,S),z=document.querySelector(`[data-plot-bar="${B}"]`),$=document.querySelector(`[data-plot-rem="${B}"]`);z&&(z.style.width=`${Math.round(k.pct*100)}%`),$&&($.textContent=Gt(k.remSec))}else if(Kt&&Kt.type==="forest")for(let B=0;B<9;B++){if(!K.isForestPlotUnlocked(B))continue;let O=(K.camp.forestPlots||[])[B];if(!O||!O.treeId)continue;let k=K.getForestProgress(O,S),z=document.querySelector(`[data-forest-bar="${B}"]`),$=document.querySelector(`[data-forest-rem="${B}"]`);z&&(z.style.width=`${Math.round(k.pct*100)}%`),$&&($.textContent=Gt(k.remSec))}else Kt&&Kt.type==="animals"&&(K.camp.incubators.forEach(B=>{let O=K.getEggProgress(B,S),k=document.querySelector(`[data-egg-bar="${B.uid}"]`),z=document.querySelector(`[data-egg-rem="${B.uid}"]`);k&&(k.style.width=`${Math.round(O.pct*100)}%`),z&&!O.ready&&(z.textContent=Gt(O.remSec))}),K.camp.animals.forEach(B=>{let O=K.getAnimalProgress(B,S),k=document.querySelector(`[data-ani-bar="${B.uid}"]`),z=document.querySelector(`[data-ani-rem="${B.uid}"]`);k&&(k.style.width=`${Math.round(O.pct*100)}%`),z&&!O.ready&&(z.textContent=Gt(O.remSec));let $=K.getByproductProgress(B,S);if($){let de=document.querySelector(`[data-prod-bar="${B.uid}"]`),I=document.querySelector(`[data-prod-rem="${B.uid}"]`);de&&(de.style.width=`${Math.round($.pct*100)}%`),I&&!$.ready&&(I.innerHTML=`${dt($.byproduct.id,$.byproduct.icon,"xs")} ${Gt($.remSec)}`)}}))},1e3)});})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
