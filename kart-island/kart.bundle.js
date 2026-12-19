(()=>{var _c=1,ah=2,pi=3,Di=0,bt=1,Mi=2;var Yi=100;var Na=204,Oa=205;var Fs=0,oh=1,lh=2,Li=0,ch=1,hh=2,uh=3,dh=4,ph=5,mh=6;var yc=300,Bn=301,Fn=302,Ba=303,Fa=304,Hs=306,Hn=1e3,fi=1001,Ha=1002,wt=1003,qo=1004;var ea=1005;var qt=1006,fh=1007;var os=1008;var $i=1009;var Io=1012,xc=1013,Ci=1014,Pi=1015,fr=1016,Mc=1017,bc=1018,Qi=1020;var ti=1023;var en=1026,zn=1027;var Sc=1029;var Ec=1031,Tc=1033,ta=33776,ia=33777,na=33778,ra=33779,Yo=35840,Zo=35841,Ko=35842,Jo=35843,wc=36196,$o=37492,Qo=37496,el=37808,tl=37809,il=37810,nl=37811,rl=37812,sl=37813,al=37814,ol=37815,ll=37816,cl=37817,hl=37818,ul=37819,dl=37820,pl=37821,sa=36492,ml=36494,fl=36495;var gl=36284,vl=36285,_l=36286;var ls=2300,cs=2301,aa=2302,yl=2400,xl=2401,Ml=2402;var Ac=3e3,tn=3001;var ii="",rt="srgb",gi="srgb-linear",Do="display-p3",zs="display-p3-linear",hs="linear",Ke="srgb",us="rec709",ds="p3";var fn=7680;var bl=35044;var Sl="300 es",za=1035,Gn=2e3,ps=2001,Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let n=0,s=i.length;n<s;n++)i[n].call(this,e);e.target=null}}},xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],El=1234567,Un=Math.PI/180,gr=180/Math.PI;function cn(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(xt[255&r]+xt[r>>8&255]+xt[r>>16&255]+xt[r>>24&255]+"-"+xt[255&e]+xt[e>>8&255]+"-"+xt[e>>16&15|64]+xt[e>>24&255]+"-"+xt[63&t|128]+xt[t>>8&255]+"-"+xt[t>>16&255]+xt[t>>24&255]+xt[255&i]+xt[i>>8&255]+xt[i>>16&255]+xt[i>>24&255]).toLowerCase()}function ht(r,e,t){return Math.max(e,Math.min(t,r))}function Ga(r,e){return(r%e+e)%e}function cr(r,e,t){return(1-t)*r+t*e}function ka(r){return(r&r-1)==0&&r!==0}function ms(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function In(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Et(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var pt={DEG2RAD:Un,RAD2DEG:gr,generateUUID:cn,clamp:ht,euclideanModulo:Ga,mapLinear:function(r,e,t,i,n){return i+(r-e)*(n-i)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:cr,damp:function(r,e,t,i){return cr(r,e,1-Math.exp(-t*i))},pingpong:function(r,e=1){return e-Math.abs(Ga(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(El=r);let e=El+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Un},radToDeg:function(r){return r*gr},isPowerOfTwo:ka,ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:ms,setQuaternionFromProperEuler:function(r,e,t,i,n){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),h=a((e+i)/2),d=s((e-i)/2),p=a((e-i)/2),m=s((i-e)/2),f=a((i-e)/2);switch(n){case"XYX":r.set(o*h,l*d,l*p,o*c);break;case"YZY":r.set(l*p,o*h,l*d,o*c);break;case"ZXZ":r.set(l*d,l*p,o*h,o*c);break;case"XZX":r.set(o*h,l*f,l*m,o*c);break;case"YXY":r.set(l*m,o*h,l*f,o*c);break;case"ZYZ":r.set(l*f,l*m,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}},normalize:Et,denormalize:In},he=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ge=class r{constructor(e,t,i,n,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c)}set(e,t,i,n,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],p=i[2],m=i[5],f=i[8],g=n[0],u=n[3],_=n[6],y=n[1],v=n[4],S=n[7],M=n[2],b=n[5],x=n[8];return s[0]=a*g+o*y+l*M,s[3]=a*u+o*v+l*b,s[6]=a*_+o*S+l*x,s[1]=c*g+h*y+d*M,s[4]=c*u+h*v+d*b,s[7]=c*_+h*S+d*x,s[2]=p*g+m*y+f*M,s[5]=p*u+m*v+f*b,s[8]=p*_+m*S+f*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,p=o*l-h*s,m=c*s-a*l,f=t*d+i*p+n*m;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=d*g,e[1]=(n*c-h*i)*g,e[2]=(o*i-n*a)*g,e[3]=p*g,e[4]=(h*t-n*l)*g,e[5]=(n*s-o*t)*g,e[6]=m*g,e[7]=(i*l-c*t)*g,e[8]=(a*t-i*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(oa.makeScale(e,t)),this}rotate(e){return this.premultiply(oa.makeRotation(-e)),this}translate(e,t){return this.premultiply(oa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},oa=new Ge;function Rc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function fs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function gh(){let r=fs("canvas");return r.style.display="block",r}var Tl={};function hr(r){r in Tl||(Tl[r]=!0,console.warn(r))}var wl=new Ge().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Al=new Ge().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Lr={[gi]:{transfer:hs,primaries:us,toReference:r=>r,fromReference:r=>r},[rt]:{transfer:Ke,primaries:us,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[zs]:{transfer:hs,primaries:ds,toReference:r=>r.applyMatrix3(Al),fromReference:r=>r.applyMatrix3(wl)},[Do]:{transfer:Ke,primaries:ds,toReference:r=>r.convertSRGBToLinear().applyMatrix3(Al),fromReference:r=>r.applyMatrix3(wl).convertLinearToSRGB()}},vh=new Set([gi,zs]),qe={enabled:!0,_workingColorSpace:gi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!vh.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let i=Lr[e].toReference;return(0,Lr[t].fromReference)(i(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return Lr[r].primaries},getTransfer:function(r){return r===ii?hs:Lr[r].transfer}};function Nn(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function la(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var gn,gs=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{gn===void 0&&(gn=fs("canvas")),gn.width=e.width,gn.height=e.height;let i=gn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=gn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=255*Nn(s[a]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Nn(t[i]/255)):t[i]=Nn(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_h=0,vs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_h++}),this.uuid=cn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(ca(n[a].image)):s.push(ca(n[a]))}else s=ca(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function ca(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?gs.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var yh=0,Ft=class r extends Ui{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=1001,n=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=cn(),this.name="",this.source=new vs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(hr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===tn?rt:ii),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hn:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case Ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Hn:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case Ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return hr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===rt?tn:Ac}set encoding(e){hr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===tn?rt:ii}};Ft.DEFAULT_IMAGE=null,Ft.DEFAULT_MAPPING=yc,Ft.DEFAULT_ANISOTROPY=1;var lt=class r{constructor(e=0,t=0,i=0,n=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,l=e.elements,c=l[0],h=l[4],d=l[8],p=l[1],m=l[5],f=l[9],g=l[2],u=l[6],_=l[10];if(Math.abs(h-p)<.01&&Math.abs(d-g)<.01&&Math.abs(f-u)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+g)<.1&&Math.abs(f+u)<.1&&Math.abs(c+m+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,S=(m+1)/2,M=(_+1)/2,b=(h+p)/4,x=(d+g)/4,L=(f+u)/4;return v>S&&v>M?v<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(v),n=b/i,s=x/i):S>M?S<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(S),i=b/n,s=L/n):M<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(M),i=x/s,n=L/s),this.set(i,n,s,t),this}let y=Math.sqrt((u-f)*(u-f)+(d-g)*(d-g)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(u-f)/y,this.y=(d-g)/y,this.z=(p-h)/y,this.w=Math.acos((c+m+_-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Va=class extends Ui{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let n={width:e,height:t,depth:1};i.encoding!==void 0&&(hr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===tn?rt:ii),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Ft(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){this.width===e&&this.height===t&&this.depth===i||(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new vs(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vi=class extends Va{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},_s=class extends Ft{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=wt,this.minFilter=wt,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wa=class extends Ft{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=wt,this.minFilter=wt,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],p=s[a+0],m=s[a+1],f=s[a+2],g=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=p,e[t+1]=m,e[t+2]=f,void(e[t+3]=g);if(d!==g||l!==p||c!==m||h!==f){let u=1-o,_=l*p+c*m+h*f+d*g,y=_>=0?1:-1,v=1-_*_;if(v>Number.EPSILON){let M=Math.sqrt(v),b=Math.atan2(M,_*y);u=Math.sin(u*b)/M,o=Math.sin(o*b)/M}let S=o*y;if(l=l*u+p*S,c=c*u+m*S,h=h*u+f*S,d=d*u+g*S,u===1-o){let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[a],p=s[a+1],m=s[a+2],f=s[a+3];return e[t]=o*f+h*d+l*m-c*p,e[t+1]=l*f+h*p+c*d-o*m,e[t+2]=c*f+h*m+o*p-l*d,e[t+3]=h*f-o*d-l*p-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(s/2),p=l(i/2),m=l(n/2),f=l(s/2);switch(a){case"XYZ":this._x=p*h*d+c*m*f,this._y=c*m*d-p*h*f,this._z=c*h*f+p*m*d,this._w=c*h*d-p*m*f;break;case"YXZ":this._x=p*h*d+c*m*f,this._y=c*m*d-p*h*f,this._z=c*h*f-p*m*d,this._w=c*h*d+p*m*f;break;case"ZXY":this._x=p*h*d-c*m*f,this._y=c*m*d+p*h*f,this._z=c*h*f+p*m*d,this._w=c*h*d-p*m*f;break;case"ZYX":this._x=p*h*d-c*m*f,this._y=c*m*d+p*h*f,this._z=c*h*f-p*m*d,this._w=c*h*d+p*m*f;break;case"YZX":this._x=p*h*d+c*m*f,this._y=c*m*d+p*h*f,this._z=c*h*f-p*m*d,this._w=c*h*d-p*m*f;break;case"XZY":this._x=p*h*d-c*m*f,this._y=c*m*d-p*h*f,this._z=c*h*f+p*m*d,this._w=c*h*d+p*m*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],p=i+o+d;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-l)*m,this._y=(s-c)*m,this._z=(a-n)*m}else if(i>o&&i>d){let m=2*Math.sqrt(1+i-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(n+a)/m,this._z=(s+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-i-d);this._w=(s-c)/m,this._x=(n+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-i-o);this._w=(a-n)/m,this._x=(s+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*n+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=a*d+this._w*p,this._x=i*d+this._x*p,this._y=n*d+this._y*p,this._z=s*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),n=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(n),i*Math.sin(s),i*Math.cos(s),t*Math.sin(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class r{constructor(e=0,t=0,i=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-s*n),d=2*(s*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-s*d,this.z=n+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ha.copy(this).projectOnVector(e),this.sub(ha)}reflect(e){return this.sub(ha.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ha=new R,Rl=new ni,Zt=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Wt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Wt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Wt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Wt):Wt.fromBufferAttribute(s,a),Wt.applyMatrix4(e.matrixWorld),this.expandByPoint(Wt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ir.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ir.copy(i.boundingBox)),Ir.applyMatrix4(e.matrixWorld),this.union(Ir)}let n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Wt),Wt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ir),Dr.subVectors(this.max,ir),vn.subVectors(e.a,ir),_n.subVectors(e.b,ir),yn.subVectors(e.c,ir),Ei.subVectors(_n,vn),Ti.subVectors(yn,_n),Vi.subVectors(vn,yn);let t=[0,-Ei.z,Ei.y,0,-Ti.z,Ti.y,0,-Vi.z,Vi.y,Ei.z,0,-Ei.x,Ti.z,0,-Ti.x,Vi.z,0,-Vi.x,-Ei.y,Ei.x,0,-Ti.y,Ti.x,0,-Vi.y,Vi.x,0];return!!ua(t,vn,_n,yn,Dr)&&(t=[1,0,0,0,1,0,0,0,1],!!ua(t,vn,_n,yn,Dr)&&(Ur.crossVectors(Ei,Ti),t=[Ur.x,Ur.y,Ur.z],ua(t,vn,_n,yn,Dr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Wt).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},li=[new R,new R,new R,new R,new R,new R,new R,new R],Wt=new R,Ir=new Zt,vn=new R,_n=new R,yn=new R,Ei=new R,Ti=new R,Vi=new R,ir=new R,Dr=new R,Ur=new R,Wi=new R;function ua(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Wi.fromArray(r,s);let o=n.x*Math.abs(Wi.x)+n.y*Math.abs(Wi.y)+n.z*Math.abs(Wi.z),l=e.dot(Wi),c=t.dot(Wi),h=i.dot(Wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var xh=new Zt,nr=new R,da=new R,Kt=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):xh.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nr.subVectors(e,this.center);let t=nr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(nr,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(da.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nr.copy(e.center).add(da)),this.expandByPoint(nr.copy(e.center).sub(da))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ci=new R,pa=new R,Nr=new R,wi=new R,ma=new R,Or=new R,fa=new R,kn=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){pa.copy(e).add(t).multiplyScalar(.5),Nr.copy(t).sub(e).normalize(),wi.copy(this.origin).sub(pa);let s=.5*e.distanceTo(t),a=-this.direction.dot(Nr),o=wi.dot(this.direction),l=-wi.dot(Nr),c=wi.lengthSq(),h=Math.abs(1-a*a),d,p,m,f;if(h>0)if(d=a*l-o,p=a*o-l,f=s*h,d>=0)if(p>=-f)if(p<=f){let g=1/h;d*=g,p*=g,m=d*(d+a*p+2*o)+p*(a*d+p+2*l)+c}else p=s,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*l)+c;else p=-s,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*l)+c;else p<=-f?(d=Math.max(0,-(-a*s+o)),p=d>0?-s:Math.min(Math.max(-s,-l),s),m=-d*d+p*(p+2*l)+c):p<=f?(d=0,p=Math.min(Math.max(-s,-l),s),m=p*(p+2*l)+c):(d=Math.max(0,-(a*s+o)),p=d>0?s:Math.min(Math.max(-s,-l),s),m=-d*d+p*(p+2*l)+c);else p=a>0?-s:s,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(pa).addScaledVector(Nr,p),m}intersectSphere(e,t){ci.subVectors(e.center,this.origin);let i=ci.dot(this.direction),n=ci.dot(ci)-i*i,s=e.radius*e.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,n=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,n=(e.min.x-p.x)*c),h>=0?(s=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(s=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),i>a||s>n?null:((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),d>=0?(o=(e.min.z-p.z)*d,l=(e.max.z-p.z)*d):(o=(e.max.z-p.z)*d,l=(e.min.z-p.z)*d),i>l||o>n?null:((o>i||i!=i)&&(i=o),(l<n||n!=n)&&(n=l),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,i,n,s){ma.subVectors(t,e),Or.subVectors(i,e),fa.crossVectors(ma,Or);let a,o=this.direction.dot(fa);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}wi.subVectors(this.origin,e);let l=a*this.direction.dot(Or.crossVectors(wi,Or));if(l<0)return null;let c=a*this.direction.dot(ma.cross(wi));if(c<0||l+c>o)return null;let h=-a*wi.dot(fa);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},He=class r{constructor(e,t,i,n,s,a,o,l,c,h,d,p,m,f,g,u){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c,h,d,p,m,f,g,u)}set(e,t,i,n,s,a,o,l,c,h,d,p,m,f,g,u){let _=this.elements;return _[0]=e,_[4]=t,_[8]=i,_[12]=n,_[1]=s,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=d,_[14]=p,_[3]=m,_[7]=f,_[11]=g,_[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/xn.setFromMatrixColumn(e,0).length(),s=1/xn.setFromMatrixColumn(e,1).length(),a=1/xn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let p=a*h,m=a*d,f=o*h,g=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=m+f*c,t[5]=p-g*c,t[9]=-o*l,t[2]=g-p*c,t[6]=f+m*c,t[10]=a*l}else if(e.order==="YXZ"){let p=l*h,m=l*d,f=c*h,g=c*d;t[0]=p+g*o,t[4]=f*o-m,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=m*o-f,t[6]=g+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*h,m=l*d,f=c*h,g=c*d;t[0]=p-g*o,t[4]=-a*d,t[8]=f+m*o,t[1]=m+f*o,t[5]=a*h,t[9]=g-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*h,m=a*d,f=o*h,g=o*d;t[0]=l*h,t[4]=f*c-m,t[8]=p*c+g,t[1]=l*d,t[5]=g*c+p,t[9]=m*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,m=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=g-p*d,t[8]=f*d+m,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*d+f,t[10]=p-g*d}else if(e.order==="XZY"){let p=a*l,m=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=p*d+g,t[5]=a*h,t[9]=m*d-f,t[2]=f*d-m,t[6]=o*h,t[10]=g*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mh,e,bh)}lookAt(e,t,i){let n=this.elements;return It.subVectors(e,t),It.lengthSq()===0&&(It.z=1),It.normalize(),Ai.crossVectors(i,It),Ai.lengthSq()===0&&(Math.abs(i.z)===1?It.x+=1e-4:It.z+=1e-4,It.normalize(),Ai.crossVectors(i,It)),Ai.normalize(),Br.crossVectors(It,Ai),n[0]=Ai.x,n[4]=Br.x,n[8]=It.x,n[1]=Ai.y,n[5]=Br.y,n[9]=It.y,n[2]=Ai.z,n[6]=Br.z,n[10]=It.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],p=i[9],m=i[13],f=i[2],g=i[6],u=i[10],_=i[14],y=i[3],v=i[7],S=i[11],M=i[15],b=n[0],x=n[4],L=n[8],E=n[12],U=n[1],G=n[5],P=n[9],H=n[13],j=n[2],re=n[6],me=n[10],ne=n[14],Y=n[3],Q=n[7],X=n[11],se=n[15];return s[0]=a*b+o*U+l*j+c*Y,s[4]=a*x+o*G+l*re+c*Q,s[8]=a*L+o*P+l*me+c*X,s[12]=a*E+o*H+l*ne+c*se,s[1]=h*b+d*U+p*j+m*Y,s[5]=h*x+d*G+p*re+m*Q,s[9]=h*L+d*P+p*me+m*X,s[13]=h*E+d*H+p*ne+m*se,s[2]=f*b+g*U+u*j+_*Y,s[6]=f*x+g*G+u*re+_*Q,s[10]=f*L+g*P+u*me+_*X,s[14]=f*E+g*H+u*ne+_*se,s[3]=y*b+v*U+S*j+M*Y,s[7]=y*x+v*G+S*re+M*Q,s[11]=y*L+v*P+S*me+M*X,s[15]=y*E+v*H+S*ne+M*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],p=e[10],m=e[14];return e[3]*(+s*l*d-n*c*d-s*o*p+i*c*p+n*o*m-i*l*m)+e[7]*(+t*l*m-t*c*p+s*a*p-n*a*m+n*c*h-s*l*h)+e[11]*(+t*c*d-t*o*m-s*a*d+i*a*m+s*o*h-i*c*h)+e[15]*(-n*o*h-t*l*d+t*o*p+n*a*d-i*a*p+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],p=e[10],m=e[11],f=e[12],g=e[13],u=e[14],_=e[15],y=d*u*c-g*p*c+g*l*m-o*u*m-d*l*_+o*p*_,v=f*p*c-h*u*c-f*l*m+a*u*m+h*l*_-a*p*_,S=h*g*c-f*d*c+f*o*m-a*g*m-h*o*_+a*d*_,M=f*d*l-h*g*l-f*o*p+a*g*p+h*o*u-a*d*u,b=t*y+i*v+n*S+s*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let x=1/b;return e[0]=y*x,e[1]=(g*p*s-d*u*s-g*n*m+i*u*m+d*n*_-i*p*_)*x,e[2]=(o*u*s-g*l*s+g*n*c-i*u*c-o*n*_+i*l*_)*x,e[3]=(d*l*s-o*p*s-d*n*c+i*p*c+o*n*m-i*l*m)*x,e[4]=v*x,e[5]=(h*u*s-f*p*s+f*n*m-t*u*m-h*n*_+t*p*_)*x,e[6]=(f*l*s-a*u*s-f*n*c+t*u*c+a*n*_-t*l*_)*x,e[7]=(a*p*s-h*l*s+h*n*c-t*p*c-a*n*m+t*l*m)*x,e[8]=S*x,e[9]=(f*d*s-h*g*s-f*i*m+t*g*m+h*i*_-t*d*_)*x,e[10]=(a*g*s-f*o*s+f*i*c-t*g*c-a*i*_+t*o*_)*x,e[11]=(h*o*s-a*d*s-h*i*c+t*d*c+a*i*m-t*o*m)*x,e[12]=M*x,e[13]=(h*g*n-f*d*n+f*i*p-t*g*p-h*i*u+t*d*u)*x,e[14]=(f*o*n-a*g*n-f*i*l+t*g*l+a*i*u-t*o*u)*x,e[15]=(a*d*n-h*o*n+h*i*l-t*d*l-a*i*p+t*o*p)*x,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,p=s*c,m=s*h,f=s*d,g=a*h,u=a*d,_=o*d,y=l*c,v=l*h,S=l*d,M=i.x,b=i.y,x=i.z;return n[0]=(1-(g+_))*M,n[1]=(m+S)*M,n[2]=(f-v)*M,n[3]=0,n[4]=(m-S)*b,n[5]=(1-(p+_))*b,n[6]=(u+y)*b,n[7]=0,n[8]=(f+v)*x,n[9]=(u-y)*x,n[10]=(1-(p+g))*x,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,s=xn.set(n[0],n[1],n[2]).length(),a=xn.set(n[4],n[5],n[6]).length(),o=xn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],Xt.copy(this);let l=1/s,c=1/a,h=1/o;return Xt.elements[0]*=l,Xt.elements[1]*=l,Xt.elements[2]*=l,Xt.elements[4]*=c,Xt.elements[5]*=c,Xt.elements[6]*=c,Xt.elements[8]*=h,Xt.elements[9]*=h,Xt.elements[10]*=h,t.setFromRotationMatrix(Xt),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,n,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(i-n),d=(t+e)/(t-e),p=(i+n)/(i-n),m,f;if(o===Gn)m=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==ps)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);m=-a/(a-s),f=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-n),d=1/(a-s),p=(t+e)*c,m=(i+n)*h,f,g;if(o===Gn)f=(a+s)*d,g=-2*d;else{if(o!==ps)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*d,g=-1*d}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=g,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},xn=new R,Xt=new He,Mh=new R(0,0,0),bh=new R(1,1,1),Ai=new R,Br=new R,It=new R,Cl=new He,Pl=new ni,ys=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],p=n[6],m=n[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Cl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pl.setFromEuler(this),this.setFromQuaternion(Pl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ys.DEFAULT_ORDER="XYZ";var xs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},Sh=0,Ll=new R,Mn=new ni,hi=new He,Fr=new R,rr=new R,Eh=new R,Th=new ni,Il=new R(1,0,0),Dl=new R(0,1,0),Ul=new R(0,0,1),wh={type:"added"},Ah={type:"removed"},_t=class r extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sh++}),this.uuid=cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new R,t=new ys,i=new ni,n=new R(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new He},normalMatrix:{value:new Ge}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mn.setFromAxisAngle(e,t),this.quaternion.multiply(Mn),this}rotateOnWorldAxis(e,t){return Mn.setFromAxisAngle(e,t),this.quaternion.premultiply(Mn),this}rotateX(e){return this.rotateOnAxis(Il,e)}rotateY(e){return this.rotateOnAxis(Dl,e)}rotateZ(e){return this.rotateOnAxis(Ul,e)}translateOnAxis(e,t){return Ll.copy(e).applyQuaternion(this.quaternion),this.position.add(Ll.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Il,e)}translateY(e){return this.translateOnAxis(Dl,e)}translateZ(e){return this.translateOnAxis(Ul,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Fr.copy(e):Fr.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(rr,Fr,this.up):hi.lookAt(Fr,rr,this.up),this.quaternion.setFromRotationMatrix(hi),n&&(hi.extractRotation(n.matrixWorld),Mn.setFromRotationMatrix(hi),this.quaternion.premultiply(Mn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(wh)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ah)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,e,Eh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,Th,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++){let s=t[i];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let n=this.children;for(let s=0,a=n.length;s<a;s++){let o=n[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),n.maxGeometryCount=this._maxGeometryCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),p=a(e.skeletons),m=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),f.length>0&&(i.nodes=f)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};_t.DEFAULT_UP=new R(0,1,0),_t.DEFAULT_MATRIX_AUTO_UPDATE=!0,_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jt=new R,ui=new R,ga=new R,di=new R,bn=new R,Sn=new R,Nl=new R,va=new R,_a=new R,ya=new R,Hr=!1,Ji=class r{constructor(e=new R,t=new R,i=new R){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),jt.subVectors(e,t),n.cross(jt);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){jt.subVectors(n,t),ui.subVectors(i,t),ga.subVectors(e,t);let a=jt.dot(jt),o=jt.dot(ui),l=jt.dot(ga),c=ui.dot(ui),h=ui.dot(ga),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let p=1/d,m=(c*l-o*h)*p,f=(a*h-o*l)*p;return s.set(1-m-f,f,m)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,di)!==null&&di.x>=0&&di.y>=0&&di.x+di.y<=1}static getUV(e,t,i,n,s,a,o,l){return Hr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Hr=!0),this.getInterpolation(e,t,i,n,s,a,o,l)}static getInterpolation(e,t,i,n,s,a,o,l){return this.getBarycoord(e,t,i,n,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,di.x),l.addScaledVector(a,di.y),l.addScaledVector(o,di.z),l)}static isFrontFacing(e,t,i,n){return jt.subVectors(i,t),ui.subVectors(e,t),jt.cross(ui).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jt.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),.5*jt.cross(ui).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,n,s){return Hr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Hr=!0),r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,a,o;bn.subVectors(n,i),Sn.subVectors(s,i),va.subVectors(e,i);let l=bn.dot(va),c=Sn.dot(va);if(l<=0&&c<=0)return t.copy(i);_a.subVectors(e,n);let h=bn.dot(_a),d=Sn.dot(_a);if(h>=0&&d<=h)return t.copy(n);let p=l*d-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(bn,a);ya.subVectors(e,s);let m=bn.dot(ya),f=Sn.dot(ya);if(f>=0&&m<=f)return t.copy(s);let g=m*c-l*f;if(g<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(Sn,o);let u=h*f-m*d;if(u<=0&&d-h>=0&&m-f>=0)return Nl.subVectors(s,n),o=(d-h)/(d-h+(m-f)),t.copy(n).addScaledVector(Nl,o);let _=1/(u+g+p);return a=g*_,o=p*_,t.copy(i).addScaledVector(bn,a).addScaledVector(Sn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},zr={h:0,s:0,l:0};function xa(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,qe.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,qe.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=qe.workingColorSpace){if(e=Ga(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=xa(a,s,e+1/3),this.g=xa(a,s,e),this.b=xa(a,s,e-1/3)}return qe.toWorkingColorSpace(this,n),this}setStyle(e,t=rt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rt){let i=Cc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Nn(e.r),this.g=Nn(e.g),this.b=Nn(e.b),this}copyLinearToSRGB(e){return this.r=la(e.r),this.g=la(e.g),this.b=la(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rt){return qe.fromWorkingColorSpace(Mt.copy(this),e),65536*Math.round(ht(255*Mt.r,0,255))+256*Math.round(ht(255*Mt.g,0,255))+Math.round(ht(255*Mt.b,0,255))}getHexString(e=rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.fromWorkingColorSpace(Mt.copy(this),t);let i=Mt.r,n=Mt.g,s=Mt.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=qe.workingColorSpace){return qe.fromWorkingColorSpace(Mt.copy(this),t),e.r=Mt.r,e.g=Mt.g,e.b=Mt.b,e}getStyle(e=rt){qe.fromWorkingColorSpace(Mt.copy(this),e);let t=Mt.r,i=Mt.g,n=Mt.b;return e!==rt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(zr);let i=cr(Ri.h,zr.h,t),n=cr(Ri.s,zr.s,t),s=cr(Ri.l,zr.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mt=new Ue;Ue.NAMES=Cc;var Rh=0,_i=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=cn(),this.name="",this.type="Material",this.blending=1,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Na,this.blendDst=Oa,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fn,this.stencilZFail=fn,this.stencilZPass=fn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==Di&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Na&&(i.blendSrc=this.blendSrc),this.blendDst!==Oa&&(i.blendDst=this.blendDst),this.blendEquation!==Yi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==fn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==fn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ze=class extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Fs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hd=Ch();function Ch(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,n[l]=24,n[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,n[l]=-c-1,n[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,n[l]=13,n[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,n[l]=24,n[256|l]=24):(i[l]=31744,i[256|l]=64512,n[l]=13,n[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(8388608&c)==0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}var ot=new R,Gr=new he,Ut=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=bl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Gr.fromBufferAttribute(this,t),Gr.applyMatrix3(e),this.setXY(t,Gr.x,Gr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ot.fromBufferAttribute(this,t),ot.applyMatrix3(e),this.setXYZ(t,ot.x,ot.y,ot.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ot.fromBufferAttribute(this,t),ot.applyMatrix4(e),this.setXYZ(t,ot.x,ot.y,ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ot.fromBufferAttribute(this,t),ot.applyNormalMatrix(e),this.setXYZ(t,ot.x,ot.y,ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ot.fromBufferAttribute(this,t),ot.transformDirection(e),this.setXYZ(t,ot.x,ot.y,ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=In(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Et(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=In(t,this.array)),t}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=In(t,this.array)),t}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=In(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=In(t,this.array)),t}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array),n=Et(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bl&&(e.usage=this.usage),e}};var Ms=class extends Ut{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var bs=class extends Ut{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var De=class extends Ut{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Ph=0,Bt=new He,Ma=new _t,En=new R,Dt=new Zt,sr=new Zt,ft=new R,Ye=class r extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=cn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rc(e)?bs:Ms)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ge().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bt.makeRotationFromQuaternion(e),this.applyMatrix4(Bt),this}rotateX(e){return Bt.makeRotationX(e),this.applyMatrix4(Bt),this}rotateY(e){return Bt.makeRotationY(e),this.applyMatrix4(Bt),this}rotateZ(e){return Bt.makeRotationZ(e),this.applyMatrix4(Bt),this}translate(e,t,i){return Bt.makeTranslation(e,t,i),this.applyMatrix4(Bt),this}scale(e,t,i){return Bt.makeScale(e,t,i),this.applyMatrix4(Bt),this}lookAt(e){return Ma.lookAt(e),Ma.updateMatrix(),this.applyMatrix4(Ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(En).negate(),this.translate(En.x,En.y,En.z),this}setFromPoints(e){let t=[];for(let i=0,n=e.length;i<n;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new De(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];Dt.setFromBufferAttribute(s),this.morphTargetsRelative?(ft.addVectors(this.boundingBox.min,Dt.min),this.boundingBox.expandByPoint(ft),ft.addVectors(this.boundingBox.max,Dt.max),this.boundingBox.expandByPoint(ft)):(this.boundingBox.expandByPoint(Dt.min),this.boundingBox.expandByPoint(Dt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new R,1/0);if(e){let i=this.boundingSphere.center;if(Dt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];sr.setFromBufferAttribute(o),this.morphTargetsRelative?(ft.addVectors(Dt.min,sr.min),Dt.expandByPoint(ft),ft.addVectors(Dt.max,sr.max),Dt.expandByPoint(ft)):(Dt.expandByPoint(sr.min),Dt.expandByPoint(sr.max))}Dt.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)ft.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(ft));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ft.fromBufferAttribute(o,c),l&&(En.fromBufferAttribute(e,c),ft.add(En)),n=Math.max(n,i.distanceToSquared(ft))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=e.array,n=t.position.array,s=t.normal.array,a=t.uv.array,o=n.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let U=0;U<o;U++)c[U]=new R,h[U]=new R;let d=new R,p=new R,m=new R,f=new he,g=new he,u=new he,_=new R,y=new R;function v(U,G,P){d.fromArray(n,3*U),p.fromArray(n,3*G),m.fromArray(n,3*P),f.fromArray(a,2*U),g.fromArray(a,2*G),u.fromArray(a,2*P),p.sub(d),m.sub(d),g.sub(f),u.sub(f);let H=1/(g.x*u.y-u.x*g.y);isFinite(H)&&(_.copy(p).multiplyScalar(u.y).addScaledVector(m,-g.y).multiplyScalar(H),y.copy(m).multiplyScalar(g.x).addScaledVector(p,-u.x).multiplyScalar(H),c[U].add(_),c[G].add(_),c[P].add(_),h[U].add(y),h[G].add(y),h[P].add(y))}let S=this.groups;S.length===0&&(S=[{start:0,count:i.length}]);for(let U=0,G=S.length;U<G;++U){let P=S[U],H=P.start;for(let j=H,re=H+P.count;j<re;j+=3)v(i[j+0],i[j+1],i[j+2])}let M=new R,b=new R,x=new R,L=new R;function E(U){x.fromArray(s,3*U),L.copy(x);let G=c[U];M.copy(G),M.sub(x.multiplyScalar(x.dot(G))).normalize(),b.crossVectors(L,G);let P=b.dot(h[U])<0?-1:1;l[4*U]=M.x,l[4*U+1]=M.y,l[4*U+2]=M.z,l[4*U+3]=P}for(let U=0,G=S.length;U<G;++U){let P=S[U],H=P.start;for(let j=H,re=H+P.count;j<re;j+=3)E(i[j+0]),E(i[j+1]),E(i[j+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ut(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);let n=new R,s=new R,a=new R,o=new R,l=new R,c=new R,h=new R,d=new R;if(e)for(let p=0,m=e.count;p<m;p+=3){let f=e.getX(p+0),g=e.getX(p+1),u=e.getX(p+2);n.fromBufferAttribute(t,f),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,u),h.subVectors(a,s),d.subVectors(n,s),h.cross(d),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,u),o.add(h),l.add(h),c.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(u,c.x,c.y,c.z)}else for(let p=0,m=t.count;p<m;p+=3)n.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,s),d.subVectors(n,s),h.cross(d),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ft.fromBufferAttribute(e,t),ft.normalize(),e.setXYZ(t,ft.x,ft.y,ft.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,p=new c.constructor(l.length*h),m=0,f=0;for(let g=0,u=l.length;g<u;g++){m=o.isInterleavedBufferAttribute?l[g]*o.data.stride+o.offset:l[g]*h;for(let _=0;_<h;_++)p[f++]=c[m++]}return new Ut(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=e(n[o],i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let p=e(c[h],i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,p=c.length;d<p;d++){let m=c[d];h.push(m.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let p=0,m=d.length;p<m;p++)h.push(d[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ol=new He,Xi=new kn,kr=new Kt,Bl=new R,Tn=new R,wn=new R,An=new R,ba=new R,Vr=new R,Wr=new he,Xr=new he,jr=new he,Fl=new R,Hl=new R,zl=new R,qr=new R,Yr=new R,ce=class extends _t{constructor(e=new Ye,t=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(s&&o){Vr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(ba.fromBufferAttribute(d,e),a?Vr.addScaledVector(ba,h):Vr.addScaledVector(ba.sub(t),h))}t.add(Vr)}return t}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),kr.copy(i.boundingSphere),kr.applyMatrix4(s),Xi.copy(e.ray).recast(e.near),kr.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(kr,Bl)===null||Xi.origin.distanceToSquared(Bl)>(e.far-e.near)**2))return;Ol.copy(s).invert(),Xi.copy(e.ray).applyMatrix4(Ol),i.boundingBox!==null&&Xi.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Xi)}}_computeIntersections(e,t,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,p=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,g=p.length;f<g;f++){let u=p[f],_=a[u.materialIndex];for(let y=Math.max(u.start,m.start),v=Math.min(o.count,Math.min(u.start+u.count,m.start+m.count));y<v;y+=3)n=Zr(this,_,e,i,c,h,d,o.getX(y),o.getX(y+1),o.getX(y+2)),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=u.materialIndex,t.push(n))}else for(let f=Math.max(0,m.start),g=Math.min(o.count,m.start+m.count);f<g;f+=3)n=Zr(this,a,e,i,c,h,d,o.getX(f),o.getX(f+1),o.getX(f+2)),n&&(n.faceIndex=Math.floor(f/3),t.push(n));else if(l!==void 0)if(Array.isArray(a))for(let f=0,g=p.length;f<g;f++){let u=p[f],_=a[u.materialIndex];for(let y=Math.max(u.start,m.start),v=Math.min(l.count,Math.min(u.start+u.count,m.start+m.count));y<v;y+=3)n=Zr(this,_,e,i,c,h,d,y,y+1,y+2),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=u.materialIndex,t.push(n))}else for(let f=Math.max(0,m.start),g=Math.min(l.count,m.start+m.count);f<g;f+=3)n=Zr(this,a,e,i,c,h,d,f,f+1,f+2),n&&(n.faceIndex=Math.floor(f/3),t.push(n))}};function Zr(r,e,t,i,n,s,a,o,l,c){r.getVertexPosition(o,Tn),r.getVertexPosition(l,wn),r.getVertexPosition(c,An);let h=(function(d,p,m,f,g,u,_,y){let v;if(v=p.side===bt?f.intersectTriangle(_,u,g,!0,y):f.intersectTriangle(g,u,_,p.side===Di,y),v===null)return null;Yr.copy(y),Yr.applyMatrix4(d.matrixWorld);let S=m.ray.origin.distanceTo(Yr);return S<m.near||S>m.far?null:{distance:S,point:Yr.clone(),object:d}})(r,e,t,i,Tn,wn,An,qr);if(h){n&&(Wr.fromBufferAttribute(n,o),Xr.fromBufferAttribute(n,l),jr.fromBufferAttribute(n,c),h.uv=Ji.getInterpolation(qr,Tn,wn,An,Wr,Xr,jr,new he)),s&&(Wr.fromBufferAttribute(s,o),Xr.fromBufferAttribute(s,l),jr.fromBufferAttribute(s,c),h.uv1=Ji.getInterpolation(qr,Tn,wn,An,Wr,Xr,jr,new he),h.uv2=h.uv1),a&&(Fl.fromBufferAttribute(a,o),Hl.fromBufferAttribute(a,l),zl.fromBufferAttribute(a,c),h.normal=Ji.getInterpolation(qr,Tn,wn,An,Fl,Hl,zl,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new R,materialIndex:0};Ji.getNormal(Tn,wn,An,d.normal),h.face=d}return h}var Ne=class r extends Ye{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],p=0,m=0;function f(g,u,_,y,v,S,M,b,x,L,E){let U=S/x,G=M/L,P=S/2,H=M/2,j=b/2,re=x+1,me=L+1,ne=0,Y=0,Q=new R;for(let X=0;X<me;X++){let se=X*G-H;for(let ve=0;ve<re;ve++){let C=ve*U-P;Q[g]=C*y,Q[u]=se*v,Q[_]=j,c.push(Q.x,Q.y,Q.z),Q[g]=0,Q[u]=0,Q[_]=b>0?1:-1,h.push(Q.x,Q.y,Q.z),d.push(ve/x),d.push(1-X/L),ne+=1}}for(let X=0;X<L;X++)for(let se=0;se<x;se++){let ve=p+se+re*X,C=p+se+re*(X+1),A=p+(se+1)+re*(X+1),W=p+(se+1)+re*X;l.push(ve,C,W),l.push(C,A,W),Y+=6}o.addGroup(m,Y,E),m+=Y,p+=ne}f("z","y","x",-1,-1,i,t,e,a,s,0),f("z","y","x",1,-1,i,t,-e,a,s,1),f("x","z","y",1,1,e,i,t,n,a,2),f("x","z","y",1,-1,e,i,-t,n,a,3),f("x","y","z",1,-1,e,t,i,n,s,4),f("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Vn(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Tt(r){let e={};for(let t=0;t<r.length;t++){let i=Vn(r[t]);for(let n in i)e[n]=i[n]}return e}function Pc(r){return r.getRenderTarget()===null?r.outputColorSpace:qe.workingColorSpace}var Lh={clone:Vn,merge:Tt},yi=class extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vn(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?t.uniforms[n]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[n]={type:"m4",value:s.toArray()}:t.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},vr=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=Gn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gt=class extends vr{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*gr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Un*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*gr*Math.atan(Math.tan(.5*Un*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Un*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Rn=-90,Xa=class extends _t{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new gt(Rn,1,e,t);n.layers=this.layers,this.add(n);let s=new gt(Rn,1,e,t);s.layers=this.layers,this.add(s);let a=new gt(Rn,1,e,t);a.layers=this.layers,this.add(a);let o=new gt(Rn,1,e,t);o.layers=this.layers,this.add(o);let l=new gt(Rn,1,e,t);l.layers=this.layers,this.add(l);let c=new gt(Rn,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Gn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==ps)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(d,p,m),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Ss=class extends Ft{constructor(e,t,i,n,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Bn,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ja=class extends vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];t.encoding!==void 0&&(hr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===tn?rt:ii),this.texture=new Ss(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:qt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ne(5,5,5),s=new yi({name:"CubemapFromEquirect",uniforms:Vn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bt,blending:0});s.uniforms.tEquirect.value=t;let a=new ce(n,s),o=t.minFilter;return t.minFilter===os&&(t.minFilter=qt),new Xa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}},Sa=new R,Ih=new R,Dh=new Ge,mi=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Sa.subVectors(i,t).cross(Ih.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Sa),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Dh.getNormalMatrix(e),n=this.coplanarPoint(Sa).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ji=new Kt,Kr=new R,Wn=class{constructor(e=new mi,t=new mi,i=new mi,n=new mi,s=new mi,a=new mi){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,n=e.elements,s=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],d=n[6],p=n[7],m=n[8],f=n[9],g=n[10],u=n[11],_=n[12],y=n[13],v=n[14],S=n[15];if(i[0].setComponents(l-s,p-c,u-m,S-_).normalize(),i[1].setComponents(l+s,p+c,u+m,S+_).normalize(),i[2].setComponents(l+a,p+h,u+f,S+y).normalize(),i[3].setComponents(l-a,p-h,u-f,S-y).normalize(),i[4].setComponents(l-o,p-d,u-g,S-v).normalize(),t===Gn)i[5].setComponents(l+o,p+d,u+g,S+v).normalize();else{if(t!==ps)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,d,g,v).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){return ji.center.set(0,0,0),ji.radius=.7071067811865476,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Kr.x=n.normal.x>0?e.max.x:e.min.x,Kr.y=n.normal.y>0?e.max.y:e.min.y,Kr.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Kr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Lc(){let r=null,e=!1,t=null,i=null;function n(s,a){t(s,a),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Uh(r,e){let t=e.isWebGL2,i=new WeakMap;return{get:function(n){return n.isInterleavedBufferAttribute&&(n=n.data),i.get(n)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let s=i.get(n);s&&(r.deleteBuffer(s.buffer),i.delete(n))},update:function(n,s){if(n.isGLBufferAttribute){let o=i.get(n);return void((!o||o.version<n.version)&&i.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version}))}n.isInterleavedBufferAttribute&&(n=n.data);let a=i.get(n);if(a===void 0)i.set(n,(function(o,l){let c=o.array,h=o.usage,d=c.byteLength,p=r.createBuffer(),m;if(r.bindBuffer(l,p),r.bufferData(l,c,h),o.onUploadCallback(),c instanceof Float32Array)m=r.FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");m=r.HALF_FLOAT}else m=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=r.SHORT;else if(c instanceof Uint32Array)m=r.UNSIGNED_INT;else if(c instanceof Int32Array)m=r.INT;else if(c instanceof Int8Array)m=r.BYTE;else if(c instanceof Uint8Array)m=r.UNSIGNED_BYTE;else{if(!(c instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);m=r.UNSIGNED_BYTE}return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}})(n,s));else if(a.version<n.version){if(a.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,c){let h=l.array,d=l._updateRange,p=l.updateRanges;if(r.bindBuffer(c,o),d.count===-1&&p.length===0&&r.bufferSubData(c,0,h),p.length!==0){for(let m=0,f=p.length;m<f;m++){let g=p[m];t?r.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count):r.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h.subarray(g.start,g.start+g.count))}l.clearUpdateRanges()}d.count!==-1&&(t?r.bufferSubData(c,d.offset*h.BYTES_PER_ELEMENT,h,d.offset,d.count):r.bufferSubData(c,d.offset*h.BYTES_PER_ELEMENT,h.subarray(d.offset,d.offset+d.count)),d.count=-1),l.onUploadCallback()})(a.buffer,n,s),a.version=n.version}}}}var ri=class r extends Ye{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=e/o,p=t/l,m=[],f=[],g=[],u=[];for(let _=0;_<h;_++){let y=_*p-a;for(let v=0;v<c;v++){let S=v*d-s;f.push(S,-y,0),g.push(0,0,1),u.push(v/o),u.push(1-_/l)}}for(let _=0;_<l;_++)for(let y=0;y<o;y++){let v=y+c*_,S=y+c*(_+1),M=y+1+c*(_+1),b=y+1+c*_;m.push(v,S,b),m.push(S,M,b)}this.setIndex(m),this.setAttribute("position",new De(f,3)),this.setAttribute("normal",new De(g,3)),this.setAttribute("uv",new De(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Fe={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},_e={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},ei={basic:{uniforms:Tt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Tt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Tt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Tt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Tt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Tt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Tt([_e.points,_e.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Tt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Tt([_e.common,_e.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Tt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Tt([_e.sprite,_e.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:Tt([_e.common,_e.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:Tt([_e.lights,_e.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};ei.physical={uniforms:Tt([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var Jr={r:0,b:0,g:0};function Nh(r,e,t,i,n,s,a){let o=new Ue(0),l,c,h=s===!0?0:1,d=null,p=0,m=null;function f(g,u){g.getRGB(Jr,Pc(r)),i.buffers.color.setClear(Jr.r,Jr.g,Jr.b,u,a)}return{getClearColor:function(){return o},setClearColor:function(g,u=1){o.set(g),h=u,f(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(g){h=g,f(o,h)},render:function(g,u){let _=!1,y=u.isScene===!0?u.background:null;y&&y.isTexture&&(y=(u.backgroundBlurriness>0?t:e).get(y)),y===null?f(o,h):y&&y.isColor&&(f(y,1),_=!0);let v=r.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||_)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Hs)?(c===void 0&&(c=new ce(new Ne(1,1,1),new yi({name:"BackgroundCubeMaterial",uniforms:Vn(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:bt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,c.material.toneMapped=qe.getTransfer(y.colorSpace)!==Ke,d===y&&p===y.version&&m===r.toneMapping||(c.material.needsUpdate=!0,d=y,p=y.version,m=r.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ce(new ri(2,2),new yi({name:"BackgroundMaterial",uniforms:Vn(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,l.material.toneMapped=qe.getTransfer(y.colorSpace)!==Ke,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),d===y&&p===y.version&&m===r.toneMapping||(l.material.needsUpdate=!0,d=y,p=y.version,m=r.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}}}function Oh(r,e,t,i){let n=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||s!==null,o={},l=m(null),c=l,h=!1;function d(M){return i.isWebGL2?r.bindVertexArray(M):s.bindVertexArrayOES(M)}function p(M){return i.isWebGL2?r.deleteVertexArray(M):s.deleteVertexArrayOES(M)}function m(M){let b=[],x=[],L=[];for(let E=0;E<n;E++)b[E]=0,x[E]=0,L[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:x,attributeDivisors:L,object:M,attributes:{},index:null}}function f(){let M=c.newAttributes;for(let b=0,x=M.length;b<x;b++)M[b]=0}function g(M){u(M,0)}function u(M,b){let x=c.newAttributes,L=c.enabledAttributes,E=c.attributeDivisors;x[M]=1,L[M]===0&&(r.enableVertexAttribArray(M),L[M]=1),E[M]!==b&&((i.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](M,b),E[M]=b)}function _(){let M=c.newAttributes,b=c.enabledAttributes;for(let x=0,L=b.length;x<L;x++)b[x]!==M[x]&&(r.disableVertexAttribArray(x),b[x]=0)}function y(M,b,x,L,E,U,G){G===!0?r.vertexAttribIPointer(M,b,x,E,U):r.vertexAttribPointer(M,b,x,L,E,U)}function v(){S(),h=!0,c!==l&&(c=l,d(c.object))}function S(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(M,b,x,L,E){let U=!1;if(a){let G=(function(P,H,j){let re=j.wireframe===!0,me=o[P.id];me===void 0&&(me={},o[P.id]=me);let ne=me[H.id];ne===void 0&&(ne={},me[H.id]=ne);let Y=ne[re];return Y===void 0&&(Y=m(i.isWebGL2?r.createVertexArray():s.createVertexArrayOES()),ne[re]=Y),Y})(L,x,b);c!==G&&(c=G,d(c.object)),U=(function(P,H,j,re){let me=c.attributes,ne=H.attributes,Y=0,Q=j.getAttributes();for(let X in Q)if(Q[X].location>=0){let se=me[X],ve=ne[X];if(ve===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(ve=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(ve=P.instanceColor)),se===void 0||se.attribute!==ve||ve&&se.data!==ve.data)return!0;Y++}return c.attributesNum!==Y||c.index!==re})(M,L,x,E),U&&(function(P,H,j,re){let me={},ne=H.attributes,Y=0,Q=j.getAttributes();for(let X in Q)if(Q[X].location>=0){let se=ne[X];se===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(se=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(se=P.instanceColor));let ve={};ve.attribute=se,se&&se.data&&(ve.data=se.data),me[X]=ve,Y++}c.attributes=me,c.attributesNum=Y,c.index=re})(M,L,x,E)}else{let G=b.wireframe===!0;c.geometry===L.id&&c.program===x.id&&c.wireframe===G||(c.geometry=L.id,c.program=x.id,c.wireframe=G,U=!0)}E!==null&&t.update(E,r.ELEMENT_ARRAY_BUFFER),(U||h)&&(h=!1,(function(G,P,H,j){if(i.isWebGL2===!1&&(G.isInstancedMesh||j.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;f();let re=j.attributes,me=H.getAttributes(),ne=P.defaultAttributeValues;for(let Y in me){let Q=me[Y];if(Q.location>=0){let X=re[Y];if(X===void 0&&(Y==="instanceMatrix"&&G.instanceMatrix&&(X=G.instanceMatrix),Y==="instanceColor"&&G.instanceColor&&(X=G.instanceColor)),X!==void 0){let se=X.normalized,ve=X.itemSize,C=t.get(X);if(C===void 0)continue;let A=C.buffer,W=C.type,ae=C.bytesPerElement,O=i.isWebGL2===!0&&(W===r.INT||W===r.UNSIGNED_INT||X.gpuType===xc);if(X.isInterleavedBufferAttribute){let ee=X.data,F=ee.stride,k=X.offset;if(ee.isInstancedInterleavedBuffer){for(let q=0;q<Q.locationSize;q++)u(Q.location+q,ee.meshPerAttribute);G.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let q=0;q<Q.locationSize;q++)g(Q.location+q);r.bindBuffer(r.ARRAY_BUFFER,A);for(let q=0;q<Q.locationSize;q++)y(Q.location+q,ve/Q.locationSize,W,se,F*ae,(k+ve/Q.locationSize*q)*ae,O)}else{if(X.isInstancedBufferAttribute){for(let ee=0;ee<Q.locationSize;ee++)u(Q.location+ee,X.meshPerAttribute);G.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ee=0;ee<Q.locationSize;ee++)g(Q.location+ee);r.bindBuffer(r.ARRAY_BUFFER,A);for(let ee=0;ee<Q.locationSize;ee++)y(Q.location+ee,ve/Q.locationSize,W,se,ve*ae,ve/Q.locationSize*ee*ae,O)}}else if(ne!==void 0){let se=ne[Y];if(se!==void 0)switch(se.length){case 2:r.vertexAttrib2fv(Q.location,se);break;case 3:r.vertexAttrib3fv(Q.location,se);break;case 4:r.vertexAttrib4fv(Q.location,se);break;default:r.vertexAttrib1fv(Q.location,se)}}}}_()})(M,b,x,L),E!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(E).buffer))},reset:v,resetDefaultState:S,dispose:function(){v();for(let M in o){let b=o[M];for(let x in b){let L=b[x];for(let E in L)p(L[E].object),delete L[E];delete b[x]}delete o[M]}},releaseStatesOfGeometry:function(M){if(o[M.id]===void 0)return;let b=o[M.id];for(let x in b){let L=b[x];for(let E in L)p(L[E].object),delete L[E];delete b[x]}delete o[M.id]},releaseStatesOfProgram:function(M){for(let b in o){let x=o[b];if(x[M.id]===void 0)continue;let L=x[M.id];for(let E in L)p(L[E].object),delete L[E];delete x[M.id]}},initAttributes:f,enableAttribute:g,disableUnusedAttributes:_}}function Bh(r,e,t,i){let n=i.isWebGL2,s;this.setMode=function(a){s=a},this.render=function(a,o){r.drawArrays(s,a,o),t.update(o,s,1)},this.renderInstances=function(a,o,l){if(l===0)return;let c,h;if(n)c=r,h="drawArraysInstanced";else if(c=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",c===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[h](s,a,o,l),t.update(o,s,l)},this.renderMultiDraw=function(a,o,l){if(l===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<l;h++)this.render(a[h],o[h]);else{c.multiDrawArraysWEBGL(s,a,0,o,0,l);let h=0;for(let d=0;d<l;d++)h+=o[d];t.update(h,s,1)}}}function Fh(r,e,t){let i;function n(S){if(S==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=n(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=s||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),g=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),u=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),y=d>0,v=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:l,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:n,precision:a,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:g,maxVaryings:u,maxFragmentUniforms:_,vertexTextures:y,floatFragmentTextures:v,floatVertexTextures:y&&v,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}function Hh(r){let e=this,t=null,i=0,n=!1,s=!1,a=new mi,o=new Ge,l={value:null,needsUpdate:!1};function c(h,d,p,m){let f=h!==null?h.length:0,g=null;if(f!==0){if(g=l.value,m!==!0||g===null){let u=p+4*f,_=d.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<u)&&(g=new Float32Array(u));for(let y=0,v=p;y!==f;++y,v+=4)a.copy(h[y]).applyMatrix4(_,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||i!==0||n;return n=d,i=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,p){let m=h.clippingPlanes,f=h.clipIntersection,g=h.clipShadows,u=r.get(h);if(!n||m===null||m.length===0||s&&!g)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let _=s?0:i,y=4*_,v=u.clippingState||null;l.value=v,v=c(m,d,y,p);for(let S=0;S!==y;++S)v[S]=t[S];u.clippingState=v,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=_}}}function zh(r){let e=new WeakMap;function t(n,s){return s===Ba?n.mapping=Bn:s===Fa&&(n.mapping=Fn),n}function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping;if(s===Ba||s===Fa){if(e.has(n))return t(e.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new ja(a.height/2);return o.fromEquirectangularTexture(r,n),e.set(n,o),n.addEventListener("dispose",i),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var Es=class extends vr{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gl=[.125,.215,.35,.446,.526,.582],ar=20,Ea=new Es,kl=new Ue,Ta=null,wa=0,Aa=0,qi=(1+Math.sqrt(5))/2,Cn=1/qi,Vl=[new R(1,1,1),new R(-1,1,1),new R(1,1,-1),new R(-1,1,-1),new R(0,qi,Cn),new R(0,qi,-Cn),new R(Cn,0,qi),new R(-Cn,0,qi),new R(qi,Cn,0),new R(-qi,Cn,0)],Ts=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){Ta=this._renderer.getRenderTarget(),wa=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,n,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ta,wa,Aa),e.scissorTest=!1,$r(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bn||e.mapping===Fn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ta=this._renderer.getRenderTarget(),wa=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:fr,format:ti,colorSpace:gi,depthBuffer:!1},n=Wl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wl(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,d=a-4+1+Gl.length;for(let p=0;p<d;p++){let m=Math.pow(2,h);l.push(m);let f=1/m;p>a-4?f=Gl[p-a+4-1]:p===0&&(f=0),c.push(f);let g=1/(m-2),u=-g,_=1+g,y=[u,u,_,u,_,_,u,u,_,_,u,_],v=6,S=6,M=3,b=2,x=1,L=new Float32Array(M*S*v),E=new Float32Array(b*S*v),U=new Float32Array(x*S*v);for(let P=0;P<v;P++){let H=P%3*2/3-1,j=P>2?0:-1,re=[H,j,0,H+2/3,j,0,H+2/3,j+1,0,H,j,0,H+2/3,j+1,0,H,j+1,0];L.set(re,M*S*P),E.set(y,b*S*P);let me=[P,P,P,P,P,P];U.set(me,x*S*P)}let G=new Ye;G.setAttribute("position",new Ut(L,M)),G.setAttribute("uv",new Ut(E,b)),G.setAttribute("faceIndex",new Ut(U,x)),o.push(G),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(ar),h=new R(0,1,0);return new yi({name:"SphericalGaussianBlur",defines:{n:ar,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Uo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return n}_compileMaterial(e){let t=new ce(this._lodPlanes[0],e);this._renderer.compile(t,Ea)}_sceneToCubeUV(e,t,i,n){let s=new gt(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(kl),l.toneMapping=Li,l.autoClear=!1;let d=new Ze({name:"PMREM.Background",side:bt,depthWrite:!1,depthTest:!1}),p=new ce(new Ne,d),m=!1,f=e.background;f?f.isColor&&(d.color.copy(f),e.background=null,m=!0):(d.color.copy(kl),m=!0);for(let g=0;g<6;g++){let u=g%3;u===0?(s.up.set(0,a[g],0),s.lookAt(o[g],0,0)):u===1?(s.up.set(0,0,a[g]),s.lookAt(0,o[g],0)):(s.up.set(0,a[g],0),s.lookAt(0,0,o[g]));let _=this._cubeSize;$r(n,u*_,g>2?_:0,_,_),l.setRenderTarget(n),m&&l.render(p,s),l.render(e,s)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===Bn||e.mapping===Fn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=jl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xl());let s=n?this._cubemapMaterial:this._equirectMaterial,a=new ce(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;$r(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,Ea)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let n=1;n<this._lodPlanes.length;n++){let s=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),a=Vl[(n-1)%Vl.length];this._blur(e,n-1,n,s,a)}t.autoClear=i}_blur(e,t,i,n,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",s),this._halfBlur(a,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new ce(this._lodPlanes[n],c),d=c.uniforms,p=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*p):2*Math.PI/39,f=s/m,g=isFinite(s)?1+Math.floor(3*f):ar;g>ar&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let u=[],_=0;for(let S=0;S<ar;++S){let M=S/f,b=Math.exp(-M*M/2);u.push(b),S===0?_+=b:S<g&&(_+=2*b)}for(let S=0;S<u.length;S++)u[S]=u[S]/_;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=u,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-i;let v=this._sizeLods[n];$r(t,3*v*(n>y-4?n-y+4:0),4*(this._cubeSize-v),3*v,2*v),l.setRenderTarget(t),l.render(h,Ea)}};function Wl(r,e,t){let i=new vi(r,e,t);return i.texture.mapping=Hs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $r(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function Xl(){return new yi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function jl(){return new yi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uo(),fragmentShader:`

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
	`}function Gh(r){let e=new WeakMap,t=null;function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping,a=s===Ba||s===Fa,o=s===Bn||s===Fn;if(a||o){if(n.isRenderTargetTexture&&n.needsPMREMUpdate===!0){n.needsPMREMUpdate=!1;let l=e.get(n);return t===null&&(t=new Ts(r)),l=a?t.fromEquirectangular(n,l):t.fromCubemap(n,l),e.set(n,l),l.texture}if(e.has(n))return e.get(n).texture;{let l=n.image;if(a&&l&&l.height>0||o&&l&&(function(c){let h=0,d=6;for(let p=0;p<d;p++)c[p]!==void 0&&h++;return h===d})(l)){t===null&&(t=new Ts(r));let c=a?t.fromEquirectangular(n):t.fromCubemap(n);return e.set(n,c),n.addEventListener("dispose",i),c.texture}return null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function kh(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let n=t(i);return n===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Vh(r,e,t,i){let n={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);for(let d in c.morphAttributes){let p=c.morphAttributes[d];for(let m=0,f=p.length;m<f;m++)e.remove(p[m])}c.removeEventListener("dispose",a),delete n[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,d=l.attributes.position,p=0;if(h!==null){let g=h.array;p=h.version;for(let u=0,_=g.length;u<_;u+=3){let y=g[u+0],v=g[u+1],S=g[u+2];c.push(y,v,v,S,S,y)}}else{if(d===void 0)return;{let g=d.array;p=d.version;for(let u=0,_=g.length/3-1;u<_;u+=3){let y=u+0,v=u+1,S=u+2;c.push(y,v,v,S,S,y)}}}let m=new(Rc(c)?bs:Ms)(c,1);m.version=p;let f=s.get(l);f&&e.remove(f),s.set(l,m)}return{get:function(l,c){return n[c.id]===!0||(c.addEventListener("dispose",a),n[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)e.update(c[d],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let d in h){let p=h[d];for(let m=0,f=p.length;m<f;m++)e.update(p[m],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function Wh(r,e,t,i){let n=i.isWebGL2,s,a,o;this.setMode=function(l){s=l},this.setIndex=function(l){a=l.type,o=l.bytesPerElement},this.render=function(l,c){r.drawElements(s,c,a,l*o),t.update(c,s,1)},this.renderInstances=function(l,c,h){if(h===0)return;let d,p;if(n)d=r,p="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",d===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");d[p](s,c,a,l*o,h),t.update(c,s,h)},this.renderMultiDraw=function(l,c,h){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<h;p++)this.render(l[p]/o,c[p]);else{d.multiDrawElementsWEBGL(s,c,0,a,l,0,h);let p=0;for(let m=0;m<h;m++)p+=c[m];t.update(p,s,1)}}}function Xh(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case r.TRIANGLES:e.triangles+=n*(t/3);break;case r.LINES:e.lines+=n*(t/2);break;case r.LINE_STRIP:e.lines+=n*(t-1);break;case r.LINE_LOOP:e.lines+=n*t;break;case r.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function jh(r,e){return r[0]-e[0]}function qh(r,e){return Math.abs(e[1])-Math.abs(r[1])}function Yh(r,e,t){let i={},n=new Float32Array(8),s=new WeakMap,a=new lt,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,c,h){let d=l.morphTargetInfluences;if(e.isWebGL2===!0){let p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,m=p!==void 0?p.length:0,f=s.get(c);if(f===void 0||f.count!==m){let H=function(){G.dispose(),s.delete(c),c.removeEventListener("dispose",H)};f!==void 0&&f.texture.dispose();let _=c.morphAttributes.position!==void 0,y=c.morphAttributes.normal!==void 0,v=c.morphAttributes.color!==void 0,S=c.morphAttributes.position||[],M=c.morphAttributes.normal||[],b=c.morphAttributes.color||[],x=0;_===!0&&(x=1),y===!0&&(x=2),v===!0&&(x=3);let L=c.attributes.position.count*x,E=1;L>e.maxTextureSize&&(E=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);let U=new Float32Array(L*E*4*m),G=new _s(U,L,E,m);G.type=Pi,G.needsUpdate=!0;let P=4*x;for(let j=0;j<m;j++){let re=S[j],me=M[j],ne=b[j],Y=L*E*4*j;for(let Q=0;Q<re.count;Q++){let X=Q*P;_===!0&&(a.fromBufferAttribute(re,Q),U[Y+X+0]=a.x,U[Y+X+1]=a.y,U[Y+X+2]=a.z,U[Y+X+3]=0),y===!0&&(a.fromBufferAttribute(me,Q),U[Y+X+4]=a.x,U[Y+X+5]=a.y,U[Y+X+6]=a.z,U[Y+X+7]=0),v===!0&&(a.fromBufferAttribute(ne,Q),U[Y+X+8]=a.x,U[Y+X+9]=a.y,U[Y+X+10]=a.z,U[Y+X+11]=ne.itemSize===4?a.w:1)}}f={count:m,texture:G,size:new he(L,E)},s.set(c,f),c.addEventListener("dispose",H)}let g=0;for(let _=0;_<d.length;_++)g+=d[_];let u=c.morphTargetsRelative?1:1-g;h.getUniforms().setValue(r,"morphTargetBaseInfluence",u),h.getUniforms().setValue(r,"morphTargetInfluences",d),h.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}else{let p=d===void 0?0:d.length,m=i[c.id];if(m===void 0||m.length!==p){m=[];for(let y=0;y<p;y++)m[y]=[y,0];i[c.id]=m}for(let y=0;y<p;y++){let v=m[y];v[0]=y,v[1]=d[y]}m.sort(qh);for(let y=0;y<8;y++)y<p&&m[y][1]?(o[y][0]=m[y][0],o[y][1]=m[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(jh);let f=c.morphAttributes.position,g=c.morphAttributes.normal,u=0;for(let y=0;y<8;y++){let v=o[y],S=v[0],M=v[1];S!==Number.MAX_SAFE_INTEGER&&M?(f&&c.getAttribute("morphTarget"+y)!==f[S]&&c.setAttribute("morphTarget"+y,f[S]),g&&c.getAttribute("morphNormal"+y)!==g[S]&&c.setAttribute("morphNormal"+y,g[S]),n[y]=M,u+=M):(f&&c.hasAttribute("morphTarget"+y)===!0&&c.deleteAttribute("morphTarget"+y),g&&c.hasAttribute("morphNormal"+y)===!0&&c.deleteAttribute("morphNormal"+y),n[y]=0)}let _=c.morphTargetsRelative?1:1-u;h.getUniforms().setValue(r,"morphTargetBaseInfluence",_),h.getUniforms().setValue(r,"morphTargetInfluences",n)}}}}function Zh(r,e,t,i){let n=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(n.get(c)!==o&&(e.update(c),n.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),n.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;n.get(h)!==o&&(h.update(),n.set(h,o))}return c},dispose:function(){n=new WeakMap}}}var ws=class extends Ft{constructor(e,t,i,n,s,a,o,l,c,h){if((h=h!==void 0?h:en)!==en&&h!==zn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===en&&(i=Ci),i===void 0&&h===zn&&(i=Qi),super(null,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:wt,this.minFilter=l!==void 0?l:wt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ic=new Ft,Dc=new ws(1,1);Dc.compareFunction=515;var Uc=new _s,Nc=new Wa,Oc=new Ss,ql=[],Yl=[],Zl=new Float32Array(16),Kl=new Float32Array(9),Jl=new Float32Array(4);function Yn(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=ql[n];if(s===void 0&&(s=new Float32Array(n),ql[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function ut(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function dt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Gs(r,e){let t=Yl[e];t===void 0&&(t=new Int32Array(e),Yl[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function Kh(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Jh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;r.uniform2fv(this.addr,e),dt(t,e)}}function $h(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ut(t,e))return;r.uniform3fv(this.addr,e),dt(t,e)}}function Qh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;r.uniform4fv(this.addr,e),dt(t,e)}}function eu(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(ut(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),dt(t,e)}else{if(ut(t,i))return;Jl.set(i),r.uniformMatrix2fv(this.addr,!1,Jl),dt(t,i)}}function tu(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(ut(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),dt(t,e)}else{if(ut(t,i))return;Kl.set(i),r.uniformMatrix3fv(this.addr,!1,Kl),dt(t,i)}}function iu(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(ut(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),dt(t,e)}else{if(ut(t,i))return;Zl.set(i),r.uniformMatrix4fv(this.addr,!1,Zl),dt(t,i)}}function nu(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function ru(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;r.uniform2iv(this.addr,e),dt(t,e)}}function su(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ut(t,e))return;r.uniform3iv(this.addr,e),dt(t,e)}}function au(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;r.uniform4iv(this.addr,e),dt(t,e)}}function ou(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function lu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;r.uniform2uiv(this.addr,e),dt(t,e)}}function cu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ut(t,e))return;r.uniform3uiv(this.addr,e),dt(t,e)}}function hu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;r.uniform4uiv(this.addr,e),dt(t,e)}}function uu(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s=this.type===r.SAMPLER_2D_SHADOW?Dc:Ic;t.setTexture2D(e||s,n)}function du(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Nc,n)}function pu(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Oc,n)}function mu(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Uc,n)}function fu(r,e){r.uniform1fv(this.addr,e)}function gu(r,e){let t=Yn(e,this.size,2);r.uniform2fv(this.addr,t)}function vu(r,e){let t=Yn(e,this.size,3);r.uniform3fv(this.addr,t)}function _u(r,e){let t=Yn(e,this.size,4);r.uniform4fv(this.addr,t)}function yu(r,e){let t=Yn(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function xu(r,e){let t=Yn(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Mu(r,e){let t=Yn(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function bu(r,e){r.uniform1iv(this.addr,e)}function Su(r,e){r.uniform2iv(this.addr,e)}function Eu(r,e){r.uniform3iv(this.addr,e)}function Tu(r,e){r.uniform4iv(this.addr,e)}function wu(r,e){r.uniform1uiv(this.addr,e)}function Au(r,e){r.uniform2uiv(this.addr,e)}function Ru(r,e){r.uniform3uiv(this.addr,e)}function Cu(r,e){r.uniform4uiv(this.addr,e)}function Pu(r,e,t){let i=this.cache,n=e.length,s=Gs(t,n);ut(i,s)||(r.uniform1iv(this.addr,s),dt(i,s));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||Ic,s[a])}function Lu(r,e,t){let i=this.cache,n=e.length,s=Gs(t,n);ut(i,s)||(r.uniform1iv(this.addr,s),dt(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Nc,s[a])}function Iu(r,e,t){let i=this.cache,n=e.length,s=Gs(t,n);ut(i,s)||(r.uniform1iv(this.addr,s),dt(i,s));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||Oc,s[a])}function Du(r,e,t){let i=this.cache,n=e.length,s=Gs(t,n);ut(i,s)||(r.uniform1iv(this.addr,s),dt(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||Uc,s[a])}var qa=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(n){switch(n){case 5126:return Kh;case 35664:return Jh;case 35665:return $h;case 35666:return Qh;case 35674:return eu;case 35675:return tu;case 35676:return iu;case 5124:case 35670:return nu;case 35667:case 35671:return ru;case 35668:case 35672:return su;case 35669:case 35673:return au;case 5125:return ou;case 36294:return lu;case 36295:return cu;case 36296:return hu;case 35678:case 36198:case 36298:case 36306:case 35682:return uu;case 35679:case 36299:case 36307:return du;case 35680:case 36300:case 36308:case 36293:return pu;case 36289:case 36303:case 36311:case 36292:return mu}})(t.type)}},Ya=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(n){switch(n){case 5126:return fu;case 35664:return gu;case 35665:return vu;case 35666:return _u;case 35674:return yu;case 35675:return xu;case 35676:return Mu;case 5124:case 35670:return bu;case 35667:case 35671:return Su;case 35668:case 35672:return Eu;case 35669:case 35673:return Tu;case 5125:return wu;case 36294:return Au;case 36295:return Ru;case 36296:return Cu;case 35678:case 36198:case 36298:case 36306:case 35682:return Pu;case 35679:case 36299:case 36307:return Lu;case 35680:case 36300:case 36308:case 36293:return Iu;case 36289:case 36303:case 36311:case 36292:return Du}})(t.type)}},Za=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(e,t[o.id],i)}}},Ra=/(\w+)(\])?(\[|\.)?/g;function $l(r,e){r.seq.push(e),r.map[e.id]=e}function Uu(r,e,t){let i=r.name,n=i.length;for(Ra.lastIndex=0;;){let s=Ra.exec(i),a=Ra.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===n){$l(t,c===void 0?new qa(o,r,e):new Ya(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new Za(o),$l(t,h)),t=h}}}var On=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n);Uu(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function Ql(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var Nu=37297,Ou=0;function ec(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),n=r.getShaderInfoLog(e).trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+(function(o,l){let c=o.split(`
`),h=[],d=Math.max(l-6,0),p=Math.min(l+6,c.length);for(let m=d;m<p;m++){let f=m+1;h.push(`${f===l?">":" "} ${f}: ${c[m]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return n}function Bu(r,e){let t=(function(i){let n=qe.getPrimaries(qe.workingColorSpace),s=qe.getPrimaries(i),a;switch(n===s?a="":n===ds&&s===us?a="LinearDisplayP3ToLinearSRGB":n===us&&s===ds&&(a="LinearSRGBToLinearDisplayP3"),i){case gi:case zs:return[a,"LinearTransferOETF"];case rt:case Do:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[a,"LinearTransferOETF"]}})(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Fu(r,e){let t;switch(e){case ch:t="Linear";break;case hh:t="Reinhard";break;case uh:t="OptimizedCineon";break;case dh:t="ACESFilmic";break;case mh:t="AgX";break;case ph:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Pn(r){return r!==""}function tc(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ic(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Hu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ka(r){return r.replace(Hu,Gu)}var zu=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Gu(r,e){let t=Fe[e];if(t===void 0){let i=zu.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Fe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Ka(t)}var ku=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nc(r){return r.replace(ku,Vu)}function Vu(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function rc(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Wu(r,e,t,i){let n=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(P){let H="SHADOWMAP_TYPE_BASIC";return P.shadowMapType===_c?H="SHADOWMAP_TYPE_PCF":P.shadowMapType===ah?H="SHADOWMAP_TYPE_PCF_SOFT":P.shadowMapType===pi&&(H="SHADOWMAP_TYPE_VSM"),H})(t),c=(function(P){let H="ENVMAP_TYPE_CUBE";if(P.envMap)switch(P.envMapMode){case Bn:case Fn:H="ENVMAP_TYPE_CUBE";break;case Hs:H="ENVMAP_TYPE_CUBE_UV"}return H})(t),h=(function(P){let H="ENVMAP_MODE_REFLECTION";return P.envMap&&P.envMapMode===Fn&&(H="ENVMAP_MODE_REFRACTION"),H})(t),d=(function(P){let H="ENVMAP_BLENDING_NONE";if(P.envMap)switch(P.combine){case Fs:H="ENVMAP_BLENDING_MULTIPLY";break;case oh:H="ENVMAP_BLENDING_MIX";break;case lh:H="ENVMAP_BLENDING_ADD"}return H})(t),p=(function(P){let H=P.envMapCubeUVHeight;if(H===null)return null;let j=Math.log2(H)-2,re=1/H;return{texelWidth:1/(3*Math.max(Math.pow(2,j),112)),texelHeight:re,maxMip:j}})(t),m=t.isWebGL2?"":(function(P){return[P.extensionDerivatives||P.envMapCubeUVHeight||P.bumpMap||P.normalMapTangentSpace||P.clearcoatNormalMap||P.flatShading||P.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(P.extensionFragDepth||P.logarithmicDepthBuffer)&&P.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",P.extensionDrawBuffers&&P.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(P.extensionShaderTextureLOD||P.envMap||P.transmission)&&P.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Pn).join(`
`)})(t),f=(function(P){return[P.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Pn).join(`
`)})(t),g=(function(P){let H=[];for(let j in P){let re=P[j];re!==!1&&H.push("#define "+j+" "+re)}return H.join(`
`)})(s),u=n.createProgram(),_,y,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pn).join(`
`),_.length>0&&(_+=`
`),y=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pn).join(`
`),y.length>0&&(y+=`
`)):(_=[rc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pn).join(`
`),y=[m,rc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?Fe.tonemapping_pars_fragment:"",t.toneMapping!==Li?Fu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,Bu("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pn).join(`
`)),a=Ka(a),a=tc(a,t),a=ic(a,t),o=Ka(o),o=tc(o,t),o=ic(o,t),a=nc(a),o=nc(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,_=[f,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let S=v+_+a,M=v+y+o,b=Ql(n,n.VERTEX_SHADER,S),x=Ql(n,n.FRAGMENT_SHADER,M);function L(P){if(r.debug.checkShaderErrors){let H=n.getProgramInfoLog(u).trim(),j=n.getShaderInfoLog(b).trim(),re=n.getShaderInfoLog(x).trim(),me=!0,ne=!0;if(n.getProgramParameter(u,n.LINK_STATUS)===!1)if(me=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,u,b,x);else{let Y=ec(n,b,"vertex"),Q=ec(n,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(u,n.VALIDATE_STATUS)+`

Program Info Log: `+H+`
`+Y+`
`+Q)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):j!==""&&re!==""||(ne=!1);ne&&(P.diagnostics={runnable:me,programLog:H,vertexShader:{log:j,prefix:_},fragmentShader:{log:re,prefix:y}})}n.deleteShader(b),n.deleteShader(x),E=new On(n,u),U=(function(H,j){let re={},me=H.getProgramParameter(j,H.ACTIVE_ATTRIBUTES);for(let ne=0;ne<me;ne++){let Y=H.getActiveAttrib(j,ne),Q=Y.name,X=1;Y.type===H.FLOAT_MAT2&&(X=2),Y.type===H.FLOAT_MAT3&&(X=3),Y.type===H.FLOAT_MAT4&&(X=4),re[Q]={type:Y.type,location:H.getAttribLocation(j,Q),locationSize:X}}return re})(n,u)}let E,U;n.attachShader(u,b),n.attachShader(u,x),t.index0AttributeName!==void 0?n.bindAttribLocation(u,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(u,0,"position"),n.linkProgram(u),this.getUniforms=function(){return E===void 0&&L(this),E},this.getAttributes=function(){return U===void 0&&L(this),U};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=n.getProgramParameter(u,Nu)),G},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(u),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ou++,this.cacheKey=e,this.usedTimes=1,this.program=u,this.vertexShader=b,this.fragmentShader=x,this}var Xu=0,Ja=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new $a(e),t.set(e,i)),i}},$a=class{constructor(e){this.id=Xu++,this.code=e,this.usedTimes=0}};function ju(r,e,t,i,n,s,a){let o=new xs,l=new Ja,c=[],h=n.isWebGL2,d=n.logarithmicDepthBuffer,p=n.vertexTextures,m=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(u){return u===0?"uv":`uv${u}`}return{getParameters:function(u,_,y,v,S){let M=v.fog,b=S.geometry,x=u.isMeshStandardMaterial?v.environment:null,L=(u.isMeshStandardMaterial?t:e).get(u.envMap||x),E=L&&L.mapping===Hs?L.image.height:null,U=f[u.type];u.precision!==null&&(m=n.getMaxPrecision(u.precision),m!==u.precision&&console.warn("THREE.WebGLProgram.getParameters:",u.precision,"not supported, using",m,"instead."));let G=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,P=G!==void 0?G.length:0,H,j,re,me,ne=0;if(b.morphAttributes.position!==void 0&&(ne=1),b.morphAttributes.normal!==void 0&&(ne=2),b.morphAttributes.color!==void 0&&(ne=3),U){let mt=ei[U];H=mt.vertexShader,j=mt.fragmentShader}else H=u.vertexShader,j=u.fragmentShader,l.update(u),re=l.getVertexShaderID(u),me=l.getFragmentShaderID(u);let Y=r.getRenderTarget(),Q=S.isInstancedMesh===!0,X=S.isBatchedMesh===!0,se=!!u.map,ve=!!u.matcap,C=!!L,A=!!u.aoMap,W=!!u.lightMap,ae=!!u.bumpMap,O=!!u.normalMap,ee=!!u.displacementMap,F=!!u.emissiveMap,k=!!u.metalnessMap,q=!!u.roughnessMap,$=u.anisotropy>0,ie=u.clearcoat>0,w=u.iridescence>0,le=u.sheen>0,Z=u.transmission>0,K=$&&!!u.anisotropyMap,ue=ie&&!!u.clearcoatMap,ye=ie&&!!u.clearcoatNormalMap,Me=ie&&!!u.clearcoatRoughnessMap,Ee=w&&!!u.iridescenceMap,Le=w&&!!u.iridescenceThicknessMap,Te=le&&!!u.sheenColorMap,we=le&&!!u.sheenRoughnessMap,Oe=!!u.specularMap,at=!!u.specularColorMap,Ce=!!u.specularIntensityMap,Be=Z&&!!u.transmissionMap,ze=Z&&!!u.thicknessMap,Fi=!!u.gradientMap,bi=!!u.alphaMap,dn=u.alphaTest>0,At=!!u.alphaHash,vt=!!u.extensions,oi=!!b.attributes.uv1,te=!!b.attributes.uv2,Hi=!!b.attributes.uv3,zi=Li;return u.toneMapped&&(Y!==null&&Y.isXRRenderTarget!==!0||(zi=r.toneMapping)),{isWebGL2:h,shaderID:U,shaderType:u.type,shaderName:u.name,vertexShader:H,fragmentShader:j,defines:u.defines,customVertexShaderID:re,customFragmentShaderID:me,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:m,batching:X,instancing:Q,instancingColor:Q&&S.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:Y===null?r.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:gi,map:se,matcap:ve,envMap:C,envMapMode:C&&L.mapping,envMapCubeUVHeight:E,aoMap:A,lightMap:W,bumpMap:ae,normalMap:O,displacementMap:p&&ee,emissiveMap:F,normalMapObjectSpace:O&&u.normalMapType===1,normalMapTangentSpace:O&&u.normalMapType===0,metalnessMap:k,roughnessMap:q,anisotropy:$,anisotropyMap:K,clearcoat:ie,clearcoatMap:ue,clearcoatNormalMap:ye,clearcoatRoughnessMap:Me,iridescence:w,iridescenceMap:Ee,iridescenceThicknessMap:Le,sheen:le,sheenColorMap:Te,sheenRoughnessMap:we,specularMap:Oe,specularColorMap:at,specularIntensityMap:Ce,transmission:Z,transmissionMap:Be,thicknessMap:ze,gradientMap:Fi,opaque:u.transparent===!1&&u.blending===1,alphaMap:bi,alphaTest:dn,alphaHash:At,combine:u.combine,mapUv:se&&g(u.map.channel),aoMapUv:A&&g(u.aoMap.channel),lightMapUv:W&&g(u.lightMap.channel),bumpMapUv:ae&&g(u.bumpMap.channel),normalMapUv:O&&g(u.normalMap.channel),displacementMapUv:ee&&g(u.displacementMap.channel),emissiveMapUv:F&&g(u.emissiveMap.channel),metalnessMapUv:k&&g(u.metalnessMap.channel),roughnessMapUv:q&&g(u.roughnessMap.channel),anisotropyMapUv:K&&g(u.anisotropyMap.channel),clearcoatMapUv:ue&&g(u.clearcoatMap.channel),clearcoatNormalMapUv:ye&&g(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&g(u.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&g(u.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&g(u.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&g(u.sheenColorMap.channel),sheenRoughnessMapUv:we&&g(u.sheenRoughnessMap.channel),specularMapUv:Oe&&g(u.specularMap.channel),specularColorMapUv:at&&g(u.specularColorMap.channel),specularIntensityMapUv:Ce&&g(u.specularIntensityMap.channel),transmissionMapUv:Be&&g(u.transmissionMap.channel),thicknessMapUv:ze&&g(u.thicknessMap.channel),alphaMapUv:bi&&g(u.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(O||$),vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,vertexUv1s:oi,vertexUv2s:te,vertexUv3s:Hi,pointsUvs:S.isPoints===!0&&!!b.attributes.uv&&(se||bi),fog:!!M,useFog:u.fog===!0,fogExp2:M&&M.isFogExp2,flatShading:u.flatShading===!0,sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:S.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:ne,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:u.dithering,shadowMapEnabled:r.shadowMap.enabled&&y.length>0,shadowMapType:r.shadowMap.type,toneMapping:zi,useLegacyLights:r._useLegacyLights,decodeVideoTexture:se&&u.map.isVideoTexture===!0&&qe.getTransfer(u.map.colorSpace)===Ke,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===2,flipSided:u.side===bt,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionDerivatives:vt&&u.extensions.derivatives===!0,extensionFragDepth:vt&&u.extensions.fragDepth===!0,extensionDrawBuffers:vt&&u.extensions.drawBuffers===!0,extensionShaderTextureLOD:vt&&u.extensions.shaderTextureLOD===!0,extensionClipCullDistance:vt&&u.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()}},getProgramCacheKey:function(u){let _=[];if(u.shaderID?_.push(u.shaderID):(_.push(u.customVertexShaderID),_.push(u.customFragmentShaderID)),u.defines!==void 0)for(let y in u.defines)_.push(y),_.push(u.defines[y]);return u.isRawShaderMaterial===!1&&((function(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)})(_,u),(function(y,v){o.disableAll(),v.isWebGL2&&o.enable(0),v.supportsVertexTextures&&o.enable(1),v.instancing&&o.enable(2),v.instancingColor&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),y.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.skinning&&o.enable(4),v.morphTargets&&o.enable(5),v.morphNormals&&o.enable(6),v.morphColors&&o.enable(7),v.premultipliedAlpha&&o.enable(8),v.shadowMapEnabled&&o.enable(9),v.useLegacyLights&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),y.push(o.mask)})(_,u),_.push(r.outputColorSpace)),_.push(u.customProgramCacheKey),_.join()},getUniforms:function(u){let _=f[u.type],y;if(_){let v=ei[_];y=Lh.clone(v.uniforms)}else y=u.uniforms;return y},acquireProgram:function(u,_){let y;for(let v=0,S=c.length;v<S;v++){let M=c[v];if(M.cacheKey===_){y=M,++y.usedTimes;break}}return y===void 0&&(y=new Wu(r,_,u,s),c.push(y)),y},releaseProgram:function(u){if(--u.usedTimes==0){let _=c.indexOf(u);c[_]=c[c.length-1],c.pop(),u.destroy()}},releaseShaderCache:function(u){l.remove(u)},programs:c,dispose:function(){l.dispose()}}}function qu(){let r=new WeakMap;return{get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,i){r.get(e)[t]=i},dispose:function(){r=new WeakMap}}}function Yu(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function sc(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function ac(){let r=[],e=0,t=[],i=[],n=[];function s(a,o,l,c,h,d){let p=r[e];return p===void 0?(p={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:d},r[e]=p):(p.id=a.id,p.object=a,p.geometry=o,p.material=l,p.groupOrder=c,p.renderOrder=a.renderOrder,p.z=h,p.group=d),e++,p}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(a,o,l,c,h,d){let p=s(a,o,l,c,h,d);l.transmission>0?i.push(p):l.transparent===!0?n.push(p):t.push(p)},unshift:function(a,o,l,c,h,d){let p=s(a,o,l,c,h,d);l.transmission>0?i.unshift(p):l.transparent===!0?n.unshift(p):t.unshift(p)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Yu),i.length>1&&i.sort(o||sc),n.length>1&&n.sort(o||sc)}}}function Zu(){let r=new WeakMap;return{get:function(e,t){let i=r.get(e),n;return i===void 0?(n=new ac,r.set(e,[n])):t>=i.length?(n=new ac,i.push(n)):n=i[t],n},dispose:function(){r=new WeakMap}}}function Ku(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Ue};break;case"SpotLight":t={position:new R,direction:new R,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new R,halfWidth:new R,halfHeight:new R}}return r[e.id]=t,t}}}var Ju=0;function $u(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Qu(r,e){let t=new Ku,i=(function(){let l={};return{get:function(c){if(l[c.id]!==void 0)return l[c.id];let h;switch(c.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3}}return l[c.id]=h,h}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);let s=new R,a=new He,o=new He;return{setup:function(l,c){let h=0,d=0,p=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let m=0,f=0,g=0,u=0,_=0,y=0,v=0,S=0,M=0,b=0,x=0;l.sort($u);let L=c===!0?Math.PI:1;for(let U=0,G=l.length;U<G;U++){let P=l[U],H=P.color,j=P.intensity,re=P.distance,me=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=H.r*j*L,d+=H.g*j*L,p+=H.b*j*L;else if(P.isLightProbe){for(let ne=0;ne<9;ne++)n.probe[ne].addScaledVector(P.sh.coefficients[ne],j);x++}else if(P.isDirectionalLight){let ne=t.get(P);if(ne.color.copy(P.color).multiplyScalar(P.intensity*L),P.castShadow){let Y=P.shadow,Q=i.get(P);Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=me,n.directionalShadowMatrix[m]=P.shadow.matrix,y++}n.directional[m]=ne,m++}else if(P.isSpotLight){let ne=t.get(P);ne.position.setFromMatrixPosition(P.matrixWorld),ne.color.copy(H).multiplyScalar(j*L),ne.distance=re,ne.coneCos=Math.cos(P.angle),ne.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),ne.decay=P.decay,n.spot[g]=ne;let Y=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,Y.updateMatrices(P),P.castShadow&&b++),n.spotLightMatrix[g]=Y.matrix,P.castShadow){let Q=i.get(P);Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,n.spotShadow[g]=Q,n.spotShadowMap[g]=me,S++}g++}else if(P.isRectAreaLight){let ne=t.get(P);ne.color.copy(H).multiplyScalar(j),ne.halfWidth.set(.5*P.width,0,0),ne.halfHeight.set(0,.5*P.height,0),n.rectArea[u]=ne,u++}else if(P.isPointLight){let ne=t.get(P);if(ne.color.copy(P.color).multiplyScalar(P.intensity*L),ne.distance=P.distance,ne.decay=P.decay,P.castShadow){let Y=P.shadow,Q=i.get(P);Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,Q.shadowCameraNear=Y.camera.near,Q.shadowCameraFar=Y.camera.far,n.pointShadow[f]=Q,n.pointShadowMap[f]=me,n.pointShadowMatrix[f]=P.shadow.matrix,v++}n.point[f]=ne,f++}else if(P.isHemisphereLight){let ne=t.get(P);ne.skyColor.copy(P.color).multiplyScalar(j*L),ne.groundColor.copy(P.groundColor).multiplyScalar(j*L),n.hemi[_]=ne,_++}}u>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;let E=n.hash;E.directionalLength===m&&E.pointLength===f&&E.spotLength===g&&E.rectAreaLength===u&&E.hemiLength===_&&E.numDirectionalShadows===y&&E.numPointShadows===v&&E.numSpotShadows===S&&E.numSpotMaps===M&&E.numLightProbes===x||(n.directional.length=m,n.spot.length=g,n.rectArea.length=u,n.point.length=f,n.hemi.length=_,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=S+M-b,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=x,E.directionalLength=m,E.pointLength=f,E.spotLength=g,E.rectAreaLength=u,E.hemiLength=_,E.numDirectionalShadows=y,E.numPointShadows=v,E.numSpotShadows=S,E.numSpotMaps=M,E.numLightProbes=x,n.version=Ju++)},setupView:function(l,c){let h=0,d=0,p=0,m=0,f=0,g=c.matrixWorldInverse;for(let u=0,_=l.length;u<_;u++){let y=l[u];if(y.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(y.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),a.copy(y.matrixWorld),a.premultiply(g),o.extractRotation(a),v.halfWidth.set(.5*y.width,0,0),v.halfHeight.set(0,.5*y.height,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let v=n.hemi[f];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),f++}}},state:n}}function oc(r,e){let t=new Qu(r,e),i=[],n=[];return{init:function(){i.length=0,n.length=0},state:{lightsArray:i,shadowsArray:n,lights:t},setupLights:function(s){t.setup(i,s)},setupLightsView:function(s){t.setupView(i,s)},pushLight:function(s){i.push(s)},pushShadow:function(s){n.push(s)}}}function ed(r,e){let t=new WeakMap;return{get:function(i,n=0){let s=t.get(i),a;return s===void 0?(a=new oc(r,e),t.set(i,[a])):n>=s.length?(a=new oc(r,e),s.push(a)):a=s[n],a},dispose:function(){t=new WeakMap}}}var Qa=class extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},eo=class extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function td(r,e,t){let i=new Wn,n=new he,s=new he,a=new lt,o=new Qa({depthPacking:3201}),l=new eo,c={},h=t.maxTextureSize,d={[Di]:bt,[bt]:Di,2:2},p=new yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:`void main() {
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
}`}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let f=new Ye;f.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ce(f,p),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_c;let _=this.type;function y(b,x){let L=e.update(g);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new vi(n.x,n.y)),p.uniforms.shadow_pass.value=b.map.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(x,null,L,p,g,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(x,null,L,m,g,null)}function v(b,x,L,E){let U=null,G=L.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(G!==void 0)U=G;else if(U=L.isPointLight===!0?l:o,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0){let P=U.uuid,H=x.uuid,j=c[P];j===void 0&&(j={},c[P]=j);let re=j[H];re===void 0&&(re=U.clone(),j[H]=re,x.addEventListener("dispose",M)),U=re}return U.visible=x.visible,U.wireframe=x.wireframe,U.side=E===pi?x.shadowSide!==null?x.shadowSide:x.side:x.shadowSide!==null?x.shadowSide:d[x.side],U.alphaMap=x.alphaMap,U.alphaTest=x.alphaTest,U.map=x.map,U.clipShadows=x.clipShadows,U.clippingPlanes=x.clippingPlanes,U.clipIntersection=x.clipIntersection,U.displacementMap=x.displacementMap,U.displacementScale=x.displacementScale,U.displacementBias=x.displacementBias,U.wireframeLinewidth=x.wireframeLinewidth,U.linewidth=x.linewidth,L.isPointLight===!0&&U.isMeshDistanceMaterial===!0&&(r.properties.get(U).light=L),U}function S(b,x,L,E,U){if(b.visible===!1)return;if(b.layers.test(x.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===pi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,b.matrixWorld);let P=e.update(b),H=b.material;if(Array.isArray(H)){let j=P.groups;for(let re=0,me=j.length;re<me;re++){let ne=j[re],Y=H[ne.materialIndex];if(Y&&Y.visible){let Q=v(b,Y,E,U);b.onBeforeShadow(r,b,x,L,P,Q,ne),r.renderBufferDirect(L,null,P,Q,b,ne),b.onAfterShadow(r,b,x,L,P,Q,ne)}}}else if(H.visible){let j=v(b,H,E,U);b.onBeforeShadow(r,b,x,L,P,j,null),r.renderBufferDirect(L,null,P,j,b,null),b.onAfterShadow(r,b,x,L,P,j,null)}}let G=b.children;for(let P=0,H=G.length;P<H;P++)S(G[P],x,L,E,U)}function M(b){b.target.removeEventListener("dispose",M);for(let x in c){let L=c[x],E=b.target.uuid;E in L&&(L[E].dispose(),delete L[E])}}this.render=function(b,x,L){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||b.length===0)return;let E=r.getRenderTarget(),U=r.getActiveCubeFace(),G=r.getActiveMipmapLevel(),P=r.state;P.setBlending(0),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let H=_!==pi&&this.type===pi,j=_===pi&&this.type!==pi;for(let re=0,me=b.length;re<me;re++){let ne=b[re],Y=ne.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;n.copy(Y.mapSize);let Q=Y.getFrameExtents();if(n.multiply(Q),s.copy(Y.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/Q.x),n.x=s.x*Q.x,Y.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/Q.y),n.y=s.y*Q.y,Y.mapSize.y=s.y)),Y.map===null||H===!0||j===!0){let se=this.type!==pi?{minFilter:wt,magFilter:wt}:{};Y.map!==null&&Y.map.dispose(),Y.map=new vi(n.x,n.y,se),Y.map.texture.name=ne.name+".shadowMap",Y.camera.updateProjectionMatrix()}r.setRenderTarget(Y.map),r.clear();let X=Y.getViewportCount();for(let se=0;se<X;se++){let ve=Y.getViewport(se);a.set(s.x*ve.x,s.y*ve.y,s.x*ve.z,s.y*ve.w),P.viewport(a),Y.updateMatrices(ne,se),i=Y.getFrustum(),S(x,L,Y.camera,ne,this.type)}Y.isPointLightShadow!==!0&&this.type===pi&&y(Y,L),Y.needsUpdate=!1}_=this.type,u.needsUpdate=!1,r.setRenderTarget(E,U,G)}}function id(r,e,t){let i=t.isWebGL2,n=new function(){let w=!1,le=new lt,Z=null,K=new lt(0,0,0,0);return{setMask:function(ue){Z===ue||w||(r.colorMask(ue,ue,ue,ue),Z=ue)},setLocked:function(ue){w=ue},setClear:function(ue,ye,Me,Ee,Le){Le===!0&&(ue*=Ee,ye*=Ee,Me*=Ee),le.set(ue,ye,Me,Ee),K.equals(le)===!1&&(r.clearColor(ue,ye,Me,Ee),K.copy(le))},reset:function(){w=!1,Z=null,K.set(-1,0,0,0)}}},s=new function(){let w=!1,le=null,Z=null,K=null;return{setTest:function(ue){ue?ae(r.DEPTH_TEST):O(r.DEPTH_TEST)},setMask:function(ue){le===ue||w||(r.depthMask(ue),le=ue)},setFunc:function(ue){if(Z!==ue){switch(ue){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}Z=ue}},setLocked:function(ue){w=ue},setClear:function(ue){K!==ue&&(r.clearDepth(ue),K=ue)},reset:function(){w=!1,le=null,Z=null,K=null}}},a=new function(){let w=!1,le=null,Z=null,K=null,ue=null,ye=null,Me=null,Ee=null,Le=null;return{setTest:function(Te){w||(Te?ae(r.STENCIL_TEST):O(r.STENCIL_TEST))},setMask:function(Te){le===Te||w||(r.stencilMask(Te),le=Te)},setFunc:function(Te,we,Oe){Z===Te&&K===we&&ue===Oe||(r.stencilFunc(Te,we,Oe),Z=Te,K=we,ue=Oe)},setOp:function(Te,we,Oe){ye===Te&&Me===we&&Ee===Oe||(r.stencilOp(Te,we,Oe),ye=Te,Me=we,Ee=Oe)},setLocked:function(Te){w=Te},setClear:function(Te){Le!==Te&&(r.clearStencil(Te),Le=Te)},reset:function(){w=!1,le=null,Z=null,K=null,ue=null,ye=null,Me=null,Ee=null,Le=null}}},o=new WeakMap,l=new WeakMap,c={},h={},d=new WeakMap,p=[],m=null,f=!1,g=null,u=null,_=null,y=null,v=null,S=null,M=null,b=new Ue(0,0,0),x=0,L=!1,E=null,U=null,G=null,P=null,H=null,j=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),re=!1,me=0,ne=r.getParameter(r.VERSION);ne.indexOf("WebGL")!==-1?(me=parseFloat(/^WebGL (\d)/.exec(ne)[1]),re=me>=1):ne.indexOf("OpenGL ES")!==-1&&(me=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),re=me>=2);let Y=null,Q={},X=r.getParameter(r.SCISSOR_BOX),se=r.getParameter(r.VIEWPORT),ve=new lt().fromArray(X),C=new lt().fromArray(se);function A(w,le,Z,K){let ue=new Uint8Array(4),ye=r.createTexture();r.bindTexture(w,ye),r.texParameteri(w,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(w,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Me=0;Me<Z;Me++)!i||w!==r.TEXTURE_3D&&w!==r.TEXTURE_2D_ARRAY?r.texImage2D(le+Me,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ue):r.texImage3D(le,0,r.RGBA,1,1,K,0,r.RGBA,r.UNSIGNED_BYTE,ue);return ye}let W={};function ae(w){c[w]!==!0&&(r.enable(w),c[w]=!0)}function O(w){c[w]!==!1&&(r.disable(w),c[w]=!1)}W[r.TEXTURE_2D]=A(r.TEXTURE_2D,r.TEXTURE_2D,1),W[r.TEXTURE_CUBE_MAP]=A(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(W[r.TEXTURE_2D_ARRAY]=A(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),W[r.TEXTURE_3D]=A(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),n.setClear(0,0,0,1),s.setClear(1),a.setClear(0),ae(r.DEPTH_TEST),s.setFunc(3),q(!1),$(1),ae(r.CULL_FACE),k(0);let ee={[Yi]:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};if(i)ee[103]=r.MIN,ee[104]=r.MAX;else{let w=e.get("EXT_blend_minmax");w!==null&&(ee[103]=w.MIN_EXT,ee[104]=w.MAX_EXT)}let F={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,[Na]:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,[Oa]:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function k(w,le,Z,K,ue,ye,Me,Ee,Le,Te){if(w!==0){if(f===!1&&(ae(r.BLEND),f=!0),w===5)ue=ue||le,ye=ye||Z,Me=Me||K,le===u&&ue===v||(r.blendEquationSeparate(ee[le],ee[ue]),u=le,v=ue),Z===_&&K===y&&ye===S&&Me===M||(r.blendFuncSeparate(F[Z],F[K],F[ye],F[Me]),_=Z,y=K,S=ye,M=Me),Ee.equals(b)!==!1&&Le===x||(r.blendColor(Ee.r,Ee.g,Ee.b,Le),b.copy(Ee),x=Le),g=w,L=!1;else if(w!==g||Te!==L){if(u===Yi&&v===Yi||(r.blendEquation(r.FUNC_ADD),u=Yi,v=Yi),Te)switch(w){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}else switch(w){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}_=null,y=null,S=null,M=null,b.set(0,0,0),x=0,g=w,L=Te}}else f===!0&&(O(r.BLEND),f=!1)}function q(w){E!==w&&(w?r.frontFace(r.CW):r.frontFace(r.CCW),E=w)}function $(w){w!==0?(ae(r.CULL_FACE),w!==U&&(w===1?r.cullFace(r.BACK):w===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):O(r.CULL_FACE),U=w}function ie(w,le,Z){w?(ae(r.POLYGON_OFFSET_FILL),P===le&&H===Z||(r.polygonOffset(le,Z),P=le,H=Z)):O(r.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:s,stencil:a},enable:ae,disable:O,bindFramebuffer:function(w,le){return h[w]!==le&&(r.bindFramebuffer(w,le),h[w]=le,i&&(w===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=le),w===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=le)),!0)},drawBuffers:function(w,le){let Z=p,K=!1;if(w)if(Z=d.get(le),Z===void 0&&(Z=[],d.set(le,Z)),w.isWebGLMultipleRenderTargets){let ue=w.texture;if(Z.length!==ue.length||Z[0]!==r.COLOR_ATTACHMENT0){for(let ye=0,Me=ue.length;ye<Me;ye++)Z[ye]=r.COLOR_ATTACHMENT0+ye;Z.length=ue.length,K=!0}}else Z[0]!==r.COLOR_ATTACHMENT0&&(Z[0]=r.COLOR_ATTACHMENT0,K=!0);else Z[0]!==r.BACK&&(Z[0]=r.BACK,K=!0);K&&(t.isWebGL2?r.drawBuffers(Z):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Z))},useProgram:function(w){return m!==w&&(r.useProgram(w),m=w,!0)},setBlending:k,setMaterial:function(w,le){w.side===2?O(r.CULL_FACE):ae(r.CULL_FACE);let Z=w.side===bt;le&&(Z=!Z),q(Z),w.blending===1&&w.transparent===!1?k(0):k(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),s.setFunc(w.depthFunc),s.setTest(w.depthTest),s.setMask(w.depthWrite),n.setMask(w.colorWrite);let K=w.stencilWrite;a.setTest(K),K&&(a.setMask(w.stencilWriteMask),a.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),a.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),ie(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?ae(r.SAMPLE_ALPHA_TO_COVERAGE):O(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:q,setCullFace:$,setLineWidth:function(w){w!==G&&(re&&r.lineWidth(w),G=w)},setPolygonOffset:ie,setScissorTest:function(w){w?ae(r.SCISSOR_TEST):O(r.SCISSOR_TEST)},activeTexture:function(w){w===void 0&&(w=r.TEXTURE0+j-1),Y!==w&&(r.activeTexture(w),Y=w)},bindTexture:function(w,le,Z){Z===void 0&&(Z=Y===null?r.TEXTURE0+j-1:Y);let K=Q[Z];K===void 0&&(K={type:void 0,texture:void 0},Q[Z]=K),K.type===w&&K.texture===le||(Y!==Z&&(r.activeTexture(Z),Y=Z),r.bindTexture(w,le||W[w]),K.type=w,K.texture=le)},unbindTexture:function(){let w=Q[Y];w!==void 0&&w.type!==void 0&&(r.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},updateUBOMapping:function(w,le){let Z=l.get(le);Z===void 0&&(Z=new WeakMap,l.set(le,Z));let K=Z.get(w);K===void 0&&(K=r.getUniformBlockIndex(le,w.name),Z.set(w,K))},uniformBlockBinding:function(w,le){let Z=l.get(le).get(w);o.get(le)!==Z&&(r.uniformBlockBinding(le,Z,w.__bindingPointIndex),o.set(le,Z))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},scissor:function(w){ve.equals(w)===!1&&(r.scissor(w.x,w.y,w.z,w.w),ve.copy(w))},viewport:function(w){C.equals(w)===!1&&(r.viewport(w.x,w.y,w.z,w.w),C.copy(w))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),i===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},Y=null,Q={},h={},d=new WeakMap,p=[],m=null,f=!1,g=null,u=null,_=null,y=null,v=null,S=null,M=null,b=new Ue(0,0,0),x=0,L=!1,E=null,U=null,G=null,P=null,H=null,ve.set(0,0,r.canvas.width,r.canvas.height),C.set(0,0,r.canvas.width,r.canvas.height),n.reset(),s.reset(),a.reset()}}}function nd(r,e,t,i,n,s,a){let o=n.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,A){return m?new OffscreenCanvas(C,A):fs("canvas")}function g(C,A,W,ae){let O=1;if((C.width>ae||C.height>ae)&&(O=ae/Math.max(C.width,C.height)),O<1||A===!0){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){let ee=A?ms:Math.floor,F=ee(O*C.width),k=ee(O*C.height);d===void 0&&(d=f(F,k));let q=W?f(F,k):d;return q.width=F,q.height=k,q.getContext("2d").drawImage(C,0,0,F,k),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+F+"x"+k+")."),q}return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C}return C}function u(C){return ka(C.width)&&ka(C.height)}function _(C,A){return C.generateMipmaps&&A&&C.minFilter!==wt&&C.minFilter!==qt}function y(C){r.generateMipmap(C)}function v(C,A,W,ae,O=!1){if(o===!1)return A;if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ee=A;if(A===r.RED&&(W===r.FLOAT&&(ee=r.R32F),W===r.HALF_FLOAT&&(ee=r.R16F),W===r.UNSIGNED_BYTE&&(ee=r.R8)),A===r.RED_INTEGER&&(W===r.UNSIGNED_BYTE&&(ee=r.R8UI),W===r.UNSIGNED_SHORT&&(ee=r.R16UI),W===r.UNSIGNED_INT&&(ee=r.R32UI),W===r.BYTE&&(ee=r.R8I),W===r.SHORT&&(ee=r.R16I),W===r.INT&&(ee=r.R32I)),A===r.RG&&(W===r.FLOAT&&(ee=r.RG32F),W===r.HALF_FLOAT&&(ee=r.RG16F),W===r.UNSIGNED_BYTE&&(ee=r.RG8)),A===r.RGBA){let F=O?hs:qe.getTransfer(ae);W===r.FLOAT&&(ee=r.RGBA32F),W===r.HALF_FLOAT&&(ee=r.RGBA16F),W===r.UNSIGNED_BYTE&&(ee=F===Ke?r.SRGB8_ALPHA8:r.RGBA8),W===r.UNSIGNED_SHORT_4_4_4_4&&(ee=r.RGBA4),W===r.UNSIGNED_SHORT_5_5_5_1&&(ee=r.RGB5_A1)}return ee!==r.R16F&&ee!==r.R32F&&ee!==r.RG16F&&ee!==r.RG32F&&ee!==r.RGBA16F&&ee!==r.RGBA32F||e.get("EXT_color_buffer_float"),ee}function S(C,A,W){return _(C,W)===!0||C.isFramebufferTexture&&C.minFilter!==wt&&C.minFilter!==qt?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function M(C){return C===wt||C===qo||C===ea?r.NEAREST:r.LINEAR}function b(C){let A=C.target;A.removeEventListener("dispose",b),(function(W){let ae=i.get(W);if(ae.__webglInit===void 0)return;let O=W.source,ee=p.get(O);if(ee){let F=ee[ae.__cacheKey];F.usedTimes--,F.usedTimes===0&&L(W),Object.keys(ee).length===0&&p.delete(O)}i.remove(W)})(A),A.isVideoTexture&&h.delete(A)}function x(C){let A=C.target;A.removeEventListener("dispose",x),(function(W){let ae=W.texture,O=i.get(W),ee=i.get(ae);if(ee.__webglTexture!==void 0&&(r.deleteTexture(ee.__webglTexture),a.memory.textures--),W.depthTexture&&W.depthTexture.dispose(),W.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(O.__webglFramebuffer[F]))for(let k=0;k<O.__webglFramebuffer[F].length;k++)r.deleteFramebuffer(O.__webglFramebuffer[F][k]);else r.deleteFramebuffer(O.__webglFramebuffer[F]);O.__webglDepthbuffer&&r.deleteRenderbuffer(O.__webglDepthbuffer[F])}else{if(Array.isArray(O.__webglFramebuffer))for(let F=0;F<O.__webglFramebuffer.length;F++)r.deleteFramebuffer(O.__webglFramebuffer[F]);else r.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&r.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&r.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let F=0;F<O.__webglColorRenderbuffer.length;F++)O.__webglColorRenderbuffer[F]&&r.deleteRenderbuffer(O.__webglColorRenderbuffer[F]);O.__webglDepthRenderbuffer&&r.deleteRenderbuffer(O.__webglDepthRenderbuffer)}if(W.isWebGLMultipleRenderTargets)for(let F=0,k=ae.length;F<k;F++){let q=i.get(ae[F]);q.__webglTexture&&(r.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(ae[F])}i.remove(ae),i.remove(W)})(A)}function L(C){let A=i.get(C);r.deleteTexture(A.__webglTexture);let W=C.source;delete p.get(W)[A.__cacheKey],a.memory.textures--}let E=0;function U(C,A){let W=i.get(C);if(C.isVideoTexture&&(function(ae){let O=a.render.frame;h.get(ae)!==O&&(h.set(ae,O),ae.update())})(C),C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){let ae=C.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(ae.complete!==!1)return void me(W,C,A);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,W.__webglTexture,r.TEXTURE0+A)}let G={[Hn]:r.REPEAT,[fi]:r.CLAMP_TO_EDGE,[Ha]:r.MIRRORED_REPEAT},P={[wt]:r.NEAREST,[qo]:r.NEAREST_MIPMAP_NEAREST,[ea]:r.NEAREST_MIPMAP_LINEAR,[qt]:r.LINEAR,[fh]:r.LINEAR_MIPMAP_NEAREST,[os]:r.LINEAR_MIPMAP_LINEAR},H={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function j(C,A,W){if(W?(r.texParameteri(C,r.TEXTURE_WRAP_S,G[A.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,G[A.wrapT]),C!==r.TEXTURE_3D&&C!==r.TEXTURE_2D_ARRAY||r.texParameteri(C,r.TEXTURE_WRAP_R,G[A.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,P[A.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,P[A.minFilter])):(r.texParameteri(C,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(C,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),C!==r.TEXTURE_3D&&C!==r.TEXTURE_2D_ARRAY||r.texParameteri(C,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),A.wrapS===fi&&A.wrapT===fi||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(C,r.TEXTURE_MAG_FILTER,M(A.magFilter)),r.texParameteri(C,r.TEXTURE_MIN_FILTER,M(A.minFilter)),A.minFilter!==wt&&A.minFilter!==qt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,H[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ae=e.get("EXT_texture_filter_anisotropic");if(A.magFilter===wt||A.minFilter!==ea&&A.minFilter!==os||A.type===Pi&&e.has("OES_texture_float_linear")===!1||o===!1&&A.type===fr&&e.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||i.get(A).__currentAnisotropy)&&(r.texParameterf(C,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,n.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy)}}function re(C,A){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",b));let ae=A.source,O=p.get(ae);O===void 0&&(O={},p.set(ae,O));let ee=(function(F){let k=[];return k.push(F.wrapS),k.push(F.wrapT),k.push(F.wrapR||0),k.push(F.magFilter),k.push(F.minFilter),k.push(F.anisotropy),k.push(F.internalFormat),k.push(F.format),k.push(F.type),k.push(F.generateMipmaps),k.push(F.premultiplyAlpha),k.push(F.flipY),k.push(F.unpackAlignment),k.push(F.colorSpace),k.join()})(A);if(ee!==C.__cacheKey){O[ee]===void 0&&(O[ee]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,W=!0),O[ee].usedTimes++;let F=O[C.__cacheKey];F!==void 0&&(O[C.__cacheKey].usedTimes--,F.usedTimes===0&&L(A)),C.__cacheKey=ee,C.__webglTexture=O[ee].texture}return W}function me(C,A,W){let ae=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ae=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ae=r.TEXTURE_3D);let O=re(C,A),ee=A.source;t.bindTexture(ae,C.__webglTexture,r.TEXTURE0+W);let F=i.get(ee);if(ee.version!==F.__version||O===!0){t.activeTexture(r.TEXTURE0+W);let k=qe.getPrimaries(qe.workingColorSpace),q=A.colorSpace===ii?null:qe.getPrimaries(A.colorSpace),$=A.colorSpace===ii||k===q?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ie=(function(we){return!o&&(we.wrapS!==fi||we.wrapT!==fi||we.minFilter!==wt&&we.minFilter!==qt)})(A)&&u(A.image)===!1,w=g(A.image,ie,!1,n.maxTextureSize);w=ve(A,w);let le=u(w)||o,Z=s.convert(A.format,A.colorSpace),K,ue=s.convert(A.type),ye=v(A.internalFormat,Z,ue,A.colorSpace,A.isVideoTexture);j(ae,A,le);let Me=A.mipmaps,Ee=o&&A.isVideoTexture!==!0&&ye!==wc,Le=F.__version===void 0||O===!0,Te=S(A,w,le);if(A.isDepthTexture)ye=r.DEPTH_COMPONENT,o?ye=A.type===Pi?r.DEPTH_COMPONENT32F:A.type===Ci?r.DEPTH_COMPONENT24:A.type===Qi?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT16:A.type===Pi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===en&&ye===r.DEPTH_COMPONENT&&A.type!==Io&&A.type!==Ci&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=Ci,ue=s.convert(A.type)),A.format===zn&&ye===r.DEPTH_COMPONENT&&(ye=r.DEPTH_STENCIL,A.type!==Qi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=Qi,ue=s.convert(A.type))),Le&&(Ee?t.texStorage2D(r.TEXTURE_2D,1,ye,w.width,w.height):t.texImage2D(r.TEXTURE_2D,0,ye,w.width,w.height,0,Z,ue,null));else if(A.isDataTexture)if(Me.length>0&&le){Ee&&Le&&t.texStorage2D(r.TEXTURE_2D,Te,ye,Me[0].width,Me[0].height);for(let we=0,Oe=Me.length;we<Oe;we++)K=Me[we],Ee?t.texSubImage2D(r.TEXTURE_2D,we,0,0,K.width,K.height,Z,ue,K.data):t.texImage2D(r.TEXTURE_2D,we,ye,K.width,K.height,0,Z,ue,K.data);A.generateMipmaps=!1}else Ee?(Le&&t.texStorage2D(r.TEXTURE_2D,Te,ye,w.width,w.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,Z,ue,w.data)):t.texImage2D(r.TEXTURE_2D,0,ye,w.width,w.height,0,Z,ue,w.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ee&&Le&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Te,ye,Me[0].width,Me[0].height,w.depth);for(let we=0,Oe=Me.length;we<Oe;we++)K=Me[we],A.format!==ti?Z!==null?Ee?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,we,0,0,0,K.width,K.height,w.depth,Z,K.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,we,ye,K.width,K.height,w.depth,0,K.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?t.texSubImage3D(r.TEXTURE_2D_ARRAY,we,0,0,0,K.width,K.height,w.depth,Z,ue,K.data):t.texImage3D(r.TEXTURE_2D_ARRAY,we,ye,K.width,K.height,w.depth,0,Z,ue,K.data)}else{Ee&&Le&&t.texStorage2D(r.TEXTURE_2D,Te,ye,Me[0].width,Me[0].height);for(let we=0,Oe=Me.length;we<Oe;we++)K=Me[we],A.format!==ti?Z!==null?Ee?t.compressedTexSubImage2D(r.TEXTURE_2D,we,0,0,K.width,K.height,Z,K.data):t.compressedTexImage2D(r.TEXTURE_2D,we,ye,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?t.texSubImage2D(r.TEXTURE_2D,we,0,0,K.width,K.height,Z,ue,K.data):t.texImage2D(r.TEXTURE_2D,we,ye,K.width,K.height,0,Z,ue,K.data)}else if(A.isDataArrayTexture)Ee?(Le&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Te,ye,w.width,w.height,w.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,w.width,w.height,w.depth,Z,ue,w.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,ye,w.width,w.height,w.depth,0,Z,ue,w.data);else if(A.isData3DTexture)Ee?(Le&&t.texStorage3D(r.TEXTURE_3D,Te,ye,w.width,w.height,w.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,w.width,w.height,w.depth,Z,ue,w.data)):t.texImage3D(r.TEXTURE_3D,0,ye,w.width,w.height,w.depth,0,Z,ue,w.data);else if(A.isFramebufferTexture){if(Le)if(Ee)t.texStorage2D(r.TEXTURE_2D,Te,ye,w.width,w.height);else{let we=w.width,Oe=w.height;for(let at=0;at<Te;at++)t.texImage2D(r.TEXTURE_2D,at,ye,we,Oe,0,Z,ue,null),we>>=1,Oe>>=1}}else if(Me.length>0&&le){Ee&&Le&&t.texStorage2D(r.TEXTURE_2D,Te,ye,Me[0].width,Me[0].height);for(let we=0,Oe=Me.length;we<Oe;we++)K=Me[we],Ee?t.texSubImage2D(r.TEXTURE_2D,we,0,0,Z,ue,K):t.texImage2D(r.TEXTURE_2D,we,ye,Z,ue,K);A.generateMipmaps=!1}else Ee?(Le&&t.texStorage2D(r.TEXTURE_2D,Te,ye,w.width,w.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,Z,ue,w)):t.texImage2D(r.TEXTURE_2D,0,ye,Z,ue,w);_(A,le)&&y(ae),F.__version=ee.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function ne(C,A,W,ae,O,ee){let F=s.convert(W.format,W.colorSpace),k=s.convert(W.type),q=v(W.internalFormat,F,k,W.colorSpace);if(!i.get(A).__hasExternalTextures){let $=Math.max(1,A.width>>ee),ie=Math.max(1,A.height>>ee);O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY?t.texImage3D(O,ee,q,$,ie,A.depth,0,F,k,null):t.texImage2D(O,ee,q,$,ie,0,F,k,null)}t.bindFramebuffer(r.FRAMEBUFFER,C),se(A)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ae,O,i.get(W).__webglTexture,0,X(A)):(O===r.TEXTURE_2D||O>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&O<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ae,O,i.get(W).__webglTexture,ee),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Y(C,A,W){if(r.bindRenderbuffer(r.RENDERBUFFER,C),A.depthBuffer&&!A.stencilBuffer){let ae=o===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(W||se(A)){let O=A.depthTexture;O&&O.isDepthTexture&&(O.type===Pi?ae=r.DEPTH_COMPONENT32F:O.type===Ci&&(ae=r.DEPTH_COMPONENT24));let ee=X(A);se(A)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ee,ae,A.width,A.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,ee,ae,A.width,A.height)}else r.renderbufferStorage(r.RENDERBUFFER,ae,A.width,A.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,C)}else if(A.depthBuffer&&A.stencilBuffer){let ae=X(A);W&&se(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ae,r.DEPTH24_STENCIL8,A.width,A.height):se(A)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ae,r.DEPTH24_STENCIL8,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,C)}else{let ae=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let O=0;O<ae.length;O++){let ee=ae[O],F=s.convert(ee.format,ee.colorSpace),k=s.convert(ee.type),q=v(ee.internalFormat,F,k,ee.colorSpace),$=X(A);W&&se(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,$,q,A.width,A.height):se(A)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,$,q,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,q,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Q(C){let A=i.get(C),W=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!A.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");(function(ae,O){if(O&&O.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,ae),!O.depthTexture||!O.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(O.depthTexture).__webglTexture&&O.depthTexture.image.width===O.width&&O.depthTexture.image.height===O.height||(O.depthTexture.image.width=O.width,O.depthTexture.image.height=O.height,O.depthTexture.needsUpdate=!0),U(O.depthTexture,0);let ee=i.get(O.depthTexture).__webglTexture,F=X(O);if(O.depthTexture.format===en)se(O)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ee,0,F):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ee,0);else{if(O.depthTexture.format!==zn)throw new Error("Unknown depthTexture format");se(O)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ee,0,F):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ee,0)}})(A.__webglFramebuffer,C)}else if(W){A.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[ae]),A.__webglDepthbuffer[ae]=r.createRenderbuffer(),Y(A.__webglDepthbuffer[ae],C,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=r.createRenderbuffer(),Y(A.__webglDepthbuffer,C,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function X(C){return Math.min(n.maxSamples,C.samples)}function se(C){let A=i.get(C);return o&&C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ve(C,A){let W=C.colorSpace,ae=C.format,O=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===za||W!==gi&&W!==ii&&(qe.getTransfer(W)===Ke?o===!1?e.has("EXT_sRGB")===!0&&ae===ti?(C.format=za,C.minFilter=qt,C.generateMipmaps=!1):A=gs.sRGBToLinear(A):ae===ti&&O===$i||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),A}this.allocateTextureUnit=function(){let C=E;return C>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+n.maxTextures),E+=1,C},this.resetTextureUnits=function(){E=0},this.setTexture2D=U,this.setTexture2DArray=function(C,A){let W=i.get(C);C.version>0&&W.__version!==C.version?me(W,C,A):t.bindTexture(r.TEXTURE_2D_ARRAY,W.__webglTexture,r.TEXTURE0+A)},this.setTexture3D=function(C,A){let W=i.get(C);C.version>0&&W.__version!==C.version?me(W,C,A):t.bindTexture(r.TEXTURE_3D,W.__webglTexture,r.TEXTURE0+A)},this.setTextureCube=function(C,A){let W=i.get(C);C.version>0&&W.__version!==C.version?(function(ae,O,ee){if(O.image.length!==6)return;let F=re(ae,O),k=O.source;t.bindTexture(r.TEXTURE_CUBE_MAP,ae.__webglTexture,r.TEXTURE0+ee);let q=i.get(k);if(k.version!==q.__version||F===!0){t.activeTexture(r.TEXTURE0+ee);let $=qe.getPrimaries(qe.workingColorSpace),ie=O.colorSpace===ii?null:qe.getPrimaries(O.colorSpace),w=O.colorSpace===ii||$===ie?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,O.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,O.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,w);let le=O.isCompressedTexture||O.image[0].isCompressedTexture,Z=O.image[0]&&O.image[0].isDataTexture,K=[];for(let Ce=0;Ce<6;Ce++)K[Ce]=le||Z?Z?O.image[Ce].image:O.image[Ce]:g(O.image[Ce],!1,!0,n.maxCubemapSize),K[Ce]=ve(O,K[Ce]);let ue=K[0],ye=u(ue)||o,Me=s.convert(O.format,O.colorSpace),Ee=s.convert(O.type),Le=v(O.internalFormat,Me,Ee,O.colorSpace),Te=o&&O.isVideoTexture!==!0,we=q.__version===void 0||F===!0,Oe,at=S(O,ue,ye);if(j(r.TEXTURE_CUBE_MAP,O,ye),le){Te&&we&&t.texStorage2D(r.TEXTURE_CUBE_MAP,at,Le,ue.width,ue.height);for(let Ce=0;Ce<6;Ce++){Oe=K[Ce].mipmaps;for(let Be=0;Be<Oe.length;Be++){let ze=Oe[Be];O.format!==ti?Me!==null?Te?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Be,0,0,ze.width,ze.height,Me,ze.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Be,Le,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Be,0,0,ze.width,ze.height,Me,Ee,ze.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Be,Le,ze.width,ze.height,0,Me,Ee,ze.data)}}}else{Oe=O.mipmaps,Te&&we&&(Oe.length>0&&at++,t.texStorage2D(r.TEXTURE_CUBE_MAP,at,Le,K[0].width,K[0].height));for(let Ce=0;Ce<6;Ce++)if(Z){Te?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,K[Ce].width,K[Ce].height,Me,Ee,K[Ce].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Le,K[Ce].width,K[Ce].height,0,Me,Ee,K[Ce].data);for(let Be=0;Be<Oe.length;Be++){let ze=Oe[Be].image[Ce].image;Te?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Be+1,0,0,ze.width,ze.height,Me,Ee,ze.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Be+1,Le,ze.width,ze.height,0,Me,Ee,ze.data)}}else{Te?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,Me,Ee,K[Ce]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Le,Me,Ee,K[Ce]);for(let Be=0;Be<Oe.length;Be++){let ze=Oe[Be];Te?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Be+1,0,0,Me,Ee,ze.image[Ce]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Be+1,Le,Me,Ee,ze.image[Ce])}}}_(O,ye)&&y(r.TEXTURE_CUBE_MAP),q.__version=k.version,O.onUpdate&&O.onUpdate(O)}ae.__version=O.version})(W,C,A):t.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture,r.TEXTURE0+A)},this.rebindTextures=function(C,A,W){let ae=i.get(C);A!==void 0&&ne(ae.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),W!==void 0&&Q(C)},this.setupRenderTarget=function(C){let A=C.texture,W=i.get(C),ae=i.get(A);C.addEventListener("dispose",x),C.isWebGLMultipleRenderTargets!==!0&&(ae.__webglTexture===void 0&&(ae.__webglTexture=r.createTexture()),ae.__version=A.version,a.memory.textures++);let O=C.isWebGLCubeRenderTarget===!0,ee=C.isWebGLMultipleRenderTargets===!0,F=u(C)||o;if(O){W.__webglFramebuffer=[];for(let k=0;k<6;k++)if(o&&A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer[k]=[];for(let q=0;q<A.mipmaps.length;q++)W.__webglFramebuffer[k][q]=r.createFramebuffer()}else W.__webglFramebuffer[k]=r.createFramebuffer()}else{if(o&&A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer=[];for(let k=0;k<A.mipmaps.length;k++)W.__webglFramebuffer[k]=r.createFramebuffer()}else W.__webglFramebuffer=r.createFramebuffer();if(ee)if(n.drawBuffers){let k=C.texture;for(let q=0,$=k.length;q<$;q++){let ie=i.get(k[q]);ie.__webglTexture===void 0&&(ie.__webglTexture=r.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&C.samples>0&&se(C)===!1){let k=ee?A:[A];W.__webglMultisampledFramebuffer=r.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let q=0;q<k.length;q++){let $=k[q];W.__webglColorRenderbuffer[q]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,W.__webglColorRenderbuffer[q]);let ie=s.convert($.format,$.colorSpace),w=s.convert($.type),le=v($.internalFormat,ie,w,$.colorSpace,C.isXRRenderTarget===!0),Z=X(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,Z,le,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+q,r.RENDERBUFFER,W.__webglColorRenderbuffer[q])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=r.createRenderbuffer(),Y(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(O){t.bindTexture(r.TEXTURE_CUBE_MAP,ae.__webglTexture),j(r.TEXTURE_CUBE_MAP,A,F);for(let k=0;k<6;k++)if(o&&A.mipmaps&&A.mipmaps.length>0)for(let q=0;q<A.mipmaps.length;q++)ne(W.__webglFramebuffer[k][q],C,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+k,q);else ne(W.__webglFramebuffer[k],C,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);_(A,F)&&y(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ee){let k=C.texture;for(let q=0,$=k.length;q<$;q++){let ie=k[q],w=i.get(ie);t.bindTexture(r.TEXTURE_2D,w.__webglTexture),j(r.TEXTURE_2D,ie,F),ne(W.__webglFramebuffer,C,ie,r.COLOR_ATTACHMENT0+q,r.TEXTURE_2D,0),_(ie,F)&&y(r.TEXTURE_2D)}t.unbindTexture()}else{let k=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(o?k=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(k,ae.__webglTexture),j(k,A,F),o&&A.mipmaps&&A.mipmaps.length>0)for(let q=0;q<A.mipmaps.length;q++)ne(W.__webglFramebuffer[q],C,A,r.COLOR_ATTACHMENT0,k,q);else ne(W.__webglFramebuffer,C,A,r.COLOR_ATTACHMENT0,k,0);_(A,F)&&y(k),t.unbindTexture()}C.depthBuffer&&Q(C)},this.updateRenderTargetMipmap=function(C){let A=u(C)||o,W=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let ae=0,O=W.length;ae<O;ae++){let ee=W[ae];if(_(ee,A)){let F=C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,k=i.get(ee).__webglTexture;t.bindTexture(F,k),y(F),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(C){if(o&&C.samples>0&&se(C)===!1){let A=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],W=C.width,ae=C.height,O=r.COLOR_BUFFER_BIT,ee=[],F=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,k=i.get(C),q=C.isWebGLMultipleRenderTargets===!0;if(q)for(let $=0;$<A.length;$++)t.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,k.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,k.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,k.__webglFramebuffer);for(let $=0;$<A.length;$++){ee.push(r.COLOR_ATTACHMENT0+$),C.depthBuffer&&ee.push(F);let ie=k.__ignoreDepthValues!==void 0&&k.__ignoreDepthValues;if(ie===!1&&(C.depthBuffer&&(O|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&(O|=r.STENCIL_BUFFER_BIT)),q&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,k.__webglColorRenderbuffer[$]),ie===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[F]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[F])),q){let w=i.get(A[$]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,w,0)}r.blitFramebuffer(0,0,W,ae,0,0,W,ae,O,r.NEAREST),c&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ee)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),q)for(let $=0;$<A.length;$++){t.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.RENDERBUFFER,k.__webglColorRenderbuffer[$]);let ie=i.get(A[$]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,k.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.TEXTURE_2D,ie,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,k.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=se}function rd(r,e,t){let i=t.isWebGL2;return{convert:function(n,s=""){let a,o=qe.getTransfer(s);if(n===$i)return r.UNSIGNED_BYTE;if(n===Mc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===bc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===1010)return r.BYTE;if(n===1011)return r.SHORT;if(n===Io)return r.UNSIGNED_SHORT;if(n===xc)return r.INT;if(n===Ci)return r.UNSIGNED_INT;if(n===Pi)return r.FLOAT;if(n===fr)return i?r.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(n===1021)return r.ALPHA;if(n===ti)return r.RGBA;if(n===1024)return r.LUMINANCE;if(n===1025)return r.LUMINANCE_ALPHA;if(n===en)return r.DEPTH_COMPONENT;if(n===zn)return r.DEPTH_STENCIL;if(n===za)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(n===1028)return r.RED;if(n===Sc)return r.RED_INTEGER;if(n===1030)return r.RG;if(n===Ec)return r.RG_INTEGER;if(n===Tc)return r.RGBA_INTEGER;if(n===ta||n===ia||n===na||n===ra)if(o===Ke){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(n===ta)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(n===ta)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(n===Yo||n===Zo||n===Ko||n===Jo){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(n===Yo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ko)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===wc)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(n===$o||n===Qo){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(n===$o)return o===Ke?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Qo)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(n===el||n===tl||n===il||n===nl||n===rl||n===sl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===pl){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(n===el)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tl)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===il)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nl)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rl)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sl)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===al)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ol)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ll)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cl)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hl)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ul)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dl)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pl)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===sa||n===ml||n===fl){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(n===sa)return o===Ke?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ml)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(n===36283||n===gl||n===vl||n===_l){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(n===sa)return a.COMPRESSED_RED_RGTC1_EXT;if(n===gl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_l)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===Qi?i?r.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[n]!==void 0?r[n]:null}}}var to=class extends gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},it=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},sd={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let u=t.getJointPose(g,i),_=this._getHandJoint(c,g);u!==null&&(_.matrix.fromArray(u.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=u.radius),_.visible=u!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=h.position.distanceTo(d.position),m=.02,f=.005;c.inputState.pinching&&p>m+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=m-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sd)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new it;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},io=class extends Ui{constructor(e,t){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,p=null,m=null,f=null,g=t.getContextAttributes(),u=null,_=null,y=[],v=[],S=new he,M=null,b=new gt;b.layers.enable(1),b.viewport=new lt;let x=new gt;x.layers.enable(2),x.viewport=new lt;let L=[b,x],E=new to;E.layers.enable(1),E.layers.enable(2);let U=null,G=null;function P(X){let se=v.indexOf(X.inputSource);if(se===-1)return;let ve=y[se];ve!==void 0&&(ve.update(X.inputSource,X.frame,c||a),ve.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){n.removeEventListener("select",P),n.removeEventListener("selectstart",P),n.removeEventListener("selectend",P),n.removeEventListener("squeeze",P),n.removeEventListener("squeezestart",P),n.removeEventListener("squeezeend",P),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",j);for(let X=0;X<y.length;X++){let se=v[X];se!==null&&(v[X]=null,y[X].disconnect(se))}U=null,G=null,e.setRenderTarget(u),m=null,p=null,d=null,n=null,_=null,Q.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}function j(X){for(let se=0;se<X.removed.length;se++){let ve=X.removed[se],C=v.indexOf(ve);C>=0&&(v[C]=null,y[C].disconnect(ve))}for(let se=0;se<X.added.length;se++){let ve=X.added[se],C=v.indexOf(ve);if(C===-1){for(let W=0;W<y.length;W++){if(W>=v.length){v.push(ve),C=W;break}if(v[W]===null){v[W]=ve,C=W;break}}if(C===-1)break}let A=y[C];A&&A.connect(ve)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let se=y[X];return se===void 0&&(se=new ur,y[X]=se),se.getTargetRaySpace()},this.getControllerGrip=function(X){let se=y[X];return se===void 0&&(se=new ur,y[X]=se),se.getGripSpace()},this.getHand=function(X){let se=y[X];return se===void 0&&(se=new ur,y[X]=se),se.getHandSpace()},this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return d},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(u=e.getRenderTarget(),n.addEventListener("select",P),n.addEventListener("selectstart",P),n.addEventListener("selectend",P),n.addEventListener("squeeze",P),n.addEventListener("squeezestart",P),n.addEventListener("squeezeend",P),n.addEventListener("end",H),n.addEventListener("inputsourceschange",j),g.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(S),n.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let se={antialias:n.renderState.layers!==void 0||g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(n,t,se),n.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new vi(m.framebufferWidth,m.framebufferHeight,{format:ti,type:$i,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let se=null,ve=null,C=null;g.depth&&(C=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=g.stencil?zn:en,ve=g.stencil?Qi:Ci);let A={colorFormat:t.RGBA8,depthFormat:C,scaleFactor:s};d=new XRWebGLBinding(n,t),p=d.createProjectionLayer(A),n.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),_=new vi(p.textureWidth,p.textureHeight,{format:ti,type:$i,depthTexture:new ws(p.textureWidth,p.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0}),e.properties.get(_).__ignoreDepthValues=p.ignoreDepthValues}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Q.setContext(n),Q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode};let re=new R,me=new R;function ne(X,se){se===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(se.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;E.near=x.near=b.near=X.near,E.far=x.far=b.far=X.far,U===E.near&&G===E.far||(n.updateRenderState({depthNear:E.near,depthFar:E.far}),U=E.near,G=E.far);let se=X.parent,ve=E.cameras;ne(E,se);for(let C=0;C<ve.length;C++)ne(ve[C],se);ve.length===2?(function(C,A,W){re.setFromMatrixPosition(A.matrixWorld),me.setFromMatrixPosition(W.matrixWorld);let ae=re.distanceTo(me),O=A.projectionMatrix.elements,ee=W.projectionMatrix.elements,F=O[14]/(O[10]-1),k=O[14]/(O[10]+1),q=(O[9]+1)/O[5],$=(O[9]-1)/O[5],ie=(O[8]-1)/O[0],w=(ee[8]+1)/ee[0],le=F*ie,Z=F*w,K=ae/(-ie+w),ue=K*-ie;A.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(ue),C.translateZ(K),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert();let ye=F+K,Me=k+K,Ee=le-ue,Le=Z+(ae-ue),Te=q*k/Me*ye,we=$*k/Me*ye;C.projectionMatrix.makePerspective(Ee,Le,Te,we,ye,Me),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()})(E,b,x):E.projectionMatrix.copy(b.projectionMatrix),(function(C,A,W){W===null?C.matrix.copy(A.matrixWorld):(C.matrix.copy(W.matrixWorld),C.matrix.invert(),C.matrix.multiply(A.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(A.projectionMatrix),C.projectionMatrixInverse.copy(A.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=2*gr*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)})(X,E,se)},this.getCamera=function(){return E},this.getFoveation=function(){if(p!==null||m!==null)return l},this.setFoveation=function(X){l=X,p!==null&&(p.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)};let Y=null,Q=new Lc;Q.setAnimationLoop((function(X,se){if(h=se.getViewerPose(c||a),f=se,h!==null){let ve=h.views;m!==null&&(e.setRenderTargetFramebuffer(_,m.framebuffer),e.setRenderTarget(_));let C=!1;ve.length!==E.cameras.length&&(E.cameras.length=0,C=!0);for(let A=0;A<ve.length;A++){let W=ve[A],ae=null;if(m!==null)ae=m.getViewport(W);else{let ee=d.getViewSubImage(p,W);ae=ee.viewport,A===0&&(e.setRenderTargetTextures(_,ee.colorTexture,p.ignoreDepthValues?void 0:ee.depthStencilTexture),e.setRenderTarget(_))}let O=L[A];O===void 0&&(O=new gt,O.layers.enable(A),O.viewport=new lt,L[A]=O),O.matrix.fromArray(W.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(W.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(ae.x,ae.y,ae.width,ae.height),A===0&&(E.matrix.copy(O.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),C===!0&&E.cameras.push(O)}}for(let ve=0;ve<y.length;ve++){let C=v[ve],A=y[ve];C!==null&&A!==void 0&&A.update(C,se,c||a)}Y&&Y(X,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),f=null})),this.setAnimationLoop=function(X){Y=X},this.dispose=function(){}}};function ad(r,e){function t(n,s){n.matrixAutoUpdate===!0&&n.updateMatrix(),s.value.copy(n.matrix)}function i(n,s){n.opacity.value=s.opacity,s.color&&n.diffuse.value.copy(s.color),s.emissive&&n.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(n.map.value=s.map,t(s.map,n.mapTransform)),s.alphaMap&&(n.alphaMap.value=s.alphaMap,t(s.alphaMap,n.alphaMapTransform)),s.bumpMap&&(n.bumpMap.value=s.bumpMap,t(s.bumpMap,n.bumpMapTransform),n.bumpScale.value=s.bumpScale,s.side===bt&&(n.bumpScale.value*=-1)),s.normalMap&&(n.normalMap.value=s.normalMap,t(s.normalMap,n.normalMapTransform),n.normalScale.value.copy(s.normalScale),s.side===bt&&n.normalScale.value.negate()),s.displacementMap&&(n.displacementMap.value=s.displacementMap,t(s.displacementMap,n.displacementMapTransform),n.displacementScale.value=s.displacementScale,n.displacementBias.value=s.displacementBias),s.emissiveMap&&(n.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,n.emissiveMapTransform)),s.specularMap&&(n.specularMap.value=s.specularMap,t(s.specularMap,n.specularMapTransform)),s.alphaTest>0&&(n.alphaTest.value=s.alphaTest);let a=e.get(s).envMap;if(a&&(n.envMap.value=a,n.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=s.reflectivity,n.ior.value=s.ior,n.refractionRatio.value=s.refractionRatio),s.lightMap){n.lightMap.value=s.lightMap;let o=r._useLegacyLights===!0?Math.PI:1;n.lightMapIntensity.value=s.lightMapIntensity*o,t(s.lightMap,n.lightMapTransform)}s.aoMap&&(n.aoMap.value=s.aoMap,n.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,s){s.color.getRGB(n.fogColor.value,Pc(r)),s.isFog?(n.fogNear.value=s.near,n.fogFar.value=s.far):s.isFogExp2&&(n.fogDensity.value=s.density)},refreshMaterialUniforms:function(n,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(n,s):s.isMeshToonMaterial?(i(n,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(n,s)):s.isMeshPhongMaterial?(i(n,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(n,s)):s.isMeshStandardMaterial?(i(n,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),e.get(h).envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(n,s),s.isMeshPhysicalMaterial&&(function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===bt&&c.clearcoatNormalScale.value.negate())),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(n,s,l)):s.isMeshMatcapMaterial?(i(n,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(n,s)):s.isMeshDepthMaterial?i(n,s):s.isMeshDistanceMaterial?(i(n,s),(function(c,h){let d=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far})(n,s)):s.isMeshNormalMaterial?i(n,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(n,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(n,s)):s.isPointsMaterial?(function(c,h,d,p){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*p,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,s):s.isShadowMaterial?(n.color.value.copy(s.color),n.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function od(r,e,t,i){let n={},s={},a=[],o=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(d,p,m,f){let g=d.value,u=p+"_"+m;if(f[u]===void 0)return f[u]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let _=f[u];if(typeof g=="number"||typeof g=="boolean"){if(_!==g)return f[u]=g,!0}else if(_.equals(g)===!1)return _.copy(g),!0}return!1}function c(d){let p={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(p.boundary=4,p.storage=4):d.isVector2?(p.boundary=8,p.storage=8):d.isVector3||d.isColor?(p.boundary=16,p.storage=12):d.isVector4?(p.boundary=16,p.storage=16):d.isMatrix3?(p.boundary=48,p.storage=48):d.isMatrix4?(p.boundary=64,p.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),p}function h(d){let p=d.target;p.removeEventListener("dispose",h);let m=a.indexOf(p.__bindingPointIndex);a.splice(m,1),r.deleteBuffer(n[p.id]),delete n[p.id],delete s[p.id]}return{bind:function(d,p){let m=p.program;i.uniformBlockBinding(d,m)},update:function(d,p){let m=n[d.id];m===void 0&&((function(u){let _=u.uniforms,y=0,v=16;for(let M=0,b=_.length;M<b;M++){let x=Array.isArray(_[M])?_[M]:[_[M]];for(let L=0,E=x.length;L<E;L++){let U=x[L],G=Array.isArray(U.value)?U.value:[U.value];for(let P=0,H=G.length;P<H;P++){let j=c(G[P]),re=y%v;re!==0&&v-re<j.boundary&&(y+=v-re),U.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=j.storage}}}let S=y%v;S>0&&(y+=v-S),u.__size=y,u.__cache={}})(d),m=(function(u){let _=(function(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();u.__bindingPointIndex=_;let y=r.createBuffer(),v=u.__size,S=u.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,v,S),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,y),y})(d),n[d.id]=m,d.addEventListener("dispose",h));let f=p.program;i.updateUBOMapping(d,f);let g=e.render.frame;s[d.id]!==g&&((function(u){let _=n[u.id],y=u.uniforms,v=u.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let S=0,M=y.length;S<M;S++){let b=Array.isArray(y[S])?y[S]:[y[S]];for(let x=0,L=b.length;x<L;x++){let E=b[x];if(l(E,S,x,v)===!0){let U=E.__offset,G=Array.isArray(E.value)?E.value:[E.value],P=0;for(let H=0;H<G.length;H++){let j=G[H],re=c(j);typeof j=="number"||typeof j=="boolean"?(E.__data[0]=j,r.bufferSubData(r.UNIFORM_BUFFER,U+P,E.__data)):j.isMatrix3?(E.__data[0]=j.elements[0],E.__data[1]=j.elements[1],E.__data[2]=j.elements[2],E.__data[3]=0,E.__data[4]=j.elements[3],E.__data[5]=j.elements[4],E.__data[6]=j.elements[5],E.__data[7]=0,E.__data[8]=j.elements[6],E.__data[9]=j.elements[7],E.__data[10]=j.elements[8],E.__data[11]=0):(j.toArray(E.__data,P),P+=re.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,U,E.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(d),s[d.id]=g)},dispose:function(){for(let d in n)r.deleteBuffer(n[d]);a=[],n={},s={}}}}var Ni=class{constructor(e={}){let{canvas:t=gh(),context:i=null,depth:n=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e,p;this.isWebGLRenderer=!0,p=i!==null?i.getContextAttributes().alpha:a;let m=new Uint32Array(4),f=new Int32Array(4),g=null,u=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rt,this._useLegacyLights=!1,this.toneMapping=Li,this.toneMappingExposure=1;let v=this,S=!1,M=0,b=0,x=null,L=-1,E=null,U=new lt,G=new lt,P=null,H=new Ue(0),j=0,re=t.width,me=t.height,ne=1,Y=null,Q=null,X=new lt(0,0,re,me),se=new lt(0,0,re,me),ve=!1,C=new Wn,A=!1,W=!1,ae=null,O=new He,ee=new he,F=new R,k={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function q(){return x===null?ne:1}let $,ie,w,le,Z,K,ue,ye,Me,Ee,Le,Te,we,Oe,at,Ce,Be,ze,Fi,bi,dn,At,vt,oi,te=i;function Hi(T,B){for(let N=0;N<T.length;N++){let z=T[N],V=t.getContext(z,B);if(V!==null)return V}return null}try{let T={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Kn,!1),t.addEventListener("webglcontextrestored",Rt,!1),t.addEventListener("webglcontextcreationerror",Jn,!1),te===null){let B=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&B.shift(),te=Hi(B,T),te===null)throw Hi(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&te instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),te.getShaderPrecisionFormat===void 0&&(te.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}function zi(){$=new kh(te),ie=new Fh(te,$,e),$.init(ie),At=new rd(te,$,ie),w=new id(te,$,ie),le=new Xh(te),Z=new qu,K=new nd(te,$,w,Z,ie,At,le),ue=new zh(v),ye=new Gh(v),Me=new Uh(te,ie),vt=new Oh(te,$,Me,ie),Ee=new Vh(te,Me,le,vt),Le=new Zh(te,Ee,Me,le),Fi=new Yh(te,ie,K),Ce=new Hh(Z),Te=new ju(v,ue,ye,$,ie,vt,Ce),we=new ad(v,Z),Oe=new Zu,at=new ed($,ie),ze=new Nh(v,ue,ye,w,Le,p,l),Be=new td(v,Le,ie),oi=new od(te,le,ie,w),bi=new Bh(te,$,le,ie),dn=new Wh(te,$,le,ie),le.programs=Te.programs,v.capabilities=ie,v.extensions=$,v.properties=Z,v.renderLists=Oe,v.shadowMap=Be,v.state=w,v.info=le}zi();let mt=new io(v,te);function Kn(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let T=le.autoReset,B=Be.enabled,N=Be.autoUpdate,z=Be.needsUpdate,V=Be.type;zi(),le.autoReset=T,Be.enabled=B,Be.autoUpdate=N,Be.needsUpdate=z,Be.type=V}function Jn(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Cr(T){let B=T.target;B.removeEventListener("dispose",Cr),(function(N){(function(z){let V=Z.get(z).programs;V!==void 0&&(V.forEach((function(oe){Te.releaseProgram(oe)})),z.isShaderMaterial&&Te.releaseShaderCache(z))})(N),Z.remove(N)})(B)}function pn(T,B,N){T.transparent===!0&&T.side===2&&T.forceSinglePass===!1?(T.side=bt,T.needsUpdate=!0,J(T,B,N),T.side=Di,T.needsUpdate=!0,J(T,B,N),T.side=2):J(T,B,N)}this.xr=mt,this.getContext=function(){return te},this.getContextAttributes=function(){return te.getContextAttributes()},this.forceContextLoss=function(){let T=$.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=$.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(T){T!==void 0&&(ne=T,this.setSize(re,me,!1))},this.getSize=function(T){return T.set(re,me)},this.setSize=function(T,B,N=!0){mt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(re=T,me=B,t.width=Math.floor(T*ne),t.height=Math.floor(B*ne),N===!0&&(t.style.width=T+"px",t.style.height=B+"px"),this.setViewport(0,0,T,B))},this.getDrawingBufferSize=function(T){return T.set(re*ne,me*ne).floor()},this.setDrawingBufferSize=function(T,B,N){re=T,me=B,ne=N,t.width=Math.floor(T*N),t.height=Math.floor(B*N),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(U)},this.getViewport=function(T){return T.copy(X)},this.setViewport=function(T,B,N,z){T.isVector4?X.set(T.x,T.y,T.z,T.w):X.set(T,B,N,z),w.viewport(U.copy(X).multiplyScalar(ne).floor())},this.getScissor=function(T){return T.copy(se)},this.setScissor=function(T,B,N,z){T.isVector4?se.set(T.x,T.y,T.z,T.w):se.set(T,B,N,z),w.scissor(G.copy(se).multiplyScalar(ne).floor())},this.getScissorTest=function(){return ve},this.setScissorTest=function(T){w.setScissorTest(ve=T)},this.setOpaqueSort=function(T){Y=T},this.setTransparentSort=function(T){Q=T},this.getClearColor=function(T){return T.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor.apply(ze,arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha.apply(ze,arguments)},this.clear=function(T=!0,B=!0,N=!0){let z=0;if(T){let V=!1;if(x!==null){let oe=x.texture.format;V=oe===Tc||oe===Ec||oe===Sc}if(V){let oe=x.texture.type,ge=oe===$i||oe===Ci||oe===Io||oe===Qi||oe===Mc||oe===bc,pe=ze.getClearColor(),be=ze.getClearAlpha(),xe=pe.r,fe=pe.g,Se=pe.b;ge?(m[0]=xe,m[1]=fe,m[2]=Se,m[3]=be,te.clearBufferuiv(te.COLOR,0,m)):(f[0]=xe,f[1]=fe,f[2]=Se,f[3]=be,te.clearBufferiv(te.COLOR,0,f))}else z|=te.COLOR_BUFFER_BIT}B&&(z|=te.DEPTH_BUFFER_BIT),N&&(z|=te.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Kn,!1),t.removeEventListener("webglcontextrestored",Rt,!1),t.removeEventListener("webglcontextcreationerror",Jn,!1),Oe.dispose(),at.dispose(),Z.dispose(),ue.dispose(),ye.dispose(),Le.dispose(),vt.dispose(),oi.dispose(),Te.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",$n),mt.removeEventListener("sessionend",Qn),ae&&(ae.dispose(),ae=null),$t.stop()},this.renderBufferDirect=function(T,B,N,z,V,oe){B===null&&(B=k);let ge=V.isMesh&&V.matrixWorld.determinant()<0,pe=(function(Xe,Nt,Ct,ke,Ve){Nt.isScene!==!0&&(Nt=k),K.resetTextureUnits();let er=Nt.fog,Ks=ke.isMeshStandardMaterial?Nt.environment:null,Jc=x===null?v.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:gi,Pr=(ke.isMeshStandardMaterial?ye:ue).get(ke.envMap||Ks),$c=ke.vertexColors===!0&&!!Ct.attributes.color&&Ct.attributes.color.itemSize===4,Qc=!!Ct.attributes.tangent&&(!!ke.normalMap||ke.anisotropy>0),eh=!!Ct.morphAttributes.position,th=!!Ct.morphAttributes.normal,ih=!!Ct.morphAttributes.color,Vo=Li;ke.toneMapped&&(x!==null&&x.isXRRenderTarget!==!0||(Vo=v.toneMapping));let Wo=Ct.morphAttributes.position||Ct.morphAttributes.normal||Ct.morphAttributes.color,nh=Wo!==void 0?Wo.length:0,We=Z.get(ke),rh=u.state.lights;if(A===!0&&(W===!0||Xe!==E)){let Ot=Xe===E&&ke.id===L;Ce.setState(ke,Xe,Ot)}let kt=!1;ke.version===We.__version?We.needsLights&&We.lightsStateVersion!==rh.state.version||We.outputColorSpace!==Jc||Ve.isBatchedMesh&&We.batching===!1?kt=!0:Ve.isBatchedMesh||We.batching!==!0?Ve.isInstancedMesh&&We.instancing===!1?kt=!0:Ve.isInstancedMesh||We.instancing!==!0?Ve.isSkinnedMesh&&We.skinning===!1?kt=!0:Ve.isSkinnedMesh||We.skinning!==!0?Ve.isInstancedMesh&&We.instancingColor===!0&&Ve.instanceColor===null||Ve.isInstancedMesh&&We.instancingColor===!1&&Ve.instanceColor!==null||We.envMap!==Pr||ke.fog===!0&&We.fog!==er?kt=!0:We.numClippingPlanes===void 0||We.numClippingPlanes===Ce.numPlanes&&We.numIntersection===Ce.numIntersection?(We.vertexAlphas!==$c||We.vertexTangents!==Qc||We.morphTargets!==eh||We.morphNormals!==th||We.morphColors!==ih||We.toneMapping!==Vo||ie.isWebGL2===!0&&We.morphTargetsCount!==nh)&&(kt=!0):kt=!0:kt=!0:kt=!0:kt=!0:(kt=!0,We.__version=ke.version);let Gi=We.currentProgram;kt===!0&&(Gi=J(ke,Nt,Ve));let Xo=!1,tr=!1,Js=!1,yt=Gi.getUniforms(),ki=We.uniforms;if(w.useProgram(Gi.program)&&(Xo=!0,tr=!0,Js=!0),ke.id!==L&&(L=ke.id,tr=!0),Xo||E!==Xe){yt.setValue(te,"projectionMatrix",Xe.projectionMatrix),yt.setValue(te,"viewMatrix",Xe.matrixWorldInverse);let Ot=yt.map.cameraPosition;Ot!==void 0&&Ot.setValue(te,F.setFromMatrixPosition(Xe.matrixWorld)),ie.logarithmicDepthBuffer&&yt.setValue(te,"logDepthBufFC",2/(Math.log(Xe.far+1)/Math.LN2)),(ke.isMeshPhongMaterial||ke.isMeshToonMaterial||ke.isMeshLambertMaterial||ke.isMeshBasicMaterial||ke.isMeshStandardMaterial||ke.isShaderMaterial)&&yt.setValue(te,"isOrthographic",Xe.isOrthographicCamera===!0),E!==Xe&&(E=Xe,tr=!0,Js=!0)}if(Ve.isSkinnedMesh){yt.setOptional(te,Ve,"bindMatrix"),yt.setOptional(te,Ve,"bindMatrixInverse");let Ot=Ve.skeleton;Ot&&(ie.floatVertexTextures?(Ot.boneTexture===null&&Ot.computeBoneTexture(),yt.setValue(te,"boneTexture",Ot.boneTexture,K)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Ve.isBatchedMesh&&(yt.setOptional(te,Ve,"batchingTexture"),yt.setValue(te,"batchingTexture",Ve._matricesTexture,K));let $s=Ct.morphAttributes;($s.position!==void 0||$s.normal!==void 0||$s.color!==void 0&&ie.isWebGL2===!0)&&Fi.update(Ve,Ct,Gi),(tr||We.receiveShadow!==Ve.receiveShadow)&&(We.receiveShadow=Ve.receiveShadow,yt.setValue(te,"receiveShadow",Ve.receiveShadow)),ke.isMeshGouraudMaterial&&ke.envMap!==null&&(ki.envMap.value=Pr,ki.flipEnvMap.value=Pr.isCubeTexture&&Pr.isRenderTargetTexture===!1?-1:1),tr&&(yt.setValue(te,"toneMappingExposure",v.toneMappingExposure),We.needsLights&&(Vt=Js,(Qt=ki).ambientLightColor.needsUpdate=Vt,Qt.lightProbe.needsUpdate=Vt,Qt.directionalLights.needsUpdate=Vt,Qt.directionalLightShadows.needsUpdate=Vt,Qt.pointLights.needsUpdate=Vt,Qt.pointLightShadows.needsUpdate=Vt,Qt.spotLights.needsUpdate=Vt,Qt.spotLightShadows.needsUpdate=Vt,Qt.rectAreaLights.needsUpdate=Vt,Qt.hemisphereLights.needsUpdate=Vt),er&&ke.fog===!0&&we.refreshFogUniforms(ki,er),we.refreshMaterialUniforms(ki,ke,ne,me,ae),On.upload(te,de(We),ki,K));var Qt,Vt;if(ke.isShaderMaterial&&ke.uniformsNeedUpdate===!0&&(On.upload(te,de(We),ki,K),ke.uniformsNeedUpdate=!1),ke.isSpriteMaterial&&yt.setValue(te,"center",Ve.center),yt.setValue(te,"modelViewMatrix",Ve.modelViewMatrix),yt.setValue(te,"normalMatrix",Ve.normalMatrix),yt.setValue(te,"modelMatrix",Ve.matrixWorld),ke.isShaderMaterial||ke.isRawShaderMaterial){let Ot=ke.uniformsGroups;for(let Qs=0,sh=Ot.length;Qs<sh;Qs++)if(ie.isWebGL2){let jo=Ot[Qs];oi.update(jo,Gi),oi.bind(jo,Gi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Gi})(T,B,N,z,V);w.setMaterial(z,ge);let be=N.index,xe=1;if(z.wireframe===!0){if(be=Ee.getWireframeAttribute(N),be===void 0)return;xe=2}let fe=N.drawRange,Se=N.attributes.position,Ie=fe.start*xe,Re=(fe.start+fe.count)*xe;oe!==null&&(Ie=Math.max(Ie,oe.start*xe),Re=Math.min(Re,(oe.start+oe.count)*xe)),be!==null?(Ie=Math.max(Ie,0),Re=Math.min(Re,be.count)):Se!=null&&(Ie=Math.max(Ie,0),Re=Math.min(Re,Se.count));let Pe=Re-Ie;if(Pe<0||Pe===1/0)return;let Qe;vt.setup(V,z,pe,N,be);let je=bi;if(be!==null&&(Qe=Me.get(be),je=dn,je.setIndex(Qe)),V.isMesh)z.wireframe===!0?(w.setLineWidth(z.wireframeLinewidth*q()),je.setMode(te.LINES)):je.setMode(te.TRIANGLES);else if(V.isLine){let Xe=z.linewidth;Xe===void 0&&(Xe=1),w.setLineWidth(Xe*q()),V.isLineSegments?je.setMode(te.LINES):V.isLineLoop?je.setMode(te.LINE_LOOP):je.setMode(te.LINE_STRIP)}else V.isPoints?je.setMode(te.POINTS):V.isSprite&&je.setMode(te.TRIANGLES);if(V.isBatchedMesh)je.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)je.renderInstances(Ie,Pe,V.count);else if(N.isInstancedBufferGeometry){let Xe=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,Nt=Math.min(N.instanceCount,Xe);je.renderInstances(Ie,Pe,Nt)}else je.render(Ie,Pe)},this.compile=function(T,B,N=null){N===null&&(N=T),u=at.get(N),u.init(),y.push(u),N.traverseVisible((function(V){V.isLight&&V.layers.test(B.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))})),T!==N&&T.traverseVisible((function(V){V.isLight&&V.layers.test(B.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))})),u.setupLights(v._useLegacyLights);let z=new Set;return T.traverse((function(V){let oe=V.material;if(oe)if(Array.isArray(oe))for(let ge=0;ge<oe.length;ge++){let pe=oe[ge];pn(pe,N,V),z.add(pe)}else pn(oe,N,V),z.add(oe)})),y.pop(),u=null,z},this.compileAsync=function(T,B,N=null){let z=this.compile(T,B,N);return new Promise((V=>{function oe(){z.forEach((function(ge){Z.get(ge).currentProgram.isReady()&&z.delete(ge)})),z.size!==0?setTimeout(oe,10):V(T)}$.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)}))};let Si=null;function $n(){$t.stop()}function Qn(){$t.start()}let $t=new Lc;function Zs(T,B,N,z){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)N=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)u.pushLight(T),T.castShadow&&u.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||C.intersectsSprite(T)){z&&F.setFromMatrixPosition(T.matrixWorld).applyMatrix4(O);let oe=Le.update(T),ge=T.material;ge.visible&&g.push(T,oe,ge,N,F.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||C.intersectsObject(T))){let oe=Le.update(T),ge=T.material;if(z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),F.copy(T.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),F.copy(oe.boundingSphere.center)),F.applyMatrix4(T.matrixWorld).applyMatrix4(O)),Array.isArray(ge)){let pe=oe.groups;for(let be=0,xe=pe.length;be<xe;be++){let fe=pe[be],Se=ge[fe.materialIndex];Se&&Se.visible&&g.push(T,oe,Se,N,F.z,fe)}}else ge.visible&&g.push(T,oe,ge,N,F.z,null)}}let V=T.children;for(let oe=0,ge=V.length;oe<ge;oe++)Zs(V[oe],B,N,z)}function mn(T,B,N,z){let V=T.opaque,oe=T.transmissive,ge=T.transparent;u.setupLightsView(N),A===!0&&Ce.setGlobalState(v.clippingPlanes,N),oe.length>0&&(function(pe,be,xe,fe){if((xe.isScene===!0?xe.overrideMaterial:null)!==null)return;let Ie=ie.isWebGL2;ae===null&&(ae=new vi(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")?fr:$i,minFilter:os,samples:Ie?4:0})),v.getDrawingBufferSize(ee),Ie?ae.setSize(ee.x,ee.y):ae.setSize(ms(ee.x),ms(ee.y));let Re=v.getRenderTarget();v.setRenderTarget(ae),v.getClearColor(H),j=v.getClearAlpha(),j<1&&v.setClearColor(16777215,.5),v.clear();let Pe=v.toneMapping;v.toneMapping=Li,D(pe,xe,fe),K.updateMultisampleRenderTarget(ae),K.updateRenderTargetMipmap(ae);let Qe=!1;for(let je=0,Xe=be.length;je<Xe;je++){let Nt=be[je],Ct=Nt.object,ke=Nt.geometry,Ve=Nt.material,er=Nt.group;if(Ve.side===2&&Ct.layers.test(fe.layers)){let Ks=Ve.side;Ve.side=bt,Ve.needsUpdate=!0,I(Ct,xe,fe,ke,Ve,er),Ve.side=Ks,Ve.needsUpdate=!0,Qe=!0}}Qe===!0&&(K.updateMultisampleRenderTarget(ae),K.updateRenderTargetMipmap(ae)),v.setRenderTarget(Re),v.setClearColor(H,j),v.toneMapping=Pe})(V,oe,B,N),z&&w.viewport(U.copy(z)),V.length>0&&D(V,B,N),oe.length>0&&D(oe,B,N),ge.length>0&&D(ge,B,N),w.buffers.depth.setTest(!0),w.buffers.depth.setMask(!0),w.buffers.color.setMask(!0),w.setPolygonOffset(!1)}function D(T,B,N){let z=B.isScene===!0?B.overrideMaterial:null;for(let V=0,oe=T.length;V<oe;V++){let ge=T[V],pe=ge.object,be=ge.geometry,xe=z===null?ge.material:z,fe=ge.group;pe.layers.test(N.layers)&&I(pe,B,N,be,xe,fe)}}function I(T,B,N,z,V,oe){T.onBeforeRender(v,B,N,z,V,oe),T.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(v,B,N,z,T,oe),V.transparent===!0&&V.side===2&&V.forceSinglePass===!1?(V.side=bt,V.needsUpdate=!0,v.renderBufferDirect(N,B,z,V,T,oe),V.side=Di,V.needsUpdate=!0,v.renderBufferDirect(N,B,z,V,T,oe),V.side=2):v.renderBufferDirect(N,B,z,V,T,oe),T.onAfterRender(v,B,N,z,V,oe)}function J(T,B,N){B.isScene!==!0&&(B=k);let z=Z.get(T),V=u.state.lights,oe=u.state.shadowsArray,ge=V.state.version,pe=Te.getParameters(T,V.state,oe,B,N),be=Te.getProgramCacheKey(pe),xe=z.programs;z.environment=T.isMeshStandardMaterial?B.environment:null,z.fog=B.fog,z.envMap=(T.isMeshStandardMaterial?ye:ue).get(T.envMap||z.environment),xe===void 0&&(T.addEventListener("dispose",Cr),xe=new Map,z.programs=xe);let fe=xe.get(be);if(fe!==void 0){if(z.currentProgram===fe&&z.lightsStateVersion===ge)return Ae(T,pe),fe}else pe.uniforms=Te.getUniforms(T),T.onBuild(N,pe,v),T.onBeforeCompile(pe,v),fe=Te.acquireProgram(pe,be),xe.set(be,fe),z.uniforms=pe.uniforms;let Se=z.uniforms;return(T.isShaderMaterial||T.isRawShaderMaterial)&&T.clipping!==!0||(Se.clippingPlanes=Ce.uniform),Ae(T,pe),z.needsLights=(function(Ie){return Ie.isMeshLambertMaterial||Ie.isMeshToonMaterial||Ie.isMeshPhongMaterial||Ie.isMeshStandardMaterial||Ie.isShadowMaterial||Ie.isShaderMaterial&&Ie.lights===!0})(T),z.lightsStateVersion=ge,z.needsLights&&(Se.ambientLightColor.value=V.state.ambient,Se.lightProbe.value=V.state.probe,Se.directionalLights.value=V.state.directional,Se.directionalLightShadows.value=V.state.directionalShadow,Se.spotLights.value=V.state.spot,Se.spotLightShadows.value=V.state.spotShadow,Se.rectAreaLights.value=V.state.rectArea,Se.ltc_1.value=V.state.rectAreaLTC1,Se.ltc_2.value=V.state.rectAreaLTC2,Se.pointLights.value=V.state.point,Se.pointLightShadows.value=V.state.pointShadow,Se.hemisphereLights.value=V.state.hemi,Se.directionalShadowMap.value=V.state.directionalShadowMap,Se.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Se.spotShadowMap.value=V.state.spotShadowMap,Se.spotLightMatrix.value=V.state.spotLightMatrix,Se.spotLightMap.value=V.state.spotLightMap,Se.pointShadowMap.value=V.state.pointShadowMap,Se.pointShadowMatrix.value=V.state.pointShadowMatrix),z.currentProgram=fe,z.uniformsList=null,fe}function de(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=On.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Ae(T,B){let N=Z.get(T);N.outputColorSpace=B.outputColorSpace,N.batching=B.batching,N.instancing=B.instancing,N.instancingColor=B.instancingColor,N.skinning=B.skinning,N.morphTargets=B.morphTargets,N.morphNormals=B.morphNormals,N.morphColors=B.morphColors,N.morphTargetsCount=B.morphTargetsCount,N.numClippingPlanes=B.numClippingPlanes,N.numIntersection=B.numClipIntersection,N.vertexAlphas=B.vertexAlphas,N.vertexTangents=B.vertexTangents,N.toneMapping=B.toneMapping}$t.setAnimationLoop((function(T){Si&&Si(T)})),typeof self<"u"&&$t.setContext(self),this.setAnimationLoop=function(T){Si=T,mt.setAnimationLoop(T),T===null?$t.stop():$t.start()},mt.addEventListener("sessionstart",$n),mt.addEventListener("sessionend",Qn),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(S===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(B),B=mt.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,B,x),u=at.get(T,y.length),u.init(),y.push(u),O.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),C.setFromProjectionMatrix(O),W=this.localClippingEnabled,A=Ce.init(this.clippingPlanes,W),g=Oe.get(T,_.length),g.init(),_.push(g),Zs(T,B,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Y,Q),this.info.render.frame++,A===!0&&Ce.beginShadows();let N=u.state.shadowsArray;if(Be.render(N,T,B),A===!0&&Ce.endShadows(),this.info.autoReset===!0&&this.info.reset(),ze.render(g,T),u.setupLights(v._useLegacyLights),B.isArrayCamera){let z=B.cameras;for(let V=0,oe=z.length;V<oe;V++){let ge=z[V];mn(g,T,ge,ge.viewport)}}else mn(g,T,B);x!==null&&(K.updateMultisampleRenderTarget(x),K.updateRenderTargetMipmap(x)),T.isScene===!0&&T.onAfterRender(v,T,B),vt.resetDefaultState(),L=-1,E=null,y.pop(),u=y.length>0?y[y.length-1]:null,_.pop(),g=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(T,B,N){Z.get(T.texture).__webglTexture=B,Z.get(T.depthTexture).__webglTexture=N;let z=Z.get(T);z.__hasExternalTextures=!0,z.__hasExternalTextures&&(z.__autoAllocateDepthBuffer=N===void 0,z.__autoAllocateDepthBuffer||$.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,B){let N=Z.get(T);N.__webglFramebuffer=B,N.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,N=0){x=T,M=B,b=N;let z=!0,V=null,oe=!1,ge=!1;if(T){let pe=Z.get(T);pe.__useDefaultFramebuffer!==void 0?(w.bindFramebuffer(te.FRAMEBUFFER,null),z=!1):pe.__webglFramebuffer===void 0?K.setupRenderTarget(T):pe.__hasExternalTextures&&K.rebindTextures(T,Z.get(T.texture).__webglTexture,Z.get(T.depthTexture).__webglTexture);let be=T.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(ge=!0);let xe=Z.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(V=Array.isArray(xe[B])?xe[B][N]:xe[B],oe=!0):V=ie.isWebGL2&&T.samples>0&&K.useMultisampledRTT(T)===!1?Z.get(T).__webglMultisampledFramebuffer:Array.isArray(xe)?xe[N]:xe,U.copy(T.viewport),G.copy(T.scissor),P=T.scissorTest}else U.copy(X).multiplyScalar(ne).floor(),G.copy(se).multiplyScalar(ne).floor(),P=ve;if(w.bindFramebuffer(te.FRAMEBUFFER,V)&&ie.drawBuffers&&z&&w.drawBuffers(T,V),w.viewport(U),w.scissor(G),w.setScissorTest(P),oe){let pe=Z.get(T.texture);te.framebufferTexture2D(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_CUBE_MAP_POSITIVE_X+B,pe.__webglTexture,N)}else if(ge){let pe=Z.get(T.texture),be=B||0;te.framebufferTextureLayer(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,pe.__webglTexture,N||0,be)}L=-1},this.readRenderTargetPixels=function(T,B,N,z,V,oe,ge){if(!T||!T.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Z.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ge!==void 0&&(pe=pe[ge]),pe){w.bindFramebuffer(te.FRAMEBUFFER,pe);try{let be=T.texture,xe=be.format,fe=be.type;if(xe!==ti&&At.convert(xe)!==te.getParameter(te.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Se=fe===fr&&($.has("EXT_color_buffer_half_float")||ie.isWebGL2&&$.has("EXT_color_buffer_float"));if(!(fe===$i||At.convert(fe)===te.getParameter(te.IMPLEMENTATION_COLOR_READ_TYPE)||fe===Pi&&(ie.isWebGL2||$.has("OES_texture_float")||$.has("WEBGL_color_buffer_float"))||Se))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");B>=0&&B<=T.width-z&&N>=0&&N<=T.height-V&&te.readPixels(B,N,z,V,At.convert(xe),At.convert(fe),oe)}finally{let be=x!==null?Z.get(x).__webglFramebuffer:null;w.bindFramebuffer(te.FRAMEBUFFER,be)}}},this.copyFramebufferToTexture=function(T,B,N=0){let z=Math.pow(2,-N),V=Math.floor(B.image.width*z),oe=Math.floor(B.image.height*z);K.setTexture2D(B,0),te.copyTexSubImage2D(te.TEXTURE_2D,N,0,0,T.x,T.y,V,oe),w.unbindTexture()},this.copyTextureToTexture=function(T,B,N,z=0){let V=B.image.width,oe=B.image.height,ge=At.convert(N.format),pe=At.convert(N.type);K.setTexture2D(N,0),te.pixelStorei(te.UNPACK_FLIP_Y_WEBGL,N.flipY),te.pixelStorei(te.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),te.pixelStorei(te.UNPACK_ALIGNMENT,N.unpackAlignment),B.isDataTexture?te.texSubImage2D(te.TEXTURE_2D,z,T.x,T.y,V,oe,ge,pe,B.image.data):B.isCompressedTexture?te.compressedTexSubImage2D(te.TEXTURE_2D,z,T.x,T.y,B.mipmaps[0].width,B.mipmaps[0].height,ge,B.mipmaps[0].data):te.texSubImage2D(te.TEXTURE_2D,z,T.x,T.y,ge,pe,B.image),z===0&&N.generateMipmaps&&te.generateMipmap(te.TEXTURE_2D),w.unbindTexture()},this.copyTextureToTexture3D=function(T,B,N,z,V=0){if(v.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let oe=T.max.x-T.min.x+1,ge=T.max.y-T.min.y+1,pe=T.max.z-T.min.z+1,be=At.convert(z.format),xe=At.convert(z.type),fe;if(z.isData3DTexture)K.setTexture3D(z,0),fe=te.TEXTURE_3D;else{if(!z.isDataArrayTexture&&!z.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");K.setTexture2DArray(z,0),fe=te.TEXTURE_2D_ARRAY}te.pixelStorei(te.UNPACK_FLIP_Y_WEBGL,z.flipY),te.pixelStorei(te.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),te.pixelStorei(te.UNPACK_ALIGNMENT,z.unpackAlignment);let Se=te.getParameter(te.UNPACK_ROW_LENGTH),Ie=te.getParameter(te.UNPACK_IMAGE_HEIGHT),Re=te.getParameter(te.UNPACK_SKIP_PIXELS),Pe=te.getParameter(te.UNPACK_SKIP_ROWS),Qe=te.getParameter(te.UNPACK_SKIP_IMAGES),je=N.isCompressedTexture?N.mipmaps[V]:N.image;te.pixelStorei(te.UNPACK_ROW_LENGTH,je.width),te.pixelStorei(te.UNPACK_IMAGE_HEIGHT,je.height),te.pixelStorei(te.UNPACK_SKIP_PIXELS,T.min.x),te.pixelStorei(te.UNPACK_SKIP_ROWS,T.min.y),te.pixelStorei(te.UNPACK_SKIP_IMAGES,T.min.z),N.isDataTexture||N.isData3DTexture?te.texSubImage3D(fe,V,B.x,B.y,B.z,oe,ge,pe,be,xe,je.data):N.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),te.compressedTexSubImage3D(fe,V,B.x,B.y,B.z,oe,ge,pe,be,je.data)):te.texSubImage3D(fe,V,B.x,B.y,B.z,oe,ge,pe,be,xe,je),te.pixelStorei(te.UNPACK_ROW_LENGTH,Se),te.pixelStorei(te.UNPACK_IMAGE_HEIGHT,Ie),te.pixelStorei(te.UNPACK_SKIP_PIXELS,Re),te.pixelStorei(te.UNPACK_SKIP_ROWS,Pe),te.pixelStorei(te.UNPACK_SKIP_IMAGES,Qe),V===0&&z.generateMipmaps&&te.generateMipmap(fe),w.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?K.setTextureCube(T,0):T.isData3DTexture?K.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?K.setTexture2DArray(T,0):K.setTexture2D(T,0),w.unbindTexture()},this.resetState=function(){M=0,b=0,x=null,w.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Do?"display-p3":"srgb",t.unpackColorSpace=qe.workingColorSpace===zs?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===rt?tn:Ac}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===tn?rt:gi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},no=class extends Ni{};no.prototype.isWebGL1Renderer=!0;var As=class r{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},nn=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var zd=new R;var Gd=new R,kd=new R,Vd=new R,Wd=new he,Xd=new he,jd=new He,qd=new R,Yd=new R,Zd=new R,Kd=new he,Jd=new he,$d=new he;var Qd=new R,ep=new R;var tp=new R,ip=new lt,np=new lt,rp=new R,sp=new He,ap=new R,op=new Kt,lp=new He,cp=new kn;var hp=new He,up=new He;var Rs=class extends Ut{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ln=new He,lc=new He,Qr=[],cc=new Zt,ld=new He,or=new ce,lr=new Kt,Cs=class extends ce{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rs(new Float32Array(16*i),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,ld)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ln),cc.copy(e.boundingBox).applyMatrix4(Ln),this.boundingBox.union(cc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ln),lr.copy(e.boundingSphere).applyMatrix4(Ln),this.boundingSphere.union(lr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let i=this.matrixWorld,n=this.count;if(or.geometry=this.geometry,or.material=this.material,or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(i),e.ray.intersectsSphere(lr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Ln),lc.multiplyMatrices(i,Ln),or.matrixWorld=lc,or.raycast(e,Qr);for(let a=0,o=Qr.length;a<o;a++){let l=Qr[a];l.instanceId=s,l.object=this,t.push(l)}Qr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Rs(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ro=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let i=this.pool,n=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1});let s=i[this.index];n.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t}reset(){this.list.length=0,this.index=0}};var dp=new He,pp=new He,mp=new He,fp=new He,gp=new Wn,vp=new Zt,_p=new Kt,yp=new R,xp=new ro,Mp=new ce;var bp=new R,Sp=new R,Ep=new He,Tp=new kn,wp=new Kt;var Ap=new R,Rp=new R;var Cp=new He,Pp=new kn,Lp=new Kt,Ip=new R;var _r=class extends Ft{constructor(e,t,i,n,s,a,o,l,c){super(e,t,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ht=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,s=i.length,a;a=t||e*i[s-1];let o,l=0,c=s-1;for(;l<=c;)if(n=Math.floor(l+(c-l)/2),o=i[n]-a,o<0)l=n+1;else{if(!(o>0)){c=n;break}c=n-1}if(n=c,i[n]===a)return n/(s-1);let h=i[n];return(n+(a-h)/(i[n+1]-h))/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),l=t||(a.isVector2?new he:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new R,n=[],s=[],a=[],o=new R,l=new He;for(let m=0;m<=e;m++){let f=m/e;n[m]=this.getTangentAt(f,new R)}s[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),d=Math.abs(n[0].y),p=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),p<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(n[m-1],n[m]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(ht(n[m-1].dot(n[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(o,f))}a[m].crossVectors(n[m],s[m])}if(t===!0){let m=Math.acos(ht(s[0].dot(s[e]),-1,1));m/=e,n[0].dot(o.crossVectors(s[0],s[e]))>0&&(m=-m);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(n[f],m*f)),a[f].crossVectors(n[f],s[f])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},yr=class extends Ht{constructor(e=0,t=0,i=1,n=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new he,n=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(s=a?0:n),this.aClockwise!==!0||a||(s===n?s=-n:s-=n);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,m=c-this.aY;l=p*h-m*d+this.aX,c=p*d+m*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},so=class extends yr{constructor(e,t,i,n,s,a){super(e,t,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function No(){let r=0,e=0,t=0,i=0;function n(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){n(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let p=(a-s)/c-(o-s)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+d)+(l-o)/d;p*=h,m*=h,n(a,o,p,m)},calc:function(s){let a=s*s;return r+e*s+t*a+i*(a*s)}}}var es=new R,Ca=new No,Pa=new No,La=new No,zt=class extends Ht{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new R){let i=t,n=this.points,s=n.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=n[(c-1)%s]:(es.subVectors(n[0],n[1]).add(n[0]),o=es);let d=n[c%s],p=n[(c+1)%s];if(this.closed||c+2<s?l=n[(c+2)%s]:(es.subVectors(n[s-1],n[s-2]).add(n[s-1]),l=es),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(d),m),g=Math.pow(d.distanceToSquared(p),m),u=Math.pow(p.distanceToSquared(l),m);g<1e-4&&(g=1),f<1e-4&&(f=g),u<1e-4&&(u=g),Ca.initNonuniformCatmullRom(o.x,d.x,p.x,l.x,f,g,u),Pa.initNonuniformCatmullRom(o.y,d.y,p.y,l.y,f,g,u),La.initNonuniformCatmullRom(o.z,d.z,p.z,l.z,f,g,u)}else this.curveType==="catmullrom"&&(Ca.initCatmullRom(o.x,d.x,p.x,l.x,this.tension),Pa.initCatmullRom(o.y,d.y,p.y,l.y,this.tension),La.initCatmullRom(o.z,d.z,p.z,l.z,this.tension));return i.set(Ca.calc(h),Pa.calc(h),La.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hc(r,e,t,i,n){let s=.5*(i-e),a=.5*(n-t),o=r*r;return(2*t-2*i+s+a)*(r*o)+(-3*t+3*i-2*s-a)*o+s*r+t}function dr(r,e,t,i){return(function(n,s){let a=1-n;return a*a*s})(r,e)+(function(n,s){return 2*(1-n)*n*s})(r,t)+(function(n,s){return n*n*s})(r,i)}function pr(r,e,t,i,n){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,i)+(function(s,a){return s*s*s*a})(r,n)}var Ps=class extends Ht{constructor(e=new he,t=new he,i=new he,n=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new he){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(pr(e,n.x,s.x,a.x,o.x),pr(e,n.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ao=class extends Ht{constructor(e=new R,t=new R,i=new R,n=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new R){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(pr(e,n.x,s.x,a.x,o.x),pr(e,n.y,s.y,a.y,o.y),pr(e,n.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ls=class extends Ht{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oo=class extends Ht{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Is=class extends Ht{constructor(e=new he,t=new he,i=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new he){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(dr(e,n.x,s.x,a.x),dr(e,n.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ds=class extends Ht{constructor(e=new R,t=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new R){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(dr(e,n.x,s.x,a.x),dr(e,n.y,s.y,a.y),dr(e,n.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Us=class extends Ht{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let i=t,n=this.points,s=(n.length-1)*e,a=Math.floor(s),o=s-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],d=n[a>n.length-3?n.length-1:a+2];return i.set(hc(o,l.x,c.x,h.x,d.x),hc(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new he().fromArray(n))}return this}},Ns=Object.freeze({__proto__:null,ArcCurve:so,CatmullRomCurve3:zt,CubicBezierCurve:Ps,CubicBezierCurve3:ao,EllipseCurve:yr,LineCurve:Ls,LineCurve3:oo,QuadraticBezierCurve:Is,QuadraticBezierCurve3:Ds,SplineCurve:Us}),lo=class extends Ht{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ns[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let a=n[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,s=this.curves;n<s.length;n++){let a=s[n],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new Ns[n.type]().fromJSON(n))}return this}},xr=class extends lo{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ls(this.currentPoint.clone(),new he(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let s=new Is(this.currentPoint.clone(),new he(e,t),new he(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,s,a){let o=new Ps(this.currentPoint.clone(),new he(e,t),new he(i,n),new he(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Us(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,s,a),this}absarc(e,t,i,n,s,a){return this.absellipse(e,t,i,i,n,s,a),this}ellipse(e,t,i,n,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,s,a,o,l),this}absellipse(e,t,i,n,s,a,o,l){let c=new yr(e,t,i,n,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},rn=class r extends Ye{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=ht(n,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,d=new R,p=new he,m=new R,f=new R,g=new R,u=0,_=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:u=e[y+1].x-e[y].x,_=e[y+1].y-e[y].y,m.x=1*_,m.y=-u,m.z=0*_,g.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:u=e[y+1].x-e[y].x,_=e[y+1].y-e[y].y,m.x=1*_,m.y=-u,m.z=0*_,f.copy(m),m.x+=g.x,m.y+=g.y,m.z+=g.z,m.normalize(),l.push(m.x,m.y,m.z),g.copy(f)}for(let y=0;y<=t;y++){let v=i+y*h*n,S=Math.sin(v),M=Math.cos(v);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*S,d.y=e[b].y,d.z=e[b].x*M,a.push(d.x,d.y,d.z),p.x=y/t,p.y=b/(e.length-1),o.push(p.x,p.y);let x=l[3*b+0]*S,L=l[3*b+1],E=l[3*b+0]*M;c.push(x,L,E)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let S=v+y*e.length,M=S,b=S+e.length,x=S+e.length+1,L=S+1;s.push(M,b,L),s.push(x,L,b)}this.setIndex(s),this.setAttribute("position",new De(a,3)),this.setAttribute("uv",new De(o,2)),this.setAttribute("normal",new De(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},co=class r extends rn{constructor(e=1,t=1,i=4,n=8){let s=new xr;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Gt=class r extends Ye{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new R,h=new he;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=t;d++,p+=3){let m=i+d/t*n;c.x=e*Math.cos(m),c.y=e*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/e+1)/2,h.y=(a[p+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(o,3)),this.setAttribute("uv",new De(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},tt=class r extends Ye{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],d=[],p=[],m=[],f=0,g=[],u=i/2,_=0;function y(v){let S=f,M=new he,b=new R,x=0,L=v===!0?e:t,E=v===!0?1:-1;for(let G=1;G<=n;G++)d.push(0,u*E,0),p.push(0,E,0),m.push(.5,.5),f++;let U=f;for(let G=0;G<=n;G++){let P=G/n*l+o,H=Math.cos(P),j=Math.sin(P);b.x=L*j,b.y=u*E,b.z=L*H,d.push(b.x,b.y,b.z),p.push(0,E,0),M.x=.5*H+.5,M.y=.5*j*E+.5,m.push(M.x,M.y),f++}for(let G=0;G<n;G++){let P=S+G,H=U+G;v===!0?h.push(H,H+1,P):h.push(H+1,H,P),x+=3}c.addGroup(_,x,v===!0?1:2),_+=x}(function(){let v=new R,S=new R,M=0,b=(t-e)/i;for(let x=0;x<=s;x++){let L=[],E=x/s,U=E*(t-e)+e;for(let G=0;G<=n;G++){let P=G/n,H=P*l+o,j=Math.sin(H),re=Math.cos(H);S.x=U*j,S.y=-E*i+u,S.z=U*re,d.push(S.x,S.y,S.z),v.set(j,b,re).normalize(),p.push(v.x,v.y,v.z),m.push(P,1-E),L.push(f++)}g.push(L)}for(let x=0;x<n;x++)for(let L=0;L<s;L++){let E=g[L][x],U=g[L+1][x],G=g[L+1][x+1],P=g[L][x+1];h.push(E,U,P),h.push(U,G,P),M+=6}c.addGroup(_,M,0),_+=M})(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new De(d,3)),this.setAttribute("normal",new De(p,3)),this.setAttribute("uv",new De(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jt=class r extends tt{constructor(e=1,t=1,i=32,n=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sn=class r extends Ye{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let s=[],a=[];function o(p,m,f,g){let u=g+1,_=[];for(let y=0;y<=u;y++){_[y]=[];let v=p.clone().lerp(f,y/u),S=m.clone().lerp(f,y/u),M=u-y;for(let b=0;b<=M;b++)_[y][b]=b===0&&y===u?v:v.clone().lerp(S,b/M)}for(let y=0;y<u;y++)for(let v=0;v<2*(u-y)-1;v++){let S=Math.floor(v/2);v%2==0?(l(_[y][S+1]),l(_[y+1][S]),l(_[y][S])):(l(_[y][S+1]),l(_[y+1][S+1]),l(_[y+1][S]))}}function l(p){s.push(p.x,p.y,p.z)}function c(p,m){let f=3*p;m.x=e[f+0],m.y=e[f+1],m.z=e[f+2]}function h(p,m,f,g){g<0&&p.x===1&&(a[m]=p.x-1),f.x===0&&f.z===0&&(a[m]=g/2/Math.PI+.5)}function d(p){return Math.atan2(p.z,-p.x)}(function(p){let m=new R,f=new R,g=new R;for(let u=0;u<t.length;u+=3)c(t[u+0],m),c(t[u+1],f),c(t[u+2],g),o(m,f,g,p)})(n),(function(p){let m=new R;for(let f=0;f<s.length;f+=3)m.x=s[f+0],m.y=s[f+1],m.z=s[f+2],m.normalize().multiplyScalar(p),s[f+0]=m.x,s[f+1]=m.y,s[f+2]=m.z})(i),(function(){let p=new R;for(let f=0;f<s.length;f+=3){p.x=s[f+0],p.y=s[f+1],p.z=s[f+2];let g=d(p)/2/Math.PI+.5,u=(m=p,Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))/Math.PI+.5);a.push(g,1-u)}var m;(function(){let f=new R,g=new R,u=new R,_=new R,y=new he,v=new he,S=new he;for(let M=0,b=0;M<s.length;M+=9,b+=6){f.set(s[M+0],s[M+1],s[M+2]),g.set(s[M+3],s[M+4],s[M+5]),u.set(s[M+6],s[M+7],s[M+8]),y.set(a[b+0],a[b+1]),v.set(a[b+2],a[b+3]),S.set(a[b+4],a[b+5]),_.copy(f).add(g).add(u).divideScalar(3);let x=d(_);h(y,b+0,f,x),h(v,b+2,g,x),h(S,b+4,u,x)}})(),(function(){for(let f=0;f<a.length;f+=6){let g=a[f+0],u=a[f+2],_=a[f+4],y=Math.max(g,u,_),v=Math.min(g,u,_);y>.9&&v<.1&&(g<.2&&(a[f+0]+=1),u<.2&&(a[f+2]+=1),_<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new De(s,3)),this.setAttribute("normal",new De(s.slice(),3)),this.setAttribute("uv",new De(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Xn=class r extends sn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ts=new R,is=new R,Ia=new R,ns=new Ji,ho=class extends Ye{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),s=Math.cos(Un*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),p={},m=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:g,b:u,c:_}=ns;if(g.fromBufferAttribute(o,c[0]),u.fromBufferAttribute(o,c[1]),_.fromBufferAttribute(o,c[2]),ns.getNormal(Ia),d[0]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,d[1]=`${Math.round(u.x*n)},${Math.round(u.y*n)},${Math.round(u.z*n)}`,d[2]=`${Math.round(_.x*n)},${Math.round(_.y*n)},${Math.round(_.z*n)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let y=0;y<3;y++){let v=(y+1)%3,S=d[y],M=d[v],b=ns[h[y]],x=ns[h[v]],L=`${S}_${M}`,E=`${M}_${S}`;E in p&&p[E]?(Ia.dot(p[E].normal)<=s&&(m.push(b.x,b.y,b.z),m.push(x.x,x.y,x.z)),p[E]=null):L in p||(p[L]={index0:c[y],index1:c[v],normal:Ia.clone()})}}for(let f in p)if(p[f]){let{index0:g,index1:u}=p[f];ts.fromBufferAttribute(o,g),is.fromBufferAttribute(o,u),m.push(ts.x,ts.y,ts.z),m.push(is.x,is.y,is.z)}this.setAttribute("position",new De(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},an=class extends xr{constructor(e){super(e),this.uuid=cn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new xr().fromJSON(n))}return this}},cd=function(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,s=uc(r,0,n,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,d,p,m;if(i&&(s=(function(f,g,u,_){let y=[],v,S,M,b,x;for(v=0,S=g.length;v<S;v++)M=g[v]*_,b=v<S-1?g[v+1]*_:f.length,x=uc(f,M,b,_,!1),x===x.next&&(x.steiner=!0),y.push(vd(x));for(y.sort(md),v=0;v<y.length;v++)u=fd(y[v],u);return u})(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let f=t;f<n;f+=t)d=r[f],p=r[f+1],d<o&&(o=d),p<l&&(l=p),d>c&&(c=d),p>h&&(h=p);m=Math.max(c-o,h-l),m=m!==0?32767/m:0}return Mr(s,a,t,o,l,m,0),a};function uc(r,e,t,i,n){let s,a;if(n===(function(o,l,c,h){let d=0;for(let p=l,m=c-h;p<c;p+=h)d+=(o[m]-o[p])*(o[p+1]+o[m+1]),m=p;return d})(r,e,t,i)>0)for(s=e;s<t;s+=i)a=dc(s,r[s],r[s+1],a);else for(s=t-i;s>=e;s-=i)a=dc(s,r[s],r[s+1],a);return a&&ks(a,a.next)&&(Sr(a),a=a.next),a}function on(r,e){if(!r)return r;e||(e=r);let t,i=r;do if(t=!1,i.steiner||!ks(i,i.next)&&et(i.prev,i,i.next)!==0)i=i.next;else{if(Sr(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Mr(r,e,t,i,n,s,a){if(!r)return;!a&&s&&(function(h,d,p,m){let f=h;do f.z===0&&(f.z=uo(f.x,f.y,d,p,m)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(g){let u,_,y,v,S,M,b,x,L=1;do{for(_=g,g=null,S=null,M=0;_;){for(M++,y=_,b=0,u=0;u<L&&(b++,y=y.nextZ,y);u++);for(x=L;b>0||x>0&&y;)b!==0&&(x===0||!y||_.z<=y.z)?(v=_,_=_.nextZ,b--):(v=y,y=y.nextZ,x--),S?S.nextZ=v:g=v,v.prevZ=S,S=v;_=y}S.nextZ=null,L*=2}while(M>1)})(f)})(r,i,n,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?ud(r,i,n,s):hd(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),Sr(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?Mr(r=dd(on(r),e,t),e,t,i,n,s,2):a===2&&pd(r,e,t,i,n,s):Mr(on(r),e,t,i,n,s,1);break}}function hd(r){let e=r.prev,t=r,i=r.next;if(et(e,t,i)>=0)return!1;let n=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=n<s?n<a?n:a:s<a?s:a,d=o<l?o<c?o:c:l<c?l:c,p=n>s?n>a?n:a:s>a?s:a,m=o>l?o>c?o:c:l>c?l:c,f=i.next;for(;f!==e;){if(f.x>=h&&f.x<=p&&f.y>=d&&f.y<=m&&Dn(n,o,s,l,a,c,f.x,f.y)&&et(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function ud(r,e,t,i){let n=r.prev,s=r,a=r.next;if(et(n,s,a)>=0)return!1;let o=n.x,l=s.x,c=a.x,h=n.y,d=s.y,p=a.y,m=o<l?o<c?o:c:l<c?l:c,f=h<d?h<p?h:p:d<p?d:p,g=o>l?o>c?o:c:l>c?l:c,u=h>d?h>p?h:p:d>p?d:p,_=uo(m,f,e,t,i),y=uo(g,u,e,t,i),v=r.prevZ,S=r.nextZ;for(;v&&v.z>=_&&S&&S.z<=y;){if(v.x>=m&&v.x<=g&&v.y>=f&&v.y<=u&&v!==n&&v!==a&&Dn(o,h,l,d,c,p,v.x,v.y)&&et(v.prev,v,v.next)>=0||(v=v.prevZ,S.x>=m&&S.x<=g&&S.y>=f&&S.y<=u&&S!==n&&S!==a&&Dn(o,h,l,d,c,p,S.x,S.y)&&et(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;v&&v.z>=_;){if(v.x>=m&&v.x<=g&&v.y>=f&&v.y<=u&&v!==n&&v!==a&&Dn(o,h,l,d,c,p,v.x,v.y)&&et(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;S&&S.z<=y;){if(S.x>=m&&S.x<=g&&S.y>=f&&S.y<=u&&S!==n&&S!==a&&Dn(o,h,l,d,c,p,S.x,S.y)&&et(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function dd(r,e,t){let i=r;do{let n=i.prev,s=i.next.next;!ks(n,s)&&Bc(n,i,i.next,s)&&br(n,s)&&br(s,n)&&(e.push(n.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),Sr(i),Sr(i.next),i=r=s),i=i.next}while(i!==r);return on(i)}function pd(r,e,t,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&_d(a,o)){let l=Fc(a,o);return a=on(a,a.next),l=on(l,l.next),Mr(a,e,t,i,n,s,0),void Mr(l,e,t,i,n,s,0)}o=o.next}a=a.next}while(a!==r)}function md(r,e){return r.x-e.x}function fd(r,e){let t=(function(n,s){let a,o=s,l=-1/0,c=n.x,h=n.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let u=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(u<=c&&u>l&&(l=u,a=o.x<o.next.x?o:o.next,u===c))return a}o=o.next}while(o!==s);if(!a)return null;let d=a,p=a.x,m=a.y,f,g=1/0;o=a;do c>=o.x&&o.x>=p&&c!==o.x&&Dn(h<m?c:l,h,p,m,h<m?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),br(o,n)&&(f<g||f===g&&(o.x>a.x||o.x===a.x&&gd(a,o)))&&(a=o,g=f)),o=o.next;while(o!==d);return a})(r,e);if(!t)return e;let i=Fc(t,r);return on(i,i.next),on(t,t.next)}function gd(r,e){return et(r.prev,r,e.prev)<0&&et(e.next,r,r.next)<0}function uo(r,e,t,i,n){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*n|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function vd(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Dn(r,e,t,i,n,s,a,o){return(n-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(n-a)*(i-o)}function _d(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&Bc(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1})(r,e)&&(br(r,e)&&br(e,r)&&(function(t,i){let n=t,s=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(s=!s),n=n.next;while(n!==t);return s})(r,e)&&(et(r.prev,r,e.prev)||et(r,e.prev,e))||ks(r,e)&&et(r.prev,r,r.next)>0&&et(e.prev,e,e.next)>0)}function et(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function ks(r,e){return r.x===e.x&&r.y===e.y}function Bc(r,e,t,i){let n=ss(et(r,e,t)),s=ss(et(r,e,i)),a=ss(et(t,i,r)),o=ss(et(t,i,e));return n!==s&&a!==o||!(n!==0||!rs(r,t,e))||!(s!==0||!rs(r,i,e))||!(a!==0||!rs(t,r,i))||!(o!==0||!rs(t,e,i))}function rs(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function ss(r){return r>0?1:r<0?-1:0}function br(r,e){return et(r.prev,r,r.next)<0?et(r,e,r.next)>=0&&et(r,r.prev,e)>=0:et(r,e,r.prev)<0||et(r,r.next,e)<0}function Fc(r,e){let t=new po(r.i,r.x,r.y),i=new po(e.i,e.x,e.y),n=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function dc(r,e,t,i){let n=new po(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Sr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function po(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Ii=class r{static area(e){let t=e.length,i=0;for(let n=t-1,s=0;s<t;n=s++)i+=e[n].x*e[s].y-e[s].x*e[n].y;return .5*i}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],s=[];pc(e),mc(i,e);let a=e.length;t.forEach(pc);for(let l=0;l<t.length;l++)n.push(a),a+=t[l].length,mc(i,t[l]);let o=cd(i,n);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function pc(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function mc(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var jn=class r extends Ye{constructor(e=new an([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,p=t.bevelEnabled===void 0||t.bevelEnabled,m=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:m-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,u=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:yd,v,S,M,b,x,L=!1;_&&(v=_.getSpacedPoints(h),L=!0,p=!1,S=_.computeFrenetFrames(h,!1),M=new R,b=new R,x=new R),p||(u=0,m=0,f=0,g=0);let E=o.extractPoints(c),U=E.shape,G=E.holes;if(!Ii.isClockWise(U)){U=U.reverse();for(let F=0,k=G.length;F<k;F++){let q=G[F];Ii.isClockWise(q)&&(G[F]=q.reverse())}}let P=Ii.triangulateShape(U,G),H=U;for(let F=0,k=G.length;F<k;F++){let q=G[F];U=U.concat(q)}function j(F,k,q){return k||console.error("THREE.ExtrudeGeometry: vec does not exist"),F.clone().addScaledVector(k,q)}let re=U.length,me=P.length;function ne(F,k,q){let $,ie,w,le=F.x-k.x,Z=F.y-k.y,K=q.x-F.x,ue=q.y-F.y,ye=le*le+Z*Z,Me=le*ue-Z*K;if(Math.abs(Me)>Number.EPSILON){let Ee=Math.sqrt(ye),Le=Math.sqrt(K*K+ue*ue),Te=k.x-Z/Ee,we=k.y+le/Ee,Oe=((q.x-ue/Le-Te)*ue-(q.y+K/Le-we)*K)/(le*ue-Z*K);$=Te+le*Oe-F.x,ie=we+Z*Oe-F.y;let at=$*$+ie*ie;if(at<=2)return new he($,ie);w=Math.sqrt(at/2)}else{let Ee=!1;le>Number.EPSILON?K>Number.EPSILON&&(Ee=!0):le<-Number.EPSILON?K<-Number.EPSILON&&(Ee=!0):Math.sign(Z)===Math.sign(ue)&&(Ee=!0),Ee?($=-Z,ie=le,w=Math.sqrt(ye)):($=le,ie=Z,w=Math.sqrt(ye/2))}return new he($/w,ie/w)}let Y=[];for(let F=0,k=H.length,q=k-1,$=F+1;F<k;F++,q++,$++)q===k&&(q=0),$===k&&($=0),Y[F]=ne(H[F],H[q],H[$]);let Q=[],X,se=Y.concat();for(let F=0,k=G.length;F<k;F++){let q=G[F];X=[];for(let $=0,ie=q.length,w=ie-1,le=$+1;$<ie;$++,w++,le++)w===ie&&(w=0),le===ie&&(le=0),X[$]=ne(q[$],q[w],q[le]);Q.push(X),se=se.concat(X)}for(let F=0;F<u;F++){let k=F/u,q=m*Math.cos(k*Math.PI/2),$=f*Math.sin(k*Math.PI/2)+g;for(let ie=0,w=H.length;ie<w;ie++){let le=j(H[ie],Y[ie],$);A(le.x,le.y,-q)}for(let ie=0,w=G.length;ie<w;ie++){let le=G[ie];X=Q[ie];for(let Z=0,K=le.length;Z<K;Z++){let ue=j(le[Z],X[Z],$);A(ue.x,ue.y,-q)}}}let ve=f+g;for(let F=0;F<re;F++){let k=p?j(U[F],se[F],ve):U[F];L?(b.copy(S.normals[0]).multiplyScalar(k.x),M.copy(S.binormals[0]).multiplyScalar(k.y),x.copy(v[0]).add(b).add(M),A(x.x,x.y,x.z)):A(k.x,k.y,0)}for(let F=1;F<=h;F++)for(let k=0;k<re;k++){let q=p?j(U[k],se[k],ve):U[k];L?(b.copy(S.normals[F]).multiplyScalar(q.x),M.copy(S.binormals[F]).multiplyScalar(q.y),x.copy(v[F]).add(b).add(M),A(x.x,x.y,x.z)):A(q.x,q.y,d/h*F)}for(let F=u-1;F>=0;F--){let k=F/u,q=m*Math.cos(k*Math.PI/2),$=f*Math.sin(k*Math.PI/2)+g;for(let ie=0,w=H.length;ie<w;ie++){let le=j(H[ie],Y[ie],$);A(le.x,le.y,d+q)}for(let ie=0,w=G.length;ie<w;ie++){let le=G[ie];X=Q[ie];for(let Z=0,K=le.length;Z<K;Z++){let ue=j(le[Z],X[Z],$);L?A(ue.x,ue.y+v[h-1].y,v[h-1].x+q):A(ue.x,ue.y,d+q)}}}function C(F,k){let q=F.length;for(;--q>=0;){let $=q,ie=q-1;ie<0&&(ie=F.length-1);for(let w=0,le=h+2*u;w<le;w++){let Z=re*w,K=re*(w+1);ae(k+$+Z,k+ie+Z,k+ie+K,k+$+K)}}}function A(F,k,q){l.push(F),l.push(k),l.push(q)}function W(F,k,q){O(F),O(k),O(q);let $=n.length/3,ie=y.generateTopUV(i,n,$-3,$-2,$-1);ee(ie[0]),ee(ie[1]),ee(ie[2])}function ae(F,k,q,$){O(F),O(k),O($),O(k),O(q),O($);let ie=n.length/3,w=y.generateSideWallUV(i,n,ie-6,ie-3,ie-2,ie-1);ee(w[0]),ee(w[1]),ee(w[3]),ee(w[1]),ee(w[2]),ee(w[3])}function O(F){n.push(l[3*F+0]),n.push(l[3*F+1]),n.push(l[3*F+2])}function ee(F){s.push(F.x),s.push(F.y)}(function(){let F=n.length/3;if(p){let k=0,q=re*k;for(let $=0;$<me;$++){let ie=P[$];W(ie[2]+q,ie[1]+q,ie[0]+q)}k=h+2*u,q=re*k;for(let $=0;$<me;$++){let ie=P[$];W(ie[0]+q,ie[1]+q,ie[2]+q)}}else{for(let k=0;k<me;k++){let q=P[k];W(q[2],q[1],q[0])}for(let k=0;k<me;k++){let q=P[k];W(q[0]+re*h,q[1]+re*h,q[2]+re*h)}}i.addGroup(F,n.length/3-F,0)})(),(function(){let F=n.length/3,k=0;C(H,k),k+=H.length;for(let q=0,$=G.length;q<$;q++){let ie=G[q];C(ie,k),k+=ie.length}i.addGroup(F,n.length/3-F,1)})()}this.setAttribute("position",new De(n,3)),this.setAttribute("uv",new De(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Ns[n.type]().fromJSON(n)),new r(i,e.options)}},yd={generateTopUV:function(r,e,t,i,n){let s=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*n],h=e[3*n+1];return[new he(s,a),new he(o,l),new he(c,h)]},generateSideWallUV:function(r,e,t,i,n,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],d=e[3*i+2],p=e[3*n],m=e[3*n+1],f=e[3*n+2],g=e[3*s],u=e[3*s+1],_=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new he(a,1-l),new he(c,1-d),new he(p,1-f),new he(g,1-_)]:[new he(o,1-l),new he(h,1-d),new he(m,1-f),new he(u,1-_)]}},mo=class r extends sn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},fo=class r extends sn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},go=class r extends Ye{constructor(e=.5,t=1,i=32,n=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],h=[],d=e,p=(t-e)/(n=Math.max(1,n)),m=new R,f=new he;for(let g=0;g<=n;g++){for(let u=0;u<=i;u++){let _=s+u/i*a;m.x=d*Math.cos(_),m.y=d*Math.sin(_),l.push(m.x,m.y,m.z),c.push(0,0,1),f.x=(m.x/t+1)/2,f.y=(m.y/t+1)/2,h.push(f.x,f.y)}d+=p}for(let g=0;g<n;g++){let u=g*(i+1);for(let _=0;_<i;_++){let y=_+u,v=y,S=y+i+1,M=y+i+2,b=y+1;o.push(v,S,b),o.push(S,M,b)}}this.setIndex(o),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},vo=class r extends Ye{constructor(e=new an([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let d=n.length/3,p=h.extractPoints(t),m=p.shape,f=p.holes;Ii.isClockWise(m)===!1&&(m=m.reverse());for(let u=0,_=f.length;u<_;u++){let y=f[u];Ii.isClockWise(y)===!0&&(f[u]=y.reverse())}let g=Ii.triangulateShape(m,f);for(let u=0,_=f.length;u<_;u++){let y=f[u];m=m.concat(y)}for(let u=0,_=m.length;u<_;u++){let y=m[u];n.push(y.x,y.y,0),s.push(0,0,1),a.push(y.x,y.y)}for(let u=0,_=g.length;u<_;u++){let y=g[u],v=y[0]+d,S=y[1]+d,M=y[2]+d;i.push(v,S,M),l+=3}}this.setIndex(i),this.setAttribute("position",new De(n,3)),this.setAttribute("normal",new De(s,3)),this.setAttribute("uv",new De(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,s=t.length;n<s;n++){let a=t[n];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,s=e.shapes.length;n<s;n++){let a=t[e.shapes[n]];i.push(a)}return new r(i,e.curveSegments)}},St=class r extends Ye{constructor(e=1,t=32,i=16,n=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new R,p=new R,m=[],f=[],g=[],u=[];for(let _=0;_<=i;_++){let y=[],v=_/i,S=0;_===0&&a===0?S=.5/t:_===i&&l===Math.PI&&(S=-.5/t);for(let M=0;M<=t;M++){let b=M/t;d.x=-e*Math.cos(n+b*s)*Math.sin(a+v*o),d.y=e*Math.cos(a+v*o),d.z=e*Math.sin(n+b*s)*Math.sin(a+v*o),f.push(d.x,d.y,d.z),p.copy(d).normalize(),g.push(p.x,p.y,p.z),u.push(b+S,1-v),y.push(c++)}h.push(y)}for(let _=0;_<i;_++)for(let y=0;y<t;y++){let v=h[_][y+1],S=h[_][y],M=h[_+1][y],b=h[_+1][y+1];(_!==0||a>0)&&m.push(v,S,b),(_!==i-1||l<Math.PI)&&m.push(S,M,b)}this.setIndex(m),this.setAttribute("position",new De(f,3)),this.setAttribute("normal",new De(g,3)),this.setAttribute("uv",new De(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},_o=class r extends sn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},si=class r extends Ye{constructor(e=1,t=.4,i=12,n=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],l=[],c=[],h=new R,d=new R,p=new R;for(let m=0;m<=i;m++)for(let f=0;f<=n;f++){let g=f/n*s,u=m/i*Math.PI*2;d.x=(e+t*Math.cos(u))*Math.cos(g),d.y=(e+t*Math.cos(u))*Math.sin(g),d.z=t*Math.sin(u),o.push(d.x,d.y,d.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),p.subVectors(d,h).normalize(),l.push(p.x,p.y,p.z),c.push(f/n),c.push(m/i)}for(let m=1;m<=i;m++)for(let f=1;f<=n;f++){let g=(n+1)*m+f-1,u=(n+1)*(m-1)+f-1,_=(n+1)*(m-1)+f,y=(n+1)*m+f;a.push(g,u,y),a.push(u,_,y)}this.setIndex(a),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},yo=class r extends Ye{constructor(e=1,t=.4,i=64,n=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:s,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],c=[],h=[],d=new R,p=new R,m=new R,f=new R,g=new R,u=new R,_=new R;for(let v=0;v<=i;++v){let S=v/i*s*Math.PI*2;y(S,s,a,e,m),y(S+.01,s,a,e,f),u.subVectors(f,m),_.addVectors(f,m),g.crossVectors(u,_),_.crossVectors(g,u),g.normalize(),_.normalize();for(let M=0;M<=n;++M){let b=M/n*Math.PI*2,x=-t*Math.cos(b),L=t*Math.sin(b);d.x=m.x+(x*_.x+L*g.x),d.y=m.y+(x*_.y+L*g.y),d.z=m.z+(x*_.z+L*g.z),l.push(d.x,d.y,d.z),p.subVectors(d,m).normalize(),c.push(p.x,p.y,p.z),h.push(v/i),h.push(M/n)}}for(let v=1;v<=i;v++)for(let S=1;S<=n;S++){let M=(n+1)*(v-1)+(S-1),b=(n+1)*v+(S-1),x=(n+1)*v+S,L=(n+1)*(v-1)+S;o.push(M,b,L),o.push(b,x,L)}function y(v,S,M,b,x){let L=Math.cos(v),E=Math.sin(v),U=M/S*v,G=Math.cos(U);x.x=b*(2+G)*.5*L,x.y=b*(2+G)*E*.5,x.z=b*Math.sin(U)*.5}this.setIndex(o),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},ln=class r extends Ye{constructor(e=new Ds(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,l=new R,c=new he,h=new R,d=[],p=[],m=[],f=[];function g(u){h=e.getPointAt(u/t,h);let _=a.normals[u],y=a.binormals[u];for(let v=0;v<=n;v++){let S=v/n*Math.PI*2,M=Math.sin(S),b=-Math.cos(S);l.x=b*_.x+M*y.x,l.y=b*_.y+M*y.y,l.z=b*_.z+M*y.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let u=0;u<t;u++)g(u);g(s===!1?t:0),(function(){for(let u=0;u<=t;u++)for(let _=0;_<=n;_++)c.x=u/t,c.y=_/n,m.push(c.x,c.y)})(),(function(){for(let u=1;u<=t;u++)for(let _=1;_<=n;_++){let y=(n+1)*(u-1)+(_-1),v=(n+1)*u+(_-1),S=(n+1)*u+_,M=(n+1)*(u-1)+_;f.push(y,v,M),f.push(v,S,M)}})()})(),this.setIndex(f),this.setAttribute("position",new De(d,3)),this.setAttribute("normal",new De(p,3)),this.setAttribute("uv",new De(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Ns[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},xo=class extends Ye{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new R,s=new R;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],p=d.start;for(let m=p,f=p+d.count;m<f;m+=3)for(let g=0;g<3;g++){let u=o.getX(m+g),_=o.getX(m+(g+1)%3);n.fromBufferAttribute(a,u),s.fromBufferAttribute(a,_),fc(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;n.fromBufferAttribute(a,h),s.fromBufferAttribute(a,d),fc(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new De(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function fc(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var Dp=Object.freeze({__proto__:null,BoxGeometry:Ne,CapsuleGeometry:co,CircleGeometry:Gt,ConeGeometry:Jt,CylinderGeometry:tt,DodecahedronGeometry:Xn,EdgesGeometry:ho,ExtrudeGeometry:jn,IcosahedronGeometry:mo,LatheGeometry:rn,OctahedronGeometry:fo,PlaneGeometry:ri,PolyhedronGeometry:sn,RingGeometry:go,ShapeGeometry:vo,SphereGeometry:St,TetrahedronGeometry:_o,TorusGeometry:si,TorusKnotGeometry:yo,TubeGeometry:ln,WireframeGeometry:xo});var st=class extends _i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xi=class extends st{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Os=class extends _i{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ue(16777215),this.specular=new Ue(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Fs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ct=class extends _i{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Fs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function as(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function xd(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var qn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];t:{e:{let a;i:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break e}a=t.length;break i}if(e>=s)break t;{let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break e}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mo=class extends qn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yl,endingEnd:yl}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,a=e+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case xl:s=e,o=2*t-i;break;case Ml:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case xl:a=e,l=2*i-t;break;case Ml:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,m=this._weightNext,f=(i-t)/(n-t),g=f*f,u=g*f,_=-p*u+2*p*g-p*f,y=(1+p)*u+(-1.5-2*p)*g+(-.5+p)*f+1,v=(-1-m)*u+(1.5+m)*g+.5*f,S=m*u-m*g;for(let M=0;M!==o;++M)s[M]=_*a[h+M]+y*a[c+M]+v*a[l+M]+S*a[d+M];return s}},bo=class extends qn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),d=1-h;for(let p=0;p!==o;++p)s[p]=a[c+p]*d+a[l+p]*h;return s}},So=class extends qn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Yt=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=as(t,this.TimeBufferType),this.values=as(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:as(e.times,Array),values:as(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new So(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ls:t=this.InterpolantFactoryMethodDiscrete;break;case cs:t=this.InterpolantFactoryMethodLinear;break;case aa:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ls;case this.InterpolantFactoryMethodLinear:return cs;case this.InterpolantFactoryMethodSmooth:return aa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&xd(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===aa,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(n)l=!0;else{let h=o*i,d=h-i,p=h+i;for(let m=0;m!==i;++m){let f=t[h+m];if(f!==t[d+m]||f!==t[p+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let p=0;p!==i;++p)t[d+p]=t[h+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Yt.prototype.TimeBufferType=Float32Array,Yt.prototype.ValueBufferType=Float32Array,Yt.prototype.DefaultInterpolation=cs;var Zi=class extends Yt{};Zi.prototype.ValueTypeName="bool",Zi.prototype.ValueBufferType=Array,Zi.prototype.DefaultInterpolation=ls,Zi.prototype.InterpolantFactoryMethodLinear=void 0,Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Eo=class extends Yt{};Eo.prototype.ValueTypeName="color";var To=class extends Yt{};To.prototype.ValueTypeName="number";var wo=class extends qn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)ni.slerpFlat(s,0,a,c-o,a,c,l);return s}},mr=class extends Yt{InterpolantFactoryMethodLinear(e){return new wo(this.times,this.values,this.getValueSize(),e)}};mr.prototype.ValueTypeName="quaternion",mr.prototype.DefaultInterpolation=cs,mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Yt{};Ki.prototype.ValueTypeName="string",Ki.prototype.ValueBufferType=Array,Ki.prototype.DefaultInterpolation=ls,Ki.prototype.InterpolantFactoryMethodLinear=void 0,Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends Yt{};Ao.prototype.ValueTypeName="vector";var Ro=class{constructor(e,t,i){let n=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,a===!1&&n.onStart!==void 0&&n.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,l),o===l&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=c.length;d<p;d+=2){let m=c[d],f=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return f}return null}}},Md=new Ro,Co=class{constructor(e){this.manager=e!==void 0?e:Md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(n,s){i.load(e,n,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Co.DEFAULT_MATERIAL_NAME="__DEFAULT";var Er=class extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Bs=class extends Er{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Da=new He,gc=new R,vc=new R,Po=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wn,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;gc.setFromMatrixPosition(e.matrixWorld),t.position.copy(gc),vc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vc),t.updateMatrixWorld(),Da.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Da),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Da)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Up=new He,Np=new R,Op=new R;var Lo=class extends Po{constructor(){super(new Es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ai=class extends Er{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new Lo}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Tr=class extends Er{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Bp=new He,Fp=new He,Hp=new He;var zp=new R,Gp=new ni,kp=new R,Vp=new R;var Wp=new R,Xp=new ni,jp=new R,qp=new R;var Oo="\\[\\]\\.:\\/",bd=new RegExp("["+Oo+"]","g"),Ua="[^"+Oo+"]",Sd="[^"+Oo.replace("\\.","")+"]",Ed=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Ua)+/(WCOD+)?/.source.replace("WCOD",Sd)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ua)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ua)+"$"),Td=["material","materials","bones","map"],$e=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bd,"")}static parseTrackName(e){let t=Ed.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);Td.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=class{constructor(r,e,t){let i=t||$e.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,i)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray],$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yp=new Float32Array(1);var Zp=new he;var Kp=new R,Jp=new R;var $p=new R;var Qp=new R,em=new He,tm=new He;var im=new R,nm=new Ue,rm=new Ue;var sm=new R,am=new R,om=new R;var lm=new R,cm=new vr;var hm=new Zt;var um=new R;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Oi={coral:{id:"coral",name:"\u{1F334} \u73CA\u745A\u6D77\u7063\u74B0\u9053",subtitle:"\u6D77\u5CB8 S \u5F4E \xB7 \u8DE8\u6D77\u7ACB\u4EA4\u6A4B \xB7 \u96D9\u91CD\u9AEE\u593E",laps:2,halfWidth:10,skyColor:6804735,fogColor:9168127,fogNear:95,fogFar:320,roadColor:3883602,shoulderColorA:16707722,shoulderColorB:3718648,groundColor:16639626,waterColor:165063,waypoints:[[0,0,0],[0,0,-76],[38,0,-134],[108,0,-142],[168,0,-104],[172,0,-48],[126,0,-28],[126,0,-4],[168,0,22],[196,3.6,72],[146,7.6,108],[78,7.6,72],[24,2.2,42],[-26,0,74],[22,0,126],[92,0,118],[126,0,166],[64,0,198],[-14,0,168],[-62,0,104],[-42,0,42]],boostPadsS:[.09,.36,.62,.87],itemRowsS:[.05,.24,.46,.66,.84],ramps:[{sStart:.41,sEnd:.44,launchVy:11}],shortcutSpecs:[{sStart:.06,sEnd:.167,side:1,width:5.4,boost:!0}]},volcano:{id:"volcano",name:"\u{1F30B} \u706B\u5C71\u9AEE\u593E\u5F4E",subtitle:"\u4E09\u9023\u9AEE\u593E\u5F4E \xB7 \u7194\u5CA9\u98DB\u8E8D \xB7 \u6377\u5F91\u5929\u6A4B",laps:2,halfWidth:9.2,skyColor:2888213,fogColor:4528669,fogNear:80,fogFar:280,roadColor:2565930,shoulderColorA:16347926,shoulderColorB:1579035,groundColor:4137758,waterColor:15357964,waypoints:[[0,0,0],[0,0,-72],[48,0,-128],[112,0,-132],[130,0,-96],[78,0,-68],[74,0,-40],[124,0,-24],[172,0,-6],[174,0,36],[124,0,50],[122,0,76],[168,0,102],[126,5.6,144],[68,1.4,164],[18,0,120],[-26,0,158],[-86,0,136],[-98,0,74],[-52,0,44],[-32,0,26]],boostPadsS:[.11,.44,.69,.9],itemRowsS:[.08,.27,.49,.7,.88],ramps:[{sStart:.56,sEnd:.6,launchVy:14.5}],shortcutSpecs:[{sStart:.307,sEnd:.5,side:1,width:5,boost:!0}]},sakura:{id:"sakura",name:"\u{1F338} \u6AFB\u82B1\u96D9\u9023\u9AEE\u593E",subtitle:"8\u5B57\u7ACB\u4EA4\u6A4B \xB7 \u56DB\u9023 S \u5F4E \xB7 \u96D9\u9023\u9AEE\u593E",laps:2,halfWidth:9.4,skyColor:16502760,fogColor:16574451,fogNear:95,fogFar:330,roadColor:4674921,shoulderColorA:16020150,shoulderColorB:16707722,groundColor:12318672,waterColor:3718648,waypoints:[[0,0,0],[0,0,-76],[52,0,-134],[124,0,-124],[118,0,-76],[74,0,-60],[82,0,-32],[142,0,-34],[204,0,-82],[246,0,-30],[214,3.5,28],[152,7.6,56],[88,7.2,34],[38,1.8,66],[82,0,114],[148,0,98],[182,0,146],[118,0,182],[54,0,144],[-6,0,168],[-68,0,126],[-76,0,58],[-36,0,26]],boostPadsS:[.08,.34,.59,.84],itemRowsS:[.06,.22,.43,.65,.85],ramps:[{sStart:.47,sEnd:.51,launchVy:13.5}],shortcutSpecs:[{sStart:.153,sEnd:.333,side:-1,width:5.2,boost:!0}]},neon:{id:"neon",name:"\u{1F303} \u9713\u8679\u90FD\u6703\u9AD8\u901F",subtitle:"\u9AD8\u67B6\u8FF4\u65CB \xB7 \u9023\u7E8C\u76F4\u89D2\u7529\u5C3E \xB7 \u96D9\u8DF3\u53F0",laps:2,halfWidth:9.4,skyColor:988970,fogColor:1973067,fogNear:90,fogFar:320,roadColor:1976635,shoulderColorA:2282478,shoulderColorB:15235577,groundColor:988970,waterColor:3223169,waypoints:[[0,0,0],[0,0,-94],[66,0,-138],[154,0,-138],[172,4.2,-78],[226,7.6,-36],[228,4,28],[172,0,52],[164,0,108],[216,0,128],[208,0,166],[168,0,186],[98,4.5,164],[42,0,144],[-14,0,158],[-68,0,118],[-38,0,66],[-64,0,26]],boostPadsS:[.07,.27,.49,.7,.9],itemRowsS:[.06,.21,.42,.63,.85],ramps:[{sStart:.28,sEnd:.32,launchVy:13.5},{sStart:.69,sEnd:.73,launchVy:13.5}],shortcutSpecs:[{sStart:.733,sEnd:.907,side:1,width:5.2,boost:!0}]}};function Bo(r){let e=Oi[r]||Oi.coral,t=e.waypoints.map(([M,b,x])=>new R(M,b,x)),i=new zt(t,!0,"centripetal"),n=900,s=[],a=1/0,o=-1/0,l=1/0,c=-1/0;for(let M=0;M<n;M++){let b=M/n,x=i.getPointAt(b);x.y<0&&(x.y=0);let L=i.getTangentAt(b).normalize(),E=new R(-L.z,0,L.x).normalize();x.x<a&&(a=x.x),x.x>o&&(o=x.x),x.z<l&&(l=x.z),x.z>c&&(c=x.z),s.push({idx:M,s:b,point:x,tangent:L,normal:E,halfWidth:e.halfWidth,curvature:0})}for(let M=0;M<n;M++){let b=s[(M-4+n)%n],x=s[(M+4)%n],L=b.tangent.x*x.tangent.z-b.tangent.z*x.tangent.x,E=pt.clamp(b.tangent.dot(x.tangent),-1,1),U=Math.acos(E);s[M].curvature=(L>=0?1:-1)*U}let h=i.getLength(),d=e.boostPadsS.map(M=>{let b=Math.floor(M*n)%n,x=s[b];return{s:M,idx:b,pos:x.point.clone(),tangent:x.tangent.clone(),normal:x.normal.clone(),radius:4}}),p=[];e.itemRowsS&&e.itemRowsS.forEach(M=>{let b=Math.floor(M*n)%n,x=s[b];[-3.6,0,3.6].forEach((L,E)=>{let U=x.point.clone().addScaledVector(x.normal,L);U.y+=1.05,p.push({id:`ib_${b}_${E}`,s:M,pos:U,respawnTimer:0,active:!0})})});let m=22,f={minX:a-m,maxX:o+m,minZ:l-m,maxZ:c+m,spanX:o-a+m*2,spanZ:c-l+m*2};function g(M,b,x=-1){let L=0,E=1/0;if(x>=0&&x<n){for(let re=-55;re<=55;re++){let me=(x+re+n)%n,ne=s[me].point,Y=M-ne.x,Q=b-ne.z,X=Y*Y+Q*Q;X<E&&(E=X,L=me)}if(E>400){E=1/0;for(let re=0;re<n;re++){let me=s[re].point,ne=M-me.x,Y=b-me.z,Q=ne*ne+Y*Y;Q<E&&(E=Q,L=re)}}}else for(let j=0;j<n;j++){let re=s[j].point,me=M-re.x,ne=b-re.z,Y=me*me+ne*ne;Y<E&&(E=Y,L=j)}let U=s[L],G=M-U.point.x,P=b-U.point.z,H=G*U.normal.x+P*U.normal.z;return{idx:L,s:U.s,point:U.point,tangent:U.tangent,normal:U.normal,lateral:H,distSq:E,halfWidth:U.halfWidth,height:U.point.y,curvature:U.curvature}}let u=(e.shortcutSpecs||[]).map(M=>{let b=Math.floor(M.sStart*n)%n,x=Math.floor(M.sEnd*n)%n,L=s[b],E=s[x],U=L.point.clone().addScaledVector(L.normal,M.side*(L.halfWidth-1.2)),G=E.point.clone().addScaledVector(E.normal,M.side*(E.halfWidth-1.2));return U.y+=.05,G.y+=.05,{start:U,end:G,width:M.width||4.8,boost:!!M.boost}});function _(M,b,x){let L=M.end.x-M.start.x,E=M.end.z-M.start.z,U=L*L+E*E;if(U<.01)return null;let G=Math.sqrt(U),P=L/G,H=E/G,j=-H,re=P,me=b-M.start.x,ne=x-M.start.z,Y=(me*L+ne*E)/U,Q=me*j+ne*re;return{sc:M,t:Y,lateral:Q,tx:P,tz:H,nx:j,nz:re,len:G}}function y(M,b,x=-1){if(u.length===0)return null;if(x>=0&&x<u.length){let L=_(u[x],M,b);return L&&(L.idx=x),L}for(let L=0;L<u.length;L++){let E=_(u[L],M,b);if(E&&E.t>=-.02&&E.t<=1.02&&Math.abs(E.lateral)<=E.sc.width*.58)return E.idx=L,E}return null}function v(M,b){let x=y(M,b,-1);return x?x.sc:null}function S(M,b=4){let x=Math.floor(M/2),L=M%2,U=((-.012-x*.013)%1+1)%1,G=Math.floor(U*n)%n,P=s[G],H=(L===0?-2.4:2.4)*(b>4?.9:1),j=P.point.clone().addScaledVector(P.normal,H),re=Math.atan2(P.tangent.x,P.tangent.z);return{pos:j,yaw:re,idx:G,s:U}}return{cfg:e,curve:i,samples:s,sampleCount:n,totalLength:h,boostPads:d,itemBoxes:p,shortcuts:u,bounds:f,projectPoint:g,getShortcutInfo:y,isOnShortcut:v,getStartTransform:S}}var Je={baseMaxSpeed:31.5,accel:27,brakeDecel:38,drag:.985,steerRate:1.34,driftSteerRate:2.35,driftGripRate:2.65,driftCounterGripRate:1.75,normalGripRate:11.5,maxSlipRad:.78,miniTurboSpeedBonus:9,miniTurboDuration:1,nitroSpeedBonus:12.5,nitroDuration:2.4,boostPadSpeedBonus:11.5,boostPadDuration:1.15,gravity:32};function Fo(r){for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return r}function Hc(r,e,t){return r+Fo(e-r)*Math.min(1,Math.max(0,t))}function wr({id:r,name:e,kartId:t="formula",isPlayer:i=!1,isAI:n=!1,color:s=3718648,accentColor:a=16707722,startTransform:o,skill:l=1,mode:c="speed"}){return{id:r,name:e,kartId:t,isPlayer:i,isAI:n,color:s,accentColor:a,skill:l,mode:c,pos:o.pos.clone(),vel:new R,yaw:o.yaw,moveYaw:o.yaw,vy:0,grounded:!0,speed:0,steerInput:0,smoothSteer:0,brakeHeld:!1,driftHeld:!1,isDrifting:!1,driftDir:0,driftCharge:0,driftTime:0,slipAngle:0,wheelSpin:0,wheelSteer:0,nitroGauge:0,nitroSlots:c==="speed"?1:0,itemSlots:[],miniTurboWindow:0,miniTurboTimer:0,nitroTimer:0,boostPadTimer:0,shieldTimer:0,spinTimer:0,bubbleTimer:0,invulnTimer:0,trackIdx:o.idx,s:o.s,lastS:o.s,checkpointMask:0,lap:1,finished:!1,finishTimeMs:0,totalProgress:o.s,rank:1,onRampBoosted:!1,_activeShortcut:-1}}function Ho(r){return r.miniTurboWindow<=0?!1:(r.miniTurboWindow=0,r.miniTurboTimer=Je.miniTurboDuration,r.speed=Math.max(r.speed,Je.baseMaxSpeed*r.skill+Je.miniTurboSpeedBonus*.75),!0)}function Zn(r){return r.nitroTimer=Je.nitroDuration,r.speed=Math.max(r.speed,Je.baseMaxSpeed*r.skill+Je.nitroSpeedBonus*.7),!0}function zc(r,e){let t=e.projectPoint(r.pos.x,r.pos.z,r.trackIdx);r.pos.copy(t.point),r.pos.y+=.35,r.yaw=Math.atan2(t.tangent.x,t.tangent.z),r.moveYaw=r.yaw,r.vel.set(0,0,0),r.vy=0,r.grounded=!0,r.speed=12,r.isDrifting=!1,r.driftDir=0,r.driftCharge=0,r.driftTime=0,r.slipAngle=0,r._activeShortcut=-1,r.spinTimer=0,r.bubbleTimer=0,r.invulnTimer=1}function Gc(r,e,t,i={}){let{autoMiniTurbo:n=!1,raceStarted:s=!1,totalLaps:a=2,elapsedMs:o=0,onEvent:l}=i;if(r.miniTurboWindow>0&&(r.miniTurboWindow=Math.max(0,r.miniTurboWindow-t)),r.miniTurboTimer>0&&(r.miniTurboTimer=Math.max(0,r.miniTurboTimer-t)),r.nitroTimer>0&&(r.nitroTimer=Math.max(0,r.nitroTimer-t)),r.boostPadTimer>0&&(r.boostPadTimer=Math.max(0,r.boostPadTimer-t)),r.shieldTimer>0&&(r.shieldTimer=Math.max(0,r.shieldTimer-t)),r.invulnTimer>0&&(r.invulnTimer=Math.max(0,r.invulnTimer-t)),!s){r.speed=0;return}let c=r.spinTimer>0,h=r.bubbleTimer>0;c&&(r.spinTimer=Math.max(0,r.spinTimer-t),r.slipAngle+=t*14,r.speed*=Math.pow(.2,t),r.isDrifting=!1),h&&(r.bubbleTimer=Math.max(0,r.bubbleTimer-t),r.speed*=Math.pow(.35,t),r.isDrifting=!1);let d=Je.baseMaxSpeed*(r.isAI?r.skill:1);if(r.nitroTimer>0?d+=Je.nitroSpeedBonus:r.boostPadTimer>0?d+=Je.boostPadSpeedBonus:r.miniTurboTimer>0&&(d+=Je.miniTurboSpeedBonus),r.isDrifting&&(d*=.94),h&&(d*=.45),!c&&!h)if(r.brakeHeld)r.speed=Math.max(-8,r.speed-Je.brakeDecel*t);else{let M=r.nitroTimer>0?Je.accel*1.45:Je.accel;r.speed<d?r.speed=Math.min(d,r.speed+M*t):r.speed=pt.lerp(r.speed,d,Math.min(1,t*3.2))}let p=pt.clamp(r.steerInput,-1,1),m=r.isAI?16:12;if(r.smoothSteer=pt.lerp(r.smoothSteer,p,Math.min(1,t*m)),r.wheelSteer=pt.lerp(r.wheelSteer,r.smoothSteer*.48,Math.min(1,t*14)),!c&&!h&&(r.driftHeld&&r.speed>13&&r.grounded?!r.isDrifting&&Math.abs(p)>.12&&(r.isDrifting=!0,r.driftDir=p>0?1:-1,r.driftCharge=0,r.driftTime=0,r.yaw-=r.driftDir*.11):r.isDrifting&&(r.driftCharge>=.22&&(r.miniTurboWindow=1.35,n||r.isAI?Ho(r)&&l&&l("miniTurbo",r):l&&l("miniTurboReady",r)),r.isDrifting=!1,r.driftDir=0,r.driftCharge=0,r.driftTime=0)),!c){let M=pt.clamp(.48+Math.abs(r.speed)/Je.baseMaxSpeed*.46,.48,.94);if(r.isDrifting){r.driftTime+=t;let b=r.smoothSteer*r.driftDir,x;b>=0?x=(.76+.54*b)*r.driftDir:x=(.3+.42*b)*r.driftDir,r.yaw-=x*Je.driftSteerRate*M*t;let L=b<-.15?Je.driftCounterGripRate:Je.driftGripRate;r.moveYaw=Hc(r.moveYaw,r.yaw,t*L);let E=Fo(r.yaw-r.moveYaw);Math.abs(E)>Je.maxSlipRad&&(r.moveYaw=r.yaw-Math.sign(E)*Je.maxSlipRad);let U=Fo(r.yaw-r.moveYaw);r.slipAngle=pt.lerp(r.slipAngle,U*.32-r.driftDir*.12,Math.min(1,t*11));let G=Math.min(.45,Math.abs(U)*.75),P=.68+Math.abs(p)*.25+G;r.driftCharge=Math.min(1,r.driftCharge+P*t),r.mode==="speed"&&r.nitroSlots<2&&(r.nitroGauge+=(26+Math.abs(p)*12+G*26)*t,r.nitroGauge>=100&&(r.nitroGauge-=100,r.nitroSlots=Math.min(2,r.nitroSlots+1),l&&l("nitroEarned",r)))}else r.yaw-=r.smoothSteer*Je.steerRate*M*t,r.moveYaw=Hc(r.moveYaw,r.yaw,t*Je.normalGripRate),r.slipAngle=pt.lerp(r.slipAngle,0,Math.min(1,t*12))}let f=Math.sin(r.moveYaw)*r.speed,g=Math.cos(r.moveYaw)*r.speed;r.pos.x+=f*t,r.pos.z+=g*t,r.wheelSpin+=r.speed*t*1.4;let u=e.projectPoint(r.pos.x,r.pos.z,r.trackIdx);r.trackIdx=u.idx;let _=e.getShortcutInfo(r.pos.x,r.pos.z,r._activeShortcut);r._activeShortcut>=0?(!_||_.t<-.02||_.t>1.02)&&(r._activeShortcut=-1,_=null):_&&(r._activeShortcut=_.idx);let y=_?_.sc.start.y+(_.sc.end.y-_.sc.start.y)*pt.clamp(_.t,0,1):u.height;if(e.cfg.ramps&&e.cfg.ramps.length>0)for(let M of e.cfg.ramps)u.s>=M.sStart&&u.s<=M.sEnd&&r.grounded&&r.speed>20&&!r.onRampBoosted?(r.vy=M.launchVy,r.grounded=!1,r.onRampBoosted=!0,r.boostPadTimer=Math.max(r.boostPadTimer,.9),l&&l("rampJump",r)):(u.s<M.sStart||u.s>M.sEnd+.04)&&(r.onRampBoosted=!1);if(!r.grounded||r.pos.y>y+.05?(r.vy-=Je.gravity*t,r.pos.y+=r.vy*t,r.pos.y<=y&&(r.pos.y=y,r.vy=0,r.grounded=!0)):(r.pos.y=pt.lerp(r.pos.y,y,Math.min(1,t*18)),r.vy=0,r.grounded=!0),_){let M=_.sc.width*.5-.75;if(Math.abs(_.lateral)>M){let b=_.lateral>0?1:-1,x=Math.abs(_.lateral)-M;r.pos.x-=_.nx*b*x,r.pos.z-=_.nz*b*x,r.speed*=Math.pow(.75,t*4);let E=Math.atan2(_.tx,_.tz)-r.yaw;for(;E>Math.PI;)E-=Math.PI*2;for(;E<-Math.PI;)E+=Math.PI*2;r.yaw+=E*Math.min(1,t*3.5)}}else{let M=u.halfWidth-.95;if(Math.abs(u.lateral)>M){let b=u.lateral>0?1:-1,x=Math.abs(u.lateral)-M;r.pos.x-=u.normal.x*b*x,r.pos.z-=u.normal.z*b*x,r.speed*=Math.pow(.75,t*4);let E=Math.atan2(u.tangent.x,u.tangent.z)-r.yaw;for(;E>Math.PI;)E-=Math.PI*2;for(;E<-Math.PI;)E+=Math.PI*2;r.yaw+=E*Math.min(1,t*3.5)}}for(let M of e.boostPads){let b=r.pos.x-M.pos.x,x=r.pos.z-M.pos.z;b*b+x*x<M.radius*M.radius&&r.grounded&&r.boostPadTimer<.85&&(r.boostPadTimer=Je.boostPadDuration,r.speed=Math.max(r.speed,Je.baseMaxSpeed+Je.boostPadSpeedBonus*.8),r.mode==="speed"&&r.nitroSlots<2&&(r.nitroGauge=Math.min(100,r.nitroGauge+25)),l&&l("boostPad",r))}let v=r.lastS,S=u.s;S>=.2&&S<=.35&&(r.checkpointMask|=1),S>=.45&&S<=.6&&(r.checkpointMask|=2),S>=.7&&S<=.85&&(r.checkpointMask|=4),v>.85&&S<.15&&(r.checkpointMask&7)===7&&(r.checkpointMask=0,r.finished||(r.lap>=a?(r.finished=!0,r.finishTimeMs=o,r.lap=a,l&&l("finish",r)):(r.lap+=1,l&&l("lap",r)))),r.lastS=S,r.s=S,r.totalProgress=r.finished?a+10-r.finishTimeMs*1e-5:r.lap-1+S}function kc(r){for(let i=0;i<r.length;i++)for(let n=i+1;n<r.length;n++){let s=r[i],a=r[n],o=a.pos.x-s.pos.x,l=a.pos.z-s.pos.z,c=o*o+l*l;if(c>1e-4&&c<4.2025&&Math.abs(s.pos.y-a.pos.y)<1.8){let h=Math.sqrt(c),d=(2.05-h)*.5,p=o/h,m=l/h;s.pos.x-=p*d,s.pos.z-=m*d,a.pos.x+=p*d,a.pos.z+=m*d}}}var zo={banana:{id:"banana",icon:"\u{1F34C}",name:"\u9999\u8549\u76AE"},missile:{id:"missile",icon:"\u{1F680}",name:"\u8FFD\u8E64\u98DB\u5F48"},bubble:{id:"bubble",icon:"\u{1FAE7}",name:"\u6C34\u6CE1"},shield:{id:"shield",icon:"\u{1F6E1}\uFE0F",name:"\u8B77\u76FE"},nitro:{id:"nitro",icon:"\u26A1",name:"\u6C2E\u6C23\u52A0\u901F"}},wd=["banana","shield","nitro","bubble"],Ad=["missile","nitro","bubble","shield","banana"];function Rd(r,e){let t=r<=Math.ceil(e/2)?wd:Ad;return t[Math.floor(Math.random()*t.length)]}function Vc(){return{hazards:[],projectiles:[],nextId:1}}function Wc(r,e,t,i){for(let n of r.itemBoxes){if(!n.active){n.respawnTimer-=t,n.respawnTimer<=0&&(n.active=!0);continue}for(let s of e){if(s.mode!=="item"||s.finished)continue;let a=s.pos.x-n.pos.x,o=s.pos.z-n.pos.z,l=s.pos.y+.8-n.pos.y;if(a*a+o*o<4.2&&Math.abs(l)<2.4){if(n.active=!1,n.respawnTimer=4,s.itemSlots.length<2){let c=Rd(s.rank,e.length);s.itemSlots.push(c),i&&i("itemPickup",s,c)}break}}}}function Vs(r,e,t,i=0,n){if(e.mode!=="item"||e.itemSlots.length===0)return!1;let s=Math.min(i,e.itemSlots.length-1),a=e.itemSlots.splice(s,1)[0];if(!a)return!1;if(a==="nitro")return Zn(e),n&&n("nitro",e),!0;if(a==="shield")return e.shieldTimer=4,n&&n("shield",e),!0;if(a==="banana"){let o=-Math.sin(e.yaw)*2.6,l=-Math.cos(e.yaw)*2.6;return r.hazards.push({id:r.nextId++,type:"banana",ownerId:e.id,pos:new R(e.pos.x+o,e.pos.y+.35,e.pos.z+l),ttl:22,graceTimer:.4}),n&&n("itemUse",e,a),!0}if(a==="missile"){let o=[...t].filter(d=>d.id!==e.id&&!d.finished),l=o.find(d=>d.rank===e.rank-1)||o[0]||null,c=Math.sin(e.yaw)*2.2,h=Math.cos(e.yaw)*2.2;return r.projectiles.push({id:r.nextId++,type:"missile",ownerId:e.id,targetId:l?l.id:null,pos:new R(e.pos.x+c,e.pos.y+.85,e.pos.z+h),yaw:e.yaw,speed:72,ttl:4.5}),n&&n("itemUse",e,a),!0}if(a==="bubble"){let l=[...t].filter(c=>c.id!==e.id&&!c.finished).sort((c,h)=>c.rank-h.rank)[0];return l&&(l.shieldTimer>0?(l.shieldTimer=0,n&&n("shieldBlock",l)):l.invulnTimer<=0&&(l.bubbleTimer=1.75,l.invulnTimer=1,n&&n("bubbleHit",l,e))),n&&n("itemUse",e,a),!0}return!1}function Xc(r,e,t,i){for(let n=r.hazards.length-1;n>=0;n--){let s=r.hazards[n];if(s.ttl-=t,s.graceTimer>0&&(s.graceTimer-=t),s.ttl<=0){r.hazards.splice(n,1);continue}let a=!1;for(let o of e){if(o.id===s.ownerId&&s.graceTimer>0||o.finished)continue;let l=o.pos.x-s.pos.x,c=o.pos.z-s.pos.z;if(l*l+c*c<2.6&&Math.abs(o.pos.y-s.pos.y)<1.8){o.shieldTimer>0?(o.shieldTimer=0,i&&i("shieldBlock",o)):o.invulnTimer<=0&&(o.spinTimer=1.15,o.invulnTimer=1.2,i&&i("hit",o)),r.hazards.splice(n,1),a=!0;break}}}for(let n=r.projectiles.length-1;n>=0;n--){let s=r.projectiles[n];if(s.ttl-=t,s.ttl<=0){r.projectiles.splice(n,1);continue}let a=e.find(o=>o.id===s.targetId&&!o.finished);if(a){let o=a.pos.x-s.pos.x,l=a.pos.z-s.pos.z,h=Math.atan2(o,l)-s.yaw;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;s.yaw+=pt.clamp(h,-4.5*t,4.5*t),s.pos.y=pt.lerp(s.pos.y,a.pos.y+.85,Math.min(1,t*8))}s.pos.x+=Math.sin(s.yaw)*s.speed*t,s.pos.z+=Math.cos(s.yaw)*s.speed*t;for(let o of e){if(o.id===s.ownerId||o.finished)continue;let l=o.pos.x-s.pos.x,c=o.pos.z-s.pos.z;if(l*l+c*c<3.4&&Math.abs(o.pos.y-s.pos.y)<2.2){o.shieldTimer>0?(o.shieldTimer=0,i&&i("shieldBlock",o)):o.invulnTimer<=0&&(o.spinTimer=1.3,o.invulnTimer=1.4,i&&i("hit",o)),r.projectiles.splice(n,1);break}}}}var un=[{id:"ai_1",name:"\u9583\u96FB\u963F\u8C6A",kartId:"formula",color:16007006,accent:16707722,skill:.99,lane:-2.2},{id:"ai_2",name:"\u6F02\u79FB\u5C0F\u8FA3\u6912",kartId:"banana",color:16436245,accent:3718648,skill:.96,lane:2.2},{id:"ai_3",name:"\u706B\u5C71\u767C\u53D4",kartId:"buggy",color:16347926,accent:16638023,skill:.93,lane:-.8},{id:"ai_4",name:"\u6D77\u7063\u54AA\u54AA",kartId:"bathtub",color:16317180,accent:3718648,skill:.9,lane:1.5},{id:"ai_5",name:"\u6975\u901F\u963F\u54F2",kartId:"formula",color:6514417,accent:16498468,skill:1.01,lane:.5},{id:"ai_6",name:"\u73CA\u745A\u5C0F\u6A58",kartId:"buggy",color:1357990,accent:16638023,skill:.94,lane:-1.6},{id:"ai_7",name:"\u9713\u8679\u51F1\u8482",kartId:"banana",color:15485081,accent:6809849,skill:.97,lane:1.8},{id:"ai_8",name:"\u6D6A\u82B1\u963F\u5B8F",kartId:"bathtub",color:440020,accent:16707722,skill:.91,lane:-.3},{id:"ai_9",name:"\u6AFB\u82B1\u5C0F\u96E8",kartId:"formula",color:11032055,accent:16639626,skill:.95,lane:1}];function jc(r,e,t,i,n,s){if(!r.isAI||r.finished)return;let a=Math.round(14+r.speed*.22),o=(r.trackIdx+a)%e.sampleCount,l=e.samples[o],c=r._laneOffset||0,h=l.point.clone().addScaledVector(l.normal,c);if(t&&t.hazards.length>0)for(let y of t.hazards){let v=y.pos.x-r.pos.x,S=y.pos.z-r.pos.z;if(v*v+S*S<64){let b=Math.cos(r.yaw),x=-Math.sin(r.yaw),L=v*b+S*x;h.addScaledVector(l.normal,L>0?-3:3);break}}let d=h.x-r.pos.x,p=h.z-r.pos.z,f=Math.atan2(d,p)-r.yaw;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;let g=pt.clamp(-f*2.2,-1,1);r.steerInput=g;let u=(r.trackIdx+10)%e.sampleCount,_=Math.abs(e.samples[u].curvature);r.driftHeld=_>.14&&Math.abs(g)>.35&&r.speed>24,r.brakeHeld=!1,r.mode==="speed"&&r.nitroSlots>0&&r.nitroTimer<=0&&_<.08&&(r.nitroSlots-=1,Zn(r),s&&s("nitro",r)),r.mode==="item"&&r.itemSlots.length>0&&(r._aiItemCooldown=(r._aiItemCooldown||0)-n,r._aiItemCooldown<=0&&(r._aiItemCooldown=1.2+Math.random()*1.8,Vs(t,r,i,0,s)))}var qc=[{id:"formula",name:"\u70C8\u7130 F1 \u5EE0\u8ECA",icon:"\u{1F3CE}\uFE0F",tag:"\u78B3\u7E96\u5C3E\u7FFC \xB7 \u6975\u81F4\u6D41\u7DDA",price:0,color:14427686,accent:1976635},{id:"buggy",name:"\u6C99\u7058\u8D8A\u91CE\u5409\u666E",icon:"\u{1F699}",tag:"\u9632\u6EFE\u7C60 \xB7 \u8D8A\u91CE\u5927\u80CE",price:1500,color:14251782,accent:3359061},{id:"banana",name:"\u9EC3\u91D1\u9999\u8549\u8D85\u8DD1",icon:"\u{1F34C}",tag:"\u9AD8\u5149\u70E4\u6F06 \xB7 \u60E1\u641E\u92FC\u7BA1\u5E95\u76E4",price:3500,color:16436245,accent:7421714},{id:"bathtub",name:"\u7687\u5BB6\u6309\u6469\u6D74\u7F38\u8ECA",icon:"\u{1F6C1}",tag:"\u9676\u74F7\u91C9\u9762 \xB7 \u9285\u88FD\u84EE\u84EC\u982D",price:6800,color:16317180,accent:3718648}];function Lt(r){return qc.find(e=>e.id===r)||qc[0]}var Bi=new st({color:6583435,metalness:.82,roughness:.26}),Go=new st({color:1976635,metalness:.72,roughness:.35}),Ar=new st({color:15857145,metalness:.96,roughness:.1}),Pt=new st({color:1579035,metalness:.35,roughness:.42}),Cd=new st({color:1120295,metalness:.06,roughness:.88}),Yc=new st({color:2042167,metalness:.05,roughness:.82}),Pd=new st({color:14870768,metalness:.9,roughness:.18}),Ld=new xi({color:593174,metalness:.25,roughness:.06,clearcoat:1}),Ws=new st({color:988970,roughness:.78,metalness:.1}),Id=new st({color:16317180,roughness:.55}),Zc=new Ze({color:16707722}),Dd=new Ze({color:15680580}),Ud=new Ze({color:198418});function Kc(r,e,t,i=!1,n=1){let s=new it,a=new it;s.add(a);let o=r*.58,l=e*.5,c=[new he(o*.92,-l*.88),new he(r*.86,-l),new he(r,-l*.72),new he(r,l*.72),new he(r*.86,l),new he(o*.92,l*.88)],h=new rn(c,28);h.rotateZ(Math.PI/2);let d=new ce(h,Cd);a.add(d);let p=new si(r*.76,r*.03,8,28);p.rotateY(Math.PI/2);let m=new ce(p,Yc);if(m.position.x=n*(l*.86),a.add(m),i){let U=new Ne(e*.74,.055,.11);for(let G=0;G<12;G++){let P=G/12*Math.PI*2,H=new ce(U,Yc);H.position.set(0,Math.cos(P)*(r+.015),Math.sin(P)*(r+.015)),H.rotation.x=P,a.add(H)}}let f=new tt(o,o*.95,e*.74,22,1,!0);f.rotateZ(Math.PI/2),a.add(new ce(f,Go));let g=new si(o,.032,10,24);g.rotateY(Math.PI/2);let u=new ce(g,Ar);u.position.x=n*(l*.72),a.add(u);let _=n*(l*.56),y=new Ne(.038,o*1.72,.065);for(let U=0;U<5;U++){let G=new ce(y,Pd);G.position.x=_,G.rotation.x=U*Math.PI/5,a.add(G)}let v=new tt(o*.28,o*.32,.06,14);v.rotateZ(Math.PI/2);let S=new ce(v,Ar);S.position.x=n*(l*.62),a.add(S);let M=-n*(l*.36),b=new tt(o*.72,o*.72,.025,18);b.rotateZ(Math.PI/2);let x=new ce(b,Bi);x.position.x=M,a.add(x);let L=new st({color:t,metalness:.45,roughness:.32}),E=new ce(new Ne(.08,o*.44,o*.34),L);return E.position.set(M,o*.28,-o*.28),s.add(E),{pivot:s,tire:a}}function Nd(){let r=new it,e=new ce(new Ne(.56,.09,.48),Ws);e.position.set(0,.05,.02),r.add(e);let t=new ce(new Ne(.52,.54,.1),Ws);t.position.set(0,.3,-.22),t.rotation.x=-.2,r.add(t);let i=new ce(new Ne(.3,.18,.09),Ws);return i.position.set(0,.62,-.28),i.rotation.x=-.12,r.add(i),[-.26,.26].forEach(n=>{let s=new ce(new Ne(.08,.32,.36),Ws);s.position.set(n,.19,-.02),r.add(s)}),r}function Xs(r){let e=new it,t=new st({color:r,roughness:.52}),i=new xi({color:r,metalness:.28,roughness:.14,clearcoat:1,clearcoatRoughness:.06}),n=Nd();n.position.set(0,-.04,-.02),e.add(n);let s=new ce(new tt(.21,.24,.42,14),t);s.position.set(0,.24,0),s.rotation.x=.08,e.add(s),[-.23,.23].forEach((c,h)=>{let d=new ce(new St(.095,10,10),t);d.position.set(c,.39,.02),e.add(d);let p=new ce(new tt(.055,.048,.36,10),t);p.position.set(c*.85,.36,.2),p.rotation.x=Math.PI*.44,p.rotation.z=h===0?-.18:.18,e.add(p);let m=new ce(new St(.062,10,10),Id);m.position.set(c*.68,.34,.37),e.add(m)});let a=new ce(new St(.32,22,18),i);a.position.set(0,.66,.01),a.scale.set(.96,1.02,1.05),e.add(a);let o=new ce(new Ne(.28,.05,.14),Pt);o.position.set(0,.78,-.28),o.rotation.x=.25,e.add(o);let l=new ce(new St(.335,18,12,-Math.PI*.34,Math.PI*.68,Math.PI*.3,Math.PI*.28),Ld);return l.position.set(0,.66,.02),l.rotation.y=Math.PI*.5,e.add(l),e}function js(r=.82,e=.34){let t=new it,i=new ce(new tt(.032,.038,.44,10),Bi);i.position.set(0,r-.16,e+.14),i.rotation.x=-.62,t.add(i);let n=new ce(new si(.16,.028,10,20),Pt);n.position.set(0,r,e),n.rotation.x=-.45,t.add(n);let s=new ce(new tt(.055,.055,.04,12),Go);return s.position.set(0,r,e),s.rotation.x=Math.PI/2-.45,t.add(s),t}function Od(r,e,t=!1){let i=new ce(new Ne(.96,.09,2.04),Pt);i.position.y=.24,r.add(i);let n=new tt(.042,.042,1.68,10);n.rotateX(Math.PI/2),[-.54,.54].forEach(f=>{let g=new ce(n,Bi);g.position.set(f,.28,0),r.add(g)});let s=new tt(.028,.028,.62,8);s.rotateZ(Math.PI/2),[-1,1].forEach(f=>{[.82,-.82].forEach(g=>{let u=new ce(s,Go);u.position.set(f*.54,.34,g),r.add(u);let _=new ce(s,Bi);_.position.set(f*.54,.26,g),r.add(_)})});let a=new tt(.068,.078,.58,14);a.rotateX(Math.PI/2);let o=new Gt(.052,12);o.rotateY(Math.PI),[-.3,.3].forEach(f=>{let g=new ce(a,Ar);g.position.set(f,.4,-1.24),r.add(g);let u=new ce(o,Ud);u.position.set(f,.4,-1.535),r.add(u)});let l=t?.41:.34,c=t?.45:.37,h=t?.34:.28,d=t?.4:.34,p=[[-.86,l,.82,!0,l,h,-1],[.86,l,.82,!0,l,h,1],[-.9,c,-.82,!1,c,d,-1],[.9,c,-.82,!1,c,d,1]],m=[];return p.forEach(([f,g,u,_,y,v,S])=>{let{pivot:M,tire:b}=Kc(y,v,e,t,S);M.position.set(f,g,u),r.add(M),m.push({pivot:M,wMesh:b,isFront:_})}),m}function Rr(r,e=3718648){let t=Lt(r),i=new it,n=new ce(new Gt(1.48,24),new Ze({color:0,transparent:!0,opacity:.34,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.position.y=.04,i.add(n);let s=new it;i.add(s);let a=t.id==="buggy",o=Od(s,t.id==="formula"?15680580:t.color,a),l=new xi({color:t.id==="formula"&&e!==3718648?e:t.color,metalness:t.id==="formula"?.42:.16,roughness:.18,clearcoat:1,clearcoatRoughness:.06});if(t.id==="formula"){let g=new an;g.moveTo(-1.18,.28),g.lineTo(.85,.28),g.quadraticCurveTo(1.52,.3,1.72,.36),g.lineTo(1.66,.46),g.quadraticCurveTo(1.05,.58,.52,.62),g.lineTo(.15,.56),g.lineTo(-.35,.56),g.lineTo(-.55,.88),g.quadraticCurveTo(-.88,.86,-1.16,.56),g.closePath();let u=new jn(g,{depth:.68,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:3});u.center(),u.rotateY(-Math.PI/2);let _=new ce(u,l);_.position.set(0,.54,.14),s.add(_),[-.5,.5].forEach((L,E)=>{let U=new ce(new Ne(.28,.28,1.05),l);U.position.set(L,.44,-.08),s.add(U);let G=new ce(new Ne(.24,.22,.06),Pt);G.position.set(L,.44,.46),s.add(G);let P=new ce(new Ne(.025,.08,.92),Ar);P.position.set(L+(E===0?-.145:.145),.46,-.08),s.add(P)});let y=new ce(new Ne(1.76,.055,.34),Pt);y.position.set(0,.24,1.62),s.add(y);let v=new ce(new Ne(1.72,.04,.14),l);v.position.set(0,.29,1.52),v.rotation.x=.25,s.add(v),[-.88,.88].forEach(L=>{let E=new ce(new Ne(.045,.18,.38),Pt);E.position.set(L,.3,1.6),s.add(E)}),[-.24,.24].forEach(L=>{let E=new ce(new Ne(.06,.44,.24),Pt);E.position.set(L,.84,-1.06),s.add(E)});let S=new ce(new Ne(1.68,.065,.36),Pt);S.position.set(0,1.06,-1.08),s.add(S);let M=new ce(new Ne(1.68,.05,.18),l);M.position.set(0,1.13,-1.18),M.rotation.x=.35,s.add(M),[-.84,.84].forEach(L=>{let E=new ce(new Ne(.05,.28,.44),Pt);E.position.set(L,1.04,-1.1),s.add(E)});let b=new ce(new Ne(.14,.08,.04),Dd);b.position.set(0,.44,-1.18),s.add(b),s.add(js(.76,.38));let x=Xs(t.color);x.position.set(0,.46,-.14),s.add(x)}else if(t.id==="buggy"){let g=new an;g.moveTo(-1.05,.3),g.lineTo(1.12,.3),g.lineTo(1.18,.56),g.lineTo(.45,.72),g.lineTo(.12,.58),g.lineTo(-.48,.58),g.lineTo(-.72,.8),g.lineTo(-1.08,.74),g.closePath();let u=new jn(g,{depth:1.02,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2});u.center(),u.rotateY(-Math.PI/2);let _=new ce(u,l);_.position.set(0,.56,.04),s.add(_);let y=new ce(new Ne(.76,.22,.06),Pt);y.position.set(0,.54,1.24),s.add(y),[-.32,.32].forEach(L=>{let E=new ce(new tt(.11,.11,.07,14),Ar);E.rotation.x=Math.PI/2,E.position.set(L,.56,1.23),s.add(E);let U=new ce(new Gt(.085,14),Zc);U.position.set(L,.56,1.27),s.add(U)});let v=new ce(new ln(new zt([new R(-.56,.36,1.26),new R(-.44,.64,1.36),new R(.44,.64,1.36),new R(.56,.36,1.26)]),18,.042,10,!1),Bi);s.add(v),[-.48,.48].forEach(L=>{let E=new zt([new R(L,.66,.48),new R(L*.94,1.48,.14),new R(L*.94,1.5,-.34),new R(L,.72,-.96)]);s.add(new ce(new ln(E,22,.042,10,!1),Bi))});let S=new ce(new tt(.042,.042,.92,10),Bi);S.rotation.z=Math.PI/2,S.position.set(0,1.49,.04),s.add(S),[-.28,0,.28].forEach(L=>{let E=new ce(new tt(.1,.1,.13,14),Pt);E.rotation.x=Math.PI/2,E.position.set(L,1.59,.06),s.add(E);let U=new ce(new Gt(.085,14),Zc);U.position.set(L,1.59,.13),s.add(U)});let M=new ce(new Ne(.14,.14,.26),Bi);M.position.set(0,.74,-1.06),s.add(M);let b=Kc(.34,.22,t.accent,!0,1);b.pivot.rotation.y=Math.PI/2,b.pivot.rotation.x=.18,b.pivot.position.set(0,.86,-1.24),s.add(b.pivot),s.add(js(.84,.36));let x=Xs(15357964);x.position.set(0,.56,-.1),s.add(x)}else if(t.id==="banana"){let g=(G,P,H,j,re=1.18,me=.84)=>{let ne=G.computeFrenetFrames(P,!1),Y=[],Q=[],X=[],se=new R,ve=new R,C=new R,A=new R;for(let $=0;$<=P;$++){let ie=$/P;G.getPointAt(ie,se),ve.copy(ne.normals[$]),C.copy(ne.binormals[$]);let w=Math.max(.001,j(ie));for(let le=0;le<=H;le++){let Z=le/H*Math.PI*2,K=Math.cos(Z),ue=Math.sin(Z);A.copy(se).addScaledVector(ve,K*w*me).addScaledVector(C,ue*w*re),Y.push(A.x,A.y,A.z),Q.push(le/H,ie)}}let W=H+1;for(let $=0;$<P;$++)for(let ie=0;ie<H;ie++){let w=$*W+ie,le=($+1)*W+ie,Z=($+1)*W+(ie+1),K=$*W+(ie+1);X.push(w,le,K,le,Z,K)}let ae=Y.length/3,O=G.getPointAt(0);Y.push(O.x,O.y,O.z),Q.push(.5,0);for(let $=0;$<H;$++)X.push(ae,$+1,$);let ee=Y.length/3,F=G.getPointAt(1);Y.push(F.x,F.y,F.z),Q.push(.5,1);let k=P*W;for(let $=0;$<H;$++)X.push(ee,k+$,k+$+1);let q=new Ye;return q.setAttribute("position",new De(Y,3)),q.setAttribute("uv",new De(Q,2)),q.setIndex(X),q.computeVertexNormals(),q},u=new ce(new Ne(.84,.24,1.18),Pt);u.position.set(0,.42,-.02),s.add(u);let _=new zt([new R(0,.42,.42),new R(0,.46,.96),new R(0,.56,1.38),new R(0,.68,1.62)]),y=g(_,22,20,G=>.38*(1-.84*Math.pow(G,1.4)));s.add(new ce(y,l));let v=new zt([new R(0,.44,-.46),new R(0,.56,-.92),new R(0,.78,-1.26),new R(0,1.04,-1.44)]),S=g(v,22,20,G=>.36*(1-.72*Math.pow(G,1.35)));s.add(new ce(S,l)),[-.46,.46].forEach((G,P)=>{let H=new ce(new Ne(.14,.2,1.22),l);H.position.set(G,.42,-.02),H.rotation.z=P===0?.22:-.22,s.add(H)});let M=new st({color:4528643,roughness:.68}),b=new ce(new St(.085,14,12),M);b.scale.set(1,.9,1.5),b.position.set(0,.69,1.63),b.rotation.x=-.35,s.add(b);let x=new zt([new R(0,1.02,-1.43),new R(0,1.18,-1.52),new R(0,1.3,-1.56)]),L=g(x,10,12,G=>.11*(1-.35*G),1,1);s.add(new ce(L,M)),[-.44,.44].forEach(G=>{let P=new ce(new Ne(.055,.68,.14),Pt);P.position.set(G,.82,-1.08),s.add(P)});let E=new ce(new Ne(1.54,.075,.32),Pt);E.position.set(0,1.16,-1.1),s.add(E),s.add(js(.8,.36));let U=Xs(16436245);U.position.set(0,.48,-.08),s.add(U)}else{let g=new xi({color:16777215,roughness:.07,metalness:.04,clearcoat:1,clearcoatRoughness:.04}),u=new st({color:16498468,metalness:.92,roughness:.16}),_=new xi({color:3718648,roughness:.1,clearcoat:1,transparent:!0,opacity:.72}),y=new xi({color:15792639,roughness:.18,clearcoat:.85,transparent:!0,opacity:.94}),v=[new he(0,.32),new he(.5,.33),new he(.6,.56),new he(.66,.88),new he(.73,.94),new he(.7,.98),new he(.6,.95),new he(.56,.86),new he(.47,.48),new he(0,.46)],S=new rn(v,32),M=new ce(S,g);M.scale.set(1,1,1.48),M.position.set(0,0,.02),s.add(M);let b=new si(.64,.024,10,32);b.rotateX(Math.PI/2);let x=new ce(b,u);x.scale.set(1,1.48,1),x.position.set(0,.74,.02),s.add(x);let L=new Gt(.54,28);L.rotateX(-Math.PI/2);let E=new ce(L,_);E.scale.set(1,1,1.44),E.position.set(0,.78,.02),s.add(E);let U=new St(.13,12,10);[[-.24,.84,.48,1.1],[.26,.85,.42,.95],[0,.86,.56,1.2],[-.28,.84,-.36,1],[.28,.85,-.34,.9],[-.14,.88,.34,.75],[.16,.87,-.44,.8]].forEach(([X,se,ve,C])=>{let A=new ce(U,y);A.position.set(X,se,ve),A.scale.setScalar(C),s.add(A)});let G=new zt([new R(0,.95,.96),new R(0,1.34,.96),new R(0,1.42,.76),new R(0,1.3,.66)]);s.add(new ce(new ln(G,18,.036,10,!1),u));let P=new ce(new Jt(.13,.16,16),u);P.rotation.x=-Math.PI*.25,P.position.set(0,1.25,.63),s.add(P);let H=new st({color:16436245,roughness:.35}),j=new st({color:16347926,roughness:.4}),re=new it,me=new ce(new St(.095,12,10),H);me.scale.set(.95,.82,1.2),re.add(me);let ne=new ce(new St(.068,12,10),H);ne.position.set(0,.095,.05),re.add(ne);let Y=new ce(new Jt(.03,.06,8),j);Y.rotation.x=Math.PI/2,Y.position.set(0,.09,.12),re.add(Y),re.position.set(.38,1.03,.72),re.rotation.y=-.35,s.add(re),s.add(js(.86,.34));let Q=Xs(3718648);Q.position.set(0,.54,-.1),s.add(Q)}let c=new Jt(.18,.92,12);c.rotateX(-Math.PI/2);let h=new Ze({color:3718648}),d=new ce(c,h);d.position.set(-.3,.4,-1.96),d.visible=!1,s.add(d);let p=new ce(c,h);p.position.set(.3,.4,-1.96),p.visible=!1,s.add(p);let m=new ce(new St(1.78,18,14),new Ze({color:2282478,transparent:!0,opacity:.32,wireframe:!0}));m.position.y=.88,m.visible=!1,i.add(m);let f=new ce(new St(1.88,18,14),new Ze({color:6333946,transparent:!0,opacity:.45}));return f.position.y=1,f.visible=!1,i.add(f),{root:i,bodyGroup:s,wheels:o,flameL:d,flameR:p,flameMat:h,shieldMesh:m,bubbleMesh:f}}var qs=class{constructor(e){this.canvas=e;let t=navigator.maxTouchPoints>0||window.innerWidth<=960;this.renderer=new Ni({canvas:e,antialias:!0,powerPreference:t?"default":"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t?1.5:2)),this.renderer.outputColorSpace=rt,this.scene=new nn,this.camera=new gt(62,16/9,.5,820),this.worldGroup=new it,this.scene.add(this.worldGroup),this.kartMeshes=new Map,this.itemBoxMeshes=[],this.hazardMeshes=new Map,this.projectileMeshes=new Map,this.sparkPool=[],this.skidPool=[],this.skidCursor=0,this.camPos=new R(0,6,12),this.camLook=new R(0,1,0),this.currentFov=62,this._setupLights(),this._initSparkPool(),this._initSkidPool(),this.resize()}_setupLights(){this.hemiLight=new Bs(16777215,3359061,1.25),this.scene.add(this.hemiLight),this.dirLight=new ai(16776171,1.45),this.dirLight.position.set(60,110,45),this.scene.add(this.dirLight),this.rimLight=new ai(9684477,.55),this.rimLight.position.set(-50,40,-60),this.scene.add(this.rimLight)}_initSparkPool(){let e=new St(.16,6,6);for(let t=0;t<40;t++){let i=new Ze({color:16498468,transparent:!0,opacity:.9}),n=new ce(e,i);n.visible=!1,this.scene.add(n),this.sparkPool.push({mesh:n,life:0,vx:0,vy:0,vz:0})}}_initSkidPool(){let e=new ri(.28,1.15);e.rotateX(-Math.PI/2);let t=new Ze({color:593174,transparent:!0,opacity:.48,depthWrite:!1});for(let i=0;i<180;i++){let n=new ce(e,t);n.visible=!1,this.scene.add(n),this.skidPool.push({mesh:n,life:0})}}spawnSkidPair(e){let t=e.yaw+(e.slipAngle||0),i=Math.sin(t),n=Math.cos(t),s=Math.cos(t),a=-Math.sin(t),o=e.moveYaw!==void 0?e.moveYaw:e.yaw;for(let l of[-.72,.72]){let c=this.skidPool[this.skidCursor];this.skidCursor=(this.skidCursor+1)%this.skidPool.length,c.mesh.position.set(e.pos.x-i*.95+s*l,e.pos.y+.045,e.pos.z-n*.95+a*l),c.mesh.rotation.y=o,c.mesh.visible=!0,c.life=2.6}}spawnSpark(e,t){for(let i of this.sparkPool)if(i.life<=0){i.life=.28,i.mesh.position.copy(e),i.mesh.material.color.setHex(t),i.mesh.visible=!0,i.vx=(Math.random()-.5)*6,i.vy=2+Math.random()*4,i.vz=(Math.random()-.5)*6;break}}resize(){let e=this.canvas.clientWidth||window.innerWidth||800,t=this.canvas.clientHeight||window.innerHeight||450;this.renderer.setSize(e,t,!1),this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix()}clearWorld(){for(;this.worldGroup.children.length>0;){let e=this.worldGroup.children[0];this.worldGroup.remove(e)}this.kartMeshes.clear(),this.itemBoxMeshes=[],this.hazardMeshes.forEach(e=>this.scene.remove(e)),this.hazardMeshes.clear(),this.projectileMeshes.forEach(e=>this.scene.remove(e)),this.projectileMeshes.clear()}buildTrackScene(e,t){this.clearWorld();let i=e.cfg;this.scene.background=new Ue(i.skyColor),this.scene.fog=new As(i.fogColor,i.fogNear,i.fogFar+80);let n=(e.bounds.minX+e.bounds.maxX)*.5,s=(e.bounds.minZ+e.bounds.maxZ)*.5,a=Math.max(220,Math.max(e.bounds.spanX,e.bounds.spanZ)*.65),{seaTex:o,groundTex:l}=this._createEnvTextures(i),c=new ri(1100,1100),h=new Ze({map:o,color:16777215}),d=new ce(c,h);d.rotation.x=-Math.PI/2,d.position.set(n,-1.6,s),this.worldGroup.add(d);let p=new Gt(a,48),m=new ct({map:l,color:16777215}),f=new ce(p,m);if(f.rotation.x=-Math.PI/2,f.position.set(n,-.35,s),this.worldGroup.add(f),this._createHorizonBackdrop(i,n,s,Math.max(360,a+115)),this._buildRoadRibbon(e),this._buildElevatedSupports(e),(e.shortcuts||i.shortcuts||[]).forEach(u=>this._buildShortcutBridge(e,u)),this._buildStartGantry(e),e.boostPads.forEach(u=>{let _=new ri(5.2,6.5),y=new Ze({color:2282478,side:Mi}),v=new ce(_,y);v.position.copy(u.pos),v.position.y+=.07,v.rotation.x=-Math.PI/2,v.rotation.z=-Math.atan2(u.tangent.x,u.tangent.z),this.worldGroup.add(v)}),t==="item"){let u=new Ne(1.45,1.45,1.45);e.itemBoxes.forEach(_=>{let y=new Os({color:16498468,emissive:16096779,emissiveIntensity:.5,transparent:!0,opacity:.92}),v=new ce(u,y);v.position.copy(_.pos),this.worldGroup.add(v),this.itemBoxMeshes.push({data:_,mesh:v})})}this._buildScenery(e)}_buildShortcutBridge(e,t){let i=e.cfg.id,n=t.start.distanceTo(t.end);if(n<1)return;let s=t.start.clone().add(t.end).multiplyScalar(.5),a=Math.atan2(t.end.x-t.start.x,t.end.z-t.start.z),o=i==="coral"?{deck:11817737,rail:3718648,post:16707722,strip:2282478}:i==="volcano"?{deck:2696484,rail:16347926,post:4472892,strip:16498468}:i==="sakura"?{deck:5722958,rail:16020150,post:16707722,strip:16361684}:{deck:988970,rail:2282478,post:15235577,strip:15235577},l=new it;l.position.copy(s),l.rotation.y=a;let c=new Ne(t.width,.42,n),h=new ct({color:o.deck}),d=new ce(c,h);d.position.y=-.18,l.add(d);let p=new Ne(.26,.42,n),m=new Ze({color:o.rail});for(let S of[-1,1]){let M=new ce(p,m);M.position.set(S*(t.width*.5-.14),.18,0),l.add(M)}let f=Math.max(2,Math.floor(n/14)),g=new ri(t.width*.48,3.2),u=new Ze({color:o.strip,side:Mi});for(let S=0;S<f;S++){let M=-n*.38+S/Math.max(1,f-1)*(n*.76),b=new ce(g,u);b.rotation.x=-Math.PI/2,b.position.set(0,.05,M),l.add(b)}let _=Math.max(2,Math.floor(n/20)),y=new Ne(t.width*.72,.7,1.1),v=new ct({color:o.post});for(let S=0;S<_;S++){let M=-n*.36+S/Math.max(1,_-1)*(n*.72),b=new ce(y,v);b.position.set(0,-.52,M),l.add(b)}this.worldGroup.add(l)}_buildRoadRibbon(e){let t=e.samples,i=t.length,n=e.cfg,s=[],a=[],o=[],l=[],c=[],h=new Ue(n.shoulderColorA),d=new Ue(n.shoulderColorB);for(let u=0;u<=i;u++){let _=t[u%i],y=_.halfWidth,v=y+1.1,S=_.point.clone().addScaledVector(_.normal,-y),M=_.point.clone().addScaledVector(_.normal,y);s.push(S.x,S.y+.02,S.z),s.push(M.x,M.y+.02,M.z);let b=_.point.clone().addScaledVector(_.normal,-v),x=_.point.clone().addScaledVector(_.normal,v);o.push(b.x,b.y-.02,b.z),o.push(x.x,x.y-.02,x.z);let L=Math.floor(u/4)%2===0?h:d;if(l.push(L.r,L.g,L.b,L.r,L.g,L.b),u<i){let E=u*2;a.push(E,E+1,E+2,E+1,E+3,E+2),c.push(E,E+1,E+2,E+1,E+3,E+2)}}let p=new Ye;p.setAttribute("position",new De(s,3)),p.setIndex(a),p.computeVertexNormals();let m=new ct({color:n.roadColor,side:Mi});this.worldGroup.add(new ce(p,m));let f=new Ye;f.setAttribute("position",new De(o,3)),f.setAttribute("color",new De(l,3)),f.setIndex(c),f.computeVertexNormals();let g=new ct({vertexColors:!0,side:Mi});this.worldGroup.add(new ce(f,g))}_buildElevatedSupports(e){let t=e.samples,i=t.length,n=e.cfg,s=[],a=[],o=[],l=[],c=[],h=[],d=(f,g,u,_,y,v)=>{let S=f.length/3;f.push(u.x,u.y,u.z,_.x,_.y,_.z,y.x,y.y,y.z,v.x,v.y,v.z),g.push(S,S+1,S+2,S+1,S+3,S+2)};for(let f=0;f<i;f++){let g=t[f],u=t[(f+1)%i],_=Math.max(g.point.y,u.point.y);if(_<=.22)continue;let y=g.halfWidth+1.1,v=u.halfWidth+1.1,S=g.point.clone().addScaledVector(g.normal,-y);S.y-=.02;let M=g.point.clone().addScaledVector(g.normal,y);M.y-=.02;let b=u.point.clone().addScaledVector(u.normal,-v);b.y-=.02;let x=u.point.clone().addScaledVector(u.normal,v);if(x.y-=.02,_<2.4){let L=y+Math.max(1.8,g.point.y*1.35),E=v+Math.max(1.8,u.point.y*1.35),U=g.point.clone().addScaledVector(g.normal,-L);U.y=-.45;let G=g.point.clone().addScaledVector(g.normal,L);G.y=-.45;let P=u.point.clone().addScaledVector(u.normal,-E);P.y=-.45;let H=u.point.clone().addScaledVector(u.normal,E);H.y=-.45,d(s,a,S,U,b,P),d(s,a,G,M,H,x)}else{let E=S.clone();E.y-=.9;let U=M.clone();U.y-=.9;let G=b.clone();G.y-=.9;let P=x.clone();P.y-=.9,d(o,l,S,E,b,G),d(o,l,U,M,P,x),d(o,l,E,U,G,P);let H=S.clone();H.y+=.45;let j=M.clone();j.y+=.45;let re=b.clone();re.y+=.45;let me=x.clone();me.y+=.45,d(c,h,H,S,re,b),d(c,h,M,j,x,me)}}if(s.length>0){let f=new Ye;f.setAttribute("position",new De(s,3)),f.setIndex(a),f.computeVertexNormals();let g=new ct({color:n.groundColor,side:Mi});this.worldGroup.add(new ce(f,g))}if(o.length>0){let f=new Ye;f.setAttribute("position",new De(o,3)),f.setIndex(l),f.computeVertexNormals();let g=new ct({color:n.id==="neon"?1976635:n.id==="volcano"?4472892:9741240,side:Mi});this.worldGroup.add(new ce(f,g))}if(c.length>0){let f=new Ye;f.setAttribute("position",new De(c,3)),f.setIndex(h),f.computeVertexNormals();let g=new ct({color:n.shoulderColorA,side:Mi});this.worldGroup.add(new ce(f,g))}let p=new ct({color:n.id==="neon"?3359061:n.id==="volcano"?2696484:13358561}),m=new ct({color:4674921});for(let f=0;f<i;f+=24){let g=t[f];if(g.point.y<2.4)continue;let u=!1;for(let G=0;G<i;G+=4){if(Math.min(Math.abs(f-G),i-Math.abs(f-G))<40)continue;let P=t[G];if(P.point.y>=g.point.y-1.5)continue;let H=g.point.x-P.point.x,j=g.point.z-P.point.z;if(H*H+j*j<(P.halfWidth+4)**2){u=!0;break}}if(u)continue;let _=Math.atan2(g.tangent.x,g.tangent.z),y=new it;y.position.set(g.point.x,0,g.point.z),y.rotation.y=_;let v=g.point.y-.9,S=new Ne(g.halfWidth*1.5,.7,1.8),M=new ce(S,p);M.position.y=v-.35,y.add(M);let b=Math.max(1,v-.35+.5),x=new Ne(1.9,b,1.6),L=new ce(x,p);L.position.y=-.5+b*.5,y.add(L);let E=new Ne(3.1,.7,2.8),U=new ce(E,m);U.position.y=-.25,y.add(U),this.worldGroup.add(y)}}_buildStartGantry(e){let t=e.samples[0],i=Math.atan2(t.tangent.x,t.tangent.z),n=new it;n.position.copy(t.point),n.rotation.y=i;let s=t.halfWidth+.8,a=new Ne(.9,6.2,.9),o=new ct({color:16317180}),l=new ce(a,o);l.position.set(-s,3.1,0),n.add(l);let c=new ce(a,o);c.position.set(s,3.1,0),n.add(c);let h=new Ne(s*2+1.2,1.4,.7),d=new ct({color:15680580}),p=new ce(h,d);p.position.set(0,6,0),n.add(p);let m=new ri(t.halfWidth*1.9,2.2),f=new Ze({color:16317180,side:Mi}),g=new ce(m,f);g.rotation.x=-Math.PI/2,g.position.y=.05,n.add(g),this.worldGroup.add(n)}_createEnvTextures(e){let t=e.id,i=(l,c,h)=>{let d=document.createElement("canvas");d.width=l,d.height=l;let p=d.getContext("2d");c(p,l);let m=new _r(d);return m.wrapS=Hn,m.wrapT=Hn,m.repeat.set(h,h),m.colorSpace=rt,m},n=`#${e.waterColor.toString(16).padStart(6,"0")}`,s=`#${e.groundColor.toString(16).padStart(6,"0")}`,a=i(256,(l,c)=>{if(l.fillStyle=n,l.fillRect(0,0,c,c),t==="neon"){l.strokeStyle="rgba(34, 211, 238, 0.28)",l.lineWidth=2;for(let h=0;h<c;h+=32)l.beginPath(),l.moveTo(h,0),l.lineTo(h,c),l.stroke(),l.beginPath(),l.moveTo(0,h),l.lineTo(c,h),l.stroke()}else if(t==="volcano")for(let h=0;h<28;h++)l.fillStyle=h%2===0?"rgba(251, 191, 36, 0.28)":"rgba(124, 45, 18, 0.35)",l.beginPath(),l.ellipse(h*53%c,h*97%c,26,9,h%5*.4,0,Math.PI*2),l.fill();else{l.strokeStyle="rgba(255, 255, 255, 0.22)",l.lineWidth=2.5;for(let h=16;h<c;h+=32){l.beginPath();for(let d=0;d<=c;d+=16){let p=h+Math.sin(d/c*Math.PI*4+h)*4;d===0?l.moveTo(d,p):l.lineTo(d,p)}l.stroke()}}},22),o=i(256,(l,c)=>{if(l.fillStyle=s,l.fillRect(0,0,c,c),t==="coral")for(let h=0;h<90;h++)l.fillStyle=h%3===0?"rgba(245, 158, 11, 0.16)":"rgba(255, 255, 255, 0.18)",l.fillRect(h*37%c,h*73%c,14,4);else if(t==="sakura")for(let h=0;h<80;h++)l.fillStyle=h%4===0?"rgba(244, 114, 182, 0.35)":"rgba(34, 197, 94, 0.18)",l.beginPath(),l.arc(h*41%c,h*67%c,h%4===0?3.2:8,0,Math.PI*2),l.fill();else if(t==="volcano")for(let h=0;h<70;h++)l.fillStyle=h%5===0?"rgba(249, 115, 22, 0.2)":"rgba(0, 0, 0, 0.22)",l.beginPath(),l.arc(h*59%c,h*83%c,6+h%5*2,0,Math.PI*2),l.fill();else{l.strokeStyle="rgba(139, 92, 246, 0.22)",l.lineWidth=1.5;for(let h=0;h<c;h+=32)l.beginPath(),l.moveTo(h,0),l.lineTo(h,c),l.stroke(),l.beginPath(),l.moveTo(0,h),l.lineTo(c,h),l.stroke()}},16);return{seaTex:a,groundTex:o}}_createHorizonBackdrop(e,t,i,n){let s=e.id,a=1536,o=384,l=document.createElement("canvas");l.width=a,l.height=o;let c=l.getContext("2d"),h=`#${e.skyColor.toString(16).padStart(6,"0")}`,d=`#${e.fogColor.toString(16).padStart(6,"0")}`,p=c.createLinearGradient(0,0,0,o);if(p.addColorStop(0,h),p.addColorStop(.68,d),p.addColorStop(1,d),c.fillStyle=p,c.fillRect(0,0,a,o),s==="coral"){c.fillStyle="rgba(255, 255, 255, 0.65)";for(let _=0;_<16;_++){let y=(_*110+30)%a,v=75+_%3*35;c.beginPath(),c.ellipse(y,v,52,16,0,0,Math.PI*2),c.ellipse(y+26,v-8,34,14,0,0,Math.PI*2),c.fill()}c.fillStyle="rgba(14, 116, 144, 0.45)";for(let _=0;_<8;_++){let y=_*195;c.beginPath(),c.moveTo(y,o),c.quadraticCurveTo(y+90,o-95-_%3*28,y+195,o),c.fill()}c.fillStyle="rgba(248, 250, 252, 0.85)",c.fillRect(380,o-135,16,60),c.fillStyle="#ef4444",c.fillRect(380,o-120,16,12)}else if(s==="volcano"){c.fillStyle="rgba(28, 25, 23, 0.85)";for(let _=0;_<12;_++){let y=_*132,v=110+_%4*38;c.beginPath(),c.moveTo(y-20,o),c.lineTo(y+65,o-v),c.lineTo(y+150,o),c.fill(),_%3===0&&(c.fillStyle="rgba(249, 115, 22, 0.6)",c.beginPath(),c.arc(y+65,o-v+6,14,0,Math.PI*2),c.fill(),c.fillStyle="rgba(28, 25, 23, 0.85)")}}else if(s==="sakura"){c.fillStyle="rgba(244, 114, 182, 0.25)";for(let _=0;_<10;_++){let y=_*160;c.beginPath(),c.moveTo(y,o),c.quadraticCurveTo(y+80,o-90-_%2*30,y+165,o),c.fill()}c.fillStyle="rgba(100, 116, 139, 0.52)",c.beginPath(),c.moveTo(560,o),c.lineTo(720,o-185),c.lineTo(790,o-185),c.lineTo(950,o),c.fill(),c.fillStyle="rgba(255, 255, 255, 0.82)",c.beginPath(),c.moveTo(682,o-140),c.lineTo(720,o-185),c.lineTo(790,o-185),c.lineTo(828,o-140),c.fill()}else for(let _=0;_<42;_++){let y=_*37,v=70+_*53%150;c.fillStyle="#090d1a",c.fillRect(y,o-v,32,v),c.fillStyle=_%2===0?"rgba(34, 211, 238, 0.65)":"rgba(232, 121, 249, 0.65)",c.fillRect(y+4,o-v+8,24,3);for(let S=o-v+18;S<o-12;S+=14)(S+_)%3===0&&(c.fillStyle="rgba(224, 242, 254, 0.35)",c.fillRect(y+6,S,7,6),c.fillRect(y+19,S,7,6))}let m=new _r(l);m.colorSpace=rt;let f=new tt(n,n,155,48,1,!0),g=new Ze({map:m,side:bt,fog:!1}),u=new ce(f,g);u.position.set(t,56,i),this.worldGroup.add(u)}_buildScenery(e){let t=e.cfg.id,i=t==="coral",n=t==="sakura",s=t==="neon",a=[];for(let c=0;c<e.sampleCount;c+=10){let h=e.samples[c],d=c%20===0?1:-1,p=h.halfWidth+5.2+c%6,m=h.point.clone().addScaledVector(h.normal,d*p),f=e.projectPoint(m.x,m.z);Math.abs(f.lateral)<f.halfWidth+3.5||a.push({x:m.x,z:m.z,side:d,i:c})}if(a.length===0)return;let o=new _t,l=(c,h,d,p)=>{if(d.length===0)return;let m=new Cs(c,h,d.length);d.forEach((f,g)=>{p(o,f,g),o.updateMatrix(),m.setMatrixAt(g,o.matrix)}),m.instanceMatrix.needsUpdate=!0,this.worldGroup.add(m)};if(i||n){let c=new tt(.28,.45,5.2,6),h=new ct({color:n?6044193:9584654});l(c,h,a,(m,f)=>{m.position.set(f.x,2.2,f.z),m.rotation.set(0,0,f.side*.1),m.scale.set(1,1,1)});let d=i?new Jt(2.7,1.7,6):new Xn(2.4,0),p=new ct({color:i?1483594:16020150});l(d,p,a,(m,f)=>{m.position.set(f.x+f.side*-.25,5,f.z),m.rotation.set(0,f.i*.4,0),m.scale.set(i?1:1.25,i?1:.85,i?1:1.25)})}else if(s){let c=new Ne(3.4,12,3.4),h=new ct({color:1976635});l(c,h,a,(f,g)=>{let u=.75+g.i%4*.45;f.position.set(g.x,5.2*u-.5,g.z),f.rotation.set(0,0,0),f.scale.set(1,u,1)});let d=new Ne(3.55,.45,3.55),p=a.filter((f,g)=>g%2===0),m=a.filter((f,g)=>g%2===1);l(d,new Ze({color:2282478}),p,(f,g)=>{let u=.75+g.i%4*.45;f.position.set(g.x,9.2*u,g.z),f.rotation.set(0,0,0),f.scale.set(1,1,1)}),l(d,new Ze({color:15235577}),m,(f,g)=>{let u=.75+g.i%4*.45;f.position.set(g.x,9.2*u,g.z),f.rotation.set(0,0,0),f.scale.set(1,1,1)})}else{let c=new Xn(2.8,0),h=new ct({color:1841431});l(c,h,a,(m,f)=>{let g=1.9+f.i%3*.65;m.position.set(f.x,1.3,f.z),m.rotation.set(0,f.i*.3,0),m.scale.set(1.1,g,1.1)});let d=a.filter((m,f)=>f%3===0),p=new Gt(4,10);p.rotateX(-Math.PI/2),l(p,new Ze({color:16347926}),d,(m,f)=>{m.position.set(f.x+f.side*4.2,-.25,f.z),m.rotation.set(0,0,0),m.scale.set(1,1,1)})}}_createKartMesh(e){let t=Rr(e.kartId||"formula",e.color);return this.worldGroup.add(t.root),t}syncAndRender(e,t,i,n,s){for(let a of e){let o=this.kartMeshes.get(a.id);o||(o=this._createKartMesh(a),this.kartMeshes.set(a.id,o)),o.root.position.copy(a.pos),o.root.rotation.y=a.yaw,o.bodyGroup.rotation.y=a.slipAngle,o.bodyGroup.rotation.z=a.isDrifting?a.driftDir*-.09:a.steerInput*-.05;for(let c of o.wheels)c.isFront&&(c.pivot.rotation.y=-a.wheelSteer),c.wMesh.rotation.x=a.wheelSpin;let l=a.nitroTimer>0||a.miniTurboTimer>0||a.boostPadTimer>0;if(o.flameL.visible=l,o.flameR.visible=l,l){let c=.85+Math.sin(s*36)*.25;o.flameMat.color.setHex(a.nitroTimer>0?3718648:16347926),o.flameL.scale.set(1,1,c),o.flameR.scale.set(1,1,c)}if(a.isDrifting&&a.grounded&&(Math.random()<.72&&this.spawnSkidPair(a),Math.random()<.7)){let c=a.driftCharge>.7?3718648:a.driftCharge>.3?16347926:16707722,h=new R(-Math.sin(a.yaw)*1.1,.25,-Math.cos(a.yaw)*1.1);this.spawnSpark(a.pos.clone().add(h),c)}o.shieldMesh.visible=a.shieldTimer>0,a.shieldTimer>0&&(o.shieldMesh.rotation.y+=n*2.2),o.bubbleMesh.visible=a.bubbleTimer>0,a.bubbleTimer>0?o.bodyGroup.position.y=Math.sin(s*8)*.22+.35:o.bodyGroup.position.y=0}for(let a of this.itemBoxMeshes)a.mesh.visible=a.data.active,a.data.active&&(a.mesh.rotation.y+=n*2.2,a.mesh.rotation.x+=n*1.1,a.mesh.position.y=a.data.pos.y+Math.sin(s*3.5+a.data.s*10)*.2);for(let a of this.sparkPool)a.life>0&&(a.life-=n,a.mesh.position.x+=a.vx*n,a.mesh.position.y+=a.vy*n,a.mesh.position.z+=a.vz*n,a.vy-=14*n,a.life<=0&&(a.mesh.visible=!1));for(let a of this.skidPool)a.life>0&&(a.life-=n,a.life<=0&&(a.mesh.visible=!1));if(this._syncDynamicEntities(i),t){let a=t.moveYaw!==void 0?t.moveYaw:t.yaw,o=t.yaw-a;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;let l=a+o*.32,c=Math.sin(l),h=Math.cos(l),d=7.4,p=3.6,m=new R(t.pos.x-c*d,t.pos.y+p,t.pos.z-h*d),f=new R(t.pos.x+c*6,t.pos.y+1.2,t.pos.z+h*6);this.camPos.lerp(m,Math.min(1,n*10)),this.camLook.lerp(f,Math.min(1,n*14)),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLook);let g=t.nitroTimer>0?74:t.miniTurboTimer>0||t.boostPadTimer>0?68:62;this.currentFov=pt.lerp(this.currentFov,g,Math.min(1,n*8)),Math.abs(this.camera.fov-this.currentFov)>.05&&(this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix())}this.renderer.render(this.scene,this.camera)}_syncDynamicEntities(e){if(!e)return;let t=new Set(e.hazards.map(n=>n.id));for(let[n,s]of this.hazardMeshes.entries())t.has(n)||(this.scene.remove(s),this.hazardMeshes.delete(n));for(let n of e.hazards)if(!this.hazardMeshes.has(n.id)){let s=new ce(new Jt(.55,.9,8),new ct({color:16436245}));s.position.copy(n.pos),this.scene.add(s),this.hazardMeshes.set(n.id,s)}let i=new Set(e.projectiles.map(n=>n.id));for(let[n,s]of this.projectileMeshes.entries())i.has(n)||(this.scene.remove(s),this.projectileMeshes.delete(n));for(let n of e.projectiles){let s=this.projectileMeshes.get(n.id);if(!s){let a=new Jt(.45,1.4,8);a.rotateX(Math.PI/2),s=new ce(a,new Ze({color:15680580})),this.scene.add(s),this.projectileMeshes.set(n.id,s)}s.position.copy(n.pos),s.rotation.y=n.yaw}}};var Bd="https://playground-e67f0-default-rtdb.asia-southeast1.firebasedatabase.app";function Fd(){let r=[window.TOWER_RTDB_URL,window.firebaseConfig&&window.firebaseConfig.databaseURL,(()=>{try{return localStorage.getItem("tower_rtdb_url")||""}catch{return""}})(),Bd];for(let e of r)if(typeof e=="string"&&/^https:\/\/.+\.firebaseio\.com|^https:\/\/.+\.firebasedatabase\.app/i.test(e.trim()))return e.trim().replace(/\/+$/,"");return""}var Ys=class{constructor(){this.rtdbUrl=Fd(),this.isRtdbReady=!!this.rtdbUrl,this.roomCode="",this.playerId="",this.isHost=!1,this.roomData=null,this.pollTimer=null,this.raceSyncTimer=null,this.racePollTimer=null,this.onRoomUpdate=null,this.onRemoteRaceUpdate=null,this._pushBusy=!1,this._pollBusy=!1,this.bc=null;try{typeof BroadcastChannel<"u"&&(this.bc=new BroadcastChannel("tower_kart_rooms_v1"),this.bc.onmessage=e=>{let t=e&&e.data;!t||!this.roomCode||t.roomCode!==this.roomCode||(t.type==="ROOM_STATE"&&t.roomData?(this.roomData=t.roomData,this.onRoomUpdate&&this.onRoomUpdate(this.roomData)):t.type==="RACE_STATE"&&this.onRemoteRaceUpdate&&this.onRemoteRaceUpdate({players:t.players||null,ai:t.ai||null}))})}catch{}}genRoomCode(){return String(Math.floor(1e5+Math.random()*9e5))}async _rtdbPut(e,t){if(!this.rtdbUrl)return null;let i=await fetch(`${this.rtdbUrl}/${e}.json`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(!i.ok)throw new Error(`RTDB PUT ${i.status}`);return i.json()}async _rtdbPatch(e,t){if(!this.rtdbUrl)return null;let i=await fetch(`${this.rtdbUrl}/${e}.json`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(!i.ok)throw new Error(`RTDB PATCH ${i.status}`);return i.json()}async _rtdbGet(e){if(!this.rtdbUrl)return null;let t=await fetch(`${this.rtdbUrl}/${e}.json`);return t.ok?t.json():null}async createRoom({hostId:e,hostName:t,kartId:i="formula",trackId:n,mode:s,entryFee:a,aiCount:o=0}){this.cleanup();let l=this.genRoomCode();this.roomCode=l,this.playerId=e,this.isHost=!0;let c=Date.now();if(this.roomData={code:l,hostId:e,trackId:n,mode:s,entryFee:a,status:"waiting",aiCount:o,createdAt:c,updatedAt:c,players:{[e]:{id:e,name:t,kartId:i,ready:!0,isHost:!0,joinedAt:c}}},this.isRtdbReady)try{await this._rtdbPut(`kartRooms/${l}`,this.roomData),this._startPolling()}catch{this.isRtdbReady=!1}return this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData),this.roomData}async joinRoom(e,{playerId:t,playerName:i,kartId:n="formula"}){let s=String(e||"").trim();if(!/^\d{6}$/.test(s))return{ok:!1,error:"\u8ACB\u8F38\u5165 6 \u4F4D\u6578\u623F\u865F"};if(this.cleanup(),this.roomCode=s,this.playerId=t,this.isHost=!1,this.isRtdbReady)try{let o=await this._rtdbGet(`kartRooms/${s}`);if(!o||!o.code)return{ok:!1,error:"\u627E\u4E0D\u5230\u8A72\u623F\u9593\u6216\u5DF2\u7D50\u675F"};let l=o.players||{};if(!l[t]&&Object.keys(l).length>=10)return{ok:!1,error:"\u623F\u9593\u5DF2\u6EFF\uFF08\u4E0A\u9650 10 \u4EBA\uFF09"};let c=Date.now(),h={id:t,name:i,kartId:n,ready:!0,isHost:!1,joinedAt:c};return await this._rtdbPut(`kartRooms/${s}/players/${t}`,h),o.players=o.players||{},o.players[t]=h,this.roomData=o,this._startPolling(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData),{ok:!0,room:this.roomData}}catch{return{ok:!1,error:"\u9023\u7DDA\u5931\u6557\uFF0C\u5DF2\u5207\u63DB\u55AE\u4EBA AI \u6A21\u5F0F"}}let a=Date.now();return this.isHost=!0,this.roomData={code:s,hostId:t,trackId:"coral",mode:"speed",entryFee:0,status:"waiting",aiCount:0,createdAt:a,updatedAt:a,players:{[t]:{id:t,name:i,ready:!0,isHost:!0,joinedAt:a}}},this.onRoomUpdate&&this.onRoomUpdate(this.roomData),{ok:!0,room:this.roomData,fallbackSolo:!0}}async updateRoomConfig(e){if(this.roomData){if(Object.assign(this.roomData,e,{updatedAt:Date.now()}),this.isRtdbReady&&this.roomCode)try{await this._rtdbPatch(`kartRooms/${this.roomCode}`,e)}catch{}this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData)}}async updatePlayerKart(e){if(!(!this.roomData||!this.playerId)){if(this.roomData.players&&this.roomData.players[this.playerId]&&(this.roomData.players[this.playerId].kartId=e),this.isRtdbReady&&this.roomCode)try{await this._rtdbPatch(`kartRooms/${this.roomCode}/players/${this.playerId}`,{kartId:e})}catch{}this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData)}}async fillAI(e=9){await this.updateRoomConfig({aiCount:Math.max(0,Math.min(9,e))})}async startRace(){if(this.isRtdbReady&&this.roomCode)try{await this._rtdbPut(`kartRooms/${this.roomCode}/raceState`,null),await this._rtdbPut(`kartRooms/${this.roomCode}/aiState`,null)}catch{}await this.updateRoomConfig({status:"racing",startedAt:Date.now()})}async resetRoomToWaiting(){this.stopRaceSync(),this.roomData&&await this.updateRoomConfig({status:"waiting"})}startRaceSync(e,t){if(this.stopRaceSync(),this.onRemoteRaceUpdate=t,!this.roomCode||!this.playerId)return;this._ssePlayers={},this._sseAi={};let i=!1,n=(l,c,h,d)=>{let p=String(c||"/").replace(/^\/+|\/+$/g,"");if(!p){d&&h&&typeof h=="object"?Object.assign(l,h):(Object.keys(l).forEach(g=>delete l[g]),h&&typeof h=="object"&&Object.assign(l,h));return}let m=p.split("/"),f=m[0];m.length===1?h===null?delete l[f]:d&&h&&typeof h=="object"&&l[f]&&typeof l[f]=="object"?Object.assign(l[f],h):l[f]=h:m.length>=2&&((!l[f]||typeof l[f]!="object")&&(l[f]={}),h===null?delete l[f][m[1]]:l[f][m[1]]=h)},s=(l,c,h)=>{if(typeof EventSource>"u"||!this.isRtdbReady)return null;try{let d=new EventSource(`${this.rtdbUrl}/kartRooms/${this.roomCode}/${l}.json`),p=(m,f)=>{try{let g=JSON.parse(m.data);if(!g||typeof g!="object")return;n(c,g.path,g.data,f),i=!0,this.onRemoteRaceUpdate&&this.onRemoteRaceUpdate(h?{players:null,ai:c}:{players:c,ai:null})}catch{}};return d.addEventListener("put",m=>p(m,!1)),d.addEventListener("patch",m=>p(m,!0)),d.onerror=()=>{i=!1},d}catch{return null}};this.isRtdbReady&&(this._raceEs=s("raceState",this._ssePlayers,!1),this.isHost||(this._aiEs=s("aiState",this._sseAi,!0)));let a=async()=>{if(!this.roomCode||!this.playerId||this._pushBusy)return;let l=e?e():null;if(l){if(this.bc)try{this.bc.postMessage({type:"RACE_STATE",roomCode:this.roomCode,players:{[this.playerId]:l.player},ai:this.isHost&&l.ai?l.ai:null})}catch{}if(this.isRtdbReady){this._pushBusy=!0;try{await this._rtdbPut(`kartRooms/${this.roomCode}/raceState/${this.playerId}`,l.player),this.isHost&&l.ai&&await this._rtdbPut(`kartRooms/${this.roomCode}/aiState`,l.ai)}catch{}finally{this._pushBusy=!1}}}},o=async()=>{if(!(!this.roomCode||!this.isRtdbReady||this._pollBusy||i)){this._pollBusy=!0;try{let[l,c]=await Promise.all([this._rtdbGet(`kartRooms/${this.roomCode}/raceState`),this.isHost?Promise.resolve(null):this._rtdbGet(`kartRooms/${this.roomCode}/aiState`)]);this.onRemoteRaceUpdate&&(l||c)&&this.onRemoteRaceUpdate({players:l||null,ai:c||null})}catch{}finally{this._pollBusy=!1}}};this.raceSyncTimer=setInterval(a,65),this.isRtdbReady&&(this.racePollTimer=setInterval(o,350))}stopRaceSync(){if(this._raceEs){try{this._raceEs.close()}catch{}this._raceEs=null}if(this._aiEs){try{this._aiEs.close()}catch{}this._aiEs=null}this.raceSyncTimer&&(clearInterval(this.raceSyncTimer),this.raceSyncTimer=null),this.racePollTimer&&(clearInterval(this.racePollTimer),this.racePollTimer=null),this.onRemoteRaceUpdate=null,this._pushBusy=!1,this._pollBusy=!1}async leaveRoom(){let e=this.roomCode,t=this.playerId;if(this.isRtdbReady&&e&&t)try{await this._rtdbPut(`kartRooms/${e}/players/${t}`,null)}catch{}this.cleanup()}_broadcastLocal(){if(this.bc&&this.roomData)try{this.bc.postMessage({type:"ROOM_STATE",roomCode:this.roomCode,roomData:this.roomData})}catch{}}_startPolling(){this.pollTimer&&clearInterval(this.pollTimer),!(!this.isRtdbReady||!this.roomCode)&&(this.pollTimer=setInterval(async()=>{if(this.roomCode)try{let e=await this._rtdbGet(`kartRooms/${this.roomCode}`);e&&(this.roomData=e,this.onRoomUpdate&&this.onRoomUpdate(this.roomData))}catch{}},1500))}cleanup(){this.stopRaceSync(),this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null),this.roomCode="",this.playerId="",this.isHost=!1,this.roomData=null}};var ko=class{constructor(){this.ctx=null;try{this.muted=localStorage.getItem("tower_kart_muted")==="1"}catch{this.muted=!1}}ensureCtx(){if(this.muted)return null;if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}setMuted(e){this.muted=!!e;try{localStorage.setItem("tower_kart_muted",this.muted?"1":"0")}catch{}}tone(e,t=.08,i="sine",n=.12,s=0,a=null){let o=this.ensureCtx();if(!o)return;let l=o.currentTime+s,c=o.createOscillator(),h=o.createGain();c.type=i,c.frequency.setValueAtTime(e,l),a!==null&&c.frequency.exponentialRampToValueAtTime(Math.max(20,a),l+t),h.gain.setValueAtTime(n,l),h.gain.exponentialRampToValueAtTime(.001,l+t),c.connect(h),h.connect(o.destination),c.start(l),c.stop(l+t+.02)}countdown(e=!1){e?this.tone(880,.28,"triangle",.18,0,1174):this.tone(440,.14,"sine",.14)}driftTick(){this.tone(240+Math.random()*80,.04,"sawtooth",.03)}miniTurbo(){this.tone(360,.18,"sawtooth",.12,0,720),this.tone(540,.14,"triangle",.1,.03,960)}nitro(){this.tone(280,.35,"sawtooth",.14,0,920),this.tone(420,.35,"triangle",.12,.04,1280)}boostPad(){this.tone(520,.2,"triangle",.14,0,1040)}itemPickup(){this.tone(587,.07,"sine",.12,0),this.tone(880,.12,"sine",.12,.06)}itemUse(){this.tone(660,.1,"triangle",.12,0,440)}hit(){this.tone(180,.25,"sawtooth",.16,0,65)}shieldBlock(){this.tone(740,.12,"sine",.14,0,1100)}lap(){this.tone(523,.1,"triangle",.14,0),this.tone(659,.1,"triangle",.14,.08),this.tone(784,.18,"triangle",.16,.16)}finish(e=1){e===1?[523,659,784,1046].forEach((t,i)=>{this.tone(t,.22,"triangle",.15,i*.09)}):[440,523,659].forEach((t,i)=>{this.tone(t,.18,"sine",.12,i*.1)})}},nt=new ko;(function(){"use strict";function r(D,I=""){try{return localStorage.getItem(D)||I}catch{return I}}function e(D,I){try{localStorage.setItem(D,I)}catch{}}function t(){let D=new Date;return`${String(D.getHours()).padStart(2,"0")}:${String(D.getMinutes()).padStart(2,"0")}`}function i(D){let I=Math.max(0,Math.floor(D)),J=Math.floor(I/6e4),de=Math.floor(I%6e4/1e3),Ae=Math.floor(I%1e3/10);return`${String(J).padStart(2,"0")}:${String(de).padStart(2,"0")}.${String(Ae).padStart(2,"0")}`}function n(D){return D===1?"1st":D===2?"2nd":D===3?"3rd":`${D}th`}let s={id:r("tower_guest_id","")||`guest_${Math.random().toString(36).slice(2,8)}`,towerPlayerId:r("tower_active_auth_id",""),isAuthenticated:!1,nickname:"\u9B3C\u5CF6\u8ECA\u624B",coins:500,logs:[],ownedKarts:["formula"]};e("tower_guest_id",s.id);function a(){return s.towerPlayerId?`tower_profile_mirror_v1_${s.towerPlayerId}`:`tower_guest_mirror_v1_${s.id}`}function o(D){let I=Lt(D);return I.price<=0?!0:Array.isArray(s.ownedKarts)&&s.ownedKarts.includes(I.id)}function l(D){let I=new Set(["formula"]);Array.isArray(D)&&D.forEach(J=>{typeof J=="string"&&J.startsWith("kart_")&&I.add(J.slice(5))}),s.ownedKarts=Array.from(I)}function c(){try{let D=r(a(),"");if(D){let I=JSON.parse(D);I.nickname&&(s.nickname=String(I.nickname).slice(0,12)),Number.isFinite(Number(I.coins))&&(s.coins=Math.max(0,Math.round(Number(I.coins)))),Array.isArray(I.logs)&&(s.logs=I.logs.slice(0,30)),Array.isArray(I.ownedKarts)&&(s.ownedKarts=Array.from(new Set(["formula",...I.ownedKarts])))}}catch{}U(),F()}function h(){e(a(),JSON.stringify({nickname:s.nickname,coins:s.coins,logs:s.logs.slice(0,30),ownedKarts:s.ownedKarts}))}function d(D=!0){h(),U();try{window.parent&&window.parent!==window&&window.parent.postMessage({type:"TOWER_CHILD_PROFILE_SYNC",coins:s.coins,nickname:s.nickname,logs:s.logs,persistCloud:D,fromAuth:s.isAuthenticated,expectedPlayerId:s.towerPlayerId||""},"*")}catch{}}function p(D,I){let J=Math.round(Number(D)||0);s.coins=Math.max(0,s.coins+J),s.logs.unshift({floor:"5F",reason:I,delta:J,time:t()}),s.logs=s.logs.slice(0,30),d(!0)}function m(D){try{if(window.parent&&window.parent!==window)return window.parent.postMessage(D,"*"),!0}catch{}return!1}function f(D="lobby",I="",J=0){m({type:"TOWER_CHILD_PRESENCE_UPDATE",floor:"5F",gameName:"\u9B3C\u5CF6\u5361\u4E01\u8ECA",status:D,roomCode:I,entryFee:J})}let g=10,u={view:"lobby",trackId:"coral",mode:"speed",kartId:Lt(r("tower_kart_selected_id","formula")).id,entryFee:0,aiCount:0,autoMiniTurbo:r("tower_kart_auto_mt","0")==="1"},_=new Ys,y=null,v=null,S=0,M={left:!1,right:!1,touchSteer:0,drift:!1,brake:!1};function b(){if(M.touchSteer!==0)return M.touchSteer;let D=0;return M.left&&(D-=1),M.right&&(D+=1),D}let x=D=>document.getElementById(D),L=null;function E(D){let I=x("kartToast");I&&(I.textContent=D,I.classList.add("show"),L&&clearTimeout(L),L=setTimeout(()=>I.classList.remove("show"),2e3))}function U(){let D=x("lobbyCoinValue"),I=x("lobbyNickValue");D&&(D.textContent=String(s.coins)),I&&(I.textContent=s.nickname||"\u9B3C\u5CF6\u8ECA\u624B")}function G(){let D=x("rtdbStatusBadge");D&&(_.isRtdbReady?(D.textContent="\u{1F310} \u96F2\u7AEF\u9023\u7DDA\u623F\u9593\u5C31\u7DD2",D.className="rtdb-badge online"):(D.textContent="\u{1F916} \u55AE\u4EBA / AI \u6A21\u5F0F\uFF08RTDB \u672A\u8A2D\u5B9A\uFF09",D.className="rtdb-badge fallback"))}let P={kart:"kartPickerModal",track:"trackPickerModal",mode:"modePickerModal",bet:"betPickerModal",join:"joinRoomModal"};function H(){let D=Lt(u.kartId),I=Oi[u.trackId]||Oi.coral;x("summaryKartName")&&(x("summaryKartName").textContent=`${D.icon} ${D.name}`),x("summaryTrackName")&&(x("summaryTrackName").textContent=`${I.icon} ${I.name}`),x("summaryModeName")&&(x("summaryModeName").textContent=u.mode==="item"?"\u{1F381} \u9053\u5177\u8CFD":"\u26A1 \u7AF6\u901F\u8CFD"),x("summaryFeeName")&&(x("summaryFeeName").textContent=u.entryFee>0?`\u{1FA99} ${u.entryFee}`:"\u514D\u8CBB\u7DF4\u8ECA")}function j(D){if((D==="track"||D==="mode"||D==="bet")&&_.roomData&&!_.isHost){E("\u26A0\uFE0F \u50C5\u623F\u4E3B\u53EF\u8ABF\u6574\u8CFD\u9053\u3001\u6A21\u5F0F\u8207\u8CED\u91D1");return}let I=P[D];if(!I)return;let J=x(I);J&&(J.classList.add("open"),D==="track"&&requestAnimationFrame(()=>$n()))}function re(D){if(!D){Object.values(P).forEach(J=>x(J)?.classList.remove("open"));return}let I=P[D];I&&x(I)?.classList.remove("open")}function me(){document.querySelectorAll("[data-track]").forEach(D=>{D.classList.toggle("active",D.getAttribute("data-track")===u.trackId)}),document.querySelectorAll("[data-mode]").forEach(D=>{D.classList.toggle("active",D.getAttribute("data-mode")===u.mode)}),document.querySelectorAll("[data-fee]").forEach(D=>{D.classList.toggle("active",Number(D.getAttribute("data-fee"))===u.entryFee)})}let ne=new Map,Y=null,Q=null,X=null;function se(D,I,J){let de=Lt(D),Ae=I!==void 0?I:de.color,T=J!==void 0?J:de.accent,B=`${de.id}_${Ae}_${T}`;if(ne.has(B))return ne.get(B);try{if(!Y){let oe=document.createElement("canvas");oe.width=240,oe.height=144,Y=new Ni({canvas:oe,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),Y.setPixelRatio(1),Y.setSize(240,144,!1),Y.setClearColor(0,0),Q=new nn,Q.add(new Tr(16777215,.98));let ge=new ai(14742270,1.5);ge.position.set(4,7,5),Q.add(ge);let pe=new ai(3718648,.9);pe.position.set(-5,3,-4),Q.add(pe),X=new gt(34,240/144,.1,40),X.position.set(2.3,1.45,2.7),X.lookAt(0,.45,0)}let N=Rr(de.id,Ae,T),z=N&&N.root?N.root:N;z.rotation.y=Math.PI*.24,Q.add(z),Y.clear(),Y.render(Q,X);let V=Y.domElement.toDataURL("image/png");return Q.remove(z),ne.set(B,V),V}catch{return ne.set(B,""),""}}function ve(D,I,J){let de=se(D.id,I,J);return de?`<img class="paddock-kart-img" src="${de}" alt="${Le(D.name)}" />`:`<span class="paddock-kart-ico">${D.icon}</span>`}function C(){if(!_.roomData){x("roomCodeDisplay")&&(x("roomCodeDisplay").textContent="------"),x("roomCountBadge")&&(x("roomCountBadge").textContent="\u958B\u623F\u4E2D..."),H();return}let D=_.roomData;D.trackId&&Oi[D.trackId]&&(u.trackId=D.trackId),D.mode&&(u.mode=D.mode==="item"?"item":"speed"),D.entryFee!==void 0&&(u.entryFee=Number(D.entryFee)||0),D.aiCount!==void 0&&(u.aiCount=Math.max(0,Math.min(g-1,Number(D.aiCount)||0))),me(),H(),x("roomCodeDisplay")&&(x("roomCodeDisplay").textContent=D.code);let I=s.towerPlayerId||s.id,J=x("roomPlayersList"),de=Object.values(D.players||{}).sort((pe,be)=>{let xe=Number(pe.joinedAt||0)-Number(be.joinedAt||0);return xe!==0?xe:String(pe.id||"").localeCompare(String(be.id||""))}),Ae=Math.max(0,Math.min(g-de.length,Number(D.aiCount)||0)),T=Math.min(g,de.length+Ae),B=x("roomCountBadge");B&&(B.textContent=`\u771F\u4EBA ${de.length} \xB7 AI ${Ae} \xB7 \u5171 ${T}/${g} \u5E2D`);let N=1,z=de.slice(0,g).map(pe=>{let be=Lt(pe.kartId||"formula"),xe=String(pe.id)===String(I),fe=pe.isHost?'<span class="slot-tag host">\u{1F451} \u623F\u4E3B</span>':'<span class="slot-tag ready">\u2705 \u5C31\u7DD2</span>';return`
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
      `}).join("");for(let pe=0;pe<Ae;pe++){let be=un[pe%un.length],xe=Lt(be.kartId);z+=`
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
      `}for(;N<=g;)z+=`
        <button type="button" class="paddock-card empty" onclick="KartApp.openInviteModal()">
          <span class="seat-num">P${N++}</span>
          <span>\uFF0B \u9080\u8ACB\u5CF6\u53CB</span>
        </button>
      `;J.innerHTML=z;let V=x("btnFillAI"),oe=x("btnStartRoomRace"),ge=x("roomGuestWaitHint");V&&(V.style.display=_.isHost?"":"none"),oe&&(oe.style.display=_.isHost?"":"none"),ge&&(ge.style.display=_.isHost?"none":"")}_.onRoomUpdate=D=>{C(),D&&D.status==="racing"&&u.view!=="race"&&Ce({trackId:D.trackId||u.trackId,mode:D.mode||u.mode,entryFee:Number(D.entryFee)||0,aiCount:Number(D.aiCount)||0,roomCode:D.code})};function A(){_.roomData&&_.isHost&&_.updateRoomConfig({trackId:u.trackId,mode:u.mode,entryFee:u.entryFee,aiCount:u.aiCount})}function W(D){u.trackId=Oi[D]?D:"coral",me(),H(),A(),re("track")}function ae(D){u.mode=D==="item"?"item":"speed",me(),H(),A(),re("mode")}function O(D){let I=[0,50,200].includes(Number(D))?Number(D):0;if(I>0&&s.coins<I){E(`\u26A0\uFE0F \u7A7A\u5CF6\u91D1\u5E63\u4E0D\u8DB3\uFF08\u9700\u8981 ${I} \u{1FA99}\uFF0C\u76EE\u524D ${s.coins} \u{1FA99}\uFF09`);return}u.entryFee=I,me(),H(),A()}function ee(D){u.aiCount=Math.max(0,Math.min(g-1,Number(D)||0)),me(),H(),A()}function F(){o(u.kartId)||(u.kartId="formula",e("tower_kart_selected_id","formula")),document.querySelectorAll("[data-kart]").forEach(D=>{let I=D.getAttribute("data-kart"),J=Lt(I),de=o(I),Ae=de&&I===u.kartId;D.classList.toggle("active",Ae),D.classList.toggle("locked",!de);let T=D.querySelector(".kart-price-badge");T||(T=document.createElement("div"),T.className="kart-price-badge",D.appendChild(T)),de?Ae?(T.textContent="\u2705 \u99D5\u99DB\u4E2D",T.className="kart-price-badge equipped"):(T.textContent="\u5DF2\u64C1\u6709",T.className="kart-price-badge owned"):(T.textContent=`\u{1F512} \u{1F4B0}${J.price.toLocaleString()}`,T.className="kart-price-badge locked")}),Jn(u.kartId)}function k(D){let I=Lt(D);if(!o(I.id)){if(s.coins<I.price){E(`\u26A0\uFE0F \u7A7A\u5CF6\u91D1\u5E63\u4E0D\u8DB3\uFF08\u89E3\u9396\u300C${I.name}\u300D\u9700\u8981 \u{1F4B0}${I.price.toLocaleString()}\uFF0C\u76EE\u524D \u{1F4B0}${s.coins.toLocaleString()}\uFF09`);return}if(!window.confirm(`\u662F\u5426\u82B1\u8CBB \u{1F4B0}${I.price.toLocaleString()} \u8CFC\u8CB7\u300C${I.icon} ${I.name}\u300D\uFF1F`))return;!!(window.parent&&window.parent!==window)?(window.parent.postMessage({type:"TOWER_UNLOCK_KART",kartId:I.id,price:I.price,name:I.name},"*"),s.coins=Math.max(0,s.coins-I.price),s.ownedKarts=Array.from(new Set([...s.ownedKarts,I.id])),u.kartId=I.id,e("tower_kart_selected_id",u.kartId),h(),U(),F(),H(),_.roomData&&_.updatePlayerKart(u.kartId),E(`\u{1F389} \u5DF2\u8CFC\u8CB7\u4E26\u88DD\u5099\u300C${I.icon} ${I.name}\u300D\uFF01`)):(p(-I.price,`\u8CFC\u8CB7\u5361\u4E01\u8ECA\uFF1A${I.name}`),s.ownedKarts=Array.from(new Set([...s.ownedKarts,I.id])),u.kartId=I.id,e("tower_kart_selected_id",u.kartId),h(),F(),H(),_.roomData&&_.updatePlayerKart(u.kartId),E(`\u{1F389} \u5DF2\u8CFC\u8CB7\u4E26\u88DD\u5099\u300C${I.icon} ${I.name}\u300D\uFF01`)),re("kart");return}u.kartId=I.id,e("tower_kart_selected_id",u.kartId),F(),H(),_.roomData&&_.updatePlayerKart(u.kartId),re("kart")}function q(D){return D>0&&s.coins<D?(E(`\u26A0\uFE0F \u7A7A\u5CF6\u91D1\u5E63\u4E0D\u8DB3\uFF08\u8CFD\u9053\u5E95\u6CE8\u9700\u8981 ${D} \u{1FA99}\uFF0C\u76EE\u524D ${s.coins} \u{1FA99}\uFF09`),!1):!0}function $(){if(!o(u.kartId)){E("\u26A0\uFE0F \u8ACB\u5148\u89E3\u9396\u6216\u9078\u64C7\u5DF2\u64C1\u6709\u7684\u8ECA\u8F1B\uFF01");return}q(u.entryFee)&&Ce({trackId:u.trackId,mode:u.mode,entryFee:u.entryFee,aiCount:u.aiCount})}let ie=null;async function w(D=!1){if(!o(u.kartId))if(D)u.kartId="starter";else{E("\u26A0\uFE0F \u8ACB\u5148\u89E3\u9396\u6216\u9078\u64C7\u5DF2\u64C1\u6709\u7684\u8ECA\u8F1B\uFF01");return}if(!q(u.entryFee))if(D)u.entryFee=0;else return;_.roomData&&await _.leaveRoom();let I=s.towerPlayerId||s.id;await _.createRoom({hostId:I,hostName:s.nickname||"\u9B3C\u5CF6\u8ECA\u624B",kartId:u.kartId,trackId:u.trackId,mode:u.mode,entryFee:u.entryFee,aiCount:u.aiCount}),f("waiting",_.roomCode,u.entryFee),D||E(`\u{1F388} \u5DF2\u958B\u555F\u6D6E\u7A7A\u5CF6\u8CFD\u9053\u623F ${_.roomCode}`)}async function le(){return _.roomData||ie||(ie=w(!0).finally(()=>{ie=null})),ie}async function Z(D){let I=String(D||x("joinCodeInput")?.value||"").trim();if(!I)return;u.view==="race"&&Hi(),_.roomCode&&_.roomCode!==I&&await _.leaveRoom();let J=s.towerPlayerId||s.id,de=await _.joinRoom(I,{playerId:J,playerName:s.nickname||"\u9B3C\u5CF6\u8ECA\u624B",kartId:u.kartId});if(!de.ok){E(`\u26A0\uFE0F ${de.error}`);return}re("join"),x("joinCodeInput")&&(x("joinCodeInput").value=""),de.fallbackSolo?E(`\u{1F916} \u5DF2\u958B\u555F\u672C\u6A5F AI \u7DF4\u8ECA\u623F ${I}`):E(`\u{1F388} \u5DF2\u767B\u5CF6\u52A0\u5165\u8CFD\u9053\u623F ${I}`)}async function K(){await _.leaveRoom(),C(),f("lobby","",0)}function ue(){let D=_.roomCode||x("roomCodeDisplay")?.textContent||"";if(!(!D||D==="000000"))try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(D);else{let I=document.createElement("textarea");I.value=D,document.body.appendChild(I),I.select(),document.execCommand("copy"),I.remove()}E(`\u{1F4CB} \u5DF2\u8907\u88FD\u623F\u865F ${D}\uFF01\u5FEB\u50B3\u7D66\u597D\u53CB\u5427`)}catch{E(`\u{1F388} \u623F\u865F\uFF1A${D}`)}}let ye=[],Me=new Map,Ee=null;function Le(D){return String(D??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Te(){let D=x("inviteModal"),I=x("kartInviteFriendsContainer"),J=x("kartInviteRoomCode");if(J&&(J.textContent=_.roomCode||"------"),D&&D.classList.add("open"),!!I){if(!s.isAuthenticated){I.innerHTML=`
        <div style="font-size:0.84rem;color:#fde68a;background:rgba(245,158,11,0.14);border:1px solid rgba(251,191,36,0.4);border-radius:12px;padding:12px;line-height:1.55;">
          <p style="margin:0 0 8px;">\u{1F512} \u767B\u5165\u300C\u7A7A\u5CF6\u901A\u884C\u8B49\u300D\u5F8C\uFF0C\u5373\u53EF\u76F4\u63A5\u5411\u7DDA\u4E0A\u5CF6\u53CB\u767C\u9001\u300C\u{1F388} \u79D2\u767B\u5CF6\u300D\u5373\u6642\u5C0D\u6230\u9080\u8ACB\uFF01</p>
          <p style="margin:0;color:#cbd5e1;font-size:0.78rem;">\uFF08\u65C5\u4EBA\u8A2A\u5BA2\u4ECD\u53EF\u9EDE\u4E0A\u65B9\u300C\u{1F4CB} \u8907\u88FD\u623F\u865F\u300D\u50B3\u7D66\u670B\u53CB\u8F38\u5165\u52A0\u5165\uFF09</p>
        </div>`;return}I.innerHTML='<div style="font-size:0.84rem;color:#94a3b8;text-align:center;padding:14px;">\u8F09\u5165\u7A7A\u5CF6\u597D\u53CB\u4E2D...</div>',m({type:"TOWER_REQUEST_FRIENDS_STATUS"})||(I.innerHTML='<div style="font-size:0.84rem;color:#cbd5e1;text-align:center;padding:14px;">\u8ACB\u5F9E\u300C\u{1F388} \u904A\u6232\u4E16\u754C\u5927\u6A13\u300D\u9032\u5165 5F \u9B3C\u5CF6\u5361\u4E01\u8ECA\u4EE5\u8B80\u53D6\u7A7A\u5CF6\u597D\u53CB\u5217\u8868\uFF0C\u6216\u76F4\u63A5\u8907\u88FD\u4E0A\u65B9 6 \u78BC\u623F\u865F\u50B3\u7D66\u670B\u53CB\uFF01</div>')}}function we(){x("inviteModal")?.classList.remove("open")}function Oe(){let D=x("kartInviteFriendsContainer");if(!D||!s.isAuthenticated)return;if(!ye.length){D.innerHTML='<div style="font-size:0.84rem;color:#cbd5e1;text-align:center;padding:14px;">\u76EE\u524D\u5C1A\u7121\u7A7A\u5CF6\u597D\u53CB\uFF01\u53EF\u56DE\u300C\u{1F388} \u7A7A\u5CF6\u5EE3\u5834 \u2192 \u{1F465} \u597D\u53CB\u300D\u65B0\u589E\u3002</div>';return}let I=Date.now(),J=ye.slice().sort((B,N)=>{let z=B.presence&&B.presence.status!=="offline"&&I-Number(B.presence.updatedAt||0)<75e3;return(N.presence&&N.presence.status!=="offline"&&I-Number(N.presence.updatedAt||0)<75e3?1:0)-(z?1:0)}),de=!1,Ae=`
      <div style="display:flex;align-items:center;justify-content:space-between;font-size:0.74rem;color:#94a3b8;padding:0 2px 4px;">
        <span>\u9EDE\u64CA\u300C\u{1F388} \u9080\u8ACB\u767B\u5CF6\u300D\uFF0C\u5C0D\u65B9\u756B\u9762\u5C07\u7ACB\u5373\u98C4\u51FA\u901A\u77E5</span>
        <button type="button" style="border:none;background:transparent;color:#38bdf8;font-weight:800;font-size:0.76rem;cursor:pointer;" onclick="KartApp.openInviteModal()">\u{1F504} \u91CD\u65B0\u6574\u7406</button>
      </div>`,T=J.map(B=>{let N=String(B.accountId||"").trim(),z=B.nickname||N,V=B.presence||{},oe=!!(V&&V.status!=="offline"&&V.updatedAt&&I-Number(V.updatedAt)<75e3),ge=oe&&V.status==="waiting"&&String(V.roomCode||"")===String(_.roomCode||""),pe=V.floor==="5F"?"\u9B3C\u5CF6\u5361\u4E01\u8ECA":V.floor==="4F"?"\u6578\u7368\u53E4\u5CF6":V.floor==="3F"?"\u9F8D\u9580\u7A7A\u5CF6":V.floor==="2F"?"\u62C9\u5BC6\u6D6E\u7A7A\u5CF6":V.floor==="1F"?"\u6C42\u751F\u71DF\u5730":"\u7A7A\u5CF6\u5EE3\u5834",be=oe?ge?`\u{1F7E2} \u5DF2\u5728\u672C\u8CFD\u9053\u623F (${_.roomCode})`:V.status==="playing"?`\u{1F3AE} ${pe} \u5C0D\u6230\u9032\u884C\u4E2D`:V.status==="waiting"&&V.roomCode?`\u{1F7E2} ${pe} \u7B49\u5F85\u5BA4 (\u623F\u865F ${V.roomCode})`:`\u{1F7E2} \u6F2B\u904A\u65BC ${V.gameName==="\u904A\u6232\u4E16\u754C\u5927\u6A13"?"\u7A7A\u5CF6\u5EE3\u5834":V.gameName||pe}`:"\u26AB \u96E2\u7DDA\uFF08\u4ECD\u53EF\u634E\u51FA\u9080\u8ACB\uFF09",xe=`${_.roomCode}_${N}`,fe=Number(Me.get(xe)||0),Se=fe>0?8e3-(I-fe):0,Ie=Se>0,Re=fe>0;Ie&&(de=!0);let Pe="";return ge?Pe='<button type="button" class="btn-secondary btn-xs" disabled>\u{1F3DD}\uFE0F \u540C\u623F\u4E2D</button>':Ie?Pe=`<button type="button" class="btn-secondary btn-xs" style="color:#34d399;border-color:rgba(52,211,153,0.45);" disabled>\u2705 \u5DF2\u9001\u51FA (${Math.ceil(Se/1e3)}s)</button>`:Re?Pe=`<button type="button" class="btn-invite btn-xs" style="background:linear-gradient(135deg,#f59e0b,#eab308);color:#1e293b;" onclick="KartApp.inviteFriend('${Le(N)}', '${Le(z)}')">\u{1F501} \u518D\u6B21\u53EC\u559A</button>`:Pe=`<button type="button" class="btn-invite btn-xs" onclick="KartApp.inviteFriend('${Le(N)}', '${Le(z)}')">\u{1F388} \u9080\u8ACB\u767B\u5CF6</button>`,`
        <div class="friend-invite-row">
          <div style="min-width:0;">
            <div style="font-weight:800;font-size:0.86rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Le(z)} <small style="color:#94a3b8;">(${Le(N)})</small></div>
            <div style="font-size:0.74rem;color:${oe?"#6ee7b7":"#94a3b8"};">${Le(be)}</div>
          </div>
          ${Pe}
        </div>
      `}).join("");D.innerHTML=Ae+T,de&&!Ee&&(Ee=setTimeout(()=>{Ee=null,x("inviteModal")?.classList.contains("open")&&Oe()},1e3))}function at(D,I){if(!_.roomCode)return;let J=`${_.roomCode}_${D}`,de=Number(Me.get(J)||0),Ae=de>0;de>0&&Date.now()-de<8e3||(Me.set(J,Date.now()),Oe(),m({type:"TOWER_SEND_ROOM_INVITE",targetId:D,floor:"5F",gameName:"\u9B3C\u5CF6\u5361\u4E01\u8ECA",roomCode:_.roomCode,entryFee:Number(_.roomData?.entryFee)||0}),E(Ae?`\u{1F501} \u5DF2\u518D\u6B21\u53EC\u559A\u300C${I}\u300D\u964D\u843D\u623F\u865F ${_.roomCode}\uFF01`:`\u{1F388} \u5DF2\u53EC\u559A\u300C${I}\u300D\u964D\u843D\u623F\u865F ${_.roomCode}\uFF01`))}function Ce({trackId:D,mode:I,entryFee:J,aiCount:de,roomCode:Ae=""}){if(J>0){if(!q(J))return;p(-J,`\u9B3C\u5CF6\u5361\u4E01\u8ECA\u5831\u540D\u8CBB (${Oi[D]?.name||D})`)}pn=!1,Si(),nt.ensureCtx(),u.view="race",x("lobbyView").classList.remove("active"),x("raceView").classList.add("active"),x("finishModal").classList.remove("open"),x("settingsModal").classList.remove("open"),f("playing",Ae,J);let T=x("kartCanvas");y||(y=new qs(T),window.addEventListener("resize",()=>y&&y.resize())),y.resize();let B=Bo(D);y.buildTrackScene(B,I);let N=s.towerPlayerId||s.id,z=Ae&&_.roomData&&_.roomData.players?Object.values(_.roomData.players).sort((xe,fe)=>{let Se=Number(xe.joinedAt||0)-Number(fe.joinedAt||0);return Se!==0?Se:String(xe.id||"").localeCompare(String(fe.id||""))}):null,V=[],oe=null;if(z&&z.length>0){let xe=z.slice(0,g),fe=Math.max(0,Math.min(g-xe.length,Number(de)||0)),Se=Math.min(g,xe.length+fe);xe.forEach((Ie,Re)=>{let Pe=String(Ie.id)===String(N),Qe=Lt(Pe?o(u.kartId)?u.kartId:"formula":Ie.kartId||"formula"),je=B.getStartTransform(Re,Se),Xe=wr({id:Pe?N:String(Ie.id),name:Ie.name||"\u9B3C\u5CF6\u8ECA\u624B",kartId:Qe.id,isPlayer:Pe,isAI:!1,color:Qe.color,accentColor:Qe.accent,startTransform:je,skill:1,mode:I});Xe.isRemote=!Pe,Xe.isRemote?(Xe._netPos=Xe.pos.clone(),Xe._netYaw=Xe.yaw,Xe._netSteer=0):oe=Xe,V.push(Xe)});for(let Ie=0;Ie<fe;Ie++){let Re=un[Ie%un.length],Pe=B.getStartTransform(xe.length+Ie,Se),Qe=wr({id:Re.id,name:Re.name,kartId:Re.kartId,isPlayer:!1,isAI:!0,color:Re.color,accentColor:Re.accent,startTransform:Pe,skill:Re.skill,mode:I});Qe._laneOffset=Re.lane,Qe._netPos=Qe.pos.clone(),Qe._netYaw=Qe.yaw,V.push(Qe)}}if(!oe){let xe=Math.max(0,Math.min(g-1,Number(de)||0)),fe=1+xe,Se=Lt(o(u.kartId)?u.kartId:"formula"),Ie=B.getStartTransform(0,fe);oe=wr({id:"player",name:s.nickname||"\u9B3C\u5CF6\u8ECA\u624B",kartId:Se.id,isPlayer:!0,isAI:!1,color:Se.color,accentColor:Se.accent,startTransform:Ie,skill:1,mode:I}),V.push(oe);for(let Re=0;Re<xe;Re++){let Pe=un[Re%un.length],Qe=B.getStartTransform(Re+1,fe),je=wr({id:Pe.id,name:Pe.name,kartId:Pe.kartId,isPlayer:!1,isAI:!0,color:Pe.color,accentColor:Pe.accent,startTransform:Qe,skill:Pe.skill,mode:I});je._laneOffset=Pe.lane,V.push(je)}}let ge=Vc();if(v={track:B,mode:I,entryFee:J,roomCode:Ae,karts:V,playerKart:oe,itemMgr:ge,hasRemoteAi:!1,countdown:3.2,lastBeep:4,started:!1,finished:!1,elapsedMs:0,lastFrameMs:performance.now(),sparkAudioCd:0},Ae&&_.roomCode){let xe=fe=>({x:Math.round(fe.pos.x*100)/100,y:Math.round(fe.pos.y*100)/100,z:Math.round(fe.pos.z*100)/100,yaw:Math.round(fe.yaw*1e3)/1e3,spd:Math.round(fe.speed*100)/100,str:Math.round(fe.wheelSteer*100)/100,drf:fe.isDrifting?fe.driftDir||1:0,nt:Math.round((fe.nitroTimer||0)*100)/100,sp:Math.round((fe.spinTimer||0)*100)/100,sh:Math.round((fe.shieldTimer||0)*100)/100,bb:Math.round((fe.bubbleTimer||0)*100)/100,lap:fe.lap,prog:Math.round((fe.totalProgress||0)*1e3)/1e3,fin:fe.finished?1:0,ft:Math.round(fe.finishTimeMs||0),t:Date.now()});_.startRaceSync(()=>{if(!v||u.view!=="race")return null;let fe={};if(_.isHost)for(let Se of v.karts)Se.isAI&&(fe[Se.id]=xe(Se));return{player:xe(v.playerKart),ai:_.isHost&&Object.keys(fe).length>0?fe:null}},({players:fe,ai:Se})=>{if(!v||u.view!=="race")return;let Ie=(Re,Pe)=>{Pe&&(Re._netPos&&Re._netPos.set(Number(Pe.x)||0,Number(Pe.y)||0,Number(Pe.z)||0),Re._netYaw=Number(Pe.yaw)||0,Re._netSteer=Number(Pe.str)||0,Re.speed=Number(Pe.spd)||0,Re.isDrifting=!!Pe.drf,Re.driftDir=Number(Pe.drf)||0,Re.nitroTimer=Number(Pe.nt)||0,Re.spinTimer=Number(Pe.sp)||0,Re.shieldTimer=Number(Pe.sh)||0,Re.bubbleTimer=Number(Pe.bb)||0,Re.lap=Number(Pe.lap)||1,Re.totalProgress=Number(Pe.prog)||0,Re.finished=!!Pe.fin,Re.finishTimeMs=Number(Pe.ft)||0,Re._netLastRxAt=performance.now(),Re._hasNetData=!0)};if(fe)for(let Re of v.karts)Re.isRemote&&fe[Re.id]&&Ie(Re,fe[Re.id]);if(Se&&!_.isHost){let Re=!1;for(let Pe of v.karts)Pe.isAI&&Se[Pe.id]&&(Ie(Pe,Se[Pe.id]),Re=!0);Re&&(v.hasRemoteAi=!0)}})}else _.stopRaceSync();let pe=Math.sin(oe.yaw),be=Math.cos(oe.yaw);y.camPos.set(oe.pos.x-pe*8,oe.pos.y+4,oe.pos.z-be*8),y.camLook.set(oe.pos.x+pe*5,oe.pos.y+1,oe.pos.z+be*5),bi(I),S&&cancelAnimationFrame(S),S=requestAnimationFrame(Fi)}function Be(D,I,J){if(!(!I||!I.isPlayer))if(D==="miniTurbo")nt.miniTurbo(),E("\u26A1 \u5C0F\u5674\u767C\u52D5\uFF01");else if(D==="miniTurboReady")E("\u26A1 \u9EDE\u64CA\u5C0F\u5674\u52A0\u901F\uFF01");else if(D==="nitroEarned")nt.itemPickup(),E("\u{1F525} \u7372\u5F97\u6C2E\u6C23\uFF01");else if(D==="nitro")nt.nitro();else if(D==="boostPad")nt.boostPad();else if(D==="itemPickup"){nt.itemPickup();let de=zo[J];de&&E(`${de.icon} \u7372\u5F97 ${de.name}`)}else D==="shield"?(nt.shieldBlock(),E("\u{1F6E1}\uFE0F \u8B77\u76FE\u958B\u555F\uFF01")):D==="shieldBlock"?(nt.shieldBlock(),E("\u{1F6E1}\uFE0F \u8B77\u76FE\u64CB\u4E0B\u653B\u64CA\uFF01")):D==="hit"?(nt.hit(),E("\u{1F4A5} \u906D\u5230\u653B\u64CA\u6253\u6ED1\uFF01")):D==="bubbleHit"?(nt.hit(),E("\u{1FAE7} \u88AB\u6C34\u6CE1\u56F0\u4F4F\u4E86\uFF01")):D==="lap"?(nt.lap(),E(`\u{1F3C1} \u9032\u5165\u7B2C ${I.lap} \u5708\uFF01`)):D==="finish"&&ze()}function ze(){if(!v||v.finished)return;v.finished=!0;let D=[...v.karts].sort((pe,be)=>be.totalProgress-pe.totalProgress);D.forEach((pe,be)=>{pe.rank=be+1});let I=v.playerKart.rank;nt.finish(I);let J=v.entryFee,de=v.karts.length,Ae=J*de,T=0,B=0,N=pe=>J>0?pe===1?T:pe===2?B:0:pe===1?30:pe===2?15:pe===3?10:5;J>0&&(B=Math.floor(Ae*.3),T=Ae-B);let z=N(I);z>0&&p(z,`\u9B3C\u5CF6\u5361\u4E01\u8ECA\u7B2C ${I} \u540D\u734E\u52F5`);let V=x("finishTitle"),oe=x("finishSubtitle"),ge=x("finishRankList");V.textContent=I===1?"\u{1F3C6} \u51A0\u8ECD\u885D\u7DDA\uFF01":`\u{1F3C1} \u7B2C ${I} \u540D\u5B8C\u8CFD\uFF01`,J>0?oe.textContent=`\u7E3D\u5F69\u6C60 ${Ae} \u{1FA99}\uFF0870% \u51A0\u8ECD +${T} / 30% \u4E9E\u8ECD +${B}\uFF09`+(z>0?` \xB7 \u4F60\u7372\u5F97 +${z} \u{1FA99}`:""):oe.textContent=z>0?`\u55AE\u4EBA\u7DF4\u8ECA / AI \u8CFD\u734E\u52F5 +${z} \u{1FA99}`:"\u518D\u63A5\u518D\u53B2\uFF0C\u4E0B\u6B21\u596A\u51A0\uFF01",ge.innerHTML=D.map((pe,be)=>{let xe=be+1,fe=pe.finished?i(pe.finishTimeMs):"\u7AF6\u901F\u4E2D",Se=N(xe),Ie=Se>0?`<span class="f-prize">+${Se} \u{1FA99}</span>`:"",Re=Lt(pe.kartId);return`
        <div class="finish-row ${pe.isPlayer?"me":""}">
          <span class="f-rank">${n(xe)}</span>
          <span class="f-name">${pe.isPlayer?"\u2B50 ":""}${Re.icon} ${pe.name}</span>
          ${Ie}
          <span class="f-time">${fe}</span>
        </div>
      `}).join(""),x("finishModal").classList.add("open"),f("lobby","",0)}function Fi(D){if(u.view!=="race"||!v)return;let I=Math.min(.05,Math.max(.001,(D-v.lastFrameMs)/1e3));v.lastFrameMs=D;let J=v,de=x("countdownOverlay");if(J.started)J.finished||(J.elapsedMs+=I*1e3);else{J.countdown-=I;let z=Math.ceil(J.countdown);z>0&&z<J.lastBeep&&(J.lastBeep=z,nt.countdown(!1)),J.countdown<=0?(J.started=!0,nt.countdown(!0),de&&(de.textContent="GO!",setTimeout(()=>de.classList.remove("show"),550))):de&&(de.textContent=String(Math.max(1,z)),de.classList.add("show"))}let Ae=J.playerKart;Ae.steerInput=b(),Ae.driftHeld=M.drift,Ae.brakeHeld=M.brake,Ae.isDrifting&&J.started&&(J.sparkAudioCd-=I,J.sparkAudioCd<=0&&(J.sparkAudioCd=.14,nt.driftTick()));let T=Math.min(1,I*11),B=Math.min(1,I*13);for(let z of J.karts){if(z.isRemote||z.isAI&&J.roomCode&&!_.isHost&&J.hasRemoteAi){if(z._hasNetData&&z._netPos){D-(z._netLastRxAt||D)<380&&Math.abs(z.speed)>.2&&(z._netPos.x+=Math.sin(z._netYaw||0)*z.speed*I,z._netPos.z+=Math.cos(z._netYaw||0)*z.speed*I),z.pos.distanceToSquared(z._netPos)>324?z.pos.copy(z._netPos):z.pos.lerp(z._netPos,T);let oe=(z._netYaw||0)-z.yaw;for(;oe>Math.PI;)oe-=Math.PI*2;for(;oe<-Math.PI;)oe+=Math.PI*2;z.yaw+=oe*B,z.wheelSpin+=z.speed*I*1.4,z.wheelSteer+=((z._netSteer||0)-z.wheelSteer)*B}continue}z.isAI&&J.started&&jc(z,J.track,J.itemMgr,J.karts,I,Be),Gc(z,J.track,I,{autoMiniTurbo:u.autoMiniTurbo,raceStarted:J.started,totalLaps:J.track.cfg.laps,elapsedMs:J.elapsedMs,onEvent:Be})}kc(J.karts),J.mode==="item"&&J.started&&(Wc(J.track,J.karts,I,Be),Xc(J.itemMgr,J.karts,I,Be)),[...J.karts].sort((z,V)=>V.totalProgress-z.totalProgress).forEach((z,V)=>{z.rank=V+1}),y.syncAndRender(J.karts,Ae,J.itemMgr,I,D/1e3),dn(J),At(J),S=requestAnimationFrame(Fi)}function bi(D){let I=x("nitroGaugeWrap");I&&(I.style.display=D==="speed"?"flex":"none")}function dn(D){let I=D.playerKart;x("hudRank").textContent=`${n(I.rank)} / ${D.karts.length}`,x("hudLap").textContent=`LAP ${I.lap}/${D.track.cfg.laps}`,x("hudTimer").textContent=i(D.elapsedMs),x("hudSpeed").textContent=`${Math.round(Math.abs(I.speed)*4.6)} km/h`,D.mode==="speed"&&(x("nitroGaugeFill").style.width=`${Math.min(100,Math.round(I.nitroGauge))}%`);let J=x("btnMiniTurbo");if(J){let de=I.miniTurboWindow>0;J.classList.toggle("ready",de),J.disabled=!de}for(let de=0;de<2;de++){let Ae=x(`actionSlot${de}`);if(Ae)if(D.mode==="speed"){let T=de<I.nitroSlots;Ae.textContent=T?"\u{1F525}":"\u2014",Ae.classList.toggle("has-item",T)}else{let T=I.itemSlots[de],B=T?zo[T]:null;Ae.textContent=B?B.icon:"\u2014",Ae.classList.toggle("has-item",!!B)}}}function At(D){let I=x("minimapCanvas");if(!I)return;let J=I.getContext("2d"),de=I.width,Ae=I.height;J.clearRect(0,0,de,Ae);let T=D.track.bounds,B=Math.min((de-14)/T.spanX,(Ae-14)/T.spanZ),N=(de-T.spanX*B)*.5,z=(Ae-T.spanZ*B)*.5,V=ge=>N+(ge-T.minX)*B,oe=ge=>z+(ge-T.minZ)*B;J.beginPath(),D.track.samples.forEach((ge,pe)=>{if(pe%4!==0)return;let be=V(ge.point.x),xe=oe(ge.point.z);pe===0?J.moveTo(be,xe):J.lineTo(be,xe)}),J.closePath(),J.strokeStyle="rgba(255,255,255,0.45)",J.lineWidth=4,J.stroke();for(let ge of D.karts){let pe=V(ge.pos.x),be=oe(ge.pos.z);J.beginPath(),J.arc(pe,be,ge.isPlayer?4.2:3,0,Math.PI*2),J.fillStyle=ge.isPlayer?"#38bdf8":"#f43f5e",J.fill(),ge.isPlayer&&(J.strokeStyle="#ffffff",J.lineWidth=1.5,J.stroke())}}function vt(D=0){if(!v||!v.started||v.finished)return;let I=v.playerKart;v.mode==="speed"?I.nitroSlots>0&&(I.nitroSlots-=1,Zn(I),nt.nitro(),E("\u{1F525} \u6C2E\u6C23\u52A0\u901F\uFF01")):Vs(v.itemMgr,I,v.karts,D,Be)}function oi(){!v||!v.started||Ho(v.playerKart)&&(nt.miniTurbo(),E("\u26A1 \u5C0F\u5674\u767C\u52D5\uFF01"))}function te(){!v||!v.started||(zc(v.playerKart,v.track),E("\u{1F504} \u5DF2\u5FA9\u4F4D\u81F3\u8CFD\u9053"))}function Hi(){S&&cancelAnimationFrame(S),S=0,v=null,u.view="lobby",x("finishModal").classList.remove("open"),x("settingsModal").classList.remove("open"),x("raceView").classList.remove("active"),x("lobbyView").classList.add("active"),_.roomData&&_.isHost?_.resetRoomToWaiting().catch(()=>{}):_.roomData?_.leaveRoom().then(()=>le()).catch(()=>{}):le(),C(),H()}function zi(){_.leaveRoom();try{if(window.parent&&window.parent!==window){window.parent.postMessage({type:"TOWER_EXIT_GAME",targetFloor:"5F"},"*");return}}catch{}window.location.href="../index.html"}function mt(){window.addEventListener("keydown",N=>{u.view==="race"&&(N.code==="ArrowLeft"||N.code==="KeyA"?M.left=!0:N.code==="ArrowRight"||N.code==="KeyD"?M.right=!0:N.code==="ShiftLeft"||N.code==="ShiftRight"?M.drift=!0:N.code==="ArrowDown"||N.code==="KeyS"?M.brake=!0:N.code==="Space"?(N.preventDefault(),v&&v.playerKart.miniTurboWindow>0?oi():vt(0)):N.code==="KeyR"&&te())}),window.addEventListener("keyup",N=>{N.code==="ArrowLeft"||N.code==="KeyA"?M.left=!1:N.code==="ArrowRight"||N.code==="KeyD"?M.right=!1:N.code==="ShiftLeft"||N.code==="ShiftRight"?M.drift=!1:(N.code==="ArrowDown"||N.code==="KeyS")&&(M.brake=!1)});let D=x("steerPad"),I=x("btnSteerLeft"),J=x("btnSteerRight"),de=null,Ae=N=>{if(!D)return;let z=D.getBoundingClientRect(),V=z.left+z.width*.5,oe=N<V?-1:1;M.touchSteer=oe,I&&I.classList.toggle("pressed",oe===-1),J&&J.classList.toggle("pressed",oe===1)},T=()=>{de=null,M.touchSteer=0,I&&I.classList.remove("pressed"),J&&J.classList.remove("pressed")};D&&(D.addEventListener("pointerdown",N=>{N.preventDefault(),de=N.pointerId;try{D.setPointerCapture(N.pointerId)}catch{}Ae(N.clientX)}),D.addEventListener("pointermove",N=>{de===N.pointerId&&(N.preventDefault(),Ae(N.clientX))}),D.addEventListener("pointerup",N=>{de===N.pointerId&&T()}),D.addEventListener("pointercancel",T));let B=(N,z,V)=>{if(!N)return;N.addEventListener("pointerdown",ge=>{ge.preventDefault(),N.classList.add("pressed"),z()});let oe=()=>{N.classList.remove("pressed"),V()};N.addEventListener("pointerup",oe),N.addEventListener("pointercancel",oe),N.addEventListener("pointerleave",oe)};B(x("btnDrift"),()=>{M.drift=!0},()=>{M.drift=!1}),B(x("btnBrake"),()=>{M.brake=!0},()=>{M.brake=!1}),x("btnMiniTurbo")?.addEventListener("pointerdown",N=>{N.preventDefault(),oi()}),x("btnResetKart")?.addEventListener("pointerdown",N=>{N.preventDefault(),te()}),x("actionSlot0")?.addEventListener("pointerdown",N=>{N.preventDefault(),vt(0)}),x("actionSlot1")?.addEventListener("pointerdown",N=>{N.preventDefault(),vt(1)})}window.addEventListener("message",D=>{let I=D&&D.data;!I||typeof I!="object"||(I.type==="TOWER_SESSION_SNAPSHOT"?(I.rtdbUrl&&typeof I.rtdbUrl=="string"&&(window.TOWER_RTDB_URL=I.rtdbUrl,_.rtdbUrl=I.rtdbUrl.trim().replace(/\/+$/,""),_.isRtdbReady=!!_.rtdbUrl,G()),I.guestId&&(s.id=I.guestId,e("tower_guest_id",I.guestId)),s.isAuthenticated=!!(I.isAuthenticated&&I.playerId),s.towerPlayerId=s.isAuthenticated?String(I.playerId):"",e("tower_active_auth_id",s.towerPlayerId),I.playerData&&typeof I.playerData=="object"?(I.playerData.nickname&&(s.nickname=String(I.playerData.nickname).slice(0,12)),Number.isFinite(Number(I.playerData.coins))&&(s.coins=Math.max(0,Math.round(Number(I.playerData.coins)))),Array.isArray(I.playerData.logs)&&(s.logs=I.playerData.logs.slice(0,30)),Array.isArray(I.playerData.ownedItems)&&l(I.playerData.ownedItems),h()):c(),U(),F(),H(),u.view==="lobby"&&!_.roomData?le():f(u.view==="race"?"playing":"waiting",_.roomCode,u.entryFee)):I.type==="TOWER_KART_UNLOCKED"?I.ok&&I.kartId&&(s.ownedKarts=Array.from(new Set([...s.ownedKarts,I.kartId])),h(),F()):I.type==="TOWER_JOIN_ROOM"&&/^\d{6}$/.test(String(I.roomCode||"").trim())?Z(I.roomCode):I.type==="TOWER_FRIENDS_STATUS"?(ye=Array.isArray(I.friends)?I.friends:[],Oe()):I.type==="TOWER_INVITE_SENT"&&(I.ok||E("\u26A0\uFE0F \u767C\u9001\u9080\u8ACB\u5931\u6557\uFF0C\u8ACB\u78BA\u8A8D\u5DF2\u767B\u5165\u7A7A\u5CF6\u901A\u884C\u8B49")))}),window.KartApp={openPicker:j,closePicker:re,selectTrack:W,selectMode:ae,selectFee:O,selectAiCount:ee,selectKart:k,startQuickRace:$,createRoom:w,joinRoom:()=>Z(),fillAI:()=>{let D=_.roomData?.players?Object.keys(_.roomData.players).length:1,I=Math.max(0,g-D);_.fillAI(I),E(I>0?`\u{1F916} \u5DF2\u88DC\u6EFF ${I} \u4F4D AI \u8ECA\u624B\uFF08\u5171 ${g} \u5E2D\uFF09`:`\u{1F3C1} \u771F\u4EBA\u8ECA\u624B\u5DF2\u6EFF ${g} \u5E2D\uFF01`)},startRoomRace:()=>{q(Number(_.roomData?.entryFee)||0)&&_.startRace()},leaveRoom:K,copyRoomCode:ue,openInviteModal:Te,closeInviteModal:we,inviteFriend:at,returnToLobby:Hi,replayRace:()=>{let D=v?{trackId:v.track.cfg.id,mode:v.mode,entryFee:v.entryFee,aiCount:v.karts.filter(I=>I.isAI).length}:{trackId:u.trackId,mode:u.mode,entryFee:u.entryFee,aiCount:u.aiCount};Ce(D)},openSettings:()=>x("settingsModal")?.classList.add("open"),closeSettings:()=>x("settingsModal")?.classList.remove("open"),openControls:()=>x("controlsModal")?.classList.add("open"),closeControls:()=>x("controlsModal")?.classList.remove("open"),toggleAutoMiniTurbo:()=>{u.autoMiniTurbo=!u.autoMiniTurbo,e("tower_kart_auto_mt",u.autoMiniTurbo?"1":"0");let D=x("btnToggleAutoMT");D&&(D.textContent=u.autoMiniTurbo?"\u2705 \u958B\u555F":"\u274C \u95DC\u9589")},toggleMute:()=>{nt.setMuted(!nt.muted);let D=x("btnToggleMute");D&&(D.textContent=nt.muted?"\u{1F507} \u975C\u97F3":"\u{1F50A} \u958B\u555F")},dismissRotatePrompt:()=>{pn=!0,x("rotateLandscapeOverlay")?.classList.remove("open")},exitToTower:zi};let Kn={formula:{tier:"CLASSIC",stats:[86,82,88,84]},buggy:{tier:"R \xB7 \u8D8A\u91CE",stats:[80,90,84,82]},banana:{tier:"SR \xB7 \u9650\u5B9A",stats:[92,88,86,90]},bathtub:{tier:"SSR \xB7 \u50B3\u8AAA",stats:[94,92,90,95]}},Rt=null;function Jn(D){let I=Lt(D),J=Kn[I.id]||Kn.formula,de=x("showcaseKartTitle"),Ae=x("showcaseKartTag"),T=x("showcaseTierBadge");if(de&&(de.textContent=`${I.icon} ${I.name}`),Ae&&(Ae.textContent=I.tag),T&&(T.textContent=J.tier),["statSpeed","statAccel","statDrift","statNitro"].forEach((z,V)=>{let oe=x(z);oe&&(oe.style.width=`${J.stats[V]}%`)}),!Rt||Rt.currentKartId===I.id)return;Rt.kartGroup&&Rt.turntable.remove(Rt.kartGroup);let N=Rr(I.id,I.color);N.root.position.y=.04,Rt.turntable.add(N.root),Rt.kartGroup=N.root,Rt.currentKartId=I.id}function Cr(){let D=x("lobbyShowcaseCanvas");if(!(!D||Rt))try{let I=new Ni({canvas:D,antialias:!0,alpha:!0,powerPreference:"low-power"});I.setPixelRatio(Math.min(window.devicePixelRatio||1,2));let J=new nn,de=new gt(36,16/9,.1,40);de.position.set(0,2.05,5.1),de.lookAt(0,.55,0),J.add(new Tr(16777215,.85));let Ae=new ai(14742270,1.35);Ae.position.set(4,7,5),J.add(Ae);let T=new ai(3718648,.8);T.position.set(-5,3,-4),J.add(T);let B=new it,N=new tt(1.95,2.1,.16,36),z=new st({color:988970,metalness:.7,roughness:.25}),V=new ce(N,z);V.position.y=-.08,B.add(V);let oe=new si(1.98,.04,10,48);oe.rotateX(Math.PI/2);let ge=new Ze({color:3718648}),pe=new ce(oe,ge);pe.position.y=.01,B.add(pe),J.add(B),Rt={renderer:I,scene:J,camera:de,turntable:B,kartGroup:null,currentKartId:""},Jn(u.kartId);let be=()=>{if(!Rt||!D.parentElement)return;let Se=D.parentElement.clientWidth||400,Ie=D.parentElement.clientHeight||238;I.setSize(Se,Ie,!1),de.aspect=Se/Ie,de.updateProjectionMatrix()};be(),window.addEventListener("resize",be);let xe=0,fe=Se=>{requestAnimationFrame(fe),u.view==="lobby"&&(Se-xe<30||(xe=Se,B.rotation.y+=.014,I.render(J,de)))};requestAnimationFrame(fe)}catch{}}let pn=!1;function Si(){let D=x("rotateLandscapeOverlay");if(!D)return;let I=navigator.maxTouchPoints>0||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,J=window.innerHeight>window.innerWidth,de=window.innerWidth<=900;if(!J){D.classList.remove("open");return}let Ae=I&&J&&de&&!pn;D.classList.toggle("open",Ae)}function $n(){document.querySelectorAll("[data-track-preview]").forEach(D=>{let I=D.getAttribute("data-track-preview"),J=Bo(I),de=D.getContext("2d");if(!de||!J)return;let Ae=D.width,T=D.height,B=J.cfg,N=10,z=Math.min((Ae-N*2)/J.bounds.spanX,(T-N*2)/J.bounds.spanZ),V=(Ae-J.bounds.spanX*z)*.5,oe=(T-J.bounds.spanZ*z)*.5,ge=Ie=>V+(Ie-J.bounds.minX)*z,pe=Ie=>oe+(Ie-J.bounds.minZ)*z,be=`#${B.waterColor.toString(16).padStart(6,"0")}`,xe=`#${B.groundColor.toString(16).padStart(6,"0")}`,fe=de.createLinearGradient(0,0,Ae,T);fe.addColorStop(0,be),fe.addColorStop(1,xe),de.fillStyle=fe,de.fillRect(0,0,Ae,T),de.fillStyle="rgba(15, 23, 42, 0.42)",de.fillRect(0,0,Ae,T),de.beginPath(),J.samples.forEach((Ie,Re)=>{let Pe=ge(Ie.point.x),Qe=pe(Ie.point.z);Re===0?de.moveTo(Pe,Qe):de.lineTo(Pe,Qe)}),de.closePath(),de.lineWidth=7,de.strokeStyle=`#${B.shoulderColorA.toString(16).padStart(6,"0")}`,de.stroke(),de.lineWidth=4.5,de.strokeStyle=`#${B.roadColor.toString(16).padStart(6,"0")}`,de.stroke();let Se=J.samples[0];Se&&(de.fillStyle="#ffffff",de.beginPath(),de.arc(ge(Se.point.x),pe(Se.point.z),3.4,0,Math.PI*2),de.fill())})}c(),Cr(),$n(),F(),me(),H(),G(),mt(),Si(),window.addEventListener("resize",Si),window.addEventListener("orientationchange",()=>setTimeout(Si,60));let Qn=x("btnToggleAutoMT");Qn&&(Qn.textContent=u.autoMiniTurbo?"\u2705 \u958B\u555F":"\u274C \u95DC\u9589");let $t=x("btnToggleMute");$t&&($t.textContent=nt.muted?"\u{1F507} \u975C\u97F3":"\u{1F50A} \u958B\u555F");try{window.parent&&window.parent!==window&&window.parent.postMessage({type:"TOWER_REQUEST_SESSION"},"*")}catch{}let mn=new URLSearchParams(window.location.search).get("join");mn&&/^\d{6}$/.test(mn.trim())?setTimeout(()=>Z(mn.trim()),250):setTimeout(()=>{u.view==="lobby"&&!_.roomData&&le()},450)})();})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
