(()=>{var nc=1,Xc=2,yi=3,Oi=0,Ot=1,vr=2;var Ki=100;var Sa=204,Ea=205;var Rs=0,jc=1,qc=2,Ui=0,Yc=1,Zc=2,Jc=3,Kc=4,$c=5,Qc=6;var rc=300,On=301,Fn=302,Ta=303,wa=304,Cs=306,Aa=1e3,Mi=1001,Ra=1002,It=1003,Uo=1004;var Vs=1005;var Qt=1006,eh=1007;var Jr=1008;var tn=1009;var bo=1012,sc=1013,Ii=1014,Di=1015,lr=1016,ac=1017,oc=1018,nn=1020;var si=1023;var rn=1026,Bn=1027;var lc=1029;var cc=1031,hc=1033,ks=33776,Ws=33777,Xs=33778,js=33779,No=35840,Oo=35841,Fo=35842,Bo=35843,uc=36196,zo=37492,Ho=37496,Go=37808,Vo=37809,ko=37810,Wo=37811,Xo=37812,jo=37813,qo=37814,Yo=37815,Zo=37816,Jo=37817,Ko=37818,$o=37819,Qo=37820,el=37821,qs=36492,tl=36494,il=36495;var nl=36284,rl=36285,sl=36286;var Kr=2300,$r=2301,Ys=2302,al=2400,ol=2401,ll=2402;var dc=3e3,sn=3001;var ai="",_t="srgb",bi="srgb-linear",So="display-p3",Ps="display-p3-linear",Qr="linear",rt="srgb",es="rec709",ts="p3";var fn=7680;var cl=35044;var hl="300 es",Ca=1035,zn=2e3,is=2001,Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let n=0,s=i.length;n<s;n++)i[n].call(this,e);e.target=null}}},At=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ul=1234567,Dn=Math.PI/180,cr=180/Math.PI;function hn(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(At[255&r]+At[r>>8&255]+At[r>>16&255]+At[r>>24&255]+"-"+At[255&e]+At[e>>8&255]+"-"+At[e>>16&15|64]+At[e>>24&255]+"-"+At[63&t|128]+At[t>>8&255]+"-"+At[t>>16&255]+At[t>>24&255]+At[255&i]+At[i>>8&255]+At[i>>16&255]+At[i>>24&255]).toLowerCase()}function vt(r,e,t){return Math.max(e,Math.min(t,r))}function Pa(r,e){return(r%e+e)%e}function ir(r,e,t){return(1-t)*r+t*e}function La(r){return(r&r-1)==0&&r!==0}function ns(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Ln(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Pt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var St={DEG2RAD:Dn,RAD2DEG:cr,generateUUID:hn,clamp:vt,euclideanModulo:Pa,mapLinear:function(r,e,t,i,n){return i+(r-e)*(n-i)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:ir,damp:function(r,e,t,i){return ir(r,e,1-Math.exp(-t*i))},pingpong:function(r,e=1){return e-Math.abs(Pa(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(ul=r);let e=ul+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Dn},radToDeg:function(r){return r*cr},isPowerOfTwo:La,ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:ns,setQuaternionFromProperEuler:function(r,e,t,i,n){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),h=a((e+i)/2),d=s((e-i)/2),u=a((e-i)/2),p=s((i-e)/2),g=a((i-e)/2);switch(n){case"XYX":r.set(o*h,l*d,l*u,o*c);break;case"YZY":r.set(l*u,o*h,l*d,o*c);break;case"ZXZ":r.set(l*d,l*u,o*h,o*c);break;case"XZX":r.set(o*h,l*g,l*p,o*c);break;case"YXY":r.set(l*p,o*h,l*g,o*c);break;case"ZYZ":r.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}},normalize:Pt,denormalize:Ln},le=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},We=class r{constructor(e,t,i,n,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c)}set(e,t,i,n,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],g=i[8],_=n[0],m=n[3],y=n[6],f=n[1],v=n[4],M=n[7],A=n[2],x=n[5],S=n[8];return s[0]=a*_+o*f+l*A,s[3]=a*m+o*v+l*x,s[6]=a*y+o*M+l*S,s[1]=c*_+h*f+d*A,s[4]=c*m+h*v+d*x,s[7]=c*y+h*M+d*S,s[2]=u*_+p*f+g*A,s[5]=u*m+p*v+g*x,s[8]=u*y+p*M+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,p=c*s-a*l,g=t*d+i*u+n*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(n*c-h*i)*_,e[2]=(o*i-n*a)*_,e[3]=u*_,e[4]=(h*t-n*l)*_,e[5]=(n*s-o*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Zs.makeScale(e,t)),this}rotate(e){return this.premultiply(Zs.makeRotation(-e)),this}translate(e,t){return this.premultiply(Zs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zs=new We;function pc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function rs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function th(){let r=rs("canvas");return r.style.display="block",r}var dl={};function nr(r){r in dl||(dl[r]=!0,console.warn(r))}var pl=new We().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ml=new We().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Mr={[bi]:{transfer:Qr,primaries:es,toReference:r=>r,fromReference:r=>r},[_t]:{transfer:rt,primaries:es,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Ps]:{transfer:Qr,primaries:ts,toReference:r=>r.applyMatrix3(ml),fromReference:r=>r.applyMatrix3(pl)},[So]:{transfer:rt,primaries:ts,toReference:r=>r.convertSRGBToLinear().applyMatrix3(ml),fromReference:r=>r.applyMatrix3(pl).convertLinearToSRGB()}},ih=new Set([bi,Ps]),it={enabled:!0,_workingColorSpace:bi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!ih.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let i=Mr[e].toReference;return(0,Mr[t].fromReference)(i(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return Mr[r].primaries},getTransfer:function(r){return r===ai?Qr:Mr[r].transfer}};function Un(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function Js(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var gn,ss=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{gn===void 0&&(gn=rs("canvas")),gn.width=e.width,gn.height=e.height;let i=gn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=gn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=rs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=255*Un(s[a]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Un(t[i]/255)):t[i]=Un(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},nh=0,as=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nh++}),this.uuid=hn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Ks(n[a].image)):s.push(Ks(n[a]))}else s=Ks(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function Ks(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ss.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rh=0,ei=class r extends Fi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=1001,n=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rh++}),this.uuid=hn(),this.name="",this.source=new as(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(nr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===sn?_t:ai),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Aa:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case Ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Aa:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case Ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return nr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===_t?sn:dc}set encoding(e){nr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===sn?_t:ai}};ei.DEFAULT_IMAGE=null,ei.DEFAULT_MAPPING=rc,ei.DEFAULT_ANISOTROPY=1;var ft=class r{constructor(e=0,t=0,i=0,n=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],_=l[2],m=l[6],y=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,M=(p+1)/2,A=(y+1)/2,x=(h+u)/4,S=(d+_)/4,L=(g+m)/4;return v>M&&v>A?v<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(v),n=x/i,s=S/i):M>A?M<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(M),i=x/n,s=L/n):A<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(A),i=S/s,n=L/s),this.set(i,n,s,t),this}let f=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(f)<.001&&(f=1),this.x=(m-g)/f,this.y=(d-_)/f,this.z=(u-h)/f,this.w=Math.acos((c+p+y-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ia=class extends Fi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let n={width:e,height:t,depth:1};i.encoding!==void 0&&(nr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===sn?_t:ai),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new ei(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){this.width===e&&this.height===t&&this.depth===i||(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new as(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class extends Ia{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},os=class extends ei{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=It,this.minFilter=It,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Da=class extends ei{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=It,this.minFilter=It,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oi=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=s[a+0],p=s[a+1],g=s[a+2],_=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=u,e[t+1]=p,e[t+2]=g,void(e[t+3]=_);if(d!==_||l!==u||c!==p||h!==g){let m=1-o,y=l*u+c*p+h*g+d*_,f=y>=0?1:-1,v=1-y*y;if(v>Number.EPSILON){let A=Math.sqrt(v),x=Math.atan2(A,y*f);m=Math.sin(m*x)/A,o=Math.sin(o*x)/A}let M=o*f;if(l=l*m+u*M,c=c*m+p*M,h=h*m+g*M,d=d*m+_*M,m===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=A,c*=A,h*=A,d*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[a],u=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+h*d+l*p-c*u,e[t+1]=l*g+h*u+c*d-o*p,e[t+2]=c*g+h*p+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(s/2),u=l(i/2),p=l(n/2),g=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-n)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(s+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(s-c)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-n)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*n+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),n=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(n),i*Math.sin(s),i*Math.cos(s),t*Math.sin(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class r{constructor(e=0,t=0,i=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-s*n),d=2*(s*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-s*d,this.z=n+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $s.copy(this).projectOnVector(e),this.sub($s)}reflect(e){return this.sub($s.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$s=new R,fl=new oi,li=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Jt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Jt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Jt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Jt):Jt.fromBufferAttribute(s,a),Jt.applyMatrix4(e.matrixWorld),this.expandByPoint(Jt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),br.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),br.copy(i.boundingBox)),br.applyMatrix4(e.matrixWorld),this.union(br)}let n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Jt),Jt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Kn),Sr.subVectors(this.max,Kn),_n.subVectors(e.a,Kn),vn.subVectors(e.b,Kn),yn.subVectors(e.c,Kn),Ai.subVectors(vn,_n),Ri.subVectors(yn,vn),ji.subVectors(_n,yn);let t=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-ji.z,ji.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,ji.z,0,-ji.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-ji.y,ji.x,0];return!!Qs(t,_n,vn,yn,Sr)&&(t=[1,0,0,0,1,0,0,0,1],!!Qs(t,_n,vn,yn,Sr)&&(Er.crossVectors(Ai,Ri),t=[Er.x,Er.y,Er.z],Qs(t,_n,vn,yn,Sr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Jt).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},mi=[new R,new R,new R,new R,new R,new R,new R,new R],Jt=new R,br=new li,_n=new R,vn=new R,yn=new R,Ai=new R,Ri=new R,ji=new R,Kn=new R,Sr=new R,Er=new R,qi=new R;function Qs(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){qi.fromArray(r,s);let o=n.x*Math.abs(qi.x)+n.y*Math.abs(qi.y)+n.z*Math.abs(qi.z),l=e.dot(qi),c=t.dot(qi),h=i.dot(qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var sh=new li,$n=new R,ea=new R,ci=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):sh.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$n.subVectors(e,this.center);let t=$n.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector($n,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ea.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($n.copy(e.center).add(ea)),this.expandByPoint($n.copy(e.center).sub(ea))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},fi=new R,ta=new R,Tr=new R,Ci=new R,ia=new R,wr=new R,na=new R,Hn=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){ta.copy(e).add(t).multiplyScalar(.5),Tr.copy(t).sub(e).normalize(),Ci.copy(this.origin).sub(ta);let s=.5*e.distanceTo(t),a=-this.direction.dot(Tr),o=Ci.dot(this.direction),l=-Ci.dot(Tr),c=Ci.lengthSq(),h=Math.abs(1-a*a),d,u,p,g;if(h>0)if(d=a*l-o,u=a*o-l,g=s*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(ta).addScaledVector(Tr,u),p}intersectSphere(e,t){fi.subVectors(e.center,this.origin);let i=fi.dot(this.direction),n=fi.dot(fi)-i*i,s=e.radius*e.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,n=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,n=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||s>n?null:((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>n?null:((o>i||i!=i)&&(i=o),(l<n||n!=n)&&(n=l),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,i,n,s){ia.subVectors(t,e),wr.subVectors(i,e),na.crossVectors(ia,wr);let a,o=this.direction.dot(na);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Ci.subVectors(this.origin,e);let l=a*this.direction.dot(wr.crossVectors(Ci,wr));if(l<0)return null;let c=a*this.direction.dot(ia.cross(Ci));if(c<0||l+c>o)return null;let h=-a*Ci.dot(na);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class r{constructor(e,t,i,n,s,a,o,l,c,h,d,u,p,g,_,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c,h,d,u,p,g,_,m)}set(e,t,i,n,s,a,o,l,c,h,d,u,p,g,_,m){let y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=n,y[1]=s,y[5]=a,y[9]=o,y[13]=l,y[2]=c,y[6]=h,y[10]=d,y[14]=u,y[3]=p,y[7]=g,y[11]=_,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/xn.setFromMatrixColumn(e,0).length(),s=1/xn.setFromMatrixColumn(e,1).length(),a=1/xn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*h,p=a*d,g=o*h,_=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,g=c*h,_=c*d;t[0]=u+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,g=c*h,_=c*d;t[0]=u-_*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,g=o*h,_=o*d;t[0]=l*h,t[4]=g*c-p,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-u*d,t[8]=g*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+g,t[10]=u-_*d}else if(e.order==="XZY"){let u=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=a*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ah,e,oh)}lookAt(e,t,i){let n=this.elements;return Bt.subVectors(e,t),Bt.lengthSq()===0&&(Bt.z=1),Bt.normalize(),Pi.crossVectors(i,Bt),Pi.lengthSq()===0&&(Math.abs(i.z)===1?Bt.x+=1e-4:Bt.z+=1e-4,Bt.normalize(),Pi.crossVectors(i,Bt)),Pi.normalize(),Ar.crossVectors(Bt,Pi),n[0]=Pi.x,n[4]=Ar.x,n[8]=Bt.x,n[1]=Pi.y,n[5]=Ar.y,n[9]=Bt.y,n[2]=Pi.z,n[6]=Ar.z,n[10]=Bt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],g=i[2],_=i[6],m=i[10],y=i[14],f=i[3],v=i[7],M=i[11],A=i[15],x=n[0],S=n[4],L=n[8],I=n[12],U=n[1],B=n[5],P=n[9],H=n[13],V=n[2],se=n[6],he=n[10],ie=n[14],Y=n[3],ne=n[7],k=n[11],K=n[15];return s[0]=a*x+o*U+l*V+c*Y,s[4]=a*S+o*B+l*se+c*ne,s[8]=a*L+o*P+l*he+c*k,s[12]=a*I+o*H+l*ie+c*K,s[1]=h*x+d*U+u*V+p*Y,s[5]=h*S+d*B+u*se+p*ne,s[9]=h*L+d*P+u*he+p*k,s[13]=h*I+d*H+u*ie+p*K,s[2]=g*x+_*U+m*V+y*Y,s[6]=g*S+_*B+m*se+y*ne,s[10]=g*L+_*P+m*he+y*k,s[14]=g*I+_*H+m*ie+y*K,s[3]=f*x+v*U+M*V+A*Y,s[7]=f*S+v*B+M*se+A*ne,s[11]=f*L+v*P+M*he+A*k,s[15]=f*I+v*H+M*ie+A*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+s*l*d-n*c*d-s*o*u+i*c*u+n*o*p-i*l*p)+e[7]*(+t*l*p-t*c*u+s*a*u-n*a*p+n*c*h-s*l*h)+e[11]*(+t*c*d-t*o*p-s*a*d+i*a*p+s*o*h-i*c*h)+e[15]*(-n*o*h-t*l*d+t*o*u+n*a*d-i*a*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],_=e[13],m=e[14],y=e[15],f=d*m*c-_*u*c+_*l*p-o*m*p-d*l*y+o*u*y,v=g*u*c-h*m*c-g*l*p+a*m*p+h*l*y-a*u*y,M=h*_*c-g*d*c+g*o*p-a*_*p-h*o*y+a*d*y,A=g*d*l-h*_*l-g*o*u+a*_*u+h*o*m-a*d*m,x=t*f+i*v+n*M+s*A;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=f*S,e[1]=(_*u*s-d*m*s-_*n*p+i*m*p+d*n*y-i*u*y)*S,e[2]=(o*m*s-_*l*s+_*n*c-i*m*c-o*n*y+i*l*y)*S,e[3]=(d*l*s-o*u*s-d*n*c+i*u*c+o*n*p-i*l*p)*S,e[4]=v*S,e[5]=(h*m*s-g*u*s+g*n*p-t*m*p-h*n*y+t*u*y)*S,e[6]=(g*l*s-a*m*s-g*n*c+t*m*c+a*n*y-t*l*y)*S,e[7]=(a*u*s-h*l*s+h*n*c-t*u*c-a*n*p+t*l*p)*S,e[8]=M*S,e[9]=(g*d*s-h*_*s-g*i*p+t*_*p+h*i*y-t*d*y)*S,e[10]=(a*_*s-g*o*s+g*i*c-t*_*c-a*i*y+t*o*y)*S,e[11]=(h*o*s-a*d*s-h*i*c+t*d*c+a*i*p-t*o*p)*S,e[12]=A*S,e[13]=(h*_*n-g*d*n+g*i*u-t*_*u-h*i*m+t*d*m)*S,e[14]=(g*o*n-a*_*n-g*i*l+t*_*l+a*i*m-t*o*m)*S,e[15]=(a*d*n-h*o*n+h*i*l-t*d*l-a*i*u+t*o*u)*S,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,u=s*c,p=s*h,g=s*d,_=a*h,m=a*d,y=o*d,f=l*c,v=l*h,M=l*d,A=i.x,x=i.y,S=i.z;return n[0]=(1-(_+y))*A,n[1]=(p+M)*A,n[2]=(g-v)*A,n[3]=0,n[4]=(p-M)*x,n[5]=(1-(u+y))*x,n[6]=(m+f)*x,n[7]=0,n[8]=(g+v)*S,n[9]=(m-f)*S,n[10]=(1-(u+_))*S,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,s=xn.set(n[0],n[1],n[2]).length(),a=xn.set(n[4],n[5],n[6]).length(),o=xn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],Kt.copy(this);let l=1/s,c=1/a,h=1/o;return Kt.elements[0]*=l,Kt.elements[1]*=l,Kt.elements[2]*=l,Kt.elements[4]*=c,Kt.elements[5]*=c,Kt.elements[6]*=c,Kt.elements[8]*=h,Kt.elements[9]*=h,Kt.elements[10]*=h,t.setFromRotationMatrix(Kt),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,n,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(i-n),d=(t+e)/(t-e),u=(i+n)/(i-n),p,g;if(o===zn)p=-(a+s)/(a-s),g=-2*a*s/(a-s);else{if(o!==is)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),g=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-n),d=1/(a-s),u=(t+e)*c,p=(i+n)*h,g,_;if(o===zn)g=(a+s)*d,_=-2*d;else{if(o!==is)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);g=s*d,_=-1*d}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},xn=new R,Kt=new Ve,ah=new R(0,0,0),oh=new R(1,1,1),Pi=new R,Ar=new R,Bt=new R,gl=new Ve,_l=new oi,ls=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-vt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return gl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _l.setFromEuler(this),this.setFromQuaternion(_l,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ls.DEFAULT_ORDER="XYZ";var cs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},lh=0,vl=new R,Mn=new oi,gi=new Ve,Rr=new R,Qn=new R,ch=new R,hh=new oi,yl=new R(1,0,0),xl=new R(0,1,0),Ml=new R(0,0,1),uh={type:"added"},dh={type:"removed"},Dt=class r extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lh++}),this.uuid=hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new R,t=new ls,i=new oi,n=new R(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ve},normalMatrix:{value:new We}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mn.setFromAxisAngle(e,t),this.quaternion.multiply(Mn),this}rotateOnWorldAxis(e,t){return Mn.setFromAxisAngle(e,t),this.quaternion.premultiply(Mn),this}rotateX(e){return this.rotateOnAxis(yl,e)}rotateY(e){return this.rotateOnAxis(xl,e)}rotateZ(e){return this.rotateOnAxis(Ml,e)}translateOnAxis(e,t){return vl.copy(e).applyQuaternion(this.quaternion),this.position.add(vl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yl,e)}translateY(e){return this.translateOnAxis(xl,e)}translateZ(e){return this.translateOnAxis(Ml,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Rr.copy(e):Rr.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Qn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Qn,Rr,this.up):gi.lookAt(Rr,Qn,this.up),this.quaternion.setFromRotationMatrix(gi),n&&(gi.extractRotation(n.matrixWorld),Mn.setFromRotationMatrix(gi),this.quaternion.premultiply(Mn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(uh)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dh)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qn,e,ch),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qn,hh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++){let s=t[i];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let n=this.children;for(let s=0,a=n.length;s<a;s++){let o=n[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),n.maxGeometryCount=this._maxGeometryCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};Dt.DEFAULT_UP=new R(0,1,0),Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $t=new R,_i=new R,ra=new R,vi=new R,bn=new R,Sn=new R,bl=new R,sa=new R,aa=new R,oa=new R,Cr=!1,en=class r{constructor(e=new R,t=new R,i=new R){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),$t.subVectors(e,t),n.cross($t);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){$t.subVectors(n,t),_i.subVectors(i,t),ra.subVectors(e,t);let a=$t.dot($t),o=$t.dot(_i),l=$t.dot(ra),c=_i.dot(_i),h=_i.dot(ra),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,g=(a*h-o*l)*u;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,vi)!==null&&vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getUV(e,t,i,n,s,a,o,l){return Cr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Cr=!0),this.getInterpolation(e,t,i,n,s,a,o,l)}static getInterpolation(e,t,i,n,s,a,o,l){return this.getBarycoord(e,t,i,n,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,vi.x),l.addScaledVector(a,vi.y),l.addScaledVector(o,vi.z),l)}static isFrontFacing(e,t,i,n){return $t.subVectors(i,t),_i.subVectors(e,t),$t.cross(_i).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $t.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),.5*$t.cross(_i).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,n,s){return Cr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Cr=!0),r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,a,o;bn.subVectors(n,i),Sn.subVectors(s,i),sa.subVectors(e,i);let l=bn.dot(sa),c=Sn.dot(sa);if(l<=0&&c<=0)return t.copy(i);aa.subVectors(e,n);let h=bn.dot(aa),d=Sn.dot(aa);if(h>=0&&d<=h)return t.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(bn,a);oa.subVectors(e,s);let p=bn.dot(oa),g=Sn.dot(oa);if(g>=0&&p<=g)return t.copy(s);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Sn,o);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return bl.subVectors(s,n),o=(d-h)/(d-h+(p-g)),t.copy(n).addScaledVector(bl,o);let y=1/(m+_+u);return a=_*y,o=u*y,t.copy(i).addScaledVector(bn,a).addScaledVector(Sn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},Pr={h:0,s:0,l:0};function la(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Re=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,it.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=it.workingColorSpace){if(e=Pa(e,1),t=vt(t,0,1),i=vt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=la(a,s,e+1/3),this.g=la(a,s,e),this.b=la(a,s,e-1/3)}return it.toWorkingColorSpace(this,n),this}setStyle(e,t=_t){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let i=mc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Un(e.r),this.g=Un(e.g),this.b=Un(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return it.fromWorkingColorSpace(Rt.copy(this),e),65536*Math.round(vt(255*Rt.r,0,255))+256*Math.round(vt(255*Rt.g,0,255))+Math.round(vt(255*Rt.b,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.fromWorkingColorSpace(Rt.copy(this),t);let i=Rt.r,n=Rt.g,s=Rt.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.fromWorkingColorSpace(Rt.copy(this),t),e.r=Rt.r,e.g=Rt.g,e.b=Rt.b,e}getStyle(e=_t){it.fromWorkingColorSpace(Rt.copy(this),e);let t=Rt.r,i=Rt.g,n=Rt.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(Pr);let i=ir(Li.h,Pr.h,t),n=ir(Li.s,Pr.s,t),s=ir(Li.l,Pr.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rt=new Re;Re.NAMES=mc;var ph=0,Ei=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ph++}),this.uuid=hn(),this.name="",this.type="Material",this.blending=1,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sa,this.blendDst=Ea,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fn,this.stencilZFail=fn,this.stencilZPass=fn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==Oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Sa&&(i.blendSrc=this.blendSrc),this.blendDst!==Ea&&(i.blendDst=this.blendDst),this.blendEquation!==Ki&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==fn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==fn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},pt=class extends Ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Rs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vd=mh();function mh(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,n[l]=24,n[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,n[l]=-c-1,n[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,n[l]=13,n[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,n[l]=24,n[256|l]=24):(i[l]=31744,i[256|l]=64512,n[l]=13,n[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(8388608&c)==0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}var mt=new R,Lr=new le,kt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=cl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Lr.fromBufferAttribute(this,t),Lr.applyMatrix3(e),this.setXY(t,Lr.x,Lr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix3(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix4(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mt.fromBufferAttribute(this,t),mt.applyNormalMatrix(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mt.fromBufferAttribute(this,t),mt.transformDirection(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ln(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Pt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array),n=Pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array),n=Pt(n,this.array),s=Pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cl&&(e.usage=this.usage),e}};var hs=class extends kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var us=class extends kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var De=class extends kt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var fh=0,Vt=new Ve,ca=new Dt,En=new R,zt=new li,er=new li,bt=new R,ct=class r extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fh++}),this.uuid=hn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pc(e)?us:hs)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new We().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vt.makeRotationFromQuaternion(e),this.applyMatrix4(Vt),this}rotateX(e){return Vt.makeRotationX(e),this.applyMatrix4(Vt),this}rotateY(e){return Vt.makeRotationY(e),this.applyMatrix4(Vt),this}rotateZ(e){return Vt.makeRotationZ(e),this.applyMatrix4(Vt),this}translate(e,t,i){return Vt.makeTranslation(e,t,i),this.applyMatrix4(Vt),this}scale(e,t,i){return Vt.makeScale(e,t,i),this.applyMatrix4(Vt),this}lookAt(e){return ca.lookAt(e),ca.updateMatrix(),this.applyMatrix4(ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(En).negate(),this.translate(En.x,En.y,En.z),this}setFromPoints(e){let t=[];for(let i=0,n=e.length;i<n;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new De(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];zt.setFromBufferAttribute(s),this.morphTargetsRelative?(bt.addVectors(this.boundingBox.min,zt.min),this.boundingBox.expandByPoint(bt),bt.addVectors(this.boundingBox.max,zt.max),this.boundingBox.expandByPoint(bt)):(this.boundingBox.expandByPoint(zt.min),this.boundingBox.expandByPoint(zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new R,1/0);if(e){let i=this.boundingSphere.center;if(zt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];er.setFromBufferAttribute(o),this.morphTargetsRelative?(bt.addVectors(zt.min,er.min),zt.expandByPoint(bt),bt.addVectors(zt.max,er.max),zt.expandByPoint(bt)):(zt.expandByPoint(er.min),zt.expandByPoint(er.max))}zt.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)bt.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(bt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)bt.fromBufferAttribute(o,c),l&&(En.fromBufferAttribute(e,c),bt.add(En)),n=Math.max(n,i.distanceToSquared(bt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=e.array,n=t.position.array,s=t.normal.array,a=t.uv.array,o=n.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let U=0;U<o;U++)c[U]=new R,h[U]=new R;let d=new R,u=new R,p=new R,g=new le,_=new le,m=new le,y=new R,f=new R;function v(U,B,P){d.fromArray(n,3*U),u.fromArray(n,3*B),p.fromArray(n,3*P),g.fromArray(a,2*U),_.fromArray(a,2*B),m.fromArray(a,2*P),u.sub(d),p.sub(d),_.sub(g),m.sub(g);let H=1/(_.x*m.y-m.x*_.y);isFinite(H)&&(y.copy(u).multiplyScalar(m.y).addScaledVector(p,-_.y).multiplyScalar(H),f.copy(p).multiplyScalar(_.x).addScaledVector(u,-m.x).multiplyScalar(H),c[U].add(y),c[B].add(y),c[P].add(y),h[U].add(f),h[B].add(f),h[P].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:i.length}]);for(let U=0,B=M.length;U<B;++U){let P=M[U],H=P.start;for(let V=H,se=H+P.count;V<se;V+=3)v(i[V+0],i[V+1],i[V+2])}let A=new R,x=new R,S=new R,L=new R;function I(U){S.fromArray(s,3*U),L.copy(S);let B=c[U];A.copy(B),A.sub(S.multiplyScalar(S.dot(B))).normalize(),x.crossVectors(L,B);let P=x.dot(h[U])<0?-1:1;l[4*U]=A.x,l[4*U+1]=A.y,l[4*U+2]=A.z,l[4*U+3]=P}for(let U=0,B=M.length;U<B;++U){let P=M[U],H=P.start;for(let V=H,se=H+P.count;V<se;V+=3)I(i[V+0]),I(i[V+1]),I(i[V+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new kt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let n=new R,s=new R,a=new R,o=new R,l=new R,c=new R,h=new R,d=new R;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);n.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,s),d.subVectors(n,s),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)n.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(n,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)bt.fromBufferAttribute(e,t),bt.normalize(),e.setXYZ(t,bt.x,bt.y,bt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let _=0,m=l.length;_<m;_++){p=o.isInterleavedBufferAttribute?l[_]*o.data.stride+o.offset:l[_]*h;for(let y=0;y<h;y++)u[g++]=c[p++]}return new kt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=e(n[o],i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let u=e(c[h],i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sl=new Ve,Yi=new Hn,Ir=new ci,El=new R,Tn=new R,wn=new R,An=new R,ha=new R,Dr=new R,Ur=new le,Nr=new le,Or=new le,Tl=new R,wl=new R,Al=new R,Fr=new R,Br=new R,ce=class extends Dt{constructor(e=new ct,t=new pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(s&&o){Dr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(ha.fromBufferAttribute(d,e),a?Dr.addScaledVector(ha,h):Dr.addScaledVector(ha.sub(t),h))}t.add(Dr)}return t}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Ir.copy(i.boundingSphere),Ir.applyMatrix4(s),Yi.copy(e.ray).recast(e.near),Ir.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(Ir,El)===null||Yi.origin.distanceToSquared(El)>(e.far-e.near)**2))return;Sl.copy(s).invert(),Yi.copy(e.ray).applyMatrix4(Sl),i.boundingBox!==null&&Yi.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Yi)}}_computeIntersections(e,t,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],y=a[m.materialIndex];for(let f=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));f<v;f+=3)n=zr(this,y,e,i,c,h,d,o.getX(f),o.getX(f+1),o.getX(f+2)),n&&(n.faceIndex=Math.floor(f/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);g<_;g+=3)n=zr(this,a,e,i,c,h,d,o.getX(g),o.getX(g+1),o.getX(g+2)),n&&(n.faceIndex=Math.floor(g/3),t.push(n));else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],y=a[m.materialIndex];for(let f=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));f<v;f+=3)n=zr(this,y,e,i,c,h,d,f,f+1,f+2),n&&(n.faceIndex=Math.floor(f/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);g<_;g+=3)n=zr(this,a,e,i,c,h,d,g,g+1,g+2),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}};function zr(r,e,t,i,n,s,a,o,l,c){r.getVertexPosition(o,Tn),r.getVertexPosition(l,wn),r.getVertexPosition(c,An);let h=(function(d,u,p,g,_,m,y,f){let v;if(v=u.side===Ot?g.intersectTriangle(y,m,_,!0,f):g.intersectTriangle(_,m,y,u.side===Oi,f),v===null)return null;Br.copy(f),Br.applyMatrix4(d.matrixWorld);let M=p.ray.origin.distanceTo(Br);return M<p.near||M>p.far?null:{distance:M,point:Br.clone(),object:d}})(r,e,t,i,Tn,wn,An,Fr);if(h){n&&(Ur.fromBufferAttribute(n,o),Nr.fromBufferAttribute(n,l),Or.fromBufferAttribute(n,c),h.uv=en.getInterpolation(Fr,Tn,wn,An,Ur,Nr,Or,new le)),s&&(Ur.fromBufferAttribute(s,o),Nr.fromBufferAttribute(s,l),Or.fromBufferAttribute(s,c),h.uv1=en.getInterpolation(Fr,Tn,wn,An,Ur,Nr,Or,new le),h.uv2=h.uv1),a&&(Tl.fromBufferAttribute(a,o),wl.fromBufferAttribute(a,l),Al.fromBufferAttribute(a,c),h.normal=en.getInterpolation(Fr,Tn,wn,An,Tl,wl,Al,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new R,materialIndex:0};en.getNormal(Tn,wn,An,d.normal),h.face=d}return h}var nt=class r extends ct{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;function g(_,m,y,f,v,M,A,x,S,L,I){let U=M/S,B=A/L,P=M/2,H=A/2,V=x/2,se=S+1,he=L+1,ie=0,Y=0,ne=new R;for(let k=0;k<he;k++){let K=k*B-H;for(let fe=0;fe<se;fe++){let w=fe*U-P;ne[_]=w*f,ne[m]=K*v,ne[y]=V,c.push(ne.x,ne.y,ne.z),ne[_]=0,ne[m]=0,ne[y]=x>0?1:-1,h.push(ne.x,ne.y,ne.z),d.push(fe/S),d.push(1-k/L),ie+=1}}for(let k=0;k<L;k++)for(let K=0;K<S;K++){let fe=u+K+se*k,w=u+K+se*(k+1),T=u+(K+1)+se*(k+1),z=u+(K+1)+se*k;l.push(fe,w,z),l.push(w,T,z),Y+=6}o.addGroup(p,Y,I),p+=Y,u+=ie}g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,n,a,2),g("x","z","y",1,-1,e,i,-t,n,a,3),g("x","y","z",1,-1,e,t,i,n,s,4),g("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gn(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Lt(r){let e={};for(let t=0;t<r.length;t++){let i=Gn(r[t]);for(let n in i)e[n]=i[n]}return e}function fc(r){return r.getRenderTarget()===null?r.outputColorSpace:it.workingColorSpace}var gh={clone:Gn,merge:Lt},Ti=class extends Ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gn(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?t.uniforms[n]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[n]={type:"m4",value:s.toArray()}:t.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},hr=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=zn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Tt=class extends hr{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*cr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Dn*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*cr*Math.atan(Math.tan(.5*Dn*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Dn*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Rn=-90,Ua=class extends Dt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Tt(Rn,1,e,t);n.layers=this.layers,this.add(n);let s=new Tt(Rn,1,e,t);s.layers=this.layers,this.add(s);let a=new Tt(Rn,1,e,t);a.layers=this.layers,this.add(a);let o=new Tt(Rn,1,e,t);o.layers=this.layers,this.add(o);let l=new Tt(Rn,1,e,t);l.layers=this.layers,this.add(l);let c=new Tt(Rn,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===zn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==is)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ds=class extends ei{constructor(e,t,i,n,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:On,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Na=class extends Si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];t.encoding!==void 0&&(nr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===sn?_t:ai),this.texture=new ds(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Qt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new nt(5,5,5),s=new Ti({name:"CubemapFromEquirect",uniforms:Gn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ot,blending:0});s.uniforms.tEquirect.value=t;let a=new ce(n,s),o=t.minFilter;return t.minFilter===Jr&&(t.minFilter=Qt),new Ua(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}},ua=new R,_h=new R,vh=new We,xi=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=ua.subVectors(i,t).cross(_h.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ua),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||vh.getNormalMatrix(e),n=this.coplanarPoint(ua).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zi=new ci,Hr=new R,Vn=class{constructor(e=new xi,t=new xi,i=new xi,n=new xi,s=new xi,a=new xi){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,n=e.elements,s=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],d=n[6],u=n[7],p=n[8],g=n[9],_=n[10],m=n[11],y=n[12],f=n[13],v=n[14],M=n[15];if(i[0].setComponents(l-s,u-c,m-p,M-y).normalize(),i[1].setComponents(l+s,u+c,m+p,M+y).normalize(),i[2].setComponents(l+a,u+h,m+g,M+f).normalize(),i[3].setComponents(l-a,u-h,m-g,M-f).normalize(),i[4].setComponents(l-o,u-d,m-_,M-v).normalize(),t===zn)i[5].setComponents(l+o,u+d,m+_,M+v).normalize();else{if(t!==is)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,d,_,v).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(e){return Zi.center.set(0,0,0),Zi.radius=.7071067811865476,Zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Hr.x=n.normal.x>0?e.max.x:e.min.x,Hr.y=n.normal.y>0?e.max.y:e.min.y,Hr.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function gc(){let r=null,e=!1,t=null,i=null;function n(s,a){t(s,a),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function yh(r,e){let t=e.isWebGL2,i=new WeakMap;return{get:function(n){return n.isInterleavedBufferAttribute&&(n=n.data),i.get(n)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let s=i.get(n);s&&(r.deleteBuffer(s.buffer),i.delete(n))},update:function(n,s){if(n.isGLBufferAttribute){let o=i.get(n);return void((!o||o.version<n.version)&&i.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version}))}n.isInterleavedBufferAttribute&&(n=n.data);let a=i.get(n);if(a===void 0)i.set(n,(function(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=r.createBuffer(),p;if(r.bindBuffer(l,u),r.bufferData(l,c,h),o.onUploadCallback(),c instanceof Float32Array)p=r.FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");p=r.HALF_FLOAT}else p=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=r.SHORT;else if(c instanceof Uint32Array)p=r.UNSIGNED_INT;else if(c instanceof Int32Array)p=r.INT;else if(c instanceof Int8Array)p=r.BYTE;else if(c instanceof Uint8Array)p=r.UNSIGNED_BYTE;else{if(!(c instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);p=r.UNSIGNED_BYTE}return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}})(n,s));else if(a.version<n.version){if(a.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,c){let h=l.array,d=l._updateRange,u=l.updateRanges;if(r.bindBuffer(c,o),d.count===-1&&u.length===0&&r.bufferSubData(c,0,h),u.length!==0){for(let p=0,g=u.length;p<g;p++){let _=u[p];t?r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count):r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h.subarray(_.start,_.start+_.count))}l.clearUpdateRanges()}d.count!==-1&&(t?r.bufferSubData(c,d.offset*h.BYTES_PER_ELEMENT,h,d.offset,d.count):r.bufferSubData(c,d.offset*h.BYTES_PER_ELEMENT,h.subarray(d.offset,d.offset+d.count)),d.count=-1),l.onUploadCallback()})(a.buffer,n,s),a.version=n.version}}}}var Bi=class r extends ct{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=e/o,u=t/l,p=[],g=[],_=[],m=[];for(let y=0;y<h;y++){let f=y*u-a;for(let v=0;v<c;v++){let M=v*d-s;g.push(M,-f,0),_.push(0,0,1),m.push(v/o),m.push(1-y/l)}}for(let y=0;y<l;y++)for(let f=0;f<o;f++){let v=f+c*y,M=f+c*(y+1),A=f+1+c*(y+1),x=f+1+c*y;p.push(v,M,x),p.push(M,A,x)}this.setIndex(p),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(_,3)),this.setAttribute("uv",new De(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},He={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},de={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},ri={basic:{uniforms:Lt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Lt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Re(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Lt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Lt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Lt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Re(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Lt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Lt([de.points,de.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Lt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Lt([de.common,de.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Lt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Lt([de.sprite,de.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Lt([de.common,de.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Lt([de.lights,de.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};ri.physical={uniforms:Lt([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var Gr={r:0,b:0,g:0};function xh(r,e,t,i,n,s,a){let o=new Re(0),l,c,h=s===!0?0:1,d=null,u=0,p=null;function g(_,m){_.getRGB(Gr,fc(r)),i.buffers.color.setClear(Gr.r,Gr.g,Gr.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(_,m=1){o.set(_),h=m,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(_){h=_,g(o,h)},render:function(_,m){let y=!1,f=m.isScene===!0?m.background:null;f&&f.isTexture&&(f=(m.backgroundBlurriness>0?t:e).get(f)),f===null?g(o,h):f&&f.isColor&&(g(f,1),y=!0);let v=r.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||y)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),f&&(f.isCubeTexture||f.mapping===Cs)?(c===void 0&&(c=new ce(new nt(1,1,1),new Ti({name:"BackgroundCubeMaterial",uniforms:Gn(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.flipEnvMap.value=f.isCubeTexture&&f.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=it.getTransfer(f.colorSpace)!==rt,d===f&&u===f.version&&p===r.toneMapping||(c.material.needsUpdate=!0,d=f,u=f.version,p=r.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new ce(new Bi(2,2),new Ti({name:"BackgroundMaterial",uniforms:Gn(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=it.getTransfer(f.colorSpace)!==rt,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),d===f&&u===f.version&&p===r.toneMapping||(l.material.needsUpdate=!0,d=f,u=f.version,p=r.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}}}function Mh(r,e,t,i){let n=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||s!==null,o={},l=p(null),c=l,h=!1;function d(A){return i.isWebGL2?r.bindVertexArray(A):s.bindVertexArrayOES(A)}function u(A){return i.isWebGL2?r.deleteVertexArray(A):s.deleteVertexArrayOES(A)}function p(A){let x=[],S=[],L=[];for(let I=0;I<n;I++)x[I]=0,S[I]=0,L[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:S,attributeDivisors:L,object:A,attributes:{},index:null}}function g(){let A=c.newAttributes;for(let x=0,S=A.length;x<S;x++)A[x]=0}function _(A){m(A,0)}function m(A,x){let S=c.newAttributes,L=c.enabledAttributes,I=c.attributeDivisors;S[A]=1,L[A]===0&&(r.enableVertexAttribArray(A),L[A]=1),I[A]!==x&&((i.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](A,x),I[A]=x)}function y(){let A=c.newAttributes,x=c.enabledAttributes;for(let S=0,L=x.length;S<L;S++)x[S]!==A[S]&&(r.disableVertexAttribArray(S),x[S]=0)}function f(A,x,S,L,I,U,B){B===!0?r.vertexAttribIPointer(A,x,S,I,U):r.vertexAttribPointer(A,x,S,L,I,U)}function v(){M(),h=!0,c!==l&&(c=l,d(c.object))}function M(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(A,x,S,L,I){let U=!1;if(a){let B=(function(P,H,V){let se=V.wireframe===!0,he=o[P.id];he===void 0&&(he={},o[P.id]=he);let ie=he[H.id];ie===void 0&&(ie={},he[H.id]=ie);let Y=ie[se];return Y===void 0&&(Y=p(i.isWebGL2?r.createVertexArray():s.createVertexArrayOES()),ie[se]=Y),Y})(L,S,x);c!==B&&(c=B,d(c.object)),U=(function(P,H,V,se){let he=c.attributes,ie=H.attributes,Y=0,ne=V.getAttributes();for(let k in ne)if(ne[k].location>=0){let K=he[k],fe=ie[k];if(fe===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&(fe=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&(fe=P.instanceColor)),K===void 0||K.attribute!==fe||fe&&K.data!==fe.data)return!0;Y++}return c.attributesNum!==Y||c.index!==se})(A,L,S,I),U&&(function(P,H,V,se){let he={},ie=H.attributes,Y=0,ne=V.getAttributes();for(let k in ne)if(ne[k].location>=0){let K=ie[k];K===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&(K=P.instanceColor));let fe={};fe.attribute=K,K&&K.data&&(fe.data=K.data),he[k]=fe,Y++}c.attributes=he,c.attributesNum=Y,c.index=se})(A,L,S,I)}else{let B=x.wireframe===!0;c.geometry===L.id&&c.program===S.id&&c.wireframe===B||(c.geometry=L.id,c.program=S.id,c.wireframe=B,U=!0)}I!==null&&t.update(I,r.ELEMENT_ARRAY_BUFFER),(U||h)&&(h=!1,(function(B,P,H,V){if(i.isWebGL2===!1&&(B.isInstancedMesh||V.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;g();let se=V.attributes,he=H.getAttributes(),ie=P.defaultAttributeValues;for(let Y in he){let ne=he[Y];if(ne.location>=0){let k=se[Y];if(k===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(k=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(k=B.instanceColor)),k!==void 0){let K=k.normalized,fe=k.itemSize,w=t.get(k);if(w===void 0)continue;let T=w.buffer,z=w.type,J=w.bytesPerElement,D=i.isWebGL2===!0&&(z===r.INT||z===r.UNSIGNED_INT||k.gpuType===sc);if(k.isInterleavedBufferAttribute){let q=k.data,O=q.stride,F=k.offset;if(q.isInstancedInterleavedBuffer){for(let G=0;G<ne.locationSize;G++)m(ne.location+G,q.meshPerAttribute);B.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let G=0;G<ne.locationSize;G++)_(ne.location+G);r.bindBuffer(r.ARRAY_BUFFER,T);for(let G=0;G<ne.locationSize;G++)f(ne.location+G,fe/ne.locationSize,z,K,O*J,(F+fe/ne.locationSize*G)*J,D)}else{if(k.isInstancedBufferAttribute){for(let q=0;q<ne.locationSize;q++)m(ne.location+q,k.meshPerAttribute);B.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let q=0;q<ne.locationSize;q++)_(ne.location+q);r.bindBuffer(r.ARRAY_BUFFER,T);for(let q=0;q<ne.locationSize;q++)f(ne.location+q,fe/ne.locationSize,z,K,fe*J,fe/ne.locationSize*q*J,D)}}else if(ie!==void 0){let K=ie[Y];if(K!==void 0)switch(K.length){case 2:r.vertexAttrib2fv(ne.location,K);break;case 3:r.vertexAttrib3fv(ne.location,K);break;case 4:r.vertexAttrib4fv(ne.location,K);break;default:r.vertexAttrib1fv(ne.location,K)}}}}y()})(A,x,S,L),I!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))},reset:v,resetDefaultState:M,dispose:function(){v();for(let A in o){let x=o[A];for(let S in x){let L=x[S];for(let I in L)u(L[I].object),delete L[I];delete x[S]}delete o[A]}},releaseStatesOfGeometry:function(A){if(o[A.id]===void 0)return;let x=o[A.id];for(let S in x){let L=x[S];for(let I in L)u(L[I].object),delete L[I];delete x[S]}delete o[A.id]},releaseStatesOfProgram:function(A){for(let x in o){let S=o[x];if(S[A.id]===void 0)continue;let L=S[A.id];for(let I in L)u(L[I].object),delete L[I];delete S[A.id]}},initAttributes:g,enableAttribute:_,disableUnusedAttributes:y}}function bh(r,e,t,i){let n=i.isWebGL2,s;this.setMode=function(a){s=a},this.render=function(a,o){r.drawArrays(s,a,o),t.update(o,s,1)},this.renderInstances=function(a,o,l){if(l===0)return;let c,h;if(n)c=r,h="drawArraysInstanced";else if(c=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",c===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[h](s,a,o,l),t.update(o,s,l)},this.renderMultiDraw=function(a,o,l){if(l===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<l;h++)this.render(a[h],o[h]);else{c.multiDrawArraysWEBGL(s,a,0,o,0,l);let h=0;for(let d=0;d<l;d++)h+=o[d];t.update(h,s,1)}}}function Sh(r,e,t){let i;function n(M){if(M==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=n(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=s||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),m=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),f=d>0,v=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:l,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:n,precision:a,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:u,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:m,maxFragmentUniforms:y,vertexTextures:f,floatFragmentTextures:v,floatVertexTextures:f&&v,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}function Eh(r){let e=this,t=null,i=0,n=!1,s=!1,a=new xi,o=new We,l={value:null,needsUpdate:!1};function c(h,d,u,p){let g=h!==null?h.length:0,_=null;if(g!==0){if(_=l.value,p!==!0||_===null){let m=u+4*g,y=d.matrixWorldInverse;o.getNormalMatrix(y),(_===null||_.length<m)&&(_=new Float32Array(m));for(let f=0,v=u;f!==g;++f,v+=4)a.copy(h[f]).applyMatrix4(y,o),a.normal.toArray(_,v),_[v+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,_}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||i!==0||n;return n=d,i=h.length,u},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,g=h.clipIntersection,_=h.clipShadows,m=r.get(h);if(!n||p===null||p.length===0||s&&!_)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let y=s?0:i,f=4*y,v=m.clippingState||null;l.value=v,v=c(p,d,f,u);for(let M=0;M!==f;++M)v[M]=t[M];m.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}}}function Th(r){let e=new WeakMap;function t(n,s){return s===Ta?n.mapping=On:s===wa&&(n.mapping=Fn),n}function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping;if(s===Ta||s===wa){if(e.has(n))return t(e.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new Na(a.height/2);return o.fromEquirectangularTexture(r,n),e.set(n,o),n.addEventListener("dispose",i),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var ps=class extends hr{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rl=[.125,.215,.35,.446,.526,.582],tr=20,da=new ps,Cl=new Re,pa=null,ma=0,fa=0,Ji=(1+Math.sqrt(5))/2,Cn=1/Ji,Pl=[new R(1,1,1),new R(-1,1,1),new R(1,1,-1),new R(-1,1,-1),new R(0,Ji,Cn),new R(0,Ji,-Cn),new R(Cn,0,Ji),new R(-Cn,0,Ji),new R(Ji,Cn,0),new R(-Ji,Cn,0)],ms=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){pa=this._renderer.getRenderTarget(),ma=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,n,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Il(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pa,ma,fa),e.scissorTest=!1,Vr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===On||e.mapping===Fn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pa=this._renderer.getRenderTarget(),ma=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:lr,format:si,colorSpace:bi,depthBuffer:!1},n=Ll(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ll(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,d=a-4+1+Rl.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);l.push(p);let g=1/p;u>a-4?g=Rl[u-a+4-1]:u===0&&(g=0),c.push(g);let _=1/(p-2),m=-_,y=1+_,f=[m,m,y,m,y,y,m,m,y,y,m,y],v=6,M=6,A=3,x=2,S=1,L=new Float32Array(A*M*v),I=new Float32Array(x*M*v),U=new Float32Array(S*M*v);for(let P=0;P<v;P++){let H=P%3*2/3-1,V=P>2?0:-1,se=[H,V,0,H+2/3,V,0,H+2/3,V+1,0,H,V,0,H+2/3,V+1,0,H,V+1,0];L.set(se,A*M*P),I.set(f,x*M*P);let he=[P,P,P,P,P,P];U.set(he,S*M*P)}let B=new ct;B.setAttribute("position",new kt(L,A)),B.setAttribute("uv",new kt(I,x)),B.setAttribute("faceIndex",new kt(U,S)),o.push(B),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(tr),h=new R(0,1,0);return new Ti({name:"SphericalGaussianBlur",defines:{n:tr,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Eo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return n}_compileMaterial(e){let t=new ce(this._lodPlanes[0],e);this._renderer.compile(t,da)}_sceneToCubeUV(e,t,i,n){let s=new Tt(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Cl),l.toneMapping=Ui,l.autoClear=!1;let d=new pt({name:"PMREM.Background",side:Ot,depthWrite:!1,depthTest:!1}),u=new ce(new nt,d),p=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,p=!0):(d.color.copy(Cl),p=!0);for(let _=0;_<6;_++){let m=_%3;m===0?(s.up.set(0,a[_],0),s.lookAt(o[_],0,0)):m===1?(s.up.set(0,0,a[_]),s.lookAt(0,o[_],0)):(s.up.set(0,a[_],0),s.lookAt(0,0,o[_]));let y=this._cubeSize;Vr(n,m*y,_>2?y:0,y,y),l.setRenderTarget(n),p&&l.render(u,s),l.render(e,s)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===On||e.mapping===Fn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Il());let s=n?this._cubemapMaterial:this._equirectMaterial,a=new ce(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Vr(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,da)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let n=1;n<this._lodPlanes.length;n++){let s=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),a=Pl[(n-1)%Pl.length];this._blur(e,n-1,n,s,a)}t.autoClear=i}_blur(e,t,i,n,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",s),this._halfBlur(a,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new ce(this._lodPlanes[n],c),d=c.uniforms,u=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/39,g=s/p,_=isFinite(s)?1+Math.floor(3*g):tr;_>tr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to 20`);let m=[],y=0;for(let M=0;M<tr;++M){let A=M/g,x=Math.exp(-A*A/2);m.push(x),M===0?y+=x:M<_&&(y+=2*x)}for(let M=0;M<m.length;M++)m[M]=m[M]/y;d.envMap.value=e.texture,d.samples.value=_,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:f}=this;d.dTheta.value=p,d.mipInt.value=f-i;let v=this._sizeLods[n];Vr(t,3*v*(n>f-4?n-f+4:0),4*(this._cubeSize-v),3*v,2*v),l.setRenderTarget(t),l.render(h,da)}};function Ll(r,e,t){let i=new Si(r,e,t);return i.texture.mapping=Cs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Vr(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function Il(){return new Ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Dl(){return new Ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Eo(){return`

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
	`}function wh(r){let e=new WeakMap,t=null;function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping,a=s===Ta||s===wa,o=s===On||s===Fn;if(a||o){if(n.isRenderTargetTexture&&n.needsPMREMUpdate===!0){n.needsPMREMUpdate=!1;let l=e.get(n);return t===null&&(t=new ms(r)),l=a?t.fromEquirectangular(n,l):t.fromCubemap(n,l),e.set(n,l),l.texture}if(e.has(n))return e.get(n).texture;{let l=n.image;if(a&&l&&l.height>0||o&&l&&(function(c){let h=0,d=6;for(let u=0;u<d;u++)c[u]!==void 0&&h++;return h===d})(l)){t===null&&(t=new ms(r));let c=a?t.fromEquirectangular(n):t.fromCubemap(n);return e.set(n,c),n.addEventListener("dispose",i),c.texture}return null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Ah(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let n=t(i);return n===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Rh(r,e,t,i){let n={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);for(let d in c.morphAttributes){let u=c.morphAttributes[d];for(let p=0,g=u.length;p<g;p++)e.remove(u[p])}c.removeEventListener("dispose",a),delete n[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,d=l.attributes.position,u=0;if(h!==null){let _=h.array;u=h.version;for(let m=0,y=_.length;m<y;m+=3){let f=_[m+0],v=_[m+1],M=_[m+2];c.push(f,v,v,M,M,f)}}else{if(d===void 0)return;{let _=d.array;u=d.version;for(let m=0,y=_.length/3-1;m<y;m+=3){let f=m+0,v=m+1,M=m+2;c.push(f,v,v,M,M,f)}}}let p=new(pc(c)?us:hs)(c,1);p.version=u;let g=s.get(l);g&&e.remove(g),s.set(l,p)}return{get:function(l,c){return n[c.id]===!0||(c.addEventListener("dispose",a),n[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)e.update(c[d],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let d in h){let u=h[d];for(let p=0,g=u.length;p<g;p++)e.update(u[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function Ch(r,e,t,i){let n=i.isWebGL2,s,a,o;this.setMode=function(l){s=l},this.setIndex=function(l){a=l.type,o=l.bytesPerElement},this.render=function(l,c){r.drawElements(s,c,a,l*o),t.update(c,s,1)},this.renderInstances=function(l,c,h){if(h===0)return;let d,u;if(n)d=r,u="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",d===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");d[u](s,c,a,l*o,h),t.update(c,s,h)},this.renderMultiDraw=function(l,c,h){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<h;u++)this.render(l[u]/o,c[u]);else{d.multiDrawElementsWEBGL(s,c,0,a,l,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,s,1)}}}function Ph(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case r.TRIANGLES:e.triangles+=n*(t/3);break;case r.LINES:e.lines+=n*(t/2);break;case r.LINE_STRIP:e.lines+=n*(t-1);break;case r.LINE_LOOP:e.lines+=n*t;break;case r.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function Lh(r,e){return r[0]-e[0]}function Ih(r,e){return Math.abs(e[1])-Math.abs(r[1])}function Dh(r,e,t){let i={},n=new Float32Array(8),s=new WeakMap,a=new ft,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,c,h){let d=l.morphTargetInfluences;if(e.isWebGL2===!0){let u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=u!==void 0?u.length:0,g=s.get(c);if(g===void 0||g.count!==p){let H=function(){B.dispose(),s.delete(c),c.removeEventListener("dispose",H)};g!==void 0&&g.texture.dispose();let y=c.morphAttributes.position!==void 0,f=c.morphAttributes.normal!==void 0,v=c.morphAttributes.color!==void 0,M=c.morphAttributes.position||[],A=c.morphAttributes.normal||[],x=c.morphAttributes.color||[],S=0;y===!0&&(S=1),f===!0&&(S=2),v===!0&&(S=3);let L=c.attributes.position.count*S,I=1;L>e.maxTextureSize&&(I=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);let U=new Float32Array(L*I*4*p),B=new os(U,L,I,p);B.type=Di,B.needsUpdate=!0;let P=4*S;for(let V=0;V<p;V++){let se=M[V],he=A[V],ie=x[V],Y=L*I*4*V;for(let ne=0;ne<se.count;ne++){let k=ne*P;y===!0&&(a.fromBufferAttribute(se,ne),U[Y+k+0]=a.x,U[Y+k+1]=a.y,U[Y+k+2]=a.z,U[Y+k+3]=0),f===!0&&(a.fromBufferAttribute(he,ne),U[Y+k+4]=a.x,U[Y+k+5]=a.y,U[Y+k+6]=a.z,U[Y+k+7]=0),v===!0&&(a.fromBufferAttribute(ie,ne),U[Y+k+8]=a.x,U[Y+k+9]=a.y,U[Y+k+10]=a.z,U[Y+k+11]=ie.itemSize===4?a.w:1)}}g={count:p,texture:B,size:new le(L,I)},s.set(c,g),c.addEventListener("dispose",H)}let _=0;for(let y=0;y<d.length;y++)_+=d[y];let m=c.morphTargetsRelative?1:1-_;h.getUniforms().setValue(r,"morphTargetBaseInfluence",m),h.getUniforms().setValue(r,"morphTargetInfluences",d),h.getUniforms().setValue(r,"morphTargetsTexture",g.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",g.size)}else{let u=d===void 0?0:d.length,p=i[c.id];if(p===void 0||p.length!==u){p=[];for(let f=0;f<u;f++)p[f]=[f,0];i[c.id]=p}for(let f=0;f<u;f++){let v=p[f];v[0]=f,v[1]=d[f]}p.sort(Ih);for(let f=0;f<8;f++)f<u&&p[f][1]?(o[f][0]=p[f][0],o[f][1]=p[f][1]):(o[f][0]=Number.MAX_SAFE_INTEGER,o[f][1]=0);o.sort(Lh);let g=c.morphAttributes.position,_=c.morphAttributes.normal,m=0;for(let f=0;f<8;f++){let v=o[f],M=v[0],A=v[1];M!==Number.MAX_SAFE_INTEGER&&A?(g&&c.getAttribute("morphTarget"+f)!==g[M]&&c.setAttribute("morphTarget"+f,g[M]),_&&c.getAttribute("morphNormal"+f)!==_[M]&&c.setAttribute("morphNormal"+f,_[M]),n[f]=A,m+=A):(g&&c.hasAttribute("morphTarget"+f)===!0&&c.deleteAttribute("morphTarget"+f),_&&c.hasAttribute("morphNormal"+f)===!0&&c.deleteAttribute("morphNormal"+f),n[f]=0)}let y=c.morphTargetsRelative?1:1-m;h.getUniforms().setValue(r,"morphTargetBaseInfluence",y),h.getUniforms().setValue(r,"morphTargetInfluences",n)}}}}function Uh(r,e,t,i){let n=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(n.get(c)!==o&&(e.update(c),n.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),n.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;n.get(h)!==o&&(h.update(),n.set(h,o))}return c},dispose:function(){n=new WeakMap}}}var fs=class extends ei{constructor(e,t,i,n,s,a,o,l,c,h){if((h=h!==void 0?h:rn)!==rn&&h!==Bn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===rn&&(i=Ii),i===void 0&&h===Bn&&(i=nn),super(null,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:It,this.minFilter=l!==void 0?l:It,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},_c=new ei,vc=new fs(1,1);vc.compareFunction=515;var yc=new os,xc=new Da,Mc=new ds,Ul=[],Nl=[],Ol=new Float32Array(16),Fl=new Float32Array(9),Bl=new Float32Array(4);function jn(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=Ul[n];if(s===void 0&&(s=new Float32Array(n),Ul[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function xt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function Mt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Ls(r,e){let t=Nl[e];t===void 0&&(t=new Int32Array(e),Nl[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function Nh(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Oh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;r.uniform2fv(this.addr,e),Mt(t,e)}}function Fh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;r.uniform3fv(this.addr,e),Mt(t,e)}}function Bh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;r.uniform4fv(this.addr,e),Mt(t,e)}}function zh(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(xt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(xt(t,i))return;Bl.set(i),r.uniformMatrix2fv(this.addr,!1,Bl),Mt(t,i)}}function Hh(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(xt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(xt(t,i))return;Fl.set(i),r.uniformMatrix3fv(this.addr,!1,Fl),Mt(t,i)}}function Gh(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(xt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(xt(t,i))return;Ol.set(i),r.uniformMatrix4fv(this.addr,!1,Ol),Mt(t,i)}}function Vh(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function kh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;r.uniform2iv(this.addr,e),Mt(t,e)}}function Wh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;r.uniform3iv(this.addr,e),Mt(t,e)}}function Xh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;r.uniform4iv(this.addr,e),Mt(t,e)}}function jh(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function qh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;r.uniform2uiv(this.addr,e),Mt(t,e)}}function Yh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;r.uniform3uiv(this.addr,e),Mt(t,e)}}function Zh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;r.uniform4uiv(this.addr,e),Mt(t,e)}}function Jh(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s=this.type===r.SAMPLER_2D_SHADOW?vc:_c;t.setTexture2D(e||s,n)}function Kh(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||xc,n)}function $h(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Mc,n)}function Qh(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||yc,n)}function eu(r,e){r.uniform1fv(this.addr,e)}function tu(r,e){let t=jn(e,this.size,2);r.uniform2fv(this.addr,t)}function iu(r,e){let t=jn(e,this.size,3);r.uniform3fv(this.addr,t)}function nu(r,e){let t=jn(e,this.size,4);r.uniform4fv(this.addr,t)}function ru(r,e){let t=jn(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function su(r,e){let t=jn(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function au(r,e){let t=jn(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function ou(r,e){r.uniform1iv(this.addr,e)}function lu(r,e){r.uniform2iv(this.addr,e)}function cu(r,e){r.uniform3iv(this.addr,e)}function hu(r,e){r.uniform4iv(this.addr,e)}function uu(r,e){r.uniform1uiv(this.addr,e)}function du(r,e){r.uniform2uiv(this.addr,e)}function pu(r,e){r.uniform3uiv(this.addr,e)}function mu(r,e){r.uniform4uiv(this.addr,e)}function fu(r,e,t){let i=this.cache,n=e.length,s=Ls(t,n);xt(i,s)||(r.uniform1iv(this.addr,s),Mt(i,s));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||_c,s[a])}function gu(r,e,t){let i=this.cache,n=e.length,s=Ls(t,n);xt(i,s)||(r.uniform1iv(this.addr,s),Mt(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||xc,s[a])}function _u(r,e,t){let i=this.cache,n=e.length,s=Ls(t,n);xt(i,s)||(r.uniform1iv(this.addr,s),Mt(i,s));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||Mc,s[a])}function vu(r,e,t){let i=this.cache,n=e.length,s=Ls(t,n);xt(i,s)||(r.uniform1iv(this.addr,s),Mt(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||yc,s[a])}var Oa=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(n){switch(n){case 5126:return Nh;case 35664:return Oh;case 35665:return Fh;case 35666:return Bh;case 35674:return zh;case 35675:return Hh;case 35676:return Gh;case 5124:case 35670:return Vh;case 35667:case 35671:return kh;case 35668:case 35672:return Wh;case 35669:case 35673:return Xh;case 5125:return jh;case 36294:return qh;case 36295:return Yh;case 36296:return Zh;case 35678:case 36198:case 36298:case 36306:case 35682:return Jh;case 35679:case 36299:case 36307:return Kh;case 35680:case 36300:case 36308:case 36293:return $h;case 36289:case 36303:case 36311:case 36292:return Qh}})(t.type)}},Fa=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(n){switch(n){case 5126:return eu;case 35664:return tu;case 35665:return iu;case 35666:return nu;case 35674:return ru;case 35675:return su;case 35676:return au;case 5124:case 35670:return ou;case 35667:case 35671:return lu;case 35668:case 35672:return cu;case 35669:case 35673:return hu;case 5125:return uu;case 36294:return du;case 36295:return pu;case 36296:return mu;case 35678:case 36198:case 36298:case 36306:case 35682:return fu;case 35679:case 36299:case 36307:return gu;case 35680:case 36300:case 36308:case 36293:return _u;case 36289:case 36303:case 36311:case 36292:return vu}})(t.type)}},Ba=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(e,t[o.id],i)}}},ga=/(\w+)(\])?(\[|\.)?/g;function zl(r,e){r.seq.push(e),r.map[e.id]=e}function yu(r,e,t){let i=r.name,n=i.length;for(ga.lastIndex=0;;){let s=ga.exec(i),a=ga.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===n){zl(t,c===void 0?new Oa(o,r,e):new Fa(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new Ba(o),zl(t,h)),t=h}}}var Nn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n);yu(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function Hl(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var xu=37297,Mu=0;function Gl(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),n=r.getShaderInfoLog(e).trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+(function(o,l){let c=o.split(`
`),h=[],d=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let p=d;p<u;p++){let g=p+1;h.push(`${g===l?">":" "} ${g}: ${c[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return n}function bu(r,e){let t=(function(i){let n=it.getPrimaries(it.workingColorSpace),s=it.getPrimaries(i),a;switch(n===s?a="":n===ts&&s===es?a="LinearDisplayP3ToLinearSRGB":n===es&&s===ts&&(a="LinearSRGBToLinearDisplayP3"),i){case bi:case Ps:return[a,"LinearTransferOETF"];case _t:case So:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[a,"LinearTransferOETF"]}})(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Su(r,e){let t;switch(e){case Yc:t="Linear";break;case Zc:t="Reinhard";break;case Jc:t="OptimizedCineon";break;case Kc:t="ACESFilmic";break;case Qc:t="AgX";break;case $c:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Pn(r){return r!==""}function Vl(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kl(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Eu=/^[ \t]*#include +<([\w\d./]+)>/gm;function za(r){return r.replace(Eu,wu)}var Tu=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function wu(r,e){let t=He[e];if(t===void 0){let i=Tu.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return za(t)}var Au=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wl(r){return r.replace(Au,Ru)}function Ru(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Xl(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Cu(r,e,t,i){let n=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(P){let H="SHADOWMAP_TYPE_BASIC";return P.shadowMapType===nc?H="SHADOWMAP_TYPE_PCF":P.shadowMapType===Xc?H="SHADOWMAP_TYPE_PCF_SOFT":P.shadowMapType===yi&&(H="SHADOWMAP_TYPE_VSM"),H})(t),c=(function(P){let H="ENVMAP_TYPE_CUBE";if(P.envMap)switch(P.envMapMode){case On:case Fn:H="ENVMAP_TYPE_CUBE";break;case Cs:H="ENVMAP_TYPE_CUBE_UV"}return H})(t),h=(function(P){let H="ENVMAP_MODE_REFLECTION";return P.envMap&&P.envMapMode===Fn&&(H="ENVMAP_MODE_REFRACTION"),H})(t),d=(function(P){let H="ENVMAP_BLENDING_NONE";if(P.envMap)switch(P.combine){case Rs:H="ENVMAP_BLENDING_MULTIPLY";break;case jc:H="ENVMAP_BLENDING_MIX";break;case qc:H="ENVMAP_BLENDING_ADD"}return H})(t),u=(function(P){let H=P.envMapCubeUVHeight;if(H===null)return null;let V=Math.log2(H)-2,se=1/H;return{texelWidth:1/(3*Math.max(Math.pow(2,V),112)),texelHeight:se,maxMip:V}})(t),p=t.isWebGL2?"":(function(P){return[P.extensionDerivatives||P.envMapCubeUVHeight||P.bumpMap||P.normalMapTangentSpace||P.clearcoatNormalMap||P.flatShading||P.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(P.extensionFragDepth||P.logarithmicDepthBuffer)&&P.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",P.extensionDrawBuffers&&P.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(P.extensionShaderTextureLOD||P.envMap||P.transmission)&&P.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Pn).join(`
`)})(t),g=(function(P){return[P.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Pn).join(`
`)})(t),_=(function(P){let H=[];for(let V in P){let se=P[V];se!==!1&&H.push("#define "+V+" "+se)}return H.join(`
`)})(s),m=n.createProgram(),y,f,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Pn).join(`
`),y.length>0&&(y+=`
`),f=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Pn).join(`
`),f.length>0&&(f+=`
`)):(y=[Xl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pn).join(`
`),f=[p,Xl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?He.tonemapping_pars_fragment:"",t.toneMapping!==Ui?Su("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,bu("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pn).join(`
`)),a=za(a),a=Vl(a,t),a=kl(a,t),o=za(o),o=Vl(o,t),o=kl(o,t),a=Wl(a),o=Wl(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,y=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=v+y+a,A=v+f+o,x=Hl(n,n.VERTEX_SHADER,M),S=Hl(n,n.FRAGMENT_SHADER,A);function L(P){if(r.debug.checkShaderErrors){let H=n.getProgramInfoLog(m).trim(),V=n.getShaderInfoLog(x).trim(),se=n.getShaderInfoLog(S).trim(),he=!0,ie=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(he=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,m,x,S);else{let Y=Gl(n,x,"vertex"),ne=Gl(n,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Program Info Log: `+H+`
`+Y+`
`+ne)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):V!==""&&se!==""||(ie=!1);ie&&(P.diagnostics={runnable:he,programLog:H,vertexShader:{log:V,prefix:y},fragmentShader:{log:se,prefix:f}})}n.deleteShader(x),n.deleteShader(S),I=new Nn(n,m),U=(function(H,V){let se={},he=H.getProgramParameter(V,H.ACTIVE_ATTRIBUTES);for(let ie=0;ie<he;ie++){let Y=H.getActiveAttrib(V,ie),ne=Y.name,k=1;Y.type===H.FLOAT_MAT2&&(k=2),Y.type===H.FLOAT_MAT3&&(k=3),Y.type===H.FLOAT_MAT4&&(k=4),se[ne]={type:Y.type,location:H.getAttribLocation(V,ne),locationSize:k}}return se})(n,m)}let I,U;n.attachShader(m,x),n.attachShader(m,S),t.index0AttributeName!==void 0?n.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m),this.getUniforms=function(){return I===void 0&&L(this),I},this.getAttributes=function(){return U===void 0&&L(this),U};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=n.getProgramParameter(m,xu)),B},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mu++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=S,this}var Pu=0,Ha=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ga(e),t.set(e,i)),i}},Ga=class{constructor(e){this.id=Pu++,this.code=e,this.usedTimes=0}};function Lu(r,e,t,i,n,s,a){let o=new cs,l=new Ha,c=[],h=n.isWebGL2,d=n.logarithmicDepthBuffer,u=n.vertexTextures,p=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(m){return m===0?"uv":`uv${m}`}return{getParameters:function(m,y,f,v,M){let A=v.fog,x=M.geometry,S=m.isMeshStandardMaterial?v.environment:null,L=(m.isMeshStandardMaterial?t:e).get(m.envMap||S),I=L&&L.mapping===Cs?L.image.height:null,U=g[m.type];m.precision!==null&&(p=n.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let B=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,P=B!==void 0?B.length:0,H,V,se,he,ie=0;if(x.morphAttributes.position!==void 0&&(ie=1),x.morphAttributes.normal!==void 0&&(ie=2),x.morphAttributes.color!==void 0&&(ie=3),U){let xe=ri[U];H=xe.vertexShader,V=xe.fragmentShader}else H=m.vertexShader,V=m.fragmentShader,l.update(m),se=l.getVertexShaderID(m),he=l.getFragmentShaderID(m);let Y=r.getRenderTarget(),ne=M.isInstancedMesh===!0,k=M.isBatchedMesh===!0,K=!!m.map,fe=!!m.matcap,w=!!L,T=!!m.aoMap,z=!!m.lightMap,J=!!m.bumpMap,D=!!m.normalMap,q=!!m.displacementMap,O=!!m.emissiveMap,F=!!m.metalnessMap,G=!!m.roughnessMap,ee=m.anisotropy>0,$=m.clearcoat>0,E=m.iridescence>0,re=m.sheen>0,W=m.transmission>0,X=ee&&!!m.anisotropyMap,ae=$&&!!m.clearcoatMap,me=$&&!!m.clearcoatNormalMap,ve=$&&!!m.clearcoatRoughnessMap,ye=E&&!!m.iridescenceMap,Ie=E&&!!m.iridescenceThicknessMap,Me=re&&!!m.sheenColorMap,be=re&&!!m.sheenRoughnessMap,Oe=!!m.specularMap,$e=!!m.specularColorMap,Ee=!!m.specularIntensityMap,je=W&&!!m.transmissionMap,Be=W&&!!m.thicknessMap,hi=!!m.gradientMap,ui=!!m.alphaMap,Vi=m.alphaTest>0,Ft=!!m.alphaHash,Et=!!m.extensions,N=!!x.attributes.uv1,b=!!x.attributes.uv2,Z=!!x.attributes.uv3,ge=Ui;return m.toneMapped&&(Y!==null&&Y.isXRRenderTarget!==!0||(ge=r.toneMapping)),{isWebGL2:h,shaderID:U,shaderType:m.type,shaderName:m.name,vertexShader:H,fragmentShader:V,defines:m.defines,customVertexShaderID:se,customFragmentShaderID:he,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:k,instancing:ne,instancingColor:ne&&M.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:Y===null?r.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:bi,map:K,matcap:fe,envMap:w,envMapMode:w&&L.mapping,envMapCubeUVHeight:I,aoMap:T,lightMap:z,bumpMap:J,normalMap:D,displacementMap:u&&q,emissiveMap:O,normalMapObjectSpace:D&&m.normalMapType===1,normalMapTangentSpace:D&&m.normalMapType===0,metalnessMap:F,roughnessMap:G,anisotropy:ee,anisotropyMap:X,clearcoat:$,clearcoatMap:ae,clearcoatNormalMap:me,clearcoatRoughnessMap:ve,iridescence:E,iridescenceMap:ye,iridescenceThicknessMap:Ie,sheen:re,sheenColorMap:Me,sheenRoughnessMap:be,specularMap:Oe,specularColorMap:$e,specularIntensityMap:Ee,transmission:W,transmissionMap:je,thicknessMap:Be,gradientMap:hi,opaque:m.transparent===!1&&m.blending===1,alphaMap:ui,alphaTest:Vi,alphaHash:Ft,combine:m.combine,mapUv:K&&_(m.map.channel),aoMapUv:T&&_(m.aoMap.channel),lightMapUv:z&&_(m.lightMap.channel),bumpMapUv:J&&_(m.bumpMap.channel),normalMapUv:D&&_(m.normalMap.channel),displacementMapUv:q&&_(m.displacementMap.channel),emissiveMapUv:O&&_(m.emissiveMap.channel),metalnessMapUv:F&&_(m.metalnessMap.channel),roughnessMapUv:G&&_(m.roughnessMap.channel),anisotropyMapUv:X&&_(m.anisotropyMap.channel),clearcoatMapUv:ae&&_(m.clearcoatMap.channel),clearcoatNormalMapUv:me&&_(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&_(m.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&_(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&_(m.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&_(m.sheenColorMap.channel),sheenRoughnessMapUv:be&&_(m.sheenRoughnessMap.channel),specularMapUv:Oe&&_(m.specularMap.channel),specularColorMapUv:$e&&_(m.specularColorMap.channel),specularIntensityMapUv:Ee&&_(m.specularIntensityMap.channel),transmissionMapUv:je&&_(m.transmissionMap.channel),thicknessMapUv:Be&&_(m.thicknessMap.channel),alphaMapUv:ui&&_(m.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(D||ee),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,vertexUv1s:N,vertexUv2s:b,vertexUv3s:Z,pointsUvs:M.isPoints===!0&&!!x.attributes.uv&&(K||ui),fog:!!A,useFog:m.fog===!0,fogExp2:A&&A.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:M.isSkinnedMesh===!0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:ie,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&f.length>0,shadowMapType:r.shadowMap.type,toneMapping:ge,useLegacyLights:r._useLegacyLights,decodeVideoTexture:K&&m.map.isVideoTexture===!0&&it.getTransfer(m.map.colorSpace)===rt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===Ot,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionDerivatives:Et&&m.extensions.derivatives===!0,extensionFragDepth:Et&&m.extensions.fragDepth===!0,extensionDrawBuffers:Et&&m.extensions.drawBuffers===!0,extensionShaderTextureLOD:Et&&m.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Et&&m.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()}},getProgramCacheKey:function(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let f in m.defines)y.push(f),y.push(m.defines[f]);return m.isRawShaderMaterial===!1&&((function(f,v){f.push(v.precision),f.push(v.outputColorSpace),f.push(v.envMapMode),f.push(v.envMapCubeUVHeight),f.push(v.mapUv),f.push(v.alphaMapUv),f.push(v.lightMapUv),f.push(v.aoMapUv),f.push(v.bumpMapUv),f.push(v.normalMapUv),f.push(v.displacementMapUv),f.push(v.emissiveMapUv),f.push(v.metalnessMapUv),f.push(v.roughnessMapUv),f.push(v.anisotropyMapUv),f.push(v.clearcoatMapUv),f.push(v.clearcoatNormalMapUv),f.push(v.clearcoatRoughnessMapUv),f.push(v.iridescenceMapUv),f.push(v.iridescenceThicknessMapUv),f.push(v.sheenColorMapUv),f.push(v.sheenRoughnessMapUv),f.push(v.specularMapUv),f.push(v.specularColorMapUv),f.push(v.specularIntensityMapUv),f.push(v.transmissionMapUv),f.push(v.thicknessMapUv),f.push(v.combine),f.push(v.fogExp2),f.push(v.sizeAttenuation),f.push(v.morphTargetsCount),f.push(v.morphAttributeCount),f.push(v.numDirLights),f.push(v.numPointLights),f.push(v.numSpotLights),f.push(v.numSpotLightMaps),f.push(v.numHemiLights),f.push(v.numRectAreaLights),f.push(v.numDirLightShadows),f.push(v.numPointLightShadows),f.push(v.numSpotLightShadows),f.push(v.numSpotLightShadowsWithMaps),f.push(v.numLightProbes),f.push(v.shadowMapType),f.push(v.toneMapping),f.push(v.numClippingPlanes),f.push(v.numClipIntersection),f.push(v.depthPacking)})(y,m),(function(f,v){o.disableAll(),v.isWebGL2&&o.enable(0),v.supportsVertexTextures&&o.enable(1),v.instancing&&o.enable(2),v.instancingColor&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),f.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.skinning&&o.enable(4),v.morphTargets&&o.enable(5),v.morphNormals&&o.enable(6),v.morphColors&&o.enable(7),v.premultipliedAlpha&&o.enable(8),v.shadowMapEnabled&&o.enable(9),v.useLegacyLights&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),f.push(o.mask)})(y,m),y.push(r.outputColorSpace)),y.push(m.customProgramCacheKey),y.join()},getUniforms:function(m){let y=g[m.type],f;if(y){let v=ri[y];f=gh.clone(v.uniforms)}else f=m.uniforms;return f},acquireProgram:function(m,y){let f;for(let v=0,M=c.length;v<M;v++){let A=c[v];if(A.cacheKey===y){f=A,++f.usedTimes;break}}return f===void 0&&(f=new Cu(r,y,m,s),c.push(f)),f},releaseProgram:function(m){if(--m.usedTimes==0){let y=c.indexOf(m);c[y]=c[c.length-1],c.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:c,dispose:function(){l.dispose()}}}function Iu(){let r=new WeakMap;return{get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,i){r.get(e)[t]=i},dispose:function(){r=new WeakMap}}}function Du(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function jl(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function ql(){let r=[],e=0,t=[],i=[],n=[];function s(a,o,l,c,h,d){let u=r[e];return u===void 0?(u={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:d},r[e]=u):(u.id=a.id,u.object=a,u.geometry=o,u.material=l,u.groupOrder=c,u.renderOrder=a.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?i.push(u):l.transparent===!0?n.push(u):t.push(u)},unshift:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?i.unshift(u):l.transparent===!0?n.unshift(u):t.unshift(u)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Du),i.length>1&&i.sort(o||jl),n.length>1&&n.sort(o||jl)}}}function Uu(){let r=new WeakMap;return{get:function(e,t){let i=r.get(e),n;return i===void 0?(n=new ql,r.set(e,[n])):t>=i.length?(n=new ql,i.push(n)):n=i[t],n},dispose:function(){r=new WeakMap}}}function Nu(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Re};break;case"SpotLight":t={position:new R,direction:new R,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new R,halfWidth:new R,halfHeight:new R}}return r[e.id]=t,t}}}var Ou=0;function Fu(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Bu(r,e){let t=new Nu,i=(function(){let l={};return{get:function(c){if(l[c.id]!==void 0)return l[c.id];let h;switch(c.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3}}return l[c.id]=h,h}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);let s=new R,a=new Ve,o=new Ve;return{setup:function(l,c){let h=0,d=0,u=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let p=0,g=0,_=0,m=0,y=0,f=0,v=0,M=0,A=0,x=0,S=0;l.sort(Fu);let L=c===!0?Math.PI:1;for(let U=0,B=l.length;U<B;U++){let P=l[U],H=P.color,V=P.intensity,se=P.distance,he=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=H.r*V*L,d+=H.g*V*L,u+=H.b*V*L;else if(P.isLightProbe){for(let ie=0;ie<9;ie++)n.probe[ie].addScaledVector(P.sh.coefficients[ie],V);S++}else if(P.isDirectionalLight){let ie=t.get(P);if(ie.color.copy(P.color).multiplyScalar(P.intensity*L),P.castShadow){let Y=P.shadow,ne=i.get(P);ne.shadowBias=Y.bias,ne.shadowNormalBias=Y.normalBias,ne.shadowRadius=Y.radius,ne.shadowMapSize=Y.mapSize,n.directionalShadow[p]=ne,n.directionalShadowMap[p]=he,n.directionalShadowMatrix[p]=P.shadow.matrix,f++}n.directional[p]=ie,p++}else if(P.isSpotLight){let ie=t.get(P);ie.position.setFromMatrixPosition(P.matrixWorld),ie.color.copy(H).multiplyScalar(V*L),ie.distance=se,ie.coneCos=Math.cos(P.angle),ie.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),ie.decay=P.decay,n.spot[_]=ie;let Y=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,Y.updateMatrices(P),P.castShadow&&x++),n.spotLightMatrix[_]=Y.matrix,P.castShadow){let ne=i.get(P);ne.shadowBias=Y.bias,ne.shadowNormalBias=Y.normalBias,ne.shadowRadius=Y.radius,ne.shadowMapSize=Y.mapSize,n.spotShadow[_]=ne,n.spotShadowMap[_]=he,M++}_++}else if(P.isRectAreaLight){let ie=t.get(P);ie.color.copy(H).multiplyScalar(V),ie.halfWidth.set(.5*P.width,0,0),ie.halfHeight.set(0,.5*P.height,0),n.rectArea[m]=ie,m++}else if(P.isPointLight){let ie=t.get(P);if(ie.color.copy(P.color).multiplyScalar(P.intensity*L),ie.distance=P.distance,ie.decay=P.decay,P.castShadow){let Y=P.shadow,ne=i.get(P);ne.shadowBias=Y.bias,ne.shadowNormalBias=Y.normalBias,ne.shadowRadius=Y.radius,ne.shadowMapSize=Y.mapSize,ne.shadowCameraNear=Y.camera.near,ne.shadowCameraFar=Y.camera.far,n.pointShadow[g]=ne,n.pointShadowMap[g]=he,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=ie,g++}else if(P.isHemisphereLight){let ie=t.get(P);ie.skyColor.copy(P.color).multiplyScalar(V*L),ie.groundColor.copy(P.groundColor).multiplyScalar(V*L),n.hemi[y]=ie,y++}}m>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let I=n.hash;I.directionalLength===p&&I.pointLength===g&&I.spotLength===_&&I.rectAreaLength===m&&I.hemiLength===y&&I.numDirectionalShadows===f&&I.numPointShadows===v&&I.numSpotShadows===M&&I.numSpotMaps===A&&I.numLightProbes===S||(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=y,n.directionalShadow.length=f,n.directionalShadowMap.length=f,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=f,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=M+A-x,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=S,I.directionalLength=p,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=y,I.numDirectionalShadows=f,I.numPointShadows=v,I.numSpotShadows=M,I.numSpotMaps=A,I.numLightProbes=S,n.version=Ou++)},setupView:function(l,c){let h=0,d=0,u=0,p=0,g=0,_=c.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){let f=l[m];if(f.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(f.matrixWorld),s.setFromMatrixPosition(f.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(_),h++}else if(f.isSpotLight){let v=n.spot[u];v.position.setFromMatrixPosition(f.matrixWorld),v.position.applyMatrix4(_),v.direction.setFromMatrixPosition(f.matrixWorld),s.setFromMatrixPosition(f.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(_),u++}else if(f.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(f.matrixWorld),v.position.applyMatrix4(_),o.identity(),a.copy(f.matrixWorld),a.premultiply(_),o.extractRotation(a),v.halfWidth.set(.5*f.width,0,0),v.halfHeight.set(0,.5*f.height,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(f.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(f.matrixWorld),v.position.applyMatrix4(_),d++}else if(f.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(f.matrixWorld),v.direction.transformDirection(_),g++}}},state:n}}function Yl(r,e){let t=new Bu(r,e),i=[],n=[];return{init:function(){i.length=0,n.length=0},state:{lightsArray:i,shadowsArray:n,lights:t},setupLights:function(s){t.setup(i,s)},setupLightsView:function(s){t.setupView(i,s)},pushLight:function(s){i.push(s)},pushShadow:function(s){n.push(s)}}}function zu(r,e){let t=new WeakMap;return{get:function(i,n=0){let s=t.get(i),a;return s===void 0?(a=new Yl(r,e),t.set(i,[a])):n>=s.length?(a=new Yl(r,e),s.push(a)):a=s[n],a},dispose:function(){t=new WeakMap}}}var Va=class extends Ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ka=class extends Ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Hu(r,e,t){let i=new Vn,n=new le,s=new le,a=new ft,o=new Va({depthPacking:3201}),l=new ka,c={},h=t.maxTextureSize,d={[Oi]:Ot,[Ot]:Oi,2:2},u=new Ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new ct;g.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ce(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nc;let y=this.type;function f(x,S){let L=e.update(_);u.defines.VSM_SAMPLES!==x.blurSamples&&(u.defines.VSM_SAMPLES=x.blurSamples,p.defines.VSM_SAMPLES=x.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new Si(n.x,n.y)),u.uniforms.shadow_pass.value=x.map.texture,u.uniforms.resolution.value=x.mapSize,u.uniforms.radius.value=x.radius,r.setRenderTarget(x.mapPass),r.clear(),r.renderBufferDirect(S,null,L,u,_,null),p.uniforms.shadow_pass.value=x.mapPass.texture,p.uniforms.resolution.value=x.mapSize,p.uniforms.radius.value=x.radius,r.setRenderTarget(x.map),r.clear(),r.renderBufferDirect(S,null,L,p,_,null)}function v(x,S,L,I){let U=null,B=L.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(B!==void 0)U=B;else if(U=L.isPointLight===!0?l:o,r.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let P=U.uuid,H=S.uuid,V=c[P];V===void 0&&(V={},c[P]=V);let se=V[H];se===void 0&&(se=U.clone(),V[H]=se,S.addEventListener("dispose",A)),U=se}return U.visible=S.visible,U.wireframe=S.wireframe,U.side=I===yi?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:d[S.side],U.alphaMap=S.alphaMap,U.alphaTest=S.alphaTest,U.map=S.map,U.clipShadows=S.clipShadows,U.clippingPlanes=S.clippingPlanes,U.clipIntersection=S.clipIntersection,U.displacementMap=S.displacementMap,U.displacementScale=S.displacementScale,U.displacementBias=S.displacementBias,U.wireframeLinewidth=S.wireframeLinewidth,U.linewidth=S.linewidth,L.isPointLight===!0&&U.isMeshDistanceMaterial===!0&&(r.properties.get(U).light=L),U}function M(x,S,L,I,U){if(x.visible===!1)return;if(x.layers.test(S.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&U===yi)&&(!x.frustumCulled||i.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,x.matrixWorld);let P=e.update(x),H=x.material;if(Array.isArray(H)){let V=P.groups;for(let se=0,he=V.length;se<he;se++){let ie=V[se],Y=H[ie.materialIndex];if(Y&&Y.visible){let ne=v(x,Y,I,U);x.onBeforeShadow(r,x,S,L,P,ne,ie),r.renderBufferDirect(L,null,P,ne,x,ie),x.onAfterShadow(r,x,S,L,P,ne,ie)}}}else if(H.visible){let V=v(x,H,I,U);x.onBeforeShadow(r,x,S,L,P,V,null),r.renderBufferDirect(L,null,P,V,x,null),x.onAfterShadow(r,x,S,L,P,V,null)}}let B=x.children;for(let P=0,H=B.length;P<H;P++)M(B[P],S,L,I,U)}function A(x){x.target.removeEventListener("dispose",A);for(let S in c){let L=c[S],I=x.target.uuid;I in L&&(L[I].dispose(),delete L[I])}}this.render=function(x,S,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||x.length===0)return;let I=r.getRenderTarget(),U=r.getActiveCubeFace(),B=r.getActiveMipmapLevel(),P=r.state;P.setBlending(0),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let H=y!==yi&&this.type===yi,V=y===yi&&this.type!==yi;for(let se=0,he=x.length;se<he;se++){let ie=x[se],Y=ie.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;n.copy(Y.mapSize);let ne=Y.getFrameExtents();if(n.multiply(ne),s.copy(Y.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/ne.x),n.x=s.x*ne.x,Y.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/ne.y),n.y=s.y*ne.y,Y.mapSize.y=s.y)),Y.map===null||H===!0||V===!0){let K=this.type!==yi?{minFilter:It,magFilter:It}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Si(n.x,n.y,K),Y.map.texture.name=ie.name+".shadowMap",Y.camera.updateProjectionMatrix()}r.setRenderTarget(Y.map),r.clear();let k=Y.getViewportCount();for(let K=0;K<k;K++){let fe=Y.getViewport(K);a.set(s.x*fe.x,s.y*fe.y,s.x*fe.z,s.y*fe.w),P.viewport(a),Y.updateMatrices(ie,K),i=Y.getFrustum(),M(S,L,Y.camera,ie,this.type)}Y.isPointLightShadow!==!0&&this.type===yi&&f(Y,L),Y.needsUpdate=!1}y=this.type,m.needsUpdate=!1,r.setRenderTarget(I,U,B)}}function Gu(r,e,t){let i=t.isWebGL2,n=new function(){let E=!1,re=new ft,W=null,X=new ft(0,0,0,0);return{setMask:function(ae){W===ae||E||(r.colorMask(ae,ae,ae,ae),W=ae)},setLocked:function(ae){E=ae},setClear:function(ae,me,ve,ye,Ie){Ie===!0&&(ae*=ye,me*=ye,ve*=ye),re.set(ae,me,ve,ye),X.equals(re)===!1&&(r.clearColor(ae,me,ve,ye),X.copy(re))},reset:function(){E=!1,W=null,X.set(-1,0,0,0)}}},s=new function(){let E=!1,re=null,W=null,X=null;return{setTest:function(ae){ae?J(r.DEPTH_TEST):D(r.DEPTH_TEST)},setMask:function(ae){re===ae||E||(r.depthMask(ae),re=ae)},setFunc:function(ae){if(W!==ae){switch(ae){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}W=ae}},setLocked:function(ae){E=ae},setClear:function(ae){X!==ae&&(r.clearDepth(ae),X=ae)},reset:function(){E=!1,re=null,W=null,X=null}}},a=new function(){let E=!1,re=null,W=null,X=null,ae=null,me=null,ve=null,ye=null,Ie=null;return{setTest:function(Me){E||(Me?J(r.STENCIL_TEST):D(r.STENCIL_TEST))},setMask:function(Me){re===Me||E||(r.stencilMask(Me),re=Me)},setFunc:function(Me,be,Oe){W===Me&&X===be&&ae===Oe||(r.stencilFunc(Me,be,Oe),W=Me,X=be,ae=Oe)},setOp:function(Me,be,Oe){me===Me&&ve===be&&ye===Oe||(r.stencilOp(Me,be,Oe),me=Me,ve=be,ye=Oe)},setLocked:function(Me){E=Me},setClear:function(Me){Ie!==Me&&(r.clearStencil(Me),Ie=Me)},reset:function(){E=!1,re=null,W=null,X=null,ae=null,me=null,ve=null,ye=null,Ie=null}}},o=new WeakMap,l=new WeakMap,c={},h={},d=new WeakMap,u=[],p=null,g=!1,_=null,m=null,y=null,f=null,v=null,M=null,A=null,x=new Re(0,0,0),S=0,L=!1,I=null,U=null,B=null,P=null,H=null,V=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),se=!1,he=0,ie=r.getParameter(r.VERSION);ie.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(ie)[1]),se=he>=1):ie.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),se=he>=2);let Y=null,ne={},k=r.getParameter(r.SCISSOR_BOX),K=r.getParameter(r.VIEWPORT),fe=new ft().fromArray(k),w=new ft().fromArray(K);function T(E,re,W,X){let ae=new Uint8Array(4),me=r.createTexture();r.bindTexture(E,me),r.texParameteri(E,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(E,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ve=0;ve<W;ve++)!i||E!==r.TEXTURE_3D&&E!==r.TEXTURE_2D_ARRAY?r.texImage2D(re+ve,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ae):r.texImage3D(re,0,r.RGBA,1,1,X,0,r.RGBA,r.UNSIGNED_BYTE,ae);return me}let z={};function J(E){c[E]!==!0&&(r.enable(E),c[E]=!0)}function D(E){c[E]!==!1&&(r.disable(E),c[E]=!1)}z[r.TEXTURE_2D]=T(r.TEXTURE_2D,r.TEXTURE_2D,1),z[r.TEXTURE_CUBE_MAP]=T(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(z[r.TEXTURE_2D_ARRAY]=T(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),z[r.TEXTURE_3D]=T(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),n.setClear(0,0,0,1),s.setClear(1),a.setClear(0),J(r.DEPTH_TEST),s.setFunc(3),G(!1),ee(1),J(r.CULL_FACE),F(0);let q={[Ki]:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};if(i)q[103]=r.MIN,q[104]=r.MAX;else{let E=e.get("EXT_blend_minmax");E!==null&&(q[103]=E.MIN_EXT,q[104]=E.MAX_EXT)}let O={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,[Sa]:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,[Ea]:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function F(E,re,W,X,ae,me,ve,ye,Ie,Me){if(E!==0){if(g===!1&&(J(r.BLEND),g=!0),E===5)ae=ae||re,me=me||W,ve=ve||X,re===m&&ae===v||(r.blendEquationSeparate(q[re],q[ae]),m=re,v=ae),W===y&&X===f&&me===M&&ve===A||(r.blendFuncSeparate(O[W],O[X],O[me],O[ve]),y=W,f=X,M=me,A=ve),ye.equals(x)!==!1&&Ie===S||(r.blendColor(ye.r,ye.g,ye.b,Ie),x.copy(ye),S=Ie),_=E,L=!1;else if(E!==_||Me!==L){if(m===Ki&&v===Ki||(r.blendEquation(r.FUNC_ADD),m=Ki,v=Ki),Me)switch(E){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",E)}else switch(E){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",E)}y=null,f=null,M=null,A=null,x.set(0,0,0),S=0,_=E,L=Me}}else g===!0&&(D(r.BLEND),g=!1)}function G(E){I!==E&&(E?r.frontFace(r.CW):r.frontFace(r.CCW),I=E)}function ee(E){E!==0?(J(r.CULL_FACE),E!==U&&(E===1?r.cullFace(r.BACK):E===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):D(r.CULL_FACE),U=E}function $(E,re,W){E?(J(r.POLYGON_OFFSET_FILL),P===re&&H===W||(r.polygonOffset(re,W),P=re,H=W)):D(r.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:s,stencil:a},enable:J,disable:D,bindFramebuffer:function(E,re){return h[E]!==re&&(r.bindFramebuffer(E,re),h[E]=re,i&&(E===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=re),E===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=re)),!0)},drawBuffers:function(E,re){let W=u,X=!1;if(E)if(W=d.get(re),W===void 0&&(W=[],d.set(re,W)),E.isWebGLMultipleRenderTargets){let ae=E.texture;if(W.length!==ae.length||W[0]!==r.COLOR_ATTACHMENT0){for(let me=0,ve=ae.length;me<ve;me++)W[me]=r.COLOR_ATTACHMENT0+me;W.length=ae.length,X=!0}}else W[0]!==r.COLOR_ATTACHMENT0&&(W[0]=r.COLOR_ATTACHMENT0,X=!0);else W[0]!==r.BACK&&(W[0]=r.BACK,X=!0);X&&(t.isWebGL2?r.drawBuffers(W):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(W))},useProgram:function(E){return p!==E&&(r.useProgram(E),p=E,!0)},setBlending:F,setMaterial:function(E,re){E.side===2?D(r.CULL_FACE):J(r.CULL_FACE);let W=E.side===Ot;re&&(W=!W),G(W),E.blending===1&&E.transparent===!1?F(0):F(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),s.setFunc(E.depthFunc),s.setTest(E.depthTest),s.setMask(E.depthWrite),n.setMask(E.colorWrite);let X=E.stencilWrite;a.setTest(X),X&&(a.setMask(E.stencilWriteMask),a.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),a.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),$(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?J(r.SAMPLE_ALPHA_TO_COVERAGE):D(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:G,setCullFace:ee,setLineWidth:function(E){E!==B&&(se&&r.lineWidth(E),B=E)},setPolygonOffset:$,setScissorTest:function(E){E?J(r.SCISSOR_TEST):D(r.SCISSOR_TEST)},activeTexture:function(E){E===void 0&&(E=r.TEXTURE0+V-1),Y!==E&&(r.activeTexture(E),Y=E)},bindTexture:function(E,re,W){W===void 0&&(W=Y===null?r.TEXTURE0+V-1:Y);let X=ne[W];X===void 0&&(X={type:void 0,texture:void 0},ne[W]=X),X.type===E&&X.texture===re||(Y!==W&&(r.activeTexture(W),Y=W),r.bindTexture(E,re||z[E]),X.type=E,X.texture=re)},unbindTexture:function(){let E=ne[Y];E!==void 0&&E.type!==void 0&&(r.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},updateUBOMapping:function(E,re){let W=l.get(re);W===void 0&&(W=new WeakMap,l.set(re,W));let X=W.get(E);X===void 0&&(X=r.getUniformBlockIndex(re,E.name),W.set(E,X))},uniformBlockBinding:function(E,re){let W=l.get(re).get(E);o.get(re)!==W&&(r.uniformBlockBinding(re,W,E.__bindingPointIndex),o.set(re,W))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},scissor:function(E){fe.equals(E)===!1&&(r.scissor(E.x,E.y,E.z,E.w),fe.copy(E))},viewport:function(E){w.equals(E)===!1&&(r.viewport(E.x,E.y,E.z,E.w),w.copy(E))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),i===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},Y=null,ne={},h={},d=new WeakMap,u=[],p=null,g=!1,_=null,m=null,y=null,f=null,v=null,M=null,A=null,x=new Re(0,0,0),S=0,L=!1,I=null,U=null,B=null,P=null,H=null,fe.set(0,0,r.canvas.width,r.canvas.height),w.set(0,0,r.canvas.width,r.canvas.height),n.reset(),s.reset(),a.reset()}}}function Vu(r,e,t,i,n,s,a){let o=n.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,T){return p?new OffscreenCanvas(w,T):rs("canvas")}function _(w,T,z,J){let D=1;if((w.width>J||w.height>J)&&(D=J/Math.max(w.width,w.height)),D<1||T===!0){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap){let q=T?ns:Math.floor,O=q(D*w.width),F=q(D*w.height);d===void 0&&(d=g(O,F));let G=z?g(O,F):d;return G.width=O,G.height=F,G.getContext("2d").drawImage(w,0,0,O,F),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+O+"x"+F+")."),G}return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w}return w}function m(w){return La(w.width)&&La(w.height)}function y(w,T){return w.generateMipmaps&&T&&w.minFilter!==It&&w.minFilter!==Qt}function f(w){r.generateMipmap(w)}function v(w,T,z,J,D=!1){if(o===!1)return T;if(w!==null){if(r[w]!==void 0)return r[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let q=T;if(T===r.RED&&(z===r.FLOAT&&(q=r.R32F),z===r.HALF_FLOAT&&(q=r.R16F),z===r.UNSIGNED_BYTE&&(q=r.R8)),T===r.RED_INTEGER&&(z===r.UNSIGNED_BYTE&&(q=r.R8UI),z===r.UNSIGNED_SHORT&&(q=r.R16UI),z===r.UNSIGNED_INT&&(q=r.R32UI),z===r.BYTE&&(q=r.R8I),z===r.SHORT&&(q=r.R16I),z===r.INT&&(q=r.R32I)),T===r.RG&&(z===r.FLOAT&&(q=r.RG32F),z===r.HALF_FLOAT&&(q=r.RG16F),z===r.UNSIGNED_BYTE&&(q=r.RG8)),T===r.RGBA){let O=D?Qr:it.getTransfer(J);z===r.FLOAT&&(q=r.RGBA32F),z===r.HALF_FLOAT&&(q=r.RGBA16F),z===r.UNSIGNED_BYTE&&(q=O===rt?r.SRGB8_ALPHA8:r.RGBA8),z===r.UNSIGNED_SHORT_4_4_4_4&&(q=r.RGBA4),z===r.UNSIGNED_SHORT_5_5_5_1&&(q=r.RGB5_A1)}return q!==r.R16F&&q!==r.R32F&&q!==r.RG16F&&q!==r.RG32F&&q!==r.RGBA16F&&q!==r.RGBA32F||e.get("EXT_color_buffer_float"),q}function M(w,T,z){return y(w,z)===!0||w.isFramebufferTexture&&w.minFilter!==It&&w.minFilter!==Qt?Math.log2(Math.max(T.width,T.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?T.mipmaps.length:1}function A(w){return w===It||w===Uo||w===Vs?r.NEAREST:r.LINEAR}function x(w){let T=w.target;T.removeEventListener("dispose",x),(function(z){let J=i.get(z);if(J.__webglInit===void 0)return;let D=z.source,q=u.get(D);if(q){let O=q[J.__cacheKey];O.usedTimes--,O.usedTimes===0&&L(z),Object.keys(q).length===0&&u.delete(D)}i.remove(z)})(T),T.isVideoTexture&&h.delete(T)}function S(w){let T=w.target;T.removeEventListener("dispose",S),(function(z){let J=z.texture,D=i.get(z),q=i.get(J);if(q.__webglTexture!==void 0&&(r.deleteTexture(q.__webglTexture),a.memory.textures--),z.depthTexture&&z.depthTexture.dispose(),z.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(D.__webglFramebuffer[O]))for(let F=0;F<D.__webglFramebuffer[O].length;F++)r.deleteFramebuffer(D.__webglFramebuffer[O][F]);else r.deleteFramebuffer(D.__webglFramebuffer[O]);D.__webglDepthbuffer&&r.deleteRenderbuffer(D.__webglDepthbuffer[O])}else{if(Array.isArray(D.__webglFramebuffer))for(let O=0;O<D.__webglFramebuffer.length;O++)r.deleteFramebuffer(D.__webglFramebuffer[O]);else r.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&r.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&r.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let O=0;O<D.__webglColorRenderbuffer.length;O++)D.__webglColorRenderbuffer[O]&&r.deleteRenderbuffer(D.__webglColorRenderbuffer[O]);D.__webglDepthRenderbuffer&&r.deleteRenderbuffer(D.__webglDepthRenderbuffer)}if(z.isWebGLMultipleRenderTargets)for(let O=0,F=J.length;O<F;O++){let G=i.get(J[O]);G.__webglTexture&&(r.deleteTexture(G.__webglTexture),a.memory.textures--),i.remove(J[O])}i.remove(J),i.remove(z)})(T)}function L(w){let T=i.get(w);r.deleteTexture(T.__webglTexture);let z=w.source;delete u.get(z)[T.__cacheKey],a.memory.textures--}let I=0;function U(w,T){let z=i.get(w);if(w.isVideoTexture&&(function(J){let D=a.render.frame;h.get(J)!==D&&(h.set(J,D),J.update())})(w),w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){let J=w.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(J.complete!==!1)return void he(z,w,T);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,z.__webglTexture,r.TEXTURE0+T)}let B={[Aa]:r.REPEAT,[Mi]:r.CLAMP_TO_EDGE,[Ra]:r.MIRRORED_REPEAT},P={[It]:r.NEAREST,[Uo]:r.NEAREST_MIPMAP_NEAREST,[Vs]:r.NEAREST_MIPMAP_LINEAR,[Qt]:r.LINEAR,[eh]:r.LINEAR_MIPMAP_NEAREST,[Jr]:r.LINEAR_MIPMAP_LINEAR},H={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function V(w,T,z){if(z?(r.texParameteri(w,r.TEXTURE_WRAP_S,B[T.wrapS]),r.texParameteri(w,r.TEXTURE_WRAP_T,B[T.wrapT]),w!==r.TEXTURE_3D&&w!==r.TEXTURE_2D_ARRAY||r.texParameteri(w,r.TEXTURE_WRAP_R,B[T.wrapR]),r.texParameteri(w,r.TEXTURE_MAG_FILTER,P[T.magFilter]),r.texParameteri(w,r.TEXTURE_MIN_FILTER,P[T.minFilter])):(r.texParameteri(w,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(w,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),w!==r.TEXTURE_3D&&w!==r.TEXTURE_2D_ARRAY||r.texParameteri(w,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),T.wrapS===Mi&&T.wrapT===Mi||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(w,r.TEXTURE_MAG_FILTER,A(T.magFilter)),r.texParameteri(w,r.TEXTURE_MIN_FILTER,A(T.minFilter)),T.minFilter!==It&&T.minFilter!==Qt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),T.compareFunction&&(r.texParameteri(w,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(w,r.TEXTURE_COMPARE_FUNC,H[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let J=e.get("EXT_texture_filter_anisotropic");if(T.magFilter===It||T.minFilter!==Vs&&T.minFilter!==Jr||T.type===Di&&e.has("OES_texture_float_linear")===!1||o===!1&&T.type===lr&&e.has("OES_texture_half_float_linear")===!1)return;(T.anisotropy>1||i.get(T).__currentAnisotropy)&&(r.texParameterf(w,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy)}}function se(w,T){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,T.addEventListener("dispose",x));let J=T.source,D=u.get(J);D===void 0&&(D={},u.set(J,D));let q=(function(O){let F=[];return F.push(O.wrapS),F.push(O.wrapT),F.push(O.wrapR||0),F.push(O.magFilter),F.push(O.minFilter),F.push(O.anisotropy),F.push(O.internalFormat),F.push(O.format),F.push(O.type),F.push(O.generateMipmaps),F.push(O.premultiplyAlpha),F.push(O.flipY),F.push(O.unpackAlignment),F.push(O.colorSpace),F.join()})(T);if(q!==w.__cacheKey){D[q]===void 0&&(D[q]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,z=!0),D[q].usedTimes++;let O=D[w.__cacheKey];O!==void 0&&(D[w.__cacheKey].usedTimes--,O.usedTimes===0&&L(T)),w.__cacheKey=q,w.__webglTexture=D[q].texture}return z}function he(w,T,z){let J=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(J=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(J=r.TEXTURE_3D);let D=se(w,T),q=T.source;t.bindTexture(J,w.__webglTexture,r.TEXTURE0+z);let O=i.get(q);if(q.version!==O.__version||D===!0){t.activeTexture(r.TEXTURE0+z);let F=it.getPrimaries(it.workingColorSpace),G=T.colorSpace===ai?null:it.getPrimaries(T.colorSpace),ee=T.colorSpace===ai||F===G?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let $=(function(be){return!o&&(be.wrapS!==Mi||be.wrapT!==Mi||be.minFilter!==It&&be.minFilter!==Qt)})(T)&&m(T.image)===!1,E=_(T.image,$,!1,n.maxTextureSize);E=fe(T,E);let re=m(E)||o,W=s.convert(T.format,T.colorSpace),X,ae=s.convert(T.type),me=v(T.internalFormat,W,ae,T.colorSpace,T.isVideoTexture);V(J,T,re);let ve=T.mipmaps,ye=o&&T.isVideoTexture!==!0&&me!==uc,Ie=O.__version===void 0||D===!0,Me=M(T,E,re);if(T.isDepthTexture)me=r.DEPTH_COMPONENT,o?me=T.type===Di?r.DEPTH_COMPONENT32F:T.type===Ii?r.DEPTH_COMPONENT24:T.type===nn?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT16:T.type===Di&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===rn&&me===r.DEPTH_COMPONENT&&T.type!==bo&&T.type!==Ii&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=Ii,ae=s.convert(T.type)),T.format===Bn&&me===r.DEPTH_COMPONENT&&(me=r.DEPTH_STENCIL,T.type!==nn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=nn,ae=s.convert(T.type))),Ie&&(ye?t.texStorage2D(r.TEXTURE_2D,1,me,E.width,E.height):t.texImage2D(r.TEXTURE_2D,0,me,E.width,E.height,0,W,ae,null));else if(T.isDataTexture)if(ve.length>0&&re){ye&&Ie&&t.texStorage2D(r.TEXTURE_2D,Me,me,ve[0].width,ve[0].height);for(let be=0,Oe=ve.length;be<Oe;be++)X=ve[be],ye?t.texSubImage2D(r.TEXTURE_2D,be,0,0,X.width,X.height,W,ae,X.data):t.texImage2D(r.TEXTURE_2D,be,me,X.width,X.height,0,W,ae,X.data);T.generateMipmaps=!1}else ye?(Ie&&t.texStorage2D(r.TEXTURE_2D,Me,me,E.width,E.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,E.width,E.height,W,ae,E.data)):t.texImage2D(r.TEXTURE_2D,0,me,E.width,E.height,0,W,ae,E.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ye&&Ie&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Me,me,ve[0].width,ve[0].height,E.depth);for(let be=0,Oe=ve.length;be<Oe;be++)X=ve[be],T.format!==si?W!==null?ye?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,be,0,0,0,X.width,X.height,E.depth,W,X.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,be,me,X.width,X.height,E.depth,0,X.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?t.texSubImage3D(r.TEXTURE_2D_ARRAY,be,0,0,0,X.width,X.height,E.depth,W,ae,X.data):t.texImage3D(r.TEXTURE_2D_ARRAY,be,me,X.width,X.height,E.depth,0,W,ae,X.data)}else{ye&&Ie&&t.texStorage2D(r.TEXTURE_2D,Me,me,ve[0].width,ve[0].height);for(let be=0,Oe=ve.length;be<Oe;be++)X=ve[be],T.format!==si?W!==null?ye?t.compressedTexSubImage2D(r.TEXTURE_2D,be,0,0,X.width,X.height,W,X.data):t.compressedTexImage2D(r.TEXTURE_2D,be,me,X.width,X.height,0,X.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?t.texSubImage2D(r.TEXTURE_2D,be,0,0,X.width,X.height,W,ae,X.data):t.texImage2D(r.TEXTURE_2D,be,me,X.width,X.height,0,W,ae,X.data)}else if(T.isDataArrayTexture)ye?(Ie&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Me,me,E.width,E.height,E.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,E.width,E.height,E.depth,W,ae,E.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,me,E.width,E.height,E.depth,0,W,ae,E.data);else if(T.isData3DTexture)ye?(Ie&&t.texStorage3D(r.TEXTURE_3D,Me,me,E.width,E.height,E.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,E.width,E.height,E.depth,W,ae,E.data)):t.texImage3D(r.TEXTURE_3D,0,me,E.width,E.height,E.depth,0,W,ae,E.data);else if(T.isFramebufferTexture){if(Ie)if(ye)t.texStorage2D(r.TEXTURE_2D,Me,me,E.width,E.height);else{let be=E.width,Oe=E.height;for(let $e=0;$e<Me;$e++)t.texImage2D(r.TEXTURE_2D,$e,me,be,Oe,0,W,ae,null),be>>=1,Oe>>=1}}else if(ve.length>0&&re){ye&&Ie&&t.texStorage2D(r.TEXTURE_2D,Me,me,ve[0].width,ve[0].height);for(let be=0,Oe=ve.length;be<Oe;be++)X=ve[be],ye?t.texSubImage2D(r.TEXTURE_2D,be,0,0,W,ae,X):t.texImage2D(r.TEXTURE_2D,be,me,W,ae,X);T.generateMipmaps=!1}else ye?(Ie&&t.texStorage2D(r.TEXTURE_2D,Me,me,E.width,E.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,W,ae,E)):t.texImage2D(r.TEXTURE_2D,0,me,W,ae,E);y(T,re)&&f(J),O.__version=q.version,T.onUpdate&&T.onUpdate(T)}w.__version=T.version}function ie(w,T,z,J,D,q){let O=s.convert(z.format,z.colorSpace),F=s.convert(z.type),G=v(z.internalFormat,O,F,z.colorSpace);if(!i.get(T).__hasExternalTextures){let ee=Math.max(1,T.width>>q),$=Math.max(1,T.height>>q);D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?t.texImage3D(D,q,G,ee,$,T.depth,0,O,F,null):t.texImage2D(D,q,G,ee,$,0,O,F,null)}t.bindFramebuffer(r.FRAMEBUFFER,w),K(T)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,J,D,i.get(z).__webglTexture,0,k(T)):(D===r.TEXTURE_2D||D>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,J,D,i.get(z).__webglTexture,q),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Y(w,T,z){if(r.bindRenderbuffer(r.RENDERBUFFER,w),T.depthBuffer&&!T.stencilBuffer){let J=o===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(z||K(T)){let D=T.depthTexture;D&&D.isDepthTexture&&(D.type===Di?J=r.DEPTH_COMPONENT32F:D.type===Ii&&(J=r.DEPTH_COMPONENT24));let q=k(T);K(T)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,q,J,T.width,T.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,q,J,T.width,T.height)}else r.renderbufferStorage(r.RENDERBUFFER,J,T.width,T.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,w)}else if(T.depthBuffer&&T.stencilBuffer){let J=k(T);z&&K(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,J,r.DEPTH24_STENCIL8,T.width,T.height):K(T)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,J,r.DEPTH24_STENCIL8,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,w)}else{let J=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let D=0;D<J.length;D++){let q=J[D],O=s.convert(q.format,q.colorSpace),F=s.convert(q.type),G=v(q.internalFormat,O,F,q.colorSpace),ee=k(T);z&&K(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ee,G,T.width,T.height):K(T)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ee,G,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,G,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ne(w){let T=i.get(w),z=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!T.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");(function(J,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,J),!D.depthTexture||!D.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(D.depthTexture).__webglTexture&&D.depthTexture.image.width===D.width&&D.depthTexture.image.height===D.height||(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),U(D.depthTexture,0);let q=i.get(D.depthTexture).__webglTexture,O=k(D);if(D.depthTexture.format===rn)K(D)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,q,0,O):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,q,0);else{if(D.depthTexture.format!==Bn)throw new Error("Unknown depthTexture format");K(D)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,q,0,O):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,q,0)}})(T.__webglFramebuffer,w)}else if(z){T.__webglDepthbuffer=[];for(let J=0;J<6;J++)t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[J]),T.__webglDepthbuffer[J]=r.createRenderbuffer(),Y(T.__webglDepthbuffer[J],w,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=r.createRenderbuffer(),Y(T.__webglDepthbuffer,w,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function k(w){return Math.min(n.maxSamples,w.samples)}function K(w){let T=i.get(w);return o&&w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function fe(w,T){let z=w.colorSpace,J=w.format,D=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===Ca||z!==bi&&z!==ai&&(it.getTransfer(z)===rt?o===!1?e.has("EXT_sRGB")===!0&&J===si?(w.format=Ca,w.minFilter=Qt,w.generateMipmaps=!1):T=ss.sRGBToLinear(T):J===si&&D===tn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),T}this.allocateTextureUnit=function(){let w=I;return w>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+n.maxTextures),I+=1,w},this.resetTextureUnits=function(){I=0},this.setTexture2D=U,this.setTexture2DArray=function(w,T){let z=i.get(w);w.version>0&&z.__version!==w.version?he(z,w,T):t.bindTexture(r.TEXTURE_2D_ARRAY,z.__webglTexture,r.TEXTURE0+T)},this.setTexture3D=function(w,T){let z=i.get(w);w.version>0&&z.__version!==w.version?he(z,w,T):t.bindTexture(r.TEXTURE_3D,z.__webglTexture,r.TEXTURE0+T)},this.setTextureCube=function(w,T){let z=i.get(w);w.version>0&&z.__version!==w.version?(function(J,D,q){if(D.image.length!==6)return;let O=se(J,D),F=D.source;t.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture,r.TEXTURE0+q);let G=i.get(F);if(F.version!==G.__version||O===!0){t.activeTexture(r.TEXTURE0+q);let ee=it.getPrimaries(it.workingColorSpace),$=D.colorSpace===ai?null:it.getPrimaries(D.colorSpace),E=D.colorSpace===ai||ee===$?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,D.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,D.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,E);let re=D.isCompressedTexture||D.image[0].isCompressedTexture,W=D.image[0]&&D.image[0].isDataTexture,X=[];for(let Ee=0;Ee<6;Ee++)X[Ee]=re||W?W?D.image[Ee].image:D.image[Ee]:_(D.image[Ee],!1,!0,n.maxCubemapSize),X[Ee]=fe(D,X[Ee]);let ae=X[0],me=m(ae)||o,ve=s.convert(D.format,D.colorSpace),ye=s.convert(D.type),Ie=v(D.internalFormat,ve,ye,D.colorSpace),Me=o&&D.isVideoTexture!==!0,be=G.__version===void 0||O===!0,Oe,$e=M(D,ae,me);if(V(r.TEXTURE_CUBE_MAP,D,me),re){Me&&be&&t.texStorage2D(r.TEXTURE_CUBE_MAP,$e,Ie,ae.width,ae.height);for(let Ee=0;Ee<6;Ee++){Oe=X[Ee].mipmaps;for(let je=0;je<Oe.length;je++){let Be=Oe[je];D.format!==si?ve!==null?Me?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,je,0,0,Be.width,Be.height,ve,Be.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,je,Ie,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,je,0,0,Be.width,Be.height,ve,ye,Be.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,je,Ie,Be.width,Be.height,0,ve,ye,Be.data)}}}else{Oe=D.mipmaps,Me&&be&&(Oe.length>0&&$e++,t.texStorage2D(r.TEXTURE_CUBE_MAP,$e,Ie,X[0].width,X[0].height));for(let Ee=0;Ee<6;Ee++)if(W){Me?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,X[Ee].width,X[Ee].height,ve,ye,X[Ee].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Ie,X[Ee].width,X[Ee].height,0,ve,ye,X[Ee].data);for(let je=0;je<Oe.length;je++){let Be=Oe[je].image[Ee].image;Me?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,je+1,0,0,Be.width,Be.height,ve,ye,Be.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,je+1,Ie,Be.width,Be.height,0,ve,ye,Be.data)}}else{Me?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ve,ye,X[Ee]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Ie,ve,ye,X[Ee]);for(let je=0;je<Oe.length;je++){let Be=Oe[je];Me?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,je+1,0,0,ve,ye,Be.image[Ee]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,je+1,Ie,ve,ye,Be.image[Ee])}}}y(D,me)&&f(r.TEXTURE_CUBE_MAP),G.__version=F.version,D.onUpdate&&D.onUpdate(D)}J.__version=D.version})(z,w,T):t.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+T)},this.rebindTextures=function(w,T,z){let J=i.get(w);T!==void 0&&ie(J.__webglFramebuffer,w,w.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),z!==void 0&&ne(w)},this.setupRenderTarget=function(w){let T=w.texture,z=i.get(w),J=i.get(T);w.addEventListener("dispose",S),w.isWebGLMultipleRenderTargets!==!0&&(J.__webglTexture===void 0&&(J.__webglTexture=r.createTexture()),J.__version=T.version,a.memory.textures++);let D=w.isWebGLCubeRenderTarget===!0,q=w.isWebGLMultipleRenderTargets===!0,O=m(w)||o;if(D){z.__webglFramebuffer=[];for(let F=0;F<6;F++)if(o&&T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer[F]=[];for(let G=0;G<T.mipmaps.length;G++)z.__webglFramebuffer[F][G]=r.createFramebuffer()}else z.__webglFramebuffer[F]=r.createFramebuffer()}else{if(o&&T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer=[];for(let F=0;F<T.mipmaps.length;F++)z.__webglFramebuffer[F]=r.createFramebuffer()}else z.__webglFramebuffer=r.createFramebuffer();if(q)if(n.drawBuffers){let F=w.texture;for(let G=0,ee=F.length;G<ee;G++){let $=i.get(F[G]);$.__webglTexture===void 0&&($.__webglTexture=r.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&w.samples>0&&K(w)===!1){let F=q?T:[T];z.__webglMultisampledFramebuffer=r.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let G=0;G<F.length;G++){let ee=F[G];z.__webglColorRenderbuffer[G]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,z.__webglColorRenderbuffer[G]);let $=s.convert(ee.format,ee.colorSpace),E=s.convert(ee.type),re=v(ee.internalFormat,$,E,ee.colorSpace,w.isXRRenderTarget===!0),W=k(w);r.renderbufferStorageMultisample(r.RENDERBUFFER,W,re,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+G,r.RENDERBUFFER,z.__webglColorRenderbuffer[G])}r.bindRenderbuffer(r.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=r.createRenderbuffer(),Y(z.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(D){t.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture),V(r.TEXTURE_CUBE_MAP,T,O);for(let F=0;F<6;F++)if(o&&T.mipmaps&&T.mipmaps.length>0)for(let G=0;G<T.mipmaps.length;G++)ie(z.__webglFramebuffer[F][G],w,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+F,G);else ie(z.__webglFramebuffer[F],w,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);y(T,O)&&f(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(q){let F=w.texture;for(let G=0,ee=F.length;G<ee;G++){let $=F[G],E=i.get($);t.bindTexture(r.TEXTURE_2D,E.__webglTexture),V(r.TEXTURE_2D,$,O),ie(z.__webglFramebuffer,w,$,r.COLOR_ATTACHMENT0+G,r.TEXTURE_2D,0),y($,O)&&f(r.TEXTURE_2D)}t.unbindTexture()}else{let F=r.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(o?F=w.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(F,J.__webglTexture),V(F,T,O),o&&T.mipmaps&&T.mipmaps.length>0)for(let G=0;G<T.mipmaps.length;G++)ie(z.__webglFramebuffer[G],w,T,r.COLOR_ATTACHMENT0,F,G);else ie(z.__webglFramebuffer,w,T,r.COLOR_ATTACHMENT0,F,0);y(T,O)&&f(F),t.unbindTexture()}w.depthBuffer&&ne(w)},this.updateRenderTargetMipmap=function(w){let T=m(w)||o,z=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let J=0,D=z.length;J<D;J++){let q=z[J];if(y(q,T)){let O=w.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,F=i.get(q).__webglTexture;t.bindTexture(O,F),f(O),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(w){if(o&&w.samples>0&&K(w)===!1){let T=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],z=w.width,J=w.height,D=r.COLOR_BUFFER_BIT,q=[],O=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,F=i.get(w),G=w.isWebGLMultipleRenderTargets===!0;if(G)for(let ee=0;ee<T.length;ee++)t.bindFramebuffer(r.FRAMEBUFFER,F.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ee,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,F.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ee,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,F.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,F.__webglFramebuffer);for(let ee=0;ee<T.length;ee++){q.push(r.COLOR_ATTACHMENT0+ee),w.depthBuffer&&q.push(O);let $=F.__ignoreDepthValues!==void 0&&F.__ignoreDepthValues;if($===!1&&(w.depthBuffer&&(D|=r.DEPTH_BUFFER_BIT),w.stencilBuffer&&(D|=r.STENCIL_BUFFER_BIT)),G&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,F.__webglColorRenderbuffer[ee]),$===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[O]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[O])),G){let E=i.get(T[ee]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,E,0)}r.blitFramebuffer(0,0,z,J,0,0,z,J,D,r.NEAREST),c&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,q)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),G)for(let ee=0;ee<T.length;ee++){t.bindFramebuffer(r.FRAMEBUFFER,F.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ee,r.RENDERBUFFER,F.__webglColorRenderbuffer[ee]);let $=i.get(T[ee]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,F.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ee,r.TEXTURE_2D,$,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,F.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=K}function ku(r,e,t){let i=t.isWebGL2;return{convert:function(n,s=""){let a,o=it.getTransfer(s);if(n===tn)return r.UNSIGNED_BYTE;if(n===ac)return r.UNSIGNED_SHORT_4_4_4_4;if(n===oc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===1010)return r.BYTE;if(n===1011)return r.SHORT;if(n===bo)return r.UNSIGNED_SHORT;if(n===sc)return r.INT;if(n===Ii)return r.UNSIGNED_INT;if(n===Di)return r.FLOAT;if(n===lr)return i?r.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(n===1021)return r.ALPHA;if(n===si)return r.RGBA;if(n===1024)return r.LUMINANCE;if(n===1025)return r.LUMINANCE_ALPHA;if(n===rn)return r.DEPTH_COMPONENT;if(n===Bn)return r.DEPTH_STENCIL;if(n===Ca)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(n===1028)return r.RED;if(n===lc)return r.RED_INTEGER;if(n===1030)return r.RG;if(n===cc)return r.RG_INTEGER;if(n===hc)return r.RGBA_INTEGER;if(n===ks||n===Ws||n===Xs||n===js)if(o===rt){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(n===ks)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ws)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===js)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(n===ks)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ws)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xs)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===js)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(n===No||n===Oo||n===Fo||n===Bo){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(n===No)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===uc)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(n===zo||n===Ho){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(n===zo)return o===rt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Ho)return o===rt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(n===Go||n===Vo||n===ko||n===Wo||n===Xo||n===jo||n===qo||n===Yo||n===Zo||n===Jo||n===Ko||n===$o||n===Qo||n===el){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(n===Go)return o===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vo)return o===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ko)return o===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wo)return o===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xo)return o===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jo)return o===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qo)return o===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yo)return o===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zo)return o===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jo)return o===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ko)return o===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$o)return o===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qo)return o===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===el)return o===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===qs||n===tl||n===il){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(n===qs)return o===rt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===il)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(n===36283||n===nl||n===rl||n===sl){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(n===qs)return a.COMPRESSED_RED_RGTC1_EXT;if(n===nl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===nn?i?r.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[n]!==void 0?r[n]:null}}}var Wa=class extends Tt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},yt=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wu={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),y=this._getHandJoint(c,_);m!==null&&(y.matrix.fromArray(m.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=m.radius),y.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wu)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new yt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Xa=class extends Fi{constructor(e,t){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null,_=t.getContextAttributes(),m=null,y=null,f=[],v=[],M=new le,A=null,x=new Tt;x.layers.enable(1),x.viewport=new ft;let S=new Tt;S.layers.enable(2),S.viewport=new ft;let L=[x,S],I=new Wa;I.layers.enable(1),I.layers.enable(2);let U=null,B=null;function P(k){let K=v.indexOf(k.inputSource);if(K===-1)return;let fe=f[K];fe!==void 0&&(fe.update(k.inputSource,k.frame,c||a),fe.dispatchEvent({type:k.type,data:k.inputSource}))}function H(){n.removeEventListener("select",P),n.removeEventListener("selectstart",P),n.removeEventListener("selectend",P),n.removeEventListener("squeeze",P),n.removeEventListener("squeezestart",P),n.removeEventListener("squeezeend",P),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",V);for(let k=0;k<f.length;k++){let K=v[k];K!==null&&(v[k]=null,f[k].disconnect(K))}U=null,B=null,e.setRenderTarget(m),p=null,u=null,d=null,n=null,y=null,ne.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}function V(k){for(let K=0;K<k.removed.length;K++){let fe=k.removed[K],w=v.indexOf(fe);w>=0&&(v[w]=null,f[w].disconnect(fe))}for(let K=0;K<k.added.length;K++){let fe=k.added[K],w=v.indexOf(fe);if(w===-1){for(let z=0;z<f.length;z++){if(z>=v.length){v.push(fe),w=z;break}if(v[z]===null){v[z]=fe,w=z;break}}if(w===-1)break}let T=f[w];T&&T.connect(fe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let K=f[k];return K===void 0&&(K=new rr,f[k]=K),K.getTargetRaySpace()},this.getControllerGrip=function(k){let K=f[k];return K===void 0&&(K=new rr,f[k]=K),K.getGripSpace()},this.getHand=function(k){let K=f[k];return K===void 0&&(K=new rr,f[k]=K),K.getHandSpace()},this.setFramebufferScaleFactor=function(k){s=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(k){if(n=k,n!==null){if(m=e.getRenderTarget(),n.addEventListener("select",P),n.addEventListener("selectstart",P),n.addEventListener("selectend",P),n.addEventListener("squeeze",P),n.addEventListener("squeezestart",P),n.addEventListener("squeezeend",P),n.addEventListener("end",H),n.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(M),n.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let K={antialias:n.renderState.layers!==void 0||_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,t,K),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Si(p.framebufferWidth,p.framebufferHeight,{format:si,type:tn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let K=null,fe=null,w=null;_.depth&&(w=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=_.stencil?Bn:rn,fe=_.stencil?nn:Ii);let T={colorFormat:t.RGBA8,depthFormat:w,scaleFactor:s};d=new XRWebGLBinding(n,t),u=d.createProjectionLayer(T),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Si(u.textureWidth,u.textureHeight,{format:si,type:tn,depthTexture:new fs(u.textureWidth,u.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0}),e.properties.get(y).__ignoreDepthValues=u.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),ne.setContext(n),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode};let se=new R,he=new R;function ie(k,K){K===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(K.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(n===null)return;I.near=S.near=x.near=k.near,I.far=S.far=x.far=k.far,U===I.near&&B===I.far||(n.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,B=I.far);let K=k.parent,fe=I.cameras;ie(I,K);for(let w=0;w<fe.length;w++)ie(fe[w],K);fe.length===2?(function(w,T,z){se.setFromMatrixPosition(T.matrixWorld),he.setFromMatrixPosition(z.matrixWorld);let J=se.distanceTo(he),D=T.projectionMatrix.elements,q=z.projectionMatrix.elements,O=D[14]/(D[10]-1),F=D[14]/(D[10]+1),G=(D[9]+1)/D[5],ee=(D[9]-1)/D[5],$=(D[8]-1)/D[0],E=(q[8]+1)/q[0],re=O*$,W=O*E,X=J/(-$+E),ae=X*-$;T.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(ae),w.translateZ(X),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert();let me=O+X,ve=F+X,ye=re-ae,Ie=W+(J-ae),Me=G*F/ve*me,be=ee*F/ve*me;w.projectionMatrix.makePerspective(ye,Ie,Me,be,me,ve),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()})(I,x,S):I.projectionMatrix.copy(x.projectionMatrix),(function(w,T,z){z===null?w.matrix.copy(T.matrixWorld):(w.matrix.copy(z.matrixWorld),w.matrix.invert(),w.matrix.multiply(T.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(T.projectionMatrix),w.projectionMatrixInverse.copy(T.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=2*cr*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)})(k,I,K)},this.getCamera=function(){return I},this.getFoveation=function(){if(u!==null||p!==null)return l},this.setFoveation=function(k){l=k,u!==null&&(u.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)};let Y=null,ne=new gc;ne.setAnimationLoop((function(k,K){if(h=K.getViewerPose(c||a),g=K,h!==null){let fe=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let w=!1;fe.length!==I.cameras.length&&(I.cameras.length=0,w=!0);for(let T=0;T<fe.length;T++){let z=fe[T],J=null;if(p!==null)J=p.getViewport(z);else{let q=d.getViewSubImage(u,z);J=q.viewport,T===0&&(e.setRenderTargetTextures(y,q.colorTexture,u.ignoreDepthValues?void 0:q.depthStencilTexture),e.setRenderTarget(y))}let D=L[T];D===void 0&&(D=new Tt,D.layers.enable(T),D.viewport=new ft,L[T]=D),D.matrix.fromArray(z.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(z.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(J.x,J.y,J.width,J.height),T===0&&(I.matrix.copy(D.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),w===!0&&I.cameras.push(D)}}for(let fe=0;fe<f.length;fe++){let w=v[fe],T=f[fe];w!==null&&T!==void 0&&T.update(w,K,c||a)}Y&&Y(k,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null})),this.setAnimationLoop=function(k){Y=k},this.dispose=function(){}}};function Xu(r,e){function t(n,s){n.matrixAutoUpdate===!0&&n.updateMatrix(),s.value.copy(n.matrix)}function i(n,s){n.opacity.value=s.opacity,s.color&&n.diffuse.value.copy(s.color),s.emissive&&n.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(n.map.value=s.map,t(s.map,n.mapTransform)),s.alphaMap&&(n.alphaMap.value=s.alphaMap,t(s.alphaMap,n.alphaMapTransform)),s.bumpMap&&(n.bumpMap.value=s.bumpMap,t(s.bumpMap,n.bumpMapTransform),n.bumpScale.value=s.bumpScale,s.side===Ot&&(n.bumpScale.value*=-1)),s.normalMap&&(n.normalMap.value=s.normalMap,t(s.normalMap,n.normalMapTransform),n.normalScale.value.copy(s.normalScale),s.side===Ot&&n.normalScale.value.negate()),s.displacementMap&&(n.displacementMap.value=s.displacementMap,t(s.displacementMap,n.displacementMapTransform),n.displacementScale.value=s.displacementScale,n.displacementBias.value=s.displacementBias),s.emissiveMap&&(n.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,n.emissiveMapTransform)),s.specularMap&&(n.specularMap.value=s.specularMap,t(s.specularMap,n.specularMapTransform)),s.alphaTest>0&&(n.alphaTest.value=s.alphaTest);let a=e.get(s).envMap;if(a&&(n.envMap.value=a,n.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=s.reflectivity,n.ior.value=s.ior,n.refractionRatio.value=s.refractionRatio),s.lightMap){n.lightMap.value=s.lightMap;let o=r._useLegacyLights===!0?Math.PI:1;n.lightMapIntensity.value=s.lightMapIntensity*o,t(s.lightMap,n.lightMapTransform)}s.aoMap&&(n.aoMap.value=s.aoMap,n.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,s){s.color.getRGB(n.fogColor.value,fc(r)),s.isFog?(n.fogNear.value=s.near,n.fogFar.value=s.far):s.isFogExp2&&(n.fogDensity.value=s.density)},refreshMaterialUniforms:function(n,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(n,s):s.isMeshToonMaterial?(i(n,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(n,s)):s.isMeshPhongMaterial?(i(n,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(n,s)):s.isMeshStandardMaterial?(i(n,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),e.get(h).envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(n,s),s.isMeshPhysicalMaterial&&(function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ot&&c.clearcoatNormalScale.value.negate())),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(n,s,l)):s.isMeshMatcapMaterial?(i(n,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(n,s)):s.isMeshDepthMaterial?i(n,s):s.isMeshDistanceMaterial?(i(n,s),(function(c,h){let d=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far})(n,s)):s.isMeshNormalMaterial?i(n,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(n,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(n,s)):s.isPointsMaterial?(function(c,h,d,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,s):s.isShadowMaterial?(n.color.value.copy(s.color),n.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function ju(r,e,t,i){let n={},s={},a=[],o=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(d,u,p,g){let _=d.value,m=u+"_"+p;if(g[m]===void 0)return g[m]=typeof _=="number"||typeof _=="boolean"?_:_.clone(),!0;{let y=g[m];if(typeof _=="number"||typeof _=="boolean"){if(y!==_)return g[m]=_,!0}else if(y.equals(_)===!1)return y.copy(_),!0}return!1}function c(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=a.indexOf(u.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(n[u.id]),delete n[u.id],delete s[u.id]}return{bind:function(d,u){let p=u.program;i.uniformBlockBinding(d,p)},update:function(d,u){let p=n[d.id];p===void 0&&((function(m){let y=m.uniforms,f=0,v=16;for(let A=0,x=y.length;A<x;A++){let S=Array.isArray(y[A])?y[A]:[y[A]];for(let L=0,I=S.length;L<I;L++){let U=S[L],B=Array.isArray(U.value)?U.value:[U.value];for(let P=0,H=B.length;P<H;P++){let V=c(B[P]),se=f%v;se!==0&&v-se<V.boundary&&(f+=v-se),U.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=f,f+=V.storage}}}let M=f%v;M>0&&(f+=v-M),m.__size=f,m.__cache={}})(d),p=(function(m){let y=(function(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=y;let f=r.createBuffer(),v=m.__size,M=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,f),r.bufferData(r.UNIFORM_BUFFER,v,M),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,f),f})(d),n[d.id]=p,d.addEventListener("dispose",h));let g=u.program;i.updateUBOMapping(d,g);let _=e.render.frame;s[d.id]!==_&&((function(m){let y=n[m.id],f=m.uniforms,v=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let M=0,A=f.length;M<A;M++){let x=Array.isArray(f[M])?f[M]:[f[M]];for(let S=0,L=x.length;S<L;S++){let I=x[S];if(l(I,M,S,v)===!0){let U=I.__offset,B=Array.isArray(I.value)?I.value:[I.value],P=0;for(let H=0;H<B.length;H++){let V=B[H],se=c(V);typeof V=="number"||typeof V=="boolean"?(I.__data[0]=V,r.bufferSubData(r.UNIFORM_BUFFER,U+P,I.__data)):V.isMatrix3?(I.__data[0]=V.elements[0],I.__data[1]=V.elements[1],I.__data[2]=V.elements[2],I.__data[3]=0,I.__data[4]=V.elements[3],I.__data[5]=V.elements[4],I.__data[6]=V.elements[5],I.__data[7]=0,I.__data[8]=V.elements[6],I.__data[9]=V.elements[7],I.__data[10]=V.elements[8],I.__data[11]=0):(V.toArray(I.__data,P),P+=se.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,U,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(d),s[d.id]=_)},dispose:function(){for(let d in n)r.deleteBuffer(n[d]);a=[],n={},s={}}}}var an=class{constructor(e={}){let{canvas:t=th(),context:i=null,depth:n=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e,u;this.isWebGLRenderer=!0,u=i!==null?i.getContextAttributes().alpha:a;let p=new Uint32Array(4),g=new Int32Array(4),_=null,m=null,y=[],f=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_t,this._useLegacyLights=!1,this.toneMapping=Ui,this.toneMappingExposure=1;let v=this,M=!1,A=0,x=0,S=null,L=-1,I=null,U=new ft,B=new ft,P=null,H=new Re(0),V=0,se=t.width,he=t.height,ie=1,Y=null,ne=null,k=new ft(0,0,se,he),K=new ft(0,0,se,he),fe=!1,w=new Vn,T=!1,z=!1,J=null,D=new Ve,q=new le,O=new R,F={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function G(){return S===null?ie:1}let ee,$,E,re,W,X,ae,me,ve,ye,Ie,Me,be,Oe,$e,Ee,je,Be,hi,ui,Vi,Ft,Et,N,b=i;function Z(C,j){for(let Q=0;Q<C.length;Q++){let oe=C[Q],te=t.getContext(oe,j);if(te!==null)return te}return null}try{let C={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",ue,!1),b===null){let j=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&j.shift(),b=Z(j,C),b===null)throw Z(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&b instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),b.getShaderPrecisionFormat===void 0&&(b.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}function ge(){ee=new Ah(b),$=new Sh(b,ee,e),ee.init($),Ft=new ku(b,ee,$),E=new Gu(b,ee,$),re=new Ph(b),W=new Iu,X=new Vu(b,ee,E,W,$,Ft,re),ae=new Th(v),me=new wh(v),ve=new yh(b,$),Et=new Mh(b,ee,ve,$),ye=new Rh(b,ve,re,Et),Ie=new Uh(b,ye,ve,re),hi=new Dh(b,$,X),Ee=new Eh(W),Me=new Lu(v,ae,me,ee,$,Et,Ee),be=new Xu(v,W),Oe=new Uu,$e=new zu(ee,$),Be=new xh(v,ae,me,E,Ie,u,l),je=new Hu(v,Ie,$),N=new ju(b,re,$,E),ui=new bh(b,ee,re,$),Vi=new Ch(b,ee,re,$),re.programs=Me.programs,v.capabilities=$,v.extensions=ee,v.properties=W,v.renderLists=Oe,v.shadowMap=je,v.state=E,v.info=re}ge();let xe=new Xa(v,b);function Ce(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let C=re.autoReset,j=je.enabled,Q=je.autoUpdate,oe=je.needsUpdate,te=je.type;ge(),re.autoReset=C,je.enabled=j,je.autoUpdate=Q,je.needsUpdate=oe,je.type=te}function ue(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function pe(C){let j=C.target;j.removeEventListener("dispose",pe),(function(Q){(function(oe){let te=W.get(oe).programs;te!==void 0&&(te.forEach((function(_e){Me.releaseProgram(_e)})),oe.isShaderMaterial&&Me.releaseShaderCache(oe))})(Q),W.remove(Q)})(j)}function we(C,j,Q){C.transparent===!0&&C.side===2&&C.forceSinglePass===!1?(C.side=Ot,C.needsUpdate=!0,Se(C,j,Q),C.side=Oi,C.needsUpdate=!0,Se(C,j,Q),C.side=2):Se(C,j,Q)}this.xr=xe,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let C=ee.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ee.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(C){C!==void 0&&(ie=C,this.setSize(se,he,!1))},this.getSize=function(C){return C.set(se,he)},this.setSize=function(C,j,Q=!0){xe.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(se=C,he=j,t.width=Math.floor(C*ie),t.height=Math.floor(j*ie),Q===!0&&(t.style.width=C+"px",t.style.height=j+"px"),this.setViewport(0,0,C,j))},this.getDrawingBufferSize=function(C){return C.set(se*ie,he*ie).floor()},this.setDrawingBufferSize=function(C,j,Q){se=C,he=j,ie=Q,t.width=Math.floor(C*Q),t.height=Math.floor(j*Q),this.setViewport(0,0,C,j)},this.getCurrentViewport=function(C){return C.copy(U)},this.getViewport=function(C){return C.copy(k)},this.setViewport=function(C,j,Q,oe){C.isVector4?k.set(C.x,C.y,C.z,C.w):k.set(C,j,Q,oe),E.viewport(U.copy(k).multiplyScalar(ie).floor())},this.getScissor=function(C){return C.copy(K)},this.setScissor=function(C,j,Q,oe){C.isVector4?K.set(C.x,C.y,C.z,C.w):K.set(C,j,Q,oe),E.scissor(B.copy(K).multiplyScalar(ie).floor())},this.getScissorTest=function(){return fe},this.setScissorTest=function(C){E.setScissorTest(fe=C)},this.setOpaqueSort=function(C){Y=C},this.setTransparentSort=function(C){ne=C},this.getClearColor=function(C){return C.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(C=!0,j=!0,Q=!0){let oe=0;if(C){let te=!1;if(S!==null){let _e=S.texture.format;te=_e===hc||_e===cc||_e===lc}if(te){let _e=S.texture.type,Le=_e===tn||_e===Ii||_e===bo||_e===nn||_e===ac||_e===oc,Ne=Be.getClearColor(),ke=Be.getClearAlpha(),Xe=Ne.r,qe=Ne.g,Ye=Ne.b;Le?(p[0]=Xe,p[1]=qe,p[2]=Ye,p[3]=ke,b.clearBufferuiv(b.COLOR,0,p)):(g[0]=Xe,g[1]=qe,g[2]=Ye,g[3]=ke,b.clearBufferiv(b.COLOR,0,g))}else oe|=b.COLOR_BUFFER_BIT}j&&(oe|=b.DEPTH_BUFFER_BIT),Q&&(oe|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Oe.dispose(),$e.dispose(),W.dispose(),ae.dispose(),me.dispose(),Ie.dispose(),Et.dispose(),N.dispose(),Me.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",et),xe.removeEventListener("sessionend",Ge),J&&(J.dispose(),J=null),Qe.stop()},this.renderBufferDirect=function(C,j,Q,oe,te,_e){j===null&&(j=F);let Le=te.isMesh&&te.matrixWorld.determinant()<0,Ne=(function(gt,Ht,Nt,Ze,Je){Ht.isScene!==!0&&(Ht=F),X.resetTextureUnits();let Zn=Ht.fog,Bs=Ze.isMeshStandardMaterial?Ht.environment:null,Oc=S===null?v.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:bi,xr=(Ze.isMeshStandardMaterial?me:ae).get(Ze.envMap||Bs),Fc=Ze.vertexColors===!0&&!!Nt.attributes.color&&Nt.attributes.color.itemSize===4,Bc=!!Nt.attributes.tangent&&(!!Ze.normalMap||Ze.anisotropy>0),zc=!!Nt.morphAttributes.position,Hc=!!Nt.morphAttributes.normal,Gc=!!Nt.morphAttributes.color,Po=Ui;Ze.toneMapped&&(S!==null&&S.isXRRenderTarget!==!0||(Po=v.toneMapping));let Lo=Nt.morphAttributes.position||Nt.morphAttributes.normal||Nt.morphAttributes.color,Vc=Lo!==void 0?Lo.length:0,Ke=W.get(Ze),kc=m.state.lights;if(T===!0&&(z===!0||gt!==I)){let Gt=gt===I&&Ze.id===L;Ee.setState(Ze,gt,Gt)}let Yt=!1;Ze.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==kc.state.version||Ke.outputColorSpace!==Oc||Je.isBatchedMesh&&Ke.batching===!1?Yt=!0:Je.isBatchedMesh||Ke.batching!==!0?Je.isInstancedMesh&&Ke.instancing===!1?Yt=!0:Je.isInstancedMesh||Ke.instancing!==!0?Je.isSkinnedMesh&&Ke.skinning===!1?Yt=!0:Je.isSkinnedMesh||Ke.skinning!==!0?Je.isInstancedMesh&&Ke.instancingColor===!0&&Je.instanceColor===null||Je.isInstancedMesh&&Ke.instancingColor===!1&&Je.instanceColor!==null||Ke.envMap!==xr||Ze.fog===!0&&Ke.fog!==Zn?Yt=!0:Ke.numClippingPlanes===void 0||Ke.numClippingPlanes===Ee.numPlanes&&Ke.numIntersection===Ee.numIntersection?(Ke.vertexAlphas!==Fc||Ke.vertexTangents!==Bc||Ke.morphTargets!==zc||Ke.morphNormals!==Hc||Ke.morphColors!==Gc||Ke.toneMapping!==Po||$.isWebGL2===!0&&Ke.morphTargetsCount!==Vc)&&(Yt=!0):Yt=!0:Yt=!0:Yt=!0:Yt=!0:(Yt=!0,Ke.__version=Ze.version);let Wi=Ke.currentProgram;Yt===!0&&(Wi=Se(Ze,Ht,Je));let Io=!1,Jn=!1,zs=!1,wt=Wi.getUniforms(),Xi=Ke.uniforms;if(E.useProgram(Wi.program)&&(Io=!0,Jn=!0,zs=!0),Ze.id!==L&&(L=Ze.id,Jn=!0),Io||I!==gt){wt.setValue(b,"projectionMatrix",gt.projectionMatrix),wt.setValue(b,"viewMatrix",gt.matrixWorldInverse);let Gt=wt.map.cameraPosition;Gt!==void 0&&Gt.setValue(b,O.setFromMatrixPosition(gt.matrixWorld)),$.logarithmicDepthBuffer&&wt.setValue(b,"logDepthBufFC",2/(Math.log(gt.far+1)/Math.LN2)),(Ze.isMeshPhongMaterial||Ze.isMeshToonMaterial||Ze.isMeshLambertMaterial||Ze.isMeshBasicMaterial||Ze.isMeshStandardMaterial||Ze.isShaderMaterial)&&wt.setValue(b,"isOrthographic",gt.isOrthographicCamera===!0),I!==gt&&(I=gt,Jn=!0,zs=!0)}if(Je.isSkinnedMesh){wt.setOptional(b,Je,"bindMatrix"),wt.setOptional(b,Je,"bindMatrixInverse");let Gt=Je.skeleton;Gt&&($.floatVertexTextures?(Gt.boneTexture===null&&Gt.computeBoneTexture(),wt.setValue(b,"boneTexture",Gt.boneTexture,X)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Je.isBatchedMesh&&(wt.setOptional(b,Je,"batchingTexture"),wt.setValue(b,"batchingTexture",Je._matricesTexture,X));let Hs=Nt.morphAttributes;(Hs.position!==void 0||Hs.normal!==void 0||Hs.color!==void 0&&$.isWebGL2===!0)&&hi.update(Je,Nt,Wi),(Jn||Ke.receiveShadow!==Je.receiveShadow)&&(Ke.receiveShadow=Je.receiveShadow,wt.setValue(b,"receiveShadow",Je.receiveShadow)),Ze.isMeshGouraudMaterial&&Ze.envMap!==null&&(Xi.envMap.value=xr,Xi.flipEnvMap.value=xr.isCubeTexture&&xr.isRenderTargetTexture===!1?-1:1),Jn&&(wt.setValue(b,"toneMappingExposure",v.toneMappingExposure),Ke.needsLights&&(Zt=zs,(ni=Xi).ambientLightColor.needsUpdate=Zt,ni.lightProbe.needsUpdate=Zt,ni.directionalLights.needsUpdate=Zt,ni.directionalLightShadows.needsUpdate=Zt,ni.pointLights.needsUpdate=Zt,ni.pointLightShadows.needsUpdate=Zt,ni.spotLights.needsUpdate=Zt,ni.spotLightShadows.needsUpdate=Zt,ni.rectAreaLights.needsUpdate=Zt,ni.hemisphereLights.needsUpdate=Zt),Zn&&Ze.fog===!0&&be.refreshFogUniforms(Xi,Zn),be.refreshMaterialUniforms(Xi,Ze,ie,he,J),Nn.upload(b,Te(Ke),Xi,X));var ni,Zt;if(Ze.isShaderMaterial&&Ze.uniformsNeedUpdate===!0&&(Nn.upload(b,Te(Ke),Xi,X),Ze.uniformsNeedUpdate=!1),Ze.isSpriteMaterial&&wt.setValue(b,"center",Je.center),wt.setValue(b,"modelViewMatrix",Je.modelViewMatrix),wt.setValue(b,"normalMatrix",Je.normalMatrix),wt.setValue(b,"modelMatrix",Je.matrixWorld),Ze.isShaderMaterial||Ze.isRawShaderMaterial){let Gt=Ze.uniformsGroups;for(let Gs=0,Wc=Gt.length;Gs<Wc;Gs++)if($.isWebGL2){let Do=Gt[Gs];N.update(Do,Wi),N.bind(Do,Wi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Wi})(C,j,Q,oe,te);E.setMaterial(oe,Le);let ke=Q.index,Xe=1;if(oe.wireframe===!0){if(ke=ye.getWireframeAttribute(Q),ke===void 0)return;Xe=2}let qe=Q.drawRange,Ye=Q.attributes.position,at=qe.start*Xe,qt=(qe.start+qe.count)*Xe;_e!==null&&(at=Math.max(at,_e.start*Xe),qt=Math.min(qt,(_e.start+_e.count)*Xe)),ke!==null?(at=Math.max(at,0),qt=Math.min(qt,ke.count)):Ye!=null&&(at=Math.max(at,0),qt=Math.min(qt,Ye.count));let pi=qt-at;if(pi<0||pi===1/0)return;let ki;Et.setup(te,oe,Ne,Q,ke);let ot=ui;if(ke!==null&&(ki=ve.get(ke),ot=Vi,ot.setIndex(ki)),te.isMesh)oe.wireframe===!0?(E.setLineWidth(oe.wireframeLinewidth*G()),ot.setMode(b.LINES)):ot.setMode(b.TRIANGLES);else if(te.isLine){let gt=oe.linewidth;gt===void 0&&(gt=1),E.setLineWidth(gt*G()),te.isLineSegments?ot.setMode(b.LINES):te.isLineLoop?ot.setMode(b.LINE_LOOP):ot.setMode(b.LINE_STRIP)}else te.isPoints?ot.setMode(b.POINTS):te.isSprite&&ot.setMode(b.TRIANGLES);if(te.isBatchedMesh)ot.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else if(te.isInstancedMesh)ot.renderInstances(at,pi,te.count);else if(Q.isInstancedBufferGeometry){let gt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ht=Math.min(Q.instanceCount,gt);ot.renderInstances(at,pi,Ht)}else ot.render(at,pi)},this.compile=function(C,j,Q=null){Q===null&&(Q=C),m=$e.get(Q),m.init(),f.push(m),Q.traverseVisible((function(te){te.isLight&&te.layers.test(j.layers)&&(m.pushLight(te),te.castShadow&&m.pushShadow(te))})),C!==Q&&C.traverseVisible((function(te){te.isLight&&te.layers.test(j.layers)&&(m.pushLight(te),te.castShadow&&m.pushShadow(te))})),m.setupLights(v._useLegacyLights);let oe=new Set;return C.traverse((function(te){let _e=te.material;if(_e)if(Array.isArray(_e))for(let Le=0;Le<_e.length;Le++){let Ne=_e[Le];we(Ne,Q,te),oe.add(Ne)}else we(_e,Q,te),oe.add(_e)})),f.pop(),m=null,oe},this.compileAsync=function(C,j,Q=null){let oe=this.compile(C,j,Q);return new Promise((te=>{function _e(){oe.forEach((function(Le){W.get(Le).currentProgram.isReady()&&oe.delete(Le)})),oe.size!==0?setTimeout(_e,10):te(C)}ee.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)}))};let Ae=null;function et(){Qe.stop()}function Ge(){Qe.start()}let Qe=new gc;function tt(C,j,Q,oe){if(C.visible===!1)return;if(C.layers.test(j.layers)){if(C.isGroup)Q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(j);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||w.intersectsSprite(C)){oe&&O.setFromMatrixPosition(C.matrixWorld).applyMatrix4(D);let _e=Ie.update(C),Le=C.material;Le.visible&&_.push(C,_e,Le,Q,O.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||w.intersectsObject(C))){let _e=Ie.update(C),Le=C.material;if(oe&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),O.copy(C.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),O.copy(_e.boundingSphere.center)),O.applyMatrix4(C.matrixWorld).applyMatrix4(D)),Array.isArray(Le)){let Ne=_e.groups;for(let ke=0,Xe=Ne.length;ke<Xe;ke++){let qe=Ne[ke],Ye=Le[qe.materialIndex];Ye&&Ye.visible&&_.push(C,_e,Ye,Q,O.z,qe)}}else Le.visible&&_.push(C,_e,Le,Q,O.z,null)}}let te=C.children;for(let _e=0,Le=te.length;_e<Le;_e++)tt(te[_e],j,Q,oe)}function Pe(C,j,Q,oe){let te=C.opaque,_e=C.transmissive,Le=C.transparent;m.setupLightsView(Q),T===!0&&Ee.setGlobalState(v.clippingPlanes,Q),_e.length>0&&(function(Ne,ke,Xe,qe){if((Xe.isScene===!0?Xe.overrideMaterial:null)!==null)return;let at=$.isWebGL2;J===null&&(J=new Si(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")?lr:tn,minFilter:Jr,samples:at?4:0})),v.getDrawingBufferSize(q),at?J.setSize(q.x,q.y):J.setSize(ns(q.x),ns(q.y));let qt=v.getRenderTarget();v.setRenderTarget(J),v.getClearColor(H),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear();let pi=v.toneMapping;v.toneMapping=Ui,Fe(Ne,Xe,qe),X.updateMultisampleRenderTarget(J),X.updateRenderTargetMipmap(J);let ki=!1;for(let ot=0,gt=ke.length;ot<gt;ot++){let Ht=ke[ot],Nt=Ht.object,Ze=Ht.geometry,Je=Ht.material,Zn=Ht.group;if(Je.side===2&&Nt.layers.test(qe.layers)){let Bs=Je.side;Je.side=Ot,Je.needsUpdate=!0,ze(Nt,Xe,qe,Ze,Je,Zn),Je.side=Bs,Je.needsUpdate=!0,ki=!0}}ki===!0&&(X.updateMultisampleRenderTarget(J),X.updateRenderTargetMipmap(J)),v.setRenderTarget(qt),v.setClearColor(H,V),v.toneMapping=pi})(te,_e,j,Q),oe&&E.viewport(U.copy(oe)),te.length>0&&Fe(te,j,Q),_e.length>0&&Fe(_e,j,Q),Le.length>0&&Fe(Le,j,Q),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function Fe(C,j,Q){let oe=j.isScene===!0?j.overrideMaterial:null;for(let te=0,_e=C.length;te<_e;te++){let Le=C[te],Ne=Le.object,ke=Le.geometry,Xe=oe===null?Le.material:oe,qe=Le.group;Ne.layers.test(Q.layers)&&ze(Ne,j,Q,ke,Xe,qe)}}function ze(C,j,Q,oe,te,_e){C.onBeforeRender(v,j,Q,oe,te,_e),C.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),te.onBeforeRender(v,j,Q,oe,C,_e),te.transparent===!0&&te.side===2&&te.forceSinglePass===!1?(te.side=Ot,te.needsUpdate=!0,v.renderBufferDirect(Q,j,oe,te,C,_e),te.side=Oi,te.needsUpdate=!0,v.renderBufferDirect(Q,j,oe,te,C,_e),te.side=2):v.renderBufferDirect(Q,j,oe,te,C,_e),C.onAfterRender(v,j,Q,oe,te,_e)}function Se(C,j,Q){j.isScene!==!0&&(j=F);let oe=W.get(C),te=m.state.lights,_e=m.state.shadowsArray,Le=te.state.version,Ne=Me.getParameters(C,te.state,_e,j,Q),ke=Me.getProgramCacheKey(Ne),Xe=oe.programs;oe.environment=C.isMeshStandardMaterial?j.environment:null,oe.fog=j.fog,oe.envMap=(C.isMeshStandardMaterial?me:ae).get(C.envMap||oe.environment),Xe===void 0&&(C.addEventListener("dispose",pe),Xe=new Map,oe.programs=Xe);let qe=Xe.get(ke);if(qe!==void 0){if(oe.currentProgram===qe&&oe.lightsStateVersion===Le)return di(C,Ne),qe}else Ne.uniforms=Me.getUniforms(C),C.onBuild(Q,Ne,v),C.onBeforeCompile(Ne,v),qe=Me.acquireProgram(Ne,ke),Xe.set(ke,qe),oe.uniforms=Ne.uniforms;let Ye=oe.uniforms;return(C.isShaderMaterial||C.isRawShaderMaterial)&&C.clipping!==!0||(Ye.clippingPlanes=Ee.uniform),di(C,Ne),oe.needsLights=(function(at){return at.isMeshLambertMaterial||at.isMeshToonMaterial||at.isMeshPhongMaterial||at.isMeshStandardMaterial||at.isShadowMaterial||at.isShaderMaterial&&at.lights===!0})(C),oe.lightsStateVersion=Le,oe.needsLights&&(Ye.ambientLightColor.value=te.state.ambient,Ye.lightProbe.value=te.state.probe,Ye.directionalLights.value=te.state.directional,Ye.directionalLightShadows.value=te.state.directionalShadow,Ye.spotLights.value=te.state.spot,Ye.spotLightShadows.value=te.state.spotShadow,Ye.rectAreaLights.value=te.state.rectArea,Ye.ltc_1.value=te.state.rectAreaLTC1,Ye.ltc_2.value=te.state.rectAreaLTC2,Ye.pointLights.value=te.state.point,Ye.pointLightShadows.value=te.state.pointShadow,Ye.hemisphereLights.value=te.state.hemi,Ye.directionalShadowMap.value=te.state.directionalShadowMap,Ye.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Ye.spotShadowMap.value=te.state.spotShadowMap,Ye.spotLightMatrix.value=te.state.spotLightMatrix,Ye.spotLightMap.value=te.state.spotLightMap,Ye.pointShadowMap.value=te.state.pointShadowMap,Ye.pointShadowMatrix.value=te.state.pointShadowMatrix),oe.currentProgram=qe,oe.uniformsList=null,qe}function Te(C){if(C.uniformsList===null){let j=C.currentProgram.getUniforms();C.uniformsList=Nn.seqWithValue(j.seq,C.uniforms)}return C.uniformsList}function di(C,j){let Q=W.get(C);Q.outputColorSpace=j.outputColorSpace,Q.batching=j.batching,Q.instancing=j.instancing,Q.instancingColor=j.instancingColor,Q.skinning=j.skinning,Q.morphTargets=j.morphTargets,Q.morphNormals=j.morphNormals,Q.morphColors=j.morphColors,Q.morphTargetsCount=j.morphTargetsCount,Q.numClippingPlanes=j.numClippingPlanes,Q.numIntersection=j.numClipIntersection,Q.vertexAlphas=j.vertexAlphas,Q.vertexTangents=j.vertexTangents,Q.toneMapping=j.toneMapping}Qe.setAnimationLoop((function(C){Ae&&Ae(C)})),typeof self<"u"&&Qe.setContext(self),this.setAnimationLoop=function(C){Ae=C,xe.setAnimationLoop(C),C===null?Qe.stop():Qe.start()},xe.addEventListener("sessionstart",et),xe.addEventListener("sessionend",Ge),this.render=function(C,j){if(j!==void 0&&j.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(M===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(j),j=xe.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,j,S),m=$e.get(C,f.length),m.init(),f.push(m),D.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),w.setFromProjectionMatrix(D),z=this.localClippingEnabled,T=Ee.init(this.clippingPlanes,z),_=Oe.get(C,y.length),_.init(),y.push(_),tt(C,j,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(Y,ne),this.info.render.frame++,T===!0&&Ee.beginShadows();let Q=m.state.shadowsArray;if(je.render(Q,C,j),T===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset(),Be.render(_,C),m.setupLights(v._useLegacyLights),j.isArrayCamera){let oe=j.cameras;for(let te=0,_e=oe.length;te<_e;te++){let Le=oe[te];Pe(_,C,Le,Le.viewport)}}else Pe(_,C,j);S!==null&&(X.updateMultisampleRenderTarget(S),X.updateRenderTargetMipmap(S)),C.isScene===!0&&C.onAfterRender(v,C,j),Et.resetDefaultState(),L=-1,I=null,f.pop(),m=f.length>0?f[f.length-1]:null,y.pop(),_=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(C,j,Q){W.get(C.texture).__webglTexture=j,W.get(C.depthTexture).__webglTexture=Q;let oe=W.get(C);oe.__hasExternalTextures=!0,oe.__hasExternalTextures&&(oe.__autoAllocateDepthBuffer=Q===void 0,oe.__autoAllocateDepthBuffer||ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,j){let Q=W.get(C);Q.__webglFramebuffer=j,Q.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(C,j=0,Q=0){S=C,A=j,x=Q;let oe=!0,te=null,_e=!1,Le=!1;if(C){let Ne=W.get(C);Ne.__useDefaultFramebuffer!==void 0?(E.bindFramebuffer(b.FRAMEBUFFER,null),oe=!1):Ne.__webglFramebuffer===void 0?X.setupRenderTarget(C):Ne.__hasExternalTextures&&X.rebindTextures(C,W.get(C.texture).__webglTexture,W.get(C.depthTexture).__webglTexture);let ke=C.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Le=!0);let Xe=W.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(te=Array.isArray(Xe[j])?Xe[j][Q]:Xe[j],_e=!0):te=$.isWebGL2&&C.samples>0&&X.useMultisampledRTT(C)===!1?W.get(C).__webglMultisampledFramebuffer:Array.isArray(Xe)?Xe[Q]:Xe,U.copy(C.viewport),B.copy(C.scissor),P=C.scissorTest}else U.copy(k).multiplyScalar(ie).floor(),B.copy(K).multiplyScalar(ie).floor(),P=fe;if(E.bindFramebuffer(b.FRAMEBUFFER,te)&&$.drawBuffers&&oe&&E.drawBuffers(C,te),E.viewport(U),E.scissor(B),E.setScissorTest(P),_e){let Ne=W.get(C.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ne.__webglTexture,Q)}else if(Le){let Ne=W.get(C.texture),ke=j||0;b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,Ne.__webglTexture,Q||0,ke)}L=-1},this.readRenderTargetPixels=function(C,j,Q,oe,te,_e,Le){if(!C||!C.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=W.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Le!==void 0&&(Ne=Ne[Le]),Ne){E.bindFramebuffer(b.FRAMEBUFFER,Ne);try{let ke=C.texture,Xe=ke.format,qe=ke.type;if(Xe!==si&&Ft.convert(Xe)!==b.getParameter(b.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Ye=qe===lr&&(ee.has("EXT_color_buffer_half_float")||$.isWebGL2&&ee.has("EXT_color_buffer_float"));if(!(qe===tn||Ft.convert(qe)===b.getParameter(b.IMPLEMENTATION_COLOR_READ_TYPE)||qe===Di&&($.isWebGL2||ee.has("OES_texture_float")||ee.has("WEBGL_color_buffer_float"))||Ye))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");j>=0&&j<=C.width-oe&&Q>=0&&Q<=C.height-te&&b.readPixels(j,Q,oe,te,Ft.convert(Xe),Ft.convert(qe),_e)}finally{let ke=S!==null?W.get(S).__webglFramebuffer:null;E.bindFramebuffer(b.FRAMEBUFFER,ke)}}},this.copyFramebufferToTexture=function(C,j,Q=0){let oe=Math.pow(2,-Q),te=Math.floor(j.image.width*oe),_e=Math.floor(j.image.height*oe);X.setTexture2D(j,0),b.copyTexSubImage2D(b.TEXTURE_2D,Q,0,0,C.x,C.y,te,_e),E.unbindTexture()},this.copyTextureToTexture=function(C,j,Q,oe=0){let te=j.image.width,_e=j.image.height,Le=Ft.convert(Q.format),Ne=Ft.convert(Q.type);X.setTexture2D(Q,0),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,Q.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,Q.unpackAlignment),j.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,oe,C.x,C.y,te,_e,Le,Ne,j.image.data):j.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,oe,C.x,C.y,j.mipmaps[0].width,j.mipmaps[0].height,Le,j.mipmaps[0].data):b.texSubImage2D(b.TEXTURE_2D,oe,C.x,C.y,Le,Ne,j.image),oe===0&&Q.generateMipmaps&&b.generateMipmap(b.TEXTURE_2D),E.unbindTexture()},this.copyTextureToTexture3D=function(C,j,Q,oe,te=0){if(v.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let _e=C.max.x-C.min.x+1,Le=C.max.y-C.min.y+1,Ne=C.max.z-C.min.z+1,ke=Ft.convert(oe.format),Xe=Ft.convert(oe.type),qe;if(oe.isData3DTexture)X.setTexture3D(oe,0),qe=b.TEXTURE_3D;else{if(!oe.isDataArrayTexture&&!oe.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");X.setTexture2DArray(oe,0),qe=b.TEXTURE_2D_ARRAY}b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,oe.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,oe.unpackAlignment);let Ye=b.getParameter(b.UNPACK_ROW_LENGTH),at=b.getParameter(b.UNPACK_IMAGE_HEIGHT),qt=b.getParameter(b.UNPACK_SKIP_PIXELS),pi=b.getParameter(b.UNPACK_SKIP_ROWS),ki=b.getParameter(b.UNPACK_SKIP_IMAGES),ot=Q.isCompressedTexture?Q.mipmaps[te]:Q.image;b.pixelStorei(b.UNPACK_ROW_LENGTH,ot.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,ot.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,C.min.x),b.pixelStorei(b.UNPACK_SKIP_ROWS,C.min.y),b.pixelStorei(b.UNPACK_SKIP_IMAGES,C.min.z),Q.isDataTexture||Q.isData3DTexture?b.texSubImage3D(qe,te,j.x,j.y,j.z,_e,Le,Ne,ke,Xe,ot.data):Q.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),b.compressedTexSubImage3D(qe,te,j.x,j.y,j.z,_e,Le,Ne,ke,ot.data)):b.texSubImage3D(qe,te,j.x,j.y,j.z,_e,Le,Ne,ke,Xe,ot),b.pixelStorei(b.UNPACK_ROW_LENGTH,Ye),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,at),b.pixelStorei(b.UNPACK_SKIP_PIXELS,qt),b.pixelStorei(b.UNPACK_SKIP_ROWS,pi),b.pixelStorei(b.UNPACK_SKIP_IMAGES,ki),te===0&&oe.generateMipmaps&&b.generateMipmap(qe),E.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?X.setTextureCube(C,0):C.isData3DTexture?X.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?X.setTexture2DArray(C,0):X.setTexture2D(C,0),E.unbindTexture()},this.resetState=function(){A=0,x=0,S=null,E.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===So?"display-p3":"srgb",t.unpackColorSpace=it.workingColorSpace===Ps?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===_t?sn:dc}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===sn?_t:bi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},ja=class extends an{};ja.prototype.isWebGL1Renderer=!0;var gs=class r{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Re(e),this.near=t,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},kn=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var yd=new R;var xd=new R,Md=new R,bd=new R,Sd=new le,Ed=new le,Td=new Ve,wd=new R,Ad=new R,Rd=new R,Cd=new le,Pd=new le,Ld=new le;var Id=new R,Dd=new R;var Ud=new R,Nd=new ft,Od=new ft,Fd=new R,Bd=new Ve,zd=new R,Hd=new ci,Gd=new Ve,Vd=new Hn;var kd=new Ve,Wd=new Ve;var Xd=new Ve,jd=new Ve;var qd=new li,Yd=new Ve,Zd=new ce,Jd=new ci;var qa=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let i=this.pool,n=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1});let s=i[this.index];n.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t}reset(){this.list.length=0,this.index=0}};var Kd=new Ve,$d=new Ve,Qd=new Ve,ep=new Ve,tp=new Vn,ip=new li,np=new ci,rp=new R,sp=new qa,ap=new ce;var op=new R,lp=new R,cp=new Ve,hp=new Hn,up=new ci;var dp=new R,pp=new R;var mp=new Ve,fp=new Hn,gp=new ci,_p=new R;var Wt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,s=i.length,a;a=t||e*i[s-1];let o,l=0,c=s-1;for(;l<=c;)if(n=Math.floor(l+(c-l)/2),o=i[n]-a,o<0)l=n+1;else{if(!(o>0)){c=n;break}c=n-1}if(n=c,i[n]===a)return n/(s-1);let h=i[n];return(n+(a-h)/(i[n+1]-h))/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),l=t||(a.isVector2?new le:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new R,n=[],s=[],a=[],o=new R,l=new Ve;for(let p=0;p<=e;p++){let g=p/e;n[p]=this.getTangentAt(g,new R)}s[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),d=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(vt(n[p-1].dot(n[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(n[p],s[p])}if(t===!0){let p=Math.acos(vt(s[0].dot(s[e]),-1,1));p/=e,n[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(n[g],p*g)),a[g].crossVectors(n[g],s[g])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ur=class extends Wt{constructor(e=0,t=0,i=1,n=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new le,n=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(s=a?0:n),this.aClockwise!==!0||a||(s===n?s=-n:s-=n);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ya=class extends ur{constructor(e,t,i,n,s,a){super(e,t,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function To(){let r=0,e=0,t=0,i=0;function n(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){n(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,n(a,o,u,p)},calc:function(s){let a=s*s;return r+e*s+t*a+i*(a*s)}}}var kr=new R,_a=new To,va=new To,ya=new To,on=class extends Wt{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new R){let i=t,n=this.points,s=n.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=n[(c-1)%s]:(kr.subVectors(n[0],n[1]).add(n[0]),o=kr);let d=n[c%s],u=n[(c+1)%s];if(this.closed||c+2<s?l=n[(c+2)%s]:(kr.subVectors(n[s-1],n[s-2]).add(n[s-1]),l=kr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(d),p),_=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(l),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),_a.initNonuniformCatmullRom(o.x,d.x,u.x,l.x,g,_,m),va.initNonuniformCatmullRom(o.y,d.y,u.y,l.y,g,_,m),ya.initNonuniformCatmullRom(o.z,d.z,u.z,l.z,g,_,m)}else this.curveType==="catmullrom"&&(_a.initCatmullRom(o.x,d.x,u.x,l.x,this.tension),va.initCatmullRom(o.y,d.y,u.y,l.y,this.tension),ya.initCatmullRom(o.z,d.z,u.z,l.z,this.tension));return i.set(_a.calc(h),va.calc(h),ya.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zl(r,e,t,i,n){let s=.5*(i-e),a=.5*(n-t),o=r*r;return(2*t-2*i+s+a)*(r*o)+(-3*t+3*i-2*s-a)*o+s*r+t}function sr(r,e,t,i){return(function(n,s){let a=1-n;return a*a*s})(r,e)+(function(n,s){return 2*(1-n)*n*s})(r,t)+(function(n,s){return n*n*s})(r,i)}function ar(r,e,t,i,n){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,i)+(function(s,a){return s*s*s*a})(r,n)}var _s=class extends Wt{constructor(e=new le,t=new le,i=new le,n=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new le){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(ar(e,n.x,s.x,a.x,o.x),ar(e,n.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Za=class extends Wt{constructor(e=new R,t=new R,i=new R,n=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new R){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(ar(e,n.x,s.x,a.x,o.x),ar(e,n.y,s.y,a.y,o.y),ar(e,n.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vs=class extends Wt{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends Wt{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ys=class extends Wt{constructor(e=new le,t=new le,i=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new le){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(sr(e,n.x,s.x,a.x),sr(e,n.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xs=class extends Wt{constructor(e=new R,t=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new R){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(sr(e,n.x,s.x,a.x),sr(e,n.y,s.y,a.y),sr(e,n.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ms=class extends Wt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let i=t,n=this.points,s=(n.length-1)*e,a=Math.floor(s),o=s-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],d=n[a>n.length-3?n.length-1:a+2];return i.set(Zl(o,l.x,c.x,h.x,d.x),Zl(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new le().fromArray(n))}return this}},bs=Object.freeze({__proto__:null,ArcCurve:Ya,CatmullRomCurve3:on,CubicBezierCurve:_s,CubicBezierCurve3:Za,EllipseCurve:ur,LineCurve:vs,LineCurve3:Ja,QuadraticBezierCurve:ys,QuadraticBezierCurve3:xs,SplineCurve:Ms}),Ka=class extends Wt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bs[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let a=n[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,s=this.curves;n<s.length;n++){let a=s[n],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new bs[n.type]().fromJSON(n))}return this}},dr=class extends Ka{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new vs(this.currentPoint.clone(),new le(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let s=new ys(this.currentPoint.clone(),new le(e,t),new le(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,s,a){let o=new _s(this.currentPoint.clone(),new le(e,t),new le(i,n),new le(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ms(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,s,a),this}absarc(e,t,i,n,s,a){return this.absellipse(e,t,i,i,n,s,a),this}ellipse(e,t,i,n,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,s,a,o,l),this}absellipse(e,t,i,n,s,a,o,l){let c=new ur(e,t,i,n,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ss=class r extends ct{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=vt(n,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,d=new R,u=new le,p=new R,g=new R,_=new R,m=0,y=0;for(let f=0;f<=e.length-1;f++)switch(f){case 0:m=e[f+1].x-e[f].x,y=e[f+1].y-e[f].y,p.x=1*y,p.y=-m,p.z=0*y,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[f+1].x-e[f].x,y=e[f+1].y-e[f].y,p.x=1*y,p.y=-m,p.z=0*y,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let f=0;f<=t;f++){let v=i+f*h*n,M=Math.sin(v),A=Math.cos(v);for(let x=0;x<=e.length-1;x++){d.x=e[x].x*M,d.y=e[x].y,d.z=e[x].x*A,a.push(d.x,d.y,d.z),u.x=f/t,u.y=x/(e.length-1),o.push(u.x,u.y);let S=l[3*x+0]*M,L=l[3*x+1],I=l[3*x+0]*A;c.push(S,L,I)}}for(let f=0;f<t;f++)for(let v=0;v<e.length-1;v++){let M=v+f*e.length,A=M,x=M+e.length,S=M+e.length+1,L=M+1;s.push(A,x,L),s.push(S,L,x)}this.setIndex(s),this.setAttribute("position",new De(a,3)),this.setAttribute("uv",new De(o,2)),this.setAttribute("normal",new De(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},$a=class r extends Ss{constructor(e=1,t=1,i=4,n=8){let s=new dr;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},wi=class r extends ct{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new R,h=new le;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*n;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(o,3)),this.setAttribute("uv",new De(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ht=class r extends ct{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],d=[],u=[],p=[],g=0,_=[],m=i/2,y=0;function f(v){let M=g,A=new le,x=new R,S=0,L=v===!0?e:t,I=v===!0?1:-1;for(let B=1;B<=n;B++)d.push(0,m*I,0),u.push(0,I,0),p.push(.5,.5),g++;let U=g;for(let B=0;B<=n;B++){let P=B/n*l+o,H=Math.cos(P),V=Math.sin(P);x.x=L*V,x.y=m*I,x.z=L*H,d.push(x.x,x.y,x.z),u.push(0,I,0),A.x=.5*H+.5,A.y=.5*V*I+.5,p.push(A.x,A.y),g++}for(let B=0;B<n;B++){let P=M+B,H=U+B;v===!0?h.push(H,H+1,P):h.push(H+1,H,P),S+=3}c.addGroup(y,S,v===!0?1:2),y+=S}(function(){let v=new R,M=new R,A=0,x=(t-e)/i;for(let S=0;S<=s;S++){let L=[],I=S/s,U=I*(t-e)+e;for(let B=0;B<=n;B++){let P=B/n,H=P*l+o,V=Math.sin(H),se=Math.cos(H);M.x=U*V,M.y=-I*i+m,M.z=U*se,d.push(M.x,M.y,M.z),v.set(V,x,se).normalize(),u.push(v.x,v.y,v.z),p.push(P,1-I),L.push(g++)}_.push(L)}for(let S=0;S<n;S++)for(let L=0;L<s;L++){let I=_[L][S],U=_[L+1][S],B=_[L+1][S+1],P=_[L][S+1];h.push(I,U,P),h.push(U,B,P),A+=6}c.addGroup(y,A,0),y+=A})(),a===!1&&(e>0&&f(!0),t>0&&f(!1)),this.setIndex(h),this.setAttribute("position",new De(d,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xt=class r extends ht{constructor(e=1,t=1,i=32,n=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ln=class r extends ct{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let s=[],a=[];function o(u,p,g,_){let m=_+1,y=[];for(let f=0;f<=m;f++){y[f]=[];let v=u.clone().lerp(g,f/m),M=p.clone().lerp(g,f/m),A=m-f;for(let x=0;x<=A;x++)y[f][x]=x===0&&f===m?v:v.clone().lerp(M,x/A)}for(let f=0;f<m;f++)for(let v=0;v<2*(m-f)-1;v++){let M=Math.floor(v/2);v%2==0?(l(y[f][M+1]),l(y[f+1][M]),l(y[f][M])):(l(y[f][M+1]),l(y[f+1][M+1]),l(y[f+1][M]))}}function l(u){s.push(u.x,u.y,u.z)}function c(u,p){let g=3*u;p.x=e[g+0],p.y=e[g+1],p.z=e[g+2]}function h(u,p,g,_){_<0&&u.x===1&&(a[p]=u.x-1),g.x===0&&g.z===0&&(a[p]=_/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let p=new R,g=new R,_=new R;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],g),c(t[m+2],_),o(p,g,_,u)})(n),(function(u){let p=new R;for(let g=0;g<s.length;g+=3)p.x=s[g+0],p.y=s[g+1],p.z=s[g+2],p.normalize().multiplyScalar(u),s[g+0]=p.x,s[g+1]=p.y,s[g+2]=p.z})(i),(function(){let u=new R;for(let g=0;g<s.length;g+=3){u.x=s[g+0],u.y=s[g+1],u.z=s[g+2];let _=d(u)/2/Math.PI+.5,m=(p=u,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(_,1-m)}var p;(function(){let g=new R,_=new R,m=new R,y=new R,f=new le,v=new le,M=new le;for(let A=0,x=0;A<s.length;A+=9,x+=6){g.set(s[A+0],s[A+1],s[A+2]),_.set(s[A+3],s[A+4],s[A+5]),m.set(s[A+6],s[A+7],s[A+8]),f.set(a[x+0],a[x+1]),v.set(a[x+2],a[x+3]),M.set(a[x+4],a[x+5]),y.copy(g).add(_).add(m).divideScalar(3);let S=d(y);h(f,x+0,g,S),h(v,x+2,_,S),h(M,x+4,m,S)}})(),(function(){for(let g=0;g<a.length;g+=6){let _=a[g+0],m=a[g+2],y=a[g+4],f=Math.max(_,m,y),v=Math.min(_,m,y);f>.9&&v<.1&&(_<.2&&(a[g+0]+=1),m<.2&&(a[g+2]+=1),y<.2&&(a[g+4]+=1))}})()})(),this.setAttribute("position",new De(s,3)),this.setAttribute("normal",new De(s.slice(),3)),this.setAttribute("uv",new De(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Wn=class r extends ln{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Wr=new R,Xr=new R,xa=new R,jr=new en,Qa=class extends ct{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),s=Math.cos(Dn*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:_,b:m,c:y}=jr;if(_.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),y.fromBufferAttribute(o,c[2]),jr.getNormal(xa),d[0]=`${Math.round(_.x*n)},${Math.round(_.y*n)},${Math.round(_.z*n)}`,d[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,d[2]=`${Math.round(y.x*n)},${Math.round(y.y*n)},${Math.round(y.z*n)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let f=0;f<3;f++){let v=(f+1)%3,M=d[f],A=d[v],x=jr[h[f]],S=jr[h[v]],L=`${M}_${A}`,I=`${A}_${M}`;I in u&&u[I]?(xa.dot(u[I].normal)<=s&&(p.push(x.x,x.y,x.z),p.push(S.x,S.y,S.z)),u[I]=null):L in u||(u[L]={index0:c[f],index1:c[v],normal:xa.clone()})}}for(let g in u)if(u[g]){let{index0:_,index1:m}=u[g];Wr.fromBufferAttribute(o,_),Xr.fromBufferAttribute(o,m),p.push(Wr.x,Wr.y,Wr.z),p.push(Xr.x,Xr.y,Xr.z)}this.setAttribute("position",new De(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Es=class extends dr{constructor(e){super(e),this.uuid=hn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new dr().fromJSON(n))}return this}},qu=function(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,s=Jl(r,0,n,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,d,u,p;if(i&&(s=(function(g,_,m,y){let f=[],v,M,A,x,S;for(v=0,M=_.length;v<M;v++)A=_[v]*y,x=v<M-1?_[v+1]*y:g.length,S=Jl(g,A,x,y,!1),S===S.next&&(S.steiner=!0),f.push(td(S));for(f.sort($u),v=0;v<f.length;v++)m=Qu(f[v],m);return m})(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let g=t;g<n;g+=t)d=r[g],u=r[g+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return pr(s,a,t,o,l,p,0),a};function Jl(r,e,t,i,n){let s,a;if(n===(function(o,l,c,h){let d=0;for(let u=l,p=c-h;u<c;u+=h)d+=(o[p]-o[u])*(o[u+1]+o[p+1]),p=u;return d})(r,e,t,i)>0)for(s=e;s<t;s+=i)a=Kl(s,r[s],r[s+1],a);else for(s=t-i;s>=e;s-=i)a=Kl(s,r[s],r[s+1],a);return a&&Is(a,a.next)&&(fr(a),a=a.next),a}function cn(r,e){if(!r)return r;e||(e=r);let t,i=r;do if(t=!1,i.steiner||!Is(i,i.next)&&lt(i.prev,i,i.next)!==0)i=i.next;else{if(fr(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function pr(r,e,t,i,n,s,a){if(!r)return;!a&&s&&(function(h,d,u,p){let g=h;do g.z===0&&(g.z=eo(g.x,g.y,d,u,p)),g.prevZ=g.prev,g.nextZ=g.next,g=g.next;while(g!==h);g.prevZ.nextZ=null,g.prevZ=null,(function(_){let m,y,f,v,M,A,x,S,L=1;do{for(y=_,_=null,M=null,A=0;y;){for(A++,f=y,x=0,m=0;m<L&&(x++,f=f.nextZ,f);m++);for(S=L;x>0||S>0&&f;)x!==0&&(S===0||!f||y.z<=f.z)?(v=y,y=y.nextZ,x--):(v=f,f=f.nextZ,S--),M?M.nextZ=v:_=v,v.prevZ=M,M=v;y=f}M.nextZ=null,L*=2}while(A>1)})(g)})(r,i,n,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?Zu(r,i,n,s):Yu(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),fr(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?pr(r=Ju(cn(r),e,t),e,t,i,n,s,2):a===2&&Ku(r,e,t,i,n,s):pr(cn(r),e,t,i,n,s,1);break}}function Yu(r){let e=r.prev,t=r,i=r.next;if(lt(e,t,i)>=0)return!1;let n=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=n<s?n<a?n:a:s<a?s:a,d=o<l?o<c?o:c:l<c?l:c,u=n>s?n>a?n:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=p&&In(n,o,s,l,a,c,g.x,g.y)&&lt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Zu(r,e,t,i){let n=r.prev,s=r,a=r.next;if(lt(n,s,a)>=0)return!1;let o=n.x,l=s.x,c=a.x,h=n.y,d=s.y,u=a.y,p=o<l?o<c?o:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,_=o>l?o>c?o:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,y=eo(p,g,e,t,i),f=eo(_,m,e,t,i),v=r.prevZ,M=r.nextZ;for(;v&&v.z>=y&&M&&M.z<=f;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==n&&v!==a&&In(o,h,l,d,c,u,v.x,v.y)&&lt(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=p&&M.x<=_&&M.y>=g&&M.y<=m&&M!==n&&M!==a&&In(o,h,l,d,c,u,M.x,M.y)&&lt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=y;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==n&&v!==a&&In(o,h,l,d,c,u,v.x,v.y)&&lt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=f;){if(M.x>=p&&M.x<=_&&M.y>=g&&M.y<=m&&M!==n&&M!==a&&In(o,h,l,d,c,u,M.x,M.y)&&lt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Ju(r,e,t){let i=r;do{let n=i.prev,s=i.next.next;!Is(n,s)&&bc(n,i,i.next,s)&&mr(n,s)&&mr(s,n)&&(e.push(n.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),fr(i),fr(i.next),i=r=s),i=i.next}while(i!==r);return cn(i)}function Ku(r,e,t,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&id(a,o)){let l=Sc(a,o);return a=cn(a,a.next),l=cn(l,l.next),pr(a,e,t,i,n,s,0),void pr(l,e,t,i,n,s,0)}o=o.next}a=a.next}while(a!==r)}function $u(r,e){return r.x-e.x}function Qu(r,e){let t=(function(n,s){let a,o=s,l=-1/0,c=n.x,h=n.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let d=a,u=a.x,p=a.y,g,_=1/0;o=a;do c>=o.x&&o.x>=u&&c!==o.x&&In(h<p?c:l,h,u,p,h<p?l:c,h,o.x,o.y)&&(g=Math.abs(h-o.y)/(c-o.x),mr(o,n)&&(g<_||g===_&&(o.x>a.x||o.x===a.x&&ed(a,o)))&&(a=o,_=g)),o=o.next;while(o!==d);return a})(r,e);if(!t)return e;let i=Sc(t,r);return cn(i,i.next),cn(t,t.next)}function ed(r,e){return lt(r.prev,r,e.prev)<0&&lt(e.next,r,r.next)<0}function eo(r,e,t,i,n){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*n|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function td(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function In(r,e,t,i,n,s,a,o){return(n-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(n-a)*(i-o)}function id(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&bc(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1})(r,e)&&(mr(r,e)&&mr(e,r)&&(function(t,i){let n=t,s=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(s=!s),n=n.next;while(n!==t);return s})(r,e)&&(lt(r.prev,r,e.prev)||lt(r,e.prev,e))||Is(r,e)&&lt(r.prev,r,r.next)>0&&lt(e.prev,e,e.next)>0)}function lt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Is(r,e){return r.x===e.x&&r.y===e.y}function bc(r,e,t,i){let n=Yr(lt(r,e,t)),s=Yr(lt(r,e,i)),a=Yr(lt(t,i,r)),o=Yr(lt(t,i,e));return n!==s&&a!==o||!(n!==0||!qr(r,t,e))||!(s!==0||!qr(r,i,e))||!(a!==0||!qr(t,r,i))||!(o!==0||!qr(t,e,i))}function qr(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Yr(r){return r>0?1:r<0?-1:0}function mr(r,e){return lt(r.prev,r,r.next)<0?lt(r,e,r.next)>=0&&lt(r,r.prev,e)>=0:lt(r,e,r.prev)<0||lt(r,r.next,e)<0}function Sc(r,e){let t=new to(r.i,r.x,r.y),i=new to(e.i,e.x,e.y),n=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Kl(r,e,t,i){let n=new to(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function fr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function to(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Ni=class r{static area(e){let t=e.length,i=0;for(let n=t-1,s=0;s<t;n=s++)i+=e[n].x*e[s].y-e[s].x*e[n].y;return .5*i}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],s=[];$l(e),Ql(i,e);let a=e.length;t.forEach($l);for(let l=0;l<t.length;l++)n.push(a),a+=t[l].length,Ql(i,t[l]);let o=qu(i,n);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function $l(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Ql(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var io=class r extends ct{constructor(e=new Es([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,f=t.UVGenerator!==void 0?t.UVGenerator:nd,v,M,A,x,S,L=!1;y&&(v=y.getSpacedPoints(h),L=!0,u=!1,M=y.computeFrenetFrames(h,!1),A=new R,x=new R,S=new R),u||(m=0,p=0,g=0,_=0);let I=o.extractPoints(c),U=I.shape,B=I.holes;if(!Ni.isClockWise(U)){U=U.reverse();for(let O=0,F=B.length;O<F;O++){let G=B[O];Ni.isClockWise(G)&&(B[O]=G.reverse())}}let P=Ni.triangulateShape(U,B),H=U;for(let O=0,F=B.length;O<F;O++){let G=B[O];U=U.concat(G)}function V(O,F,G){return F||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(F,G)}let se=U.length,he=P.length;function ie(O,F,G){let ee,$,E,re=O.x-F.x,W=O.y-F.y,X=G.x-O.x,ae=G.y-O.y,me=re*re+W*W,ve=re*ae-W*X;if(Math.abs(ve)>Number.EPSILON){let ye=Math.sqrt(me),Ie=Math.sqrt(X*X+ae*ae),Me=F.x-W/ye,be=F.y+re/ye,Oe=((G.x-ae/Ie-Me)*ae-(G.y+X/Ie-be)*X)/(re*ae-W*X);ee=Me+re*Oe-O.x,$=be+W*Oe-O.y;let $e=ee*ee+$*$;if($e<=2)return new le(ee,$);E=Math.sqrt($e/2)}else{let ye=!1;re>Number.EPSILON?X>Number.EPSILON&&(ye=!0):re<-Number.EPSILON?X<-Number.EPSILON&&(ye=!0):Math.sign(W)===Math.sign(ae)&&(ye=!0),ye?(ee=-W,$=re,E=Math.sqrt(me)):(ee=re,$=W,E=Math.sqrt(me/2))}return new le(ee/E,$/E)}let Y=[];for(let O=0,F=H.length,G=F-1,ee=O+1;O<F;O++,G++,ee++)G===F&&(G=0),ee===F&&(ee=0),Y[O]=ie(H[O],H[G],H[ee]);let ne=[],k,K=Y.concat();for(let O=0,F=B.length;O<F;O++){let G=B[O];k=[];for(let ee=0,$=G.length,E=$-1,re=ee+1;ee<$;ee++,E++,re++)E===$&&(E=0),re===$&&(re=0),k[ee]=ie(G[ee],G[E],G[re]);ne.push(k),K=K.concat(k)}for(let O=0;O<m;O++){let F=O/m,G=p*Math.cos(F*Math.PI/2),ee=g*Math.sin(F*Math.PI/2)+_;for(let $=0,E=H.length;$<E;$++){let re=V(H[$],Y[$],ee);T(re.x,re.y,-G)}for(let $=0,E=B.length;$<E;$++){let re=B[$];k=ne[$];for(let W=0,X=re.length;W<X;W++){let ae=V(re[W],k[W],ee);T(ae.x,ae.y,-G)}}}let fe=g+_;for(let O=0;O<se;O++){let F=u?V(U[O],K[O],fe):U[O];L?(x.copy(M.normals[0]).multiplyScalar(F.x),A.copy(M.binormals[0]).multiplyScalar(F.y),S.copy(v[0]).add(x).add(A),T(S.x,S.y,S.z)):T(F.x,F.y,0)}for(let O=1;O<=h;O++)for(let F=0;F<se;F++){let G=u?V(U[F],K[F],fe):U[F];L?(x.copy(M.normals[O]).multiplyScalar(G.x),A.copy(M.binormals[O]).multiplyScalar(G.y),S.copy(v[O]).add(x).add(A),T(S.x,S.y,S.z)):T(G.x,G.y,d/h*O)}for(let O=m-1;O>=0;O--){let F=O/m,G=p*Math.cos(F*Math.PI/2),ee=g*Math.sin(F*Math.PI/2)+_;for(let $=0,E=H.length;$<E;$++){let re=V(H[$],Y[$],ee);T(re.x,re.y,d+G)}for(let $=0,E=B.length;$<E;$++){let re=B[$];k=ne[$];for(let W=0,X=re.length;W<X;W++){let ae=V(re[W],k[W],ee);L?T(ae.x,ae.y+v[h-1].y,v[h-1].x+G):T(ae.x,ae.y,d+G)}}}function w(O,F){let G=O.length;for(;--G>=0;){let ee=G,$=G-1;$<0&&($=O.length-1);for(let E=0,re=h+2*m;E<re;E++){let W=se*E,X=se*(E+1);J(F+ee+W,F+$+W,F+$+X,F+ee+X)}}}function T(O,F,G){l.push(O),l.push(F),l.push(G)}function z(O,F,G){D(O),D(F),D(G);let ee=n.length/3,$=f.generateTopUV(i,n,ee-3,ee-2,ee-1);q($[0]),q($[1]),q($[2])}function J(O,F,G,ee){D(O),D(F),D(ee),D(F),D(G),D(ee);let $=n.length/3,E=f.generateSideWallUV(i,n,$-6,$-3,$-2,$-1);q(E[0]),q(E[1]),q(E[3]),q(E[1]),q(E[2]),q(E[3])}function D(O){n.push(l[3*O+0]),n.push(l[3*O+1]),n.push(l[3*O+2])}function q(O){s.push(O.x),s.push(O.y)}(function(){let O=n.length/3;if(u){let F=0,G=se*F;for(let ee=0;ee<he;ee++){let $=P[ee];z($[2]+G,$[1]+G,$[0]+G)}F=h+2*m,G=se*F;for(let ee=0;ee<he;ee++){let $=P[ee];z($[0]+G,$[1]+G,$[2]+G)}}else{for(let F=0;F<he;F++){let G=P[F];z(G[2],G[1],G[0])}for(let F=0;F<he;F++){let G=P[F];z(G[0]+se*h,G[1]+se*h,G[2]+se*h)}}i.addGroup(O,n.length/3-O,0)})(),(function(){let O=n.length/3,F=0;w(H,F),F+=H.length;for(let G=0,ee=B.length;G<ee;G++){let $=B[G];w($,F),F+=$.length}i.addGroup(O,n.length/3-O,1)})()}this.setAttribute("position",new De(n,3)),this.setAttribute("uv",new De(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new bs[n.type]().fromJSON(n)),new r(i,e.options)}},nd={generateTopUV:function(r,e,t,i,n){let s=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*n],h=e[3*n+1];return[new le(s,a),new le(o,l),new le(c,h)]},generateSideWallUV:function(r,e,t,i,n,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],d=e[3*i+2],u=e[3*n],p=e[3*n+1],g=e[3*n+2],_=e[3*s],m=e[3*s+1],y=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new le(a,1-l),new le(c,1-d),new le(u,1-g),new le(_,1-y)]:[new le(o,1-l),new le(h,1-d),new le(p,1-g),new le(m,1-y)]}},no=class r extends ln{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ro=class r extends ln{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},so=class r extends ct{constructor(e=.5,t=1,i=32,n=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/(n=Math.max(1,n)),p=new R,g=new le;for(let _=0;_<=n;_++){for(let m=0;m<=i;m++){let y=s+m/i*a;p.x=d*Math.cos(y),p.y=d*Math.sin(y),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<n;_++){let m=_*(i+1);for(let y=0;y<i;y++){let f=y+m,v=f,M=f+i+1,A=f+i+2,x=f+1;o.push(v,M,x),o.push(M,A,x)}}this.setIndex(o),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ao=class r extends ct{constructor(e=new Es([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let d=n.length/3,u=h.extractPoints(t),p=u.shape,g=u.holes;Ni.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,y=g.length;m<y;m++){let f=g[m];Ni.isClockWise(f)===!0&&(g[m]=f.reverse())}let _=Ni.triangulateShape(p,g);for(let m=0,y=g.length;m<y;m++){let f=g[m];p=p.concat(f)}for(let m=0,y=p.length;m<y;m++){let f=p[m];n.push(f.x,f.y,0),s.push(0,0,1),a.push(f.x,f.y)}for(let m=0,y=_.length;m<y;m++){let f=_[m],v=f[0]+d,M=f[1]+d,A=f[2]+d;i.push(v,M,A),l+=3}}this.setIndex(i),this.setAttribute("position",new De(n,3)),this.setAttribute("normal",new De(s,3)),this.setAttribute("uv",new De(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,s=t.length;n<s;n++){let a=t[n];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,s=e.shapes.length;n<s;n++){let a=t[e.shapes[n]];i.push(a)}return new r(i,e.curveSegments)}},ii=class r extends ct{constructor(e=1,t=32,i=16,n=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new R,u=new R,p=[],g=[],_=[],m=[];for(let y=0;y<=i;y++){let f=[],v=y/i,M=0;y===0&&a===0?M=.5/t:y===i&&l===Math.PI&&(M=-.5/t);for(let A=0;A<=t;A++){let x=A/t;d.x=-e*Math.cos(n+x*s)*Math.sin(a+v*o),d.y=e*Math.cos(a+v*o),d.z=e*Math.sin(n+x*s)*Math.sin(a+v*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(x+M,1-v),f.push(c++)}h.push(f)}for(let y=0;y<i;y++)for(let f=0;f<t;f++){let v=h[y][f+1],M=h[y][f],A=h[y+1][f],x=h[y+1][f+1];(y!==0||a>0)&&p.push(v,M,x),(y!==i-1||l<Math.PI)&&p.push(M,A,x)}this.setIndex(p),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(_,3)),this.setAttribute("uv",new De(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},oo=class r extends ln{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},zi=class r extends ct{constructor(e=1,t=.4,i=12,n=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],l=[],c=[],h=new R,d=new R,u=new R;for(let p=0;p<=i;p++)for(let g=0;g<=n;g++){let _=g/n*s,m=p/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/n),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=n;g++){let _=(n+1)*p+g-1,m=(n+1)*(p-1)+g-1,y=(n+1)*(p-1)+g,f=(n+1)*p+g;a.push(_,m,f),a.push(m,y,f)}this.setIndex(a),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},lo=class r extends ct{constructor(e=1,t=.4,i=64,n=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:s,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],c=[],h=[],d=new R,u=new R,p=new R,g=new R,_=new R,m=new R,y=new R;for(let v=0;v<=i;++v){let M=v/i*s*Math.PI*2;f(M,s,a,e,p),f(M+.01,s,a,e,g),m.subVectors(g,p),y.addVectors(g,p),_.crossVectors(m,y),y.crossVectors(_,m),_.normalize(),y.normalize();for(let A=0;A<=n;++A){let x=A/n*Math.PI*2,S=-t*Math.cos(x),L=t*Math.sin(x);d.x=p.x+(S*y.x+L*_.x),d.y=p.y+(S*y.y+L*_.y),d.z=p.z+(S*y.z+L*_.z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),c.push(u.x,u.y,u.z),h.push(v/i),h.push(A/n)}}for(let v=1;v<=i;v++)for(let M=1;M<=n;M++){let A=(n+1)*(v-1)+(M-1),x=(n+1)*v+(M-1),S=(n+1)*v+M,L=(n+1)*(v-1)+M;o.push(A,x,L),o.push(x,S,L)}function f(v,M,A,x,S){let L=Math.cos(v),I=Math.sin(v),U=A/M*v,B=Math.cos(U);S.x=x*(2+B)*.5*L,S.y=x*(2+B)*I*.5,S.z=x*Math.sin(U)*.5}this.setIndex(o),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},gr=class r extends ct{constructor(e=new xs(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,l=new R,c=new le,h=new R,d=[],u=[],p=[],g=[];function _(m){h=e.getPointAt(m/t,h);let y=a.normals[m],f=a.binormals[m];for(let v=0;v<=n;v++){let M=v/n*Math.PI*2,A=Math.sin(M),x=-Math.cos(M);l.x=x*y.x+A*f.x,l.y=x*y.y+A*f.y,l.z=x*y.z+A*f.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)_(m);_(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let y=0;y<=n;y++)c.x=m/t,c.y=y/n,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let y=1;y<=n;y++){let f=(n+1)*(m-1)+(y-1),v=(n+1)*m+(y-1),M=(n+1)*m+y,A=(n+1)*(m-1)+y;g.push(f,v,A),g.push(v,M,A)}})()})(),this.setIndex(g),this.setAttribute("position",new De(d,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new bs[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},co=class extends ct{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new R,s=new R;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start;for(let p=u,g=u+d.count;p<g;p+=3)for(let _=0;_<3;_++){let m=o.getX(p+_),y=o.getX(p+(_+1)%3);n.fromBufferAttribute(a,m),s.fromBufferAttribute(a,y),ec(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;n.fromBufferAttribute(a,h),s.fromBufferAttribute(a,d),ec(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new De(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function ec(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var vp=Object.freeze({__proto__:null,BoxGeometry:nt,CapsuleGeometry:$a,CircleGeometry:wi,ConeGeometry:Xt,CylinderGeometry:ht,DodecahedronGeometry:Wn,EdgesGeometry:Qa,ExtrudeGeometry:io,IcosahedronGeometry:no,LatheGeometry:Ss,OctahedronGeometry:ro,PlaneGeometry:Bi,PolyhedronGeometry:ln,RingGeometry:so,ShapeGeometry:ao,SphereGeometry:ii,TetrahedronGeometry:oo,TorusGeometry:zi,TorusKnotGeometry:lo,TubeGeometry:gr,WireframeGeometry:co});var Ut=class extends Ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Hi=class extends Ut{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ts=class extends Ei{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Re(16777215),this.specular=new Re(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Rs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ct=class extends Ei{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Rs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Zr(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function rd(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Xn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];t:{e:{let a;i:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break e}a=t.length;break i}if(e>=s)break t;{let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break e}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ho=class extends Xn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:al,endingEnd:al}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,a=e+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case ol:s=e,o=2*t-i;break;case ll:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ol:a=e,l=2*i-t;break;case ll:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-t)/(n-t),_=g*g,m=_*g,y=-u*m+2*u*_-u*g,f=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,v=(-1-p)*m+(1.5+p)*_+.5*g,M=p*m-p*_;for(let A=0;A!==o;++A)s[A]=y*a[h+A]+f*a[c+A]+v*a[l+A]+M*a[d+A];return s}},uo=class extends Xn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),d=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*h;return s}},po=class extends Xn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},ti=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zr(t,this.TimeBufferType),this.values=Zr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Zr(e.times,Array),values:Zr(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ho(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Kr:t=this.InterpolantFactoryMethodDiscrete;break;case $r:t=this.InterpolantFactoryMethodLinear;break;case Ys:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return $r;case this.InterpolantFactoryMethodSmooth:return Ys}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&rd(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ys,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(n)l=!0;else{let h=o*i,d=h-i,u=h+i;for(let p=0;p!==i;++p){let g=t[h+p];if(g!==t[d+p]||g!==t[u+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let u=0;u!==i;++u)t[d+u]=t[h+u]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};ti.prototype.TimeBufferType=Float32Array,ti.prototype.ValueBufferType=Float32Array,ti.prototype.DefaultInterpolation=$r;var $i=class extends ti{};$i.prototype.ValueTypeName="bool",$i.prototype.ValueBufferType=Array,$i.prototype.DefaultInterpolation=Kr,$i.prototype.InterpolantFactoryMethodLinear=void 0,$i.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends ti{};mo.prototype.ValueTypeName="color";var fo=class extends ti{};fo.prototype.ValueTypeName="number";var go=class extends Xn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)oi.slerpFlat(s,0,a,c-o,a,c,l);return s}},or=class extends ti{InterpolantFactoryMethodLinear(e){return new go(this.times,this.values,this.getValueSize(),e)}};or.prototype.ValueTypeName="quaternion",or.prototype.DefaultInterpolation=$r,or.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends ti{};Qi.prototype.ValueTypeName="string",Qi.prototype.ValueBufferType=Array,Qi.prototype.DefaultInterpolation=Kr,Qi.prototype.InterpolantFactoryMethodLinear=void 0,Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends ti{};_o.prototype.ValueTypeName="vector";var vo=class{constructor(e,t,i){let n=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,a===!1&&n.onStart!==void 0&&n.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,l),o===l&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},sd=new vo,yo=class{constructor(e){this.manager=e!==void 0?e:sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(n,s){i.load(e,n,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};yo.DEFAULT_MATERIAL_NAME="__DEFAULT";var _r=class extends Dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},ws=class extends _r{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ma=new Ve,tc=new R,ic=new R,xo=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vn,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;tc.setFromMatrixPosition(e.matrixWorld),t.position.copy(tc),ic.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ic),t.updateMatrixWorld(),Ma.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ma),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ma)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var yp=new Ve,xp=new R,Mp=new R;var Mo=class extends xo{constructor(){super(new ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gi=class extends _r{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new Mo}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},As=class extends _r{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var bp=new Ve,Sp=new Ve,Ep=new Ve;var Tp=new R,wp=new oi,Ap=new R,Rp=new R;var Cp=new R,Pp=new oi,Lp=new R,Ip=new R;var wo="\\[\\]\\.:\\/",ad=new RegExp("["+wo+"]","g"),ba="[^"+wo+"]",od="[^"+wo.replace("\\.","")+"]",ld=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",ba)+/(WCOD+)?/.source.replace("WCOD",od)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ba)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ba)+"$"),cd=["material","materials","bones","map"],st=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ad,"")}static parseTrackName(e){let t=ld.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);cd.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};st.Composite=class{constructor(r,e,t){let i=t||st.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,i)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray],st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dp=new Float32Array(1);var Up=new le;var Np=new R,Op=new R;var Fp=new R;var Bp=new R,zp=new Ve,Hp=new Ve;var Gp=new R,Vp=new Re,kp=new Re;var Wp=new R,Xp=new R,jp=new R;var qp=new R,Yp=new hr;var Zp=new li;var Jp=new R;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var dn={coral:{id:"coral",name:"\u{1F334} \u73CA\u745A\u6D77\u7063\u74B0\u9053",subtitle:"\u5BEC\u95CA\u6D77\u5CB8\u6F02\u79FB\u9053 \xB7 \u52A0\u901F\u5E36\u8C50\u5BCC",laps:2,halfWidth:10.5,skyColor:6804735,fogColor:9168127,fogNear:90,fogFar:290,roadColor:3883602,shoulderColorA:16707722,shoulderColorB:3718648,groundColor:16639626,waterColor:165063,waypoints:[[0,0,0],[0,0,-58],[28,0,-108],[84,0,-118],[130,0,-82],[132,0,-24],[96,0,14],[124,0,64],[104,0,114],[44,0,118],[-10,0,86],[-18,0,38]],boostPadsS:[.12,.45,.78],itemRowsS:[.08,.28,.54,.74,.9],ramps:[],shortcuts:[]},volcano:{id:"volcano",name:"\u{1F30B} \u706B\u5C71\u9AEE\u593E\u5F4E",subtitle:"S\u578B\u5F4E\u9053 \xB7 \u8DF3\u53F0\u98DB\u8E8D \xB7 \u7194\u5CA9\u6377\u5F91",laps:2,halfWidth:9.5,skyColor:2888213,fogColor:4528669,fogNear:75,fogFar:250,roadColor:2565930,shoulderColorA:16347926,shoulderColorB:1579035,groundColor:4137758,waterColor:15357964,waypoints:[[0,0,0],[0,0,-56],[34,0,-98],[84,0,-92],[70,0,-44],[122,0,-24],[148,0,26],[104,4.2,68],[58,0,96],[10,0,66],[-32,0,94],[-58,0,52],[-26,0,18]],boostPadsS:[.14,.54,.84],itemRowsS:[.1,.32,.5,.7,.88],ramps:[{sStart:.545,sEnd:.585,launchVy:13.5}],shortcuts:[{start:new R(74,.15,-62),end:new R(114,.15,-16),width:4.5,boost:!0}]},sakura:{id:"sakura",name:"\u{1F338} \u6AFB\u82B1\u96D9\u9023\u9AEE\u593E",subtitle:"\u96D9\u9023\u9AEE\u593E\u5F4E \xB7 S\u578B\u82B1\u9053 \xB7 \u98DB\u8E8D\u6377\u5F91",laps:2,halfWidth:9.8,skyColor:16502760,fogColor:16574451,fogNear:90,fogFar:310,roadColor:4674921,shoulderColorA:16020150,shoulderColorB:16707722,groundColor:12318672,waterColor:3718648,waypoints:[[0,0,0],[0,0,-68],[42,0,-118],[96,0,-108],[82,0,-56],[136,0,-48],[168,0,-92],[206,0,-46],[196,2.4,22],[148,4.4,58],[102,0,92],[54,0,62],[12,0,108],[-44,0,88],[-34,0,32]],boostPadsS:[.09,.42,.68,.88],itemRowsS:[.07,.24,.46,.66,.84],ramps:[{sStart:.56,sEnd:.6,launchVy:13}],shortcuts:[{start:new R(96,.15,86),end:new R(18,.15,102),width:4.8,boost:!0}]},neon:{id:"neon",name:"\u{1F303} \u9713\u8679\u90FD\u6703\u9AD8\u901F",subtitle:"\u6975\u901F\u76F4\u7DDA \xB7 \u9023\u7E8C\u76F4\u89D2\u7529\u5C3E \xB7 \u96D9\u8DF3\u53F0",laps:2,halfWidth:9.6,skyColor:988970,fogColor:1973067,fogNear:85,fogFar:290,roadColor:1976635,shoulderColorA:2282478,shoulderColorB:15235577,groundColor:988970,waterColor:3223169,waypoints:[[0,0,0],[0,0,-82],[56,0,-116],[128,0,-116],[136,3.8,-56],[188,0,-28],[196,0,36],[142,0,56],[132,0,108],[72,4,122],[16,0,114],[-44,0,84],[-54,0,26]],boostPadsS:[.08,.3,.52,.8],itemRowsS:[.06,.22,.44,.64,.86],ramps:[{sStart:.32,sEnd:.36,launchVy:12.5},{sStart:.7,sEnd:.74,launchVy:12.5}],shortcuts:[{start:new R(186,.15,22),end:new R(140,.15,96),width:4.8,boost:!0}]}};function Ec(r){let e=dn[r]||dn.coral,t=e.waypoints.map(([f,v,M])=>new R(f,v,M)),i=new on(t,!0,"catmullrom",.45),n=600,s=[],a=1/0,o=-1/0,l=1/0,c=-1/0;for(let f=0;f<n;f++){let v=f/n,M=i.getPointAt(v),A=i.getTangentAt(v).normalize(),x=new R(-A.z,0,A.x).normalize();M.x<a&&(a=M.x),M.x>o&&(o=M.x),M.z<l&&(l=M.z),M.z>c&&(c=M.z),s.push({idx:f,s:v,point:M,tangent:A,normal:x,halfWidth:e.halfWidth,curvature:0})}for(let f=0;f<n;f++){let v=s[(f-4+n)%n],M=s[(f+4)%n],A=v.tangent.x*M.tangent.z-v.tangent.z*M.tangent.x,x=St.clamp(v.tangent.dot(M.tangent),-1,1),S=Math.acos(x);s[f].curvature=(A>=0?1:-1)*S}let h=i.getLength(),d=e.boostPadsS.map(f=>{let v=Math.floor(f*n)%n,M=s[v];return{s:f,idx:v,pos:M.point.clone(),tangent:M.tangent.clone(),normal:M.normal.clone(),radius:4}}),u=[];e.itemRowsS&&e.itemRowsS.forEach(f=>{let v=Math.floor(f*n)%n,M=s[v];[-3.6,0,3.6].forEach((A,x)=>{let S=M.point.clone().addScaledVector(M.normal,A);S.y+=1.05,u.push({id:`ib_${v}_${x}`,s:f,pos:S,respawnTimer:0,active:!0})})});let p=22,g={minX:a-p,maxX:o+p,minZ:l-p,maxZ:c+p,spanX:o-a+p*2,spanZ:c-l+p*2};function _(f,v,M=-1){let A=0,x=1/0;if(M>=0&&M<n){for(let P=-38;P<=38;P++){let H=(M+P+n)%n,V=s[H].point,se=f-V.x,he=v-V.z,ie=se*se+he*he;ie<x&&(x=ie,A=H)}if(x>400){x=1/0;for(let P=0;P<n;P++){let H=s[P].point,V=f-H.x,se=v-H.z,he=V*V+se*se;he<x&&(x=he,A=P)}}}else for(let B=0;B<n;B++){let P=s[B].point,H=f-P.x,V=v-P.z,se=H*H+V*V;se<x&&(x=se,A=B)}let S=s[A],L=f-S.point.x,I=v-S.point.z,U=L*S.normal.x+I*S.normal.z;return{idx:A,s:S.s,point:S.point,tangent:S.tangent,normal:S.normal,lateral:U,distSq:x,halfWidth:S.halfWidth,height:S.point.y,curvature:S.curvature}}function m(f,v){if(!e.shortcuts||e.shortcuts.length===0)return null;for(let M of e.shortcuts){let A=M.end.x-M.start.x,x=M.end.z-M.start.z,S=A*A+x*x;if(S<.01)continue;let L=f-M.start.x,I=v-M.start.z,U=(L*A+I*x)/S;if(U>=-.05&&U<=1.05){let B=M.start.x+A*U,P=M.start.z+x*U;if(Math.hypot(f-B,v-P)<=M.width*.55)return M}}return null}function y(f,v=4){let M=Math.floor(f/2),A=f%2,S=((-.015-M*.018)%1+1)%1,L=Math.floor(S*n)%n,I=s[L],U=(A===0?-2.4:2.4)*(v>4?.9:1),B=I.point.clone().addScaledVector(I.normal,U),P=Math.atan2(I.tangent.x,I.tangent.z);return{pos:B,yaw:P,idx:L,s:S}}return{cfg:e,curve:i,samples:s,sampleCount:n,totalLength:h,boostPads:d,itemBoxes:u,bounds:g,projectPoint:_,isOnShortcut:m,getStartTransform:y}}var ut={baseMaxSpeed:31,accel:26,brakeDecel:38,drag:.985,steerRate:1.32,driftSteerRate:2.05,driftOutwardSlide:.14,miniTurboSpeedBonus:8.5,miniTurboDuration:.95,nitroSpeedBonus:12,nitroDuration:2.4,boostPadSpeedBonus:11,boostPadDuration:1.15,gravity:32};function yr({id:r,name:e,kartId:t="formula",isPlayer:i=!1,isAI:n=!1,color:s=3718648,accentColor:a=16707722,startTransform:o,skill:l=1,mode:c="speed"}){return{id:r,name:e,kartId:t,isPlayer:i,isAI:n,color:s,accentColor:a,skill:l,mode:c,pos:o.pos.clone(),vel:new R,yaw:o.yaw,vy:0,grounded:!0,speed:0,steerInput:0,smoothSteer:0,brakeHeld:!1,driftHeld:!1,isDrifting:!1,driftDir:0,driftCharge:0,slipAngle:0,wheelSpin:0,wheelSteer:0,nitroGauge:0,nitroSlots:c==="speed"?1:0,itemSlots:[],miniTurboWindow:0,miniTurboTimer:0,nitroTimer:0,boostPadTimer:0,shieldTimer:0,spinTimer:0,bubbleTimer:0,invulnTimer:0,trackIdx:o.idx,s:o.s,lastS:o.s,checkpointMask:0,lap:1,finished:!1,finishTimeMs:0,totalProgress:o.s,rank:1,onRampBoosted:!1}}function Ao(r){return r.miniTurboWindow<=0?!1:(r.miniTurboWindow=0,r.miniTurboTimer=ut.miniTurboDuration,r.speed=Math.max(r.speed,ut.baseMaxSpeed*r.skill+ut.miniTurboSpeedBonus*.75),!0)}function qn(r){return r.nitroTimer=ut.nitroDuration,r.speed=Math.max(r.speed,ut.baseMaxSpeed*r.skill+ut.nitroSpeedBonus*.7),!0}function Tc(r,e){let t=e.projectPoint(r.pos.x,r.pos.z,r.trackIdx);r.pos.copy(t.point),r.pos.y+=.35,r.yaw=Math.atan2(t.tangent.x,t.tangent.z),r.vel.set(0,0,0),r.vy=0,r.grounded=!0,r.speed=12,r.isDrifting=!1,r.driftDir=0,r.driftCharge=0,r.slipAngle=0,r.spinTimer=0,r.bubbleTimer=0,r.invulnTimer=1}function wc(r,e,t,i={}){let{autoMiniTurbo:n=!1,raceStarted:s=!1,totalLaps:a=2,elapsedMs:o=0,onEvent:l}=i;if(r.miniTurboWindow>0&&(r.miniTurboWindow=Math.max(0,r.miniTurboWindow-t)),r.miniTurboTimer>0&&(r.miniTurboTimer=Math.max(0,r.miniTurboTimer-t)),r.nitroTimer>0&&(r.nitroTimer=Math.max(0,r.nitroTimer-t)),r.boostPadTimer>0&&(r.boostPadTimer=Math.max(0,r.boostPadTimer-t)),r.shieldTimer>0&&(r.shieldTimer=Math.max(0,r.shieldTimer-t)),r.invulnTimer>0&&(r.invulnTimer=Math.max(0,r.invulnTimer-t)),!s){r.speed=0;return}let c=r.spinTimer>0,h=r.bubbleTimer>0;c&&(r.spinTimer=Math.max(0,r.spinTimer-t),r.slipAngle+=t*14,r.speed*=Math.pow(.2,t),r.isDrifting=!1),h&&(r.bubbleTimer=Math.max(0,r.bubbleTimer-t),r.speed*=Math.pow(.35,t),r.isDrifting=!1);let d=ut.baseMaxSpeed*(r.isAI?r.skill:1);if(r.nitroTimer>0?d+=ut.nitroSpeedBonus:r.boostPadTimer>0?d+=ut.boostPadSpeedBonus:r.miniTurboTimer>0&&(d+=ut.miniTurboSpeedBonus),r.isDrifting&&(d*=.94),h&&(d*=.45),!c&&!h)if(r.brakeHeld)r.speed=Math.max(-8,r.speed-ut.brakeDecel*t);else{let S=r.nitroTimer>0?ut.accel*1.45:ut.accel;r.speed<d?r.speed=Math.min(d,r.speed+S*t):r.speed=St.lerp(r.speed,d,Math.min(1,t*3.2))}let u=St.clamp(r.steerInput,-1,1),p=r.isAI?16:11;if(r.smoothSteer=St.lerp(r.smoothSteer,u,Math.min(1,t*p)),r.wheelSteer=St.lerp(r.wheelSteer,r.smoothSteer*.45,Math.min(1,t*14)),!c&&!h&&(r.driftHeld&&r.speed>15&&r.grounded?!r.isDrifting&&Math.abs(u)>.15&&(r.isDrifting=!0,r.driftDir=u>0?1:-1,r.driftCharge=0):r.isDrifting&&(r.driftCharge>=.25&&(r.miniTurboWindow=1.25,n||r.isAI?Ao(r)&&l&&l("miniTurbo",r):l&&l("miniTurboReady",r)),r.isDrifting=!1,r.driftDir=0,r.driftCharge=0)),!c){let S=St.clamp(.45+Math.abs(r.speed)/ut.baseMaxSpeed*.47,.45,.92);if(r.isDrifting){let L=(r.driftDir*.72+r.smoothSteer*.48)*ut.driftSteerRate*S;r.yaw-=L*t,r.slipAngle=St.lerp(r.slipAngle,-r.driftDir*.46,Math.min(1,t*10));let I=.65+Math.abs(u)*.35;r.driftCharge=Math.min(1,r.driftCharge+I*t),r.mode==="speed"&&r.nitroSlots<2&&(r.nitroGauge+=(24+Math.abs(u)*14)*t,r.nitroGauge>=100&&(r.nitroGauge-=100,r.nitroSlots=Math.min(2,r.nitroSlots+1),l&&l("nitroEarned",r)))}else r.yaw-=r.smoothSteer*ut.steerRate*S*t,r.slipAngle=St.lerp(r.slipAngle,0,Math.min(1,t*12))}let g=Math.sin(r.yaw),_=Math.cos(r.yaw),m=g*r.speed,y=_*r.speed;if(r.isDrifting){let S=Math.cos(r.yaw),L=-Math.sin(r.yaw);m+=S*-r.driftDir*r.speed*ut.driftOutwardSlide,y+=L*-r.driftDir*r.speed*ut.driftOutwardSlide}r.pos.x+=m*t,r.pos.z+=y*t,r.wheelSpin+=r.speed*t*1.4;let f=e.projectPoint(r.pos.x,r.pos.z,r.trackIdx);r.trackIdx=f.idx;let v=e.isOnShortcut(r.pos.x,r.pos.z),M=v?v.start.y:f.height;if(e.cfg.ramps&&e.cfg.ramps.length>0)for(let S of e.cfg.ramps)f.s>=S.sStart&&f.s<=S.sEnd&&r.grounded&&r.speed>20&&!r.onRampBoosted?(r.vy=S.launchVy,r.grounded=!1,r.onRampBoosted=!0,r.boostPadTimer=Math.max(r.boostPadTimer,.9),l&&l("rampJump",r)):(f.s<S.sStart||f.s>S.sEnd+.04)&&(r.onRampBoosted=!1);if(!r.grounded||r.pos.y>M+.05?(r.vy-=ut.gravity*t,r.pos.y+=r.vy*t,r.pos.y<=M&&(r.pos.y=M,r.vy=0,r.grounded=!0)):(r.pos.y=St.lerp(r.pos.y,M,Math.min(1,t*18)),r.vy=0,r.grounded=!0),v)v.boost&&(r.boostPadTimer=Math.max(r.boostPadTimer,.35));else{let S=f.halfWidth-.95;if(Math.abs(f.lateral)>S){let L=f.lateral>0?1:-1,I=Math.abs(f.lateral)-S;r.pos.x-=f.normal.x*L*I,r.pos.z-=f.normal.z*L*I,r.speed*=Math.pow(.75,t*4);let B=Math.atan2(f.tangent.x,f.tangent.z)-r.yaw;for(;B>Math.PI;)B-=Math.PI*2;for(;B<-Math.PI;)B+=Math.PI*2;r.yaw+=B*Math.min(1,t*3.5)}}for(let S of e.boostPads){let L=r.pos.x-S.pos.x,I=r.pos.z-S.pos.z;L*L+I*I<S.radius*S.radius&&r.grounded&&r.boostPadTimer<.85&&(r.boostPadTimer=ut.boostPadDuration,r.speed=Math.max(r.speed,ut.baseMaxSpeed+ut.boostPadSpeedBonus*.8),r.mode==="speed"&&r.nitroSlots<2&&(r.nitroGauge=Math.min(100,r.nitroGauge+25)),l&&l("boostPad",r))}let A=r.lastS,x=f.s;x>=.2&&x<=.35&&(r.checkpointMask|=1),x>=.45&&x<=.6&&(r.checkpointMask|=2),x>=.7&&x<=.85&&(r.checkpointMask|=4),A>.85&&x<.15&&(r.checkpointMask&7)===7&&(r.checkpointMask=0,r.finished||(r.lap>=a?(r.finished=!0,r.finishTimeMs=o,r.lap=a,l&&l("finish",r)):(r.lap+=1,l&&l("lap",r)))),r.lastS=x,r.s=x,r.totalProgress=r.finished?a+10-r.finishTimeMs*1e-5:r.lap-1+x}function Ac(r){for(let i=0;i<r.length;i++)for(let n=i+1;n<r.length;n++){let s=r[i],a=r[n],o=a.pos.x-s.pos.x,l=a.pos.z-s.pos.z,c=o*o+l*l;if(c>1e-4&&c<4.2025&&Math.abs(s.pos.y-a.pos.y)<1.8){let h=Math.sqrt(c),d=(2.05-h)*.5,u=o/h,p=l/h;s.pos.x-=u*d,s.pos.z-=p*d,a.pos.x+=u*d,a.pos.z+=p*d}}}var Ro={banana:{id:"banana",icon:"\u{1F34C}",name:"\u9999\u8549\u76AE"},missile:{id:"missile",icon:"\u{1F680}",name:"\u8FFD\u8E64\u98DB\u5F48"},bubble:{id:"bubble",icon:"\u{1FAE7}",name:"\u6C34\u6CE1"},shield:{id:"shield",icon:"\u{1F6E1}\uFE0F",name:"\u8B77\u76FE"},nitro:{id:"nitro",icon:"\u26A1",name:"\u6C2E\u6C23\u52A0\u901F"}},hd=["banana","shield","nitro","bubble"],ud=["missile","nitro","bubble","shield","banana"];function dd(r,e){let t=r<=Math.ceil(e/2)?hd:ud;return t[Math.floor(Math.random()*t.length)]}function Rc(){return{hazards:[],projectiles:[],nextId:1}}function Cc(r,e,t,i){for(let n of r.itemBoxes){if(!n.active){n.respawnTimer-=t,n.respawnTimer<=0&&(n.active=!0);continue}for(let s of e){if(s.mode!=="item"||s.finished)continue;let a=s.pos.x-n.pos.x,o=s.pos.z-n.pos.z,l=s.pos.y+.8-n.pos.y;if(a*a+o*o<4.2&&Math.abs(l)<2.4){if(n.active=!1,n.respawnTimer=4,s.itemSlots.length<2){let c=dd(s.rank,e.length);s.itemSlots.push(c),i&&i("itemPickup",s,c)}break}}}}function Ds(r,e,t,i=0,n){if(e.mode!=="item"||e.itemSlots.length===0)return!1;let s=Math.min(i,e.itemSlots.length-1),a=e.itemSlots.splice(s,1)[0];if(!a)return!1;if(a==="nitro")return qn(e),n&&n("nitro",e),!0;if(a==="shield")return e.shieldTimer=4,n&&n("shield",e),!0;if(a==="banana"){let o=-Math.sin(e.yaw)*2.6,l=-Math.cos(e.yaw)*2.6;return r.hazards.push({id:r.nextId++,type:"banana",ownerId:e.id,pos:new R(e.pos.x+o,e.pos.y+.35,e.pos.z+l),ttl:22,graceTimer:.4}),n&&n("itemUse",e,a),!0}if(a==="missile"){let o=[...t].filter(d=>d.id!==e.id&&!d.finished),l=o.find(d=>d.rank===e.rank-1)||o[0]||null,c=Math.sin(e.yaw)*2.2,h=Math.cos(e.yaw)*2.2;return r.projectiles.push({id:r.nextId++,type:"missile",ownerId:e.id,targetId:l?l.id:null,pos:new R(e.pos.x+c,e.pos.y+.85,e.pos.z+h),yaw:e.yaw,speed:72,ttl:4.5}),n&&n("itemUse",e,a),!0}if(a==="bubble"){let l=[...t].filter(c=>c.id!==e.id&&!c.finished).sort((c,h)=>c.rank-h.rank)[0];return l&&(l.shieldTimer>0?(l.shieldTimer=0,n&&n("shieldBlock",l)):l.invulnTimer<=0&&(l.bubbleTimer=1.75,l.invulnTimer=1,n&&n("bubbleHit",l,e))),n&&n("itemUse",e,a),!0}return!1}function Pc(r,e,t,i){for(let n=r.hazards.length-1;n>=0;n--){let s=r.hazards[n];if(s.ttl-=t,s.graceTimer>0&&(s.graceTimer-=t),s.ttl<=0){r.hazards.splice(n,1);continue}let a=!1;for(let o of e){if(o.id===s.ownerId&&s.graceTimer>0||o.finished)continue;let l=o.pos.x-s.pos.x,c=o.pos.z-s.pos.z;if(l*l+c*c<2.6&&Math.abs(o.pos.y-s.pos.y)<1.8){o.shieldTimer>0?(o.shieldTimer=0,i&&i("shieldBlock",o)):o.invulnTimer<=0&&(o.spinTimer=1.15,o.invulnTimer=1.2,i&&i("hit",o)),r.hazards.splice(n,1),a=!0;break}}}for(let n=r.projectiles.length-1;n>=0;n--){let s=r.projectiles[n];if(s.ttl-=t,s.ttl<=0){r.projectiles.splice(n,1);continue}let a=e.find(o=>o.id===s.targetId&&!o.finished);if(a){let o=a.pos.x-s.pos.x,l=a.pos.z-s.pos.z,h=Math.atan2(o,l)-s.yaw;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;s.yaw+=St.clamp(h,-4.5*t,4.5*t),s.pos.y=St.lerp(s.pos.y,a.pos.y+.85,Math.min(1,t*8))}s.pos.x+=Math.sin(s.yaw)*s.speed*t,s.pos.z+=Math.cos(s.yaw)*s.speed*t;for(let o of e){if(o.id===s.ownerId||o.finished)continue;let l=o.pos.x-s.pos.x,c=o.pos.z-s.pos.z;if(l*l+c*c<3.4&&Math.abs(o.pos.y-s.pos.y)<2.2){o.shieldTimer>0?(o.shieldTimer=0,i&&i("shieldBlock",o)):o.invulnTimer<=0&&(o.spinTimer=1.3,o.invulnTimer=1.4,i&&i("hit",o)),r.projectiles.splice(n,1);break}}}}var pn=[{id:"ai_1",name:"\u9583\u96FB\u963F\u8C6A",kartId:"formula",color:16007006,accent:16707722,skill:.99,lane:-2.2},{id:"ai_2",name:"\u6F02\u79FB\u5C0F\u8FA3\u6912",kartId:"banana",color:16436245,accent:3718648,skill:.96,lane:2.2},{id:"ai_3",name:"\u706B\u5C71\u767C\u53D4",kartId:"buggy",color:16347926,accent:16638023,skill:.93,lane:-.8},{id:"ai_4",name:"\u6D77\u7063\u54AA\u54AA",kartId:"bathtub",color:16317180,accent:3718648,skill:.9,lane:1.5},{id:"ai_5",name:"\u6975\u901F\u963F\u54F2",kartId:"formula",color:6514417,accent:16498468,skill:1.01,lane:.5}];function Lc(r,e,t,i,n,s){if(!r.isAI||r.finished)return;let a=Math.round(14+r.speed*.22),o=(r.trackIdx+a)%e.sampleCount,l=e.samples[o],c=r._laneOffset||0,h=l.point.clone().addScaledVector(l.normal,c);if(t&&t.hazards.length>0)for(let f of t.hazards){let v=f.pos.x-r.pos.x,M=f.pos.z-r.pos.z;if(v*v+M*M<64){let x=Math.cos(r.yaw),S=-Math.sin(r.yaw),L=v*x+M*S;h.addScaledVector(l.normal,L>0?-3:3);break}}let d=h.x-r.pos.x,u=h.z-r.pos.z,g=Math.atan2(d,u)-r.yaw;for(;g>Math.PI;)g-=Math.PI*2;for(;g<-Math.PI;)g+=Math.PI*2;let _=St.clamp(-g*2.2,-1,1);r.steerInput=_;let m=(r.trackIdx+10)%e.sampleCount,y=Math.abs(e.samples[m].curvature);r.driftHeld=y>.14&&Math.abs(_)>.35&&r.speed>24,r.brakeHeld=!1,r.mode==="speed"&&r.nitroSlots>0&&r.nitroTimer<=0&&y<.08&&(r.nitroSlots-=1,qn(r),s&&s("nitro",r)),r.mode==="item"&&r.itemSlots.length>0&&(r._aiItemCooldown=(r._aiItemCooldown||0)-n,r._aiItemCooldown<=0&&(r._aiItemCooldown=1.2+Math.random()*1.8,Ds(t,r,i,0,s)))}var Ic=[{id:"formula",name:"\u70C8\u7130 F1 \u5EE0\u8ECA",icon:"\u{1F3CE}\uFE0F",tag:"\u78B3\u7E96\u5C3E\u7FFC \xB7 \u6975\u81F4\u6D41\u7DDA",price:0,color:14427686,accent:1976635},{id:"buggy",name:"\u6C99\u7058\u8D8A\u91CE\u5409\u666E",icon:"\u{1F699}",tag:"\u9632\u6EFE\u7C60 \xB7 \u8D8A\u91CE\u5927\u80CE",price:1500,color:14251782,accent:3359061},{id:"banana",name:"\u9EC3\u91D1\u9999\u8549\u8D85\u8DD1",icon:"\u{1F34C}",tag:"\u9AD8\u5149\u70E4\u6F06 \xB7 \u60E1\u641E\u92FC\u7BA1\u5E95\u76E4",price:3500,color:16436245,accent:7421714},{id:"bathtub",name:"\u7687\u5BB6\u6309\u6469\u6D74\u7F38\u8ECA",icon:"\u{1F6C1}",tag:"\u9676\u74F7\u91C9\u9762 \xB7 \u9285\u88FD\u84EE\u84EC\u982D",price:6800,color:16317180,accent:3718648}];function jt(r){return Ic.find(e=>e.id===r)||Ic[0]}var Yn=new Ut({color:4674921,metalness:.8,roughness:.28}),Uc=new Ut({color:14870768,metalness:.95,roughness:.12}),mn=new Ut({color:1579035,metalness:.35,roughness:.45}),Dc=new Ut({color:1120295,metalness:.05,roughness:.88}),pd=new Ut({color:13358561,metalness:.88,roughness:.18}),md=new Hi({color:988970,metalness:.2,roughness:.08,clearcoat:1});function Nc(r,e,t,i=!1){let n=new yt,s=new ht(r,r,e,24);s.rotateZ(Math.PI/2);let a=new ce(s,Dc);if(n.add(a),i){let p=new nt(e*1.03,.08,.12);for(let g=0;g<10;g++){let _=g/10*Math.PI*2,m=new ce(p,Dc);m.position.set(0,Math.cos(_)*r,Math.sin(_)*r),m.rotation.x=_,a.add(m)}}let o=r*.6,l=new ht(o,o,e*1.02,18);l.rotateZ(Math.PI/2);let c=new ce(l,pd);a.add(c);let h=new nt(e*1.04,o*1.75,.06);for(let p=0;p<5;p++){let g=new ce(h,Uc);g.rotation.x=p*Math.PI/5,a.add(g)}let d=new Ut({color:t,metalness:.5,roughness:.35}),u=new ce(new nt(e*.5,r*.48,r*.36),d);return u.position.set(0,r*.18,-r*.25),n.add(u),{pivot:n,tire:a}}function Us(r){let e=new yt,t=new Ut({color:r,roughness:.6}),i=new Hi({color:r,metalness:.3,roughness:.15,clearcoat:1,clearcoatRoughness:.08}),n=new ce(new ht(.24,.28,.48,12),t);n.position.y=.24,e.add(n);let s=new ce(new ii(.36,18,14),i);s.position.y=.68,e.add(s);let a=new ce(new ii(.37,16,10,-Math.PI*.35,Math.PI*.7,Math.PI*.28,Math.PI*.32),md);return a.position.y=.68,a.rotation.y=Math.PI*.5,e.add(a),e}function fd(r,e,t=!1){let i=new ce(new nt(1.05,.12,2.05),mn);i.position.y=.28,r.add(i);let n=new ht(.05,.05,1.9,8);n.rotateX(Math.PI/2),[-.58,.58].forEach(_=>{let m=new ce(n,Yn);m.position.set(_,.32,0),r.add(m)});let s=new nt(1.62,.05,.08);[.82,-.82].forEach(_=>{let m=new ce(s,Yn);m.position.set(0,.34,_),r.add(m)});let a=new ce(new ht(.035,.04,.55,8),Yn);a.position.set(0,.66,.45),a.rotation.x=-.55,r.add(a);let o=new ce(new zi(.18,.03,8,16),mn);o.position.set(0,.86,.28),o.rotation.x=-.45,r.add(o);let l=new ht(.075,.085,.65,12);l.rotateX(Math.PI/2),[-.32,.32].forEach(_=>{let m=new ce(l,Uc);m.position.set(_,.44,-1.25),r.add(m)});let c=t?.42:.34,h=t?.46:.37,d=t?.34:.28,u=t?.4:.34,p=[[-.86,c,.82,!0,c,d],[.86,c,.82,!0,c,d],[-.9,h,-.82,!1,h,u],[.9,h,-.82,!1,h,u]],g=[];return p.forEach(([_,m,y,f,v,M])=>{let{pivot:A,tire:x}=Nc(v,M,e,t);A.position.set(_,m,y),r.add(A),g.push({pivot:A,wMesh:x,isFront:f})}),g}function Ns(r,e=3718648){let t=jt(r),i=new yt,n=new ce(new wi(1.45,20),new pt({color:0,transparent:!0,opacity:.36}));n.rotation.x=-Math.PI/2,n.position.y=.05,i.add(n);let s=new yt;i.add(s);let a=t.id==="buggy",o=fd(s,t.id==="formula"?15680580:t.color,a),l=new Hi({color:t.id==="formula"&&e!==3718648?e:t.color,metalness:t.id==="formula"?.45:.15,roughness:.18,clearcoat:1,clearcoatRoughness:.08});if(t.id==="formula"){let _=new ce(new nt(.95,.42,1.85),l);_.position.set(0,.48,.05),s.add(_);let m=new ce(new Xt(.42,1.15,16),l);m.rotation.x=Math.PI/2,m.scale.set(1.1,1,.52),m.position.set(0,.42,1.32),s.add(m);let y=new ce(new nt(1.75,.07,.36),mn);y.position.set(0,.24,1.58),s.add(y),[-.56,.56].forEach(A=>{let x=new ce(new nt(.32,.34,1.1),l);x.position.set(A,.44,-.05),s.add(x)});let f=new ce(new nt(.14,.45,.28),mn);f.position.set(0,.85,-1.05),s.add(f);let v=new ce(new nt(1.68,.1,.44),mn);v.position.set(0,1.08,-1.08),s.add(v);let M=Us(t.color);M.position.set(0,.46,-.15),s.add(M)}else if(t.id==="buggy"){let _=new ce(new nt(1.25,.48,2.05),l);_.position.set(0,.54,0),s.add(_);let m=new ce(new ht(.06,.06,1.35,10),Yn);m.rotation.z=Math.PI/2,m.position.set(0,.45,1.25),s.add(m);let y=new ht(.045,.045,1.35,8);[-.52,.52].forEach(x=>{let S=new ce(y,Yn);S.position.set(x,1.08,-.15),S.rotation.x=.22,s.add(S)});let f=new ce(new ht(.045,.045,1.15,8),Yn);f.rotation.z=Math.PI/2,f.position.set(0,1.62,-.05),s.add(f);let v=new pt({color:16707722});[-.28,.28].forEach(x=>{let S=new ce(new ht(.12,.12,.14,12),mn);S.rotation.x=Math.PI/2,S.position.set(x,1.72,.02),s.add(S);let L=new ce(new wi(.1,12),v);L.position.set(x,1.72,.1),s.add(L)});let M=Nc(.36,.24,t.accent,!0);M.pivot.rotation.y=Math.PI/2,M.pivot.position.set(0,.85,-1.15),s.add(M.pivot);let A=Us(15357964);A.position.set(0,.56,-.1),s.add(A)}else if(t.id==="banana"){let _=new on([new R(0,.58,1.55),new R(0,.42,.65),new R(0,.45,-.45),new R(0,.88,-1.38)]),m=new gr(_,28,.44,16,!1),y=new ce(m,l);y.scale.set(1.25,.85,1),s.add(y);let f=new Ut({color:4528643,roughness:.7}),v=new ce(new Xt(.18,.36,12),f);v.rotation.x=Math.PI*.42,v.position.set(0,.56,1.68),s.add(v);let M=new ce(new ht(.11,.18,.42,12),f);M.rotation.x=-.55,M.position.set(0,.98,-1.52),s.add(M);let A=new ce(new nt(1.5,.08,.34),mn);A.position.set(0,.96,-1.12),s.add(A);let x=Us(16436245);x.position.set(0,.52,-.05),s.add(x)}else{let _=new Hi({color:16777215,roughness:.08,metalness:.05,clearcoat:1,clearcoatRoughness:.05}),m=new Ut({color:16498468,metalness:.9,roughness:.18}),y=new Hi({color:14742270,roughness:.15,clearcoat:.9,transparent:!0,opacity:.9}),f=new ce(new ht(.68,.56,.62,24),_);f.scale.set(1,1,1.55),f.position.set(0,.62,.02),s.add(f);let v=new ce(new zi(.66,.075,12,28),_);v.rotation.x=Math.PI/2,v.scale.set(1,1.55,1),v.position.set(0,.93,.02),s.add(v);let M=new ce(new ht(.045,.055,.52,10),m);M.position.set(0,1.15,.88),s.add(M);let A=new ce(new Xt(.16,.22,14),m);A.rotation.x=-Math.PI*.35,A.position.set(0,1.38,.78),s.add(A);let x=new ii(.16,12,10);[[-.25,.92,.45],[.28,.95,.38],[0,.94,.62],[-.32,.91,-.35],[.3,.93,-.4]].forEach(([L,I,U])=>{let B=new ce(x,y);B.position.set(L,I,U),s.add(B)});let S=Us(3718648);S.position.set(0,.62,-.1),s.add(S)}let c=new Xt(.2,.95,10);c.rotateX(-Math.PI/2);let h=new pt({color:3718648}),d=new ce(c,h);d.position.set(-.32,.44,-1.78),d.visible=!1,s.add(d);let u=new ce(c,h);u.position.set(.32,.44,-1.78),u.visible=!1,s.add(u);let p=new ce(new ii(1.75,18,14),new pt({color:2282478,transparent:!0,opacity:.32,wireframe:!0}));p.position.y=.88,p.visible=!1,i.add(p);let g=new ce(new ii(1.85,18,14),new pt({color:6333946,transparent:!0,opacity:.45}));return g.position.y=1,g.visible=!1,i.add(g),{root:i,bodyGroup:s,wheels:o,flameL:d,flameR:u,flameMat:h,shieldMesh:p,bubbleMesh:g}}var Os=class{constructor(e){this.canvas=e;let t=navigator.maxTouchPoints>0||window.innerWidth<=960;this.renderer=new an({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t?1.5:2)),this.renderer.outputColorSpace=_t,this.scene=new kn,this.camera=new Tt(62,16/9,.5,450),this.worldGroup=new yt,this.scene.add(this.worldGroup),this.kartMeshes=new Map,this.itemBoxMeshes=[],this.hazardMeshes=new Map,this.projectileMeshes=new Map,this.sparkPool=[],this.camPos=new R(0,6,12),this.camLook=new R(0,1,0),this.currentFov=62,this._setupLights(),this._initSparkPool(),this.resize()}_setupLights(){this.hemiLight=new ws(16777215,3359061,1.25),this.scene.add(this.hemiLight),this.dirLight=new Gi(16776171,1.45),this.dirLight.position.set(60,110,45),this.scene.add(this.dirLight),this.rimLight=new Gi(9684477,.55),this.rimLight.position.set(-50,40,-60),this.scene.add(this.rimLight)}_initSparkPool(){let e=new ii(.16,6,6);for(let t=0;t<40;t++){let i=new pt({color:16498468,transparent:!0,opacity:.9}),n=new ce(e,i);n.visible=!1,this.scene.add(n),this.sparkPool.push({mesh:n,life:0,vx:0,vy:0,vz:0})}}spawnSpark(e,t){for(let i of this.sparkPool)if(i.life<=0){i.life=.28,i.mesh.position.copy(e),i.mesh.material.color.setHex(t),i.mesh.visible=!0,i.vx=(Math.random()-.5)*6,i.vy=2+Math.random()*4,i.vz=(Math.random()-.5)*6;break}}resize(){let e=this.canvas.clientWidth||window.innerWidth||800,t=this.canvas.clientHeight||window.innerHeight||450;this.renderer.setSize(e,t,!1),this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix()}clearWorld(){for(;this.worldGroup.children.length>0;){let e=this.worldGroup.children[0];this.worldGroup.remove(e)}this.kartMeshes.clear(),this.itemBoxMeshes=[],this.hazardMeshes.forEach(e=>this.scene.remove(e)),this.hazardMeshes.clear(),this.projectileMeshes.forEach(e=>this.scene.remove(e)),this.projectileMeshes.clear()}buildTrackScene(e,t){this.clearWorld();let i=e.cfg;this.scene.background=new Re(i.skyColor),this.scene.fog=new gs(i.fogColor,i.fogNear,i.fogFar);let n=new Bi(900,900),s=new pt({color:i.waterColor}),a=new ce(n,s);a.rotation.x=-Math.PI/2,a.position.y=-1.6,this.worldGroup.add(a);let o=new wi(210,48),l=new Ct({color:i.groundColor}),c=new ce(o,l);if(c.rotation.x=-Math.PI/2,c.position.set(45,-.35,5),this.worldGroup.add(c),this._buildRoadRibbon(e),i.shortcuts&&i.shortcuts.length>0&&i.shortcuts.forEach(h=>{let d=h.start.distanceTo(h.end),u=h.start.clone().add(h.end).multiplyScalar(.5),p=Math.atan2(h.end.x-h.start.x,h.end.z-h.start.z),g=new nt(h.width,.35,d),_=new Ct({color:16347926,emissive:10105874,emissiveIntensity:.45}),m=new ce(g,_);m.position.copy(u),m.position.y-=.08,m.rotation.y=p,this.worldGroup.add(m)}),this._buildStartGantry(e),e.boostPads.forEach(h=>{let d=new Bi(5.2,6.5),u=new pt({color:2282478,side:vr}),p=new ce(d,u);p.position.copy(h.pos),p.position.y+=.07,p.rotation.x=-Math.PI/2,p.rotation.z=-Math.atan2(h.tangent.x,h.tangent.z),this.worldGroup.add(p)}),t==="item"){let h=new nt(1.45,1.45,1.45);e.itemBoxes.forEach(d=>{let u=new Ts({color:16498468,emissive:16096779,emissiveIntensity:.5,transparent:!0,opacity:.92}),p=new ce(h,u);p.position.copy(d.pos),this.worldGroup.add(p),this.itemBoxMeshes.push({data:d,mesh:p})})}this._buildScenery(e)}_buildRoadRibbon(e){let t=e.samples,i=t.length,n=e.cfg,s=[],a=[],o=[],l=[],c=[],h=new Re(n.shoulderColorA),d=new Re(n.shoulderColorB);for(let m=0;m<=i;m++){let y=t[m%i],f=y.halfWidth,v=f+1.1,M=y.point.clone().addScaledVector(y.normal,-f),A=y.point.clone().addScaledVector(y.normal,f);s.push(M.x,M.y+.02,M.z),s.push(A.x,A.y+.02,A.z);let x=y.point.clone().addScaledVector(y.normal,-v),S=y.point.clone().addScaledVector(y.normal,v);o.push(x.x,x.y-.02,x.z),o.push(S.x,S.y-.02,S.z);let L=Math.floor(m/4)%2===0?h:d;if(l.push(L.r,L.g,L.b,L.r,L.g,L.b),m<i){let I=m*2;a.push(I,I+1,I+2,I+1,I+3,I+2),c.push(I,I+1,I+2,I+1,I+3,I+2)}}let u=new ct;u.setAttribute("position",new De(s,3)),u.setIndex(a),u.computeVertexNormals();let p=new Ct({color:n.roadColor,side:vr});this.worldGroup.add(new ce(u,p));let g=new ct;g.setAttribute("position",new De(o,3)),g.setAttribute("color",new De(l,3)),g.setIndex(c),g.computeVertexNormals();let _=new Ct({vertexColors:!0,side:vr});this.worldGroup.add(new ce(g,_))}_buildStartGantry(e){let t=e.samples[0],i=Math.atan2(t.tangent.x,t.tangent.z),n=new yt;n.position.copy(t.point),n.rotation.y=i;let s=t.halfWidth+.8,a=new nt(.9,6.2,.9),o=new Ct({color:16317180}),l=new ce(a,o);l.position.set(-s,3.1,0),n.add(l);let c=new ce(a,o);c.position.set(s,3.1,0),n.add(c);let h=new nt(s*2+1.2,1.4,.7),d=new Ct({color:15680580}),u=new ce(h,d);u.position.set(0,6,0),n.add(u);let p=new Bi(t.halfWidth*1.9,2.2),g=new pt({color:16317180,side:vr}),_=new ce(p,g);_.rotation.x=-Math.PI/2,_.position.y=.05,n.add(_),this.worldGroup.add(n)}_buildScenery(e){let t=e.cfg.id,i=t==="coral",n=t==="sakura",s=t==="neon",a=new ht(.28,.45,5.2,6),o=new Ct({color:n?6044193:9584654}),l=new Xt(2.6,1.6,6),c=new Ct({color:1483594}),h=new Wn(2.4,0),d=new Ct({color:16020150}),u=new Ct({color:16502760}),p=new Wn(2.8,0),g=new Ct({color:i?16478597:n?9741240:1841431}),_=new pt({color:16347926}),m=new pt({color:2282478}),y=new pt({color:15235577}),f=new nt(3.2,12,3.2),v=new Ct({color:1976635});for(let M=0;M<e.sampleCount;M+=18){let A=e.samples[M],x=M%36===0?1:-1,S=A.halfWidth+5.5+M%5,L=A.point.clone().addScaledVector(A.normal,x*S),I=e.projectPoint(L.x,L.z);if(!(Math.abs(I.lateral)<I.halfWidth+3.5))if(i){let U=new yt;U.position.set(L.x,-.3,L.z);let B=new ce(a,o);B.position.y=2.6,B.rotation.z=x*.12,U.add(B);let P=new ce(l,c);if(P.position.set(x*-.3,5.4,0),U.add(P),this.worldGroup.add(U),M%54===0){let H=new ce(p,g);H.position.set(L.x+x*3.5,.2,L.z),H.scale.set(.7,.9,.7),this.worldGroup.add(H)}}else if(n){let U=new yt;U.position.set(L.x,-.3,L.z);let B=new ce(a,o);B.position.y=2.4,B.rotation.z=x*.08,U.add(B);let P=new ce(h,M%36===0?d:u);if(P.position.set(0,5.2,0),P.scale.set(1.2,.85,1.2),U.add(P),this.worldGroup.add(U),M%54===0){let H=new ce(p,g);H.position.set(L.x+x*2.8,.4,L.z),H.scale.set(.45,.8,.45),this.worldGroup.add(H)}}else if(s){let U=new yt,B=.8+M%4*.45;U.position.set(L.x,5*B-.5,L.z);let P=new ce(f,v);P.scale.y=B,U.add(P);let H=new ce(new nt(3.35,.45,3.35),M%36===0?m:y);H.position.y=3.5*B,U.add(H),this.worldGroup.add(U)}else{let U=new ce(p,g);if(U.position.set(L.x,1.4,L.z),U.scale.set(1.1,2.2+M%3*.6,1.1),this.worldGroup.add(U),M%36===0){let B=new ce(new wi(4.2,10),_);B.rotation.x=-Math.PI/2,B.position.set(L.x+x*4.5,-.25,L.z),this.worldGroup.add(B)}}}}_createKartMesh(e){let t=Ns(e.kartId||"formula",e.color);return this.worldGroup.add(t.root),t}syncAndRender(e,t,i,n,s){for(let a of e){let o=this.kartMeshes.get(a.id);o||(o=this._createKartMesh(a),this.kartMeshes.set(a.id,o)),o.root.position.copy(a.pos),o.root.rotation.y=a.yaw,o.bodyGroup.rotation.y=a.slipAngle,o.bodyGroup.rotation.z=a.isDrifting?a.driftDir*-.09:a.steerInput*-.05;for(let c of o.wheels)c.isFront&&(c.pivot.rotation.y=-a.wheelSteer),c.wMesh.rotation.x=a.wheelSpin;let l=a.nitroTimer>0||a.miniTurboTimer>0||a.boostPadTimer>0;if(o.flameL.visible=l,o.flameR.visible=l,l){let c=.85+Math.sin(s*36)*.25;o.flameMat.color.setHex(a.nitroTimer>0?3718648:16347926),o.flameL.scale.set(1,1,c),o.flameR.scale.set(1,1,c)}if(a.isDrifting&&a.grounded&&Math.random()<.65){let c=a.driftCharge>.7?3718648:a.driftCharge>.3?16347926:16707722,h=new R(-Math.sin(a.yaw)*1.1,.25,-Math.cos(a.yaw)*1.1);this.spawnSpark(a.pos.clone().add(h),c)}o.shieldMesh.visible=a.shieldTimer>0,a.shieldTimer>0&&(o.shieldMesh.rotation.y+=n*2.2),o.bubbleMesh.visible=a.bubbleTimer>0,a.bubbleTimer>0?o.bodyGroup.position.y=Math.sin(s*8)*.22+.35:o.bodyGroup.position.y=0}for(let a of this.itemBoxMeshes)a.mesh.visible=a.data.active,a.data.active&&(a.mesh.rotation.y+=n*2.2,a.mesh.rotation.x+=n*1.1,a.mesh.position.y=a.data.pos.y+Math.sin(s*3.5+a.data.s*10)*.2);for(let a of this.sparkPool)a.life>0&&(a.life-=n,a.mesh.position.x+=a.vx*n,a.mesh.position.y+=a.vy*n,a.mesh.position.z+=a.vz*n,a.vy-=14*n,a.life<=0&&(a.mesh.visible=!1));if(this._syncDynamicEntities(i),t){let a=Math.sin(t.yaw),o=Math.cos(t.yaw),l=7.4,c=3.6,h=new R(t.pos.x-a*l,t.pos.y+c,t.pos.z-o*l),d=new R(t.pos.x+a*6,t.pos.y+1.2,t.pos.z+o*6);this.camPos.lerp(h,Math.min(1,n*10)),this.camLook.lerp(d,Math.min(1,n*14)),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLook);let u=t.nitroTimer>0?74:t.miniTurboTimer>0||t.boostPadTimer>0?68:62;this.currentFov=St.lerp(this.currentFov,u,Math.min(1,n*8)),Math.abs(this.camera.fov-this.currentFov)>.05&&(this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix())}this.renderer.render(this.scene,this.camera)}_syncDynamicEntities(e){if(!e)return;let t=new Set(e.hazards.map(n=>n.id));for(let[n,s]of this.hazardMeshes.entries())t.has(n)||(this.scene.remove(s),this.hazardMeshes.delete(n));for(let n of e.hazards)if(!this.hazardMeshes.has(n.id)){let s=new ce(new Xt(.55,.9,8),new Ct({color:16436245}));s.position.copy(n.pos),this.scene.add(s),this.hazardMeshes.set(n.id,s)}let i=new Set(e.projectiles.map(n=>n.id));for(let[n,s]of this.projectileMeshes.entries())i.has(n)||(this.scene.remove(s),this.projectileMeshes.delete(n));for(let n of e.projectiles){let s=this.projectileMeshes.get(n.id);if(!s){let a=new Xt(.45,1.4,8);a.rotateX(Math.PI/2),s=new ce(a,new pt({color:15680580})),this.scene.add(s),this.projectileMeshes.set(n.id,s)}s.position.copy(n.pos),s.rotation.y=n.yaw}}};var gd="https://playground-e67f0-default-rtdb.asia-southeast1.firebasedatabase.app";function _d(){let r=[window.TOWER_RTDB_URL,window.firebaseConfig&&window.firebaseConfig.databaseURL,(()=>{try{return localStorage.getItem("tower_rtdb_url")||""}catch{return""}})(),gd];for(let e of r)if(typeof e=="string"&&/^https:\/\/.+\.firebaseio\.com|^https:\/\/.+\.firebasedatabase\.app/i.test(e.trim()))return e.trim().replace(/\/+$/,"");return""}var Fs=class{constructor(){this.rtdbUrl=_d(),this.isRtdbReady=!!this.rtdbUrl,this.roomCode="",this.playerId="",this.isHost=!1,this.roomData=null,this.pollTimer=null,this.raceSyncTimer=null,this.racePollTimer=null,this.onRoomUpdate=null,this.onRemoteRaceUpdate=null,this._pushBusy=!1,this._pollBusy=!1,this.bc=null;try{typeof BroadcastChannel<"u"&&(this.bc=new BroadcastChannel("tower_kart_rooms_v1"),this.bc.onmessage=e=>{let t=e&&e.data;!t||!this.roomCode||t.roomCode!==this.roomCode||(t.type==="ROOM_STATE"&&t.roomData?(this.roomData=t.roomData,this.onRoomUpdate&&this.onRoomUpdate(this.roomData)):t.type==="RACE_STATE"&&this.onRemoteRaceUpdate&&this.onRemoteRaceUpdate({players:t.players||null,ai:t.ai||null}))})}catch{}}genRoomCode(){return String(Math.floor(1e5+Math.random()*9e5))}async _rtdbPut(e,t){if(!this.rtdbUrl)return null;let i=await fetch(`${this.rtdbUrl}/${e}.json`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(!i.ok)throw new Error(`RTDB PUT ${i.status}`);return i.json()}async _rtdbPatch(e,t){if(!this.rtdbUrl)return null;let i=await fetch(`${this.rtdbUrl}/${e}.json`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(!i.ok)throw new Error(`RTDB PATCH ${i.status}`);return i.json()}async _rtdbGet(e){if(!this.rtdbUrl)return null;let t=await fetch(`${this.rtdbUrl}/${e}.json`);return t.ok?t.json():null}async createRoom({hostId:e,hostName:t,kartId:i="formula",trackId:n,mode:s,entryFee:a,aiCount:o=3}){this.cleanup();let l=this.genRoomCode();this.roomCode=l,this.playerId=e,this.isHost=!0;let c=Date.now();if(this.roomData={code:l,hostId:e,trackId:n,mode:s,entryFee:a,status:"waiting",aiCount:o,createdAt:c,updatedAt:c,players:{[e]:{id:e,name:t,kartId:i,ready:!0,isHost:!0,joinedAt:c}}},this.isRtdbReady)try{await this._rtdbPut(`kartRooms/${l}`,this.roomData),this._startPolling()}catch{this.isRtdbReady=!1}return this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData),this.roomData}async joinRoom(e,{playerId:t,playerName:i,kartId:n="formula"}){let s=String(e||"").trim();if(!/^\d{6}$/.test(s))return{ok:!1,error:"\u8ACB\u8F38\u5165 6 \u4F4D\u6578\u623F\u865F"};if(this.cleanup(),this.roomCode=s,this.playerId=t,this.isHost=!1,this.isRtdbReady)try{let o=await this._rtdbGet(`kartRooms/${s}`);if(!o||!o.code)return{ok:!1,error:"\u627E\u4E0D\u5230\u8A72\u623F\u9593\u6216\u5DF2\u7D50\u675F"};let l=Date.now(),c={id:t,name:i,kartId:n,ready:!0,isHost:!1,joinedAt:l};return await this._rtdbPut(`kartRooms/${s}/players/${t}`,c),o.players=o.players||{},o.players[t]=c,this.roomData=o,this._startPolling(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData),{ok:!0,room:this.roomData}}catch{return{ok:!1,error:"\u9023\u7DDA\u5931\u6557\uFF0C\u5DF2\u5207\u63DB\u55AE\u4EBA AI \u6A21\u5F0F"}}let a=Date.now();return this.isHost=!0,this.roomData={code:s,hostId:t,trackId:"coral",mode:"speed",entryFee:0,status:"waiting",aiCount:3,createdAt:a,updatedAt:a,players:{[t]:{id:t,name:i,ready:!0,isHost:!0,joinedAt:a}}},this.onRoomUpdate&&this.onRoomUpdate(this.roomData),{ok:!0,room:this.roomData,fallbackSolo:!0}}async updateRoomConfig(e){if(this.roomData){if(Object.assign(this.roomData,e,{updatedAt:Date.now()}),this.isRtdbReady&&this.roomCode)try{await this._rtdbPatch(`kartRooms/${this.roomCode}`,e)}catch{}this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData)}}async fillAI(e=3){await this.updateRoomConfig({aiCount:Math.max(1,Math.min(5,e))})}async startRace(){if(this.isRtdbReady&&this.roomCode)try{await this._rtdbPut(`kartRooms/${this.roomCode}/raceState`,null),await this._rtdbPut(`kartRooms/${this.roomCode}/aiState`,null)}catch{}await this.updateRoomConfig({status:"racing",startedAt:Date.now()})}async resetRoomToWaiting(){this.stopRaceSync(),this.roomData&&await this.updateRoomConfig({status:"waiting"})}startRaceSync(e,t){if(this.stopRaceSync(),this.onRemoteRaceUpdate=t,!this.roomCode||!this.playerId)return;this._ssePlayers={},this._sseAi={};let i=!1,n=(l,c,h,d)=>{let u=String(c||"/").replace(/^\/+|\/+$/g,"");if(!u){d&&h&&typeof h=="object"?Object.assign(l,h):(Object.keys(l).forEach(_=>delete l[_]),h&&typeof h=="object"&&Object.assign(l,h));return}let p=u.split("/"),g=p[0];p.length===1?h===null?delete l[g]:d&&h&&typeof h=="object"&&l[g]&&typeof l[g]=="object"?Object.assign(l[g],h):l[g]=h:p.length>=2&&((!l[g]||typeof l[g]!="object")&&(l[g]={}),h===null?delete l[g][p[1]]:l[g][p[1]]=h)},s=(l,c,h)=>{if(typeof EventSource>"u"||!this.isRtdbReady)return null;try{let d=new EventSource(`${this.rtdbUrl}/kartRooms/${this.roomCode}/${l}.json`),u=(p,g)=>{try{let _=JSON.parse(p.data);if(!_||typeof _!="object")return;n(c,_.path,_.data,g),i=!0,this.onRemoteRaceUpdate&&this.onRemoteRaceUpdate(h?{players:null,ai:c}:{players:c,ai:null})}catch{}};return d.addEventListener("put",p=>u(p,!1)),d.addEventListener("patch",p=>u(p,!0)),d.onerror=()=>{i=!1},d}catch{return null}};this.isRtdbReady&&(this._raceEs=s("raceState",this._ssePlayers,!1),this.isHost||(this._aiEs=s("aiState",this._sseAi,!0)));let a=async()=>{if(!this.roomCode||!this.playerId||this._pushBusy)return;let l=e?e():null;if(l){if(this.bc)try{this.bc.postMessage({type:"RACE_STATE",roomCode:this.roomCode,players:{[this.playerId]:l.player},ai:this.isHost&&l.ai?l.ai:null})}catch{}if(this.isRtdbReady){this._pushBusy=!0;try{await this._rtdbPut(`kartRooms/${this.roomCode}/raceState/${this.playerId}`,l.player),this.isHost&&l.ai&&await this._rtdbPut(`kartRooms/${this.roomCode}/aiState`,l.ai)}catch{}finally{this._pushBusy=!1}}}},o=async()=>{if(!(!this.roomCode||!this.isRtdbReady||this._pollBusy||i)){this._pollBusy=!0;try{let[l,c]=await Promise.all([this._rtdbGet(`kartRooms/${this.roomCode}/raceState`),this.isHost?Promise.resolve(null):this._rtdbGet(`kartRooms/${this.roomCode}/aiState`)]);this.onRemoteRaceUpdate&&(l||c)&&this.onRemoteRaceUpdate({players:l||null,ai:c||null})}catch{}finally{this._pollBusy=!1}}};this.raceSyncTimer=setInterval(a,65),this.isRtdbReady&&(this.racePollTimer=setInterval(o,350))}stopRaceSync(){if(this._raceEs){try{this._raceEs.close()}catch{}this._raceEs=null}if(this._aiEs){try{this._aiEs.close()}catch{}this._aiEs=null}this.raceSyncTimer&&(clearInterval(this.raceSyncTimer),this.raceSyncTimer=null),this.racePollTimer&&(clearInterval(this.racePollTimer),this.racePollTimer=null),this.onRemoteRaceUpdate=null,this._pushBusy=!1,this._pollBusy=!1}async leaveRoom(){let e=this.roomCode,t=this.playerId;if(this.isRtdbReady&&e&&t)try{await this._rtdbPut(`kartRooms/${e}/players/${t}`,null)}catch{}this.cleanup()}_broadcastLocal(){if(this.bc&&this.roomData)try{this.bc.postMessage({type:"ROOM_STATE",roomCode:this.roomCode,roomData:this.roomData})}catch{}}_startPolling(){this.pollTimer&&clearInterval(this.pollTimer),!(!this.isRtdbReady||!this.roomCode)&&(this.pollTimer=setInterval(async()=>{if(this.roomCode)try{let e=await this._rtdbGet(`kartRooms/${this.roomCode}`);e&&(this.roomData=e,this.onRoomUpdate&&this.onRoomUpdate(this.roomData))}catch{}},1500))}cleanup(){this.stopRaceSync(),this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null),this.roomCode="",this.playerId="",this.isHost=!1,this.roomData=null}};var Co=class{constructor(){this.ctx=null;try{this.muted=localStorage.getItem("tower_kart_muted")==="1"}catch{this.muted=!1}}ensureCtx(){if(this.muted)return null;if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}setMuted(e){this.muted=!!e;try{localStorage.setItem("tower_kart_muted",this.muted?"1":"0")}catch{}}tone(e,t=.08,i="sine",n=.12,s=0,a=null){let o=this.ensureCtx();if(!o)return;let l=o.currentTime+s,c=o.createOscillator(),h=o.createGain();c.type=i,c.frequency.setValueAtTime(e,l),a!==null&&c.frequency.exponentialRampToValueAtTime(Math.max(20,a),l+t),h.gain.setValueAtTime(n,l),h.gain.exponentialRampToValueAtTime(.001,l+t),c.connect(h),h.connect(o.destination),c.start(l),c.stop(l+t+.02)}countdown(e=!1){e?this.tone(880,.28,"triangle",.18,0,1174):this.tone(440,.14,"sine",.14)}driftTick(){this.tone(240+Math.random()*80,.04,"sawtooth",.03)}miniTurbo(){this.tone(360,.18,"sawtooth",.12,0,720),this.tone(540,.14,"triangle",.1,.03,960)}nitro(){this.tone(280,.35,"sawtooth",.14,0,920),this.tone(420,.35,"triangle",.12,.04,1280)}boostPad(){this.tone(520,.2,"triangle",.14,0,1040)}itemPickup(){this.tone(587,.07,"sine",.12,0),this.tone(880,.12,"sine",.12,.06)}itemUse(){this.tone(660,.1,"triangle",.12,0,440)}hit(){this.tone(180,.25,"sawtooth",.16,0,65)}shieldBlock(){this.tone(740,.12,"sine",.14,0,1100)}lap(){this.tone(523,.1,"triangle",.14,0),this.tone(659,.1,"triangle",.14,.08),this.tone(784,.18,"triangle",.16,.16)}finish(e=1){e===1?[523,659,784,1046].forEach((t,i)=>{this.tone(t,.22,"triangle",.15,i*.09)}):[440,523,659].forEach((t,i)=>{this.tone(t,.18,"sine",.12,i*.1)})}},dt=new Co;(function(){"use strict";function r(N,b=""){try{return localStorage.getItem(N)||b}catch{return b}}function e(N,b){try{localStorage.setItem(N,b)}catch{}}function t(){let N=new Date;return`${String(N.getHours()).padStart(2,"0")}:${String(N.getMinutes()).padStart(2,"0")}`}function i(N){let b=Math.max(0,Math.floor(N)),Z=Math.floor(b/6e4),ge=Math.floor(b%6e4/1e3),xe=Math.floor(b%1e3/10);return`${String(Z).padStart(2,"0")}:${String(ge).padStart(2,"0")}.${String(xe).padStart(2,"0")}`}function n(N){return N===1?"1st":N===2?"2nd":N===3?"3rd":`${N}th`}let s={id:r("tower_guest_id","")||`guest_${Math.random().toString(36).slice(2,8)}`,towerPlayerId:r("tower_active_auth_id",""),isAuthenticated:!1,nickname:"\u9B3C\u5CF6\u8ECA\u624B",coins:500,logs:[],ownedKarts:["formula"]};e("tower_guest_id",s.id);function a(){return s.towerPlayerId?`tower_profile_mirror_v1_${s.towerPlayerId}`:`tower_guest_mirror_v1_${s.id}`}function o(N){let b=jt(N);return b.price<=0?!0:Array.isArray(s.ownedKarts)&&s.ownedKarts.includes(b.id)}function l(N){let b=new Set(["formula"]);Array.isArray(N)&&N.forEach(Z=>{typeof Z=="string"&&Z.startsWith("kart_")&&b.add(Z.slice(5))}),s.ownedKarts=Array.from(b)}function c(){try{let N=r(a(),"");if(N){let b=JSON.parse(N);b.nickname&&(s.nickname=String(b.nickname).slice(0,12)),Number.isFinite(Number(b.coins))&&(s.coins=Math.max(0,Math.round(Number(b.coins)))),Array.isArray(b.logs)&&(s.logs=b.logs.slice(0,30)),Array.isArray(b.ownedKarts)&&(s.ownedKarts=Array.from(new Set(["formula",...b.ownedKarts])))}}catch{}I(),he()}function h(){e(a(),JSON.stringify({nickname:s.nickname,coins:s.coins,logs:s.logs.slice(0,30),ownedKarts:s.ownedKarts}))}function d(N=!0){h(),I();try{window.parent&&window.parent!==window&&window.parent.postMessage({type:"TOWER_CHILD_PROFILE_SYNC",coins:s.coins,nickname:s.nickname,logs:s.logs,persistCloud:N,fromAuth:s.isAuthenticated,expectedPlayerId:s.towerPlayerId||""},"*")}catch{}}function u(N,b){let Z=Math.round(Number(N)||0);s.coins=Math.max(0,s.coins+Z),s.logs.unshift({floor:"5F",reason:b,delta:Z,time:t()}),s.logs=s.logs.slice(0,30),d(!0)}function p(N){try{if(window.parent&&window.parent!==window)return window.parent.postMessage(N,"*"),!0}catch{}return!1}function g(N="lobby",b="",Z=0){p({type:"TOWER_CHILD_PRESENCE_UPDATE",floor:"5F",gameName:"\u9B3C\u5CF6\u5361\u4E01\u8ECA",status:N,roomCode:b,entryFee:Z})}let _={view:"lobby",trackId:"coral",mode:"speed",kartId:jt(r("tower_kart_selected_id","formula")).id,entryFee:0,aiCount:3,autoMiniTurbo:r("tower_kart_auto_mt","0")==="1"},m=new Fs,y=null,f=null,v=0,M={left:!1,right:!1,touchSteer:0,drift:!1,brake:!1};function A(){if(M.touchSteer!==0)return M.touchSteer;let N=0;return M.left&&(N-=1),M.right&&(N+=1),N}let x=N=>document.getElementById(N),S=null;function L(N){let b=x("kartToast");b&&(b.textContent=N,b.classList.add("show"),S&&clearTimeout(S),S=setTimeout(()=>b.classList.remove("show"),2e3))}function I(){let N=x("lobbyCoinValue"),b=x("lobbyNickValue");N&&(N.textContent=String(s.coins)),b&&(b.textContent=s.nickname||"\u9B3C\u5CF6\u8ECA\u624B")}function U(){let N=x("rtdbStatusBadge");N&&(m.isRtdbReady?(N.textContent="\u{1F310} \u96F2\u7AEF\u9023\u7DDA\u623F\u9593\u5C31\u7DD2",N.className="rtdb-badge online"):(N.textContent="\u{1F916} \u55AE\u4EBA / AI \u6A21\u5F0F\uFF08RTDB \u672A\u8A2D\u5B9A\uFF09",N.className="rtdb-badge fallback"))}function B(){let N=x("roomWaitingPanel"),b=x("lobbySetupGrid");if(!N||!b)return;if(!m.roomData){N.style.display="none",b.style.display="grid";return}b.style.display="none",N.style.display="block";let Z=m.roomData,ge=dn[Z.trackId]||dn.coral;x("roomCodeDisplay").textContent=Z.code,x("roomTrackDisplay").textContent=ge.name;let xe=x("roomTrackSub");xe&&(xe.textContent=ge.subtitle||""),x("roomModeDisplay").textContent=Z.mode==="item"?"\u{1F381} \u9053\u5177\u6A21\u5F0F":"\u{1F3C1} \u7AF6\u901F\u6A21\u5F0F",x("roomFeeDisplay").textContent=Z.entryFee>0?`${Z.entryFee} \u{1FA99} \u5F69\u6C60\u8CFD`:"\u514D\u8CBB\u7DF4\u8ECA / AI \u8CFD";let Ce=x("roomPrizeNote");Ce&&(Ce.textContent=Z.entryFee>0?`\u{1F3C6} \u524D\u5169\u540D\u5206\u5F69\u6C60 70% / 30%\uFF08\u6BCF\u5E2D ${Z.entryFee} \u{1FA99}\uFF09`:"\u{1F3DD}\uFE0F \u7DF4\u7FD2\u8CFD\u734E\u52F5\uFF1A\u51A0\u8ECD +30 / \u4E9E\u8ECD +15 / \u5B63\u8ECD +10 \u{1FA99}");let Ue=s.towerPlayerId||s.id,ue=x("roomPlayersList"),pe=Object.values(Z.players||{}).sort((ze,Se)=>{let Te=Number(ze.joinedAt||0)-Number(Se.joinedAt||0);return Te!==0?Te:String(ze.id||"").localeCompare(String(Se.id||""))}),we=Math.min(6,pe.length+(Z.aiCount||3)),Ae=Math.max(0,we-pe.length),et=x("roomCountBadge");et&&(et.textContent=`\u771F\u4EBA ${pe.length} \u540D \xB7 \u5171 ${we} \u5E2D\u51FA\u8CFD`);let Ge=1,Qe=pe.map(ze=>{let Se=jt(ze.kartId||"formula"),Te=String(ze.id)===String(Ue),di=ze.isHost?'<span class="slot-tag host">\u{1F451} \u623F\u4E3B</span>':'<span class="slot-tag ready">\u2705 \u5C31\u7DD2</span>';return`
        <div class="paddock-card player${Te?" is-me":""}">
          <div class="paddock-top">
            <span class="seat-num">P${Ge++}</span>
            ${di}
          </div>
          <div class="paddock-kart">
            <span class="paddock-kart-ico">${Se.icon}</span>
            <span class="paddock-kart-name">${Se.name}</span>
          </div>
          <div class="paddock-driver">${Te?"\u2B50 ":""}${D(ze.name||"\u9B3C\u5CF6\u8ECA\u624B")}</div>
        </div>
      `}).join("");for(let ze=0;ze<Ae;ze++){let Se=pn[ze%pn.length],Te=jt(Se.kartId);Qe+=`
        <div class="paddock-card ai">
          <div class="paddock-top">
            <span class="seat-num">P${Ge++}</span>
            <span class="slot-tag ai">\u{1F916} AI</span>
          </div>
          <div class="paddock-kart">
            <span class="paddock-kart-ico">${Te.icon}</span>
            <span class="paddock-kart-name">${Te.name}</span>
          </div>
          <div class="paddock-driver">${D(Se.name)}</div>
        </div>
      `}for(;Ge<=6;)Qe+=`
        <button type="button" class="paddock-card empty" onclick="KartApp.openInviteModal()">
          <span class="seat-num">P${Ge++}</span>
          <span>\uFF0B \u9080\u8ACB\u5CF6\u53CB</span>
        </button>
      `;ue.innerHTML=Qe;let tt=x("btnFillAI"),Pe=x("btnStartRoomRace"),Fe=x("roomGuestWaitHint");tt&&(tt.style.display=m.isHost?"":"none"),Pe&&(Pe.style.display=m.isHost?"":"none"),Fe&&(Fe.style.display=m.isHost?"none":"")}m.onRoomUpdate=N=>{B(),N&&N.status==="racing"&&_.view!=="race"&&ee({trackId:N.trackId||_.trackId,mode:N.mode||_.mode,entryFee:Number(N.entryFee)||0,aiCount:Number(N.aiCount)||3,roomCode:N.code})};function P(N){_.trackId=dn[N]?N:"coral",document.querySelectorAll("[data-track]").forEach(b=>{b.classList.toggle("active",b.getAttribute("data-track")===_.trackId)})}function H(N){_.mode=N==="item"?"item":"speed",document.querySelectorAll("[data-mode]").forEach(b=>{b.classList.toggle("active",b.getAttribute("data-mode")===_.mode)})}function V(N){_.entryFee=[0,50,200].includes(Number(N))?Number(N):0,document.querySelectorAll("[data-fee]").forEach(b=>{b.classList.toggle("active",Number(b.getAttribute("data-fee"))===_.entryFee)})}function se(N){_.aiCount=Math.max(3,Math.min(5,Number(N)||3)),document.querySelectorAll("[data-ai]").forEach(b=>{b.classList.toggle("active",Number(b.getAttribute("data-ai"))===_.aiCount)})}function he(){o(_.kartId)||(_.kartId="formula",e("tower_kart_selected_id","formula")),document.querySelectorAll("[data-kart]").forEach(N=>{let b=N.getAttribute("data-kart"),Z=jt(b),ge=o(b),xe=ge&&b===_.kartId;N.classList.toggle("active",xe),N.classList.toggle("locked",!ge);let Ce=N.querySelector(".kart-price-badge");Ce||(Ce=document.createElement("div"),Ce.className="kart-price-badge",N.appendChild(Ce)),ge?xe?(Ce.textContent="\u2705 \u99D5\u99DB\u4E2D",Ce.className="kart-price-badge equipped"):(Ce.textContent="\u5DF2\u64C1\u6709",Ce.className="kart-price-badge owned"):(Ce.textContent=`\u{1F512} \u{1F4B0}${Z.price.toLocaleString()}`,Ce.className="kart-price-badge locked")}),Ee(_.kartId)}function ie(N){let b=jt(N);if(!o(b.id)){if(s.coins<b.price){L(`\u26A0\uFE0F \u7A7A\u5CF6\u91D1\u5E63\u4E0D\u8DB3\uFF08\u89E3\u9396\u300C${b.name}\u300D\u9700\u8981 \u{1F4B0}${b.price.toLocaleString()}\uFF0C\u76EE\u524D \u{1F4B0}${s.coins.toLocaleString()}\uFF09`);return}if(!window.confirm(`\u662F\u5426\u82B1\u8CBB \u{1F4B0}${b.price.toLocaleString()} \u8CFC\u8CB7\u300C${b.icon} ${b.name}\u300D\uFF1F`))return;!!(window.parent&&window.parent!==window)?(window.parent.postMessage({type:"TOWER_UNLOCK_KART",kartId:b.id,price:b.price,name:b.name},"*"),s.coins=Math.max(0,s.coins-b.price),s.ownedKarts=Array.from(new Set([...s.ownedKarts,b.id])),_.kartId=b.id,e("tower_kart_selected_id",_.kartId),h(),I(),he(),L(`\u{1F389} \u5DF2\u8CFC\u8CB7\u4E26\u88DD\u5099\u300C${b.icon} ${b.name}\u300D\uFF01`)):(u(-b.price,`\u8CFC\u8CB7\u5361\u4E01\u8ECA\uFF1A${b.name}`),s.ownedKarts=Array.from(new Set([...s.ownedKarts,b.id])),_.kartId=b.id,e("tower_kart_selected_id",_.kartId),h(),he(),L(`\u{1F389} \u5DF2\u8CFC\u8CB7\u4E26\u88DD\u5099\u300C${b.icon} ${b.name}\u300D\uFF01`));return}_.kartId=b.id,e("tower_kart_selected_id",_.kartId),he()}function Y(N){return N>0&&s.coins<N?(L(`\u26A0\uFE0F \u7A7A\u5CF6\u91D1\u5E63\u4E0D\u8DB3\uFF08\u8CFD\u9053\u5E95\u6CE8\u9700\u8981 ${N} \u{1FA99}\uFF0C\u76EE\u524D ${s.coins} \u{1FA99}\uFF09`),!1):!0}function ne(){if(!o(_.kartId)){L("\u26A0\uFE0F \u8ACB\u5148\u89E3\u9396\u6216\u9078\u64C7\u5DF2\u64C1\u6709\u7684\u8ECA\u8F1B\uFF01");return}Y(_.entryFee)&&ee({trackId:_.trackId,mode:_.mode,entryFee:_.entryFee,aiCount:_.aiCount})}async function k(){if(!o(_.kartId)){L("\u26A0\uFE0F \u8ACB\u5148\u89E3\u9396\u6216\u9078\u64C7\u5DF2\u64C1\u6709\u7684\u8ECA\u8F1B\uFF01");return}if(!Y(_.entryFee))return;let N=s.towerPlayerId||s.id;await m.createRoom({hostId:N,hostName:s.nickname||"\u9B3C\u5CF6\u8ECA\u624B",kartId:_.kartId,trackId:_.trackId,mode:_.mode,entryFee:_.entryFee,aiCount:_.aiCount}),g("waiting",m.roomCode,_.entryFee),L(`\u{1F388} \u5DF2\u958B\u555F\u6D6E\u7A7A\u5CF6\u8CFD\u9053\u623F ${m.roomCode}`)}async function K(N){let b=String(N||x("joinCodeInput")?.value||"").trim();if(!b)return;_.view==="race"&&Ie(),m.roomCode&&m.roomCode!==b&&await m.leaveRoom();let Z=s.towerPlayerId||s.id,ge=await m.joinRoom(b,{playerId:Z,playerName:s.nickname||"\u9B3C\u5CF6\u8ECA\u624B",kartId:_.kartId});if(!ge.ok){L(`\u26A0\uFE0F ${ge.error}`);return}ge.fallbackSolo?L(`\u{1F916} \u5DF2\u958B\u555F\u672C\u6A5F AI \u7DF4\u8ECA\u623F ${b}`):L(`\u{1F388} \u5DF2\u767B\u5CF6\u52A0\u5165\u8CFD\u9053\u623F ${b}`)}async function fe(){await m.leaveRoom(),B(),g("lobby","",0)}function w(){let N=m.roomCode||x("roomCodeDisplay")?.textContent||"";if(!(!N||N==="000000"))try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(N);else{let b=document.createElement("textarea");b.value=N,document.body.appendChild(b),b.select(),document.execCommand("copy"),b.remove()}L(`\u{1F4CB} \u5DF2\u8907\u88FD\u623F\u865F ${N}\uFF01\u5FEB\u50B3\u7D66\u597D\u53CB\u5427`)}catch{L(`\u{1F388} \u623F\u865F\uFF1A${N}`)}}let T=[],z=new Map,J=null;function D(N){return String(N??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function q(){let N=x("inviteModal"),b=x("kartInviteFriendsContainer"),Z=x("kartInviteRoomCode");if(Z&&(Z.textContent=m.roomCode||"------"),N&&N.classList.add("open"),!!b){if(!s.isAuthenticated){b.innerHTML=`
        <div style="font-size:0.84rem;color:#fde68a;background:rgba(245,158,11,0.14);border:1px solid rgba(251,191,36,0.4);border-radius:12px;padding:12px;line-height:1.55;">
          <p style="margin:0 0 8px;">\u{1F512} \u767B\u5165\u300C\u7A7A\u5CF6\u901A\u884C\u8B49\u300D\u5F8C\uFF0C\u5373\u53EF\u76F4\u63A5\u5411\u7DDA\u4E0A\u5CF6\u53CB\u767C\u9001\u300C\u{1F388} \u79D2\u767B\u5CF6\u300D\u5373\u6642\u5C0D\u6230\u9080\u8ACB\uFF01</p>
          <p style="margin:0;color:#cbd5e1;font-size:0.78rem;">\uFF08\u65C5\u4EBA\u8A2A\u5BA2\u4ECD\u53EF\u9EDE\u4E0A\u65B9\u300C\u{1F4CB} \u8907\u88FD\u623F\u865F\u300D\u50B3\u7D66\u670B\u53CB\u8F38\u5165\u52A0\u5165\uFF09</p>
        </div>`;return}b.innerHTML='<div style="font-size:0.84rem;color:#94a3b8;text-align:center;padding:14px;">\u8F09\u5165\u7A7A\u5CF6\u597D\u53CB\u4E2D...</div>',p({type:"TOWER_REQUEST_FRIENDS_STATUS"})||(b.innerHTML='<div style="font-size:0.84rem;color:#cbd5e1;text-align:center;padding:14px;">\u8ACB\u5F9E\u300C\u{1F388} \u904A\u6232\u4E16\u754C\u5927\u6A13\u300D\u9032\u5165 5F \u9B3C\u5CF6\u5361\u4E01\u8ECA\u4EE5\u8B80\u53D6\u7A7A\u5CF6\u597D\u53CB\u5217\u8868\uFF0C\u6216\u76F4\u63A5\u8907\u88FD\u4E0A\u65B9 6 \u78BC\u623F\u865F\u50B3\u7D66\u670B\u53CB\uFF01</div>')}}function O(){x("inviteModal")?.classList.remove("open")}function F(){let N=x("kartInviteFriendsContainer");if(!N||!s.isAuthenticated)return;if(!T.length){N.innerHTML='<div style="font-size:0.84rem;color:#cbd5e1;text-align:center;padding:14px;">\u76EE\u524D\u5C1A\u7121\u7A7A\u5CF6\u597D\u53CB\uFF01\u53EF\u56DE\u300C\u{1F388} \u7A7A\u5CF6\u5EE3\u5834 \u2192 \u{1F465} \u597D\u53CB\u300D\u65B0\u589E\u3002</div>';return}let b=Date.now(),Z=T.slice().sort((Ue,ue)=>{let pe=Ue.presence&&Ue.presence.status!=="offline"&&b-Number(Ue.presence.updatedAt||0)<75e3;return(ue.presence&&ue.presence.status!=="offline"&&b-Number(ue.presence.updatedAt||0)<75e3?1:0)-(pe?1:0)}),ge=!1,xe=`
      <div style="display:flex;align-items:center;justify-content:space-between;font-size:0.74rem;color:#94a3b8;padding:0 2px 4px;">
        <span>\u9EDE\u64CA\u300C\u{1F388} \u9080\u8ACB\u767B\u5CF6\u300D\uFF0C\u5C0D\u65B9\u756B\u9762\u5C07\u7ACB\u5373\u98C4\u51FA\u901A\u77E5</span>
        <button type="button" style="border:none;background:transparent;color:#38bdf8;font-weight:800;font-size:0.76rem;cursor:pointer;" onclick="KartApp.openInviteModal()">\u{1F504} \u91CD\u65B0\u6574\u7406</button>
      </div>`,Ce=Z.map(Ue=>{let ue=String(Ue.accountId||"").trim(),pe=Ue.nickname||ue,we=Ue.presence||{},Ae=!!(we&&we.status!=="offline"&&we.updatedAt&&b-Number(we.updatedAt)<75e3),et=Ae&&we.status==="waiting"&&String(we.roomCode||"")===String(m.roomCode||""),Ge=we.floor==="5F"?"\u9B3C\u5CF6\u5361\u4E01\u8ECA":we.floor==="4F"?"\u6578\u7368\u53E4\u5CF6":we.floor==="3F"?"\u9F8D\u9580\u7A7A\u5CF6":we.floor==="2F"?"\u62C9\u5BC6\u6D6E\u7A7A\u5CF6":we.floor==="1F"?"\u6C42\u751F\u71DF\u5730":"\u7A7A\u5CF6\u5EE3\u5834",Qe=Ae?et?`\u{1F7E2} \u5DF2\u5728\u672C\u8CFD\u9053\u623F (${m.roomCode})`:we.status==="playing"?`\u{1F3AE} ${Ge} \u5C0D\u6230\u9032\u884C\u4E2D`:we.status==="waiting"&&we.roomCode?`\u{1F7E2} ${Ge} \u7B49\u5F85\u5BA4 (\u623F\u865F ${we.roomCode})`:`\u{1F7E2} \u6F2B\u904A\u65BC ${we.gameName==="\u904A\u6232\u4E16\u754C\u5927\u6A13"?"\u7A7A\u5CF6\u5EE3\u5834":we.gameName||Ge}`:"\u26AB \u96E2\u7DDA\uFF08\u4ECD\u53EF\u634E\u51FA\u9080\u8ACB\uFF09",tt=`${m.roomCode}_${ue}`,Pe=Number(z.get(tt)||0),Fe=Pe>0?8e3-(b-Pe):0,ze=Fe>0,Se=Pe>0;ze&&(ge=!0);let Te="";return et?Te='<button type="button" class="btn-secondary btn-xs" disabled>\u{1F3DD}\uFE0F \u540C\u623F\u4E2D</button>':ze?Te=`<button type="button" class="btn-secondary btn-xs" style="color:#34d399;border-color:rgba(52,211,153,0.45);" disabled>\u2705 \u5DF2\u9001\u51FA (${Math.ceil(Fe/1e3)}s)</button>`:Se?Te=`<button type="button" class="btn-invite btn-xs" style="background:linear-gradient(135deg,#f59e0b,#eab308);color:#1e293b;" onclick="KartApp.inviteFriend('${D(ue)}', '${D(pe)}')">\u{1F501} \u518D\u6B21\u53EC\u559A</button>`:Te=`<button type="button" class="btn-invite btn-xs" onclick="KartApp.inviteFriend('${D(ue)}', '${D(pe)}')">\u{1F388} \u9080\u8ACB\u767B\u5CF6</button>`,`
        <div class="friend-invite-row">
          <div style="min-width:0;">
            <div style="font-weight:800;font-size:0.86rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${D(pe)} <small style="color:#94a3b8;">(${D(ue)})</small></div>
            <div style="font-size:0.74rem;color:${Ae?"#6ee7b7":"#94a3b8"};">${D(Qe)}</div>
          </div>
          ${Te}
        </div>
      `}).join("");N.innerHTML=xe+Ce,ge&&!J&&(J=setTimeout(()=>{J=null,x("inviteModal")?.classList.contains("open")&&F()},1e3))}function G(N,b){if(!m.roomCode)return;let Z=`${m.roomCode}_${N}`,ge=Number(z.get(Z)||0),xe=ge>0;ge>0&&Date.now()-ge<8e3||(z.set(Z,Date.now()),F(),p({type:"TOWER_SEND_ROOM_INVITE",targetId:N,floor:"5F",gameName:"\u9B3C\u5CF6\u5361\u4E01\u8ECA",roomCode:m.roomCode,entryFee:Number(m.roomData?.entryFee)||0}),L(xe?`\u{1F501} \u5DF2\u518D\u6B21\u53EC\u559A\u300C${b}\u300D\u964D\u843D\u623F\u865F ${m.roomCode}\uFF01`:`\u{1F388} \u5DF2\u53EC\u559A\u300C${b}\u300D\u964D\u843D\u623F\u865F ${m.roomCode}\uFF01`))}function ee({trackId:N,mode:b,entryFee:Z,aiCount:ge,roomCode:xe=""}){if(Z>0){if(!Y(Z))return;u(-Z,`\u9B3C\u5CF6\u5361\u4E01\u8ECA\u5831\u540D\u8CBB (${dn[N]?.name||N})`)}Be=!1,hi(),dt.ensureCtx(),_.view="race",x("lobbyView").classList.remove("active"),x("raceView").classList.add("active"),x("finishModal").classList.remove("open"),x("settingsModal").classList.remove("open"),g("playing",xe,Z);let Ce=x("kartCanvas");y||(y=new Os(Ce),window.addEventListener("resize",()=>y&&y.resize())),y.resize();let Ue=Ec(N);y.buildTrackScene(Ue,b);let ue=s.towerPlayerId||s.id,pe=xe&&m.roomData&&m.roomData.players?Object.values(m.roomData.players).sort((tt,Pe)=>{let Fe=Number(tt.joinedAt||0)-Number(Pe.joinedAt||0);return Fe!==0?Fe:String(tt.id||"").localeCompare(String(Pe.id||""))}):null,we=[],Ae=null;if(pe&&pe.length>0){let tt=Math.min(6,pe.length+(Number(ge)||3)),Pe=Math.max(0,tt-pe.length);pe.forEach((Fe,ze)=>{let Se=String(Fe.id)===String(ue),Te=jt(Se?o(_.kartId)?_.kartId:"formula":Fe.kartId||"formula"),di=Ue.getStartTransform(ze,tt),C=yr({id:Se?ue:String(Fe.id),name:Fe.name||"\u9B3C\u5CF6\u8ECA\u624B",kartId:Te.id,isPlayer:Se,isAI:!1,color:Te.color,accentColor:Te.accent,startTransform:di,skill:1,mode:b});C.isRemote=!Se,C.isRemote?(C._netPos=C.pos.clone(),C._netYaw=C.yaw,C._netSteer=0):Ae=C,we.push(C)});for(let Fe=0;Fe<Pe;Fe++){let ze=pn[Fe%pn.length],Se=Ue.getStartTransform(pe.length+Fe,tt),Te=yr({id:ze.id,name:ze.name,kartId:ze.kartId,isPlayer:!1,isAI:!0,color:ze.color,accentColor:ze.accent,startTransform:Se,skill:ze.skill,mode:b});Te._laneOffset=ze.lane,Te._netPos=Te.pos.clone(),Te._netYaw=Te.yaw,we.push(Te)}}if(!Ae){let tt=1+ge,Pe=jt(o(_.kartId)?_.kartId:"formula"),Fe=Ue.getStartTransform(0,tt);Ae=yr({id:"player",name:s.nickname||"\u9B3C\u5CF6\u8ECA\u624B",kartId:Pe.id,isPlayer:!0,isAI:!1,color:Pe.color,accentColor:Pe.accent,startTransform:Fe,skill:1,mode:b}),we.push(Ae);for(let ze=0;ze<ge;ze++){let Se=pn[ze%pn.length],Te=Ue.getStartTransform(ze+1,tt),di=yr({id:Se.id,name:Se.name,kartId:Se.kartId,isPlayer:!1,isAI:!0,color:Se.color,accentColor:Se.accent,startTransform:Te,skill:Se.skill,mode:b});di._laneOffset=Se.lane,we.push(di)}}let et=Rc();if(f={track:Ue,mode:b,entryFee:Z,roomCode:xe,karts:we,playerKart:Ae,itemMgr:et,hasRemoteAi:!1,countdown:3.2,lastBeep:4,started:!1,finished:!1,elapsedMs:0,lastFrameMs:performance.now(),sparkAudioCd:0},xe&&m.roomCode){let tt=Pe=>({x:Math.round(Pe.pos.x*100)/100,y:Math.round(Pe.pos.y*100)/100,z:Math.round(Pe.pos.z*100)/100,yaw:Math.round(Pe.yaw*1e3)/1e3,spd:Math.round(Pe.speed*100)/100,str:Math.round(Pe.wheelSteer*100)/100,drf:Pe.isDrifting?Pe.driftDir||1:0,nt:Math.round((Pe.nitroTimer||0)*100)/100,sp:Math.round((Pe.spinTimer||0)*100)/100,sh:Math.round((Pe.shieldTimer||0)*100)/100,bb:Math.round((Pe.bubbleTimer||0)*100)/100,lap:Pe.lap,prog:Math.round((Pe.totalProgress||0)*1e3)/1e3,fin:Pe.finished?1:0,ft:Math.round(Pe.finishTimeMs||0),t:Date.now()});m.startRaceSync(()=>{if(!f||_.view!=="race")return null;let Pe={};if(m.isHost)for(let Fe of f.karts)Fe.isAI&&(Pe[Fe.id]=tt(Fe));return{player:tt(f.playerKart),ai:m.isHost&&Object.keys(Pe).length>0?Pe:null}},({players:Pe,ai:Fe})=>{if(!f||_.view!=="race")return;let ze=(Se,Te)=>{Te&&(Se._netPos&&Se._netPos.set(Number(Te.x)||0,Number(Te.y)||0,Number(Te.z)||0),Se._netYaw=Number(Te.yaw)||0,Se._netSteer=Number(Te.str)||0,Se.speed=Number(Te.spd)||0,Se.isDrifting=!!Te.drf,Se.driftDir=Number(Te.drf)||0,Se.nitroTimer=Number(Te.nt)||0,Se.spinTimer=Number(Te.sp)||0,Se.shieldTimer=Number(Te.sh)||0,Se.bubbleTimer=Number(Te.bb)||0,Se.lap=Number(Te.lap)||1,Se.totalProgress=Number(Te.prog)||0,Se.finished=!!Te.fin,Se.finishTimeMs=Number(Te.ft)||0,Se._netLastRxAt=performance.now(),Se._hasNetData=!0)};if(Pe)for(let Se of f.karts)Se.isRemote&&Pe[Se.id]&&ze(Se,Pe[Se.id]);if(Fe&&!m.isHost){let Se=!1;for(let Te of f.karts)Te.isAI&&Fe[Te.id]&&(ze(Te,Fe[Te.id]),Se=!0);Se&&(f.hasRemoteAi=!0)}})}else m.stopRaceSync();let Ge=Math.sin(Ae.yaw),Qe=Math.cos(Ae.yaw);y.camPos.set(Ae.pos.x-Ge*8,Ae.pos.y+4,Ae.pos.z-Qe*8),y.camLook.set(Ae.pos.x+Ge*5,Ae.pos.y+1,Ae.pos.z+Qe*5),W(b),v&&cancelAnimationFrame(v),v=requestAnimationFrame(re)}function $(N,b,Z){if(!(!b||!b.isPlayer))if(N==="miniTurbo")dt.miniTurbo(),L("\u26A1 \u5C0F\u5674\u767C\u52D5\uFF01");else if(N==="miniTurboReady")L("\u26A1 \u9EDE\u64CA\u5C0F\u5674\u52A0\u901F\uFF01");else if(N==="nitroEarned")dt.itemPickup(),L("\u{1F525} \u7372\u5F97\u6C2E\u6C23\uFF01");else if(N==="nitro")dt.nitro();else if(N==="boostPad")dt.boostPad();else if(N==="itemPickup"){dt.itemPickup();let ge=Ro[Z];ge&&L(`${ge.icon} \u7372\u5F97 ${ge.name}`)}else N==="shield"?(dt.shieldBlock(),L("\u{1F6E1}\uFE0F \u8B77\u76FE\u958B\u555F\uFF01")):N==="shieldBlock"?(dt.shieldBlock(),L("\u{1F6E1}\uFE0F \u8B77\u76FE\u64CB\u4E0B\u653B\u64CA\uFF01")):N==="hit"?(dt.hit(),L("\u{1F4A5} \u906D\u5230\u653B\u64CA\u6253\u6ED1\uFF01")):N==="bubbleHit"?(dt.hit(),L("\u{1FAE7} \u88AB\u6C34\u6CE1\u56F0\u4F4F\u4E86\uFF01")):N==="lap"?(dt.lap(),L(`\u{1F3C1} \u9032\u5165\u7B2C ${b.lap} \u5708\uFF01`)):N==="finish"&&E()}function E(){if(!f||f.finished)return;f.finished=!0;let N=[...f.karts].sort((Ge,Qe)=>Qe.totalProgress-Ge.totalProgress);N.forEach((Ge,Qe)=>{Ge.rank=Qe+1});let b=f.playerKart.rank;dt.finish(b);let Z=f.entryFee,ge=f.karts.length,xe=Z*ge,Ce=0,Ue=0,ue=Ge=>Z>0?Ge===1?Ce:Ge===2?Ue:0:Ge===1?30:Ge===2?15:Ge===3?10:5;Z>0&&(Ue=Math.floor(xe*.3),Ce=xe-Ue);let pe=ue(b);pe>0&&u(pe,`\u9B3C\u5CF6\u5361\u4E01\u8ECA\u7B2C ${b} \u540D\u734E\u52F5`);let we=x("finishTitle"),Ae=x("finishSubtitle"),et=x("finishRankList");we.textContent=b===1?"\u{1F3C6} \u51A0\u8ECD\u885D\u7DDA\uFF01":`\u{1F3C1} \u7B2C ${b} \u540D\u5B8C\u8CFD\uFF01`,Z>0?Ae.textContent=`\u7E3D\u5F69\u6C60 ${xe} \u{1FA99}\uFF0870% \u51A0\u8ECD +${Ce} / 30% \u4E9E\u8ECD +${Ue}\uFF09`+(pe>0?` \xB7 \u4F60\u7372\u5F97 +${pe} \u{1FA99}`:""):Ae.textContent=pe>0?`\u55AE\u4EBA\u7DF4\u8ECA / AI \u8CFD\u734E\u52F5 +${pe} \u{1FA99}`:"\u518D\u63A5\u518D\u53B2\uFF0C\u4E0B\u6B21\u596A\u51A0\uFF01",et.innerHTML=N.map((Ge,Qe)=>{let tt=Qe+1,Pe=Ge.finished?i(Ge.finishTimeMs):"\u7AF6\u901F\u4E2D",Fe=ue(tt),ze=Fe>0?`<span class="f-prize">+${Fe} \u{1FA99}</span>`:"",Se=jt(Ge.kartId);return`
        <div class="finish-row ${Ge.isPlayer?"me":""}">
          <span class="f-rank">${n(tt)}</span>
          <span class="f-name">${Ge.isPlayer?"\u2B50 ":""}${Se.icon} ${Ge.name}</span>
          ${ze}
          <span class="f-time">${Pe}</span>
        </div>
      `}).join(""),x("finishModal").classList.add("open"),g("lobby","",0)}function re(N){if(_.view!=="race"||!f)return;let b=Math.min(.05,Math.max(.001,(N-f.lastFrameMs)/1e3));f.lastFrameMs=N;let Z=f,ge=x("countdownOverlay");if(Z.started)Z.finished||(Z.elapsedMs+=b*1e3);else{Z.countdown-=b;let pe=Math.ceil(Z.countdown);pe>0&&pe<Z.lastBeep&&(Z.lastBeep=pe,dt.countdown(!1)),Z.countdown<=0?(Z.started=!0,dt.countdown(!0),ge&&(ge.textContent="GO!",setTimeout(()=>ge.classList.remove("show"),550))):ge&&(ge.textContent=String(Math.max(1,pe)),ge.classList.add("show"))}let xe=Z.playerKart;xe.steerInput=A(),xe.driftHeld=M.drift,xe.brakeHeld=M.brake,xe.isDrifting&&Z.started&&(Z.sparkAudioCd-=b,Z.sparkAudioCd<=0&&(Z.sparkAudioCd=.14,dt.driftTick()));let Ce=Math.min(1,b*11),Ue=Math.min(1,b*13);for(let pe of Z.karts){if(pe.isRemote||pe.isAI&&Z.roomCode&&!m.isHost&&Z.hasRemoteAi){if(pe._hasNetData&&pe._netPos){N-(pe._netLastRxAt||N)<380&&Math.abs(pe.speed)>.2&&(pe._netPos.x+=Math.sin(pe._netYaw||0)*pe.speed*b,pe._netPos.z+=Math.cos(pe._netYaw||0)*pe.speed*b),pe.pos.distanceToSquared(pe._netPos)>324?pe.pos.copy(pe._netPos):pe.pos.lerp(pe._netPos,Ce);let Ae=(pe._netYaw||0)-pe.yaw;for(;Ae>Math.PI;)Ae-=Math.PI*2;for(;Ae<-Math.PI;)Ae+=Math.PI*2;pe.yaw+=Ae*Ue,pe.wheelSpin+=pe.speed*b*1.4,pe.wheelSteer+=((pe._netSteer||0)-pe.wheelSteer)*Ue}continue}pe.isAI&&Z.started&&Lc(pe,Z.track,Z.itemMgr,Z.karts,b,$),wc(pe,Z.track,b,{autoMiniTurbo:_.autoMiniTurbo,raceStarted:Z.started,totalLaps:Z.track.cfg.laps,elapsedMs:Z.elapsedMs,onEvent:$})}Ac(Z.karts),Z.mode==="item"&&Z.started&&(Cc(Z.track,Z.karts,b,$),Pc(Z.itemMgr,Z.karts,b,$)),[...Z.karts].sort((pe,we)=>we.totalProgress-pe.totalProgress).forEach((pe,we)=>{pe.rank=we+1}),y.syncAndRender(Z.karts,xe,Z.itemMgr,b,N/1e3),X(Z),ae(Z),v=requestAnimationFrame(re)}function W(N){let b=x("nitroGaugeWrap");b&&(b.style.display=N==="speed"?"flex":"none")}function X(N){let b=N.playerKart;x("hudRank").textContent=`${n(b.rank)} / ${N.karts.length}`,x("hudLap").textContent=`LAP ${b.lap}/${N.track.cfg.laps}`,x("hudTimer").textContent=i(N.elapsedMs),x("hudSpeed").textContent=`${Math.round(Math.abs(b.speed)*4.6)} km/h`,N.mode==="speed"&&(x("nitroGaugeFill").style.width=`${Math.min(100,Math.round(b.nitroGauge))}%`);let Z=x("btnMiniTurbo");if(Z){let ge=b.miniTurboWindow>0;Z.classList.toggle("ready",ge),Z.disabled=!ge}for(let ge=0;ge<2;ge++){let xe=x(`actionSlot${ge}`);if(xe)if(N.mode==="speed"){let Ce=ge<b.nitroSlots;xe.textContent=Ce?"\u{1F525}":"\u2014",xe.classList.toggle("has-item",Ce)}else{let Ce=b.itemSlots[ge],Ue=Ce?Ro[Ce]:null;xe.textContent=Ue?Ue.icon:"\u2014",xe.classList.toggle("has-item",!!Ue)}}}function ae(N){let b=x("minimapCanvas");if(!b)return;let Z=b.getContext("2d"),ge=b.width,xe=b.height;Z.clearRect(0,0,ge,xe);let Ce=N.track.bounds,Ue=Math.min((ge-14)/Ce.spanX,(xe-14)/Ce.spanZ),ue=(ge-Ce.spanX*Ue)*.5,pe=(xe-Ce.spanZ*Ue)*.5,we=et=>ue+(et-Ce.minX)*Ue,Ae=et=>pe+(et-Ce.minZ)*Ue;Z.beginPath(),N.track.samples.forEach((et,Ge)=>{if(Ge%4!==0)return;let Qe=we(et.point.x),tt=Ae(et.point.z);Ge===0?Z.moveTo(Qe,tt):Z.lineTo(Qe,tt)}),Z.closePath(),Z.strokeStyle="rgba(255,255,255,0.45)",Z.lineWidth=4,Z.stroke();for(let et of N.karts){let Ge=we(et.pos.x),Qe=Ae(et.pos.z);Z.beginPath(),Z.arc(Ge,Qe,et.isPlayer?4.2:3,0,Math.PI*2),Z.fillStyle=et.isPlayer?"#38bdf8":"#f43f5e",Z.fill(),et.isPlayer&&(Z.strokeStyle="#ffffff",Z.lineWidth=1.5,Z.stroke())}}function me(N=0){if(!f||!f.started||f.finished)return;let b=f.playerKart;f.mode==="speed"?b.nitroSlots>0&&(b.nitroSlots-=1,qn(b),dt.nitro(),L("\u{1F525} \u6C2E\u6C23\u52A0\u901F\uFF01")):Ds(f.itemMgr,b,f.karts,N,$)}function ve(){!f||!f.started||Ao(f.playerKart)&&(dt.miniTurbo(),L("\u26A1 \u5C0F\u5674\u767C\u52D5\uFF01"))}function ye(){!f||!f.started||(Tc(f.playerKart,f.track),L("\u{1F504} \u5DF2\u5FA9\u4F4D\u81F3\u8CFD\u9053"))}function Ie(){v&&cancelAnimationFrame(v),v=0,f=null,_.view="lobby",x("finishModal").classList.remove("open"),x("settingsModal").classList.remove("open"),x("raceView").classList.remove("active"),x("lobbyView").classList.add("active"),m.leaveRoom(),B(),g("lobby","",0)}function Me(){m.leaveRoom();try{if(window.parent&&window.parent!==window){window.parent.postMessage({type:"TOWER_EXIT_GAME",targetFloor:"5F"},"*");return}}catch{}window.location.href="../index.html"}function be(){window.addEventListener("keydown",ue=>{_.view==="race"&&(ue.code==="ArrowLeft"||ue.code==="KeyA"?M.left=!0:ue.code==="ArrowRight"||ue.code==="KeyD"?M.right=!0:ue.code==="ShiftLeft"||ue.code==="ShiftRight"?M.drift=!0:ue.code==="ArrowDown"||ue.code==="KeyS"?M.brake=!0:ue.code==="Space"?(ue.preventDefault(),f&&f.playerKart.miniTurboWindow>0?ve():me(0)):ue.code==="KeyR"&&ye())}),window.addEventListener("keyup",ue=>{ue.code==="ArrowLeft"||ue.code==="KeyA"?M.left=!1:ue.code==="ArrowRight"||ue.code==="KeyD"?M.right=!1:ue.code==="ShiftLeft"||ue.code==="ShiftRight"?M.drift=!1:(ue.code==="ArrowDown"||ue.code==="KeyS")&&(M.brake=!1)});let N=x("steerPad"),b=x("btnSteerLeft"),Z=x("btnSteerRight"),ge=null,xe=ue=>{if(!N)return;let pe=N.getBoundingClientRect(),we=pe.left+pe.width*.5,Ae=ue<we?-1:1;M.touchSteer=Ae,b&&b.classList.toggle("pressed",Ae===-1),Z&&Z.classList.toggle("pressed",Ae===1)},Ce=()=>{ge=null,M.touchSteer=0,b&&b.classList.remove("pressed"),Z&&Z.classList.remove("pressed")};N&&(N.addEventListener("pointerdown",ue=>{ue.preventDefault(),ge=ue.pointerId;try{N.setPointerCapture(ue.pointerId)}catch{}xe(ue.clientX)}),N.addEventListener("pointermove",ue=>{ge===ue.pointerId&&(ue.preventDefault(),xe(ue.clientX))}),N.addEventListener("pointerup",ue=>{ge===ue.pointerId&&Ce()}),N.addEventListener("pointercancel",Ce));let Ue=(ue,pe,we)=>{if(!ue)return;ue.addEventListener("pointerdown",et=>{et.preventDefault(),ue.classList.add("pressed"),pe()});let Ae=()=>{ue.classList.remove("pressed"),we()};ue.addEventListener("pointerup",Ae),ue.addEventListener("pointercancel",Ae),ue.addEventListener("pointerleave",Ae)};Ue(x("btnDrift"),()=>{M.drift=!0},()=>{M.drift=!1}),Ue(x("btnBrake"),()=>{M.brake=!0},()=>{M.brake=!1}),x("btnMiniTurbo")?.addEventListener("pointerdown",ue=>{ue.preventDefault(),ve()}),x("btnResetKart")?.addEventListener("pointerdown",ue=>{ue.preventDefault(),ye()}),x("actionSlot0")?.addEventListener("pointerdown",ue=>{ue.preventDefault(),me(0)}),x("actionSlot1")?.addEventListener("pointerdown",ue=>{ue.preventDefault(),me(1)})}window.addEventListener("message",N=>{let b=N&&N.data;!b||typeof b!="object"||(b.type==="TOWER_SESSION_SNAPSHOT"?(b.rtdbUrl&&typeof b.rtdbUrl=="string"&&(window.TOWER_RTDB_URL=b.rtdbUrl,m.rtdbUrl=b.rtdbUrl.trim().replace(/\/+$/,""),m.isRtdbReady=!!m.rtdbUrl,U()),b.guestId&&(s.id=b.guestId,e("tower_guest_id",b.guestId)),s.isAuthenticated=!!(b.isAuthenticated&&b.playerId),s.towerPlayerId=s.isAuthenticated?String(b.playerId):"",e("tower_active_auth_id",s.towerPlayerId),b.playerData&&typeof b.playerData=="object"?(b.playerData.nickname&&(s.nickname=String(b.playerData.nickname).slice(0,12)),Number.isFinite(Number(b.playerData.coins))&&(s.coins=Math.max(0,Math.round(Number(b.playerData.coins)))),Array.isArray(b.playerData.logs)&&(s.logs=b.playerData.logs.slice(0,30)),Array.isArray(b.playerData.ownedItems)&&l(b.playerData.ownedItems),h()):c(),I(),he(),g(_.view==="race"?"playing":"lobby",m.roomCode,_.entryFee)):b.type==="TOWER_KART_UNLOCKED"?b.ok&&b.kartId&&(s.ownedKarts=Array.from(new Set([...s.ownedKarts,b.kartId])),h(),he()):b.type==="TOWER_JOIN_ROOM"&&/^\d{6}$/.test(String(b.roomCode||"").trim())?K(b.roomCode):b.type==="TOWER_FRIENDS_STATUS"?(T=Array.isArray(b.friends)?b.friends:[],F()):b.type==="TOWER_INVITE_SENT"&&(b.ok||L("\u26A0\uFE0F \u767C\u9001\u9080\u8ACB\u5931\u6557\uFF0C\u8ACB\u78BA\u8A8D\u5DF2\u767B\u5165\u7A7A\u5CF6\u901A\u884C\u8B49")))}),window.KartApp={selectTrack:P,selectMode:H,selectFee:V,selectAiCount:se,selectKart:ie,startQuickRace:ne,createRoom:k,joinRoom:()=>K(),fillAI:()=>m.fillAI(Math.max(3,_.aiCount)),startRoomRace:()=>{Y(Number(m.roomData?.entryFee)||0)&&m.startRace()},leaveRoom:fe,copyRoomCode:w,openInviteModal:q,closeInviteModal:O,inviteFriend:G,returnToLobby:Ie,replayRace:()=>{let N=f?{trackId:f.track.cfg.id,mode:f.mode,entryFee:f.entryFee,aiCount:f.karts.length-1}:{trackId:_.trackId,mode:_.mode,entryFee:_.entryFee,aiCount:_.aiCount};ee(N)},openSettings:()=>x("settingsModal")?.classList.add("open"),closeSettings:()=>x("settingsModal")?.classList.remove("open"),openControls:()=>x("controlsModal")?.classList.add("open"),closeControls:()=>x("controlsModal")?.classList.remove("open"),toggleAutoMiniTurbo:()=>{_.autoMiniTurbo=!_.autoMiniTurbo,e("tower_kart_auto_mt",_.autoMiniTurbo?"1":"0");let N=x("btnToggleAutoMT");N&&(N.textContent=_.autoMiniTurbo?"\u2705 \u958B\u555F":"\u274C \u95DC\u9589")},toggleMute:()=>{dt.setMuted(!dt.muted);let N=x("btnToggleMute");N&&(N.textContent=dt.muted?"\u{1F507} \u975C\u97F3":"\u{1F50A} \u958B\u555F")},dismissRotatePrompt:()=>{Be=!0,x("rotateLandscapeOverlay")?.classList.remove("open")},exitToTower:Me};let Oe={formula:{tier:"CLASSIC",stats:[86,82,88,84]},buggy:{tier:"R \xB7 \u8D8A\u91CE",stats:[80,90,84,82]},banana:{tier:"SR \xB7 \u9650\u5B9A",stats:[92,88,86,90]},bathtub:{tier:"SSR \xB7 \u50B3\u8AAA",stats:[94,92,90,95]}},$e=null;function Ee(N){let b=jt(N),Z=Oe[b.id]||Oe.formula,ge=x("showcaseKartTitle"),xe=x("showcaseKartTag"),Ce=x("showcaseTierBadge");if(ge&&(ge.textContent=`${b.icon} ${b.name}`),xe&&(xe.textContent=b.tag),Ce&&(Ce.textContent=Z.tier),["statSpeed","statAccel","statDrift","statNitro"].forEach((pe,we)=>{let Ae=x(pe);Ae&&(Ae.style.width=`${Z.stats[we]}%`)}),!$e||$e.currentKartId===b.id)return;$e.kartGroup&&$e.turntable.remove($e.kartGroup);let ue=Ns(b.id,b.color);ue.root.position.y=.04,$e.turntable.add(ue.root),$e.kartGroup=ue.root,$e.currentKartId=b.id}function je(){let N=x("lobbyShowcaseCanvas");if(!(!N||$e))try{let b=new an({canvas:N,antialias:!0,alpha:!0,powerPreference:"low-power"});b.setPixelRatio(Math.min(window.devicePixelRatio||1,2));let Z=new kn,ge=new Tt(36,16/9,.1,40);ge.position.set(0,2.05,5.1),ge.lookAt(0,.55,0),Z.add(new As(16777215,.85));let xe=new Gi(14742270,1.35);xe.position.set(4,7,5),Z.add(xe);let Ce=new Gi(3718648,.8);Ce.position.set(-5,3,-4),Z.add(Ce);let Ue=new yt,ue=new ht(1.95,2.1,.16,36),pe=new Ut({color:988970,metalness:.7,roughness:.25}),we=new ce(ue,pe);we.position.y=-.08,Ue.add(we);let Ae=new zi(1.98,.04,10,48);Ae.rotateX(Math.PI/2);let et=new pt({color:3718648}),Ge=new ce(Ae,et);Ge.position.y=.01,Ue.add(Ge),Z.add(Ue),$e={renderer:b,scene:Z,camera:ge,turntable:Ue,kartGroup:null,currentKartId:""},Ee(_.kartId);let Qe=()=>{if(!$e||!N.parentElement)return;let Fe=N.parentElement.clientWidth||400,ze=N.parentElement.clientHeight||238;b.setSize(Fe,ze,!1),ge.aspect=Fe/ze,ge.updateProjectionMatrix()};Qe(),window.addEventListener("resize",Qe);let tt=0,Pe=Fe=>{requestAnimationFrame(Pe),!(_.view!=="lobby"||m.roomData)&&(Fe-tt<30||(tt=Fe,Ue.rotation.y+=.014,b.render(Z,ge)))};requestAnimationFrame(Pe)}catch{}}let Be=!1;function hi(){let N=x("rotateLandscapeOverlay");if(!N)return;let b=navigator.maxTouchPoints>0||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,Z=window.innerHeight>window.innerWidth,ge=window.innerWidth<=900;if(!Z){N.classList.remove("open");return}let xe=b&&Z&&ge&&!Be;N.classList.toggle("open",xe)}c(),je(),he(),U(),be(),hi(),window.addEventListener("resize",hi),window.addEventListener("orientationchange",()=>setTimeout(hi,60));let ui=x("btnToggleAutoMT");ui&&(ui.textContent=_.autoMiniTurbo?"\u2705 \u958B\u555F":"\u274C \u95DC\u9589");let Vi=x("btnToggleMute");Vi&&(Vi.textContent=dt.muted?"\u{1F507} \u975C\u97F3":"\u{1F50A} \u958B\u555F");try{window.parent&&window.parent!==window&&window.parent.postMessage({type:"TOWER_REQUEST_SESSION"},"*")}catch{}let Et=new URLSearchParams(window.location.search).get("join");Et&&/^\d{6}$/.test(Et.trim())&&setTimeout(()=>K(Et.trim()),250)})();})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
